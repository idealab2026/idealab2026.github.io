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
 if(!source.privateVisual){failure("No está disponible la vista íntegra privada.");return;}
 document.getElementById("source-lead").textContent="Transcripción íntegra y compacta: las frases que sustentan cada extracción aparecen en color y conectadas mediante flechas con las ideas y entidades del análisis.";
 document.getElementById("method").textContent="La vista íntegra se guarda en Drive privado y requiere acceso con la cuenta institucional. El texto automático de YouTube conserva sus errores; el audio sigue pendiente de cotejo. Las declaraciones de los entrevistados permanecen atribuidas.";
 document.getElementById("trace-title").textContent="Transcripción íntegra y extracciones";
 document.getElementById("trace-count").textContent="1.275 segmentos · 10 marcas";
 document.querySelector(".column-head").hidden=true;
 rows.classList.add("private-preview");
 const panel=node("div","private-visual");
 const link=node("a","private-link","Abrir vista completa en Drive ↗");link.href=source.privateVisual;link.target="_blank";link.rel="noopener noreferrer";
 const explanation=node("p","","Solo la cuenta institucional autorizada puede ver el texto íntegro.");
 const details=node("details","private-inline");details.append(node("summary","","Ver dentro de esta página con acceso institucional"));
 const frame=node("iframe","private-frame");frame.src=source.privateVisual.replace(/\/view$/, "/preview");frame.title="F95: transcripción íntegra y extracciones en Drive privado";frame.loading="lazy";
 details.append(frame);panel.append(link,explanation,details);rows.replaceChildren(panel);
 return;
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
