import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {loadTelaranaGraph} from "./load-telarana-graph.mjs";
const g=loadTelaranaGraph();
const {root,nodes,edges,sources}=g.window.IDEA_TELARANA_PALANTIR;
const slice=g.tracker.filter(g.nodes,g.edges,new Set(["extra:palantir"]));
const selected=new Set(slice.nodes.map(n=>n.id));
assert.equal(root,"on-palantir");
assert.equal(g.entries.find(e=>e.id==="extra:palantir").sourceUrl,"/la-telarana/palantir/");
const mediaContext={window:{}};
vm.runInNewContext(fs.readFileSync("la-telarana/photo-catalog.js","utf8"),mediaContext);
const media=mediaContext.window.IDEA_TELARANA_ENTITY_MEDIA;
for(const [canonical,alias] of [[root,"f26-palantir"],["f21-nato","f30-nato"]]){
 assert(media[canonical]?.image&&media[canonical]?.source);
 assert(!media[alias],"No conservar medios de fichas fusionadas");
}
assert.equal(g.aliases["f26-palantir"],root);
assert.equal(g.aliases["f30-nato"],"f21-nato");
assert.equal(g.nodes.filter(n=>/^Palantir( Technologies)?$/.test(n.name)).length,1);
assert.deepEqual(selected,new Set(nodes.map(n=>n.id)));
assert.equal(slice.edges.length,edges.length);
for(const e of edges){
 assert(slice.edges.some(x=>(x.a===e.a&&x.b===e.b)||(x.a===e.b&&x.b===e.a)));
 assert(e.documents.length && e.documents.every(id=>sources[id]));
 assert.equal(e.source,sources[e.documents[0]].url);
}
for(const key of ["f26","f75"]){
 const part=g.tracker.filter(g.nodes,g.edges,new Set([key]));
 assert(part.nodes.some(n=>n.id===root));
 assert(part.edges.some(e=>[e.a,e.b].includes(root)));
}
const urls=Object.values(sources).map(d=>new URL(d.url));
assert.equal(new Set(urls.map(u=>u.href)).size,27);
assert(urls.every(u=>u.protocol==="https:"&&!u.username&&!u.password&&!/drive\.google|docs\.google/.test(u.host)));
const read=path=>fs.readFileSync(path,"utf8");
const studies=JSON.parse(read("linea-historia/estudios-telarana.json")).items.filter(e=>e.id.startsWith("study-f75-palantir-"));
assert.equal(studies.length,10);
const events=JSON.parse(read("la-telarana/progreso-fuentes.json")).timeline.eventsBySource["75"];
for(const e of studies){
 assert(events.includes(e.id)&&e.investigation.relatedTelarana.every(id=>selected.has(id)));
 assert(Object.values(sources).some(d=>d.url===e.investigation.confirmedBy.url && d.level!=="Prensa"));
}
for(const [id,date,doc] of [["sifas","2023-10-10","boe23"],["piloto","2022-11-18","boe22"],["maven","2025-03-25","mss"],["mod","2025-12-30","uk7"]]){
 const e=studies.find(x=>x.id==="study-f75-palantir-"+id);
 assert.equal(e.investigation.date,date);
 assert.equal(e.investigation.confirmedBy.url,sources[doc].url);
}
const c={window:{}};
vm.runInNewContext(read("la-telarana/ideas/data.js"),c);
const ideas=c.window.IDEALAB_IDEAS_GRAPH.nodes.filter(i=>i.id.startsWith("idea-pltr-"));
assert.equal(ideas.length,5);
assert(ideas.every(i=>i.documentaryReferences.length>1&&i.evidence[0].sourceId==="F75"));
const html=read("la-telarana/palantir/index.html");
for(const [,k] of html.matchAll(/data-doc="(\w+)"/g))assert(sources[k]);
new vm.Script(read("la-telarana/palantir/mapa.js"));
assert(read("la-telarana/palantir/estudio.css").includes("prefers-reduced-motion"));
console.log("Palantir ·",selected.size,"entidades,",slice.edges.length,"relaciones,",urls.length,"referencias,",studies.length,"hitos y",ideas.length,"ideas");

const index = read("la-telarana/investigaciones/index.html");
for (const page of ["la-telarana/index.html", "la-telarana/ideas/index.html"]) {
 const header = read(page).split('id="site-nav"')[1].split('</nav>')[0];
 assert.equal(header.split('href="/la-telarana/investigaciones/"').length, 2);
}
assert(html.includes('href="../investigaciones/"'));
assert(index.includes('href="../palantir/"') && index.includes('href="../ideas/?estudio=palantir"'));
assert(index.includes('href="../?estudio=palantir&amp;entidad='+root+'#inspector"'));
for (const id of ["analisis","fuentes","cronologia"]) {
 assert(index.includes('href="../palantir/#'+id+'"') && html.includes('id="'+id+'"'));
}
