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
if (process.env.BIBLIOTECA_PUBLIC_PROBE === '1') test('selects the deployed central index against the producer file',async()=>{
  const fs = require('node:fs');
  const path = require('node:path');
  const raw = fs.readFileSync(path.join(__dirname, '../biblioteca-montecristo/infografias/index.json'));
  const actualFetch = async (url, options) => url === './infografias/index.json' ? bytes(raw) : fetch(url, options);
  assert.equal((await select(actualFetch, webcrypto.subtle, 15000)).origin, 'central_verified');
});
