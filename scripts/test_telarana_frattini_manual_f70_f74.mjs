/* F70–F74 · auditoría de textos privados recibidos, fichas atribuidas y sector eclesial. */
import assertStrict from "node:assert/strict";
// Acumular errores para diagnosticar TODO el inventario, sin permitir publicar si falla una sola aserción.
const qualityErrors=[];
function assert(condition,description){
 try{assertStrict(condition,description)}
 catch(error){qualityErrors.push(description);console.error("QA Frattini: "+description)}
}
process.on("beforeExit",()=>{
 if(qualityErrors.length){
  console.error("QA Frattini: "+qualityErrors.length+" controles incumplidos; se bloquea la publicación.");
  process.exitCode=1;
 }
});
import fs from "node:fs";
import vm from "node:vm";

const read=p=>fs.readFileSync(p,"utf8");
const ctx={window:{}};
const file="la-telarana/fuentes-70-74-frattini-inicial.js";
const source=read(file);
vm.runInNewContext(source,ctx,{timeout:7000});
const reg=JSON.parse(read("la-telarana/progreso-fuentes.json"));
const feed=JSON.parse(read("linea-historia/estudios-telarana.json"));
const html=read("la-telarana/index.html");
const graph3d=read("la-telarana/graph-3d.js");
const wf=read(".github/workflows/pages.yml");
const videos=["rLGs5AXE5iQ","WPW8yHSduFA","z-0I92HGceY","KxrKZU9T_6I","82W2taMMsTo"];
const expectedNodes=[105,28,30,130,28],expectedEdges=[181,36,38,191,35],
      expectedMarkers=[777,1006,1483,840,1019];
const expectedDocumentaryNotes=[12,9,5,5,5];
assert(reg.total===reg.sourceCatalog.entries.length&&reg.counts.uniqueSources===reg.total-reg.counts.duplicateEntries&&reg.counts.inReview===reg.inReview.length,
  "El inventario está desincronizado");
assert(!source.includes("docs.google.com/document/d/"),
  "Los documentos privados no deben entrar al bundle de La Telaraña");
assert(html.includes('src="./fuentes-70-74-frattini-inicial.js'),
  "No se importa la primera revisión de Frattini en la web");
assert(wf.includes("cp la-telarana/fuentes-70-74-frattini-inicial.js dist/la-telarana/fuentes-70-74-frattini-inicial.js"),
  "No se distribuyen las fichas F70–F74 en GitHub Pages");
vm.runInNewContext(graph3d,ctx);
const church=ctx.window.IdeaLabGraph3D.topics.find(topic=>topic.id==="iglesia");
assert(church?.label==="Iglesia y Vaticano", "No se ha creado el sector eclesial del orbe");
assert(html.includes('id="theme3d"')&&html.includes('window.IdeaLabGraph3D.topics.forEach')&&html.includes('$("theme3d").append(option)'),
  "La categoría eclesial debe proceder de la taxonomía del selector");
let totalInterviewNotes=0,totalDocumentaryNotes=0,totalExternal=0;
for(let i=0;i<videos.length;i++){
 const n=i+70,mod=ctx.window["IDEA_TELARANA_F"+n+"_REVIEW"];
 assert(mod,"No existe el módulo F"+n);
 assert(mod.metadata.sourceOrder===n&&mod.metadata.url.includes(videos[i]),"Fuente mezclada F"+n);
 assert(mod.nodes.length===expectedNodes[i]&&mod.edges.length===expectedEdges[i],"Conteo modular no reconciliado F"+n);
 const progress=reg.inReview.find(x=>x.order===n);
 assert(progress?.sourceNodesDocumented===mod.nodes.length&&progress?.sourceRelationsDocumented===mod.edges.length&&progress?.verifiedIndependentChecks===mod.edges.filter(x=>x.claimStatus==="hecho_verificado_independiente"||x.claimStatus==="hecho_documentado_por_portavoz_citado").length,
   "Inventario editorial y datos modulares no reconciliados F"+n);
 const ids=new Set(mod.nodes.map(x=>x.id));
 assert(ids.size===mod.nodes.length&&mod.edges.every(x=>ids.has(x.a)&&ids.has(x.b)),"Aristas huérfanas o IDs repetidos F"+n);
 assert(mod.metadata.timecodeMarkersDetected===expectedMarkers[i],
   "Los marcadores de F"+n+" no coinciden con la transcripción");
 assert(mod.metadata.transcriptAudioMatched===false&&mod.metadata.verifiedMinuteReferences===0,
   "No dar por cotejados los turnos y minutajes de F"+n);
 const documented=mod.edges.filter(x=>x.claimStatus==="hecho_verificado_independiente"||x.claimStatus==="hecho_documentado_por_portavoz_citado");
 const row=reg.sourceCatalog.entries.find(x=>x.order===n),review=reg.inReview.find(x=>x.order===n);
 assert(row&&review&&row.videoId===videos[i],"Falta seguimiento de F"+n);
 assert(row.analysisCoverage.signals.entities===mod.nodes.length&&
  row.analysisCoverage.signals.relations===mod.edges.length&&
  row.analysisCoverage.signals.independentChecks===documented.length,
  "Se desincronizo el contador publico del catalogo F"+n);
 assert(row.tracking.docTranscriptionCreated&&row.tracking.manualTranscriptReceived&&row.tracking.transcriptContentImported,
   "La transcripción manual de F"+n+" no está registrada como recibida");
 assert(row.tracking.transcriptCharactersReadBack>100000&&row.tracking.manualTimestampMarkers===expectedMarkers[i],
   "F"+n+": texto insuficiente o marcadores no reconciliados");
 // El documento manual y la importación temporizada de YouTube ya coexisten.
 const tr=row.tracking;
 assert(tr.manualTranscriptTimecodedInNativeDoc===true&&tr.timecodedTranscriptStoredInDrive===true&&
   tr.timecodedTranscriptSource==="YouTube"&&tr.timecodedTranscriptContentImported===true&&
   tr.timecodedTranscriptReadbackVerified===true&&tr.timecodedTranscriptCharactersReadBack>0&&
   tr.timecodedTranscriptSegments===expectedMarkers[i]&&tr.timecodedTranscriptAudioVerified===false,
   "F"+n+": comprobar por separado el documento manual, el texto temporizado y el audio pendiente");
 assert(row.tracking.audioVerified===false&&row.tracking.complete===false&&row.tracking.inReview===true,
   "F"+n+" no puede cerrarse por el solo hecho de disponer de texto");
 assert(review.transcriptDocHasFullText&&review.verifiedMinuteReferences===0&&!review.reviewComplete,
   "El expediente editorial de F"+n+" contradice el estado del audio");
 assert(row.analysisCoverage.percent>0&&row.analysisCoverage.percent<30,
   "Se ha tratado una primera lectura como revisión exhaustiva F"+n);
 assert(mod.nodes.some(x=>x.name==="Eric Frattini"),"F"+n+" carece de ficha del entrevistado");
 const notes=mod.nodes.flatMap(x=>x.podcastNotes||[]);
 const interviewNotes=notes.filter(x=>x.status!=="verificacion-externa");
 const documentaryNotes=notes.filter(x=>x.status==="verificacion-externa");
 assert(interviewNotes.length>=6&&interviewNotes.every(x=>Number.isInteger(x.timeSec)&&x.timeSec>=0&&x.source.includes("youtube.com/watch?v=")&&x.status),
   "F"+n+": faltan notas con tiempos y estado probatorio");
 assert(documentaryNotes.length===expectedDocumentaryNotes[i]&&documentaryNotes.every(x=>
   x.timeSec===null&&x.minuteVerified===false&&x.audioVerified===false&&
   x.source.startsWith("https://")&&!/youtu(?:be\.com|\.be)/.test(x.source)),
   "F"+n+": recuento o procedencia de los contrastes documentales sin minutaje incorrectos");
 assert(documented.every(x=>x.confidence==="documentado"&&x.source.startsWith("https://")&&!x.source.includes("youtube.com")),
   "F"+n+": se ha elevado un testimonio a vínculo contrastado");
 const remaining=mod.edges.filter(x=>x.claimStatus!=="hecho_verificado_independiente"&&x.claimStatus!=="hecho_documentado_por_portavoz_citado");
 assert(remaining.every(x=>x.confidence==="hipotesis"),
   "F"+n+": mención en entrevista codificada como relación probada");
 totalInterviewNotes+=interviewNotes.length;
 totalDocumentaryNotes+=documentaryNotes.length;
 totalExternal+=documented.length;
}
assert(totalInterviewNotes===90&&totalExternal===372,
  "No cuadran las notas ni los vínculos independientes de F70–F74");
const history70=feed.items.find(x=>x.id==="study-f70-benedicto-gabriele-indulto-2012"),
      history72=feed.items.find(x=>x.id==="study-f72-presentacion-archivo-nuclear-iran-2018");
assert(history70?.investigation?.date==="2012-12-22"&&history70.investigation.confirmedBy.url.startsWith("https://press.vatican.va/"),
  "Sin prueba primaria del indulto Vatileaks");
assert(history72?.investigation?.date==="2018-04-30"&&history72.investigation.confirmedBy.url.startsWith("https://2017-2021.state.gov/"),
  "Sin fuente pública para presentación del archivo nuclear 2018");
assert(history72.investigation.otherSourceMentions.some(x=>x.sourceOrder===73),
  "F73 requiere vínculo cruzado con el hito F72, no duplicación");

const f70=ctx.window.IDEA_TELARANA_F70_REVIEW;
assert(f70.metadata.explicitContradictionReviews===16&&f70.metadata.transcriptAudioMatched===false,
 "F70: conservar tres contrastes documentales sin atribuir escucha del audio");
assert(f70.edges.filter(e=>e.claimStatus==="hecho_verificado_independiente").length===110,
 "F70: diez relaciones con evidencia oficial, no confundir las menciones");
// Duodécima revisión: AUL, Dauray y procedimientos distintos; admisibilidad no significa condena.
for(const id of ["f70-aul","f70-anthony-bannon","f70-testamentos-mee-1991-2000","f70-superior-rhode-island","f70-resolucion-aul-2016","f70-resolucion-aul-2017","f70-caso-aul-2016","f70-alegacion-aul-interferencia"]){
  assert(f70.nodes.some(x=>x.id===id&&x.note.length>110),"F70: nodo judicial incompleto "+id);
}
assert(f70.nodes.find(x=>x.id==="f70-resolucion-aul-2017")?.note.includes("III")&&
  f70.nodes.find(x=>x.id==="f70-resolucion-aul-2017")?.note.includes("NO declaró")&&
  f70.nodes.find(x=>x.id==="f70-testamentos-mee-1991-2000")?.note.includes("90 %")&&
  f70.nodes.find(x=>x.id==="f70-resolucion-aul-2016")?.note.includes("NO resuelve"),
  "F70: corregir secuencia testamentaria y diferencia entre desestimación y veredicto");
for(const id of ["f70-doc-superior-aul2017","f70-doc-aul2017-desestima-i-ii","f70-doc-aul2017-siguen-iii-v","f70-doc-aul2017-dauray"]){
  const e=f70.edges.find(x=>x.id===id);
  assert(e?.claimStatus==="hecho_verificado_independiente"&&e.source==="https://www.courts.ri.gov/Decisions/16-2900.pdf",
    "F70: no contrastada sentencia 2017 "+id);
}
assert(f70.edges.find(x=>x.id==="f70-stmt-aul-2017-alega")?.claimStatus==="hecho_documentado_por_portavoz_citado"&&
  f70.edges.find(x=>x.id==="f70-alleg-aul-legionarios-influencia")?.claimStatus==="alegacion_no_verificada"&&
  f70.metadata.transcriptAudioMatched===false&&f70.metadata.verifiedMinuteReferences===0,
  "F70: pretensiones procesales indebidamente equiparadas a fraude probado o audio verificado");
for(const id of ["f70-mention-cepillo-sin-recibo","f70-mention-cepillo-obolo","f70-mention-maciel-episodio"]){
 const mention=f70.edges.find(e=>e.id===id);
 assert(mention?.claimStatus==="mencion_temporizada_sin_cotejo_audio"&&mention.confidence==="hipotesis",
 "F70: mención ASR no debe constar documentada sin cotejo audio: "+id);
}
// F70: control de decisiones Dauray 2012, Fleet 2001/2003 y desprecinto 2013.
for(const id of ["f70-fallo-dauray-superior-2012","f70-analisis-subsidiario-dauray-2012","f70-litigio-fleet-2001","f70-acuerdo-fleet-2003","f70-fideicomiso-gabrielle-1987","f70-fideicomiso-timothy-charitable","f70-poder-bannon-2000","f70-criterios-inversion-1999","f70-codicilo-brackett-2002","f70-christopher-brackett","f70-fallo-desprecinto-2013","f70-medios-acceso-2013","f70-riesgo-fiduciario-alegado","f70-carta-maciel-1991","f70-jose-alonso"]){
 assert(f70.nodes.some(n=>n.id===id&&n.note.length>110),"F70: nueva fuente incompleta "+id);
}
assert(f70.nodes.find(n=>n.id==="f70-fallo-dauray-superior-2012").note.includes("ESTIMÓ")&&
 f70.nodes.find(n=>n.id==="f70-analisis-subsidiario-dauray-2012").note.includes("condicionalmente")&&
 f70.nodes.find(n=>n.id==="f70-analisis-subsidiario-dauray-2012").note.includes("no establece que las alegaciones sean ciertas")&&
 f70.nodes.find(n=>n.id==="f70-fallo-desprecinto-2013").note.includes("NO dio acceso universal"),
 "F70: diferenciar fallo real, razonamiento subsidiario y apertura limitada de documentos");
for(const id of ["f70-doc-superior-2012-fallo","f70-doc-fleet-acuerdo-2003","f70-doc-fleet-fondo-timothy","f70-doc-bannon-poder-2000","f70-doc-2012-carta-maciel"]){
 const e=f70.edges.find(x=>x.id===id);
 assert(e?.claimStatus==="hecho_verificado_independiente"&&e.source==="https://www.courts.ri.gov/Decisions/10-1195.pdf",
 "F70: falta cita judicial 2012 "+id);
}
assert(f70.edges.find(e=>e.id==="f70-stmt-conflicto-fiduciario-alegado")?.claimStatus==="hecho_documentado_por_portavoz_citado"&&
 f70.edges.find(e=>e.id==="f70-alleg-conflicto-banco-no-probado")?.claimStatus==="alegacion_no_verificada"&&
 f70.edges.find(e=>e.id==="f70-doc-desprecinto-2013-superior")?.source.includes("2013/10-1195.html")&&
 f70.metadata.verifiedMinuteReferences===0&&!f70.metadata.transcriptAudioMatched,
 "F70: no adjudicar fraude o dar por revisado audio a partir de sentencia procesal");
// F70 cuarta pasada: fuente judicial primaria y separación de responsabilidades.
for(const id of ["f70-tribunal-vaticano","f70-sentencia-gabriele-2012",
 "f70-firmeza-gabriele-2012","f70-sciarpelletti","f70-sentencia-sciarpelletti-2012"]){
 const n=f70.nodes.find(x=>x.id===id);
 assert(n?.source.includes("press.vatican.va/")&&n.note.length>90,
  "F70: falta nodo judicial Vatileaks "+id);
}
for(const id of ["f70-doc-tribunal-gabriele-fallo","f70-doc-gabriele-condena",
 "f70-doc-gabriele-firme","f70-doc-tribunal-sciarpelletti","f70-doc-sciarpelletti-condena",
 "f70-doc-dos-procesos-conexos","f70-doc-sciarpelletti-gabriele-vinculo"]){
 const e=f70.edges.find(x=>x.id===id);
 assert(e?.claimStatus==="hecho_verificado_independiente"&&e.source.includes("press.vatican.va")&&
  e.confidence==="documentado"&&e.note.length>60,
  "F70: falta referencia judicial precisa "+id);
}
assert(f70.nodes.find(x=>x.id==="f70-sentencia-gabriele-2012")?.note.includes("REDUJO")&&
 f70.nodes.find(x=>x.id==="f70-sentencia-sciarpelletti-2012")?.note.includes("suspendida")&&
 f70.metadata.independentDocumentaryRelations===141&&
 f70.metadata.transcriptAudioMatched===false&&f70.metadata.verifiedMinuteReferences===0,
 "F70: no confundir pena inicial, pena final, suspensión y escucha de audio");
// Quinta revisión F70: no confundir 224 millones sin moneda del pódcast con pagos de 1984 en USD.
const f70Bank=f70.nodes.find(n=>n.id==="f70-banca-italia-1984");
const f70Amb=f70.nodes.find(n=>n.id==="f70-ambrosiano");
const f70Deal=f70.nodes.find(n=>n.id==="f70-acuerdo-ambrosiano-1984");
const f70Claim=f70.nodes.find(n=>n.id==="f70-afirmacion-224-millones");
assert(f70Bank?.source.includes("bancaditalia.it")&&f70Bank.note.includes("25 de mayo de 1984")&&
 f70Amb?.name==="Banco Ambrosiano"&&f70Deal.note.includes("240,9")&&
 f70Claim?.source.includes("youtube.com/watch?v=rLGs5AXE5iQ")&&
 f70Claim?.note.includes("sin señalar moneda")&&
 f70Claim.podcastNotes?.[0]?.timeSec===4644,
 "F70: monto/moneda y Banco Ambrosiano no están documentados por separado");
for(const id of ["f70-doc-banco-italia-ambrosiano","f70-doc-ior-ambrosiano",
 "f70-doc-italia-acuerdo-1984","f70-doc-ior-acuerdo-1984"]){
 const e=f70.edges.find(e=>e.id===id);
 assert(e?.claimStatus==="hecho_verificado_independiente"&&e.source===f70Bank.source,
  "F70: Banca d'Italia 1984 no contrastada "+id);
}
assert(f70.edges.find(e=>e.id==="f70-stmt-upi-pago-1984")?.claimStatus==="hecho_documentado_por_portavoz_citado"&&
 f70.edges.find(e=>e.id==="f70-alleg-224m-benedicto")?.claimStatus==="alegacion_no_verificada"&&
 f70.edges.find(e=>e.id==="f70-mention-224m")?.claimStatus==="alegacion_no_verificada"&&
 f70.nodes.find(n=>n.id==="f70-episodio").podcastNotes.some(n=>n.timeSec===4644&&n.text.includes("sin especificar moneda"))&&
 f70.metadata.verifiedMinuteReferences===0&&!f70.metadata.transcriptAudioMatched,
 "F70: 224 millones nunca se certifican como euros ni como indemnizacion acreditada");
// F70 sexta revisión: Becciu, jurisdicción vaticana y separación de tres operaciones.
const f70Bc=f70.nodes.find(n=>n.id==="f70-becciu");
const f70V=f70.nodes.find(n=>n.id==="f70-fallo-becciu-2023");
const f70Uk=f70.nodes.find(n=>n.id==="f70-litigio-londres-uk-2025");
const f70Oct=f70.nodes.find(n=>n.id==="f70-audiencia-becciu-oct2026");
assert(f70Bc?.podcastNotes.some(n=>n.timeSec===1489&&n.source.includes("rLGs5AXE5iQ"))&&
 f70Bc.note.includes("Tribunal del Estado de la Ciudad del Vaticano")&&
 f70V?.source.includes("press.vatican.va")&&f70V.note.includes("200.500.000 USD")&&
 f70V.note.includes("125.000 EUR")&&
 f70Uk?.source.includes("judiciary.uk")&&f70Uk.note.includes("NO es la condena penal")&&
 f70Oct?.source.includes("vaticannews.va")&&f70Oct.note.includes("26–29/01/2027"),
 "F70: confusión de jurisdicción, importe o estado del recurso");
const verifiedBc=["f70-doc-tribunal-sentencia-becciu","f70-doc-becciu-sentencia-2023",
 "f70-doc-secretaria-athena-2013","f70-doc-becciu-secretaria-estado",
 "f70-doc-fallo-cooperativa-spes","f70-doc-uk-litigio-secretaria","f70-doc-uk-litigio-athena"];
for(const id of verifiedBc){const e=f70.edges.find(e=>e.id===id);
 assert(e?.claimStatus==="hecho_verificado_independiente"&&
  (e.source===f70V.source||e.source===f70Uk.source),
  "F70: carece de soporte primario jurisdiccional "+id);
}
for(const id of ["f70-stmt-apelacion-becciu-2026","f70-stmt-apelacion-marz-oct2026"]){
 const e=f70.edges.find(e=>e.id===id);
 assert(e?.claimStatus==="hecho_documentado_por_portavoz_citado"&&e.source===f70Oct.source,
  "F70: el estado procesal de 2026 se eleva indebidamente a sentencia definitiva "+id);
}
assert(f70.edges.find(e=>e.id==="f70-alleg-becciu-tribunal-uk")?.claimStatus==="alegacion_no_verificada"&&
 f70.metadata.independentDocumentaryRelations===141&&f70.metadata.explicitContradictionReviews===16&&
 f70.metadata.verifiedMinuteReferences===0&&!f70.metadata.transcriptAudioMatched,
 "F70: no atribuir sentencia penal inglesa ni certificar audio");
// F70 séptima revisión: tres alegaciones de Óbolo vs autodeclaración financiera de fuentes primarias.
const b24=f70.nodes.find(n=>n.id==="f70-obolo-informe-2024");
const b25=f70.nodes.find(n=>n.id==="f70-obolo-informe-2025");
const bsee=f70.nodes.find(n=>n.id==="f70-estados-see-2024");
const bfund=f70.nodes.find(n=>n.id==="f70-obolo-san-pedro");
assert(b24?.source.includes("obolodisanpietro.va")&&b24.note.includes("61,2")&&b24.note.includes("13,3")&&
 b25?.source.includes("obolodisanpietro.va")&&b25.note.includes("41,2")&&b25.note.includes("13,3")&&
 bsee?.source.includes("spe.va")&&bsee.note.includes("-44,4")&&bsee.note.includes("+1,6")&&
 bfund?.note.includes("no constituye el conjunto de limosnas parroquiales"),
 "F70: importes o perímetros del Óbolo 2024/2025 y Santa Sede 2024 mal conciliados");
const oboloClaims=[
 ["f70-afirmacion-obolo-mitad",4437],
 ["f70-afirmacion-obolo-caridad",4467],
 ["f70-afirmacion-obolo-13m",4475]
];
for(const [id,time] of oboloClaims){
 const node=f70.nodes.find(x=>x.id===id);
 assert(node?.podcastNotes?.some(p=>p.timeSec===time&&p.status.includes("sin_cotejo_audio"))&&
 /audio (?:no cotejado|y hablante aún sin verificación)/iu.test(node.note)&&
 node.source==="https://www.youtube.com/watch?v="+videos[0]+"&t="+time+"s",
 "F70: 3 menciones no pueden darse como minuto cotejado: "+id);
}
for(const id of ["f70-alleg-obolo-50-episodio","f70-alleg-obolo-50-fondo",
 "f70-alleg-obolo-solo-caridad","f70-alleg-obolo-caridad-fondo",
 "f70-alleg-obolo-13m-episodio","f70-alleg-obolo-13m-francisco"]){
 const e=f70.edges.find(x=>x.id===id);
 assert(e?.claimStatus==="alegacion_no_verificada", "F70: alegación del audio elevada a hecho: "+id);
}
for(const id of ["f70-doc-obolo-memoria-2024","f70-doc-obolo-memoria-2025",
 "f70-doc-see-cuentas-2024"]){
 const e=f70.edges.find(x=>x.id===id);
 assert(e?.claimStatus==="hecho_verificado_independiente", "F70: falta documento institucional: "+id);
}
for(const id of ["f70-stmt-obolo-2024-mision","f70-stmt-obolo-2025-mision",
 "f70-stmt-obolo-2025-asistencia","f70-stmt-guerrero-2021-mision",
 "f70-stmt-guerrero-2021-reservas"]){
 const e=f70.edges.find(x=>x.id===id);
 assert(e?.claimStatus==="hecho_documentado_por_portavoz_citado",
 "F70: autodeclaración del Óbolo o prefecto confundida con auditoría independiente: "+id);
}
assert(f70.metadata.independentDocumentaryRelations===141&&
 f70.metadata.verifiedMinuteReferences===0&&!f70.metadata.transcriptAudioMatched,
 "F70: no se ha escuchado audio ni acreditado recepción del 50 por ciento");
// F70 octava revisión: separar recibo individual, contabilidad y diligencia AML.
const donorReg=f70.nodes.find(x=>x.id==="f70-donacion-registro-afirmacion");
const donorReceipt=f70.nodes.find(x=>x.id==="f70-donacion-recibo-cepillo-afirmacion");
const donorMotu=f70.nodes.find(x=>x.id==="f70-motu-fondos-papales-2020");
const donorPortal=f70.nodes.find(x=>x.id==="f70-portal-donaciones-obolo");
const donorAsif=f70.nodes.find(x=>x.id==="f70-asif-r5-donaciones-2018");
const donorFaq=f70.nodes.find(x=>x.id==="f70-faq-obolo-deduccion-italia");
assert(donorReg?.podcastNotes.some(x=>x.timeSec===4501)&&
 donorReceipt?.podcastNotes.some(x=>x.timeSec===4531)&&
 donorReg.note.includes("NO")===false&&donorReceipt.note.includes("recibo personal")&&
 donorMotu?.note.includes("contabilidad separada")&&
 donorPortal?.source.includes("obolodisanpietro.va/es/dona.html")&&
 donorAsif?.note.includes("NO evidencia")&&
 donorFaq?.note.includes("no son fiscalmente deducibles"),
 "F70: declaraciones de efectivo y normas de registro mezcladas");
for(const id of ["f70-alleg-donativos-no-registro","f70-alleg-no-registro-obolo"]){
 const e=f70.edges.find(x=>x.id===id);
 assert(e?.claimStatus==="alegacion_no_verificada","F70: afirmar falta de registro como hecho "+id);
}
for(const id of ["f70-mention-cepillo-sin-recibo","f70-mention-cepillo-obolo"]){
 const e=f70.edges.find(x=>x.id===id);
 assert(e?.claimStatus==="mencion_temporizada_sin_cotejo_audio",
 "F70: ausencia de justificante individual no implica falta de asiento contable "+id);
}
for(const id of ["f70-doc-motu-2020-obolo","f70-doc-motu-2020-apsa",
 "f70-doc-apsa-gestiona-obolo","f70-doc-portal-obolo","f70-doc-asif-r5-indicadores"]){
 const e=f70.edges.find(x=>x.id===id);
 assert(e?.claimStatus==="hecho_verificado_independiente",
 "F70: falta prueba documental de norma o portal "+id);
}
for(const id of ["f70-stmt-portal-registro-donante","f70-stmt-asif-r5-obolo",
 "f70-stmt-faq-obolo-italia"]){
 const e=f70.edges.find(x=>x.id===id);
 assert(e?.claimStatus==="hecho_documentado_por_portavoz_citado",
 "F70: declaración institucional convertida indebidamente en auditoría "+id);
}
assert(f70.metadata.independentDocumentaryRelations===141&&
 f70.metadata.explicitContradictionReviews===16&&
 f70.metadata.verifiedMinuteReferences===0&&!f70.metadata.transcriptAudioMatched,
 "F70: anotación textual no acredita escucha del audio");
// F70 novena revisión: institución denunciante, elogio público, visita y motivación son proposiciones diferentes.
const maciel=f70.nodes.find(n=>n.id==="f70-marcial-maciel");
const jp2=f70.nodes.find(n=>n.id==="f70-juan-pablo-ii");
const speech=f70.nodes.find(n=>n.id==="f70-discurso-jpii-maciel-2004");
const cdf=f70.nodes.find(n=>n.id==="f70-cdf");
const note06=f70.nodes.find(n=>n.id==="f70-comunicado-maciel-2006");
const note10=f70.nodes.find(n=>n.id==="f70-comunicado-legion-2010");
const berry=f70.nodes.find(n=>n.id==="f70-berry-reportaje-2010");
const claim=f70.nodes.find(n=>n.id==="f70-afirmacion-maciel-donativos");
assert(maciel?.note.includes("NO son sentencia penal")&&
 jp2?.note.includes("NO demuestra por sí sola")&&
 speech?.source.includes("vatican.va/content/john-paul-ii/")&&
 cdf?.note.includes("1998")&&note06?.source.includes("/2006/05/19/")&&
 note10?.source.includes("resources_comunicato-legionari-cristo-2010")&&
 berry?.source.includes("ncronline.org")&&
 claim?.podcastNotes.some(n=>n.timeSec===1278)&&
 claim.note.includes("PERO"),
 "F70: motivos del retraso confundidos con documentación de 2004, 2006 y 2010");
for(const id of ["f70-doc-jp2-discurso-2004","f70-doc-discurso-maciel-2004",
 "f70-doc-discurso-legion-2004","f70-doc-cdf-comunicado-2006",
 "f70-doc-maciel-retiro-2006","f70-doc-cdf-maciel-1998",
 "f70-doc-visita-legion-2010","f70-doc-visita-maciel-2010",
 "f70-doc-berry-reportaje-2010","f70-doc-jp2-maciel-reconocimiento"]){
 const e=f70.edges.find(x=>x.id===id);
 assert(e?.claimStatus==="hecho_verificado_independiente"&&e.source!=="",
 "F70: falta documento primario o existencia de publicación "+id);
}
for(const id of ["f70-stmt-berry-maciel-curia","f70-stmt-berry-legion-finanzas"]){
 const e=f70.edges.find(x=>x.id===id);
 assert(e?.claimStatus==="hecho_documentado_por_portavoz_citado"&&e.source===berry.source,
 "F70: testimonio de Berry convertido en hecho jurídicamente establecido "+id);
}
for(const id of ["f70-alleg-maciel-donativos","f70-alleg-maciel-motivo-jp2",
 "f70-alleg-maciel-motivo-legion"]){
 const e=f70.edges.find(x=>x.id===id);
 assert(e?.claimStatus==="alegacion_no_verificada",
 "F70: falta mantener el móvil financiero como alegación "+id);
}
assert(f70.edges.find(x=>x.id==="f70-mention-maciel-episodio")?.claimStatus==="mencion_temporizada_sin_cotejo_audio"&&
 f70.metadata.independentDocumentaryRelations===141&&f70.metadata.explicitContradictionReviews===16&&
 f70.metadata.verifiedMinuteReferences===0&&!f70.metadata.transcriptAudioMatched,
 "F70: ninguna cita se ha validado mediante audio");
// F70 décima revisión: la atribución de un relato no acredita pago, soborno ni conocimiento del papa.
const berryDoc=f70.nodes.find(n=>n.id==="f70-berry-reportaje-2010");
const canon1302=f70.nodes.find(n=>n.id==="f70-canon-1302");
const berryWitness=f70.nodes.find(n=>n.id==="f70-fichter");
const berryPayments=[
 ["dziwisz-50k-1997","50.000"],
 ["sodano-5k-10k","10.000"],
 ["martinez-sobre-1994","1994"],
 ["pironio-reforma","factura"],
 ["fichter-viajes","10.000"],
 ["ratzinger-rechazo-1997","1997"],
 ["sodano-presion-cdf","1998"]
];
assert(berryDoc?.source.includes("ncronline.org")&&
 canon1302?.source.includes("vatican.va/archive/cod-iuris-canonici/")&&
 canon1302.note.includes("NO constan hechos de aplicación individual")&&
 berryWitness?.note.includes("no prueba")&&
 f70.metadata.independentDocumentaryRelations===141,
 "F70: faltan investigación original, canon 1302 o cautelas probatorias");
for(const [name,keyword] of berryPayments){
 const n=f70.nodes.find(x=>x.id==="f70-berry-afirm-"+name);
 const statement=f70.edges.find(e=>e.id==="f70-stmt-berry-"+name);
 const allegation=f70.edges.find(e=>e.id==="f70-alleg-berry-"+name);
 assert(n?.note.includes(keyword)&&
 statement?.claimStatus==="hecho_documentado_por_portavoz_citado"&&
 statement.a==="f70-berry-reportaje-2010"&&statement.b===n.id&&
 allegation?.claimStatus==="alegacion_no_verificada"&&allegation.a===n.id,
 "F70: los testimonios individuales de Berry no son hechos probados: "+name);
}
for(const id of ["f70-alleg-familia-legion-dziwisz","f70-alleg-sodano-cdf-presiones",
 "f70-alleg-fichter-legion-fondos"]){
 assert(f70.edges.find(e=>e.id===id)?.claimStatus==="alegacion_no_verificada",
 "F70: atribución periodística sin fuente bancaria elevada a hecho "+id);
}
assert(f70.edges.find(e=>e.id==="f70-doc-canon-1302-reportaje")?.claimStatus==="hecho_verificado_independiente"&&
 f70.edges.find(e=>e.id==="f70-stmt-berry-fichter-autor-testimonio")?.claimStatus==="hecho_documentado_por_portavoz_citado"&&
 f70.edges.find(e=>e.id==="f70-stmt-berry-cafardi-criterio")?.claimStatus==="hecho_documentado_por_portavoz_citado"&&
 f70.metadata.verifiedMinuteReferences===0&&!f70.metadata.transcriptAudioMatched,
 "F70: la norma canónica y existencia del reportaje no verifican pagos reales ni audio");
// F70 undécima revisión: sentencia sobre donativos y limitaciones del fallo, no sobornos probados.
const n70=id=>f70.nodes.find(n=>n.id===id),e70=id=>f70.edges.find(e=>e.id===id);
const mee=n70("f70-gabrielle-mee"),court=n70("f70-fallo-dauray-2015"),claim90=n70("f70-berry-afirm-martinez-90k-2013"),ncr13=n70("f70-ncr-berry-2013");
assert(mee?.source.includes("courts.ri.gov")&&mee.note.includes("60 M USD")&&
 /falta de legitimación activa de Dauray/iu.test(court?.note)&&/revoca la condena procesal de honorarios/iu.test(court?.note)&&
 court?.note.includes("1,21 M USD")&&court?.note.includes("590.000 USD")&&
 court?.note.includes("400.000 USD")&&
 ncr13?.source.includes("ncronline.org")&&claim90?.note.includes("NO documento bancario")&&
 n70("f70-martinez-somalo")?.note.includes("21/01/1992")&&
 n70("f70-dziwisz")?.note.includes("24/03/2006"),
 "F70: faltan fuentes de Dauray, 1992–2004, 1997 no cardenal o moneda/fechas de transacciones");
for(const id of ["f70-doc-supremo-fallo-dauray","f70-doc-fallo-dauray-legitimacion",
 "f70-doc-fallo-mee-benefactora","f70-doc-dauray-litigo-mee",
 "f70-doc-caso-litigio-legionarios","f70-doc-mee-donacion-inicial",
 "f70-doc-mee-donacion-2006","f70-doc-mee-donacion-2007",
 "f70-doc-mee-transferencia-2008","f70-doc-fleet-fiducia-mee",
 "f70-doc-thornwood-legionarios","f70-doc-fleet-thornwood-financiacion",
 "f70-doc-supremo-caso-dauray"]){
 const e=e70(id);
 assert(e?.claimStatus==="hecho_verificado_independiente"&&e.source===court.source,
  "F70: movimiento o resolución judicial sin respaldo documental: "+id);
}
for(const id of ["f70-stmt-dauray-60m-alleg","f70-stmt-berry-2013-martinez-90k",
 "f70-stmt-berry-2013-martinez-2010-link","f70-stmt-berry-2013-fichter"]){
 assert(e70(id)?.claimStatus==="hecho_documentado_por_portavoz_citado",
  "F70: alegación judicial o periodística tratada como transacción: "+id);
}
assert(e70("f70-alleg-martinez-90k-solo-testimonio")?.claimStatus==="alegacion_no_verificada"&&
 n70("f70-fleet-bank-of-america")?.note.includes("NO es el IOR")&&
 n70("f70-thornwood-legionarios")?.note.includes("25 M USD")&&
 f70.metadata.independentDocumentaryRelations===141&&
 f70.metadata.explicitContradictionReviews===16&&f70.metadata.verifiedMinuteReferences===0&&
 !f70.metadata.transcriptAudioMatched,
 "F70: no inferir fraude de datos contables, no dar audio como verificado");
for(const e of ["f70-doc-archive-access","f70-doc-archive-rename-2019","f70-doc-pio-xii-open-2020",
 "f70-doc-francisco-praedicate","f70-doc-praedicate-curia","f70-doc-ior-2025-report",
 "f70-doc-moneyval-2024","f70-doc-asif-ior-2025","f70-doc-apelacion-fondos-2026"]){
 const link=f70.edges.find(x=>x.id===e);
 assert(link&&link.source.startsWith("https://")&&!link.source.includes("youtube.com"),
  "Falta respaldo institucional de "+e);
}
for(const e of [
 ["study-f70-vatican-archive-renamed-2019","2019-10-28"],
 ["study-f70-pius-xii-archive-open-2020","2020-03-02"],
 ["study-f70-praedicate-evangelium-2022","2022-06-05"]]){
 const entry=feed.items.find(x=>x.id===e[0]);
 assert(entry&&entry.investigation.date===e[1]&&entry.investigation.sourceOrder===70,
 "Falta hito de archivo o reforma romana: "+e[0]);
}
assert(reg.sourceCatalog.entries.find(e=>e.order===70)?.analysisCoverage.percent===29,
 "El porcentaje editorial F70 debe reflejar la segunda revisión sin sugerir audio completo");

const f72Iran=ctx.window.IDEA_TELARANA_F72_REVIEW;
assert(f72Iran.metadata.independentDocumentaryRelations===23&&f72Iran.metadata.verifiedMinuteReferences===0,
 "F72: el contraste institucional no equivale a minutos de audio verificados");
for(const eid of ["f72-doc-netanyahu-presentacion-archivo-2018","f72-doc-oiea-evaluacion-2015",
 "f72-doc-oiea-comunicado-mayo-2018","f72-doc-oiea-reitera-2015-en-2018"]){
 const e=f72Iran.edges.find(e=>e.id===eid);
 assert(e&&e.confidence==="documentado"&&e.claimStatus==="hecho_verificado_independiente"&&/^https:\/\//.test(e.source),
 "F72: falta separar discurso, informe OIEA y declaración pública 2018: "+eid);
}
assert(f72Iran.nodes.find(n=>n.id==="f72-informe-oiea-2015")?.note.includes("2015")&&
 f72Iran.nodes.find(n=>n.id==="f72-comunicado-oiea-2018")?.note.includes("no puede etiquetarse como prueba"),
 "F72: no se distinguen los límites temporales y la falta de aval público del OIEA");


const f73Iran=ctx.window.IDEA_TELARANA_F73_REVIEW;
assert(f73Iran.metadata.independentDocumentaryRelations===160,
 "F73: recuento documental no conciliado");
for(const id of ["f73-doc-israel-ataques-jun2025","f73-doc-ataques-natanz-2025",
 "f73-doc-oiea-acta-onu-2025","f73-doc-acta-natanz-2025"]){
 const e=f73Iran.edges.find(x=>x.id===id);
 assert(e&&e.claimStatus==="hecho_verificado_independiente"&&e.confidence==="documentado"&&/^https:\/\//.test(e.source),
  "F73: faltan los contrastes oficiales de ataque y daños de junio 2025: "+id);
}
for(const id of ["f73-alleg-mossad-reuters-2025","f73-alleg-reuters-ataques-2025"]){
 const e=f73Iran.edges.find(x=>x.id===id);
 assert(e&&e.claimStatus==="alegacion_no_verificada"&&e.confidence==="hipotesis"&&/reuters.com/.test(e.source)&&/NO pudo|no cuenta/i.test(e.note),
  "F73: versiones de fuentes anónimas convertidas en operaciones acreditadas: "+id);
}
for(const id of ["f73-doc-oiea-comparecencia-2026","f73-doc-grossi-iran-inspeccion-2026"]){
 const e=f73Iran.edges.find(x=>x.id===id);
 assert(e&&e.claimStatus==="hecho_documentado_por_portavoz_citado"&&e.temporalContext==="posterior_a_entrevista"&&e.source.includes("transcripts.un.org"),
  "F73: intervención ONU posterior al podcast interpretada como afirmación del entrevistado: "+id);
}
assert(f73Iran.nodes.find(x=>x.id==="f73-onu-grossi-oct2026")?.note.includes("NO es acta oficial"),
 "F73: falta advertencia sobre la transcripción automatizada de Naciones Unidas");
for(const [a,b] of [["f72-oiea","f73-oiea"],["f72-natanz","f73-natanz"]]){
 const aa=ctx.window.IDEA_TELARANA_F72_REVIEW.nodes.find(x=>x.id===a),
 bb=f73Iran.nodes.find(x=>x.id===b);
 assert(aa&&bb&&aa.name===bb.name,"F72/F73 duplicarán la misma instalación u organismo: "+a);
}


// Sexta revisión: Midnight Hammer de EE. UU. no es sinónimo de la
// operación israelí del 13/06 ni valida atribuciones al Mossad.
const f73June=ctx.window.IDEA_TELARANA_F73_REVIEW;
assert(f73June.metadata.independentDocumentaryRelations===160&&f73June.metadata.verifiedMinuteReferences===0,
 "F73: ampliar respaldo documental no equivale a audio verificado");
const statements=[
 "f73-doc-eeuu-midnight-hammer","f73-doc-midnight-fordow","f73-doc-midnight-natanz",
 "f73-doc-midnight-isfahan","f73-doc-pentagono-midnight"
];
for(const id of statements){
 const e=f73June.edges.find(x=>x.id===id);
 assert(e&&e.confidence==="documentado"&&e.claimStatus==="hecho_documentado_por_portavoz_citado"&&
 e.source.includes("defense.gov")&&!e.note.includes("Mossad ejecutó"),
  "F73: comunicado militar propio presentado como constatación de autoría clandestina: "+id);
}
for(const id of ["f73-doc-oiea-informe-sept2025","f73-doc-gov2025-50-iran",
 "f73-doc-gov2025-50-fordow","f73-doc-gov2025-50-natanz"]){
 const e=f73June.edges.find(x=>x.id===id);
 assert(e&&e.confidence==="documentado"&&e.claimStatus==="hecho_verificado_independiente"&&
 e.source.includes("/gov2025-50.pdf"),
  "F73: informe OIEA ausente o confundido con afirmación del Pentágono: "+id);
}
const report=f73June.nodes.find(x=>x.id==="f73-oiea-gov2025-50");
assert(report?.note.includes("440,9 kg")&&report.note.includes("13/06/2025")&&
 report.note.includes("no acredita fabricación de armas"),
 "F73: estimación anterior al ataque incorrectamente interpretada como armamento nuclear");
assert(f73June.nodes.find(x=>x.id==="f73-midnight-hammer")?.note.includes("distinta")&&
 f73June.nodes.find(x=>x.id==="f73-isfahan")?.note.includes("medios de ataque"),
 "F73: no se separan fecha, mando militar y armamento entre Fordow/Natanz/Isfahán");


// Auditoría: una admisión de responsabilidad estatal no identifica la unidad que ejecutó
// el asesinato, y una acusación iraní tampoco.
const c72=ctx.window.IDEA_TELARANA_F72_REVIEW,c73=ctx.window.IDEA_TELARANA_F73_REVIEW;
for(const id of ["f72-doc-cohen-entrevista-2021","f72-doc-entrevista-archivo-2018","f72-doc-mossad-archivo-relato-cohen"]){
 const e=c72.edges.find(x=>x.id===id);
 assert(e?.claimStatus==="hecho_documentado_por_portavoz_citado"&&e.confidence==="documentado"&&e.source.includes("timesofisrael.com"),
  "F72: relato del exdirector de Mossad convertido en hecho independiente: "+id);
}
assert(c72.edges.find(x=>x.id==="f72-doc-yossi-cohen-direccion")?.claimStatus==="hecho_verificado_independiente",
 "F72: cargo institucional de Cohen no documentado");
assert(c72.nodes.find(x=>x.id==="f72-archivo")?.note.includes("10/06/2021"),
 "F72: no se distingue archivo presentado en abril 2018 de descripción pública de Cohen de 2021");
assert(c73.edges.find(x=>x.id==="f73-doc-fakhrizadeh-muerte-2020")?.claimStatus==="hecho_verificado_independiente",
 "F73: el asesinato de Fakhrizadeh no está documentado");
assert(c73.nodes.find(x=>x.id==="f73-mohsen-fakhrizadeh")?.note.includes("ni se demostró públicamente")&&
 c73.nodes.find(x=>x.id==="f73-mohsen-fakhrizadeh")?.note.includes("Israel no reconoció"),
 "F73: se ha omitido la distinción entre muerte documentada y atribución iraní");
for(const id of ["f73-doc-katz-reuters-haniyeh","f73-doc-reuters-katz-asesinato","f73-doc-israel-katz-declaracion"]){
 const e=c73.edges.find(x=>x.id===id);
 assert(e?.claimStatus==="hecho_documentado_por_portavoz_citado"&&e.source.includes("reuters.com")&&!/Mossad (llev[oó] a cabo|ejecut[oó])/.test(e.note),
  "F73: admisión estatal sobre Haniyeh interpretada como ejecución por Mossad: "+id);
}
assert(c73.edges.find(x=>x.id==="f73-doc-haniyeh-muerte-2024")?.claimStatus==="hecho_verificado_independiente",
 "F73: la muerte de Haniyeh no está documentada");
assert(!c73.edges.some(x=>x.a==="f73-mossad"&&/fakhrizadeh|haniyeh/.test(x.b)||x.b==="f73-mossad"&&/fakhrizadeh|haniyeh/.test(x.a)),
 "F73: no crear aristas de Mossad a asesinatos por inferencias");
assert(c72.metadata.independentDocumentaryRelations===23&&c73.metadata.independentDocumentaryRelations===160,
 "F72/F73: metadatos de relaciones documentales desincronizados");


// F72: incendios 2020, apagón 2021, atribución periodística y verificación OIEA.
const natanzF72=ctx.window.IDEA_TELARANA_F72_REVIEW;
for(const [edgeId,host] of [
 ["f72-doc-natanz-incendio-julio2020","pbs.org"],
 ["f72-doc-natanz-apagon-abril2021","pbs.org"],
 ["f72-doc-oiea-informe-mayo2021","iaea.org"],
 ["f72-doc-gov2021-natanz-continuidad","iaea.org"]
]){
 const e=natanzF72.edges.find(x=>x.id===edgeId);
 assert(e&&e.claimStatus==="hecho_verificado_independiente"&&e.confidence==="documentado"&&e.source.includes(host),
  "F72: no se diferencia incidente observado y evaluación nuclear: "+edgeId);
}
for(const edgeId of ["f72-alleg-mossad-reporte-natanz2021","f72-alleg-reporte-apagon-natanz2021"]){
 const e=natanzF72.edges.find(x=>x.id===edgeId);
 assert(e&&e.claimStatus==="alegacion_no_verificada"&&e.confidence==="hipotesis"&&
  e.source.includes("timesofisrael.com")&&/anónim|identificar|NO demuestra/i.test(e.note),
  "F72: atribución periodística anónima del Mossad convertida en hecho: "+edgeId);
}
assert(!natanzF72.edges.some(x=>x.a==="f72-mossad"&&x.b==="f72-natanz-apagon-2021"||
 x.b==="f72-mossad"&&x.a==="f72-natanz-apagon-2021"),
 "F72: nunca representar la atribución anónima como arista operativa Mossad→apagón");
const iaea2021=natanzF72.nodes.find(x=>x.id==="f72-oiea-gov2021-28");
assert(iaea2021&&iaea2021.note.includes("24/05/2021")&&iaea2021.note.includes("NO demuestra inexistencia de daños")&&
 iaea2021.source.includes("gov2021-28.pdf"),
 "F72: la observación del OIEA de mayo de 2021 no debe tratarse como certificación del sabotaje");
assert(natanzF72.nodes.find(x=>x.id==="f72-natanz-incendio-2020")?.name!==natanzF72.nodes.find(x=>x.id==="f72-natanz-apagon-2021")?.name,
 "F72: se están confundiendo los incidentes de julio 2020 y abril 2021");


// F72: los testimonios de dos fechas no son la misma observación,
// una admisión de Cohen en 2026 supera la atribución anónima de 2021.
const natanzCohen=ctx.window.IDEA_TELARANA_F72_REVIEW;
for(const id of [
 "f72-quote-cohen-lepoint-2026","f72-quote-lepoint-apagon-2021",
 "f72-quote-lepoint-mossad-2026","f72-doc-evolucion-cohen-2021-2026"
]){
 const e=natanzCohen.edges.find(x=>x.id===id);
 assert(e&&e.claimStatus==="hecho_documentado_por_portavoz_citado"&&
  e.confidence==="documentado"&&e.source.startsWith("https://www.lepoint.fr/"),
  "F72: nueva declaración de Cohen incorrectamente clasificada: "+id);
}
for(const id of ["f72-quote-zarif-iranintl-2025","f72-quote-iranintl-plataforma-sin-fecha"]){
 const e=natanzCohen.edges.find(x=>x.id===id);
 assert(e&&e.claimStatus==="hecho_documentado_por_portavoz_citado"&&
  e.source.includes("iranintl.com")&&e.note.includes("Natanz")&&/(no equivale|no conectarla)/i.test(e.note),
  "F72: declaración de Zarif interpretada como prueba del mismo sabotaje: "+id);
}
assert(!natanzCohen.edges.some(x=>
 ["f72-mohammad-javad-zarif","f72-iranintl-zarif-2025","f72-plataforma-zarif-sin-fecha"].includes(x.a)&&
 ["f72-natanz-apagon-2021","f72-natanz-incendio-2020"].includes(x.b)||
 ["f72-mohammad-javad-zarif","f72-iranintl-zarif-2025","f72-plataforma-zarif-sin-fecha"].includes(x.b)&&
 ["f72-natanz-apagon-2021","f72-natanz-incendio-2020"].includes(x.a)),
 "F72: no vincular la plataforma indeterminada de Zarif a Natanz 2020/2021");
assert(natanzCohen.nodes.find(n=>n.id==="f72-lepoint-cohen-2026")?.note.includes("NO queda demostrada")&&
 natanzCohen.nodes.find(n=>n.id==="f72-natanz-apagon-2021")?.note.includes("CONTRASTE POSTERIOR")&&
 natanzCohen.nodes.find(n=>n.id==="f72-yossi-cohen")?.note.includes("10/06/2021"),
 "F72: omisión del límite probatorio, confesión posterior o cronología");
assert(natanzCohen.metadata.verifiedMinuteReferences===0&&natanzCohen.metadata.transcriptAudioMatched===false,
 "F72: contrastar un artículo no implica cotejo del audio");

const f72=ctx.window.IDEA_TELARANA_F72_REVIEW, f73=ctx.window.IDEA_TELARANA_F73_REVIEW;
assert(f72.metadata.crossSourceLinks.includes(69)&&f72.metadata.crossSourceLinks.includes(73), "F72 sin contraste cruzado");
assert(f73.metadata.crossSourceLinks.includes(69)&&f73.metadata.crossSourceLinks.includes(72), "F73 sin contraste cruzado");
assert(f72.metadata.verifiedMinuteReferences===0&&f73.metadata.verifiedMinuteReferences===0, "No elevar subtítulos a escucha audiovisual");
assert(f72.nodes.find(x=>x.id==="f72-shinbet")?.name==="Shin Bet", "F72 debe reutilizar el nombre canónico de Shin Bet de F69");
for(const id of ["f72-doc-stuxnet-natanz","f72-doc-eichmann-mossad","f72-doc-pagers-hizbula","f72-doc-enisa-stuxnet","f72-doc-stuxnet-siemens","f73-doc-morocco-israel","f73-doc-israel-abraham","f73-doc-pegasus-sanchez","f73-doc-ccn-pegasus","f73-doc-pagers-hizbula","f73-doc-israel-pagers","f73-doc-dgst-pegasus-amnistia","f73-doc-informe-dgst-amnistia","f73-doc-audiencia-archivo-2026","f73-doc-archivo-sanchez-2026"]){
 const e=[...f72.edges,...f73.edges].find(x=>x.id===id);
 assert(e&&e.source.startsWith("https://")&&/documentado/.test(e.confidence), "Falta evidencia independiente: "+id);
}
for(const id of ["f72-mention-sayanim","f73-mention-mohamed","f73-mention-sanchez"]){
 const e=[...f72.edges,...f73.edges].find(x=>x.id===id);
 assert(e&&e.confidence==="hipotesis"&&e.source.includes("youtube.com/"),"Alegación convertida en relación demostrada: "+id);
}
const morocco=feed.items.find(e=>e.id==="study-f73-israel-marruecos-declaracion-2020");
const pagers=feed.items.find(e=>e.id==="study-f72-dispositivos-libano-septiembre-2024");
assert(morocco?.investigation?.date==="2020-12-22"&&morocco.investigation.sourceOrder===73, "Falta declaración Israel–Marruecos");
assert(pagers?.investigation?.date==="2024-09-17"&&pagers.investigation.sourceOrder===72,"Falta fecha de las explosiones en Líbano");
assert(pagers.investigation.otherSourceMentions.some(x=>x.sourceOrder===73),"F73 no está vinculado a explosiones existentes");
assert(feed.items.filter(e=>e.id==="study-vf150-eichmann-1960").length===1,
 "La captura de Eichmann no debe duplicarse");
assert(feed.items.find(e=>e.id==="study-v2-pegasus-revelacion-2022")?.investigation?.otherSourceMentions?.some(x=>x.sourceOrder===73),"No se reutiliza el hito de Pegasus ya existente");
assert(feed.items.find(e=>e.id==="study-f24-ataques-hamas-israel-2023")?.investigation?.otherSourceMentions?.some(x=>x.sourceOrder===72)&&feed.items.find(e=>e.id==="study-f24-ataques-hamas-israel-2023")?.investigation?.otherSourceMentions?.some(x=>x.sourceOrder===73),"No se ha cruzado el 7/10 con ambas fuentes");
assert(reg.sourceCatalog.entries.find(e=>e.order===72)?.analysisCoverage.percent===27&&reg.sourceCatalog.entries.find(e=>e.order===73)?.analysisCoverage.percent===26,"Ranking editorial F72/F73 no sincronizado");


// Octava revisión F73: pruebas forenses, declaraciones oficiales y autoría no adjudicada.
const f73Pegasus=ctx.window.IDEA_TELARANA_F73_REVIEW;
for(const suffix of ["nso-group","citizen-lab","citizen-lab-hide-seek-2018","atlas-operador",
  "amnistia-security-lab","amnistia-marruecos-2019","maati-monjib","abdessadak-bouchattaoui",
  "amnistia-omar-radi-2020","omar-radi","inyeccion-red-pegasus","aminatou-haidar",
  "amnistia-haidar-2022","gobierno-pegasus-mayo-2022","margarita-robles",
  "fernando-grande-marlaska","luis-planas","pega-parlamento-2023","alegacion-marruecos-sanchez"]){
  assert(f73Pegasus.nodes.some(n=>n.id==="f73-"+suffix&&n.note.length>120),
    "F73: fuente forense sin ficha o advertencia editorial: "+suffix);
}
assert(f73Pegasus.nodes.find(n=>n.id==="f73-atlas-operador").note.includes("no una admisión")&&
  f73Pegasus.nodes.find(n=>n.id==="f73-luis-planas").note.includes("FALLIDO")&&
  f73Pegasus.nodes.find(n=>n.id==="f73-alegacion-marruecos-sanchez").note.includes("PROVISIONALMENTE")&&
  f73Pegasus.nodes.find(n=>n.id==="f73-citizen-lab-hide-seek-2018").note.includes("36 operadores"),
  "F73: confusión de ATLAS con identidad estatal o cuarto dispositivo infectado");
for(const id of ["f73-doc-moncloa-2022-ccn","f73-doc-moncloa-2022-planas",
  "f73-doc-moncloa-2022-marlaska","f73-doc-moncloa-2022-robles"]){
 const edge=f73Pegasus.edges.find(e=>e.id===id);
 assert(edge?.confidence==="documentado"&&edge.source.includes("lamoncloa.gob.es")&&
 edge.claimStatus!=="alegacion_no_verificada","F73: documento oficial sin atribución correcta: "+id);
}
for(const id of ["f73-alleg-f73-marruecos-sanchez","f73-alleg-f73-sanchez-marruecos","f73-alleg-f73-entrevista-marruecos"]){
 const edge=f73Pegasus.edges.find(e=>e.id===id);
 assert(edge?.claimStatus==="alegacion_no_verificada"&&edge.confidence==="hipotesis",
  "F73: inferencia de autoría marroquí presentada como hecho: "+id);
}
assert(f73Pegasus.metadata.independentDocumentaryRelations===160&&
 f73Pegasus.metadata.transcriptAudioMatched===false&&f73Pegasus.metadata.verifiedMinuteReferences===0&&
 reg.sourceCatalog.entries.find(x=>x.order===73)?.analysisCoverage.percent===26,
 "F73: cobertura heurística y minutos acústicos indebidamente incrementados");
// Novena revisión F73: distinguir detección/avisos previos, autoría y complacencia deliberada.
const f73Oct=ctx.window.IDEA_TELARANA_F73_REVIEW;
for(const x of ["hamas","ataque-7oct-2023","shinbet","aman","unidad8200","plan-jericho-walls","toi-investigacion-2025","idf-inquiries-oct7","declaracion-halevi-feb2025","onu-comision-2024","onu-informe-ahrc56-26","david-barnea","barnea-biografia-2021","advertencia-egipto-2023","mccaul-2023","advertencia-emiratos-2026","desmentido-uae-netanyahu-2026","afirmacion-shinbet-culpa","afirmacion-israel-sabia","afirmacion-dos-avisos","afirmacion-barnea-shinbet"]){
 assert(f73Oct.nodes.some(n=>n.id==="f73-"+x&&n.note.length>120),"F73: ficha 7/10 incompleta "+x);
}
const claimed=["afirmacion-shinbet-culpa","afirmacion-israel-sabia","afirmacion-dos-avisos","afirmacion-barnea-shinbet"];
const expected=[4078,4326,4392,4443];
for(let i=0;i<claimed.length;i++){
 const n=f73Oct.nodes.find(n=>n.id==="f73-"+claimed[i]);
 assert(n.podcastNotes.length===1&&n.podcastNotes[0].timeSec===expected[i]&&
 n.podcastNotes[0].status==="alegacion_no_verificada"&&n.source.includes("youtube.com")&&
 !n.source.includes("docs.google.com"),"F73: minuto de ASR o privacidad alterados");
}
assert(f73Oct.nodes.find(n=>n.id==="f73-plan-jericho-walls").note.includes("no se ha consultado")&&
 f73Oct.nodes.find(n=>n.id==="f73-advertencia-emiratos-2026").note.includes("no confirmó oficialmente")&&
 f73Oct.nodes.find(n=>n.id==="f73-barnea-biografia-2021").note.includes("Tzomet"),
 "F73: errores en Jericho, aviso emiratí o historial Barnea");
for(const id of ["f73-alleg-frattini-shinbet","f73-alleg-frattini-foreknowledge","f73-alleg-emiratos-advertencia","f73-alleg-egipto-advertencia","f73-alleg-frattini-barnea"]){
 const e=f73Oct.edges.find(x=>x.id===id);
 assert(e?.claimStatus==="alegacion_no_verificada"&&e.confidence==="hipotesis",
  "F73: conocimientos, autoría o complicidad no verificados dados por hechos "+id);
}
assert(f73Oct.metadata.independentDocumentaryRelations===160&&
 f73Oct.metadata.transcriptAudioMatched===false&&f73Oct.metadata.verifiedMinuteReferences===0&&
 reg.sourceCatalog.entries.find(x=>x.order===73)?.analysisCoverage.percent===26,
 "F73: cobertura y audio no deben inflarse por contrastes externos");
// Décima revisión F73: auditoría estratégica, reconocimiento 8200 y revisión interna del Shin Bet.
const f73Latest=ctx.window.IDEA_TELARANA_F73_REVIEW;
for(const suffix of ["ronen-bar","shinbet-investigacion-mar2025","shinbet-senales-6oct","shinbet-sim45","shinbet-idf-competencias","idf-homenaje-8200-oct2026","analista-v-8200","matanyahu-englman","contraloria-israel","contraloria-reporte-nov2025","concepto-seguridad-no-aprobado","consejo-seguridad-nacional-israel","alta-corte-israel","alta-corte-limites-jun2026"]){
 assert(f73Latest.nodes.some(n=>n.id==="f73-"+suffix&&n.note.length>140), "F73: faltan fichas de revisión Shin Bet/8200/Tribunal: "+suffix);
}
assert(f73Latest.nodes.find(n=>n.id==="f73-analista-v-8200").note.includes("no se intenta reconstruir")&&
 f73Latest.nodes.find(n=>n.id==="f73-shinbet-sim45").note.includes("45 tarjetas")&&
 f73Latest.nodes.find(n=>n.id==="f73-contraloria-reporte-nov2025").note.includes("seis esfuerzos")&&
 f73Latest.nodes.find(n=>n.id==="f73-alta-corte-limites-jun2026").note.includes("no fue examinado"),
 "F73: privacidad de analista o límites de prueba institucional omitidos");
for(const id of ["doc-ronen-informe-shinbet","stmt-shinbet-sim45","stmt-shinbet-reparto","stmt-analista-v-jericho","stmt-contraloria-netanyahu","doc-corte-informe-jun2026","stmt-tribunal-contraloria"]){
 const e=f73Latest.edges.find(e=>e.id==="f73-"+id);
 assert(e?.claimStatus==="hecho_documentado_por_portavoz_citado"&&e.confidence==="documentado",
 "F73: hallazgo de portavoz presentado como constatación probatoria independiente: "+id);
}
assert(f73Latest.edges.find(e=>e.id==="f73-doc-idf-analista-v")?.source==="https://www.idf.il/352288"&&
 f73Latest.edges.find(e=>e.id==="f73-doc-comp-informe-2025")?.source==="https://www.mevaker.gov.il/en/newsroom/2025-11-11-special-report"&&
 f73Latest.metadata.independentDocumentaryRelations===160&&
 !f73Latest.metadata.transcriptAudioMatched&&f73Latest.metadata.verifiedMinuteReferences===0,
 "F73: fuente primaria o audio cotejado indebidamente declarado");
// Undécima revisión F73: el comunicado PRIMARIO del Shin Bet y el texto reproducido de los dos fallos.
const f73Primary=ctx.window.IDEA_TELARANA_F73_REVIEW;
const f73Pdf="https://img.haarets.co.il/bs/00000195-621b-d593-a1b5-ee9b1e6e0000/bd/7f/ff144bea4e43b64f4f1ce80cabd1/";
const courtMirror="https://bagats.org.il/judgments/";
for(const suffix of ["shinbet-comunicado-original-2025","shinbet-primera-sim-5oct","shinbet-evaluacion-0100","shinbet-alerta-0303","shinbet-valoracion-0430","shinbet-comparacion-sims","shinbet-aman-indicios-perdidos","shinbet-jericho-versiones-2018-2022","shinbet-informe-completo-secreto","tribunal-fallo-reproducido-2026","hcj8136-06-25","hcj31082-09-25","tribunal-cuatro-auditorias-vedadas","tribunal-cuatro-auditorias-reiniciar","juez-ofer-groskopf","tribunal-groskopf-distinto-fundamento","interventor-respuesta-oficial-2026"]){
 const n=f73Primary.nodes.find(x=>x.id==="f73-"+suffix);
 assert(n&&n.note.length>160&&n.source.startsWith("https://"),"F73: no existe fuente original/justificación "+suffix);
}
for(const suffix of ["shinbet-investigacion-mar2025","shinbet-senales-6oct","shinbet-sim45","shinbet-idf-competencias"]){
 const n=f73Primary.nodes.find(x=>x.id==="f73-"+suffix);
 assert(n?.source.startsWith(f73Pdf)&&n.note.includes("04/03/2025"),"F73: sigue habiendo fuente secundaria como sustento de secuencia "+suffix);
}
const sim=f73Primary.nodes.find(n=>n.id==="f73-shinbet-sim45");
assert(sim.note.includes("5/10")&&sim.note.includes("04:30")&&sim.note.includes("38")&&sim.note.includes("37"),
 "F73: la serie SIM contiene fecha/tasa base equivocadas");
for(const suffix of ["stmt-shinbet-detecta-5oct","stmt-shinbet-estimacion-0100","stmt-shinbet-alerta-0303","stmt-reunion-shinbet-0430","stmt-sim-comparacion","stmt-dos-indicios-aman","stmt-plan-shinbet-2018-2022"]){
 const r=f73Primary.edges.find(x=>x.id==="f73-"+suffix);
 assert(r?.claimStatus==="hecho_documentado_por_portavoz_citado"&&r.confidence==="documentado"&&r.source.startsWith(f73Pdf),
 "F73: informes de la propia agencia indebidamente declarados hechos independientes "+suffix);
}
assert(f73Primary.nodes.find(x=>x.id==="f73-shinbet-informe-completo-secreto").note.includes("NO acceso integral")&&
 /reproducción no oficial/i.test(f73Primary.nodes.find(x=>x.id==="f73-tribunal-fallo-reproducido-2026")?.note)&&
 f73Primary.nodes.find(x=>x.id==="f73-tribunal-groskopf-distinto-fundamento").note.includes("no la invalidez")&&
 f73Primary.nodes.find(x=>x.id==="f73-hcj31082-09-25").note.includes("audiencia PREVIA"),
 "F73: pérdida de cautelas metodológicas, diferencia de votos o garantía procesal");
assert(f73Primary.nodes.find(x=>x.id==="f73-tribunal-fallo-reproducido-2026").source.startsWith(courtMirror)&&
 f73Primary.nodes.find(x=>x.id==="f73-interventor-respuesta-oficial-2026").source==="https://www.mevaker.gov.il/newsroom/2026-06-29"&&
 f73Primary.metadata.independentDocumentaryRelations===160&&
 f73Primary.metadata.verifiedMinuteReferences===0&&f73Primary.metadata.transcriptAudioMatched===false,
 "F73: sentencia, cuenta documental o audio falsamente validados");
assert(f73Primary.nodes.find(n=>n.id==="f73-fdi")?.source.includes("www.idf.il")&&
 f73Primary.edges.find(e=>e.id==="f73-doc-aman-direccion-fdi")?.claimStatus==="hecho_verificado_independiente"&&
 ["f73-stmt-shinbet-alerta-inicial-fdi","f73-stmt-alerta-0303-idf"].every(id=>f73Primary.edges.find(e=>e.id===id)?.b==="f73-fdi"),
 "F73: no equiparar FDI destinataria con Aman como lector individual");
// Duodécima revisión F73: documento oficial de revisión de calidad Turgeman, 10/11/2025.
const turgeman=ctx.window.IDEA_TELARANA_F73_REVIEW;
const primaryIdf="https://videoidf.azureedge.net/8829bee1-f53c-4c46-a012-5c99fd52c2f8";
for(const suffix of ["comite-turgeman-2025","sami-turgeman","eyal-zamir","informe-idf-turgeman-10nov2025","idf-25-investigaciones","idf-seis-factores","idf-fallo-conceptual","idf-fallo-inteligencia","idf-fallo-jericho","idf-fallo-cultura","idf-fallo-brecha-capacidad","idf-fallo-decisiones-noche","idf-direccion-operaciones","idf-mando-sur","idf-division-gaza","idf-fuerza-aerea","idf-armada","idf-observadoras-frontera","idf-limites-revision-turgeman","idf-recomendacion-investigacion-integral"]){
 const n=turgeman.nodes.find(n=>n.id==="f73-"+suffix);
 assert(n&&n.note.length>145&&n.source===primaryIdf,"F73: ficha Turgeman sin sustento oficial "+suffix);
}
assert(turgeman.nodes.find(n=>n.id==="f73-idf-25-investigaciones").note.includes("25 investigaciones")&&
 turgeman.nodes.find(n=>n.id==="f73-idf-25-investigaciones").note.includes("NO del resumen oficial")&&
 /no examinó .*políticas y militares.*ejército.*organismos de seguridad/i.test(turgeman.nodes.find(n=>n.id==="f73-idf-limites-revision-turgeman")?.note)&&
 turgeman.nodes.find(n=>n.id==="f73-idf-observadoras-frontera").note.includes("profesionalmente"),
 "F73: tasa de estudios, límites de mando o valoración de observadoras adulterados");
for(const suffix of ["idf-seis-concepto","idf-seis-inteligencia","idf-seis-jericho","idf-seis-cultura","idf-seis-brecha","idf-seis-decision-noche","idf-comite-aman","idf-comite-operaciones","idf-comite-mando-sur","idf-comite-division-gaza","idf-comite-aviacion","idf-comite-armada"]){
 const e=turgeman.edges.find(e=>e.id==="f73-"+suffix);
 assert(e?.source===primaryIdf&&e.claimStatus==="hecho_documentado_por_portavoz_citado"&&e.confidence==="documentado",
  "F73: valoraciones internas del comité no son comprobación independiente: "+suffix);
}
for(const suffix of ["idf-no-interfaz-gobierno","idf-no-interfaz-shinbet","idf-no-interfaz-netanyahu"]){
 const e=turgeman.edges.find(e=>e.id==="f73-"+suffix);
 assert(e?.source===primaryIdf&&e.type.includes("no")||e?.note.includes("Limitación"),
  "F73: el mandato político-militar se ha exagerado: "+suffix);
}
assert(turgeman.metadata.independentDocumentaryRelations===160&&
 turgeman.metadata.verifiedMinuteReferences===0&&turgeman.metadata.transcriptAudioMatched===false&&
 reg.sourceCatalog.entries.find(x=>x.order===73)?.analysisCoverage.percent===26,
 "F73: no elevar el porcentaje ni el audio por nuevos informes militares");
// Cruce de entidades F69–F72–F73: los nombres canónicos fusionan fichas, no atribuyen operaciones.
const f69ctx={window:{}};
vm.runInNewContext(read("la-telarana/podcast-vaquero-150.js"),f69ctx,{timeout:8000});
const f69=f69ctx.window.IDEA_TELARANA_PODCAST_150;
const canon=s=>String(s||"").normalize("NFD").replace(/\p{M}/gu,"").trim().toLocaleLowerCase("es").replace(/[^a-z0-9]+/g," ");
const sharedPairs=[
 ["vf150-dgst-marruecos","f73-dgst"],
 ["vf150-pegasus-archivo-2026","f73-archivo-pegasus-2026"],
 ["vf150-mossad","f72-mossad"],
 ["vf150-mossad","f73-mossad"],
 ["vf150-hizbula","f72-hizbula"],
 ["vf150-hizbula","f73-hizbula"],
 ["vf150-adolf-eichmann","f72-eichmann"]
];
for(const [a,b] of sharedPairs){
 const before=f69.nodes.find(x=>x.id===a),after=[...f72.nodes,...f73.nodes].find(x=>x.id===b);
 assert(before&&after&&canon(before.name)===canon(after.name),
  "Las fichas F69 y F72/F73 se están duplicando en el grafo: "+a+" / "+b);
}
for(const name of ["Stuxnet","Explosiones de buscapersonas en Líbano (2024)"]){
 assert(f72.nodes.some(x=>x.name===name)&&f73.nodes.some(x=>x.name===name),
  "F72/F73 no comparten una identidad canónica: "+name);
}
assert(f69.edges.length===161&&!f69.edges.some(x=>["vf150-f69-r4-pegasus-dgst","vf150-f69-r4-pegasus-rumor"].includes(x.id)),
 "Rumores, ausencias probatorias o personas sin autoría judicial no deben conectarse como operaciones");
for(const [edgeId,mod] of [["f72-doc-pagers-hizbula",f72],["f73-doc-pagers-hizbula",f73]]){
 assert(mod.edges.find(x=>x.id===edgeId)?.source.includes("lebanon.un.org"),
  "La documentación de víctimas de buscapersonas debe citar directamente a la ONU");
}
assert(f73.edges.find(x=>x.id==="f73-doc-israel-pagers")?.source.includes("reuters.com"),
 "La declaración del portavoz israelí es una fuente distinta del comunicado ONU");

const f71=ctx.window.IDEA_TELARANA_F71_REVIEW,f74=ctx.window.IDEA_TELARANA_F74_REVIEW;
assert(f71.metadata.explicitContradictionReviews===2&&f74.metadata.explicitContradictionReviews===2,
 "F71/F74: faltan contrastes explícitos de afirmaciones sensibles");
assert(f71.metadata.transcriptAudioMatched===false&&f74.metadata.transcriptAudioMatched===false,
 "Los textos no se han escuchado aún: cero validación del audio");
assert(f71.edges.filter(e=>e.claimStatus==="hecho_verificado_independiente").length===16&&
 f74.edges.filter(e=>e.claimStatus==="hecho_verificado_independiente").length===16,
 "Falta contrastar polifarmacia, más de un estudio dental y fin de Hitler");
for(const id of ["f71-doc-morell-hitler","f71-doc-diarios-medicos","f71-doc-pervitin-wehrmacht",
 "f71-doc-trevor-hitler","f71-doc-dental-hitler","f71-doc-blaschke-hitler",
 "f74-doc-morell-hitler","f74-doc-dental-hitler","f74-doc-blaschke-hitler",
 "f74-doc-skull-dental","f74-doc-eva-hitler","f74-doc-trevor-hitler",
 "f71-doc-ndb-fin-morell","f71-doc-odontologia-1973",
 "f74-doc-heusermann-blaschke","f74-doc-echtmann-blaschke","f74-doc-odontologia-1973"]){
 const e=[...f71.edges,...f74.edges].find(x=>x.id===id);
 assert(e&&e.source.startsWith("https://")&&!e.source.includes("youtube.com"),
  "Vínculo documental sin respaldo externo: "+id);
}
// Cada revisión añadió relaciones al mismo módulo. El metadato refleja solo el
// total vigente. Reconstruir cada corte por IDs, sin depender del orden del fichero.
const cirPdf="https://digirepo.nlm.nih.gov/ext/dw/57320060RX2/PDF/57320060RX2.pdf";
const doyleAppendix="https://journals.sagepub.com/doi/pdf/10.1177/1478271520053501020#page=8";
const additions=[
 [11,["doc-gibbels-morell","doc-gibbels-hitler"]],
 [14,["doc-cir4-morell","stmt-cir4-vitamultin","stmt-vitamultin-hitler"]],
 [18,["stmt-hartmann-pervitin","stmt-hartmann-morell","doc-acta-brandt","stmt-brandt-morell"]],
 [21,["doc-barch-catalogo-vitamultin","doc-schenck-autor-1998","doc-schenck-libro-morell"]],
 [24,["stmt-doyle-vitamultin-calcium","stmt-doyle-morell","stmt-doyle-pervitin"]]
];
for(const [tag,mod] of [["f71",f71],["f74",f74]]){
 const documented=mod.edges.filter(e=>["hecho_verificado_independiente","hecho_documentado_por_portavoz_citado"].includes(e.claimStatus));
 const ids=new Set(documented.map(e=>e.id));
 assert(mod.metadata.independentDocumentaryRelations===documented.length&&ids.size===documented.length,
   tag+": total documental incoherente o relación repetida");
 for(const [total,group] of [...additions].reverse()){
  assert(ids.size===total,tag+": recuento documental incorrecto en el corte de "+total);
  for(const name of group)assert(ids.delete(tag+"-"+name),tag+": falta el contraste documental "+name);
 }
 assert(ids.size===9,tag+": faltan las relaciones anteriores a Gibbels");
}
// Cuarta revisión: la historiografía farmacológica no certifica adicción ni causalidad política.
for(const [tag,module] of [["f71",f71],["f74",f74]]){
 assert(module.metadata.transcriptAudioMatched===false&&module.metadata.verifiedMinuteReferences===0,
  tag+": dos contrastes bibliográficos nuevos no implican audio verificado");
 const g=module.nodes.find(n=>n.id===tag+"-estudio-gibbels-1994");
 assert(g?.source==="https://www.ifz-muenchen.de/heftarchiv/1994_2.pdf"&&
  g.note.includes("129 días")&&g.note.includes("1944")&&g.note.includes("1945"),
  tag+": falta serie cuantitativa Gibbels 1994");
 for(const suffix of ["doc-gibbels-morell","doc-gibbels-hitler"]){
  const e=module.edges.find(e=>e.id===tag+"-"+suffix);
  assert(e?.claimStatus==="hecho_verificado_independiente"&&e.source===g.source,
   tag+": referencia de Gibbels desprotegida: "+suffix);
 }
 const w=module.nodes.find(n=>n.id===tag+"-estudio-wade-2003");
 const a=module.edges.find(e=>e.id===tag+"-alleg-wade-pervitin");
 assert(w?.source.includes("10.1177/096777200301100216")&&
  a?.claimStatus==="alegacion_no_verificada"&&a.confidence==="hipotesis"&&
  /no implica/i.test(a.note),
  tag+": Vitamultin/Pervitin no debe elevarse a prueba de ingesta o adicción");
}
// Quinta revisión: anexo clínico de 1944, prescripción documentada no = ingesta ni composición probada.
for(const [tag,mod] of [["f71",f71],["f74",f74]]){
 const cir=mod.nodes.find(n=>n.id===tag+"-cir4-inteligencia-eeuu");
 const vita=mod.nodes.find(n=>n.id===tag+"-vitamultin");
 assert(cir?.source===cirPdf+"#page=1"&&/cautela.*recuerdos/i.test(cir.note)&&
  /fuente principal/i.test(cir.note)&&/no garantiza la veracidad/i.test(cir.note),
  tag+": CIR4 sin procedencia o advertencia crítica");
 assert(vita?.source===cirPdf+"#page=53"&&/4–6 comprimidos/i.test(vita.note)&&
  /tampoco acredita la ingesta ni la composición/i.test(vita.note)&&
  /Wade.*atribuye a Schenck.*ensayo original no se ha cotejado/i.test(vita.note),
  tag+": Vitamultin debe distinguir pauta original de análisis indirecto");
 for(const suffix of ["stmt-cir4-vitamultin","stmt-vitamultin-hitler"]){
  const e=mod.edges.find(x=>x.id===tag+"-"+suffix);
  assert(e&&e.claimStatus==="hecho_documentado_por_portavoz_citado"&&
   e.confidence==="documentado"&&e.source===vita?.source&&/no /i.test(e.note),
   tag+": el documento no acredita ingesta ni composición: "+suffix);
 }
 const source=mod.edges.find(x=>x.id===tag+"-doc-cir4-morell");
 assert(source?.claimStatus==="hecho_verificado_independiente"&&source.source===cir?.source&&
  mod.metadata.verifiedMinuteReferences===0&&mod.metadata.transcriptAudioMatched===false,
  tag+": la existencia del documento no confirma la entrevista en audio");
}
// Sexta revisión: crítica de fuentes Hartmann 2021 / Brandt 1947 y datación CIR4.
for(const [tag,mod] of [["f71",f71],["f74",f74]]){
 assert(mod.metadata.verifiedMinuteReferences===0&&mod.metadata.transcriptAudioMatched===false,
  tag+": bibliografía adicional no acredita verificación de audio");
 const h=mod.nodes.find(n=>n.id===tag+"-hartmann-2021");
 const k=mod.nodes.find(n=>n.id===tag+"-karl-brandt");
 const tr=mod.nodes.find(n=>n.id===tag+"-acta-brandt-1947");
 assert(h?.source.includes("wmm.pic-mediaserver.de")&&h.note.includes("no se podía demostrar")&&
  k?.source.includes("nuremberg.law.harvard.edu")&&tr?.note.includes("03/02/1947"),
  tag+": faltan las fuentes históricas 2021 o 1947");
 for(const id of ["stmt-hartmann-pervitin","stmt-hartmann-morell","stmt-brandt-morell"]){
  const e=mod.edges.find(e=>e.id===tag+"-"+id);
  assert(e?.claimStatus==="hecho_documentado_por_portavoz_citado"&&e.confidence==="documentado",
   tag+": conclusión o testimonio personal elevado a verificación material: "+id);
 }
 assert(mod.edges.find(e=>e.id===tag+"-doc-acta-brandt")?.claimStatus==="hecho_verificado_independiente",
  tag+": falta registro judicial de la declaración");
 const vita=mod.nodes.find(n=>n.id===tag+"-vitamultin");
 const e=mod.edges.find(e=>e.id===tag+"-stmt-cir4-vitamultin");
 assert(/consulta del 4 de mayo de 1944.*día siguiente/i.test(vita?.note)&&
  /fecha no demuestra cuándo empezó/i.test(vita?.note)&&/sin indicar cuándo comenzó/i.test(e?.note),
  tag+": el ECG 4/05/1944 no permite fechar exactamente la pauta Vitamultin");
}
// Séptima revisión: catálogo archivístico ≠ fórmula química o ingestión; bibliografía ≠ páginas comprobadas.
for(const [tag,mod] of [["f71",f71],["f74",f74]]){
 const archive=mod.nodes.find(n=>n.id===tag+"-barch-rh12-23-1884");
 const author=mod.nodes.find(n=>n.id===tag+"-schenck");
 const book=mod.nodes.find(n=>n.id===tag+"-schenck-1998");
 assert(archive?.source.includes("deutsche-digitale-bibliothek.de")&&
  archive?.note.includes("RH 12-23/1884")&&archive.note.includes("no significa")&&
  archive.note.includes("Zulassung von Vitamultin"),
  tag+": el catálogo no demuestra la composición de Vitamultin");
 assert(book?.source==="https://www.ncbi.nlm.nih.gov/nlmcatalog/100935363"&&
  author?.source===book.source&&book.note.includes("no se adopta")&&
  /no demuestra las afirmaciones farmacológicas/i.test(book.note),
  tag+": existencia de la monografía confundida con prueba del análisis químico");
 for(const suffix of ["doc-barch-catalogo-vitamultin","doc-schenck-autor-1998","doc-schenck-libro-morell"]){
  const e=mod.edges.find(e=>e.id===tag+"-"+suffix);
  assert(e?.claimStatus==="hecho_verificado_independiente"&&
   (e.source===archive.source||e.source===book.source)&&
   !e.note.includes("contuviera metanfetamina confirmado"),
   tag+": registro bibliográfico mal clasificado: "+suffix);
 }
 assert(mod.metadata.transcriptAudioMatched===false&&mod.metadata.verifiedMinuteReferences===0,
  tag+": documentación externa no equivale a minutos de audio comprobados");
}
// Octava revisión: enunciados secundarios Doyle 2005 no equivalen a análisis químicos.
for(const [tag,mod] of [["f71",f71],["f74",f74]]){
 const article=mod.nodes.find(n=>n.id===tag+"-doyle-2005");
 const inj=mod.nodes.find(n=>n.id===tag+"-vitamultin-calcium");
 assert(article?.source===doyleAppendix&&article.note.includes("Irving")&&
  inj?.source===doyleAppendix&&/no proporciona un análisis químico/i.test(inj.note)&&
  inj.note.includes("metanfetamina")&&inj.note.includes("Irving")&&/no permite inferir la composición/i.test(inj.note),
  tag+": incompleta la advertencia de procedencia Doyle");
 for(const id of ["stmt-doyle-vitamultin-calcium","stmt-doyle-morell","stmt-doyle-pervitin"]){
  const e=mod.edges.find(e=>e.id===tag+"-"+id);
  assert(e?.claimStatus==="hecho_documentado_por_portavoz_citado"&&e.confidence==="documentado"&&
   e.source===article.source&&e.note.includes("no "),tag+": declaracion Doyle elevada a prueba clínica: "+id);
 }
 assert(mod.metadata.verifiedMinuteReferences===0&&!mod.metadata.transcriptAudioMatched,
  tag+": lectura bibliográfica no valida audio del podcast");
}
// Las dos entrevistas médicas comparten los IDs canónicos de F71 en la
// vista visual. Las fuentes externas no llevan minutaje del pódcast.
for(const [number,mod] of [[71,f71],[73,f73],[74,f74]]){
 const tag="f"+number+"-";
 const visual=JSON.parse(read("la-telarana/analisis-fuente/f"+number+"-analysis-map.json"));
 const rows=[...mod.nodes,...mod.edges].filter(e=>number===73
   ? ["tribunal-fallo-reproducido-2026","idf-limites-revision-turgeman"].includes(e.id.slice(tag.length))
   : e.source?.startsWith(cirPdf+"#")||e.source===doyleAppendix);
 assert(rows.length===(number===73?2:10),tag+"faltan referencias externas revisadas");
 for(const row of rows){
  const id=number===74?row.id.replace(/^f74-/,"f71-"):row.id;
  const entries=visual.entries.filter(e=>e.id===id);
  const e=entries[0];
  assert(entries.length===1&&e.mode==="externo"&&e.index===null&&!e.range&&!e.locatorTime&&
   e.url===row.source&&e.detail===row.note,tag+"el análisis visual discrepa del grafo en "+id);
 }
}
for(const id of ["f71-mention-fuga","f74-mention-fuga"]){
 const e=[...f71.edges,...f74.edges].find(x=>x.id===id);
 assert(e&&e.confidence==="hipotesis"&&e.claimStatus==="alegacion_no_verificada",
 "Las teorías de escape de Hitler no pueden elevarse a hechos: "+id);
}
for(const id of ["f71","f74"]){
 const ep=(id==="f71"?f71:f74).nodes.find(n=>n.id===id+"-episodio");
 assert(ep?.podcastNotes?.some(x=>x.status==="alegacion_no_verificada"),
  "No hay advertencia explícita sobre afirmaciones no verificadas: "+id);
}
for(const [id,date,order] of [
 ["study-f71-riefenstahl-triumph-1935","1935",71],
 ["study-f71-suicidio-hitler-1945","1945-04-30",71],
 ["study-f74-investigacion-odontologica-hitler-2018","2018-05-18",74]]){
 const e=feed.items.find(x=>x.id===id);
 assert(e&&e.investigation.date===date&&e.investigation.sourceOrder===order,
  "Falta un hito documentado F71/F74: "+id);
}
assert(feed.items.find(x=>x.id==="study-f13-valquiria-1944")?.investigation?.otherSourceMentions?.some(x=>x.sourceOrder===71)&&
 feed.items.find(x=>x.id==="study-f13-valquiria-1944")?.investigation?.otherSourceMentions?.some(x=>x.sourceOrder===74),
 "El atentado de 1944 debe ser único y tener ambas referencias");
assert(reg.sourceCatalog.entries.find(x=>x.order===71)?.analysisCoverage.percent===28&&
 reg.sourceCatalog.entries.find(x=>x.order===74)?.analysisCoverage.percent===27,
 "Ranking editorial F71/F74 no reconciliado");

assert(feed.items.length>=126&&reg.timeline.committedVerifiedEvents===feed.items.length,
  "Descuadre de hitos con la Línea de la Historia");
assert(reg.sourceCatalog.entries.find(x=>x.order===34)?.videoId==="j_5Tj0kIj2c",
  "La fuente anterior de Frattini F34 no debe duplicarse");
console.log("Inventario F70–F74: "+totalInterviewNotes+" notas de entrevista, "+totalDocumentaryNotes+" contrastes documentales sin minutaje y "+totalExternal+" relaciones externas.");
