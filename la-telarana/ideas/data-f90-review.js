/* F90: primera parte de 1984, lectura canónica de ficción. */
(function(){
"use strict";
const graph=window.IDEALAB_IDEAS_GRAPH;
if(!graph||!Array.isArray(graph.nodes)||!Array.isArray(graph.edges))throw Error("F90: falta grafo base");
const sourceId="libro-1984",title="1984",author="George Orwell";
const hash="ec796b333eae6aa2e3559f0b2f8b5f43d5a4981932b598cec400c67110c2f2a7";
function ev(a,b,description){return {sourceId,anchor:"Caracteres "+a+"–"+(b-1),characterRange:[a,b],archiveSha256:hash,readAt:"2026-12-15",role:"interpretacion_literaria",description,verifiedFromCanonical:true,speaker:"Narrador y personajes de la novela"};}
const specs=[
 ["vigilancia","Vigilancia y autocensura","La telepantalla y la Policía del Pensamiento condicionan los gestos de Winston. La novela permite estudiar el mecanismo como ficción, no estimar su frecuencia real.","Política","¿Qué estudios empíricos miden cambios de conducta ante vigilancia?",2050,37206],
 ["familia","Vigilancia trasladada al hogar","Los hijos de Parsons actúan como observadores entusiastas del Partido. Su escena muestra una forma narrativa de control familiar.","Psicología y cultura","¿Qué instituciones reales han usado denuncias intrafamiliares y con qué alcance?",37206,54583],
 ["archivo","Fabricación de registros y biografías","Winston corrige documentos y crea a Ogilvy. La escena distingue un registro conservado de una realidad comprobada dentro de la ficción.","Método","¿Qué controles independientes permiten detectar alteraciones del archivo?",71407,93353],
 ["lengua","La reducción deliberada del vocabulario","Syme afirma que la nuevalengua reduce posibilidades de pensamiento. Es una tesis de un personaje, no una ley lingüística demostrada.","Lenguaje y poder","¿Qué evidencia empírica delimita la relación entre vocabulario y pensamiento?",93353,124023],
 ["intimidad","Intimidad regulada por una institución","Winston recuerda normas de matrimonio y sexualidad del Partido; su valoración de Katharine es subjetiva y no define a otras mujeres.","Psicología y cultura","¿Cómo separar normas documentadas, conducta real y perspectiva del narrador?",124023,135034],
 ["proles","La esperanza política depositada en una mayoría","Winston imagina una rebelión prole y observa que la energía colectiva se dispersa en urgencias cotidianas. La posibilidad de rebelión queda abierta.","Política","¿Qué condiciones permiten coordinación política de mayorías dispersas?",135034,145000],
 ["fotografia","Prueba material frente a confesión oficial","Winston recuerda una fotografía incompatible con las confesiones de tres acusados, pero la destruyó. El contraste documental ocurre dentro del relato.","Método","¿Cómo conservar procedencia e integridad de una prueba frente a documentos oficiales contradictorios?",147000,159879],
 ["memoria","Límites de la memoria oral para comparar épocas","El anciano aporta recuerdos concretos, pero no puede responder si antes de la Revolución se vivía mejor. La escena no invalida todo testimonio oral.","Historia","¿Qué series, archivos y entrevistas complementan comparaciones históricas?",169000,187000],
 ["sospecha","Una sospecha del protagonista no acredita vigilancia","Winston interpreta la presencia de Julia junto a la tienda como espionaje. Es una inferencia suya, no una revelación de la escena.","Método","¿Qué observaciones independientes permitirían confirmar o descartar la sospecha?",196000,204352]
];
const nodes=specs.map(r=>{const [key,label,statement,domain,inquiry,a,b]=r;return {id:"idea-f90-"+key,title:label,statement,kind:"concepto",domain,status:"marco_analitico",origin:"desglose_editorial",source:{sourceId,title,author,location:"Primera parte · caracteres "+a+"–"+(b-1),exactQuote:false},inquiry,evidence:[ev(a,b,statement)],ontology:"literary_interpretation"};});
const pairs=[
 ["vigilancia","familia","ejemplo","La escena familiar amplía la vigilancia a la vida doméstica."],
 ["archivo","fotografia","objecion","La fotografía recordada contradice una confesión incorporada al archivo oficial."],
 ["archivo","memoria","relaciona","Ambas escenas preguntan cómo reconstruir un pasado cuando faltan registros fiables."],
 ["vigilancia","sospecha","requisito_probatorio","El entorno vigilado explica el temor, pero no verifica cada sospecha."],
 ["lengua","archivo","relaciona","El lenguaje y el registro son dos instrumentos narrativos distintos de control de significado."]
];
const byKey=new Map(specs.map(r=>[r[0],r]));
const edges=pairs.map((r,i)=>{const [a,b,kind,note]=r,x=byKey.get(a),y=byKey.get(b);return {id:"r-f90-"+String(i+1).padStart(3,"0"),from:"idea-f90-"+a,to:"idea-f90-"+b,kind,note,evidence:[ev(x[5],x[6],note),ev(y[5],y[6],note)]};});
const ids=new Set(graph.nodes.map(n=>n.id));
if(nodes.some(n=>ids.has(n.id)))throw Error("F90: ID duplicado");
graph.nodes.push(...nodes);graph.edges.push(...edges);
})();
