/* F34 · Auditoría de la primera lectura de NotebookLM sin tiempos fiables. */
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const read=p=>fs.readFileSync(p,"utf8");
const path="la-telarana/fuente-34-francisco-primera-revision.js";
const src=read(path),ctx={window:{}};
vm.runInNewContext(src,ctx,{timeout:6000});
const f34=ctx.window.IDEA_TELARANA_F34_REVIEW;
assert(f34,"F34: el módulo de primera revisión no se carga");
assert(f34.metadata.sourceOrder===34&&f34.metadata.url.includes("j_5Tj0kIj2c"),"F34: vídeo incorrecto");
assert(f34.metadata.verifiedMinuteReferences===0&&f34.metadata.transcriptAudioMatched===false&&f34.metadata.speakerDiarizationVerified===false,"F34: no inventar minutajes ni cotejo audiovisual");
assert(f34.metadata.manualEditableTranscriptDocStillBlank===true&&f34.metadata.sourceTextCompletenessVerified===false,"F34: Doc editable aún vacío / TXT no validado íntegramente");
assert(f34.nodes.length===19&&f34.edges.length===30,"F34: topología documental inesperada");
const ids=new Set(f34.nodes.map(n=>n.id));
assert(ids.size===19&&f34.edges.every(e=>ids.has(e.a)&&ids.has(e.b)),"F34: IDs repetidos o relaciones huérfanas");
const docs=f34.edges.filter(e=>e.claimStatus==="hecho_verificado_independiente"),
      mention=f34.edges.filter(e=>e.confidence==="hipotesis");
assert(docs.length===17&&docs.every(e=>e.confidence==="documentado"&&e.source.startsWith("https://")&&!e.source.includes("youtube.com")),"F34: respaldo externo insuficiente");
assert(mention.length===13&&mention.every(e=>e.source.includes("youtube.com")&&e.confidence==="hipotesis"),"F34: alegaciones elevadas a hechos");
assert(f34.nodes.flatMap(n=>n.podcastNotes||[]).every(n=>n.timeSec===null),"F34: marcas de tiempo inventadas en módulo sin minutajes");
for(const id of ["f34-doc-francisco-cosea","f34-doc-cosea-yeo","f34-doc-francisco-praedicate",
 "f34-doc-praedicate-curia","f34-doc-francisco-carta-chile","f34-doc-francisco-barros",
 "f34-doc-francisco-petrini","f34-doc-petrini-gobernatorato","f34-doc-francisco-santa-sede"])
 assert(docs.some(e=>e.id===id),"F34: vínculo primario faltante "+id);
assert(mention.find(e=>e.id==="f34-mention-cosea")?.claimStatus==="alegacion_no_verificada",
 "F34: supuesto robo de informes de COSEA no debe considerarse probado");
const f70ctx={window:{}};
vm.runInNewContext(read("la-telarana/fuentes-70-74-frattini-inicial.js"),f70ctx,{timeout:7000});
const f70=f70ctx.window.IDEA_TELARANA_F70_REVIEW;
for(const [a,b] of [["francisco","papa-francisco"],["curia","curia"],["benedicto","benedicto"],["ior","ior"],["eric","eric"],["praedicate","praedicate"],["santa-sede","santa-sede"]]){
 assert(f34.nodes.find(n=>n.id==="f34-"+a)?.name===f70.nodes.find(n=>n.id==="f70-"+b)?.name,
  "La misma entidad cambia de nombre entre F34 y F70: "+a);
}
const tracking=JSON.parse(read("la-telarana/progreso-fuentes.json"));
const x=tracking.sourceCatalog.entries.find(e=>e.order===34),q=tracking.inReview.find(e=>e.order===34);
assert(tracking.total===tracking.sourceCatalog.entries.length&&tracking.counts.uniqueSources===tracking.total-tracking.counts.duplicateEntries&&tracking.counts.inReview===tracking.inReview.length&&tracking.counts.notStarted===tracking.total-tracking.counts.reviewedPublished-tracking.counts.inReview,"F34: contadores del inventario incorrectos");
assert(x&&q&&x.videoId==="j_5Tj0kIj2c"&&!tracking.pendingSources.some(e=>e.order===34),"F34: sigue pendiente sin analizar o duplicada");
assert(x.tracking.untimedTranscriptStoredInDrive&&x.tracking.untimedTranscriptReadbackVerified&&x.tracking.manualTranscriptBlankConfirmed&&!x.tracking.transcriptContentImported,
 "F34: el TXT sin tiempos y el Doc vacío no están distinguidos");
assert(x.analysisCoverage.percent===34&&x.analysisCoverage.audioVerified===false&&q.verifiedMinuteReferences===0&&q.reviewComplete===false,
 "F34: porcentaje no es cobertura medida del audio");
assert(q.sourceNodesDocumented===19&&q.sourceRelationsDocumented===30&&q.verifiedIndependentChecks===17,
 "F34: métricas documentales sin reconciliar");
const hist=JSON.parse(read("linea-historia/estudios-telarana.json"));
assert(hist.items.length>=126&&tracking.timeline.committedVerifiedEvents===hist.items.length,"F34: historial no está sincronizado");
for(const [id,date] of [
 ["study-f34-cosea-2013","2013-07-18"],["study-f34-chile-carta-2018","2018-04-08"],
 ["study-f34-barros-renuncia-2018","2018-06-11"],["study-f34-raffaella-petrini-gobernacion-2025","2025-03-01"]]){
 const evt=hist.items.find(e=>e.id===id);
 assert(evt?.investigation?.date===date&&evt.investigation.sourceOrder===34&&evt.investigation.confirmedBy.url.startsWith("https://"),
  "F34: acontecimiento sin fecha o fuente primaria "+id);
}
for(const id of ["study-f70-praedicate-evangelium-2022","study-f70-benedicto-gabriele-indulto-2012"])
 assert(hist.items.find(e=>e.id===id)?.investigation?.otherSourceMentions?.some(m=>m.sourceOrder===34),
  "F34: no enlaza con el hito previo F70: "+id);
const base=JSON.parse(read("linea-historia/data.json"));
assert(base.items.some(e=>e.id==="a-38-8"&&/Francisco/.test(e.t)),
 "La muerte de Francisco ya consta en la historia general; no duplicarla");
assert(!hist.items.some(e=>e.id==="study-f34-papa-francisco-muerte-2025"),
 "Duplicación de fallecimiento de Francisco en la línea histórica");
const html=read("la-telarana/index.html"),wf=read(".github/workflows/pages.yml");
assert(html.includes('src="./fuente-34-francisco-primera-revision.js')&&html.includes('"key":"IDEA_TELARANA_F34_REVIEW"'),
 "F34: carga de módulo no integrada en la web");
assert(wf.includes("cp la-telarana/fuente-34-francisco-primera-revision.js dist/la-telarana/fuente-34-francisco-primera-revision.js"),
 "F34: no se copia al build de Pages");
assert(!src.includes("docs.google.com/document/d/")&&!src.includes("drive.google.com/file/d/"),
 "F34: URL privada en el paquete público");
for(const id of ["f34-burke","f34-sarah","f34-muller","f34-law","f34-geoghan"]) assert(ids.has(id),"F34: persona de segunda pasada ausente "+id);
for(const id of ["f34-doc-burke-2014","f34-doc-sarah-2014","f34-doc-sarah-2021","f34-doc-muller-2012","f34-doc-muller-2017","f34-doc-sarah-curia","f34-doc-muller-curia","f34-doc-law-geoghan"]) assert(docs.some(e=>e.id===id),"F34: falta documento externo "+id);
for(const [id,date] of [["study-f34-burke-malta-2014","2014-11-08"],["study-f34-muller-mandato-2017","2017-07-01"],["study-f34-sarah-renuncia-2021","2021-02-20"]]) assert(hist.items.find(e=>e.id===id)?.investigation?.date===date,"F34: hito adicional no conciliado "+id);
assert(f34.nodes.find(n=>n.id==="f34-geoghan")?.podcastNotes?.some(n=>n.status==="identificacion_fonetica_provisional"),"F34: identificación oral incierta elevada a certeza");
console.log("OK: F34, 19 nodos, 30 relaciones, 17 vínculos documentales, 7 hitos, 0 minutos atribuidos; Geoghan provisional.");
