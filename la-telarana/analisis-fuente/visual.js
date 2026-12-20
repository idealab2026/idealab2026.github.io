(function(){
"use strict";
const code=new URLSearchParams(location.search).get("f")||"95";
const source=(window.IDEA_TELARANA_SOURCE_VISUALS||{})[code];
const rows=document.getElementById("rows");
function node(tag,className,value){const el=document.createElement(tag);if(className)el.className=className;if(value!=null)el.textContent=value;return el;}
function failure(message){rows.replaceChildren(node("p","empty",message));document.getElementById("trace-count").textContent="No disponible";}
if(!source){failure("Esta fuente no tiene una vista pública. Selecciona F01, F95, F96 o F97.");return;}
const review=window[source.review];
const graph=window.IDEALAB_IDEAS_GRAPH;
if(!review||!graph||!Array.isArray(review.nodes)||!Array.isArray(graph.nodes)){failure("No se pudieron cargar las conexiones de esta fuente. Vuelve a abrir la página.");return;}
document.title="F"+code+" · Análisis de la fuente · La Telaraña";
document.body.classList.add("native-source","source-f"+code);
document.getElementById("source-title").textContent=source.title;
document.getElementById("source-lead").textContent="Texto literal completo a la izquierda; frases resaltadas y extracciones del grafo a la derecha, en la misma línea.";
document.getElementById("method").textContent=source.method||"Transcripción automática original en inglés, sin corregir. Las declaraciones se mantienen atribuidas; el audio sigue pendiente de cotejo.";
document.getElementById("trace-title").textContent="Transcripción y extracciones";
document.getElementById("source-column-heading").textContent="Transcripción literal";
document.querySelector(".column-head").classList.add("native-head");
rows.classList.add("native-rows");
const video=document.getElementById("video-link");video.href=review.metadata.url;
const infographic=document.getElementById("infographic-link");
if(source.infographic)infographic.href=source.infographic;
else infographic.hidden=true;
for(const tab of document.querySelectorAll("[data-source]"))if(tab.dataset.source===code)tab.setAttribute("aria-current","page");
renderTranscript();

async function renderTranscript(){
 try{
  const response=await fetch("./f"+code+"-transcript.json",{cache:"no-store"});
  if(!response.ok)throw Error("No se pudo cargar la transcripción");
  const payload=await response.json();
  if(payload.source!=="F"+code||payload.captionCount!==source.captionCount||payload.captions.length!==source.captionCount||payload.marks.length!==source.rows.length)throw Error("La transcripción no coincide con F"+code);
  if(code==="01"){await renderFullF01(payload);return;}
  const notes=new Map(source.rows.map(row=>[row[0],row]));
  const ideas=new Map(graph.nodes.map(item=>[item.id,item]));
  const entities=new Map(review.nodes.map(item=>[item.id,item]));
  const spans=new Map(),starts=new Map();
  for(const mark of payload.marks){
   const mapping=notes.get(mark.title);
   if(!mapping||!mark.spans.length)throw Error("Extracción sin referencia: "+mark.title);
   const [title,ideaId,entityId,eventId]=mapping;
   const idea=ideas.get(ideaId),entity=entities.get(entityId),event=eventId?entities.get(eventId)||ideas.get(eventId):null;
   if(!idea||!entity||(eventId&&!event))throw Error("Elemento del grafo no encontrado: "+title);
   const annotation={title,idea,entity,event};
   const first=mark.spans[0].index;
   if(!starts.has(first))starts.set(first,[]);
   starts.get(first).push(annotation);
   for(const span of mark.spans){
    if(!spans.has(span.index))spans.set(span.index,[]);
    spans.get(span.index).push(span);
   }
  }
  const view=document.createDocumentFragment();
  for(const caption of payload.captions){
   const line=node("article","native-row"+(starts.has(caption.index)?" native-selected":""));
   line.id="segment-"+caption.index;
   const time=node("a","native-time","["+caption.time+"]");
   time.href=review.metadata.url+"&t="+caption.time.split(":").reduce((seconds,part)=>seconds*60+Number(part),0)+"s";
   time.target="_blank";time.rel="noopener noreferrer";
   const words=node("div","native-words");
   let cursor=0;
   for(const span of (spans.get(caption.index)||[]).sort((a,b)=>a.start-b.start)){
    if(span.start<cursor||span.end>caption.text.length)throw Error("Resaltado fuera de la línea "+caption.index);
    words.append(document.createTextNode(caption.text.slice(cursor,span.start)));
    words.append(node("mark","native-highlight",caption.text.slice(span.start,span.end)));
    cursor=span.end;
   }
   words.append(document.createTextNode(caption.text.slice(cursor)));
   const arrow=node("span","native-arrow",starts.has(caption.index)?"⟶":"");arrow.setAttribute("aria-hidden","true");
   const right=node("div","native-results");
   for(const item of starts.get(caption.index)||[]){
    const box=node("div","native-extraction");
    const ideaLine=node("p","native-element");ideaLine.append(node("b","","Idea: "),document.createTextNode(item.idea.title));box.append(ideaLine);
    const entityLine=node("p","native-element");
    const kind=item.entity.kind==="Evento"?"Evento":"Entidad · "+item.entity.kind;
    entityLine.append(node("b","",kind+": "),document.createTextNode(item.entity.name));box.append(entityLine);
    if(item.event){const eventLine=node("p","native-element");eventLine.append(node("b","","Evento / trama: "),document.createTextNode(item.event.name||item.event.title));box.append(eventLine);}
    right.append(box);
   }
   line.append(time,words,arrow,right);view.append(line);
  }
  rows.replaceChildren(view);
  document.getElementById("trace-count").textContent=payload.captionCount+" líneas · "+payload.marks.length+" extracciones";
 }catch(error){console.error("F"+code+": no se pudo cargar la transcripción",error);failure("No se pudo cargar la transcripción. Vuelve a abrir la página.");}
}
async function renderFullF01(transcript){
 const response=await fetch("./f01-analysis-map.json?v=evidencia",{cache:"no-store"});
 if(!response.ok)throw Error("No se pudo cargar el inventario F01");
 const map=await response.json();
 const expected={entidad:review.nodes.length,relacion:review.edges.length,idea:graph.nodes.filter(item=>item.evidence?.some(e=>e.sourceId==="F01")).length,acontecimiento:99};
 if(map.source!=="F01"||map.captionCount!==transcript.captionCount||Object.keys(expected).some(type=>map.counts[type]!==expected[type]))throw Error("El inventario F01 no coincide con el análisis publicado");
 const ids=type=>new Set(map.entries.filter(item=>item.type===type).map(item=>item.id));
 for(const [type,items] of [["entidad",review.nodes],["relacion",review.edges]]){
  const found=ids(type);
  if(found.size!==items.length||items.some(item=>!found.has(item.id)))throw Error("Inventario incompleto: "+type);
 }
 if(ids("idea").size!==expected.idea||ids("acontecimiento").size!==expected.acontecimiento)throw Error("Faltan ideas o acontecimientos F01");
 const byIndex=new Map(),spansByIndex=new Map(),rangesByIndex=new Map();
 for(const item of map.entries){
  if(item.index===null)continue;
  if(!Number.isInteger(item.index)||item.index<0||item.index>=transcript.captions.length)throw Error("Localizador inválido: "+item.id);
  if(!byIndex.has(item.index))byIndex.set(item.index,[]);
  byIndex.get(item.index).push(item);
  if(item.range){
   const [start,end]=item.range;
   if(start!==item.index||!Number.isInteger(end)||end<=start||end>transcript.captions.length)throw Error("Tramo inválido: "+item.id);
   for(let index=start;index<end;index++){
    if(!rangesByIndex.has(index))rangesByIndex.set(index,[]);
    rangesByIndex.get(index).push(item);
   }
  }
  for(const span of item.spans||[]){
   if(!spansByIndex.has(span.index))spansByIndex.set(span.index,[]);
   spansByIndex.get(span.index).push({...span,item});
  }
 }
 document.getElementById("source-lead").textContent="Transcripción completa y 430 elementos del análisis publicado: entidades, relaciones, ideas y acontecimientos.";
 document.getElementById("method").textContent="Abre una ficha para seguir su evidencia. Una flecha señala una línea y una llave abarca un pasaje de varias líneas. La ficha indica qué aporta el episodio o una fuente externa.";
 document.getElementById("trace-count").textContent=`${expected.entidad} entidades · ${expected.relacion} relaciones · ${expected.idea} ideas (${map.entries.filter(item=>item.type==="idea").length} referencias) · ${expected.acontecimiento} acontecimientos`;
 const filter=document.createElement("nav");filter.className="inventory-filter";filter.setAttribute("aria-label","Filtrar elementos del análisis");
 for(const [type,label,count] of [["todas","Todos",Object.values(expected).reduce((a,b)=>a+b,0)],["entidad","Entidades",expected.entidad],["relacion","Relaciones",expected.relacion],["idea","Ideas",expected.idea],["acontecimiento","Acontecimientos",expected.acontecimiento]]){
  const button=node("button","inventory-button",`${label} · ${count}`);button.type="button";button.dataset.filter=type;button.setAttribute("aria-pressed",type==="todas"?"true":"false");
  button.addEventListener("click",()=>applyFilter(type,button));
  filter.append(button);
 }
 document.querySelector(".column-head").before(filter);
 const view=document.createDocumentFragment();
 const updateRows=[];
 let focused=null;
 const connector=createEvidenceConnector();
 for(const caption of transcript.captions){
  const items=byIndex.get(caption.index)||[];
  const spans=spansByIndex.get(caption.index)||[];
  const ranges=rangesByIndex.get(caption.index)||[];
  const line=node("article","native-row");line.id="segment-"+caption.index;
  const time=node("a","native-time","["+caption.time+"]");time.href=review.metadata.url+"&t="+caption.time.split(":").reduce((seconds,part)=>seconds*60+Number(part),0)+"s";time.target="_blank";time.rel="noopener noreferrer";
  const words=node("div","native-words");
  const gutter=node("span","evidence-gutter");gutter.setAttribute("aria-hidden","true");
  const right=node("div","native-results");
  for(const item of items){
   const [start,end]=item.range;
   const time=`${transcript.captions[start].time}${end-start>1?"–"+transcript.captions[end-1].time:""}`;
   right.append(makeCard(item,time));
  }
  words.textContent=caption.text;
  if(items.length||spans.length||ranges.length){
   updateRows.push(()=>{
    const relevant=item=>focused?.item===item;
    const activeSpans=spans.filter(span=>relevant(span.item));
    const activeRanges=ranges.filter(relevant);
    fillEvidenceWords(words,caption.text,activeSpans);
    line.classList.toggle("native-selected",activeSpans.length>0);
    line.classList.toggle("evidence-range",activeRanges.length>0);
    line.classList.toggle("evidence-focused",Boolean(focused&&activeRanges.length));
    line.classList.toggle("evidence-first",activeRanges.some(item=>item.range[0]===caption.index));
    line.classList.toggle("evidence-last",activeRanges.some(item=>item.range[1]-1===caption.index));
   });
  }
  line.append(time,words,gutter,right);view.append(line);
 }
 rows.replaceChildren(view,connector);
 const sections=[];
 const destinations=node("div","inventory-destinations");
 filter.after(destinations);
 const example=node("a","","Ver la evidencia de la entrevista a Villarejo");
 example.href="#evidence-cv26-edge-001";
 example.addEventListener("click",()=>{if(location.hash===example.hash)openLinkedEvidence();});
 destinations.append(example);
 for(const [mode,id,title,description] of [
  ["temporal","editorial-locators","Referencias con minutaje editorial","Estas fichas conservan el minuto anotado en el análisis. Su pasaje de evidencia está por delimitar."],
  ["documental","documented-events","Acontecimientos de la cronología","Acontecimientos asociados a F01 en la cronología, cada uno con su fuente de contraste."],
  ["externo","external-context","Contexto documentado fuera del podcast","Entidades y relaciones respaldadas por referencias externas al episodio."]
 ]){
  const context=node("section","external-context");context.id=id;
  context.append(node("h3","",title),node("p","",description));
  const cards=node("div","external-cards");
  for(const item of map.entries.filter(entry=>entry.mode===mode))cards.append(makeCard(item));
  context.append(cards);
  document.getElementById("trace").append(context);
  const link=node("a","","Ir a "+title.toLocaleLowerCase("es"));link.href="#"+id;destinations.append(link);
  sections.push({context,link,cards});
 }
 applyFilter("todas",filter.querySelector("button"));
 if(location.hash)openLinkedEvidence();
 else {
  const firstCard=rows.querySelector(".inventory-card");
  if(firstCard)firstCard.open=true;
 }
 window.addEventListener("hashchange",openLinkedEvidence);
 const resize=new ResizeObserver(()=>positionEvidenceConnector(connector,focused));
 resize.observe(rows);

 function openLinkedEvidence(){
  const target=document.getElementById(location.hash.slice(1));
  if(!target)return;
  const row=target.closest(".native-row");
  const card=target.matches(".inventory-card")?target:
   row?.querySelector(".inventory-relacion")||row?.querySelector(".inventory-card");
  if(card){
   if(card.hidden)applyFilter("todas",filter.querySelector("button"));
   card.open=true;
  }
  (row||target).scrollIntoView();
 }

 function makeCard(item,time){
  const card=inventoryCard(item,time);
  card.addEventListener("toggle",()=>{
   if(card.open){
    // Keep a single active passage even when several cards start on the same line.
    if(focused&&focused.card!==card){
     focused.card.classList.remove("evidence-owner");
     focused.card.open=false;
    }
    focused=item.range?{card,item}:null;
    if(focused)card.classList.add("evidence-owner");
   }else if(focused?.card===card){
    card.classList.remove("evidence-owner");
    focused=null;
   }else return;
   paintRows();
  });
  return card;
 }

 function paintRows(){
  for(const update of updateRows)update();
  positionEvidenceConnector(connector,focused);
 }
 function applyFilter(type,button){
  if(focused&&type!=="todas"&&focused.item.type!==type){
   focused.card.classList.remove("evidence-owner");
   focused.card.open=false;
   focused=null;
  }
  for(const other of filter.querySelectorAll("button"))other.setAttribute("aria-pressed",String(other===button));
  for(const card of document.querySelectorAll(".inventory-card"))card.hidden=type!=="todas"&&card.dataset.type!==type;
  paintRows();
  for(const {context,link,cards} of sections){
   context.hidden=!cards.querySelector(".inventory-card:not([hidden])");
   link.hidden=context.hidden;
  }
 }
}
function createEvidenceConnector(){
 const ns="http://www.w3.org/2000/svg";
 const svg=document.createElementNS(ns,"svg");
 svg.classList.add("evidence-connector");
 svg.setAttribute("aria-hidden","true");
 svg.append(document.createElementNS(ns,"path"));
 return svg;
}
function positionEvidenceConnector(svg,focused){
 if(!focused){svg.removeAttribute("data-shape");return;}
 const [start,end]=focused.item.range;
 const first=document.getElementById("segment-"+start);
 const last=document.getElementById("segment-"+(end-1));
 const gutter=first.querySelector(".evidence-gutter").getBoundingClientRect();
 const parent=rows.getBoundingClientRect();
 const midpoint=row=>{
  const time=row.querySelector(".native-time").getBoundingClientRect();
  return time.top+time.height/2;
 };
 const textY=midpoint(first);
 const width=Math.max(16,Math.min(38,gutter.width));
 const svgPath=svg.querySelector("path");
 let top,height;
 if(end-start===1){
  const summary=focused.card.querySelector("summary").getBoundingClientRect();
  const targetY=summary.left>=gutter.right-1?summary.top+summary.height/2:textY;
  top=Math.min(textY,targetY)-6;
  height=Math.abs(targetY-textY)+12;
  const from=textY-top,to=targetY-top;
  const elbow=width*.53;
  const tip=width-3;
  svg.dataset.shape="flecha";
  svgPath.setAttribute("d",`M2 ${from} H${elbow} V${to} H${tip} M${tip-4} ${to-4} L${tip} ${to} L${tip-4} ${to+4}`);
 }else{
  top=first.querySelector(".native-words").getBoundingClientRect().top;
  height=last.querySelector(".native-words").getBoundingClientRect().bottom-top;
  const inner=5,stem=width*.43,tip=width*.75;
  const bottom=height-2,middle=height/2;
  const curve=Math.min(8,(bottom-2)/5);
  svg.dataset.shape="llave";
  svgPath.setAttribute("d",`M${inner} 2 Q${stem} 2 ${stem} ${2+curve} V${middle-curve} Q${stem} ${middle} ${tip} ${middle} Q${stem} ${middle} ${stem} ${middle+curve} V${bottom-curve} Q${stem} ${bottom} ${inner} ${bottom}`);
 }
 svg.setAttribute("width",width);
 svg.setAttribute("height",height);
 svg.style.left=`${gutter.left-parent.left}px`;
 svg.style.top=`${top-parent.top}px`;
}
function fillEvidenceWords(element,text,spans){
 if(!spans.length){element.textContent=text;return;}
 const boundaries=[...new Set([0,text.length,...spans.flatMap(span=>[span.start,span.end])])].sort((a,b)=>a-b);
 const content=document.createDocumentFragment();
 for(let i=1;i<boundaries.length;i++){
  const start=boundaries[i-1],end=boundaries[i];
  const matching=spans.filter(span=>span.start<=start&&span.end>=end);
  const value=text.slice(start,end);
  if(matching.length){
   content.append(node("mark","native-highlight",value));
  }else content.append(document.createTextNode(value));
 }
 element.replaceChildren(content);
}
function inventoryCard(item,time){
 const card=node("details","inventory-card inventory-"+item.type);card.dataset.type=item.type;card.dataset.itemId=item.id;
 card.id="evidence-"+item.id+(item.reference>1?"-ref-"+item.reference:"");
 const summary=node("summary","");
 const label={entidad:"Entidad",relacion:"Relación",idea:"Idea",acontecimiento:"Acontecimiento"}[item.type];
 summary.append(node("span","inventory-kind",label),document.createTextNode(" "+item.title));
 if(item.type==="idea"&&item.reference>1)summary.append(node("small",""," · ref. "+item.reference));
 const provenance={revisado:"Pasaje revisado",mencion:"Mención literal",temporal:`Minutaje editorial · ${item.locatorTime}`,tramo:"Pasaje del análisis"}[item.mode];
 if(provenance){
  const lineCount=item.range?item.range[1]-item.range[0]:0;
  const parts=[provenance];
  if(lineCount)parts.push(lineCount===1?"1 línea":`${lineCount} líneas`);
  if(item.episodeEvidence)parts.push("Ficha del episodio");
  summary.append(node("small","inventory-provenance",parts.join(" · ")));
 }
 card.append(summary);
 const body=node("div","inventory-detail");
 if(item.subtitle)body.append(node("p","",item.subtitle));
 if(item.observation){
  body.append(node("b","inventory-field","Qué aporta el pasaje"),node("p","",`${time} · ${item.observation}`));
 }
 if(item.episodeEvidence){
  const episode=item.episodeEvidence;
  const link=node("a","inventory-field",episode.label+" ↗");
  link.href=episode.url;link.target="_blank";link.rel="noopener noreferrer";
  body.append(link,node("p","",episode.contribution));
 }
 if(item.detail){
  if(item.type!=="acontecimiento")body.append(node("b","inventory-field",item.type==="idea"?"Idea formulada en el análisis":"Contexto de la ficha en el grafo"));
  body.append(node("p","",item.detail));
 }
 if(item.limits)body.append(node("p","","Límite: "+item.limits));
 if(item.status)body.append(node("p","inventory-status","Estado: "+item.status.replaceAll("_"," ")));
 if(item.url&&/^https:\/\//.test(item.url)){const link=node("a","",item.sourceLabel?"Fuente de contraste ↗":"Abrir referencia ↗");link.href=item.url;link.target="_blank";link.rel="noopener noreferrer";body.append(link);}
 card.append(body);return card;
}
})();
