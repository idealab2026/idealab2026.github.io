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
const literal=code==="95";
const excerpts=literal?window.IDEA_TELARANA_F95_EXCERPTS:null;
if(literal&&(!excerpts||source.rows.some(([title])=>!Array.isArray(excerpts[title])))){failure("Faltan pasajes literales de esta fuente.");return;}
document.title="F"+code+" · Análisis de la fuente · La Telaraña";
document.getElementById("source-title").textContent=source.title;
document.getElementById("source-lead").textContent=source.lead;
const video=document.getElementById("video-link");video.href=review.metadata.url;
const infographic=document.getElementById("infographic-link");infographic.href=source.infographic;
if(literal){
 document.getElementById("method").textContent="A la izquierda se leen extractos literales breves de los subtítulos automáticos originales en inglés, sin corregir sus errores. Los intervalos entre extractos se omiten. Las marcas son de YouTube y el audio sigue pendiente de cotejo. A la derecha se ve la idea y la entidad extraídas; cada flecha señala una relación editorial, no confirma la declaración.";
 document.getElementById("source-column-heading").textContent="Transcripción literal · extractos";
 rows.classList.add("transcript-mode");
}
for(const tab of document.querySelectorAll("[data-source]"))if(tab.dataset.source===code)tab.setAttribute("aria-current","page");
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
 if(literal){
  const transcript=node("div","transcript-lines");
  for(const [stamp,words] of excerpts[noteTitle]){
   const line=node("p","transcript-line");
   line.append(node("span","stamp","["+stamp+"]"),node("span","words",words));
   transcript.append(line);
  }
  left.append(transcript);
 }else{
  left.append(node("p","time","Índice de segmento "+loc.segmentIndex+" · "+loc.timecode));
  left.append(node("h3","",note.title));
  left.append(node("p","",note.text));
 }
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
document.getElementById("trace-count").textContent=source.rows.length+(literal?" conexiones · extractos literales seleccionados":" conexiones localizadas");
})();
