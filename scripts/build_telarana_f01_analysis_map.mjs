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
const words=s=>new Set(normalize(s).match(/[a-záéíóúñ0-9]{4,}/g)||[]);
function nearest(time){let lo=0,hi=times.length;while(lo<hi){const mid=(lo+hi)>>1;if(times[mid]<time)lo=mid+1;else hi=mid;}return Math.max(0,Math.min(times.length-1,lo===0?0:lo===times.length?lo-1:Math.abs(times[lo]-time)<Math.abs(times[lo-1]-time)?lo:lo-1));}
function bestInRange(start,end,terms){
 const first=Math.max(0,start),last=Math.min(captions.length,end);
 assert(first<last,`Tramo fuera de transcripción: ${start}–${end}`);
 let best=first,score=-1;
 for(let i=first;i<last;i++){
  const text=captions[i].text,seen=words(text);
  const value=[...terms].filter(term=>seen.has(term)).length*10+Math.min(text.length,80)/80;
  if(value>score){best=i;score=value;}
 }
 return best;
}
function timeAnchor(item,terms){
 const notes=(item.podcastNotes||[]).filter(n=>n.source?.startsWith(video)&&Number.isFinite(n.timeSec));
 if(!notes.length)return null;
 // The first published note is the element's editorial locator. Later audit notes
 // cover more transcript segments and need not be the best locator for this item.
 const note=notes[0];
 const center=nearest(Number(note.captionStartSec??note.timeSec));
 const index=bestInRange(center-5,center+6,terms);
 return {index,mode:"temporal",note};
}
const entries=[];
const nodes=new Map(review.nodes.map(n=>[n.id,n]));
const exact=new Map();
const configContext={window:{}};
vm.runInNewContext(fs.readFileSync(root+"analisis-fuente/visual-data.js","utf8"),configContext);
for(const row of configContext.window.IDEA_TELARANA_SOURCE_VISUALS["01"].rows){
 const mark=transcript.marks.find(m=>m.title===row[0]);
 assert(mark&&mark.spans.length);
 exact.set(row[1],mark.spans[0]);
}
for(const entity of review.nodes){
 const anchor=timeAnchor(entity,words(entity.name));
 entries.push({id:entity.id,type:"entidad",title:entity.name,subtitle:entity.kind,status:anchor?.note.status||"fuente-externa",detail:anchor?.note.text||entity.note||"",index:anchor?.index??null,mode:anchor?.mode||"externo",url:anchor?.note.source||entity.source||""});
}
for(const edge of review.edges){
 const a=nodes.get(edge.a),b=nodes.get(edge.b);
 assert(a&&b,`Relación sin extremos: ${edge.id}`);
 const anchor=timeAnchor(edge,words(`${a.name} ${b.name} ${edge.type}`));
 entries.push({id:edge.id,type:"relacion",title:`${a.name} → ${b.name}`,subtitle:edge.type,status:anchor?.note.status||edge.claimStatus||"fuente-externa",detail:anchor?.note.text||edge.note||"",index:anchor?.index??null,mode:anchor?.mode||"externo",url:anchor?.note.source||edge.source||""});
}
for(const idea of graph.nodes){
 const evidence=(idea.evidence||[]).filter(e=>e.sourceId==="F01"&&Array.isArray(e.segmentRange));
 for(let number=0;number<evidence.length;number++){
  const e=evidence[number];
  const mark=number===0?exact.get(idea.id):null;
  const index=mark?.index??bestInRange(e.segmentRange[0],e.segmentRange[1],words(`${idea.title} ${e.description}`));
  assert(index>=e.segmentRange[0]-5&&index<e.segmentRange[1]+5,`Idea fuera de evidencia: ${idea.id}`);
  entries.push({id:idea.id,type:"idea",reference:number+1,title:idea.title,subtitle:idea.domain||idea.kind||"Idea",status:e.role||idea.status||"",detail:idea.statement||"",index,mode:mark?"literal":"tramo",span:mark?{start:mark.start,end:mark.end}:null,url:`${video}&t=${times[index]}s`,evidence:e.description||""});
 }
}
for(const id of progress.timelineEventIds){
 const event=timeline.get(id);assert(event,`Acontecimiento ausente: ${id}`);
 const related=(event.investigation?.relatedTelarana||[]).map(id=>nodes.get(id)).filter(Boolean);
 const anchors=related.map(entity=>timeAnchor(entity,words(`${entity.name} ${event.t}`))).filter(Boolean);
 const anchor=anchors[0]||null;
 entries.push({id,type:"acontecimiento",title:event.t,subtitle:event.investigation?.date||String(Math.floor(event.y)),status:event.investigation?.status||"",detail:event.d||"",index:anchor?.index??null,mode:anchor?"mencion-contexto":"externo",url:event.investigation?.confirmedBy?.url||"",sourceLabel:event.investigation?.confirmedBy?.label||"Fuente externa",limits:event.investigation?.methodologicalLimits||""});
}
const counts=Object.fromEntries(["entidad","relacion","idea","acontecimiento"].map(type=>[type,new Set(entries.filter(e=>e.type===type).map(e=>e.id)).size]));
assert.deepEqual(counts,{entidad:review.nodes.length,relacion:review.edges.length,idea:79,acontecimiento:progress.timelineEventIds.length});
assert(entries.every(e=>e.index===null||Number.isInteger(e.index)&&e.index>=0&&e.index<captions.length));
const payload={source:"F01",captionCount:captions.length,counts,referenceCount:entries.length,entries};
const output=root+"analisis-fuente/f01-analysis-map.json";
fs.writeFileSync(output,JSON.stringify(payload));
console.log(`F01: ${counts.entidad} entidades, ${counts.relacion} relaciones, ${counts.idea} ideas (${entries.filter(e=>e.type==="idea").length} referencias), ${counts.acontecimiento} acontecimientos; ${entries.filter(e=>e.index===null).length} elementos de contexto externo.`);
