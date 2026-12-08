const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const {createHash,webcrypto}=require("node:crypto");
const adapter=require("../biblioteca-montecristo/central-metadata.js");
const source=JSON.parse(fs.readFileSync("biblioteca-montecristo/catalogo.json","utf8"));
const projected=adapter.project(source);
const snapshot=Buffer.from(JSON.stringify(projected)+"\n");
const sha=createHash("sha256").update(snapshot).digest("hex");
const manifest={schema:"idealab.dataset.snapshot.v1",dataset_id:"biblioteca.catalog.metadata",
 owner_project:"Biblioteca de Montecristo",canonical_source:"https://idealab2026.github.io/biblioteca-montecristo/catalogo.json",
 source_schema:"idealab.biblioteca.metadata.v1",quality:"metadata_only_without_descriptions",
 records:projected.books.length+projected.books.reduce((n,b)=>n+b.chapters.length,0),sha256:sha,snapshot:`snapshots/${sha}.json`};
const mocked=({body=snapshot,meta=manifest}={})=>async url=>{
 const x=url.includes("manifest.json")?meta:body;
 return x===null?new Response("",{status:503}):new Response(Buffer.isBuffer(x)?x:JSON.stringify(x),{status:200});
};

test("usa metadatos centrales y conserva descripciones originales",async()=>{
 const chosen=await adapter.select(source,mocked(),webcrypto.subtle);
 assert.equal(chosen.origin,"central_verified");
 assert.equal(chosen.catalog.books.length,source.books.length);
 assert.equal(chosen.catalog.books.reduce((n,b)=>n+b.chapters.length,0),source.books.reduce((n,b)=>n+b.chapters.length,0));
 assert.deepEqual(chosen.catalog,source);
});
test("mantiene el productor cuando hay diferencia o fuente central dañada",async()=>{
 const changed=structuredClone(source);changed.books[0].title+=" revisión";
 assert.equal((await adapter.select(changed,mocked(),webcrypto.subtle)).origin,"producer_fallback");
 assert.equal((await adapter.select(source,mocked({body:Buffer.from("{}")}),webcrypto.subtle)).origin,"producer_fallback");
 assert.equal((await adapter.select(source,mocked({meta:null}),webcrypto.subtle)).origin,"producer_fallback");
 assert.equal((await adapter.select(source,mocked({meta:{...manifest,records:manifest.records-1}}),webcrypto.subtle)).origin,"producer_fallback");
});
test("contrasta las fuentes públicas reales durante la sincronización",{
 skip:process.env.BIBLIOTECA_PUBLIC_PROBE!=="1"
},async()=>{
 const base="https://idealab2026.github.io/idealab-data/v1/biblioteca/catalog-metadata/";
 const request=url=>fetch(url,{cache:"no-store",signal:AbortSignal.timeout(15000)});
 const [producerResponse,manifestResponse]=await Promise.all([
  request(manifest.canonical_source),
  request(base+"manifest.json")
 ]);
 assert.ok(producerResponse.ok);
 assert.ok(manifestResponse.ok);
 const [producer,publishedManifest]=await Promise.all([producerResponse.json(),manifestResponse.json()]);
 assert.match(publishedManifest.sha256,/^[a-f0-9]{64}$/);
 assert.equal(publishedManifest.snapshot,`snapshots/${publishedManifest.sha256}.json`);
 const snapshotResponse=await request(base+publishedManifest.snapshot);
 assert.ok(snapshotResponse.ok);
 const publishedBytes=Buffer.from(await snapshotResponse.arrayBuffer());
 const publishedSnapshot=JSON.parse(publishedBytes);
 const fromPublished=mocked({body:publishedBytes,meta:publishedManifest});

 const central=await adapter.select({...producer,books:publishedSnapshot.books},fromPublished,webcrypto.subtle);
 assert.equal(central.origin,"central_verified");
 for(const catalog of [producer,source]){
  const match=JSON.stringify(adapter.project(catalog))===JSON.stringify(publishedSnapshot);
  const result=await adapter.select(catalog,fromPublished,webcrypto.subtle);
  assert.equal(result.origin,match?"central_verified":"producer_fallback");
  assert.deepEqual(result.catalog,catalog);
 }
});
