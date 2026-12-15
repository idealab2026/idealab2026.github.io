/* Proyección 2D del módulo que consume el grafo general. Sin relaciones inferidas. */
(() => {
 "use strict";
 const {nodes,edges,sources,root}=window.IDEA_TELARANA_PALANTIR;
 const $=id=>document.getElementById(id);
 const ids=new Map(nodes.map(n=>[n.id,n]));
 const mobile=matchMedia("(max-width:680px)");
 const color={centro:"var(--teal)",persona:"var(--blue)",capital:"var(--teal)",empresa:"var(--teal)",publico:"var(--gold)"};
 const es="cv26-defensa",uk="pltr-mod",nato="f21-nato",pl="pltr-mon",fr="f26-dgsi",ncia="pltr-ncia";
 const emphasis=[es,uk,nato];
 const layout={
  panorama:[[pl,585,74],[es,786,130],[uk,853,325],[nato,795,514],[fr,590,628],
   ["pltr-airbus",370,618],["pltr-microsoft",185,520],["f20-inqtel",222,358],["vf150-cia",77,259],
   ["on-blackrock",185,143],["on-peter-thiel",359,70],[ "on-alex-karp",370,212],["ce26-cifas",955,50],[ncia,924,640]],
  publico:[[es,360,104],["ce26-cifas",127,107],[uk,720,122],[nato,802,345],[ncia,861,511],["pltr-athea",745,640],
   [pl,501,610],[fr,260,528],["pltr-blka",167,310]],
  empresa:[["on-peter-thiel",366,71],["on-alex-karp",637,69],["pltr-cohen",824,150],["pltr-lonsdale",915,277],
   ["pltr-gettings",890,413],["pltr-sankar",768,557],["pltr-glazer",573,637],["pltr-taylor",355,619],
   ["on-blackrock",155,526],["f75-vanguard",115,384],["f20-inqtel",216,249],["vf150-cia",91,129],
   ["pltr-airbus",365,404],["pltr-microsoft",505,161]]
 };
 const compact={
  panorama:[[es,410,97],[uk,475,241],[nato,423,395],[fr,275,494],["pltr-airbus",97,403],["on-alex-karp",90,241],["on-peter-thiel",146,93]],
  publico:[[es,250,51],["ce26-cifas",77,58],[uk,430,121],[nato,482,263],[ncia,462,408],["pltr-athea",396,513],[pl,194,485],[fr,104,371],["pltr-blka",103,208]],
  empresa:[["on-peter-thiel",118,59],["on-alex-karp",289,39],["pltr-cohen",451,74],["pltr-sankar",467,163],
   ["pltr-gettings",451,257],["pltr-lonsdale",457,354],["pltr-glazer",418,449],["pltr-taylor",269,520],
   ["on-blackrock",102,473],["f75-vanguard",86,378],["f20-inqtel",79,273],["vf150-cia",63,163],["pltr-airbus",203,169],["pltr-microsoft",273,385]]
 };
 const info={
  [es]:["España · Defensa","10 oct 2023","16.540.000 €","sin impuestos","El EMAD adjudicó a Palantir Technologies Spain, S.L. la solución para el SIFAS por tres años. Una oferta en un procedimiento negociado sin publicidad.","sifas"],
  [uk]:["Reino Unido","30 dic 2025","240.600.000 £","sin IVA","Defensa firmó con Palantir Technologies UK, Ltd. la continuidad de licencias y soporte. Adjudicación directa del 1 de abril de 2026 al 31 de marzo de 2029.","mod"],
  [nato]:["OTAN · Maven","25 mar 2025","Precio sin publicar","en la nota de la NCIA","La agencia de la OTAN cerró con Palantir Technologies Inc. la adquisición de Maven Smart System NATO para el Mando Aliado de Operaciones. Lo anunció el 14 de abril.","maven"],
  [pl]:["Polonia","27 nov 2026","Importe sin precisar","en el comunicado",null,"polonia"],
  [fr]:["Francia · DGSI","15 dic 2025","Tres años","renovación anunciada",null,"dgsi"]
 };
 const level={hecho:["Hecho documentado",""],indicio:["Indicio","ind"],hipotesis:["Hipótesis","hyp"]};
 let mode="panorama",chosen=root;
 function el(tag,txt,cls){
  const n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;return n;
 }
 function svg(parent,tag,attrs,txt){
  const n=document.createElementNS("http://www.w3.org/2000/svg",tag);
  Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));if(txt)n.textContent=txt;parent.append(n);return n;
 }
 function anchor(href,txt,cls="ref",external=false){
  const a=el("a",null,cls);a.href=href;
  if(external){a.target="_blank";a.rel="noopener noreferrer"}
  a.append(el("span",txt),el("span","↗"));return a;
 }
 function btn(title,action,cls){const n=el("button",title,cls);n.onclick=action;return n}
 function status(k){return el("span",level[k][0],"status "+level[k][1])}
 function source(k){const d=sources[k],a=anchor(d.url,d.label,"ref",true);a.dataset.original=k;a.title=d.note;return a}
 function renderMap(animate=true){
  const map=$("map");map.replaceChildren();
  const small=mobile.matches,cx=small?280:520,cy=small?275:354;
  map.setAttribute("viewBox",small?"0 0 560 575":"0 0 1040 720");
  for(const r of small?[121,217]:[153,274,396])svg(map,"circle",{cx,cy,r,class:"guide","stroke-dasharray":r===396?"4 9":"none"});
  const coords=new Map([[root,[cx,cy]],...(small?compact:layout)[mode].map(([id,x,y])=>[id,[x,y]])]);
  const delay=id=>Math.max(0,[...coords.keys()].indexOf(id))*.105;
  for(const e of edges){
   if(!coords.has(e.a)||!coords.has(e.b))continue;
   const [x,y]=coords.get(e.a),[tx,ty]=coords.get(e.b);
   const v=svg(map,"g",{"data-b":e.b,"data-a":e.a,style:"--tone:"+color[ids.get(e.b).group]+";transform-origin:"+x+"px "+y+"px;--delay:"+Math.max(0,delay(e.b)-.12)+"s",class:animate?"reveal":""});
   const d="M"+x+" "+y+" L"+tx+" "+ty;
   svg(v,"path",{d,class:"edge "+e.confidence});
   svg(v,"path",{d,class:"hit"}).onclick=()=>pick(e.b,true);
  }
  for(const [id,[x,y]] of coords){
   const n=ids.get(id),home=id===root,big=emphasis.includes(id);
   const item=svg(map,"g",{transform:"translate("+x+" "+y+")",tabindex:0,role:"button","aria-label":n.name,"data-id":id,
    class:"mark"+(home?" central":big?" important":""),style:"--tone:"+color[n.group]});
   const g=svg(item,"g",{class:animate?"reveal":"",style:"--delay:"+delay(id)+"s"});
   const r=home?(small?73:91):big?29:19;
   svg(g,"circle",{r,class:"orbit"});svg(g,"circle",{r:home?r-11:big?16:10,class:"pin"});
   if(home){
    svg(g,"text",{y:small?0:-1,style:small?"font-size:27px":""},"Palantir");
    svg(g,"text",{y:24,class:"hint"},"Technologies");
   }else svg(g,"text",{y:r+24,style:small?"font-size:20px":""},n.label);
   item.onclick=()=>pick(id,true);
   item.onkeydown=ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();pick(id,true)}};
  }
  highlight();
 }
 function highlight(){
  const near=new Set([root,chosen]);
  document.querySelectorAll("[data-b]").forEach(v=>{
   const hot=chosen!==root&&[v.dataset.a,v.dataset.b].includes(chosen);
   if(hot){near.add(v.dataset.a);near.add(v.dataset.b)}
   const line=v.querySelector(".edge");line.classList.toggle("hot",hot);line.classList.toggle("faint",!hot&&chosen!==root);
  });
  document.querySelectorAll(".mark").forEach(g=>{
   const on=g.dataset.id===chosen;g.classList.toggle("selected",on);g.setAttribute("aria-pressed",on);
   g.classList.toggle("faint",chosen!==root&&!near.has(g.dataset.id));
  });
 }
 function showLevels(sheet){
  const group=el("div",null,"evid"),copy=el("p"),ref=el("div");
  const items=[
   ["hecho","El BOE identifica a Palantir Technologies Spain, S.L. y fija la oferta en 16.540.000 €. Véanse los apartados 10, 12 y 13.","boe23"],
   ["indicio","Infodefensa informó de una prórroga en noviembre de 2026. Falta el acto administrativo que confirme su alcance, duración y precio.","prensa"],
   ["hipotesis","¿Las renovaciones elevan el coste de cambiar de proveedor? Para demostrarlo hacen falta costes de migración, plazos y pruebas de sustitución.","fr"]
  ];
  items.forEach(([k,desc,doc])=>{
   const b=btn(k==="hecho"?"Hecho":level[k][0],()=>{
    for(const child of group.children)child.setAttribute("aria-pressed",child===b);
    copy.textContent=desc;ref.replaceChildren(source(doc));
   },"status "+level[k][1]);b.dataset.level=k;group.append(b);
  });
  group.firstChild.click();sheet.append(group,copy,ref);
 }
 function pick(id,scroll=false){
  if(!ids.has(id))id=root;
  chosen=id;highlight();
  const panel=$("panel"),sheet=el("div",null,"sheet");
  panel.replaceChildren(sheet);panel.scrollTop=0;
  if(id===root){
   sheet.append(el("div","Estudio documental · 15 dic 2026","small"),el("h2","¿Qué compró cada institución?"),
    el("p","El mapa reúne contratos, alianzas y accionistas. Selecciona una conexión para ver qué acredita cada documento."));
   for(const [key,name,detail] of [[es,"España","SIFAS"],[uk,"Reino Unido","Licencias"],[nato,"OTAN","Maven"]]){
    const b=btn("",()=>choose(key),"jump");b.append(el("span",name),el("span",detail+" →"));sheet.append(b);
   }
   sheet.append(anchor("#analisis","Leer el análisis"),anchor("#fuentes","Ver las "+Object.keys(sources).length+" referencias"));
   sheet.append(el("p","Las líneas muestran relaciones de distinta naturaleza. El nombre del país abre la ficha del organismo y su contraparte.","note"));
  }else{
   const n=ids.get(id),e=edges.find(e=>e.b===id),data=info[id],h=el("div",null,"head");
   h.append(btn("← Volver",()=>pick(root),"back"),status(e.confidence==="indicio"?"indicio":"hecho"));sheet.append(h,el("h2",data?data[0]:n.name));
   if(data){
    const stat=el("div",null,"stat");stat.append(el("b",data[2]),el("span",data[3]));
    sheet.append(el("div",data[1],"stamp"),stat,el("p",data[4]||e.note));
   }else sheet.append(el("p",e.type,"small"),el("p",e.note));
   if(id===es){
    const d=el("details");d.append(el("summary","Prueba previa · 256.200 €"),el("p","El 18 nov 2022 Defensa adjudicó a la misma empresa una prueba de seis meses por 256.200 € sin impuestos. El contrato de 2023 es independiente."),source("boe22"),source("pc22"));sheet.append(d);
    showLevels(sheet);
   }
   for(const doc of e.documents.filter(k=>id!==es||!["boe23","boe22","pc22"].includes(k)))sheet.append(source(doc));
   if(data)sheet.append(anchor("../../linea-historia/?evento=study-f75-palantir-"+data[5],"Ver en la Línea de la Historia"));
   sheet.append(anchor("../?estudio=palantir&entidad="+encodeURIComponent(id),"Ver entidad en el orbe 3D"));
  }
  if(scroll&&matchMedia("(max-width:980px)").matches)panel.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
 }
 function change(filter){
  mode=filter;document.querySelectorAll("[data-filter]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.filter===mode));
  renderMap();pick(root);
 }
 function choose(id){if(!document.querySelector('[data-id="'+id+'"]'))change("panorama");pick(id)}
 document.querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>change(b.dataset.filter));
 $("restart").onclick=()=>change(mode);
 mobile.addEventListener("change",()=>{renderMap(false);if(!document.querySelector('[data-id="'+chosen+'"]'))pick(root)});
 document.querySelectorAll("[data-doc]").forEach(a=>{const d=sources[a.dataset.doc];a.href=d.url;a.textContent=d.label+" ↗";a.target="_blank";a.rel="noopener noreferrer"});
 function references(){
  const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  const q=norm($("find").value.trim()),refs=$("refs");refs.replaceChildren();
  for(const [k,d] of Object.entries(sources)){
   if(!norm([d.label,d.note,d.level,d.url].join(" ")).includes(q))continue;
   const a=source(k);a.insertBefore(el("span",d.level+" · "+d.note,"note"),a.lastChild);refs.append(a);
  }
  if(!refs.childElementCount)refs.append(el("p","No hay referencias para esa búsqueda."));
 }
 $("find").oninput=references;references();
 const events=$("events");
 fetch("../../linea-historia/estudios-telarana.json").then(r=>r.json()).then(data=>{
  for(const e of data.items.filter(i=>i.id.startsWith("study-f75-palantir-")).sort((a,b)=>a.y-b.y)){
   const a=anchor("../../linea-historia/?evento="+e.id,e.t);
   a.prepend(el("time",e.investigation.date.split("-").reverse().join(" / ")));events.append(a);
  }
  if(!events.childElementCount)throw Error("Catálogo pendiente");
 }).catch(()=>events.append(anchor("../../linea-historia/","Abrir el catálogo cronológico")));
 change("panorama");
})();
