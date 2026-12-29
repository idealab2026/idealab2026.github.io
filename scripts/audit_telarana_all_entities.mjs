/**
 * Auditoría exhaustiva estructural del grafo de producción, con conteo dinámico.
 * NO es una verificación factual externa. La revisión humana de afirmaciones sigue siendo necesaria.
 * Exporta hallazgos por entidad como artefacto privado de GitHub Actions, no como contenido web.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const base="la-telarana/";
const html=fs.readFileSync(base+"index.html","utf8");
const refs=[...html.matchAll(/<script\s+src="\.\/([^"?]+\.js)(?:\?[^"]*)?"/g)].map(m=>m[1]);
const ignored=new Set(["photo-catalog.js","person-biographies.js","layout-seed-v2.js","graph-3d.js"]);
const ctx=vm.createContext({
 window:{},data:{nodes:[],edges:[]},demo:false,seedError:false,URL,photoLookup:new Map(),
 document:{getElementById:()=>null},
 safePhoto:s=>typeof s==="string"&&/^https?:\/\//.test(s)?s:"",
 console
});
for(const name of refs.filter(x=>!ignored.has(x))){
 const path=base+name;assert(fs.existsSync(path),"Falta script: "+name);
 vm.runInContext(fs.readFileSync(path,"utf8"),ctx,{filename:path,timeout:7000});
}
vm.runInContext(fs.readFileSync(base+"person-biographies.js","utf8"),ctx,{timeout:5000});
vm.runInContext(fs.readFileSync(base+"photo-catalog.js","utf8"),ctx,{timeout:5000});
const inner=html.slice(html.lastIndexOf("<script>")+8,html.lastIndexOf("</script>"));
const a=inner.indexOf("function sanitizePodcastNotes(value){"),b=inner.indexOf("function mergeStudy(v){",a);
const c=inner.indexOf("var loadAudit=[]"),d=inner.indexOf("function safePhoto(",c);
assert(a>=0&&b>a&&c>=0&&d>c,"No se pudo reconstruir la carga");
vm.runInContext(inner.slice(a,b),ctx,{timeout:7000});
vm.runInContext(inner.slice(c,d),ctx,{timeout:7000});
vm.runInContext("load()",ctx,{timeout:12000});
const data=ctx.data,lib=ctx.window.IDEA_TELARANA_PERSON_SOURCE_REPORTS||{profiles:{},sourceUrls:{}},bio=ctx.window.IDEA_TELARANA_BIOGRAPHIES||{};
const normalize=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("es").replace(/[^a-z0-9]+/g," ").trim();
const profileMap=new Map(Object.entries(lib.profiles||{}).map(([key,v])=>[normalize(key),v]));
const idMap=new Map(data.nodes.map(n=>[n.id,n]));
const photoEnd=inner.indexOf("async function hydrateWikipediaPhotos()",d);
assert(photoEnd>d,"Falta el lector de imágenes de producción");
vm.runInContext(inner.slice(d,photoEnd),ctx,{timeout:5000});
const media=ctx.window.IDEA_TELARANA_ENTITY_MEDIA||{};
const portraits=ctx.window.IDEA_TELARANA_WIKIPEDIA_PORTRAITS||{};
const wikipediaReview=ctx.window.IDEA_TELARANA_WIKIPEDIA_IMAGE_REVIEW||{};
const wikipediaStatuses=new Set(["imagen_validada","pagina_no_encontrada","desambiguacion","redireccion_a_otro_tema","pagina_sin_miniatura_libre","archivo_no_confirmado"]);
for(const [id,review] of Object.entries(wikipediaReview)){
 assert(idMap.has(id)&&wikipediaStatuses.has(review.status),"Revisión de Wikipedia inválida: "+id);
 assert(/^https:\/\/(es|en)\.wikipedia\.org\/wiki\//.test(review.page),"Falta el enlace revisado");
 if(review.status==="imagen_validada")assert(media[id],"Falta la imagen de Wikipedia validada: "+id);
}

const portraitTitles=new Set(Object.values(portraits).map(spec=>normalize(spec.title)));
const fecExcerptSources=new Map([
 ["fec-canal-50","/pdf/644/202603129837939644/202603129837939644.pdf#page=1"],
 ["fec-tribeca-1860","/pdf/644/202603129837939644/202603129837939644.pdf#page=1"],
 ["fec-geosor-52m","/pdf/145/202507319779631145/202507319779631145.pdf#page=6"],
 ["fec-policy-reform-50m","/pdf/594/202604159862294594/202604159862294594.pdf#page=6"],
 ["fec-democracy-pac-jstreet-225m","/pdf/590/202602199834794590/202602199834794590.pdf#page=11"]
]);
const fecCommitteeFilings=new Map([
 ["fec-form1-c00797670","/pdf/673/202201219475070673/202201219475070673.pdf"],
 ["fec-form1-c00799031","/pdf/432/202402129619760432/202402129619760432.pdf"],
 ["fec-form1-c00815753","/pdf/565/202402089619719565/202402089619719565.pdf"],
 ["fec-form1-c00693382","/pdf/621/202204159496707621/202204159496707621.pdf"],
 ["fec-form1-c00770495","/pdf/840/202102249428874840/202102249428874840.pdf"]
]);
const spanishCourtExcerptSources=new Map([
 ["an-auto-2026-06-17-p1-tasacion","https://www.elindependiente.com/wp-content/uploads/2026/06/Auto-rechaza-cautelares-Rodri%CC%81guez-Zapatero.pdf#page=1"],
 ["an-auto-2026-06-17-p4","https://www.elindependiente.com/wp-content/uploads/2026/06/Auto-rechaza-cautelares-Rodri%CC%81guez-Zapatero.pdf#page=4"],
 ["an-providencia-2022-06-27-p1","https://www.poderjudicial.es/stfls/AUDIENCIA%20NACIONAL/JURISPRUDENCIA/2022-6-27%20Provid%20JCI%206%20archivo.pdf#page=1"],
 ["ts-1000-2025-p1","https://www.elindependiente.com/wp-content/uploads/2025/12/2025-12-09-SENTENCIA-1000-2025-de-9-diciembre.pdf#page=1"],
 ["ts-1000-2025-causa-p1","https://www.elindependiente.com/wp-content/uploads/2025/12/2025-12-09-SENTENCIA-1000-2025-de-9-diciembre.pdf#page=1"],
 ["ts-418-2026-p1","https://www.lavozdegalicia.es/default/2026/06/22/00171782125049535968338/Fichero/sentencia_caso_mascarillas_220626.pdf#page=1"],
 ["ts-418-2026-causa-p1","https://www.lavozdegalicia.es/default/2026/06/22/00171782125049535968338/Fichero/sentencia_caso_mascarillas_220626.pdf#page=1"],
 ["ts-auto-2025-10-31-p1","https://www.elnacional.cat/uploads/s1/55/26/21/76/auto-31-10-25-psoe.pdf#page=1"],
 ["ts-auto-2025-11-19-p6","https://s1.ppllstatics.com/rc/www/multimedia/2025/11/19/auto-libertad-cerdan.pdf#page=6"],
 ["ts-auto-2025-02-04-p1","https://www.newtral.es/wp-content/uploads/2025/02/Auto-diligencias-causa-contratos-pandemia.pdf#page=1"],
 ["madrid-auto-2026-04-11-p1","https://fuentesinformadas.com/wp-content/uploads/2026/04/AUTO-IMPUTACION-BEGONA-GOMEZ-11.04.2026.pdf#page=1"]
]);
const crossrefWorks=new Map([
 ["./entity-media/crossref-doyle-historical-medical-care-2005.webp","10.1177/1478271520053501020"],
 ["./entity-media/crossref-biorxiv-shroud-prepublicacion-2026.webp","10.64898/2026.03.19.712852"],
 ["./entity-media/crossref-casabianca-2019.webp","10.1111/arcm.12467"],
 ["./entity-media/crossref-crossley-criterios-historicidad.webp","10.1093/acprof:oso/9780199570577.003.0003"],
 ["./entity-media/crossref-damon-sindone-1989.webp","10.1038/337611a0"],
 ["./entity-media/crossref-dellapergola-poblacion-2024.webp","10.1007/978-3-032-15750-8_8"],
 ["./entity-media/crossref-di-lazzaro-2010.webp","10.2352/j.imagingsci.technol.2010.54.4.040302"],
 ["./entity-media/crossref-fichter-obispos-2019.webp","10.1093/oso/9780190920289.001.0001"],
 ["./entity-media/crossref-guttmann-club-berna-2025.webp","10.1093/ehr/ceaf096"],
 ["./entity-media/crossref-heller-adler-1981.webp","10.1080/00085030.1981.10756882"],
 ["./entity-media/crossref-israel-law-review-refugiados-1948.webp","10.1017/s0021223717000280"],
 ["./entity-media/crossref-jamaluddine-gaza-2025.webp","10.1016/s0140-6736(24)02678-3"],
 ["./entity-media/crossref-jumper-shroud-optics-1980.webp","10.1364/ao.19.001909"],
 ["./entity-media/crossref-lopez-morell-parejo.webp","10.55509/ayer/1099"],
 ["./entity-media/crossref-massimo-vallerani-2009.webp","10.3280/hm2009-002002"],
 ["./entity-media/crossref-mccrone-1990.webp","10.1021/ar00171a004"],
 ["./entity-media/crossref-mccrone-skirius-1980.webp","10.59082/zcuj8952"],
 ["./entity-media/crossref-nothaft-navidad-2012.webp","10.1017/s0009640712001941"],
 ["./entity-media/crossref-paracas-cavernas-2022.webp","10.1016/j.jasrep.2021.103264"],
 ["./entity-media/crossref-raymond-rogers-2005.webp","10.1016/j.tca.2004.09.029"],
 ["./entity-media/crossref-schmidt-josefo-jesus-2025.webp","10.1093/9780191957697.001.0001"]
]);
const federalRecordSources=new Map([
 ["./entity-media/doj-carvajal-20250625.webp",["https://www.justice.gov/usao-sdny/pr/former-venezuelan-general-pleads-guilty-narco-terrorism-weapons-and-drug-trafficking","U.S. Department of Justice · U.S. Attorney for the Southern District of New York"]],
 ["./entity-media/doj-oig-informe-contra-1997.webp",["https://oig.justice.gov/sites/default/files/archive/special/9712/epilogue.htm","Office of the Inspector General · U.S. Department of Justice"]],
 ["./entity-media/govinfo-designacion-al-qaida-1999.webp",["https://www.govinfo.gov/content/pkg/FR-1999-10-08/html/99-26565.htm","U.S. Department of State · Federal Register"]],
 ["./entity-media/govinfo-designacion-hizballah-1997.webp",["https://www.govinfo.gov/content/pkg/FR-1997-10-08/html/97-27030.htm","U.S. Department of State · Federal Register"]],
 ["./entity-media/usaspending-credence-7200aa24n00001.webp",["https://api.usaspending.gov/api/v2/awards/CONT_AWD_7200AA24N00001_7200_47QRAD20DU108_4732/","USAspending · U.S. Department of the Treasury"]]
]);
const factualReferenceSources=new Map([
 ["./entity-media/jta-cukurs-despacho-19650308.webp",["https://www.jta.org/archive/nazi-involved-in-killing-jews-in-riga-found-dead-in-uruguay","Datos del archivo de Jewish Telegraphic Agency"]],
 ["./entity-media/elpais-hemeroteca-abad-19890705.webp",["https://elpais.com/diario/1989/07/05/espana/615592817_850215.html","Datos de la hemeroteca de El País"]],
 ["./entity-media/servimedia-hemeroteca-abad-19920307.webp",["https://www.servimedia.es/noticias/individuo-dispara-director-cronica-almeria/1410792909","Datos de la hemeroteca de Servimedia"]],
 ["./entity-media/eldiario-comunicado-psoe-cadiz-20260605.webp",["https://www.eldiario.es/andalucia/cadiz/psoe-cadiz-sale-defensa-senador-propone-esposa-jueza-paz-cargo-honorifico_1_13278741.html","Datos de la publicación de elDiario.es"]],
 ["./entity-media/f05-inventario-historico-reconciliacion.webp",["https://www.dondevantusimpuestos.com/datos/archivo-fuentes.json","Datos del archivo de fuentes de Dónde van tus impuestos"]],
 ["./entity-media/memorias-pez-referencia-harpercollins.webp",["https://www.ingeniodecomunicacion.com/harper-collins/2100_una_historia_del_futuro/dosier_de_prensa-2100_una_historia_del_futuro.pdf#page=3","Datos del dosier editorial de HarperCollins Ibérica"]],
 ["./entity-media/spyglass-scream-credito-productora.webp",["https://spyglassmediagroup.com/news/spyglass-media-group-partners-with-paramount-pictures-on-worldwide-distribution-of-scream","Datos del comunicado corporativo de Spyglass Media Group"]],
 ["./entity-media/adria-sola-pastor-credito-una-palabra.webp",["https://adriasolapastor.com/","Datos de la web profesional de Adrià Solà Pastor"]],
 ["./entity-media/bibliografia-ignacio-lopez-bru-11m.webp",["https://www.marcialpons.es/libros/las-cloacas-del-11-m/9788415819066/","Datos bibliográficos de Marcial Pons"]],
 ["./entity-media/lunaticoin-credito-seudonimo.webp",["https://lunaticoin.blog/","Datos del sitio público de Lunaticoin"]],
 ["./entity-media/bo-marruecos-ley-13-21.webp",["https://www.sgg.gov.ma/BO/bo_fr/2021/BO_7010_fr.pdf#page=22","Secrétariat général du Gouvernement · Reino de Marruecos"]],
 ["./entity-media/moncloa-ceuta-nota-c10399.webp",["https://www.lamoncloa.gob.es/consejodeministros/paginas/informes-y-comunicaciones-situacion-ceuta.aspx","Datos de la publicación de La Moncloa"]],
 ["./entity-media/moncloa-ceuta-expediente-20260909.webp",["https://www.lamoncloa.gob.es/consejodeministros/paginas/informes-y-comunicaciones-situacion-ceuta.aspx","Datos de la publicación de La Moncloa"]],
 ["./entity-media/inversion-racional-episodio-68.webp",["https://www.inversionracional.com/podcast/lorenzo-ramirez-marzo-2025/","Datos de Inversión Racional"]],
 ["./entity-media/inversion-racional-episodio-20240206.webp",["https://www.inversionracional.com/podcast/lorenzo-ramirez/","Datos de Inversión Racional"]],
 ["./entity-media/inversion-racional-episodio-f20.webp",["https://www.youtube.com/watch?v=meEH-MaGn24","Datos públicos de Inversión Racional Podcast"]],
 ["./entity-media/minimal-studio-design-talks-publicacion.webp",["https://www.youtube.com/watch?v=FVSBeP6L8lw","Datos de Minimal Studio · YouTube"]],
 ["./entity-media/una-palabra-episodio-f75.webp",["https://www.youtube.com/watch?v=MDoOxMDOJDc","Datos públicos del canal Adrià Solà Pastor"]],
 ["./entity-media/celtiberia-javier-torres-atlantida.webp",["https://www.celtiberia.net/es/biblioteca/?id=3063","Datos bibliográficos de Celtiberia.net"]],
 ["./entity-media/seem-sanchez-oro-estudios-medievales.webp",["https://medievalistas.es/magia-y-mundo-urbano-en-castilla-durante-el-siglo-xiii/","Datos bibliográficos de la Sociedad Española de Estudios Medievales"]],
 ["./entity-media/cocreadores-daniel-chapan-credito.webp",["https://www.cocreadores.com/rabino-daniel/","Datos de la ficha pública de Cocreadores"]],
 ["./entity-media/alicia-sanz-credito-comunicacion.webp",["https://aliciasanzagency.com/","Datos de Alicia Sanz Agency"]],
 ["./entity-media/cronica-libre-patricia-lopez-credito.webp",["https://www.cronicalibre.com/feminismo-y-sociedad/muere-patricia-lopez-periodista/","Datos de Crónica Libre"]],
 ["./entity-media/inversion-racional-daniel-baeza-credito.webp",["https://www.inversionracional.com/podcast/daniel-baeza-septiembre-2025/","Datos de Inversión Racional"]],
 ["./entity-media/alberto-iturralde-capital-radio-credito.webp",["https://www.capitalradio.es/audio/6a59e140c6b0e62290cbac98/144523419","Datos públicos de Capital Radio"]],
 ["./entity-media/bibliografia-tito-vivas-egipto.webp",["https://edicionesdelviento.es/es/inicio/283-guia-de-egipto-para-piramidologos-y-marcianos.html","Datos bibliográficos de Ediciones del Viento"]],
 ["./entity-media/bibliografia-ivan-martinez-base.webp",["https://editorialbase.es/libros/450","Datos bibliográficos de Editorial Base"]],
 ["./entity-media/bibliografia-luis-antequera-sekotia.webp",["https://grupoalmuzara.com/libro/9788419979155_ficha.pdf#page=1","Datos bibliográficos de Sekotia · Grupo Almuzara"]],
 ["./entity-media/bibliografia-miguel-de-lys-almuzara.webp",["https://editorialalmuzara.com/libro/cultura-geek","Datos bibliográficos de Editorial Almuzara"]],
 ["./entity-media/bibliografia-jose-maria-de-pablo-ciudadela.webp",["https://www.casadellibro.com/libro-la-cuarta-trama/9788415436737/15880552","Datos bibliográficos de Casa del Libro · Ciudadela"]],
 ["./entity-media/bibliografia-las-saunas-catalogo.webp",["https://www.casadellibro.com/libro-las-saunas-la-filmoteca-secreta-en-poder-de-pedro-sanchez/9798275864502/17893728","Datos bibliográficos de Casa del Libro"]],
 ["./entity-media/forestalia-comunicado-20261120.webp",["https://forestalia.com/2026/11/20/comunicado/","Datos del comunicado de Forestalia"]],
 ["./entity-media/asif-anexo-r5-donaciones-2018.webp",["https://www.asif.va/documenti/en/Regolamenti/EN-R5_Annex.pdf#page=15","Datos del anexo oficial de ASIF"]],
 ["./entity-media/bibliografia-hartmann-pervitin-2021.webp",["https://wmm.pic-mediaserver.de/index.php?a=202111_wmm2021011_S404_Hartmann&f=artikel","Datos bibliográficos de Wehrmedizinische Monatsschrift"]],
 ["./entity-media/bibliografia-max-frei-1982.webp",["https://shroud.com/pdfs/ssi03part3.pdf","Datos bibliográficos de Shroud Spectrum International"]],
 ["./entity-media/ginebra-lucum-comunicado-20211213.webp",["https://justice.ge.ch/justice/media/2021-12/pj-mp-communique-avoirs-detenus-ancien-roi-Espagne-2021-12-13.pdf#page=1","Datos del Ministerio Público de Ginebra"]],
 ["./entity-media/inist-bryant-1148555.webp",["https://pascal-francis.inist.fr/vibad/index.php?action=getRecordDetail&idt=1148555","Datos bibliográficos de Inist-CNRS"]],
 ["./entity-media/palquest-carta-nacional-palestina-1964.webp",["https://www.palquest.org/en/historictext/9613/palestine-national-qawmi-charter","Datos de PalQuest · Institute for Palestine Studies"]],
 ["./entity-media/pcpsr-cristianos-encuesta-2020.webp",["https://www.pcpsr.org/en/node/806","Datos de Palestinian Center for Policy and Survey Research"]]
]);
const pewPages=new Map([
 ["9","pew-judios-estados-unidos-2020-p9"], ["71","pew-practicas-judias-2020-p71"],
 ["161","pew-diversidad-politica-2020-p161"], ["171","pew-origen-judios-2020-p171"],
 ["199","pew-bienestar-judios-2020-p199"]
]);
for(const [id,item] of Object.entries(media)){
 const node=idMap.get(id);
 assert(node,"La imagen apunta a una entidad inexistente: "+id);
 assert(!["Persona anonimizada","Afirmación de entrevista","Alegación no verificada"].includes(node.kind), "Imagen improcedente en "+id);
 assert.equal(ctx.displayPhoto(node),item.image,"El lector de producción rechaza la imagen de "+id);
 const credit=new URL(item.source);
 const latorreUimp=id==="f99-lt"&&item.kind==="portrait"&&
  credit.href==="https://theconversation.com/jose-ignacio-latorre-experto-mundial-en-ia-y-cuantica-me-da-rabia-morirme-288856"&&
  item.image==="./entity-media/perfil-0140be849ad03997.webp"&&item.license==="CC BY 4.0"&&
  item.author==="The Conversation"&&item.provider===item.author;
 const commons=credit.origin==="https://commons.wikimedia.org"&&credit.pathname.startsWith("/wiki/File:");
 const museum=credit.origin==="https://clevelandart.org"&&/^\/art\/[a-z0-9.]+$/.test(credit.pathname)&&item.image.startsWith("./");
 const metId=credit.pathname.match(/^\/art\/collection\/search\/([0-9]+)$/)?.[1];
 const met=credit.origin==="https://www.metmuseum.org"&&metId&&item.image.startsWith("./entity-media/met-")&&item.image.endsWith("-"+metId+".webp");
 const ngaId=credit.pathname.match(/^\/artworks\/([0-9]+)-[a-z0-9-]+$/)?.[1];
 const nga=credit.origin==="https://www.nga.gov"&&ngaId&&item.image.startsWith("./entity-media/nga-")&&item.image.endsWith("-"+ngaId+".webp");
 const openCollection=(met||nga)&&item.license==="CC0 1.0"&&Boolean(item.author?.trim()&&item.caption?.trim());
 const munichFolio={"447":"223r","687":"342r"}[credit.searchParams.get("page")];
 const munichManuscript=credit.origin==="https://www.digitale-sammlungen.de"&&
  credit.pathname==="/en/view/bsb00003409"&&munichFolio&&
  item.image===`./entity-media/bsb-cod-hebr-95-${munichFolio}.webp`&&item.license==="PDM 1.0"&&
  item.author==="Salomón ben Sansón · Bayerische Staatsbibliothek, München";
 const alexandrinusFolio={
  "/library/verified-alexandrinus-luke-2":"45r",
  "/library/verified-alexandrinus-mark-6":"33r",
  "/library/verified-alexandrinus-john-18":"79v"
 }[credit.pathname];
 const alexandrinusFacsimile=credit.origin==="https://theosislibrary.com"&&alexandrinusFolio&&
  item.image===`./entity-media/alexandrinus-kenyon-1909-${alexandrinusFolio}.webp`&&item.license==="Public domain"&&
  item.author==="British Museum · edición facsimilar de Frederic G. Kenyon (1909) · Getty Research Institute";
 const sallierFacsimile=credit.origin==="https://cplorg.contentdm.oclc.org"&&
  credit.pathname==="/digital/collection/p4014coll9/id/5144/"&&
  item.image==="./entity-media/cleveland-sallier-i-lamina-liii.webp"&&item.license==="PDM 1.0"&&
  item.author==="E. A. Wallis Budge · British Museum · Cleveland Public Library Digital Gallery";
 const boeId=credit.searchParams.get("id")||"";
 const boe=credit.origin==="https://www.boe.es"&&credit.pathname==="/buscar/doc.php"&&
  /^BOE-[ATB]-[0-9]{4}-[0-9]+$/.test(boeId)&&
  item.image==="./entity-media/"+boeId.toLowerCase()+".webp"&&
  item.license==="Reutilización con atribución"&&
  item.author==="Basado en datos de la Agencia Estatal Boletín Oficial del Estado"&&
  /^Recorte de la edición del [0-9]{2}\/[0-9]{2}\/[0-9]{4}$/.test(item.caption||"");
 const consolidatedBoe=credit.pathname.match(/^\/buscar\/pdf\/([0-9]{4})\/(BOE-A-\1-[0-9]+)-consolidado\.pdf$/)?.[2];
 const article24=consolidatedBoe==="BOE-A-1978-31229"&&credit.hash==="#page=7"&&item.image==="./entity-media/boe-constitucion-articulo-24.webp";
 const boeExtract=credit.origin==="https://www.boe.es"&&consolidatedBoe&&/^#page=[1-9][0-9]*$/.test(credit.hash)&&
  (item.image===`./entity-media/${consolidatedBoe.toLowerCase()}.webp`||article24)&&item.license==="Reutilización con atribución"&&
  item.author==="Basado en datos de la Agencia Estatal Boletín Oficial del Estado"&&item.caption?.startsWith("Recorte del texto consolidado · ");
 const page=credit.hash.match(/^#page=([1-9][0-9]*)$/)?.[1];
 const boePublication=credit.pathname.match(/^\/boe\/dias\/([0-9]{4})\/([0-9]{2})\/([0-9]{2})\/pdfs\/(BOE-[ATB]-\1-[0-9]+)\.pdf$/);
 const boePublicationPage=credit.origin==="https://www.boe.es"&&boePublication&&page&&
  item.image===`./entity-media/${boePublication[4].toLowerCase()}-p${page}.webp`&&
  item.license==="Reutilización con atribución"&&item.author==="Basado en datos de la Agencia Estatal Boletín Oficial del Estado"&&
  item.caption?.startsWith(`Recorte de la edición del ${boePublication[3]}/${boePublication[2]}/${boePublication[1]} · `);
 const historicBoe=credit.pathname.match(/^\/boe\/dias\/([0-9]{4})\/([0-9]{2})\/([0-9]{2})\/pdfs\/([AT][0-9]+-[0-9]+)\.pdf$/);
 const boeArchive=credit.origin==="https://www.boe.es"&&historicBoe&&page&&
  item.image===`./entity-media/boe-${historicBoe[1]}-${historicBoe[2]}-${historicBoe[3]}-${historicBoe[4].toLowerCase()}-p${page}.webp`&&
  item.license==="Reutilización con atribución"&&item.author==="Basado en datos de la Agencia Estatal Boletín Oficial del Estado";
 const boeManosLimpias=credit.origin==="https://www.boe.es"&&
  credit.pathname==="/boe/dias/1995/05/10/pdfs/B08984-08990.pdf"&&page==="4"&&
  item.image==="./entity-media/boe-manos-limpias-1995-p4.webp"&&
  item.license==="Reutilización con atribución"&&item.author==="Basado en datos de la Agencia Estatal Boletín Oficial del Estado";
 const ceutaDelegation=credit.origin==="https://www.boe.es"&&
  credit.pathname==="/buscar/pdf/2026/BOE-A-2026-18149-consolidado.pdf"&&page==="5"&&
  item.image==="./entity-media/boe-a-2026-18149-delegacion-p5.webp"&&
  item.author==="Basado en datos de la Agencia Estatal Boletín Oficial del Estado"&&item.license==="Reutilización con atribución";
 const boeStc34=credit.origin==="https://www.boe.es"&&credit.pathname==="/boe/dias/1996/04/17/pdfs/T00003-00008.pdf"&&page==="1"&&
  /^\.\/entity-media\/boe-1996-04-17-t00003-00008-p1-(asensio|cronica)\.webp$/.test(item.image)&&
  item.license==="Reutilización con atribución"&&item.author==="Basado en datos de la Agencia Estatal Boletín Oficial del Estado";
 const gazetteRecord=credit.pathname.match(/^\/gazeta\/dias\/(1933\/09\/14|1934\/03\/06)\/pdfs\/(GMD-(?:1933-257|1934-65))\.pdf$/);
 const gazette=credit.origin==="https://www.boe.es"&&gazetteRecord&&page&&
  item.image===`./entity-media/boe-gaceta-${gazetteRecord[1].replaceAll("/","-")}-${gazetteRecord[2].toLowerCase()}-p${page}.webp`&&
  item.license==="Reutilización con atribución"&&item.author==="Basado en datos de la Agencia Estatal Boletín Oficial del Estado";
 const boeHerrero=credit.origin==="https://www.boe.es"&&
  credit.pathname==="/boe/dias/1994/10/06/pdfs/B16596-16672.pdf"&&page==="1"&&
  item.image==="./entity-media/boe-herrero-antena-3-1994-p1.webp"&&
  item.license==="Reutilización con atribución"&&item.author==="Basado en datos de la Agencia Estatal Boletín Oficial del Estado";
 const senateRecord=credit.pathname.match(/^\/legis([0-9]+)\/publicaciones\/pdf\/senado\/ds\/DS_C_\1_([0-9]+)\.PDF$/);
 const senate=credit.origin==="https://www.senado.es"&&senateRecord&&page&&
  item.image===`./entity-media/senado-ds-c-${senateRecord[1]}-${senateRecord[2]}-p${page}.webp`&&
  item.license==="Reutilización con atribución"&&item.author==="Senado de España";
 const senateSignature=credit.origin==="https://www.senado.es"&&
  credit.pathname==="/web/conocersenado/senadohistoria/senado18341923/senadores/fichasenador/index.html"&&
  credit.searchParams.get("id1")==="2915"&&item.image==="./entity-media/senado-zulueta-firma-2915.webp"&&
  item.license==="Public domain"&&item.author==="Pedro Juan de Zulueta y Ceballos · Archivo del Senado";
 const congressPhotoId=credit.searchParams.get("_fotonoticias_fotonId");
 const congressPhotoFile={
  3572:"pedro-banos-congreso-2021",
  4314:"mocion-congreso-2023",
  4822:"francisco-martinez-congreso-2024",
  4874:"marcelino-martin-blas-congreso-2024",
  4937:"villarejo-congreso-2024"
 }[congressPhotoId];
 const congressPhoto=/^\/(es|en|ca|gl)\/fotonoticias$/.test(credit.pathname)&&congressPhotoFile&&
  credit.searchParams.get("_fotonoticias_mvcPath")==="detalle"&&
  item.image===`./entity-media/${congressPhotoFile}.webp`&&/Fotonoticia del [0-9]{2}\/[0-9]{2}\/[0-9]{4}\./.test(item.caption||"");
 const congressProceedings=credit.pathname.match(/^\/public_oficiales\/L([0-9]+)\/CONG\/DS\/CI\/DSCD-\1-CI-([0-9]+)\.PDF$/);
 const congressExtract=congressProceedings&&page&&
  item.image===`./entity-media/congreso-dscd-${congressProceedings[1]}-ci-${congressProceedings[2]}-p${page}.webp`&&
  item.caption?.startsWith("Recorte de la edición oficial del ");
 const congressStill=credit.origin==="https://static.congreso.es"&&
  credit.pathname==="/audiovisual/video/leg12/361/12_000361_004/cortes/12_000361_004_0_17205_604521.mp4"&&
  credit.hash==="#t=6"&&item.image==="./entity-media/congreso-barcenas-2017.webp"&&
  item.caption?.startsWith("Fotograma del 26/06/2017. ");
 const congressStraperlo=credit.pathname==="/docu/PHist/docs/07repu/apendice_7_al_249.pdf"&&
  {"1":["p1"],"2":["p2-gassa","p2-daniel","p2-aurelio"],"3":["p3-galante"]}[page]?.some(suffix=>item.image===`./entity-media/congreso-straperlo-1935-${suffix}.webp`)&&
  item.caption?.startsWith("Recorte de la edición oficial del 25/10/1935. ");
 const congress=(credit.origin==="https://www.congreso.es"&&(congressPhoto||congressExtract||congressStraperlo)||congressStill)&&
  item.license==="Reutilización con atribución"&&item.author==="Congreso de los Diputados";
 const navarra=credit.origin==="https://gobiernoabierto.navarra.es"&&
  credit.pathname==="/sites/default/files/assets/files/informacion-juridica/res_1239_de_26_diciembre_2023_adjudicacion.pdf"&&
  page==="1"&&item.image==="./entity-media/navarra-resolucion-belate-1239-2023-p1.webp"&&
  item.license==="Reutilización con atribución"&&item.author==="Gobierno de Navarra · Dirección General de Obras Públicas e Infraestructuras";
 const pares=credit.origin==="https://pares.cultura.gob.es"&&credit.pathname==="/ParesBusquedas20/catalogo/description/12998084"&&
  item.image==="./entity-media/pares-carta-marques-denia-1518.webp"&&item.license==="Reutilización con atribución"&&
  item.author==="Ministerio de Cultura · Archivo General de Simancas · EST,LEG,5,319";
 const norwayReport=credit.origin==="https://www.regjeringen.no"&&
  credit.pathname==="/contentassets/dfe61a56c81946989cabf12f673e276d/no/pdfa/nou200020000006000dddpdfa.pdf"&&
  ["1","5","29"].includes(page)&&item.image===`./entity-media/archivo-noruega-nou-2000-6-p${page}.webp`&&
  item.license==="Public domain"&&item.author==="Comisión de investigación de Lillehammer"&&
  item.caption?.includes("NOU 2000:6");
 const borme=credit.origin==="https://www.boe.es"&&credit.pathname==="/diario_borme/txt.php"&&
  /^BORME-A-[0-9]{4}-[0-9]+-[0-9]+$/.test(boeId)&&
  item.image==="./entity-media/"+boeId.toLowerCase()+".webp"&&
  item.license==="Reutilización con atribución"&&
  item.author==="Basado en datos de la Agencia Estatal Boletín Oficial del Estado"&&
  /^Recorte de la edición del [0-9]{2}\/[0-9]{2}\/[0-9]{4} · (Asiento|Encabezado del asiento) [0-9]+$/.test(item.caption||"");
 const bormeIssue=credit.pathname.match(/^\/borme\/dias\/([0-9]{4})\/([0-9]{2})\/([0-9]{2})\/pdfs\/(BORME-A-\1-[0-9]+-[0-9]+)\.pdf$/);
 const bormeEntry=item.caption?.match(/\basiento ([0-9]+)\b/)?.[1];
 const bormePdf=credit.origin==="https://www.boe.es"&&bormeIssue&&page&&bormeEntry&&
  item.image===`./entity-media/${bormeIssue[4].toLowerCase()}-p${page}-${bormeEntry}.webp`&&
  item.license==="Reutilización con atribución"&&item.author==="Basado en datos de la Agencia Estatal Boletín Oficial del Estado"&&
  item.caption.startsWith(`Recorte de la edición del ${bormeIssue[3]}/${bormeIssue[2]}/${bormeIssue[1]} · `);
 const bormeLiquidator=credit.origin==="https://www.boe.es"&&
  credit.pathname==="/borme/dias/2010/01/25/pdfs/BORME-C-2010-1382.pdf"&&page==="1"&&
  item.image==="./entity-media/borme-c-2010-1382-p1.webp"&&item.license==="Reutilización con atribución"&&
  item.author==="Basado en datos de la Agencia Estatal Boletín Oficial del Estado";
 const bormeAldama=credit.origin==="https://www.boe.es"&&
  credit.pathname==="/borme/dias/2022/03/07/pdfs/BORME-A-2022-45-28.pdf"&&page==="43"&&
  item.image==="./entity-media/borme-aldama-apoderado-2022.webp"&&item.license==="Reutilización con atribución"&&
  item.author==="Basado en datos de la Agencia Estatal Boletín Oficial del Estado";
 const bormeDolset=credit.origin==="https://www.boe.es"&&
  credit.pathname==="/borme/dias/2008/05/28/pdfs/R16853-16854.pdf"&&page==="2"&&
  item.image==="./entity-media/borme-dolset-zed-2008-p2.webp"&&item.license==="Reutilización con atribución"&&
  item.author==="Basado en datos de la Agencia Estatal Boletín Oficial del Estado";
 const rijks=credit.origin==="https://id.rijksmuseum.nl"&&/^\/[0-9]+$/.test(credit.pathname)&&
  item.image.startsWith("./entity-media/rijksmuseum-")&&item.license==="Public domain";
 const articleId=credit.searchParams.get("id")||"";
 const plos=credit.origin==="https://journals.plos.org"&&credit.pathname==="/plosone/article"&&
  /^10\.1371\/journal\.pone\.[0-9]+$/.test(articleId)&&item.image.startsWith("./entity-media/plos-");
 const mdpi=credit.origin==="https://www.mdpi.com"&&/^\/[0-9]{4}-[0-9X]{4}\/[0-9]+\/[0-9]+\/[0-9]+$/.test(credit.pathname)&&
  /^\.\/entity-media\/(heritage|entropy|information)-/.test(item.image);
 const retractedSar=credit.origin==="https://www.mdpi.com"&&credit.pathname==="/2072-4292/14/20/5231"&&
  item.image==="./entity-media/remotesensing-biondi-malanga-05231-f4.webp"&&
  item.author==="Filippo Biondi y Corrado Malanga"&&item.caption?.includes("retractó en 2026");
 const nature=credit.origin==="https://www.nature.com"&&/^\/articles\/s[0-9-]+[a-z0-9]\/figures\/[0-9]+$/.test(credit.pathname)&&
  /^\.\/entity-media\/(scientific-reports|nature)-/.test(item.image);
 const natureSindoneHeading=credit.origin==="https://www.nature.com"&&credit.pathname==="/articles/s40494-026-02530-7.pdf"&&
  page==="1"&&item.image==="./entity-media/nature-sindone-2026-autoria.webp"&&
  item.author==="Rachel Freer-Waters y A. J. Timothy Jull"&&item.license==="CC BY 4.0";
 const springerFigure=credit.pathname.match(/^\/article\/10\.1007\/(s[0-9-]+)\/figures\/([1-9][0-9]*)$/);
 const springer=credit.origin==="https://link.springer.com"&&springerFigure&&
  item.image===`./entity-media/springer-${springerFigure[1]}-f${springerFigure[2]}.webp`;
 const whiteSands=credit.origin==="https://pmc.ncbi.nlm.nih.gov"&&credit.pathname==="/articles/PMC13666055/"&&
  credit.hash==="#F3"&&item.image==="./entity-media/science-advances-aeh0707-f3.webp";
 const frontiers=credit.origin==="https://www.frontiersin.org"&&
  /^\/journals\/marine-science\/articles\/10\.3389\/fmars\.[0-9]{4}\.[0-9]+\/full$/.test(credit.pathname)&&
  /^\.\/entity-media\/frontiers-[a-z0-9-]+\.webp$/.test(item.image);
 const textileMicrograph=credit.origin==="https://doi.org"&&credit.pathname==="/10.1051/shsconf/20151500010"&&
  item.image==="./entity-media/shsconf-shamir-00010-f2.webp"&&item.author==="Orit Shamir";
 const wadiQuarry=credit.origin==="https://web.ujaen.es"&&
  credit.pathname==="/investiga/egiptologia/journalarchitecture/downloads/JAEA4/JAEA4_Burgos_Laroze.pdf"&&page==="7"&&
  item.image==="./entity-media/jaea-wadi-jarf-galeria-f6.webp"&&item.license==="CC BY-NC 2.0"&&
  item.author==="Franck Burgos y Emmanuel Laroze · Journal of Ancient Egyptian Architecture 4 (2020)";
 const textileTable=credit.origin==="https://www.shs-conferences.org"&&
  credit.pathname==="/articles/shsconf/pdf/2015/02/shsconf_atsi2014_00010.pdf"&&page==="9"&&
  item.image==="./entity-media/shs-shamir-2015-en-gedi-tabla-1.webp"&&item.license==="CC BY 4.0"&&
  item.author==="Orit Shamir · SHS Web of Conferences 15, 00010 (2015)";
 const textileSeam=credit.origin==="https://www.shs-conferences.org"&&
  credit.pathname==="/articles/shsconf/pdf/2015/02/shsconf_atsi2014_00010.pdf"&&page==="8"&&
  item.image==="./entity-media/shs-shamir-00010-costuras-p8.webp"&&item.license==="CC BY 4.0"&&
  item.author==="Orit Shamir · SHS Web of Conferences 15, 00010 (2015)";
 const koenigHeading=credit.origin==="https://docserv.uni-duesseldorf.de"&&
  credit.pathname==="/servlets/DerivateServlet/Derivate-74266/K%C3%B6nig_Some.pdf"&&page==="2"&&
  item.image==="./entity-media/hhu-koenig-02959-6-p2.webp"&&item.license==="CC BY 4.0"&&
  item.author==="Lisa König, Ronja Schmölders, Marcel Jühling, Alexandra Reckert, Anna Heger y Stefanie Ritz-Timme";
 const textileStudy=credit.origin==="https://doi.org"&&(
  (credit.pathname==="/10.1051/shsconf/20151500008"&&item.image==="./entity-media/shsconf-barta-00008-portada.webp")||
  (credit.pathname==="/10.1051/shsconf/20151500007"&&item.image==="./entity-media/shsconf-sanchez-00007-portada.webp"));
 const galileeStudy=credit.origin==="https://hts.org.za"&&credit.pathname==="/index.php/hts/article/view/3398/8356"&&
  item.image==="./entity-media/hts-hakkinen-galilea-a3398.webp"&&item.author==="Sakari Häkkinen"&&item.license==="CC BY 2.0"&&
  item.caption?.startsWith("Recorte del título");
 const fenstantonAsset={"8":"ingham","72":"duhig","79":"enterramiento-4926"}[page];
 const fenstanton=credit.origin==="https://archaeologydataservice.ac.uk"&&
  credit.pathname==="/catalogue/adsdata/arch-7045-1/dissemination/CRF2345_AlbionArchaeology_Fenstanton_archivereport_2021-80.pdf"&&
  fenstantonAsset&&item.image===`./entity-media/ads-fenstanton-${fenstantonAsset}-p${page}.webp`&&
  item.author==="Albion Archaeology"&&item.provider==="Archaeology Data Service · DOI 10.5284/1139489";
 const intCal20=credit.origin==="https://storre.stir.ac.uk"&&
  credit.pathname==="/bitstream/1893/30981/1/intcal20_northern_hemisphere_radiocarbon_age_calibration_curve_055_cal_kbp.pdf"&&
  page==="20"&&item.image==="./entity-media/radiocarbon-intcal20-fig4.webp"&&
  item.author==="Paula J. Reimer y colaboradores"&&item.caption?.startsWith("Figura 4 de Reimer et al. (2020)");
 const sarRetraction=credit.origin==="https://www.mdpi.com"&&credit.pathname==="/2072-4292/18/16/2679"&&
  item.image==="./entity-media/remotesensing-retractacion-2679.webp"&&
  item.author==="Filippo Biondi y Corrado Malanga"&&item.caption?.startsWith("Encabezado del aviso de retractación");
 const barcacciaArticle=credit.pathname==="/articles/srep14484"&&item.image==="./entity-media/scientific-reports-barcaccia-14484-portada.webp";
 const barcacciaCorrection=credit.pathname==="/articles/s41598-021-85973-1"&&item.image==="./entity-media/scientific-reports-barcaccia-correccion-85973.webp";
 const barcaccia=credit.origin==="https://www.nature.com"&&(barcacciaArticle||barcacciaCorrection)&&
  item.author==="Gianni Barcaccia y colaboradores"&&item.caption?.startsWith("Encabezado de");
 const cadizSeaLevel=credit.origin==="https://rodin.uca.es"&&
  credit.pathname==="/xmlui/bitstream/handle/10498/33771/OA_2024_0740.pdf"&&["1","9"].includes(page)&&
  item.image===`./entity-media/estudio-caporizzo-cadiz-2024-p${page}.webp`;
 const kenDark=credit.origin==="https://doi.org"&&credit.pathname==="/10.1017/S0022046920002559"&&
  item.image==="./entity-media/cambridge-ken-dark-stones-2021.webp"&&item.author==="Ken Dark";
 const brock=credit.origin==="https://doi.org"&&credit.pathname==="/10.1017/S0075435821000344"&&
  item.image==="./entity-media/cambridge-brock-tiber-figura-1.webp"&&item.author==="Andrea L. Brock";
 const karapanagiotis=credit.origin==="https://www.mdpi.com"&&credit.pathname==="/2673-7248/5/1/8"&&
  item.image==="./entity-media/textiles-karapanagiotis-5010008.webp"&&item.author==="Ioannis Karapanagiotis";
 const hatnubPaper=credit.origin==="https://egittolizzando.altervista.org"&&
  credit.pathname==="/wp-content/uploads/2020/05/The-ramp-at-Hatnub-quarry-no-solution-for-pyramids.pdf"&&
  page==="1"&&item.image==="./entity-media/palarch-brichieri-hatnub-2019-portada.webp"&&
  item.author==="Stephen Brichieri-Colombi"&&item.license==="Reutilización con atribución";
 const corkeWebster=credit.origin==="https://kclpure.kcl.ac.uk"&&
  credit.pathname==="/ws/portalfiles/portal/198570192/BY_WHOM_WERE_CORKE_WEBSTER_Publishedonline10January2023_GOLD_VoR_CC_BY_.pdf"&&
  page==="2"&&item.image==="./entity-media/oup-corke-webster-gtac041.webp"&&item.author==="James Corke-Webster";
 const villamizarNote=credit.origin==="https://revistas.usal.es"&&
  credit.pathname==="/uno/index.php/Studia_Historica/es/article/download/shhmo201941271101/21520/74321"&&page==="12"&&
  item.image==="./entity-media/usal-perez-alvarez-villamizar-p82.webp"&&item.license==="CC BY-NC-SA 4.0"&&
  item.author==="María José Pérez Álvarez";
 const gobekliBurials=credit.origin==="https://journals.plos.org"&&credit.pathname==="/plosone/article/file"&&
  articleId==="10.1371/journal.pone.0358979"&&credit.searchParams.get("type")==="printable"&&page==="1"&&
  item.image==="./entity-media/plosone-gresky-clare-2026-autoria.webp"&&item.license==="CC BY 4.0"&&
  item.author==="Julia Gresky y Lee Clare";
 const article=gobekliBurials||villamizarNote||galileeStudy||hatnubPaper||wadiQuarry||textileTable||textileSeam||koenigHeading||((corkeWebster||plos||mdpi||retractedSar||nature||natureSindoneHeading||springer||whiteSands||frontiers||textileMicrograph||textileStudy||fenstanton||intCal20||sarRetraction||barcaccia||cadizSeaLevel||kenDark||brock||karapanagiotis)&&
  item.license==="CC BY 4.0"&&Boolean(item.author?.trim()&&item.caption?.trim()));
 const celex=credit.searchParams.get("uri")||"";
 const eu=credit.origin==="https://eur-lex.europa.eu"&&credit.pathname==="/legal-content/ES/TXT/"&&
  /^CELEX:[35][0-9]{4}(R|IP)[0-9]{4}$/.test(celex)&&
  item.image==="./entity-media/eur-lex-"+celex.slice(6).toLowerCase()+".webp"&&
  item.license==="Reutilización con atribución"&&item.author==="Unión Europea"&&Boolean(item.caption?.trim());
 const euCharter=credit.origin==="https://eur-lex.europa.eu"&&credit.pathname==="/legal-content/ES/TXT/PDF/"&&
  celex==="CELEX:12016P/TXT"&&page==="9"&&item.image==="./entity-media/eulex-carta-derechos-art19-p9.webp"&&
  item.author==="Unión Europea"&&item.license==="Reutilización con atribución";
 const euBaud=credit.origin==="https://eur-lex.europa.eu"&&credit.pathname==="/eli/C/2026/2522/oj/eng/pdf"&&
  page==="1"&&item.image==="./entity-media/eur-lex-baud-consejo-t-169-26.webp"&&
  item.license==="Reutilización con atribución"&&item.author==="Unión Europea";
 const israelBasicLaw=credit.origin==="https://fs.knesset.gov.il"&&credit.pathname==="/20/law/20_lsr_504220.pdf"&&
  page==="2"&&item.image==="./entity-media/knesset-ley-basica-art4-lenguas-2018.webp"&&
  item.license==="Public domain"&&item.author==="Knéset de Israel";
 const whiteHouse=credit.origin==="https://www.whitehouse.gov"&&
  credit.pathname==="/wp-content/uploads/2025/12/2025-National-Security-Strategy.pdf"&&
  item.image==="./entity-media/casa-blanca-nss-2025.webp";
 const usaid=credit.origin==="https://oig.usaid.gov"&&/^\/node\/[0-9]+$/.test(credit.pathname)&&
  /^\.\/entity-media\/usaid-oig-[0-9a-z-]+\.webp$/.test(item.image);
 const gao=credit.origin==="https://files.gao.gov"&&/^\/reports\/GAO-[0-9-]+\/index\.html$/.test(credit.pathname)&&
  /^\.\/entity-media\/gao-[a-z0-9-]+\.webp$/.test(item.image);
 const govStatute=credit.pathname.match(/^\/content\/pkg\/STATUTE-([0-9]+)\/pdf\/STATUTE-\1-Pg([0-9]+)\.pdf$/);
 const govRegister=credit.pathname.match(/^\/content\/pkg\/FR-([0-9]{4}-[0-9]{2}-[0-9]{2})\/pdf\/FR-\1\.pdf$/);
 const govPresidential=credit.pathname.match(/^\/content\/pkg\/DCPD-([0-9]+)\/pdf\/DCPD-\1\.pdf$/);
 const govFile=govStatute?`statut-${govStatute[1]}-p${govStatute[2]}`:
  govRegister?`fr-${govRegister[1]}`:govPresidential?`dcpd-${govPresidential[1]}`:"";
 const govinfo=credit.origin==="https://www.govinfo.gov"&&govFile&&/^#page=[1-9][0-9]*$/.test(credit.hash)&&
  item.image===`./entity-media/govinfo-${govFile}.webp`;
 const campDavid=credit.origin==="https://www.govinfo.gov"&&
  credit.pathname==="/content/pkg/WCPD-2000-07-31/pdf/WCPD-2000-07-31-Pg1672-3.pdf"&&credit.hash==="#page=1"&&
  item.image==="./entity-media/govinfo-wcpd-camp-david-2000.webp";
 const dojTestimony=credit.origin==="https://oig.justice.gov"&&credit.pathname==="/sites/default/files/2019-12/t1220_0.pdf"&&
  credit.hash==="#page=1"&&item.image==="./entity-media/doj-oig-testimonio-horowitz-2012.webp";
 const fecFiling=credit.origin==="https://docquery.fec.gov"&&credit.pathname==="/pdf/644/202603129837939644/202603129837939644.pdf"&&
  credit.hash==="#page=1"&&item.image==="./entity-media/fec-schedule-e-202603129837939644.webp"&&
  item.author==="Federal Election Commission"&&item.caption?.startsWith("Encabezado del formulario federal");
 const fecExcerptName=item.image.match(/^\.\/entity-media\/(fec-[a-z0-9-]+)\.webp$/)?.[1];
 const fecExcerpt=credit.origin==="https://docquery.fec.gov"&&
  fecExcerptSources.get(fecExcerptName)===credit.pathname+credit.hash&&
  item.author==="Federal Election Commission"&&item.caption?.startsWith("Recorte del asiento federal");
 const fecCycleCommittee=credit.pathname.match(/^\/data\/committee\/(C00441949|C00799031)\/$/)?.[1];
 const fecCycleSummary=credit.origin==="https://www.fec.gov"&&fecCycleCommittee&&credit.searchParams.get("cycle")==="2026"&&
  item.image===`./entity-media/fec-${fecCycleCommittee.toLowerCase()}-balance-ciclo-2026.webp`&&
  item.author==="Federal Election Commission"&&item.caption?.startsWith("Resumen visual de La Telaraña elaborado con los datos agregados de la FEC ");
 const fecFundSummary=credit.origin==="https://docquery.fec.gov"&&
  credit.pathname==="/pdf/276/202511189792631276/202511189792631276.pdf"&&page==="2"&&
  item.image==="./entity-media/fec-jstreetfund-2025-octubre-p2.webp"&&item.author==="Federal Election Commission";
 const fecCommittee=credit.origin==="https://docquery.fec.gov"&&page==="1"&&
  fecCommitteeFilings.get(fecExcerptName)===credit.pathname&&item.author==="Federal Election Commission"&&
  item.caption?.startsWith("Recorte del encabezado y la denominación de ");
 const eisenhowerArchive=credit.origin==="https://www.eisenhowerlibrary.gov"&&
  credit.pathname==="/sites/default/files/research/online-documents/presidential-appointment-books/1956/april-1956.pdf"&&
  credit.hash==="#page=28"&&item.image==="./entity-media/archivo-eisenhower-artajo-1956-p28.webp"&&
  item.author==="Oficina del presidente de Estados Unidos / Eisenhower Presidential Library";
 const rossiniOpinion=credit.origin==="https://www.govinfo.gov"&&
  credit.pathname==="/content/pkg/USCOURTS-dcd-1_08-mj-00692/pdf/USCOURTS-dcd-1_08-mj-00692-0.pdf"&&page==="1"&&
  item.image==="./entity-media/govinfo-rossini-08-692-p1.webp"&&item.author==="U.S. District Court for the District of Columbia";
 const dojUsaidReport=credit.pathname==="/criminal/media/1425226/dl"&&page==="52"&&
  /^\.\/entity-media\/doj-usaid-(?:caso-resumen|watson|barnes|britt|young)-2025\.webp$/.test(item.image);
 const dojApprioAgreement=credit.pathname==="/criminal/media/1413956/dl"&&page==="1"&&
  item.image==="./entity-media/doj-usaid-apprio-2025.webp";
 const dojUsaid=credit.origin==="https://www.justice.gov"&&(dojUsaidReport||dojApprioAgreement)&&
  item.author==="U.S. Department of Justice · Criminal Division";
 const fedTriffin=credit.origin==="https://fraser.stlouisfed.org"&&
  credit.pathname==="/files/docs/historical/nara/bog_minutes/19591110_Minutes.pdf"&&page==="3"&&
  item.image==="./entity-media/fed-archivo-triffin-1959.webp"&&
  item.author==="Junta de Gobernadores de la Reserva Federal / National Archives";
 const fedFleet=credit.origin==="https://www.federalreserve.gov"&&
  credit.pathname==="/boarddocs/press/orders/2004/20040308/attachment.pdf"&&page==="1"&&
  item.image==="./entity-media/fed-fusion-bank-of-america-fleet-2004.webp"&&
  item.author==="Junta de Gobernadores de la Reserva Federal";
 const clintonForum=credit.origin==="https://www.govinfo.gov"&&
  credit.pathname==="/content/pkg/PPP-2000-book3/pdf/PPP-2000-book3-doc-pg2838.pdf"&&page==="1"&&
  item.image==="./entity-media/govinfo-clinton-israel-forum-2001.webp"&&
  item.author==="Oficina del Registro Federal / National Archives";
 const blaschkeReport=credit.origin==="https://prologue.blogs.archives.gov"&&
  credit.pathname==="/hitlers-teeth-upper-jaw/"&&item.image==="./entity-media/nara-rg319-blaschke-1946.webp"&&
  item.author==="Ejército de los Estados Unidos · National Archives, RG 319";
 const independentExpenditure=credit.origin==="https://www.govinfo.gov"&&
  credit.pathname==="/content/pkg/CFR-2025-title11-vol1/pdf/CFR-2025-title11-vol1-sec100-16.pdf"&&page==="1"&&
  item.image==="./entity-media/govinfo-cfr-title11-10016-p1.webp"&&item.author==="Office of the Federal Register · GovInfo";
 const fecAdvisory=credit.origin==="https://www.fec.gov"&&credit.pathname==="/files/legal/aos/2010-11/AO-2010-11.pdf"&&
  page==="1"&&item.image==="./entity-media/fec-dictamen-2010-11-p1.webp"&&item.author==="Federal Election Commission";
 const fedFischerG30=credit.origin==="https://www.federalreserve.gov"&&
  credit.pathname==="/newsevents/speech/files/fischer20161009a.pdf"&&page==="1"&&
  item.image==="./entity-media/fed-fischer-g30-2016-p1.webp"&&
  item.author==="Stanley Fischer · Board of Governors of the Federal Reserve System";
 const nasaEclipse=credit.origin==="https://eclipse.gsfc.nasa.gov"&&
  credit.pathname==="/5MCLEmap/0001-0100/LE0033-04-03P.gif"&&item.image==="./entity-media/nasa-esp-meeus-eclipse-0033-04-03.webp"&&
  item.author==="Eclipse map/figure/table/predictions courtesy of Fred Espenak, NASA/Goddard Space Flight Center, from eclipse.gsfc.nasa.gov.";
 const nurembergTranscript=credit.origin==="https://nuremberg.law.harvard.edu"&&
  credit.pathname==="/transcripts/1-transcript-for-nmt-1-medical-case"&&credit.searchParams.get("seq")==="2318"&&
  item.image==="./entity-media/harvard-nmt01-brandt-1947-p2301.webp"&&
  item.author==="U.S. Military Tribunal I · Harvard Law School Library, Historical & Special Collections";
 const dojAlKassarVerdict=credit.origin==="https://www.justice.gov"&&
  credit.pathname==="/archive/usao/nys/pressreleases/November08/alkassarmorenoverdictpr%20.pdf"&&page==="1"&&
  item.image==="./entity-media/doj-veredicto-al-kassar-2008.webp"&&
  item.author==="U.S. Department of Justice · U.S. Attorney for the Southern District of New York";
 const stateBriefing=credit.origin==="https://2021-2025.state.gov"&&
  credit.pathname==="/briefings/department-press-briefing-november-15-2022/"&&
  item.image==="./entity-media/state-briefing-20221115.webp"&&item.author==="U.S. Department of State";
 const federalReference=federalRecordSources.get(item.image);
 const federalRecord=federalReference?.[0]===credit.href&&federalReference[1]===item.author;
 const fedBricker=id==="libro-libertad-igualdad-jesse-bricker"&&item.kind==="portrait"&&
  credit.href==="https://www.federalreserve.gov/econres/jesse-bricker.htm"&&
  item.image==="./entity-media/perfil-74ebef75eb0f2c17.webp"&&
  item.author==="Board of Governors of the Federal Reserve System"&&item.provider===item.author;
 const federal=(fedBricker||dojAlKassarVerdict||nurembergTranscript||nasaEclipse||fedFischerG30||independentExpenditure||fecAdvisory||blaschkeReport||whiteHouse||usaid||gao||govinfo||campDavid||dojTestimony||fecFiling||fecExcerpt||fecFundSummary||fecCycleSummary||fecCommittee||eisenhowerArchive||rossiniOpinion||dojUsaid||fedTriffin||fedFleet||clintonForum||stateBriefing||federalRecord)&&
  item.license==="Public domain"&&Boolean(item.author?.trim()&&item.caption?.trim());
 const loc=credit.origin==="https://www.loc.gov"&&credit.pathname==="/item/03009965/"&&
  item.image==="./entity-media/archivo-stoughton-1893.webp"&&item.license==="Public domain"&&
  Boolean(item.author?.trim()&&item.caption?.trim());
 const historicalPlate=credit.origin==="https://beatrice1838.org"&&credit.pathname==="/source-records/plate-sarc"&&
  item.image==="./entity-media/archivo-sarcofago-micerinos-1840.webp";
 const vysePage=credit.origin==="https://beatrice1838.org"&&credit.pathname==="/source-records/v84"&&
  item.image==="./entity-media/archivo-vyse-1840-p84.webp"&&item.author==="Richard William Howard Vyse";
 const lucian=credit.origin==="https://archive.org"&&
  credit.pathname==="/details/worksoflucianofs04luciuoft/page/78/mode/2up"&&
  item.image==="./entity-media/archivo-muerte-peregrino-1905.webp";
 const misson=credit.origin==="https://www.gutenberg.org"&&credit.pathname==="/ebooks/57005"&&
  item.image==="./entity-media/archivo-capitan-misson-1728.webp";
 const upham=credit.origin==="https://archive.org"&&credit.pathname==="/details/cihm_34248/page/n102/mode/1up"&&
  item.image==="./entity-media/archivo-witch-cake-upham-1867.webp";
 const treaty=credit.origin==="https://liberatedafricans.org"&&credit.pathname==="/databases/source_details_AL.php"&&
  credit.searchParams.get("ObjectID")==="23"&&item.image==="./entity-media/archivo-tratado-hispanobritanico-1817.webp";
 const lausanne=credit.origin==="https://treaties.un.org"&&credit.pathname==="/doc/publication/unts/lon/volume%2028/v28.pdf"&&
  credit.hash==="#page=12"&&item.image==="./entity-media/archivo-lausana-1924.webp";
 const unRecord=credit.pathname.match(/^\/record\/([1-9][0-9]+)$/)?.[1];
 const unDocument=credit.origin==="https://digitallibrary.un.org"&&unRecord&&item.image===`./entity-media/onu-${unRecord}.webp`&&
  item.author==="Naciones Unidas"&&/^Recorte de la edición oficial en (español|inglés)\. /.test(item.caption||"");
 const iaeaReport=credit.pathname.match(/^\/sites\/default\/files\/(?:documents\/)?gov-?([0-9]{4})-([0-9]+)\.pdf$/);
 const iaea=credit.origin==="https://www.iaea.org"&&iaeaReport&&page==="1"&&
  item.image===`./entity-media/iaea-gov${iaeaReport[1]}-${iaeaReport[2]}.webp`&&
  item.license==="Reutilización con atribución"&&item.author==="Organismo Internacional de Energía Atómica"&&
  item.caption?.startsWith(`Recorte del informe GOV/${iaeaReport[1]}/${iaeaReport[2]}, desclasificado el `);
 const riDecision=credit.pathname.match(/^\/Decisions\/([0-9]{2}-[0-9]+)\.pdf$/)?.[1];
 const riId=riDecision||(credit.pathname==="/Opinions/13-135%2C%20136%2C%20137.pdf"&&"13-135-136-137");
 const riJudiciary=credit.origin==="https://www.courts.ri.gov"&&riId&&page&&item.provider==="Rhode Island Judiciary"&&
  (item.image===`./entity-media/archivo-ri-${riId}.webp`||item.image===`./entity-media/archivo-ri-${riId}-p${page}.webp`);
 const abrahamAccords=credit.origin==="https://trumpwhitehouse.archives.gov"&&
  credit.pathname==="/wp-content/uploads/2020/09/ABRAHAM-ACCORDS-DECLARATION.pdf"&&credit.hash==="#page=1"&&
  item.image==="./entity-media/archivo-acuerdos-abraham-2020.webp";
 const archivePage=credit.pathname.match(/^\/details\/(3eddialoguesofpl03plat|dialoguesofplat04plat|worksofflaviusjo1890jose|livesoftwelvecsa00suet|lettersofyounger00plinuoft|chronicaminorasa09momm|in\.ernet\.dli\.2015\.39829|spicilegiumsyria00cureuoft|annalstacitus00magoog|history00taci)\/page\/([1-9][0-9]*)\/mode\/1up$/);
 const archiveBook=credit.origin==="https://archive.org"&&archivePage&&/^\.\/entity-media\/archivo-(platon|josefo|suetonio|plinio|mommsen|polibio|cureton|tacito)-/.test(item.image)&&
  item.image.endsWith(`-${archivePage[2]}.webp`)&&item.provider.includes("Internet Archive");
 const agapius=credit.origin==="https://archive.org"&&credit.pathname==="/details/patrologiaorient07pariuoft/page/471/mode/1up"&&
  item.image==="./entity-media/archivo-agapio-testimonium-471.webp"&&item.provider==="Patrologia Orientalis VII · Internet Archive";
 const patristicPage=credit.origin==="https://archive.org"&&item.provider.endsWith(" · Internet Archive")&&(
  (credit.pathname==="/details/antenicenefather0001reva/page/244/mode/1up"&&item.image==="./entity-media/archivo-justino-dialogo-trifon-244.webp")||
  (credit.pathname==="/details/sevenecumenicalc00perc/page/401/mode/1up"&&item.image==="./entity-media/archivo-percival-trullo-401.webp"));
 const artBible=credit.origin==="https://archive.org"&&credit.pathname==="/details/artbiblecomprisi00lond/page/n1125/mode/1up"&&
  item.image==="./entity-media/archivo-artbible-marcos-1125.webp"&&item.provider==="Internet Archive";
 const tacitus=credit.origin==="https://www.loc.gov"&&credit.pathname==="/resource/gdcebookspublic.2019452794/"&&
  credit.searchParams.get("sp")==="77"&&item.image==="./entity-media/archivo-tacito-anales-15-44.webp"&&
  item.license==="CC BY 3.0"&&Boolean(item.author?.trim()&&item.caption?.trim());
 const chevalierPage=credit.pathname.match(/^\/details\/tudecritiquesur00chevgoog\/page\/(n76|n87)\/mode\/1up$/)?.[1];
 const chevalier=credit.origin==="https://archive.org"&&chevalierPage&&
  item.image===`./entity-media/archivo-chevalier-${chevalierPage==="n76"?"memorandum":"clemente"}-${chevalierPage}.webp`&&
  item.author?.endsWith("edición de Ulysse Chevalier")&&item.provider.includes("Internet Archive");
 const berghoeffer=credit.origin==="https://ubdocs.aau.at"&&credit.pathname==="/open/voll/altbestand/AC06384322.pdf"&&
  item.author==="Christian Wilhelm Berghoeffer"&&(
   (page==="241"&&/^\.\/entity-media\/archivo-berghoeffer-(jeannette|isabella|babette|julie|henriette)-p241\.webp$/.test(item.image))||
   (page==="207"&&item.image==="./entity-media/archivo-berghoeffer-contrato-1810-p207.webp"));
 const salemJuryWarrant=credit.origin==="https://digitalarchives.sec.state.ma.us"&&
  credit.pathname==="/uncategorised/SO_b5e39fab-01f1-4921-89ec-cfb5daf5b079/"&&
  item.image==="./entity-media/archivo-massachusetts-salem-oat-1692.webp";
 const romanClassics=credit.origin==="https://archive.org"&&item.provider==="Internet Archive"&&(
  (credit.pathname==="/download/mtulliciceronis00maigoog/mtulliciceronis00maigoog.pdf"&&page==="245"&&
   item.image==="./entity-media/archivo-ciceron-proletarios-174.webp"&&item.author==="Marco Tulio Cicerón · edición de Angelo Mai, 1822")||
  (credit.pathname==="/download/dionysihalicarna04dioniala/dionysihalicarna04dioniala.pdf"&&page==="275"&&
   item.image==="./entity-media/archivo-jacoby-dionisio-xv-259.webp"&&item.author==="Dionisio de Halicarnaso · edición de Karl Jacoby, 1905"));
 const finke=credit.origin==="https://archive.org"&&
  credit.pathname==="/download/papsttumundunte02finkgoog/papsttumundunte02finkgoog.pdf"&&page==="760"&&
  /^\.\/entity-media\/archivo-finke-(guillaume-bos|arnaud-sabbatier)-323\.webp$/.test(item.image)&&
  item.author==="Heinrich Finke · edición de 1907"&&item.provider==="Internet Archive";
 const spanishCourtExcerpt=item.provider==="Resolución judicial española · artículo 13 del TRLPI"&&
  credit.href===spanishCourtExcerptSources.get(item.image.match(/^\.\/entity-media\/([a-z0-9-]+)\.webp$/)?.[1]);
 const israelCourtDecision=credit.origin==="https://supremedecisions.court.gov.il"&&
  credit.pathname==="/Home/Download"&&credit.searchParams.get("path")==="NetVerdicts/2026/6/29/2025-6-8136-40-2"&&
  credit.searchParams.get("fileName")==="007780149f010000090037f6b23eb6f6"&&credit.searchParams.get("type")==="4"&&
  page==="1"&&item.image==="./entity-media/archivo-tji-hcj-8136-31082-p1.webp"&&
  item.author==="Tribunal Supremo de Israel"&&item.provider==="Resolución judicial israelí · artículo 6 de la Ley de Derecho de Autor";
 const historical=(historicalPlate||vysePage||lucian||misson||upham||treaty||lausanne||unDocument||riJudiciary||abrahamAccords||archiveBook||agapius||patristicPage||artBible||chevalier||berghoeffer||salemJuryWarrant||romanClassics||finke||spanishCourtExcerpt||israelCourtDecision)&&item.license==="Public domain"&&Boolean(item.author?.trim()&&item.caption?.trim());
 const ukCourt=credit.origin==="https://www.judiciary.uk"&&
  credit.pathname==="/wp-content/uploads/2023/10/Zu-Sayn-Wittgenstein-Sayn-v-De-Borbon-Y-Borbon-judgment-060923.pdf"&&
  credit.hash==="#page=1"&&item.image==="./entity-media/judicatura-uk-corinna-2023-ewhc-2478.webp"&&
  item.license==="OGL 3"&&item.author==="Courts and Tribunals Judiciary / Crown copyright";
 const ukOpenJustice=credit.origin==="https://caselaw.nationalarchives.gov.uk"&&credit.pathname==="/ewhc/comm/2025/355/data.pdf"&&
  (page==="1"||page==="2")&&item.image===`./entity-media/uk-2025-ewhc-355-p${page}.webp`&&
  item.license==="OJL 2.0"&&item.author==="High Court of Justice / Crown copyright"&&
  item.caption?.endsWith("Contains information licensed under the Open Justice - Licence v2.0.");
 const cnmvDelisting=credit.origin==="https://www.cnmv.es"&&
  credit.pathname==="/webservices/verdocumento/ver"&&credit.searchParams.get("t")==="{ab5ea02b-da36-4497-b207-50f050aefb3a}"&&
  page==="1"&&item.image==="./entity-media/cnmv-tubos-reunidos-3412-p1.webp"&&
  item.author==="Comisión Nacional del Mercado de Valores"&&item.license==="Public domain";
 const ukParliamentQuote=credit.origin==="https://questions-statements.parliament.uk"&&
  credit.pathname==="/written-questions/detail/2018-11-27/196177"&&
  item.image==="./entity-media/parlamento-britanico-196177-extracto.webp"&&
  item.author==="UK Parliament · Sir Alan Duncan"&&item.license==="OPL 3.0"&&
  item.caption?.startsWith("Extracto de la respuesta parlamentaria 196177 maquetado para esta ficha.");
 const ukCssf=credit.origin==="https://assets.publishing.service.gov.uk"&&
  credit.pathname==="/government/uploads/system/uploads/attachment_data/file/1040994/conflict-stability-and-security-fund-annual-report-2020-2021.pdf"&&
  credit.hash==="#page=1"&&item.image==="./entity-media/govuk-cssf-informe-2020-21.webp"&&
  item.license==="OGL 3"&&item.author==="Gobierno del Reino Unido / Crown copyright";
 const moncloaYak=credit.origin==="https://www.lamoncloa.gob.es"&&
  credit.pathname==="/consejodeministros/referencias/documents/2007/refc20070525.pdf"&&
  page==="22"&&item.image==="./entity-media/moncloa-yak42-2007-p22.webp"&&
  item.author==="Origen de los datos: sitio web de lamoncloa.gob.es"&&item.license==="Reutilización con atribución";
 const pewAmericanJews=credit.origin==="https://www.pewresearch.org"&&
  credit.pathname==="/wp-content/uploads/sites/20/2021/05/PF_05.11.21_Jewish.Americans.pdf"&&
  pewPages.has(page)&&item.image===`./entity-media/${pewPages.get(page)}.webp`&&
  item.author==="“Jewish Americans in 2020.” Pew Research Center, Washington, D.C. (May 11, 2021)"&&
  item.license==="Reutilización con atribución";
 const pewReligiousMajorities=credit.origin==="https://www.pewresearch.org"&&
  credit.pathname==="/wp-content/uploads/sites/20/2025/06/PR_2025.06.09_global-religious-change_report.pdf"&&page==="17"&&
  item.image==="./entity-media/pew-religiones-mayorias-2020-p17.webp"&&
  item.author==="“How the Global Religious Landscape Changed From 2010 to 2020.” Pew Research Center, Washington, D.C. (June 9, 2025)"&&
  item.license==="Reutilización con atribución";
 const moncloaExtract=credit.origin==="https://www.lamoncloa.gob.es"&&
  item.author==="Origen de los datos: sitio web de lamoncloa.gob.es"&&item.license==="Reutilización con atribución"&&(
   (credit.pathname==="/consejodeministros/ruedas/Documents/2020/03.11.2020%20%282%29.pdf"&&page==="5"&&
    item.image==="./entity-media/moncloa-prestamos-air-europa-2020-p5.webp")||
   (credit.pathname==="/consejodeministros/referencias/documents/2008/refc20080606.pdf"&&page==="37"&&
    item.image==="./entity-media/moncloa-extradicion-alkassar-2008-p37.webp"));
 const moncloaPress=credit.origin==="https://www.lamoncloa.gob.es"&&item.license==="Reutilización con atribución"&&(
  (credit.pathname==="/consejodeministros/resumenes/Paginas/2026/250826-rueda-prensa-ministros.aspx"&&
   item.image==="./entity-media/moncloa-ceuta-marlaska-250826.webp"&&
   item.author==="Pool Moncloa / Fernando Calvo · Origen de los datos: sitio web de lamoncloa.gob.es")||
  (credit.pathname==="/consejodeministros/resumenes/Paginas/2022/100522-rp-cministros.aspx"&&
   item.image==="./entity-media/moncloa-comparecencia-ccn-2022.webp"&&
   item.author==="Pool Moncloa / Borja Puig de la Bellacasa · Origen de los datos: sitio web de lamoncloa.gob.es")||
  (credit.pathname==="/serviciosdeprensa/notasprensa/presidencia/Documents/2020/310520-Comparecencias%2520Coronavirus%252031%2520mayo.pdf"&&
   page==="9"&&item.image==="./entity-media/moncloa-listado-medio-2020-p9.webp"&&
   item.author==="Origen de los datos: sitio web de lamoncloa.gob.es"));
 const ausbancDecision=credit.origin==="https://www.rdmf.es"&&
  credit.pathname==="/wp-content/uploads/2024/04/STS-Caso-Ausbanc..pdf"&&page==="1"&&
  item.image==="./entity-media/cgpj-sts-235-2024-encabezado.webp"&&
  item.license==="Public domain"&&item.author==="Tribunal Supremo · Centro de Documentación Judicial";
 const webbByline=credit.origin==="https://www.mintpressnews.com"&&
  credit.pathname==="/the-implications-of-juilian-assange-persecution-for-journalism-and-democracy/244339/"&&
  item.image==="./entity-media/mintpress-whitney-webb-firma-2019.webp"&&
  item.license==="CC BY-NC-SA 3.0"&&item.author==="Whitney Webb / MintPress News";
 const pubmedId=credit.pathname.match(/^\/([0-9]+)\/$/)?.[1];
 const renderedPubMed=["29989172","20234501","12717543","15825245","16574970","34733010","36923675","22390994","3512867","30129604","18709075","23262596","42676221"].includes(pubmedId)&&
  item.image===`./entity-media/nlm-pubmed-${pubmedId}.webp`;
 const nlmBibliography=item.license==="Public domain"&&(
  (credit.origin==="https://www.ncbi.nlm.nih.gov"&&credit.pathname==="/nlmcatalog/100935363"&&
   item.image==="./entity-media/nlm-schenck-catalogo-1998.webp"&&
   item.author==="National Library of Medicine · NLM Catalog")||
  (credit.origin==="https://pubmed.ncbi.nlm.nih.gov"&&item.author==="National Library of Medicine · PubMed"&&
   ((pubmedId==="4575430"&&item.image==="./entity-media/nlm-sognnaes-strom-1973.webp")||renderedPubMed)));
 const gndId={"f13-hernandez":"14247097X","vf150-jose-maria-irujo":"129556114"}[id];
 const gndAuthority=gndId&&credit.origin==="https://d-nb.info"&&credit.pathname===`/gnd/${gndId}`&&
  item.image===`./entity-media/dnb-gnd-${gndId.toLowerCase()}.webp`&&item.license==="CC0 1.0"&&
  item.author==="Deutsche Nationalbibliothek · Gemeinsame Normdatei";
 const grec1807=id==="f48-gredos"&&credit.origin==="https://theosislibrary.com"&&
  credit.pathname==="/library/verified-plato-critias-106"&&item.image==="./entity-media/bnf-grec1807-f145r.webp"&&
  item.author==="Source gallica.bnf.fr / Bibliothèque nationale de France"&&
  item.license==="Reutilización no comercial con atribución";
 const loQueSomosExtract=id==="f18-lorenzo"&&credit.origin==="https://loquesomos.es"&&
  credit.pathname==="/desarmando-la-guerra-un-documental-de-montse-de-la-cal/"&&
  item.image==="./entity-media/loquesomos-lorenzo-ramirez-participacion.webp"&&
  item.author==="LoQueSomos · Redacción"&&item.license==="Reutilización no comercial con atribución";
 const aiAntiquityByline=id==="f52-iban-martin"&&credit.origin==="https://ai-antiquity.org"&&
  credit.pathname==="/index.php/ai/article/view/14"&&item.image==="./entity-media/ai-antiquity-iban-martin.webp"&&
  item.author==="Iban Martín Prado"&&item.license==="CC BY-NC 4.0";
 const phoenixAgent=id==="sf1821-kenneth-williams"&&credit.origin==="https://oig.justice.gov"&&
  credit.pathname==="/sites/default/files/archive/special/0506/chapter3.htm"&&
  item.image==="./entity-media/doj-oig-kenneth-williams.webp"&&item.license==="Public domain"&&
  item.author==="Office of the Inspector General · U.S. Department of Justice";
 const crossrefDoi=crossrefWorks.get(item.image);
 const crossrefBibliography=crossrefDoi&&credit.origin==="https://api.crossref.org"&&
  credit.pathname===`/works/${crossrefDoi}`&&item.license==="CC0 1.0"&&
  item.author==="Datos bibliográficos registrados en Crossref";
 const shamirErratum=credit.origin==="https://paperity.org"&&
  credit.pathname==="/p/124174893/erratum-to-a-burial-textile-from-the-first-century-ce-in-jerusalem-compared-to-roman"&&
  item.image==="./entity-media/shamir-2015-fe-erratas-corpus.webp"&&
  item.license==="CC BY 4.0"&&item.author==="Orit Shamir · EDP Sciences";
 const deepseekLogo=credit.origin==="https://github.com"&&credit.pathname==="/deepseek-ai/DeepSeek-V2/blob/main/figures/logo.svg"&&
  item.image==="./entity-media/deepseek-logotipo-oficial.webp"&&item.license==="MIT"&&item.author==="DeepSeek"&&
  fs.readFileSync(base+"./entity-media/deepseek-logotipo-licencia.txt","utf8").includes("Copyright (c) 2023 DeepSeek");
 const gssLaw=credit.origin==="https://main.knesset.gov.il"&&credit.pathname==="/EN/about/history/Documents/kns15_GSS_eng.pdf"&&
  page==="1"&&item.image==="./entity-media/knesset-ley-general-security-service-2002.webp"&&
  item.license==="Public domain"&&item.author==="Knesset · Estado de Israel";
 const dgseDecree=credit.origin==="https://www.legifrance.gouv.fr"&&credit.pathname==="/jorf/id/JORFTEXT000000517072"&&
  item.image==="./entity-media/dila-dgse-decreto-1982.webp"&&item.license==="Licence Ouverte 2.0"&&
  item.author==="Direction de l’information légale et administrative (DILA)";
 const readingSurvey=credit.origin==="https://transparencia.gob.es"&&
  credit.pathname==="/masinformacion/informes-de-interes/cultura_y_ocio/Habitos_lectura_compra_libros_Espana_2025"&&
  item.image==="./entity-media/transparencia-barometro-lectura-2025.webp"&&item.license==="Reutilización con atribución"&&
  item.author==="Origen de los datos: Portal de la Transparencia de la Administración General del Estado";
 const factualReference=factualReferenceSources.get(item.image);
 const factualMetadata=factualReference?.[0]===credit.href&&factualReference[1]===item.author&&item.license==="Public domain";
 assert(latorreUimp||commons||deepseekLogo||gssLaw||dgseDecree||gndAuthority||grec1807||loQueSomosExtract||aiAntiquityByline||phoenixAgent||crossrefBibliography||nlmBibliography||shamirErratum||ausbancDecision||webbByline||pewAmericanJews||pewReligiousMajorities||cnmvDelisting||moncloaExtract||moncloaYak||moncloaPress||ceutaDelegation||euCharter||museum||openCollection||munichManuscript||alexandrinusFacsimile||sallierFacsimile||boe||boeExtract||boePublicationPage||boeArchive||boeManosLimpias||boeStc34||gazette||boeHerrero||senate||senateSignature||congress||navarra||pares||borme||bormePdf||bormeLiquidator||bormeAldama||bormeDolset||rijks||article||eu||euBaud||israelBasicLaw||federal||loc||historical||iaea||tacitus||norwayReport||ukCourt||ukOpenJustice||ukParliamentQuote||ukCssf||readingSurvey||factualMetadata,"Falta una ficha pública de procedencia y licencia: "+id);
 // Declaración del archivo para este retrato en Flickr Commons, distinta de una cesión CC0.
 const archivoSinaloa=id==="f76-americo-castro"&&item.kind==="portrait"&&
  credit.href==="https://commons.wikimedia.org/wiki/File:AMERICO_CASTRO_1885_CRITICO_ESPA%C3%91OL_(13451217465).jpg"&&
  item.image==="./entity-media/perfil-2de42eb98c366049.webp"&&
  item.author==="Archivo Histórico de Sinaloa · Flickr Commons"&&item.license==="Sin restricciones de autor conocidas";
 assert(archivoSinaloa||/^(?:CC0(?: 1\.0)?|CC BY(?:-SA|-NC(?:-SA)?)? [1-4]\.\d(?: [A-Za-z]+)?|Public domain|PDM(?: 1\.0)?|MIT|Licence Ouverte [12]\.0|OGL 3|OJL 2\.0|OPL 3\.0|Reutilización (?:no comercial )?con atribución)$/i.test(item.license),"Licencia de imagen no admitida");
 if(!/^(?:CC0|PDM|Public domain)/i.test(item.license))assert(item.author?.trim(),"Falta atribución de la imagen de "+id);
 if(item.image.startsWith("./")){
  const bytes=fs.readFileSync(base+item.image);
  assert(bytes.subarray(0,4).toString()==="RIFF"&&bytes.subarray(8,12).toString()==="WEBP","El recurso local no es un WebP");
 }
}
assert(media["f39-piramide-romboidal"]?.source.includes("Giza"),"Falta la imagen de la pirámide romboidal");
assert.equal(media["f39-piramide-romboidal"].image,media["f45-piramide-acodada"]?.image,"Los dos nombres de Dahshur deben compartir fotografía");
assert(ctx.isCommonsImage("https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/example.png/500px-example.png"));
assert(!ctx.isCommonsImage("https://thumb.wikimedia.org.example.com/wikipedia/commons/a.png"));

function mention(e){
 const st=String(e.claimStatus||"").toLowerCase(),tp=String(e.type||"").toLowerCase();
 if(st.startsWith("mencion_")||/^menci[oó]n (de |en |a )/.test(tp)||/^citado (en|por) la fuente/.test(tp))return true;
 return [idMap.get(e.a),idMap.get(e.b)].some(n=>n&&(n.kind==="Fuente"||/^Podcast\s*[·:]/i.test(n.name||"")||/^Entrevista\s*[·:]/i.test(n.name||"")));
}
const vague=/(?:lo menciona|lo cita|se le menciona|es mencionado|se menciona|se cita|lo incluye|se incluye|aparece en una enumeraci[oó]n|en la conversaci[oó]n se|en el episodio se menciona|la fuente lo menciona|discusiones sobre|habla de|en relaci[oó]n con|coment[ao] su|interpretaci[oó]n del|plantea interpretaciones|posiciones sobre|al analizar|se refiere a su|en el contexto de|a grandes rasgos)/i;
const allegations=/(?:presunt[oa]|acusaciones?|imputaci[oó]n|chantaje|conspiraci[oó]n|supuest[oa]|delito|ilegal|fraude|operaci[oó]n encubierta)/i;
const roleTimeSensitive=/(?:presidente|primer ministro|canciller|ministro|director|secretario general|jefe de estado).{0,60}\bdesde\s+(?:19|20)\d\d/i;
const sourceLabel=new Map();
const names=new Map();
for(const n of data.nodes){const k=normalize(n.name);const arr=names.get(k)||[];arr.push(n.id);names.set(k,arr)}
const edgesByNode=new Map(data.nodes.map(n=>[n.id,[]]));
for(const e of data.edges){if(edgesByNode.has(e.a))edgesByNode.get(e.a).push(e);if(edgesByNode.has(e.b))edgesByNode.get(e.b).push(e)}
const report=data.nodes.map(n=>{
 const key=normalize(n.name),p=profileMap.get(key)||(key==="jd vance"?profileMap.get("j d vance"):null);
 const curated=bio.curated?.[n.id]||null;
 const notes=Array.isArray(n.podcastNotes)?n.podcastNotes:[];
 const vaguePodcastNotes=notes.filter(v=>vague.test(String(v.text||"")));
 const sensitivePodcastNotes=notes.filter(v=>allegations.test(String(v.text||"")));
 const genericNodeNote=vague.test(String(n.note||""));
 const sensitiveNodeNote=allegations.test(String(n.note||""));
 const sensitiveOneNoteArchive=allegations.test(String(n.archiveNote||""));
 const archiveHasProvenance=Boolean(String(n.archiveNote||"").trim().length);
 const normalizedNoteKeys=notes.map(v=>normalize((v.source||v.episodeId||"")+" "+(v.text||"").slice(0,120)));
 const duplicatedPodcastNotes=normalizedNoteKeys.length-new Set(normalizedNoteKeys).size;
 const entries=Object.entries(p?.sources||{}).flatMap(([order,arr])=>arr.map((v,index)=>({order,index,structured:typeof v==="object"&&v!==null,statement:String(typeof v==="object"&&v!==null?(v.statement||""):v||"")})));
 const bad=entries.filter(x=>vague.test(x.statement));
 const sensitive=entries.filter(x=>allegations.test(x.statement));
 const independent=Array.isArray(p?.biographySources)&&p.biographySources.some(x=>/^https:\/\//.test(x.url||""))||Boolean(curated?.source);
 const ownEdges=edgesByNode.get(n.id)||[],mentions=ownEdges.filter(mention).length;
 const reliableEdges=ownEdges.filter(e=>!mention(e)&&e.claimStatus==="hecho_verificado_independiente").length;
 const hasRealDescription=Boolean((p?.who||"").length>=70||(curated?.text||"").length>=80||String(n.note||"").trim().length>=80);
 const issues=[];
 if(n.kind==="Persona"&&!hasRealDescription)issues.push("biografia_limitada");
 if(n.kind==="Persona"&&!independent)issues.push("sin_cita_biografica_independiente");
 if(!String(n.note||"").trim()&&!String(n.archiveNote||"").trim()&&!entries.length&&!notes.length)issues.push("sin_descripcion_documental");
 if(bad.length)issues.push("resumenes_genericos:"+bad.length);
 if(sensitive.length)issues.push("alegaciones_requieren_cotejo:"+sensitive.length);
 if(vaguePodcastNotes.length)issues.push("notas_podcast_genericas:"+vaguePodcastNotes.length);
 if(genericNodeNote)issues.push("descripcion_base_generica");
 if(sensitivePodcastNotes.length)issues.push("controversias_en_podcast:"+sensitivePodcastNotes.length);
 if(sensitiveNodeNote||sensitiveOneNoteArchive)issues.push("acusacion_en_nota_base_o_archivo");
 if(duplicatedPodcastNotes)issues.push("notas_podcast_duplicadas:"+duplicatedPodcastNotes);
 if(entries.some(x=>!x.structured))issues.push("resumenes_no_estructurados");
 if(notes.some(x=>!x.source||!/^https?:\/\//.test(x.source)))issues.push("notas_sin_url_verificable");
 if(roleTimeSensitive.test((p?.who||"")+" "+(curated?.text||"")+" "+(n.note||"")))issues.push("cargo_sensible_al_tiempo");
 if((names.get(key)||[]).length>1)issues.push("nombre_duplicado");
 if(ownEdges.length&&ownEdges.length===mentions)issues.push("solo_enlaces_de_mencion");
 const priority=(sensitive.length?6:0)+(bad.length?4:0)+(sensitivePodcastNotes.length?5:0)+(vaguePodcastNotes.length?4:0)+(sensitiveNodeNote||sensitiveOneNoteArchive?3:0)+(genericNodeNote?2:0)+(!independent&&n.kind==="Persona"?3:0)+(!hasRealDescription&&n.kind==="Persona"?2:0)+(issues.includes("cargo_sensible_al_tiempo")?3:0);
 const imageStatus=media[n.id]?"archivo_con_licencia":n.photo?"imagen_registrada":
  wikipediaReview[n.id]?"wikipedia_revisada_sin_imagen":
  portraits[n.id]||p?.portrait||(n.kind==="Persona"&&portraitTitles.has(key))?"wikipedia_pendiente_de_carga":"sin_imagen";
 return {id:n.id,name:n.name,kind:n.kind,topic:n.topic3d||"",issues,priority,imageStatus,imageKind:media[n.id]?.kind||null,wikipediaImageReview:wikipediaReview[n.id]||null,
  biography:{status:independent?"con_referencia":"sin_referencia_independiente",length:String(p?.who||curated?.text||n.subtitle||"").length},
  sourceClaims:entries.length,genericClaims:bad.length,allegationTerms:sensitive.length,
  podcastNotes:notes.length,genericPodcastNotes:vaguePodcastNotes.length,sensitivePodcastNotes:sensitivePodcastNotes.length,duplicatedPodcastNotes,baseNoteVague:genericNodeNote,baseNoteSensitive:sensitiveNodeNote,archiveSensitive:sensitiveOneNoteArchive,hasOneNoteArchive:archiveHasProvenance,edges:ownEdges.length,mentions,independentlyClassifiedEdges:reliableEdges,
  sourceOrders:[...new Set(entries.map(x=>x.order))],
  auditStatus:"cribado_estructural_no_verificacion_factual"};
}).sort((a,b)=>b.priority-a.priority||a.name.localeCompare(b.name,"es"));
const count=(key,pred)=>report.filter(pred).length;
const types=Object.fromEntries([...new Set(report.map(x=>x.kind))].sort().map(k=>[k,count(k,x=>x.kind===k)]));
const top=(field)=>report.filter(x=>x.issues.some(k=>k===field||k.startsWith(field+":")));
const totalMentions=data.edges.filter(mention).length;
const summary={
 auditedAt:"2026-11-11",scope:"Entidades del grafo de producción; se evalúan nodos, notas, biografías, menciones y aristas",
 scopeLimit:"Auditoría AUTOMÁTICA estructural. No comprueba la verdad material de cada afirmación ni la correspondencia con audio.",
 totalEntities:data.nodes.length,totalLinks:data.edges.length,mentionLinks:totalMentions,otherRelationships:data.edges.length-totalMentions,
 independentlyClassifiedEdges:data.edges.filter(e=>!mention(e)&&e.claimStatus==="hecho_verificado_independiente").length,
 images:Object.fromEntries(["archivo_con_licencia","imagen_registrada","wikipedia_pendiente_de_carga","wikipedia_revisada_sin_imagen","sin_imagen"].map(status=>[status,count("image",x=>x.imageStatus===status)])),
 byKind:types,profilesInEditorialLibrary:Object.keys(lib.profiles||{}).length,
 entitiesWithGenericClaims:count("vague",x=>x.genericClaims>0),
 genericClaimStatements:report.reduce((a,x)=>a+x.genericClaims,0),
 entitiesWithAllegationTerms:count("allegations",x=>x.allegationTerms>0),
 entitiesWithGenericPodcastNotes:count("podcast",x=>x.genericPodcastNotes>0),
 genericPodcastNotes:report.reduce((a,x)=>a+x.genericPodcastNotes,0),
 entitiesWithSensitivePodcastNotes:count("sensitive",x=>x.sensitivePodcastNotes>0),
 entitiesWithGenericSeedNotes:count("seed",x=>x.baseNoteVague),
 entitiesWithSensitiveSeedOrArchives:count("archive",x=>x.baseNoteSensitive||x.archiveSensitive),
 entitiesWithDuplicatePodcastNotes:count("dupe",x=>x.duplicatedPodcastNotes>0),
 unreferencedPeople:count("uncited",x=>x.kind==="Persona"&&x.biography.status==="sin_referencia_independiente"),
 entitiesWithoutDocumentaryDescription:top("sin_descripcion_documental").length,
 timeSensitiveRoleCandidates:top("cargo_sensible_al_tiempo").length,
 duplicatedNameEntities:top("nombre_duplicado").length,
 nodesOnlyLinkedToSources:top("solo_enlaces_de_mencion").length
};
assert(data.nodes.length>=527,"El grafo ha perdido entidades desde la última verificación");
assert(data.edges.every(e=>idMap.has(e.a)&&idMap.has(e.b)),"Relación huérfana");
assert(report.length===data.nodes.length,"No se ha auditado la totalidad del grafo");
assert(report.find(n=>n.name==="Nicolás Maduro")?.sourceClaims===3,"Falta reparar los testimonios de Nicolás Maduro");
fs.mkdirSync("audit-results",{recursive:true});
fs.writeFileSync("audit-results/telarana-all-entities.json",JSON.stringify({summary,entities:report},null,2)+"\n");
console.log("AUDITORÍA ESTRUCTURAL COMPLETA · LA TELARAÑA");
console.log(JSON.stringify(summary,null,2));
console.log("30 fichas prioritarias:",JSON.stringify(report.slice(0,30).map(x=>({name:x.name,priority:x.priority,issues:x.issues}))));
console.log("OK: "+report.length+" entidades inventariadas, sin relaciones huérfanas; informe exportado como artefacto de CI.");
