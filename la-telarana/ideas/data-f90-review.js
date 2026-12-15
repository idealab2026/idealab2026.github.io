/* F90: parte 1 y parte 2 hasta capítulo 9; lectura canónica de ficción. */
(function(){
"use strict";
const graph=window.IDEALAB_IDEAS_GRAPH;
if(!graph||!Array.isArray(graph.nodes)||!Array.isArray(graph.edges))throw Error("F90: falta grafo base");
const sourceId="libro-1984",title="1984",author="George Orwell";
const hash="ec796b333eae6aa2e3559f0b2f8b5f43d5a4981932b598cec400c67110c2f2a7";
const book=(window.IdeaLabBibliography||[]).find(item=>item.id===sourceId);
if(!book||book.canonicalDriveReview?.sha256!==hash||book.canonicalDriveReview.batches.at(-1).end!==434484)throw Error("F90: revisión canónica desincronizada");
graph.sourceProgress[sourceId]=book.canonicalDriveReview;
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
 ["sospecha","Una sospecha del protagonista no acredita vigilancia","Winston interpreta la presencia de Julia junto a la tienda como espionaje. Es una inferencia suya, no una revelación de la escena.","Método","¿Qué observaciones independientes permitirían confirmar o descartar la sospecha?",196000,204352],
 ["mensaje","Comunicación clandestina bajo vigilancia","Julia entrega una nota de amor a Winston y ambos deben concertar sus encuentros entre telepantallas y multitudes. La organización clandestina que imagina Winston no queda probada por la nota.","Psicología y cultura","¿Cómo modifica la vigilancia las formas de comunicación privada?",209607,211000],
 ["camuflaje","Ortodoxia pública y disidencia privada","Julia explica que su participación visible en la Liga Juvenil Antisexo protege su conducta contraria al Partido. Es una estrategia de personaje dentro de la ficción.","Psicología y cultura","¿Qué fuentes permitirían estudiar el fingimiento público bajo coerción real?",236598,238000],
 ["ficcion-industrial","Producción mecanizada de relatos","Julia describe la fabricación de novelas en el Departamento de Ficción y la subsección Pornosec. El proceso pertenece al mundo narrativo de Orwell.","Lenguaje y poder","¿Qué diferencia hay entre el proceso ficticio y sistemas reales de producción cultural?",253415,255600],
 ["rebelion-privada","Supervivencia clandestina frente a rebelión organizada","Julia descarta una organización que derrote al Partido y prefiere infringir reglas pequeñas mientras sobrevive. Winston mantiene una expectativa política distinta.","Política","¿Qué distingue resistencia cotidiana, oposición organizada y expectativa de cambio?",257099,258000],
 ["cuarto","La intimidad como refugio aparente","El cuarto de Charrington parece libre de telepantalla y ofrece privacidad a la pareja. Winston reconoce el riesgo; la escena no prueba que el lugar sea seguro.","Psicología y cultura","¿Qué indicios permitirían distinguir privacidad percibida de privacidad efectiva?",266843,270500],
 ["privilegio","Desigualdad de consumo en el universo narrativo","Julia lleva café, azúcar y otros bienes del Partido Interior, inaccesibles habitualmente para Winston. La escena muestra una jerarquía material ficticia.","Política","¿Qué documentos harían falta para contrastar desigualdad de consumo en un caso real?",275532,276500],
 ["syme-borrado","Borrado administrativo de una persona","Tras la desaparición de Syme, su nombre deja de figurar en un registro público del universo narrativo. El mecanismo vincula coerción y archivo, sin establecer su causa o destino concretos.","Método","¿Cómo detectar ausencias deliberadas en un archivo institucional?",287220,289000],
 ["bombas-hipotesis","Una hipótesis de personaje sobre la autoría de ataques","Julia sospecha que Oceanía puede lanzar bombas sobre su propia población. La novela registra su conjetura; el pasaje no verifica la autoría de los ataques.","Método","¿Qué evidencias independientes exigiría atribuir un ataque?",289000,293000],
 ["invitacion-obrien","Ambigüedad de una invitación privada","O'Brien ofrece a Winston la dirección de su apartamento mediante un diccionario. Winston ve una señal de conspiración, pero el gesto no demuestra la identidad ni las intenciones de O'Brien.","Método","¿Cómo distinguir conducta observada e intención inferida en un testimonio?",307198,312743],
 ["memoria-familiar","Culpa y memoria sin destino verificado","Winston recuerda haber quitado una ración de chocolate a su hermana. No sabe qué les ocurrió después a ella y a su madre; su culpa es una valoración personal.","Psicología y cultura","¿Cómo separar el recuerdo de un acto, la interpretación moral y un desenlace desconocido?",317500,322000],
 ["hermandad-declarada","Declaración de alianza sin corroboración","En su apartamento, O'Brien dice que existe la Hermandad y que participa en ella. La escena documenta la declaración de un personaje, no la realidad de la organización ni su lealtad.","Método","¿Qué haría falta para corroborar una fuente que dice pertenecer a una red clandestina?",333000,337000],
 ["enemigo-reasignado","Reasignación súbita del enemigo en la ficción","Durante la Semana del Odio, el orador cambia de Eurasia a Esteasia y el archivo se reescribe para borrar el giro. Es un episodio de la novela, no una guerra histórica.","Lenguaje y poder","¿Qué rastros independientes permiten reconstruir un cambio oficial borrado de los registros?",351000,359000],
 ["guerra-excedente","La guerra como mecanismo de consumo según el libro interno","El volumen atribuido a Goldstein sostiene que una guerra continua consume el excedente y conserva la jerarquía. Es una tesis de un texto dentro de la ficción, no una explicación empírica general acreditada.","Política","¿Qué datos permitirían probar una relación causal entre gasto bélico, consumo y desigualdad?",369000,377000],
 ["clases-ciclicas","Esquema cíclico de clases en el libro interno","El libro atribuido a Goldstein plantea un ciclo de clases alta, media y baja y una estrategia del Partido para detenerlo. La generalización sobre toda la historia es una tesis interna del relato.","Historia","¿Qué casos históricos desafían el modelo de tres clases y repetición invariable?",396947,405000],
 ["doblepiensa","Doblepiensa como disciplina descrita en el libro interno","El texto leído por Winston describe sostener ideas contradictorias y rehacer recuerdos para preservar la infalibilidad del Partido. El concepto organiza la ficción; su validez fuera de ella requiere estudio separado.","Psicología y cultura","¿Cómo diferenciar obediencia pública, creencia privada y reconstrucción del recuerdo en fuentes reales?",421000,429000],
 ["motivo-abierto","El texto interno deja abierto el motivo del poder","Winston llega al final de lo leído sin hallar la respuesta al porqué del dominio; Julia se duerme. No convertir la explicación sobre el mecanismo en prueba del motivo último.","Método","¿Cómo separar descripción de un mecanismo y atribución de intención?",431000,434484]
];
const nodes=specs.map(r=>{const [key,label,statement,domain,inquiry,a,b]=r;return {id:"idea-f90-"+key,title:label,statement,kind:"concepto",domain,status:"marco_analitico",origin:"desglose_editorial",source:{sourceId,title,author,location:"Caracteres "+a+"–"+(b-1),exactQuote:false},inquiry,evidence:[ev(a,b,statement)],ontology:"literary_interpretation"};});
const pairs=[
 ["vigilancia","familia","ejemplo","La escena familiar amplía la vigilancia a la vida doméstica."],
 ["archivo","fotografia","objecion","La fotografía recordada contradice una confesión incorporada al archivo oficial."],
 ["archivo","memoria","relaciona","Ambas escenas preguntan cómo reconstruir un pasado cuando faltan registros fiables."],
 ["vigilancia","sospecha","requisito_probatorio","El entorno vigilado explica el temor, pero no verifica cada sospecha."],
 ["lengua","archivo","relaciona","El lenguaje y el registro son dos instrumentos narrativos distintos de control de significado."],
 ["vigilancia","mensaje","condiciona","El entorno vigilado determina el modo de entregar y leer la nota."],
 ["sospecha","mensaje","objecion","La nota revela la motivación inmediata de Julia y debilita la sospecha inicial de espionaje, sin probar todas las condiciones futuras."],
 ["camuflaje","rebelion-privada","ejemplo","La apariencia ortodoxa permite a Julia sostener una resistencia privada."],
 ["ficcion-industrial","archivo","relaciona","La producción de relatos y la reescritura de registros son funciones distintas del aparato narrativo."],
 ["cuarto","vigilancia","tension","La ausencia visible de telepantalla no elimina por sí sola el riesgo de vigilancia."],
 ["privilegio","cuarto","ejemplo","Los bienes de élite aparecen en el espacio privado de la pareja como contraste material."],
 ["syme-borrado","archivo","ejemplo","La eliminación del nombre de Syme muestra un efecto concreto de intervención de registros."],
 ["bombas-hipotesis","sospecha","requisito_probatorio","Ambas inferencias exigen corroboración independiente antes de atribuir una intención o un autor."],
 ["invitacion-obrien","hermandad-declarada","desarrollo","La invitación conduce a una declaración posterior, cuya veracidad sigue sin verificarse."],
 ["memoria-familiar","memoria","relaciona","El recuerdo íntimo de Winston y el testimonio del anciano tienen límites distintos para reconstruir el pasado."],
 ["enemigo-reasignado","archivo","ejemplo","La reescritura inmediata tras el cambio de enemigo muestra el trabajo de Archivos en otra escala."],
 ["guerra-excedente","privilegio","relaciona","El libro interno atribuye una función a la escasez que Winston observa como diferencia de acceso a bienes."],
 ["clases-ciclicas","guerra-excedente","relaciona","Ambas tesis del libro interno buscan explicar la persistencia de jerarquías en el universo ficticio."],
 ["doblepiensa","enemigo-reasignado","ejemplo","El cambio del enemigo ilustra la disciplina de afirmar continuidad después de una rectificación."],
 ["motivo-abierto","clases-ciclicas","limite","La descripción del ciclo y de su interrupción no resuelve por sí sola el motivo del poder."]
];
const byKey=new Map(specs.map(r=>[r[0],r]));
const edges=pairs.map((r,i)=>{const [a,b,kind,note]=r,x=byKey.get(a),y=byKey.get(b);return {id:"r-f90-"+String(i+1).padStart(3,"0"),from:"idea-f90-"+a,to:"idea-f90-"+b,kind,note,evidence:[ev(x[5],x[6],note),ev(y[5],y[6],note)]};});
const ids=new Set(graph.nodes.map(n=>n.id));
if(nodes.some(n=>ids.has(n.id)))throw Error("F90: ID duplicado");
graph.nodes.push(...nodes);graph.edges.push(...edges);
})();
