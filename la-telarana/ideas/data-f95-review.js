/* F95: ideas derivadas de la lectura canónica, con intereses del proveedor explícitos. */
(function(){
"use strict";
const graph=window.IDEALAB_IDEAS_GRAPH;
if(!graph||!Array.isArray(graph.nodes)||!Array.isArray(graph.edges))throw Error("F95: falta grafo base");
const hash="ef778a06a7af22e8b7d9a1d3357a1e5ae14d543908df49b3228f306a6aa5f6a5";
const title="Joe Lonsdale entrevista a Alex Karp";
function ev(start,end,time,description,role="atribucion_textual"){
 return {sourceId:"F95",anchor:"Segmentos "+start+"–"+(end-1)+" · "+time,segmentRange:[start,end],archiveSha256:hash,readAt:"2026-12-15",role,description,verifiedFromCanonical:true,speaker:"Conversación; turnos no cotejados con audio"};
}
const specs=[
 ["interes","El testimonio de dos fundadores conserva su interés comercial","La entrevista sirve para estudiar la posición de Lonsdale y Karp, pero no mide de forma independiente el éxito de Palantir.","Método","criterio","desglose_editorial","¿Qué datos externos sostienen cada resultado que atribuyen a la empresa?",0,160,"0:00"],
 ["cultura","La cultura fundadora es una explicación propuesta","Karp atribuye parte del desarrollo de Palantir al talento no convencional y a la perseverancia ante instituciones y capital riesgo.","Empresa","sin_contrastar","extraccion_textual","¿Qué decisiones y resultados se documentan fuera del recuerdo de los fundadores?",320,480,"13:55"],
 ["compras","Un litigio de compras no demuestra superioridad de producto","Los fallos de GAO y del Tribunal Federal sobre alternativas comerciales tienen objetos y resultados distintos; ninguno sustituye una evaluación de desempeño.","Instituciones","marco_analitico","contraste_editorial","¿Qué criterios técnicos y económicos se aplicaron en cada procedimiento?",575,620,"23:53"],
 ["uno-por-ciento","El uno por ciento de Defensa es una propuesta de Karp","Reservar gasto militar para software comercial probado es una recomendación del proveedor, no una política pública acreditada por el vídeo.","Instituciones","sin_contrastar","extraccion_textual","¿Qué coste de oportunidad y mecanismos de competencia tendría la cuota?",640,680,"26:13"],
 ["datos-reales","Las demostraciones deben verificarse con datos operativos","Karp propone separar vídeos de sistemas en funcionamiento. El criterio requiere condiciones de prueba reproducibles para evaluar proveedores.","Tecnología","criterio","desglose_editorial","¿Con qué datos, usuarios, seguridad y resultados se hizo la prueba?",705,735,"28:18"],
 ["aip","La arquitectura declarada de AIP no sustituye una auditoría","Palantir documenta integración de modelos y controles, pero la seguridad y la eficacia dependen del despliegue y de pruebas independientes.","Tecnología","marco_analitico","contraste_editorial","¿Qué auditorías, incidentes, métricas y contratos permiten comprobarla?",815,850,"32:46"],
 ["camas","La cifra hospitalaria necesita definición y denominador","Karp declara una intervención en el 13–14 % de asignaciones de camas estadounidenses; no se presenta serie verificable ni definición de la unidad.","Salud","sin_contrastar","contraste_editorial","¿Camas físicas, decisiones de asignación, hospitales clientes o episodios de atención?",884,920,"35:08"],
 ["ucrania","Colaboración forense y ventaja militar son afirmaciones distintas","La Fiscalía ucraniana describió colaboración con Palantir para analizar material de posibles crímenes de guerra; las capacidades tácticas relatadas requieren otras pruebas.","Derecho","marco_analitico","contraste_editorial","¿Qué sistema, cadena de custodia y resultados judiciales se conocen?",1025,1070,"41:22"],
 ["acceso","El acceso segmentado protege datos solo si su aplicación se comprueba","Karp vincula seguridad de personas y control de visibilidad en sistemas de conflicto. El diseño declarado no acredita su configuración real.","Tecnología","criterio","desglose_editorial","¿Quién autoriza accesos, registra consultas y audita filtraciones?",1044,1080,"42:09"],
 ["defensa","Defensa tecnológica y libertades son una tesis política","Los interlocutores defienden la superioridad militar estadounidense y conectan la industria de software con libertades políticas; la relación causal no se demuestra en la entrevista.","Política","sin_contrastar","extraccion_textual","¿Qué objetivos, controles democráticos y medidas de eficacia permitirían evaluar esa tesis?",1120,1275,"44:57"]
];
const nodes=specs.map(r=>{const [key,label,statement,domain,status,origin,inquiry,start,end,time]=r;return {id:"idea-f95-"+key,title:label,statement,kind:status==="criterio"?"metodo":"tesis",domain,status,origin,source:{sourceId:"F95",title,author:"Joe Lonsdale y Alex Karp",location:time,exactQuote:false},inquiry,evidence:[ev(start,end,time,statement)]};});
const relations=[
 ["interes","cultura","requisito_probatorio","El recuerdo fundador requiere pruebas externas cuando explica resultados."],
 ["compras","uno-por-ciento","requisito_probatorio","Una reforma de compras no se deriva automáticamente del litigio."],
 ["datos-reales","aip","requisito_probatorio","La documentación comercial debe contrastarse con pruebas operativas."],
 ["camas","aip","ejemplo","Una cifra de alcance necesita unidad y medición independiente."],
 ["ucrania","acceso","requisito_probatorio","La cadena de custodia depende de controles de acceso verificables."],
 ["defensa","uno-por-ciento","relaciona","La cuota propuesta se apoya en una tesis estratégica del entrevistado."],
 ["interes","camas","requisito_probatorio","La cifra del proveedor exige corroboración ajena al propio proveedor."]
];
const byKey=new Map(specs.map(r=>[r[0],r]));
const edges=relations.map((r,i)=>{const [a,b,kind,reason]=r,ra=byKey.get(a),rb=byKey.get(b);return {id:"r-f95-"+String(i+1).padStart(3,"0"),from:"idea-f95-"+a,to:"idea-f95-"+b,kind,note:reason,evidence:[ev(ra[7],ra[8],ra[9],reason),ev(rb[7],rb[8],rb[9],reason)]};});
const ids=new Set(graph.nodes.map(n=>n.id));
if(nodes.some(n=>ids.has(n.id)))throw Error("F95: ID duplicado");
graph.nodes.push(...nodes);graph.edges.push(...edges);
graph.sourceProgress=graph.sourceProgress||{};
graph.sourceProgress.F95={version:1,source:"IDEA_LAB_DRIVE_CANONICAL",hashBasis:"texto_UTF8_devuelto_por_Drive",sha256:hash,unit:"caption_segments",totalUnits:1275,readbackVerified:true,lastRead:"2026-12-15",batches:[
 {start:0,end:160,sha256:"7f1c6200b41550b33b49829df8fc217faaa0b3252aaeca8a11bffd20ffabdab6",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Optimismo estadounidense, presentación y posición de los fundadores."},
 {start:160,end:320,sha256:"59b78147a17da77f236d42e4f0463ed19c79c61e13dffcc40b268a385407dee6",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Trayectoria intelectual, libertades civiles y cultura empresarial."},
 {start:320,end:480,sha256:"072dc41a88983941f150b97e46405414ef5bdff31a37042c37d1889ce52410e8",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Talento fundador, gestión y venta a instituciones."},
 {start:480,end:640,sha256:"d44f4a03b2f212f0ba934de88618c5eba9f5afc4487d291a8bbf609246c34dfd",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Capital riesgo, litigio militar y compra de software comercial."},
 {start:640,end:800,sha256:"ccb1cd67ba779857914a918455182d733f806e32910e879513b3c76817cbdaac",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Propuesta del 1 % y demostraciones con datos reales."},
 {start:800,end:960,sha256:"eb7b9cf69d45fd23c218e74a7c04f824033ed0fbbc5413da52a1257a9f5d4375",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"AIP, cifra de camas hospitalarias y privacidad."},
 {start:960,end:1120,sha256:"9dcf82d960b9f22bad79971f886585f5fccae315ec4351885fd485b2feec53d2",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Ucrania, posibles crímenes de guerra y acceso segmentado."},
 {start:1120,end:1275,sha256:"58bb3d07aa1f8fece6e0cb9ad40490e435b346bd49c139ea35f8ddfccf255b3d",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Industria de defensa, autonomía y libertad de expresión."}
]};
})();
