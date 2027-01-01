// Compilar las filas públicas sobre una distribución limpia. Nunca se ejecuta en el lector.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import {createHash} from "node:crypto";
import {pathToFileURL} from "node:url";
import {loadTelaranaGraph} from "./load-telarana-graph.mjs";
import {cleanImage} from "./telarana-manual-infographics.mjs";

const schema=JSON.parse(fs.readFileSync(new URL("./telarana-hoja.json",import.meta.url)));
const clean=x=>String(x||"").normalize("NFD").replace(/\p{M}/gu,"").trim().toLowerCase();
const norm=x=>clean(x).replace(/[^\p{L}\d]+/gu," ").trim();
const safeJSON=x=>JSON.stringify(x).replace(/[<>&\u2028\u2029]/g,c=>"\\u"+c.charCodeAt(0).toString(16).padStart(4,"0"));
const token=x=>createHash("sha256").update(x).digest("hex").slice(0,16);
const codeOf=order=>String(order).padStart(2,"0");
const idOf=order=>"F"+codeOf(order);
const byId=rows=>new Map(rows.map(n=>[n.id,n]));
const kinds={entidad:"entidad",relacion:"relacion",idea:"idea",acontecimiento:"acontecimiento"};
const ideaKinds=["tesis","mecanismo","concepto","objecion","metodo"];
const verbs=["presupone","relaciona","ejemplifica","cuestiona","matiza","requiere_prueba","permite_contrastar","precisa"];
const categories=Object.keys(kinds);
const topicNames=["Inteligencia","Oriente Medio","España","Historia","Iglesia y Vaticano","Tecnología","Finanzas y poder","Política internacional","Ciencia y salud","Cultura y medios","Sociedad e instituciones","Tema por revisar"];
const topics="inteligencia oriente espana historia iglesia tecnologia finanzas global ciencia cultura sociedad pendiente".split(" ");
const forbidden=/(?:^=|<[/!a-z]|[\u0000-\u0008\u000b-\u001f\u202a-\u202e]|\/Users\/|(?:drive|docs)\.google\.|[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:ghp_|github_pat_)[a-z\d]{10,})/i;
const contextText=/(?:\bf\d{2,3}\b|\d{1,2}:\d\d:\d\d|^capitulo \d+|^(el invitado|el entrevistado|el pasaje|la transcripcion) |en (?:este|el) (?:episodio|podcast|pasaje)|en (?:esta|la) (?:entrevista|transcripcion|tertulia)|segun el invitado|audio sin cotejar|sin resena|pendiente de (?:verificar|revisar|cotejar|redactar)|biografia externa pendiente|perfil profesional registrado|se menciona en|https?:\/\/)/;
class Validation extends Error {}
function need(cond,msg){if(!cond)throw new Validation(msg)}
function text(s,label,min=1,max=500){
 need(typeof s==="string"&&s.trim()===s&&s.length>=min&&s.length<=max&&!forbidden.test(s),label+" · texto público de "+min+" a "+max+" caracteres");return s;
}
function url(s){
 if(!s)return "";
 text(s,"Referencia",12,1100);
 let u;try{u=new URL(s)}catch{}
 need(u?.protocol==="https:"&&/^[a-z0-9.-]+\.[a-z]{2,}$/.test(u.hostname)&&!u.username&&!u.password&&!u.port&&!/(?:youtube\.com|youtu\.be|\.local)$/.test(u.hostname),"Usa una referencia independiente HTTPS");
 return u.href;
}
function number(s,label){
 need(/^[1-9]\d{0,5}$/.test(s),label+" · número entero desde 1");return Number(s);
}
function seconds(s){
 need(/^\d\d:[0-5]\d:[0-5]\d$/.test(s),"Tiempo inválido. Usa hh:mm:ss");
 return s.split(":").reduce((n,t)=>n*60+Number(t),0);
}
function checkCode(s){
 need(/^F(?:0[1-9]|[1-9]\d{1,2})$/.test(s),"Usa F01, F105 u otro código de fuente válido");
 return Number(s.slice(1));
}
function sourceURL(s){
 const m=/^https:\/\/(?:(?:www\.)?youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})(?:[?&][^\s]*)?$/.exec(s);
 need(m&&m[1]!=="7er-QZfaHB0","Se requiere un enlace al vídeo original admitido");
 return "https://www.youtube.com/watch?v="+m[1];
}
function unique(items,key,value,msg){need(!items.has(key),msg);items.set(key,value)}
function sheetRows(network,tab,cb){
 for(const [i,row] of network[tab].entries()){
  try{
   need(Array.isArray(row)&&row.length===schema[tab].length-1&&row.every(s=>typeof s==="string"),"Estructura incorrecta");
   for(const [j,s] of row.entries())if(s&&!(tab==="Fuentes nuevas"&&j===7))text(s,schema[tab][j+1],1,6000);
   cb(...row);
  }catch(e){
   if(!(e instanceof Validation))throw e;
   const key=Array.isArray(row)&&/^[\w.-]{1,60}$/.test(row[0])?row[0]:"registro "+(i+1);
   throw new Validation(tab+" · "+key+" · "+e.message);
  }
 }
}
function indexOfLine(captions,key){
 if(/^\d+:\d\d:\d\d$/.test(key)){
  const matches=captions.filter(c=>c.time===key);
  need(matches.length===1,"Hora inexistente o ambigua. Usa el número de línea");
  return matches[0].index;
 }
 const n=number(key,"Línea")-1;
 need(n<captions.length,"Línea fuera de la transcripción");return n;
}
// Los índices de la hoja son inclusivos y empiezan por 1. El visor usa [inicio, fin).
export function locate(captions,first,last,quote,ordinal){
 const a=indexOfLine(captions,first),b=last?indexOfLine(captions,last):a;
 need(a<=b,"El final precede al inicio");
 const lines=captions.slice(a,b+1);
 const spans=[];
 if(!quote){
  need(!ordinal,"La aparición requiere una frase");
  for(const line of lines)if(line.text.length)spans.push({index:line.index,start:0,end:line.text.length});
 }else{
  const parts=quote.split("|").map(t=>t.trim());
  need(!(ordinal&&parts.length>1),"Usa una sola frase para seleccionar una aparición");
  let joined="";const offsets=[];
  for(const line of lines){
   if(offsets.length)joined+=" ";
   offsets.push(joined.length);joined+=line.text;
  }
  for(const piece of parts){
   need(piece,"Fragmento vacío");
   let seen=0;const nth=ordinal?number(ordinal,"Aparición"):0;
   for(let p=joined.indexOf(piece);p>=0;p=joined.indexOf(piece,p+piece.length)){
    if(++seen!==nth&&nth)continue;
    for(const [i,line] of lines.entries()){
     const start=Math.max(0,p-offsets[i]),end=Math.min(line.text.length,p+piece.length-offsets[i]);
     if(end>start)spans.push({index:line.index,start,end});
    }
   }
   need(seen&&seen>=nth,"La cita o la aparición no existe en el pasaje");
  }
 }
 spans.sort((x,y)=>x.index-y.index||x.start-y.start);
 need(spans[0]?.index===a&&spans.at(-1)?.index===b,"Ajusta los límites al texto señalado");
 need(spans.every((s,i)=>!i||s.index!==spans[i-1].index||s.start>=spans[i-1].end),"Hay fragmentos solapados en una misma marca");
 return {index:a,range:[a,b+1],spans};
}
// Un cotejo de voz vale solo para el pasaje escuchado. La hora sigue siendo la
// del subtítulo de YouTube, aunque la edición del pódcast tenga otra duración.
export function checkedVoice(map,{id,type,reference,range,quote,ordinal,speaker,observation}){
 const log=map.audioChecks;
 return Boolean(log?.episode && speaker && quote && !ordinal && log.passages.some(c=>
  c.id===id && c.type===type && c.reference===reference &&
  c.range[0]===range[0] && c.range[1]===range[1] &&
  c.quote===quote && c.speaker===speaker && c.observation===observation));
}
function loadIdeas(read){
 const ctx=vm.createContext({window:{},URL});
 for(const [,file] of read("ideas/index.html").matchAll(/<script src="((?:\.\/data(?:-[\w-]+)?|\.\.\/(?:passage-reviews|fuentes-biblioteca|biblioteca-capitulos|source-catalog-public))\.js)(?:\?[^"]*)?"/g)){
  vm.runInContext(read("ideas/"+file),ctx,{filename:file,timeout:20000});
 }
 return ctx.window.IDEALAB_IDEAS_GRAPH;
}
const pngLink=/^https:\/\/drive\.google\.com\/file\/d\/([\w-]{25,80})\/view(?:\?usp=(?:drivesdk|sharing|drive_link))?$/;
// Solo la copia pública. Sin sesión, permisos, redirecciones ni URL de descarga aportada por la hoja.
async function publicImages(net){
 const images=new Map();
 for(const [f,,,,,,,url] of net["Fuentes nuevas"]){
  if(!url)continue;
  const file=pngLink.exec(url)?.[1];
  need(file&&checkCode(f)&&!images.has(file),"Revisa el enlace al PNG público");
  try{
   const res=await fetch("https://drive.usercontent.google.com/download?export=download&confirm=t&id="+file,
    {redirect:"error",credentials:"omit",signal:AbortSignal.timeout(18000)});
   need(res.ok&&res.headers.get("content-type")?.split(";")[0]==="image/png","Comprueba el PNG y su acceso público");
   const chunks=[];let size=0;
   for await(const chunk of res.body){
    size+=chunk.length;need(size<=24*1024*1024,"El PNG supera 24 MiB");chunks.push(chunk);
   }
   const bytes=Buffer.concat(chunks);
   need(cleanImage(bytes).equals(bytes),"PNG sin normalizar");
   const w=bytes.readUInt32BE(16),h=bytes.readUInt32BE(20);
   need(Math.abs(Math.max(w,h)/Math.min(w,h)-297/210)<0.002,"Proporción distinta de A4");
   images.set(file,bytes);
  }catch{throw new Validation(f+" · comprueba el acceso público, el formato A4, la firma y la marca de agua del PNG")}
 }
 return images;
}
// Revisión de vínculos durante la publicación, sin trabajo adicional en el navegador.
// El patrón detecta omisiones. Ni el nombre ni la coincidencia acreditan por sí solos un vínculo.
const roles=[
 ["presidencia", /(?:president[ea](?: nacional)?|presidencia) (?:de |del |de la )|presid(?:e|io) /, /\b(?:ex ?)?presid/],
 ["vicepresidencia", /vicepresident[ea] (?:de |del |de la )/, /vicepresid/],
 ["fundación", /(?:co)?fundador(?:a)? de(?:l| la)? |(?:co)?fundo /, /fund/],
 ["secretaría general", /secretari[oa] general de(?:l| la)? /, /secretari/],
 ["dirección", /(?:director(?:a)?(?: general)?|dirigente|lider) de(?:l| la)? |dirig(?:e|io) /, /direc|dirig|lider|jefatura|presid|secretari|consejer|portavoz/],
 ["pertenencia", /miembro de(?:l| la)? |milit(?:a|o) en |pertenec(?:e|io) a(?:l| la)? |afiliad[oa] a(?:l| la)? /, /miembro|milita|afilia|perten|integr|politic|presid|secretari|diputad|fundador|academi/],
 ["representación", /(?:diputad[oa]|senador(?:a)?) (?:por |de |del |de la |en )/, /parlament|diputad|senador|politic|milita|perten|portavoz|afilia|escan/],
 ["actividad profesional", /trabaj(?:a|o) (?:en|para) |(?:profesor(?:a)?|investigador(?:a)?|catedratic[oa]) (?:en|de) /, /trabaj|emple|profes|investig|docen|catedr|colabor|redacc|corresponsal|direc|present/]
].map(([label,form,types])=>[label,new RegExp("\\b(?:ex ?)?(?:"+form.source+")(?:el |la |los |las )?","g"),types]);

// Equivalencias revisadas en el inventario histórico, solo para el control.
// No se unen nodos ni se atribuyen pasajes a otra ficha. No deducir alias por similitud.
const organizationNames=[
 ["Partido Popular","Partido Popular (PP)","Partido Popular (España)","PP"],
 ["PSOE","Partido Socialista Obrero Español (PSOE)","Partido Socialista Obrero Español"],
 ["CIA","Agencia Central de Inteligencia (CIA)","Agencia Central de Inteligencia"],
 ["Centro Nacional de Inteligencia (CNI)","Centro Nacional de Inteligencia","CNI"],
 ["Banco Central Europeo","Banco Central Europeo (BCE)","BCE"],
 ["Organización de las Naciones Unidas","Naciones Unidas","ONU"]
];
export function auditRoles(entities,edges,descriptions){
 const index=new Map(),partners=new Map(),missing=new Map(),canonical=new Map();
 const orgs=[...entities.values()].filter(n=>/^(organizacion|institucion|empresa|partido politico|medio de comunicacion|universidad|fundacion|orden religiosa|asociacion|sindicato|organismo|club|banco)$/.test(norm(n.kind)));
 const known=new Map(orgs.map(n=>[norm(n.name),n.id]));
 for(const group of organizationNames){
  const ids=group.map(n=>known.get(norm(n))).filter(Boolean);
  for(const id of ids)canonical.set(id,ids[0]);
  if(ids.length)for(const alias of group)index.set(norm(alias),ids[0]);
 }
 function register(name,id){
  const key=norm(name);
  id=canonical.get(id)??id;
  if(key.length<2||/^\d+$/.test(key))return;
  index.set(key,index.has(key)&&index.get(key)!==id?null:id);
 }
 for(const {id,name} of orgs){
  register(name,id);
  const title=name.replace(/\s+\([^()]+\)$/,"");
  if(title!==name)register(title,id);
  for(const [,sigla] of name.matchAll(/\(([A-ZÑÁÉÍÓÚ]{2,9})\)/g))register(sigla,id);
 }
 for(const e of edges.values()){
  if((!e.source&&!e.podcastNotes?.length)||e.sheetProfile&&e.confidence!=="documentado")continue;
  for(const [a,b] of [[e.a,e.b],[e.b,e.a]]){
   if(!partners.has(a))partners.set(a,[]);
   partners.get(a).push([canonical.get(b)??b,norm(e.type)]);
  }
 }
 for(const [id,description] of descriptions){
  if(norm(entities.get(id)?.kind)!=="persona")continue;
  for(const phrase of description.split(/[.;!?\n]/)){
   const s=norm(phrase),words=phrase.match(/[\p{L}\p{M}\d]+/gu)||[];
   if(/\b(no|nunca|nego|desmintio|supuest[oa]|posible|presunt[oa]|candidat[oa]|aspirante|seria|podria|habria)\b/.test(s))continue;
   for(const [label,pattern,types] of roles)for(const m of s.matchAll(pattern)){
    if(/\b(hij[oa]|herman[oa]|asesor[a]?|espos[oa]|portavoz|padre|madre) de(l| la)? (ex ?)?$/.test(s.slice(0,m.index)))continue;
    const tail=s.slice(m.index+m[0].length).split(" ",14);
    while(tail.length&&!index.has(tail.join(" ")))tail.pop();
    // Evitar homónimos de uso común, como “dirigió la expansión de…”.
    const first=words[s.slice(0,m.index+m[0].length).trim().split(" ").length];
    if(!/^\p{Lu}/u.test(first||""))continue;
    const target=index.get(tail.join(" "));
    if(!target||target===id)continue;
    if(!partners.get(id)?.some(([b,t])=>b===target&&types.test(t)))
     missing.set([id,target,label].join("\t"),{id,target,label});
   }
  }
 }
 return [...missing.values()];
}

export function compile(base,net,images=new Map(),review={}){
 need(path.basename(base)==="la-telarana"&&path.resolve(base)!==path.resolve("la-telarana"),"Se requiere una copia de publicación");
 for(const tab of Object.keys(schema))need(Array.isArray(net[tab])&&net[tab].length<=120000,"Faltan datos de "+tab);
 const read=f=>fs.readFileSync(path.join(base,f),"utf8"), out=new Map(), put=(f,s)=>out.set(f,s);
 const update=(f,old,value)=>{
  const page=out.get(f)??read(f);
  need(page.split(old).length===2,"Se ha movido el punto de integración de "+f);
  put(f,page.replace(old,()=>value));
 };
 const graph=loadTelaranaGraph(path.dirname(base)),ideas=loadIdeas(read);
 const entities=byId(graph.nodes),edges=byId(graph.edges),concepts=byId(ideas.nodes),bridges=byId(ideas.edges);
 const names=new Set(graph.nodes.map(n=>norm(n.name))),titles=new Set(ideas.nodes.map(n=>norm(n.title)));
 const ids=new Set([...entities.keys(),...edges.keys(),...concepts.keys(),...bridges.keys(),...Object.keys(graph.aliases)]);
 const sources=new Map(graph.window.IDEA_TELARANA_PUBLIC_SOURCES.map(s=>[idOf(s.order),s]));
 const visual=graph.run(read("analisis-fuente/visual-data.js")+"\n;window.IDEA_TELARANA_SOURCE_VISUALS","visual-data.js");
 const addId=id=>{
  need(/^[a-z][a-z0-9-]{2,89}$/.test(id)&&!ids.has(id)&&!Object.hasOwn(Object.prototype,id),"ID duplicado o inválido. Usa 3–90 letras minúsculas, números y guiones");ids.add(id);
 };
 const rows=(k,f)=>sheetRows(net,k,f);
 const additions={nodes:[],edges:[],sources:[]}, extraIdeas={nodes:[],edges:[],references:[]},themes={},newSources=[],png={},transcripts=new Map(),maps=new Map(),declared=new Map();
 const add=(map,array,obj,ref)=>{map.set(obj.id,obj);array.push(obj);declared.set(obj.id,ref)};
 const affiliations=[];
 rows("Altas",(id,name,kind,description,topic,why,link,jesuit)=>{
  addId(id);text(name,"Nombre",1,140);text(kind,"Tipo",2,60);
  need(norm(name)&&!names.has(norm(name)),"Nombre ya registrado. Para homónimos, añade un dato distintivo");names.add(norm(name));
  const person=clean(kind)==="persona";
  if(person)kind="Persona";
  text(description,"Descripción",person?90:20,320);
  need(!contextText.test(clean(description)),"Separa la descripción general de las declaraciones y los localizadores");
  const theme=topics[topicNames.indexOf(topic)];
  need(theme,"Selecciona un tema");text(why,"Criterio del tema",8,350);
  const external=url(link);need(!person||external,"Se requiere una referencia biográfica independiente");
  need(!jesuit||["Sí","No"].includes(jesuit),"Revisa el campo Jesuita");
  if(jesuit==="Sí"){need(person,"Comprueba el tipo de la persona jesuita");affiliations.push({id,external,name})}
  themes[id]=[theme,"revisión editorial: "+why];
  const pos=additions.nodes.length;
  add(entities,additions.nodes,{id,name,kind,note:description,subtitle:kind,topic,context:why,source:external,sheetProfile:true,podcastNotes:[],
    x:140+(pos%34)*230,y:6400+Math.floor(pos/34)*150},external);
 });
 rows("Ideas",(id,title,statement,kind,domain,inquiry,link)=>{
  addId(id);text(title,"Título",4,180);text(statement,"Formulación",20,1600);text(domain,"Ámbito",2,115);text(inquiry,"Pregunta de contraste",8,500);
  need(norm(title)&&!titles.has(norm(title)),"La idea ya existe. Añade el pasaje al ID publicado");titles.add(norm(title));
  kind=clean(kind);need(ideaKinds.includes(kind),"Clase de idea inválida");
  const external=url(link);
  add(concepts,extraIdeas.nodes,{id,title,statement,kind,domain,inquiry,status:"sin_contrastar",origin:"desglose_editorial",
   source:{label:"Registro editorial contrastable"},evidence:[],documentaryReferences:external?[{label:"Referencia documental",url:external}]:[]},external);
 });
 const pairs=new Set([...graph.edges.map(e=>[e.a,e.b,e.type]),...ideas.edges.map(e=>[e.from,e.to,e.kind])].map(([a,b,t])=>[a,b,norm(t)].join("\t")));
 rows("Vínculos",(id,red,a,relation,b,note,link)=>{
  addId(id);const conceptual=red==="Ideas",map=conceptual?concepts:entities;
  need(conceptual||red==="Entidades","Elige la red");
  need(a!==b&&map.has(a)&&map.has(b),"Hay un extremo inexistente, repetido o de otra red");
  text(relation,"Relación",2,145);text(note,"Explicación",12,1500);
  const external=url(link),documented=id.startsWith("doc-");
  need(!documented||(!conceptual&&external),"El prefijo doc- requiere una relación de Entidades con referencia independiente HTTPS");
  if(conceptual)relation=clean(relation).replaceAll(" ","_");
  const pair=[a,b,norm(relation)].join("\t");
  need(!pairs.has(pair),"El vínculo existe. Añade otra referencia");pairs.add(pair);
  if(conceptual){
   need(verbs.includes(relation),"Tipo de conexión conceptual inválido");
   add(bridges,extraIdeas.edges,{id,from:a,to:b,kind:relation,note,evidence:[],sheetURL:external},external);
  }else{
   add(edges,additions.edges,{id,a,b,type:relation,note,source:external,podcastNotes:[],confidence:documented?"documentado":"hipotesis",claimStatus:documented?"documentado":"relato",sheetProfile:true},external);
  }
 });
 for(const {id,external,name} of affiliations){
  const company="f105-jesuitas";need(entities.has(company),"Comprueba el ID de la Compañía de Jesús");
  const eid="sj-"+id;addId(eid);
  if(!additions.edges.some(e=>[e.a,e.b].includes(id)&&[e.a,e.b].includes(company)&&norm(e.type)==="pertenencia"))
   add(edges,additions.edges,{id:eid,a:id,b:company,type:"Pertenencia",note:name+" pertenece a la Compañía de Jesús por su condición de jesuita.",source:external,confidence:"documentado",claimStatus:"documentado",sheetProfile:true,podcastNotes:[]},external);
 }


 const patches={}, inventory=new Map(), codes=new Set(), videos=new Set([...sources.values()].map(s=>s.sourceUrl?.match(/[?&]v=([\w-]+)/)?.[1]));
 let next=Math.max(...[...sources.values()].map(s=>s.order))+1;
 const orderRows=net["Fuentes nuevas"].slice().sort((a,b)=>Number(a[0]?.slice(1))-Number(b[0]?.slice(1)));
 sheetRows({...net,"Fuentes nuevas":orderRows},"Fuentes nuevas",(f,title,link,creator,people,kind,total,graphic)=>{
  const order=checkCode(f),code=codeOf(order),sourceUrl=sourceURL(link);
  need(order===next++&&!sources.has(f)&&!visual[code],"Código de alta repetido o fuera de secuencia");
  const video=sourceUrl.split("v=")[1];
  need(!videos.has(video),"El vídeo ya tiene ficha");videos.add(video);
  text(title,"Título",3,350);text(creator,"Canal",1,120);
  const participants=people?people.split("|").map(p=>text(p.trim(),"Participante",1,145)):[];
  need(["Pódcast","Vídeo"].includes(kind),"Tipo audiovisual inválido");
  const captionCount=number(total,"Total de líneas");
  const source={order,title,sourceUrl,creator,participants,type:kind==="Pódcast"?"Podcast / entrevista":kind,
    percent:null,progressV2:null,duplicateOf:null,percentInherited:false};
  if(graphic){
   const file=pngLink.exec(graphic)?.[1],bytes=images.get(file);
   need(bytes&&!Object.values(graph.window.IDEA_TELARANA_PUBLIC_PNG).some(s=>s.includes("/"+file+"/")),"Falta una copia pública propia del PNG");
   const digest=createHash("sha256").update(bytes).digest("hex");
   need(!Object.values(png).some(p=>p.digest===digest),"Infografía duplicada");
   const href="https://drive.google.com/file/d/"+file+"/view";
   png[code]={href,digest,sourceUrl};
   put("infografias/f"+code+"-"+digest.slice(0,16)+".png",bytes);
  }
  sources.set(f,source);newSources.push(source);codes.add(f);
  patches[code]=visual[code]={title,url:sourceUrl,evidence:true,captionCount};
  transcripts.set(f,{source:f,captionCount,captions:[]});
 });
 rows("Transcripción",(f,line,time,body)=>{
  need(codes.has(f),"Solo se admiten transcripciones de Fuentes nuevas");
  const t=transcripts.get(f),index=number(line,"Línea")-1;
  need(index<t.captionCount&&!t.captions[index],"Línea duplicada o superior al total");
  seconds(time);text(body,"Texto literal",1,6000);
  t.captions[index]={index,time,text:body};
 });
 const file=(f,suffix)=>"analisis-fuente/"+f.toLowerCase()+"-"+suffix+".json";
 for(const [f,t] of transcripts){
  let previous=-1;
  for(let i=0;i<t.captionCount;i++){
   const c=t.captions[i];
   need(c&&seconds(c.time)>=previous,"Transcripción · "+f+" · falta la línea "+(i+1)+" o retrocede el tiempo");
   previous=seconds(c.time);
  }
  put(file(f,"transcript"),JSON.stringify(t));
 }
 function members(f){
  if(!inventory.has(f)){
   const part=graph.tracker.filter(graph.nodes,graph.edges,["f"+checkCode(f)]);
   inventory.set(f,{entidad:new Set(codes.has(f)?[]:part.nodes.map(n=>n.id)),idea:new Set(codes.has(f)?[]:ideas.nodes.filter(n=>graph.filters.ideaSources(n).has(f)).map(n=>n.id))});
  }
  return inventory.get(f);
 }
 const canonical=id=>entities.has(id)?id:graph.aliases[id]||id;
 function open(f){
  if(maps.has(f))return maps.get(f);
  const code=codeOf(checkCode(f)),v=visual[code],s=sources.get(f);
  need(v&&s&&!s.duplicateOf&&!v.book,"La fuente carece de vista pública propia o es un duplicado");
  const limited=v.referencesOnly||v.documentary&&!v.publicDocument;
  if(!transcripts.has(f))transcripts.set(f,limited?{captions:[],captionCount:0}:JSON.parse(read(file(f,"transcript"))));
  const t=transcripts.get(f);
  let map={source:f,captionCount:t.captionCount,entries:[]};
  if(!codes.has(f)&&(v.evidence||code==="01")){
   map=JSON.parse(read(file(f,"analysis-map")));
  }else if(!codes.has(f)){
   // F95–97 conservan sus marcas nativas y las dos referencias de cada una.
   need(v.rows&&t.marks?.length===v.rows.length,"El visor no dispone de un mapa editable");
   const catalog=members(f),refs=new Map();
   for(const mark of t.marks){
    const row=v.rows.find(r=>r[0]===mark.title);
    need(row&&mark.spans.length,"Falta una referencia original");
    const spans=mark.spans,range=[spans[0].index,spans.at(-1).index+1];
    for(const [type,id] of [["idea",row[1]],["entidad",canonical(row[2])]]){
     const n=type==="idea"?concepts.get(id):entities.get(id);
     need(n&&catalog[type].has(id),"Falta una identidad original en "+f);
     refs.set(id,(refs.get(id)||0)+1);
     map.entries.push({id,type,title:n.title||n.name,subtitle:n.kind,observation:mark.title,detail:n.statement||n.note,
      reference:refs.get(id),index:range[0],range,spans,mode:"tramo",support:"contexto"});
    }
   }
   for(const type of ["entidad","idea"])for(const id of catalog[type]){
    if(refs.has(id))continue;
    const n=type==="idea"?concepts.get(id):entities.get(id);
    map.entries.push({id,type,title:n.title||n.name,subtitle:n.kind,reference:1,index:null,mode:"pendiente",observation:"Referencia del inventario sin pasaje delimitado."});
   }
   // Mantener la presentación publicada hasta que se edite algún pasaje de esta fuente.
   patches[code]={...v,url:s.sourceUrl,editableInventory:true};
  }
  need(map.source===f&&map.captionCount===t.captionCount&&t.captions.length===t.captionCount,"La transcripción no coincide");
  maps.set(f,map);return map;
 }
 for(const f of ["F95","F96","F97"])if(visual[f.slice(1)]&&!visual[f.slice(1)].evidence)open(f);
 const touched=new Set(),supported=new Set(),relations=[],seen=new Set();
 const matches=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const corrected=new Set();
 const ordered=net.Pasajes.slice().sort((a,b)=>Number(a[3]==="Añadir")-Number(b[3]==="Añadir"));
 sheetRows({...net,Pasajes:ordered},"Pasajes",(f,kind,raw,action,original,first,last,quote,nth,description,speaker)=>{
  const order=checkCode(f),code=codeOf(order),map=open(f),caption=transcripts.get(f).captions;
  if(patches[code]?.editableInventory)patches[code].evidence=true;
  const type=kinds[clean(kind)],correct=action==="Corregir";
  need(categories.includes(type)&&(correct||action==="Añadir"),"Revisa el tipo y la acción");
  text(description,"Qué dice la fuente",5,1600);if(speaker)text(speaker,"Quién lo dice",1,200);
  // Los ID de nueva creación son ASCII. Las referencias históricas conservan las tildes.
  need(/^[\p{L}\p{M}\d_.:-]{1,350}$/u.test(raw),"Identificador no válido");
  const id=type==="entidad"?canonical(raw):raw;
  const same=map.entries.filter(e=>e.type===type&&(e.id===raw||!correct&&type==="entidad"&&canonical(e.id)===id));
  const ref=correct?number(original,"Referencia original"):Math.max(0,...same.map(i=>i.reference||1))+1;
  const match=same.filter(e=>(e.reference||1)===ref),old=correct?match[0]:null;
  need(correct?match.length===1&&!old.sheetAdded:!original,"Revisa el ID y la referencia original. En Añadir deja la referencia vacía");
  if(correct){need(!corrected.has(old),"Referencia corregida dos veces");corrected.add(old)}
  const conceptual=type==="relacion"&&bridges.has(id)&&!edges.has(id);
  const obj=type==="entidad"?entities.get(id):type==="idea"?concepts.get(id):type==="relacion"?(conceptual?bridges:edges).get(id):same[0];
  need(obj||correct,"ID inexistente en la categoría seleccionada");
  if(!caption.length||correct&&!first&&!old.range){
   need(correct&&!first&&!last&&!quote&&!nth,"Solo puedes corregir la nota de una referencia sin texto público");
   Object.assign(old,{sheet:true,observation:description,speaker});return;
  }
  const pos=locate(caption,first,last,quote,nth);
  if(!quote&&matches(pos.range,old?.range)&&old.spans?.length)pos.spans=old.spans;
  const [a,b]=pos.range,clock=caption[a].time,end=caption[b-1].time;
  const sec=/^(?:\d+:)?\d+:\d\d$/.test(clock)?clock.split(":").reduce((n,t)=>n*60+Number(t),0):null;
  const s=sources.get(f),link=s.sourceUrl+(sec==null||!s.sourceUrl.includes("youtube.com/")?"":"&t="+sec+"s");
  const key=[f,type,id,JSON.stringify(pos.spans)].join("\t");
  need(!seen.has(key)&&!same.some(e=>e!==old&&matches(e.spans,pos.spans)),"Mismo pasaje repetido para el elemento");seen.add(key);
  const priorRange=old?.range||null;
  const title=type==="relacion"&&obj?(conceptual?concepts.get(obj.from).title+" → "+concepts.get(obj.to).title:entities.get(obj.a).name+" → "+entities.get(obj.b).name):obj?.name||obj?.title;
  const item=old||{type,id:same[0]?.id||id,title,subtitle:obj.kind||obj.type||"",reference:ref,status:"relato",sheetAdded:true};
  const heard=checkedVoice(map,{id:raw,type,reference:ref,range:pos.range,quote,ordinal:nth,speaker,observation:description});
  if(!old)map.entries.push(item);
  if(old&&old.detail===old.observation)delete old.detail;
  Object.assign(item,pos,{sheet:true,observation:description,speaker,url:link,mode:"revisado",support:type==="entidad"&&quote?"literal":"contexto"});
  if(heard){
   item.status="voz_cotejada_en_el_pódcast";
   item.support=type==="entidad"?"contexto":"testimonio";
  }else if(old?.status==="nombre_cotejado_en_el_audio_del_pódcast")item.status="relato";
  if(conceptual)item.conceptLinks=[{from:concepts.get(obj.from).title,to:concepts.get(obj.to).title,kind:obj.kind,note:obj.note}];
  delete item.locatorTime;
  const anchor=(clock===end?clock:clock+"–"+end)+" · L. "+(a+1)+(a+1===b?"":"–"+b);
  const visualURL="/la-telarana/analisis-fuente/?f="+code+"#evidence-"+(item.linkId||item.id)+(ref>1?"-ref-"+ref:"");
  supported.add(id);touched.add(f);
  if(type==="entidad"&&obj)members(f).entidad.add(id);
  if(type==="idea")members(f).idea.add(id);
  if(type==="relacion"&&obj)relations.push([f,obj,conceptual]);
  if(type==="idea"||conceptual){
   extraIdeas.references.push({id,edge:conceptual,priorRange,evidence:{sheet:true,sourceId:f,anchor,segmentRange:pos.range,speaker,description,role:"atribucion_textual",visualURL}});
  }else if(obj&&type!=="acontecimiento"){
   const note={episodeId:"idealab-f"+code+"-hoja",title:s.title,text:description,sourceOrder:order,timeSec:sec,
    source:link,transcriptSource:link,status:"relato",speaker,audioVerified:heard,transcriptVerified:true,
    ...(heard?{minuteVerified:false,temporalStatus:"voz_cotejada_minutaje_de_transcripcion"}:{}),
    transcriptLocator:{unit:"caption_segments",segmentIndex:a,timecode:clock,segmentRange:pos.range},
    occurrences:quote&&!quote.includes("|")&&pos.spans.length>1&&a+1===b?pos.spans.length:1,visualURL};
   additions.sources.push({id,rawId:item.id,edge:type==="relacion",note,priorRange});
  }
 });
 for(const [id,ref] of declared)need(ref||supported.has(id),"Falta un pasaje o una referencia independiente para "+id);
 for(const [f,r,idea] of relations){
  const inv=members(f)[idea?"idea":"entidad"];
  need(inv.has(idea?r.from:r.a)&&inv.has(idea?r.to:r.b),f+" · faltan los pasajes de los extremos de "+r.id);
 }
 for(const f of codes)need(touched.has(f)&&members(f).entidad.size&&members(f).idea.size,"Faltan pasajes de entidades o ideas en "+f);


 // Revisar también el extremo antiguo cuando se incorpora una organización nueva.
 const people=new Map(review.descriptions||[]),fresh=new Set(additions.nodes.map(n=>n.id));
 for(const n of additions.nodes)people.set(n.id,n.note);
 const labels=new Map(review.labels||[]);
 const current=new Map([...edges].map(([id,e])=>[id,labels.get(id)?{...e,type:labels.get(id)}:e]));
 const pending=auditRoles(entities,current,people);
 const missing=pending.find(p=>fresh.has(p.id)||fresh.has(p.target));
 if(missing)need(false,"Revisar "+missing.label+" de "+missing.id+" con "+missing.target+" en Vínculos o precisar la descripción");
 if(pending.length)console.warn("::warning::Revisar vínculos en las fichas anteriores ("+pending.length+"). ID de ejemplo: "+pending.slice(0,5).map(p=>p.id+" / "+p.target).join(", "));

 for(const [f,map] of maps){
  map.counts=Object.fromEntries(categories.map(type=>[type,new Set(map.entries.filter(i=>i.type===type).map(i=>i.id)).size]));
  map.referenceCount=map.entries.length;
  // El visor comprueba estos totales antes de mostrar la transcripción. Una
  // segunda cita del mismo elemento no añade otra ficha al inventario.
  if(map.passageAudit){
   const linked=new Set(map.entries.filter(i=>i.range||i.locatorTime).map(i=>i.type+"\\t"+i.id)).size;
   const total=Object.values(map.counts).reduce((a,b)=>a+b,0);
   Object.assign(map.passageAudit,{linked,documentary:total-linked});
  }
  const inv=members(f);
  need(map.counts.entidad===inv.entidad.size&&map.counts.idea===inv.idea.size&&map.entries.every(i=>i.type!=="idea"||inv.idea.has(i.id)),f+" · el inventario del visor difiere del catálogo");
  put(file(f,"analysis-map"),JSON.stringify(map)+"\n");
 }
 // Las entradas de la hoja son datos. Incluso la etiqueta de cierre de un script queda codificada.
 const revision=token(safeJSON(net));
 const append=(file,tail)=>put(file,read(file)+"\n"+tail+"\n");
 append("entity-theme-review.js","Object.assign(window.IDEA_TELARANA_THEME_REVIEW,"+safeJSON(themes)+");\nwindow.IDEA_TELARANA_HOJA="+safeJSON(additions)+";");
 // El productor conserva su contrato de una única asignación JSON, byte por byte.
 // Solo el lector incorpora el suplemento editorial, después de cargar el catálogo.
 if(newSources.length){
  put("source-catalog-hoja.js","window.IDEA_TELARANA_PUBLIC_SOURCES.push(..."+safeJSON(newSources)+");\n");
  for(const [page,prefix] of [["index.html","./"],["ideas/index.html","../"]]){
   const tag=read(page).match(/<script src="\.\.?\/source-catalog-public\.js(?:\?[^"]*)?"><\/script>/)?.[0];
   need(tag,"No se ha encontrado el catálogo de "+page);
   update(page,tag,tag+'\n<script src="'+prefix+'source-catalog-hoja.js?v='+revision+'"></script>');
  }
 }
 append("source-infographics.js","window.IDEA_TELARANA_SHEET_PNG="+safeJSON(png)+";");
 append("analisis-fuente/visual-data.js","Object.assign(window.IDEA_TELARANA_SOURCE_VISUALS,"+safeJSON(patches)+");");
 const head="var publicViews={";
 update("source-analysis-links.js",head,head+newSources.map(s=>"\n  "+s.order+':"/la-telarana/analisis-fuente/?f='+s.order+'&v='+revision+'",').join(""));
 put("ideas/data-hoja.js","("+applyIdeas.toString()+")(window.IDEALAB_IDEAS_GRAPH,"+safeJSON(extraIdeas)+");\n");
 const script='<script src="./data-f91-review.js?v=f91-c06"></script>';
 update("ideas/index.html",script,script+'\n<script src="./data-hoja.js?v='+revision+'"></script>');
 for(const page of ["fuentes/index.html","ideas/index.html","analisis-fuente/index.html"]){
  const contents=out.get(page)??read(page);
  put(page,contents.replace(/(src="(?:\.\.?\/)(?:source-(?:catalog-public|infographics|analysis-links|filter)|visual(?:-data)?)\.js)\?v=[^"]+/g,(_,p)=>p+"?v=hoja-"+revision));
 }
 return out;
}

function applyIdeas(graph,extra){
 graph.nodes.push(...extra.nodes);graph.edges.push(...extra.edges);
 const nodes=new Map(graph.nodes.map(n=>[n.id,n])),edges=new Map(graph.edges.map(e=>[e.id,e]));
 for(const {edge,id,priorRange,evidence} of extra.references){
  const item=(edge?edges:nodes).get(id);
  const records=item.evidence||(item.evidence=[]);
  const previous=priorRange?records.findIndex(r=>!r.sheet&&r.sourceId===evidence.sourceId&&String(r.segmentRange)===String(priorRange)):-1;
  if(previous<0)records.push(evidence);else records[previous]=evidence;
 }
}
export function writeDistribution(base,rows,images,review){
 const files=compile(base,rows,images,review);
 for(const [f,body] of files)fs.writeFileSync(path.join(base,f),body);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{
  const input=JSON.parse(fs.readFileSync(0,"utf8")),network=input.network??input;
  writeDistribution(path.resolve(process.argv[2]),network,await publicImages(network),input.review);
 }catch(e){
  // Nunca volcar el libro o las filas a los registros de Actions.
  console.error(e instanceof Validation?e.message:"No se pudo construir la edición de La Telaraña.");
  process.exitCode=1;
 }
}
