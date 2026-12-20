/* Consulta de instantáneas públicas en el navegador. No ejecuta consultas en servidor. */
(function(root){
 "use strict";
 const BASE="/idealab-data/v1/";
 const SETS=[
  {id:"midas.algorithms.coverage",name:"MIDAS · cobertura de algoritmos",path:"midas/coverage/",kind:"midas"},
  {id:"midas.research.candidates",name:"MIDAS · propuestas de investigación",path:"midas/candidates/",kind:"candidates"},
  {id:"telarana.sources.public",name:"La Telaraña · fuentes públicas",path:"telarana/sources/",kind:"telarana"},
  {id:"spain.population.public",name:"España en Datos · población",path:"spain/population/",kind:"spain"},
  {id:"spain.prices.base2021.public",name:"España en Datos · IPC histórico",path:"spain/prices-base2021/",kind:"spain"},
  {id:"spain.public-finance.2024",name:"España en Datos · finanzas públicas",path:"spain/public-finance-2024/",kind:"finance"},
  {id:"spain.labour.epa.annual",name:"España en Datos · tasas laborales EPA",path:"spain/labour-epa/",kind:"spain"},
  {id:"spain.wages.epa2024.capture",name:"España en Datos · salarios EPA",path:"spain/wages-epa2024/",kind:"spain"},
  {id:"spain.minimum-wage.smi.annual",name:"España en Datos · salario mínimo",path:"spain/minimum-wage-smi/",kind:"smi"},
  {id:"biblioteca.infographics.index",name:"Biblioteca · índice de infografías",path:"biblioteca/infographics/",kind:"images"},
  {id:"biblioteca.catalog.metadata",name:"Biblioteca · libros y vídeos",path:"biblioteca/catalog-metadata/",kind:"books"},
  {id:"history.timeline.dates",name:"Línea de la Historia · fechas",path:"history/timeline-dates/",kind:"timeline"}
 ];
 const MAX=3_000_000,HEX=/^[a-f0-9]{64}$/;
 const norm=v=>String(v??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("es");
 const row=(id,name,detail)=>({id:String(id??""),name:String(name??""),detail:String(detail??"")});
 function rows(kind,doc){
  switch(kind){
   case "midas":return doc.entries.map(x=>row(x.slot,x.name,x.group+" · "+(x.record_status==="not_migrated"?"sin migración acreditada":x.record_status)));
   case "candidates":return doc.candidates.map(x=>row(x.id,x.name,"Investigación · "+x.status));
   case "telarana":return doc.map(x=>row("F"+String(x.order).padStart(2,"0"),x.title,x.type));
   case "spain":return doc.records.map(x=>row(x.year,x.indicator_name,x.value+" "+x.unit+" · "+x.status));
   case "smi":return doc.records.map(x=>row(x.year,x.indicator_name,x.value+" "+x.unit+(x.indicator_id==="smi_anual_14_pagas_Total"?" · referencia anualizada (14 pagas)":"")+" · "+x.notes));
   case "finance":return [
    ...doc.hechos.map(x=>row(x.indicador_id,x.indicador,x.valor+" "+x.unidad+" · "+x.estado_dato+" · "+x.vintage)),
    ...doc.fuentes.map(x=>row(x.source_id,x.titulo,"Fuente · "+x.organismo)),
    ...doc.figuras.map(x=>row(x.grupo_sec,x.figura,x.valor_mill_eur+" millones de euros · no sumable · "+x.vintage))
   ];
   case "timeline":return doc.items.map(x=>row(x.id,"Fecha",x.y));
   case "images":{
    const a=[];
    for(const [book,b] of Object.entries(doc.books)){
     if(b.book)a.push(row(book,"Libro",b.book));
     for(const [id,path] of Object.entries(b.chapters||{}))a.push(row(id,book,path));
     for(const v of b.volumes||[])a.push(row(v.id,book,v.image));
    }
    return a;
   }
   case "books":{
    const a=[];
    for(const b of doc.books){
     a.push(row(b.slug,b.title,"Libro · "+b.author));
     for(const c of b.chapters)a.push(row(c.id,c.title,"Vídeo · "+b.title));
    }
    return a;
   }
   default:throw Error("Conjunto no admitido");
  }
 }
 async function getBytes(url,fetcher){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);
  try{
   const response=await fetcher(url,{cache:"no-store",signal:controller.signal});
   if(!response.ok)throw Error("No se pudo descargar el conjunto.");
   const length=response.headers?.get("content-length");
   if(length&&Number(length)>MAX)throw Error("El conjunto supera el tamaño admitido.");
   const data=await response.arrayBuffer();
   if(data.byteLength>MAX)throw Error("El conjunto supera el tamaño admitido.");
   return data;
  }finally{clearTimeout(timer)}
 }
 async function load(set,fetcher,subtle){
  if(!SETS.includes(set)||!subtle)throw Error("La verificación no está disponible en este navegador.");
  const parse=raw=>JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(raw));
  const manifest=parse(await getBytes(BASE+set.path+"manifest.json",fetcher));
  const sha=manifest.sha256;
  if(manifest.schema!=="idealab.dataset.snapshot.v1"||manifest.dataset_id!==set.id||
     !HEX.test(sha||"")||manifest.snapshot!==`snapshots/${sha}.json`||
     !Number.isInteger(manifest.records)||manifest.records<0)throw Error("El manifiesto no es válido.");
  const raw=await getBytes(BASE+set.path+manifest.snapshot,fetcher);
  const actual=[...new Uint8Array(await subtle.digest("SHA-256",raw))].map(x=>x.toString(16).padStart(2,"0")).join("");
  if(actual!==sha)throw Error("La huella de la instantánea no coincide.");
  const doc=parse(raw);
  if(set.kind==="smi"&&(!doc.provenance||typeof doc.provenance.temporal_note!=="string"||typeof doc.provenance.legal_review!=="string"||typeof doc.provenance.projection_note!=="string"))throw Error("Falta el contexto de la captura.");
  const result=rows(set.kind,doc);
  if(result.length!==manifest.records)throw Error("El número de registros no coincide.");
  return {rows:result,manifest,context:set.kind==="smi"?doc.provenance:null};
 }
 function filter(items,query){const q=norm(query).trim();return q?items.filter(x=>norm([x.id,x.name,x.detail].join(" ")).includes(q)):items;}
 function init(document,fetcher,subtle){
  const container=document.getElementById("data-explorer");
  if(!container)return;
  const select=container.querySelector("#dataset-select"),search=container.querySelector("#dataset-search");
  const message=container.querySelector("#dataset-message"),tbody=container.querySelector("tbody");
  const prev=container.querySelector("#dataset-prev"),next=container.querySelector("#dataset-next"),retry=container.querySelector("#dataset-retry");
  const page=container.querySelector("#dataset-page"),manifestLink=container.querySelector("#dataset-manifest"),context=container.querySelector("#dataset-context");
  let data=[],index=0,request=0,loaded=false;
  for(const [i,set] of SETS.entries()){const option=document.createElement("option");option.value=String(i);option.textContent=set.name;select.append(option)}
  function render(){
   const matches=filter(data,search.value),pages=Math.max(1,Math.ceil(matches.length/20));
   index=Math.min(index,pages-1);
   tbody.replaceChildren();
   for(const item of matches.slice(index*20,index*20+20)){
    const tr=document.createElement("tr");
    for(const [i,value] of [item.id,item.name,item.detail].entries()){const td=document.createElement("td");td.textContent=value;td.dataset.label=["Identificador","Registro","Detalle"][i];tr.append(td)}
    tbody.append(tr);
   }
   prev.disabled=!loaded||index===0;next.disabled=!loaded||index>=pages-1;
   page.textContent=loaded?`Página ${index+1} de ${pages} · ${matches.length} ${matches.length===1?"registro":"registros"}`:"";
   if(loaded)message.textContent=matches.length?"Instantánea contrastada con su huella.":"No hay resultados; prueba otro término.";
  }
  async function change(){
   const n=++request,set=SETS[Number(select.value)];loaded=false;data=[];index=0;retry.disabled=true;render();
   message.textContent="Cargando y verificando la instantánea…";
   manifestLink.href=BASE+set.path+"manifest.json";
   context.replaceChildren();context.hidden=true;
   try{const result=await load(set,fetcher,subtle);if(n!==request)return;data=result.rows;loaded=true;
    if(result.context){
     for(const value of [result.context.temporal_note,result.context.legal_review,result.context.projection_note]){const p=document.createElement("p");p.textContent=value;context.append(p)}
     const p=document.createElement("p");p.append("Fuentes: ");
     for(const [label,url] of [["Ministerio de Trabajo y Economía Social","https://www.mites.gob.es/es/extras/avisolegal.htm"],["Agencia Estatal Boletín Oficial del Estado","https://www.boe.es/informacion/aviso_legal/"]]){const a=document.createElement("a");a.href=url;a.textContent=label;p.append(a,document.createTextNode(" · "))}context.append(p);context.hidden=false;
    }render()}
   catch(_error){if(n!==request)return;message.textContent="No se pudo verificar este conjunto. Vuelve a intentarlo o abre su manifiesto.";renderError()}
   finally{if(n===request)retry.disabled=false}
  }
  function renderError(){tbody.replaceChildren();prev.disabled=true;next.disabled=true;page.textContent=""}
  select.addEventListener("change",change);
  retry.addEventListener("click",change);
  search.addEventListener("input",()=>{index=0;render()});
  prev.addEventListener("click",()=>{index--;render()});
  next.addEventListener("click",()=>{index++;render()});
  change();
 }
 const api={SETS,rows,filter,load,init};
 if(typeof module!=="undefined"&&module.exports)module.exports=api;
 else init(document,root.fetch.bind(root),root.crypto?.subtle);
})(typeof window!=="undefined"?window:globalThis);
