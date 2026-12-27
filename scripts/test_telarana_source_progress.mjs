/* Registro editorial interno: inventario, controles dinámicos y privacidad. */
import assert from "node:assert/strict";
import fs from "node:fs";
import { createHash } from "node:crypto";
const feed=JSON.parse(fs.readFileSync("la-telarana/progreso-fuentes.json","utf8"));
const page=fs.readFileSync("la-telarana/index.html","utf8");
const workflow=fs.readFileSync(".github/workflows/pages.yml","utf8");
const rows=feed.sourceCatalog.entries;
// La prioridad editorial puede volver a una fuente anterior; debe apuntar al catálogo real.
const next=rows.find(e=>e.order===feed.nextSource?.order);
assert(next && next.videoId===feed.nextSource.videoId,"La siguiente fuente no corresponde al catálogo");
assert.equal(feed.originalCatalogTotal,33);
assert.equal(feed.total,99);
assert.equal(rows.length,feed.total);
const recentVideoIds=["TEfTVozgiNs","vV7YgnPUxcU","ZNk047sMs04","pJ9MGbOUY4M","g-6OuKIq36Q","GvoE0215Lr4","B7yl7fEHeKM","PsRqc0LqGXY","bcXWez_dYMc","JpBwx8Leijo","H9tDcRuhR5Q","5olNQgL1h0Q","VZpTQjwNWjg","0esR2KrhWE8"];
const segmentsFrom98=[1284,866,983,504,890,400,1427,976,62,419,507];
const timestamps=new Map([[100,"4359s"],[103,"1662s"]]);
const publicCatalog=JSON.parse(fs.readFileSync("la-telarana/source-catalog-public.js","utf8").split("window.IDEA_TELARANA_PUBLIC_SOURCES = ")[1].trim().slice(0,-1));
for(const [i,videoId] of recentVideoIds.entries()){
 const order=95+i;
 const source=rows.find(r=>r.order===order);
 assert.equal(source.videoId,videoId);
 const matching=publicCatalog.filter(s=>s.sourceUrl&&new URL(s.sourceUrl).searchParams.get("v")===videoId);
 assert.deepEqual(matching.map(s=>s.order),[order],"El minuto del enlace no crea otro vídeo");
 assert.equal(matching[0].sourceUrl,source.sourceUrl);
 if(timestamps.has(order))assert.equal(new URL(source.sourceUrl).searchParams.get("t"),timestamps.get(order));
 if(order<98)continue;
 const t=source.tracking, audit=source.canonicalDriveReview, segments=segmentsFrom98[order-98];
 assert(t.docTranscriptionCreated&&t.transcriptContentImported&&source.fullTranscriptAvailable);
 assert(t.driveReadbackVerified&&t.timecodedTranscriptReadbackVerified&&audit.readbackVerified);
 assert.equal(t.docTranscriptionUrl,null);
 assert.equal(audit.totalUnits,segments);
 assert.equal(audit.sha256,t.timecodedTranscriptSha256);
 assert.equal(t.timecodedTranscriptSegments,segments);
 assert(!feed.analysisProgress.manualTranscriptionQueue.some(q=>q.sourceOrder===order));
 if(!t.initiated){
  const pending=feed.pendingSources.find(s=>s.order===order);
  assert(pending?.videoId===videoId&&pending.rawTranscriptAvailable&&pending.transcriptDocHasFullText);
  assert(!t.inReview&&!t.complete&&!t.timecodedTranscriptAudioVerified);
  assert.equal(source.analysisCoverage.percent,0);
  assert.equal(matching[0].percent,0);
  assert.equal(matching[0].progressV2.textCoverage,0);
  assert.equal(matching[0].progressV2.strictAudit.totalSegments,segments);
  assert.equal(matching[0].progressV2.strictAudit.reviewedSegments,0);
  assert.deepEqual(audit.batches,[]);
 }
}
const f92=rows.find(e=>e.order===92),review92=feed.inReview.find(e=>e.order===92);
assert(f92&&review92&&f92.videoId==='gfoj5hBq-Rs'&&f92.tracking.docTranscriptionCreated&&f92.tracking.transcriptContentImported);
assert(f92.tracking.docTranscriptionUrl===null&&f92.tracking.timecodedTranscriptSegments===638&&!f92.tracking.timecodedTranscriptAudioVerified);
assert.equal(f92.analysisCoverage.strictAudit.reviewedSegments,638);
assert.equal(f92.canonicalDriveReview.batches.length,8);
assert.equal(f92.analysisCoverage.strictAudit.audioVerified,false);
const f95=rows.find(e=>e.order===95),review95=feed.inReview.find(e=>e.order===95);
assert(f95&&review95&&f95.videoId==='TEfTVozgiNs'&&f95.tracking.transcriptContentImported);
assert.equal(f95.analysisCoverage.strictAudit.reviewedSegments,1275);
assert.equal(f95.canonicalDriveReview.batches.length,8);
assert.equal(f95.analysisCoverage.strictAudit.audioVerified,false);
assert.equal(f95.analysisCoverage.strictAudit.strictComplete,false);
assert(page.includes('fuente-95-alex-karp.js')&&workflow.includes('cp la-telarana/fuente-95-alex-karp.js'));
const f96=rows.find(e=>e.order===96),review96=feed.inReview.find(e=>e.order===96);
assert(f96&&review96&&f96.analysisCoverage.percent===100);
assert.equal(f96.analysisCoverage.strictAudit.reviewedSegments,530);
assert.equal(f96.canonicalDriveReview.batches.length,4);
assert.equal(f96.analysisCoverage.strictAudit.audioVerified,false);
assert.equal(f96.analysisCoverage.strictAudit.strictComplete,false);
assert(page.includes('fuente-96-thiel-douthat.js')&&workflow.includes('cp la-telarana/fuente-96-thiel-douthat.js'));
const f97=rows.find(e=>e.order===97),review97=feed.inReview.find(e=>e.order===97);
assert(f97&&review97&&f97.analysisCoverage.percent===100);
assert.equal(f97.analysisCoverage.strictAudit.reviewedSegments,1296);
assert.equal(f97.canonicalDriveReview.batches.length,9);
assert.equal(f97.analysisCoverage.strictAudit.audioVerified,false);
assert.equal(f97.analysisCoverage.strictAudit.strictComplete,false);
assert(page.includes('fuente-97-araghchi-carlson.js')&&workflow.includes('cp la-telarana/fuente-97-araghchi-carlson.js'));
const f93=rows.find(e=>e.order===93),review93=feed.inReview.find(e=>e.order===93);
assert(f93&&review93&&f93.videoId==='231fdeXwCus'&&f93.tracking.docTranscriptionCreated&&f93.tracking.transcriptContentImported);
assert(f93.tracking.docTranscriptionUrl===null&&f93.tracking.timecodedTranscriptSegments===711&&!f93.tracking.timecodedTranscriptAudioVerified);
const canonical93=f93.canonicalDriveReview, audit93=f93.analysisCoverage.strictAudit;
assert(canonical93.readbackVerified&&canonical93.totalUnits===711&&canonical93.unit==="caption_segments");
assert(canonical93.batches.length>0,"F93 debe incluir los lotes efectivamente auditados");
let end93=0;
for(const batch of canonical93.batches){
 assert.equal(batch.start,end93,"F93: lotes discontinuos o solapados");
 assert(Number.isInteger(batch.end)&&batch.end>batch.start&&batch.end<=711);
 assert(/^[a-f0-9]{64}$/.test(batch.sha256),"F93: falta huella de lote");
 end93=batch.end;
}
assert.equal(end93,711,"F93: cobertura canónica incompleta");
assert.deepEqual(audit93.reviewedRanges,canonical93.batches.map(b=>[b.start,b.end]));
assert.equal(audit93.reviewedSegments,711);
assert.equal(audit93.textCoverage,100);
assert.equal(f93.analysisCoverage.percent,100);
assert.equal(audit93.sha256,canonical93.sha256);
assert.equal(audit93.audioVerified,false);
assert.equal(audit93.strictComplete,false);
assert.equal(f93.tracking.complete,false,"No confundir cobertura de texto con cierre editorial");
assert.equal(review93.reviewComplete,false);
assert(page.includes("fuente-93-espinosa-monteros.js"),"Falta módulo público F93");
assert(workflow.includes("cp la-telarana/fuente-93-espinosa-monteros.js"),"Falta F93 en la distribución pública");
const orders=new Set(rows.map(e=>e.order));
assert.equal(orders.size,feed.total,"Numeración duplicada");
const reviewed=new Set(feed.reviewed.map(e=>e.order));
const inReview=new Set(feed.inReview.map(e=>e.order));
assert.equal(reviewed.size,feed.reviewed.length);
assert.equal(inReview.size,feed.inReview.length);
for(const id of reviewed)assert(!inReview.has(id),"Fuente simultáneamente terminada y abierta "+id);
for(const id of [...reviewed,...inReview])assert(orders.has(id),"ID fuera del catálogo");
assert.equal(feed.counts.reviewedPublished,reviewed.size);
assert.equal(feed.counts.inReview,inReview.size);
assert.equal(feed.counts.notStarted,feed.total-reviewed.size-inReview.size);
assert.equal(feed.counts.pending,feed.total-reviewed.size);
assert.equal(feed.counts.missingOriginalUrl,rows.filter(e=>!e.originalUrl).length);
assert.equal(feed.counts.duplicateEntries,rows.filter(e=>e.duplicateOf!==null).length);
assert.equal(feed.counts.uniqueSources,feed.total-feed.counts.duplicateEntries);
assert.equal(feed.inventory.notebooks.length,8);
assert.equal(feed.inventory.notebooks.reduce((n,x)=>n+x.count,0),67);
assert.equal(feed.inventory.recoveredOriginalEntries,33);
assert.equal(feed.inventory.recoveredIndividualLinks,64);
assert.equal(feed.inventory.uniqueUrlCountConfirmed,true);
assert(feed.workflowTracking.internalOnly&&feed.workflowTracking.publicSiteDisplay===false);
for(const e of rows){
 const t=e.tracking||{};
 assert.equal(typeof t.initiated,"boolean", "Sin iniciado: "+e.order);
 assert.equal(typeof t.docTranscriptionCreated,"boolean", "Sin control doc: "+e.order);
 assert.equal(typeof t.transcriptContentImported,"boolean", "Sin verificación texto: "+e.order);
 assert.equal(typeof t.complete,"boolean");
 assert.equal(typeof t.inReview,"boolean");
 assert.equal(typeof t.imageRuntimeVerified,"boolean");
 if(t.complete)assert(reviewed.has(e.order),"Marcado completo fuera de cierre "+e.order);
 if(t.inReview)assert(inReview.has(e.order),"En revisión fuera de seguimiento "+e.order);
 if(t.transcriptContentImported)assert(t.docTranscriptionCreated,"Texto sin documento "+e.order);
 // Puerta de cierre: una sinopsis, ficha editorial o ASR parcial no equivalen a una transcripción íntegra.
 if(t.complete||e.reviewComplete===true||reviewed.has(e.order)){
   assert(t.complete&&e.reviewComplete===true&&reviewed.has(e.order),
     "Cierre editorial desincronizado para F"+e.order);
   assert(t.docTranscriptionCreated===true&&t.transcriptContentImported===true,
     "Prohibido cerrar F"+e.order+" sin transcripción íntegra importada en Drive");
   assert(Number(t.transcriptCharactersReadBack)>10000,
     "Prohibido cerrar F"+e.order+" sin lectura de texto completo registrada");
 }
 const review=feed.inReview.find(x=>x.order===e.order);
 if(review){
   if(review.reviewComplete===true)assert.fail("F"+e.order+" abierta marcada como completada");
   if(review.transcriptDocHasFullText===true){
     assert(t.docTranscriptionCreated===true&&t.transcriptContentImported===true,
       "F"+e.order+": la ficha afirma transcripción completa, pero el catálogo la desmiente");
   }
   if(t.transcriptContentImported!==true){
     assert(review.transcriptDocHasFullText!==true&&
       (review.rawTranscriptAvailable!==true||t.timecodedTranscriptStoredInDrive===true||t.untimedTranscriptStoredInDrive===true),
       "F"+e.order+": documento antiguo parcial confundido con un TXT almacenado en Drive");
   }
 }
}
for(const order of [1,18,21]){
 const row=rows.find(e=>e.order===order);
 assert(reviewed.has(order)&&row.reviewComplete===true&&row.tracking.complete===true,"Revisión cerrada pero sin trazabilidad "+order);
 assert(row.tracking.transcriptContentImported===true);
 assert(row.tracking.imageRuntimeVerified===false,"No inventar QA visual");
}
for(const order of [3,4,7,9,10,11,12,13,14,16,17,19,20,22,23,24,25]){
 const row=rows.find(e=>e.order===order);
 assert(row.tracking.docTranscriptionCreated&&row.tracking.transcriptContentImported, "Falta transcripción recuperada "+order);
 assert(row.tracking.inReview&&!row.tracking.complete,"Análisis incompleto no puede cerrarse "+order);
 assert(Number(row.tracking.transcriptCharactersReadBack)>10000,"Documento sin lectura o texto insuficiente "+order);
}
for(const [order,minimum] of [[3,90000],[4,80000],[7,300000]]){
 const row=rows.find(e=>e.order===order),review=feed.inReview.find(e=>e.order===order);
 assert(row.tracking.driveReadbackVerified&&row.tracking.transcriptContentImported,"ASR no validado para fuente "+order);
 assert(row.tracking.transcriptCharactersReadBack>=minimum&&review.transcriptDocHasFullText===true,
 "Texto insuficiente o desincronizado F"+order);
}
// Regresión documental: los módulos F26-F30 pueden publicarse como contexto,
// pero nunca deben computarse como entrevistas transcritas ni como revisión cerrada.
for(const order of [26,27,28,29,30]){
 const row=rows.find(e=>e.order===order),review=feed.inReview.find(e=>e.order===order);
 assert(row&&review,"Falta seguimiento documental F"+order);
 if(row.tracking.transcriptContentImported===true){
   assert(row.tracking.docTranscriptionCreated===true&&Number(row.tracking.transcriptCharactersReadBack)>10000,
     "F"+order+": nueva transcripción sin documento y lectura íntegra verificados");
   assert(review.transcriptDocHasFullText===true,
     "F"+order+": actualizar ficha al recuperar el texto íntegro");
 }else{
   assert(row.tracking.complete===false&&row.reviewComplete===false,
     "F"+order+": fuente sin transcripción cerrada prematuramente");
   assert(review.transcriptDocHasFullText!==true&&review.reviewComplete!==true,
     "F"+order+": ficha afirma completitud sin respaldo");
 }
 assert(page.includes("fuente-"+order+"-revision-inicial.js"),
   "F"+order+": módulo público ausente; revisar catálogo y despliegue");
}
assert(feed.inReview.find(e=>e.order===29)?.externalASR,
  "F29: conservar referencia al ASR externo parcial, sin elevarlo a transcripción íntegra");
const f8=rows.find(e=>e.order===8),r8=feed.inReview.find(e=>e.order===8);
assert(f8.tracking.docTranscriptionCreated&&f8.tracking.transcriptContentImported===false,
 "F8 no tiene transcripción: no confundir ficha editorial con texto ASR");
assert(f8.tracking.transcriptCharactersReadBack===0&&r8.transcriptDocHasFullText===false,
 "Regresión: documento F8 falsamente marcado como transcripción íntegra");
for(const order of [5,15]){
 const row=rows.find(e=>e.order===order);
 assert(row.tracking.transcriptContentImported===false,"No tratar un PDF o web como transcripción de vídeo");
}
// F70–74 conservan el Doc original. Un TXT adicional exige una lectura de vuelta independiente.
const freshIds=["rLGs5AXE5iQ","WPW8yHSduFA","z-0I92HGceY","KxrKZU9T_6I","82W2taMMsTo"];
for(let i=0;i<freshIds.length;i++){
 const f=rows.find(x=>x.order===70+i);
 assert(f&&f.videoId===freshIds[i]&&f.duplicateOf===null,"F"+(70+i)+": falta vídeo o identificador");
 assert(f.tracking.docTranscriptionCreated&&f.tracking.manualTranscriptTemplateCreated&&!f.tracking.manualTranscriptPending&&f.tracking.manualTranscriptReceived,"F"+f.order+": falta transcripción manual recibida");
 assert(f.tracking.transcriptContentImported&&f.tracking.manualTranscriptTimecodedInNativeDoc&&f.tracking.transcriptCharactersReadBack>100000&&f.tracking.manualTimestampMarkers>700&&f.tracking.inReview&&!f.tracking.complete,"F"+f.order+": falta lectura de vuelta de transcripción o se cerró indebidamente");
 assert(!f.tracking.audioVerified&&!f.tracking.untimedTranscriptStoredInDrive&&Boolean(f.tracking.timecodedTranscriptStoredInDrive)===Boolean(f.timedTranscriptReview),"F"+f.order+": no confundir Doc aportado con TXT independiente o audio verificado");
 assert.equal(f.tracking.docTranscriptionUrl,null,"F"+f.order+": el enlace privado no debe figurar en el repositorio público");
 assert(!page.includes(f.videoId),"El inventario privado no debe filtrarse a la web");
}
assert(rows.find(f=>f.order===34)?.videoId==="j_5Tj0kIj2c","F34 debe conservarse como la única entrada de su vídeo");
const duplicate=rows.find(e=>e.order===36);
assert.equal(duplicate.duplicateOf,4,"Conservar el vínculo a la fuente canónica");
const s2=rows.find(e=>e.order===2),s6=rows.find(e=>e.order===6);
assert.equal(s2.tracking.docTranscriptionUrl,null,"La referencia privada se conserva fuera del repositorio público");
assert.equal(s6.originalTranscriptSha256,"34e777038c189bf0ab64d64bc7ea220e954c5f55bc55ce32e1d5e7b50eab6bc6");
assert.equal(s6.transcriptSha256VerifiedDriveRoundTrip,true);
assert.equal(s6.reviewComplete,false);
assert.equal(feed.timeline.committedVerifiedEvents,JSON.parse(fs.readFileSync("linea-historia/estudios-telarana.json","utf8")).items.length);
assert(!page.includes('id="source-review-rows"')&&!page.includes('id="source-review-fill"'));
assert(!page.includes('progreso-fuentes.json')&&!page.includes('source-progress.js'));
assert(!workflow.includes('cp la-telarana/progreso-fuentes.json dist/'));
assert(!workflow.includes('cp la-telarana/source-progress.js dist/'));
for(const name of ["fuente-18-epstein-lorenzo-editorial.js","fuente-21-orden-mundial-editorial.js","fuente-09-villarejo-revision.js","fuente-75-lorenzo-ramirez.js","fuente-76-mario-opazo.js","fuente-77-frattini-sabat.js","fuente-78-gisbert-gallego.js","fuente-79-vaquero-chapu.js","fuente-80-feijoo-jordi.js","fuente-81-sanchez-jordi.js","fuente-82-colau-jordi.js"]){
 assert(page.includes(name),"Falta importar fuente: "+name);
 assert(workflow.includes("cp la-telarana/"+name),"Falta fuente en la distribución pública: "+name);
}
// Nueva vía documental: TXT con minutajes en Drive, sin reemplazar ni dar por íntegro el Google Doc anterior.
const timed=rows.filter(e=>e.tracking?.timecodedTranscriptStoredInDrive===true);
const prior=[1,2,3,4,6,7,8,9,10,11,12,13,14,16,17,18,19,20,21,22,23,24,26,27,28,29,30,31,75];
const recovered=rows.filter(e=>e.timedTranscriptReview&&!prior.includes(e.order));
assert.deepEqual(timed.map(e=>e.order).sort((a,b)=>a-b),prior.concat(recovered.map(e=>e.order)).sort((a,b)=>a-b));
assert.equal(new Set(timed.map(e=>e.videoId)).size,timed.length,"Transcripciones minutadas duplicadas");
for(const e of recovered){
 const a=e.timedTranscriptReview,t=e.tracking;
 assert(a.readbackVerified&&t.timecodedTranscriptReadbackVerified&&a.videoId===e.videoId&&a.audioVerified===false);
 assert.equal(t.timecodedTranscriptSha256,a.sha256);
 assert.equal(t.timecodedTranscriptSegments,a.totalUnits);
 const info=JSON.parse(fs.readFileSync("la-telarana/analisis-fuente/f"+e.order+"-transcript.json","utf8"));
 const body=info.captions.map(v=>"["+v.time+"] "+v.text).join("\n");
 assert.equal(createHash("sha256").update(body).digest("hex"),a.sha256,"F"+e.order+": la vista debe conservar el TXT comprobado");
 assert.equal(t.timecodedTranscriptBytes,Buffer.byteLength(body));
 assert.equal(t.timecodedTranscriptCharactersReadBack,body.length);
 assert.equal(t.timecodedTranscriptSegments,info.captions.length);
}
for(const e of timed){
 const t=e.tracking;
 assert(e.duplicateOf===null&&t.timecodedTranscriptContentImported===true,
  "F"+e.order+": TXT minutado no vinculado a fuente canónica");
 assert(t.timecodedTranscriptBytes>10000&&(e.timedTranscriptReview?t.timecodedTranscriptSegments===e.timedTranscriptReview.totalUnits&&t.timecodedTranscriptSegments>0:t.timecodedTranscriptSegments>100),
  "F"+e.order+": no hay respaldo suficiente de TXT/segmentos");
 assert(t.timecodedTranscriptAudioVerified===false&&t.complete===Boolean(reviewed.has(e.order)),
  "F"+e.order+": se ha confundido recuperación con cierre editorial");
}
for(const i of [8,26,27,28,29,30,31,75]){
 const e=rows.find(x=>x.order===i);
 assert(e.tracking.timecodedTranscriptReadbackVerified&&e.tracking.timecodedTranscriptCharactersReadBack>10000,
  "F"+i+": falta lectura de vuelta del TXT en Drive");
}
assert(inReview.has(31)&&page.includes('fuente-31-revision-inicial.js')&&
 workflow.includes('cp la-telarana/fuente-31-revision-inicial.js dist/'),
 "F31 debe figurar abierta y distribuida en Pages");
console.log("OK: "+feed.total+" fuentes, "+reviewed.size+" revisadas, "+inReview.size+" en revisión; seguimiento sin enlaces privados");

const f94=rows.find(e=>e.order===94);
assert(f94&&f94.videoId==='yIUOejRifIQ'&&f94.analysisCoverage.percent===100&&f94.tracking.transcriptContentImported&&!f94.reviewComplete);
assert(f94.canonicalDriveReview.totalUnits===368&&f94.canonicalDriveReview.readbackVerified&&f94.analysisCoverage.strictAudit.reviewedSegments===368);
assert.equal(f94.analysisCoverage.strictAudit.sha256,f94.canonicalDriveReview.sha256);
assert.equal(f94.tracking.docTranscriptionUrl,null);

assert.equal(f94.canonicalDriveReview.batches.length,5);
assert.equal(f94.analysisCoverage.strictAudit.audioVerified,false);
assert.equal(f94.analysisCoverage.strictAudit.strictComplete,false);
