import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {loadTelaranaGraph} from "./load-telarana-graph.mjs";
import {nameIndex,inspectNames} from "./telarana_mentions.mjs";
import {newGaps,protectReferences,scanSource} from "./validate_telarana_mentions.mjs";

const source="F200";
const transcript=(...text)=>({source,captions:text.map((text,index)=>({text,index,time:"00:00:0"+index}))});
const entry=(id,index,start,end)=>({id,type:"entidad",index,range:[index,index+1],spans:[{index,start,end}]});
const graph={aliases:{cronista:"suetonio"},nodes:[
 {id:"suetonio",name:"Suetonio",kind:"Persona"},
 {id:"vida",name:"Vida de Nerón",kind:"Obra"},
 {id:"tito",name:"Tito",kind:"Persona"},
 {id:"vivas",name:"Tito Vivas",kind:"Persona"},
 {id:"cesar",name:"Julio César",kind:"Persona"},
 {id:"dios",name:"Dios",kind:"Personaje bíblico"}
]};
const index=nameIndex(graph,{cesar:["Cayo Julio César"]});
const inspect=(text,entries=[],decisions=[])=>inspectNames(index,text,{source,entries},decisions);

test("un nombre breve cuenta cada vez, aunque cambie la caja, sin coincidencias dentro de otras palabras",()=>{
 const text=transcript("Los medios citan a suetonio y a SUETONIO.");
 const first=text.captions[0].text.indexOf("suetonio");
 const one=entry("cronista",0,first,first+8);
 const two=entry("suetonio",0,first+13,first+21);
 assert.deepEqual(inspect(text).pending.map(x=>x.text),["suetonio","SUETONIO"]);
 assert.deepEqual(inspect(text,[one]).pending.map(x=>x.text),["SUETONIO"]);
 assert.equal(inspect(text,[one,two]).pending.length,0);
 assert.equal(newGaps(inspect(text,[one]),inspect(text,[one,two])).length,1);
});

test("la obra, la ficha documental, una idea y una relación no localizan al autor",()=>{
 const text=transcript("Suetonio escribió Vida de Nerón.");
 const person=entry("suetonio",0,0,8);
 const items=[entry("vida",0,0,text.captions[0].text.length),{...person,mode:"externo"},
  {...person,type:"idea"},{...person,type:"relacion"},{...person,range:null}];
 assert.deepEqual(inspect(text,items).pending.map(x=>x.text),["Suetonio"]);
 assert.equal(inspect(text,[...items,person]).pending.length,0);
});

test("un nombre dividido requiere una sola referencia con todo el intervalo y sus palabras",()=>{
 const text=transcript("Julio","cesar.");
 const a=entry("cesar",0,0,5),b=entry("cesar",1,0,5);
 assert.equal(inspect(text,[a,b]).pending.length,1);
 assert.equal(inspect(text,[{...a,range:[0,2],spans:[...a.spans,...b.spans]}]).pending.length,0);
 assert(inspect(transcript("Cayo Julio César")).pending.some(x=>x.text==="Cayo Julio César"));
});

test("Tito Vivas y Tito son personas distintas y cada descarte caduca con su pasaje",()=>{
 const text=transcript("Tito Vivas cita a Tito.");
 const onlyHost=entry("vivas",0,0,10);
 const hit=inspect(text,[onlyHost]).pending;
 assert.equal(hit.length,1);
 const item={key:hit[0].key,text:"Tito",reason:"Es el interlocutor en este ejemplo.",entity:"vivas"};
 assert.throws(()=>inspect(text,[onlyHost],[item]),/carece de pasaje/);
 const name=entry("vivas",0,18,22);
 assert.equal(inspect(text,[onlyHost,name],[item]).pending.length,0);
 assert.throws(()=>inspect(transcript("Tito Vivas cita a Tito otra vez."),[onlyHost,name],[item]),/obsoletas/);
 assert.throws(()=>inspect(text,[onlyHost,name],[{...item,reason:" "}]),/justificación/);
 const decision={key:item.key,text:item.text,discard:true,reason:"El texto de esta referencia es ambiguo."};
 assert.equal(inspect(text,[],[decision]).pending.some(x=>x.text==="Tito Vivas"),true);
 assert.throws(()=>inspect(text,[onlyHost,entry("tito",0,18,22)],[decision]),/incompatible/);
});

test("un nombre fuera del catálogo genera un candidato y nunca crea una identidad",()=>{
 const t=transcript("Según Ada","Lovelace, el emperador Trajano. Vuelve. Después termina.");
 const before=JSON.stringify(graph);
 assert.deepEqual(inspect(t).pending.map(x=>x.text),["Ada Lovelace","Trajano"]);
 assert.deepEqual(inspect(transcript("Se menciona a Hipatia.")).pending.map(x=>x.text),["Hipatia"]);
 assert.equal(JSON.stringify(graph),before);
});

test("al quitar las 50 fichas se detectan las 50 omisiones y se conservan los 141 pasajes al reponerlas",()=>{
 const real=loadTelaranaGraph();
 const config=JSON.parse(fs.readFileSync("scripts/telarana_mentions.json","utf8"));
 let total=0,occurrences=0;
 for(const [code,{required}] of Object.entries(config.sources)){
  if(!required) continue;
  const read=kind=>JSON.parse(fs.readFileSync("la-telarana/analisis-fuente/"+code.toLowerCase()+"-"+kind+".json","utf8"));
  const text=read("transcript"),map=read("analysis-map");
  const valid=scanSource(real,config,text,map);
  protectReferences(code,required,valid,map);
  const missing={...map,entries:map.entries.filter(e=>!Object.hasOwn(required,e.id))};
  const trial=structuredClone(config);
  delete trial.sources[code].decisions;
  const errors=scanSource(real,trial,text,missing).pending;
  for (const [id,n] of Object.entries(required)) {
   assert(errors.some(row=>row.ids.includes(id)),code+" · no se detectó "+id);
   total++;occurrences+=n;
  }
  const link=code.toLowerCase()+"-rev-"+Object.keys(required)[0];
  const noLink={...map,entries:map.entries.filter(e=>e.id!==link)};
  assert.throws(()=>protectReferences(code,required,valid,noLink),/falta el vínculo/);
 }
 assert(total>=50 && occurrences>=141);
});
