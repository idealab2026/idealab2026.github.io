import {createHash} from "node:crypto";
import {bookReadings,chapterMap,packageBook,publicChapter} from "./telarana-book-readings.mjs";
import {libraryChapters} from "./build-telarana-sources.mjs";
/* Regresión del catálogo público y tabla de fuentes: porcentajes, enlaces, roles y diseño sin salto. */
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {execFileSync} from "node:child_process";
const root="la-telarana/",html=fs.readFileSync(root+"index.html","utf8");
const catalogJs=fs.readFileSync(root+"source-catalog-public.js","utf8");
const filterJs=fs.readFileSync(root+"source-filter.js","utf8");
const directory=fs.readFileSync(root+"fuentes/index.html","utf8");
const directoryJs=fs.readFileSync(root+"source-directory.js","utf8");
class Elem{
 constructor(tag="div"){this.tagName=tag;this.children=[];this.events={};this.value="";this.style={};this.className="";this.attrs={};this.textContent="";this.open=true;}
 getAttribute(name){return this.attrs[name]}
 after(node){this.sibling=node}
 classList={add:()=>{},remove:()=>{}};
 appendChild(c){this.children.push(c);return c}
 replaceChildren(...children){this.children=children}
 addEventListener(name,cb){this.events[name]=cb}
 setAttribute(key,value){this.attrs[key]=String(value)}
 emit(name){assert(this.events[name],name+" listener missing");this.events[name].call(this)}
}
const document={createElement:tag=>new Elem(tag)};
const context={window:{},document,Map,Set,Number,Array,String};
vm.runInNewContext(catalogJs,context,{timeout:7000});
vm.runInNewContext(fs.readFileSync(root+"source-infographics.js","utf8"),context,{timeout:7000});
vm.runInNewContext(fs.readFileSync(root+"source-analysis-links.js","utf8"),context,{timeout:7000});
vm.runInNewContext(filterJs,context,{timeout:7000});
vm.runInNewContext(directoryJs,context,{timeout:7000});
const catalog=context.window.IDEA_TELARANA_PUBLIC_SOURCES;
const tracker=context.window.IdeaLabSourceFilters.createTracker(catalog);
const table=context.window.IdeaLabSourceDirectory;
assert.equal(catalog.length,99,"Hay que conservar las 99 entradas de catálogo");
assert.equal(new Set(catalog.map(s=>s.order)).size,catalog.length);
assert(catalog.every(s=>Number.isInteger(s.percent)&&s.percent>=0&&s.percent<=100),"Porcentaje no válido");
assert.equal(catalog.filter(s=>!!s.sourceUrl).length,catalog.length-2,"Hay dos entradas sin URL pública verificable");
assert(catalog.every(s=>!s.sourceUrl||(/^https?:\/\//i.test(s.sourceUrl)&&!/(docs\.google\.com|drive\.google\.com|notebooklm\.google\.com)/i.test(s.sourceUrl))),"No publicar Docs privados");
assert.equal(catalog.find(s=>s.order===69).percent,61);
assert.equal(catalog.find(s=>s.order===69).creator,"Vaquero Podcast");
assert(catalog.find(s=>s.order===69).participants.includes("Eric Frattini"));
assert.equal(catalog.find(s=>s.order===4).percent,31);
for(const [duplicate,canonical] of [[36,4],[46,45],[65,42]]){
 const a=catalog.find(s=>s.order===duplicate),b=catalog.find(s=>s.order===canonical);
 assert.equal(a.duplicateOf,canonical);assert.equal(a.percent,b.percent);
 assert(a.percentInherited,"Duplicado no debe publicarse como revisión independiente");
}
assert.equal(catalog.find(s=>s.order===48).sourceUrl,null);
assert.equal(catalog.find(s=>s.order===49).sourceUrl,null);
assert(catalog.some(s=>s.type==="Documento PDF")&&catalog.some(s=>s.type==="Artículo o web"));
const f92=catalog.find(s=>s.order===92);
assert(f92&&f92.sourceUrl==='https://www.youtube.com/watch?v=gfoj5hBq-Rs');
assert(f92.progressV2.textCoverage===100&&f92.progressV2.textBasis==="caption_segments"&&!f92.progressV2.audioVerified);
assert.equal(f92.progressV2.strictAudit.reviewedSegments,638);
assert.equal(f92.progressV2.strictAudit.complete,false);
const f95=catalog.find(s=>s.order===95);
assert(f95&&f95.progressV2.textCoverage===100&&f95.progressV2.textBasis==='caption_segments');
assert.equal(f95.progressV2.strictAudit.reviewedSegments,1275);
assert.equal(f95.progressV2.strictAudit.complete,false);
assert.equal(f95.progressV2.audioVerified,false);
const f96=catalog.find(s=>s.order===96);
assert(f96&&f96.progressV2.textCoverage===100&&f96.progressV2.textBasis==='caption_segments');
assert.equal(f96.progressV2.strictAudit.reviewedSegments,530);
assert.equal(f96.progressV2.strictAudit.complete,false);
assert.equal(f96.progressV2.audioVerified,false);
const f97=catalog.find(s=>s.order===97);
assert(f97&&f97.progressV2.textCoverage===100&&f97.progressV2.textBasis==='caption_segments');
assert.equal(f97.progressV2.strictAudit.reviewedSegments,1296);
assert.equal(f97.progressV2.strictAudit.complete,false);
assert.equal(f97.progressV2.audioVerified,false);
const f93=catalog.find(s=>s.order===93);
assert(f93&&f93.sourceUrl==='https://www.youtube.com/watch?v=231fdeXwCus');
assert(f93.creator==='Aladetres'&&f93.participants.includes('Iván Espinosa de los Monteros'));
assert.equal(f93.progressV2.textCoverage,100,"F93 debe reflejar la lectura íntegra de 711 segmentos");
assert.equal(f93.progressV2.textBasis,"caption_segments");
assert.equal(f93.progressV2.strictAudit.reviewedSegments,711);
assert.equal(f93.progressV2.strictAudit.totalSegments,711);
assert.equal(f93.progressV2.strictAudit.complete,false,"No confundir cobertura textual con cierre editorial");
assert.equal(f93.progressV2.audioVerified,false,"El audio de F93 aún no está cotejado");
assert(!catalogJs.includes('docs.google.com/document/d/'));
const rows=tracker.entries();
assert(catalog.every(s=>s.progressV2?.version===2));
assert(rows.every(s=>s.progress&&Number.isInteger(s.editorialScore)&&s.editorialScore>=0&&s.editorialScore<=100));
assert.equal(rows.find(s=>s.order===48).progress.textCoverage,100);
assert.equal(rows.find(s=>s.order===48).progress.originalUnavailable,false);
assert.equal(rows.find(s=>s.order===49).progress.textCoverage,100);
assert.equal(rows.find(s=>s.order===49).progress.originalUnavailable,false);

const f75Module="fuente-75-lorenzo-ramirez.js";
assert(html.includes(f75Module)&&html.includes('"key":"IDEA_TELARANA_F75_REVIEW"'));
vm.runInNewContext(fs.readFileSync(root+f75Module,"utf8"),context,{timeout:7000});
const f75Graph=context.window.IDEA_TELARANA_F75_REVIEW;
assert.equal(f75Graph.metadata.url,"https://www.youtube.com/watch?v=MDoOxMDOJDc");
tracker.register("f75","Fuente 75",f75Graph,[],[],f75Graph.nodes,f75Graph.edges);
const f75=tracker.entries().find(row=>row.order===75);
assert.equal(f75.progress.textCoverage,100);
assert.equal(f75.progress.strictAudit.reviewedSegments,1362);
assert.equal(f75.progress.strictAudit.totalSegments,1362);
assert.equal(f75.progress.strictAudit.complete,false);
assert.equal(f75.progress.audioVerified,false);
assert(f75.entities.includes("Lorenzo Ramírez")&&f75.entities.includes("Palantir"));

const scoring=context.window.IdeaLabSourceFilters.scoreProgress;
const config={targetEntities:10,targetStatements:20,targetReferences:5,textCoverage:null,closed:false,audioVerified:false,recordedStatements:0,recordedChecks:0};
const before=scoring(config,{nodes:1,edges:1,claims:1,references:1});
const after=scoring(config,{nodes:5,edges:5,claims:6,references:3});
assert(after.score>before.score);assert.equal(after.parts.text,null);
assert.equal(scoring(config,{nodes:100,edges:100,claims:100,references:100}).score,60);
assert.equal(scoring({...config,textCoverage:100,closed:true,audioVerified:true},{nodes:100,edges:100,claims:100,references:100}).score,100);
assert.equal(scoring({...config,originalUnavailable:true},{nodes:100,edges:100,claims:100,references:100}).score,0);
for(const [dup,canonical] of [[36,4],[46,45],[65,42]])assert.equal(rows.find(s=>s.order===dup).editorialScore,rows.find(s=>s.order===canonical).editorialScore);
const dynamic=context.window.IdeaLabSourceFilters.createTracker([{order:67,title:"Test",sourceUrl:"https://www.youtube.com/watch?v=RTXTbYvbn9Q",progressV2:config,percent:20}]);
const n1={id:"n1",name:"N1",source:"https://example.org/a",podcastNotes:[{source:"https://www.youtube.com/watch?v=RTXTbYvbn9Q&t=1",text:"Afirmación A",status:"alegacion"}]};
const n2={id:"n2",name:"N2",source:"https://example.org/b"};
const e1={id:"e1",a:"n1",b:"n2",type:"test",source:"https://example.org/a"};
dynamic.register("f67","test",{nodes:[n1,n2],edges:[e1]},[],[],[n1,n2],[e1]);
const dp=dynamic.entries()[0].progress;assert.equal(dp.references,2);assert.equal(dp.claims,1);assert.equal(dp.nodes,2);assert.equal(dp.edges,1);assert(dp.score>0);
dynamic.register("f67","test",{nodes:[n1,n2],edges:[e1]},["n1","n2"],["e1"],[n1,n2],[e1]);
assert.equal(dynamic.entries()[0].progress.score,dp.score);
assert.equal(rows.length,catalog.length);
vm.runInNewContext(fs.readFileSync(root+"biblioteca-capitulos.js","utf8"),context);
vm.runInNewContext(fs.readFileSync(root+"fuentes-biblioteca.js","utf8"),context);
const books=context.window.IdeaLabBibliography;
const withBooks=context.window.IdeaLabSourceFilters.createTracker(catalog,books);
assert.deepEqual(Array.from(books,b=>b.order),[83,84,85,86,87,88,89,90,91]);
const allNumbers=[...catalog,...books].map(source=>source.order);
assert.equal(new Set(allNumbers).size,allNumbers.length,"La numeración es compartida y única");
for(const book of books){
 const graph=book.entityGraph;
 withBooks.register(book.id,book.title,graph,[],[],graph.nodes,graph.edges);
 const entry=withBooks.entries().find(row=>row.id===book.id);
 assert(entry.available&&!entry.extra&&entry.book&&entry.progress.textCoverage>0);
 assert(withBooks.filter(graph.nodes,graph.edges,new Set([book.id])).edges.some(e=>e.type==="Autoría"));
}
const chapters=context.window.IdeaLabBookChapters;
const sapiens=books.find(book=>book.slug==="sapiens");
assert.equal(books.reduce((count,book)=>count+book.progress.sections.length,0),225);
const f91=books.find(book=>book.order===91);
assert.deepEqual(Array.from(f91.progress.sections.slice(3),c=>[c.title,c.percent,c.total]),[
 ["4. España desde la Transición",100,84220],
 ["5. La necesidad de reconstruir nuestra nación",100,132420],
   ["6. La oportunidad de las infraestructuras",100,48007]
]);
assert.equal(books.find(book=>book.slug==="1984").progress.sections.length,26,"F90 incluye los dos bloques finales del TXT");
assert(books.every(book=>new Set(book.progress.sections.map(section=>section.title)).size===book.progress.sections.length));
assert.equal(sapiens.progress.sections.length,21);
assert.equal(sapiens.progress.textCoverage,100,"Se conserva la cobertura de lectura histórica");
assert.equal(sapiens.progress.editorialAudit.completed,3);
assert.equal(sapiens.progress.editorialAudit.total,21);
assert.equal(sapiens.progress.analysisCoverage,14.29,"La métrica pública refleja cierres editoriales, no lectura");
assert.equal(sapiens.progress.sections.filter(chapter=>chapter.editorialComplete).length,3);
assert(sapiens.progress.sections.every(chapter=>chapter.percent===100));
assert.equal(sapiens.canonicalDriveReview.batches.length,21);
assert.equal(sapiens.canonicalDriveReview.batches.at(-1).end,sapiens.canonicalDriveReview.totalUnits);
assert.equal(sapiens.progress.sections[6].total,29482,"El capítulo 8 duplicado en el PDF del 7 se excluye");
assert.equal(sapiens.progress.reviewedUnits,sapiens.progress.sections.reduce((sum,chapter)=>sum+chapter.reviewed,0));
const firstBatch={...sapiens.canonicalDriveReview,batches:sapiens.canonicalDriveReview.batches.slice(0,1)};
assert.equal(chapters.measure(sapiens.slug,firstBatch).sections[1].percent,0);
assert.equal(chapters.measure(sapiens.slug,firstBatch).editorialAudit.completed,1);
assert.equal(chapters.measure(sapiens.slug,{...firstBatch,sha256:"different edition"}),null);
const esto=books.find(book=>book.slug==="esto-no-existe");
assert.equal(esto.progress.sections.length,11);
assert.equal(esto.progress.textCoverage,100);
assert(esto.progress.sections.every(chapter=>chapter.percent===100));
assert.equal(esto.canonicalDriveReview.batches.at(-1).end,esto.canonicalDriveReview.totalUnits);
assert.equal(Object.keys(esto.canonicalDriveReview.appendices).length,2);
assert.equal(esto.progress.sections[1].total,74801,"El arranque duplicado de la parte II se cuenta en el TXT principal");
const libertad=books.find(book=>book.slug==="libertad-igualdad");
assert.equal(libertad.progress.sections.length,13);
assert.equal(libertad.progress.textCoverage,100);
assert(libertad.progress.sections.every(chapter=>chapter.percent===100));
assert.equal(libertad.progress.sections.filter(chapter=>chapter.title.includes("Transcripción con errores")).length,2);
assert.equal(libertad.canonicalDriveReview.batches.at(-1).end,libertad.canonicalDriveReview.totalUnits);
assert(libertad.progress.sections[3].appendix);
assert.equal(libertad.canonicalDriveReview.appendices["capitulo-4"].batches.at(-1).end,57409);
assert.equal(books.reduce((count,book)=>count+book.progress.supplementalSections,0),0);
const booksBody=new Elem("tbody");
const booksType=new Elem("select");
booksType.value="Libro";
table.mount({engine:withBooks,details:new Elem("details"),body:booksBody,search:new Elem("input"),
 type:booksType,sort:new Elem("select"),count:new Elem("p")});
assert.deepEqual(booksBody.children.map(row=>row.children[0].children[0].textContent),["F83","F84","F85","F86","F87","F88","F89","F90","F91"]);
assert(booksBody.children.every(row=>row.children[1].children[1].textContent.startsWith("Libro")));
// Montar la misma proyección que se utiliza en la página unificada de Fuentes.
const project = libraryChapters("biblioteca-montecristo");
const sourceBooks = withBooks.entries().filter(s=>s.book).map(s=>{
 const book=books.find(b=>s.order===b.order);
 return {...s,graphics:project(book,s.progress.sections)};
});
const rowsWithArt=new Elem("tbody");
table.mount({engine:{entries:()=>sourceBooks},body:rowsWithArt,search:new Elem("input"),
 type:booksType,sort:new Elem("select"),count:new Elem("p")});
const linked = new Set();
for (const [i,row] of rowsWithArt.children.entries()) {
 const b=books[i],source=sourceBooks.find(s=>s.order===b.order);
 const control=row.children[6].children[0];
 control.emit("click");
 assert.equal(control.attrs["aria-expanded"],"true");
 const figures=row.sibling.children[0].children[1].children;
 const chapters=row.children[1].children[0].children[1].children;
 assert.equal(figures.length,source.graphics.length);
 for(const [j,{label,id,sections}] of source.graphics.entries()){
  const link=figures[j].children[0],href=b.sourceUrl+"&video="+id+"#infografia-capitulo";
  assert.equal(link.href,href);
  assert(link.textContent.startsWith(label));
  assert.equal(link.rel,"noopener noreferrer");
  assert.equal(link.target,"_blank");
  assert(!linked.has(href));
  linked.add(href);
  for(const section of sections)assert(chapters[section].children[0].children.some(c=>c.href===href));
 }
}
const published = JSON.parse(fs.readFileSync("biblioteca-montecristo/infografias/index.json","utf8")).books;
assert.equal(linked.size,books.reduce((n,b)=>n+Object.keys(published[b.slug].chapters).length,0));
const atChapter = (order,n) => sourceBooks.find(b=>b.order===order).graphics.filter(g=>g.sections.includes(n-1));
assert.equal(atChapter(83,1)[0].id,atChapter(83,5)[0].id);
assert.match(atChapter(83,31)[0].label,/Capítulo 31/);
assert.equal(atChapter(83,34).length,2);
assert.equal(atChapter(84,1)[0].label,"Capítulo 1: Un animal sin importancia");
assert.match(atChapter(85,3)[0].label,/Parte 2/);
assert.equal(atChapter(87,1)[0].label,"Libro 1");
assert.equal(atChapter(89,22).length,0);
assert.equal(atChapter(90,15).length,2);
assert.equal(atChapter(90,26).length,0);
assert.match(atChapter(91,5)[0].label,/Capítulo 5/);
const infrastructureLabel = "Capítulo 6: La oportunidad de las infraestructuras";
const infrastructure = sourceBooks.find(b=>b.order===91).graphics.find(g=>g.label===infrastructureLabel);
assert.deepEqual(infrastructure?.sections,[5],"La infografía del capítulo 6 se asocia a su sección de lectura");
const awaitingIndex = project(f91,f91.progress.sections.slice(0,5))
 .find(g=>g.label===infrastructureLabel);
assert.deepEqual(awaitingIndex?.sections,[],"La Biblioteca conserva sus enlaces mientras La Telaraña incorpora un capítulo");
console.log("Biblioteca de Montecristo · "+linked.size+" infografías enlazadas por capítulo.");

// Una ficha de capítulo no revela el libro ni duplica el gráfico de la Biblioteca.
{
 const fixture={id:"libro-prueba",slug:"prueba",order:990,title:"Ejemplo",sourceUrl:"https://example.org/?libro=prueba",
  canonicalDriveReview:{readbackVerified:true,totalUnits:100,sha256:"edicion"},
  entities:[{id:"a",name:"A",kind:"Persona",note:"Mención",characterRange:[2,8],text:"FRAGMENTO_RESERVADO",
    chapterReferences:[{characterRange:[61,64]}]},{id:"b",name:"B",kind:"Persona",note:"Mención",characterRange:[68,71]}],
  relationships:[{a:"a",b:"b",source:"https://example.org/documento",type:"Contraste",note:"Fuente independiente"}]};
 const sections=[["Uno",0,30],["Dos",30,60],["Tres",60,100]];
 const figures=[{id:"video",label:"Uno",sections:[0]}];
 const ideas=[{id:"concepto",title:"Idea",statement:"Tesis",evidence:[{sourceId:fixture.id,characterRange:[65,77]}]}];
 const view=bookReadings(fixture,sections,ideas,figures);
 const [first,third,other]=view.chapters;
 assert.deepEqual(view.chapters.map(c=>c.number),[1,3,0]);
 assert.deepEqual(packageBook(view).map(r=>r.section),[0,2]);
 assert.equal(chapterMap(view,third).counts.idea,1);
 assert.equal(chapterMap(view,third).counts.entidad,2);
 assert.equal(chapterMap(view,other).entries[0].mode,"externo");
 assert.deepEqual(chapterMap(view,first).entries[0].offset,[2,8]);
 const html=publicChapter(view,first);
 for(const c of view.chapters){
  const page=publicChapter(view,c);
  const inline=page.match(/<script>(.*?)<\/script>/)[1];
  const hash=createHash("sha256").update(inline).digest("base64");
  assert(page.includes("script-src 'self' 'sha256-"+hash+"'"));
  assert(page.includes("connect-src 'none'")&&!/<script[^>]+src="[^"]*audiencia-v/i.test(page));
 }
 assert(!/private-published-transcript|FRAGMENTO_RESERVADO|data:image/.test(html));
 assert(html.includes("&amp;video=video#infografia-capitulo"));
 assert(!publicChapter(view,third).includes("#infografia-capitulo"));
 assert.throws(()=>bookReadings(fixture,[["Uno",0,101]],ideas,figures),/fuera de la edición/);
 assert.throws(()=>bookReadings({...fixture,order:83},sections,ideas,figures),/Revisar posiciones/);
 const sample=sourceBooks.find(b=>b.order===83);
 const routes=[{section:0,url:"/la-telarana/lectura/libros/f83/1.html"}];
 const body=new Elem("tbody");
 table.mount({engine:{entries:()=>[{...sample,readings:routes}]},body,search:new Elem("input"),
  type:booksType,sort:new Elem("select"),count:new Elem("p")});
 const row=body.children[0];
 assert(row.children[1].children[0].children[1].children[0].children[0].children.some(c=>c.href===routes[0].url));
 assert(row.children[7].children.some(c=>c.href===routes[0].url));
}

const f91Analysis=booksBody.children.find(row=>row.children[0].children[0].textContent==="F91").children[7];
assert.equal(f91Analysis.children[0].href,"/la-telarana/lectura/f91-03/");
assert.equal(f91Analysis.children[0].target,"_blank","El lector se abre en una pestaña independiente");
assert.match(f91Analysis.children[0].attrs["aria-label"],/F91 .*capítulo 3/);
assert.equal(f91Analysis.children[0].rel,"noopener noreferrer");
for(const chapter of ["03","04","05","06"]){
 const folder="la-telarana/lectura/f91-"+chapter+"/";
 const args=chapter==="03"?[]:[chapter];
 const anchor=f91Analysis.children[chapter==="03"?0:Number(chapter)-2];
 assert.equal(anchor.href,"/"+folder);
 assert.equal(anchor.rel,"noopener noreferrer");
 const frame=fs.readFileSync(folder+"index.html","utf8");
 const code=fs.readFileSync(folder+"lector.js","utf8");
 const files=fs.readdirSync(folder).sort();
 assert.deepEqual(files,["capitulo.enc","index.html","lector.css","lector.js"],"Solo la interfaz y la edición cifrada de F91");
 const bundle=execFileSync(process.execPath,["scripts/pack_telarana_f91.mjs",...args],{encoding:"utf8",maxBuffer:8000000});
 const encoded=bundle.match(/<template id="ciphertext">([A-Za-z0-9+/]+=*)<\/template>/)?.[1];
 assert(encoded && Buffer.from(encoded,"base64").equals(fs.readFileSync(folder+"capitulo.enc")));
 assert(bundle.replace(encoded,"")===frame,"La única adición a la interfaz debe ser el paquete verificado");
 assert(frame.includes("connect-src 'none'")&&frame.includes("form-action 'none'"));
 assert(frame.includes('type="file"')&&frame.includes('type="password"'));
 assert(frame.includes('autocomplete="current-password"')&&frame.includes("Contraseña del capítulo"));
 assert(frame.includes('sandbox="allow-scripts')&&!frame.includes("allow-same-origin"));
 assert(!/drive\.google|docs\.google|<script[^>]+application\/json|file:\/\/|idealab-telarana:|fetch\(|XMLHttpRequest|sendBeacon/i.test(frame+code));
 assert(code.includes('crypto.subtle.digest("SHA-256"')&&code.includes('crypto.subtle.encrypt('));
 assert(code.includes("indexedDB.open(")&&code.includes("crypto.subtle.deriveKey("));
 const workflow=fs.readFileSync(".github/workflows/pages.yml","utf8");
 assert(workflow.includes("cp "+folder+"{lector.css,lector.js}"));
 assert(workflow.includes("node scripts/pack_telarana_f91.mjs"+(args.length?" "+chapter:"")+" > dist/"+folder+"index.html"));
}
assert.equal(f91Analysis.children[1].children[0].href,"https://drive.google.com/file/d/1d4-iBn64IwZZFbLKKEFvo30D2oDgp1YG/view");
assert(f91Analysis.children[1].textContent.includes("Copia privada del propietario"));
for(const row of booksBody.children.slice(0,-1)){
 assert.equal(row.children[7].children.length,1);
 assert(row.children[7].children[0].textContent.includes("no público por derechos de autor"));
}
for(const file of ["index.html","ideas/index.html"]){
 const htmlText=fs.readFileSync(root+file,"utf8");
 const revision=htmlText.match(/source-analysis-links\.js\?v=(lectura-f\d+|teilhard-108)/)?.[1];
 assert(revision && ["source-filter","source-catalog-public","source-infographics"].every(key=>htmlText.includes(key+".js?v="+revision)));
}
assert.equal(table.rowsFor(withBooks.entries(),"F84","todas","order-asc")[0].id,sapiens.id);
const bookDisclosure=booksBody.children.find(row=>row.children[0].children[0].textContent==="F84").children[1].children[0];
assert.equal(bookDisclosure.tagName,"details");
assert.equal(bookDisclosure.children[0].tagName,"summary");
assert.equal(bookDisclosure.children[1].children[0].children[1].textContent,"Auditado");
assert.equal(bookDisclosure.children[1].children[3].children[1].textContent,"Pendiente");
const f84row=booksBody.children.find(row=>row.children[0].children[0].textContent==="F84");
assert.equal(f84row.children[2].children[0].textContent,"14.29 % analizado");
assert(f84row.children[2].children.some(el=>el.textContent.includes("3 / 21 apartados auditados")&&el.textContent.includes("lectura histórica: 100 %")));
assert.equal(bookDisclosure.children[2].href,sapiens.sourceUrl);
assert.equal(table.rowsFor(withBooks.entries(),"Biblioteca de Montecristo","Libro","order-asc").length,9);
assert.equal(table.rowsFor(rows,"","","order-asc").length,catalog.length);
assert.equal(table.rowsFor(rows,"Frattini","todas","order-asc").some(s=>s.order===69),true);
assert(table.rowsFor(rows,"","Podcast / entrevista","order-asc").every(s=>s.type==="Podcast / entrevista"));
assert.equal(table.rowsFor(rows,"","todas","order-desc")[0].order,108);
const desc=table.rowsFor(rows,"","todas","percent-desc");
const visibleScore=s=>s.progress?.analysisCoverage??s.progress?.textCoverage??null;
assert(desc.filter(s=>visibleScore(s)!==null).every((s,i,arr)=>!i||visibleScore(arr[i-1])>=visibleScore(s)),"Porcentaje descendente");
assert(desc.slice(desc.filter(s=>visibleScore(s)!==null).length).every(s=>visibleScore(s)===null),"Sin medir al final");
const asc=table.rowsFor(rows,"","todas","percent-asc");
assert(asc.filter(s=>visibleScore(s)!==null).every((s,i,arr)=>!i||visibleScore(arr[i-1])<=visibleScore(s)),"Porcentaje ascendente");
const opts={engine:tracker,details:new Elem("details"),body:new Elem("tbody"),search:new Elem("input"),
 type:new Elem("select"),sort:new Elem("select"),count:new Elem("p")};
opts.type.value="todas";opts.sort.value="order-asc";
const ui=table.mount(opts);
assert.equal(opts.body.children.length,catalog.length);
assert(opts.count.textContent.includes(catalog.length+" de "+catalog.length+" entradas"));
for(const item of catalog.filter(s=>s.order>=98&&s.order<=108)){
 const code="F"+item.order;
 const matches=table.rowsFor(rows,code,"todas","order-asc");
 assert.equal(matches.length,1,code+" debe ser localizable por número");
 const row=opts.body.children.find(r=>r.children[0].children[0].textContent===code);
 assert.equal(row.children[5].children[0].href,item.sourceUrl);
 if(item.progressV2.strictAudit?.reviewedSegments===0){
  const labels=row.children[2].children.map(e=>e.textContent);
  assert(labels.includes("Transcripción guardada · análisis pendiente"),code);
  assert(labels.includes(item.progressV2.strictAudit.totalSegments+" segmentos"),code);
  assert(labels.includes("0 % analizado")&&!labels.includes("Pendiente de transcripción"),code);
  assert.equal(matches[0].available,false);
 }else if(item.progressV2.textCoverage===null&&item.percent===0){
  assert(row.children[2].children.some(e=>e.textContent==="Pendiente de transcripción"),code);
  assert.equal(matches[0].available,false);
 }
}
const f75Row=opts.body.children.find(row=>row.children[0].children[0].textContent==="F75");
assert(f75Row.children[2].children.some(element=>element.textContent==="100 % analizado"));
assert(f75Row.children[2].children.some(element=>element.textContent.includes("1362/1362 segmentos")));
assert(f75Row.children[2].children.some(element=>element.textContent.toLowerCase().includes("lectura del texto")),"Separar lectura y revisión de extracciones");
const first=opts.body.children[0];assert.equal(first.children.length,8);
const infographicRow=opts.body.children.find(row=>row.children[0].children[0].textContent==="F94");
assert.equal(infographicRow.children.length,8);
const infographicLink=infographicRow.children[6].children[0];
const pngLinks=context.window.IDEA_TELARANA_PUBLIC_PNG;
assert.equal(infographicLink.href,pngLinks["94"]);
assert.equal(context.window.IDEA_TELARANA_SOURCE_INFOGRAPHICS["94"],"/la-telarana/infografias/f94-obama-ia-y-democracia-a4.png");
assert.equal(infographicLink.textContent,"Ver infografía ↗");
assert.equal(infographicLink.target,"_blank");
assert.equal(infographicLink.rel,"noopener noreferrer");
assert.equal(infographicLink.attrs["aria-label"],"Ver infografía de F94");
assert.equal(context.window.ideaLabPublicInfographic("00"),null);
assert.equal(context.window.ideaLabPublicInfographic("constructor"),null);
assert.equal(context.window.ideaLabPublicInfographic("105?f=01"),null);
for(const [code,href] of Object.entries(context.window.IDEA_TELARANA_SOURCE_INFOGRAPHICS)){
 const row=[...opts.body.children,...booksBody.children].find(item=>item.children[0].children[0].textContent==="F"+code);
 assert(row,`F${code}: la infografía debe aparecer en una fila del catálogo`);
 const infographic=row.children[6].children[0];
 assert.equal(infographic.href,pngLinks[code]);
 assert.equal(fs.readFileSync("."+href).subarray(0,8).toString("hex"),"89504e470d0a1a0a");
 assert.equal(infographic.attrs["aria-label"],"Ver infografía de F"+code);
}
const f01Analysis=context.window.IdeaLabSourceAnalysis.cell({order:1,book:false});
assert.equal(f01Analysis.children[0].href,"/la-telarana/analisis-fuente/?f=01&v=pasajes-01167");
assert(f01Analysis.children[1].textContent.includes("Transcripción íntegra pública"));
const f01Row=opts.body.children.find(item=>item.children[0].children[0].textContent==="F01");
assert.equal(f01Row.children[7].children[0].href,f01Analysis.children[0].href);
for(const code of ["02","03","04","05"]){
 const row=opts.body.children.find(item=>item.children[0].children[0].textContent==="F"+code);
 const map=JSON.parse(fs.readFileSync("la-telarana/analisis-fuente/f"+code+"-analysis-map.json","utf8"));
 assert.equal(row.children[7].children[0].href,"/la-telarana/analisis-fuente/?f="+code+"&v="+(map.passageAudit?"pasajes-f"+code:"evidencia"));
}
 for(const item of catalog.filter(s=>s.order>=98&&s.order<=108&&s.progressV2.textCoverage===100)){
  const order=String(item.order);
  const row=opts.body.children.find(e=>e.children[0].children[0].textContent==="F"+order);
  assert.equal(row.children[7].children[0].href,"/la-telarana/analisis-fuente/?f="+order+"&v="+(order==="108"?"teilhard-108":"lectura-f"+order));
  assert.equal(row.children[6].children[0].href,pngLinks[order]);
 }
for(const code of [95,96,97]){
 const row=opts.body.children.find(item=>item.children[0].children[0].textContent==="F"+code);
 const analysis=row.children[7];
 assert.equal(analysis.children[0].href,"/la-telarana/analisis-fuente/?f="+String(code).padStart(2,"0")+"&v=publica-20261215");
 assert.equal(analysis.children[0].textContent,"Ver análisis visual ↗");
 assert(analysis.children[1].textContent.includes("Transcripción íntegra pública con extracciones señaladas"));
}
assert(directory.includes('<th scope="col">Infografía</th>'));
const helper=context.window.IdeaLabSourceFilters;
// Fuentes conserva el enlace a cada infografía y la alternativa local.
for(const [code,url] of Object.entries(pngLinks)){
 assert.equal(helper.infographicCell(Number(code)).children[0].href,url,"PNG de F"+code);
}
const resolvePng=context.window.ideaLabPublicInfographic;
const originalPath=context.window.IDEA_TELARANA_SOURCE_INFOGRAPHICS["94"];
context.window.ideaLabPublicInfographic=undefined;
assert.equal(helper.infographicCell(94).children[0].href,originalPath);
context.window.ideaLabPublicInfographic=resolvePng;
const versioned = originalPath + "?v=0123456789abcdef";
context.window.IDEA_TELARANA_SOURCE_INFOGRAPHICS["94"]=versioned;
assert.equal(helper.infographicPath(94),versioned);
assert.equal(helper.infographicCell(94).children[0].href,pngLinks["94"]);
delete context.window.IDEA_TELARANA_SOURCE_INFOGRAPHICS["94"];
assert.equal(helper.infographicPath(94),null);
for(const invalid of [versioned + "&redir=otro",originalPath + "?v=0", "https://example.org/f94.png","/la-telarana/infografias/f93-incorrecta.png","/la-telarana/infografias/f94-../a.png"]){
 context.window.IDEA_TELARANA_SOURCE_INFOGRAPHICS["94"]=invalid;
 assert.equal(helper.infographicPath(94),null);
}
context.window.IDEA_TELARANA_SOURCE_INFOGRAPHICS["94"]=originalPath;
assert.equal(first.children[0].children[0].textContent,"F01");
const f01=rows.find(s=>s.order===1);
assert.equal(f01.progress.textCoverage,100,"El despliegue no puede perder la auditoría F01");
assert.equal(f01.progress.strictAudit.reviewedSegments,4146);
assert.equal(f01.progress.strictAudit.complete,false);
assert(first.children[2].children.some(x=>x.textContent==="100 % analizado"),"F01 muestra cobertura textual medida");
assert(first.children[2].children.some(x=>x.textContent.includes("audio y revisión pendientes")),"F01 no presenta cierre integral falso");
assert.equal(rows.find(s=>s.order===2).progress.anchorRecovery.anchoredRecords,14);
const f69=opts.body.children.find(x=>x.children[0].children[0].textContent==="F69");
assert(f69.children[1].children[1].textContent.includes("Vaquero Podcast"),"Creador visible en columna");
assert(f69.children[1].children[2].textContent.includes("Eric Frattini"),"Interviniente en tabla");
const link=f69.children[5].children[0];
assert.equal(link.href,catalog.find(s=>s.order===69).sourceUrl);
assert.equal(link.target,"_blank");assert.equal(link.rel,"noopener noreferrer");
const f48=opts.body.children.find(x=>x.children[0].children[0].textContent==="F48");
assert(f48.children[5].children[0].textContent.includes("Sin URL pública"));
assert.equal(f48.children[2].children[0].textContent,"100 % de texto del PDF revisado");
const f49=opts.body.children.find(x=>x.children[0].children[0].textContent==="F49");
assert.equal(f49.children[2].children[0].textContent,"100 % analizado");
assert(f49.children[1].children[1].textContent.startsWith("Documento · conversación"));
assert(f49.children[5].children[0].textContent.includes("Sin URL pública"));
const f36=opts.body.children.find(x=>x.children[0].children[0].textContent==="F36");
assert(f36.children[2].children.some(x=>/Heredado de F04/.test(x.textContent)));
opts.search.value="Eric Frattini";opts.search.emit("input");
assert(opts.body.children.length>=6);
opts.search.value="";opts.type.value="Documento PDF";opts.type.emit("change");
assert(opts.body.children.length>=2);
opts.type.value="todas";opts.sort.value="percent-desc";opts.sort.emit("change");
assert.equal(opts.body.children[0].children[2].children[0].textContent,visibleScore(desc[0])+" % analizado");
const f03=opts.body.children.find(x=>x.children[0].children[0].textContent==="F03");
assert.equal(f03.children[2].children[0].textContent,"100 % analizado","F03 debe mostrar su cobertura real");
assert.equal(rows.find(s=>s.order===3).progress.strictAudit.reviewedSegments,3224);
const unknownOpts={...opts,engine:dynamic,body:new Elem("tbody"),details:new Elem("details"),search:new Elem("input"),type:new Elem("select"),sort:new Elem("select"),count:new Elem("p")};
unknownOpts.type.value="todas";unknownOpts.sort.value="order-asc";
table.mount(unknownOpts);
assert.equal(unknownOpts.body.children[0].children[2].children[0].textContent,"Sin medir");
assert(directory.includes('<th scope="col">% analizado</th>'));
assert(directory.includes('<th scope="col">Entidades</th>'));
const entityNodes=["Álvaro","Carmen","Elvira","Joaquín"].map((name,i)=>({id:"test-entity-"+i,name}));
const ownSource={id:"test-episode",name:"El propio episodio",kind:"Fuente",source:catalog[3].sourceUrl};
const testNodes=[ownSource,...entityNodes];
tracker.register("f4","Fuente 04",{nodes:testNodes,edges:[]},[],[],testNodes,[]);
const entityLists=tracker.entries();
assert.deepEqual(Array.from(entityLists.find(s=>s.order===4).entities),entityNodes.map(n=>n.name));
assert.deepEqual(Array.from(entityLists.find(s=>s.order===36).entities),entityNodes.map(n=>n.name));
opts.type.value="todas";opts.sort.value="order-asc";opts.search.value="joaquin";opts.search.emit("input");
const entityRow=opts.body.children.find(row=>row.children[0].children[0].textContent==="F04");
assert(entityRow,"La búsqueda debe encontrar incluso una entidad de la lista desplegable");
const entityButton=entityRow.children[3].children[0];
assert.equal(entityButton.textContent,"4");
assert.equal(entityButton.attrs["aria-expanded"],"false");
entityButton.emit("click");
assert.equal(entityButton.attrs["aria-expanded"],"true");
const list=entityRow.sibling.children[0].children[1];
assert.deepEqual(list.children.map(row=>row.children[0].textContent),["Álvaro","Carmen","Elvira","Joaquín"]);
assert.equal(list.children[3].children[0].href,"../?fuente=F04&buscar=Joaqu%C3%ADn");
assert.equal(entityRow.children[1].children.at(-1).textContent,"Entidad · Joaquín");
opts.search.value="zzz-no-entity-zz";opts.search.emit("input");
assert.equal(opts.body.children[0].children[0].colSpan,8);
const htmlScripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(x=>x[1]).filter(x=>x.includes("var DEMO="));
assert.equal(htmlScripts.length,1);
new vm.Script(htmlScripts[0],{filename:"la-telarana/index.html"});
for(const token of [
 'id="sources-directory"','id="sources-dir-body"','id="sources-dir-search"',
 'id="sources-dir-type"','id="sources-dir-sort"','id="sources-dir-count"',
 'source-directory.js?v=','IdeaLabSourceDirectory.mount','source-filter.js?v=',
 '<th scope="col">Ideas</th>','<th scope="col">Entidades</th>','id="palantir-originals"'
])assert(directory.includes(token),"Falta integración de "+token);
assert(!directory.includes('id="graph-panel"')&&!directory.includes('id="search-results"'));
for(const graph of [html,fs.readFileSync(root+"ideas/index.html","utf8")]){
 for(const id of ["header-sources","sources-directory-toggle"]){
  const pos=graph.indexOf('id="'+id+'" href="/la-telarana/fuentes/"');
  assert(pos>0 && pos<graph.indexOf('id="graph-panel"'));
 }
 assert(!graph.includes('id="sources-directory"')&&!graph.includes('id="sources-dir-body"'));
}
for(const token of ['source-catalog-public.js?v=','source-filter.js?v=','flex-wrap:nowrap!important',
 'source-filter-percent','source-filter-link','scrollbar-width:thin'])assert(html.includes(token));
assert(fs.readFileSync(root+"analisis-fuente/index.html","utf8").includes('class="back" href="../fuentes/"'));
assert.equal(table.rowsFor([{...f01,ideas:["Los límites de la prueba"]}],"limites","todas","order-asc").length,1);
assert.deepEqual(Array.from(table.rowsFor(rows,"F10","todas","order-asc"),s=>s.order),[10]);

console.log("OK: "+catalog.length+" fuentes, "+catalog.filter(s=>s.sourceUrl).length+" URLs públicas, 3 duplicados trazados, porcentajes, participantes, tabla y toolbar de una fila.");

const f76Module="fuente-76-mario-opazo.js";
assert(html.includes(f76Module)&&html.includes('"key":"IDEA_TELARANA_F76_REVIEW"'));
vm.runInNewContext(fs.readFileSync(root+f76Module,"utf8"),context,{timeout:7000});
const f76Graph=context.window.IDEA_TELARANA_F76_REVIEW;
assert.equal(f76Graph.metadata.url,"https://www.youtube.com/watch?v=7fRs9ufDbE8");
assert.equal(f76Graph.metadata.strictAudit.reviewedSegments,802);
assert.equal(f76Graph.metadata.strictAudit.totalSegments,802);
assert.equal(catalog.find(x=>x.order===76).progressV2.textCoverage,100);
assert(f76Graph.edges.every(e=>f76Graph.nodes.some(n=>n.id===e.a)&&f76Graph.nodes.some(n=>n.id===e.b)));

const f77Module="fuente-77-frattini-sabat.js";
assert(html.includes(f77Module)&&html.includes('"key":"IDEA_TELARANA_F77_REVIEW"'));
vm.runInNewContext(fs.readFileSync(root+f77Module,"utf8"),context,{timeout:7000});
const f77Graph=context.window.IDEA_TELARANA_F77_REVIEW;
assert.equal(f77Graph.metadata.url,"https://www.youtube.com/watch?v=H44aL6VVKXk");
tracker.register("f77","Fuente 77",f77Graph,[],[],f77Graph.nodes,f77Graph.edges);
const f77=tracker.entries().find(row=>row.order===77);
assert.equal(f77.progress.textCoverage,100);
assert.equal(f77.progress.strictAudit.reviewedSegments,865);
assert.equal(f77.progress.strictAudit.totalSegments,865);
assert.equal(f77.progress.strictAudit.complete,false);
assert.equal(f77.progress.audioVerified,false);
assert(f77.entities.includes("Eric Frattini")&&f77.entities.includes("Uri Sabat"));
assert(f77Graph.edges.every(e=>f77Graph.nodes.some(n=>n.id===e.a)&&f77Graph.nodes.some(n=>n.id===e.b)));

const f94=catalog.find(s=>s.order===94);
assert(f94&&f94.sourceUrl==='https://www.youtube.com/watch?v=yIUOejRifIQ'&&f94.participants.includes('Barack Obama')&&f94.percent===100&&f94.progressV2.textCoverage===100);
