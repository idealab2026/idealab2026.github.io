/* F91: proposiciones extraídas del ensayo; las tesis del autor no se adoptan como hechos. */
(function(){
"use strict";
const graph=window.IDEALAB_IDEAS_GRAPH;
if(!graph||!Array.isArray(graph.nodes)||!Array.isArray(graph.edges))throw Error("F91: falta grafo base");
const hash="2aba7b05685eed2c27cc9202c9569f6f6248ea1c824084612489cda524475eb9";
const sourceId="libro-espana-solucion",title="España tiene solución",author="Iván Espinosa de los Monteros";
function ev(a,b,description,role="atribucion_textual"){
 return {sourceId,anchor:"Caracteres "+a+"–"+(b-1),characterRange:[a,b],archiveSha256:hash,readAt:"2026-12-15",role,description,verifiedFromCanonical:true,speaker:author};
}
const specs=[
 ["subversion","Un testimonio de 1984 no prueba una operación política actual","El autor toma la entrevista de Bezmenov como explicación del presente. Esa continuidad exige documentos independientes.","Política","criterio","contraste_editorial","¿Qué archivos, decisiones y cadenas operativas documentan la continuidad alegada?",4700,10100],
 ["analogias","Las analogías históricas y literarias son interpretaciones","El libro enlaza la experiencia de Camboya, la ficción de Orwell y la política española actual; son niveles de evidencia distintos.","Método","marco_analitico","desglose_editorial","¿Qué hechos precisos sostienen cada comparación?",15000,20900],
 ["percepcion","La percepción puede influir en elecciones comerciales y políticas","El autor extrapola el ejemplo del reto Pepsi a la comunicación ideológica; el ejemplo comercial no demuestra por sí solo el mecanismo político.","Psicología y cultura","sin_contrastar","desglose_editorial","¿Qué experimentos comparables muestran el efecto y sus límites?",22500,27000],
 ["lenguaje","Un cambio de vocabulario no prueba una intención uniforme","El autor interpreta expresiones políticas de adversarios como un plan de manipulación. La intención y coordinación requieren pruebas propias.","Política","criterio","contraste_editorial","¿Qué datos permiten separar estrategia discursiva, disputa semántica y engaño?",30500,34500],
 ["dana","Atribuir las muertes de la DANA exige reconstrucción causal","El libro relaciona políticas ambientales y las inundaciones valencianas de 2024 sin demostrar la cadena de causalidad en el pasaje.","Método","criterio","contraste_editorial","¿Qué decisiones, condiciones hidrológicas y contrafactuales explican los daños?",61500,64000],
 ["ods","La meta 3.7 debe distinguirse de su interpretación política","El texto oficial de la ONU versa sobre salud sexual y reproductiva; el autor lo identifica con el aborto y una agenda ideológica.","Derecho","marco_analitico","contraste_editorial","¿Qué obligaciones jurídicas y documentos separados apoyan cada interpretación?",82000,85000],
 ["esg","Un contrato de Texas no mide la rentabilidad general del ESG","El fondo escolar comunicó la terminación de contratos con BlackRock por unos 8.500 millones; el autor lo usa para una tesis general sobre ESG.","Economía","criterio","contraste_editorial","¿Qué cohortes, índices y periodos permiten evaluar rentabilidad ajustada por riesgo?",100000,105000],
 ["prosperidad","La valoración de España requiere indicadores definidos","El autor reúne datos de economía, turismo y bienestar para sostener un juicio nacional favorable; series y comparadores deben verificarse por separado.","Economía","sin_contrastar","desglose_editorial","¿Qué fuentes estadísticas, años y denominadores respaldan cada clasificación?",110000,115000],
 ["salamanca","La genealogía intelectual de la libertad es interpretativa","El ensayo destaca la Escuela de Salamanca y a Vitoria; el papel comparativo de sus ideas exige historiografía y textos primarios.","Historia","sin_contrastar","desglose_editorial","¿Qué conceptos aparecen en los textos originales y cómo circularon?",126500,131000],
 ["cuba","Las cifras y acusaciones sobre Cuba necesitan desglose","El autor combina víctimas, represión y presuntas conexiones con grupos armados. Cada cifra y vínculo requiere fuente, periodo y definición.","Historia","criterio","contraste_editorial","¿Qué archivos y series independientes documentan cada acusación?",142500,151000]
];
const nodes=specs.map(r=>{const [key,label,statement,domain,status,origin,inquiry,a,b]=r;return {id:"idea-f91-"+key,title:label,statement,kind:status==="criterio"?"metodo":"tesis",domain,status,origin,source:{sourceId,title,author,location:"Caracteres "+a+"–"+(b-1),exactQuote:false},inquiry,evidence:[ev(a,b,statement)]};});
const pairs=[
 ["subversion","analogias","requisito_probatorio","El paralelismo histórico exige demostrar una continuidad real."],
 ["percepcion","lenguaje","ejemplo","El ejemplo comercial motiva la discusión del discurso político, pero no la prueba."],
 ["lenguaje","dana","requisito_probatorio","La atribución de intención y la de causalidad necesitan evidencias distintas."],
 ["ods","lenguaje","objecion","El texto de la meta permite contrastar una interpretación semántica concreta."],
 ["esg","prosperidad","requisito_probatorio","Ni un contrato aislado ni una clasificación suelta acreditan un resultado económico general."],
 ["salamanca","prosperidad","relaciona","El autor une una genealogía intelectual con su valoración contemporánea de España."],
 ["cuba","subversion","requisito_probatorio","Las alegaciones transnacionales requieren corroboración específica por actor y periodo."]
];
const byKey=new Map(specs.map(r=>[r[0],r]));
const edges=pairs.map((r,i)=>{const [a,b,kind,note]=r,aa=byKey.get(a),bb=byKey.get(b);return {id:"r-f91-"+String(i+1).padStart(3,"0"),from:"idea-f91-"+a,to:"idea-f91-"+b,kind,note,evidence:[ev(aa[7],aa[8],note),ev(bb[7],bb[8],note)]};});
const ids=new Set(graph.nodes.map(n=>n.id));
if(nodes.some(n=>ids.has(n.id)))throw Error("F91: ID duplicado");
graph.nodes.push(...nodes);graph.edges.push(...edges);
})();
