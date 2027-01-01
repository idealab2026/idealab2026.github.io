import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import fs from "node:fs";
import vm from "node:vm";
import {loadTelaranaGraph} from "./load-telarana-graph.mjs";

const {nodes, edges, entries, aliases, tracker, window, html} = loadTelaranaGraph();
{
 const book=window.IdeaLabBibliography.find(b=>b.order===91);
 const entry=entries.find(x=>x.id===book.id);
 const chapter=book.entityGraph.nodes.filter(n=>n.chapterReferences?.some(ref=>ref.chapter===3));
 const scoped=tracker.filter(nodes,edges,new Set([book.id]));
 assert.equal(chapter.length,182,"F91 · identidades citadas en el capítulo 3");
 assert.equal(new Set(chapter.map(n=>aliases[n.id]||n.id)).size,182,"Evitar duplicación por alias");
 assert.equal(new Set(entry.chapterEntities).size,182);
 assert(entry.entities.includes("Agenda 2030")&&!entry.entities.includes(book.title));
 assert(entry.chapterEntities.includes("Rebelión en la granja")&&!entry.chapterEntities.includes("Agenda 2030"));
 assert.equal(aliases[book.id+"-c03-mediterraneo"],"libro-conde-montecristo-mediterraneo");
 const refs=chapter.flatMap(n=>n.chapterReferences.filter(r=>r.chapter===3)),hash=book.canonicalDriveReview.sha256;
 assert.equal(refs.length,336);
 assert(refs.every(r=>r.archiveSha256===hash&&r.characterRange[0]>=106367&&r.characterRange[0]<r.characterRange[1]&&r.characterRange[1]<=153219));
 for(const item of chapter){
  const node=scoped.nodes.find(n=>n.id===(aliases[item.id]||item.id));
  assert(entry.chapterEntities.includes(node.name)&&entry.entities.includes(node.name),node.name);
  const notes=node.podcastNotes.filter(note=>note.episodeId===book.id);
  assert.equal(notes.length,item.chapterReferences.length,"Conservar cada pasaje de "+node.name);
  assert(notes.every(n=>n.timeSec===null&&n.status==="mencion_en_obra"));
 }
 for(const [number,count,mentions,links] of [[4,223,731,70],[5,167,389,75],[6,29,104,6]]){
  const review=book.canonicalDriveReview.appendices["capitulo-"+number];
  const references=book.entities.flatMap(n=>n.chapterReferences||[]).filter(r=>r.chapter===number);
  const pairs=book.relationships.flatMap(r=>[r,...r.chapterReferences||[]]).filter(r=>r.chapter===number);
  assert.equal(pairs.length,links);
  assert.equal(references.length,mentions);
  assert.equal(new Set(entry.chapterEntitiesByNumber[number]).size,count);
  assert.equal(book.progress.sections[number-1].percent,100);
  assert.equal(review.batches.at(-1).end,review.totalUnits);
  assert([...references,...pairs].every(r=>r.archiveSha256===review.sha256&&r.characterRange[0]>=0&&r.characterRange[0]<r.characterRange[1]&&r.characterRange[1]<=review.totalUnits&&r.claimStatus==="mencion_en_obra"));
 }
 const links=book.relationships.filter(r=>r.chapter3Range);
 assert.equal(links.length,49,"F91 · relaciones entre entidades distintas de la obra");
 assert(links.every(r=>r.claimStatus==="mencion_en_obra"&&r.chapter3Range[0]>=106367&&r.chapter3Range[1]<=153219));
 assert.equal(scoped.nodes.length,book.entityGraph.nodes.length);
 assert.equal(scoped.edges.length,book.entityGraph.edges.length);
}
const monte=window.IdeaLabBibliography.find(b=>b.slug==="conde-montecristo");
assert.equal(monte.progress.sections[0].percent,100,"F83 capítulo 1 de entidades completo");
assert.equal(monte.progress.sections[1].percent,100,"F83 capítulo 2 de entidades completo");
assert.equal(monte.progress.sections[2].percent,100,"F83 capítulo 3 de entidades completo");
for(let i=3;i<38;i++)assert.equal(monte.progress.sections[i].percent,100,"F83 capítulo "+(i+1)+" de entidades completo");
for(let i=38;i<100;i++)assert.equal(monte.progress.sections[i].percent,100,"F83 capítulo "+(i+1)+" de entidades completo");
assert.equal(monte.progress.sections.length,100,"F83 · límite del archivo disponible");
assert(monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-identidad-simbad"&&n.ontology==="fiction"),"Alias de Edmond identificado como ficción");
assert(monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-luigi-vampa"&&n.ontology==="fiction"),"Vampa sigue siendo ficticio");
assert(monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-pharaon-restituido"),"La nave restituida se distingue de la original");
assert(monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-identidad-lord-wilmore"&&n.kind==="Identidad ficticia"));
assert(monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-padre-dantes"&&n.name==="Louis Dantès (padre de Edmond)"));
assert(monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-acta-defuncion-dantes"&&n.ontology==="fiction"));
assert(monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-cesion-credito-boville"));
assert(monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-caderousse"&&n.name==="Gaspard Caderousse"));
assert(monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-patron-jeune-amelie"&&n.name==="Patrón Baldi (Jeune-Amélie, novela)"));
assert(monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-jeune-amelie"&&n.name==="Jeune-Amélie (tartana de la novela)"));
assert(monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-muerte-faria"&&n.ontology==="fiction"));
assert(monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-abate-anonimo"&&n.name==="Abate Faria (personaje de El conde de Montecristo)"&&n.ontology==="fiction"));
assert(monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-jose-custodio-faria"&&n.ontology==="real_reference"));
assert(monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-testamento-fragmento-spada")&&monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-testamento-reconstruido-spada"));
assert(monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-peticion-morrel"&&n.ontology==="fiction"),"Distinguir petición narrativa y documento histórico");
assert(monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-muerte-quesnel"&&n.kind==="Acontecimiento ficticio"));
assert(monte.entityGraph.nodes.find(n=>n.id==="libro-conde-montecristo-villefort").chapterReferences.some(r=>r.chapter===13));
assert(nodes.some(n=>n.id==="libro-conde-montecristo-villefort"&&n.name==="Gérard de Villefort"));
assert(monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-denuncia-dantes")&&monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-carta-elba-noirtier"),"Separar denuncia de carta");
assert(monte.entityGraph.nodes.some(n=>n.id==="libro-conde-montecristo-abate-anonimo"&&n.kind==="Personaje ficticio"));
assert(nodes.some(n=>n.id==="libro-conde-montecristo-caderousse"&&n.kind==="Personaje ficticio"));
assert(nodes.some(n=>n.id==="libro-conde-montecristo-primo-mercedes"&&n.kind==="Personaje ficticio"&&n.name==="Fernand (conde de Morcerf)"),"Resolver identidad de Fernand sin duplicar");
assert.equal(monte.entityGraph.nodes.filter(n=>n.name==="Fernand (conde de Morcerf)").length,1);
assert(nodes.some(n=>n.id==="libro-conde-montecristo-edmond-dantes"&&n.kind==="Personaje ficticio"),"Identidad ficticia de Dantès");
assert(edges.some(e=>e.claimStatus==="relacion_narrativa"&&e.a==="libro-conde-montecristo-edmond-dantes"),"Vínculo narrativo F83 visible");
assert(monte.entityGraph.edges.filter(e=>e.type.startsWith("Ficción ·")).every(e=>e.claimStatus!=="hecho_verificado_independiente"),"No confundir ficción con evidencia histórica");
const graph = window.IdeaLabGraph3D;
const reviews = window.IDEA_TELARANA_THEME_REVIEW;
const canonicals = new Set(nodes.map(node => node.id));
const topics = new Set(graph.topics.map(topic => topic.id));
assert.equal(canonicals.size, nodes.length, "IDs canónicos duplicados");
assert.ok(Object.keys(reviews).length > 0, "Falta el registro editorial");
assert.equal(new Set(graph.topics.map(topic => topic.label)).size, topics.size, "Etiquetas temáticas duplicadas");
const globalCriteria = new Set(["diplomacia", "cooperacion", "fuente_geopolitica"]);
const generalCriteria = new Set([
 "actividad", "contexto_documentado", "contexto_historico", "contexto_insuficiente",
 "contexto_regional", "disciplina", "documentacion_espanola", "ficcion", "identidad",
 "identidad_pendiente", "instituciones_civiles", "instituciones_eclesiasticas",
 "obra_fuente", "publicacion", ...globalCriteria
]);
for (const [id, entry] of Object.entries(reviews)) {
 assert(canonicals.has(id) || canonicals.has(aliases[id]), "Revisión huérfana: "+id);
 assert(Array.isArray(entry) && entry.length === 2, "Formato de revisión inválido: "+id);
 const [topic, reason] = entry;
 assert(topics.has(topic) && typeof reason === "string" && generalCriteria.has(reason.split(": ")[0]),
        "Tema o criterio inválido: "+id);
 if (topic === "global")
  assert(globalCriteria.has(reason.split(": ")[0]), "Asignación global sin un criterio geopolítico: "+id);
 if (topic === "pendiente")
  assert(["contexto_insuficiente", "identidad_pendiente"].includes(reason.split(": ")[0]),
         "Debe explicarse la incertidumbre: "+id);
}
const conflicts = graph.setEntityAliases(Object.entries(aliases));
assert.equal(conflicts.length, 0, "Temas explícitos incompatibles tras fusionar alias: "+JSON.stringify(conflicts));
const aliasesReviewed = new Map(Object.entries(aliases)
 .filter(([alias]) => Object.hasOwn(reviews, alias))
 .map(([alias, id]) => [id, reviews[alias]]));
for (const node of nodes) {
 const review = Object.hasOwn(reviews,node.id) ? reviews[node.id] : aliasesReviewed.get(node.id);
 assert(review,"Entidad nueva sin revisar: "+node.id);
 assert.equal(graph.classifyTopic(node),review[0],"Se perdió el tema revisado: "+node.id);
}
// Nombres normalizados equivalentes se auditan sin fusionar ni modificar sus registros.
const byName = new Map();
for (const node of nodes) {
 const key = node.name.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
 const topic = graph.classifyTopic(node);
 if (byName.has(key)) assert.equal(topic,byName.get(key),"Identidad repetida con temas distintos: "+node.name);
 byName.set(key,topic);
}
assert.equal(graph.classifyTopic({name:"Perfil sin identificar",topic3d:"global",note:"espionaje"}),"pendiente");
assert.equal(graph.classifyTopic({name:"Ejemplo de corte medieval",topic3d:"global"}),"historia");
assert.equal(graph.classifyTopic({name:"Tratado internacional de cooperación",topic3d:"global"}),"global");

for (const [id, expected] of [
 ["f76-almutaman","historia"], ["on-donald-trump","global"], ["f05-abalos","espana"],
 ["f75-nvidia","tecnologia"], ["libro-sapiens-homo-sapiens","ciencia"],
 ["libro-esto-no-existe-ana-orantes","sociedad"], ["libro-1984","cultura"],
 ["f29-elizabeth-lane","cultura"], ["vf150-juan-serrat","global"], ["rv145-poulin","espana"],
 ["vf150-manuel-llamas","espana"], ["vf150-robert-zasler","oriente"], ["ce26-cgpj","espana"],
 ["f17-margallo","global"], ["rv145-ana-palacio","global"], ["f61-ministerio-aleman","global"], ["on-x-twitter","tecnologia"], ["f82-x-twitter","tecnologia"]
]) {
 const node = nodes.find(item => item.id === id);
 assert(node,"Caso de referencia ausente: "+id);
 assert.equal(graph.classifyTopic({...node,topic3d:"global"}),expected);
}
// Mismo referente con denominaciones no idénticas. Las fichas y sus evidencias se mantienen.
for (const [a,b,topic] of [
 ["f30-2022-invasion","f75-ucrania","global"], ["ce26-mohammed-vi","f73-mohamed-vi","global"],
 ["f25-cfr","f75-cfr","global"], ["f25-trilateral","f75-trilateral","global"],
 ["f35-iaea","f72-oiea","global"], ["ce26-dgst","vf150-dgst-marruecos","inteligencia"],
 ["f76-ocde","libro-libertad-igualdad-ocde","global"], ["rv145-ceuta-2021","f76-ceuta-2021","global"]
]) {
 for (const id of [a,b]) assert.equal(reviews[id]?.[0],topic,"Referente desalineado: "+id);
}
const bios={window:{}};
vm.runInNewContext(fs.readFileSync("la-telarana/person-biographies.js","utf8"),bios);
for(const [id,domain] of [
 ["vf150-juan-serrat","www.lamoncloa.gob.es"], ["vf150-manuel-llamas","www.boe.es"],
 ["rv145-poulin","www.servimedia.es"], ["vf150-robert-zasler","www.jta.org"],
 ["f29-elizabeth-lane","tuckercarlson.com"]
]) {
 const bio=bios.window.IDEA_TELARANA_BIOGRAPHIES.curated[id];
 assert.equal(new URL(bio.source).hostname,domain);
 assert(graph.hasReviewedTopic(id));
}
assert(!graph.hasReviewedTopic("desconocido"));
assert.match(nodes.find(n=>n.id==="vf150-robert-zasler").name,/identidad sin confirmar/);
for (const id of ["vf150-edge-040","vf150-edge-084","vf150-edge-099","f29-elizabeth-guest"])
 assert.equal(edges.find(e=>e.id===id)?.confidence,"hipotesis","La identificación no verifica una alegación");
assert.equal(edges.find(e=>e.id==="vf150-edge-042")?.confidence,"indicio");
const rawAliases = Object.entries(aliases).filter(([alias,id])=>alias!==id);
const example = rawAliases.find(([alias,id])=>!Object.hasOwn(reviews,alias) && Object.hasOwn(reviews,id));
assert(example,"Falta un alias de prueba real");
const [exampleAlias,exampleId] = example;
const isolatedWindow = {IDEA_TELARANA_THEME_REVIEW:{
 [exampleAlias]: ["global","diplomacia"],
 [exampleId]: ["historia","identidad"],
 alternate: ["ciencia","disciplina"]
}};
vm.runInNewContext(fs.readFileSync("la-telarana/graph-3d.js","utf8"),{window:isolatedWindow});
const isolatedGraph = isolatedWindow.IdeaLabGraph3D;
const relationAliases = [[exampleAlias,exampleId],["alternate","incoming"],[exampleAlias,"incoming"]];
assert.equal(isolatedGraph.setEntityAliases(relationAliases).length,2,"Debe informar conflictos de los alias");
assert.equal(isolatedGraph.classifyTopic({id:exampleId,topic3d:"global"}),"historia","Gana el ID canónico");
assert.equal(isolatedGraph.classifyTopic({id:"incoming",topic3d:"global"}),"pendiente","Conflicto sin criterio canónico");
isolatedGraph.setEntityAliases([...relationAliases].reverse());
assert.equal(isolatedGraph.classifyTopic({id:exampleId}),"historia","La decisión no depende del orden de carga");
isolatedGraph.setEntityAliases([["alternate","new-canonical"]]);
assert.equal(isolatedGraph.classifyTopic({id:"new-canonical",topic3d:"global"}),"ciencia","Se conserva un tema explícito del alias");

const topicCounts = Object.fromEntries([...topics].map(id=>[id,0]));
for (const id of topics) {
 const subset = graph.filterByTopic(nodes,edges,id);
 const ids = new Set(subset.nodes.map(node=>node.id));
 assert(subset.edges.every(edge=>ids.has(edge.a) && ids.has(edge.b)),"Arista fuera del filtro");
 assert(subset.nodes.every(node=>graph.classifyTopic(node)===id),"Tema incongruente");
 topicCounts[id] = subset.nodes.length;
}
assert.equal(Object.values(topicCounts).reduce((a,b)=>a+b,0),nodes.length);
assert(html.includes('graph.topics.find(') && html.includes('engine.filterByTopic('),
       "El listado y el filtro temático deben usar el clasificador del grafo");

function anomalousGlobalBatch(assigned) {
 const global = assigned.filter(item => item?.[0] === "global");
 if (global.length < 12 || global.length / assigned.length < 0.8) return false;
 const explicitReasons = new Set(global.filter(([, reason])=>reason.includes(": "))
  .map(([, reason])=>reason.split(": ")[1].trim().toLowerCase()));
 return explicitReasons.size <= global.length / 2;
}
assert(anomalousGlobalBatch(Array.from({length:20},()=>["global","diplomacia"])));
assert(anomalousGlobalBatch(Array.from({length:20},()=>["global","diplomacia: Misma explicación copiada"])));
assert(!anomalousGlobalBatch(Array.from({length:20},(_,i)=>["global","diplomacia: Expediente específico de política exterior "+i])));
for (const entry of entries) {
 const visible = tracker.filter(nodes,edges,new Set([entry.id])).nodes;
 assert(!anomalousGlobalBatch(visible.map(node=>reviews[node.id] || aliasesReviewed.get(node.id))),
        "Concentración global sin justificación individual en "+entry.id);
}

const base = process.argv[2] || "";
if (/^[0-9a-f]{40}$/i.test(base) && !/^0+$/.test(base)) {
 const location = base+":la-telarana/entity-theme-review.js";
 const file = execFileSync("git",["ls-tree","--name-only",base,"la-telarana/entity-theme-review.js"],{encoding:"utf8"});
 if (file.trim()) {
  const prior = {window:{}};
  vm.runInNewContext(execFileSync("git",["show",location],{encoding:"utf8"}),prior);
  const old = prior.window.IDEA_TELARANA_THEME_REVIEW;
  for (const [id, [topic,reason]] of Object.entries(reviews)) {
   if (topic==="global" && (!Object.hasOwn(old,id) || old[id][0]!=="global"))
    assert(reason.split(": ")[1]?.length>=18,"Alta global sin justificación individual: "+id);
  }
 }
}
console.log("Temas verificados:",nodes.length,"entidades,",rawAliases.length,"alias y",entries.length,"entradas de procedencia.",topicCounts);
