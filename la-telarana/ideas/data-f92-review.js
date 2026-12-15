/* F92: ideas extraídas del texto canónico y contraste editorial separado de las entidades. */
(function(){
"use strict";
const graph=window.IDEALAB_IDEAS_GRAPH;
if(!graph||!Array.isArray(graph.nodes)||!Array.isArray(graph.edges))throw Error("F92: falta grafo base");
const hash="1d1aabdb0972b24d6d00c25c4133c80e20b4babdb196833cbda6f4d754fb83af";
const title="Vaquero Podcast #169 · César Vidal";
function ev(index,end,time,description,role="atribucion_textual"){
 return {sourceId:"F92",anchor:"Segmentos "+index+"–"+(end-1)+" · "+time,segmentRange:[index,end],archiveSha256:hash,readAt:"2026-12-15",role,description,verifiedFromCanonical:true,speaker:"Conversación; turnos no cotejados con audio"};
}
const specs=[
 ["multipolaridad","La multipolaridad requiere indicadores separados","La cumbre de China, Rusia y Estados Unidos se interpreta como señal de multipolaridad. El hecho de la reunión no mide por sí mismo el reparto de poder.","Geopolítica","marco_analitico","desglose_editorial","¿Qué series de capacidad económica, militar, tecnológica y diplomática sostienen el cambio?",17,51,"2:10"],
 ["taiwan","Ambigüedad estratégica y promesa explícita son proposiciones distintas","La entrevista afirma que Trump descartó defender Taiwán. El contraste hallado describe una política de ambigüedad estratégica y deja esa frase concreta sin corroborar.","Geopolítica","sin_contrastar","contraste_editorial","¿Existe una transcripción primaria de la declaración atribuida?",26,32,"3:24"],
 ["iran-decision","La causa de una decisión bélica requiere evidencia de deliberación","El relato de reuniones internas sobre Irán mezcla hechos públicos de la guerra con frases y motivaciones privadas atribuidas a asesores.","Instituciones","sin_contrastar","desglose_editorial","¿Hay actas, testimonios identificados o documentos oficiales de esa deliberación?",60,85,"7:59"],
 ["elecciones","Una explicación electoral atribuida no equivale a causalidad demostrada","Vance relacionó la guerra, inflación y política hacia Israel con la derrota republicana; para medir el efecto hacen falta datos comparables de votantes.","Política","marco_analitico","contraste_editorial","¿Qué muestran encuestas panel, participación y resultados por circunscripción?",105,112,"13:51"],
 ["donaciones","Donaciones políticas y control institucional requieren pruebas distintas","La entrevista convierte porcentajes no documentados de aportaciones a legisladores en una afirmación de control. Una contribución no demuestra instrucciones ni obediencia.","Instituciones","marco_analitico","contraste_editorial","¿Qué registros FEC, periodos y mecanismos causales serían necesarios?",125,139,"16:25"],
 ["ocupacion","El dictamen sobre asentamientos tiene alcance jurídico específico","La CIJ considera ilegales los asentamientos en territorio palestino ocupado. Esto no valida por sí solo todas las analogías históricas ni las intenciones atribuidas.","Derecho","marco_analitico","contraste_editorial","¿Qué hallazgo jurídico corresponde exactamente a cada afirmación del episodio?",182,195,"23:39"],
 ["unidades","No intercambiar incidentes, personas y muertes en cifras de infancia","La conversación reformula un recuento de violaciones graves verificadas como si midiera a todos los niños cuyos derechos fueron vulnerados o a todos los fallecidos.","Método","criterio","contraste_editorial","¿Cuál es numerador, denominador, ámbito geográfico y año de cada cifra?",196,200,"25:40"],
 ["ayuda","La ayuda militar no demuestra dependencia fiscal total","El memorando de ayuda estadounidense a Israel permite cuantificar financiación militar y defensa antimisiles; no prueba que financie íntegramente sanidad o educación.","Economía","marco_analitico","contraste_editorial","¿Qué porcentaje del gasto público israelí cubre cada transferencia?",250,272,"32:48"],
 ["rand","Un estudio de opciones no prueba adopción gubernamental","RAND analizó instrumentos para imponer costes a Rusia; el episodio lo presenta como un plan ejecutado para desencadenar la guerra. Falta la cadena documental entre análisis y decisión.","Geopolítica","marco_analitico","contraste_editorial","¿Existe evidencia primaria de adopción, orden y efecto causal?",347,360,"45:37"],
 ["intervenciones","Evaluar intervenciones con objetivos y resultados comparables","Los interlocutores comparan Irak, Afganistán, Libia, Venezuela y otros casos para sostener que la intervención externa perjudica. Las diferencias de mandato y contrafactual deben analizarse.","Geopolítica","sin_contrastar","fuente_primaria","¿Qué indicadores y contrafactuales permitirían comparar casos sin agruparlos arbitrariamente?",463,480,"1:00:54"],
 ["onu-taiwan","Representación ante la ONU y seguridad de Taiwán son cuestiones diferentes","La resolución 2758 de 1971 cambió la representación china en la ONU. La entrevista la usa para sugerir una política actual de no defensa de Taiwán, que no se deduce de ese texto.","Derecho","marco_analitico","contraste_editorial","¿Qué normas y decisiones actuales regulan la asistencia de seguridad?",495,499,"1:05:28"],
 ["africa","Los acuerdos de infraestructura por recursos requieren examen caso a caso","Se presenta la financiación china en África como un intercambio generalmente beneficioso. La conclusión depende de condiciones de deuda, contratación, ejecución y distribución local.","Economía","sin_contrastar","fuente_primaria","¿Qué contratos y resultados por país respaldan la generalización?",512,545,"1:07:31"],
 ["estandar","Los crímenes contra civiles exigen un estándar consistente","Los interlocutores defienden condenar tortura y ataques a civiles con independencia de la identidad del autor. Es una propuesta normativa distinta de verificar incidentes concretos.","Ética","marco_analitico","fuente_primaria","¿Cómo aplicar el mismo estándar probatorio y jurídico en todos los casos?",577,599,"1:15:48"],
 ["teologia","Interpretación religiosa y descripción de una comunidad son planos distintos","El cierre de la entrevista formula una lectura cristiana de textos judíos. Esa interpretación atribuida no autoriza generalizar creencias o responsabilidades a toda una comunidad.","Religión","marco_analitico","desglose_editorial","¿Qué pasajes, variantes textuales y estudios especializados sustentan cada descripción?",599,634,"1:18:47"]
];
const nodes=specs.map(r=>{const [key,label,statement,domain,status,origin,inquiry,start,end,time]=r;return {id:"idea-f92-"+key,title:label,statement,kind:status==="criterio"?"metodo":"tesis",domain,status,origin,source:{sourceId:"F92",title,author:"Roberto Vaquero y César Vidal",location:time,exactQuote:false},inquiry,evidence:[ev(start,end,time,statement)]};});
const relations=[
 ["multipolaridad","taiwan","objeta","La cumbre no demuestra una renuncia a defender Taiwán."],
 ["iran-decision","elecciones","relaciona","El debate electoral se refiere a la guerra; no prueba por sí mismo su causa inicial."],
 ["donaciones","iran-decision","objeta","Financiación política no acredita la motivación concreta de la decisión presidencial."],
 ["ocupacion","estandar","ejemplo","El criterio de legalidad se aplica a hechos específicos, no a identidades colectivas."],
 ["unidades","ocupacion","requisito_probatorio","Las cifras sobre infancia necesitan unidades y periodos definidos antes de sostener comparaciones."],
 ["ayuda","donaciones","objeta","La existencia de ayuda estatal no demuestra control de legisladores por donantes."],
 ["rand","intervenciones","requisito_probatorio","Una comparación causal exige distinguir propuesta de ejecución documentada."],
 ["onu-taiwan","taiwan","objeta","La resolución de representación ante la ONU no confirma la frase atribuida a Trump."],
 ["africa","multipolaridad","ejemplo","La competencia económica en África puede ser un indicador, sujeto a datos por contrato."],
 ["teologia","estandar","requisito_probatorio","Un estándar consistente exige no trasladar afirmaciones sobre textos a colectivos enteros."]
];
const byKey=new Map(specs.map(r=>[r[0],r]));
const edges=relations.map((r,i)=>{const [a,b,kind,reason]=r;const ra=byKey.get(a),rb=byKey.get(b);return {id:"r-f92-"+String(i+1).padStart(3,"0"),from:"idea-f92-"+a,to:"idea-f92-"+b,kind,note:reason,evidence:[ev(ra[7],ra[8],ra[9],reason),ev(rb[7],rb[8],rb[9],reason)]};});
const ids=new Set(graph.nodes.map(n=>n.id));
if(nodes.some(n=>ids.has(n.id)))throw Error("F92: ID duplicado");
graph.nodes.push(...nodes);graph.edges.push(...edges);
graph.sourceProgress=graph.sourceProgress||{};
graph.sourceProgress.F92={version:1,source:"IDEA_LAB_DRIVE_CANONICAL",hashBasis:"texto_UTF8_devuelto_por_Drive",sha256:hash,unit:"caption_segments",totalUnits:638,readbackVerified:true,lastRead:"2026-12-15",batches:[
 {start:0,end:80,sha256:"5537be2c1252d8d8483be3d0cb2c353033479c9522e658cfb8348af5eba986ed",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Cumbre, Taiwán, guerra de Irán y deliberaciones no acreditadas."},
 {start:80,end:160,sha256:"2b1e110cee0dfddc284b965c8adc0312a0ce4a3278a7e007d3035bd395524734",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Elecciones, financiación política y educación pública; acusaciones no acreditadas."},
 {start:160,end:240,sha256:"8c9197d8ccf7696c36a841c28d8673fd6c48b82540996ef1b468c40db6f65432",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Asentamientos, infancia y alegaciones económicas sobre Hispanoamérica."},
 {start:240,end:320,sha256:"bd8f73b2a771dd36b28867db0dc66fded05b72c2998a1051478f6082a45e327f",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Ayuda militar, Patagonia, Argentina y cifras de apoyo español a Ucrania."},
 {start:320,end:400,sha256:"7aa4fdb2e4cedcfd827a2cdaa3461fb76a37c49fc12ade841652e2db0f861e1f",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"RAND, Ucrania y acusaciones personales que no se convierten en hechos."},
 {start:400,end:480,sha256:"6ee5f25d6cd3049f46e32e82726401a99d6751b63b0aba2f10cd65dd2342e926",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Polonia, Venezuela, derecho internacional e intervenciones militares."},
 {start:480,end:560,sha256:"58b5e78519c68ee1677f388187413e69fe39a05d8ee64f39c4f7b1cc7c6ab090",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Taiwán, resolución 2758, África y modelos económicos comparados."},
 {start:560,end:638,sha256:"d408d5979768ab0cda07f84b1deda6698c5678ff1a3b0cef94b67515d47ca435",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Estándar de crímenes contra civiles e interpretaciones religiosas atribuidas."}
]};
})();
