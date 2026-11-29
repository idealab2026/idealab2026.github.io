const {test}=require('node:test');
const assert=require('node:assert/strict');
const {webcrypto,createHash}=require('node:crypto');
const {select}=require('../linea-historia/central-dates.js');
const source={quality:'cualificación original',items:[{id:'p-1',y:1.25,e:2.5,t:'conservado'}]};
const index={schema:'idealab.timeline.dates.v1',quality:'imported_not_generally_verified',items:[{id:'p-1',y:1.25,e:2.5}]};
const data=Buffer.from(JSON.stringify(index));
const sha=createHash('sha256').update(data).digest('hex');
const manifest={schema:'idealab.dataset.snapshot.v1',dataset_id:'history.timeline.dates',owner_project:'Línea de la Historia',license:null,
  canonical_source:'https://idealab2026.github.io/linea-historia/date-index.json',quality:'imported_not_generally_verified',
  sha256:sha,snapshot:'snapshots/'+sha+'.json',records:1};
const fetcher=({m=manifest,raw=data,fail=false}={})=>async url=>{
  if(fail)throw Error('caída');
  return url.endsWith('manifest.json')?{ok:true,json:async()=>m}:{ok:true,arrayBuffer:async()=>raw};
};
test('usa fechas centrales idénticas y conserva texto y calidad original',async()=>{
  const r=await select(source,fetcher(),webcrypto.subtle);
  assert.equal(r.origin,'central_verified');assert.deepEqual(r.data,source);
});
test('ante caída, alteración, diferencias o afirmación de calidad conserva origen',async()=>{
  const changed={...source,items:[{...source.items[0],y:9}]};
  for(const [doc,opts] of [[source,{fail:true}],[source,{raw:Buffer.from('{}')}],[changed,{}],[source,{m:{...manifest,quality:'verified'}}]])
    assert.equal((await select(doc,fetcher(opts),webcrypto.subtle)).origin,'producer_fallback');
});
test('un servicio lento no bloquea la aplicación',async()=>{
  assert.equal((await select(source,()=>new Promise(()=>{}),webcrypto.subtle,10)).origin,'producer_fallback');
});
if(process.env.TIMELINE_PUBLIC_PROBE==='1')test('el índice central desplegado coincide con el archivo histórico',async()=>{
  const response=await fetch('https://idealab2026.github.io/linea-historia/data.json');
  assert.equal(response.ok,true);
  const original=await response.json();
  const result=await select(original,fetch,webcrypto.subtle,15000);
  assert.equal(result.origin,'central_verified');
  assert.deepEqual(result.data,original);
});
