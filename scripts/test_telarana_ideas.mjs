/* Integridad y separación editorial de los dos grafos de La Telaraña. */
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const home = fs.readFileSync("la-telarana/index.html","utf8");
const ideas = fs.readFileSync("la-telarana/ideas/index.html","utf8");
const dataset = fs.readFileSync("la-telarana/ideas/data.js","utf8");
const pages = fs.readFileSync(".github/workflows/pages.yml","utf8");

assert(home.includes('id="telarana-redes"'),"Selector principal ausente");
assert(home.includes("Telaraña de entidades") && home.includes("Telaraña de ideas"),"Se esperan dos bloques independientes");
assert(home.includes('href="./ideas/"'),"Falta enlace de entidades a ideas");
assert(ideas.includes('href="../"') && ideas.includes("Telaraña de entidades"),"Debe poderse volver a entidades");
assert(ideas.includes('aria-current="page"') && ideas.includes("Telaraña de ideas"),"Señalización de sección actual ausente");
assert(!ideas.includes("one-note-seed.js")&&!ideas.includes("graph-3d.js"),"La red de ideas no debe cargar el grafo de entidades");
assert(ideas.includes('src="./data.js'),"La vista de ideas debe cargar su propio modelo");
assert(ideas.includes("no hallazgos corroborados en las fuentes F01–F82"),"Advertencia epistemológica visible requerida");
assert(ideas.includes('id="idea-graph"')&&ideas.includes('id="inspector"')&&ideas.includes('id="idea-list"'),"Faltan interacciones del mapa");
assert(ideas.includes('id="search"')&&ideas.includes('id="kind"')&&ideas.includes('id="focus"'),"Faltan controles");

const scripts = [...ideas.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length,1,"El motor independiente debe tener un único script interno");
new vm.Script(scripts[0][1],{filename:"la-telarana/ideas/index.html"});
const context={window:{}};
vm.runInNewContext(dataset,context,{timeout:3000});
const graph=context.window.IDEALAB_IDEAS_GRAPH;
assert.equal(graph.schemaVersion,1);
assert(graph.nodes.length>=1&&graph.edges.length>=1);
const nodeIDs=graph.nodes.map(n=>n.id),edgeIDs=graph.edges.map(e=>e.id);
assert.equal(new Set(nodeIDs).size,nodeIDs.length,"Ideas duplicadas");
assert.equal(new Set(edgeIDs).size,edgeIDs.length,"Relaciones duplicadas");
const ids=new Set(nodeIDs);
const kinds=new Set(["tesis","mecanismo","concepto","objecion","metodo"]);
const statuses=new Set(["sin_contrastar","marco_analitico","pregunta","criterio","contrastada","refutada","indeterminada"]);
for(const node of graph.nodes){
 assert(kinds.has(node.kind),"Tipo de idea no reconocido: "+node.id);
 assert(statuses.has(node.status),"Estado no reconocido: "+node.id);
 assert(node.title&&node.statement&&node.origin&&node.inquiry,"Ficha incompleta: "+node.id);
 assert(Array.isArray(node.evidence),"Evidencias no especificadas: "+node.id);
 if(node.origin==="nota_de_lectura"){
  assert(node.source&&node.source.label,"Nota de lectura sin indicación de procedencia: "+node.id);
 }
 for(const citation of node.evidence){
  assert(/^F\d{2,}$/.test(citation.sourceId),"Fuente Fxx ausente o inválida: "+node.id);
  assert(citation.anchor&&citation.verifiedFromCanonical===true,"La evidencia Fxx requiere pasaje localizado y lectura canónica verificada");
 }
}
for(const edge of graph.edges){
 assert(ids.has(edge.from)&&ids.has(edge.to)&&edge.from!==edge.to,"Extremos de enlace inválidos: "+edge.id);
 assert(edge.kind&&edge.note&&Array.isArray(edge.evidence),"Falta justificación/estatus de enlace: "+edge.id);
 for(const citation of edge.evidence){
  assert(/^F\d{2,}$/.test(citation.sourceId)&&citation.anchor&&citation.verifiedFromCanonical===true,
   "Relación con evidencia Fxx sin comprobación original: "+edge.id);
 }
}
assert(graph.nodes.some(n=>n.id==="idea-0001"&&n.status==="sin_contrastar"),"La tesis política inicial no puede presentarse como demostrada");
assert(graph.nodes.some(n=>n.kind==="objecion"),"El grafo debe permitir objeciones");
assert(graph.edges.some(e=>e.kind==="cuestiona"),"El grafo debe modelar contradicción o crítica");
assert(!/docs\.google\.com\/document|drive\.google\.com\/drive\/folders|transcripci[oó]n literal completa/i.test(dataset),
 "No publicar identificadores privados de Drive ni transcripciones completas");
assert(pages.includes("cp la-telarana/ideas/index.html la-telarana/ideas/data.js dist/la-telarana/ideas/"),
 "La publicación de Pages usa lista blanca y debe incluir la nueva sección");
assert(pages.includes("test -s dist/la-telarana/ideas/index.html"),
 "La publicación debe exigir la presencia de la página");
console.log("OK: 2 grafos independientes, "+graph.nodes.length+" ideas, "+graph.edges.length+" relaciones; sin evidencia inventada y distribución autorizada.");
