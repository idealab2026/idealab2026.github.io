/* F92: lectura íntegra del texto canónico; hechos contrastados y declaraciones separadas. */
(function(){
"use strict";
const video="https://www.youtube.com/watch?v=gfoj5hBq-Rs";
const episode="idealab-f92-vaquero-cesar-vidal";
const title="LO QUE VIENE CON TRUMP CAMBIARÁ el MUNDO: ESTOS SON SUS PLANES | César Vidal #169";
const publishedAt="2026-12-10";
function seconds(time){return time.split(":").reduce((n,x)=>n*60+Number(x),0)}
function note(row){
 const [name,time,index,status,text,check]=row;
 const sec=seconds(time),url=video+"&t="+sec+"s";
 return {episodeId:episode,title:name,timeSec:sec,publishedAt,source:url,status,text,
  speaker:"Conversación con Roberto Vaquero y César Vidal; turno no cotejado con audio",
  audioVerified:false,minuteVerified:false,transcriptVerified:true,
  temporalStatus:"Marca inicial de subtítulo automático; audio no cotejado",
  transcriptLocator:{unit:"caption_segments",segmentIndex:index,timecode:time,indexBasis:"zero_based"},
  transcriptSource:url,...(check?{corroboratingSources:[check]}:{})};
}
const rows=[
 ["Cumbre de Shenzhen","2:10",17,"contraste-documental-del-contexto","La reunión trilateral de Xi, Putin y Trump tuvo lugar el 19/11/2026. La valoración del resultado pertenece al entrevistado.","https://www.mfa.gov.cn/eng/xw/zyxw/202611/t20261119_12063224.html"],
 ["Taiwán y defensa estadounidense","3:24",26,"afirmacion-no-corroborada","La supuesta declaración de Trump renunciando a defender Taiwán no se localizó; el CRS describe la ambigüedad estratégica.","https://www.everycrsreport.com/reports/IF10275.html"],
 ["Guerra con Irán","7:59",60,"contraste-documental-del-contexto","Estados Unidos e Israel iniciaron ataques contra Irán el 28/02/2026; las deliberaciones internas relatadas en el vídeo no están acreditadas.","https://www.everycrsreport.com/reports/R48887.html"],
 ["Decisión presidencial y asesores","9:27",71,"alegacion-no-corroborada","Frases atribuidas a CIA, Pentágono, Rubio y Gabbard sin actas ni testimonios primarios identificados; no inferir motivaciones.",null],
 ["Epstein y Mossad","13:04",99,"alegacion-no-corroborada","La entrevista especula sobre servicios de inteligencia y presión sobre Trump; no aporta pruebas suficientes. No crear un vínculo fáctico.",null],
 ["Elecciones estadounidenses de 2026","14:00",105,"contraste-documental-del-contexto","Vance vinculó la derrota republicana a la guerra, inflación, enfoque exterior y relación con Israel. Es su interpretación política.","https://www.cbsnews.com/news/jd-vance-2026-midterms-iran/"],
 ["AIPAC y Congreso","16:25",125,"cifra-no-verificada","El 100 % del Senado y el 95 % de la Cámara no se sustentan en una serie identificada; una donación tampoco prueba control político.",null],
 ["Cooperación de inteligencia con Israel","17:43",135,"contraste-documental-del-contexto","Hubo una propuesta para ampliar intercambio de inteligencia; no una fusión de ejércitos. Las disposiciones se retiraron del proyecto de defensa.","https://www.vanhollen.senate.gov/news/press-releases/van-hollen-statement-on-removal-of-ndaa-provisions-mandating-defense-intelligence-cooperation-with-israeli-government"],
 ["Educación pública estadounidense","20:38",159,"afirmacion-contradicha","La afirmación literal de que no existe educación pública en Estados Unidos contradice el inventario de escuelas del NCES.","https://nces.ed.gov/ccd/tables/202425_summary_2.asp"],
 ["Asentamientos en territorio palestino ocupado","23:39",182,"contraste-documental-del-contexto","La CIJ concluyó en 2024 que los asentamientos en Cisjordania y Jerusalén Este vulneran el derecho internacional; otras analogías del vídeo no quedan demostradas por ello.","https://www.un.org/unispal/en/document/advisory-opinion-icj-19jul24"],
 ["Niños y violaciones graves","25:40",196,"unidad-estadistica-corregida","El informe habla de violaciones graves verificadas, no de un tercio de todos los niños del mundo ni de todas las muertes infantiles.","https://www.savethechildren.de/fileadmin/user_upload/Downloads_Dokumente/Berichte_Studien/2026/stop-the-war-on-children-2026-save-the-children.pdf"],
 ["Agua y minería en Hispanoamérica","27:15",208,"alegacion-no-corroborada","No se identifican empresas, contratos, territorios ni cifras que acrediten el supuesto control del agua, IA o minería por Israel.",null],
 ["Ayuda estadounidense a Israel","32:48",250,"contraste-documental-del-contexto","CRS registra 3.300 millones USD anuales de financiación militar y 500 millones para defensa antimisiles en el memorando vigente; no prueba el pago íntegro de servicios públicos israelíes.","https://www.everycrsreport.com/reports/RL33222.html"],
 ["Patagonia y nuevo Estado","35:51",273,"especulacion-identificada","Los interlocutores plantean un supuesto segundo emplazamiento estatal; el invitado mismo lo califica de especulación.",null],
 ["Ayuda española a Ucrania","43:58",333,"cifra-no-verificada","El total de 17.000–20.000 millones de euros no queda documentado. La Moncloa anunció 1.000 millones de apoyo militar bilateral para 2026; faltan definiciones homogéneas del acumulado.","https://www.lamoncloa.gob.es/presidente/actividades/Paginas/2026/180326-sanchez-reunion-zelenski.aspx"],
 ["RAND y causalidad de la invasión","45:37",347,"alegacion-no-corroborada","El informe RAND estudia opciones para imponer costes a Rusia; no acredita una orden de Biden ni que Estados Unidos provocara la invasión de Ucrania.","https://www.rand.org/content/dam/rand/pubs/research_reports/RR3000/RR3063/RAND_RR3063.pdf"],
 ["Acusaciones personales sobre Ucrania","50:00",379,"alegacion-no-corroborada","Las imputaciones de robo y tráfico a dirigentes y a Ucrania carecen aquí de expedientes concretos; no registrarlas como hechos o relaciones.",null],
 ["Resolución 2758 de la ONU","1:05:28",495,"contraste-documental-del-contexto","La Asamblea General cambió la representación de China ante la ONU en 1971; no fue una decisión unilateral de Estados Unidos ni determina una política de defensa de Taiwán.","https://treaties.un.org/pages/HistoricalInfo.aspx"],
 ["China, África y materias primas","1:08:30",512,"declaracion-atribuida","El invitado valora positivamente el modelo chino de financiación de infraestructura; los efectos distributivos dependen de cada contrato, deuda y ejecución.",null],
 ["Condena no selectiva de crímenes","1:16:08",580,"marco-normativo-atribuido","Los interlocutores sostienen que ataques a civiles, tortura y crímenes de guerra deben juzgarse con igual estándar sea quien sea el responsable.",null],
 ["Interpretación teológica","1:19:40",606,"interpretacion-religiosa-atribuida","La discusión sobre la alianza cristiana y textos rabínicos expresa la lectura de los interlocutores; no es una descripción comprobada de toda una comunidad religiosa.",null]
];
const notes=rows.map(note);
const nodes=[
 {id:"f92-episodio",name:title+" (F92)",kind:"Fuente",topic3d:"global",subtitle:"638/638 segmentos leídos; audio y QA integral abiertos",note:"Entrevista con afirmaciones geopolíticas. El contraste selectivo corrige datos y deja acusaciones graves sin acreditar; consultar la auditoría textual F92.",source:video,podcastNotes:notes},
 {id:"f92-cesar-vidal",name:"César Vidal",kind:"Persona",topic3d:"global",subtitle:"Entrevistado",note:"Se atribuyen sus declaraciones al episodio; su contenido no constituye verificación independiente.",source:video},
 {id:"f92-roberto-vaquero",name:"Roberto Vaquero",kind:"Persona",topic3d:"espana",subtitle:"Entrevistador",note:"Presenta la entrevista y formula preguntas; turnos individuales pendientes de cotejo de audio.",source:video},
 {id:"f92-cumbre-shenzhen-2026",name:"Cumbre China–Rusia–Estados Unidos de Shenzhen (2026)",kind:"Acontecimiento",topic3d:"global",subtitle:"19 de noviembre de 2026",note:"Reunión confirmada por los gobiernos de China y Estados Unidos. Los resultados políticos y motivaciones expuestos en la entrevista son interpretaciones.",source:"https://www.mfa.gov.cn/eng/xw/zyxw/202611/t20261119_12063224.html"},
 {id:"f92-guerra-iran-2026",name:"Guerra de Irán de 2026",kind:"Acontecimiento",topic3d:"oriente",subtitle:"Ataques iniciales del 28 de febrero de 2026",note:"El inicio del conflicto está documentado. No se verificaron las conversaciones privadas ni causalidades específicas relatadas.",source:"https://www.everycrsreport.com/reports/R48887.html"},
 {id:"f92-midterms-2026",name:"Elecciones legislativas estadounidenses de 2026",kind:"Acontecimiento",topic3d:"global",subtitle:"Noviembre de 2026",note:"La valoración de JD Vance sobre las causas electorales es una declaración política, no una descomposición causal probada.",source:"https://www.cbsnews.com/news/jd-vance-2026-midterms-iran/"},
 {id:"f92-cij-2024",name:"Opinión consultiva de la CIJ sobre el territorio palestino ocupado (2024)",kind:"Documento",topic3d:"oriente",subtitle:"19 de julio de 2024",note:"La CIJ examinó la ilegalidad de la presencia y los asentamientos en el territorio ocupado; no valida todas las analogías históricas de la entrevista.",source:"https://www.un.org/unispal/en/document/advisory-opinion-icj-19jul24"},
 {id:"f92-rand-extending-russia",name:"Extending Russia (RAND)",kind:"Documento",topic3d:"global",subtitle:"Estudio de opciones estratégicas",note:"Analiza opciones de imposición de costes; no es prueba de una orden presidencial o de la causa de la invasión.",source:"https://www.rand.org/content/dam/rand/pubs/research_reports/RR3000/RR3063/RAND_RR3063.pdf"},
 {id:"f92-un-2758",name:"Resolución 2758 (XXVI) de la Asamblea General de la ONU",kind:"Documento",topic3d:"global",subtitle:"25 de octubre de 1971",note:"Estableció la representación de la República Popular China en la ONU. No decide por sí sola el estatus de defensa de Taiwán.",source:"https://treaties.un.org/pages/HistoricalInfo.aspx"},
 {id:"f92-save-children-2026",name:"Changing the Odds (Save the Children, 2026)",kind:"Documento",topic3d:"sociedad",subtitle:"Informe sobre infancia y conflicto",note:"Su unidad principal es la violación grave verificada; la entrevista confunde esa unidad con número de niños y muertes.",source:"https://www.savethechildren.de/fileadmin/user_upload/Downloads_Dokumente/Berichte_Studien/2026/stop-the-war-on-children-2026-save-the-children.pdf"},
 {id:"f92-ayuda-israel-2019-2028",name:"Memorando de ayuda militar de EE. UU. a Israel (2019–2028)",kind:"Acuerdo",topic3d:"oriente",subtitle:"3.300 millones USD anuales más 500 millones para defensa antimisiles",note:"CRS describe el compromiso sujeto a asignaciones; no sustenta la afirmación de financiación íntegra de la sanidad y educación israelíes.",source:"https://www.everycrsreport.com/reports/RL33222.html"}
];
const edgeRows=[
 ["f92-episodio","f92-cesar-vidal","Entrevista a","mencion_o_contexto_documentado",11,"1:24","El título y la presentación identifican al invitado."],
 ["f92-episodio","f92-roberto-vaquero","Presentado por","mencion_o_contexto_documentado",11,"1:24","La presentación identifica al anfitrión; turnos pendientes de cotejo."],
 ["f92-episodio","f92-cumbre-shenzhen-2026","Examina la cumbre","declaracion_atribuida",17,"2:10","La reunión existió; la evaluación de sus efectos es opinión atribuida."],
 ["f92-episodio","f92-guerra-iran-2026","Analiza la guerra","declaracion_atribuida",60,"7:59","El conflicto está documentado; deliberaciones y motivos no están probados."],
 ["f92-episodio","f92-midterms-2026","Comenta sus resultados","declaracion_atribuida",105,"14:00","Distinguir resultado electoral de la explicación causal de Vance o del invitado."],
 ["f92-episodio","f92-cij-2024","Contexto jurídico de asentamientos","mencion_o_contexto_documentado",182,"23:39","La opinión de la CIJ documenta el marco jurídico específico."],
 ["f92-episodio","f92-save-children-2026","Cita un informe sobre infancia","mencion_o_contexto_documentado",196,"25:40","La entrevista confunde violaciones graves verificadas y población infantil."],
 ["f92-episodio","f92-ayuda-israel-2019-2028","Discute la ayuda militar","declaracion_atribuida",250,"32:48","El monto del memorando es comprobable; las inferencias sobre dependencia total no."],
 ["f92-episodio","f92-rand-extending-russia","Invoca un informe","declaracion_atribuida",347,"45:37","El estudio no prueba una decisión presidencial ni la causa de la invasión."],
 ["f92-episodio","f92-un-2758","Comenta la representación china","mencion_o_contexto_documentado",495,"1:05:28","La resolución fue adoptada por la Asamblea General, no unilateralmente por EE. UU."]
];
const edges=edgeRows.map((r,i)=>{const [a,b,type,claimStatus,index,time,text]=r;const n=note([type,time,index,claimStatus,text,null]);return {id:"f92-r-"+String(i+1).padStart(3,"0"),a,b,type,confidence:claimStatus==="mencion_o_contexto_documentado"?"documentado":"declaracion",note:text,source:video+"&t="+seconds(time)+"s",episodeId:episode,claimStatus,podcastNotes:[n]};});
window.IDEA_TELARANA_F92_REVIEW={metadata:{id:episode,title,url:video,publishedAt,sourceOrder:92,channel:"Vaquero Podcast",guest:"César Vidal",reviewStage:"lectura_textual_completa_con_contraste_selectivo",transcriptAvailable:true,transcriptTimecodesAvailable:true,transcriptTimestampedSegments:638,transcriptLastTimestamp:"1:23:50",transcriptAudioMatched:false,methodologicalNote:"638 segmentos canónicos auditados en ocho lotes. Cotejo de audio y QA editorial integral pendientes. Las alegaciones graves permanecen como declaraciones no corroboradas."},nodes,edges};
})();
