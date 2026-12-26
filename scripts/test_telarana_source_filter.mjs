/* Fuente múltiple: registros de procedencia, UI, subgrafo y deselect en La Telaraña. */
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const html=fs.readFileSync("la-telarana/index.html","utf8");
const catalogCode=fs.readFileSync("la-telarana/source-catalog-public.js","utf8");
const filterCode=fs.readFileSync("la-telarana/source-filter.js","utf8");
const context={window:{},Set,Map,Array,Number,String,Math,document:null};
vm.runInNewContext(catalogCode,context,{timeout:3000});
vm.runInNewContext(filterCode,context,{timeout:5000});
const catalog=context.window.IDEA_TELARANA_PUBLIC_SOURCES;
const mod=context.window.IdeaLabSourceFilters;

const people=[{id:"f",name:"Feijóo"},{id:"ep",name:"Fuente F80"},{id:"d",name:"Marcial Dorado"},{id:"pp",name:"Partido Popular"},{id:"other",name:"Otra persona mencionada"}];
const links=[{id:"fe",a:"f",b:"ep"},{id:"eo",a:"ep",b:"other"},{id:"fd",a:"f",b:"d"},{id:"fp",a:"f",b:"pp"}];
const focused=mod.filterBySelection(people,links,{kind:"node",id:"f"});
assert.equal(focused.nodes.map(n=>n.id).sort().join(","),"d,ep,f,pp","Solo vecinos inmediatos");
assert.equal(focused.edges.map(e=>e.id).sort().join(","),"fd,fe,fp");
assert(!focused.nodes.some(n=>n.id==="other"),"Compartir episodio no crea relación personal");
assert.equal(mod.filterBySelection(people,links,null).nodes.length,5,"Deseleccionar restaura el mapa completo");
const focusEdge=mod.filterBySelection(people,links,{kind:"edge",id:"fd"});
assert.equal(focusEdge.nodes.map(n=>n.id).sort().join(","),"d,f");
assert.equal(focusEdge.edges.length,1);
assert.equal(mod.filterBySelection(people,links,{kind:"node",id:"other"}).nodes.length,2);
assert.equal(mod.filterBySelection(people,links,{kind:"node",id:"invalid"}).nodes.length,0);

assert.equal(catalog.length,100,"Catálogo público sin las 100 fuentes esperadas");
assert.equal(new Set(catalog.map(x=>x.order)).size,catalog.length);
assert(catalog.every(x=>typeof x.title==="string"&&!/docs.google.com|drive.google.com|transcripci[oó]n privada/i.test(x.title)));
assert.equal(mod.sourceForModule({key:"IDEA_TELARANA_PODCAST_150"}),"f69");
assert.equal(mod.sourceForModule({key:"IDEA_TELARANA_F18_REVIEW",label:"Fuente 18"}),"f18");
assert.equal(mod.sourceForModule({key:"IDEA_TELARANA_SOURCE03_EDITORIAL",label:"Fuente 03"}),"f3");
assert.equal(mod.sourceForModule({key:"IDEA_TELARANA_EPISODE_CEUTA_2026"}),"f2");
assert.equal(mod.sourceForModule({key:"IDEA_TELARANA_F48_EXTERNAL"}),"extra:f48-external","La investigación externa no debe contar como F48 original");
assert.equal(mod.sourceForModule({key:"IDEA_TELARANA_F49_CANDIDATE"}),"extra:f49-candidate");
const track=mod.createTracker(catalog);
const nodes0=[
 {id:"a",name:"Persona A"},{id:"b",name:"Persona B"},{id:"ref",name:"Archivo OneNote"}
],edges0=[{id:"base",a:"a",b:"ref",type:"Archivo"}];
track.register("archive:onenote","Base OneNote",{nodes:nodes0,edges:edges0},[],[],nodes0,edges0);
const nodes1=[...nodes0,{id:"c",name:"Persona C"}];
const edges1=[...edges0,{id:"e18",a:"a",b:"c",type:"Entrevista"}];
const raw18={nodes:[{id:"a18",name:"Persona A"},{id:"c",name:"Persona C"}],edges:[{id:"e18",a:"a18",b:"c",type:"Entrevista"}]};
track.register("f18","Fuente 18",raw18,nodes0.map(n=>n.id),edges0.map(e=>e.id),nodes1,edges1);
const nodes2=[...nodes1,{id:"d",name:"Organización D"}];
const edges2=[...edges1,{id:"e21",a:"a",b:"d",type:"Documento"}];
const raw21={nodes:[{id:"a21",name:"Persona A"},{id:"d",name:"Organización D"}],edges:[{id:"e21",a:"a21",b:"d",type:"Documento"}]};
track.register("f21","Fuente 21",raw21,nodes1.map(n=>n.id),edges1.map(e=>e.id),nodes2,edges2);
const all=track.filter(nodes2,edges2,null);
assert.equal(all.nodes.length,5);assert.equal(all.edges.length,3);
const only18=track.filter(nodes2,edges2,new Set(["f18"]));
assert.deepEqual([...only18.nodes.map(x=>x.id)].sort(),["a","c"]);
assert.deepEqual(only18.edges.map(x=>x.id),["e18"]);
const only21=track.filter(nodes2,edges2,new Set(["f21"]));
assert.deepEqual([...only21.nodes.map(x=>x.id)].sort(),["a","d"]);
assert.deepEqual(only21.edges.map(x=>x.id),["e21"]);
const both=track.filter(nodes2,edges2,new Set(["f18","f21"]));
assert.deepEqual([...both.nodes.map(x=>x.id)].sort(),["a","c","d"]);
assert.deepEqual(both.edges.map(x=>x.id),["e18","e21"]);
assert.equal(track.filter(nodes2,edges2,new Set()).nodes.length,0,"Deseleccionar todas oculta todo");
assert.equal(nodes2.length,5,"El filtrado no debe mutar el grafo canónico");
assert.equal(edges2.length,3);
const f18=track.entries().find(x=>x.id==="f18"),f22=track.entries().find(x=>x.id==="f22");
assert(f18.available&&f18.nodes===2&&f18.edges===1,"Fuente con datos debe ser seleccionable");
assert(!f22.available,"Fuente todavía sin módulo no puede mostrar entidades ficticias");
class Elem{
 constructor(tag="div"){this.tagName=tag;this.children=[];this.value="";this.checked=false;this.disabled=false;this.hidden=false;this.attrs={};this.events={};this.className="";this.textContent="";}
 setAttribute(k,v){this.attrs[k]=String(v)}
 addEventListener(k,fn){this.events[k]=fn}
 contains(e){return e===this||this.children.includes(e)}
 appendChild(e){this.children.push(e);return e}
 replaceChildren(...e){this.children=e}
 append(...e){this.children.push(...e)}
 focus(){this.focused=true}
 event(k,v={}){assert(this.events[k],"Handler no encontrado: "+k);this.events[k].call(this,v)}
}
const document={events:{},createElement:t=>new Elem(t),addEventListener(k,fn){this.events[k]=fn}};
context.document=document;
const opts={engine:track,button:new Elem("button"),panel:new Elem("div"),search:new Elem("input"),list:new Elem(),summary:new Elem(),allButton:new Elem("button"),noneButton:new Elem("button"),onChange:()=>{changes++}};
let changes=0;
opts.panel.hidden=true;
const ui=mod.mount(opts);
assert.equal(ui.keys(),null,"Inicialmente todas las fuentes");
const find18=()=>opts.list.children.find(x=>x.children?.some(y=>y.value==="f18"));
const f18Row=find18();
assert(f18Row);
const checkbox=f18Row.children[0];
assert(checkbox.checked&&!checkbox.disabled);
const f22Row=opts.list.children.find(x=>x.children?.some(y=>y.value==="f22"));
assert(f22Row.children[0].disabled,"Deshabilitar entradas sin grafo");
checkbox.checked=false;checkbox.event("change");
assert(ui.isFiltering()&&!ui.keys().has("f18"));
assert.equal(changes,1);
opts.noneButton.event("click");
assert.equal(ui.keys().size,0);
opts.allButton.event("click");
assert.equal(ui.keys(),null);
opts.button.event("click");
assert.equal(opts.panel.hidden,false);assert.equal(opts.button.attrs["aria-expanded"],"true");
document.events.keydown({key:"Escape",stopPropagation(){}});
assert.equal(opts.panel.hidden,true);
opts.search.value="fuente 21";opts.search.event("input");
assert(opts.list.children.some(x=>x.children?.[0]?.value==="f21")===false,"Buscar por número F21 (no por prefijo fuente)");
opts.search.value="f21";opts.search.event("input");
assert.equal(opts.list.children.length,1,"Buscar por ID de fuente");
assert.equal(opts.list.children[0].children[0].value,"f21");
// El selector visible junto a «Tema» filtra el ORBE 3D, la Vista 2D y el listado.
const typeNodes=[
 {id:"p1",name:"Persona 1",kind:"Persona"},{id:"p2",name:"Persona 2",kind:"Persona"},
 {id:"org",name:"Organización",kind:"Organización"},{id:"inst",name:"Institución",kind:"Institución"},
 {id:"src",name:"Podcast",kind:"Fuente"},{id:"place",name:"Lugar",kind:"Lugar"}
];
const typeEdges=[
 {id:"p1-p2",a:"p1",b:"p2"},{id:"p1-org",a:"p1",b:"org"},
 {id:"org-inst",a:"org",b:"inst"},{id:"p1-src",a:"p1",b:"src"},
 {id:"p1-place",a:"p1",b:"place"}
];
const beforeTypeJson=JSON.stringify({typeNodes,typeEdges});
assert.equal(mod.entityType(typeNodes[2]),"Institución / organización");
assert.equal(mod.entityType(typeNodes[3]),"Institución / organización");
assert.equal(mod.entityType({kind:"Publicación"}),"Fuente","Las entrevistas publicadas no pueden escapar al filtro Fuente");
assert.equal(mod.entityType({kind:"Podcast"}),"Fuente");
assert.equal(mod.entityType({kind:"Episodio"}),"Fuente");
assert.equal(mod.entityType({kind:"Documento"}),"Fuente");
assert.equal(mod.entityType({kind:"Estudio"}),"Fuente");
assert.equal(mod.entityType({kind:"Texto"}),"Fuente");
assert.equal(mod.entityType({kind:"Obra"}),"Fuente");
assert.equal(mod.entityType({kind:"Artículo"}),"Fuente");
assert.equal(mod.entityType({kind:"Grabación audiovisual"}),"Fuente");
assert.equal(mod.entityType({kind:"Declaración"}),"Declaración","Una declaración no es un documento fuente");
assert.equal(mod.entityType({kind:"Persona"}),"Persona");
const source07Text=fs.readFileSync("la-telarana/podcast-wild-312-chicote.js","utf8");
const source07=JSON.parse(source07Text.split("window.IDEA_TELARANA_SOURCE07_PODCAST = ")[1].trim().replace(/;$/,""));
const episode312=source07.nodes.find(n=>n.id==="twp312-episode");
assert(episode312&&episode312.kind==="Publicación","Reproducir exactamente el nodo de la captura");
assert.equal(mod.entityType(episode312),"Fuente","El Wild Project #312 debe aparecer bajo Fuente");
const filteredSource07=mod.filterByTypes(source07.nodes,source07.edges,new Set(["Persona","Institución / organización","Acontecimiento","Tema"]));
assert(!filteredSource07.nodes.some(n=>n.id==="twp312-episode"),
 "Desmarcar Fuente debe eliminar el Wild Project #312 en 3D y 2D");
assert(!filteredSource07.edges.some(e=>e.a==="twp312-episode"||e.b==="twp312-episode"),
 "Desmarcar Fuente debe retirar sus aristas, sin vínculos colgantes");
assert(source07.nodes.some(n=>n.id==="twp312-episode"&&n.kind==="Publicación"),
 "No mutar el tipo original de la fuente");
assert.equal(mod.entityType({kind:"Fuente"}),"Fuente");
assert.equal(mod.entityType({kind:"País"}),"País");
// Taxonomía cerrada y estable: la incorporación de subtipos no amplía el selector.
const expectedGroups={
 "Persona": [
  "Persona anonimizada",
  "Magistrado",
  "Personaje"
 ],
 "Institución / organización": [
  "Institución judicial",
  "Organización criminal",
  "Órgano parlamentario",
  "Tribunal",
  "Unidad militar"
 ],
 "Empresa": [
  "Empresa"
 ],
 "País": [
  "Estado",
  "País"
 ],
 "Lugar": [
  "Lugar",
  "Territorio",
  "Instalación"
 ],
 "Fuente": [
  "Documento financiero oficial",
  "Publicación",
  "Episodio",
  "Estudio",
  "Obra",
  "Archivo audiovisual",
  "Informe de fiscalización"
 ],
 "Acontecimiento": [
  "Evento",
  "Período",
  "Resultado electoral oficial"
 ],
 "Proceso / actuación": [
  "Procedimiento",
  "Procedimiento civil",
  "Procedimiento judicial",
  "Proceso geológico",
  "Proceso histórico",
  "Actuación procesal referida",
  "Operación financiera",
  "Investigación periodística"
 ],
 "Norma / acuerdo": [
  "Norma",
  "Marco jurídico",
  "Resolución judicial referida por prensa",
  "Política pública"
 ],
 "Declaración": [
  "Declaración judicial referida por prensa",
  "Afirmación de entrevista",
  "Testimonio periodístico"
 ],
 "Hipótesis / alegación": [
  "Hipótesis histórica",
  "Alegación no verificada"
 ],
 "Tema": [
  "Problema institucional",
  "Concepto religioso",
  "Religión"
 ],
 "Colectivo": [
  "Grupo social",
  "Civilización",
  "Colectivo profesional militar"
 ],
 "Objeto / tecnología": [
  "Objeto",
  "Técnica de intrusión",
  "Método",
  "Producto",
  "Animal"
 ],
 "Otro": [
  "Tipo futuro no previsto",
  ""
 ]
};
assert.equal(mod.entityTypes.length,15);
assert.equal(new Set(mod.entityTypes).size,15);
for(const [category,kinds] of Object.entries(expectedGroups)){
 for(const kind of kinds)assert.equal(mod.entityType({kind}),category,kind);
}
const allRawKinds=new Set();
for(const file of fs.readdirSync("la-telarana").filter(name=>name.endsWith(".js"))){
 const code=fs.readFileSync("la-telarana/"+file,"utf8");
 for(const match of code.matchAll(/(?:["']?kind["']?)\s*:\s*["']([^"'\n]+)["']/g))allRawKinds.add(match[1]);
}
const allCategories=new Set([...allRawKinds].map(kind=>mod.entityType({kind})));
assert(allCategories.size<=15,"El catálogo completo no puede crear más de 15 tipos");
assert([...allCategories].every(category=>mod.entityTypes.includes(category)));
const allTypes=mod.filterByTypes(typeNodes,typeEdges,null);
assert.equal(allTypes.nodes.length,6);assert.equal(allTypes.edges.length,5);
const onlyPerson=mod.filterByTypes(typeNodes,typeEdges,new Set(["Persona"]));
assert.deepEqual(onlyPerson.nodes.map(n=>n.id),["p1","p2"]);
assert.deepEqual(onlyPerson.edges.map(e=>e.id),["p1-p2"]);
const personAndOrg=mod.filterByTypes(typeNodes,typeEdges,new Set(["Persona","Institución / organización"]));
assert.deepEqual(personAndOrg.nodes.map(n=>n.id),["p1","p2","org","inst"]);
assert.deepEqual(personAndOrg.edges.map(e=>e.id),["p1-p2","p1-org","org-inst"]);
assert.equal(mod.filterByTypes(typeNodes,typeEdges,new Set()).nodes.length,0);
assert.equal(JSON.stringify({typeNodes,typeEdges}),beforeTypeJson,"El filtro no altera el catálogo canónico");
let typeChanges=0,scopeTypes={nodes:typeNodes,edges:typeEdges};
const typeOpts={
 button:new Elem("button"),panel:new Elem("div"),list:new Elem("div"),summary:new Elem("p"),
 allButton:new Elem("button"),noneButton:new Elem("button"),closeButton:new Elem("button"),
 getData:()=>scopeTypes,onChange:()=>{typeChanges++}
};
typeOpts.panel.hidden=true;
const typeUI=mod.mountTypes(typeOpts);
assert.equal(typeUI.keys(),null,"Por defecto todos los tipos seleccionados");
assert.equal(typeOpts.list.children.length,4,"Institución y Organización deben agruparse");
assert.equal(typeOpts.button.textContent,"Tipos · todos");
const checkboxFor=kind=>{
 const row=typeOpts.list.children.find(r=>r.children[0]?.value===kind);
 assert(row,"Falta checkbox de "+kind);return row.children[0]
};
typeOpts.button.event("click");
assert.equal(typeOpts.panel.hidden,false);
assert.equal(typeOpts.button.attrs["aria-expanded"],"true");
checkboxFor("Fuente").checked=false;checkboxFor("Fuente").event("change");
assert(typeUI.keys()&&!typeUI.keys().has("Fuente"));
assert.equal(mod.filterByTypes(typeNodes,typeEdges,typeUI.keys()).nodes.length,5);
typeOpts.noneButton.event("click");
assert.equal(typeUI.keys().size,0,"Ninguno oculta también las relaciones");
assert.equal(mod.filterByTypes(typeNodes,typeEdges,typeUI.keys()).edges.length,0);
checkboxFor("Persona").checked=true;checkboxFor("Persona").event("change");
assert.equal(mod.filterByTypes(typeNodes,typeEdges,typeUI.keys()).nodes.length,2);
checkboxFor("Institución / organización").checked=true;checkboxFor("Institución / organización").event("change");
assert.equal(mod.filterByTypes(typeNodes,typeEdges,typeUI.keys()).nodes.length,4,"Selección múltiple persona + institución");
assert.equal(mod.filterByTypes(typeNodes,typeEdges,typeUI.keys()).edges.length,3,"Conservar solo enlaces entre nodos visibles");
typeOpts.allButton.event("click");
assert.equal(typeUI.keys(),null);
assert.equal(mod.filterByTypes(typeNodes,typeEdges,typeUI.keys()).nodes.length,6);
scopeTypes={nodes:typeNodes.filter(n=>n.kind==="Persona"),edges:typeEdges.filter(e=>e.id==="p1-p2")};
typeUI.refresh();
assert.equal(typeOpts.list.children.length,1,"Adaptarse a las fuentes seleccionadas");
assert.equal(typeOpts.summary.textContent.includes("2 entidades"),true);
scopeTypes={nodes:typeNodes,edges:typeEdges};typeUI.refresh();
typeOpts.closeButton.event("click");
assert.equal(typeOpts.panel.hidden,true);
assert(typeChanges>=5);
assert(html.includes('id="entity-type-filter-toggle"')&&html.includes('id="entity-type-filter-panel"'));
assert(html.includes('id="entity-type-filter-list"')&&html.includes('id="entity-type-filter-all"')&&html.includes('id="entity-type-filter-none"'));
assert(html.includes('typeControls=window.IdeaLabSourceFilters.mountTypes'));
assert(html.includes('filterByTypes(subset.nodes,subset.edges,typeControls.keys())'));
assert(html.includes('graph3d.setData(shownData.nodes,shownData.edges)'));
assert(html.includes('shownData=visibleGraph()')&&html.includes('engine.filterByTopic(subset.nodes,subset.edges,'));
assert(html.includes('filterBySelection(shownData.nodes,shownData.edges,selection)'),"Seleccionar debe filtrar a vecindario");
assert(html.includes('searchableData=shownData'),"Buscar debe alcanzar al catálogo filtrado, no solo al vecindario");
assert(html.includes('renderGraph(q)'));
assert(html.includes('renderGallery(q)'));
assert(/src="\.\/source-filter\.js\?v=[^"]+"/.test(html),"El filtro debe cargarse con versión de caché");
assert.equal(typeof mod.scoreProgress,"function","El índice editorial dinámico debe estar disponible");
assert(/src="\.\/graph-3d\.js\?v=[^"]+"/.test(html));
assert(html.includes('id="source-filter-toggle"')&&html.includes('id="source-filter-panel"'));
assert(html.includes('id="inspector-drawer-close"')&&html.includes('aria-label="Deseleccionar entidad o relación"'));
assert(html.includes('$("inspector-drawer-close").hidden=!selection'));
assert(html.includes('$("inspector-drawer-close").addEventListener("click",clearCurrentSelection)'));
assert(html.includes('sourceTracker.register(sourceKey,label,rawDocument'));
assert(html.includes('return sourceTracker&&sourceControls?sourceTracker.filter('));
assert(html.includes('graph3d.setData(shownData.nodes,shownData.edges)'));
assert(html.includes('localDiagram.update(shownData.nodes,shownData.edges,selection)'));
assert(html.includes('engine.compute(shownData.nodes,shownData.edges'));
assert(html.includes("sourceControls=window.IdeaLabSourceFilters.mount"));
const inline=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(x=>x.includes("var DEMO="));
assert.equal(inline.length,1,"Script inline principal único");
new vm.Script(inline[0],{filename:"la-telarana/index.html",timeout:5000});
console.log("OK: "+catalog.length+" fuentes, selección múltiple/ninguna/todas, provenance de nodos fusionados, no relaciones ajenas, cierre de ficha y sintaxis JS.");


/* El cuaderno de investigación debe respetar el mismo filtro que el orbe.
   Regresión concreta: Zapatero, F93 seleccionada, con informes antiguos de F09/F24. */
const f93Context={window:{}};
vm.runInNewContext(fs.readFileSync("la-telarana/fuente-93-espinosa-monteros.js","utf8"),f93Context);
const review93=f93Context.window.IDEA_TELARANA_F93_REVIEW;
const zap93=review93.nodes.find(n=>n.id==="on-jose-luis-rodriguez-zapatero");
assert.equal(zap93.podcastNotes.length,6);
assert.deepEqual(Array.from(zap93.podcastNotes,n=>n.timeSec),[1702,1756,2534,4147,5203,5257]);
assert(zap93.podcastNotes.every(n=>n.audioVerified===false&&n.transcriptVerified&&n.transcriptSource.includes("231fdeXwCus")));
const scopedTrack=mod.createTracker(catalog);
scopedTrack.register("f93","Fuente 93",review93,[],[],review93.nodes,review93.edges);
const otherNotes=[
 {episodeId:"idealab-f24-ejemplo",title:"Nota anterior F24",text:"Nota antigua",source:"https://example.org/otra"},
 {episodeId:"idealab-f09-ejemplo",title:"Nota anterior F09",text:"Otra nota antigua",source:"https://example.org/otra"}
];
const mergedZap={...zap93,podcastNotes:[...otherNotes,...zap93.podcastNotes],archiveNote:"Archivo histórico fuera de selección"};
assert.equal(scopedTrack.filterEvidence(mergedZap.podcastNotes,new Set(["f93"])).length,6);
assert.equal(scopedTrack.filterEvidence(mergedZap.podcastNotes,new Set(["f24","f93"])).length,7);
assert.equal(scopedTrack.filterEvidence(mergedZap.podcastNotes,null).length,8);
assert.equal(scopedTrack.filterEvidence(mergedZap.podcastNotes,new Set()).length,0);
assert.equal(scopedTrack.evidenceSourceKey({episodeId:"idealab-f93-aladetres",source:"https://www.boe.es/eli/es/l/2007/11/15/35"}),"f93");
assert.equal(scopedTrack.evidenceSourceKey({source:"https://www.youtube.com/watch?v=ZZZZZZZZZZZ"}),null);
let selectedScope=new Set(["f93"]);
const reports={sources:{"24":[{statement:"Informe antiguo F24"}],"09":[{statement:"Informe antiguo F09"}]}};
const inspectorContext={
 window:{IDEA_TELARANA_PERSON_SOURCE_REPORTS:{sourceLabels:{"24":"Otra fuente 24","09":"Otra fuente 9"},sourceUrls:{"24":"https://example.org/24","09":"https://example.org/09"},sourceIds:{"24":"idealab-f24-ejemplo","09":"idealab-f09-ejemplo"}}},
 sourceTracker:scopedTrack,sourceControls:{keys:()=>selectedScope},personReport:()=>reports,
 N:(tag,txt,cls)=>{let e=new Elem(tag);e.className=cls||"";e.textContent=txt||"";return e},
 youtubeTimeLabel:s=>String(s),podcastSourceLink:(parent,url,title)=>{let a=new Elem("a");a.href=url;a.textContent=title;parent.append(a)}
};
const inspectorStart=html.indexOf("function activeEvidenceSources(){");
const inspectorEnd=html.indexOf("function relationStatusLabel(edge){",inspectorStart);
assert(inspectorStart>=0&&inspectorEnd>inspectorStart);
vm.runInNewContext(html.slice(inspectorStart,inspectorEnd),inspectorContext);
function walk(el){return [el,...el.children.flatMap(walk)]}
let panel93=new Elem();
inspectorContext.showPersonResearch(panel93,mergedZap);
let visible93=walk(panel93);
assert.equal(visible93.filter(x=>x.className==="podcast-entry").length,6);
assert(visible93.some(x=>x.textContent.includes("F93 · Aladetres")));
assert(!visible93.some(x=>/Informe antiguo|Archivo histórico|Nota antigua|Otra nota antigua/.test(x.textContent)));
assert(visible93.some(x=>x.href?.includes("231fdeXwCus&t=5203s")),"El cheque bebé debe enlazar el minuto original además del BOE");
assert(visible93.some(x=>x.href==="https://www.boe.es/eli/es/l/2007/11/15/35"));
selectedScope=new Set(["f24"]);panel93=new Elem();inspectorContext.showPersonResearch(panel93,mergedZap);
assert(walk(panel93).some(x=>x.textContent==="Informe antiguo F24"));
assert(!walk(panel93).some(x=>x.textContent.includes("Cheque bebé")));
selectedScope=new Set(["f93","f24"]);panel93=new Elem();inspectorContext.showPersonResearch(panel93,mergedZap);
assert(walk(panel93).some(x=>x.textContent==="Informe antiguo F24"));
assert(walk(panel93).some(x=>x.textContent.includes("Cheque bebé")));
assert(!walk(panel93).some(x=>x.textContent==="Informe antiguo F09"));
selectedScope=new Set(["f22"]);panel93=new Elem();inspectorContext.showPersonResearch(panel93,mergedZap);
assert(walk(panel93).some(x=>x.textContent.includes("No hay declaraciones específicas")));
assert(!walk(panel93).some(x=>x.className==="podcast-entry"));
assert(html.includes("if(selection)inspect(); // Recalcular cuaderno"));
console.log("OK: cuaderno por fuentes seleccionadas, seis pasajes Zapatero F93, minuto original y contraste separado.");
