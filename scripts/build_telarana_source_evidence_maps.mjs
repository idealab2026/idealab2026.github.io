import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root="la-telarana";
const view=path.join(root,"analisis-fuente");
const modules={
 "02":[["podcast-coronel-elecciones-2026-preliminar.js","IDEA_TELARANA_EPISODE_CEUTA_2026"],["podcast-coronel-elecciones-2026-transcript-review.js","IDEA_TELARANA_CEUTA_TRANSCRIPT_REVIEW"]],
 "03":[["podcast-vaquero-145-editorial.js","IDEA_TELARANA_SOURCE03_EDITORIAL"]],
 "04":[["podcast-duque-lerma-historia.js","IDEA_TELARANA_SOURCE04_HISTORICAL"]],
 "05":[["source05-psoe-map-context.js","IDEA_TELARANA_SOURCE05_EDITORIAL"]]
};
const context={window:{}};
for(const file of ["ideas/data.js",...Object.values(modules).flat().map(([file])=>file)]){
 vm.runInNewContext(fs.readFileSync(path.join(root,file),"utf8"),context,{filename:file,timeout:10000});
}
const progress=JSON.parse(fs.readFileSync(path.join(root,"progreso-fuentes.json"),"utf8"));
const timeline=new Map(JSON.parse(fs.readFileSync("linea-historia/estudios-telarana.json","utf8")).items.map(x=>[x.id,x]));
const ideas=context.window.IDEALAB_IDEAS_GRAPH.nodes;
const normalize=text=>text.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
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
  "ce26-full-a01":{range:[80,84],quotes:[[82,"escrito con mi buen amigo Joaquín Abad"]],observation:"El invitado atribuye a Joaquín Abad la coautoría del libro presentado."}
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
  "f04-margarita-torres":{range:[40,43],quotes:[[41,"Margarita Torres"]],observation:"El presentador nombra a la invitada. La ficha del episodio precisa su nombre completo.",credit:true}
 }
};

function exactMentions(captions){
 const words=[];
 let joined="";
 for(const line of captions){
  if(joined)joined+=" ";
  const start=joined.length;
  joined+=normalize(line.text);
  words.push({index:line.index,start,end:joined.length});
 }
 return (name,time)=>{
  const target=normalize(name);
  const escaped=target.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  const matcher=new RegExp(`(?<![\\p{L}\\p{N}])${escaped}(?![\\p{L}\\p{N}])`,"gu");
  let best;
  for(const match of joined.matchAll(matcher)){
   const from=match.index,to=from+target.length;
   const spans=words.filter(line=>from<line.end&&to>line.start).map(line=>({index:line.index,start:Math.max(from,line.start)-line.start,end:Math.min(to,line.end)-line.start}));
   if(!spans.length||spans.length>3)continue;
   const selected=spans.map(s=>captions[s.index].text.slice(s.start,s.end)).join(" ");
   const stamp=captions[spans[0].index].start;
   const lastStamp=captions[spans.at(-1).index].start;
   // A global match must preserve original case. At a verified nearby locator,
   // an accent or case change in automatic captions is accepted.
   const distance=Number.isFinite(time)?Math.abs(stamp-time):Infinity;
   if(normalize(selected)!==target||lastStamp-stamp>12||(selected!==name&&distance>25))continue;
   if(!best||distance<best.distance)best={spans,distance};
  }
  return best?.spans;
 };
}

function build(code,raw){
 const number=Number(code),sourceId="F"+code;
 const documents=modules[code].map(([,name])=>context.window[name]);
 const metadata=documents.at(-1).metadata,original=metadata.url;
 const catalog=progress.sourceCatalog.entries.find(x=>x.order===number);
 const status=progress.inReview.find(x=>x.order===number);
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
 const mention=documentary?null:exactMentions(captions);
 const noteUrl=item=>webUrl(item.source,original);
 const notes=item=>item.podcastNotes||[];
 const episodeId=metadata.id;
 const episodeUrl=webUrl(metadata.editorialReference||documents[0].nodes[0]?.source,original);
 const asrAnchor=(range)=>`${original}&t=${captions[range[0]].start}s`;
 function attach(item,type){
  const originalNote=notes(item).find(note=>note.episodeId===episodeId&&note.source?.startsWith(original)&&Number.isFinite(note.timeSec));
  const pin=checked[code]?.[item.id];
  if(pin){
   const spans=pin.quotes.map(([index,text])=>{
    const start=captions[index].text.indexOf(text);
    assert(start>=0&&index>=pin.range[0]&&index<pin.range[1],`Cita incoherente: ${item.id}`);
    return {index,start,end:start+text.length};
   });
   const episodeEvidence=pin.credit?{label:"Ficha del episodio",url:episodeUrl,contribution:pin.observation}:undefined;
   return {index:pin.range[0],range:pin.range,spans,mode:"revisado",observation:pin.observation,episodeEvidence,url:asrAnchor(pin.range)};
  }
  if(mention&&type==="entidad"&&["Persona","Organización"].includes(item.kind)&&item.name.length>2){
   const spans=mention(item.name,originalNote?.timeSec);
   if(spans){
    const range=[spans[0].index,spans.at(-1).index+1];
    return {index:range[0],range,spans,mode:"mencion",observation:`Mención literal de ${item.name} en los subtítulos.`,url:asrAnchor(range)};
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
 for(const entity of nodeIndex.values()){
  entries.push({id:entity.id,type:"entidad",title:entity.name,subtitle:entity.kind,status:notes(entity)[0]?.status||"",detail:entity.note||"",...attach(entity,"entidad")});
 }
 for(const edge of edgeIndex.values()){
  const a=nodeIndex.get(edge.a),b=nodeIndex.get(edge.b);
  assert(a&&b,`Relación sin extremos: ${edge.id}`);
  entries.push({id:edge.id,type:"relacion",title:`${a.name} → ${b.name}`,subtitle:edge.type,status:edge.claimStatus||edge.confidence,detail:edge.note||"",...attach(edge,"relacion")});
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
  entries.push({id,type:"acontecimiento",title:event.t,subtitle:info.date||String(Math.floor(event.y)),status:info.status,detail:event.d||"",limits:info.methodologicalLimits||"",index:null,mode:"documental",url:webUrl(info.confirmedBy?.url,original),sourceLabel:info.confirmedBy?.label||"Fuente de contraste"});
 }
 const counts=Object.fromEntries(["entidad","relacion","idea","acontecimiento"].map(type=>[type,new Set(entries.filter(x=>x.type===type).map(x=>x.id)).size]));
 assert(!entries.some(x=>x.index!==null&&(x.index!==x.range[0]||x.range[1]>captions.length||!x.observation)));
 const publicEntries=documentary?entries.map(x=>{
  if(!x.range)return x;
  const {range,spans,...entry}=x;
  return {...entry,index:null,mode:"archivo"};
 }):entries;
 const map={source:sourceId,captionCount:documentary?0:captions.length,counts,referenceCount:entries.length,entries:publicEntries};
 const transcript={source:sourceId,captionCount:captions.length,captions:captions.map(({index,time,end,text})=>({index,time,end,text})),sourceTextSha256:archiveHash};
 return {documentary,transcript,map,privateMap:{...map,captionCount:captions.length,entries}};
}

const [input,privateOutput]=process.argv.slice(2);
assert(input&&privateOutput,"Uso: node scripts/build_telarana_source_evidence_maps.mjs <directorio TXT canónicos> <directorio privado F05>");
const relativePrivate=path.relative(process.cwd(),path.resolve(privateOutput));
assert(relativePrivate.startsWith(".."+path.sep),"La copia literal F05 debe guardarse fuera del repositorio público.");
for(const code of Object.keys(modules)){
 const raw=fs.readFileSync(path.join(input,`F${code}-drive.txt`),"utf8");
 const {documentary,transcript,map,privateMap}=build(code,raw);
 fs.writeFileSync(path.join(view,`f${code}-analysis-map.json`),JSON.stringify(map));
 if(documentary){
  const data=(id,payload)=>`<script id="${id}" type="application/json">${JSON.stringify(payload).replaceAll("<","\\u003c")}</script>`;
  const base="https://idealab2026.github.io/la-telarana";
  const sourceHtml=fs.readFileSync(path.join(view,"index.html"),"utf8");
  const scripts=["visual-data.js","visual.js"].map(file=>`<script>${fs.readFileSync(path.join(view,file),"utf8")}</script>`).join("\n");
  const styles=["styles.css","private-view.css"].map(file=>fs.readFileSync(path.join(view,file),"utf8")).join("\n");
  const html=sourceHtml.replace(/  <link rel="(?:icon|stylesheet)"[^>]+>\n/g,"")
   .replace("</head>",`<style>${styles}</style></head>`).replace("<body>",'<body data-private-source="05">')
   .replace(/  <script src="[^\n]+>\n/g,"").replace(/        <nav class="source-tabs"[\s\S]*?<\/nav>/,"")
   .replace('href="../"',`href="${base}/"`).replace('href="../ideas/"',`href="${base}/ideas/"`)
   .replace("</body>",`${data("private-published-transcript",transcript)}\n${data("private-published-analysis",privateMap)}\n${scripts}\n</body>`)
   .replaceAll('"/la-telarana/infografias/',`"${base}/infografias/`);
  fs.mkdirSync(privateOutput,{recursive:true});
  fs.writeFileSync(path.join(privateOutput,"F05-analisis-visual-privado.html"),html);
 }else fs.writeFileSync(path.join(view,`f${code}-transcript.json`),JSON.stringify(transcript));
 console.log(`${map.source}: ${JSON.stringify(map.counts)}. ${map.entries.filter(x=>x.index!==null).length} referencias alineadas en público, ${transcript.captionCount} líneas canónicas.`);
}
