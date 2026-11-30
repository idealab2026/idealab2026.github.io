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
 records:182,sha256:sha,snapshot:`snapshots/${sha}.json`};
const mocked=({body=snapshot,meta=manifest}={})=>async url=>{
 const x=url.includes("manifest.json")?meta:body;
 return x===null?new Response("",{status:503}):new Response(Buffer.isBuffer(x)?x:JSON.stringify(x),{status:200});
};

test("usa metadatos centrales y conserva descripciones originales",async()=>{
 const chosen=await adapter.select(source,mocked(),webcrypto.subtle);
 assert.equal(chosen.origin,"central_verified");
 assert.equal(chosen.catalog.books.length,9);
 assert.equal(chosen.catalog.books.reduce((n,b)=>n+b.chapters.length,0),173);
 assert.deepEqual(chosen.catalog,source);
});
test("mantiene el productor cuando hay diferencia o fuente central dañada",async()=>{
 const changed=structuredClone(source);changed.books[0].title+=" revisión";
 assert.equal((await adapter.select(changed,mocked(),webcrypto.subtle)).origin,"producer_fallback");
 assert.equal((await adapter.select(source,mocked({body:Buffer.from("{}")}),webcrypto.subtle)).origin,"producer_fallback");
 assert.equal((await adapter.select(source,mocked({meta:null}),webcrypto.subtle)).origin,"producer_fallback");
});
test("contrasta las fuentes públicas reales",{skip:process.env.BIBLIOTECA_PUBLIC_PROBE!=="1"},async()=>{
 const result=await adapter.select(source,(url,opts)=>fetch(new URL(url,"https://idealab2026.github.io/biblioteca-montecristo/"),opts),webcrypto.subtle);
 assert.equal(result.origin,"central_verified");
});
