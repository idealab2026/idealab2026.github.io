import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const root="la-telarana/";
const reg=JSON.parse(fs.readFileSync(root+"progreso-fuentes.json","utf8"));
const history=JSON.parse(fs.readFileSync("linea-historia/estudios-telarana.json","utf8"));
const html=fs.readFileSync(root+"index.html","utf8");
const manifest=fs.readFileSync(".github/workflows/pages.yml","utf8");
const files=[{"n":80,"file":"fuente-80-feijoo-jordi.js","video":"1YlGArMx_N4"},{"n":81,"file":"fuente-81-sanchez-jordi.js","video":"mStOFBvToUI"},{"n":82,"file":"fuente-82-colau-jordi.js","video":"-ESmAhdixfo"}];
assert(reg.total>=85);assert.equal(reg.sourceCatalog.entries.length,reg.total);
assert.equal(reg.timeline.committedVerifiedEvents,history.items.length);
for(const d of files){
 const ctx={window:{}};vm.runInNewContext(fs.readFileSync(root+d.file,"utf8"),ctx);
 const graph=ctx.window["IDEA_TELARANA_F"+d.n+"_REVIEW"];
 const rec=reg.sourceCatalog.entries.find(x=>x.order===d.n);
 assert(graph&&graph.metadata.sourceOrder===d.n);
 assert.equal(graph.metadata.url,"https://www.youtube.com/watch?v="+d.video);
 assert.equal(graph.metadata.transcriptAudioMatched,false);
 assert.equal(rec.analysisCoverage.strictAudit.textCoverage,100);
 assert.equal(rec.analysisCoverage.strictAudit.strictComplete,false);
 assert.equal(rec.canonicalDriveReview.totalUnits,graph.metadata.transcriptTimestampedSegments);
 assert.equal(rec.canonicalDriveReview.batches.at(-1).end,rec.canonicalDriveReview.totalUnits);
 assert(graph.nodes.some(x=>x.kind==="Fuente")&&graph.nodes.some(x=>x.name===graph.metadata.guest));
 const ids=new Set(graph.nodes.map(x=>x.id));assert.equal(ids.size,graph.nodes.length);
 assert(graph.edges.every(e=>ids.has(e.a)&&ids.has(e.b)));
 if(d.n===80){
  const pair=graph.edges.find(e=>e.id==="f80-rel-feijoo-marcial-dorado");
  assert(pair&&pair.a==="f80-alberto-nunez-feijoo"&&pair.b==="f80-marcial-dorado");
  assert.equal(pair.confidence,"documentado");
  assert.equal(pair.claimStatus,"hecho_verificado_independiente");
  assert(pair.source.includes("rtve.es/noticias/20130410/"));
  assert(pair.note.includes("no acredita participación"));
  assert.equal(graph.edges.length,34);
  assert.equal(rec.analysisCoverage.signals.relations,34);
 }
 assert(html.includes(d.file)&&html.includes('"key":"IDEA_TELARANA_F'+d.n+'_REVIEW"'));
 assert(manifest.includes("cp la-telarana/"+d.file+" dist/la-telarana/"+d.file));
 const entries=history.items.filter(x=>x.investigation?.sourceOrder===d.n);
 assert(entries.length>=2);
 assert.deepEqual(reg.timeline.eventsBySource[String(d.n)].slice().sort(),entries.map(x=>x.id).sort());
 assert(entries.every(x=>x.investigation.status==="hecho_documentado"&&/^https:\/\//.test(x.investigation.confirmedBy.url)));
}
console.log("OK F80-F82: procedencia, grafo, hitos y configuración de publicación.");
