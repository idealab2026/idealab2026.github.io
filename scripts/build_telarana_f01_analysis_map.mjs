import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {evidenceText, passageFromSpans, reviewedAliases} from "./telarana_literal_evidence.mjs";

const root="la-telarana/";
const context={window:{}};
for(const name of ["podcast-coronel-villarejo-2026.js","podcast-coronel-villarejo-2026-revision.js","ideas/data.js"])
 vm.runInNewContext(fs.readFileSync(root+name,"utf8"),context,{filename:name,timeout:10000});
import {loadPassageReviews,applyPassages} from "./telarana_passages.mjs";
const additions=loadPassageReviews(context)["01"];
const review=context.window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;
const graph=context.window.IDEALAB_IDEAS_GRAPH;
const transcript=JSON.parse(fs.readFileSync(root+"analisis-fuente/f01-transcript.json","utf8"));
const progress=JSON.parse(fs.readFileSync(root+"progreso-fuentes.json","utf8")).reviewed.find(row=>row.order===1);
const timeline=new Map(JSON.parse(fs.readFileSync("linea-historia/estudios-telarana.json","utf8")).items.map(item=>[item.id,item]));
assert(review&&graph&&progress&&transcript.captionCount===transcript.captions.length);
const video=review.metadata.url;
const captions=transcript.captions;
const findMention=evidenceText(captions);
const seconds=time=>time.split(":").reduce((n,part)=>n*60+Number(part),0);
const times=captions.map(c=>seconds(c.time));
const normalize=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function nearest(time){let lo=0,hi=times.length;while(lo<hi){const mid=(lo+hi)>>1;if(times[mid]<time)lo=mid+1;else hi=mid;}return Math.max(0,Math.min(times.length-1,lo===0?0:lo===times.length?lo-1:Math.abs(times[lo]-time)<Math.abs(times[lo-1]-time)?lo:lo-1));}
function exactMatchNear(phrase, time, windowSec, matchCase=false){
 const normalizedPhrase=normalize(phrase);
 const escaped=normalizedPhrase.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
 const pattern=new RegExp(`(?<![\\p{L}\\p{N}])${escaped}(?![\\p{L}\\p{N}])`,"gu");
 const lines=[];
 let passage="";
 for(let index=nearest(time-windowSec);index<captions.length&&times[index]<=time+windowSec;index++){
  if(times[index]<time-windowSec)continue;
  if(passage)passage+=index>0&&times[index]-times[index-1]>8?"\n":" ";
  const start=passage.length;
  passage+=normalize(captions[index].text);
  lines.push({index,start,end:passage.length});
 }
 let best=null;
 for(const match of passage.matchAll(pattern)){
  const start=match.index,end=start+match[0].length;
  const spans=lines.filter(line=>start<line.end&&end>line.start).map(line=>({
   index:line.index,start:Math.max(start,line.start)-line.start,end:Math.min(end,line.end)-line.start
  }));
  if(!spans.length)continue;
  const distance=Math.min(...spans.map(span=>Math.abs(times[span.index]-time)));
  const reconstructed=spans.map(span=>captions[span.index].text.slice(span.start,span.end)).join(" ");
  if(normalize(reconstructed)===normalizedPhrase&&(!matchCase||reconstructed===phrase)&&(!best||distance<best.distance))best={spans,distance};
 }
 return best?.spans||null;
}
function podcastNote(item){
 return item.podcastNotes?.find(note=>note.source?.startsWith(video)&&Number.isFinite(note.timeSec));
}
const episodeIdentification={
 label:"Ficha del episodio F01",
 url:video,
 contribution:"La ficha identifica por su nombre completo a Pedro Baños. En el pasaje el invitado lo llama «don Pedro»."
};
assert(review.metadata.guests.includes("Pedro Baños"));

// Every manually delimited passage is checked against the literal subtitles.
// These locators support the stated observation, while the graph note can cover other passages.
const reviewedPassages={
 "cv26-sanz-roldan":{
  range:[493,494],quotes:[[493,"señor San Roldán"]],
  observation:"Villarejo menciona al antiguo director del CNI. La transcripción escribe «San Roldán» y la ficha normaliza el apellido a Sanz Roldán."
 },
 "cv26-robles":{
  range:[2965,2966],quotes:[[2965,"Robles"]],
  observation:"El invitado menciona a Robles en el intercambio sobre responsables públicos. La ficha identifica a Margarita Robles."
 },
 "cv26-risto-mejide":{
  range:[157,160],quotes:[[158,"Evaristo"],[159,"todo es mentira, Risto"]],
  observation:"Villarejo alude a Risto y al programa Todo es mentira. La combinación del nombre y el programa identifica al presentador."
 },
 "cv26-carrero":{
  range:[2176,2178],quotes:[[2177,"atentado de Carrero"]],
  observation:"El presentador pregunta por el atentado de Carrero Blanco. La referencia identifica a la persona aludida en la pregunta."
 },
 "cv26-pedro-banos":{
  range:[62,68],quotes:[[64,"bienvenido al canal del coronel"],[65,"don Pedro"],[67,"agradezco la presentación"]],
  observation:"El presentador da la bienvenida al invitado. El invitado le da las gracias por la presentación y se dirige a él como «don Pedro».",episodeEvidence:episodeIdentification
 },
 "cv26-edge-001":{
  range:[62,68],quotes:[[63,"comisario Villarejo, José Manuel"],[64,"bienvenido al canal del coronel"],[65,"don Pedro"],[67,"agradezco la presentación"]],
  observation:"El presentador introduce a José Manuel Villarejo por su nombre y le da la bienvenida. Villarejo responde a Pedro y le agradece la presentación. Ese intercambio establece los papeles de entrevistador y entrevistado.",episodeEvidence:episodeIdentification
 },
 "cv26-edge-003":{
  range:[87,93],quotes:[[88,"la última palabra en en Kichen"],[91,"precisamente, del juicio"],[92,"de la última palabra"]],
  observation:"Villarejo menciona su intervención final y el presentador le pregunta si acaba de venir del juicio. El subtítulo automático escribe «Kichen»."
 },
 "cv26-edge-005":{
  range:[195,211],quotes:[[200,"Centro Criptológico Nacional"],[207,"su jefe le dio la orden de parar"]],
  observation:"Villarejo menciona al Centro Criptológico Nacional y atribuye a sus técnicos el relato de una orden para detener el trabajo sobre sus archivos. La ficha recoge esa versión del invitado."
 },
 "cv26-edge-014":{
  range:[759,765],quotes:[[759,"cuando volví"],[762,"condiciones que las pacté"],[763,"con el señor Corcuera"]],
  observation:"Villarejo dice que su regreso se produjo bajo unas condiciones que, según relata, pactó con Corcuera."
 },
 "cv26-edge-015":{
  range:[762,766],quotes:[[763,"señor Corcuera, ministro del"],[764,"Interior, que por delegación de Felipe"],[765,"González"]],
  observation:"Villarejo se refiere a Corcuera como ministro del Interior y lo sitúa actuando por delegación de Felipe González."
 },
 "cv26-edge-016":{
  range:[2328,2335],quotes:[[2329,"Alberto Saiz, el hombre de confianza de"],[2330,"Bono"]],
  observation:"Villarejo describe a Alberto Saiz como un hombre de confianza de Bono al hablar de los servicios de inteligencia."
 },
 "cv26-edge-026":{
  range:[888,894],quotes:[[888,"todo el seguimiento"],[889,"tema de los Pujol"],[892,"estructura económica"]],
  observation:"Villarejo dice que viajó a países donde situaba parte de la estructura económica de la familia Pujol, en el marco del seguimiento del que habla."
 },
 "cv26-edge-081":{
  range:[2541,2545],quotes:[[2541,"Comisario, 11M"],[2542,"Francia y Marruecos estaban detrás"]],
  observation:"El presentador introduce el 11-M y plantea una hipótesis al invitado. La ficha registra la pregunta y la respuesta atribuida a Villarejo.",
  episodeEvidence:{label:episodeIdentification.label,url:video,contribution:"La ficha identifica al presentador como Pedro Baños. La atribución de este turno se basa en los papeles de la presentación y en el diálogo transcrito."}
 },
 "cv26-edge-104":{
  range:[3072,3082],quotes:[[3073,"BBVA"],[3075,"Sebastián"],[3078,"jefe de estudios del BBVA"],[3081,"Zapatero"]],
  observation:"Al hablar de la operación relativa al BBVA, Villarejo menciona a Sebastián y describe su paso por el banco y su relación posterior con Zapatero."
 }
};
function reviewedAnchor(item,note){
 const passage=reviewedPassages[item.id];
 if(!passage)return null;
 const {range,quotes,observation,episodeEvidence}=passage;
 const spans=quotes.map(([index,text])=>{
  const start=captions[index].text.indexOf(text);
  assert(index>=range[0]&&index<range[1]&&start>=0,`Cita fuera del pasaje de ${item.id}: ${text}`);
  return {index,start,end:start+text.length};
 });
 return {index:range[0],range,spans,mode:"revisado",observation,episodeEvidence,url:`${video}&t=${times[range[0]]}s`,note};
}
function locate(item,type){
 const note=podcastNote(item);
 // Estos pasajes tienen límites editoriales propios y, a veces, varias
 // referencias separadas. No se debe anteponer una coincidencia automática.
 if(additions.passages[item.id]?.[0].support)return {index:null,mode:"revisado",note};
 const reviewed=reviewedAnchor(item,note);
 if(reviewed)return reviewed;
 if(type==="entidad"){
  const time=note?.captionStartSec??note?.timeSec;
  const spans=(Number.isFinite(time)?exactMatchNear(item.name,time,25):null)||
   findMention(item.name,{kind:item.kind,time,aliases:reviewedAliases(item.id)});
  if(spans){
   const literal=spans.map(span=>captions[span.index].text.slice(span.start,span.end)).join(" ");
   const documentEvidence=item.source&&!item.source.startsWith(video)&&item.source.startsWith("https://")
     ?{label:"Fuente de contraste",url:item.source}:undefined;
   return {...passageFromSpans(spans,captions,video,`El subtítulo contiene «${literal}».`),documentEvidence,note};
  }
 }
 if(!note)return {index:null,mode:"externo",url:item.source||""};
 return {index:null,mode:"temporal",locatorTime:new Date(note.timeSec*1000).toISOString().slice(11,19),url:note.source,note};
}
const entries=[];
const nodes=new Map(review.nodes.map(n=>[n.id,n]));
const exact=new Map();
const configContext={window:{}};
vm.runInNewContext(fs.readFileSync(root+"analisis-fuente/visual-data.js","utf8"),configContext);
for(const row of configContext.window.IDEA_TELARANA_SOURCE_VISUALS["01"].rows){
 const mark=transcript.marks.find(m=>m.title===row[0]);
 assert(mark&&mark.spans.length);
 exact.set(row[1],mark.spans);
}
for(const entity of review.nodes){
 const {note,...anchor}=locate(entity,"entidad");
 entries.push({id:entity.id,type:"entidad",title:entity.name,subtitle:entity.kind,status:note?.status||"fuente-externa",detail:note?.text||entity.note||"",...anchor});
}
for(const edge of review.edges){
 const a=nodes.get(edge.a),b=nodes.get(edge.b);
 assert(a&&b,`Relación sin extremos: ${edge.id}`);
 const {note,...anchor}=locate(edge,"relacion");
 entries.push({id:edge.id,type:"relacion",title:`${a.name} → ${b.name}`,subtitle:edge.type,status:note?.status||edge.claimStatus||"fuente-externa",detail:note?.text||edge.note||"",...anchor});
}
for(const idea of graph.nodes){
 const evidence=(idea.evidence||[]).filter(e=>e.sourceId==="F01"&&Array.isArray(e.segmentRange));
 for(let number=0;number<evidence.length;number++){
  const e=evidence[number];
  const spans=number===0?exact.get(idea.id):null;
  const [start,end]=e.segmentRange;
  assert(e.verifiedFromCanonical===true&&e.description,`La referencia F01 debe incluir su contexto y verificación canónica: ${idea.id}`);
  assert((spans||[]).every(span=>span.index>=start&&span.index<end),`Idea fuera de evidencia: ${idea.id}`);
  entries.push({id:idea.id,type:"idea",reference:number+1,title:idea.title,subtitle:idea.domain||idea.kind||"Idea",status:e.role||idea.status||"",detail:idea.statement||"",index:start,range:e.segmentRange,mode:"tramo",spans,url:`${video}&t=${times[start]}s`,observation:e.description||""});
 }
}
for(const id of progress.timelineEventIds){
 const event=timeline.get(id);assert(event,`Acontecimiento ausente: ${id}`);
 entries.push({id,type:"acontecimiento",title:event.t,subtitle:event.investigation?.date||String(Math.floor(event.y)),status:event.investigation?.status||"",detail:event.d||"",index:null,mode:"documental",url:event.investigation?.confirmedBy?.url||"",sourceLabel:event.investigation?.confirmedBy?.label||"Fuente externa",limits:event.investigation?.methodologicalLimits||""});
}
const counts=Object.fromEntries(["entidad","relacion","idea","acontecimiento"].map(type=>[type,new Set(entries.filter(e=>e.type===type).map(e=>e.id)).size]));
applyPassages(additions,entries,captions,graph,"01");
for(const entry of entries.filter(e=>e.support)){
 const change=additions.revisedRelations[entry.id];
 // Un vínculo corregido explica qué cambió. No duplicar la observación ni
 // recuperar el antiguo minutaje del texto de la ficha.
 entry.detail=change?.reason||"";
 if(change)entry.subtitle=change.type;
}
counts.entidad=review.nodes.length+additions.nodes.length;
counts.relacion=review.edges.length+additions.edges.length;
assert.equal(counts.idea,79+additions.ideas.length);
assert.equal(counts.acontecimiento,progress.timelineEventIds.length);
assert(entries.every(e=>e.index===null||Number.isInteger(e.index)&&e.index>=0&&e.index<captions.length));
for(const entry of entries){
 if(entry.range){
  const [start,end]=entry.range;
  assert(start===entry.index&&end>start&&end<=captions.length&&entry.observation,`Pasaje inválido: ${entry.id}`);
  assert((entry.spans||[]).every(span=>span.index>=start&&span.index<end&&span.start>=0&&span.end>span.start&&span.end<=captions[span.index].text.length));
 }else assert(entry.index===null,`Referencia sin pasaje en la transcripción: ${entry.id}`);
}
for(const id of Object.keys(reviewedPassages))assert(entries.some(entry=>entry.id===id&&entry.mode==="revisado"));
const payload={source:"F01",captionCount:captions.length,counts,referenceCount:entries.length,entries};
const output=root+"analisis-fuente/f01-analysis-map.json";
fs.writeFileSync(output,JSON.stringify(payload));
console.log(`F01: ${counts.entidad} entidades, ${counts.relacion} relaciones, ${counts.idea} ideas (${entries.filter(e=>e.type==="idea").length} referencias), ${counts.acontecimiento} acontecimientos.`);
