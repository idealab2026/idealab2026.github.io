/* Integridad y separación editorial de los dos grafos de La Telaraña. */
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const home = fs.readFileSync("la-telarana/index.html","utf8");
const ideas = fs.readFileSync("la-telarana/ideas/index.html","utf8");
const dataset = fs.readFileSync("la-telarana/ideas/data.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f84-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f92-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f93-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f94-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f95-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f96-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f97-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f104-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f108-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f103-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f102-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f101-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f100-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f99-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f107-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-archivo-ordenes.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f106-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f98-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f105-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f83-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f89-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f90-review.js","utf8")+"\n"+fs.readFileSync("la-telarana/ideas/data-f91-review.js","utf8");
const pages = fs.readFileSync(".github/workflows/pages.yml","utf8");
const directory=fs.readFileSync("la-telarana/fuentes/index.html","utf8");
assert(directory.includes('<th scope="col">Infografía</th>')&&directory.includes('src="../source-infographics.js?'));
assert(home.includes('src="./source-infographics.js?')&&ideas.includes('src="../source-infographics.js?'));
assert(fs.readFileSync('la-telarana/source-directory.js','utf8').includes('global.IdeaLabSourceFilters.infographicCell(s.order)'),"Las dos redes deben enlazar la misma infografía por ID");
assert(pages.includes("cp la-telarana/source-infographics.js dist/la-telarana/source-infographics.js"));
assert(pages.includes("cp -R la-telarana/infografias dist/la-telarana/"));

assert(home.includes('id="telarana-redes"'),"Selector principal ausente");
assert(home.includes("Telaraña de entidades") && home.includes("Telaraña de ideas"),"Se esperan dos bloques independientes");
assert(home.includes('href="./ideas/"'),"Falta enlace de entidades a ideas");
assert(ideas.includes('href="../"') && ideas.includes("Telaraña de entidades"),"Debe poderse volver a entidades");
assert(ideas.includes('aria-current="page"') && ideas.includes("Telaraña de ideas"),"Señalización de sección actual ausente");
assert(!ideas.includes("one-note-seed.js")&&!ideas.includes("layout-seed-v2.js"),"La red de ideas no debe cargar datos de entidades");
assert(ideas.includes('src="../graph-3d.js?'),"Las dos redes deben compartir el motor 3D, no sus datos");
assert(ideas.includes('src="./data.js'),"La vista de ideas debe cargar su propio modelo");
assert(home.includes('src="./biblioteca-capitulos.js')&&ideas.includes('src="../biblioteca-capitulos.js'),"Falta el despliegue de capítulos en una red");
assert(pages.includes("cp la-telarana/biblioteca-capitulos.js dist/la-telarana/biblioteca-capitulos.js"),"Falta el índice de capítulos en Pages");
assert(directory.includes("no su veracidad ni la comprobación del audio"),"Advertencia epistemológica visible requerida");
assert(ideas.includes('src="../source-catalog-public.js?v=')&&ideas.includes('id="header-sources" href="/la-telarana/fuentes/"')&&ideas.includes('src="../source-filter.js?'),"Catálogo y selector común de fuentes requeridos");
for(const id of ["toggle","panel","search","list","summary","all","none","close"])assert(ideas.includes('id="source-filter-'+id+'"')&&home.includes('id="source-filter-'+id+'"'),"Falta control común de fuentes: "+id);
assert(!ideas.includes('<select id="source-filter"'),"No regresar a la selección única de fuentes");
assert(ideas.includes('id="network"')&&ideas.includes('id="inspector"')&&ideas.includes('id="gallery"'),"Faltan interacciones del mapa");
assert(ideas.includes('id="search"')&&ideas.includes('id="kind"')&&ideas.includes('id="focus"'),"Faltan controles");


const commonStyle=s=>s.match(/<style>([\s\S]*?)<\/style>/)?.[1];
assert.equal(commonStyle(ideas),commonStyle(home),"El CSS del marco de ideas debe coincidir literalmente con el de entidades");
for(const token of ['class="site-header"','class="site-header-inner"','class="site-identity"','class="site-nav"','class="telarana-branches"','class="top-controls"','class="toolbar"','class="workspace"','class="panel graph-panel"','class="panel inspector"','class="overview"','class="metric"','id="rankings-panel"','id="header-sources" href="/la-telarana/fuentes/"','id="mode"','id="zoom"','id="fullscreen"'])assert(ideas.includes(token)&&home.includes(token),"Marco común ausente: "+token);
assert(ideas.includes("<h1>Telaraña <i>de ideas.</i></h1>"),"Nombre exacto de la red conceptual");
assert(ideas.includes('href="../" class="site-nav-link">Entidades')&&ideas.includes('id="header-map" aria-current="page">Ideas'),"Navegación entre ambas redes");
assert(ideas.includes("Ver listado de ideas")&&ideas.includes("Cuaderno de investigación"),"Terminología del marco");
assert(!ideas.includes('class="mode-shell"')&&!ideas.includes('class="site-head"'),"No introducir una estética paralela");

const scripts = [...ideas.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length,1,"El motor independiente debe tener un único script interno");
new vm.Script(scripts[0][1],{filename:"la-telarana/ideas/index.html"});
// Mismo criterio para tarjetas, listado y mapa. Solo el rótulo aporta coincidencias.
{
 const browser={};
 vm.runInNewContext(fs.readFileSync("la-telarana/source-filter.js","utf8"),{window:browser});
 const titleKey=browser.IdeaLabSourceFilters.titleKey;
 const state={kind:"all",theme:"all",search:"  DIOS  "};
 const js=scripts[0][1],source=js.slice(js.indexOf("function sourcesFor("),js.indexOf("function selectedNeighbours("));
 const match=vm.runInNewContext(source+";available",{state,sourceSelection:null,window:browser});
 assert(match({title:"Acceso a medios"}));
 assert(match({title:"Relatos tardíos"}));
 assert(!match({title:"Contratos",statement:"medios",inquiry:"intermedios",domain:"Dios",source:{sourceId:"Dios"}}));
 state.search="F105";assert(!match({title:"El nacimiento",evidence:[{sourceId:"F105"}]}));
 const data={nodes:[{name:"Adiós, princesa"},{name:"Dios"},{name:"Persona",note:"Dios",subtitle:"medios"}]};
 const search=vm.runInNewContext(home.slice(home.indexOf("function searchCandidates("),home.indexOf("function searchNeighbourhood("))+";searchCandidates",{titleKey,searchableData:data});
 assert.deepEqual(Array.from(search("DIOS"),x=>x.name),["Dios","Adiós, princesa"]);
 assert.equal(search("medios").length,0);
 assert(home.includes("var list=q?searchCandidates(q):shownData.nodes"));
}
// La unión de las fuentes seleccionadas conserva la nota sin procedencia y el estado vacío.
const matchesSourceCode=scripts[0][1].match(/function matchesSources\(refs,selected\)\{[^\n]+\}/)?.[0];
assert(matchesSourceCode,"Falta la función de multiselección");
const matchSources=vm.runInNewContext(matchesSourceCode+";matchesSources");
assert(matchSources(new Set(["F01"]),null));
assert(matchSources(new Set(["F02"]),new Set(["F01","F02"])));
assert(matchSources(new Set(["F01","F02"]),new Set(["F02"])));
assert(!matchSources(new Set(["F03"]),new Set(["F01","F02"])));
assert(!matchSources(new Set(["F01"]),new Set()));
assert(matchSources(new Set(),new Set(["reading"])));
assert(!matchSources(new Set(),new Set(["F01"])));
{
 // Ejercitar las casillas reales del selector compartido sin dependencias de navegador.
 class El{
  constructor(tag="div"){this.tag=tag;this.children=[];this.handlers={};this.value="";this.hidden=true}
  appendChild(e){this.children.push(e);return e}
  replaceChildren(){this.children=[]}
  setAttribute(k,v){this[k]=v}
  addEventListener(k,f){(this.handlers[k]??=[]).push(f)}
  fire(k){for(const f of this.handlers[k]||[])f.call(this,{target:this,stopPropagation(){}})}
  focus(){}
  contains(e){return this===e||this.children.some(c=>c.contains(e))}
 }
 const doc=new El();doc.createElement=t=>new El(t);
 const win={};vm.runInNewContext(fs.readFileSync("la-telarana/source-filter.js","utf8"),{window:win,document:doc});
 const button=new El(),panel=new El(),search=new El(),list=new El(),summary=new El(),allButton=new El(),noneButton=new El();
 const entries=[{id:"F01",order:1,title:"Primera",available:true,nodes:3,edges:2,progress:{textCoverage:20}},{id:"F02",order:2,title:"Segunda",available:true,nodes:2,edges:1,progress:{textCoverage:40}},{id:"F03",order:3,title:"Pendiente",available:false,nodes:0,edges:0}];
 let changes=0;const controls=win.IdeaLabSourceFilters.mount({engine:{entries:()=>entries},itemNoun:"ideas",linkLabel:"enlaces entre ideas",button,panel,search,list,summary,allButton,noneButton,onChange:()=>changes++});
 assert.equal(controls.keys(),null);assert.match(summary.textContent,/fuentes con ideas/);
 noneButton.fire("click");assert.equal(controls.keys().size,0);
 list.children[0].children[0].checked=true;list.children[0].children[0].fire("change");
 assert.equal([...controls.keys()].join(","),"F01");
 list.children[1].children[0].checked=true;list.children[1].children[0].fire("change");
 assert.equal(controls.keys(),null);assert.equal(list.children[2].children[0].disabled,true);
 controls.setKeys(new Set(["F02"]),false);assert.equal([...controls.keys()].join(","),"F02");assert.equal(changes,3);
 search.value="Primera";search.fire("input");assert.equal(list.children.length,1);assert.equal(list.children[0].children[0].checked,false);
 allButton.fire("click");assert.equal(controls.keys(),null);assert.equal(changes,4);
}
const context={window:{}};
vm.runInNewContext(fs.readFileSync("la-telarana/biblioteca-capitulos.js","utf8"),context);
vm.runInNewContext(fs.readFileSync("la-telarana/fuentes-biblioteca.js","utf8"),context);
vm.runInNewContext(dataset,context,{timeout:3000});
vm.runInNewContext(fs.readFileSync("la-telarana/passage-reviews.js","utf8"),context);
const books=context.window.IdeaLabBibliography;
const bookIds=new Set(books.map(b=>b.id));
const isSource=id=>/^F\d{2,}$/.test(id)||bookIds.has(id)||id==="archivo-ordenes";
const graph=context.window.IDEALAB_IDEAS_GRAPH;
{
 const book=books.find(b=>b.order===91), inChapter=e=>e.sourceId===book.id&&e.chapter===3;
 const items=graph.nodes.filter(n=>n.evidence.some(inChapter));
 const ids=new Set(items.map(n=>n.id)),evidence=items.flatMap(n=>n.evidence.filter(inChapter));
 for(const [number,total,relations] of [[4,30,29],[5,56,58],[6,30,21]]){
  const review=graph.sourceProgress[book.id].appendices["capitulo-"+number];
  assert.equal(review.sha256,book.canonicalDriveReview.appendices["capitulo-"+number].sha256);
  const ideas=graph.nodes.filter(n=>n.evidence.some(e=>e.sourceId===book.id&&e.chapter===number));
  const links=graph.edges.filter(e=>e.id.startsWith("r-f91-c0"+number+"-"));
  assert.equal(ideas.length,total);assert.equal(links.length,relations);
  assert.equal(review.batches.at(-1).end,review.totalUnits);
  assert.deepEqual(new Set(links.flatMap(e=>[e.from,e.to])),new Set(ideas.map(n=>n.id)));
  assert([...ideas,...links].every(n=>n.evidence.every(e=>e.archiveSha256===review.sha256&&e.characterRange[0]>=0&&e.characterRange[1]<=review.totalUnits)));
 }
 assert.equal(items.length,25,"F91 · ideas del capítulo 3");
 assert.equal(evidence.length,37);
 assert(evidence.every(e=>e.archiveSha256===book.canonicalDriveReview.sha256&&e.characterRange[0]>=106367&&e.characterRange[1]<=153219));
 for(const key of ["salamanca","prosperidad","cuba"]){
  const idea=items.find(n=>n.id==="idea-f91-"+key);
  assert(idea.evidence.some(e=>!inChapter(e)),"Respetar evidencia previa de "+idea.id);
 }
 const links=graph.edges.filter(e=>e.id.startsWith("r-f91-c03-"));
 assert.equal(links.length,26);
 assert(links.every(e=>ids.has(e.from)&&ids.has(e.to)&&e.evidence.length===2&&e.evidence.every(inChapter)));
 assert.deepEqual(new Set(links.flatMap(e=>[e.from,e.to])),ids,"Ideas de F91 sin relación conceptual");
}
assert.equal(graph.schemaVersion,1);
assert(ideas.includes('src="./data-f84-review.js'),"Falta módulo de revisión conceptual F84");
assert(graph.nodes.some(n=>n.id==="idea-f84-qa-disonancia"&&n.kind==="concepto"&&n.evidence.some(e=>e.sourceId==="libro-sapiens")),"Falta disonancia cognitiva F84");
assert(graph.nodes.some(n=>n.id==="idea-f84-qa-disonancia-cultura"&&n.status==="sin_contrastar"),"Falta tesis atribuida de Harari");
assert(graph.edges.some(e=>e.from==="idea-f84-qa-disonancia"&&e.to==="idea-f84-qa-disonancia-cultura"),"Falta vínculo conceptual");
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
 for(const ref of node.documentaryReferences||[]){
  const url=new URL(ref.url);
  assert(ref.label&&url.protocol==="https:"&&!url.username&&!url.password,"Contraste documental público inválido: "+node.id);
  assert(!["drive.google.com","docs.google.com"].includes(url.hostname),"No exponer el Drive canónico en el contraste: "+node.id);
 }
 if(node.origin==="nota_de_lectura"){
  assert(node.source&&node.source.label,"Nota de lectura sin indicación de procedencia: "+node.id);
 }
 for(const citation of node.evidence){
  assert(isSource(citation.sourceId),"Fuente ausente o inválida: "+node.id);
  assert(citation.anchor&&citation.verifiedFromCanonical===true,"La evidencia Fxx requiere pasaje localizado y lectura canónica verificada");
 }
}
for(const edge of graph.edges){
 assert(ids.has(edge.from)&&ids.has(edge.to)&&edge.from!==edge.to,"Extremos de enlace inválidos: "+edge.id);
 assert(edge.kind&&edge.note&&Array.isArray(edge.evidence),"Falta justificación/estatus de enlace: "+edge.id);
 for(const citation of edge.evidence){
  assert(isSource(citation.sourceId)&&citation.anchor&&citation.verifiedFromCanonical===true,
   "Relación con evidencia Fxx sin comprobación original: "+edge.id);
 }
}

vm.runInNewContext(fs.readFileSync("la-telarana/source-catalog-public.js","utf8"),context,{timeout:3000});
const catalog=context.window.IDEA_TELARANA_PUBLIC_SOURCES;
const sourceId=s=>"F"+String(s.order).padStart(2,"0");
const canonical=new Set(catalog.filter(s=>!s.duplicateOf).map(sourceId));
assert(catalog.length>=99 && canonical.size>=96,"No se puede perder el catálogo de fuentes existente");
assert.equal(graph.sourceProgress["archivo-ordenes"].sha256,"e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f");
canonical.add("archivo-ordenes");
for(const id of bookIds)canonical.add(id);
const progress=graph.sourceProgress||{};
const monte=books.find(book=>book.slug==="conde-montecristo");
const monteChapters=context.window.IdeaLabBookChapters.measure(monte.slug,progress[monte.id]);
assert.equal(monteChapters.sections[0].percent,100,"F83 capítulo 1 conceptual completo");
assert.equal(monteChapters.sections[1].percent,100,"F83 capítulo 2 conceptual completo");
assert.equal(monteChapters.sections[2].percent,100,"F83 capítulo 3 conceptual completo");
for(let i=3;i<38;i++)assert.equal(monteChapters.sections[i].percent,100,"F83 capítulo "+(i+1)+" conceptual completo");
for(let i=38;i<100;i++)assert.equal(monteChapters.sections[i].percent,100,"F83 capítulo "+(i+1)+" conceptual completo");
assert.equal(monteChapters.sections.length,100,"F83 · límite del archivo disponible");
assert.match(monteChapters.sections[1].title,/^2\./);
assert.equal(progress[monte.id].batches[0].end,3400,"Conservar lote previo F83");
assert.equal(progress[monte.id].batches[1].end,19056);
assert.equal(progress[monte.id].batches[2].end,32795);
assert.equal(progress[monte.id].batches[3].end,54594);
assert.deepEqual(Array.from(progress[monte.id].batches.slice(4).map(b=>b.end)),[67750,94187,117431,140718,163285,176260,195433,212167,226074,246334,270442,308237,329827,368452,395230,417281,428173,454999,472262,490150,511185,525183,552938,584493,597791,626249,658170,716830,729603,801615,855409,890042,933053,970530,985128,1030468,1057649,1088485,1098083,1112885,1160843,1185670,1211750,1236738,1262460,1271336,1293394,1316940,1354734,1385223,1406637,1425259,1448356,1471519,1488279,1504151,1523242,1542607,1560709,1582738,1600982,1622459,1641736,1667771,1683026,1703222,1721066,1729295,1753982,1811532,1833048,1857957,1879944,1922760,1959349,1980357,1992224,2026777,2052805,2065515,2078734,2102361,2131485,2144324,2163728,2180277,2203552,2216404,2233522,2247857,2271077,2288861,2309727,2322438,2348560,2368895,2383487]);
assert(graph.nodes.some(n=>n.id==="idea-f83-testimonio-incentivo-patrimonial"&&n.evidence.some(e=>e.characterRange[0]>=525183)));
assert(graph.nodes.some(n=>n.id==="idea-f83-registro-oficial-error"&&n.evidence.some(e=>e.characterRange[0]>=584493)));
assert(graph.nodes.some(n=>n.id==="idea-f83-conocimiento-capital-inalienable"&&n.evidence.some(e=>e.characterRange[0]>=395230)));
assert(graph.nodes.some(n=>n.id==="idea-f83-adaptacion-aspiraciones"&&n.evidence.some(e=>e.characterRange[0]>=472262)));
assert(graph.nodes.some(n=>n.id==="idea-f83-cui-bono"&&n.evidence.some(e=>e.characterRange[0]>=329827)));
assert(graph.nodes.some(n=>n.id==="idea-f83-reconstruccion-documental"&&n.evidence.some(e=>e.characterRange[0]>=368452)));
assert(graph.nodes.some(n=>n.id==="idea-f83-denominacion-legitimidad"&&n.evidence.some(e=>e.characterRange[0]>=212167)));
assert(graph.nodes.some(n=>n.id==="idea-f83-apariencia-colaboracion"&&n.evidence.some(e=>e.characterRange[0]>=226074)));
assert(graph.nodes.some(n=>n.id==="idea-f83-conflicto-imparcialidad"&&n.evidence.some(e=>e.characterRange[0]>=117431)));
assert(graph.nodes.some(n=>n.id==="idea-f83-etiquetado-desacuerdo"&&n.evidence.some(e=>e.characterRange[0]>=140718)));
assert(graph.nodes.some(n=>n.id==="idea-f83-costumbre-ley"&&n.evidence.some(e=>e.characterRange[0]>=32795)));
assert(graph.nodes.find(n=>n.id==="idea-f83-alianza-hostilidad").evidence.some(e=>e.characterRange[0]>=32795));
assert(graph.nodes.some(n=>n.id==="idea-f83-gratitud-deuda"&&n.evidence.some(e=>e.characterRange[0]>=19056)));
assert(graph.nodes.find(n=>n.id==="idea-f83-orgullo-ayuda").evidence.some(e=>e.characterRange[0]>=19056));
assert(graph.nodes.filter(n=>n.id.startsWith("idea-f83-")).every(n=>n.status==="marco_analitico"&&n.evidence.every(e=>e.role==="interpretacion_literaria")),"La ficción no se presenta como evidencia empírica");
const sapiens=books.find(book=>book.slug==="sapiens");
const measure=context.window.IdeaLabBookChapters.measure;
const ideasChapters=measure(sapiens.slug,progress[sapiens.id]);
assert.equal(ideasChapters.textCoverage,100);
assert.equal(ideasChapters.sections.length,21);
assert(ideasChapters.sections.every(chapter=>chapter.percent===100));
assert.equal(progress[sapiens.id].batches.length,21);
assert.equal(progress[sapiens.id].batches.at(-1).end,progress[sapiens.id].totalUnits);
assert(measure(sapiens.slug,{...progress[sapiens.id],batches:progress[sapiens.id].batches.slice(0,1)}).textCoverage<sapiens.progress.textCoverage);
const esto=books.find(book=>book.slug==="esto-no-existe");
const estoReview=progress[esto.id];
const estoChapters=measure(esto.slug,estoReview);
assert.equal(estoChapters.textCoverage,100);
assert.equal(estoChapters.sections.length,11);
assert(estoChapters.sections.every(chapter=>chapter.percent===100));
assert.equal(estoReview.batches.at(-1).end,estoReview.totalUnits);
assert.equal(Object.keys(estoReview.appendices).length,2);
const libertad=books.find(book=>book.slug==="libertad-igualdad");
const libertadReview=progress[libertad.id];
const libertadChapters=measure(libertad.slug,libertadReview);
assert.equal(libertadChapters.textCoverage,100);
assert.equal(libertadChapters.sections.length,13);
assert(libertadChapters.sections.every(chapter=>chapter.percent===100));
assert.equal(libertadReview.batches.at(-1).end,libertadReview.totalUnits);
assert.equal(libertadReview.appendices["capitulo-4"].batches.at(-1).end,57409);
const hash=x=>typeof x==="string"&&/^[a-f0-9]{64}$/.test(x);
for(const [id,p] of Object.entries(progress)){
 assert(canonical.has(id),"El progreso de ideas debe pertenecer a una fuente canónica");
 assert(p.source==="IDEA_LAB_DRIVE_CANONICAL"&&p.hashBasis==="texto_UTF8_devuelto_por_Drive"&&hash(p.sha256)&&p.readbackVerified===true,"Trazabilidad canónica requerida");
 assert(["caption_segments","characters"].includes(p.unit)&&Number.isSafeInteger(p.totalUnits)&&p.totalUnits>0,"Unidad y total válidos");
 let end=0;
 for(const b of p.batches){
  assert(b.start===end&&Number.isSafeInteger(b.end)&&b.end>b.start&&b.end<=p.totalUnits&&hash(b.sha256)&&/^\d{4}-\d{2}-\d{2}$/.test(b.readAt)&&b.method&&b.findings,"Lotes contiguos auditados");
  end=b.end;
 }
}
function checkReference(e){
 assert(canonical.has(e.sourceId),"Referencia a fuente canónica inexistente");
 const current=progress[e.sourceId];
 const appendices=Object.values(current?.appendices||{});
 const p=e.archiveSha256&&e.archiveSha256!==current?.sha256
  ? appendices.find(review=>review.sha256===e.archiveSha256)||current?.previousReviews?.[e.archiveSha256]
  : current;
 assert(p&&e.anchor&&e.verifiedFromCanonical===true&&e.description&&e.readAt&&e.role,"Referencia textual sin procedencia ni función");
 const r=p.unit==="caption_segments"?e.segmentRange:e.characterRange;
 assert(Array.isArray(r)&&r.length===2&&Number.isSafeInteger(r[0])&&Number.isSafeInteger(r[1])&&r[0]>=0&&r[0]<r[1]&&r[1]<=p.batches.at(-1).end,"Pasaje fuera de la cobertura conceptual");
}
for(const n of graph.nodes)for(const e of n.evidence)checkReference(e);
for(const e of graph.edges)for(const ref of e.evidence)checkReference(ref);
const library=JSON.parse(fs.readFileSync("biblioteca-montecristo/catalogo.json","utf8")).books;
assert.equal(bookIds.size,books.length,"IDs bibliográficos únicos");
assert.deepEqual([...books.map(b=>b.slug)],[...library.map(b=>b.slug)],"Las fuentes deben corresponder al catálogo de la Biblioteca");
for(const book of books){
 const match=library.find(b=>b.slug===book.slug);
 assert.equal(book.title,match.title);
 assert.equal(book.creator,match.author);
 assert.equal(new URL(book.sourceUrl).searchParams.get("libro"),book.slug);
 assert(graph.nodes.some(n=>n.evidence.some(e=>e.sourceId===book.id)),"Falta la lectura conceptual de "+book.id);
 const review=book.canonicalDriveReview;
 assert(review.readbackVerified&&review.sha256===progress[book.id].sha256&&review.totalUnits===progress[book.id].totalUnits);
 assert(hash(review.batches.at(-1).sha256)&&book.progress.textCoverage>0&&book.progress.textCoverage<=100);
 if(book.progress.textCoverage===100)assert.equal(review.batches.at(-1).end,review.totalUnits);
}
assert(progress.F01?.batches?.at(-1)?.end>=302,"No perder el primer lote conceptual de F01");
assert(graph.nodes.filter(n=>n.evidence.some(e=>e.sourceId==="F01")).length>=8,"No perder las ocho ideas del primer lote");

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


// Paridad de representaciones y ejecución del motor compartido con datos reales de ideas.
const layouts=["orb","cloud","galaxy","orbs","web","brain","2d"];
for(const layout of layouts){
 assert(home.includes('<option value="'+layout+'">')&&ideas.includes('<option value="'+layout+'">'),"Falta representación "+layout);
}
for(const token of ['id="stage3d"','id="canvas3d"','id="tooltip3d"','id="dimension-toggle"','id="motion3d"','id="layout-graph"'])assert(ideas.includes(token),"Control visual ausente: "+token);
assert(scripts[0][1].includes("conceptualRelations:true")&&scripts[0][1].includes('nodePlural:"ideas"'),"Semántica de relaciones e ideas debe ser explícita");
let time=0,frames=[],rings=[],lastArc=null,dashes=[],labels=[],events={};
const env={window:{matchMedia:()=>({matches:false})},document:{hidden:false},performance:{now:()=>time},requestAnimationFrame:fn=>{frames.push(fn);return frames.length},ResizeObserver:class{observe(){}},devicePixelRatio:1,Image:class{}};
vm.runInNewContext(fs.readFileSync("la-telarana/graph-3d.js","utf8"),env);
const domains=[...new Set(graph.nodes.map(n=>n.domain||"Sin clasificar"))].slice(0,7);
const palette=["#76d0ec","#e6b978","#b9a3ea","#ec8f89","#d4bbef","#8bdbbd","#bbd68c","#e6ad91"];
const groups=domains.map((d,i)=>["d"+i,d,palette[i]]);
groups.push(["other","Otros ámbitos",palette[7]]);
const groupByDomain=new Map(groups.map(t=>[t[1],t[0]])),tints=new Set(palette);
const ctx=new Proxy({},{
 get(target,key){
  if(key==="createRadialGradient")return()=>({addColorStop(){}});
  if(key==="beginPath")return()=>{lastArc=null};
  if(key==="arc")return(x,y,r)=>{lastArc={x,y,r}};
  if(key==="stroke")return()=>{if(lastArc&&tints.has(target.strokeStyle))rings.push(lastArc);lastArc=null};
  if(key==="measureText")return s=>({width:String(s).length*7});
  if(key==="fillText")return s=>labels.push(String(s));
  if(key==="setLineDash")return a=>{if(a.length)dashes.push(a.join(","))};
  if(key==="setTransform")return()=>{rings=[];dashes=[];labels=[]};
  return()=>{};
 },set(target,key,value){target[key]=value;return true}
});
const canvas={getContext:()=>ctx,getBoundingClientRect:()=>({width:1280,height:720,left:0,top:0}),addEventListener:(n,fn)=>{events[n]=fn},closest:()=>null,setPointerCapture(){},style:{}};
const tooltip={hidden:true,style:{},textContent:""},selected=[];
const viz=env.window.IdeaLabGraph3D.create({canvas,tooltip,topics:groups,classifyTopic:n=>groupByDomain.get(n.domain)||"other",nodePlural:"ideas",nodeSingular:"Idea",conceptualRelations:true,onSelect:x=>selected.push(x)});
const nodes=graph.nodes.map(n=>({id:n.id,name:n.title,kind:n.kind,domain:n.domain,subtitle:n.domain,note:n.statement}));
const edges=graph.edges.map(e=>({id:e.id,a:e.from,b:e.to,type:e.kind,conceptKind:e.kind}));
function flush(){time+=60;const pending=frames.splice(0);pending.forEach(fn=>fn(time))}
viz.setMotion(false);viz.setData(nodes,edges);viz.fit();flush();
for(const mode of layouts.slice(0,-1)){
 assert(viz.setLayout(mode));viz.fit();flush();
 assert.equal(viz.getLayout(),mode);
 assert.equal(rings.length,nodes.length,"Todas las ideas deben aparecer en "+mode);
 assert(rings.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=0&&p.x<=1280&&p.y>=0&&p.y<=720),"Encuadre de "+mode);
 assert(labels.some(s=>s===("Todas las comunidades · "+nodes.length+" ideas")),"Rótulo de ideas en "+mode);
 assert(!labels.some(s=>s.includes(" entidades")),"No reutilizar etiquetas de entidades");
 assert(dashes.includes("6,6")&&dashes.includes("3,5"),"Objeciones y requisitos de prueba deben conservar trazos distintos");
 assert(viz.focusNode(nodes[0].id));viz.setSelection({kind:"node",id:nodes[0].id});flush();
 viz.setSelection(null);viz.reset();flush();
}
const f01ids=new Set(graph.nodes.filter(n=>(n.evidence||[]).some(e=>e.sourceId==="F01")).map(n=>n.id));
const f01nodes=nodes.filter(n=>f01ids.has(n.id)),f01edges=edges.filter(e=>f01ids.has(e.a)&&f01ids.has(e.b));
viz.setData(f01nodes,f01edges);viz.setLayout("orb");viz.fit();flush();assert.equal(rings.length,f01nodes.length,"Filtro por fuente debe eliminar el resto de nodos del orbe");
viz.setData([],[]);flush();assert.equal(rings.length,0);assert(labels.includes("Sin ideas con estos filtros"));
assert.equal(viz.setMotion(true),true);assert.equal(viz.setMotion(false),false);
console.log("OK: seis geometrías 3D del grafo de ideas, filtro, cámara y semántica conceptual");


// Esquema inferior: mismo renderer, sin mutar el grafo y sin límite de vecinos.
{
 assert(ideas.includes('src="../local-relations-2d.js?'),"Debe reutilizarse el renderer local de entidades");
 assert(ideas.indexOf('class="graph-stack"')<ideas.indexOf('id="local-relations"')&&ideas.indexOf('id="local-relations"')<ideas.indexOf('id="inspector"'),"El esquema queda debajo del mapa y antes del inspector");
 for(const id of ["local-svg","local-heading","local-summary","local-types-options","local-minimize","local-jump"])assert(ideas.includes('id="'+id+'"'),"Falta "+id);
 assert(scripts[0][1].includes("drawInspector();drawLocal();"),"La selección debe actualizar ambas vistas");
 assert(scripts[0][1].includes("conceptualRelations:true")&&!/id="local-(prev|next|page)"|local-pager/.test(ideas),"Todos los vecinos y semántica conceptual");
 assert(ideas.includes(".graph-stack>#local-relations .local-scroll{height:auto;max-height:none;overflow-y:hidden}"),"No recortar la altura en la vista normal");
 class FakeLocal{
  constructor(tag="div"){this.tagName=tag;this.children=[];this.attrs={};this.handlers={};this.hidden=false;this.textContent="";this.checked=false;this.disabled=false;const c=new Set();this.classList={add:x=>c.add(x),remove:x=>c.delete(x),contains:x=>c.has(x),toggle:x=>{if(c.has(x)){c.delete(x);return false}c.add(x);return true}}}
  setAttribute(k,v){this.attrs[k]=String(v)}
  appendChild(x){this.children.push(x);return x}
  replaceChildren(...xs){this.children=xs}
  addEventListener(k,f){this.handlers[k]=f}
  click(){this.handlers.click.call(this)}
 }
 const win={},doc={createElementNS:(ns,tag)=>new FakeLocal(tag),createElement:tag=>new FakeLocal(tag)};
 vm.runInNewContext(fs.readFileSync("la-telarana/local-relations-2d.js","utf8"),{window:win,document:doc},{timeout:10000});
 const n=graph.nodes.map(x=>({id:x.id,name:x.title,kind:x.kind,subtitle:x.domain})),e=graph.edges.map(x=>({id:x.id,a:x.from,b:x.to,type:x.kind,conceptKind:x.kind}));
 const root=n.slice().sort((a,b)=>e.filter(x=>x.a===b.id||x.b===b.id).length-e.filter(x=>x.a===a.id||x.b===a.id).length)[0];
 const direct=e.filter(x=>x.a===root.id||x.b===root.id),neighborIDs=new Set(direct.map(x=>x.a===root.id?x.b:x.a));
 const original=JSON.stringify({n,e});let selectedNode=null,selectedEdge=null;
 const p={panel:new FakeLocal(),svg:new FakeLocal(),heading:new FakeLocal(),summary:new FakeLocal(),count:new FakeLocal(),minimize:new FakeLocal(),typeSummary:new FakeLocal(),typeOptions:new FakeLocal(),typeAll:new FakeLocal(),typeNone:new FakeLocal(),nodeSingular:"idea",nodePlural:"ideas",conceptualRelations:true,getNodeType:x=>x.kind,getRelationTier:x=>x.conceptKind==="cuestiona"?"concept-objection":"concept",mixedTier:"concept-mixed",formatRelationLabel:(x,c)=>(x.a===c?"→ ":"← ")+x.type,onSelectNode:id=>{selectedNode=id},onSelectCenter:id=>{selectedNode=id},onSelectEdge:id=>{selectedEdge=id}};
 const local=win.IdeaLabLocalRelations.create(p);
 const cards=()=>p.svg.children.filter(x=>x.attrs.class?.startsWith("local-node"));
 const pills=()=>p.svg.children.filter(x=>x.attrs.class?.startsWith("local-edge-pill"));
 local.update(n,e,{kind:"node",id:root.id});
 assert.equal(p.panel.hidden,false);assert.equal(p.heading.textContent,root.name);
 assert.equal(cards().length,neighborIDs.size+1,"Centro y todos los vecinos, incluso más de doce");
 assert.equal(pills().length,direct.length,"Cada relación directa tiene su propia etiqueta");
 assert.equal(p.count.textContent,"Ideas vecinas: "+neighborIDs.size);
 assert.equal(Number(p.svg.attrs.height),Number(p.svg.attrs.viewBox.split(" ").at(-1)),"Altura ajustada al dibujo");
 assert(cards().every(card=>{const r=card.children.find(c=>c.tagName==="rect"),y=Number(r.attrs.y)+Number(r.attrs.height);return y<=Number(p.svg.attrs.height)&&card.children.filter(c=>c.tagName==="text").every(c=>Number(c.attrs.y)<y)}),"Tarjetas y texto completos dentro del SVG");
 const sample=cards().find(c=>c.attrs.class==="local-node");sample.click();assert(neighborIDs.has(selectedNode),"El vecino abre su ficha");
 pills()[0].click();assert(direct.some(x=>x.id===selectedEdge),"Las etiquetas abren la relación");
 local.update(n,e,{kind:"edge",id:selectedEdge});
 assert.equal(p.heading.textContent,root.name,"Conservar el centro al seleccionar una conexión adyacente");
 assert(pills().some(x=>x.attrs.class.includes("is-selected")),"Resaltar el hilo seleccionado");
 p.typeNone.click();assert.equal(cards().length,1,"El filtro local de tipos conserva el centro");
 p.typeAll.click();assert.equal(cards().length,neighborIDs.size+1,"Restaurar todos los tipos");
 p.minimize.click();assert(p.panel.classList.contains("is-collapsed"));
 local.update(n,e,null);assert(p.panel.hidden);assert.equal(p.svg.children.length,0);
 assert.equal(JSON.stringify({n,e}),original,"El esquema local no modifica los datos");
 // Una selección de 30 vecinos fuerza una altura superior a una página normal.
 const synthetic=[{id:"root",name:"Idea central",kind:"tesis"}],links=[];
 for(let i=0;i<30;i++){synthetic.push({id:"n"+i,name:"Idea vecina "+i,kind:"concepto"});links.push({id:"r"+i,a:"root",b:"n"+i,type:"relaciona",conceptKind:"relaciona"})}
 local.update(synthetic,links,{kind:"node",id:"root"});assert.equal(cards().length,31);assert.equal(pills().length,30);
 assert(Number(p.svg.attrs.height)>1200,"El lienzo debe crecer con todos los vecinos");
 console.log("OK: esquema inferior de ideas, primer grado completo, selección de relaciones, filtro local y altura automática");
}

assert(graph.nodes.some(n=>n.id==='idea-f93-ahorro'&&n.evidence.some(e=>e.sourceId==='F93')),'Falta contraste del ahorro F93');
assert.equal(graph.sourceProgress.F93.batches.at(-1).end,711,'Cobertura F93 incompleta');

assert(ideas.includes('src="./data-f94-review.js'),"Falta módulo conceptual F94");
assert(graph.sourceProgress.F94.readbackVerified&&graph.sourceProgress.F94.totalUnits===368&&graph.sourceProgress.F94.batches.at(-1).end===368);
assert(graph.nodes.some(n=>n.id==="idea-f94-alineacion-economica"&&n.evidence.some(e=>e.sourceId==="F94")));

assert.equal(graph.sourceProgress.F94.batches.length,5,"F94: conservar los cinco lotes");
assert(graph.nodes.some(n=>n.id==="idea-f94-murdoch-atencion"&&n.evidence.some(e=>e.sourceId==="F94")),"F94: falta extracción tramo final");
assert(ideas.includes('src="./data-f92-review.js')&&graph.sourceProgress.F92.batches.at(-1).end===638);
assert(ideas.includes('src="./data-f95-review.js')&&pages.includes('cp la-telarana/ideas/data-f95-review.js'));
assert(graph.sourceProgress.F95.batches.length===8&&graph.sourceProgress.F95.batches.at(-1).end===1275);
assert(graph.nodes.some(n=>n.id==="idea-f95-camas"&&n.evidence.some(e=>e.sourceId==="F95")));
assert(ideas.includes('src="./data-f96-review.js')&&pages.includes('cp la-telarana/ideas/data-f96-review.js'));
assert(graph.sourceProgress.F96.batches.length===4&&graph.sourceProgress.F96.batches.at(-1).end===530);
assert(graph.nodes.some(n=>n.id==="idea-f96-alzheimer"&&n.evidence.some(e=>e.sourceId==="F96")));
assert(ideas.includes('src="./data-f97-review.js')&&pages.includes('cp la-telarana/ideas/data-f97-review.js'));
assert(graph.sourceProgress.F97.batches.length===9&&graph.sourceProgress.F97.batches.at(-1).end===1296);
assert(graph.nodes.some(n=>n.id==="idea-f97-protestas"&&n.evidence.some(e=>e.sourceId==="F97")));
assert(ideas.includes('src="./data-f89-review.js')&&pages.includes('cp la-telarana/ideas/data-f89-review.js'));
assert(graph.sourceProgress["libro-psicologia-dinero"].batches.at(-1).end===728088);
assert(graph.nodes.some(n=>n.id==="idea-f89-margen"&&n.evidence.some(e=>e.sourceId==="libro-psicologia-dinero")));
assert(ideas.includes('src="./data-f90-review.js')&&pages.includes('cp la-telarana/ideas/data-f90-review.js'));
assert(graph.sourceProgress["libro-1984"].batches.at(-1).end===718909);
assert(graph.nodes.some(n=>n.id==="idea-f90-fotografia"&&n.evidence.some(e=>e.sourceId==="libro-1984")));
assert(graph.nodes.some(n=>n.id==="idea-f90-hermandad-declarada"&&n.evidence.some(e=>e.sourceId==="libro-1984")));
assert(graph.nodes.some(n=>n.id==="idea-f90-motivo-abierto"&&n.evidence.some(e=>e.sourceId==="libro-1984")));
assert(graph.nodes.some(n=>n.id==="idea-f90-obrien-desmentido"&&n.evidence.some(e=>e.sourceId==="libro-1984")));
assert(graph.nodes.some(n=>n.id==="idea-f90-confesion-coaccion"&&n.evidence.some(e=>e.sourceId==="libro-1984")));
assert(graph.nodes.some(n=>n.id==="idea-f90-coautoria-obrien"&&n.evidence.some(e=>e.sourceId==="libro-1984")));
assert(graph.nodes.some(n=>n.id==="idea-f90-anexo-duplicado"&&n.evidence.some(e=>e.sourceId==="libro-1984")));
assert(ideas.includes('src="./data-f91-review.js')&&pages.includes('cp la-telarana/ideas/data-f91-review.js'));
assert(graph.sourceProgress["libro-espana-solucion"].batches.at(-1).end===153219);
assert(graph.nodes.some(n=>n.id==="idea-f91-dana"&&n.evidence.some(e=>e.sourceId==="libro-espana-solucion")));
