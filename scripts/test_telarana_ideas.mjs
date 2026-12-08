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
assert(!ideas.includes("one-note-seed.js")&&!ideas.includes("layout-seed-v2.js"),"La red de ideas no debe cargar datos de entidades");
assert(ideas.includes('src="../graph-3d.js?'),"Las dos redes deben compartir el motor 3D, no sus datos");
assert(ideas.includes('src="./data.js'),"La vista de ideas debe cargar su propio modelo");
assert(ideas.includes("no su veracidad ni la comprobación del audio"),"Advertencia epistemológica visible requerida");
assert(ideas.includes('src="../source-catalog-public.js"')&&ideas.includes('id="sources-directory"')&&ideas.includes('id="source-filter"'),"Catálogo común y filtros de ideas requeridos");
assert(ideas.includes('id="network"')&&ideas.includes('id="inspector"')&&ideas.includes('id="gallery"'),"Faltan interacciones del mapa");
assert(ideas.includes('id="search"')&&ideas.includes('id="kind"')&&ideas.includes('id="focus"'),"Faltan controles");


const commonStyle=s=>s.match(/<style>([\s\S]*?)<\/style>/)?.[1];
assert.equal(commonStyle(ideas),commonStyle(home),"El CSS del marco de ideas debe coincidir literalmente con el de entidades");
for(const token of ['class="site-header"','class="site-header-inner"','class="site-identity"','class="site-nav"','class="telarana-branches"','class="top-controls"','class="toolbar"','class="workspace"','class="panel graph-panel"','class="panel inspector"','class="overview"','class="metric"','id="rankings-panel"','id="sources-directory"','id="mode"','id="zoom"','id="fullscreen"'])assert(ideas.includes(token)&&home.includes(token),"Marco común ausente: "+token);
assert(ideas.includes("<h1>Telaraña <i>de ideas.</i></h1>"),"Nombre exacto de la red conceptual");
assert(ideas.includes('href="../" class="site-nav-link">Entidades')&&ideas.includes('id="header-map" aria-current="page">Ideas'),"Navegación entre ambas redes");
assert(ideas.includes("Ver listado de ideas")&&ideas.includes("Cuaderno de investigación"),"Terminología del marco");
assert(!ideas.includes('class="mode-shell"')&&!ideas.includes('class="site-head"'),"No introducir una estética paralela");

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

vm.runInNewContext(fs.readFileSync("la-telarana/source-catalog-public.js","utf8"),context,{timeout:3000});
const catalog=context.window.IDEA_TELARANA_PUBLIC_SOURCES;
const sourceId=s=>"F"+String(s.order).padStart(2,"0");
const canonical=new Set(catalog.filter(s=>!s.duplicateOf).map(sourceId));
assert(catalog.length>=82 && canonical.size>=79,"No se puede perder el catálogo de fuentes existente");
const progress=graph.sourceProgress||{};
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
 const p=progress[e.sourceId];
 assert(p&&e.anchor&&e.verifiedFromCanonical===true&&e.description&&e.readAt&&e.role,"Referencia textual sin procedencia ni función");
 const r=p.unit==="caption_segments"?e.segmentRange:e.characterRange;
 assert(Array.isArray(r)&&r.length===2&&Number.isSafeInteger(r[0])&&Number.isSafeInteger(r[1])&&r[0]>=0&&r[0]<r[1]&&r[1]<=p.batches.at(-1).end,"Pasaje fuera de la cobertura conceptual");
}
for(const n of graph.nodes)for(const e of n.evidence)checkReference(e);
for(const e of graph.edges)for(const ref of e.evidence)checkReference(ref);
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
