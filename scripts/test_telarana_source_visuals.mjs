import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const root="la-telarana/";
const window={IDEALAB_IDEAS_GRAPH:{nodes:[],edges:[],sourceProgress:{}}};
const context={window};
for(const name of ["fuente-95-alex-karp.js","fuente-96-thiel-douthat.js","fuente-97-araghchi-carlson.js","ideas/data-f95-review.js","ideas/data-f96-review.js","ideas/data-f97-review.js","analisis-fuente/visual-data.js"])
 vm.runInNewContext(fs.readFileSync(root+name,"utf8"),context,{timeout:10000,filename:name});

const config=window.IDEA_TELARANA_SOURCE_VISUALS;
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
assert(html.includes("Pasaje resumido y localizador")&&html.toLowerCase().includes("no se reproduce la transcripción íntegra"));
assert(html.includes("visual-data.js")&&html.includes("visual.js"));
const links=fs.readFileSync(root+"source-analysis-links.js","utf8");
for(const code of ["95","96","97"])assert(links.includes(code+':"/la-telarana/analisis-fuente/?f='+code+'"'));
const pages=fs.readFileSync(".github/workflows/pages.yml","utf8");
assert(pages.includes("cp la-telarana/analisis-fuente/index.html")&&pages.includes("node scripts/test_telarana_source_visuals.mjs"));
console.log("OK: "+count+" conexiones visuales F95–F97 con pasaje, tiempo, idea y entidad.");
