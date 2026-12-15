import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const root="la-telarana/";
const window={};
const context={window};
for(const name of ["ideas/data.js","podcast-coronel-villarejo-2026.js","fuente-95-alex-karp.js","fuente-96-thiel-douthat.js","fuente-97-araghchi-carlson.js","ideas/data-f95-review.js","ideas/data-f96-review.js","ideas/data-f97-review.js","analisis-fuente/visual-data.js"])
 vm.runInNewContext(fs.readFileSync(root+name,"utf8"),context,{timeout:10000,filename:name});

const config=window.IDEA_TELARANA_SOURCE_VISUALS;
assert(!("privateVisual" in config["95"]),"La vista F95 ya no depende de la previsualización PDF de Drive");
assert.deepEqual(Object.keys(config).sort(),["01","95","96","97"].sort());
const graphIdeas=new Map(window.IDEALAB_IDEAS_GRAPH.nodes.map(item=>[item.id,item]));
let count=0;
for(const code of Object.keys(config)){
 const source=config[code],review=window[source.review];
 assert(review&&(code==="01"||review.metadata.sourceOrder===Number(code)));
 assert(review.metadata.url.startsWith("https://www.youtube.com/watch?v="));
 if(source.infographic){assert(source.infographic.startsWith("/la-telarana/infografias/f"+code+"-"));assert(fs.statSync("."+source.infographic).size>1000);}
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
const links=fs.readFileSync(root+"source-analysis-links.js","utf8");
for(const code of ["01","95","96","97"])assert(links.includes(Number(code)+':"/la-telarana/analisis-fuente/?f='+code+'&v=publica-20261215"'));
const transcript=JSON.parse(fs.readFileSync(root+"analisis-fuente/f95-transcript.json","utf8"));
assert.equal(transcript.captions[0].time,"0:00");
assert.equal(transcript.captions.at(-1).time,"50:54");
const pages=fs.readFileSync(".github/workflows/pages.yml","utf8");
assert(pages.includes("cp la-telarana/analisis-fuente/index.html")&&pages.includes("f01-transcript.json")&&pages.includes("f96-transcript.json")&&pages.includes("f97-transcript.json dist/la-telarana/analisis-fuente/")&&pages.includes("node scripts/test_telarana_source_visuals.mjs"));
console.log("OK: "+count+" conexiones visuales F01/F95–F97 con texto literal, tiempo y elementos del grafo.");
