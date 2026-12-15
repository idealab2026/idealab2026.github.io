/* F89: lectura canónica de los capítulos 1–5. Las anécdotas y cifras se atribuyen al autor. */
(function(){
"use strict";
const graph=window.IDEALAB_IDEAS_GRAPH;
if(!graph||!Array.isArray(graph.nodes)||!Array.isArray(graph.edges))throw Error("F89: falta grafo base");
const sourceId="libro-psicologia-dinero",title="La psicología del dinero",author="Morgan Housel";
const hash="536343c42199a53b24f8d244f12275d2c51a44e979424dc1bccb70f5e8ec2663";
const book=(window.IdeaLabBibliography||[]).find(item=>item.id===sourceId);
if(!book||book.canonicalDriveReview?.sha256!==hash||book.canonicalDriveReview.batches.at(-1).end!==90253)throw Error("F89: revisión canónica desincronizada");
graph.sourceProgress=graph.sourceProgress||{};
graph.sourceProgress[sourceId]=book.canonicalDriveReview;
function ev(a,b,description){return {sourceId,anchor:"Caracteres "+a+"–"+(b-1),characterRange:[a,b],archiveSha256:hash,readAt:"2026-12-15",role:"interpretacion_atribuida",description,verifiedFromCanonical:true,speaker:"Morgan Housel; edición española con errores de OCR"};}
const specs=[
 ["experiencia","La experiencia personal condiciona las creencias financieras","Housel sostiene que personas de épocas y entornos distintos aprenden reglas financieras diferentes; eso ayuda a explicar decisiones que desde fuera parecen irracionales.","Psicología y cultura","¿Qué parte de la diferencia se debe a experiencia y cuál a circunstancias actuales?",2050,5375],
 ["estudio","La referencia empírica requiere examinar el estudio original","El libro atribuye a Malmendier y Nagel una relación entre experiencias económicas formativas y decisiones posteriores; aquí consta la cita del autor, no una réplica del estudio.","Método","¿Qué variables, cohortes y límites describe el trabajo original?",5375,6926],
 ["loteria","El motivo atribuido a los compradores de lotería es una hipótesis","Housel interpreta ciertas compras de lotería como pago por imaginar una vida distinta; el capítulo no presenta entrevistas que establezcan esa motivación para cada comprador.","Método","¿Qué evidencia directa existe sobre los motivos de compra?",13606,17500],
 ["novedad","Las herramientas financieras modernas tienen una historia corta","El autor recuerda que cuentas de jubilación y hábitos de inversión actuales se desarrollaron hace relativamente poco; sus fechas concretas requieren cotejo documental.","Historia","¿Cuándo se adoptó cada instrumento en el país al que se refiere?",18800,21913],
 ["suerte-riesgo","Suerte y riesgo complican la atribución de resultados","Housel contrapone la oportunidad de Gates en Lakeside con el fallecimiento de Kent Evans para ilustrar contingencias distintas del esfuerzo individual.","Método","¿Qué resultados se pueden atribuir causalmente a habilidad, contexto o azar?",21913,30000],
 ["resultado-decision","Un resultado no califica por sí solo una decisión","La misma decisión puede acabar bien o mal según factores fuera de control; juzgarla solo por el resultado confunde proceso y desenlace.","Método","¿Qué información estaba disponible cuando se decidió?",30000,35500],
 ["extremos","Los casos extremos son modelos de aprendizaje frágiles","El capítulo advierte que multimillonarios y fracasos llamativos pueden depender de circunstancias poco repetibles; propone buscar patrones más generales.","Método","¿Qué patrón aparece en casos comparables y no solo en titulares?",35500,43091],
 ["suficiente","Definir un umbral de suficiente limita la meta móvil","Housel usa historias de grandes fortunas para argumentar que perseguir siempre más puede elevar el riesgo sin aumentar la satisfacción; la motivación de cada persona no está probada por la anécdota.","Psicología y cultura","¿Cómo se definen necesidades, aspiraciones y riesgos aceptables?",43091,53500],
 ["comparacion","La comparación social carece de techo estable","Los ejemplos encadenados de salarios y patrimonios muestran que siempre existe un grupo más rico con el que compararse; es una ilustración, no una medida universal de bienestar.","Psicología y cultura","¿Qué referencias sociales afectan realmente a distintas personas?",53500,56975],
 ["compuesto","El tiempo cambia el efecto del crecimiento acumulativo","Housel atribuye gran parte de la fortuna de Buffett a la duración de su inversión; las cifras concretas corresponden al periodo en que escribió el libro.","Finanzas","¿Cómo cambia el resultado al variar plazo, rentabilidad y aportaciones?",57018,66100],
 ["analogias","Las analogías no sustituyen la prueba financiera","El capítulo recurre a glaciaciones y almacenamiento digital para explicar crecimiento acumulativo; esos ejemplos ayudan a comprender la forma del proceso, no verifican rentabilidades de una inversión.","Método","¿Qué series financieras permiten comprobar la hipótesis específica?",58500,69100],
 ["sostenibilidad","Una rentabilidad sostenible puede superar una excepcional breve","La tesis del capítulo favorece resultados repetibles durante largo tiempo frente a rendimientos altos imposibles de mantener; se trata de un criterio general, no de consejo para una operación concreta.","Finanzas","¿Qué riesgos y costes impiden sostener una rentabilidad?",69100,70799],
 ["conservar","Hacer riqueza y conservarla exigen decisiones distintas","A partir de Livermore y otros casos narrados, el autor distingue asumir riesgos iniciales de evitar una pérdida irreversible después.","Finanzas","¿Qué exposición puede tolerarse sin impedir la continuidad?",70799,78000],
 ["supervivencia","La continuidad permite que opere la acumulación","Housel vincula la persistencia de Buffett a decisiones que evitaron liquidaciones forzadas; la descripción de Guerin procede de un testimonio referido por el autor.","Finanzas","¿Qué capital, liquidez y horizonte preservan la capacidad de continuar?",78000,84500],
 ["margen","El margen de error protege planes sometidos a incertidumbre","El capítulo propone reservas y flexibilidad para que el plan siga siendo viable cuando los hechos difieran de la previsión; no garantiza ningún resultado.","Finanzas","¿Qué desviaciones concretas tolera el plan?",84500,88000],
 ["plazos","Optimismo a largo plazo y cautela inmediata pueden coexistir","Housel presenta crecimiento histórico junto a crisis y pérdidas; sus series y cifras se dejan como afirmaciones fechadas del libro hasta el contraste de la auditoría.","Método","¿Qué periodos y medidas sostienen cada comparación histórica?",88000,90253]
];
const nodes=specs.map(r=>{const [key,label,statement,domain,inquiry,a,b]=r;return {id:"idea-f89-"+key,title:label,statement,kind:"concepto",domain,status:"marco_analitico",origin:"desglose_editorial",source:{sourceId,title,author,location:"Caracteres "+a+"–"+(b-1),exactQuote:false},inquiry,evidence:[ev(a,b,statement)]};});
const pairs=[
 ["experiencia","estudio","requisito_probatorio","El estudio citado sería una fuente empírica para delimitar la tesis del autor."],
 ["experiencia","loteria","ejemplo","La interpretación de la lotería ilustra una decisión vista desde experiencias distintas."],
 ["suerte-riesgo","resultado-decision","relaciona","Ambas ideas separan la calidad de una decisión del resultado observado."],
 ["resultado-decision","extremos","desarrollo","Los casos extremos amplifican el error de juzgar procesos solo por resultados."],
 ["suficiente","comparacion","relaciona","La comparación constante desplaza el umbral que el autor propone fijar."],
 ["compuesto","sostenibilidad","condiciona","El efecto acumulado depende de poder mantener el proceso en el tiempo."],
 ["analogias","compuesto","limite","La analogía explica la forma del crecimiento sin probar las cifras de fortuna."],
 ["conservar","supervivencia","desarrollo","Conservar capacidad de invertir exige sobrevivir a pérdidas y obligaciones."],
 ["supervivencia","margen","condiciona","El margen de error reduce la probabilidad de liquidación forzada."],
 ["margen","plazos","relaciona","La cautela ante riesgos cercanos permite sostener un horizonte más largo."]
];
const byKey=new Map(specs.map(r=>[r[0],r]));
const edges=pairs.map((r,i)=>{const [a,b,kind,note]=r,x=byKey.get(a),y=byKey.get(b);return {id:"r-f89-"+String(i+1).padStart(3,"0"),from:"idea-f89-"+a,to:"idea-f89-"+b,kind,note,evidence:[ev(x[5],x[6],note),ev(y[5],y[6],note)]};});
const ids=new Set(graph.nodes.map(n=>n.id));
if(nodes.some(n=>ids.has(n.id)))throw Error("F89: ID duplicado");
graph.nodes.push(...nodes);graph.edges.push(...edges);
})();
