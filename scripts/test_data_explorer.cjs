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
test("el catálogo permite consultar las series salariales con su año",()=>{
 const wages=explorer.SETS.find(x=>x.id==="spain.wages.epa2024.capture");
 assert.ok(wages); assert.equal(wages.kind,"spain");
 const result=explorer.rows(wages.kind,{records:[{year:"2024",indicator_name:"Salario mediano",value:"2001.4",unit:"€",status:"official"}]});
 assert.equal(result[0].id,"2024"); assert.match(result[0].detail,/2001.4/);
});
test("finanzas distingue hechos, fuentes y figuras no sumables",()=>{
 const records=explorer.rows("finance",{hechos:[{indicador_id:"x",indicador:"Ajuste",valor:"1",unidad:"euros",estado_dato:"ajuste_tecnico",vintage:"v1"}],fuentes:[{source_id:"s",titulo:"IGAE",organismo:"IGAE"}],figuras:[{grupo_sec:"D.2",figura:"IVA",valor_mill_eur:"2",vintage:"v1"}]});
 assert.equal(records.length,3); assert.match(records[0].detail,/ajuste_tecnico/);
 assert.match(records[2].detail,/no sumable/);
});
test("consulta los doce snapshots públicos reales",{skip:process.env.IDEALAB_EXPLORER_PUBLIC_PROBE!=="1"},async()=>{
 assert.equal(explorer.SETS.length,12);
 for(const entry of explorer.SETS){
  const result=await explorer.load(entry,(url,opts)=>fetch(new URL(url,"https://idealab2026.github.io"),opts),webcrypto.subtle);
  assert.ok(result.rows.length>0,entry.id);
 }
});

test("SMI muestra la referencia anualizada y las notas de 2021",()=>{
 const smi=explorer.SETS.find(x=>x.id==="spain.minimum-wage.smi.annual");assert.ok(smi);
 const result=explorer.rows(smi.kind,{records:[{year:"2021",indicator_id:"smi_anual_14_pagas_Total",indicator_name:"SMI anual",value:"13510",unit:"€",notes:"En septiembre cambió el SMI"}]});
 assert.match(result[0].detail,/referencia anualizada/);assert.match(result[0].detail,/septiembre/);
});
test("SMI rechaza una captura sin contexto y conserva su procedencia",async()=>{
 const s=explorer.SETS.find(x=>x.kind==="smi");
 const make=(doc)=>{const body=Buffer.from(JSON.stringify(doc)),sha=createHash("sha256").update(body).digest("hex"),meta={schema:"idealab.dataset.snapshot.v1",dataset_id:s.id,sha256:sha,snapshot:`snapshots/${sha}.json`,records:1};return async url=>new Response(url.endsWith("manifest.json")?JSON.stringify(meta):body,{status:200})};
 const record={year:"2021",indicator_id:"smi_anual_14_pagas_Total",indicator_name:"SMI anual",value:"13510",unit:"€",notes:"septiembre"};
 await assert.rejects(()=>explorer.load(s,make({records:[record]}),webcrypto.subtle));
 const provenance={temporal_note:"aviso",legal_review:"parcial",projection_note:"proyección"};
 const result=await explorer.load(s,make({records:[record],provenance}),webcrypto.subtle);
 assert.deepEqual(result.context,provenance);
});
