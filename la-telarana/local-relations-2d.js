/* Esquema local de La Telaraña: únicamente relaciones de primer grado, sin alterar el orbe 3D. */
(function(global){
"use strict";
var SVG_NS="http://www.w3.org/2000/svg";
function buildNeighborhood(nodes,edges,centerId,includeMentions,isSourceMention){
 var byId=new Map((nodes||[]).filter(Boolean).map(function(n){return [n.id,n]}));
 var center=byId.get(centerId);if(!center)return {center:null,neighbors:[],totalEdges:0,excludedMentions:0};
 var related=new Map(),totalEdges=0,excludedMentions=0;
 (edges||[]).forEach(function(edge){
  if(!edge||(edge.a!==centerId&&edge.b!==centerId))return;
  var neighborId=edge.a===centerId?edge.b:edge.a;
  if(!neighborId||neighborId===centerId||!byId.has(neighborId))return;
  if(!includeMentions&&isSourceMention&&isSourceMention(edge)){excludedMentions++;return}
  if(!related.has(neighborId))related.set(neighborId,{node:byId.get(neighborId),edges:[]});
  related.get(neighborId).edges.push(edge);totalEdges++;
 });
 var neighbors=Array.from(related.values()).sort(function(a,b){
  return String(a.node.name||"").localeCompare(String(b.node.name||""),"es")||String(a.node.id).localeCompare(String(b.node.id))
 });
 return {center:center,neighbors:neighbors,totalEdges:totalEdges,excludedMentions:excludedMentions};
}
/* Clasificación compartida con el mapa principal; el centro sigue visible. */
function entityType(node){return global.IdeaLabSourceFilters.entityType(node)}
function filterNeighborhoodByTypes(neighborhood,excludedTypes,getNodeType){
 if(!neighborhood.center||!excludedTypes||!excludedTypes.size)return neighborhood;
 var neighbors=neighborhood.neighbors.filter(function(item){return !excludedTypes.has((getNodeType||entityType)(item.node))});
 return {center:neighborhood.center,neighbors:neighbors,totalEdges:neighbors.reduce(function(sum,item){return sum+item.edges.length},0),
  excludedMentions:neighborhood.excludedMentions};
}
function relationTier(edge){
 if(edge.claimStatus==="hecho_verificado_independiente")return "verified";
 if(edge.sheetProfile&&edge.claimStatus==="relato"&&edge.podcastNotes?.some(n=>n.audioVerified===true&&n.speaker))return "source";
 var status=String(edge.claimStatus||"").toLowerCase(),confidence=String(edge.confidence||"").toLowerCase();
 if(confidence==="hipotesis"||/no corroborad|hip[oó]tesis|especulaci[oó]n/.test(status))return "hypothesis";
 if(confidence==="indicio")return "indication";
 return "source";
}
function groupTier(edges,getTier,mixedTier){
 var grades=new Set((edges||[]).map(getTier||relationTier));
 return grades.size===1?Array.from(grades)[0]:(mixedTier||"mixed");
}
function el(name,attrs,text){
 var item=document.createElementNS(SVG_NS,name);
 Object.keys(attrs||{}).forEach(function(k){item.setAttribute(k,String(attrs[k]))});
 if(text!==undefined&&text!==null)item.textContent=String(text);
 return item;
}
function cut(text,max){
 var value=String(text||"").trim();
 return value.length<=max?value:value.slice(0,max-1).trimEnd()+"…";
}
function lines(text,maxChars,maxLines){
 var words=String(text||"").trim().split(/\s+/).filter(Boolean),result=[],line="";
 words.forEach(function(word){
  if(result.length>=maxLines)return;
  if((line?line.length+1:0)+word.length<=maxChars){line+=(line?" ":"")+word;return}
  if(line){result.push(line);line="";if(result.length>=maxLines)return}
  line=word.length>maxChars?cut(word,maxChars):word;
 });
 if(line&&result.length<maxLines)result.push(line);
 if(result.length&&words.join(" ").length>result.join(" ").length)result[result.length-1]=cut(result[result.length-1],maxChars-1)+"…";
 return result;
}
/* A diferencia de las fichas abreviadas, los nombres de relaciones nunca se recortan. */
function wrapRelationLabel(value,maxChars){
 var raw=String(value||"Vínculo").replace(/\s+/g," ").trim(),out=[],line="";
 raw.split(" ").forEach(function(token){
  var word=token;
  while(word.length>maxChars){
   if(line){out.push(line);line=""}
   out.push(word.slice(0,maxChars));
   word=word.slice(maxChars);
  }
  if(!word)return;
  if(!line)line=word;
  else if(line.length+word.length+1<=maxChars)line+=" "+word;
  else{out.push(line);line=word}
 });
 if(line)out.push(line);
 return out.length?out:["Vínculo"];
}
function relationLabel(edge){
 var text=edge&&edge.type;
 return typeof text==="string"&&text.trim()?text.trim():"Vínculo";
}
function textLines(group,value,x,y,maxChars,maxLines,className){
 lines(value,maxChars,maxLines).forEach(function(text,i){group.appendChild(el("text",{x:x,y:y+i*16,"class":className},text))});
}
function buttonGroup(label,click){
 var g=el("g",{"role":"button",tabindex:"0","aria-label":label});
 g.addEventListener("click",click);
 g.addEventListener("keydown",function(event){
  if(event.key==="Enter"||event.key===" "){event.preventDefault();click()}
 });
 return g;
}
/* Las tarjetas comparten un ancho fijo por columna, pero crecen en altura sin
   cortar nombres ni subtítulos. No utilizar maxLines ni puntos suspensivos. */
function cardMetrics(node,center){
 var title=wrapRelationLabel(node.name||"Entidad",center?25:21);
 // Las tarjetas de fuentes e ideas mantienen su propio subtítulo.
 var description=node.displaySubtitle||node.subtitle||node.kind||"Entidad";
 var subtitle=wrapRelationLabel(description,center?36:30);
 var height=Math.max(center?82:90,68+(title.length-1)*16+(subtitle.length-1)*15);
 return {width:center?270:244,height:height,title:title,subtitle:subtitle,description:description};
}
function drawCard(svg,node,x,y,center,selected,onSelect,metrics,nodeSingular){
 var size=metrics||cardMetrics(node,center),width=size.width,height=size.height;
 var noun=nodeSingular||"entidad";
 var g=buttonGroup(node.sourceView?"Ver pasajes de "+node.name:(center?noun.charAt(0).toUpperCase()+noun.slice(1)+" central: ":"Abrir "+noun+": ")+node.name,function(){onSelect(node.id)});
 g.setAttribute("class","local-node"+(center?" is-center":"")+(selected?" is-selected":""));
 g.appendChild(el("rect",{x:x-width/2,y:y,width:width,height:height,rx:12}));
 g.appendChild(el("circle",{cx:x-width/2+23,cy:y+27,r:12,"class":"local-avatar"}));
 g.appendChild(el("text",{x:x-width/2+23,y:y+31,"text-anchor":"middle","class":"local-avatar-letter"},String(node.kind||"").startsWith("Org")?"O":String(node.name||"?").slice(0,1).toUpperCase()));
 size.title.forEach(function(line,i){
  g.appendChild(el("text",{x:x-width/2+44,y:y+26+i*16,"class":"local-name"},line));
 });
 var subtitleY=Math.max(26+(size.title.length-1)*16+25,height-17-(size.subtitle.length-1)*15);
 size.subtitle.forEach(function(line,i){
  g.appendChild(el("text",{x:x-width/2+13,y:y+subtitleY+i*15,"class":"local-sub"},line));
 });
 g.appendChild(el("title",{},node.name+" · "+size.description));
 svg.appendChild(g);
}
function create(config){
 var opts=config||{},panel=opts.panel,svg=opts.svg;
 if(!panel||!svg)throw Error("Panel o SVG de relaciones inmediatas ausente");
 var nodeType=opts.getNodeType||entityType,tier=opts.getRelationTier||relationTier;
 var labelFor=opts.formatRelationLabel||relationLabel;
 var singular=opts.nodeSingular||"entidad",plural=opts.nodePlural||"entidades",capitalPlural=plural.charAt(0).toUpperCase()+plural.slice(1);
 // La anchura del contenedor puede cambiar al abrir la ficha o la pantalla completa.
 function columnCount(){
  var width=svg.parentElement&&svg.parentElement.clientWidth;
  return !width||width>=810?3:width>=540?2:1;
 }
 var columns=columnCount();
 function filterTypes(neighborhood,excluded){return filterNeighborhoodByTypes(neighborhood,excluded,nodeType)}
 var state={nodes:[],edges:[],selection:null,centerId:null,includeMentions:false,
  autoMentions:false,mentionsExplicit:false,excludedTypes:new Set(),typeSignature:""};
 function autoConfigureMentions(){
  if(state.mentionsExplicit||!state.centerId)return;
  var base=buildNeighborhood(state.nodes,state.edges,state.centerId,false,opts.isSourceMention);
  var all=buildNeighborhood(state.nodes,state.edges,state.centerId,true,opts.isSourceMention);
  var filteredBase=filterTypes(base,state.excludedTypes);
  var filteredAll=filterTypes(all,state.excludedTypes);
  state.autoMentions=(filteredBase.totalEdges===0&&filteredAll.totalEdges>0)||
   filteredAll.neighbors.some(function(item){return item.node.sourceView});
  state.includeMentions=state.autoMentions;
  if(opts.mentions)opts.mentions.checked=state.includeMentions;
 }
 function buildTypeChoices(allDirect){
  var counts=new Map();
  allDirect.neighbors.forEach(function(item){
   var kind=nodeType(item.node);counts.set(kind,(counts.get(kind)||0)+1);
  });
  var priority=["Persona","Fuente","Institución / organización"];
  var kinds=Array.from(counts.keys()).sort(function(a,b){
   var ia=priority.indexOf(a),ib=priority.indexOf(b);
   if(ia>=0||ib>=0)return ia<0?1:ib<0?-1:ia-ib;
   return a.localeCompare(b,"es");
  });
  var total=kinds.length,chosen=kinds.filter(function(k){return !state.excludedTypes.has(k)});
  if(opts.typeOptions){
   var signature=kinds.map(function(k){return k+":"+counts.get(k)}).join("|");
   if(signature!==state.typeSignature){
    opts.typeOptions.replaceChildren();
    kinds.forEach(function(kind){
     var label=document.createElement("label"),checkbox=document.createElement("input");
     var name=document.createElement("span"),count=document.createElement("span");
     checkbox.type="checkbox";checkbox.value=kind;
     checkbox.addEventListener("change",function(){
      if(this.checked)state.excludedTypes.delete(kind);
      else state.excludedTypes.add(kind);
      autoConfigureMentions();draw();
     });
     name.textContent=kind;count.textContent=String(counts.get(kind));count.className="local-types-count";
     label.appendChild(checkbox);label.appendChild(name);label.appendChild(count);
     opts.typeOptions.appendChild(label);
    });
    state.typeSignature=signature;
   }
   Array.from(opts.typeOptions.children).forEach(function(label){
    var input=label.children[0];
    if(input)input.checked=!state.excludedTypes.has(input.value);
   });
  }
  if(opts.typeSummary)opts.typeSummary.textContent=!total?"Tipos: sin vecinos":
   chosen.length===total?"Tipos: todos ("+total+")":
   !chosen.length?"Tipos: ninguno":
   chosen.length===1?"Tipo: "+chosen[0]:
   "Tipos: "+chosen.length+" de "+total;
  if(opts.typeAll)opts.typeAll.disabled=!total||chosen.length===total;
  if(opts.typeNone)opts.typeNone.disabled=!total||!chosen.length;
  return {available:total,selected:chosen.length};
 }
 function draw(){
  var substantiveAll=buildNeighborhood(state.nodes,state.edges,state.centerId,false,opts.isSourceMention);
  var allDirectAll=buildNeighborhood(state.nodes,state.edges,state.centerId,true,opts.isSourceMention);
  panel.hidden=!allDirectAll.center;
  if(!allDirectAll.center){svg.replaceChildren();return;}
  var typeSelection=buildTypeChoices(allDirectAll);
  var substantive=filterTypes(substantiveAll,state.excludedTypes);
  var allDirect=filterTypes(allDirectAll,state.excludedTypes);
  var neighborhood=state.includeMentions?allDirect:substantive;
  var neighbors=neighborhood.neighbors;
  opts.heading.textContent=neighborhood.center.name;
  var onlyMentions=substantive.totalEdges===0&&allDirect.totalEdges>0;
  var excludedMentions=Math.max(0,allDirect.totalEdges-substantive.totalEdges);
  opts.summary.textContent=typeSelection.available&&!typeSelection.selected?
   "0 vecinos directos · selecciona al menos un tipo de "+singular+".":
   onlyMentions?
   (state.includeMentions?
    allDirect.totalEdges+" menciones en fuentes · sin vínculos sustantivos registrados. La mención no demuestra una relación personal.":
    allDirect.totalEdges+" menciones ocultas · activa «Incluir menciones en fuentes» para ver el esquema."):
   (neighbors.length+" vecinos directos · "+neighborhood.totalEdges+" relaciones"+(opts.conceptualRelations?" conceptuales":"")+
    (!state.includeMentions&&excludedMentions?" · "+excludedMentions+" menciones excluidas":""));
  var sourceCount=allDirect.neighbors.filter(function(item){return item.node.sourceView}).length;
  if(sourceCount){
   var other=allDirect.totalEdges-sourceCount-substantive.totalEdges;
   opts.summary.textContent=substantive.totalEdges+(substantive.totalEdges===1?" relación":" relaciones")+
    (other?" · "+other+" menciones en el grafo":"")+" · "+sourceCount+(sourceCount===1?" fuente":" fuentes")+
    (state.includeMentions?" con pasajes":sourceCount===1?" oculta":" ocultas");
  }
  opts.count.textContent=neighbors.length?capitalPlural+" vecinas: "+neighbors.length:"Sin relaciones inmediatas visibles";
  svg.replaceChildren();
  // Distribuir todos los vecinos por filas. Centrar también la última fila incompleta.
  columns=columnCount();
  var width=columns*320,mid=width/2,rows=Math.ceil(neighbors.length/columns),layouts=[];
  function cardX(i){
   var col=i%columns,inRow=Math.min(columns,neighbors.length-i+col);
   return mid+(col-(inRow-1)/2)*320;
  }
  var centerTop=32,centerSize=cardMetrics(neighborhood.center,true);
  var nextLabelTop=centerTop+centerSize.height+(rows>1?40:21);
  var groups=neighbors.map(function(item){
   var badges=item.edges.map(function(edge){
    var label=labelFor(edge,state.centerId),textLines=wrapRelationLabel(label,28);
    return {edge:edge,label:label,lines:textLines,height:Math.max(31,14+textLines.length*16)};
   });
   return {badges:badges,height:badges.reduce(function(total,badge,i){return total+badge.height+(i?6:0)},0),card:cardMetrics(item.node,false)};
  });
  for(var row=0;row<rows;row++){
   var values=groups.slice(row*columns,(row+1)*columns);
   var maxLabelHeight=Math.max.apply(null,values.map(function(group){return group.height}));
   var maxCardHeight=Math.max.apply(null,values.map(function(group){return group.card.height}));
   var nodeTop=nextLabelTop+maxLabelHeight+16;
   layouts.push({labelTop:nextLabelTop,labelHeight:maxLabelHeight,nodeY:nodeTop,cardHeight:maxCardHeight});
   nextLabelTop=nodeTop+maxCardHeight+40;
  }
  var emptyLines=rows?[]:wrapRelationLabel(
   typeSelection.available&&!typeSelection.selected?"Selecciona uno o varios tipos de "+singular+" en el filtro.":
   allDirect.totalEdges?"Marca «Incluir menciones» para mostrar las fuentes.":
   allDirectAll.totalEdges?"Ninguna "+singular+" del tipo seleccionado entre los vecinos directos.":
   "No hay conexiones registradas para este nodo.",columns*34);
  var height=rows?layouts[rows-1].nodeY+layouts[rows-1].cardHeight+35:centerTop+centerSize.height+65+emptyLines.length*20;
  svg.setAttribute("viewBox","0 0 "+width+" "+height);
  svg.setAttribute("width",String(width));
  // La altura intrínseca debe coincidir con viewBox: evita un SVG alto y vacío por preserveAspectRatio.
  svg.setAttribute("height",String(height));
  svg.setAttribute("aria-label","Esquema 2D de "+neighborhood.center.name+": "+neighbors.length+" "+plural+" vecinas directas");
  var paths=el("g",{"class":"local-links"});svg.appendChild(paths);
  var originY=centerTop+centerSize.height+6;
  if(rows>1){
   // Un tronco en el margen evita que las curvas de las filas inferiores
   // atraviesen las etiquetas de todas las filas anteriores.
   var firstY=layouts[0].labelTop-18,lastY=layouts[rows-1].labelTop-18;
   var trunk="M "+mid+" "+originY+" V "+firstY+" H 14 V "+lastY;
   layouts.forEach(function(layout,r){
    var last=Math.min((r+1)*columns,neighbors.length)-1;
    trunk+=" M 14 "+(layout.labelTop-18)+" H "+cardX(last);
   });
   paths.appendChild(el("path",{d:trunk,"class":"local-branch","aria-hidden":"true"}));
  }
  neighbors.forEach(function(item,i){
   var x=cardX(i),layout=layouts[Math.floor(i/columns)];
   var group=groups[i],y=layout.nodeY;
   var mentionOnly=!!opts.isSourceMention&&item.edges.every(opts.isSourceMention);
   var selectedEdge=state.selection&&state.selection.kind==="edge"&&item.edges.find(function(edge){return edge.id===state.selection.id});
   var selected=!!selectedEdge;
   var grade=mentionOnly?"mention":selected?tier(selectedEdge):groupTier(item.edges,tier,opts.mixedTier);
   var controlY=Math.max(centerTop+centerSize.height+10,layout.labelTop-8);
   var d=rows>1?"M "+x+" "+(layout.labelTop-18)+" V "+(y-7):
    "M "+mid+" "+originY+" C "+mid+" "+controlY+" "+x+" "+controlY+" "+x+" "+(y-7);
   var path=el("path",{d:d,"class":"local-link "+grade+(selected?" is-selected":"")});
   path.appendChild(el("title",{},neighborhood.center.name+" ↔ "+item.node.name+" · "+item.edges.length+" relación(es): "+item.edges.map(function(edge){return labelFor(edge,state.centerId)}).join("; ")));
   paths.appendChild(path);
   var nextY=layout.labelTop+(layout.labelHeight-group.height)/2;
   group.badges.forEach(function(entry){
    var edge=entry.edge;
    var edgeGrade=mentionOnly?"mention":tier(edge);
    var edgeSelected=state.selection&&state.selection.kind==="edge"&&state.selection.id===edge.id;
    var badges=buttonGroup(item.node.sourceView?"Abrir pasajes de "+item.node.name:"Abrir relación completa entre "+neighborhood.center.name+" y "+item.node.name+": "+entry.label,function(){
     if(item.node.sourceView&&opts.onOpenSource)opts.onOpenSource(item.node.sourceView);
     else if(opts.onSelectEdge)opts.onSelectEdge(edge.id);
    });
    badges.setAttribute("class","local-edge-pill "+edgeGrade+(edgeSelected?" is-selected":""));
    badges.appendChild(el("rect",{x:x-132,y:nextY,width:264,height:entry.height,rx:11}));
    entry.lines.forEach(function(line,lineNo){
     badges.appendChild(el("text",{x:x,y:nextY+19+lineNo*16,"text-anchor":"middle"},line));
    });
    badges.appendChild(el("title",{},entry.label+" · "+(opts.conceptualRelations?"relación conceptual; no implica veracidad":(edge.claimStatus||edge.confidence||"sin clasificación"))));
    svg.appendChild(badges);
    nextY+=entry.height+6;
   });
  });
  drawCard(svg,neighborhood.center,mid,centerTop,true,false,function(id){if(opts.onSelectCenter)opts.onSelectCenter(id)},centerSize,singular);
  neighbors.forEach(function(item,i){
   drawCard(svg,item.node,cardX(i),layouts[Math.floor(i/columns)].nodeY,false,false,function(id){
    if(item.node.sourceView&&opts.onOpenSource)opts.onOpenSource(item.node.sourceView);
    else if(opts.onSelectNode)opts.onSelectNode(id);
   },groups[i].card,singular);
  });
  emptyLines.forEach(function(line,i){
   svg.appendChild(el("text",{x:mid,y:centerTop+centerSize.height+40+i*20,"text-anchor":"middle","class":"local-empty"},line));
  });
 }
 function update(nodes,edges,selection){
  state.nodes=Array.isArray(nodes)?nodes:[];
  state.edges=Array.isArray(edges)?edges:[];
  state.selection=selection||null;
  if(!selection){state.centerId=null;draw();return}
  var focus=null;
  if(selection.kind==="node")focus=selection.id;
  else if(selection.kind==="edge"){
   var edge=state.edges.find(function(item){return item.id===selection.id});
   if(edge)focus=state.centerId&&(edge.a===state.centerId||edge.b===state.centerId)?state.centerId:edge.a;
  }
  // Proyección de lectura para este centro. No modifica los nodos,
  // vínculos, clasificaciones ni recuentos del grafo principal.
  if(focus&&opts.sourceMentions&&state.nodes.some(function(node){return node.id===focus})){
   var sources=opts.sourceMentions(focus)||[];
   if(sources.length){
    var cards=[],mentions=[];
    sources.forEach(function(s){
     var key="F"+String(s.order).padStart(2,"0"),id="local-source-"+key;
     var passages=s.passages+(s.passages===1?" pasaje":" pasajes");
     cards.push({id:id,kind:"Fuente",name:key+(s.creator?" · "+s.creator:""),
      subtitle:s.title+" · "+passages+" · Ver análisis ↗",sourceView:s.href});
     mentions.push({id:id+"-"+focus,a:focus,b:id,claimStatus:"mencion_en_fuente",
      type:key+" · "+s.occurrences+(s.occurrences===1?" mención":" menciones")});
    });
    state.nodes=state.nodes.concat(cards);state.edges=state.edges.concat(mentions);
   }
  }
  if(focus!==state.centerId){
   state.centerId=focus;
   state.mentionsExplicit=false;
   autoConfigureMentions(); // menciones visibles si los tipos elegidos solo presentan ese vínculo
   panel.classList.remove("is-collapsed");opts.minimize.setAttribute("aria-expanded","true");opts.minimize.textContent="− Contraer";
  }
  if(opts.conceptualRelations&&selection.kind==="edge"){
   var chosenEdge=state.edges.find(function(e){return e.id===selection.id});
   if(chosenEdge){var neighbor=state.nodes.find(function(n){return n.id===(chosenEdge.a===state.centerId?chosenEdge.b:chosenEdge.a)});if(neighbor)state.excludedTypes.delete(nodeType(neighbor));}
  }
  draw();
 }
 if(opts.mentions)opts.mentions.addEventListener("change",function(){state.includeMentions=!!this.checked;state.autoMentions=false;state.mentionsExplicit=true;draw()});
 if(opts.typeAll)opts.typeAll.addEventListener("click",function(){
  state.excludedTypes.clear();autoConfigureMentions();draw();
 });
 if(opts.typeNone)opts.typeNone.addEventListener("click",function(){
  var all=buildNeighborhood(state.nodes,state.edges,state.centerId,true,opts.isSourceMention);
  all.neighbors.forEach(function(item){state.excludedTypes.add(nodeType(item.node))});
  autoConfigureMentions();draw();
 });
 if(global.ResizeObserver&&svg.parentElement){
  new global.ResizeObserver(function(){
   if(!panel.hidden&&svg.parentElement.clientWidth&&columnCount()!==columns)draw();
  }).observe(svg.parentElement);
 }
 opts.minimize.addEventListener("click",function(){
  var collapsed=panel.classList.toggle("is-collapsed");
  this.setAttribute("aria-expanded",String(!collapsed));
  this.textContent=collapsed?"+ Expandir":"− Contraer";
 });
 panel.hidden=true;
 return {update:update,buildNeighborhood:buildNeighborhood};
}
global.IdeaLabLocalRelations={create:create,buildNeighborhood:buildNeighborhood,filterNeighborhoodByTypes:filterNeighborhoodByTypes,entityType:entityType,relationTier:relationTier,groupTier:groupTier,wrapRelationLabel:wrapRelationLabel};
})(window);
