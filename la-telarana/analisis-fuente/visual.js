(function(){
"use strict";
const code=new URLSearchParams(location.search).get("f")||"95";
const source=(window.IDEA_TELARANA_SOURCE_VISUALS||{})[code];
const rows=document.getElementById("rows");
function node(tag,className,value){const el=document.createElement(tag);if(className)el.className=className;if(value!=null)el.textContent=value;return el;}
function failure(message){rows.replaceChildren(node("p","empty",message));document.getElementById("trace-count").textContent="No disponible";}
if(!source){failure("Esta fuente no tiene una vista pública. Selecciona F95, F96 o F97.");return;}
const review=window[source.review];
const graph=window.IDEALAB_IDEAS_GRAPH;
if(!review||!graph||!Array.isArray(review.nodes)||!Array.isArray(graph.nodes)){failure("No se pudieron cargar las conexiones de esta fuente. Vuelve a abrir la página.");return;}
const episode=review.nodes.find(item=>item.kind==="Fuente"&&Array.isArray(item.podcastNotes));
if(!episode){failure("Faltan los localizadores del episodio.");return;}
document.title="F"+code+" · Análisis de la fuente · La Telaraña";
document.getElementById("source-title").textContent=source.title;
document.getElementById("source-lead").textContent=source.lead;
const video=document.getElementById("video-link");video.href=review.metadata.url;
const infographic=document.getElementById("infographic-link");infographic.href=source.infographic;
for(const tab of document.querySelectorAll("[data-source]"))if(tab.dataset.source===code)tab.setAttribute("aria-current","page");
if(code==="95"){
 document.body.classList.add("native-source");
 document.getElementById("source-lead").textContent="Texto literal completo a la izquierda; frases resaltadas y extracciones del grafo a la derecha, en la misma línea.";
 document.getElementById("method").textContent="Transcripción automática original en inglés, sin corregir. Las declaraciones se mantienen atribuidas; el audio sigue pendiente de cotejo. El texto privado se descifra en este navegador.";
 document.getElementById("trace-title").textContent="Transcripción y extracciones";
 document.getElementById("source-column-heading").textContent="Transcripción literal";
 document.querySelector(".column-head").classList.add("native-head");
 rows.classList.add("native-rows");
 renderF95();
 return;
}
async function renderF95(){
 const fragmentKey=new URLSearchParams(location.hash.replace(/^#/,"")).get("clave");
 const key=fragmentKey||sessionStorage.getItem("f95-native-key");
 if(!key){unlock();return;}
 try{
  const response=await fetch("./f95-private.enc.json",{cache:"no-store"});
  if(!response.ok)throw Error("No se pudo cargar el archivo protegido");
  const envelope=await response.json();
  const raw=Uint8Array.from(atob(key.replace(/-/g,"+").replace(/_/g,"/").padEnd(44,"=")),c=>c.charCodeAt(0));
  if(raw.length!==32)throw Error("Clave incorrecta");
  const iv=Uint8Array.from(atob(envelope.iv.replace(/-/g,"+").replace(/_/g,"/").padEnd(16,"=")),c=>c.charCodeAt(0));
  const data=Uint8Array.from(atob(envelope.data.replace(/-/g,"+").replace(/_/g,"/").padEnd(Math.ceil(envelope.data.length/4)*4,"=")),c=>c.charCodeAt(0));
  const cryptoKey=await crypto.subtle.importKey("raw",raw,{name:"AES-GCM"},false,["decrypt"]);
  const decoded=await crypto.subtle.decrypt({name:"AES-GCM",iv},cryptoKey,data);
  const payload=JSON.parse(new TextDecoder().decode(decoded));
  if(payload.source!=="F95"||payload.captionCount!==1275||payload.captions.length!==1275||payload.marks.length!==source.rows.length)throw Error("La transcripción no coincide con F95");
  sessionStorage.setItem("f95-native-key",key);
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
    const entityLine=node("p","native-element");entityLine.append(node("b","","Entidad · "+item.entity.kind+": "),document.createTextNode(item.entity.name));box.append(entityLine);
    if(item.event){const eventLine=node("p","native-element");eventLine.append(node("b","","Evento: "),document.createTextNode(item.event.name||item.event.title));box.append(eventLine);}
    right.append(box);
   }
   line.append(time,words,arrow,right);view.append(line);
  }
  rows.replaceChildren(view);
  document.getElementById("trace-count").textContent=payload.captionCount+" líneas · "+payload.marks.length+" extracciones";
 }catch(error){console.error("F95: no se pudo abrir la vista privada",error);unlock("No se pudo abrir la transcripción. Comprueba la clave de acceso.");}
}
function unlock(message){
 const wrap=node("div","native-unlock");
 wrap.append(node("h3","","Abrir transcripción privada"));
 wrap.append(node("p","",message||"Introduce la clave privada para mostrar el texto dentro de esta página."));
 const form=node("form","native-unlock-form");
 const input=node("input");input.type="password";input.name="key";input.autocomplete="off";input.setAttribute("aria-label","Clave privada de F95");input.required=true;
 const button=node("button","","Abrir vista");button.type="submit";
 form.append(input,button);form.addEventListener("submit",event=>{event.preventDefault();sessionStorage.setItem("f95-native-key",input.value.trim());renderF95();});
 wrap.append(form);rows.replaceChildren(wrap);
 document.getElementById("trace-count").textContent="Acceso privado";
}
const notes=new Map(episode.podcastNotes.map(item=>[item.title,item]));
const ideas=new Map(graph.nodes.map(item=>[item.id,item]));
const entities=new Map(review.nodes.map(item=>[item.id,item]));
const fragment=document.createDocumentFragment();
for(const [noteTitle,ideaId,entityId] of source.rows){
 const note=notes.get(noteTitle),idea=ideas.get(ideaId),entity=entities.get(entityId);
 if(!note||!idea||!entity){failure("Falta una conexión editorial de esta fuente. La publicación necesita corrección.");console.error("Conexión incompleta",{code,noteTitle,ideaId,entityId});return;}
 const row=node("article","trace-row");
 const left=node("div","passage");
 const loc=note.transcriptLocator||{};
 left.append(node("p","time","Índice de segmento "+loc.segmentIndex+" · "+loc.timecode));
 left.append(node("h3","",note.title));
 left.append(node("p","",note.text));
 const link=node("a","","Ver este momento en YouTube");link.href=note.source;link.target="_blank";link.rel="noopener noreferrer";left.append(link);
 const arrow=node("div","arrow","⟶");arrow.setAttribute("aria-hidden","true");
 const right=node("div","result");
 right.append(node("p","type","Idea extraída"));
 right.append(node("h3","",idea.title));
 right.append(node("p","",idea.statement));
 const tag=node("p","entity");tag.append(node("strong","","Entidad relacionada: "),document.createTextNode(entity.name));right.append(tag);
 row.append(left,arrow,right);fragment.append(row);
}
rows.replaceChildren(fragment);
document.getElementById("trace-count").textContent=source.rows.length+" conexiones localizadas";
})();
