import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

export function loadPassageReviews(context) {
 vm.runInNewContext(fs.readFileSync("la-telarana/passage-reviews.js","utf8"),context);
 return context.window.IDEA_TELARANA_PASSAGE_REVIEWS;
}

// Retain each passage, including distinct uses of a name in the same interview.
// Source-specific notes remain independent of the canonical person's biography.
export function applyPassages(review,entries,captions,graph,code){
 if(!review)return;
 const {metadata,passages}=review;
 const id="F"+code;
 const byId=new Map(entries.map(e=>[e.id,e]));
 for(const [key,note] of Object.entries(review.documentNotes||{})){
  const record=byId.get(key);
  assert(note&&record?.url&&!record.range&&!passages[key]&&["externo","documental"].includes(record.mode),id+" nota documental fuera de contexto "+key);
  record.documentNote=note;
 }
 for(const n of review.nodes){
  assert(!byId.has(n.id),id+" entidad duplicada "+n.id);
  const rec={id:n.id,type:"entidad",title:n.name,subtitle:n.kind,detail:n.note,status:n.claimStatus||"mencion_en_la_transcripcion"};
  entries.push(rec);byId.set(n.id,rec);
 }
 for(const e of review.edges){
  const a=byId.get(e.a),b=byId.get(e.b);
  assert(!byId.has(e.id)&&a?.type==="entidad"&&b?.type==="entidad",id+" extremos de "+e.id);
  const rec={id:e.id,type:"relacion",title:a.title+" → "+b.title,subtitle:e.type,detail:e.note,status:e.claimStatus};
  entries.push(rec);byId.set(e.id,rec);
 }
 for(const [key,pins] of Object.entries(passages)){
  const rec=byId.get(key);
  assert(rec&&rec.type!=="idea"&&pins.length,id+" sin registro "+key);
  const base={...rec};
  const keep=Boolean(rec.range)&&!pins.some(p=>String(p.range)===String(rec.range));
  if(keep)rec.reference=1;
  for(const [number,pin] of pins.entries()){
   const [start,end]=pin.range;
   assert(Number.isInteger(start)&&Number.isInteger(end)&&start>=0&&end>start&&end<=captions.length&&pin.time===captions[start].time&&pin.observation,id+" rango de "+key);
   assert(pin.spans?.length&&pin.spans.every(s=>Number.isInteger(s.index)&&s.index>=start&&s.index<end&&s.start>=0&&s.end>s.start&&s.end<=captions[s.index].text.length),id+" marca de "+key);
   const value={...base,...pin,mode:"revisado",index:start,reference:number+(keep?2:1)};
   if(base.type==="acontecimiento"||base.mode==="externo"){
    if(base.url&&!base.url.startsWith(metadata.url))value.documentEvidence={url:base.url,label:base.sourceLabel||"Fuente de contraste"};
   }
   if(code!=="01"&&pin.episodeEvidence?.url===base.url)delete value.documentEvidence;
   if(code!=="01"&&pin.support&&(base.mode==="ficha"||pin.episodeEvidence?.url===base.url)){
    value.status="mencion_en_la_transcripcion";
    value.detail="";
   }
   delete value.sourceLabel;delete value.locatorTime;
   value.url=code==="05"?metadata.url:metadata.url+"&t="+pin.time.split(":").reduce((n,s)=>n*60+Number(s),0)+"s";
   if(number===0&&!keep){
    if(code!=="01"&&pin.support){delete rec.sourceLabel;delete rec.locatorTime;}
    Object.assign(rec,value);
   }else entries.push(value);
  }
 }
 for(const item of [...review.nodes,...review.edges]){
  assert(passages[item.id]||item.referenceOnly&&item.contextOnly,id+" sin evidencia "+item.id);
  if(!passages[item.id]){
   const rec=byId.get(item.id);
   Object.assign(rec,{index:null,mode:"ficha",url:metadata.url,observation:item.note});
  }
 }
 // Conceptual edges carry their own evidence. Attach every one to the exact
 // passage with the same range, even if a different idea is the local endpoint.
 const names=new Map(graph.nodes.map(n=>[n.id,n.title]));
 for(const edge of graph.edges){
  for(const ev of edge.evidence.filter(e=>e.sourceId===id)){
   const same=entries.filter(item=>item.type==="idea"&&
    (code==="05"?item.locatorTime==="Caracteres "+ev.characterRange.join("–"):String(item.range)===String(ev.segmentRange)));
   const host=same.find(item=>item.id===edge.from||item.id===edge.to)||same[0];
   assert(host&&ev.verifiedFromCanonical&&names.has(edge.from)&&names.has(edge.to),id+" relación conceptual sin pasaje "+edge.id);
   (host.conceptLinks??=[]).push({id:edge.id,from:names.get(edge.from),to:names.get(edge.to),kind:edge.kind,note:edge.note});
  }
 }
}
