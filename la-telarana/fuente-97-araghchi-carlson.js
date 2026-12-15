/* F97: declaraciones políticas atribuidas, contraste externo y 1.296 segmentos leídos. */
(function(){
"use strict";
const video="https://www.youtube.com/watch?v=ZNk047sMs04";
const episode="idealab-f97-carlson-araghchi";
const title="Tucker Carlson Interviews Iran’s Foreign Minister Abbas Araghchi";
function seconds(time){return time.split(":").reduce((n,x)=>n*60+Number(x),0)}
function note(row){
 const [name,time,index,status,text,check,speaker]=row,sec=seconds(time),url=video+"&t="+sec+"s";
 return {episodeId:episode,title:name,timeSec:sec,source:url,status,text,
  speaker:speaker||"Tucker Carlson o Abbas Araghchi; turno pendiente de cotejo de audio",
  audioVerified:false,minuteVerified:false,transcriptVerified:true,
  temporalStatus:"Marca inicial del panel de transcripción; audio no cotejado",
  transcriptLocator:{unit:"caption_segments",segmentIndex:index,timecode:time,indexBasis:"zero_based"},
  transcriptSource:url,...(check?{corroboratingSources:[check]}:{})};
}
const notes=[
 ["Condiciones de un acuerdo","0:33",17,"posicion-negociadora","Araghchi pide garantías contra otra guerra y presenta un plan mediante mediadores; no se publica el plan nuevo completo.",null,"Abbas Araghchi"],
 ["Memorando de Islamabad","3:13",100,"documento-con-limites","El memorando de junio existe; no hay texto oficial íntegro publicado y las partes discuten su aplicación.","https://commonslibrary.parliament.uk/research-briefings/cbp-10637/","Abbas Araghchi"],
 ["Acusación contra Israel","5:22",162,"alegacion-atribuida","Araghchi culpa a Israel de frustrar el acuerdo; la secuencia militar documentada no prueba esa intención.","https://www.un.org/sg/en/content/sg/statements/2026-02-28/secretary-generals-remarks-the-security-council-meeting-the-situation-the-middle-east-delivered","Abbas Araghchi"],
 ["Sanciones y resiliencia","6:37",199,"tesis-atribuida","Araghchi afirma que la presión económica no provocará la rendición iraní y reconoce daños para la población.",null,"Abbas Araghchi"],
 ["Vance como interlocutor","9:05",281,"testimonio-atribuido","El ministro afirma que trabajó con Vance y su equipo; no se acreditan resultados concretos en la entrevista.",null,"Abbas Araghchi"],
 ["JCPOA y verificación","13:08",409,"antecedente-y-limite","El acuerdo nuclear de 2015 no constituye una garantía perpetua; el OIEA informó de problemas posteriores de verificación.","https://www.iaea.org/sites/default/files/documents/gov2025-50.pdf","Abbas Araghchi"],
 ["Motivos de Netanyahu","16:55",517,"inferencia-no-corroborada","Araghchi atribuye motivos personales a Netanyahu; no hay prueba de intención individual en este pasaje.",null,"Abbas Araghchi"],
 ["Líbano y el acuerdo","19:35",600,"posicion-negociadora","Irán vincula su acuerdo al cese de hostilidades en Líbano; Israel, Hizbulá y Líbano no son parte del memorando.","https://commonslibrary.parliament.uk/research-briefings/cbp-10637/","Abbas Araghchi"],
 ["Seguridad del Golfo","22:24",679,"propuesta-atribuida","Araghchi propone una estructura de seguridad regional con Irán y estados vecinos; su viabilidad no se demuestra.",null,"Abbas Araghchi"],
 ["Incidente F-16","29:39",894,"hecho-contrastado","Araghchi dice no tener información directa y sugiere fuego amigo; CENTCOM confirmó esa causa según CBS.","https://www.cbsnews.com/news/us-f-16-fighter-friendly-fire-confirmed-strait-of-hormuz/","Abbas Araghchi"],
 ["Dólar y petróleo","35:53",1081,"dato-no-disponible","Ante la pregunta cuantitativa de Carlson, el ministro admite que no conoce la cuota mundial de petróleo liquidado en dólares.",null,"Tucker Carlson y Abbas Araghchi"],
 ["Protestas y víctimas","39:23",1189,"cifra-disputada","Araghchi cita unas 3.117 muertes y acusa a agentes extranjeros; otras organizaciones documentan cifras mayores y la autoría requiere investigación.","https://commonslibrary.parliament.uk/research-briefings/cbp-10462/","Abbas Araghchi"]
].map(note);
const nodes=[
 {id:"f97-episodio",name:title+" (F97)",kind:"Fuente",topic3d:"oriente",subtitle:"1.296/1.296 segmentos leídos; audio y QA pendientes",note:"Entrevista con el ministro iraní. Sus testimonios, acusaciones y propuestas se conservan atribuidos y separados de los contrastes externos.",source:video,podcastNotes:notes},
 {id:"f97-tucker-carlson",name:"Tucker Carlson",kind:"Persona",topic3d:"sociedad",subtitle:"Entrevistador",note:"Formula preguntas sobre acuerdo, sanciones, riesgo de guerra, dólar y protestas; sus premisas no se toman automáticamente como hechos.",source:video},
 {id:"f97-abbas-araghchi",name:"Abbas Araghchi",kind:"Persona",topic3d:"oriente",subtitle:"Ministro de Asuntos Exteriores de Irán",note:"Expone la posición oficial iraní y hace acusaciones políticas; la entrevista no acredita por sí sola la responsabilidad de terceros.",source:video},
 {id:"f97-mou-islamabad",name:"Memorando de Islamabad (2026)",kind:"Documento",topic3d:"oriente",subtitle:"Acuerdo de 14 puntos; texto oficial no publicado",note:"La Biblioteca de los Comunes documenta la firma y advierte que no se publicó texto oficial. El borrador conocido no resuelve todas las divergencias de aplicación.",source:"https://commonslibrary.parliament.uk/research-briefings/cbp-10637/"},
 {id:"f97-estrecho-ormuz",name:"Estrecho de Ormuz",kind:"Lugar",topic3d:"oriente",subtitle:"Tránsito marítimo negociado",note:"La circulación por el estrecho aparece en el memorando y en la entrevista; las condiciones de aplicación son disputadas.",source:video+"&t=205s"},
 {id:"f97-jcpoa",name:"JCPOA (2015)",kind:"Acuerdo",topic3d:"oriente",subtitle:"Marco nuclear histórico",note:"Antecedente diplomático. La verificación posterior no puede inferirse de la existencia del pacto original.",source:"https://www.iaea.org/sites/default/files/documents/gov2025-50.pdf"},
 {id:"f97-oiea",name:"Organismo Internacional de Energía Atómica",kind:"Institución",topic3d:"global",subtitle:"Verificación nuclear",note:"Sus informes distinguen acceso, inventarios y límites de verificación; no avalan todas las afirmaciones del entrevistado.",source:"https://www.iaea.org/sites/default/files/documents/gov2025-50.pdf"},
 {id:"f97-propuesta-golfo",name:"Propuesta iraní de seguridad regional del Golfo",kind:"Propuesta",topic3d:"oriente",subtitle:"Posición diplomática de Araghchi",note:"El ministro propone una estructura que incluya a Irán y sus vecinos; no consta aceptación regional en el vídeo.",source:video+"&t=1344s"},
 {id:"f97-f16",name:"Derribo de F-16 cerca de Ormuz en diciembre de 2026",kind:"Evento",topic3d:"oriente",subtitle:"Causa informada: fuego amigo",note:"La causa atribuida tentativamente en la entrevista fue confirmada posteriormente por CENTCOM según CBS; no sustenta las demás inferencias del ministro.",source:"https://www.cbsnews.com/news/us-f-16-fighter-friendly-fire-confirmed-strait-of-hormuz/"},
 {id:"f97-protestas-2026",name:"Protestas en Irán de 2025–2026",kind:"Evento",topic3d:"oriente",subtitle:"Víctimas y responsabilidad investigadas",note:"Existen estimaciones divergentes de víctimas. La acusación de una operación extranjera es una declaración de Araghchi, sin prueba aportada en el vídeo.",source:"https://commonslibrary.parliament.uk/research-briefings/cbp-10462/"}
];
const edgeRows=[
 ["f97-episodio","f97-tucker-carlson","Entrevista de","identidad-documentada",0,"0:00","Carlson conduce la entrevista."],
 ["f97-episodio","f97-abbas-araghchi","Entrevista a","identidad-documentada",17,"0:33","Araghchi responde como ministro iraní."],
 ["f97-episodio","f97-mou-islamabad","Discute aplicación","documento-con-limites",92,"3:13","El memorando es real; no hay texto oficial completo publicado."],
 ["f97-episodio","f97-estrecho-ormuz","Trata tránsito","posicion-negociadora",100,"3:25","La apertura se presenta como parte de una negociación condicionada."],
 ["f97-episodio","f97-jcpoa","Recuerda acuerdo","antecedente-y-limite",390,"13:08","El pacto de 2015 no garantiza por sí solo el estado actual del programa."],
 ["f97-jcpoa","f97-oiea","Requiere verificación","contexto-documentado",390,"13:08","Los informes del organismo son una fuente distinta de la declaración política."],
 ["f97-episodio","f97-propuesta-golfo","Formula propuesta","propuesta-atribuida",680,"22:24","La propuesta no demuestra acuerdo de todos los países vecinos."],
 ["f97-episodio","f97-f16","Comenta incidente","hecho-contrastado",913,"29:39","La causa de fuego amigo fue confirmada por CENTCOM según CBS."],
 ["f97-episodio","f97-protestas-2026","Discute víctimas","cifra-disputada",1186,"39:23","Las cifras y la responsabilidad siguen discutidas; no se acepta la acusación de injerencia como hecho."],
 ["f97-abbas-araghchi","f97-propuesta-golfo","Propone","propuesta-atribuida",680,"22:24","Posición oficial del ministro, no acuerdo regional documentado."]
];
const edges=edgeRows.map((r,i)=>{const [a,b,type,claimStatus,index,time,text]=r;return {id:"f97-r-"+String(i+1).padStart(3,"0"),a,b,type,confidence:claimStatus==="identidad-documentada"||claimStatus==="contexto-documentado"?"documentado":"declaracion",note:text,source:video+"&t="+seconds(time)+"s",episodeId:episode,claimStatus,podcastNotes:[note([type,time,index,claimStatus,text,null,null])]};});
window.IDEA_TELARANA_F97_REVIEW={metadata:{id:episode,title,url:video,sourceOrder:97,channel:"Tucker Carlson",guest:"Abbas Araghchi",reviewStage:"lectura_textual_completa_con_contraste_selectivo",transcriptAvailable:true,transcriptTimecodesAvailable:true,transcriptTimestampedSegments:1296,transcriptLastTimestamp:"42:54",transcriptAudioMatched:false,methodologicalNote:"1.296 segmentos canónicos auditados en nueve lotes. La entrevista documenta declaraciones, no prueba independiente de acusaciones, intenciones ni cifras disputadas. Audio y QA integral pendientes."},nodes,edges};
})();
