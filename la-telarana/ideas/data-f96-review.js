/* F96: ideas ancladas en la lectura completa de 530 segmentos del Doc canónico. */
(function(){
"use strict";
const graph=window.IDEALAB_IDEAS_GRAPH;
if(!graph||!Array.isArray(graph.nodes)||!Array.isArray(graph.edges))throw Error("F96: falta grafo base");
const hash="b262b3001591a2905049839e967dcaa5abe15c0520be39df03e4463c04129b96";
const title="Ross Douthat entrevista a Peter Thiel";
function ev(start,end,time,description,role="atribucion_textual"){
 return {sourceId:"F96",anchor:"Segmentos "+start+"–"+(end-1)+" · "+time,segmentRange:[start,end],archiveSha256:hash,readAt:"2026-12-15",role,description,verifiedFromCanonical:true,speaker:"Conversación; turnos no cotejados con audio"};
}
const specs=[
 ["estancamiento","La tesis del estancamiento exige medidas por sector","Thiel mantiene que el progreso fuera del software se ha desacelerado; una comparación requiere métricas y pesos explícitos.","Tecnología","sin_contrastar","extraccion_textual","¿Qué series comparables sostienen o refutan cada sector?",15,31,"1:59"],
 ["clase-media","Expectativas intergeneracionales y estabilidad son una hipótesis","Thiel relaciona crecimiento y legitimidad institucional; el pasaje no aporta una estimación causal.","Economía","sin_contrastar","extraccion_textual","¿Qué indicadores separan crecimiento, distribución y expectativas?",61,87,"7:30"],
 ["alzheimer","La afirmación literal de cero progreso en Alzheimer es incorrecta","Hay tratamientos modificadores aprobados por la FDA, con beneficios limitados y riesgos; no son curas.","Salud","refutada","contraste_editorial","¿Qué resultados clínicos, poblaciones y efectos adversos muestran los ensayos?",110,115,"12:52"],
 ["riesgo-medico","Asumir más riesgo médico requiere especificar controles","Douthat pide concretar qué cambiaría en la investigación y quién asumiría los efectos de una reforma.","Salud","pregunta","extraccion_textual","¿Qué beneficio esperado y protección de participantes justificarían cada cambio?",114,143,"13:20"],
 ["marte","El abandono político de Marte es una interpretación de Thiel","Thiel describe una conversación privada con Musk; Douthat cuestiona que eso equivalga a renunciar al proyecto.","Tecnología","indeterminada","extraccion_textual","¿Qué declaraciones o decisiones públicas corroboran ese cambio de intención?",240,253,"27:26"],
 ["ia-economia","El impacto económico de la IA es un pronóstico","La comparación de Thiel con el internet de los noventa no es una medición de productividad futura.","Economía","sin_contrastar","extraccion_textual","¿Cómo se medirá la difusión y el impacto neto por sectores?",267,288,"30:42"],
 ["inteligencia-material","Más inteligencia no garantiza progreso material","La conversación distingue capacidad intelectual, experimentación, instituciones e incentivos.","Método","marco_analitico","desglose_editorial","¿Qué mecanismos convierten capacidad en resultados observables?",300,320,"34:08"],
 ["one-world","La película de 1946 es contexto, no prueba de una analogía actual","One World or None aborda el riesgo nuclear. Su existencia no demuestra que la cooperación internacional actual cree un poder totalitario.","Historia","marco_analitico","contraste_editorial","¿Qué continuidad institucional verificable hay entre el argumento de la película y políticas actuales?",408,430,"46:48"],
 ["gobernanza","Cooperación sobre IA y gobierno mundial son conceptos distintos","El Pacto Digital Mundial de Naciones Unidas documenta cooperación; la analogía de Thiel con un Anticristo es una interpretación religiosa y política.","Política","marco_analitico","contraste_editorial","¿Qué competencias efectivas y controles tiene cada organismo citado?",408,458,"46:48"],
 ["palantir","La objeción sobre Palantir plantea un riesgo hipotético","Douthat pregunta si herramientas de doble uso podrían servir a un autoritarismo; la pregunta no acredita un hecho actual.","Tecnología","pregunta","extraccion_textual","¿Qué controles de acceso, contratos y auditorías permitirían evaluar ese riesgo?",480,493,"55:37"]
];
const nodes=specs.map(r=>{const [key,label,statement,domain,status,origin,inquiry,start,end,time]=r;return {id:"idea-f96-"+key,title:label,statement,kind:"tesis",domain,status,origin,source:{sourceId:"F96",title,author:"Ross Douthat y Peter Thiel",location:time,exactQuote:false},inquiry,evidence:[ev(start,end,time,statement)]};});
const relations=[
 ["estancamiento","clase-media","relaciona","La tesis política depende de cómo se mida el crecimiento y su distribución."],
 ["estancamiento","alzheimer","contrasta","La afirmación médica absoluta exige comprobar avances concretos."],
 ["alzheimer","riesgo-medico","relaciona","Los beneficios y riesgos clínicos importan para evaluar la propuesta regulatoria."],
 ["ia-economia","inteligencia-material","requisito_probatorio","El pronóstico de IA necesita resultados económicos observables."],
 ["one-world","gobernanza","contrasta","El contexto histórico no verifica la analogía política actual."],
 ["gobernanza","palantir","relaciona","La objeción de doble uso prueba la consistencia de las preocupaciones sobre poder tecnológico."]
];
const byKey=new Map(specs.map(r=>[r[0],r]));
const edges=relations.map((r,i)=>{const [a,b,kind,reason]=r,ra=byKey.get(a),rb=byKey.get(b);return {id:"r-f96-"+String(i+1).padStart(3,"0"),from:"idea-f96-"+a,to:"idea-f96-"+b,kind,note:reason,evidence:[ev(ra[7],ra[8],ra[9],reason),ev(rb[7],rb[8],rb[9],reason)]};});
const ids=new Set(graph.nodes.map(n=>n.id));
if(nodes.some(n=>ids.has(n.id)))throw Error("F96: ID duplicado");
graph.nodes.push(...nodes);graph.edges.push(...edges);
graph.sourceProgress=graph.sourceProgress||{};
graph.sourceProgress.F96={version:1,source:"IDEA_LAB_DRIVE_CANONICAL",hashBasis:"texto_UTF8_devuelto_por_Drive",sha256:hash,unit:"caption_segments",totalUnits:530,readbackVerified:true,lastRead:"2026-12-15",batches:[
 {start:0,end:160,sha256:"6c7f90bd8b0dc893c221a00a4463e5755f318f0ebddcca108fb9e9275bd6cd92",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Tesis de estancamiento, salud, política y umbral del debate."},
 {start:160,end:320,sha256:"d8eb08cf986d4c68f7f6f80362b816a4918a9b0b174883ed071ffc199ca7ac99",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Marte, inteligencia artificial y progreso material."},
 {start:320,end:480,sha256:"f55af56f3ba1d3b25a843f1f485bcd4c88078bdc83e4823119787928773070ff",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Transhumanismo, teología, gobernanza y analogía nuclear."},
 {start:480,end:530,sha256:"46e5783e064d0432002c7b63d51da20a8b451569361ff11fa6de57102238a826",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Objeción de Douthat sobre Palantir, regulación y libertad."}
]};
})();
