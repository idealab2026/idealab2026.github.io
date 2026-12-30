(function(){
"use strict";
const code=document.body.dataset.privateSource||new URLSearchParams(location.search).get("f")||"95";
const source=(window.IDEA_TELARANA_SOURCE_VISUALS||{})[code];
const editing=new URLSearchParams(location.search).get("editar")==="1"&&!source?.book&&!document.body.dataset.privateSource;
if(editing&&source?.editableInventory)source.evidence=true;
const rows=document.getElementById("rows");
function node(tag,className,value){const el=document.createElement(tag);if(className)el.className=className;if(value!=null)el.textContent=value;return el;}
function failure(message){rows.replaceChildren(node("p","empty",message));}
if(!source){failure("Esta fuente todavía no tiene una vista de análisis disponible.");return;}
const review=window[source.review];
const graph=window.IDEALAB_IDEAS_GRAPH;
if(!source.evidence&&(!Array.isArray(review?.nodes)||!Array.isArray(graph?.nodes))){failure("No se pudieron cargar las conexiones de esta fuente. Vuelve a abrir la página.");return;}
const originalUrl=source.url||review.metadata.url;
function captionUrl(url, time){
 const video=new URL(url);
 const seconds=time.split(":").reduce((seconds,part)=>seconds*60+Number(part),0);
 video.searchParams.set("t",seconds+"s");
 return video.href;
}
if(!source.book)document.title="F"+code+" · Análisis de la fuente · La Telaraña";
document.body.classList.add("native-source","source-f"+code);
if(source.evidence||code==="01")document.body.classList.add("evidence-source");
document.getElementById("source-title").textContent=source.title;
document.getElementById("source-column-heading").textContent="Transcripción literal";
document.querySelector(".column-head").classList.add("native-head");
rows.classList.add("native-rows");
renderTranscript();

async function renderTranscript(){
 try{
  if(source.evidence){
   const embedded=document.getElementById("private-published-transcript");
   let transcript={captionCount:0,captions:[]};
   if(embedded)transcript=JSON.parse(embedded.textContent);
   else if((!source.documentary||source.publicDocument)&&!source.referencesOnly)transcript=await readEvidenceJSON("./f"+code+"-transcript.json");
   if(transcript.captions.length!==transcript.captionCount||((!source.documentary||source.publicDocument)&&(embedded||!source.referencesOnly)&&(transcript.source!=="F"+code||transcript.captionCount!==source.captionCount)))throw Error("Transcripción incompleta: F"+code);
   await renderPublishedEvidence(transcript);
   return;
  }
  const response=await fetch("./f"+code+"-transcript.json",{cache:"no-store"});
  if(!response.ok)throw Error("No se pudo cargar la transcripción");
  const payload=await response.json();
  if(payload.source!=="F"+code||payload.captionCount!==source.captionCount||payload.captions.length!==source.captionCount||payload.marks.length!==source.rows.length)throw Error("La transcripción no coincide con F"+code);
  if(code==="01"){await renderPublishedEvidence(payload);return;}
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
   time.href=captionUrl(review.metadata.url,caption.time);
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
 }catch(error){console.error("F"+code+": no se pudo cargar la transcripción",error);failure("No se pudo cargar la transcripción. Vuelve a abrir la página.");}
}
async function readEvidenceJSON(url){
 // La referencia de vídeo distingue dos ediciones aunque el número se reutilice.
 const video=source.url?.match(/[?&]v=([\w-]{11})(?:&|$)/)?.[1];
 if(video)url+=(url.includes("?")?"&":"?")+"video="+video;
 const response=await fetch(url,{cache:"no-store"});
 if(!response.ok)throw Error("No se pudo cargar la fuente F"+code);
 return response.json();
}
async function renderPublishedEvidence(transcript){
 const embedded=document.getElementById("private-published-analysis");
 const map=embedded?JSON.parse(embedded.textContent):await readEvidenceJSON(`./f${code}-analysis-map.json?v=contraste-20261229`);
 const expected=map.counts;
 const categories=["entidad","relacion","idea","acontecimiento"];
 const ids=type=>new Set(map.entries.filter(item=>item.type===type).map(item=>item.id));
 if(map.source!=="F"+code||map.captionCount!==transcript.captionCount||categories.some(type=>ids(type).size!==expected[type]))throw Error("El inventario no coincide con el análisis publicado: F"+code);
 if(code==="01"){
  const originalIds=type=>new Set(map.entries.filter(i=>i.type===type&&!i.sheetAdded).map(i=>i.id));
  const extra=window.IDEA_TELARANA_PASSAGE_REVIEWS?.[code];
  for(const [type,items] of [["entidad",review.nodes.concat(extra?.nodes||[])],["relacion",review.edges.concat(extra?.edges||[])]]){
   const found=originalIds(type);
   if(found.size!==items.length||items.some(item=>!found.has(item.id)))throw Error("Inventario incompleto: "+type);
  }
  if(originalIds("idea").size!==graph.nodes.filter(item=>item.evidence?.some(e=>e.sourceId==="F01")).length||expected.acontecimiento!==99)throw Error("Faltan ideas o acontecimientos F01");
 }
 const {references,byIndex,spansByIndex,rangesByIndex}=indexF01Evidence(map.entries,transcript.captions);
 const related=new Map();
 for(const ref of references){
  if(!map.passageAudit&&!ref.item.support)continue;
  if(!related.has(ref.item.linkId||ref.item.id))related.set(ref.item.linkId||ref.item.id,[]);
  related.get(ref.item.linkId||ref.item.id).push(ref);
 }
 const lanes=references.reduce((max,reference)=>Math.max(max,reference.lane+1),1);
 const preferredGutter=Math.max(78,48+lanes*9)+"px";
 document.body.style.setProperty("--f01-gutter",source.book?"min(23vw,"+preferredGutter+")":preferredGutter);
 const total=Object.values(expected).reduce((a,b)=>a+b,0);
 const hasText=transcript.captions.length>0;
 rows.classList.toggle("aligned-passages",!!map.passageAudit&&hasText);
 rows.classList.toggle("document-passages",!!map.passageAudit&&hasText&&!!source.documentary);
 // The public companion retains the locators and links between passages,
 // but never reads the text or the marked words from the private copy.
 if(!hasText&&map.passageAudit){
  for(const item of map.entries){
   if((!source.book&&!item.lineCount)||!item.locatorTime)continue;
   if(!related.has(item.linkId||item.id))related.set(item.linkId||item.id,[]);
   related.get(item.linkId||item.id).push({item,time:item.locatorTime});
  }
 }
 if(source.documentary){
  document.getElementById("source-column-heading").textContent=source.brief?"Síntesis documental · Nota de Gemini":"Texto literal";
 }
 if(!hasText)document.querySelector(".column-head").hidden=true;
 if(map.passageAudit){
  const {linked,documentary}=map.passageAudit;
  if(linked+documentary!==total)throw Error("Faltan elementos de la revisión");
 }
 const filter=document.createElement("nav");filter.className="inventory-filter";filter.setAttribute("aria-label","Filtrar elementos del análisis");
 for(const [type,label,count] of [["todas","Todos",total],["entidad","Entidades",expected.entidad],["relacion","Relaciones",expected.relacion],["idea","Ideas",expected.idea],["acontecimiento","Acontecimientos",expected.acontecimiento]]){
  const button=node("button","inventory-button",`${label} · ${count}`);button.type="button";button.dataset.filter=type;button.setAttribute("aria-pressed",type==="todas"?"true":"false");
  button.addEventListener("click",()=>applyFilter(type,button));
  filter.append(button);
 }
 document.querySelector(".column-head").before(filter);
 const view=document.createDocumentFragment();
 const updateRows=[];
 const lineNodes=new Map(),noteGroups=[];
 const allCards=[];
 const connectors=node("div","evidence-connectors");
 connectors.setAttribute("aria-hidden","true");
 let focused=null,layoutFrame=0,pendingScroll=null;
 for(const caption of transcript.captions){
  const starting=byIndex.get(caption.index)||[];
  const spans=spansByIndex.get(caption.index)||[];
  const ranges=rangesByIndex.get(caption.index)||[];
  const line=node("article","native-row");line.id="segment-"+caption.index;
  const time=source.documentary&&!source.publicDocument?node("span","native-time",caption.time):node("a","native-time","["+caption.time+"]");
  if(source.brief){
   time.textContent=caption.time;
   time.href="#"+line.id;
   time.setAttribute("aria-label","Apartado "+(caption.index+1)+" de la síntesis documental");
  }else if(source.untimed){
   time.textContent=caption.time;
   time.href="#"+line.id;
   time.setAttribute("aria-label","Línea "+(caption.index+1)+(source.book?" del capítulo":" de la transcripción sin minutaje"));
  }else if(source.publicDocument){time.textContent=caption.time;time.href=originalUrl+"#page="+caption.page;time.target="_blank";time.rel="noopener noreferrer";}
  else if(!source.documentary){time.href=captionUrl(originalUrl,caption.time);time.target="_blank";time.rel="noopener noreferrer";}
  if(editing&&!source.untimed)time.append(node("small","sheet-line","L. "+(caption.index+1)));
  const words=node("div","native-words");
  const gutter=node("span","evidence-gutter");gutter.setAttribute("aria-hidden","true");
  lineNodes.set(caption.index,{line,words,gutter,time});
  line.append(time,words,gutter);
  if(starting.length){
   const right=node("div","native-results");
   for(const reference of starting){
    reference.card=makeCard(reference.item,reference);
    reference.connector=createEvidenceConnector(reference);
    right.append(reference.card);
    connectors.append(reference.connector);
   }
   noteGroups.push({line,right,references:starting});
   line.append(right);
  }
  words.textContent=caption.text;
  if(ranges.length){
   updateRows.push(()=>{
    const activeRanges=ranges.filter(reference=>!reference.card.hidden);
    const activeSpans=spans.filter(span=>!span.reference.card.hidden);
    fillEvidenceWords(words,caption.text,activeSpans);
    line.classList.toggle("evidence-range",activeRanges.length>0);
    line.classList.toggle("evidence-focused",activeRanges.includes(focused));
    if(activeRanges.length){
     const first=activeRanges[0];
     const color=activeRanges.includes(focused)?focused.color:
      activeRanges.every(reference=>reference.item.type===first.item.type)?first.color:"var(--muted)";
     words.style.setProperty("--passage-color",color);
    }
   });
  }
  view.append(line);
 }
 rows.replaceChildren(view,connectors);
 const sections=[];
 const destinations=node("div","inventory-destinations");
 for(const [mode,id,title,description] of [
  ["pasaje-privado","private-passage-locators","Pasajes localizados en los subtítulos","Los intervalos indican el texto revisado. Abre el vídeo original en el momento indicado."],
  ["archivo","documentary-references","Referencias al documento","Los rangos remiten a la copia de trabajo del texto. El sitio original se consulta desde el enlace de la fuente."],
  ["ficha","episode-references","Ficha del episodio","El título, la sinopsis o los créditos aportan la identificación indicada en cada ficha."],
  ["pendiente","pending-passages","Pasajes por delimitar","Elementos publicados que todavía carecen de un tramo literal delimitado."],
  ["temporal","editorial-locators","Referencias con minutaje editorial","Estas fichas conservan el minuto anotado en el análisis. Su pasaje de evidencia está por delimitar."],
  ["documental","documented-events","Acontecimientos de la cronología","Hitos asociados con sus fuentes de contraste."],
  ["externo","external-context","Contrastes y contexto externo","Entidades y relaciones documentadas mediante referencias externas a la fuente."]
 ]){
  const entries=map.entries.filter(entry=>entry.mode===mode&&!entry.range);
  if(!entries.length)continue;
  const context=node("section","external-context");context.id=id;
  if(source.book&&mode==="archivo"){
   context.append(node("h3","","Pasajes del capítulo"),node("p","","La barra sitúa cada pasaje dentro del capítulo. La numeración de caracteres empieza en 1 en el archivo de la edición correspondiente. El texto íntegro es privado."));
  }else context.append(node("h3","",title),node("p","",description));
  const cards=node("div","external-cards");
  for(const item of entries){
   const card=makeCard(item);
   const line=node("div","external-evidence-row");
   const locator=node("div","external-evidence-locator");
   if(item.locatorTime)locator.append(node("span","",item.locatorTime));
   if(source.book&&item.position){
    const meter=node("span","book-meter"),band=node("i","");
    const [start,width]=item.position;
    const pos=Math.floor(start*100);
    locator.prepend(node("b","",pos===0?"Inicio del capítulo":pos+" % del capítulo"));
    band.style.setProperty("--start",(start*100)+"%");
    band.style.setProperty("--width","max(3px,"+(width*100)+"%)");
    band.style.setProperty("--tone","var(--analysis-color-"+item.type+")");
    meter.setAttribute("aria-hidden","true");meter.append(band);locator.append(meter);
   }
   if(item.url&&/^https:\/\//.test(item.url)&&item.mode!=="pendiente"){
    const url=new URL(item.url);
    const label=item.sourceLabel||(item.mode==="temporal"||item.mode==="pasaje-privado"?"Ver minutaje":url.hostname.replace(/^www\./,""));
    const link=node("a","",label+" ↗");
    link.href=url.href;
    link.target="_blank";
    link.rel="noopener noreferrer";
    locator.append(link);
   }
   line.append(locator,card);
   cards.append(line);
  }
  context.append(cards);
  document.getElementById("trace").append(context);
  if(!source.book&&!destinations.isConnected)filter.after(destinations);
  const link=node("a","","Ir a "+title.toLocaleLowerCase("es"));link.href="#"+id;destinations.append(link);
  sections.push({context,link,cards});
 }
 applyFilter("todas",filter.querySelector("button"));
 openLinkedEvidence();
 window.addEventListener("hashchange",openLinkedEvidence);
 const resize=new ResizeObserver(scheduleLayout);
 resize.observe(rows);

 function openLinkedEvidence(){
  pendingScroll=null;
  const target=document.getElementById(location.hash.slice(1));
  if(!target)return;
  const line=target.closest(".native-row");
  const card=target.matches(".inventory-card")?target:
   line?.querySelector(".inventory-relacion")||line?.querySelector(".inventory-card");
  if(card){
   if(card.hidden)applyFilter("todas",filter.querySelector("button"));
   if(focused&&focused.card!==card)focused.card.open=false;
   card.open=true;
  }
  // El reparto de fichas cambia la altura de las filas anteriores al pasaje.
  pendingScroll=line||target;
  scheduleLayout();
 }

 function makeCard(item,reference){
  const card=inventoryCard(item,reference);
  allCards.push(card);
  const siblings=related.get(item.linkId||item.id);
  if(siblings?.length>1){
   const links=node("div","inventory-other-passages");
   for(const ref of siblings){
    if(ref.item===item)continue;
    const link=node("a","inventory-field","Ver también · "+ref.time);
    link.href="#"+evidenceCardId(ref.item);
    links.append(link);
   }
   card.querySelector(".inventory-detail").append(links);
  }
  if(!reference)return card;
  card.addEventListener("toggle",()=>{
   if(card.open){
    if(focused&&focused!==reference)focused.card.open=false;
    setEvidenceFocus(focused,false);
    focused=reference;
    setEvidenceFocus(focused,true);
   }else if(focused===reference){
    setEvidenceFocus(focused,false);
    focused=null;
   }else return;
   paintRows();
  });
  return card;
 }

 function setEvidenceFocus(reference,active){
  if(!reference)return;
  reference.card.classList.toggle("evidence-owner",active);
  reference.connector.classList.toggle("evidence-connector-active",active);
 }
 function paintRows(){
  for(const update of updateRows)update();
  scheduleLayout();
 }
 function scheduleLayout(){
  if(layoutFrame)return;
  layoutFrame=requestAnimationFrame(()=>{
   layoutFrame=0;
   layoutF01Evidence(noteGroups,references,lineNodes);
   if(pendingScroll){
    pendingScroll.scrollIntoView({block:"start",behavior:"instant"});
    pendingScroll=null;
   }
  });
 }
 function applyFilter(type,button){
  if(focused&&type!=="todas"&&focused.item.type!==type){
   setEvidenceFocus(focused,false);
   focused.card.open=false;
   focused=null;
  }
  for(const other of filter.querySelectorAll("button"))other.setAttribute("aria-pressed",String(other===button));
  for(const card of allCards){
   card.hidden=type!=="todas"&&card.dataset.type!==type;
   const externalRow=card.closest(".external-evidence-row");
   if(externalRow)externalRow.hidden=card.hidden;
  }
  for(const {right,references:group} of noteGroups)right.hidden=group.every(reference=>reference.card.hidden);
  for(const reference of references)reference.connector.classList.toggle("evidence-connector-hidden",reference.card.hidden);
  paintRows();
  for(const {context,link,cards} of sections){
   context.hidden=!cards.querySelector(".inventory-card:not([hidden])");
   link.hidden=context.hidden;
  }
 }
}
function indexF01Evidence(entries,captions){
 const byIndex=new Map(),spansByIndex=new Map(),rangesByIndex=new Map();
 const lanes=[];
 const add=(map,index,value)=>{
  if(!map.has(index))map.set(index,[]);
  map.get(index).push(value);
 };
 const references=entries.filter(item=>item.index!==null).sort((a,b)=>a.index-b.index).map((item,ordinal)=>{
  const [start,end]=item.range||[];
  if(!Number.isInteger(start)||start<0||start!==item.index||!Number.isInteger(end)||end<=start||end>captions.length)throw Error("Tramo inválido: "+item.id);
  // Passages that overlap, including identical intervals, get separate lanes.
  const available=lanes.findIndex(last=>last<=start);
  const lane=available===-1?lanes.length:available;
  lanes[lane]=end;
  const time=end===start+1?captions[start].time:`${captions[start].time}–${captions[end-1].time}`;
  const reference={item,start,end,lane,number:String(ordinal+1),color:`var(--analysis-color-${item.type})`,time};
  add(byIndex,start,reference);
  for(let index=start;index<end;index++)add(rangesByIndex,index,reference);
  for(const span of item.spans||[]){
   if(span.index<start||span.index>=end||span.start<0||span.end<=span.start||span.end>captions[span.index].text.length)throw Error("Resaltado inválido: "+item.id);
   add(spansByIndex,span.index,{...span,reference});
  }
  return reference;
 });
 return {references,byIndex,spansByIndex,rangesByIndex};
}
function createEvidenceConnector(reference){
 const ns="http://www.w3.org/2000/svg";
 const svg=document.createElementNS(ns,"svg");
 svg.classList.add("evidence-connector");
 svg.dataset.reference=reference.number;
 svg.dataset.card=reference.card.id;
 svg.dataset.shape=reference.end-reference.start===1?"flecha":"llave";
 svg.style.setProperty("--connector-color",reference.color);
 for(const tag of ["path","rect","text"])svg.append(document.createElementNS(ns,tag));
 svg.lastElementChild.textContent=reference.number;
 return svg;
}
function layoutF01Evidence(groups,references,lines){
 if(!lines.size)return;
 const wide=matchMedia("(min-width:821px)").matches;
 const origin=rows.getBoundingClientRect();
 let next=0,padding=0;
 const alignedText=rows.classList.contains("aligned-passages");
 if(wide&&!rows.classList.contains("document-passages")){
  // Keep the text compact. Allow a short offset for nearby cards, then
  // reserve only the extra space required to avoid cumulative drift.
  let oldSpacing=0,spacing=0;
  const measures=groups.map(({line,right})=>{
   oldSpacing+=Number(line.dataset.extraSpace||0);
   return {line,right,top:line.getBoundingClientRect().top-origin.top-oldSpacing,height:right.getBoundingClientRect().height};
  });
  for(const {line,right,top:base,height} of measures){
   const extra=alignedText&&!right.hidden?Math.ceil(Math.max(0,next-base-spacing-62)):0;
   if(Number(line.dataset.extraSpace||0)!==extra){
    line.style.marginTop=extra?extra+"px":"";
    line.dataset.extraSpace=String(extra);
   }
   if(right.hidden)continue;
   spacing+=extra;
   const top=base+spacing;
   const aligned=Math.max(top+2,next);
   right.style.top=`${aligned-top}px`;
   next=aligned+height+6;
  }
  const last=lines.get(lines.size-1).line;
  padding=Math.max(0,Math.ceil(next-(last.getBoundingClientRect().bottom-origin.top)));
 }else if(alignedText){
  for(const {line} of groups)if(line.dataset.extraSpace){
   line.style.marginTop="";
   delete line.dataset.extraSpace;
  }
 }
 if(rows.style.paddingBottom!==`${padding}px`)rows.style.paddingBottom=`${padding}px`;
 const laneCount=references.reduce((max,reference)=>Math.max(max,reference.lane+1),1);
 const geometry=references.filter(reference=>!reference.card.hidden).map(reference=>({
  reference,
  first:lines.get(reference.start).words.getBoundingClientRect(),
  last:lines.get(reference.end-1).words.getBoundingClientRect(),
  gutter:lines.get(reference.start).gutter.getBoundingClientRect(),
  card:reference.card.querySelector("summary").getBoundingClientRect()
 }));
 for(const bounds of geometry)drawF01Connector(bounds,origin,wide,laneCount);
}
function drawF01Connector({reference,first,last,gutter,card},origin,wide,laneCount){
 const svg=reference.connector;
 const multiline=reference.end-reference.start>1;
 const edge=wide?card.left-gutter.left-3:gutter.width-2;
 const laneStep=Math.min(11,Math.max(source.book?0.1:1.6,(edge-(wide?35:42))/laneCount));
 const lane=3+laneStep*reference.lane;
 const stem=lane+6,tip=lane+12;
 const firstY=multiline?first.top+2:(first.top+first.bottom)/2;
 const lastY=multiline?last.bottom-2:firstY;
 const center=(firstY+lastY)/2;
 const cardY=wide||rows.classList.contains("aligned-passages")?card.top+12:center+(multiline?(reference.lane%2?7:-7):0);
 const top=Math.min(firstY,cardY)-9;
 const height=Math.max(lastY,cardY)-top+9;
 const y1=firstY-top,y2=lastY-top,mid=center-top,target=cardY-top;
 const tagWidth=reference.number.length*6+8;
 const targetX=wide?edge:edge-tagWidth-2;
 const path=svg.firstElementChild,tag=svg.children[1],label=svg.lastElementChild;
 let d;
 if(multiline){
  const curve=Math.min(7,(y2-y1)/5);
  d=`M${lane} ${y1} Q${stem} ${y1} ${stem} ${y1+curve} V${mid-curve} Q${stem} ${mid} ${tip} ${mid} Q${stem} ${mid} ${stem} ${mid+curve} V${y2-curve} Q${stem} ${y2} ${lane} ${y2}`;
  d+=` M${tip} ${mid} C${tip+7} ${mid} ${targetX-9} ${target} ${targetX} ${target}`;
 }else{
  d=`M${lane} ${mid} C${lane+6} ${mid} ${targetX-8} ${target} ${targetX} ${target} M${targetX-4} ${target-3} L${targetX} ${target} L${targetX-4} ${target+3}`;
 }
 path.setAttribute("d",d);
 tag.setAttribute("x",targetX+2);
 tag.setAttribute("y",target-7);
 tag.setAttribute("width",tagWidth);
 tag.setAttribute("height",14);
 tag.setAttribute("rx",3);
 label.setAttribute("x",targetX+2+tagWidth/2);
 label.setAttribute("y",target+3.5);
 svg.setAttribute("width",edge+2);
 svg.setAttribute("height",height);
 svg.style.left=`${gutter.left-origin.left}px`;
 svg.style.top=`${top-origin.top}px`;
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
   const mark=node("mark","native-highlight evidence-word",value);
   // Keep the named entity legible when a longer relation also spans its name.
   const entity=matching.find(span=>span.reference.item.type==="entidad");
   const colors=[...new Set(matching.map(span=>span.reference.color))];
   mark.style.setProperty("--word-evidence",entity?.reference.color||colors[0]);
   const stops=colors.flatMap((color,i)=>[`${color} ${i/colors.length*100}%`,`${color} ${(i+1)/colors.length*100}%`]);
   mark.style.setProperty("--evidence-underline",`linear-gradient(90deg,${stops.join(",")})`);
   content.append(mark);
  }else content.append(document.createTextNode(value));
 }
 element.replaceChildren(content);
}
function evidenceCardId(item){
 // Una relación y una entidad pueden compartir identificador en el catálogo.
 return "evidence-"+(item.linkId||item.id)+(item.reference>1?"-ref-"+item.reference:"");
}
// El lector nunca escribe en Drive. El enlace del índice permite copiar una fila
// para pegarla en Pasajes, sin exponer direcciones de edición ni credenciales.
function rowForSheet(item,label){
 const box=node("div","sheet-copy");
 const ref=item.reference||1;
 box.append(node("b","inventory-field","F"+code+" · "+item.id+" · ref. "+ref));
 if(item.sheet){
  box.append(node("p","",item.sheetAdded?"Edita la fila de alta en Pasajes.":"Edita la fila de corrección en Pasajes."));
  return box;
 }
 const fields=["Borrador","F"+code,label,item.id,"Corregir",ref,
   item.range?item.range[0]+1:"",item.range?.[1]||"","","",item.observation||item.detail||"",item.speaker||""];
 const value=fields.map(v=>String(v).replace(/[\r\n\t]+/g," ").replace(/^[=+@-]/,"'$&")).join("\t");
 const button=node("button","","Copiar fila para Pasajes");
 button.type="button";
 button.addEventListener("click",async()=>{
  try{
   await navigator.clipboard.writeText(value);
   button.textContent="Fila copiada como borrador";
  }catch{
   const area=node("textarea");
   area.value=value;area.readOnly=true;area.setAttribute("aria-label","Fila para copiar a Pasajes");
   button.replaceWith(area);area.select();
  }
 });
 box.append(button);
 return box;
}
function inventoryCard(item,reference){
 const card=node("details","inventory-card inventory-"+item.type);card.dataset.type=item.type;card.dataset.itemId=item.id;
 card.id=evidenceCardId(item);
 if(reference)card.dataset.evidenceReference=reference.number;
 card.style.setProperty("--connector-color",`var(--analysis-color-${item.type})`);
 const summary=node("summary","");
 const label={entidad:"Entidad",relacion:"Relación",idea:"Idea",acontecimiento:"Acontecimiento"}[item.type];
 if(reference)summary.append(node("span","inventory-reference",reference.number));
 summary.append(node("span","inventory-kind",label),document.createTextNode(" "+item.title));
 if(item.reference>1)summary.append(node("small",""," · ref. "+item.reference));
 const provenance={revisado:"Pasaje revisado",mencion:"Mención literal",temporal:`Localizador editorial · ${item.locatorTime}`,tramo:"Pasaje del análisis",ficha:"Identificación editorial",archivo:item.locatorTime||"Localizador documental","pasaje-privado":item.locatorTime,pendiente:"Pasaje por delimitar",externo:"Referencia externa",documental:"Referencia de la cronología"}[item.mode];
 if(provenance){
  const lineCount=item.range?item.range[1]-item.range[0]:item.lineCount||0;
  const support={contexto:"Mención contextual",literal:"Mención literal",testimonio:"Testimonio",mixta:"Texto y documentación",episodio:"Intervención en el episodio"};
  const parts=[(source.book&&item.origin)||support[item.support]||provenance];
  if(reference)parts.push(reference.time);
  if(lineCount)parts.push(lineCount===1?"1 línea":`${lineCount} líneas`);
  if(item.episodeEvidence)parts.push("Ficha del episodio");
  if(item.documentEvidence&&item.support!=="mixta")parts.push("Contraste externo");
  summary.append(node("small","inventory-provenance",parts.join(" · ")));
 }
 if(source.book&&item.type==="relacion"&&item.subtitle)summary.append(node("small","inventory-provenance",item.subtitle));
 if((reference||item.support)&&item.observation)summary.append(node("span","inventory-observation",item.observation));
 if(item.documentNote)summary.append(node("span","inventory-observation",item.documentNote));
 for(const edge of item.conceptLinks||[]){
  summary.append(node("span","inventory-observation","Vínculo conceptual · "+edge.from+" → "+edge.to));
 }
 card.append(summary);
 const body=node("div","inventory-detail");
 if(editing)body.append(rowForSheet(item,label));
 if(item.speaker)body.append(node("p","","Declarante · "+item.speaker));
 if(item.subtitle)body.append(node("p","",item.subtitle));
 for(const edge of item.conceptLinks||[]){
  body.append(node("b","inventory-field","Relación entre ideas · "+edge.kind.replaceAll("_"," ")),node("p","",edge.note));
 }
 if(item.observation){
  const time=reference?.time||item.locatorTime;
  body.append(node("b","inventory-field",reference?"Qué aporta el pasaje":"Referencia registrada"),node("p","",time?`${time} · ${item.observation}`:item.observation));
 }
 if(item.episodeEvidence){
  const episode=item.episodeEvidence;
  const link=node("a","inventory-field",episode.label+" ↗");
  link.href=episode.url;link.target="_blank";link.rel="noopener noreferrer";
  body.append(link,node("p","",episode.contribution));
 }
 if(item.documentEvidence){
  const {url,label}=item.documentEvidence;
  const link=node("a","inventory-field",label+" ↗");
  link.href=url;link.target="_blank";link.rel="noopener noreferrer";
  body.append(link);
 }
 if(item.detail){
  if(item.type!=="acontecimiento")body.append(node("b","inventory-field",item.type==="idea"?"Idea formulada en el análisis":item.support?"Alcance del vínculo revisado":"Contexto de la ficha en el grafo"));
  body.append(node("p","",item.detail));
 }
 if(item.limits)body.append(node("p","","Límite: "+item.limits));
 if(item.status){
  const statuses={mencion_en_la_transcripcion:"mención en la transcripción",identificacion_contextual:"identificación por contexto",identidad_por_contrastar:"identidad pendiente de contraste"};
  body.append(node("p","inventory-status","Estado: "+(statuses[item.status]||item.status.replaceAll("_"," "))));
 }
 if(item.url&&/^https:\/\//.test(item.url)){const link=node("a","",item.sourceLabel?"Fuente de contraste ↗":"Abrir referencia ↗");link.href=item.url;link.target="_blank";link.rel="noopener noreferrer";body.append(link);}
 card.append(body);return card;
}
})();
