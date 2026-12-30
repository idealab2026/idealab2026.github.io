/* Selector público de fuentes: filtrado de la presentación sin alterar ni reatribuir el expediente canónico. */
(function(global){
"use strict";
function norm(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim()}
// El material gráfico es una capa editorial independiente de la cobertura y del catálogo central.
function infographicPath(order){
 if(!Number.isInteger(order)||order<1||order>999)return null;
 var code=String(order).padStart(2,"0");
 var path=(global.IDEA_TELARANA_SOURCE_INFOGRAPHICS||{})[code];
 var prefix="/la-telarana/infografias/f"+code+"-";
 return typeof path==="string"&&path.startsWith(prefix)&&/^[a-z0-9-]+\.(?:png|webp|jpg|svg)(?:\?v=[0-9a-f]{16})?$/.test(path.slice(prefix.length))?path:null;
}
function chapterSwitch(cell,groups,onChange){
 var label=document.createElement("label"),select=document.createElement("select");
 label.className="sources-chapter-filter";
 select.setAttribute("aria-label","Filtrar por capítulo");
 function option(value,title){
  var item=document.createElement("option");item.value=value;item.textContent=title;select.appendChild(item);
 }
 option("","Todo el libro");
 Object.entries(groups).forEach(function([number,items]){
  option(number,"Capítulo "+number+" ("+items.length+")");
 });
 label.appendChild(select);cell.appendChild(label);
 select.addEventListener("change",function(){onChange(groups[select.value]||null)});
}
function infographicCell(order){
 var cell=document.createElement("td"),path=infographicPath(order);
 var publicPng=global.IDEA_TELARANA_SHEET_PNG?.[String(order).padStart(2,"0")];
 if(!path&&publicPng?.digest)path=publicPng.href;
 if(path){
  var link=document.createElement("a");link.className="sources-open-link";
  link.textContent="Ver infografía ↗";
  link.href=global.ideaLabPublicInfographic?.(String(order).padStart(2,"0"))||path;
  link.target="_blank";link.rel="noopener noreferrer";
  link.setAttribute("aria-label","Ver infografía de F"+String(order).padStart(2,"0"));cell.appendChild(link);
 }else{
  var empty=document.createElement("span");empty.className="sources-unknown";empty.textContent="—";cell.appendChild(empty);
 }
 return cell;
}
function sourceForModule(mod){
 var key=String(mod&&mod.key||""),label=String(mod&&mod.label||"");
 if(/F48_EXTERNAL/.test(key))return "extra:f48-external"; // La lectura independiente NO es el PDF F48 original.
 if(/F49_CANDIDATE/.test(key))return "extra:f49-candidate"; // No confundir artículo candidato y fuente original.
 if(key==="IDEA_TELARANA_PODCAST_150")return "f69";
 if(key==="IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO")return "f1";
 if(key==="IDEA_TELARANA_EPISODE_CEUTA_2026"||key==="IDEA_TELARANA_CEUTA_TRANSCRIPT_REVIEW")return "f2";
 if(key==="IDEA_TELARANA_FRATTINI_EXTERNAL")return "extra:mashal-context";
 var found=label.match(/^Fuente\s+(\d+)/i)||key.match(/(?:_F|_SOURCE)(\d+)_/);
 return found?"f"+Number(found[1]):"extra:"+norm(label).replace(/ /g,"-");
}
// Planning index, not measured completeness. Unknown text coverage receives no points.
function scoreProgress(config,counts){
 if(!config)return null;
 const n=counts.nodes||0,e=counts.edges||0;
 const claims=Math.max(config.recordedStatements||0,counts.claims||0);
 const refs=counts.references||0,checks=config.recordedChecks||0;
 const text=config.textCoverage;
 const parts={text:text===null?null:30*text/100,
  extraction:10*Math.min(1,n/config.targetEntities)+10*Math.min(1,e/config.targetEntities),
  statements:20*Math.min(1,claims/config.targetStatements),
  documents:20*Math.min(1,Math.max(refs,checks)/config.targetReferences),
  qa:(config.closed?5:0)+(config.audioVerified?5:0)};
 if(config.originalUnavailable){for(const k of Object.keys(parts))if(parts[k]!==null)parts[k]=0;}
 const score=Math.round(Object.values(parts).reduce((a,b)=>a+(b||0),0));
 return {score,parts,strictAudit:config.strictAudit||null,textCoverage:text,textBasis:config.textBasis||null,anchorRecovery:config.anchorRecovery||null,nodes:n,edges:e,claims,references:refs,recordedChecks:checks,closed:config.closed,audioVerified:config.audioVerified,originalUnavailable:config.originalUnavailable};
}
function sourceLink(value){
 var s=String(value||"").trim(),m=s.match(/^https?:\/\/([^/?#]+)([^#]*)/i);
 if(!m||/(^|\.)(youtube\.com|youtu\.be|docs\.google\.com|drive\.google\.com|notebooklm\.google\.com)$/i.test(m[1]))return "";
 return m[1].toLowerCase()+m[2].replace(/([?&])(?:utm_[^=&]+|fbclid|gclid)=[^&]*/gi,"$1").replace(/\?&/g,"?").replace(/&&+/g,"&").replace(/[?&]$/,"").replace(/\/$/,"");
}
function sameOriginal(value,original){
 if(!value||!original)return false;
 var a=String(value).match(/(?:youtube\.com\/watch\?(?:[^#]*&)?v=|youtu\.be\/)([A-Za-z0-9_-]{11})/i),b=String(original).match(/(?:youtube\.com\/watch\?(?:[^#]*&)?v=|youtu\.be\/)([A-Za-z0-9_-]{11})/i);
 if(a&&b)return a[1]===b[1];
 return String(value).split(/[?#]/)[0].replace(/\/$/,"")===String(original).split(/[?#]/)[0].replace(/\/$/,"");
}

function createTracker(sourceCatalog,bibliography){
 var publicSources=(sourceCatalog||[]).filter(function(s){return s&&Number.isInteger(s.order)&&s.order>=1&&s.order<=999})
  .map(function(s){return {id:"f"+s.order,order:s.order,title:String(s.title||"Fuente "+s.order),duplicateOf:s.duplicateOf||null,
   percent:Number.isFinite(s.percent)?s.percent:null,percentInherited:Boolean(s.percentInherited),progressV2:s.progressV2||null,
   sourceUrl:/^https?:\/\//i.test(s.sourceUrl||"")?s.sourceUrl:null,
   type:String(s.type||"Tipo por determinar"),creator:s.creator||null,
   participants:Array.isArray(s.participants)?s.participants.filter(function(p){return typeof p==="string"&&p.trim()}):[]}});
 publicSources=publicSources.concat(bibliography||[]);
 var membership=new Map(),labels=new Map(),sourceMeta=new Map(),graphNodes=new Map(),episodeKeys=new Map();
 function evidenceSourceKey(item){
  if(!item||typeof item!=="object")return null;
  var id=String(item.episodeId||""),explicit=Number(item.sourceOrder);
  if(Number.isInteger(explicit)&&explicit>0&&publicSources.some(function(s){return s.id==="f"+explicit}))return "f"+explicit;
  if(episodeKeys.has(id))return episodeKeys.get(id);
  var m=id.match(/^idealab-f(\d+)(?:-|$)/i);
  if(m&&publicSources.some(function(s){return s.id==="f"+Number(m[1])}))return "f"+Number(m[1]);
  if(id&&publicSources.some(function(s){return s.id===id}))return id;
  var link=String(item.transcriptSource||item.source||"");
  if(!link)return null;
  // Los identificadores de vídeo deben coincidir: compartir /watch no identifica una fuente.
  var video=function(v){return String(v||"").match(/(?:youtube\.com\/watch\?(?:[^#]*&)?v=|youtu\.be\/)([A-Za-z0-9_-]{11})/i)};
  var v=video(link);
  var matches=publicSources.filter(function(s){
   if(s.duplicateOf||!s.sourceUrl)return false;
   var w=video(s.sourceUrl);
   if(v||w)return Boolean(v&&w&&v[1]===w[1]);
   return sourceLink(link)&&sourceLink(link)===sourceLink(s.sourceUrl);
  });
  return matches.length===1?matches[0].id:null;
 }
 function filterEvidence(items,selected){
  var rows=Array.isArray(items)?items:[];
  if(selected===null||selected===undefined)return rows.slice();
  return rows.filter(function(item){var key=evidenceSourceKey(item);return key!==null&&selected.has(key)});
 }
 function evidenceLabel(item){
  var key=evidenceSourceKey(item),s=publicSources.find(function(row){return row.id===key});
  if(s)return s.order?"F"+String(s.order).padStart(2,"0")+" · "+(s.creator||s.title):s.title;
  return key&&labels.get(key)||"";
 }
 function section(key){
  if(!membership.has(key))membership.set(key,{nodes:new Set(),edges:new Set(),claims:new Set(),references:new Set()});
  return membership.get(key);
 }
 // Solo los inventarios con pasajes cotejados con el texto generan una ficha
 // local. Mantener el ID de la vista original aunque el grafo fusione un alias.
 var transcriptIndex=new Map();
 function indexPassages(config,node,id){
  if(!config||config.book||config.duplicateOf)return;
  for(var note of node.podcastNotes||[]){
   var range=note?.transcriptLocator?.segmentRange;
   if(!note?.transcriptVerified||note.sourceOrder!==config.order||!Array.isArray(range)||
    !Number.isInteger(range[0])||!Number.isInteger(range[1])||range[0]<0||range[1]<=range[0])continue;
   if(!transcriptIndex.has(id))transcriptIndex.set(id,new Map());
   var bySource=transcriptIndex.get(id);
   if(!bySource.has(config.id))bySource.set(config.id,{source:config,itemId:node.id,ranges:new Map()});
   var row=bySource.get(config.id),key=range.join("-");
   row.ranges.set(key,Math.max(row.ranges.get(key)||1,Number.isInteger(note.occurrences)?note.occurrences:1));
  }
 }
 function transcriptSources(id,selected){
  var rows=[];
  for(var row of transcriptIndex.get(id)?.values()||[]){
   if(selected!=null&&!selected.has(row.source.id))continue;
   var count=0;row.ranges.forEach(function(value){count+=value});
   rows.push({order:row.source.order,title:row.source.title,creator:row.source.creator,
    itemId:row.itemId,passages:row.ranges.size,occurrences:count});
  }
  return rows;
 }
 function register(key,label,raw,beforeNodeIds,beforeEdgeIds,afterNodes,afterEdges){
  if(!key)return;
  var part=section(key);
  if(raw?.metadata?.transcriptInventory===true)part.transcriptInventory=true;
  if(label)labels.set(key,label);
  // Registrar identidad del episodio, no la mera pertenencia de una entidad a la fuente.
  if(raw&&raw.metadata){
   [raw.metadata.id,raw.metadata.episodeId].forEach(function(id){
    if(typeof id==="string"&&id.trim()&&!episodeKeys.has(id))episodeKeys.set(id,key);
   });
  }
  var config=publicSources.find(function(s){return s.id===key});
  if(config&&raw){
   function collect(item){
    if(!item)return;
    var link=sourceLink(item.source);
    if(link&&!sameOriginal(item.source,config.sourceUrl))part.references.add(link);
    (Array.isArray(item.podcastNotes)?item.podcastNotes:[]).forEach(function(note){
     if(!note||!note.text)return;
     var ref=sourceLink(note.source);
     if(ref&&!sameOriginal(note.source,config.sourceUrl))part.references.add(ref);
     if(sameOriginal(note.source,config.sourceUrl)&&!/extern|contexto_documental_no|no_mencion/i.test(String(note.status||"")))part.claims.add(norm(note.text));
    });
   }
   (raw.nodes||[]).forEach(collect);(raw.edges||[]).forEach(collect);
  }
  // Solo roles explícitos en los metadatos del episodio: un personaje citado NO es necesariamente interviniente.
  if(/^f\d+$/.test(key)&&raw&&raw.metadata&&typeof raw.metadata==="object"){
   var m=raw.metadata,old=sourceMeta.get(key)||{creator:null,participants:[]};
   var channel=m.channel||m.publisher||m.production||m.creator||null;
   if(typeof channel==="string"&&channel.length<125&&!/entrevista audiovisual remitida|transcripci[oó]n|usuario|investigaci[oó]n externa/i.test(channel))old.creator=old.creator||channel;
   [m.host,m.interviewHost,m.guest,m.interviewer,m.guests,m.presenters].forEach(function(v){
    (Array.isArray(v)?v:[v]).forEach(function(person){
     if(typeof person==="string"&&person.trim()&&person.length<100&&!old.participants.includes(person.trim()))old.participants.push(person.trim());
    })
   });
   sourceMeta.set(key,old);
  }
  var nodeById=new Map(afterNodes.map(function(n){return[n.id,n]})),
      nodeByName=new Map();
  graphNodes=nodeById;
  afterNodes.forEach(function(n){if(!nodeByName.has(norm(n.name)))nodeByName.set(norm(n.name),n)});
  var beforeNodes=new Set(beforeNodeIds||[]),beforeEdges=new Set(beforeEdgeIds||[]);
  afterNodes.forEach(function(n){if(!beforeNodes.has(n.id))part.nodes.add(n.id)});
  afterEdges.forEach(function(e){
   if(!beforeEdges.has(e.id)){
    part.edges.add(e.id);part.nodes.add(e.a);part.nodes.add(e.b);
   }
  });
  if(!raw||!Array.isArray(raw.nodes))return;
  var idMap=new Map();
  raw.nodes.forEach(function(n){
   if(!n||!n.id)return;
   var alias=norm(n.name)==="palantir"?"on-palantir":norm(n.name)==="organizacion del tratado del atlantico norte otan"?"f21-nato":null;
   var canonical=nodeById.get(n.id)||nodeById.get(alias)||nodeByName.get(norm(n.name));
   if(canonical){
    idMap.set(n.id,canonical.id);part.nodes.add(canonical.id);
    if(raw.metadata?.transcriptInventory===true)indexPassages(config,n,canonical.id);
   }
  });
  if(!Array.isArray(raw.edges))return;
  var byPair=new Map();
  afterEdges.forEach(function(e){
   var pair=[e.a,e.b].sort().join("::");
   if(!byPair.has(pair))byPair.set(pair,[]);
   byPair.get(pair).push(e)
  });
  raw.edges.forEach(function(e){
   if(!e)return;
   var a=idMap.get(e.a)||e.a,b=idMap.get(e.b)||e.b;
   if(!nodeById.has(a)||!nodeById.has(b)||a===b)return;
   var matching=byPair.get([a,b].sort().join("::"))||[];
   var edge=matching.find(function(v){return norm(v.type)===norm(e.type)})||matching[0];
   if(edge){part.edges.add(edge.id);part.nodes.add(edge.a);part.nodes.add(edge.b)}
  });
 }
 function applySheet(sheet,data){
  if(!sheet)return;
  data.nodes.push(...sheet.nodes);data.edges.push(...sheet.edges);
  graphNodes=new Map(data.nodes.map(n=>[n.id,n]));
  const edges=new Map(data.edges.map(e=>[e.id,e]));
  const configs=new Map(publicSources.map(s=>[s.order,s]));
  for(const {id,rawId,edge,note,priorRange} of sheet.sources){
   const config=configs.get(note.sourceOrder),part=section(config.id);
   const item=(edge?edges:graphNodes).get(id);
   const notes=item.podcastNotes||(item.podcastNotes=[]);
   const prev=priorRange?notes.findIndex(n=>!n.visualURL&&evidenceSourceKey(n)===config.id&&
      String(n.transcriptLocator?.segmentRange)===String(priorRange)):-1;
   if(prev<0)notes.push(note);else notes[prev]=note;
   part.claims.add(norm(note.text));
   if(edge){part.edges.add(id);continue}
   part.nodes.add(id);
   if(priorRange)transcriptIndex.get(id)?.get(config.id)?.ranges.delete(priorRange.join("-"));
   indexPassages(config,{id:rawId,podcastNotes:[note]},id);
  }
 }
 function entries(){
  var entries=publicSources.map(function(s){
   var p=membership.get(s.id),count=p?p.nodes.size:0,relations=p?p.edges.size:0;
   var canonical=membership.get(s.duplicateOf?"f"+s.duplicateOf:s.id);
   var progress=s.book?s.progress:scoreProgress(s.progressV2,{nodes:canonical?canonical.nodes.size:0,edges:canonical?canonical.edges.size:0,claims:canonical?canonical.claims.size:0,references:canonical?canonical.references.size:0});
   var meta=sourceMeta.get(s.id)||{creator:null,participants:[]};
   var people=Array.from(new Set(s.participants.concat(meta.participants)));
   var entities=new Set();
   var chapters=Object.fromEntries((s.catalogChapters||[]).map(number=>[number,[]]));
   var bookMentions=s.catalogChapter?new Map(s.entities.map(item=>[norm(item.name),item])):null;
   if(canonical)canonical.nodes.forEach(function(id){
    var node=graphNodes.get(id);
    if(!node||!node.name)return;
    var mention=bookMentions&&bookMentions.get(norm(node.name));
    // Una obra citada puede compartir la URL de la ficha del libro que la menciona.
    if(!mention&&!canonical.transcriptInventory&&entityType(node)==="Fuente"&&sameOriginal(node.source,s.sourceUrl))return;
    if(mention?.chapterReferences){
     for(const chapter of new Set(mention.chapterReferences.map(ref=>ref.chapter)))chapters[chapter]?.push(node.name);
    }
    entities.add(node.name);
   });
   return {id:s.id,order:s.order,book:s.book,title:s.title,duplicateOf:s.duplicateOf,nodes:count,edges:relations,
    available:count>0||relations>0,extra:false,percent:s.percent,progress:progress,editorialScore:progress?progress.score:s.percent,percentInherited:s.percentInherited,
    sourceUrl:s.sourceUrl,type:s.type,creator:s.creator||meta.creator||null,participants:people,
    catalogChapter:s.catalogChapter,chapterEntities:chapters[s.catalogChapter]||[],chapterEntitiesByNumber:chapters,
    entities:Array.from(entities).sort(function(a,b){return a.localeCompare(b,"es")})};
  });
  membership.forEach(function(p,id){
   if(/^f\d+$/.test(id)||publicSources.some(function(s){return s.id===id}))return;
   entries.push({id:id,order:null,title:labels.get(id)||id,duplicateOf:null,nodes:p.nodes.size,edges:p.edges.size,available:p.nodes.size>0||p.edges.size>0,extra:true,percent:null,percentInherited:false,sourceUrl:id==="extra:palantir"?"/la-telarana/palantir/":null,type:"Capa de contexto",creator:null,participants:[]});
  });
  return entries.sort(function(a,b){
   if(a.extra!==b.extra)return Number(a.extra)-Number(b.extra);
   return a.extra?String(a.title).localeCompare(String(b.title),"es"):(a.order-b.order)
  });
 }
 function filter(nodes,edges,selected){
  if(selected===null||selected===undefined)return {nodes:nodes||[],edges:edges||[]};
  var ids=new Set(),edgeIds=new Set();
  selected.forEach(function(id){
   var part=membership.get(id);if(!part)return;
   part.nodes.forEach(function(n){ids.add(n)});
   part.edges.forEach(function(e){edgeIds.add(e)});
  });
  var activeEdges=(edges||[]).filter(function(e){return edgeIds.has(e.id)});
  activeEdges.forEach(function(e){ids.add(e.a);ids.add(e.b)});
  return {nodes:(nodes||[]).filter(function(n){return ids.has(n.id)}),edges:activeEdges};
 }
 return {applySheet:applySheet,register:register,entries:entries,filter:filter,transcriptSources:transcriptSources,sourceForModule:sourceForModule,evidenceSourceKey:evidenceSourceKey,filterEvidence:filterEvidence,evidenceLabel:evidenceLabel};
}
function mount(opts){
 var engine=opts.engine,button=opts.button,panel=opts.panel,search=opts.search,
     list=opts.list,summary=opts.summary,allButton=opts.allButton,noneButton=opts.noneButton;
 var selected=null; // null = todas las fuentes con datos, sin pérdida de la base original.
 var itemNoun=opts.itemNoun||"entidades",linkLabel=opts.linkLabel||"enlaces aportados";
 function available(){return engine.entries().filter(function(s){return s.available})}
 function keys(){return selected===null?null:new Set(selected)}
 function isActive(id){return selected===null||selected.has(id)}
 function renderList(){
  var sources=engine.entries(),text=norm(search.value),filtered=sources.filter(function(s){
   return !text||norm([s.order?"F"+String(s.order).padStart(2,"0"):"",s.title,s.creator,s.book?"Libro Biblioteca de Montecristo":""].join(" ")).includes(text)
  });
  var loaded=available(),chosen=selected===null?loaded.length:loaded.filter(function(s){return selected.has(s.id)}).length;
  button.textContent=selected===null?"Fuentes · todas":"Fuentes · "+chosen+"/"+loaded.length;
  button.setAttribute("aria-pressed",String(selected!==null));
  summary.textContent=chosen+" de "+loaded.length+" fuentes con "+itemNoun+" en el grafo · "+(sources.length-loaded.length)+" sin datos representados.";
  list.replaceChildren();
  if(!filtered.length){var empty=document.createElement("p");empty.className="source-filter-empty";empty.textContent="No hay fuentes coincidentes.";list.appendChild(empty);return}
  filtered.forEach(function(source){
   var label=document.createElement("label");label.className="source-filter-row"+(source.available?"":" unavailable");
   var checkbox=document.createElement("input");checkbox.type="checkbox";checkbox.value=source.id;
   checkbox.checked=source.available&&isActive(source.id);checkbox.disabled=!source.available;
   var number=source.order?"F"+String(source.order).padStart(2,"0"):"";
   checkbox.setAttribute("aria-label",(number||"Contexto")+": "+source.title);
   checkbox.addEventListener("change",function(){
    if(selected===null)selected=new Set(available().map(function(x){return x.id}));
    if(this.checked)selected.add(source.id);else selected.delete(source.id);
    // Volver al estado sin filtro únicamente si todas las fuentes disponibles están seleccionadas.
    if(selected.size===available().length)selected=null;
    opts.onChange();renderList();
   });
   var caption=document.createElement("span");caption.className="source-filter-description";
   var titleLine=document.createElement("div");titleLine.className="source-filter-title-line";
   var title=document.createElement("strong");title.textContent=(number?number+" · ":"")+source.title;
   var percent=document.createElement("span");percent.className="source-filter-percent";
   var measured=source.progress?.analysisCoverage??source.progress?.textCoverage;
   percent.textContent=Number.isFinite(measured)?measured+" % analizado":"Sin medir";
   percent.title=source.progress?.editorialAudit?"Apartados auditados editorialmente / apartados totales. Lectura histórica: "+source.progress.textCoverage+" %.":"Cobertura textual medida. No indica veracidad ni cierre audiovisual.";
   titleLine.appendChild(title);titleLine.appendChild(percent);
   var detail=document.createElement("small");
   detail.textContent=source.available?
    source.nodes+" "+itemNoun+" · "+source.edges+" "+linkLabel:
    source.duplicateOf?"Entrada duplicada de F"+String(source.duplicateOf).padStart(2,"0")+" · sin representación separada":
     "Sin "+itemNoun+" representadas todavía";
   caption.appendChild(titleLine);caption.appendChild(detail);
   if(source.sourceUrl){
    var link=document.createElement("a");link.className="source-filter-link";link.href=source.sourceUrl;
    link.target="_blank";link.rel="noopener noreferrer";link.textContent=source.extra?"↗ Consultar estudio y referencias":"↗ Abrir fuente original";
    link.addEventListener("click",function(event){event.stopPropagation()});
    caption.appendChild(link);
   }else{
    var noLink=document.createElement("small");noLink.className="source-filter-unavailable-link";noLink.textContent="Sin enlace público verificado";caption.appendChild(noLink);
   }
   label.appendChild(checkbox);label.appendChild(caption);list.appendChild(label);
  });
 }
 function open(value){panel.hidden=!value;button.setAttribute("aria-expanded",String(value));if(value){renderList();search.focus()}}
 button.addEventListener("click",function(){open(panel.hidden)});
 allButton.addEventListener("click",function(){selected=null;opts.onChange();renderList()});
 noneButton.addEventListener("click",function(){selected=new Set();opts.onChange();renderList()});
 search.addEventListener("input",renderList);
 panel.addEventListener("pointerdown",function(e){e.stopPropagation()});
 document.addEventListener("pointerdown",function(e){
  if(!panel.hidden&&!panel.contains(e.target)&&!button.contains(e.target))open(false)
 });
 document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&!panel.hidden){open(false);e.stopPropagation()}
 });
 renderList();
 function setKeys(next,notify){selected=next==null?null:new Set(next);if(notify!==false)opts.onChange();renderList()}
 return {keys:keys,setKeys:setKeys,isFiltering:function(){return selected!==null},refresh:renderList,close:function(){open(false)}};
}
/* Filtro de tipos del MAPA PRINCIPAL (3D, 2D y listado). No sustituye el filtro del esquema local. */
var ENTITY_TYPES=Object.freeze(["Persona","Institución / organización","Empresa","País","Lugar","Fuente","Acontecimiento","Proceso / actuación","Norma / acuerdo","Declaración","Hipótesis / alegación","Tema","Colectivo","Objeto / tecnología","Otro"]);
function entityType(node){
 var kind=norm(node&&node.kind);
 // Tipos documentales conservan el subtipo original en node.kind.
 if(/^(persona(?:s)?|personaje|magistrado|operador tecnico presunto)(?: |$)/.test(kind))return "Persona";
 if(/^(empresa(?:s)?|sociedad mercantil|corporacion|multinacional|banco|compania|entidad empresarial)(?: |$)/.test(kind))return "Empresa";
 if(/^(institucion(?:es)?|organizacion(?:es)?|organismos?|agencias?|institutos?|entidad religiosa|entidad financiera|tribunal|dicasterio|organo|comision|comite|unidad militar|unidad denominacion atribuida|medios de comunicacion|medio de comunicacion|partido politico|servicio de inteligencia|universidad|fundacion|asociacion|sindicato)(?: |$)/.test(kind))return "Institución / organización";
 if(/^(pais(?:es)?|estado(?:s)?|nacion|imperio|reino|estado nacion)(?: |$)/.test(kind))return "País";
 if(/^(lugar(?:es)?|territorio|region|ciudad|localidad|provincia|continente|zona geografica|ubicacion|yacimiento|sitio arqueologico|instalacion|edificio|monumento|estructura geografica|accidente geografico|rio|mar|montana|isla)(?: |$)/.test(kind))return "Lugar";
 if(/^(fuente|publicacion|documento|documentacion|estudio|texto|obra|libro|articulo|informe|episodio|entrevista|podcast|programa de (?:radio|television)|grabacion|video|reportaje|archivo|correspondencia|comunicado|memoria de la fiscalia|noticia|reproduccion de resolucion judicial|registro|carta|manuscrito|inscripcion)(?: |$)/.test(kind))return "Fuente";
 if(/^(hipotesis|alegacion|acusacion|sospecha|conjetura|teoria no corroborada|aviso de inteligencia alegado)(?: |$)/.test(kind))return "Hipótesis / alegación";
 if(/^(declaracion|afirmacion|testimonio|relato|comunicacion|advertencia|recomendacion|conclusion institucional|informacion empresarial)(?: |$)/.test(kind))return "Declaración";
 if(/^(norma|normativa|ley|decreto|reglamento|marco juridico|tratado|acuerdos?|contrato|resolucion|sentencia|convenio|constitucion|politica publica|protocolo|directiva|regulacion|acto administrativo)(?: |$)/.test(kind))return "Norma / acuerdo";
 if(/^(acontecimiento|evento|hecho|periodo|epoca|etapa|conflicto|guerra|batalla|revolucion|crisis|eleccion|resultado electoral|reunion|cumbre|atentado|hallazgo arqueologico|descubrimiento|suceso|hito)(?: |$)/.test(kind))return "Acontecimiento";
 if(/^(procedimiento|proceso|actuacion|actualizacion procesal|investigacion|operacion|proyecto|trama|expediente|efecto procesal|causa|analisis|evaluacion|contraste|secuencia|fallo|hallazgo de auditoria|hallazgo institucional|alcance de investigacion|trayectoria|movimiento investigado)(?: |$)/.test(kind))return "Proceso / actuación";
 if(/^(colectivo|grupo|comunidad|poblacion|civilizacion|pueblo|etnia|dinastia|familia|red|movimiento|tribu|poblacion)(?: |$)/.test(kind))return "Colectivo";
 if(/^(objeto|tecnologia|tecnica|metodo|herramienta|instrumento|producto|activo|fideicomiso|fondo|vehiculo financiero|evidencia forense|pieza|farmaco|animal|genero biologico|artefacto|reliquia|recurso|material|sistema tecnico|arma|especie|infraestructura)(?: |$)/.test(kind))return "Objeto / tecnología";
 if(/^(tema|concepto|termino|problema|contexto|corriente|religion|tradicion|rito|mito|ideologia|doctrina|indicador|comparacion|fenomeno|teoria|modelo|disciplina|principio|practica|estrategia|sistema|cuestion)(?: |$)/.test(kind))return "Tema";
 // Cerrado incluso cuando una fuente futura introduce un subtipo desconocido.
 return "Otro";
}
function filterByTypes(nodes,edges,selected){
 if(selected===null||selected===undefined)return {nodes:nodes||[],edges:edges||[]};
 var visible=(nodes||[]).filter(function(n){return selected.has(entityType(n))});
 var ids=new Set(visible.map(function(n){return n.id}));
 return {nodes:visible,edges:(edges||[]).filter(function(e){return ids.has(e.a)&&ids.has(e.b)})};
}
function mountTypes(opts){
 var button=opts.button,panel=opts.panel,list=opts.list,summary=opts.summary;
 var selected=null; // null: todos, incluso nuevos tipos incorporados por próximas fuentes
 function data(){return opts.getData()||{nodes:[],edges:[]}}
 function entries(){
  var counts=new Map();
  (data().nodes||[]).forEach(function(node){var type=entityType(node);counts.set(type,(counts.get(type)||0)+1)});
  var leading=ENTITY_TYPES;
  return Array.from(counts,function(pair){return {name:pair[0],count:pair[1]}}).sort(function(a,b){
   var x=leading.indexOf(a.name),y=leading.indexOf(b.name);
   return x>=0||y>=0?(x<0?1:y<0?-1:x-y):a.name.localeCompare(b.name,"es")
  });
 }
 function keys(){return selected===null?null:new Set(selected)}
 function renderList(){
  var choices=entries(),all=choices.length,chosen=selected===null?all:choices.filter(function(x){return selected.has(x.name)}).length;
  var nodeCount=choices.filter(function(x){return selected===null||selected.has(x.name)}).reduce(function(sum,x){return sum+x.count},0);
  button.textContent=selected===null?"Tipos · todos":"Tipos · "+chosen+"/"+all;
  button.setAttribute("aria-pressed",String(selected!==null));
  summary.textContent=chosen+" de "+all+" tipos seleccionados · "+nodeCount+" entidades del conjunto de fuentes activo.";
  opts.allButton.disabled=selected===null;
  opts.noneButton.disabled=selected!==null&&chosen===0;
  list.replaceChildren();
  if(!all){
   var empty=document.createElement("p");empty.className="source-filter-empty";empty.textContent="Las fuentes seleccionadas no contienen entidades.";list.appendChild(empty);return
  }
  choices.forEach(function(choice){
   var label=document.createElement("label");label.className="source-filter-row entity-type-row";
   var check=document.createElement("input");check.type="checkbox";check.value=choice.name;
   check.checked=selected===null||selected.has(choice.name);
   check.setAttribute("aria-label","Mostrar "+choice.name);
   var caption=document.createElement("span");caption.className="source-filter-description";
   var name=document.createElement("strong");name.textContent=choice.name;
   var total=document.createElement("small");total.textContent=choice.count+" entidad"+(choice.count===1?"":"es");
   caption.appendChild(name);caption.appendChild(total);label.appendChild(check);label.appendChild(caption);
   check.addEventListener("change",function(){
    if(selected===null)selected=new Set(ENTITY_TYPES);
    if(this.checked)selected.add(choice.name);else selected.delete(choice.name);
    if(ENTITY_TYPES.every(function(type){return selected.has(type)}))selected=null;
    opts.onChange();renderList()
   });
   list.appendChild(label);
  });
 }
 function open(value){panel.hidden=!value;button.setAttribute("aria-expanded",String(value));if(value){if(opts.onOpen)opts.onOpen();renderList()}}
 button.addEventListener("click",function(){open(panel.hidden)});
 opts.allButton.addEventListener("click",function(){selected=null;opts.onChange();renderList()});
 opts.noneButton.addEventListener("click",function(){selected=new Set();opts.onChange();renderList()});
 if(opts.closeButton)opts.closeButton.addEventListener("click",function(){open(false)});
 panel.addEventListener("pointerdown",function(e){e.stopPropagation()});
 document.addEventListener("pointerdown",function(e){
  if(!panel.hidden&&!panel.contains(e.target)&&!button.contains(e.target))open(false)
 });
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!panel.hidden){open(false);e.stopPropagation()}});
 renderList();
 return {keys:keys,refresh:renderList,close:function(){open(false)},isFiltering:function(){return selected!==null}};
}

/* Un salto por aristas reales: compartir episodio no equivale a vínculo personal. */
function filterBySelection(nodes,edges,selection){
 if(!selection||!selection.id)return{nodes,edges};
 const ids=new Set(nodes.map(n=>n.id));
 if(selection.kind==="node"){
  if(!ids.has(selection.id))return{nodes:[],edges:[]};
  const direct=edges.filter(e=>(e.a===selection.id||e.b===selection.id)&&ids.has(e.a)&&ids.has(e.b));
  const keep=new Set([selection.id]);
  direct.forEach(e=>{keep.add(e.a);keep.add(e.b)});
  return{nodes:nodes.filter(n=>keep.has(n.id)),edges:direct};
 }
 if(selection.kind==="edge"){
  const edge=edges.find(e=>e.id===selection.id&&ids.has(e.a)&&ids.has(e.b));
  return edge?{nodes:nodes.filter(n=>n.id===edge.a||n.id===edge.b),edges:[edge]}:{nodes:[],edges:[]};
 }
 return{nodes,edges};
}

// Los buscadores del mapa solo reciben el rótulo visible. No consultar
// descripciones, identificadores, procedencia ni preguntas de análisis.
function titleKey(text){
 return String(text||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("es").trim();
}
function markTitle(element,label,query){
 var text=String(label||"").normalize("NFC").trim(),key=titleKey(query);
 if(!key){element.textContent=text;return element}
 var folded=titleKey(text),cursor=0;
 element.replaceChildren();
 for(var at=folded.indexOf(key);at>=0;at=folded.indexOf(key,cursor)){
  var mark=document.createElement("mark");mark.textContent=text.slice(at,at+key.length);
  element.append(text.slice(cursor,at),mark);cursor=at+key.length;
 }
 element.append(text.slice(cursor));return element;
}
// Una misma idea puede estar documentada por varias fuentes o por varias citas de una fuente.
function ideaSources(n){
 return new Set([n.source?.sourceId,...(n.evidence||[]).map(e=>e.sourceId)].filter(Boolean));
}
function ideaCoverage(progress,chapters){
 if(chapters)return chapters.analysisCoverage??chapters.textCoverage;
 if(!progress?.totalUnits)return 0;
 var reviewed=(progress.batches||[]).reduce((sum,b)=>sum+b.end-b.start,0);
 return Math.round(10000*reviewed/progress.totalUnits)/100;
}
global.IdeaLabSourceFilters={ideaSources,ideaCoverage,titleKey:titleKey,markTitle:markTitle,chapterSwitch:chapterSwitch,infographicPath:infographicPath,infographicCell:infographicCell,scoreProgress:scoreProgress,createTracker:createTracker,mount:mount,sourceForModule:sourceForModule,entityType:entityType,entityTypes:ENTITY_TYPES,filterByTypes:filterByTypes,filterBySelection:filterBySelection,mountTypes:mountTypes};
})(window);
