// Prueba de alta completa en un directorio temporal, sin permisos de escritura en la hoja.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import {auditRoles,checkedVoice,locate,writeDistribution} from "./telarana-hoja.mjs";
import {loadTelaranaGraph} from "./load-telarana-graph.mjs";
import {buildSources} from "./build-telarana-sources.mjs";

const people=new Map([["p",{id:"p",kind:"Persona",name:"Ejemplo"}],["v",{id:"v",kind:"Organización",name:"Vox"}],["org",{id:"org",kind:"Empresa",name:"Expansión"}]]);
const check=(description,type="Mención en una fuente",extra={})=>auditRoles(people,new Map([["e",{a:"v",b:"p",type,source:"https://example.org/",...extra}]]),new Map([["p",description]]));
const presidency="Asumió la presidencia de Vox en 2014.";
assert.deepEqual(check(presidency),[{id:"p",target:"v",label:"presidencia"}]);
assert.equal(check(presidency,"Presidencia").length,0);
assert.equal(check(presidency,"Presidencia",{sheetProfile:true,confidence:"hipotesis"}).length,1);
assert.equal(check("Fundó Vox y fue presidente de Vox.","Presidencia")[0].label,"fundación");
for(const s of ["No fue presidente de Vox.","Trabajó en Voxpop.","Dirigió la expansión de Cartago.","Fue asesor del presidente de Vox.","Mencionó a Vox."])assert.equal(check(s).length,0);
const parties=new Map(people);
for(const [id,name] of [["base","Partido Popular"],["variant","Partido Popular (PP)"],["long","Partido Popular (España)"]])parties.set(id,{id,name,kind:"Organización"});
const rolesInText=new Map([["p","Fue presidente del PP y fundador del Partido Popular."]]);
assert.equal(auditRoles(parties,new Map(),rolesInText).length,2);
const linked=new Map([["e",{a:"variant",b:"p",type:"Presidencia",source:"https://example.org/cargo"}]]);
assert.deepEqual(auditRoles(parties,linked,rolesInText),[{id:"p",target:"base",label:"fundación"}]);
const captions=["Uno dos uno","tres dos","cuatro"].map((text,index)=>({text,index,time:"00:00:0"+index}));
const spoken={id:"persona",type:"entidad",reference:1,range:[0,1],quote:"dos",speaker:"Ejemplo",observation:"Texto cotejado."};
const recording={audioChecks:{episode:"https://example.org/programa",passages:[spoken]}};
assert(checkedVoice(recording,spoken));
assert(!checkedVoice({},spoken));
for(const change of [{range:[1,2]},{quote:"tres"},{speaker:"Otra persona"},{type:"idea"},{id:"otra"},{reference:2},{ordinal:"2"},{observation:"Otro texto."}]){
 assert(!checkedVoice(recording,{...spoken,...change}));
}
assert.deepEqual(locate(captions,"1","2","uno tres","").spans,[{index:0,start:8,end:11},{index:1,start:0,end:4}]);
assert.equal(locate(captions,"00:00:00","2","dos","").spans.length,2);
assert.equal(locate(captions,"1","","Uno | uno","").spans.length,2);
assert.equal(locate(captions,"1","","","").spans[0].end,11);
for(const args of [["1","2","dos","2"],["0"],["3","1"],["4"],["1","","falso"],["1","","dos","2"],["00:00:09"]]){
 assert.throws(()=>locate(captions,...args),/línea|Línea|límites|aparición|Hora|precede/);
}
const temp=fs.mkdtempSync(path.join(os.tmpdir(),"telarana-hoja-"));
const base=path.join(temp,"la-telarana"),read=f=>fs.readFileSync(path.join(base,f),"utf8");
const video="https://www.youtube.com/watch?v=zzTEST001ab";
const note="La intervención identifica el lugar y recoge dos testimonios.";
const rows={
 Altas:[["prueba-lugar","Lugar de la prueba","Lugar","Localidad costera de una obra de ficción.","Cultura y medios","Escenario de una obra","","No"]],
 Ideas:["a","b"].map(v=>["prueba-"+v,"Idea de ejemplo "+v,"Una afirmación de ejemplo para la lectura.","Tesis","Método","¿Cómo se contrasta?",""]),
 "Vínculos":[["prueba-v","Entidades","prueba-lugar","Referencia","f105-dios",note,""],
 ["prueba-conceptual","Ideas","prueba-a","Matiza","prueba-b",note,""]],
 "Fuentes nuevas":[["F109","Una prueba de lectura",video,"Canal de prueba","","Vídeo","2",""]],
 "Transcripción":[["F109","2","00:00:03","y otro testimonio."],["F109","1","00:00:00","Dios y el lugar, un testimonio"]],
 Pasajes:[
 ["F105","Entidad","f105-dios","Corregir","10","15","","Dios","","Respuesta a la pregunta sobre ciencia y fe.",""],
 ...[["Entidad","prueba-lugar","lugar"],["Entidad","f105-dios","Dios"],["Relación","prueba-v",""],["Idea","prueba-a",""],["Idea","prueba-b",""],["Relación","prueba-conceptual",""]].map(([type,id,quote])=>
  ["F109",type,id,"Añadir","","1",quote?"":"2",quote,"",note,""])
 ]};
try{
 fs.mkdirSync(base);
 fs.symlinkSync(path.resolve("biblioteca-montecristo"),path.join(temp,"biblioteca-montecristo"),"dir");
 for(const folder of ["","ideas","fuentes","analisis-fuente"]){
  const dir=path.join("la-telarana",folder);
  fs.mkdirSync(path.join(base,folder),{recursive:true});
  for(const name of fs.readdirSync(dir)){
   if(!/^(?:index\.html|.*\.js|f(?:63|69|72|95|96|97|102|105)-(?:transcript|analysis-map)\.json)$/.test(name))continue;
   fs.copyFileSync(path.join(dir,name),path.join(base,folder,name),fs.constants.COPYFILE_FICLONE);
  }
 }
 const person=["prueba-persona","Persona de prueba","Persona","Representante político con una trayectoria municipal y parlamentaria. Asumió la presidencia de Vox en 2014.","España","Trayectoria pública","https://example.org/cargo","No"];
 const missing=structuredClone(rows);
 missing.Altas.push(person);
 assert.throws(()=>writeDistribution(base,missing),/Revisar presidencia/);
 const documented=["doc-prueba-presidencia","Entidades",person[0],"Presidencia","rv145-vox","La ficha documenta la presidencia de la formación.",""];
 missing["Vínculos"].push(documented);
 assert.throws(()=>writeDistribution(base,missing),/prefijo doc-/);
 rows.Altas.push(person);
 rows["Vínculos"].push([...documented.slice(0,6),person[6]]);
 const bad=structuredClone(rows);
 bad.Pasajes.pop();
 assert.throws(()=>writeDistribution(base,bad),/Falta un pasaje/);
 assert(!fs.existsSync(path.join(base,"ideas/data-hoja.js")));
 const wrong=structuredClone(rows);
 wrong["Transcripción"].pop();
 assert.throws(()=>writeDistribution(base,wrong),/falta la línea/);
 const original=read("analisis-fuente/f105-transcript.json");
 // Una corrección ha de conservar el ID tal como figura en cada referencia histórica.
 const historical=new Map();
 for(const code of [63,69,72]){
  const file="analisis-fuente/f"+code+"-analysis-map.json";
  const refs=JSON.parse(read(file)).entries.filter(i=>/[^\x00-\x7f]/.test(i.id)&&i.range);
  assert(refs.length);
  historical.set(file,refs.map(i=>[i.id,i.reference,i.range]));
  for(const i of refs)rows.Pasajes.push(["F"+code,i.type,i.id,"Corregir",String(i.reference||1),
   String(i.range[0]+1),String(i.range[1]),"","",note,""]);
 }
 // Añadir una relación a una fuente ya revisada debe mantener operativo el visor.
 const f102file="analisis-fuente/f102-analysis-map.json";
 const before=JSON.parse(read(f102file));
 rows["Vínculos"].push(["prueba-visita","Entidades","f102-af","Visita de prueba","f102-tre",note,""]);
 rows.Pasajes.push(["F102","Relación","prueba-visita","Añadir","","316","317","","",note,"Álex Fidalgo"]);
 const producer=read("source-catalog-public.js");
 writeDistribution(base,rows);
 assert.equal(read("source-catalog-public.js"),producer);
 const after=JSON.parse(read(f102file));
 assert.equal(after.counts.relacion,before.counts.relacion+1);
 assert.deepEqual(after.passageAudit,{...before.passageAudit,linked:before.passageAudit.linked+1});
 assert.equal(after.passageAudit.linked+after.passageAudit.documentary,Object.values(after.counts).reduce((a,b)=>a+b,0));
 for(const file of ["index.html","ideas/index.html"]){
  const html=read(file);
  assert(html.indexOf("source-catalog-hoja.js")>html.indexOf("source-catalog-public.js"));
 }
 for(const [file,expected] of historical){
  const refs=JSON.parse(read(file)).entries.filter(i=>i.sheet);
  assert.deepEqual(refs.map(i=>[i.id,i.reference,i.range]),expected);
 }
 assert.equal(read("analisis-fuente/f105-transcript.json"),original);
 const map=JSON.parse(read("analisis-fuente/f105-analysis-map.json"));
 const fixed=map.entries.filter(e=>e.sheet);
 assert.equal(map.passageAudit.linked+map.passageAudit.documentary,Object.values(map.counts).reduce((a,b)=>a+b,0));
 assert.equal(fixed.length,1);assert.equal(fixed[0].spans.length,2);
 assert.equal(fixed[0].reference,10);
 const added=JSON.parse(read("analisis-fuente/f109-analysis-map.json"));
 assert.deepEqual(added.counts,{entidad:2,relacion:2,idea:2,acontecimiento:0});
 assert.deepEqual(added.entries.find(i=>i.id==="prueba-v").range,[0,2]);
 assert.match(read("source-analysis-links.js"),/f=109&v=/);
 const g=loadTelaranaGraph(temp);
 const office=g.edges.find(e=>e.id===documented[0]);
 assert.equal(office.confidence,"documentado");
 assert.equal(office.claimStatus,"documentado");
 assert.equal(office.source,person[6]);
 assert.equal(g.edges.find(e=>e.id==="prueba-v").confidence,"hipotesis");
 const filtered=g.tracker.filter(g.nodes,g.edges,["f109"]);
 assert.equal(filtered.nodes.length,2);assert.equal(filtered.edges[0].id,"prueba-v");
 assert.equal(g.tracker.transcriptSources("f105-dios",new Set(["f109"]))[0].occurrences,1);
 assert.equal(g.window.IDEA_TELARANA_THEME_REVIEW["prueba-lugar"][0],"cultura");
 const html=buildSources(base,g,null);
 assert(html.includes("prueba-lugar")&&html.includes("prueba-a"));
 const fixture={nodes:[],edges:[]};
 vm.runInNewContext(read("ideas/data-hoja.js"),{window:{IDEALAB_IDEAS_GRAPH:fixture}});
 assert.equal(fixture.edges[0].evidence[0].sourceId,"F109");
 assert.equal(fixture.nodes[0].evidence.length,1);
 console.log("OK · altas, dos redes, fuentes, pasajes, referencias y transcripción.");
}finally{
 fs.rmSync(temp,{recursive:true,force:true});
}
