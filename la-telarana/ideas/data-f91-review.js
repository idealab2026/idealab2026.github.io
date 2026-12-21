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
// F91 · Capítulo 3. Proposiciones y pasajes de la revisión.
const chapterIdeas=[
 ["marco","El autor considera frágiles las libertades de Occidente","Espinosa interpreta el marxismo como una amenaza para las libertades democráticas y usa ese diagnóstico para encuadrar su defensa de España.","Política","tesis","sin_contrastar","desglose_editorial","¿Qué cambios en derechos concretos permitirían evaluar ese riesgo y su atribución?"],
 ["patriotismo","El afecto por el país se aprende como parte de la identidad","El autor presenta el apego al país de nacimiento como un vínculo aprendido que se hace visible en experiencias colectivas, como el deporte.","Sociedad","tesis","sin_contrastar","desglose_editorial","¿Qué ocurre con este vínculo en quienes han crecido en varios países?"],
 ["azar","Elegir un país sin conocer la posición de partida","El ensayo invita a escoger dónde nacer sin saber de antemano qué circunstancias personales tocarán. La preferencia que anticipa por España es una predicción del autor.","Filosofía","metodo","marco_analitico","desglose_editorial","¿Cómo cambiaría la elección al variar la información sobre salud, renta o posición social?"],
 ["autocritica","El país interioriza la imagen que construyeron sus adversarios","El autor recoge la hipótesis de que algunos juicios negativos sobre España proceden de relatos difundidos por sus rivales y asumidos después en el propio país.","Historia","mecanismo","sin_contrastar","desglose_editorial","¿Cómo se distinguiría esa transmisión de una crítica surgida de la experiencia interna?"],
 ["iniciativa","Un segundo impulso económico dependería de la iniciativa privada","Espinosa propone dar más margen de decisión a autónomos y empresas para impulsar otra etapa de crecimiento en España.","Economía","tesis","sin_contrastar","desglose_editorial","¿Qué medidas concretas se proponen y qué efectos tendrían sobre inversión, productividad y empleo?"],
 ["garantia","El autor defiende el valor de los límites constitucionales","El autor atribuye parte de la estabilidad española a las restricciones que la Constitución de 1978 impone al ejercicio del poder.","Derecho","mecanismo","sin_contrastar","desglose_editorial","¿Qué límites han funcionado en conflictos concretos y qué papel desempeñaron los tribunales?"],
 ["memoria","El orgullo nacional descansa también en una memoria compartida","Al explicar a sus hijos por qué aprecia España, el autor sitúa la memoria de acciones colectivas junto a los indicadores de bienestar.","Historia","tesis","sin_contrastar","desglose_editorial","¿Qué episodios se seleccionan para construir ese relato y cuáles quedan fuera?"],
 ["herencia","Grecia, Roma y el cristianismo organizan el relato de Occidente","El autor organiza su interpretación de Occidente en torno al pensamiento griego, las instituciones romanas y la tradición cristiana.","Historia","concepto","marco_analitico","desglose_editorial","¿Qué intercambios con otras tradiciones habría que incorporar a esa genealogía?"],
 ["democracia","La filosofía griega y la democracia","Espinosa defiende que la discusión filosófica desarrollada en Grecia favoreció el nacimiento de la democracia.","Historia","tesis","sin_contrastar","desglose_editorial","¿Qué instituciones y prácticas de participación permiten evaluar esa relación en distintas ciudades?"],
 ["roma","Las infraestructuras y la estabilidad facilitan intercambios","El capítulo atribuye a las obras públicas y a la estabilidad política de Roma una reducción de las barreras que separaban a comerciantes y comunidades.","Historia","mecanismo","sin_contrastar","desglose_editorial","¿Cómo variaron los intercambios en territorios con distinto acceso a las vías romanas?"],
 ["libertad","La libertad antigua estaba restringida por la ciudadanía","El autor señala que en las sociedades griega y romana la condición jurídica de una persona acotaba su libertad. Recurre a la esclavitud para ilustrarlo.","Filosofía","concepto","marco_analitico","desglose_editorial","¿Qué diferencias se observan entre ciudadanos, extranjeros y esclavos en cada periodo?"],
 ["albedrio","La capacidad de elegir fundamenta la responsabilidad moral","Según el autor, la posibilidad de escoger cómo actuar es la base para atribuir responsabilidad moral por las consecuencias de una decisión.","Filosofía","tesis","sin_contrastar","desglose_editorial","¿Qué implicaría para esta tesis una elección bajo coacción o con información incompleta?"],
 ["valoracion","Una jerarquía moral entre civilizaciones","El autor otorga a la tradición occidental una primacía moral y extrae de esa valoración el deber de defenderla.","Filosofía","tesis","sin_contrastar","desglose_editorial","¿Qué criterio permitiría comparar las prácticas de distintas sociedades de forma simétrica?"],
 ["continuidad","La Reconquista como proyecto de continuidad","El ensayo interpreta la Reconquista como expresión prolongada de una voluntad política común entre los reinos cristianos peninsulares.","Historia","tesis","sin_contrastar","desglose_editorial","¿En qué periodos los pactos y conflictos entre esos reinos respaldan o debilitan esa interpretación?"],
 ["global","El imperio como red de intercambios","El autor considera que las conexiones comerciales, políticas y culturales del Imperio español inauguraron una etapa de integración mundial.","Historia","tesis","sin_contrastar","desglose_editorial","¿Con qué criterio de extensión e intensidad se puede comparar esa red con otras anteriores?"],
 ["mestizaje","El autor destaca el mestizaje como rasgo distintivo","El autor destaca la mezcla de tradiciones y la pervivencia de lenguas indígenas como rasgos de la presencia española en América.","Historia","tesis","sin_contrastar","desglose_editorial","¿Cómo varió el uso de cada lengua entre comunidades, generaciones e instituciones coloniales?"],
 ["patrimonio","Un recuento elaborado a partir de la lista de la Unesco","El capítulo estima la huella hispánica en el patrimonio mundial clasificando por origen los bienes inscritos en la lista de la Unesco.","Cultura","metodo","criterio","desglose_editorial","¿Cómo se cuentan las ciudades históricas que contienen monumentos también incluidos en el inventario?"],
 ["independencia","Lectura de las independencias como guerras civiles","La lectura de varias independencias americanas como conflictos civiles se apoya en la continuidad política y cultural que el autor atribuye a ambos lados del Atlántico.","Historia","tesis","sin_contrastar","desglose_editorial","¿Cómo se identificaban los integrantes de cada bando y qué proyectos políticos defendían?"],
 ["comercio","La explicación del empobrecimiento combina varios factores","El autor atribuye el deterioro económico de Cuba a su organización interna y también reconoce un efecto del embargo exterior.","Economía","mecanismo","sin_contrastar","desglose_editorial","¿Qué comparaciones permitirían estimar por separado el efecto de las restricciones comerciales y el de las políticas internas?"],
 ["instituciones","El autor propone instituciones fuertes como defensa de la democracia","Espinosa propone reforzar la independencia de las instituciones y la aplicación de la ley para proteger la democracia frente a abusos de poder.","Derecho","tesis","sin_contrastar","desglose_editorial","¿Qué controles preservarían esa independencia cuando cambia la mayoría política?"],
 ["legitimacion","El autor vincula la pérdida de legitimidad institucional con la normalización de la violencia","En su lectura de Colombia y España, el autor plantea que el descrédito de las instituciones puede favorecer la aceptación política de actos violentos.","Política","mecanismo","sin_contrastar","desglose_editorial","¿Cómo se distinguiría la integración electoral de antiguos adversarios de la justificación de la violencia?"],
 ["financiacion","La acusación sobre fondos de cooperación exige identificar los pagos","Para evaluar la acusación del autor sobre el destino de fondos de cooperación hace falta documentar cada transferencia y la actividad que financió.","Política","objecion","criterio","contraste_editorial","¿Qué expedientes permiten vincular un pago identificado con un beneficiario y una finalidad concreta?"]
];
const ideaByKey=new Map(specs.map(([key],i)=>[key,nodes[i]]));
for(const [key,label,statement,domain,kind,status,origin,inquiry] of chapterIdeas){
 const node={id:"idea-f91-c03-"+key,title:label,statement,domain,kind,status,origin,inquiry,
  source:{sourceId,title,author,location:"Capítulo 3",exactQuote:false},evidence:[]};
 ideaByKey.set(key,node);
 nodes.push(node);
}
// Mantener las tres fichas previas y sus evidencias originales. Cada pasaje adicional se identifica por separado.
const chapterEvidence=new Map();
for(const [key,passages,documents] of [
 ["marco",[[106619,106915,"La oposición entre democracia y marxismo es el punto de partida político del capítulo. Orienta su valoración posterior de España."]]],
 ["patriotismo",[[108340,108765,"Las celebraciones deportivas le sirven al autor para explicar cómo se manifiesta un vínculo que considera una virtud."]]],
 ["azar",[[108965,109438,"Es un experimento mental. El autor anticipa una elección mayoritaria sin aportar una encuesta."]]],
 ["autocritica",[[110976,111071,"Es una de las interpretaciones de la autocrítica que presenta el autor. La explicación centrada en el 98 aparece a continuación."]]],
 ["prosperidad",[[112315,112635,"El texto combina una hipótesis geográfica con un puesto en turismo. Hay que fijar año y criterio para compararlo."],[112805,112884,"La posición depende del año, de la serie de PIB y del conjunto de países incluidos."],[113073,113524,"Una tasa de crecimiento y el tamaño relativo de una economía responden a preguntas distintas."],[113994,114134,"El estudio citado reproduce las tasas y también examina su relación con la burbuja inmobiliaria."],[117353,117522,"El texto pasa del tamaño de la economía a un indicador de bienestar. La clasificación exige año y fuente."]],[{"label":"López Prol y Palazuelos · Problemas del Desarrollo, 2016","url":"https://www.scielo.org.mx/pdf/prode/v47n185/0301-7036-prode-47-185-00109.pdf#page=3"}]],
 ["iniciativa",[[115252,115435,"Es la propuesta del autor para aprovechar el potencial que atribuye al tejido empresarial."]]],
 ["garantia",[[117124,117345,"El autor valora la Constitución por su capacidad para limitar el poder y sostener la estabilidad."]]],
 ["memoria",[[118164,118389,"El autor cambia de criterio y pasa de los indicadores al relato histórico que transmite a sus hijos."]]],
 ["herencia",[[121115,121182,"El título anuncia tres pilares. El texto intercala la nota 54 entre la filosofía griega y la continuación de la frase."]]],
 ["democracia",[[122979,123387,"El autor deriva un modelo político de un ambiente intelectual. La afirmación de singularidad requiere comparar otras sociedades."]]],
 ["roma",[[124201,124570,"El argumento une capacidad técnica, estabilidad, intercambio y prosperidad en una sola secuencia."]]],
 ["libertad",[[126915,127073,"La esclavitud funciona como ejemplo del límite que el autor atribuye al concepto antiguo."]]],
 ["salamanca",[[127482,127882,"El autor propone una anterioridad cronológica. Para demostrar influencia histórica hay que reconstruir cómo circularon los textos."],[127889,128221,"El autor presenta la escolástica como un antecedente de las ideas salmantinas."],[128503,128834,"El autor vincula la reflexión sobre la conquista con la defensa de la dignidad de los pueblos americanos."],[129825,130231,"El párrafo agrupa autores y doctrinas. No asigna individualmente cada teoría a cada pensador."],[132527,132660,"El autor extiende la genealogía intelectual a los derechos contemporáneos. El principio del párrafo está dañado."]]],
 ["albedrio",[[130322,130388,"La tesis enlaza una convicción religiosa con una conclusión sobre la libertad. Las notas recogen el apoyo bíblico."]]],
 ["valoracion",[[133045,133153,"El autor formula un juicio de valor y extrae de él una exhortación política."]]],
 ["continuidad",[[133517,134068,"El autor interpreta siglos de conflictos como una empresa colectiva. Esta interpretación exige separar épocas y reinos."]]],
 ["global",[[136542,136867,"El argumento combina la extensión geográfica con un juicio de prioridad histórica."]]],
 ["mestizaje",[[137776,137897,"El alcance de esta generalización exige comparar las condiciones concretas en distintos lugares y periodos."]]],
 ["patrimonio",[[139445,139661,"El propio capítulo explica que estima una cifra de elementos por origen. No la presenta aquí como un desglose oficial."],[140495,140639,"Para reproducir el cálculo habría que fijar una unidad y evitar sumar conjuntos y partes de un mismo bien."]]],
 ["independencia",[[143187,143297,"La identidad común sirve de premisa para la interpretación que propone el autor."]]],
 ["cuba",[[144040,144156,"El autor generaliza desde el caso cubano. La influencia sobre cada organización tendría que documentarse de manera independiente."],[144871,145029,"El ensayo separa dos categorías de muertes. No aporta aquí el método de cálculo, los registros ni un periodo cerrado."],[146987,147263,"La afirmación general reúne mecanismos diferentes. El análisis debe distinguir país, persona, fecha y fuente."],[147914,148686,"El capítulo encadena acusaciones sobre varias organizaciones. Cada una tiene una ficha propia y un límite de evidencia independiente."]]],
 ["comercio",[[145051,145296,"El autor atribuye efectos tanto al sistema económico como al embargo. El texto no estima el peso relativo de cada factor."]]],
 ["instituciones",[[150527,150680,"La respuesta normativa que propone el autor se basa en la independencia institucional y el respeto de la ley."]]],
 ["legitimacion",[[151975,152169,"El autor distingue participación política y legitimación de la violencia, y aplica su interpretación a Colombia y España."]]],
 ["financiacion",[[152774,153177,"El pasaje no detalla pagador, receptor, importe ni expediente. No permite atribuir un pago concreto a cada organización mencionada."]]]
]){
 const node=ideaByKey.get(key);
 const refs=passages.map(([a,b,note])=>({
  ...ev(a,b,note,node.origin==="contraste_editorial"?"contraste_editorial":"atribucion_textual"),
  chapter:3,readAt:"2026-12-21",anchor:"Capítulo 3 · caracteres "+a+"–"+(b-1)
 }));
 chapterEvidence.set(key,refs);
 node.evidence.push(...refs);
 if(documents)node.documentaryReferences=[...(node.documentaryReferences||[]),...documents];
}
// Los dos índices seleccionan los pasajes que motivan cada conexión editorial.
for(const [a,b,kind,note,i,j] of [
 ["azar","patriotismo","matiza","Elegir un país bajo incertidumbre pone a prueba una preferencia formada después de conocer el propio lugar de nacimiento.",0,0],
 ["azar","prosperidad","requiere_prueba","Para comparar oportunidades de vida habría que ponderar los indicadores sociales en función de las circunstancias que podrían tocar a cada persona.",0,4],
 ["autocritica","memoria","matiza","La procedencia de los relatos transmitidos condiciona el juicio que se forma sobre el pasado compartido.",0,0],
 ["iniciativa","prosperidad","presupone","La propuesta de otro periodo de crecimiento toma como referencia un episodio económico cuyas causas deben estudiarse por separado.",0,2],
 ["memoria","patriotismo","relaciona","El recuerdo de acciones colectivas ofrece una posible explicación del apego al país que el autor describe.",0,0],
 ["memoria","prosperidad","matiza","El autor incorpora un criterio histórico a su valoración de las condiciones de vida actuales.",0,4],
 ["herencia","memoria","ejemplifica","La genealogía de Occidente es uno de los relatos históricos que el autor elige transmitir.",0,0],
 ["democracia","herencia","precisa","La aportación que el autor asigna a Grecia incluye el vínculo entre razonamiento y participación política.",0,0],
 ["roma","herencia","precisa","Roma desempeña en este esquema una función de conexión material entre territorios.",0,0],
 ["libertad","democracia","matiza","La existencia de instituciones participativas deja abierta la cuestión de quién podía intervenir en ellas.",0,0],
 ["libertad","salamanca","relaciona","El autor contrasta la condición cívica antigua con la aspiración posterior a fundamentar derechos universales.",0,0],
 ["albedrio","salamanca","precisa","La discusión de la elección moral desarrolla una de las líneas que el ensayo asocia con la escolástica.",0,3],
 ["valoracion","herencia","presupone","El juicio moral del autor se refiere a la tradición que ha delimitado mediante esos tres antecedentes.",0,0],
 ["valoracion","marco","relaciona","El diagnóstico de amenaza da sentido a la defensa política que el autor deriva de su juicio moral.",0,0],
 ["continuidad","memoria","ejemplifica","La interpretación de los reinos peninsulares como partes de un proyecto común ilustra cómo se construye el relato nacional.",0,0],
 ["global","continuidad","relaciona","El ensayo pasa de la unidad peninsular a la proyección exterior. El orden del relato deja abierta la relación causal.",0,0],
 ["mestizaje","global","precisa","El intercambio entre continentes adquiere en la tesis del mestizaje una dimensión lingüística y cultural.",0,0],
 ["patrimonio","mestizaje","matiza","Un inventario de bienes construidos puede registrar influencias culturales, pero por sí solo no mide la conservación de las lenguas.",1,0],
 ["independencia","global","presupone","La lectura de las guerras como conflictos internos requiere delimitar qué comunidad política constituían los territorios del imperio.",0,0],
 ["comercio","cuba","matiza","Las afirmaciones sobre la actuación política cubana y la explicación del desempeño económico requieren pruebas diferentes.",0,0],
 ["comercio","prosperidad","relaciona","Las dos valoraciones económicas invitan a distinguir el nivel de renta de las causas de su evolución.",0,1],
 ["instituciones","marco","relaciona","La protección institucional es la respuesta que el autor propone al riesgo político que identifica al principio del capítulo.",0,0],
 ["garantia","instituciones","ejemplifica","Los límites constitucionales son una forma concreta del control del poder que el autor recomienda.",0,0],
 ["legitimacion","instituciones","relaciona","La hipótesis sobre aceptación de la violencia motiva la defensa de los procedimientos institucionales.",0,0],
 ["legitimacion","cuba","matiza","La cuestión de la aceptación social de la violencia se distingue de la atribución de apoyo material a su ejercicio.",0,2],
 ["financiacion","cuba","requiere_prueba","Una afinidad política o la presencia de asesores no acreditan el movimiento de dinero. Hace falta documentar el circuito financiero.",0,2]
]){
 edges.push({id:"r-f91-c03-"+a+"-"+b,from:ideaByKey.get(a).id,to:ideaByKey.get(b).id,kind,note,
  evidence:[chapterEvidence.get(a)[i],chapterEvidence.get(b)[j]]});
}
const ids=new Set(graph.nodes.map(n=>n.id));
if(nodes.some(n=>ids.has(n.id)))throw Error("F91: ID duplicado");
graph.nodes.push(...nodes);graph.edges.push(...edges);
})();
