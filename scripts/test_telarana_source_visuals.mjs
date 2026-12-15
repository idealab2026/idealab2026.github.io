import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const root="la-telarana/";
const window={IDEALAB_IDEAS_GRAPH:{nodes:[],edges:[],sourceProgress:{}}};
const context={window};
for(const name of ["fuente-95-alex-karp.js","fuente-96-thiel-douthat.js","fuente-97-araghchi-carlson.js","ideas/data-f95-review.js","ideas/data-f96-review.js","ideas/data-f97-review.js","analisis-fuente/visual-data.js"])
 vm.runInNewContext(fs.readFileSync(root+name,"utf8"),context,{timeout:10000,filename:name});

const config=window.IDEA_TELARANA_SOURCE_VISUALS;
assert(!("privateVisual" in config["95"]),"La vista F95 ya no depende de la previsualización PDF de Drive");
assert.deepEqual(Object.keys(config),["95","96","97"]);
const graphIdeas=new Map(window.IDEALAB_IDEAS_GRAPH.nodes.map(item=>[item.id,item]));
let count=0;
for(const code of Object.keys(config)){
 const source=config[code],review=window[source.review];
 assert(review&&review.metadata.sourceOrder===Number(code));
 assert(review.metadata.url.startsWith("https://www.youtube.com/watch?v="));
 assert(source.infographic.startsWith("/la-telarana/infografias/f"+code+"-"));
 assert(fs.statSync("."+source.infographic).size>1000);
 const episode=review.nodes.find(item=>item.kind==="Fuente"&&Array.isArray(item.podcastNotes));
 const notes=new Map(episode.podcastNotes.map(item=>[item.title,item]));
 const entities=new Map(review.nodes.map(item=>[item.id,item]));
 let previous=-1;
 for(const [noteTitle,ideaId,entityId] of source.rows){
  const note=notes.get(noteTitle),idea=graphIdeas.get(ideaId),entity=entities.get(entityId);
  assert(note&&idea&&entity,code+": falta el pasaje, la idea o la entidad de "+noteTitle);
  assert(idea.source.sourceId==="F"+code);
  assert(note.source.startsWith(review.metadata.url+"&t="));
  const index=note.transcriptLocator.segmentIndex,range=idea.evidence[0].segmentRange;
  assert(index>=previous,code+": los pasajes deben mantener el orden del vídeo");
  assert(index>=range[0]-5&&index<range[1]+5,code+": localizador ajeno al tramo de la idea "+ideaId);
  previous=index;count++;
 }
}
const html=fs.readFileSync(root+"analisis-fuente/index.html","utf8");
assert(html.includes("Pasaje resumido y localizador")&&html.includes('id="rows"'));
assert(html.includes("private-view.css")&&html.includes("visual.js")&&!html.includes("transcript-excerpts-f95.js"));
const visual=fs.readFileSync(root+"analisis-fuente/visual.js","utf8");
assert(visual.includes('if(code==="95")')&&visual.includes('renderF95()')&&visual.includes('fetch("./f95-transcript.json"')&&visual.includes('native-highlight')&&visual.includes('Evento: '));
assert(!visual.includes('native-unlock')&&!visual.includes('f95-native-key'));
const links=fs.readFileSync(root+"source-analysis-links.js","utf8");
assert(links.includes('95:"/la-telarana/analisis-fuente/?f=95&v=publica-20261215"'));
for(const code of ["96","97"])assert(links.includes(code+':"/la-telarana/analisis-fuente/?f='+code+'"'));
const transcript=JSON.parse(fs.readFileSync(root+"analisis-fuente/f95-transcript.json","utf8"));
assert.equal(transcript.source,"F95");
assert.equal(transcript.captionCount,1275);
assert.equal(transcript.captions.length,1275);
assert.equal(transcript.marks.length,config["95"].rows.length);
assert.equal(transcript.captions[0].time,"0:00");
assert.equal(transcript.captions.at(-1).time,"50:54");
for(const [index,caption] of transcript.captions.entries())assert.equal(caption.index,index);
for(const mark of transcript.marks){
 assert(config["95"].rows.some(row=>row[0]===mark.title));
 assert(mark.spans.length>0);
 for(const span of mark.spans)assert(span.start>=0&&span.end>span.start&&span.end<=transcript.captions[span.index].text.length);
}
const pages=fs.readFileSync(".github/workflows/pages.yml","utf8");
assert(pages.includes("cp la-telarana/analisis-fuente/index.html")&&pages.includes("f95-transcript.json dist/la-telarana/analisis-fuente/")&&pages.includes("node scripts/test_telarana_source_visuals.mjs"));
console.log("OK: "+count+" conexiones visuales F95–F97 con pasaje, tiempo, idea y entidad.");
