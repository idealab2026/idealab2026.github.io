/* Tabla pública de fuentes del proyecto; se apoya en los mismos datos que filtran el orbe. */
(function(global){
"use strict";
function norm(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim()}
function score(s){var v=s.progress?.analysisCoverage??s.progress?.textCoverage;return Number.isFinite(v)&&v>=0&&v<=100?v:null}
function label(s){return "F"+String(s.order).padStart(2,"0")}
function rowsFor(sources,search,type,sort){
 var query=norm(search),shown=(sources||[]).filter(function(s){
  if(!s||s.extra)return false;
  if(type&&type!=="todas"&&s.type!==type)return false;
  return !query||norm([label(s),s.title,s.type,s.creator,(s.participants||[]).join(" "),(s.entities||[]).join(" "),s.book?"Biblioteca de Montecristo":""].join(" ")).includes(query);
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
function renderEntities(source){
 var cell=el("td","sources-entities"),names=source.entities||[];
 if(!names.length){
  cell.appendChild(el("span","sources-unknown","Sin entidades registradas"));
  return cell;
 }
 if(source.contextEntities?.length){
  var outside=new Set(source.contextEntities),direct=names.filter(name=>!outside.has(name));
  cell.appendChild(el("strong",null,"Con pasaje · "+direct.length));
  if(direct.length)fillEntities(cell,source,direct,false);
  var details=el("details","sources-entity-details"),list=el("ul","sources-entity-list");
  details.appendChild(el("summary",null,"Contexto externo · "+outside.size));
  names.filter(name=>outside.has(name)).forEach(name=>list.appendChild(el("li",null,name)));
  details.appendChild(list);
  cell.appendChild(details);
 }else if(source.catalogChapter&&source.chapterEntities?.length){
  var chapter=new Set(source.chapterEntities),list=el("div");
  global.IdeaLabSourceFilters.chapterSwitch(cell,source.catalogChapter,chapter.size,function(only){
   list.replaceChildren();
   fillEntities(list,source,only?names.filter(name=>chapter.has(name)):names,true);
  });
  cell.appendChild(list);
  fillEntities(list,source,names,false);
 }else fillEntities(cell,source,names,false);
 return cell;
}
function fillEntities(cell,source,names,expanded){
 var preview=el("ul","sources-entity-list"),limit=3;
 names.slice(0,limit).forEach(function(name){preview.appendChild(el("li",null,name))});
 cell.appendChild(preview);
 if(names.length>limit){
  var details=el("details","sources-entity-details");
  var more=names.length-limit,sourceId=source.book?source.title:label(source);
  var summary=el("summary");
  function labelDisclosure(){
   summary.textContent=details.open?"Ocultar lista":"Ver "+more+" más";
   var action=details.open?"Ocultar entidades de ":"Ver "+more+" "+(more===1?"entidad más de ":"entidades más de ");
   summary.setAttribute("aria-label",action+sourceId);
  }
  details.open=expanded;
  labelDisclosure();
  details.addEventListener("toggle",labelDisclosure);
  var remaining=el("ul","sources-entity-list");
  names.slice(limit).forEach(function(name){remaining.appendChild(el("li",null,name))});
  details.appendChild(summary);
  details.appendChild(remaining);
  cell.appendChild(details);
 }
}
function mount(opts){
 var engine=opts.engine,details=opts.details,body=opts.body,search=opts.search,type=opts.type,
     sort=opts.sort,count=opts.count;
 if(!engine||!details||!body||!search||!type||!sort||!count)throw Error("Faltan elementos del catálogo de fuentes");
 function render(){
  var all=engine.entries().filter(function(s){return !s.extra}),
      visible=rowsFor(all,search.value,type.value,sort.value);
  var unique=all.filter(function(s){return !s.duplicateOf}),measured=unique.filter(function(s){return score(s)!==null}),complete=measured.filter(function(s){return score(s)===100});
  count.textContent=visible.length+" de "+all.length+" entradas del catálogo · "+measured.length+" de "+unique.length+" fuentes únicas con cobertura medida · "+complete.length+" al 100 % · "+(unique.length-measured.length)+" sin medir";
  body.replaceChildren();
  if(!visible.length){var tr=el("tr"),td=el("td","sources-none","No hay fuentes que cumplan esos filtros.");
   td.colSpan=10;tr.appendChild(td);body.appendChild(tr);return}
  visible.forEach(function(s){
   var tr=el("tr");
   if(s.duplicateOf)tr.className="sources-is-duplicate";
   tr.appendChild(el("td","sources-id",label(s)));
   var name=el("td","sources-title-cell");
   if(s.book&&s.progress?.sections&&window.IdeaLabBookChapters)name.appendChild(window.IdeaLabBookChapters.render(s.title,s.progress,s.sourceUrl));
   else name.appendChild(el("strong",null,s.title));
   if(s.duplicateOf)name.appendChild(el("small","sources-duplicate","Duplicada de F"+String(s.duplicateOf).padStart(2,"0")));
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
     else if(p.textBasis==="caption_segments"&&p.strictAudit&&!p.strictAudit.complete)coverage.appendChild(el("small",null,"El porcentaje mide la lectura del texto. La revisión de las extracciones sigue abierta."));
     else coverage.appendChild(el("small",null,p.originalUnavailable?"Original no localizado":"Texto: "+(p.textCoverage===null?"sin medir":p.textCoverage+" %"+(p.textBasis==="caption_segments"?" de segmentos":""))+(p.closed?" · cierre editorial":"")));
     if(p.strictAudit)coverage.appendChild(el("small",null,p.strictAudit.reviewedSegments+"/"+p.strictAudit.totalSegments+" segmentos · "+(p.strictAudit.complete?"cierre integral":p.strictAudit.reviewedSegments===p.strictAudit.totalSegments?"texto completo · audio/QA pendientes":"auditoría secuencial en curso")));
     if(p.anchorRecovery)coverage.appendChild(el("small",null,"Anclas únicas: "+p.anchorRecovery.unique+"/"+p.anchorRecovery.total+(p.anchorRecovery.ambiguous?" · "+p.anchorRecovery.ambiguous+" ambiguas":"")));
     var listed=s.entities?.length;
     var inventory=listed>0&&listed!==p.nodes?listed+" entidades en la lista · "+p.nodes+" nodos":p.nodes+" ent.";
     coverage.appendChild(el("small",null,inventory+" · "+p.edges+" vínc."));
     coverage.title="Texto "+(b.text===null?"sin medir":b.text.toFixed(1))+"/30 · Entidades y relaciones "+b.extraction.toFixed(1)+"/20 · Declaraciones "+b.statements.toFixed(1)+"/20 ("+p.claims+" registradas) · Documentación "+b.documents.toFixed(1)+"/20 ("+p.references+" enlaces externos distintos; "+p.recordedChecks+" contrastes registrados) · QA "+b.qa+"/10."+(webText||pdfText?"":" Audio "+(p.audioVerified?"verificado":"sin cotejo"));
    }
   if(s.percentInherited)coverage.appendChild(el("small",null,"Heredado de F"+String(s.duplicateOf).padStart(2,"0")));

   tr.appendChild(coverage);
   tr.appendChild(el("td","sources-type",s.type||"No identificado"));
   tr.appendChild(el("td","sources-creator",s.creator||"Por identificar"));
   tr.appendChild(el("td","sources-participants",(s.participants||[]).length?s.participants.join(" · "):
    /podcast|entrevista/i.test(s.type||"")?"Intervinientes por verificar":"—"));
   tr.appendChild(renderEntities(s));
   var linkCell=el("td");
   if(s.sourceUrl){
    var anchor=el("a","sources-open-link","Abrir ↗");
    anchor.href=s.sourceUrl;anchor.target="_blank";anchor.rel="noopener noreferrer";
    anchor.setAttribute("aria-label",s.book?"Abrir ficha de biblioteca: "+s.title:"Abrir fuente original "+label(s));
    linkCell.appendChild(anchor);
   }else linkCell.appendChild(el("span","sources-unknown","Sin URL pública"));
   tr.appendChild(linkCell);tr.appendChild(global.IdeaLabSourceFilters.infographicCell(s.order));
   tr.appendChild(global.IdeaLabSourceAnalysis.cell(s));body.appendChild(tr);
  });
 }
 [search,type,sort].forEach(function(item){item.addEventListener(item===search?"input":"change",render)});
 details.addEventListener("toggle",function(){if(details.open)render()});
 render();
 return {render:render,rowsFor:rowsFor};
}
global.IdeaLabSourceDirectory={mount:mount,rowsFor:rowsFor};
})(window);
