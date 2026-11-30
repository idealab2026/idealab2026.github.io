const test=require("node:test"),assert=require("node:assert/strict");
const {createHash,webcrypto}=require("node:crypto");
const explorer=require("../arquitectura/data-explorer.js");

const set=explorer.SETS[0],document={entries:[{slot:"IL-001",name:"Prueba",group:"Grupo",record_status:"pendiente"}]};
const bytes=Buffer.from(JSON.stringify(document));
const hash=createHash("sha256").update(bytes).digest("hex");
const manifest={schema:"idealab.dataset.snapshot.v1",dataset_id:set.id,sha256:hash,snapshot:`snapshots/${hash}.json`,records:1};
const fetcher=({body=bytes,meta=manifest}={})=>async url=>new Response(url.endsWith("manifest.json")?JSON.stringify(meta):body,{status:200});

test("verifica huella y permite búsqueda sin alterar el contenido",async()=>{
 const result=await explorer.load(set,fetcher(),webcrypto.subtle);
 assert.equal(result.rows.length,1);
 assert.equal(explorer.filter(result.rows,"PRUEBA")[0].id,"IL-001");
 assert.equal(explorer.filter([{id:"",name:"Población",detail:""}],"poblacion").length,1);
});
test("rechaza datos alterados, rutas inesperadas y recuentos falsos",async()=>{
 await assert.rejects(()=>explorer.load(set,fetcher({body:Buffer.from("{}")}),webcrypto.subtle));
 await assert.rejects(()=>explorer.load(set,fetcher({meta:{...manifest,snapshot:"../../otro"}}),webcrypto.subtle));
 await assert.rejects(()=>explorer.load(set,fetcher({meta:{...manifest,records:2}}),webcrypto.subtle));
 await assert.rejects(()=>explorer.load({...set},fetcher(),webcrypto.subtle));
});
test("consulta los ocho snapshots públicos reales",{skip:process.env.IDEALAB_EXPLORER_PUBLIC_PROBE!=="1"},async()=>{
 for(const entry of explorer.SETS){
  const result=await explorer.load(entry,(url,opts)=>fetch(new URL(url,"https://idealab2026.github.io"),opts),webcrypto.subtle);
  assert.ok(result.rows.length>0,entry.id);
 }
});
