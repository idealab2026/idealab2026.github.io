import assert from "node:assert/strict";
import fs from "node:fs";
import {execFileSync} from "node:child_process";
import {pathToFileURL} from "node:url";
import {loadTelaranaGraph} from "./load-telarana-graph.mjs";
import {nameIndex,inspectNames} from "./telarana_mentions.mjs";

const root="la-telarana/analisis-fuente/";
const configFile="scripts/telarana_mentions.json";
// Inventario histórico de vistas públicas en la publicación #1005. Esta lista es fija.
// Las siguientes se vuelven a revisar enteras incluso en un despliegue programado
// sin diferencias de Git, para que un reintento nunca omita la revisión de un alta.
const historical=new Set(("F01 F02 F03 F04 F11 F12 F13 F14 F15 F16 F17 F18 F19 F20 F21 F22 F23 F24 F25 F26 F27 F28 F29 F30 F31 F32 F33 F34 F35 F37 F38 F39 F40 F41 "+
 "F42 F43 F44 F45 F47 F49 F50 F51 F52 F53 F54 F55 F56 F57 F58 F59 F60 F61 F62 F63 F95 F96 F97 F98 F99 F100 F101 F102 F103 F104 F105 F106 F107 F108").split(" "));
const read=file=>JSON.parse(fs.readFileSync(file,"utf8"));
const git=(...args)=>execFileSync("git",args,{encoding:"utf8",maxBuffer:48*1024*1024});
const filename=(code,kind)=>root+code.toLowerCase()+"-"+kind+".json";

export function scanSource(graph,config,transcript,map) {
 const review=config.sources[transcript.source] || {};
 const forms={...config.forms};
 for (const [id,extra] of Object.entries(review.forms||{})) forms[id]=[...(forms[id]||[]),...extra];
 return inspectNames(nameIndex(graph,forms),transcript,map,review.decisions);
}

// Cada ficha corregida debe conservar el nombre, las apariciones independientes y sus
// vínculos con la fuente. La mención en la ficha de otro elemento no los reemplaza.
export function protectReferences(code,required,result,map) {
 const entries=map.entries;
 for (const [id,min] of Object.entries(required)) {
  const name=code+" · "+id;
  const records=entries.filter(e=>e.type==="entidad" && e.id===id && e.range);
  const links=entries.filter(e=>e.type==="relacion" && e.id===code.toLowerCase()+"-rev-"+id);
  const found=new Set(result.matched.filter(m=>m.entity===id).map(m=>m.row));
  assert(Number.isInteger(min)&&min>0&&found.size>=min, name+" · faltan menciones independientes");
  assert(records.length>=min && !result.pending.some(item=>item.ids.includes(id)),name+" · revisar cada aparición");
  for (const record of records) {
   assert(links.some(link=>link.index===record.index && link.url===record.url &&
    JSON.stringify([link.range,link.spans])===JSON.stringify([record.range,record.spans])),
    name+" · falta el vínculo en "+record.index);
  }
 }
}

// En una corrección sobre texto intacto, distinguir una regresión de un caso
// histórico ajeno al cambio. Una fuente nueva o retranscrita se revisa entera.
export function newGaps(current,previous) {
 const before=new Set((previous?.pending||[]).map(r=>r.key));
 return current.pending.filter(r=>!before.has(r.key));
}

export function validateMentions(graph,base,explicit=[]) {
 const config=read(configFile);
 const selected=new Set(explicit);
 const prior=new Set();
 const changed=new Set();
 const before=path=>JSON.parse(git("show",base+":"+path));
 let previousConfig={forms:{},sources:{}};
 if (base) {
  assert(/^[a-f0-9]{40}$/.test(base),"Revisión de partida no válida");
  for (const path of git("ls-tree","-r","--name-only",base,"--",root,configFile).trim().split("\n")) prior.add(path);
  if (prior.has(configFile)) previousConfig=before(configFile);
  for (const path of git("diff","--name-only",base,"--",root).trim().split("\n")) changed.add(path);
  for (const file of fs.readdirSync(root)) {
   const m=/^f(\d+)-(transcript|analysis-map)\.json$/.exec(file);
   if (!m) continue;
   const code="F"+m[1];
   // Las lecturas que solo conservan un mapa carecen de texto público para este control.
   if (!fs.existsSync(filename(code,"transcript"))) continue;
   if (!historical.has(code) || !prior.has(root+file) || changed.has(root+file)) selected.add(code);
  }
  for (const code of new Set([...Object.keys(previousConfig.sources),...Object.keys(config.sources)])) {
   if (JSON.stringify(previousConfig.sources[code]?.decisions||[])!==JSON.stringify(config.sources[code]?.decisions||[])) selected.add(code);
   for(const [id,n] of Object.entries(previousConfig.sources[code]?.required||{})){
    assert(config.sources[code]?.required?.[id]>=n,code+" · se ha retirado la protección de "+id);
   }
  }
 }
 const protectedCodes=Object.keys(config.sources).filter(k=>config.sources[k].required);
 const codes=explicit.length ? selected : new Set([...selected,...protectedCodes]);
 let problems=0, protectedCount=0;
 for(const code of codes) {
  assert(/^F[0-9]{2,}$/.test(code),"Indica un código de fuente como F64");
  const trPath=filename(code,"transcript"),mapPath=filename(code,"analysis-map");
  // Los libros y las lecturas sin texto público no se abren ni se copian.
  if (!fs.existsSync(trPath) && !explicit.length && !config.sources[code]?.required) continue;
  const transcript=read(trPath),map=read(mapPath);
  assert.equal(transcript.source,code);
  const result=scanSource(graph,config,transcript,map);
  const required=config.sources[code]?.required;
  if (required) {
   protectReferences(code,required,result,map);
   protectedCount+=Object.keys(required).length;
  }
  if (!selected.has(code)) continue;
  let previous;
  if (!explicit.length && historical.has(code) && prior.has(mapPath) && prior.has(trPath) && !changed.has(trPath)) {
   previous=scanSource(graph,previousConfig,transcript,before(mapPath));
  }
  const gaps=newGaps(result,previous);
  problems+=gaps.length;
  console.log(code+" · "+result.matched.length+" coincidencias con ficha · "+gaps.length+" por resolver");
  for(const item of gaps.slice(0,explicit.length?Infinity:12)) console.log(JSON.stringify(item));
 }
 if(!explicit.length) console.log(protectedCount+" fichas protegidas · "+selected.size+" fuentes por contrastar");
 assert(!problems,problems+" posibles menciones pendientes. Revisar la línea y su contexto con node scripts/validate_telarana_mentions.mjs Fxx");
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
 const args=process.argv.slice(2);
 assert(args.length,"Indica una fuente o --base y la revisión de partida");
 if(args[0]==="--base") {
  const ref=args[1] && !/^0+$/.test(args[1]) ? args[1] : git("rev-parse","HEAD").trim();
  validateMentions(loadTelaranaGraph(),ref);
 } else validateMentions(loadTelaranaGraph(),null,args.map(x=>x.toUpperCase()));
}
