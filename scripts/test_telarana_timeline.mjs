/* Integridad de los hitos fechados compartidos entre ambos proyectos. */
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const history=JSON.parse(fs.readFileSync("linea-historia/data.json","utf8"));
const feed=JSON.parse(fs.readFileSync("linea-historia/estudios-telarana.json","utf8"));
const timeline=fs.readFileSync("linea-historia/timeline-v4.js","utf8");
const historyHTML=fs.readFileSync("linea-historia/index.html","utf8");
const graphHTML=fs.readFileSync("la-telarana/index.html","utf8");
const progress=JSON.parse(fs.readFileSync("la-telarana/progreso-fuentes.json","utf8"));
// Ejecutar el mismo filtro de producción, no solo comprobar que existe un regex en el archivo.
const start=timeline.indexOf("function valid(d){"),end=timeline.indexOf("function loadLocal(){",start);
assert(start>=0&&end>start,"No se encuentra el filtro de estudios");
const runtime={cats:["Eras geológicas","Acontecimientos","Personajes","Historia bíblica","Filosofía","Pontífices","Actualidad","Cine","Literatura"],GEO:["Europa","Asia","África","América","Oceanía","Antártida","Mundial"]};
vm.runInNewContext(timeline.slice(start,end)+"\nthis.validStudy=validStudy;",runtime);
assert(feed.items.every(e=>runtime.validStudy(e)),"El lector de producción rechaza estudios del catálogo");
const bookContext={window:{}};
vm.runInNewContext(fs.readFileSync("la-telarana/fuentes-biblioteca.js","utf8"),bookContext);
for(const book of bookContext.window.IdeaLabBibliography){
 const event=book.timeline;
 assert(runtime.validStudy(event)&&event.c==="Literatura","Publicación bibliográfica inválida: "+book.id);
 assert.equal(event.investigation.bookSourceId,book.id);
 assert.equal(Math.floor(event.y),Number(event.investigation.date.slice(0,4)));
 assert.equal(event.investigation.relatedTelarana[0],book.entityGraph.nodes[0].id);
 if(event.canonicalEventId)assert(JSON.parse(fs.readFileSync("linea-historia/data.json","utf8")).items.some(row=>row.id===event.canonicalEventId));
}
assert(runtime.validStudy(feed.items.find(e=>e.id==='study-f33-sociedad-francfort-1810')),"F33 debe cargar en la cronología");
const ancient=history.items.find(e=>e.id==="h-CA37");
assert.equal(ancient.y,-12000,"El archivo histórico no se debe alterar");
const correction=runtime.correctKnownHistorical(ancient);
assert.equal(correction.y,-9600);assert.equal(correction.e,-8200);assert.equal(correction.id,ancient.id);
assert(correction.investigation.confirmedBy.url.includes("whc.unesco.org"));
assert(correction.d.includes("original"));
const lepanto=feed.items.find(e=>e.id==='study-f41-lepanto-1571');
const baseLepanto=history.items.find(e=>e.id==='h-QJ26');
const mergedLepanto=runtime.mergeCanonicalStudy(baseLepanto,lepanto);
assert(mergedLepanto.p.includes('GRC')&&mergedLepanto.p.includes('TUR'),"Se pierden países del hito conciliado");
assert.equal(baseLepanto.y,1570,"No modificar el archivo histórico");
const dateStart=timeline.indexOf("function studyDate("),dateEnd=timeline.indexOf("function showStudyNote(",dateStart);
vm.runInNewContext(timeline.slice(dateStart,dateEnd)+"\nthis.studyDate=studyDate;",runtime);
assert.equal(runtime.studyDate("0080","año"),"80 d. C.");
assert.equal(runtime.studyDate("49 a. C.","año_ac"),"49 a. C.");
const example=feed.items[0];
assert(!runtime.validStudy({...example,id:'study-invalido'}));
assert(!runtime.validStudy({...example,investigation:{...example.investigation,status:'hipotesis'}}));
assert(runtime.validStudy({...example,investigation:{...example.investigation,date:'1810',datePrecision:'año'}}),"Las fechas anuales no deben precisar un mes inventado");
assert(runtime.validStudy({...example,y:-49,investigation:{...example.investigation,date:"49 a. C.",datePrecision:"año_ac"}}));
assert(!runtime.validStudy({...example,y:-48,investigation:{...example.investigation,date:"49 a. C.",datePrecision:"año_ac"}}));
for(const [studyId,originalId] of Object.entries(runtime.studyCanonicalIds)){
 const original=history.items.find(e=>e.id===originalId),study=feed.items.find(e=>e.id===studyId);
 assert(original&&study,"Falta un extremo de la reconciliación histórica");
 const merged=runtime.mergeCanonicalStudy(original,study);
 assert(merged.id===original.id&&merged.c===original.c&&merged.studyAlias===study.id,
  "La reconciliación debe conservar la identidad y categoría originales");
 assert(merged.investigation===study.investigation&&merged.y===study.y,
  "La ficha canónica debe conservar el estudio y su fecha precisa");
}
assert(timeline.includes('studyAliases.get(requested)||requested'),"Los enlaces desde el grafo deben resolver el ID del estudio");
assert(Array.isArray(feed.items)&&feed.items.length>0,"El catálogo no puede estar vacío");
assert(feed.reviewProtocol&&feed.reviewProtocol.required.length>=5,"Faltan controles del protocolo documental");
const ids=new Set(history.items.map(x=>x.id));
const feedIds=new Set(),dedupKeys=new Set();
const bySource={};
const normal=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
for(const e of feed.items){
 assert(!feedIds.has(e.id),"ID duplicado: "+e.id);
 assert(!ids.has(e.id),"ID ya presente en la línea histórica: "+e.id);
 const inv=e.investigation||{};
 const book=bookContext.window.IdeaLabBibliography.find(b=>b.id===inv.bookSourceId);
 assert(book?e.id.startsWith("study-"+book.id+"-"):/^study-(?:v\d+|vf\d+|f\d+|twp253)-[a-z0-9-]+$/.test(e.id),"ID editorial sin prefijo de fuente");
 feedIds.add(e.id);
 assert(inv.status==="hecho_documentado"||(inv.status==="hecho_documentado_por_prensa"&&inv.sourceOrder===6),"Solo se admiten hechos documentados o referencias de prensa identificadas de F06");
 const year=inv.datePrecision==="año_ac"?-Number.parseInt(inv.date,10):Number(inv.date.slice(0,4));
 if(inv.datePrecision==="año_ac"){
  assert(/^[1-9]\d{0,3} a\. C\.$/.test(inv.date||""),"Fecha a. C. inválida");
  assert.equal(e.y,-Number.parseInt(inv.date,10),"El año a. C. del eje no coincide con la fecha");
 }else{
  assert(/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(inv.date||""),"Fecha inválida");
  if(inv.datePrecision==="año")assert(/^\d{4}$/.test(inv.date),"No inventar mes o día para hitos anuales");
  assert(Math.floor(e.y)===year,"El año del eje no coincide con la fecha");
 }
 assert(e.c==="Acontecimientos"||e.c==="Actualidad","Categoría histórica inválida");
 assert(e.d&&e.d.length>120,"Descripción insuficiente");
 assert(Array.isArray(e.g)&&e.g.every(v=>["Europa","Asia","África","América","Oceanía","Antártida","Mundial"].includes(v)),"Geografía inválida");
 assert(inv.confirmedBy&&/^https:\/\//.test(inv.confirmedBy.url),"Falta fuente contrastada externa");
 if(book){
  assert.equal(inv.sourceUrl,book.sourceUrl,"El hito debe enlazar a la ficha de biblioteca");
  assert(inv.relatedTelarana.every(id=>book.entityGraph.nodes.some(node=>node.id===id)),"Falta una entidad bibliográfica enlazada");
 }
 else if(inv.sourceType==="pdf_document")assert(/^https:\/\/www\.whitehouse\.gov\/wp-content\/uploads\/2025\/12\/2025-National-Security-Strategy\.pdf$/.test(inv.sourceUrl),"Falta PDF institucional original");
 else if(inv.sourceOrder===5)assert.equal(inv.sourceUrl,"https://latramapsoe.es/","Falta fuente editorial F05");
 else assert(/^https:\/\/www\.youtube\.com\/watch\?v=/.test(inv.sourceUrl),"Falta episodio");
 assert(Array.isArray(inv.relatedTelarana)&&inv.relatedTelarana.length>=1,"Sin enlace a La Telaraña");
 assert(inv.methodologicalLimits&&inv.methodologicalLimits.length>=60,"Sin límites de la evidencia");
 const key=normal(e.t)+"|"+year;
 assert(!dedupKeys.has(key),"Evento repetido: "+key);
 dedupKeys.add(key);
 const sourceKey=book?.id??(inv.sourceOrder===null?"suplementaria":inv.sourceOrder);
 if(inv.sourceCatalogStatus==="retirada_del_listado"){
  assert.equal(inv.sourceOrder,null);assert.equal(inv.podcastTranscriptAnchor.sourceOrder,null);
  assert(inv.sourceUrl.endsWith("v=7er-QZfaHB0")&&progress.timeline.eventsBySource["archivo-ordenes"].includes(e.id));
 }else if(inv.sourceOrder===null)assert(inv.sourceCatalogStatus==="pendiente_de_reconciliar_con_inventario_33","Fuente sin numeración debe declarar su situación de catálogo");
 bySource[sourceKey]=(bySource[sourceKey]||0)+1;
}
// F01: the five original events remain mandatory. The 94 subsequent
// contextual records were individually checked against the cited public
// documents or contemporary reporting on 2026-11-29 and 2026-12-01. A source may establish
// a procedural event or a public statement without proving its allegations.
// Keep exact IDs, dates and evidence URLs; additions require explicit review.
const reviewedF01=[
  [
    "study-f01-11m-supremo-2008",
    "2008-07-17",
    "https://www.rtve.es/noticias/20080717/el-tribunal-supremo-ratifica-la-absolucion-del-el-egipcio-y-exculpa-a-cuatro-condenados/116470.shtml"
  ],
  [
    "study-f01-11m-vista-fin-2007",
    "2007-07-02",
    "https://elpais.com/elpais/2007/07/02/actualidad/1183364218_850215.html"
  ],
  [
    "study-f01-11m-vista-inicio-2007",
    "2007-02-15",
    "https://www.rtve.es/noticias/20240229/veinte-anos-del-11m/15991956.shtml"
  ],
  [
    "study-f01-23f-desclasificacion-2026",
    "2026-02-24",
    "https://www.lamoncloa.gob.es/consejodeministros/resumenes/Paginas/2026/240226-rueda-prensa-ministros.aspx"
  ],
  [
    "study-f01-agendas-auto-kitchen-2021",
    "2021-06-01",
    "https://ep00.epimg.net/descargables/2021/06/02/6accbb1893ddcddf7c605d7f66b4bb61.pdf"
  ],
  [
    "study-f01-agendas-copia-2022",
    "2022-03-18",
    "https://elpais.com/espana/2022-03-18/la-audiencia-nacional-ordena-que-villarejo-reciba-una-copia-de-sus-agendas.html"
  ],
  [
    "study-f01-agendas-registro-2020",
    "2020-10-20",
    "https://ep00.epimg.net/descargables/2021/06/02/6accbb1893ddcddf7c605d7f66b4bb61.pdf"
  ],
  [
    "study-f01-auto-audiencia-conversacion-2024",
    "2024-06-28",
    "https://elpais.com/espana/2024-07-17/la-audiencia-nacional-reprocha-la-deplorable-utilizacion-partidista-de-informacion-que-hizo-la-policia-de-rajoy.html"
  ],
  [
    "study-f01-bancal-criterio-2017",
    "2017-03-28",
    "https://elpais.com/politica/2017/03/28/actualidad/1490686282_840601.html"
  ],
  [
    "study-f01-bancal-senado-2018",
    "2018-03-09",
    "https://www.senado.es/web/composicionorganizacion/senadores/composicionsenado/fichasenador/intervencionessenador/index.html?id1=10089&lang=va_ES&legis=12&tipo=715"
  ],
  [
    "study-f01-bbva-juicio-oral-2026",
    "2026-07-09",
    "https://www.rtve.es/noticias/20260709/audiencia-nacional-abre-juicio-oral-a-bbva-su-expresidente-francisco-gonzalez-a-otras-14-personas/17150195.shtml"
  ],
  [
    "study-f01-bbva-procesamiento-2026",
    "2026-02-20",
    "https://www.rtve.es/noticias/20260220/audiencia-nacional-confirma-procesamiento-bbva-expresidente-francisco-gonzalez-caso-villarejo/16947190.shtml"
  ],
  [
    "study-f01-begona-pasaporte-devolucion-2026",
    "2026-07-30",
    "https://efe.com/espana/2026-07-30/begona-gomez-pasaporte/"
  ],
  [
    "study-f01-begona-pasaporte-entrega-2026",
    "2026-06-24",
    "https://www.rtve.es/noticias/20260624/begona-gomez-entrega-juez-peinado-pasaporte/17130015.shtml"
  ],
  [
    "study-f01-bono-yak-senado-2005",
    "2005-12-21",
    "https://www.congreso.es/es/publicaciones-organo?_publicaciones_id_texto=SEC200512210260.CODI.&_publicaciones_legislatura=VIII&_publicaciones_mode=mostrarTextoIntegro&_publicaciones_texto=&p_p_id=publicaciones&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal"
  ],
  [
    "study-f01-botin-archivo-2012",
    "2012-05-22",
    "https://www.rtve.es/noticias/20120522/audiencia-nacional-archiva-causa-contra-familia-botin-por-fraude-fiscal/530679.shtml"
  ],
  [
    "study-f01-calderon-cese-2001",
    "2001-06-29",
    "https://www.boe.es/buscar/doc.php?id=BOE-A-2001-12636"
  ],
  [
    "study-f01-calderon-cesid-1996",
    "1996-05-24",
    "https://www.boe.es/buscar/doc.php?id=BOE-A-1996-11892"
  ],
  [
    "study-f01-carta-sanchez-2024",
    "2024-04-24",
    "https://www.rtve.es/noticias/20240424/carta-completa-pedro-sanchez-continuidad-como-presidente/16075288.shtml"
  ],
  [
    "study-f01-carvajal-extradicion-2023",
    "2023-07-19",
    "https://www.justice.gov/es/usao-sdny/pr/ex-funcionario-venezolano-hugo-armando-carvajal-barrios-extraditado-estados-unidos"
  ],
  [
    "study-f01-carvajal-extradicion-autorizada-2019",
    "2019-11-08",
    "https://elpais.com/politica/2019/11/08/actualidad/1573241719_965246.html"
  ],
  [
    "study-f01-carvajal-libertad-2019",
    "2019-09-16",
    "https://elpais.com/politica/2019/09/16/actualidad/1568627118_956172.html"
  ],
  [
    "study-f01-carvajal-prision-2019",
    "2019-04-13",
    "https://www.rtve.es/noticias/20190413/prision-provisional-para-exjefe-contrainteligencia-chavista-detenido-madrid/1923161.shtml"
  ],
  [
    "study-f01-carvajal-segunda-detencion-2021",
    "2021-09-09",
    "https://www.rtve.es/noticias/20210909/detienen-madrid-a-hugo-carvajal-exgeneral-venezolano-fugado-reclamado-por-eeuu/2170023.shtml"
  ],
  [
    "study-f01-castor-concesion-2008",
    "2008-05-16",
    "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-9760"
  ],
  [
    "study-f01-castor-extincion-2014",
    "2014-10-03",
    "https://www.boe.es/buscar/act.php?id=BOE-A-2014-10059"
  ],
  [
    "study-f01-castor-rdl-2020",
    "2020-12-29",
    "https://www.boe.es/buscar/doc.php?id=BOE-A-2020-17267"
  ],
  [
    "study-f01-castor-stc-2017",
    "2017-12-21",
    "https://www.boe.es/buscar/doc.php?id=BOE-A-2018-614"
  ],
  [
    "study-f01-cesid-archivo-1996",
    "1996-02-08",
    "https://elpais.com/diario/1996/02/09/espana/823820430_850215.html"
  ],
  [
    "study-f01-cesid-creacion-1977",
    "1977-07-04",
    "https://www.boe.es/buscar/doc.php?id=BOE-A-1977-15200"
  ],
  [
    "study-f01-cesid-nota-villarejo-1994",
    "1994-12-05",
    "https://elpais.com/diario/1995/06/25/espana/804031205_850215.html"
  ],
  [
    "study-f01-ceuta-devoluciones-ts-2024",
    "2024-01-22",
    "https://www.rtve.es/noticias/20240122/supremo-confirma-devolucion-menores-no-acompanados-ceuta-a-marruecos-2021-fue-ilegal/15927169.shtml"
  ],
  [
    "study-f01-ceuta-resolucion-pe-2021",
    "2021-06-10",
    "https://www.europarl.europa.eu/news/es/press-room/20210604IPR05533/ceuta-el-pe-rechaza-el-uso-de-menores-para-presionar-a-espana"
  ],
  [
    "study-f01-cni-defensa-2018",
    "2018-06-06",
    "https://www.boe.es/buscar/act.php?id=BOE-A-2018-7575"
  ],
  [
    "study-f01-cni-presidencia-2011",
    "2011-12-21",
    "https://www.boe.es/buscar/doc.php?id=BOE-A-2011-19939"
  ],
  [
    "study-f01-conversacion-villarejo-martinez-2014",
    "2014-08-22",
    "https://elpais.com/espana/2024-07-17/la-audiencia-nacional-reprocha-la-deplorable-utilizacion-partidista-de-informacion-que-hizo-la-policia-de-rajoy.html"
  ],
  [
    "study-f01-cospedal-rechazo-nueva-imputacion-2026",
    "2026-11-23",
    "https://efe.com/espana/2026-11-23/dolores-cospedal-imputada-caso-kitchen-audios-villarejo/"
  ],
  [
    "study-f01-de-egea-prision-2018",
    "2018-08-13",
    "https://www.rtve.es/noticias/20180813/juez-mantiene-prision-comisario-villarejo-pone-fianza-1-millon-a-su-socio-rafael-redondo/1778400.shtml"
  ],
  [
    "study-f01-de-egea-renovacion-2018",
    "2018-12-11",
    "https://www.europapress.es/nacional/noticia-juez-caso-villarejo-renunciara-plaza-magistrado-refuerzo-audiencia-nacional-20181211204733.html"
  ],
  [
    "study-f01-espana-israel-relaciones-1986",
    "1986-01-17",
    "https://elpais.com/diario/1986/01/17/portada/506300402_850215.html"
  ],
  [
    "study-f01-ficheros-penitenciarios-2011",
    "2011-03-25",
    "https://www.boe.es/buscar/doc.php?id=BOE-A-2011-5463"
  ],
  [
    "study-f01-florentino-declaracion-2019",
    "2019-11-14",
    "https://www.publico.es/politica/cloacas-interior-florentino-perez-director-cni-me-dijo-hiciera-caso-dosieres-villarejo-inventaba.html"
  ],
  [
    "study-f01-garcia-ortiz-nulidad-2026",
    "2026-02-26",
    "https://www.rtve.es/noticias/20260226/supremo-rechaza-anular-condena-exfiscal-general-estado-revelacion-secretos/16955912.shtml"
  ],
  [
    "study-f01-garcia-ortiz-sentencia-2025",
    "2025-12-09",
    "https://efe.com/espana/2025-12-09/sentencia-fiscal-general-tribunal-supremo/"
  ],
  [
    "study-f01-guertel-repatriacion-2021",
    "2021-02-22",
    "https://www.rtve.es/noticias/20210222/audiencia-nacional-ordena-repatriar-unos-50-millones-euros-barcenas-correa-suiza/2078126.shtml"
  ],
  [
    "study-f01-huelga-policia-villarejo-1980",
    "1980-10-26",
    "https://elpais.com/diario/1980/10/26/espana/341362802_850215.html"
  ],
  [
    "study-f01-irak-retirada-fin-2004",
    "2004-05-21",
    "https://www.defensa.gob.es/gabinete/notasPrensa/2004/05/notaPrensa_10064.html"
  ],
  [
    "study-f01-irak-retirada-orden-2004",
    "2004-04-18",
    "https://elpais.com/diario/2004/04/19/espana/1082325601_850215.html"
  ],
  [
    "study-f01-jano-congreso-mayo-2021",
    "2021-05-27",
    "https://www.congreso.es/es/publicaciones-organo?_publicaciones_id_texto=DSCD-14-CI-14.CODI.&_publicaciones_legislatura=XIV&_publicaciones_mode=mostrarTextoIntegro&_publicaciones_texto=&p_p_id=publicaciones&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal"
  ],
  [
    "study-f01-jano-congreso-octubre-2021",
    "2021-10-20",
    "https://www.congreso.es/es/publicaciones-organo?_publicaciones_id_texto=DSCD-14-CI-18.CODI.&_publicaciones_legislatura=XIV&_publicaciones_mode=mostrarTextoIntegro&_publicaciones_texto=&p_p_id=publicaciones&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal"
  ],
  [
    "study-f01-kissinger-memorando-1973",
    "1973-12-21",
    "https://history.state.gov/historicaldocuments/frus1969-76ve15p2Ed2/d196"
  ],
  [
    "study-f01-kissinger-visita-informe-1973",
    "1973-12-22",
    "https://history.state.gov/historicaldocuments/frus1969-76ve15p2/d195"
  ],
  [
    "study-f01-kitchen-testifical-dolset-2026",
    "2026-05-04",
    "https://www.rtve.es/noticias/20260504/directo-exdirector-del-cni-sanz-roldan-exdao-perez-dolset-protagonizan-quinta-semana-del-juicio-del-caso-kitchen/17051967.shtml"
  ],
  [
    "study-f01-kitchen-vista-cerrada-2026",
    "2026-07-28",
    "https://www.rtve.es/noticias/20260728/juicio-kitchen-visto-para-sentencia-tras-informe-defensor-exchofer-barcenas/17171234.shtml"
  ],
  [
    "study-f01-letonia-cataluna-2013",
    "2013-09-13",
    "https://www.lavanguardia.com/politica/20130913/54383451827/margallo-cita-embajador-letonia-palabras-dombrovskis-reconocer-catalunya.html"
  ],
  [
    "study-f01-ley-cni-2002",
    "2002-05-06",
    "https://www.boe.es/buscar/doc.php?id=BOE-A-2002-8628"
  ],
  [
    "study-f01-maduro-captura-2026",
    "2026-01-03",
    "https://transcripts.un.org/en/hrc/63/18"
  ],
  [
    "study-f01-manglano-cese-1995",
    "1995-07-07",
    "https://www.boe.es/diario_boe/txt.php?id=BOE-A-1995-16535"
  ],
  [
    "study-f01-marcha-verde-kissinger-1975",
    "1975-10-31",
    "https://history.state.gov/historicaldocuments/frus1969-76ve09p1/d102"
  ],
  [
    "study-f01-martin-blas-congreso-2024",
    "2024-11-19",
    "https://www.congreso.es/es/publicaciones-organo?_publicaciones_id_texto=DSCD-15-CI-16.CODI.&_publicaciones_legislatura=XV&_publicaciones_mode=mostrarTextoIntegro&_publicaciones_texto=&p_p_id=publicaciones&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal"
  ],
  [
    "study-f01-martin-blas-kitchen-2026",
    "2026-06-09",
    "https://www.rtve.es/noticias/20260609/villarejo-vuelve-a-declarar-juicio-del-caso-kitchen-tras-conocerse-encuentros-con-leire-diez/17106807.shtml"
  ],
  [
    "study-f01-maza-fallecimiento-2017",
    "2017-11-18",
    "https://www.fiscal.es/w/fge-josemanuel-maza?delta=5&p_l_back_url=%2Fes%2Fbusqueda%3Fdelta%3D20%26start%3D141&p_l_back_url_title=B%C3%BAsqueda&start=188"
  ],
  [
    "study-f01-maza-nombramiento-2016",
    "2016-11-25",
    "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2016-11134"
  ],
  [
    "study-f01-medios-archivo-2020",
    "2020-01-30",
    "https://www.europapress.es/nacional/noticia-juez-archiva-investigacion-contra-moncloacom-confidencial-extorsion-caso-villarejo-20200130190656.html"
  ],
  [
    "study-f01-medios-recurso-2020",
    "2020-02-07",
    "https://www.europapress.es/nacional/noticia-anticorrupcion-recurre-archivo-investigacion-moncloacom-extorsion-caso-villarejo-20200207130939.html"
  ],
  [
    "study-f01-pastor-presidencia-ap-1978",
    "1978-01-29",
    "https://www.rtve.es/noticias/20080612/tres-decadas-de-congresos-nacionales-de-alianza-popular-al-partido-popular-de-fraga-a-rajoy/86130.shtml"
  ],
  [
    "study-f01-pegasus-segundo-archivo-2026",
    "2026-01-22",
    "https://www.rtve.es/noticias/20260122/juez-archiva-caso-pegasus-falta-colaboracion-israel/16905344.shtml"
  ],
  [
    "study-f01-perejil-acuerdo-2002",
    "2002-07-20",
    "https://elpais.com/elpais/2002/07/20/actualidad/1027153017_850215.html"
  ],
  [
    "study-f01-prediccion-villarejo-2025",
    "2025-08-28",
    "https://podcastrex.com/shows/genesis-224-podcast/episodes?page=3"
  ],
  [
    "study-f01-pujol-visto-sentencia-2026",
    "2026-05-14",
    "https://www.rtve.es/noticias/20260514/juicio-pujol-visto-sentencia/17069650.shtml"
  ],
  [
    "study-f01-reforma-lecrim-2015",
    "2015-10-05",
    "https://www.boe.es/buscar/doc.php?id=BOE-A-2015-10725"
  ],
  [
    "study-f01-reforma-peligrosidad-1978",
    "1978-12-26",
    "https://www.boe.es/buscar/doc.php?id=BOE-A-1979-700"
  ],
  [
    "study-f01-reforma-politica-cortes-1976",
    "1976-11-18",
    "https://www.congreso.es/en/notas-de-prensa?_notasprensa_mvcPath=detalle&_notasprensa_notaId=52234"
  ],
  [
    "study-f01-reforma-politica-ley-1977",
    "1977-01-04",
    "https://www.boe.es/buscar/doc.php?id=BOE-A-1977-165"
  ],
  [
    "study-f01-reforma-politica-referendum-1976",
    "1976-12-15",
    "https://www.congreso.es/en/notas-de-prensa?_notasprensa_mvcPath=detalle&_notasprensa_notaId=52234"
  ],
  [
    "study-f01-roson-interior-1980",
    "1980-05-02",
    "https://www.congreso.es/es/historico-diputados?_historicodiputados_mvcRenderCommandName=mostrarDetalle&_historicodiputados_nume=66635&p_p_id=historicodiputados&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal"
  ],
  [
    "study-f01-sacyr-bbva-desistimiento-2005",
    "2005-02-15",
    "https://www.cnmv.es/webservices/verdocumento/ver?e=4cCY%2FtSBWPdhBwgcPLmnx3oVWDfesgkpo6eZDnmbdpma3phc%2FKDdGHMm7I9fO0VE"
  ],
  [
    "study-f01-sacyr-bbva-proyecto-2004",
    "2004-11-26",
    "https://www.cnmv.es/portal/hr/resultadobusquedahr?desde=01%2F07%2F1988&division=1&hasta=19%2F05%2F2010&ihr=2&lang=es&nif=A-28013811&page=22"
  ],
  [
    "study-f01-saiz-cni-2004",
    "2004-04-19",
    "https://www.boe.es/buscar/doc.php?id=BOE-A-2004-7004"
  ],
  [
    "study-f01-sanchez-cese-2026",
    "2026-11-30",
    "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-25185"
  ],
  [
    "study-f01-sanz-roldan-jemad-2004",
    "2004-06-25",
    "https://www.boe.es/buscar/doc.php?id=BOE-A-2004-12021"
  ],
  [
    "study-f01-sanz-roldan-nombramiento-2009",
    "2009-07-03",
    "https://www.boe.es/buscar/doc.php?id=BOE-A-2009-11129"
  ],
  [
    "study-f01-seced-creacion-1972",
    "1972-03-03",
    "https://www.boe.es/buscar/doc.php?id=BOE-A-1972-410"
  ],
  [
    "study-f01-seguridad-privada-2014",
    "2014-04-04",
    "https://www.boe.es/buscar/act.php?id=BOE-A-2014-3649"
  ],
  [
    "study-f01-tandem-apelacion-2025",
    "2025-09-17",
    "https://efe.com/espana/2025-09-17/villarejo-excomisario-rebaja-pena-carcel/"
  ],
  [
    "study-f01-villarejo-absolucion-2021",
    "2021-01-25",
    "https://www.rtve.es/noticias/20210125/villarejo-absuelto-su-primer-juicio-por-injurias-exjefe-del-cni/2069252.shtml"
  ],
  [
    "study-f01-villarejo-libertad-2021",
    "2021-03-03",
    "https://www.rtve.es/noticias/20210303/anticorrupcion-pide-libertad-comisario-villarejo-caso-tandem/2080231.shtml"
  ],
  [
    "study-f01-yak-accidente-2003",
    "2003-05-26",
    "https://www.boe.es/buscar/doc.php?id=CE-D-2016-481"
  ],
  [
    "study-f01-yak-dictamen-2016",
    "2016-10-20",
    "https://www.boe.es/buscar/doc.php?id=CE-D-2016-481"
  ],
  [
    "study-f01-zapatero-bandera-2003",
    "2003-10-12",
    "https://elpais.com/elpais/2003/10/13/actualidad/1066033020_850215.html"
  ],
  [
    "study-f01-zapatero-declaracion-2026",
    "2026-06-17",
    "https://www.rtve.es/noticias/20260617/declaracion-zapatero-imputado-audiencia-nacional-caso-plus-ultra-joyas/17118930.shtml"
  ],
  [
    "study-f01-zapatero-imputacion-2026",
    "2026-05-19",
    "https://www.rtve.es/noticias/20260519/zapatero-imputado-caso-plus-ultra-audiencia-nacional/17075012.shtml"
  ],
  [
    "study-f01-zapatero-investigacion-bolivia-2026",
    "2026-11-10",
    "https://efe.com/espana/2026-11-10/audiencia-nacional-investigar-zapatero-trafico-influencias-bolivia/"
  ],
  [
    "study-f01-zapatero-prorroga-investigacion-2026",
    "2026-11-11",
    "https://efe.com/espana/2026-11-11/juez-prorroga-investigacion-zapatero/"
  ],
  [
    "study-v1-11m-2004",
    "2004-03-11",
    "https://boe.es/diario_boe/txt.php?id=BOE-A-2004-4525"
  ],
  [
    "study-v1-23f-1981",
    "1981-02-23",
    "https://www.congreso.es/public_oficiales/L1/CONG/DS/PL/PL_146.PDF"
  ],
  [
    "study-v1-carrero-1973",
    "1973-12-20",
    "https://www.cultura.gob.es/gl/cultura/areas/archivos/mc/archivos/aga/actividades-y-exposiciones/destacados/magnicidios.html"
  ],
  [
    "study-v1-kitchen-2013",
    "2013-07",
    "https://www.congreso.es/backoffice_doc/prensa/notas_prensa/87915_1643879930633.pdf"
  ],
  [
    "study-v1-tandem-2017",
    "2017-11-03",
    "https://elpais.com/espana/2023-07-25/la-audiencia-encaja-la-primera-pieza-del-puzle-sobre-el-presunto-grupo-criminal-de-villarejo.html"
  ]
];
const actualF01=feed.items.filter(e=>e.investigation.sourceOrder===1)
 .map(e=>[e.id,e.investigation.date,e.investigation.confirmedBy.url])
 .sort((a,b)=>a[0].localeCompare(b[0]));
assert.equal(bySource[1],99,"F01: cinco hitos iniciales y 94 incorporaciones revisadas");
assert.deepEqual(actualF01,reviewedF01,"F01: cambio de identidad, fecha o referencia exige revisión documental");
assert.equal(bySource[2],17,"Diecisiete hitos contrastados de la fuente 02");
assert.equal(bySource[4],34,"Treinta y cuatro hitos de historia española de la fuente 04");
assert.equal(bySource[5],163,"163 hitos de F05 sin duplicar otros hitos");
assert.equal(bySource[6],34,"34 hitos de F06 conservados con sus identificadores");
assert.equal(bySource[7],7,"F07 incluye los cinco hitos iniciales más Watergate y la dimisión de Nixon");
assert.equal(bySource[8],2,"Archivo de 2022 y declaracion de culpabilidad Carvajal 2025, independientes del episodio F08");
const retorno=feed.items.find(item=>item.id==="study-f10-semiramis-barcelona-1954").investigation;
assert.equal(retorno.date,"1954-04-02");
assert.equal(retorno.sourceOrder,10);
assert.equal(new URL(retorno.confirmedBy.url).hostname,"bibliotecavirtual.defensa.gob.es");
assert(retorno.relatedTelarana.includes("sf1821-agustin-munoz-grandes"));
assert.deepEqual(progress.timeline.eventsBySource["10"].slice().sort(),feed.items.filter(e=>e.investigation.sourceOrder===10).map(e=>e.id).sort());
assert.equal(bySource.suplementaria,19,"Siete hechos originales y doce conservados al retirar la fuente de órdenes");
assert.equal(feed.items.filter(i=>i.investigation.sourceCatalogStatus==="retirada_del_listado").length,12);
assert.equal(progress.timeline.committedVerifiedEvents,feed.items.length,"Progreso histórico inconsistente");
assert.equal(progress.timeline.fromSupplementalResearch,bySource.suplementaria,"La investigación suplementaria debe contabilizarse por separado");
const bookStudies=feed.items.filter(e=>e.investigation.bookSourceId);
assert.equal(progress.timeline.fromBibliography,bookStudies.length,"Falta contabilizar los hitos de los libros");
for(const book of bookContext.window.IdeaLabBibliography){
 const expected=bookStudies.filter(e=>e.investigation.bookSourceId===book.id).map(e=>e.id).sort();
 assert.deepEqual((progress.timeline.eventsBySource[book.id]||[]).slice().sort(),expected);
}
assert.equal(progress.counts.reviewedPublished,3,"El cierre 18 y 21 es documental; el resto de fuentes continúa en revisión");
assert(timeline.includes('readJSON("./estudios-telarana.json")'),"El visor no consume el catálogo");
assert(timeline.includes("function showStudyNote("),"Faltan fichas documentales");
assert(timeline.includes("if(d&&d.investigation){showStudyNote(d);return}"),"La ficha documental debe prevalecer frente a Wikipedia");
assert(timeline.includes('get("evento")'),"El enlace directo a un acontecimiento no está implementado");
assert(graphHTML.includes('get("entidad")'),"Falta navegación a personas desde la cronología");
const contextSource=fs.readFileSync("la-telarana/investigacion-frattini-contexto.js","utf8");
const context=JSON.parse(contextSource.split("window.IDEA_TELARANA_FRATTINI_EXTERNAL = ")[1].trim().replace(/;$/,""));
assert(context.nodes.some(n=>n.id==="vf150-khaled-meshaal"),"Falta Khaled Mashal en el grafo");
assert(context.edges.length>=5&&context.edges.every(e=>e.confidence==="documentado"&&/^https:\/\//.test(e.source)),"Faltan vínculos sustentados por documentos");
assert(graphHTML.includes('investigacion-frattini-contexto.js?v='),"Falta cargar el contexto histórico");
const graphModules=/var modules=(\[[^\n]+\]);/.exec(graphHTML);
assert(graphModules,"Falta el registro de carga del grafo");
const registry=JSON.parse(graphModules[1]);
assert(registry.some(m=>m.key==="IDEA_TELARANA_FRATTINI_EXTERNAL"&&m.kind==="mergePodcastStudy"),"El contexto Frattini no está conectado al registro de carga");
assert(graphHTML.includes('mergePodcastStudy(doc)'),"El registro no ejecuta la fusión documental");
assert(graphHTML.includes('study-(?:v\\d+|vf\\d+|f\\d+|twp253|libro)-'),"La Telaraña no admite hitos de fuentes numeradas y libros");
assert(historyHTML.includes("timeline-v4.js?v="),"No se actualizó la caché del visor");
console.log("OK: "+feed.items.length+" acontecimientos contrastados, sin duplicados ni alegaciones convertidas en hechos");

// F01: comprobación estructural de inventario y anclajes de subtítulos (no audio).
{
 const rawBase=fs.readFileSync("la-telarana/podcast-coronel-villarejo-2026.js","utf8");
 const rawOverlay=fs.readFileSync("la-telarana/podcast-coronel-villarejo-2026-revision.js","utf8");
 const f01=JSON.parse(rawBase.split("window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO = ")[1].trim().replace(/;$/,""));
 const nodeIds=new Set(f01.nodes.map(n=>n.id));
 assert.equal(nodeIds.size,f01.nodes.length);
 assert(f01.edges.every(e=>nodeIds.has(e.a)&&nodeIds.has(e.b)));
 const notes=[...rawOverlay.matchAll(/var additions=(\[[\s\S]*?\]);additions\.forEach/g)].flatMap(m=>JSON.parse(m[1]));
 assert(notes.every(n=>nodeIds.has(n.id)));
 const audit=progress.reviewed.find(r=>r.order===1).strictAudit;
 const claims=notes.filter(x=>x.note.status!=="fuente-externa");
 const docs=notes.filter(x=>x.note.status==="fuente-externa");
 assert.equal(claims.length,audit.reviewedClaims);
 assert.equal(docs.length,audit.documentaryChecks);
 assert.equal(new Set(docs.map(x=>x.note.source)).size,audit.structuralQA.distinctExternalUrls);
 assert(claims.every(({note:n})=>Number.isInteger(n.captionSegment)&&n.captionSegment>=0&&n.captionSegment<audit.totalSegments&&n.captionStartSec-n.timeSec===n.playbackLeadSec&&n.playbackLeadSec>=0&&n.playbackLeadSec<=4&&n.captionEndSec>=n.captionStartSec&&n.audioVerified===false));
 assert(audit.reviewedRanges.every((r,i)=>r[0]===(i?audit.reviewedRanges[i-1][1]:0)&&r[1]>r[0]));
 assert.equal(audit.reviewedRanges.at(-1)[1],audit.totalSegments);
 assert(feed.items.filter(e=>e.investigation.sourceOrder===1).every(e=>e.investigation.relatedTelarana.every(id=>nodeIds.has(id))));
 assert.equal(audit.strictComplete,false,"No declarar cierre integral sin cotejo audiovisual");
}

for (const order of [5,6]) {
 const expected=feed.items.filter(e=>e.investigation.sourceOrder===order).map(e=>e.id).sort();
 assert.deepEqual(progress.timeline.eventsBySource[String(order)].slice().sort(),expected,"Inventario desincronizado F"+order);
}
assert.equal(feed.items.filter(e=>e.investigation.sourceOrder===6&&e.investigation.status==="hecho_documentado_por_prensa").length,9,"F06 debe conservar la calificación de fuente periodística");
