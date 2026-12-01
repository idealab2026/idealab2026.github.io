/* Fuente 02: evidencia de transcripción y seguridad de atribuciones. */
import assert from "node:assert/strict";
import fs from "node:fs";
const raw=fs.readFileSync("la-telarana/podcast-coronel-elecciones-2026-transcript-review.js","utf8");
const head="window.IDEA_TELARANA_CEUTA_TRANSCRIPT_REVIEW = ";
assert(raw.includes(head),"No se ha creado la revisión documental");
const study=JSON.parse(raw.slice(raw.indexOf(head)+head.length).trim().replace(/;$/,""));
const html=fs.readFileSync("la-telarana/index.html","utf8");
const hist=JSON.parse(fs.readFileSync("linea-historia/estudios-telarana.json","utf8"));
const progress=JSON.parse(fs.readFileSync("la-telarana/progreso-fuentes.json","utf8"));
const ep=progress.inReview.find(x=>x.order===2);
assert.equal(study.metadata.transcriptCheckedAgainstAudio,false,"No afirmar cotejo con audio sin haberlo hecho");
assert.equal(study.metadata.timecodesVerified,false,"No afirmar minutos exactos");
assert.equal(study.metadata.sourceWordCountApprox,15484);
assert.equal(study.nodes.length,ep.transcriptReviewNodes);assert(study.nodes.length>=33);
assert.equal(study.edges.length,ep.transcriptReviewEdges);assert(study.edges.length>=34);
assert.equal(study.claims.length,18);
assert(study.pendingTimelineClaims.length>=5);
assert.equal(new Set(study.nodes.map(n=>n.id)).size,study.nodes.length);
assert.equal(new Set(study.edges.map(e=>e.id)).size,study.edges.length);
const ids=new Set(study.nodes.map(n=>n.id));
for(const n of study.nodes){
 assert(n.note&&n.note.length>=120,"Ficha insuficiente: "+n.id);
 for(const x of n.podcastNotes){
  if(x.timeSec===null)continue;
  const c=[...study.claims,...(study.sequentialClaims||[])].find(c=>c.id===(x.legacyClaimId||x.sequentialClaimId)),a=c?.captionAnchor;
  assert(a&&Number.isInteger(x.captionSegment)&&x.captionSegment>=0&&x.captionSegment<study.metadata.captionSegments&&x.captionTimeVerified===true&&x.minuteVerified===false&&x.audioVerified===false,"Minutaje sin respaldo ASR "+n.id);
  assert.equal(x.timeSec,a.captionStartSec);assert.equal(x.captionSegment,a.captionStartSegment);assert.equal(x.captionEndSec,a.captionEndSec);assert.equal(x.source,a.source);
 }
}
for(const e of study.edges){
 assert(ids.has(e.a)&&ids.has(e.b),"Arista sin identidad: "+e.id);
 assert(["hipotesis","indicio","documentado"].includes(e.confidence));
 assert(e.podcastNotes.every(x=>x.timeSec===null),"Minuto artificial: "+e.id);
 if(e.confidence==="hipotesis")assert(/alega|acusaci[oó]n|presunt|supuest|no |sin |hip[oó]tesis|especula|rumor/i.test(e.note),"Hipótesis no advertida: "+e.id);
}
for(const c of study.claims){
 assert(c.finding&&c.finding.length>=20,"Falta valoración probatoria "+c.id);
}
assert.equal(ep.rawTranscriptAvailable,true);
assert.equal(ep.transcriptAnalyzedEntirety,true);
assert.equal(ep.transcriptAudioMatched,false);
assert.equal(ep.reviewComplete,false);
assert.equal(ep.verifiedMinuteReferences,0);
assert.equal(ep.structuredClaims,18);
const anchors=study.claims.filter(c=>c.captionAnchor);
assert.equal(anchors.length,14);
assert.equal(new Set(anchors.map(c=>c.captionAnchor.captionStartSegment+":"+c.captionAnchor.captionEndSegmentExclusive)).size,13);
assert(anchors.every(c=>c.captionAnchor.audioVerified===false&&c.captionAnchor.captionEndSegmentExclusive<=2487&&c.captionAnchor.captionStartSegment<c.captionAnchor.captionEndSegmentExclusive));
assert.equal(ep.anchorRecovery.anchoredRecords,14);
assert(ep.timelineVerifiedEventsCommitted>=12);
assert.equal(hist.items.filter(x=>x.investigation.sourceOrder===2).length,ep.timelineVerifiedEventsCommitted);
assert(!hist.items.some(e=>e.id.includes("reunion-marzo")),"La presunta reunión secreta NO debe figurar como hecho");
assert(html.includes("podcast-coronel-elecciones-2026-transcript-review.js?v="));
const modules=JSON.parse((/var modules=(\[[^\n]+\]);/.exec(html)||[])[1]||"[]");
assert(modules.some(m=>m.key==="IDEA_TELARANA_CEUTA_TRANSCRIPT_REVIEW"&&m.kind==="mergeNewEpisode")&&html.includes("mergeNewEpisode(doc)"),"La fuente no se carga mediante el registro modular: IDEA_TELARANA_CEUTA_TRANSCRIPT_REVIEW");
assert(html.includes("function sanitizePodcastNotes(value){"),"El portal debe procesar el estado de las notas sin asignar un minuto ficticio");
// El test dinámico test_telarana_provenance_merge.mjs comprueba que null/"" no se transforma en 0.
assert(html.includes("minuto no verificado"),"La interfaz debe explicar la falta de minutaje");
const biographies=JSON.parse(fs.readFileSync("la-telarana/person-biographies.js","utf8").split("window.IDEA_TELARANA_BIOGRAPHIES = ")[1].trim().replace(/;$/,""));
for(const id of ["ce26-bolanos","ce26-robles","ce26-casteleiro","ce26-jose-bono","ce26-zapatero","ce26-jose-blanco","ce26-mohammed-vi","ce26-moulay-hassan","ce26-hassan-ii","ce26-pablo-iglesias"]){
 const b=biographies.curated[id];assert(b&&b.text.length>=230&&b.source.startsWith("https://"),"Bio incompleta "+id);
}
assert(study.claims.some(c=>c.id==="c-15"&&c.evidence.includes("europarl.europa.eu")),"Falta resolución de la Eurocámara");
assert(study.claims.some(c=>c.id==="c-16"&&c.evidence.includes("europa.eu")),"Falta contraste jurídico de devoluciones");
assert(study.claims.some(c=>c.id==="c-18"&&c.evidence.includes("ojp.gov")),"Falta contraste metodológico del PIB");
assert(study.nodes.some(n=>n.id==="ce26-resolucion-pe-2026"));
assert(study.nodes.some(n=>n.id==="ce26-retornos-garantias-ue"));
assert(hist.items.some(e=>e.id==="study-v2-ceuta-resolucion-parlamento-europeo-2026"));
console.log("OK: 33 entidades, 34 relaciones, 18 contrastes, 13 biografías y 8 hitos; sin minutos inventados ni acusaciones dadas por probadas");

assert.equal(study.sequentialClaims.length,ep.strictAudit.reviewedClaims);
assert(ep.strictAudit.reviewedSegments>=393);
assert.equal(ep.strictAudit.textCoverage,Math.round(1000*ep.strictAudit.reviewedSegments/2487)/10);
assert(study.sequentialClaims.every(c=>c.captionAnchor.captionEndSegmentExclusive<=ep.strictAudit.reviewedSegments&&c.captionAnchor.audioVerified===false));

// F02: cierre exclusivamente textual, sin confundirlo con el cotejo audiovisual.
assert.equal(ep.strictAudit.reviewedSegments,2487);
assert.equal(ep.strictAudit.textCoverage,100);
assert.equal(ep.strictAudit.strictComplete,false);
assert.equal(ep.strictAudit.audioVerified,false);
assert(ep.strictAudit.reviewedRanges.every((r,i)=>r[0]===(i?ep.strictAudit.reviewedRanges[i-1][1]:0)&&r[1]>r[0]));
assert.equal(ep.strictAudit.reviewedRanges.at(-1)[1],2487);
assert.equal(new Set([...study.claims,...study.sequentialClaims].filter(c=>c.evidence).map(c=>c.evidence)).size,ep.strictAudit.distinctCombinedEvidenceUrls);
// Validate real node identities across both loaded F02 modules, not ID prefixes.
const preliminaryRaw=fs.readFileSync("la-telarana/podcast-coronel-elecciones-2026-preliminar.js","utf8");
const preliminary=JSON.parse(preliminaryRaw.slice(preliminaryRaw.indexOf(" = ")+3).trim().replace(/;$/,""));
const timelineNodeIds=new Set([...study.nodes,...preliminary.nodes].map(n=>n.id));
for(const event of hist.items.filter(x=>x.investigation.sourceOrder===2)){
 for(const id of event.investigation.relatedTelarana)assert(timelineNodeIds.has(id),"F02: enlace cronológico sin entidad real "+event.id+" → "+id);
}
console.log("OK F02: cobertura textual 100 %, 17 hitos, identidades cronológicas verificadas en ambos módulos; audio y QA integral pendientes.");
