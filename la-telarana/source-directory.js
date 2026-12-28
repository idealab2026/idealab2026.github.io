/* Tabla pública de fuentes del proyecto; se apoya en los mismos datos que filtran el orbe. */
(function(global){
"use strict";
function norm(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim()}
function score(s){var v=s.progress?.analysisCoverage??s.progress?.textCoverage;return Number.isFinite(v)&&v>=0&&v<=100?v:null}
function label(s){return "F"+String(s.order).padStart(2,"0")}
function match(s,query){
 if(!query)return true;
 if(/^f\d+$/i.test(query))return s.order===Number(query.slice(1));
 if([label(s),s.title,s.type,s.creator,...(s.participants||[]),s.book?"Biblioteca de Montecristo":""].some(x=>norm(x).includes(query)))return true;
 for(const [kind,list] of [["Entidad",s.entities],["Idea",s.ideas]]){
  var hit=list?.find(x=>norm(x).includes(query));
  if(hit)return kind+" · "+hit;
 }
 return false;
}
function rowsFor(sources,search,type,sort){
 var query=norm(search),shown=(sources||[]).filter(function(s){
  if(!s||s.extra)return false;
  if(type&&type!=="todas"&&s.type!==type)return false;
  return match(s,query);
 });
 return shown.slice().sort(function(a,b){
  if(sort==="percent-desc"||sort==="percent-asc"){
   var x=score(a),y=score(b);
   if(x===null&&y!==null)return 1;
   if(y===null&&x!==null)return -1;
   if(x!==null&&y!==null&&x!==y)return sort==="percent-desc"?y-x:x-y;
  }
  return sort==="order-desc"?b.order-a.order:a.order-b.order;
 });
}
function el(tag,cls,value){
 var item=document.createElement(tag);
 if(cls)item.className=cls;
 if(value!==undefined&&value!==null)item.textContent=String(value);
 return item;
}
function renderCount(row,source,kind){
 var isIdea=kind==="ideas",isGraphic=kind==="graphics",items=source[kind]||[];
 var title=isGraphic?"Infografías":isIdea?"Ideas":"Entidades";
 var cell=el("td","sources-"+kind);
 if(!items.length){
  cell.appendChild(el("span","zero",0));
  return cell;
 }
 var code=label(source),id="list-"+code+"-"+kind;
 var button=el("button","total",isGraphic?items.length+" fichas":items.length);
 button.type="button";
 button.setAttribute("aria-label",items.length+" "+title.toLowerCase()+" de "+code);
 button.setAttribute("aria-expanded","false");
 cell.appendChild(button);
 function close(){
  row.classList.remove("selected");
  button.setAttribute("aria-expanded","false");
  button.removeAttribute("aria-controls");
  document.getElementById(id)?.remove();
  row.closeList=null;
 }
 button.addEventListener("click",function(){
  var isOpen=button.getAttribute("aria-expanded")==="true";
  if(row.closeList)row.closeList();
  if(isOpen)return;
  var panel=el("tr","detail-row "+(isGraphic?"graphic-list":isIdea?"idea-list":"entity-list"));
  var content=el("td"),head=el("div","detail-top"),list=el("ul");
  var heading=el("strong"),link=el("a",null,"Ver en el mapa de "+title.toLowerCase());
  var path=(isIdea?"../ideas/":"../")+"?fuente="+encodeURIComponent(source.ideaSource||code);
  link.href=path;
  if(isGraphic){
   link.textContent="Abrir el libro en la Biblioteca ↗";
   link.href=source.sourceUrl;link.rel="noopener noreferrer";link.target="_blank";
  }
  panel.id=id;
  content.colSpan=8;
  function show(selection){
   var names=selection||items;
   heading.textContent=code+" · "+title+(isGraphic?" de la Biblioteca de Montecristo":"")+" ("+names.length+")";
   list.replaceChildren();
   var ids=isIdea?source.ideaIds:source.entityIds;
   names.forEach(function(name,i){
    var li=el("li"),a=el("a",null,isGraphic?name.label+"\u00a0↗":name);
    if(isGraphic){
     a.href=source.sourceUrl+"&video="+name.id+"#infografia-capitulo";
     a.target="_blank";a.rel="noopener noreferrer";
    }else{
     var key=ids?.[selection?items.indexOf(name):i];
     a.href=key?path+(isIdea?"&idea=":"&entidad=")+encodeURIComponent(key):path+"&buscar="+encodeURIComponent(name);
    }
    li.appendChild(a);list.appendChild(li);
   });
  }
  head.appendChild(heading);
  var chapters=isGraphic?null:isIdea?source.chapterIdeas:source.chapterEntitiesByNumber;
  if(chapters&&Object.keys(chapters).length)global.IdeaLabSourceFilters.chapterSwitch(head,chapters,show);
  head.appendChild(link);
  var dismiss=el("button",null,"Cerrar ×");dismiss.type="button";
  dismiss.addEventListener("click",function(){close();button.focus()});
  head.appendChild(dismiss);
  show();content.appendChild(head);content.appendChild(list);panel.appendChild(content);
  row.after(panel);row.closeList=close;row.classList.add("selected");
  button.setAttribute("aria-controls",id);
  button.setAttribute("aria-expanded","true");
 });
 return cell;
}
function mount(opts){
 var engine=opts.engine,body=opts.body,search=opts.search,type=opts.type,
     sort=opts.sort,count=opts.count;
 if(!engine||!body||!search||!type||!sort||!count)throw Error("Faltan elementos del catálogo de fuentes");
 function render(){
  var all=engine.entries().filter(function(s){return !s.extra}),
      visible=rowsFor(all,search.value,type.value,sort.value);
  var unique=all.filter(function(s){return !s.duplicateOf}),measured=unique.filter(function(s){return score(s)!==null}),complete=measured.filter(function(s){return score(s)===100});
  count.textContent=visible.length+" de "+all.length+" entradas · "+unique.length+" fuentes únicas";
  count.title=measured.length+" con cobertura medida · "+complete.length+" al 100 % · "+(unique.length-measured.length)+" sin medir";
  if(opts.clear)opts.clear.disabled=!search.value && type.value==="todas" && sort.value==="order-asc";
  body.replaceChildren();
  if(!visible.length){var tr=el("tr"),td=el("td","sources-none","No hay fuentes que cumplan esos filtros.");
   tr.className="empty-row";td.colSpan=8;tr.appendChild(td);body.appendChild(tr);return}
  visible.forEach(function(s){
   var tr=el("tr");
   if(s.duplicateOf)tr.className="sources-is-duplicate";
   var code=label(s),number=el("td","sources-id"),permalink=el("a",null,code);
   permalink.href="?fuente="+code;permalink.setAttribute("aria-label","Ver solo "+code);
   number.appendChild(permalink);tr.appendChild(number);
   var name=el("td","sources-title-cell");
   if(s.book&&s.progress?.sections&&window.IdeaLabBookChapters)name.appendChild(window.IdeaLabBookChapters.render(s.title,s.progress,s.sourceUrl,s.graphics,s.readings));
   else name.appendChild(el("strong",null,s.title));
   if(s.duplicateOf)name.appendChild(el("small","sources-duplicate","Duplicada de F"+String(s.duplicateOf).padStart(2,"0")));
   name.appendChild(el("span","sources-type",[s.type,s.creator].filter(Boolean).join(" · ")));
   if(s.participants?.length)name.appendChild(el("span","sources-participants",s.participants.join(" · ")));
   else if(/podcast|entrevista/i.test(s.type||""))name.appendChild(el("span","sources-participants","Intervinientes por verificar"));
   var reason=match(s,norm(search.value));
   if(typeof reason==="string")name.appendChild(el("span","source-match",reason));
   tr.appendChild(name);
   var coverage=el("td","sources-coverage");
   var webText=s.type==="Artículo o web"&&s.progress?.textBasis==="characters";
   var pdfText=s.type==="Documento PDF"&&s.progress?.textBasis==="characters";
   if(score(s)!==null){
    var strong=el("strong",null,score(s)+(webText?" % de texto web revisado":pdfText?" % de texto del PDF revisado":" % analizado"));coverage.appendChild(strong);
    var bar=el("div","sources-progress-bar"),fill=el("span");
    fill.style.width=Math.min(100,Math.max(0,score(s)))+"%";bar.appendChild(fill);coverage.appendChild(bar);
   }else coverage.appendChild(el("strong","sources-unknown","Sin medir"));
   if(s.book&&s.progress){
    if(s.progress.editorialAudit)coverage.appendChild(el("small",null,s.progress.editorialAudit.completed+" / "+s.progress.editorialAudit.total+" apartados auditados · lectura histórica: "+s.progress.textCoverage+" %"));
    else coverage.appendChild(el("small",null,s.progress.reviewedUnits+" / "+s.progress.totalUnits+" caracteres del texto disponible"));
    if(s.progress.supplementalSections)coverage.appendChild(el("small",null,"Anexos OCR pendientes de revisión: "+s.progress.supplementalSections));
   }else if(s.progress){
     var p=s.progress,b=p.parts;
     if(webText)coverage.appendChild(el("small",null,p.closed?"Web archivada · revisión editorial cerrada":"Web archivada · contraste pendiente"));
     else if(pdfText)coverage.appendChild(el("small",null,p.closed?"PDF archivado · revisión editorial cerrada":"PDF archivado · revisión editorial pendiente"));
     else if(s.type==="Podcast / entrevista"&&s.percent===0&&p.textCoverage===null&&!p.originalUnavailable)coverage.appendChild(el("small",null,"Pendiente de transcripción"));
     else if(p.strictAudit?.reviewedSegments===0)coverage.appendChild(el("small",null,"Transcripción guardada · análisis pendiente"));
     else if(p.textBasis==="caption_segments"&&p.strictAudit&&!p.strictAudit.complete)coverage.appendChild(el("small",null,"Lectura del texto · extracciones en revisión"));
     else coverage.appendChild(el("small",null,p.originalUnavailable?"Original no localizado":"Texto: "+(p.textCoverage===null?"sin medir":p.textCoverage+" %"+(p.textBasis==="caption_segments"?" de segmentos":""))+(p.closed?" · cierre editorial":"")));
     if(p.strictAudit?.reviewedSegments===0)coverage.appendChild(el("small",null,p.strictAudit.totalSegments+" segmentos"));
     else if(p.strictAudit)coverage.appendChild(el("small",null,p.strictAudit.reviewedSegments+"/"+p.strictAudit.totalSegments+" segmentos · "+(p.strictAudit.complete?"cierre integral":p.strictAudit.reviewedSegments===p.strictAudit.totalSegments?"texto completo · audio y revisión pendientes":"auditoría secuencial en curso")));
     if(p.anchorRecovery)coverage.appendChild(el("small",null,"Anclas únicas: "+p.anchorRecovery.unique+"/"+p.anchorRecovery.total+(p.anchorRecovery.ambiguous?" · "+p.anchorRecovery.ambiguous+" ambiguas":"")));
     coverage.appendChild(el("small",null,p.edges+" vínculos"));
     coverage.title="Texto "+(b.text===null?"sin medir":b.text.toFixed(1))+"/30 · Entidades y relaciones "+b.extraction.toFixed(1)+"/20 · Declaraciones "+b.statements.toFixed(1)+"/20 ("+p.claims+" registradas) · Documentación "+b.documents.toFixed(1)+"/20 ("+p.references+" enlaces externos distintos; "+p.recordedChecks+" contrastes registrados) · QA "+b.qa+"/10."+(webText||pdfText?"":" Audio "+(p.audioVerified?"verificado":"sin cotejo"));
    }
   if(s.percentInherited)coverage.appendChild(el("small",null,"Heredado de F"+String(s.duplicateOf).padStart(2,"0")));

   if(Number.isFinite(s.ideaCoverage)&&s.ideaCoverage!==score(s))coverage.appendChild(el("small",null,"Revisión de ideas · "+s.ideaCoverage.toLocaleString("es-ES")+" %"));
   tr.appendChild(coverage);
   tr.appendChild(renderCount(tr,s,"entities"));
   tr.appendChild(renderCount(tr,s,"ideas"));
   var linkCell=el("td");
   if(s.sourceUrl){
    var anchor=el("a","sources-open-link","Abrir ↗");
    anchor.href=s.sourceUrl;anchor.target="_blank";anchor.rel="noopener noreferrer";
    anchor.setAttribute("aria-label",s.book?"Abrir ficha de biblioteca: "+s.title:"Abrir fuente original "+label(s));
    linkCell.appendChild(anchor);
   }else linkCell.appendChild(el("span","sources-unknown","Sin URL pública"));
   tr.appendChild(linkCell);
   tr.appendChild(s.book&&s.graphics?.length?renderCount(tr,s,"graphics"):global.IdeaLabSourceFilters.infographicCell(s.order));
   tr.appendChild(global.IdeaLabSourceAnalysis.cell(s));body.appendChild(tr);
  });
 }
 [search,type,sort].forEach(function(item){item.addEventListener(item===search?"input":"change",render)});

 render();
 return {render:render,rowsFor:rowsFor};
}
global.IdeaLabSourceDirectory={mount:mount,rowsFor:rowsFor};
})(window);
