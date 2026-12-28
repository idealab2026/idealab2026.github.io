// Fichas y posiciones del inventario público. Este módulo no recibe el texto de los libros.
import assert from "node:assert/strict";
import fs from "node:fs";
import {createHash} from "node:crypto";
import path from "node:path";

const positions=JSON.parse(fs.readFileSync(new URL("./telarana_book_positions.json",import.meta.url)));
const escape=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;");
const json=data=>JSON.stringify(data).replaceAll("<","\\u003c");

export function bookReadings(book,sections,ideas,graphics){
 const {order,slug,title,entities,relationships=[],sourceUrl,canonicalDriveReview:review}=book;
 const patch=positions[order];
 if(patch){
  assert.equal(patch.digest,review.sha256,"Revisar posiciones de F"+order);
  // Los identificadores de las relaciones dependen del orden original. Se permiten nuevas
  // entradas al final, pero una reordenación debe obligar a cotejar los pasajes de nuevo.
  if(patch.relationships){
   const {count,digest}=patch.relationships;
   const prefix=relationships.slice(0,count).map(r=>[r.a,r.b,r.type,r.characterRange]);
   assert.equal(createHash("sha256").update(JSON.stringify(prefix)).digest("hex"),digest,"Revisar relaciones de F"+order);
  }
 }
 const used=new Set(), external=[], names=new Map(entities.map(e=>[e.id,e.name]));
 const chapters=sections.map(([label,start,end,file,hash],i)=>({
  label,start,end,file:file||"main",hash:hash||review.sha256,number:i+1,
  figures:graphics.filter(x=>x.sections.includes(i)),items:[]
 }));
 // Mantener el índice del capítulo aunque haya apartados pendientes.
 for(const c of chapters){
  const archive=c.file==="main"?review:review.appendices?.[c.file];
  assert(archive?.sha256===c.hash&&archive.readbackVerified&&Number.isInteger(c.start)&&Number.isInteger(c.end)&&c.start>=0&&c.start<c.end&&c.end<=archive.totalUnits,"Capítulo fuera de la edición F"+order);
 }
 const add=(id,type,title,detail,where,subtitle,extra=false)=>{
  const key=id+"@"+(where.characterRange||"");
  const correction=patch?.locators[key];
  const digest=correction?review.sha256:where.archiveSha256||review.sha256;
  if(correction){
   if(correction.reason==="discrepancia")assert(correction.note&&correction.title===title,key);
   used.add(key);
  }
  const ranges=correction?.ranges||[where.chapter3Range||where.characterRange];
  if(!ranges[0]){
   assert(!extra&&type==="relacion"&&/^https:\/\//.test(where.source),"Falta justificar "+key);
   external.push({id,title,type,subtitle,detail,url:where.source});
   return;
  }
  for(const [a,z] of ranges){
   assert(Number.isInteger(a)&&Number.isInteger(z)&&a>=0&&z>a,key);
   const archive=digest===review.sha256?review:Object.values(review.appendices||{}).find(x=>x.sha256===digest);
   assert(archive?.readbackVerified&&z<=archive.totalUnits,key);
   const touched=chapters.filter(c=>c.hash===digest&&a<c.end&&z>c.start);
   assert(touched.length,"Referencia fuera de los capítulos: "+key);
   for(const c of touched){
    const from=Math.max(a,c.start),end=Math.min(z,c.end);
    if(c.items.some(x=>x.id===id&&x.type===type&&x.from===from&&x.end===end))continue;
    const source=correction?.reason||"inventario";
    const note=source==="discrepancia"?correction.note:source==="mencion"?"Mención de la entidad en este capítulo.":detail;
    const cross=touched.length>1;
    c.items.push({id,type,title,subtitle,detail:note,from,end,source,cross});
   }
  }
 };
 for(const e of entities){
  const one=where=>add(e.id,"entidad",e.name,(where.note||e.note).split(/(?<=\.) Capítulo \d+ · /)[0],where,e.kind);
  one(e);
  for(const ref of e.chapterReferences||[])one(ref);
  if(patch?.locators[e.id+"@"]&&e.characterRange)add(e.id,"entidad",e.name,"",{},e.kind,true);
 }
 relationships.forEach((rel,i)=>{
  assert(names.has(rel.a)&&names.has(rel.b),"Extremo desconocido de F"+order);
  const one=where=>add("r"+i,"relacion",names.get(rel.a)+" → "+names.get(rel.b),where.note||rel.note,where,where.type||rel.type);
  one(rel);
  for(const ref of rel.chapterReferences||[])one(ref);
 });
 for(const idea of ideas){
  for(const ref of idea.evidence.filter(e=>e.sourceId===book.id))
   add(idea.id,"idea",idea.title,ref.description||idea.statement,ref,idea.domain);
 }
 assert.equal(used.size,Object.keys(patch?.locators||{}).length,"Posiciones huérfanas en F"+order);
 const available=chapters.filter(c=>c.items.length);
 if(external.length)available.push({label:"Contrastes externos del libro",number:0,figures:[],items:external});
 for(const c of chapters)c.items.sort((a,b)=>a.from-b.from||a.end-b.end);
 return {order,slug,title,sourceUrl,chapters:available,external};
}

const css=`
.bookbar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:1.1rem 0 0}
.bookbar select{max-width:min(100%,36rem);font:inherit;background:#14303c;color:#e7f2f4;border:1px solid #47707f;padding:8px;border-radius:6px}
.bookbar a{color:#91dedc;font-size:.95rem}
.bookbar .away{margin-left:auto}
.book-view .external-evidence-locator{overflow-wrap:anywhere;align-self:start}
.book-view .external-evidence-row .inventory-card summary{padding:9px 12px;font-size:14px}
.book-view .external-evidence-row .inventory-provenance{font-size:12px}
.book-view .external-evidence-row .inventory-observation{line-height:1.45;font-size:13px}
.book-view .external-evidence-locator b{color:#e5f1f3}
@media(min-width:821px){.book-view .external-evidence-row{grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:20px;align-items:center}.book-view .external-evidence-locator{align-self:center}}
.book-view .book-meter{display:block;width:100%;height:.55rem;background:#1a3a47;border-radius:6px;overflow:hidden;margin:.6rem 0}
.book-meter i{display:block;height:100%;width:var(--width);margin-left:var(--start);background:var(--tone)}
.book-view .native-words{white-space:pre-wrap;tab-size:2}
@media(max-width:620px){.bookbar select{width:100%}.bookbar .away{margin:0}.bookbar{gap:9px}}
`;
const LOCATIONS=["inventario","pasaje","cotejo","mencion","discrepancia"];
export function chapterMap(book,c){
 const seen=new Map(), types=["entidad","relacion","idea","acontecimiento"];
 const entries=c.items.map(item=>{
  const {id,title,subtitle,type,detail,source,from,end,cross}=item;
  if(c.number===0)return {id,title,subtitle,type,observation:detail,index:null,mode:"externo",support:"libro",url:item.url};
  assert(LOCATIONS.includes(source)&&from>=c.start&&from<end&&end<=c.end);
  const reference=(seen.get(type+id)||0)+1;
  seen.set(type+id,reference);
  const origin=source==="discrepancia"?"Discrepancia con el registro":source==="cotejo"?"Cotejado entre ediciones":source==="mencion"?"Mención literal":
   source==="pasaje"?"Pasaje delimitado":cross?"Referencia compartida entre apartados":
   from===c.start&&end===c.end?"Referencia de capítulo":"Rango del análisis";
  return {id,type,title,subtitle,reference,linkId:type+"-"+id,index:null,mode:"archivo",
   observation:detail,support:"libro",origin,locatorTime:"Caracteres "+(from+1)+"–"+end,
   offset:[from,end],position:[(from-c.start)/(c.end-c.start),(end-from)/(c.end-c.start)]};
 });
 const counts=Object.fromEntries(types.map(type=>[type,new Set(entries.filter(x=>x.type===type).map(x=>x.id)).size]));
 const linked=Object.values(counts).reduce((a,b)=>a+b,0);
 return {source:"F"+book.order,captionCount:0,counts,entries,passageAudit:{linked:c.number?linked:0,documentary:c.number?0:linked}};
}

export function publicChapter(book,c){
 const code=book.order;
 const url=n=>"./"+n+".html";
 const map=chapterMap(book,c);
 const fullTitle="F"+code+" · "+book.title+" · "+c.label;
 const options=book.chapters.map(a=>'<option value="'+url(a.number)+'"'+(a===c?" selected":"")+'>'+escape(a.label)+'</option>').join("");
 const graphics=c.figures.map(f=>'<a rel="noopener noreferrer" target="_blank" href="'+escape(book.sourceUrl+"&video="+f.id+"#infografia-capitulo")+'">Infografía · '+escape(f.label)+' ↗</a>').join("");
 const cfg={title:c.label,captionCount:0,evidence:true,documentary:true,referencesOnly:true,book:true,url:book.sourceUrl};
 const start='window.IDEA_TELARANA_SOURCE_VISUALS='+json({[code]:cfg})+';document.getElementById("chapter").onchange=function(){location.href=this.value}';
 const hash=createHash("sha256").update(start).digest("base64");
 const isolation=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self' 'sha256-${hash}'; style-src 'self' 'unsafe-inline'; img-src data:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"><meta name="referrer" content="no-referrer">`;
 const here=book.chapters.indexOf(c), jump=(index,text)=>book.chapters[index]?'<a href="'+url(book.chapters[index].number)+'">'+text+'</a>':"";
 return '<!doctype html><html lang="es"><head><meta charset="utf-8">'+isolation+'<meta name="viewport" content="width=device-width, initial-scale=1">'+
  '<title>'+escape(fullTitle)+'</title><link rel="stylesheet" href="../../../analisis-fuente/styles.css?v=capitulos-1"><link rel="stylesheet" href="../../../analisis-fuente/private-view.css?v=capitulos-1"><style>'+css+'</style></head>'+
  '<body class="book-view" data-private-source="'+code+'"><header class="topbar"><a class="brand" href="../../../">La Telaraña</a><a class="back" href="../../../fuentes/?fuente=F'+code+'">Volver a Fuentes</a></header>'+
  '<main><nav class="bookbar" aria-label="Lectura por capítulos">'+jump(here-1,"← Anterior")+'<select aria-label="Elegir capítulo" id="chapter">'+options+'</select>'+jump(here+1,"Siguiente →")+'<span class="away"></span>'+graphics+'</nav>'+
  '<section class="intro"><p class="section-name">Análisis por capítulos</p><h1 id="page-title">'+escape(book.title)+'</h1><p id="source-title" class="source-title"></p></section>'+
  '<section id="trace"><div class="column-head"><span id="source-column-heading">Texto</span><span></span><span>Elemento incorporado</span></div><div id="rows" class="rows"></div></section></main>'+
  '<footer>La Telaraña · IDEA LAB · '+([83,90].includes(code)?"Ficción. Los sucesos narrados pertenecen a la obra.":"Las afirmaciones del libro se atribuyen a su autor.")+'</footer>'+
  '<script type="application/json" id="private-published-analysis">'+json(map)+'</script>'+
  '<script>'+start+'</script>'+
  '<script src="../../../analisis-fuente/visual.js?v=capitulos-1"></script></body></html>';
}

export function packageBook(book,output){
 const routes=[];
 for(const c of book.chapters){
  const html=publicChapter(book,c);
  assert(html.includes("connect-src 'none'")&&!/<script[^>]+src="[^"]*audiencia-v/i.test(html),"El lector debe quedar aislado");
  assert(!/drive\.google\.com|docs\.google\.com|\/Users\/|file:\/\/|id="private-published-transcript"/i.test(html));
  const filename="lectura/libros/f"+book.order+"/"+c.number+".html";
  if(output){
   fs.mkdirSync(path.dirname(path.join(output,filename)),{recursive:true});
   fs.writeFileSync(path.join(output,filename),html);
  }
  if(c.number)routes.push({section:c.number-1,url:"/la-telarana/"+filename});
 }
 return routes;
}
