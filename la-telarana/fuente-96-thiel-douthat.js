/* F96: lectura textual completa; tesis, objeciones y analogías teológicas diferenciadas. */
(function(){
"use strict";
const video="https://www.youtube.com/watch?v=vV7YgnPUxcU";
const episode="idealab-f96-douthat-thiel";
const title="A.I., Mars and Immortality: Are We Dreaming Big Enough? | Interesting Times with Ross Douthat";
function seconds(time){return time.split(":").reduce((n,x)=>n*60+Number(x),0)}
function note(row){
 const [name,time,index,status,text,check,speaker]=row;
 const sec=seconds(time),url=video+"&t="+sec+"s";
 return {episodeId:episode,title:name,timeSec:sec,source:url,status,text,
  speaker:speaker||"Ross Douthat o Peter Thiel; turno pendiente de cotejo de audio",
  audioVerified:false,minuteVerified:false,transcriptVerified:true,
  temporalStatus:"Marca inicial del panel de transcripción; audio no cotejado",
  transcriptLocator:{unit:"caption_segments",segmentIndex:index,timecode:time,indexBasis:"zero_based"},
  transcriptSource:url,...(check?{corroboratingSources:[check]}:{})};
}
const rows=[
 ["Ensayo de 2011","1:00",7,"publicacion-documentada","Douthat cita The End of the Future; el artículo de Thiel apareció en National Review en 2011.","https://www.nationalreview.com/2011/10/end-future-peter-thiel/","Ross Douthat"],
 ["Tesis del estancamiento","1:59",15,"tesis-atribuida","Thiel mantiene que se desaceleró el progreso fuera del software. La entrevista discute cómo medir y ponderar dimensiones distintas.",null,"Peter Thiel"],
 ["Crecimiento y clase media","7:30",61,"hipotesis-atribuida","Thiel relaciona expectativas intergeneracionales y estabilidad institucional; no aporta una serie causal en este pasaje.",null,"Peter Thiel"],
 ["Alzheimer: cero progreso","12:52",110,"afirmacion-literal-contradicha","La frase literal de cero progreso en 40–50 años omite tratamientos aprobados; sus beneficios y riesgos son delimitados y no equivalen a curación.","https://www.fda.gov/news-events/press-announcements/fda-converts-novel-alzheimers-disease-treatment-traditional-approval","Peter Thiel"],
 ["Riesgo en investigación médica","13:20",114,"propuesta-atribuida","Douthat pide concretar qué riesgos asumir y cómo cambiarían los controles; el episodio no evalúa una reforma clínica específica.",null,"Ross Douthat"],
 ["Apoyo político y expectativas","16:31",143,"testimonio-atribuido","Douthat pregunta por el apoyo de Thiel a Trump y a candidatos; Thiel diferencia la conversación política de resultados tecnológicos probados.",null,"Ross Douthat y Peter Thiel"],
 ["Marte como proyecto político","27:26",240,"recuerdo-no-corroborado","Thiel interpreta una conversación privada con Musk como cambio de prioridad; Douthat cuestiona que eso signifique renunciar a Marte.",null,"Peter Thiel y Ross Douthat"],
 ["Impacto económico de la IA","30:42",267,"pronostico-no-verificado","Thiel compara la IA con el internet de finales de los noventa y ofrece una hipótesis sobre crecimiento; no es una medición futura.",null,"Peter Thiel"],
 ["Inteligencia y progreso material","34:08",300,"marco-analitico","Los interlocutores distinguen capacidad intelectual de instituciones, incentivos y experimentación capaces de traducirla en resultados.",null,"Ross Douthat y Peter Thiel"],
 ["Transhumanismo y teología","38:54",337,"interpretacion-religiosa-atribuida","Thiel y Douthat comparan inmortalidad técnica con transformación espiritual; no describen una doctrina única de todas las comunidades cristianas.",null,"Ross Douthat y Peter Thiel"],
 ["One World or None","48:03",414,"contexto-historico-corregido","El cortometraje sobre el peligro nuclear es de 1946. Su argumento no convierte toda cooperación internacional en un Estado mundial.","https://www.new.filmpreservation.org/sponsored-films/screening-room/one-world-or-none-1946","Peter Thiel"],
 ["Gobernanza de la IA y Anticristo","46:48",408,"analogia-no-hecho","Thiel teme que el miedo a riesgos tecnológicos legitime un poder mundial totalitario. El Pacto Digital Mundial trata de cooperación, no crea tal régimen.","https://www.un.org/pact-for-the-future/en/annex-i-global-digital-compact","Peter Thiel"],
 ["Objeción sobre Palantir","55:37",480,"objecion-atribuida","Douthat pregunta si herramientas de Palantir podrían servir a un autoritarismo futuro; es una objeción conceptual, no una imputación de un delito actual.",null,"Ross Douthat"],
 ["Regulación y libertad humana","57:22",493,"generalizacion-y-teologia","Thiel extrapola el alcance de FDA y del regulador nuclear y recurre a una metáfora teológica. Faltan comparaciones regulatorias por país.",null,"Peter Thiel"]
];
const notes=rows.map(note);
const nodes=[
 {id:"f96-episodio",name:title+" (F96)",kind:"Fuente",topic3d:"tecnologia",subtitle:"530/530 segmentos leídos; audio y QA integral abiertos",note:"Entrevista sobre estancamiento, IA, Marte, religión y poder. Se conservan las preguntas críticas de Douthat y se atribuyen las tesis de Thiel; consultar la auditoría F96.",source:video,podcastNotes:notes},
 {id:"f96-ross-douthat",name:"Ross Douthat",kind:"Persona",topic3d:"cultura",subtitle:"Entrevistador",note:"Plantea objeciones sobre métricas de progreso, riesgo médico y posible uso autoritario de Palantir; no se le atribuyen las tesis de Thiel.",source:video},
 {id:"f96-peter-thiel",name:"Peter Thiel",kind:"Persona",topic3d:"tecnologia",subtitle:"Entrevistado",note:"Formula tesis de estancamiento, apuestas políticas y analogías religiosas. Sus opiniones no son hechos comprobados por la entrevista.",source:video},
 {id:"f96-ensayo",name:"The End of the Future (Peter Thiel, 2011)",kind:"Publicación",topic3d:"cultura",subtitle:"Ensayo en National Review",note:"Fuente primaria de la tesis original de Thiel; no verifica por sí sola el diagnóstico económico.",source:"https://www.nationalreview.com/2011/10/end-future-peter-thiel/"},
 {id:"f96-estancamiento",name:"Tesis del estancamiento tecnológico de Peter Thiel",kind:"Idea",topic3d:"tecnologia",subtitle:"Desaceleración fuera del mundo digital",note:"Hipótesis debatida en el episodio; exige métricas comparables de productividad, salud, transporte, ciencia y bienestar.",source:video+"&t=119s"},
 {id:"f96-alzheimer",name:"Tratamientos modificadores del Alzheimer aprobados por la FDA",kind:"Contexto médico",topic3d:"ciencia",subtitle:"Lecanemab 2023 y donanemab 2024",note:"Contradicen la afirmación literal de cero progreso. No son curas; beneficios y riesgos son específicos de pacientes y ensayos.",source:"https://www.fda.gov/news-events/press-announcements/fda-converts-novel-alzheimers-disease-treatment-traditional-approval"},
 {id:"f96-marte",name:"Marte como proyecto político según Peter Thiel",kind:"Interpretación",topic3d:"ciencia",subtitle:"Lectura de una conversación privada con Musk",note:"La inferencia de abandono del proyecto marciano no está documentada; Douthat la cuestiona.",source:video+"&t=1646s"},
 {id:"f96-ia-pronostico",name:"Pronóstico económico de la IA en la entrevista",kind:"Pronóstico",topic3d:"tecnologia",subtitle:"Comparación de Thiel con el internet",note:"Es una estimación prospectiva del invitado, no crecimiento observado ni prueba de un salto general en productividad.",source:video+"&t=1842s"},
 {id:"f96-one-world",name:"One World or None (cortometraje, 1946)",kind:"Obra",topic3d:"cultura",subtitle:"Película sobre el riesgo nuclear",note:"El archivo cinematográfico fecha la obra en 1946. Su contexto no acredita la analogía política de Thiel.",source:"https://www.new.filmpreservation.org/sponsored-films/screening-room/one-world-or-none-1946"},
 {id:"f96-pacto-digital",name:"Pacto Digital Mundial de Naciones Unidas",kind:"Documento",topic3d:"global",subtitle:"Cooperación internacional sobre IA",note:"Promueve coordinación y evaluación de riesgos; no establece un Estado mundial ni registro universal de pulsaciones.",source:"https://www.un.org/pact-for-the-future/en/annex-i-global-digital-compact"},
 {id:"f96-objecion-palantir",name:"Objeción de Douthat sobre herramientas de Palantir y autoritarismo",kind:"Pregunta",topic3d:"tecnologia",subtitle:"Riesgo hipotético de doble uso",note:"Douthat plantea una posibilidad futura para probar la consistencia de la tesis de Thiel; no acusa a Palantir de haber creado un régimen autoritario.",source:video+"&t=3337s"}
];
const edgeRows=[
 ["f96-episodio","f96-ross-douthat","Entrevista de","identidad-documentada",6,"0:54","Douthat conduce la entrevista y formula las objeciones."],
 ["f96-episodio","f96-peter-thiel","Entrevista a","identidad-documentada",6,"0:54","Thiel responde como invitado; sus tesis quedan atribuidas."],
 ["f96-episodio","f96-ensayo","Revisita ensayo","publicacion-documentada",7,"1:00","El ensayo de 2011 se usa como punto de partida histórico."],
 ["f96-episodio","f96-estancamiento","Debate tesis","tesis-atribuida",15,"1:59","La tesis requiere indicadores separados y pesos explícitos."],
 ["f96-episodio","f96-alzheimer","Incluye afirmación corregida","afirmacion-literal-contradicha",110,"12:52","La frase de cero progreso omite aprobaciones de tratamientos con eficacia delimitada."],
 ["f96-episodio","f96-marte","Relata interpretación","recuerdo-no-corroborado",240,"27:26","No se confirma una renuncia de Musk al proyecto marciano."],
 ["f96-episodio","f96-ia-pronostico","Formula pronóstico","pronostico-no-verificado",267,"30:42","Comparación económica prospectiva, no resultado medido."],
 ["f96-episodio","f96-one-world","Menciona película","contexto-historico-corregido",414,"48:03","La película es de 1946; su existencia no prueba la analogía."],
 ["f96-episodio","f96-pacto-digital","Contraste de gobernanza","contraste-editorial",408,"46:48","El pacto de cooperación no equivale a gobierno mundial totalitario."],
 ["f96-episodio","f96-objecion-palantir","Recoge objeción","objecion-atribuida",480,"55:37","Douthat pregunta por el potencial uso autoritario de tecnologías de doble uso."],
 ["f96-ross-douthat","f96-objecion-palantir","Formula","objecion-atribuida",480,"55:37","Se conserva la autoría de la pregunta, diferenciada de la tesis de Thiel."]
];
const edges=edgeRows.map((r,i)=>{const [a,b,type,claimStatus,index,time,text]=r;return {id:"f96-r-"+String(i+1).padStart(3,"0"),a,b,type,confidence:claimStatus.includes("documentada")?"documentado":"declaracion",note:text,source:video+"&t="+seconds(time)+"s",episodeId:episode,claimStatus,podcastNotes:[note([type,time,index,claimStatus,text,null,null])]};});
window.IDEA_TELARANA_F96_REVIEW={metadata:{id:episode,title,url:video,sourceOrder:96,channel:"Interesting Times",guest:"Peter Thiel",reviewStage:"lectura_textual_completa_con_contraste_selectivo",transcriptAvailable:true,transcriptTimecodesAvailable:true,transcriptTimestampedSegments:530,transcriptLastTimestamp:"1:01:39",transcriptAudioMatched:false,methodologicalNote:"530 segmentos canónicos auditados en cuatro lotes. Cotejo de audio y QA integral pendientes; las analogías teológicas y los pronósticos no son hechos sobre personas o instituciones."},nodes,edges};
})();
