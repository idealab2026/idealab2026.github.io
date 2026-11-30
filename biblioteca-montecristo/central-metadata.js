(function(root){
 "use strict";
 const BASE="/idealab-data/v1/biblioteca/catalog-metadata/";
 const SOURCE="https://idealab2026.github.io/biblioteca-montecristo/catalogo.json";
 const MAX=200000;
 function project(source){
  if(!source||source.version!==2||source.kind!=="idealab-montecristo"||!Array.isArray(source.books))throw Error("Catálogo inválido");
  return {schema:"idealab.biblioteca.metadata.v1",books:source.books.map(b=>({
   slug:b.slug,title:b.title,author:b.author,topic:b.topic,chapters:b.chapters.map(c=>({
    id:c.id,number:c.number,title:c.title,date:c.date,duration:c.duration,url:c.url
   }))
  }))};
 }
 async function bytes(url,fetcher){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),4000);
  try{
   const response=await fetcher(url,{cache:"no-store",signal:controller.signal});
   if(!response.ok)throw Error("Fuente no disponible");
   const length=response.headers?.get("content-length");
   if(length&&Number(length)>MAX)throw Error("Datos demasiado grandes");
   const raw=await response.arrayBuffer();
   if(raw.byteLength>MAX)throw Error("Datos demasiado grandes");
   return raw;
  }finally{clearTimeout(timer)}
 }
 async function select(source,fetcher,subtle){
  try{
   const expected=project(source);
   const text=raw=>new TextDecoder("utf-8",{fatal:true}).decode(raw);
   const m=JSON.parse(text(await bytes(BASE+"manifest.json",fetcher)));
   if(m?.schema!=="idealab.dataset.snapshot.v1"||m.dataset_id!=="biblioteca.catalog.metadata"||
      m.owner_project!=="Biblioteca de Montecristo"||m.canonical_source!==SOURCE||
      m.source_schema!=="idealab.biblioteca.metadata.v1"||m.quality!=="metadata_only_without_descriptions"||
      !/^[a-f0-9]{64}$/.test(m.sha256||"")||m.snapshot!==`snapshots/${m.sha256}.json`||
      m.records!==expected.books.length+expected.books.reduce((n,b)=>n+b.chapters.length,0)||!subtle)throw Error("Manifiesto inválido");
   const raw=await bytes(BASE+m.snapshot,fetcher);
   const hash=[...new Uint8Array(await subtle.digest("SHA-256",raw))].map(b=>b.toString(16).padStart(2,"0")).join("");
   if(hash!==m.sha256)throw Error("Huella incorrecta");
   const copy=JSON.parse(text(raw));
   if(JSON.stringify(copy)!==JSON.stringify(expected))throw Error("Catálogos distintos");
   const books=source.books.map((b,i)=>({...b,...copy.books[i],
    chapters:b.chapters.map((c,k)=>({...c,...copy.books[i].chapters[k]}))}));
   return {catalog:{...source,books},origin:"central_verified"};
  }catch(_error){return {catalog:source,origin:"producer_fallback"}}
 }
 const api={project,select};
 if(typeof module!=="undefined"&&module.exports)module.exports=api;
 else root.IdeaLabLibraryMetadata=api;
})(typeof window!=="undefined"?window:globalThis);
