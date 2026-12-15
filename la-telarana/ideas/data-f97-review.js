/* F97: ideas derivadas de la entrevista, con las posiciones políticas atribuidas. */
(function(){
"use strict";
const graph=window.IDEALAB_IDEAS_GRAPH;
if(!graph||!Array.isArray(graph.nodes)||!Array.isArray(graph.edges))throw Error("F97: falta grafo base");
const hash="6a105c8038e58d1801b5865d24d648c48a35777340c601345a763786c818c9e8";
const title="Tucker Carlson entrevista a Abbas Araghchi";
function ev(start,end,time,description,role="atribucion_textual"){
 return {sourceId:"F97",anchor:"Segmentos "+start+"–"+(end-1)+" · "+time,segmentRange:[start,end],archiveSha256:hash,readAt:"2026-12-15",role,description,verifiedFromCanonical:true,speaker:"Conversación; turnos no cotejados con audio"};
}
const specs=[
 ["garantias","La garantía contra una nueva guerra es una condición iraní","Araghchi pide medidas previas para reanudar conversaciones; la entrevista no publica un plan nuevo completo.","Política","sin_contrastar","extraccion_textual","¿Qué medidas aceptan ambas partes y cómo se verifican?",16,145,"0:33"],
 ["mou","El memorando exige distinguir texto difundido y compromiso oficial","El documento de junio contiene disposiciones sobre Líbano, Ormuz, sanciones e inspecciones; no hay texto oficial íntegro publicado.","Derecho","marco_analitico","contraste_editorial","¿Qué versión y qué obligaciones reconoce cada firmante?",92,160,"3:13"],
 ["intencion","La intención atribuida a terceros no se prueba por la cronología","Araghchi culpa a Israel y atribuye motivos personales a Netanyahu; documentar ataques no verifica esas intenciones.","Método","criterio","contraste_editorial","¿Qué prueba independiente sustenta una imputación causal o personal?",162,176,"5:22"],
 ["sanciones","Daño económico y rendición son resultados distintos","El ministro reconoce perjuicios de las sanciones y sostiene que no harán rendirse a Irán; el efecto causal requiere datos.","Economía","sin_contrastar","extraccion_textual","¿Qué indicadores de bienestar y decisión estatal permiten evaluar cada efecto?",198,335,"6:37"],
 ["nuclear","Un acuerdo previo no acredita la verificación nuclear presente","El JCPOA es antecedente; los informes del OIEA y el acceso actual deben examinarse por separado.","Política","marco_analitico","contraste_editorial","¿Qué material, instalaciones y verificaciones quedan sin confirmar?",390,522,"13:08"],
 ["libano","La condición sobre Líbano afecta a actores ajenos al memorando","Irán vincula su negociación con un alto el fuego en Líbano, pero Israel, Hizbulá y Líbano no son firmantes.","Derecho","marco_analitico","contraste_editorial","¿Cómo se coordinan acuerdos entre partes diferentes?",600,640,"19:35"],
 ["golfo","La seguridad regional inclusiva es una propuesta","Araghchi promueve una estructura de seguridad del Golfo que incluya a Irán y estados vecinos; el vídeo no acredita aceptación.","Política","sin_contrastar","extraccion_textual","¿Qué gobiernos aceptan, rechazan o condicionan la propuesta?",680,753,"22:24"],
 ["dolar","La tendencia global del dólar no está cuantificada en la entrevista","Al preguntarle por la cuota de ventas de petróleo en dólares, Araghchi admite no disponer de cifra.","Economía","indeterminada","extraccion_textual","¿Qué series comparables de facturación y liquidación existen?",1085,1120,"35:53"],
 ["protestas","Las víctimas de las protestas requieren categorías y fuentes independientes","El ministro cita unas 3.117 muertes y culpa a agentes extranjeros; organizaciones externas informan cifras mayores y la responsabilidad se investiga.","Derecho","indeterminada","contraste_editorial","¿Quiénes figuran como víctimas, en qué periodo y con qué prueba de autoría?",1186,1280,"39:23"]
];
const nodes=specs.map(r=>{const [key,label,statement,domain,status,origin,inquiry,start,end,time]=r;return {id:"idea-f97-"+key,title:label,statement,kind:status==="criterio"?"metodo":"tesis",domain,status,origin,source:{sourceId:"F97",title,author:"Tucker Carlson y Abbas Araghchi",location:time,exactQuote:false},inquiry,evidence:[ev(start,end,time,statement)]};});
const relations=[
 ["garantias","mou","requisito_probatorio","La propuesta futura no se identifica automáticamente con el memorando anterior."],
 ["mou","libano","relaciona","El documento difundido menciona Líbano, pero intervienen partes no firmantes."],
 ["intencion","protestas","requisito_probatorio","Las acusaciones de injerencia y responsabilidad requieren evidencia externa."],
 ["sanciones","garantias","relaciona","Las sanciones aparecen como una condición del acuerdo propuesto."],
 ["nuclear","mou","relaciona","La verificación nuclear figura entre los asuntos a negociar."],
 ["golfo","libano","relaciona","Ambas propuestas buscan un arreglo de seguridad regional, con actores distintos."],
 ["dolar","sanciones","requisito_probatorio","La adaptación a sanciones no mide por sí sola el papel internacional del dólar."]
];
const byKey=new Map(specs.map(r=>[r[0],r]));
const edges=relations.map((r,i)=>{const [a,b,kind,reason]=r,ra=byKey.get(a),rb=byKey.get(b);return {id:"r-f97-"+String(i+1).padStart(3,"0"),from:"idea-f97-"+a,to:"idea-f97-"+b,kind,note:reason,evidence:[ev(ra[7],ra[8],ra[9],reason),ev(rb[7],rb[8],rb[9],reason)]};});
const ids=new Set(graph.nodes.map(n=>n.id));
if(nodes.some(n=>ids.has(n.id)))throw Error("F97: ID duplicado");
graph.nodes.push(...nodes);graph.edges.push(...edges);
graph.sourceProgress=graph.sourceProgress||{};
graph.sourceProgress.F97={version:1,source:"IDEA_LAB_DRIVE_CANONICAL",hashBasis:"texto_UTF8_devuelto_por_Drive",sha256:hash,unit:"caption_segments",totalUnits:1296,readbackVerified:true,lastRead:"2026-12-15",batches:[
 {start:0,end:160,sha256:"28bde8b77abea267e827c0be1e7acada521eda90c154fb8010d32180d4538559",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Condiciones de acuerdo y Ormuz."},
 {start:160,end:320,sha256:"8137ef1e459fb7f863ef65664b5183cdd64009680d7931ae3442e66b5b8e284e",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Responsabilidad atribuida, sanciones y Vance."},
 {start:320,end:480,sha256:"41f31e890ab8ad393c07400b6cf22dd70a06306a53bb85e8ee5ed9a8697556c5",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"JCPOA y programa nuclear."},
 {start:480,end:640,sha256:"f9cf1bc936f8587bc11843c59e1674b9148afa07002f60a3d24749f23e17993a",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Fatwa, Netanyahu y Líbano."},
 {start:640,end:800,sha256:"4141804eef5f0773f84eb167d38b017cd9436b71cc9bead3386baff2a17f8351",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Seguridad del Golfo y asesinatos."},
 {start:800,end:960,sha256:"11024dae552b039e9071dc314c4327427b90788b37b1efcd1dd4917ff0456923",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Incidente F-16, escalada y diplomacia."},
 {start:960,end:1120,sha256:"61cbf363c3052f24bffb3519257656da7a74c3c92de23c04ce4cbd4ef372888f",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Witkoff, TNP y dólar."},
 {start:1120,end:1280,sha256:"d8f1c8bb6b4b613e0b6ab6e4f00d1a87db0db81ab04e1aad342a89d06393099a",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Protestas, víctimas y acusación de injerencia."},
 {start:1280,end:1296,sha256:"468054c7cab3672ede9ae667a01ec8dd577de3b340f2e1e916e62596fb2a738b",readAt:"2026-12-15",method:"Lectura directa de Drive; líneas RAW unidas por LF sin salto final; sin cotejo de audio.",findings:"Cierre de la entrevista."}
]};
})();
