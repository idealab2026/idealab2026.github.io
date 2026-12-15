/* Contraste documental de F75. La ficha y el grafo general comparten las mismas aristas.
   Los rótulos geográficos abrevian el nombre del comprador, no identifican a la contraparte jurídica. */
window.IDEA_TELARANA_PALANTIR = (() => {
  const sources = {
    "boe23": {
      "label": "BOE · Defensa, 2023",
      "note": "BOE-B-2023-33369, 13 nov 2023. Apartados 7 y 10–13. Procedimiento, fecha de adjudicación, empresa e importe de la oferta.",
      "level": "Primaria",
      "url": "https://www.boe.es/buscar/doc.php?id=BOE-B-2023-33369"
    },
    "pc23": {
      "label": "Contratación del Estado · SIFAS",
      "note": "Exp. 2023/SP02002001/00001311E. Anuncio de adjudicación, 16 oct 2023, pp. 1–2. Plazo, oferta e impuestos.",
      "level": "Primaria",
      "url": "https://contrataciondelestado.es/wps/wcm/connect/PLACE_es/Site/area/docAccCmpnt?DocumentIdParam=31a1c718-b895-476e-896b-6dcef6f9467d&cmpntname=GetDocumentsById&source=library&srv=cmpnt#page=1"
    },
    "boe22": {
      "label": "BOE · Defensa, 2022",
      "note": "BOE-B-2022-38392, 9 dic 2022. Apartados 6–13. Prueba de concepto y una oferta recibida.",
      "level": "Primaria",
      "url": "https://www.boe.es/buscar/doc.php?id=BOE-B-2022-38392"
    },
    "pc22": {
      "label": "Contratación del Estado · Prueba de concepto",
      "note": "Exp. 2022/SP02002001/002246E. Anuncio 2022-542392. Plazo de seis meses e importes con y sin impuestos.",
      "level": "Primaria",
      "url": "https://contrataciondelestado.es/FileSystem/servlet/GetDocumentByIdServlet?DocumentIdParam=bGovH%2FCHMWlzpo4TwLun5lyOchMTH8YM8xu7%2F5qgMZ0vgQzPMTOLh%2FFABo2%2FwonJF4g8kxysIYhIecDJL9OU1%2F49I9jJXgl44DOu4iWddSY%3D&cifrado=QUC1GjXXSiLkydRHJBmbpw%3D%3D#page=2"
    },
    "fase": {
      "label": "Defensa · Expediente de ampliación",
      "note": "Exp. 2025/SP02002001/00000845, pp. 4 y 37. Documenta el uso previo en el CIFAS. La compra de equipos tiene un objeto distinto.",
      "level": "Primaria",
      "url": "https://contrataciondelestado.es/wps/wcm/connect/PLACE_es/Site/area/docAccCmpnt?DocumentIdParam=2025-d4a4ad1f-3350-4afc-a699-70cf65412826&cmpntname=GetDocumentsById&source=library&srv=cmpnt#page=37"
    },
    "bocg": {
      "label": "Congreso · Pregunta 184/037716",
      "note": "BOCG D-551, 16 jun 2026, pp. 44–46. La pregunta recoge fechas de formalización. No es una respuesta del Gobierno ni acredita un contrato del CNI.",
      "level": "Referencia parlamentaria",
      "url": "https://www.congreso.es/public_oficiales/L15/CONG/BOCG/D/BOCG-15-D-551.PDF#page=44"
    },
    "prensa": {
      "label": "Infodefensa · Seguimiento de la prórroga",
      "note": "6 dic 2026. Atribuye la prórroga al 30 de noviembre y reconoce versiones divergentes sobre el plazo. Falta la resolución.",
      "level": "Prensa",
      "url": "https://www.infodefensa.com/texto-diario/mostrar/6121310/palantir-dependencia-tecnologica-inteligencia-militar-espanola-no-podido-romper-pese-veto-gobierno-sanchez"
    },
    "uk7": {
      "label": "Find a Tender · Contrato firmado",
      "note": "UK7 2026/S 000-006344, 23 ene 2026, pp. 1–3. Objeto, proveedor, firma, valor y vigencia.",
      "level": "Primaria",
      "url": "https://www.find-tender.service.gov.uk/Notice/006344-2026/PDF#page=2"
    },
    "uk6": {
      "label": "Find a Tender · Adjudicación directa",
      "note": "UK6 2025/S 000-083874, 17 dic 2025. Mismo procedimiento ocds-h6vhtk-05f7e9. Régimen especial de defensa y seguridad.",
      "level": "Primaria",
      "url": "https://www.find-tender.service.gov.uk/Notice/083874-2025/PDF#page=1"
    },
    "gob": {
      "label": "Gobierno británico · Acuerdo estratégico",
      "note": "18 sep 2025. El anuncio de inversión potencial de hasta 1.500 millones de libras es distinto del precio de las licencias.",
      "level": "Primaria",
      "url": "https://www.gov.uk/government/news/new-strategic-partnership-to-unlock-billions-and-boost-military-ai-and-innovation"
    },
    "mss": {
      "label": "NCIA · Maven Smart System NATO",
      "note": "14 abr 2025, primer párrafo. La adquisición se cerró el 25 de marzo para el Mando Aliado de Operaciones. Sin cifra contractual en la nota.",
      "level": "Primaria",
      "url": "https://www.ncia.nato.int/newsroom/news/nato-acquires-aienabled-warfighting-system"
    },
    "eval": {
      "label": "NCIA · Evaluación competitiva",
      "note": "7 jul 2026. Anduril, Palantir y Athea concurren a una evaluación distinta de Maven. El anuncio no decide el proveedor definitivo.",
      "level": "Primaria",
      "url": "https://www.ncia.nato.int/newsroom/news/nato-accelerates-transformation-of-air-command-and-control-with-key-contract-awards"
    },
    "fr": {
      "label": "Senado francés · Respuesta de Interior",
      "note": "Pregunta 07120. Respuesta de 14 may 2026, párrafos 1–6. Renovaciones, posición oficial sobre los datos y transición por lotes.",
      "level": "Primaria",
      "url": "https://www.senat.fr/questions/base/2025/qSEQ251207120.html"
    },
    "frir": {
      "label": "Palantir · Renovación francesa",
      "note": "15 dic 2025. El proveedor anuncia tres años de renovación con la DGSI. No publica el importe ni la fecha exacta de firma.",
      "level": "Comunicado empresarial",
      "url": "https://investors.palantir.com/news-details/2025/Palantir-Announces-Renewal-of-Multi-Year-Contract-with-the-DGSI"
    },
    "pl": {
      "label": "Ministerio de Defensa de Polonia",
      "note": "27 nov 2026. Firma, proveedor y función del software. El ministerio expone sus planes para AIRON y NEFRYT.",
      "level": "Primaria",
      "url": "https://www.gov.pl/web/obrona-narodowa/wojsko-polskie-siega-po-nowoczesne-i-sprawdzone-technologie-wykorzystujace-sztuczna-inteligencje"
    },
    "de": {
      "label": "Baviera · Comunicado sobre VeRA",
      "note": "21 abr 2025. Contrato policial regional con Palantir Technologies GmbH, vencimiento y opciones. No representa a la defensa federal.",
      "level": "Primaria",
      "url": "https://www.bayern.de/herrmann-vera-ist-sinnvoll-und-notwendig/"
    },
    "q3": {
      "label": "SEC · Palantir, 10-Q del tercer trimestre",
      "note": "30 sep 2026. Notas 1 y 8. Constitución, clases de acciones y condiciones del pacto de voto.",
      "level": "Primaria",
      "url": "https://www.sec.gov/Archives/edgar/data/1321655/000132165526000048/pltr-20260930.htm"
    },
    "proxy": {
      "label": "SEC · Palantir, DEF 14A",
      "note": "24 abr 2026. Consejo, directivos y tabla de titularidad a 6 de abril. Véanse las notas sobre opciones y la nota 12 sobre BlackRock.",
      "level": "Primaria",
      "url": "https://www.sec.gov/Archives/edgar/data/1321655/000132165526000019/pltr-20260423.htm"
    },
    "vcm": {
      "label": "SEC · Vanguard Capital Management",
      "note": "Schedule 13G. Posición de 31 mar 2026. Apartados 5–11 y comentario sobre fondos, clientes y perímetro de declaración.",
      "level": "Primaria",
      "url": "https://www.sec.gov/Archives/edgar/data/1321655/000210011926000893/xslSCHEDULE_13G_X02/primary_doc.xml"
    },
    "orig": {
      "label": "The Guardian · Historia de Palantir",
      "note": "30 jul 2017. Identifica al equipo inicial y la inversión temprana de In-Q-Tel. Para la fecha societaria prevalece el 10-Q.",
      "level": "Prensa",
      "url": "https://www.theguardian.com/world/2017/jul/30/palantir-peter-thiel-cia-data-crime-police"
    },
    "cia": {
      "label": "CIA · Colaboración tecnológica",
      "note": "Apartado In-Q-Tel. La CIA describe su cooperación con el inversor. No identifica aquí a Palantir como filial.",
      "level": "Primaria",
      "url": "https://www.cia.gov/tech/tech-collaboration/"
    },
    "ms": {
      "label": "Microsoft · Alianza con Palantir",
      "note": "8 ago 2024. Acuerdo tecnológico para el mercado estadounidense de defensa e inteligencia.",
      "level": "Comunicado empresarial",
      "url": "https://news.microsoft.com/source/2024/08/08/palantir-and-microsoft-partner-to-deliver-enhanced-analytics-and-ai-services-to-classified-networks-for-critical-national-security-operations"
    },
    "air": {
      "label": "Airbus · Informe anual 2017",
      "note": "Digitalisation – Skywise, p. 8 impresa. Colaboración anunciada en la aviación comercial.",
      "level": "Primaria",
      "url": "https://www.airbus.com/sites/default/files/2021-06/AIRBUS_Annual_Report_2017.pdf#page=10"
    },
    "athea": {
      "label": "Thales y Atos · Creación de Athea",
      "note": "27 may 2021. Constitución de una empresa conjunta francesa de análisis de datos.",
      "level": "Comunicado empresarial",
      "url": "https://www.thalesgroup.com/en/print/pdf/node/13916#page=1"
    },
    "f75": {
      "label": "F75 · Lorenzo Ramírez y Adrià Solà Pastor",
      "note": "Subtítulos, 1:49:14–1:52:21. Origen de la pregunta sobre financiación, poder y contratos. La entrevista no prueba las adjudicaciones ni el acceso a datos.",
      "level": "Testimonio",
      "url": "https://www.youtube.com/watch?v=MDoOxMDOJDc&t=6554s"
    },
    "janes": {
      "label": "Janes · Declaraciones sobre Polonia",
      "note": "La crónica atribuye al ministro una valoración aproximada de 300 millones de dólares por cinco años y recoge la confirmación del proveedor sobre Maven. No es el texto del contrato.",
      "level": "Prensa",
      "url": "https://www.janes.com/defence-intelligence-insights/defence-news/security/poland-signs-agreement-to-buy-its-own-instance-of-maven-smart-system"
    },
    "ukparl": {
      "label": "Parlamento británico · Pregunta 44056",
      "note": "24 nov 2026. Defensa responde sobre la evaluación del uso de Palantir. No anuncia una rescisión.",
      "level": "Primaria",
      "url": "https://questions-statements.parliament.uk/written-questions/detail/2026-11-17/44056/"
    }
  };
  const metadata = {
    id: "palantir-europa-20261215",
    title: "Palantir y la dependencia tecnológica de la defensa europea",
    sourceType: "contexto externo", sourceOrder: null, publishedAt: "2026-12-15",
    reviewStage: "contraste_documental_independiente",
    references: Object.values(sources).map(d => d.url)
  };
  const nodes = [], edges = [];
  const root = "on-palantir";
  // Coordenadas estables para que la comparación de fichas no desplace las entidades.
  function node(id, name, label, kind, topic3d, group, x, y, subtitle, docs) {
    nodes.push({id, name, label, kind, topic3d, group, x, y, subtitle, note:subtitle, source:sources[docs].url});
    return id;
  }
  function link(a, b, type, note, refs, confidence="documentado") {
    const documents = refs.split(" ");
    edges.push({id:"pltr-"+b+"-"+a, a, b, type, note, documents, confidence,
      episodeId:metadata.id, source:sources[documents[0]].url,
      claimStatus:confidence==="documentado"?"hecho_verificado_independiente":"indicio_documental"});
  }
  const company = (id,name,label,x,y,desc,doc,group="empresa",topic="tecnologia") =>
    node(id,name,label,"Organización",topic,group,x,y,desc,doc);
  function person(id,name,x,y,role,detail,refs="proxy") {
    node(id,name,name,"Persona","tecnologia","persona",x,y,role,refs.split(" ")[0]);
    link(root,id,role,detail,refs);
  }
  company(root,"Palantir Technologies","Palantir",520,357,"Empresa estadounidense de software constituida en Delaware el 6 de mayo de 2003.","q3","centro");
  const es=company("cv26-defensa","Ministerio de Defensa de España","España",743,168,"La Jefatura de Asuntos Económicos del Estado Mayor de la Defensa adjudicó los dos suministros.","boe23","publico","espana");
  const uk=company("pltr-mod","Ministry of Defence del Reino Unido","Reino Unido",800,311,"Contrato de continuidad de licencias y soporte del Ministerio de Defensa británico.","uk7","publico","global");
  const nato=company("f21-nato","OTAN","OTAN",744,474,"La NCIA actúa como agencia de la Alianza en la compra de Maven.","mss","publico","global");
  const agency=company("pltr-ncia","Agencia de Comunicaciones e Información de la OTAN","NCIA",922,533,"Agencia de la OTAN que cerró la adquisición para el Mando Aliado de Operaciones.","mss","publico","global");
  const fr=node("f26-dgsi","DGSI (Francia)","Francia · DGSI","Institución","global","publico",604,600,"Seguridad interior francesa. Caso de transición tecnológica fuera del ámbito militar.","fr");
  const pl=company("pltr-mon","Ministerio de Defensa Nacional de Polonia","Polonia",566,95,"Anunció la firma con Palantir Technologies Poland en Varsovia.","pl","publico","global");
  const de=node("pltr-blka","Oficina Regional de Investigación Criminal de Baviera","Baviera · BLKA","Institución","global","publico",394,590,"Policía regional alemana. Caso de contraste sobre duración contractual.","de");
  const cifas=company("ce26-cifas","Centro de Inteligencia de las Fuerzas Armadas (CIFAS)","CIFAS",914,100,"El expediente de ampliación de infraestructura describe el entorno ya desplegado.","fase","publico","espana");
  link(root,es,"Suministros de software · EMAD","La Jefatura de Asuntos Económicos del EMAD adjudicó a Palantir Technologies Spain, S.L. una prueba de concepto el 18/11/2022 por 256.200 € y una solución para el SIFAS el 10/10/2023 por 16.540.000 €. Ambos importes excluyen impuestos. Procedimientos negociados sin publicidad con una oferta en cada caso.","boe23 pc23 boe22 pc22 fase bocg");
  link(es,cifas,"Uso documentado en el CIFAS","El expediente 2025/SP02002001/00000845 vincula la infraestructura del CIFAS con la solución contratada en 2023. No se computa la ampliación de equipos como otra adjudicación a Palantir.","fase boe23");
  link(root,uk,"Licencias y soporte","El Ministerio británico firmó con Palantir Technologies UK, Ltd. el 30/12/2025 por 240.600.000 £ sin IVA. Adjudicación directa bajo el régimen especial de defensa y seguridad. Vigencia del 01/04/2026 al 31/03/2029.","uk7 uk6 gob ukparl");
  link(root,nato,"Maven Smart System NATO","La NCIA y Palantir Technologies Inc. cerraron la adquisición el 25/03/2025 para el Mando Aliado de Operaciones. El comunicado del 14/04/2025 omite el precio. No permite atribuir un contrato individual a cada aliado.","mss");
  link(nato,agency,"Agencia compradora","La agencia de la OTAN identifica a Palantir Technologies Inc. como contraparte en Maven. En julio de 2026 anunció otro procedimiento competitivo, independiente de Maven.","mss eval");
  link(root,fr,"Renovación de licencias y soporte","Palantir anunció el 15/12/2025 una renovación de tres años. Interior confirmó la continuidad el 14/05/2026. La DGSI depende de Interior. Tampoco consta el precio ni la fecha exacta de firma en estas dos fuentes.","fr frir");
  link(root,pl,"Suministro de software","El Ministerio polaco confirmó la firma con Palantir Technologies Poland el 27/11/2026. Describe software de apoyo a decisiones mediante IA. La nota oficial omite el precio. Janes atribuye al ministro unos 300 millones de dólares para cinco años y recoge que el proveedor identifica el producto como Maven. Se desconoce la cifra contractual exacta.","pl janes");
  link(root,de,"Contrato policial VeRA","El Gobierno bávaro informó el 21/04/2025 de un contrato regional con Palantir Technologies GmbH hasta abril de 2027, con hasta cuatro opciones anuales. No constan el importe ni la fecha de firma en la nota. Las opciones no son renovaciones ejecutadas.","de");
  person("on-alex-karp","Alex Karp",383,118,"Cofundador y consejero delegado","Alexander Karp dirige la empresa. La tabla de abril recoge 86.907.993 acciones B en titularidad beneficiaria, incluidas opciones computables. No todas son acciones ya emitidas.","proxy q3");
  person("on-peter-thiel","Peter Thiel",241,189,"Cofundador y presidente del consejo","A 6 de abril de 2026 la tabla regulatoria atribuye a Thiel 68.871.556 acciones A y 29.128.444 B. El poder de voto depende además del acuerdo de fundadores.","proxy q3");
  person("pltr-cohen","Stephen Cohen",152,310,"Cofundador, presidente y secretario","Miembro del consejo. Figura con 36.048.506 acciones B en la tabla de titularidad beneficiaria de abril de 2026, que incluye derechos ejercitables. Integra el pacto de voto de los fundadores.","proxy q3");
  person("pltr-gettings","Nathan Gettings",99,95,"Equipo fundador","The Guardian lo sitúa en el equipo inicial. No figura entre los tres fundadores del acuerdo especial de voto descrito en la documentación regulatoria.","orig q3");
  person("pltr-lonsdale","Joe Lonsdale",112,458,"Equipo fundador","La reconstrucción histórica de The Guardian lo incluye entre los cofundadores. La clase F se vincula al pacto de Karp, Cohen y Thiel.","orig q3");
  person("pltr-sankar","Shyam Sankar",244,584,"Director tecnológico","La convocatoria de 2026 identifica a Sankar como director tecnológico y vicepresidente ejecutivo.","proxy");
  person("pltr-glazer","David Glazer",108,663,"Director financiero","La convocatoria de 2026 identifica a Glazer como director financiero y tesorero.","proxy");
  person("pltr-taylor","Ryan Taylor",316,705,"Director comercial y jurídico","La convocatoria de 2026 identifica a Taylor como responsable de ingresos y director jurídico.","proxy");
  const br=company("on-blackrock","BlackRock","BlackRock",282,393,"Gestora incluida en la tabla de grandes accionistas del DEF 14A.","proxy","capital","finanzas");
  const vg=company("f75-vanguard","Vanguard","Vanguard",335,488,"La declaración corresponde a Vanguard Capital Management y al perímetro que especifica su 13G.","vcm","capital","finanzas");
  link(root,br,"Titularidad beneficiaria declarada","El DEF 14A publicado en abril de 2026 recoge 158.217.849 acciones A (6,9 % de esa clase) y un 3,5 % de voto. La nota 12 remite a un 13G/A de noviembre de 2024. No es una medición de diciembre de 2026.","proxy");
  link(root,vg,"Participación declarada por Vanguard Capital Management","A 31/03/2026 declaró 166.908.333 títulos (7,28 % de la clase) y voto exclusivo sobre 22.070.804. Incluye fondos y cuentas de clientes. Ese porcentaje no equivale al control de la sociedad.","vcm");
  const iq=company("f20-inqtel","In-Q-Tel","In-Q-Tel",328,282,"Inversor estratégico con vínculos institucionales con la CIA.","cia","capital","finanzas");
  const cia=company("vf150-cia","CIA","CIA",94,213,"La agencia describe su cooperación con In-Q-Tel.","cia","publico","global");
  link(root,iq,"Inversión inicial según prensa","The Guardian sitúa a In-Q-Tel entre los primeros inversores. La CIA documenta su propia relación con el fondo. Estos documentos no prueban que la CIA fundara o controle Palantir.","orig cia","indicio");
  link(iq,cia,"Cooperación institucional","La CIA explica que colabora con In-Q-Tel para identificar y evaluar empresas emergentes. Esta relación institucional no determina quién dirige las participadas.","cia");
  const ms=company("pltr-microsoft","Microsoft","Microsoft",644,260,"Proveedor de servicios tecnológicos.","ms");
  const air=company("pltr-airbus","Airbus","Airbus",597,479,"Socio industrial en aviación comercial.","air");
  link(root,ms,"Alianza tecnológica en EE. UU.","El anuncio de 8/08/2024 describe la colaboración de Microsoft y Palantir para clientes estadounidenses de defensa e inteligencia. No establece qué proveedores utiliza España.","ms");
  link(root,air,"Colaboración en Skywise","Airbus documenta que la plataforma civil Skywise se presentó en 2017 en colaboración con Palantir. La relación comercial no prueba una adjudicación militar.","air");
  const at=company("pltr-athea","Athea SAS","Athea",839,668,"Empresa conjunta anunciada por Atos y Thales en 2021.","athea");
  link(agency,at,"Evaluación competitiva distinta de Maven","En julio de 2026 la NCIA anunció contratos para evaluar por separado a Athea, Anduril y Palantir en otro proyecto. El anuncio no establece adjudicatario definitivo, precio ni equivalencia con Maven.","eval athea");
  return {metadata, nodes, edges, sources, root};
})();
