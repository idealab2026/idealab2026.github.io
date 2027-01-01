/* Regresión: subgrafo 2D de primer grado y navegación accesible. */
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const html=fs.readFileSync("la-telarana/index.html","utf8");
const script=fs.readFileSync("la-telarana/local-relations-2d.js","utf8");
const window={ResizeObserver:class {constructor(fn){this.fn=fn}observe(el){el.resize=this.fn}}};
class FakeElement{
 constructor(tag="div"){this.tagName=tag;this.children=[];this.attrs={};this.listeners={};this.classNames=new Set();this.hidden=false;this.textContent="";this.checked=false;this.disabled=false;this.classList={
  add:(x)=>this.classNames.add(x),
  remove:(x)=>this.classNames.delete(x),
  contains:(x)=>this.classNames.has(x),
  toggle:(x)=>{if(this.classNames.has(x)){this.classNames.delete(x);return false}this.classNames.add(x);return true}
 };}
 setAttribute(key,val){this.attrs[key]=String(val)}
 appendChild(value){this.children.push(value);return value}
 replaceChildren(...items){this.children=items}
 addEventListener(name,fn){this.listeners[name]=fn}
 dispatch(name,arg={}){assert(this.listeners[name],"No listener "+name);this.listeners[name].call(this,arg)}
}
const document={createElementNS:(ns,tag)=>{assert.equal(ns,"http://www.w3.org/2000/svg");return new FakeElement(tag)},createElement:tag=>new FakeElement(tag)};
vm.runInNewContext(fs.readFileSync("la-telarana/source-filter.js","utf8"),{window,document,Map,Set,Array,String,Math},{timeout:10000});
vm.runInNewContext(script,{window,document,Map,Set,Array,String,Math}, {timeout:10000});
const service=window.IdeaLabLocalRelations;
assert(service?.buildNeighborhood&&service?.create);
assert(!/id="local-(prev|next|page)"|local-pager/.test(html));
const nodes=[{id:"a",name:"Centro",kind:"Persona"},{id:"b",name:"Vecino B",kind:"Persona"},{id:"c",name:"Segundo salto",kind:"Organización"},{id:"d",name:"Vecino D",kind:"Organización"},{id:"f",name:"Podcast 1",kind:"Fuente"}];
const edges=[
 {id:"ab1",a:"a",b:"b",type:"Trabajo",confidence:"documentado",claimStatus:"hecho_verificado_independiente"},
 {id:"ab2",a:"a",b:"b",type:"Declaración",confidence:"hipotesis"},
 {id:"bc",a:"b",b:"c",type:"Segundo salto",confidence:"documentado"},
 {id:"ad",a:"d",b:"a",type:"Investigación",confidence:"indicio"},
 {id:"af",a:"a",b:"f",type:"Mención en fuente"},
 {id:"ghost",a:"a",b:"missing",type:"Arista huérfana"}
];
const mention=e=>e.type==="Mención en fuente";
const close=service.buildNeighborhood(nodes,edges,"a",false,mention);
assert.equal(close.totalEdges,3);
assert.equal(close.excludedMentions,1);
assert.equal(close.neighbors.length,2);
assert(close.neighbors.some(n=>n.node.id==="b"&&n.edges.length===2));
assert(!close.neighbors.some(n=>n.node.id==="c"),"Segundo grado incluido indebidamente");
const withMentions=service.buildNeighborhood(nodes,edges,"a",true,mention);
assert.equal(withMentions.neighbors.length,3);
assert.equal(withMentions.totalEdges,4);
assert.equal(service.relationTier(edges[0]),"verified");
assert.equal(service.relationTier(edges[1]),"hypothesis");
const heard={sheetProfile:true,claimStatus:"relato",confidence:"hipotesis",podcastNotes:[{audioVerified:true,speaker:"Locutora"}]};
const label=vm.runInNewContext("("+html.slice(html.indexOf("function relationStatusLabel(edge){"),html.indexOf("/* Hitos fechados"))+")",{isSourceMentionEdge:()=>false});
assert.equal(service.relationTier(heard),"source");
assert.equal(label(heard),"Testimonio atribuido");
heard.podcastNotes[0].audioVerified=false;
assert.equal(service.relationTier(heard),"hypothesis");
assert.equal(label(heard),"Hipótesis");
assert.equal(service.relationTier(edges[3]),"indication");
assert.equal(service.groupTier([edges[0],edges[1]]),"mixed");
const original=JSON.stringify({nodes,edges});
const $=()=>new FakeElement();
let clickedNode=null,clickedEdge=null;
const params={panel:$(),svg:$(),heading:$(),summary:$(),count:$(),mentions:$(),minimize:$(),isSourceMention:mention,
 onSelectNode:id=>{clickedNode=id},onSelectEdge:id=>{clickedEdge=id}};
params.svg.parentElement={clientWidth:960};
const panel=service.create(params);
panel.update(nodes,edges,{kind:"node",id:"a"});
assert.equal(params.panel.hidden,false);
assert.equal(params.heading.textContent,"Centro");
assert(params.summary.textContent.includes("2 vecinos directos"));
assert.equal(params.count.textContent,"Entidades vecinas: 2");
assert.equal(params.svg.attrs["aria-label"].includes("2 entidades vecinas"),true);
const cards=params.svg.children.filter(x=>x.attrs.class?.startsWith("local-node"));
assert.equal(cards.length,3,"Centro más dos vecinos directos");
const neighbor=cards.find(g=>g.children.some(c=>c.tagName==="title"&&c.textContent.startsWith("Vecino B")));
neighbor.dispatch("click");
assert.equal(clickedNode,"b","Click en nodo vecino navega al controlador");
const pills=params.svg.children.filter(x=>x.attrs.class?.startsWith("local-edge-pill"));
assert.equal(pills.length,3,"Dos vínculos distintos con Vecino B deben tener etiquetas y accesos independientes");
pills.find(p=>p.children.some(c=>c.tagName==="title"&&c.textContent.includes("Trabajo"))).dispatch("click");
assert(clickedEdge==="ab1","Click en conexión abre la ficha de la relación");
panel.update(nodes,edges,{kind:"edge",id:"ab1"});
assert.equal(params.heading.textContent,"Centro","Seleccionar arista conserva el centro cuando es adyacente");
params.mentions.checked=true;params.mentions.dispatch("change");
assert(params.summary.textContent.includes("3 vecinos directos"),"Checkbox activa las menciones explícitamente");
params.minimize.dispatch("click");
assert(params.panel.classList.contains("is-collapsed")&&params.minimize.attrs["aria-expanded"]==="false","Contraer no borra selección");
panel.update([],[],null);
assert.equal(params.panel.hidden,true,"Sin selección no debe quedar esquema obsoleto");
// Caso real observado: Rubén Gisbert tiene únicamente menciones de fuente; no debe aparecer solo.
const mentionOnlyNodes=[
 {id:"gisbert",name:"Rubén Gisbert",kind:"Persona",subtitle:"Comunicador y abogado español"},
 {id:"source1",name:"Entrevista F18",kind:"Fuente"},
 {id:"source2",name:"Entrevista F16",kind:"Fuente"},
 {id:"source3",name:"Documento F18",kind:"Fuente"}
];
const mentionOnlyEdges=[1,2,3].map((n)=>({id:"mention"+n,a:"gisbert",b:"source"+n,type:"Mención en fuente"}));
const mentionEvidence=(edge)=>edge.type==="Mención en fuente";
const emptySubstantive=service.buildNeighborhood(mentionOnlyNodes,mentionOnlyEdges,"gisbert",false,mentionEvidence);
assert.equal(emptySubstantive.totalEdges,0,"El estado probatorio sigue sin incluir enlaces de mera mención");
const autoOpts={...params,mentions:new FakeElement(),minimize:new FakeElement(),panel:new FakeElement(),svg:new FakeElement(),heading:new FakeElement(),summary:new FakeElement(),count:new FakeElement(),isSourceMention:mentionEvidence};
const autoPanel=service.create(autoOpts);
autoPanel.update(mentionOnlyNodes,mentionOnlyEdges,{kind:"node",id:"gisbert"});
assert.equal(autoOpts.mentions.checked,true,"La vista debe activar menciones automáticamente si no hay vínculos sustantivos");
assert.equal(autoOpts.svg.children.filter(c=>c.attrs.class?.startsWith("local-node")).length,4,"Centro + tres fuentes deben renderizarse");
assert(autoOpts.summary.textContent.includes("3 menciones en fuentes")&&autoOpts.summary.textContent.includes("sin vínculos sustantivos"),"No confundir mención y relación sustantiva");
assert.equal(autoOpts.svg.attrs.height,"307","El SVG debe ajustar su tamaño intrínseco al viewBox, sin huecos verticales");
assert(autoOpts.svg.children.some(c=>c.attrs.class?.includes("local-edge-pill mention")),"Las aristas de mera mención deben identificarse");
autoOpts.mentions.checked=false;autoOpts.mentions.dispatch("change");
assert(autoOpts.summary.textContent.includes("activa «Incluir menciones"),"Al desactivar las menciones, indicar cómo reactivar el esquema");
assert.equal(autoOpts.svg.children.filter(c=>c.attrs.class?.startsWith("local-node")).length,1);
autoPanel.update(nodes,edges,{kind:"node",id:"a"});
assert.equal(autoOpts.mentions.checked,false,"Al pasar a otro nodo con relaciones sustantivas vuelve el filtro normal");
assert.equal(autoOpts.svg.children.filter(c=>c.attrs.class?.startsWith("local-node")).length,3,"Las relaciones sustantivas siguen visibles");
// Etiquetas completas sin puntos suspensivos, con saltos de línea y acceso individual.
const fullLabels=[
 "Gobierno franquista en el exilio y antecedentes históricos documentados",
 "Investigación sobre las redes de acogida y protección diplomática",
 "Refugio en territorio extranjero durante la persecución política",
 "Protección oficial de las personas solicitantes de asilo"
];
const complexNodes=[{id:"root",name:"Entidad central"},{id:"n1",name:"Entidad relacionada 1"},{id:"n2",name:"Entidad relacionada 2"},{id:"n3",name:"Entidad relacionada 3"}];
const complexEdges=[
 {id:"full-1",a:"root",b:"n1",type:fullLabels[0],claimStatus:"hecho_verificado_independiente"},
 {id:"full-2",a:"root",b:"n1",type:fullLabels[1],confidence:"hipotesis"},
 {id:"full-3",a:"root",b:"n2",type:fullLabels[2],confidence:"indicio"},
 {id:"full-4",a:"root",b:"n3",type:fullLabels[3],confidence:"documentado"}
];
panel.update(complexNodes,complexEdges,{kind:"node",id:"root"});
const fullPills=params.svg.children.filter(g=>g.attrs.class?.startsWith("local-edge-pill"));
assert.equal(fullPills.length,4,"Cada relación debe tener un botón aunque dos conecten el mismo par");
for(let i=0;i<complexEdges.length;i++){
 const button=fullPills.find(g=>g.children.some(c=>c.tagName==="title"&&c.textContent.includes(fullLabels[i])));
 assert(button,"Relación completa ausente: "+fullLabels[i]);
 const lines=button.children.filter(c=>c.tagName==="text").map(c=>c.textContent);
 assert(lines.length>1,"El texto extenso debe representarse en varias líneas: "+fullLabels[i]);
 assert.equal(lines.join(" "),fullLabels[i],"Ningún fragmento del nombre puede omitirse ni sustituirse por elipsis");
 assert(lines.every(line=>!line.includes("…")),"No recortar palabras de las relaciones");
 assert(button.children.some(c=>c.tagName==="rect"&&Number(c.attrs.width)>=250&&Number(c.attrs.height)>31),"Ajustar el rectángulo a la longitud del texto");
 button.dispatch("click");assert.equal(clickedEdge,complexEdges[i].id,"Cada arista debe ser seleccionable por separado");
}
const labelRects=fullPills.map(g=>g.children.find(c=>c.tagName==="rect"));
const neighborCards=params.svg.children.filter(g=>g.attrs.class==="local-node");
assert.equal(neighborCards.length,3);
const firstCardY=Number(neighborCards[0].children.find(c=>c.tagName==="rect").attrs.y);
assert(labelRects.every(c=>Number(c.attrs.y)+Number(c.attrs.height)<firstCardY),"La etiqueta más larga no debe chocar con las tarjetas");
assert(Number(params.svg.attrs.height)>307,"La fila debe crecer dinámicamente al haber varias relaciones extensas");
const longWord="ContrarrevolucionariamenteSuperdocumentalmenteIdentificada";
assert.equal(service.wrapRelationLabel(longWord,18).join(""),longWord,"Palabra sin espacios: representar todos sus caracteres");

// Caso real del Duque de Lerma: los nombres y subtítulos largos deben verse completos en cada tarjeta.
const lermaCards=[
 {id:"f04-rey",name:"Felipe III",kind:"Persona",subtitle:"Mención del episodio",displaySubtitle:"Rey de España entre 1598 y 1621, hijo de Felipe II y de Ana de Austria."},
 {id:"f04-compraventas",name:"Compraventas de propiedades de Lerma a la Corona (1601)",kind:"Acontecimiento",subtitle:"Mención del episodio",displaySubtitle:"Operaciones de compraventa de inmuebles documentadas en el Archivo General de Simancas."},
 {id:"f04-lerma",name:"Francisco Gómez de Sandoval y Rojas, duque de Lerma",kind:"Persona",subtitle:"Valido de Felipe III (1598–1618) · 1553–1625"},
 {id:"f04-corte",name:"Traslado de la Corte a Valladolid (1601–1606)",kind:"Acontecimiento",subtitle:"Cambio de sede de la Corte durante Felipe III"}
];
const lermaEdges=[
 {id:"f04-compraventas-edge",a:"f04-rey",b:"f04-compraventas",type:"Comprador por la Corona"},
 {id:"f04-lerma-edge",a:"f04-rey",b:"f04-lerma",type:"Valido del monarca"},
 {id:"f04-corte-edge",a:"f04-rey",b:"f04-corte",type:"Traslado de la Corte durante su reinado"}
];
panel.update(lermaCards,lermaEdges,{kind:"node",id:"f04-rey"});
const renderedCards=params.svg.children.filter(g=>g.attrs.class?.startsWith("local-node"));
assert.equal(renderedCards.length,4);
for(const node of lermaCards){
 const card=renderedCards.find(g=>g.children.some(child=>child.tagName==="title"&&child.textContent.includes(node.name)));
 assert(card,"Tarjeta ausente: "+node.name);
 const titleLines=card.children.filter(child=>child.attrs.class==="local-name").map(child=>child.textContent);
 const subtitleLines=card.children.filter(child=>child.attrs.class==="local-sub").map(child=>child.textContent);
 assert.equal(titleLines.join(" "),node.name,"El nombre debe aparecer completo dentro de la tarjeta: "+node.id);
 const description=node.displaySubtitle||node.subtitle;
 assert.equal(subtitleLines.join(" "),description,"El subtítulo debe aparecer completo dentro de la tarjeta: "+node.id);
 assert.equal(card.children.find(child=>child.tagName==="title").textContent,node.name+" · "+description);
 assert(titleLines.every(line=>!line.includes("…"))&&subtitleLines.every(line=>!line.includes("…")),
  "No insertar elipsis en la tarjeta: "+node.id);
 const rect=card.children.find(child=>child.tagName==="rect");
 const lastBaseline=Math.max(...card.children.filter(child=>child.tagName==="text").map(child=>Number(child.attrs.y)));
 assert(lastBaseline<Number(rect.attrs.y)+Number(rect.attrs.height),
  "Todo el texto debe quedar dentro del borde inferior: "+node.id);
 if(node.id!=="f04-rey"){
  assert(subtitleLines.length>1,"Subtítulo extenso debe permitir varias líneas: "+node.id);
 }
}
const lermaNeighborCards=renderedCards.filter(card=>card.attrs.class==="local-node");
const firstRowY=Math.min(...lermaNeighborCards.map(card=>Number(card.children.find(c=>c.tagName==="rect").attrs.y)));
assert(lermaNeighborCards.every(card=>Number(card.children.find(c=>c.tagName==="rect").attrs.y)===firstRowY),
 "Las tres tarjetas vecinas deben conservar la misma alineación vertical");
const tallestCard=Math.max(...lermaNeighborCards.map(card=>Number(card.children.find(c=>c.tagName==="rect").attrs.height)));
assert(tallestCard>90,"La fila debe aumentar su altura para mostrar contenido completo");
const edgePillsForLerma=params.svg.children.filter(g=>g.attrs.class?.startsWith("local-edge-pill"));
const cardsStartY=Number(lermaNeighborCards[0].children.find(c=>c.tagName==="rect").attrs.y);
assert(edgePillsForLerma.every(g=>{
 const rect=g.children.find(c=>c.tagName==="rect");
 return Number(rect.attrs.y)+Number(rect.attrs.height)<cardsStartY;
}),"Las etiquetas de relaciones no deben solaparse con tarjetas extendidas");
const extraNode={id:"f04-otro",name:"Otro vecino",kind:"Persona",subtitle:"Descripción breve"};
const extraEdges=[...lermaEdges,{id:"f04-otro-edge",a:"f04-rey",b:"f04-otro",type:"Relación adicional"}];
panel.update([...lermaCards,extraNode],extraEdges,{kind:"node",id:"f04-rey"});
const allCardRects=params.svg.children.filter(g=>g.attrs.class?.startsWith("local-node")&&g.attrs.class!=="local-node is-center")
 .map(g=>g.children.find(c=>c.tagName==="rect"));
const rowYs=[...new Set(allCardRects.map(rect=>Number(rect.attrs.y)))].sort((a,b)=>a-b);
assert.equal(rowYs.length,2,"Cuatro vecinos deben generar dos filas");
const row1Bottom=Math.max(...allCardRects.filter(rect=>Number(rect.attrs.y)===rowYs[0])
 .map(rect=>Number(rect.attrs.y)+Number(rect.attrs.height)));
assert(rowYs[1]>row1Bottom,"La segunda fila no puede montarse sobre tarjetas de altura variable");
const veryLongName="ExtraordinariamenteDocumentalmenteLarguísimoSinEspacios";
panel.update([{id:"longcenter",name:"Centro"},{id:"long",name:veryLongName,subtitle:"Nombre sin espacios"}],
 [{id:"longedge",a:"longcenter",b:"long",type:"Vínculo"}],{kind:"node",id:"longcenter"});
const unbroken=params.svg.children.find(g=>g.attrs.class==="local-node");
assert(unbroken);
const fragments=unbroken.children.filter(c=>c.attrs.class==="local-name").map(c=>c.textContent);
assert.equal(fragments.join(""),veryLongName,"Tampoco cortar palabras largas sin espacios");
assert(fragments.every(line=>!line.includes("…")),"No sustituir el final de una palabra larga por elipsis");

// El mapa crece hasta la última fila en las tres anchuras, sin saltarse ningún vecino.
const many=[{id:"a",name:"Centro"}],manyEdges=[];
for(let i=0;i<29;i++){many.push({id:"node-"+i,name:"Vecino "+String(i).padStart(2,"0")});manyEdges.push({id:"e-"+i,a:"a",b:"node-"+i,type:"Vínculo"})}
params.mentions.checked=false;params.mentions.dispatch("change");
panel.update(many,manyEdges,{kind:"node",id:"a"});
for(const [width,rows] of [[960,10],[640,15],[320,29],[960,10]]){
 params.svg.parentElement.clientWidth=width;
 params.svg.parentElement.resize();
 const allCards=params.svg.children.filter(g=>g.attrs.class==="local-node");
 const labels=params.svg.children.filter(g=>g.attrs.class?.startsWith("local-edge-pill"));
 assert.equal(allCards.length,29);
 assert.equal(labels.length,29);
 assert.equal(params.count.textContent,"Entidades vecinas: 29");
 const rects=allCards.map(g=>g.children.find(c=>c.tagName==="rect").attrs);
 assert.equal(new Set(rects.map(r=>r.y)).size,rows);
 const bottom=Math.max(...rects.map(r=>Number(r.y)+Number(r.height)));
 assert.equal(params.svg.attrs.viewBox,"0 0 "+width+" "+(bottom+35));
 assert.equal(Number(params.svg.attrs.height),bottom+35);
 assert(rects.every(r=>Number(r.x)>=0&&Number(r.x)+Number(r.width)<=width));
 allCards.at(-1).dispatch("click");
 labels.at(-1).dispatch("click");
 assert.equal(clickedNode,"node-28");
 assert.equal(clickedEdge,"e-28");
}
panel.update(many,manyEdges,{kind:"edge",id:"e-28"});
assert(params.svg.children.filter(g=>g.attrs.class?.startsWith("local-edge-pill")).at(-1).attrs.class.includes("is-selected"));
assert.equal(JSON.stringify({nodes,edges}),original,"Vista de solo lectura: no debe mutar el grafo");
// Multiselección de tipos sobre los vecinos directos, independiente del orbe 3D.
const typeNodes=[
 {id:"type-root",name:"Centro",kind:"Persona",subtitle:"Nodo seleccionado"},
 {id:"type-person",name:"Persona A",kind:"Persona"},
 {id:"type-org",name:"Institución A",kind:"Organización"},
 {id:"type-inst",name:"Institución B",kind:"Institución"},
 {id:"type-source",name:"Fuente C",kind:"Fuente"},
 {id:"type-place",name:"Lugar D",kind:"Lugar"}
];
const typeEdges=typeNodes.slice(1).map((node,i)=>({
 id:"type-edge-"+i,a:"type-root",b:node.id,
 type:node.kind==="Fuente"?"Mención en fuente":"Relación documentada"
}));
const typeOptions={
 panel:new FakeElement(),svg:new FakeElement(),heading:new FakeElement(),
 summary:new FakeElement(),count:new FakeElement(),mentions:new FakeElement(),minimize:new FakeElement(),
 typeSummary:new FakeElement(),typeOptions:new FakeElement(),
 typeAll:new FakeElement(),typeNone:new FakeElement(),
 isSourceMention:mention
};
const typePanel=service.create(typeOptions),originalTypeData=JSON.stringify({typeNodes,typeEdges});
const checkOf=kind=>{
 const label=typeOptions.typeOptions.children.find(node=>node.children[0]?.value===kind);
 assert(label,"Falta categoría disponible: "+kind);
 return label.children[0];
};
const visibleTypeCards=()=>typeOptions.svg.children.filter(node=>node.attrs.class?.startsWith("local-node"));
typePanel.update(typeNodes,typeEdges,{kind:"node",id:"type-root"});
assert.equal(typeOptions.typeOptions.children.length,4,"Agrupar Organización e Institución sin perder personas ni fuentes");
assert.equal(service.entityType({kind:"Organización"}),"Institución / organización");
assert.equal(service.entityType({kind:"Institución"}),"Institución / organización");
for(const kind of ["Procedimiento civil","Proceso geológico","Documento oficial","Persona anonimizada","Tipo nuevo","Hipótesis histórica","Institución militar"])assert.equal(service.entityType({kind}),window.IdeaLabSourceFilters.entityType({kind}),"La clasificación local y global debe ser idéntica");
assert(typeOptions.typeSummary.textContent.includes("todos"));
assert.equal(visibleTypeCards().length,5,"Centro más vecinos sustantivos; menciones inicialmente ocultas");
typeOptions.typeNone.dispatch("click");
assert.equal(visibleTypeCards().length,1,"Ninguna categoría: mantener solo el nodo central");
assert(typeOptions.summary.textContent.includes("selecciona al menos un tipo"));
assert.equal(typeOptions.count.textContent,"Sin relaciones inmediatas visibles");
assert(typeOptions.typeOptions.children.every(label=>!label.children[0].checked));
checkOf("Persona").checked=true;checkOf("Persona").dispatch("change");
assert.equal(visibleTypeCards().length,2,"Seleccionar una categoría deja solo la persona y el centro");
assert(typeOptions.typeSummary.textContent.includes("Tipo: Persona"));
checkOf("Institución / organización").checked=true;
checkOf("Institución / organización").dispatch("change");
assert.equal(visibleTypeCards().length,4,"Seleccionar dos categorías agrega ambas instituciones al resultado");
assert(typeOptions.summary.textContent.includes("3 vecinos directos"));
checkOf("Fuente").checked=true;checkOf("Fuente").dispatch("change");
assert.equal(visibleTypeCards().length,4,"El filtro de tipo no debe saltarse el filtro de menciones");
typeOptions.mentions.checked=true;typeOptions.mentions.dispatch("change");
assert.equal(visibleTypeCards().length,5,"Con menciones activadas aparece también la fuente");
assert(typeOptions.typeSummary.textContent.includes("3 de 4"));
typeOptions.typeAll.dispatch("click");
assert.equal(visibleTypeCards().length,6,"Todos recupera las cuatro categorías, incluida Lugar");
assert(typeOptions.typeOptions.children.every(label=>label.children[0].checked));
typeOptions.typeNone.dispatch("click");
assert.equal(visibleTypeCards().length,1);
typePanel.update(typeNodes,typeEdges,{kind:"node",id:"type-person"});
assert.equal(typeOptions.heading.textContent,"Persona A");
assert.equal(visibleTypeCards().length,1,"Conservar filtro activo al cambiar de entidad");
typePanel.update(typeNodes,typeEdges,{kind:"node",id:"type-root"});
assert.equal(visibleTypeCards().length,1,"Restaurar foco no debe borrar filtros elegidos");
typeOptions.typeAll.dispatch("click");
assert.equal(typeOptions.mentions.checked,false,"Al cambiar de centro sin decisión manual reciente se vuelve a evaluar la inclusión de menciones");
assert.equal(JSON.stringify({typeNodes,typeEdges}),originalTypeData,"El filtro no modifica los datos del grafo");
assert(html.includes('id="local-types"')&&html.includes('id="local-types-options"')&&html.includes('id="local-types-all"')&&html.includes('id="local-types-none"'));
assert(html.includes('typeOptions:$("local-types-options")')&&html.includes('typeSummary:$("local-types-summary")'));
assert(html.includes('id="local-relations"')&&html.includes('id="local-svg"')&&html.includes('id="local-mentions"'));
assert(html.includes("local-relations-2d.js?v=")&&html.includes("localDiagram.update(shownData.nodes,shownData.edges,selection)"),"El esquema debe recibir solamente los nodos y vínculos de las fuentes visibles");
assert(html.includes("function syncFullscreenLocal()")&&html.includes("syncFullscreenLocal();"));
assert(html.includes("graphPanel.appendChild(localPanel)")&&html.includes("localHome.insertBefore(localPanel,localNext)"));
assert(html.includes("var inspector=$(\"inspector\")")&&html.includes("syncFullscreenInspector();"),"Se conserva la ficha original");
assert(html.indexOf('class="graph-stack"')<html.indexOf('id="local-relations"')&&html.indexOf('id="local-relations"')<html.indexOf('id="inspector"'),"El esquema debe aparecer debajo del orbe y antes del inspector en el DOM");
assert(html.includes("Esquema 2D · un salto desde la selección"));
// Un episodio se cuenta una vez. Un renglón puede contener varias apariciones.
{
 const w={};vm.runInNewContext(fs.readFileSync("la-telarana/fuente-105-revision.js","utf8"),{window:w});
 const episode=w.IDEA_TELARANA_F105_REVIEW;
 const tr=window.IdeaLabSourceFilters.createTracker([{order:105,title:episode.metadata.title,sourceUrl:episode.metadata.url}]);
 const id="f105-dios",node=episode.nodes.find(n=>n.id===id);
 for(let i=0;i<2;i++)tr.register("f105","F105",episode,[],[],episode.nodes,episode.edges);
 assert.equal(tr.transcriptSources(id,new Set(["f98"])).length,0);
 const sources=tr.transcriptSources(id,new Set(["f105"]));
 assert.equal(sources.length,1);assert.equal(sources[0].passages,155);assert.equal(sources[0].occurrences,189);
 const href="/la-telarana/analisis-fuente/?f=105#evidence-f105-dios";
 let opened=null;
 const opts=Object.fromEntries(["panel","svg","heading","summary","count","mentions","minimize","typeSummary","typeOptions","typeAll","typeNone"].map(k=>[k,new FakeElement()]));
 Object.assign(opts,{isSourceMention:e=>e.claimStatus==="mencion_en_fuente",sourceMentions:k=>tr.transcriptSources(k,null).map(s=>({...s,href})),onOpenSource:url=>{opened=url}});
 const diagram=service.create(opts),before=JSON.stringify(episode);
 diagram.update(episode.nodes,episode.edges,{kind:"node",id});
 assert.equal(opts.summary.textContent,"4 relaciones · 1 fuente con pasajes");
 const sourceCard=()=>opts.svg.children.find(g=>g.attrs["aria-label"]?.includes("Ver pasajes de F105"));
 sourceCard().dispatch("click");assert.equal(opened,href);
 opts.mentions.checked=false;opts.mentions.dispatch("change");assert(!sourceCard());
 assert.equal(JSON.stringify(episode),before);
}
console.log("OK: relaciones completas multilínea sin elipsis, plurivínculos seleccionables, filas variables, todos los vecinos en un esquema continuo, fullscreen y ficha derecha.");
