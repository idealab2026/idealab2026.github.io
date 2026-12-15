/* F95: entrevista de dos fundadores de Palantir; lectura textual completa y contraste acotado. */
(function(){
"use strict";
const video="https://www.youtube.com/watch?v=TEfTVozgiNs";
const episode="idealab-f95-joe-lonsdale-alex-karp";
const title="Alex Karp On The Future Of AI And Building A Multi Billion-Dollar Company";
function seconds(time){return time.split(":").reduce((n,x)=>n*60+Number(x),0)}
function note(row){
 const [name,time,index,status,text,check]=row;
 const sec=seconds(time),url=video+"&t="+sec+"s";
 return {episodeId:episode,title:name,timeSec:sec,source:url,status,text,
  speaker:"Joe Lonsdale o Alex Karp; turno específico pendiente de cotejo de audio",
  audioVerified:false,minuteVerified:false,transcriptVerified:true,
  temporalStatus:"Marca inicial de subtítulo automático; audio no cotejado",
  transcriptLocator:{unit:"caption_segments",segmentIndex:index,timecode:time,indexBasis:"zero_based"},
  transcriptSource:url,...(check?{corroboratingSources:[check]}:{})};
}
const rows=[
 ["Identidad de Alex Karp","1:02",28,"identidad-documentada","Karp se presenta como cofundador y CEO de Palantir; el cargo consta en documentación societaria.","https://www.sec.gov/Archives/edgar/data/1321655/000132165526000019/pltr-20260423.htm"],
 ["Optimismo tecnológico estadounidense","1:28",39,"opinion-atribuida","Karp defiende la capacidad estadounidense de innovación y a fundadores ajenos a normas institucionales; es una valoración, no una comparación medida.",null],
 ["Libertades civiles","8:48",203,"opinion-atribuida","Los interlocutores discuten libertades civiles y tecnología; la entrevista no audita la actuación real de Palantir en cada contrato.",null],
 ["Talento fundador","14:48",344,"testimonio-de-parte","Karp y Lonsdale recuerdan personas y decisiones de los primeros años; los recuerdos de los participantes requieren corroboración cuando se usan como historia empresarial.",null],
 ["Litigio con el Ejército","23:53",584,"contraste-documental-del-contexto","La protesta ante GAO fue denegada en 2016; un litigio posterior ante tribunales federales reconoció un incumplimiento del análisis de alternativas comerciales. No confundir los fallos.","https://www.gao.gov/products/b-412746"],
 ["Compra de software comercial","24:26",601,"propuesta-interesada","Karp defiende productos comerciales estadounidenses frente a contratos de servicios; es la posición de un proveedor y no demuestra superioridad en cada compra.",null],
 ["Reserva del uno por ciento","26:13",647,"propuesta-no-norma","Karp propone destinar el 1 % del gasto de Defensa a software comercial probado y luego elevar la proporción. No se identifica una regla vigente.",null],
 ["Demostraciones con datos reales","28:18",713,"criterio-metodologico","Distinguir una demostración en vídeo de un sistema operando con datos reales es un criterio de evaluación; no prueba fraude de competidores concretos.",null],
 ["Integración AIP de modelos de lenguaje","32:46",817,"documentacion-del-proveedor","Palantir describe controles e integración de LLM en AIP. La documentación de la empresa no equivale a auditoría independiente del rendimiento o la privacidad.","https://www.palantir.com/docs/foundry/architecture-center/aip-architecture"],
 ["Camas hospitalarias","35:08",887,"cifra-no-verificada","Karp declara una intervención en la asignación del 13–14 % de camas hospitalarias de EE. UU. Faltan denominador, periodo y verificación independiente.","https://stockanalysis.com/stocks/pltr/transcripts/77207-product-launch/"],
 ["Protección de datos de salud","36:31",919,"afirmacion-no-auditada","Karp menciona restricciones de privacidad en salud; no se aportan auditorías de cada sistema, contrato o flujo de datos.",null],
 ["Material de posibles crímenes de guerra","41:22",1032,"contexto-documentado-con-limites","El fiscal general ucraniano describió a Palantir como colaborador en el tratamiento de material. Esto no demuestra resultados judiciales concretos.","https://time.com/6331902/ukraine-war-crimes-prosecutor/"],
 ["Aplicaciones militares en Ucrania","41:41",1044,"declaracion-del-proveedor","Karp describe usos militares y acceso segmentado. El vídeo no permite comprobar capacidades tácticas, eficacia ni condiciones de cada despliegue.",null],
 ["Libertad de expresión y defensa","50:45",1270,"posicion-normativa","Los interlocutores relacionan libertades políticas con poder militar y software; se conserva como tesis política atribuida.",null]
];
const notes=rows.map(note);
const nodes=[
 {id:"f95-episodio",name:title+" (F95)",kind:"Fuente",topic3d:"tecnologia",subtitle:"1.275/1.275 segmentos leídos; audio y QA integral abiertos",note:"Entrevista entre Joe Lonsdale y Alex Karp. Se separan testimonio interesado, litigio documentado, descripción del proveedor y cifras no verificadas; consultar la auditoría F95.",source:video,podcastNotes:notes},
 {id:"f95-joe-lonsdale",name:"Joe Lonsdale",kind:"Persona",topic3d:"tecnologia",subtitle:"Entrevistador y cofundador de Palantir",note:"Interlocutor con vínculo empresarial directo; sus recuerdos y juicios se tratan como testimonio de parte.",source:video},
 {id:"f95-alex-karp",name:"Alex Karp",kind:"Persona",topic3d:"tecnologia",subtitle:"Entrevistado, cofundador y CEO de Palantir",note:"Su cargo está documentado; cifras, resultados de producto y propuestas del episodio se atribuyen a él.",source:"https://www.sec.gov/Archives/edgar/data/1321655/000132165526000019/pltr-20260423.htm"},
 {id:"f95-palantir",name:"Palantir",kind:"Empresa",topic3d:"tecnologia",subtitle:"Proveedor de software",note:"La entrevista es una fuente primaria de la posición de sus fundadores, no una validación independiente de desempeño.",source:"https://www.sec.gov/Archives/edgar/data/1321655/000132165526000019/pltr-20260423.htm"},
 {id:"f95-dod",name:"Departamento de Defensa de Estados Unidos",kind:"Institución",topic3d:"tecnologia",subtitle:"Cliente y regulador de compras militares",note:"Karp propone un cambio porcentual de compras; no se registra como norma ni compromiso del Departamento.",source:"https://www.gao.gov/products/b-412746"},
 {id:"f95-dcgs-a2",name:"Contratación DCGS-A2 del Ejército estadounidense",kind:"Proceso",topic3d:"tecnologia",subtitle:"Protesta 2016 y litigio federal posterior",note:"La GAO y el tribunal federal llegaron a resultados distintos en procedimientos diferentes. Evaluar por separado sus fundamentos.",source:"https://www.gao.gov/products/b-412746"},
 {id:"f95-aip",name:"Palantir AIP",kind:"Producto",topic3d:"tecnologia",subtitle:"Integración de modelos y datos empresariales",note:"Capacidades descritas por la documentación del proveedor; privacidad y rendimiento concretos requieren auditoría independiente.",source:"https://www.palantir.com/docs/foundry/architecture-center/aip-architecture"},
 {id:"f95-camas",name:"Cifra declarada de asignación de camas hospitalarias",kind:"Afirmación",topic3d:"sociedad",subtitle:"13–14 % según Alex Karp",note:"No es una cuota verificada: falta serie pública, definición operativa y denominador.",source:video+"&t=2108s"},
 {id:"f95-fiscalia-ucrania",name:"Fiscalía General de Ucrania",kind:"Institución",topic3d:"global",subtitle:"Investigación de posibles crímenes de guerra",note:"El fiscal general describió la colaboración con Palantir para tratar material; no se infieren condenas ni resultados de cada causa.",source:"https://time.com/6331902/ukraine-war-crimes-prosecutor/"},
 {id:"f95-acceso-segmentado",name:"Acceso segmentado a datos de conflicto",kind:"Concepto",topic3d:"tecnologia",subtitle:"Control de quién ve datos sensibles",note:"Karp lo presenta como requisito operativo; su implementación efectiva en Ucrania no se audita en esta entrevista.",source:video+"&t=2532s"}
];
const edgeRows=[
 ["f95-episodio","f95-joe-lonsdale","Entrevista de","identidad-documentada",28,"1:02","Lonsdale presenta la conversación y participa como cofundador."],
 ["f95-episodio","f95-alex-karp","Entrevista a","identidad-documentada",28,"1:02","Karp se presenta como cofundador y CEO; cargo corroborado externamente."],
 ["f95-episodio","f95-palantir","Trata sobre","mencion-o-contexto-documentado",28,"1:02","Los interlocutores se refieren a su propia empresa; sus valoraciones son interesadas."],
 ["f95-episodio","f95-dcgs-a2","Relata litigio de contratación","contraste-documental-del-contexto",584,"23:53","GAO 2016 y Tribunal Federal 2018 deben distinguirse."],
 ["f95-dcgs-a2","f95-dod","Proceso de compra del Ejército","contraste-documental-del-contexto",584,"23:53","El expediente corresponde a una adquisición militar estadounidense."],
 ["f95-episodio","f95-aip","Describe AIP","declaracion-del-proveedor",817,"32:46","La documentación comercial describe arquitectura, no resultados auditados."],
 ["f95-episodio","f95-camas","Incluye cifra hospitalaria","cifra-no-verificada",887,"35:08","El 13–14 % se atribuye a Karp y no se eleva a hecho probado."],
 ["f95-episodio","f95-fiscalia-ucrania","Menciona colaboración","contexto-documentado-con-limites",1032,"41:22","El fiscal general ucraniano ha descrito la colaboración; faltan resultados de causas individuales."],
 ["f95-episodio","f95-acceso-segmentado","Defiende control de acceso","declaracion-del-proveedor",1044,"41:41","La necesidad expresada no verifica una configuración concreta."]
];
const edges=edgeRows.map((r,i)=>{const [a,b,type,claimStatus,index,time,text]=r;return {id:"f95-r-"+String(i+1).padStart(3,"0"),a,b,type,confidence:claimStatus.includes("documentado")?"documentado":"declaracion",note:text,source:video+"&t="+seconds(time)+"s",episodeId:episode,claimStatus,podcastNotes:[note([type,time,index,claimStatus,text,null])]};});
window.IDEA_TELARANA_F95_REVIEW={metadata:{id:episode,title,url:video,sourceOrder:95,channel:"Joe Lonsdale",guest:"Alex Karp",reviewStage:"lectura_textual_completa_con_contraste_selectivo",transcriptAvailable:true,transcriptTimecodesAvailable:true,transcriptTimestampedSegments:1275,transcriptLastTimestamp:"50:54",transcriptAudioMatched:false,methodologicalNote:"1.275 segmentos canónicos auditados en ocho lotes. Cotejo de audio y QA integral pendientes; cifras y resultados del proveedor permanecen atribuidos."},nodes,edges};
})();
