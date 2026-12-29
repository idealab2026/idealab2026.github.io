import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {loadTelaranaGraph} from "./load-telarana-graph.mjs";
import {evidenceText} from "./telarana_literal_evidence.mjs";

const root="la-telarana/";
const window={};
const context={window};
const newModules={
 "02":[["podcast-coronel-elecciones-2026-preliminar.js","IDEA_TELARANA_EPISODE_CEUTA_2026"],["podcast-coronel-elecciones-2026-transcript-review.js","IDEA_TELARANA_CEUTA_TRANSCRIPT_REVIEW"]],
 "03":[["podcast-vaquero-145-editorial.js","IDEA_TELARANA_SOURCE03_EDITORIAL"]],
 "04":[["podcast-duque-lerma-historia.js","IDEA_TELARANA_SOURCE04_HISTORICAL"]],
 "05":[["source05-psoe-map-context.js","IDEA_TELARANA_SOURCE05_EDITORIAL"]],
 "06":[["podcast-wild-253-villarejo.js","IDEA_TELARANA_SOURCE06_PODCAST"]],
 "07":[["podcast-wild-312-chicote.js","IDEA_TELARANA_SOURCE07_PODCAST"]],
 "08":[["podcast-vaquero-67-villarejo.js","IDEA_TELARANA_SOURCE08_EDITORIAL"]],
 "09":[["fuente-09-villarejo-revision.js","IDEA_TELARANA_SOURCE09_REVIEW"]],
 "10":[["fuente-10-revision-inicial.js","IDEA_TELARANA_F10_REVIEW"]]
};
for(const name of ["ideas/data.js","podcast-coronel-villarejo-2026.js","fuente-95-alex-karp.js","fuente-96-thiel-douthat.js","fuente-97-araghchi-carlson.js","ideas/data-f92-review.js","ideas/data-f93-review.js","ideas/data-f94-review.js","ideas/data-f95-review.js","ideas/data-f96-review.js","ideas/data-f97-review.js","analisis-fuente/visual-data.js",...Object.values(newModules).flat().map(x=>x[0])])
 vm.runInNewContext(fs.readFileSync(root+name,"utf8"),context,{timeout:10000,filename:name});

import {loadPassageReviews} from "./telarana_passages.mjs";
const additions=loadPassageReviews(context);
const config=window.IDEA_TELARANA_SOURCE_VISUALS;
assert(!("privateVisual" in config["95"]),"La vista F95 ya no depende de la previsualización PDF de Drive");
const archiveReadings=["11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","37","38","39","40","41","43","42","44","45","47","49","50","51","52","53","54","55","56","57","58","59","60","61","62","63","64","66","67","68","69","70","71","72","73","74","75","76","77","78","79","80","81","82","92","93","94"];
const newPublicSources=["104","103","102","101","100","99","107","108","106","98","105",];
assert.deepEqual(Object.keys(config).sort(),["01","02","03","04","05","06","07","08","09","10","95","96","97",...archiveReadings,...newPublicSources].sort());
const graphIdeas=new Map(window.IDEALAB_IDEAS_GRAPH.nodes.map(item=>[item.id,item]));
let count=0;
for(const code of ["01","95","96","97"]){
 const source=config[code],review=window[source.review];
 assert(review&&(code==="01"||review.metadata.sourceOrder===Number(code)));
 assert(review.metadata.url.startsWith("https://www.youtube.com/watch?v="));
 const episode=review.nodes.find(item=>item.kind==="Fuente"&&Array.isArray(item.podcastNotes));
 const notes=new Map((episode?.podcastNotes||[]).map(item=>[item.title,item]));
 const entities=new Map(review.nodes.map(item=>[item.id,item]));
 const transcript=JSON.parse(fs.readFileSync(root+"analisis-fuente/f"+code+"-transcript.json","utf8"));
 assert.equal(transcript.source,"F"+code);
 assert.equal(transcript.captionCount,source.captionCount);
 assert.equal(transcript.captions.length,source.captionCount);
 assert.equal(transcript.marks.length,source.rows.length);
 let previous=-1;
 for(const [noteTitle,ideaId,entityId,eventId] of source.rows){
  const note=notes.get(noteTitle),idea=graphIdeas.get(ideaId),entity=entities.get(entityId);
  assert(idea&&entity&&(!eventId||entities.has(eventId)),code+": falta la idea, la entidad o el evento de "+noteTitle);
  assert(idea.source.sourceId==="F"+code);
  if(code!=="01"){assert(note&&note.source.startsWith(review.metadata.url+"&t="));}
  const mark=transcript.marks.find(item=>item.title===noteTitle);
  assert(mark&&mark.spans.length>0,code+": falta el resaltado de "+noteTitle);
  const index=mark.spans[0].index,range=idea.evidence.find(item=>item.sourceId==="F"+code).segmentRange;
  assert(index>=previous,code+": los pasajes deben mantener el orden del vídeo");
  assert(index>=range[0]-5&&index<range[1]+5,code+": localizador ajeno al tramo de la idea "+ideaId);
  for(const span of mark.spans)assert(span.start>=0&&span.end>span.start&&span.end<=transcript.captions[span.index].text.length);
  previous=index;count++;
 }
 for(const [index,caption] of transcript.captions.entries())assert.equal(caption.index,index);
}
const html=fs.readFileSync(root+"analisis-fuente/index.html","utf8");
assert(html.includes("Transcripción literal")&&html.includes('id="rows"'));
assert(html.includes("private-view.css")&&html.includes("visual.js")&&!html.includes("transcript-excerpts-f95.js"));
const visual=fs.readFileSync(root+"analisis-fuente/visual.js","utf8");
assert(visual.includes('renderTranscript()')&&visual.includes('fetch("./f"+code+"-transcript.json"')&&visual.includes('native-highlight')&&visual.includes('Evento / trama: '));
assert(!visual.includes('native-unlock')&&!visual.includes('f95-native-key'));
const f01=JSON.parse(fs.readFileSync(root+"analisis-fuente/f01-analysis-map.json","utf8"));
const f01review=window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;
const f01progress=JSON.parse(fs.readFileSync(root+"progreso-fuentes.json","utf8")).reviewed.find(row=>row.order===1);
const f01timeline=new Map(JSON.parse(fs.readFileSync("linea-historia/estudios-telarana.json","utf8")).items.map(event=>[event.id,event]));
const inventory={
 entidad:[...f01review.nodes,...additions["01"].nodes].map(item=>item.id),
 relacion:[...f01review.edges,...additions["01"].edges].map(item=>item.id),
 idea:window.IDEALAB_IDEAS_GRAPH.nodes.filter(item=>item.evidence?.some(e=>e.sourceId==="F01")).map(item=>item.id),
 acontecimiento:f01progress.timelineEventIds
};
for(const [type,ids] of Object.entries(inventory)){
 const mapped=f01.entries.filter(item=>item.type===type);
 assert.deepEqual([...new Set(mapped.map(item=>item.id))].sort(),[...ids].sort(),`F01: inventario incompleto de ${type}`);
 assert.equal(f01.counts[type],ids.length);
 assert(mapped.every(item=>item.index===null||Number.isInteger(item.index)&&item.index>=0&&item.index<f01.captionCount));
}
assert.equal(f01.captionCount,4146);
assert.equal(f01.entries.filter(item=>item.type==="idea").length,122+additions["01"].ideas.length,"Deben estar todas las referencias F01 de las ideas");
const f01captions=JSON.parse(fs.readFileSync(root+"analisis-fuente/f01-transcript.json","utf8")).captions;
const textAt=span=>f01captions[span.index].text.slice(span.start,span.end);
// Los antiguos localizadores de F01 deben tener evidencia tanto en la
// transcripción como en el grafo, incluso cuando hay más de un pasaje.
const revised=f01.entries.filter(e=>e.support);
const reviewedItems=new Map([...f01review.nodes,...f01review.edges].map(e=>[e.id,e]));
assert(!f01.entries.some(e=>["temporal","pendiente"].includes(e.mode)));
assert.equal(new Set(revised.filter(e=>e.type==="entidad").map(e=>e.id)).size,48);
assert.equal(new Set(revised.filter(e=>e.type==="relacion").map(e=>e.id)).size,119);
assert(revised.length>=208);
const revisedKeys=new Set();
for(const e of revised){
 const [start,end]=e.range,key=e.id+"#"+e.reference;
 assert(!revisedKeys.has(key),key);
 revisedKeys.add(key);
 assert(e.mode==="revisado"&&e.spans.length&&e.spans.every(s=>textAt(s).trim()),key);
 assert.equal(e.time,f01captions[start].time,key);
 const seconds=e.time.split(":").reduce((n,t)=>n*60+Number(t),0);
 assert.equal(e.url,f01review.metadata.url+"&t="+seconds+"s",key);
 const note=reviewedItems.get(e.id).podcastNotes.filter(n=>n.f01Passage)[e.reference-1];
 assert(note&&note.source===e.url&&note.text===e.observation&&!note.audioVerified,key);
 assert.equal(note.transcriptLocator.segmentIndex,start,key);
 assert.equal(note.transcriptLocator.endSegmentExclusive,end,key);
 if(e.support==="mixta")assert(e.documentEvidence?.url.startsWith("https://"),key);
 if(e.support==="episodio")assert(e.episodeEvidence?.contribution,key);
}
const reviewedRanges=id=>revised.filter(e=>e.id===id).map(e=>e.range);
assert.deepEqual(reviewedRanges("cv26-begona-gomez"),[[1183,1184]]);
assert.deepEqual(reviewedRanges("cv26-edge-039"),[[179,186],[952,958]]);
assert.deepEqual(reviewedRanges("cv26-edge-077"),[[2182,2184]]);
assert.deepEqual(reviewedRanges("cv26-edge-093"),[[404,414],[414,421]]);
assert.deepEqual(reviewedRanges("cv26-edge-094"),[[2485,2497],[2521,2530]]);
assert.equal(reviewedItems.get("cv26-edge-077").a,"cv26-pedro-banos");
assert.equal(reviewedItems.get("cv26-edge-093").a,"cv26-villarejo");
assert.match(reviewedItems.get("cv26-edge-094").note,/no identifica a Bono/i);
for(const id of ["cv26-hsi","cv26-ariza","cv26-dgse","cv26-pujol-ferrusola"]){
 assert.equal(revised.find(e=>e.id===id).status,"identidad_por_contrastar",id);
}
const host=f01.entries.find(item=>item.id==="cv26-pedro-banos");
assert.equal(host.mode,"revisado");
assert.deepEqual(host.range,[62,68]);
assert(host.spans.map(textAt).includes("don Pedro"));
assert.match(host.episodeEvidence.contribution,/nombre completo a Pedro Baños/);
const interview=f01.entries.find(item=>item.id==="cv26-edge-001");
assert.deepEqual(interview.range,[62,68]);
assert.deepEqual(interview.spans.map(textAt),["comisario Villarejo, José Manuel","bienvenido al canal del coronel","don Pedro","agradezco la presentación"]);
assert.equal(interview.episodeEvidence.label,"Ficha del episodio F01");
const guest=f01.entries.find(item=>item.id==="cv26-villarejo");
assert.deepEqual(guest.range,[48,50]);
assert.deepEqual(guest.spans.map(textAt),["José Manuel","Villarejo"]);
for(const item of f01.entries.filter(item=>item.type==="idea")){
 const evidence=graphIdeas.get(item.id).evidence.filter(e=>e.sourceId==="F01")[item.reference-1];
 assert.deepEqual(item.range,Array.from(evidence.segmentRange),`F01: el pasaje debe conservar toda la evidencia de ${item.id}`);
 assert.equal(item.index,item.range[0]);
 assert((item.spans||[]).every(span=>span.index>=item.range[0]&&span.index<item.range[1]));
}
for(const item of f01.entries){
 if(!item.range){
  assert.equal(item.index,null,`Una ficha sin pasaje no debe apuntar a una línea: ${item.id}`);
  assert(!item.spans?.length);
  if(item.mode==="temporal")assert(item.locatorTime&&new URL(item.url).searchParams.has("t"));
 }else{
  const [start,end]=item.range;
  assert(start===item.index&&end>start&&end<=f01captions.length&&item.observation);
  for(const span of item.spans||[])assert(span.index>=start&&span.index<end&&span.start<span.end&&span.end<=f01captions[span.index].text.length);
 }
}
for(const item of f01.entries.filter(item=>item.type==="acontecimiento")){
 const event=f01timeline.get(item.id);
 assert(event?.investigation?.confirmedBy?.url===(item.documentEvidence?.url||item.url),`Contraste externo ausente en ${item.id}`);
 if(item.range)assert(additions["01"].passages[item.id]?.some(p=>String(p.range)===String(item.range))&&item.spans?.length,"Exigir pasaje propio para el acontecimiento");
 else assert.equal(item.index,null,"Un vínculo a una entidad del episodio no es un localizador del acontecimiento");
}
const externalOnly=f01.entries.filter(item=>item.mode==="externo");
assert(externalOnly.length>0);
assert(externalOnly.every(item=>item.index===null&&item.url&&!item.url.startsWith(f01review.metadata.url)),"El contexto externo no debe anclarse falsamente al vídeo");
assert(visual.includes('f${code}-analysis-map.json')&&visual.includes('Contrastes y contexto externo'));
const links=fs.readFileSync(root+"source-analysis-links.js","utf8");
// El cambio de fuente se hace en el catálogo, también en las altas futuras.
assert.doesNotMatch(html+visual, /source-tabs|data-source=|Elegir fuente|source-lead|video-link|infographic-link|["']method["']/);
assert.doesNotMatch(html+visual, /trace-heading|trace-title|trace-count|inventory-coverage|Ver un pasaje con evidencia/);
assert.match(visual, /inventory-filter/);
assert.match(html, /id="source-title"[^>]*><\/p>\s*<\/section>\s*<section id="trace"/, "El análisis debe seguir al título sin bloques intermedios");
assert.match(html, /href="\.\.\/fuentes\/"/);
const catalogWindow={};
vm.runInNewContext(links,{window:catalogWindow});
for(const code of Object.keys(config)){
 const href=catalogWindow.IdeaLabSourceAnalysis.publicEvidence(Number(code),"prueba");
 assert(href?.startsWith("/la-telarana/analisis-fuente/?f="+code+"&"),"Falta el acceso del catálogo a F"+code);
}
for(const code of ["01","95","96","97"])assert(links.includes(Number(code)+':"/la-telarana/analisis-fuente/?f='+code+'&v='+(code==="01"?"pasajes-01167":"publica-20261215")+'"'));
const progress=JSON.parse(fs.readFileSync(root+"progreso-fuentes.json","utf8"));
for(const [code,modules] of Object.entries(newModules)){
 const source=config[code],id="F"+code;
 assert(links.includes(Number(code)+':"/la-telarana/analisis-fuente/?f='+code+'&v='+(additions[code].passageAudit?"pasajes-f"+code:Number(code)>=6?"evidencia-literal":"evidencia")+'"'));
 const mapText=fs.readFileSync(root+`analisis-fuente/f${code}-analysis-map.json`,"utf8");
 assert(!/drive\.google\.com|docs\.google\.com|notebooklm\.google\.com|ide[a]?lab\.research2026@gmail\.com/i.test(mapText),`Identificador privado en ${id}`);
 const map=JSON.parse(mapText);
 const raw=modules.map(([,key])=>window[key]);
 if(additions[code])raw.push(additions[code]);
 const refs=window.IDEALAB_IDEAS_GRAPH.nodes.flatMap(idea=>(idea.evidence||[]).filter(e=>e.sourceId===id).map((e,index)=>[idea.id,index+1,e]));
 const recordIds={entidad:raw.flatMap(x=>x.nodes.map(n=>n.id)),relacion:raw.flatMap(x=>x.edges.map(n=>n.id)),idea:refs.map(x=>x[0]),acontecimiento:progress.timeline.eventsBySource[String(Number(code))]};
 for(const [type,rawIds] of Object.entries(recordIds)){
  const expectedIds=[...new Set(rawIds)].sort();
  assert.deepEqual([...new Set(map.entries.filter(x=>x.type===type).map(x=>x.id))].sort(),expectedIds,`${id}: inventario de ${type}`);
  assert.equal(map.counts[type],expectedIds.length);
 }
 assert.equal(map.source,id);
 assert.equal(map.referenceCount,map.entries.length);
 if(additions[code].passageAudit){
  const linked=new Set(map.entries.filter(e=>e.range||e.locatorTime).map(e=>e.id));
  const total=Object.values(map.counts).reduce((a,b)=>a+b,0);
  assert.deepEqual(map.passageAudit,{linked:linked.size,documentary:total-linked.size},id);
  assert(!map.entries.some(e=>["temporal","pendiente"].includes(e.mode)),id);
  const keys=new Set();
  for(const [key,note] of Object.entries(additions[code].documentNotes||{})){
   const entry=map.entries.find(e=>e.id===key);
   assert(entry?.documentNote===note&&entry.url&&!entry.locatorTime&&!entry.range,key+" documento independiente");
  }
  for(const e of map.entries){
   const key=e.id+"#"+(e.reference||1);
   assert(!keys.has(key),id+" referencia repetida "+key);
   keys.add(key);
   if(Number(code)>=5&&e.locatorTime)assert(Number.isInteger(e.lineCount)&&e.lineCount>=1,key+" sin extensión del pasaje");
   if(!e.support)continue;
   assert(e.observation&&e.url&&(e.range?e.spans?.length:e.locatorTime),key);
   if(code!=="05"){
    const time=e.time||e.locatorTime.slice(0,8);
    assert.equal(new URL(e.url).searchParams.get("t"),time.split(":").reduce((n,x)=>n*60+Number(x),0)+"s",key);
   }
  }
 }
 assert.equal(map.entries.filter(x=>x.type==="idea").length,refs.length);
 const textPath=root+`analisis-fuente/f${code}-transcript.json`;
 if(code==="05"){
  assert(source.documentary&&!fs.existsSync(textPath)&&map.captionCount===0);
  assert(map.entries.every(e=>e.index===null&&!e.range&&!e.spans));
  assert(map.entries.filter(e=>e.type==="idea").every(e=>e.mode==="archivo"&&e.locatorTime?.startsWith("Caracteres ")));
  continue;
 }
 if(source.referencesOnly){
  assert.equal(map.captionCount,0);
  assert(!fs.existsSync(textPath),id+": la transcripción íntegra no debe estar en el repositorio público");
  assert(map.entries.every(e=>e.index===null&&!e.range&&!e.spans));
  assert(map.entries.filter(e=>e.type==="idea").every(e=>e.mode==="pasaje-privado"&&/^\d\d:\d\d:\d\d(?:–\d\d:\d\d:\d\d)?$/.test(e.locatorTime)));
  assert(map.entries.some(e=>e.type==="entidad"&&e.mode==="pasaje-privado"&&e.episodeEvidence?.contribution),`${id}: localizador de la presentación y ficha editorial`);
  continue;
 }
 const txt=JSON.parse(fs.readFileSync(textPath,"utf8"));
 assert.equal(txt.source,id);
 const item=progress.sourceCatalog.entries.find(x=>x.order===Number(code));
 const audit=[...progress.inReview,...progress.reviewed].find(x=>x.order===Number(code))?.strictAudit||item.analysisCoverage.strictAudit;
 assert.equal(txt.sourceTextSha256,audit.sha256);
 assert.equal(txt.captionCount,audit.totalSegments);
 assert.equal(txt.captionCount,source.captionCount);
 assert.equal(txt.captions.length,map.captionCount);
 assert(txt.captions.every((row,i)=>row.index===i&&/^\d\d:\d\d:\d\d$/.test(row.time)&&row.end>=row.time&&typeof row.text==="string"));
 for(const [ideaId,number,evidence] of refs){
  assert.deepEqual(map.entries.find(x=>x.id===ideaId&&x.reference===number).range,[...evidence.segmentRange]);
 }
 if(source.example)assert(map.entries.find(x=>x.id===source.example)?.mode==="revisado",`${id}: ejemplo con evidencia registrada`);
 if(code==="04"){
  const person=map.entries.find(x=>x.id==="f04-gran-capitan");
  const episode=map.entries.find(x=>x.id==="f04-edge-gran-capitan-episode");
  assert.deepEqual(person.range,[155,156],"El nombre del Gran Capitán debe tener una flecha propia");
  assert.equal(txt.captions[155].time,"00:05:21");
  assert.deepEqual(person.spans.map(s=>txt.captions[s.index].text.slice(s.start,s.end)),["Gonzalo Fernández de Córdoba"]);
  assert.match(person.documentEvidence.url,/^https:\/\/pares\.cultura\.gob\.es\//);
  assert.deepEqual(episode.range,[154,156],"La introducción del personaje abarca dos líneas");
  assert(episode.spans.length===2);

  // An inventory can match a deficient source module. Start from the captions
  // and people already known from other sources, independently of F04's nodes.
  const graph=loadTelaranaGraph();
  const catalog=graph.entries.find(row=>row.order===4);
  const findName=evidenceText(txt.captions);
  const missing=[];
  for(const node of graph.nodes){
   if(node.kind!=="Persona"||!node.name.includes(" "))continue;
   // Epithets after a comma are separate references, even when the words
   // happen to start the next sentence after the full name.
   const fullName=node.name.split(/,\s+(?=(?:el|la)\s+)/i)[0];
   const mentions=findName(fullName,{allLiteral:true});
   if(!mentions.length)continue;
   const records=map.entries.filter(item=>item.type==="entidad"&&graph.aliases[item.id]===node.id);
   if(!catalog.entities.includes(node.name))missing.push(node.name);
   for(const mention of mentions){
    const marked=records.some(record=>mention.every(word=>record.spans?.some(span=>
     span.index===word.index&&span.start<=word.start&&span.end>=word.end)));
    if(!marked)missing.push(node.name+" · "+txt.captions[mention[0].index].time);
   }
  }
  assert.deepEqual(missing,[],"F04: revisar personas reconocibles en el texto ausentes del catálogo o sin pasaje");
  const napoleon=map.entries.filter(item=>item.type==="entidad"&&item.title==="Napoleón Bonaparte");
  const occurrences=txt.captions.filter(line=>/\bNapoleón\b/u.test(line.text));
  assert.equal(occurrences.length,2);
  assert.deepEqual(napoleon.map(item=>item.range),occurrences.map(line=>[line.index,line.index+1]));
  assert.deepEqual(napoleon.map(item=>item.reference),[1,2]);
  assert.deepEqual(napoleon.map(item=>item.spans.map(s=>txt.captions[s.index].text.slice(s.start,s.end))),[["Napoleón Bonaparte"],["Napoleón"]]);
  assert.deepEqual(napoleon.map(item=>item.url.split("&t=")[1]),["3718s","3735s"]);
  assert.equal(new Set(napoleon.map(item=>item.id)).size,1);
  assert.equal(graph.nodes.filter(node=>node.name==="Napoleón Bonaparte").length,1);
  assert.equal(catalog.entities.filter(name=>name==="Napoleón Bonaparte").length,1);
  assert.equal(catalog.nodes,map.counts.entidad);
  assert.equal(catalog.edges,map.counts.relacion);
  for(const record of raw[0].nodes.filter(node=>node.referenceOnly)){
   const original=graph.modules.filter(m=>m.raw!==raw[0]).flatMap(m=>m.raw.nodes||[]).find(n=>n.id===record.id&&!n.referenceOnly);
   const merged=graph.nodes.find(n=>n.id===record.id);
   assert(original&&merged,"Falta el perfil original de "+record.id);
   assert.equal(merged.source,original.source,"Conservar la procedencia de "+record.id);
  }
  const personNode=graph.nodes.find(node=>node.name==="Napoleón Bonaparte");
  assert.deepEqual(Array.from(personNode.podcastNotes.filter(n=>n.episodeId===raw[0].metadata.id),n=>n.timeSec),[3718,3735]);
  assert(personNode.podcastNotes.some(n=>n.episodeId.includes("f50-")),"Conservar las referencias previas a Napoleón");
  assert.deepEqual(map.entries.find(item=>item.id==="f04-edge-comparacion-napoleon").range,[1744,1749]);
  const bayonne=map.entries.find(item=>item.id==="f04-edge-bayona");
  assert.deepEqual(bayonne.range,[1752,1758]);
  assert.match(bayonne.documentEvidence.url,/cultura\.gob\.es/);
  assert.match(bayonne.detail,/Carlos IV/);
  assert.match(txt.captions[1755].text,/Fernando VI,/);
  assert.equal(map.entries.filter(item=>item.type==="entidad"&&item.title==="Fernando VI").length,0);
 }
 for(const item of map.entries){
  if(!item.range){assert.equal(item.index,null);continue;}
  const [start,end]=item.range;
  assert(item.observation&&start===item.index&&start<end&&end<=txt.captionCount);
  assert((item.spans||[]).every(span=>span.index>=start&&span.index<end&&span.start>=0&&span.end>span.start&&span.end<=txt.captions[span.index].text.length));
 }
}
// Compare against the graph after all modules and aliases have loaded, including
// profiles that were absent from the source's original standalone script.
const joined=loadTelaranaGraph();
// Una pertenencia es una relación de la persona con la orden, aunque haya otros vínculos.
const society="f105-jesuitas",founder="libro-espana-solucion-c04-ignacio-de-loyola";
const membersBySource={
 105:[founder,"f105-acosta","f105-belarmino"],
 106:[founder,"f105-acosta","f53-pedro-paez",..."fab jav lai sal bob rod ric pan rug bar kino kir cla poz her and".split(" ").map(p=>"f106-"+p)],
 107:[founder,"f106-jav","f106-lai","f107-ell","f107-sob","libro-espana-solucion-c03-mariana","f107-sua","f34-francisco"],
 108:[founder,"f34-francisco","f108-tc-te","f108-tc-arr","f108-tc-spa"]
};
const jesuits=new Set([...Object.values(membersBySource).flat(),"libro-espana-solucion-c03-molina"]);
const affiliations=(edges,id)=>edges.filter(e=>e.a===id&&e.b===society&&/^Pertenencia\b/.test(e.type));
assert.equal(joined.aliases["f106-paez"],"f53-pedro-paez");
assert.equal(joined.nodes.filter(n=>/^Pedro Páez\b/.test(n.name)).length,1);
for(const person of joined.nodes.filter(n=>n.kind==="Persona")){
 // Las menciones dudosas requieren revisión. Nunca crear aristas por coincidencia de texto.
 const profile=[person.subtitle,person.note,person.verifiedBiography?.text,...(person.podcastNotes||[]).map(o=>o.text)].join(" ");
 if(/\bjesuita\b|\bS\.\s*J\./i.test(profile)&&!person.nonMemberReason)jesuits.add(person.id);
}
const stradaId="libro-conde-montecristo-strada";
assert.equal(joined.nodes.find(n=>n.id===stradaId)?.religiousOrder,society);
jesuits.add(stradaId);
assert.equal(affiliations(joined.edges,stradaId)[0]?.source,"https://www.treccani.it/enciclopedia/famiano-strada/");
for(const id of jesuits)assert.equal(affiliations(joined.edges,id).length,1,"Revisar pertenencia jesuita de "+id);
for(const id of ["f105-kepler","libro-sapiens-galileo-galilei","f106-pau","f107-cat2","f42-jesus"])
 assert.equal(affiliations(joined.edges,id).length,0,"La mera relación con los jesuitas no indica pertenencia");
assert(config["108"].url.endsWith("v=0esR2KrhWE8")&&config["108"].captionCount===507,"F108 debe ser la conferencia de Teilhard");
// Lote de nombres detectados en F01–F10. Una fila puede contener varias menciones.
const nameBatch=["01","02","03","04","05","06","07","08","09","10"].map(code=>{
 const decisions=additions[code].decisions;
 assert.equal(new Set(decisions.map(d=>d.id)).size,decisions.length,"Incidencia duplicada en F"+code);
 return [decisions.length,decisions.reduce((sum,d)=>sum+d.occurrences,0)];
});
assert.deepEqual(nameBatch,[[2,2],[1,2],[8,15],[0,0],[9,32],[9,20],[21,41],[8,19],[3,7],[0,0]],"61 incidencias y 138 apariciones revisadas");
// Cruce de las transcripciones F11–F41 con los perfiles existentes.
// Cada entidad cuenta una sola vez. Las apariciones en una misma línea pueden compartir conector.
const reconciledNames={
 "11":12,"12":4,"13":3,"14":16,"16":10,"17":12,"18":12,"19":4,"20":7,
 "21":7,"22":1,"23":3,"24":6,"25":12,"26":11,"27":14,"28":16,"29":2,"30":10,"31":8,"32":4,"34":12,"35":2,"38":8,"39":11,"40":1,"41":4
};
for(const [code,minimum] of Object.entries(reconciledNames)){
 const review=additions[code], decisions=review.decisions;
 const lines=JSON.parse(fs.readFileSync(root+"analisis-fuente/f"+code+"-transcript.json","utf8")).captions;
 assert(new Set(decisions.map(d=>d.id)).size===decisions.length&&decisions.length>=minimum, "Identidades revisadas en F"+code);
 for(const {id,name,occurrences} of decisions){
  const pins=review.passages[id];
  const edge=review.edges.find(e=>e.a==="f"+code+"-episodio"&&e.b===id&&e.type.startsWith("Mención"));
  assert(edge&&pins?.length>0&&occurrences>=pins.length, "F"+code+" · "+name);
  if(Number(code)>=21){
   const profile=joined.nodes.find(node=>node.id===id);
   const notes=profile.podcastNotes.filter(note=>note.episodeId===review.metadata.id);
   assert.equal(notes.length,pins.length,"F"+code+" · menciones independientes de "+name);
   for(const pin of pins){
    const note=notes.find(n=>n.transcriptLocator?.segmentIndex===pin.range[0]&&n.transcriptLocator.endSegmentExclusive===pin.range[1]);
    assert(note&&note.text===pin.observation&&note.audioVerified===false,"F"+code+" · procedencia de "+name);
    assert.equal(note.transcriptLocator.unit,review.metadata.documentLines?"document_lines":"caption_segments");
    assert.equal(note.timeSec,review.metadata.documentLines?null:pin.time.split(":").reduce((v,x)=>v*60+Number(x),0));
   }
  }
  assert.deepEqual(review.passages[edge.id],pins,"F"+code+" · falta cotejar la mención de "+name);
  for(const {range:[a,b],time,spans,observation} of pins){
   assert.equal(time,lines[a].time);
   assert.equal(a,spans[0].index);
   assert.equal(b,spans.at(-1).index+1);
   const phrase=spans.map(s=>lines[s.index].text.slice(s.start,s.end)).join(" ");
   assert(observation.includes("«"+phrase+"»"),"F"+code+" · palabras subrayadas de "+name);
  }
 }
}
// Un mismo apellido o el nombre de un buque no identifican por sí solos a una persona.
for(const [code,expected,other] of [
 ["21","Canal de Isabel II","f04-isabel-ii"], ["30","Isabel II del Reino Unido","f04-isabel-ii"],
 ["31","USS Gerald R. Ford","sf1821-gerald-ford"]
]){
 const cases=additions[code].decisions;
 assert(cases.some(d=>d.name===expected)&&!cases.some(d=>d.id===other),"F"+code+" · "+expected);
}
const familyMap=JSON.parse(fs.readFileSync(root+"analisis-fuente/f28-analysis-map.json","utf8"));
for(const name of ["Fred Trump","Melania Trump"]){
 const person=additions["28"].decisions.find(d=>d.name===name);
 for(const pin of additions["28"].passages[person.id]){
  for(const span of pin.spans){
   assert(!familyMap.entries.some(e=>["on-donald-trump","f28-episode-trump"].includes(e.id)&&
    e.spans?.some(s=>s.index===span.index&&s.start<span.end&&span.start<s.end)),"F28 · apellido de "+name);
  }
 }
}
assert(!additions["11"].decisions.some(d=>d.id==="f13-hernandez"),"El ministro y el historiador son personas distintas");
assert(additions["16"].passages[additions["16"].decisions.find(d=>d.name==="Elon Musk").id].some(p=>p.range[1]===p.range[0]+2),"F16 · nombre partido entre dos subtítulos");
for(const name of ["Juan Manuel de Prada","María Calvo","Marcelo Gullo","Jacques Philippe","Higinio Marín"]){
 const {id}=additions["17"].decisions.find(d=>d.name===name);
 assert(additions["17"].edges.some(e=>e.b===id&&e.type==="Mención publicitaria"),"F17 · cuña de "+name);
}
// En F11 se menciona tanto al responsable del golpe de 1923 como al fundador de Falange.
const coup=additions["11"].decisions.find(d=>d.name==="Miguel Primo de Rivera");
assert.deepEqual(Array.from(additions["11"].passages[coup.id],p=>p.range[0]),[669,671,673,676]);
for(const [code,label,spelling] of [["14","Alex Karp","Alex Carp"],["16","Larry Ellison","Larry Elison"],["20","Winston Churchill","Wiston Churchill"]]){
 const match=additions[code].decisions.find(d=>d.name===label);
 assert(additions[code].passages[match.id].some(p=>p.observation.includes("«"+spelling+"»")), "F"+code+" · grafía del subtítulo de "+label);
}
for(const [code,review] of Object.entries(additions)){
 const source="F"+code;
 const map=JSON.parse(fs.readFileSync(root+"analisis-fuente/f"+code+"-analysis-map.json","utf8"));
 const active=joined.tracker.filter(joined.nodes,joined.edges,new Set(["f"+Number(code)]));
 const ids=type=>new Set(map.entries.filter(e=>e.type===type).map(e=>joined.aliases[e.id]||e.id));
 const entities=ids("entidad"),relations=ids("relacion"),events=ids("acontecimiento");
 for(const n of active.nodes)assert(entities.has(n.id),source+" falta perfil "+n.id);
 for(const e of active.edges)assert(relations.has(e.id)||e.relationEvidence?.some(v=>relations.has(v.id)),source+" falta vínculo "+e.id);
 const projected=new Set(active.edges.flatMap(e=>[e.id,...(e.relationEvidence||[]).map(ev=>ev.id)]));
 for(const e of map.entries.filter(item=>item.type==="relacion"))assert(projected.has(e.id),source+" el filtro perdió el vínculo "+e.id);
 if(code==="05"){
  for(const year of ["2020","2025"]){
   const key="f05-hc-borme-"+year;
   assert(active.nodes.some(n=>n.id===key&&n.name.includes(year)&&n.source.includes("BORME-A-"+year)),"F05 asiento perdido "+year);
  }
  assert(active.edges.some(e=>e.id==="f05-audit8-3"&&e.a!==e.b),"F05 sucesión registral sin extremos distintos");
 }
 for(const event of f01timeline.values())if(event.investigation?.sourceOrder===Number(code))assert(events.has(event.id),source+" falta hito "+event.id);
 const covered=map.entries.flatMap(e=>(e.conceptLinks||[]).map(edge=>edge.id));
 const expected=window.IDEALAB_IDEAS_GRAPH.edges.flatMap(edge=>edge.evidence.filter(e=>e.sourceId===source).map(()=>edge.id));
 assert.deepEqual(covered.sort(),Array.from(expected).sort(),source+" relaciones conceptuales");
 // Cada extremo del vínculo debe aparecer en su idea y en su pasaje original.
 if(code==="92"||code==="93"||code==="94"){
  for(const edge of window.IDEALAB_IDEAS_GRAPH.edges.filter(x=>x.evidence.some(e=>e.sourceId===source))){
   assert.equal(edge.evidence.length,2,edge.id);
   for(const [i,id] of [edge.from,edge.to].entries()){
    const item=map.entries.find(x=>x.type==="idea"&&x.id===id&&x.conceptLinks?.some(c=>c.id===edge.id));
    assert(item&&edge.evidence[i].sourceId===source,edge.id);
    assert.deepEqual(item.originalRange,Array.from(edge.evidence[i].segmentRange),edge.id);
    const link=item.conceptLinks.find(c=>c.id===edge.id);
    assert.equal(link.from,graphIdeas.get(edge.from).title);
    assert.equal(link.to,graphIdeas.get(edge.to).title);
    assert.equal(link.note,edge.note);
    assert.equal(link.kind,edge.kind);
   }
  }
 }
 const audit=progress.sourceCatalog.entries.find(s=>s.order===Number(code)).passageReview;
 assert.deepEqual(map.counts,audit.inventory);
 assert.equal(review.decisions.length,audit.nameCases);
 for(const {id,name} of review.decisions){
  assert(entities.has(joined.aliases[id]||id),source+" identidad ausente para "+name);
  assert(review.passages[id]?.length,source+" falta referencia para "+name);
  assert(review.passages[id].some(pin=>pin.spans?.length),source+" nombre sin marcar para "+name);
 }
 for(const [id,pins] of Object.entries(review.passages)){
  for(const pin of pins){
   const first=pin.range[0]+1,last=pin.range[1];
   const locator=code==="05"?(first===last&&review.passageAudit?"Línea "+first:"Líneas "+first+"–"+last)+" de la copia privada":pin.time;
   assert(map.entries.some(e=>e.id===id&&e.observation===pin.observation&&(e.range?String(e.range)===String(pin.range):e.locatorTime?.startsWith(locator))),source+" pasaje perdido "+id);
  }
 }
}
assert(additions["01"].decisions.some(e=>e.id==="f01-hospital-maranon"&&e.name==="Gregorio Marañón"));
assert(!f01.entries.some(e=>e.id==="f12-maranon"));
const transcript=JSON.parse(fs.readFileSync(root+"analisis-fuente/f95-transcript.json","utf8"));
assert.equal(transcript.captions[0].time,"0:00");
assert.equal(transcript.captions.at(-1).time,"50:54");
const pages=fs.readFileSync(".github/workflows/pages.yml","utf8");
assert(pages.includes("cp la-telarana/analisis-fuente/index.html")&&pages.includes("f01-transcript.json")&&pages.includes("f01-analysis-map.json")&&pages.includes("f96-transcript.json")&&pages.includes("f97-transcript.json dist/la-telarana/analisis-fuente/")&&pages.includes("node scripts/test_telarana_source_visuals.mjs"));
assert(pages.includes("for source in 02 03 04")&&pages.includes("for source in 05 06 07 08 09 10")&&pages.includes('test ! -e "dist/la-telarana/analisis-fuente/f${source}-transcript.json"'));
console.log("OK: inventarios y evidencias de F01–F10, prueba del Gran Capitán y textos privados excluidos de Pages.");

import {createHash} from "node:crypto";
// Las dos redes, la línea del tiempo y la lectura deben identificar los mismos pasajes.
const publicReadings=progress.sourceCatalog.entries.filter(s=>s.order>=98&&s.order<=108&&s.tracking.initiated);
assert.deepEqual(newPublicSources.slice().sort(),publicReadings.map(r=>String(r.order)).sort());
const dateEvents=JSON.parse(fs.readFileSync("linea-historia/estudios-telarana.json","utf8")).items;
const createReader=pages.indexOf("mkdir -p dist/la-telarana/analisis-fuente");
assert(createReader>=0,"Falta crear el directorio de análisis de fuentes");
// En las lecturas recuperadas se comprueban las identidades ya fusionadas,
// el texto de cada lote y todas las referencias individuales de una misma idea.
// En textos sin tiempo se omite la cabecera administrativa del original.
// Fijar por separado el inicio y la huella de la parte visible del primer lote.
// Los demás lotes se validan directamente contra las huellas del catálogo.
const untimedText = {
 "41":[260,"48a4624606ad2b173585444d11eadbb7da5c7607f39b7b9c5b82c6b3f9a96c30"],
 "40":[250,"475309debc83034e6c85dcd207b87180c839c3caea74d9001d97fd370a911a35"],
 "39":[318,"2e1f26b9c9132334bcc7bbb2706659ff775edd9e2329a0e84dc58d05e2245e4f"],
 "38":[317,"51af1a94679f15832871796990dbb2fe56af9716c141b115c60fbdf1ebe9fddd"],
 "37":[302,"29917d9343004880c7bf697d4b72f6cfccb2fadf716f54d263a808942d72e669"],
 "35":[297,"846882b2de6b0c2638a344ab0193f70d3845e0dfa15226e4954fb5d116f24aae"],
 "34":[278,"af5870e3668afdcd5cc99f2a90d10f3a8c147f79f6ab994ebcfec529571e2461"],
 "33":[292,"7a14b97a2869152d32a027b7a9e1dad23d5734f9929f58ec6c7b49fffd75a909"],
 "32":[325,"a84db0335aecb2e6893e8aebec696cef9fbca971156bf08e9efb7b83d9937e07"],
 "25":[304,"e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"],
};
for(const code of archiveReadings){
 const F="F"+code, data=config[code], prefix=root+"analisis-fuente/f"+code;
 const transcript=JSON.parse(fs.readFileSync(prefix+"-transcript.json","utf8"));
 const map=JSON.parse(fs.readFileSync(prefix+"-analysis-map.json","utf8"));
 const canonical=progress.sourceCatalog.entries.find(s=>s.order===Number(code)).canonicalDriveReview;
 const lines=transcript.captions;
 assert(pages.includes("for source in 02 03 04 "+archiveReadings.join(" ")+"; do"));
 assert(links.includes('/analisis-fuente/?f='+code+'&'));
 assert.equal(map.source,F); assert.equal(transcript.source,F);
 assert.equal(map.referenceCount,map.entries.length);
 assert.equal(map.captionCount,lines.length); assert.equal(data.captionCount,lines.length);
 assert.equal(transcript.captionCount,lines.length);
 assert.equal(transcript.sourceTextSha256,canonical.sha256);
 assert(data.evidence&&!data.referencesOnly&&data.infographic);
 assert(!/drive\.google\.com|docs\.google\.com|\/Users\/|file:\/\//i.test(JSON.stringify([map,transcript])));
 const sourceRow=progress.sourceCatalog.entries.find(s=>s.order===Number(code));
 const timed=sourceRow.timedTranscriptReview;
 const document=data.documentary, untimed=untimedText[code];
  const raw=document?lines.map(x=>x.text+(untimed?"":"\n")).join(""):null;
  const offset=untimed?.[0]||0;
 // Las ediciones con prefijos originales conservan la notación de YouTube
 // para reconstruir cada lote de Drive, además de la hora normalizada del visor.
 const prefixOffsets={
  "94":"3b4b600009a24929ac0e3297423d9efd4139ab32a7acd7c0250b715babeba241",
  "93":"47958ee2384ad43567a6d22cd4666563ac7546670ea7118b6e33011df726d348",
  "92":"362fd6d241da3f0b53db8da68cd11fc94ff92d6f556296f163f552f732ef369a",
  "82":"d28e1d8c6f1ea70b92c4e805aaa8fac00d1aa1776be280079eace9d00bb84a9d",
  "81":"32c594be2b763525d20b8525508e554d7845379404e7371e11aac7da6758eb67",
  "80":"d5d49293614171317e336c5227328ca3e2b7380df6a7ebc380be6341817dc6b0",
  "79":"7b595f3c0294f78e7d357ac88c29e73986fa69b71a61b841f894af697812fa0e",
  "78":"24841841afffc11b5c3c4a9f809640adf436e4f5326702d0a4e13e8e13b74862",
  "77":"ca6d21833ec68447cdea33ef9e9d3ac38bdf4ba68de604b69cd032a03fa69fa7",
  "76":"a63f35229bf6bee675d5298019a6663d8379a4782524ac32a4293cabc2bc9931",
  "75":"34652f4189d2b5ba51d77d2a9a2f0202417ee633a1b7c2dd5eebe5ba6c018d7c",
 };
 const prefixed=Object.hasOwn(prefixOffsets,code);
 if(prefixed){
  assert(!document&&!untimed&&!data.untimed&&!timed&&canonical.unit==="caption_segments");
  assert.equal(data.url,"https://www.youtube.com/watch?v="+sourceRow.videoId);
  assert.equal(createHash("sha256").update(JSON.stringify(lines.map(x=>x.sourceStart))).digest("hex"),prefixOffsets[code]);
  for(const [i,x] of lines.entries()){
   const m=/^\[?(\d+:\d\d(?::\d\d)?)/.exec(x.sourcePrefix);
   assert(m&&x.index===i&&x.text.trim()&&!/[\r\n]/.test(x.sourcePrefix+x.text));
   const parts=m[1].split(":").map(v=>v.padStart(2,"0"));
   if(parts.length===2)parts.unshift("00");
   assert.equal(x.time,parts.join(":"));
   assert(/^\d\d:[0-5]\d:[0-5]\d$/.test(x.time)&&(!i||x.time>=lines[i-1].time));
   assert(Number.isSafeInteger(x.sourceStart)&&x.sourceStart-x.sourcePrefix.length>=(!i?0:lines[i-1].sourceStart+lines[i-1].text.length+1));
  }
 }
 if(timed){
  // Conservar la edición leída por caracteres y comprobar por separado la edición minutada.
  assert(!document&&!untimed&&!data.untimed&&canonical.unit==="characters");
  assert(timed.readbackVerified&&timed.unit==="caption_segments"&&timed.source==="YouTube");
  assert.equal(timed.videoId,sourceRow.videoId);
  assert.equal(data.url,"https://www.youtube.com/watch?v="+sourceRow.videoId);
  assert.equal(timed.sourceTextSha256,canonical.sha256);
  assert.equal(timed.totalUnits,lines.length);
  assert.equal(timed.first,lines[0].time);
  assert.equal(timed.last,lines.at(-1).time);
  const payload=lines.map((c,i)=>{
   assert(c.index===i&&/^\d{2}:[0-5]\d:[0-5]\d$/.test(c.time)&&c.text.trim()&&!c.text.includes("\n"));
   assert(!i||c.time>=lines[i-1].time);
   return "["+c.time+"] "+c.text;
  });
  assert.equal(createHash("sha256").update(payload.join("\n")).digest("hex"),timed.sha256);
  assert.equal(transcript.timedTextSha256,timed.sha256);
  let cursor=0;
  for(const batch of timed.batches){
   assert(batch.start===cursor&&batch.end>cursor&&batch.end<=lines.length);
   assert.equal(createHash("sha256").update(payload.slice(cursor,batch.end).join("\n")).digest("hex"),batch.sha256);
   cursor=batch.end;
  }
  assert.equal(cursor,lines.length);
 }else if(data.brief){
  assert(code==="49"&&document&&data.publicDocument&&!data.untimed&&!timed&&!sourceRow.videoId);
  assert.equal(transcript.kind,"sintesis_documental");
  assert(lines.length>0&&lines.every((x,i)=>x.index===i&&x.time==="§ "+(i+1)&&x.text.trim()&&!x.end));
  assert.equal(createHash("sha256").update(raw).digest("hex"),transcript.summarySha256);
  assert.equal(transcript.summarySha256,"ab052eea2232ba302b075fe416629899c492952ea5e0abd4e708a2dbf889491a");
  assert.notEqual(transcript.summarySha256,canonical.sha256);
  assert(!/googleusercontent|notebooklm\.google|@gmail|https?:|\/Users\/|\?si=/i.test(raw));
 }else{
  assert.equal(!!data.untimed,!!untimed);
  if(untimed){
   assert(document&&data.publicDocument&&canonical.unit==="characters");
   assert.equal(transcript.bodyStart,offset);
   assert(offset>0&&offset<=canonical.batches[0].end);
   assert(lines.every((x,i)=>x.index===i&&x.time==="L. "+(i+1)&&x.text.trim()&&!x.end));
   assert.equal(transcript.firstTextSha256,untimed[1]);
  }
  assert.equal(document?raw.length+offset:lines.length,canonical.totalUnits);
  for(const b of canonical.batches){
   const payload=document?raw.slice(Math.max(0,b.start-offset),b.end-offset):lines.slice(b.start,b.end).map(x=>prefixed?x.sourcePrefix+x.text:"["+x.time+" → "+x.end+"] "+x.text).join("\n");
   const expectedHash=untimed&&b.start===0?untimed[1]:b.sha256;
   assert.equal(createHash("sha256").update(payload).digest("hex"),expectedHash,F+" · lote "+b.start);
  }
 }
 // Un nombre puede aparecer en las notas de una obra sin que se haya marcado a su autor.
 // Comprobar la identidad y el intervalo de cada referencia, además del recuento.
 if((prefixed||timed||data.brief)&&sourceRow.passageReview){
  const review=additions[code];
  assert.deepEqual(map.counts,sourceRow.passageReview.inventory);
  assert.equal(review.decisions.length,sourceRow.passageReview.nameCases);
  for(const [id,pins] of Object.entries(review.passages)){
   const refs=map.entries.filter(e=>e.id===id);
   assert.equal(refs.length,pins.length,F+" · "+id);
   for(const [i,pin] of pins.entries()){
    const ref=refs.find(e=>e.reference===i+1);
    assert(ref&&ref.range&&ref.spans.length,F+" · falta pasaje de "+id);
    assert.equal(lines[ref.index].time,pin.time);
    assert.equal(JSON.stringify([ref.range,ref.spans]),JSON.stringify([pin.range,pin.spans]),F+" · palabras de "+id);
   }
  }
 }
 if(code==="76"){
  // El sultán y ambos monarcas se identifican por contexto. No convertir
  // «Iglesia Armenia» en una mención del país ni perder variantes del subtítulo.
  const refs=id=>map.entries.filter(e=>e.id===id);
  const words=e=>e.spans.map(p=>lines[p.index].text.slice(p.start,p.end)).join(" ");
  for(const id of ["f100-arm","f76-rev-f100-arm"]){
   assert.deepEqual(refs(id).map(e=>e.index),[561]);
  }
  for(const id of ["f76-segunda-intifada","f76-ref-segunda-intifada"]){
   assert(refs(id).some(e=>e.index===507&&words(e).includes("segunda intifada")));
  }
  for(const id of ["f76-drusos","f76-ref-drusos"]){
   for(const i of [524,525])assert(refs(id).some(e=>e.spans?.some(p=>p.index===i&&lines[i].text.slice(p.start,p.end).includes("druzos"))));
  }
  for(const id of ["f76-universidad-ratisbona","f76-ref-universidad-ratisbona"]){
   assert(refs(id).some(e=>String(e.range)==="753,755"&&/Ratisbona.*universidad/.test(words(e))&&e.documentEvidence?.url));
  }
  for(const id of ["f04-isabel-i","f04-fernando-ii","f76-bayezid-ii","f76-patriarcado-griego","f76-imprenta-1493","f76-sef-print","study-f76-imprenta-1493"]){
   assert(refs(id).some(e=>e.range&&e.documentEvidence?.url&&e.support==="mixta"),F+" · falta el pasaje o el documento de "+id);
  }
 }
 if(code==="44"||code==="52"){
  const personas=map.entries.filter(e=>e.type==="entidad");
  for(const line of lines){
   for(const m of line.text.matchAll(/\bSuetonio\b/gi)){
    assert(personas.some(e=>e.id==="f66-suetonio"&&e.spans?.some(s=>s.index===line.index&&s.start===m.index&&s.end===m.index+m[0].length)),F+" · autor en "+line.time);
   }
  }
  const cubre=(id,index)=>personas.some(e=>e.id===id&&e.spans?.some(s=>s.index===index));
  if(code==="44"){
   assert(cubre("f44-tiberio-graco",320)&&cubre("f68x-tiberio",475)&&!cubre("f68x-tiberio",320));
  }else{
   assert(cubre("f52-apio-claudio-craso",761)&&cubre("f52-marco-claudio",760)&&cubre("f50-claudio",947));
   assert(![286,732,760,761,1521,1681].some(index=>cubre("f50-claudio",index)));
  }
 }
 if(code==="75"){
  const holiday="f75-dia-de-san-jose";
  const entry=map.entries.find(e=>e.id===holiday);
  assert.equal(joined.nodes.find(n=>n.id===holiday)?.kind,"Acontecimiento","F75 se refiere a una festividad");
  assert.equal(entry?.subtitle,"Acontecimiento");
  assert.equal(lines[entry.index].time,"02:12:00");
  const span=entry.spans[0];
  assert.equal(lines[span.index].text.slice(span.start,span.end).toLowerCase(),"día de san josé");
 }
 const active=joined.tracker.filter(joined.nodes,joined.edges,["f"+code]);
 const ev=[...graphIdeas.values()].flatMap(i=>i.evidence.filter(e=>e.sourceId===F).map(e=>[i.id,e]));
 const ids={entidad:active.nodes.map(x=>x.id),relacion:active.edges.map(x=>x.id),idea:ev.map(([id])=>id),acontecimiento:progress.timeline.eventsBySource[code]||[]};
 const seen=new Set(),located=new Set();
 for(const [type,expected] of Object.entries(ids)){
  const found=map.entries.filter(e=>e.type===type);
  assert.deepEqual(new Set(found.map(e=>e.id)),new Set(expected),F+" · "+type);
  assert.equal(map.counts[type],new Set(expected).size);
  if(type==="idea"){
   assert.equal(found.length,ev.length);
   if(untimed){
    const starts=[];
    let next=offset;
    for(const line of lines){starts.push(next);next+=line.text.length}
    for(const [id,e] of ev){
     const item=found.find(x=>x.id===id&&x.detail===e.anchor);
     const [a,b]=e.characterRange;
     assert(a>=offset&&b<=canonical.totalUnits&&b>a,id);
     assert.deepEqual(item.range,[starts.findLastIndex(i=>i<=a),starts.findLastIndex(i=>i<b)+1],id);
     const text=item.spans.map(s=>lines[s.index].text.slice(s.start,s.end)).join("");
     assert.equal(text,raw.slice(a-offset,b-offset),id);
    }
   }
   if(prefixed){
    for(const [id,e] of ev){
     const x=found.find(x=>x.id===id&&String(x.originalRange)===String(e.characterRange||e.segmentRange));
     assert(x?.range&&x.spans?.length,id);
     // El texto puede incluir encabezados que no son subtítulos. Solo se
     // marcan los caracteres que solapan el pasaje dentro de cada línea.
     const [a,b]=x.originalRange;
     assert(a>=0&&a<b);
     const selected=e.characterRange?lines.filter(c=>c.sourceStart<b&&c.sourceStart+c.text.length>a):lines.slice(a,b);
     assert(selected.length&&(!e.segmentRange||b<=lines.length),id);
     assert.deepEqual(x.range,[selected[0].index,selected.at(-1).index+1],id);
     assert.deepEqual(x.spans,selected.map(c=>({index:c.index,
      start:e.characterRange?Math.max(0,a-c.sourceStart):0,
      end:e.characterRange?Math.min(c.text.length,b-c.sourceStart):c.text.length
     })),id);
    }
   }else if(timed||data.brief){
    for(const [id,e] of ev){
     const x=found.find(x=>x.id===id&&String(x.originalRange)===String(e.characterRange));
     assert(x?.range&&x.spans?.length&&x.spans[0].index===x.range[0]&&x.spans.at(-1).index===x.range[1]-1,id);
     assert(x.originalRange[0]>=0&&x.originalRange[1]<=canonical.totalUnits&&x.originalRange[1]>x.originalRange[0]);
    }
   }else for(const [id,e] of ev)assert(found.some(x=>x.id===id&&(document?x.detail===e.anchor:String(x.range)===String(e.segmentRange))),id+" · falta "+e.anchor);
  }
 }
 for(const item of map.entries){
  const key=(item.linkId||item.id)+(item.reference>1?"-ref-"+item.reference:"");
  assert(!seen.has(key),key); seen.add(key);
  assert(item.url.startsWith("https://")&&item.observation);
  if(item.index===null){
   assert(["externo","ficha","documental"].includes(item.mode)&&item.sourceLabel&&!item.range);
   continue;
  }
  if(timed||prefixed){
   const seconds=lines[item.index].time.split(":").reduce((v,t)=>60*v+Number(t),0);
   assert.equal(item.url,data.url+"&t="+seconds+"s",key);
  }
  located.add(item.type+"/"+item.id);
  const [a,b]=item.range;
  assert(item.index===a&&a>=0&&b>a&&b<=lines.length,key);
  if(item.type!=="idea")assert(item.spans?.length,key);
  for(const p of item.spans||[]){
   assert(p.index>=a&&p.index<b&&p.start>=0&&p.start<p.end&&p.end<=lines[p.index].text.length,key);
  }
 }
 assert.equal(map.passageAudit.linked,located.size);
 assert.equal(map.passageAudit.documentary+located.size,Object.values(map.counts).reduce((a,b)=>a+b,0));
 console.log(F, map.counts, map.referenceCount+" referencias cotejadas");
}
for(const item of publicReadings){
 const copyReader=pages.indexOf(`cp la-telarana/analisis-fuente/f${item.order}-transcript.json la-telarana/analisis-fuente/f${item.order}-analysis-map.json dist/la-telarana/analisis-fuente/`);
 assert(copyReader>createReader,`F${item.order} debe copiarse después de crear su directorio en Pages`);
 const code=String(item.order),f="f"+code,F="F"+code;
 const ideas={nodes:[],edges:[]},w={IDEALAB_IDEAS_GRAPH:ideas};
 for(const file of ["fuente-"+code+"-revision.js","ideas/data-"+f+"-review.js"])
  vm.runInNewContext(fs.readFileSync(root+file,"utf8"),{window:w},{filename:file});
 const source=w["IDEA_TELARANA_"+F+"_REVIEW"];
 const data=suffix=>JSON.parse(fs.readFileSync(root+"analisis-fuente/"+f+suffix+".json","utf8"));
 const text=data("-transcript"),map=data("-analysis-map"),audit=item.canonicalDriveReview;
 const required=new Set(membersBySource[item.order]||[]);
 for(const node of source.nodes)if(node.religiousOrder===society||jesuits.has(joined.aliases[node.id]||node.id))required.add(node.id);
 const scope=joined.tracker.filter(joined.nodes,joined.edges,new Set([f]));
 if(item.order===108){
  const retired="7er-QZfaHB0";
  assert(!JSON.stringify([source,ideas,map]).includes(retired),"F108 arrastra datos de la fuente retirada");
  assert(!dateEvents.some(e=>e.investigation.sourceOrder===108&&e.investigation.sourceUrl.includes(retired)));
  for(const node of joined.nodes)for(const note of node.podcastNotes||[]){
   if(note.sourceOrder===108)assert(note.source.includes(item.videoId),"F108 recibe una mención de otro vídeo");
  }
 }
 for(const id of required){
  assert.equal(source.nodes.find(n=>n.id===id)?.kind,"Persona",F+" identidad de "+id);
  assert.equal(source.nodes.find(n=>n.id===society)?.name,"Compañía de Jesús");
  const matches=affiliations(source.edges,id);
  assert.equal(matches.length,1,F+" pertenencia jesuita de "+id);
  assert(matches[0].podcastNotes.length>0);
  assert.equal(affiliations(scope.edges,joined.aliases[id]||id).length,1,F+" pertenencia ausente al filtrar "+id);
  for(const entry of map.entries.filter(e=>e.id===matches[0].id)){
   assert.equal(entry.subtitle,matches[0].type);
   if(item.order===105)assert(entry.support==="mixta"&&entry.documentEvidence?.url.startsWith("https://"));
  }
 }
 assert(source.metadata.transcriptInventory);
 assert.equal(config[code].url,item.sourceUrl);
 assert.equal(source.metadata.sourceOrder,item.order);
 assert.equal(text.source,F);assert.equal(map.source,F);
 assert.equal(map.captionCount,audit.totalUnits);
 assert.equal(config[code].captionCount,audit.totalUnits);
 assert.equal(text.captions.length,audit.totalUnits);
 const raw=text.captions.map((line,i)=>{
  assert.equal(line.index,i);
  const tc=line.time.replace(/^00:/,"").replace(/^0(?=\d:)/,"");
  return "["+tc+"] "+line.text;
 });
 const hash=lines=>createHash("sha256").update(lines.join("\n")).digest("hex");
 assert.equal(hash(raw),audit.ingestionCheck.sha256,F+" texto o marcas alteradas");
 for(const lot of audit.batches)assert.equal(hash(raw.slice(lot.start,lot.end)),lot.sha256,F+" lote alterado");
 assert.deepEqual(JSON.parse(JSON.stringify(ideas.sourceProgress[F])),audit);
 const eventIds=progress.timeline.eventsBySource[code];
 const dates=eventIds.map(id=>dateEvents.find(d=>d.id===id));
 for(const event of dates)assert(event?.investigation?.confirmedBy?.url.startsWith("https://"));
 for(const [type,src] of Object.entries({entidad:source.nodes,relacion:source.edges,idea:ideas.nodes,acontecimiento:dates})){
  const found=map.entries.filter(e=>e.type===type);
  assert.equal(map.counts[type],src.length,F+" "+type);
  assert.deepEqual(new Set(found.map(e=>e.id)),new Set(src.map(e=>e.id)),F+" identidad de "+type);
  if(type!=="acontecimiento")for(const obj of src){
   const evidence=type==="idea"?obj.evidence.map(e=>e.segmentRange):obj.podcastNotes.map(o=>o.transcriptLocator.segmentRange);
   assert.deepEqual(found.filter(e=>e.id===obj.id).map(e=>e.range.join()).sort(),Array.from(evidence,x=>x.join()).sort(),F+" "+obj.id);
  }
 }
 assert.deepEqual(new Set(map.entries.flatMap(e=>(e.conceptLinks||[]).map(r=>r.id))),new Set(ideas.edges.map(r=>r.id)));
 assert.equal(map.referenceCount,map.entries.length);
 assert.equal(map.passageAudit.documentary,0);
 assert.equal(map.passageAudit.linked,new Set(map.entries.map(x=>x.id)).size);
 for(const ref of map.entries){
  const [a,b]=ref.range;
  assert(a===ref.index&&a>=0&&b<=text.captions.length&&b>a&&ref.observation&&ref.spans.length>0,ref.id);
  for(const span of ref.spans)assert(span.index>=a&&span.index<b&&span.start>=0&&span.end>span.start&&span.end<=text.captions[span.index].text.length,ref.id);
  const dest=new URL(ref.url);
  assert.equal(dest.searchParams.get("v"),item.videoId);
  assert.equal(dest.searchParams.get("t"),text.captions[a].time.split(":").reduce((z,p)=>z*60+Number(p),0)+"s");
 }
 console.log(F, map.counts, map.referenceCount+" pasajes con identidad y cobertura verificadas");
}
