import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const root="la-telarana/";
const context={window:{}};
for(const name of ["podcast-coronel-villarejo-2026.js","podcast-coronel-villarejo-2026-revision.js","ideas/data.js"])
 vm.runInNewContext(fs.readFileSync(root+name,"utf8"),context,{filename:name,timeout:10000});
const review=context.window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;
const graph=context.window.IDEALAB_IDEAS_GRAPH;
const transcript=JSON.parse(fs.readFileSync(root+"analisis-fuente/f01-transcript.json","utf8"));
const progress=JSON.parse(fs.readFileSync(root+"progreso-fuentes.json","utf8")).reviewed.find(row=>row.order===1);
const timeline=new Map(JSON.parse(fs.readFileSync("linea-historia/estudios-telarana.json","utf8")).items.map(item=>[item.id,item]));
assert(review&&graph&&progress&&transcript.captionCount===transcript.captions.length);
const video=review.metadata.url;
const captions=transcript.captions;
const seconds=time=>time.split(":").reduce((n,part)=>n*60+Number(part),0);
const times=captions.map(c=>seconds(c.time));
const normalize=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function nearest(time){let lo=0,hi=times.length;while(lo<hi){const mid=(lo+hi)>>1;if(times[mid]<time)lo=mid+1;else hi=mid;}return Math.max(0,Math.min(times.length-1,lo===0?0:lo===times.length?lo-1:Math.abs(times[lo]-time)<Math.abs(times[lo-1]-time)?lo:lo-1));}
function exactMatchNear(phrase, time, windowSec){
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
  if(normalize(reconstructed)===normalizedPhrase&&(!best||distance<best.distance))best={spans,distance};
 }
 return best?.spans||null;
}
function podcastNote(item){
 return item.podcastNotes?.find(note=>note.source?.startsWith(video)&&Number.isFinite(note.timeSec));
}
function locate(item,type){
 const note=podcastNote(item);
 if(!note)return {index:null,mode:"externo",url:item.source||""};
 const time=note.captionStartSec??note.timeSec;
 if(item.id==="cv26-pedro-banos"){
  // The host is credited by name in the episode metadata. His greeting supports his role.
  assert(review.metadata.guests.includes(item.name));
  const greeting=item.podcastNotes.find(entry=>entry.transcriptSearch==="al canal del Coronel.");
  const spans=greeting&&exactMatchNear(greeting.transcriptSearch,time,8);
  const welcome=captions[nearest(time)];
  assert(spans&&welcome.text.startsWith("Queridos amigos")&&welcome.index+1===spans[0].index,"Falta el saludo del presentador de F01");
  return {index:welcome.index,range:[welcome.index,spans.at(-1).index+1],mode:"presentador",spans,url:`${video}&t=${times[welcome.index]}s`,note};
 }
 if(type==="entidad"&&["Persona","Organización"].includes(item.kind)&&item.name.length>=3){
  const spans=exactMatchNear(item.name,time,25);
  if(spans){
   const index=spans[0].index;
   return {index,range:[index,spans.at(-1).index+1],mode:"mencion",spans,url:`${video}&t=${times[index]}s`,note};
  }
 }
 return {index:nearest(time),mode:"temporal",url:note.source,note};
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
  assert((spans||[]).every(span=>span.index>=start&&span.index<end),`Idea fuera de evidencia: ${idea.id}`);
  entries.push({id:idea.id,type:"idea",reference:number+1,title:idea.title,subtitle:idea.domain||idea.kind||"Idea",status:e.role||idea.status||"",detail:idea.statement||"",index:start,range:e.segmentRange,mode:spans?"literal":"tramo",spans,url:`${video}&t=${times[start]}s`,evidence:e.description||"",evidenceRange:e.anchor});
 }
}
for(const id of progress.timelineEventIds){
 const event=timeline.get(id);assert(event,`Acontecimiento ausente: ${id}`);
 entries.push({id,type:"acontecimiento",title:event.t,subtitle:event.investigation?.date||String(Math.floor(event.y)),status:event.investigation?.status||"",detail:event.d||"",index:null,mode:"documental",url:event.investigation?.confirmedBy?.url||"",sourceLabel:event.investigation?.confirmedBy?.label||"Fuente externa",limits:event.investigation?.methodologicalLimits||""});
}
const counts=Object.fromEntries(["entidad","relacion","idea","acontecimiento"].map(type=>[type,new Set(entries.filter(e=>e.type===type).map(e=>e.id)).size]));
assert.deepEqual(counts,{entidad:review.nodes.length,relacion:review.edges.length,idea:79,acontecimiento:progress.timelineEventIds.length});
assert(entries.every(e=>e.index===null||Number.isInteger(e.index)&&e.index>=0&&e.index<captions.length));
const payload={source:"F01",captionCount:captions.length,counts,referenceCount:entries.length,entries};
const output=root+"analisis-fuente/f01-analysis-map.json";
fs.writeFileSync(output,JSON.stringify(payload));
console.log(`F01: ${counts.entidad} entidades, ${counts.relacion} relaciones, ${counts.idea} ideas (${entries.filter(e=>e.type==="idea").length} referencias), ${counts.acontecimiento} acontecimientos.`);
