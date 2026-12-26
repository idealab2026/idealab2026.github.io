import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import {evidenceText, passageFromSpans, publicationMention, reviewedAliases} from "./telarana_literal_evidence.mjs";

const root="la-telarana";
const view=path.join(root,"analisis-fuente");
const modules={
 "02":[["podcast-coronel-elecciones-2026-preliminar.js","IDEA_TELARANA_EPISODE_CEUTA_2026"],["podcast-coronel-elecciones-2026-transcript-review.js","IDEA_TELARANA_CEUTA_TRANSCRIPT_REVIEW"]],
 "03":[["podcast-vaquero-145-editorial.js","IDEA_TELARANA_SOURCE03_EDITORIAL"]],
 "04":[["podcast-duque-lerma-historia.js","IDEA_TELARANA_SOURCE04_HISTORICAL"]],
 "05":[["source05-psoe-map-context.js","IDEA_TELARANA_SOURCE05_EDITORIAL"]],
 "06":[["podcast-wild-253-villarejo.js","IDEA_TELARANA_SOURCE06_PODCAST"]],
 "07":[["podcast-wild-312-chicote.js","IDEA_TELARANA_SOURCE07_PODCAST"]],
 "08":[["podcast-vaquero-67-villarejo.js","IDEA_TELARANA_SOURCE08_EDITORIAL"]],
 "09":[["fuente-09-villarejo-revision.js","IDEA_TELARANA_SOURCE09_REVIEW"]],
 "10":[["fuente-10-revision-inicial.js","IDEA_TELARANA_F10_REVIEW"]]
};
const context={window:{}};
for(const file of ["ideas/data.js",...Object.values(modules).flat().map(([file])=>file)]){
 vm.runInNewContext(fs.readFileSync(path.join(root,file),"utf8"),context,{filename:file,timeout:10000});
}
const progress=JSON.parse(fs.readFileSync(path.join(root,"progreso-fuentes.json"),"utf8"));
const timeline=new Map(JSON.parse(fs.readFileSync("linea-historia/estudios-telarana.json","utf8")).items.map(x=>[x.id,x]));
import {loadPassageReviews,applyPassages} from "./telarana_passages.mjs";
const additions=loadPassageReviews(context);
const ideas=context.window.IDEALAB_IDEAS_GRAPH.nodes;
const sha256=input=>crypto.createHash("sha256").update(input).digest("hex");
const seconds=time=>time.split(":").reduce((n,value)=>n*60+Number(value),0);
const timestring=time=>new Date(time*1000).toISOString().slice(11,19);
const webUrl=(value,fallback="")=>{
 try{
  const u=new URL(value);
  if(u.protocol==="https:"&&!u.username&&!u.password&&!/^(?:drive|docs|notebooklm)\.google\.com$/i.test(u.hostname)&&!/[?&](?:access_token|key|token)=/i.test(u.search))return u.href;
 }catch{}
 return fallback;
};

// Anchors below were checked against the exact lines of the canonical subtitles.
// Credits supply identity only where the spoken passage does not give a full name.
const checked={
 "02":{
  "ce26-edge-1":{range:[73,80],quotes:[[77,"bienvenido una vez más"],[79,"invitación en su prestigioso canal"]],observation:"El presentador da la bienvenida al comisario Villarejo y el invitado responde sobre la invitación. La sinopsis atribuye la presentación a Pedro Baños.",credit:true},
  "ce26-pedro-banos":{range:[73,80],quotes:[[77,"bienvenido una vez más"]],observation:"El presentador introduce y recibe al invitado. La sinopsis identifica a Pedro Baños como anfitrión.",credit:true},
  "ce26-full-a01":{range:[80,84],quotes:[[82,"escrito con mi buen amigo Joaquín Abad"]],observation:"El invitado atribuye a Joaquín Abad la coautoría del libro presentado."},
  "ce26-libro-ceuta-invadida":{range:[68,69],quotes:[[68,"Ceuta invadida"]],observation:"El presentador enuncia el título de la obra que presenta al inicio."},
  "ce26-full-a02":{range:[68,84],quotes:[[68,"Ceuta invadida"],[80,"efectivamente este libro"],[82,"escrito con mi buen amigo Joaquín Abad"]],observation:"Primero se da el título del libro y luego Villarejo dice que lo escribió junto a Joaquín Abad."},
  "ce26-full-a03":{range:[80,83],quotes:[[80,"efectivamente este libro"],[82,"escrito con mi buen amigo Joaquín Abad"]],observation:"Villarejo presenta a Joaquín Abad como coautor de la obra. El pasaje registra esa atribución."}
 },
 "03":{
  "rv145-edge-interview":{range:[30,36],quotes:[[31,"episodio de Vaquero Podcast"],[34,"Joaquín Abad"]],observation:"El anfitrión presenta un nuevo episodio y nombra al invitado, Joaquín Abad. La ficha identifica a Roberto Vaquero como presentador.",credit:true},
  "rv145-edge-host":{range:[30,33],quotes:[[31,"episodio de Vaquero Podcast"]],observation:"El presentador abre el episodio y anuncia al invitado. Su identidad procede de la publicación del pódcast.",credit:true},
  "rv145-edge-guest":{range:[32,35],quotes:[[34,"Joaquín Abad"]],observation:"El presentador nombra al invitado inmediatamente después de anunciar su intervención."},
  "rv145-roberto-vaquero":{range:[30,33],quotes:[[31,"episodio de Vaquero Podcast"]],observation:"El presentador saluda al público y anuncia el episodio. La ficha del pódcast identifica a Roberto Vaquero.",credit:true}
 },
 "04":{
  "f04-edge-guest":{range:[40,43],quotes:[[41,"Margarita Torres"]],observation:"El presentador nombra a Margarita Torres al volver a presentar a la invitada. La ficha del episodio aporta el nombre completo.",credit:true},
  "f04-edge-host":{range:[61,66],quotes:[[62,"paso a nuestra queridísima Margarita"],[65,"bienvenida una vez más"]],observation:"El anfitrión da paso a Margarita Torres en el canal. La ficha identifica al anfitrión como Pedro Baños.",credit:true},
  "f04-pedro-banos":{range:[61,66],quotes:[[65,"bienvenida una vez más"]],observation:"El anfitrión da paso a la invitada. La identificación por nombre procede de la ficha del episodio.",credit:true},
  "f04-margarita-torres":{range:[40,43],quotes:[[41,"Margarita Torres"]],observation:"El presentador nombra a la invitada. La ficha del episodio precisa su nombre completo.",credit:true},
  "f04-episodio":{range:[65,70],quotes:[[68,"episodio de la cara"],[69,"oculta de la historia"]],observation:"La apertura identifica el programa. La ficha del episodio aporta el título y la fecha de publicación.",credit:true},
  "f04-gran-capitan":{range:[155,156],quotes:[[155,"Gonzalo Fernández de Córdoba"]],observation:"Mención literal de Gonzalo Fernández de Córdoba. El pasaje anterior lo presenta como el Gran Capitán."},
  "f04-edge-gran-capitan-episode":{range:[154,156],quotes:[[154,"la figura del gran capitán"],[155,"Gonzalo Fernández de Córdoba"]],observation:"La historiadora propone hablar de la figura del Gran Capitán y lo identifica inmediatamente por su nombre."},
  "f04-ana-mendoza":{range:[621,624],quotes:[[622,"princesa de"],[623,"Évolly"]],observation:"La historiadora menciona la detención de la princesa de Éboli. El subtítulo escribe «Évolly» y el archivo permite identificarla."},
  "f04-alejandro-lerroux":{range:[2062,2068],quotes:[[2062,"straperlo"],[2067,"Legu Le Rus"]],observation:"La historiadora vincula la ruleta del estraperlo con la caída del político. La ficha histórica identifica a Alejandro Lerroux y el subtítulo deforma su apellido."},
  "f04-edge-unresolved-topic":{range:[890,893],quotes:[[891,"Pedro de Villamizar y Tobar"]],observation:"La historiadora presenta al personaje con este nombre. La identificación histórica sigue siendo parcial."},
  "f04-lerma":{range:[1235,1238],quotes:[[1235,"el duque del herm"],[1237,"Francisco de Sandoval"]],observation:"La historiadora identifica al duque por su nombre. El subtítulo deforma el título y la referencia histórica aporta el nombre completo."},
  "f04-edge-lerma-topic":{range:[1235,1238],quotes:[[1235,"el duque del herm"],[1237,"Francisco de Sandoval"]],observation:"La historiadora abre el bloque dedicado al duque y lo identifica. El capítulo de la publicación anuncia este tema.",credit:true},
  "f04-straperlo":{range:[2062,2064],quotes:[[2062,"straperlo"],[2063,"una ruleta"]],observation:"La historiadora vincula el término con el juego de la ruleta. La referencia parlamentaria documenta el expediente."},
  "f04-edge-straperlo-topic":{range:[2052,2056],quotes:[[2053,"del extraperlo"]],observation:"El diálogo introduce el estraperlo al pasar a la Segunda República. La ficha indica el inicio del capítulo.",credit:true}
 }
};
const checkedEvents={
 "study-v4-antonio-perez-detencion-1579":{range:[614,624],quotes:[[615,"detención inmediata de Antonio Pérez"],[622,"también se detiene a la princesa de"],[623,"Évolly"]],observation:"El pasaje relata las dos detenciones. La ficha del archivo aporta la fecha y permite identificar a la princesa de Éboli."},
 "study-f04-expulsion-moriscos-decision-1609":{range:[1438,1440],quotes:[[1438,"la expulsión de los"],[1439,"moriscos de 1609"]],observation:"La historiadora menciona la expulsión y su año. El documento aporta la decisión del Consejo de Estado."},
 "study-f04-lerma-cardenal-1618":{range:[1654,1657],quotes:[[1655,"el Papa le otorga el capelo"],[1656,"cardenalicio"]],observation:"En el bloque de Lerma se narra la concesión del capelo. La documentación externa sitúa la investidura."},
 "study-f04-matrimonio-morganatico-1833":{range:[1809,1812],quotes:[[1809,"28 de diciembre"],[1810,"matrimonio morganático"],[1811,"reina regente de España"]],observation:"El pasaje fecha el matrimonio morganático de la regente el 28 de diciembre. La documentación aporta el año y los nombres."},
 "study-v7-mocion-censura-2018":{range:[4416,4418],quotes:[[4416,"Pedro Sánchez llega al gobierno"],[4417,"moción de censura del año 18"]],observation:"Chicote vincula la llegada de Sánchez al Gobierno con la moción de 2018. El Congreso documenta el debate y la votación."},
 "study-f09-psoe-primary-2017":{range:[187,189],quotes:[[187,"las primarias en el 2017"],[188,"Pedro Sánchez"]],observation:"La entrevista menciona las primarias de 2017 y a Pedro Sánchez. La referencia de contraste documenta el resultado."},
 "study-f10-division-azul-1941":{range:[123,125],quotes:[[123,"la división azul"],[124,"constituye en el año 41"]],observation:"El autor sitúa la constitución de la División Azul en 1941 al explicar el contexto de la novela."}
};

function verifiedSpans(captions,pin,id) {
 const [from,to]=pin.range;
 assert(Number.isInteger(from)&&Number.isInteger(to)&&from>=0&&from<to&&to<=captions.length&&pin.quotes.length,`Rango incoherente: ${id}`);
 return pin.quotes.map(([index,text])=>{
  assert(Number.isInteger(index)&&index>=from&&index<to&&text.length,`Cita fuera de rango: ${id}`);
  const start=captions[index].text.indexOf(text);
  assert(start>=0,`Cita incoherente: ${id}`);
  return {index,start,end:start+text.length};
 });
}


const intro = {
 "06": {
  range:[13,22], channel:[14,"W project"], welcome:[20,"José Manuel villarejo"],
  host:"twp253-jordi-wild", episode:"twp253-episodio", guest:"twp253-villarejo", hostEdge:"twp253-edge-host", guestEdge:"twp253-edge-guest",
  hostName:"Jordi Wild", guestName:"José Manuel Villarejo"
 },
 "07": {
  range:[73,76], channel:[73,"W project 312"], welcome:[74,"Javier Chicote"], response:[74,"Muy bien Jordi"],
  host:"twp312-jordi-wild", episode:"twp312-episode", guest:"twp312-javier-chicote", hostEdge:"twp312-edge-host", guestEdge:"twp312-edge-guest",
  hostName:"Jordi Wild", guestName:"Javier Chicote Lerena"
 },
 "08": {
  range:[26,31], channel:[27,"Vaquero Podcast"], welcome:[30,"José Manuel Villarejo"],
  host:"f08-roberto-vaquero", episode:"f08-episode", guest:"f08-villarejo", hostEdge:"f08-edge-host", guestEdge:"f08-edge-guest",
  hostName:"Roberto Vaquero", guestName:"José Manuel Villarejo"
 },
 "09": {
  range:[31,37], channel:[32,"Vaquero Podcast"], welcome:[34,"Villarejo"],
  host:"f09-vaquero", episode:"f09-episodio", guest:"f09-villarejo", hostEdge:"f09-edge-vaquero", guestEdge:"f09-edge-villarejo",
  hostName:"Roberto Vaquero", guestName:"José Manuel Villarejo"
 },
 "10": {
  range:[40,45], channel:[41,"canal del coronel"], welcome:[44,"Juan Manuel de Prada"],
  host:"f10-banos", episode:"f10-episodio", hostEdge:"f10-editorial-f10-banos",
  hostName:"Pedro Baños", guestName:"Juan Manuel de Prada"
 }
};
for (const [source, entry] of Object.entries(intro)) {
 const {range,channel,welcome,response,host,episode,guest,hostEdge,guestEdge,hostName,guestName}=entry;
 const hostPassage={range,quotes:[channel,welcome,...(response?[response]:[])],
  observation:`El presentador abre el programa y presenta al invitado. La ficha del episodio identifica al anfitrión como ${hostName}.`,credit:true};
 const guestPassage={range,quotes:[welcome],
  observation:`El presentador da la bienvenida al invitado. La publicación del episodio identifica a ${guestName}.`,credit:true};
 checked[source]={
  [host]:hostPassage,[hostEdge]:hostPassage,
  [episode]:{range,quotes:[channel,welcome],observation:"La apertura identifica el programa y al invitado. La ficha del episodio aporta el título.",credit:true},
  ...(guest?{[guest]:guestPassage,[guestEdge]:guestPassage}:{})
 };
}

function build(code,raw){
 const number=Number(code),sourceId="F"+code;
 const documents=modules[code].map(([,name])=>context.window[name]);
 const metadata=documents.at(-1).metadata,original=metadata.url;
 const catalog=progress.sourceCatalog.entries.find(x=>x.order===number);
 const status=[...progress.inReview,...progress.reviewed].find(x=>x.order===number);
 const nodeIndex=new Map(documents.flatMap(doc=>doc.nodes).map(item=>[item.id,item]));
 const edgeIndex=new Map(documents.flatMap(doc=>doc.edges).map(item=>[item.id,item]));
 const entries=[];
 const documentary=code==="05";
 const captionLines=raw.split("\n").filter(line=>/^\[\d\d:\d\d:\d\d → \d\d:\d\d:\d\d\] /.test(line));
 const audit=status?.strictAudit||catalog.analysisCoverage?.strictAudit;
 const archiveHash=documentary?catalog.canonicalDriveReview.sha256:audit.sha256;
 assert.equal(sha256(code==="03"?captionLines.join("\n"):raw),archiveHash,`${sourceId}: huella distinta del material revisado`);
 if(!documentary)assert.equal(captionLines.length,audit.totalSegments);
 let offset=0;
 const captions=documentary?raw.split("\n").slice(0,-1).map((text,index)=>{
  const start=offset;
  offset+=text.length+1;
  return {index,time:`Línea ${index+1}`,text,start,stop:start+text.length};
 }):captionLines.map((line,index)=>{
  const [,time,end,text]=/^\[([\d:]+) → ([\d:]+)\] (.*)$/.exec(line);
  return {index,time,end,text,start:seconds(time)};
 });
 if(documentary)assert.equal(offset,raw.length);
 const mention=evidenceText(captions);
 const noteUrl=item=>webUrl(item.source,original);
 const notes=item=>item.podcastNotes||[];
 const episodeId=metadata.id;
 const episodeUrl=webUrl(metadata.editorialReference||documents[0].nodes[0]?.source,original);
 const asrAnchor=(range)=>`${original}&t=${captions[range[0]].start}s`;
 const anchors=new Map();
 const seriesId=documentary?"f05-portal":[...nodeIndex.values()].find(item=>/^(?:Fuente|Publicación)$/i.test(item.kind)&&/episod/i.test(item.id))?.id;
 const separateEvidence=item=>{
  const url=noteUrl(item);
  return url&&!url.startsWith(original)?{documentEvidence:{label:"Fuente de contraste",url}}:{};
 };
 function attach(item,type){
  // Keep the original occurrence when a new passage expands on a short mention.
  const originalNote=notes(item).find(note=>!note.passageReview&&note.episodeId===episodeId&&note.source?.startsWith(original)&&Number.isFinite(note.timeSec));
  const pin=checked[code]?.[item.id];
  if(pin){
   const spans=verifiedSpans(captions,pin,item.id);
   const episodeEvidence=pin.credit?{label:"Ficha del episodio",url:episodeUrl,contribution:pin.observation}:undefined;
   return {index:pin.range[0],range:pin.range,spans,mode:"revisado",observation:pin.observation,episodeEvidence,url:asrAnchor(pin.range),...separateEvidence(item)};
  }
  if(type==="entidad"){
   const spans=mention(item.name,{kind:item.kind,time:originalNote?.timeSec,aliases:reviewedAliases(item.id)});
   if(spans){
    const literal=spans.map(span=>captions[span.index].text.slice(span.start,span.end)).join(" ");
    const fromSource=documentary?"el documento":"los subtítulos";
    return {...passageFromSpans(spans,captions,original,`En ${fromSource} se lee «${literal}».`),...separateEvidence(item)};
   }
  }
  const isMention=documentary?/^(?:Procedimiento incluido|Objeto del portal)/i.test(item.type):publicationMention.test(item.type);
  if(type==="relacion"&&seriesId&&isMention&&(item.a===seriesId||item.b===seriesId)){
   const other=nodeIndex.get(item.a===seriesId?item.b:item.a);
   const supporting=anchors.get(other.id);
   if(supporting?.spans?.length){
    return {...passageFromSpans(supporting.spans,captions,original,
     `Este pasaje muestra la mención de ${other.name} ${documentary?"en el documento":"en el episodio"}.`),...separateEvidence(item)};
   }
  }
  const url=noteUrl(item);
  if(documentary&&url.startsWith(original))return {index:null,mode:"archivo",url};
  const credits=notes(item).some(note=>/sinopsis|resumen.editorial/.test(note.status+" "+note.title));
  if(credits)return {index:null,mode:"ficha",url};
  if(!url.startsWith(original))return {index:null,mode:"externo",url};
  if(originalNote)return {index:null,mode:"temporal",locatorTime:timestring(originalNote.timeSec),url:webUrl(originalNote.source,original)};
  return {index:null,mode:"pendiente",url};
 }
 // A person can be cited in several separate passages. Preserve each reviewed
 // locator, while using the graph ID to count the person only once.
 function addItem(item,record){
  const located=notes(item).filter(note=>note.episodeId===episodeId&&note.transcriptLocator?.quotes);
  const pinned=checked[code]?.[item.id];
  if(!located.length||pinned){
   const anchor=attach(item,record.type);
   if(record.type==="entidad")anchors.set(item.id,anchor);
   entries.push({...record,...anchor,...(located.length?{reference:1}:{})});
   if(!located.length)return;
  }
  for(const [index,note] of located.entries()){
   const {segmentIndex:start,endSegmentExclusive:end,timecode,quotes}=note.transcriptLocator;
   const range=[start,end];
   const spans=verifiedSpans(captions,{range,quotes},item.id);
   assert(captions[start].time===timecode&&note.timeSec===captions[start].start&&note.text,`Localizador incoherente: ${item.id}`);
   const anchor={index:start,range,spans,mode:"revisado",observation:note.text,url:asrAnchor(range),...separateEvidence(item)};
   if(record.type==="entidad"&&!anchors.has(item.id))anchors.set(item.id,anchor);
   entries.push({...record,status:note.status,reference:index+(pinned?2:1),...anchor});
  }
 }
 for(const entity of nodeIndex.values()){
  addItem(entity,{id:entity.id,type:"entidad",title:entity.name,subtitle:entity.kind,status:notes(entity)[0]?.status||"",detail:entity.note||""});
 }
 for(const edge of edgeIndex.values()){
  const a=nodeIndex.get(edge.a),b=nodeIndex.get(edge.b);
  assert(a&&b,`Relación sin extremos: ${edge.id}`);
  addItem(edge,{id:edge.id,type:"relacion",title:`${a.name} → ${b.name}`,subtitle:edge.type,status:edge.claimStatus||edge.confidence,detail:edge.note||""});
 }
 for(const idea of ideas){
  const evidence=(idea.evidence||[]).filter(e=>e.sourceId===sourceId);
  for(const [index,e] of evidence.entries()){
   assert(e.verifiedFromCanonical&&e.description,`Evidencia canónica ausente: ${sourceId} ${idea.id}`);
   const entry={id:idea.id,type:"idea",reference:index+1,title:idea.title,subtitle:idea.domain,status:e.role,detail:idea.statement,observation:e.description};
   if(documentary){
    const [from,to]=e.characterRange;
    assert(Number.isInteger(from)&&Number.isInteger(to)&&from>=0&&to>from&&to<=raw.length);
    const lines=captions.filter(line=>line.start<to&&line.stop>=from);
    const range=[lines[0].index,lines.at(-1).index+1];
    const spans=lines.filter(line=>line.text&&line.start<to&&line.stop>from).map(line=>({index:line.index,start:Math.max(from,line.start)-line.start,end:Math.min(to,line.stop)-line.start}));
    entries.push({...entry,index:range[0],range,spans,mode:"tramo",locatorTime:`Caracteres ${from}–${to}`,url:original});
   }else{
    const [from,to]=e.segmentRange;
    assert(Number.isInteger(from)&&Number.isInteger(to)&&from>=0&&to>from&&to<=captions.length);
    const range=[from,to];
    entries.push({...entry,index:from,range,mode:"tramo",url:asrAnchor(range)});
   }
  }
 }
 for(const id of progress.timeline.eventsBySource[String(number)]||[]){
  const event=timeline.get(id);assert(event,`Hito ausente: ${id}`);
  const info=event.investigation;
  const url=webUrl(info.confirmedBy?.url,original), sourceLabel=info.confirmedBy?.label||"Fuente de contraste";
  const pin=checkedEvents[id];
  const anchor=pin?{index:pin.range[0],range:pin.range,spans:verifiedSpans(captions,pin,id),mode:"revisado",
   observation:pin.observation,url:asrAnchor(pin.range),documentEvidence:{label:sourceLabel,url}}:{index:null,mode:"documental",url,sourceLabel};
  entries.push({id,type:"acontecimiento",title:event.t,subtitle:info.date||String(Math.floor(event.y)),status:info.status,detail:event.d||"",limits:info.methodologicalLimits||"",...anchor});
 }
 applyPassages(additions[code],entries,captions,context.window.IDEALAB_IDEAS_GRAPH,code);
 const counts=Object.fromEntries(["entidad","relacion","idea","acontecimiento"].map(type=>[type,new Set(entries.filter(x=>x.type===type).map(x=>x.id)).size]));
 assert(!entries.some(x=>x.index!==null&&(x.index!==x.range[0]||x.range[1]>captions.length||!x.observation)));
 const privateText=documentary||number>=6;
 const publicEntries=privateText?entries.map(x=>{
  if(!x.range)return x;
  const {range,spans,...entry}=x;
  const locatorTime=documentary?entry.locatorTime||`Líneas ${range[0]+1}–${range[1]} de la copia privada`:
   range[1]-range[0]===1?captions[range[0]].time:`${captions[range[0]].time}–${captions[range[1]-1].time}`;
  // Only release the new editorial observations, never a private excerpt.
  const editorial=additions[code]?.passages?.[entry.id]?.find(pin=>String(pin.range)===String(range));
  const observation=editorial?.observation||(documentary&&entry.type==="idea"?entry.observation:
   documentary?"Referencia localizada en la copia documental de trabajo.":"Pasaje delimitado en la vista privada. El enlace abre ese momento del vídeo original.");
  const record={...entry,index:null,mode:documentary?"archivo":"pasaje-privado",locatorTime,observation};
  if(additions[code].passageAudit){
   record.lineCount=range[1]-range[0];
   if(documentary&&!entry.locatorTime&&record.lineCount===1)record.locatorTime="Línea "+(range[0]+1)+" de la copia privada";
  }
  return record;
 }):entries;
 const map={source:sourceId,captionCount:privateText?0:captions.length,counts,referenceCount:entries.length,entries:publicEntries};
 if(additions[code].passageAudit){
  const linked=new Set(entries.filter(e=>e.range).map(e=>e.id));
  assert(!entries.some(e=>["temporal","pendiente"].includes(e.mode)),sourceId+" conserva minutajes sin revisar");
  map.passageAudit={linked:linked.size,documentary:new Set(entries.filter(e=>!linked.has(e.id)).map(e=>e.id)).size};
 }
 const transcript={source:sourceId,captionCount:captions.length,captions:captions.map(({index,time,end,text})=>({index,time,end,text})),sourceTextSha256:archiveHash};
 return {privateText,transcript,map,privateMap:{...map,captionCount:captions.length,entries}};
}

const [input,privateOutput,...selected]=process.argv.slice(2);
assert(input&&privateOutput,"Uso: node scripts/build_telarana_source_evidence_maps.mjs <directorio TXT canónicos> <directorio privado> [Fxx ...]");
const relativePrivate=path.relative(process.cwd(),path.resolve(privateOutput));
assert(relativePrivate.startsWith(".."+path.sep),"La copia literal F05 debe guardarse fuera del repositorio público.");
const codes=selected.length?selected.map(code=>code.replace(/^F/,"")):Object.keys(modules);
for(const code of codes){
 assert(Object.hasOwn(modules,code),`Fuente sin cargar: F${code}`);
 const raw=fs.readFileSync(path.join(input,`F${code}-drive.txt`),"utf8");
 const {privateText,transcript,map,privateMap}=build(code,raw);
 fs.writeFileSync(path.join(view,`f${code}-analysis-map.json`),JSON.stringify(map));
 if(privateText){
  const data=(id,payload)=>`<script id="${id}" type="application/json">${JSON.stringify(payload).replaceAll("<","\\u003c")}</script>`;
  const base="https://idealab2026.github.io/la-telarana";
  const sourceHtml=fs.readFileSync(path.join(view,"index.html"),"utf8");
  const scripts=["visual-data.js","visual.js"].map(file=>`<script>${fs.readFileSync(path.join(view,file),"utf8")}</script>`).join("\n");
  const styles=["styles.css","private-view.css"].map(file=>fs.readFileSync(path.join(view,file),"utf8")).join("\n");
  const html=sourceHtml.replace(/  <link rel="(?:icon|stylesheet)"[^>]+>\n/g,"")
   .replace("</head>",`<style>${styles}</style></head>`).replace("<body>",`<body data-private-source="${code}">`)
   .replace(/  <script src="[^\n]+>\n/g,"").replace(/        <nav class="source-tabs"[\s\S]*?<\/nav>/,"")
   .replace('href="../"',`href="${base}/"`).replace('href="../fuentes/"',`href="${base}/fuentes/"`)
   .replace("</body>",`${data("private-published-transcript",transcript)}\n${data("private-published-analysis",privateMap)}\n${scripts}\n</body>`)
   .replaceAll('"/la-telarana/infografias/',`"${base}/infografias/`);
  fs.mkdirSync(privateOutput,{recursive:true});
  fs.writeFileSync(path.join(privateOutput,`F${code}-analisis-visual-privado.html`),html);
 }else fs.writeFileSync(path.join(view,`f${code}-transcript.json`),JSON.stringify(transcript));
 console.log(`${map.source}: ${JSON.stringify(map.counts)}. ${map.entries.filter(x=>x.index!==null).length} referencias alineadas en público, ${transcript.captionCount} líneas canónicas.`);
}
