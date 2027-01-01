// Proyección de los dos grafos publicados. No hay un tercer inventario que mantener.
import assert from "node:assert/strict";
import {bookReadings,packageBook} from "./telarana-book-readings.mjs";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import {createHash} from "node:crypto";

// Solo enlaces. El lector de la Biblioteca elige el PNG y su revisión vigente.
export function libraryChapters(root) {
 const read = file => JSON.parse(fs.readFileSync(path.join(root,file),"utf8")).books;
 const books = new Map(read("catalogo.json").map(b=>[b.slug,b.chapters]));
 const graphics = read("infografias/index.json");
 return (book, sections) => {
  const {slug} = book;
  assert(books.has(slug) && graphics[slug], "Libro sin ficha en la Biblioteca: "+slug);
  const seen = new Set(), links = [];
  const consecutive = sections.length > 0 && sections.every((section,i)=>section.title.startsWith(`${i+1}. `));
  for (const {id,title,number} of books.get(slug)) {
   const image = graphics[slug].chapters?.[id];
   if (!image) continue;
   assert(/^[\w-]{11}$/.test(id) && !seen.has(id), "Vídeo inválido o repetido en "+slug);
   seen.add(id);
   const name = "./infografias/"+slug+"/"+id;
   assert.equal(image,name+".png");
   const revision = graphics[slug].revisions?.[id];
   if (revision) assert(revision.startsWith(name+"-") && /^[a-f0-9]{12}\.png$/.test(revision.slice(name.length+1)));
   assert(fs.statSync(path.join(root,revision||image)).size>0,"Falta la imagen de "+id);
   const label = title.split(" — ").at(-1);
   const indices = chapterSections(label, slug, sections);
   // La Biblioteca puede publicar antes de que el capítulo entre en el índice de lectura.
   const chapter = label.match(/^Capítulo (\d+): \S/);
   const libraryOnly = consecutive && chapter && Number(chapter[1])===number && number>sections.length;
   assert(libraryOnly || (indices.length && indices.every(i=>i>=0 && i<sections.length)), "Revisar correspondencia de "+title);
   links.push({id,label,sections:indices});
  }
  return links.sort((a,b)=>(a.sections[0]??sections.length)-(b.sections[0]??sections.length) || a.label.localeCompare(b.label,"es",{numeric:true}));
 };
}

// No usar el orden de subida. Hay lotes, versiones, tomos y partes con la misma numeración.
function chapterSections(label,slug,sections) {
 const index = re => sections.findIndex(s=>re.test(s.title));
 const group = label.match(/^Capítulos (\d+)[–-](\d+)$/);
 if (group) return Array.from({length:Number(group[2])-Number(group[1])+1},(_,i)=>Number(group[1])+i-1);
 if (/^(Epílogo|Introducción)\b/u.test(label)) return [index(new RegExp("^"+label.split(":")[0]))];
 if (slug==="utopia") {
  if (label==="Libro 1") return [index(/^Libro primero/)];
  const n=Number(label.match(/^Libro 2 · Capítulo (\d+)/)?.[1]);
  return sections[n]?.title.startsWith("Libro segundo")?[n]:[];
 }
 if (slug==="1984") {
  if (label.includes("Libro de Goldstein") || label.includes("libro de Goldstein"))
   return [index(/Libro de Goldstein \(anexo/)];
  const part=label.match(/^Parte (\d+) · Capítulo (\d+)/);
  return part?[index(new RegExp("Parte "+part[1]+"\\. Capítulo "+part[2]+"$"))]:[];
 }
 const ch=label.match(/^Capítulo (\d+)(?: · Parte (\d+))?/);
 if(!ch)return [];
 if(slug==="esto-no-existe"){
  const roman=["","I","II","III","IV","V","VI"];
  return [index(new RegExp("^"+roman[ch[1]]+"\\. "+(ch[2]?".* · Parte "+roman[ch[2]]+"$":"")))];
 }
 const n=Number(ch[1]);
 return new RegExp("^(?:Capítulo )?"+n+"(?:\\.|$)").test(sections[n-1]?.title)?[n-1]:[];
}

export function buildSources(base, graph, output) {
 const graphicsFor = libraryChapters(path.join(base,"..","biblioteca-montecristo"));
 const read = name => fs.readFileSync(path.join(base, name), "utf8");
 const {window:w, filters, entries} = graph;
 const context = vm.createContext({window:{}, URL});
 const scripts = [...read("ideas/index.html").matchAll(/<script src="((?:\.\/data(?:-[\w-]+)?|\.\.\/(?:passage-reviews|fuentes-biblioteca|biblioteca-capitulos|source-catalog-public))\.js)(?:\?[^"]*)?"/g)];
 for (const [,file] of scripts) {
  vm.runInContext(read("ideas/"+file),context,{filename:file,timeout:20000});
 }
 const {nodes,sourceProgress} = context.window.IDEALAB_IDEAS_GRAPH;
 assert(nodes.length && sourceProgress);
 const bySource = new Map(), books = new Map(w.IdeaLabBibliography.map(b=>[b.id,b]));
 for (const idea of nodes) {
  for (const id of filters.ideaSources(idea)) {
   if (!bySource.has(id)) bySource.set(id,[]);
   bySource.get(id).push(idea);
  }
 }
 const sources = entries.filter(s=>!s.extra).map(s=>{
  const id = s.book ? s.id : "F"+String(s.duplicateOf || s.order).padStart(2,"0");
  const ideas = bySource.get(id)||[];
  // El selector del mapa incluye también publicaciones y obras citadas que comparten
  // URL con la fuente. La antigua previsualización omitía esos nodos y fusionaba homónimos.
  const key = s.duplicateOf ? "f"+s.duplicateOf : s.id;
  const members = graph.tracker.filter(graph.nodes,graph.edges,[key]).nodes
   .sort((a,b)=>a.name.localeCompare(b.name,"es"));
  const names = new Set(members.map(n=>n.name));
  assert(s.entities.every(name=>names.has(name)),id+" pierde entidades");
  if(!s.duplicateOf)assert.equal(members.length,s.nodes,id+" difiere del mapa");
  const p = sourceProgress[id];
  const chapters = s.book && w.IdeaLabBookChapters.measure(books.get(id).slug,p);
  const chapterIdeas = Object.fromEntries(Object.keys(s.chapterEntitiesByNumber).map(key=>[
   key,ideas.filter(n=>n.evidence?.some(e=>e.sourceId===id && e.chapter===Number(key))).map(n=>n.title)
  ]));
  const {order,book,title,duplicateOf,progress,percent,percentInherited,sourceUrl,type,creator,
         participants,chapterEntitiesByNumber} = s;
  const info=books.get(id);
  const graphics=book?graphicsFor(info,progress.sections):undefined;
  const readings=book?packageBook(bookReadings(info,w.IdeaLabBookChapters.bounds(info.slug),ideas,graphics),output):undefined;
  return {order,book,title,duplicateOf,progress,percent,percentInherited,sourceUrl,type,creator,
          graphics,readings,
          participants,chapterEntitiesByNumber,ideaSource:id,chapterIdeas,
          entities:members.map(n=>n.name),entityIds:members.map(n=>n.id),
          ideas:ideas.map(n=>n.title),ideaIds:ideas.map(n=>n.id),ideaCoverage:filters.ideaCoverage(p,chapters)};
 }).sort((a,b)=>a.order-b.order);
 assert.equal(sources.length,w.IDEA_TELARANA_PUBLIC_SOURCES.length+books.size);
 const ids = new Set(sources.map(s=>s.order));
 assert.equal(ids.size,sources.length);
 for(const s of sources) {
  assert(s.title && (!s.duplicateOf || ids.has(s.duplicateOf)));
  assert(!s.sourceUrl || /^https?:\/\//i.test(s.sourceUrl));
  assert(Number.isFinite(s.ideaCoverage) && s.ideaCoverage>=0 && s.ideaCoverage<=100);
  const mapPath = path.join(base,"analisis-fuente","f"+String(s.order).padStart(2,"0")+"-analysis-map.json");
  if(fs.existsSync(mapPath)) {
   const {counts,entries:items}=JSON.parse(fs.readFileSync(mapPath,"utf8"));
   // Los mapas antiguos conservan identificadores locales anteriores a la fusión de alias.
   assert.equal(s.entities.length,counts.entidad,"F"+s.order+" · entidades distintas al análisis visual");
   assert.deepEqual(new Set(s.ideaIds),new Set(items.filter(x=>x.type==="idea").map(x=>x.id)),
    "F"+s.order+" · ideas distintas al análisis visual");
  }
  if(s.duplicateOf) {
   const primary = sources.find(x=>x.order===s.duplicateOf);
   assert.deepEqual(s.ideas,primary.ideas);
   assert.deepEqual(s.entities,primary.entities);
  }
 }
 const references = Object.values(w.IDEA_TELARANA_PALANTIR.sources).map(({label,url,level})=>{
  assert(/^https?:\/\//i.test(url));
  return {label,url,level};
 });
 assert(!sources.some(s=>s.sourceUrl && new URL(s.sourceUrl).searchParams.get("v")==="7er-QZfaHB0"),"El vídeo retirado no debe volver al listado");
 assert(sources.some(s=>s.order===108 && s.sourceUrl?.endsWith("v=0esR2KrhWE8")),"F108 debe corresponder a Teilhard de Chardin");
 assert.equal(sources.filter(s=>s.sourceUrl?.includes("PsRqc0LqGXY")).length,1,"Conservar una sola ficha para Javier Sierra");
 const data = JSON.stringify({sources,references}).replaceAll("<","\\u003c");
 assert(!/drive\.google\.com|docs\.google\.com|file:\/\/|\/Users\//i.test(data));
 const template = read("fuentes/index.html");
 const placeholder = '<script id="catalogue" type="application/json"></script>';
 assert(template.includes(placeholder));
 // Cada recurso del directorio se invalida con su contenido, también al cambiar una infografía.
 return template.replace(/((?:src|href)="\.\.\/)([\w-]+\.js)\?v=[^"]+/g,(_,prefix,file)=>
  prefix+file+"?v="+createHash("sha256").update(read(file)).digest("hex").slice(0,16)
 ).replace(placeholder,()=>placeholder.replace("</script>",()=>data+"</script>"));
}
