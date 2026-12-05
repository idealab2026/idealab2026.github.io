const {test} = require('node:test');
const assert = require('node:assert/strict');
const {webcrypto} = require('node:crypto');
const {select} = require('../biblioteca-montecristo/central-infographics.js');

const local = Buffer.from('{"version":1,"books":{}}\n');
const sha = require('node:crypto').createHash('sha256').update(local).digest('hex');
const manifest = {schema:'idealab.dataset.snapshot.v1', dataset_id:'biblioteca.infographics.index',
  owner_project:'Biblioteca de Montecristo', license:null,
  canonical_source:'https://idealab2026.github.io/biblioteca-montecristo/infografias/index.json',
  sha256:sha, snapshot:'snapshots/'+sha+'.json'};
const bytes = b => ({ok:true, arrayBuffer:async()=>b});
function fetches({remote=local, m=manifest, failed=false}={}) {
  return async url => {
    if (url === './infografias/index.json') return bytes(local);
    if (failed) throw Error('network');
    if (url.endsWith('/manifest.json')) return {ok:true,json:async()=>m};
    return bytes(remote);
  };
}
test('selects exact central bytes and hash', async()=>{
  assert.equal((await select(fetches(),webcrypto.subtle)).origin,'central_verified');
});
test('preserves producer on outage, difference, and digest tampering',async()=>{
  for (const opts of [{failed:true},{remote:Buffer.from('other')},{m:{...manifest,sha256:'0'.repeat(64),snapshot:'snapshots/'+'0'.repeat(64)+'.json'}}]) {
    assert.equal((await select(fetches(opts),webcrypto.subtle)).origin,'producer_fallback');
  }
});
test('rejects unexpected snapshot paths and missing crypto',async()=>{
  assert.equal((await select(fetches({m:{...manifest,snapshot:'../../other'}}),webcrypto.subtle)).origin,'producer_fallback');
  assert.equal((await select(fetches(),null)).origin,'producer_fallback');
});
test('does not wait indefinitely when the central service stalls',async()=>{
  const fetcher = async url => url === './infografias/index.json' ? bytes(local) : new Promise(()=>{});
  assert.equal((await select(fetcher,webcrypto.subtle,10)).origin,'producer_fallback');
});
if (process.env.BIBLIOTECA_PUBLIC_PROBE === '1') test('verifies the published snapshot and keeps the producer during synchronization', async () => {
  const centralBase = 'https://idealab2026.github.io/idealab-data/v1/biblioteca/infographics/';
  const request = url => fetch(url, { signal: AbortSignal.timeout(15000) });
  const [producerResponse, manifestResponse] = await Promise.all([
    request(manifest.canonical_source),
    request(centralBase + 'manifest.json'),
  ]);
  assert.ok(producerResponse.ok, 'The public producer index is unavailable');
  assert.ok(manifestResponse.ok, 'The central manifest is unavailable');
  const publishedManifest = await manifestResponse.json();
  assert.match(publishedManifest.sha256, /^[a-f0-9]{64}$/);
  assert.equal(publishedManifest.snapshot, `snapshots/${publishedManifest.sha256}.json`);

  const snapshotResponse = await request(centralBase + publishedManifest.snapshot);
  assert.ok(snapshotResponse.ok, 'The published snapshot is unavailable');
  const snapshot = Buffer.from(await snapshotResponse.arrayBuffer());
  const producer = Buffer.from(await producerResponse.arrayBuffer());
  const fromPublishedFiles = localBytes => async url => {
    if (url === './infografias/index.json') return bytes(localBytes);
    if (url === centralBase + 'manifest.json') return { ok: true, json: async () => publishedManifest };
    assert.equal(url, centralBase + publishedManifest.snapshot);
    return bytes(snapshot);
  };

  const verified = await select(fromPublishedFiles(snapshot), webcrypto.subtle);
  assert.equal(verified.origin, 'central_verified', 'The deployed snapshot must pass its own manifest');
  const reader = await select(fromPublishedFiles(producer), webcrypto.subtle);
  assert.equal(reader.origin, producer.equals(snapshot) ? 'central_verified' : 'producer_fallback');
  assert.deepEqual(reader.index, JSON.parse(producer.toString('utf8')));
});
