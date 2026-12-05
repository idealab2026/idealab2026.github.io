/* F75 · Entidades, minutajes de subtítulos y contrastes documentales. */
window.IDEA_TELARANA_F75_REVIEW = (() => {
  const title = "El Mundo Que Conocías Se Acabó: La Conversación Más Cruda Sobre El Poder Y El Dinero Que Escucharás";
  const url = "https://www.youtube.com/watch?v=MDoOxMDOJDc";
  const episodeId = "idealab-f75-lorenzo-ramirez";
  const publishedAt = "2026-11-26";
  const at = (seconds) => url + "&t=" + seconds + "s";
  const nodeId = (id) => "f75-" + id;
  const note = (title, timeSec, text, documentarySource) => ({
    episodeId, title, publishedAt, timeSec,
    source: documentarySource || at(timeSec),
    status: documentarySource ? "verificacion-externa" : "declaracion-atribuida",
    text, audioVerified: false, minuteVerified: false
  });

  const texts = [
    note("El marco de la entrevista", 181, "El entrevistador abre con la Carta a los Efesios. Ramírez relaciona su lectura religiosa con su interpretación del poder político y empresarial. Es el marco argumental del invitado."),
    note("Patrocinio de Revolut Business", 794, "El presentador intercala una promoción de Revolut Business e identifica a la empresa como patrocinadora en este pasaje."),
    note("Cargos públicos y trayectorias profesionales", 966, "Ramírez cita antiguos cargos del FMI, el BCE y la Comisión, y usa sus trayectorias para formular una tesis sobre la selección de dirigentes. Los cargos, las investigaciones y las condenas corresponden a expedientes distintos."),
    note("Casos políticos en España", 1348, "El presentador pregunta por Plus Ultra y por casos del entorno del presidente. El invitado añade interpretaciones sobre el origen de las investigaciones y las disputas entre dirigentes. La ficha registra el bloque como discusión política atribuida."),
    note("Debate sobre representación política", 1584, "El invitado reúne la Transición, el 15-M, Podemos y Ciudadanos en una interpretación de la política española. La agrupación temática refleja su argumento y las menciones a partidos no acreditan relaciones de tutela."),
    note("Cumbre de Guadalupe", 2046, "El archivo diplomático estadounidense documenta la reunión de Carter, Giscard d’Estaing, Schmidt y Callaghan en enero de 1979 y el tratamiento de la crisis iraní. La tesis del invitado sobre la designación de Jomeini queda sin acreditar con ese registro.", "https://history.state.gov/historicaldocuments/frus1969-76v37/d183"),
    note("Opinión pública y poder", 2356, "El tramo usa la ventana de Overton, el despotismo blando de Tocqueville y la acción no violenta de Gene Sharp. La atribución de conceptos al invitado se conserva como parte de su argumento. El bloque termina con una reflexión sobre cámaras de eco."),
    note("Emergencias y regulación", 2662, "Ramírez usa el clima, los atentados, la pandemia y los controles fronterizos para plantear una tesis sobre el uso de emergencias en la regulación. Presenta la adaptación climática como preferencia y la intencionalidad política como su interpretación."),
    note("Euro digital", 3034, "El BCE presenta el euro digital como un proyecto sujeto a decisión de emisión y como complemento del efectivo. El pago obligatorio de prestaciones en esa moneda se plantea en la entrevista como un escenario.", "https://www.ecb.europa.eu/euro/digital_euro/html/index.ns.html"),
    note("Cartera europea de identidad digital", 3100, "El Reglamento (UE) 2024/1183 establece el marco europeo de identidad digital. El marco de identificación y el proyecto monetario del BCE tienen bases y finalidades distintas.", "https://eur-lex.europa.eu/eli/reg/2024/1183/oj?locale=es"),
    note("Autocrítica y método periodístico", 3337, "El entrevistador pregunta cómo evitar buscar patrones a priori. Ramírez describe su comprobación de fuentes, alude a su trayectoria en prensa y a su colaboración con César Vidal, y cuenta un episodio de su trabajo en una redacción."),
    note("Publicidad y fuentes abiertas", 3840, "El invitado relata presiones publicitarias en prensa, remite a El director de David Jiménez y describe su consulta de Financial Times, The Wall Street Journal, Bloomberg y medios de países enfrentados. Los episodios que atribuye a terceros siguen siendo testimonios."),
    note("Deuda, empleo e inflación", 4304, "El invitado expone su interpretación del endeudamiento posterior a los años setenta, del papel de la banca central y de la absorción laboral de la inmigración en España. Las cifras de coyuntura y las predicciones de crisis requieren series, fechas y definiciones precisas."),
    note("Programas de la Reserva Federal en 2020", 4536, "La Reserva Federal de Nueva York documenta la contratación de BlackRock Financial Markets Advisory como gestor en el programa de crédito corporativo secundario y de State Street como custodio y administrador. Estas funciones tienen un alcance contractual específico.", "https://www.newyorkfed.org/markets/secondary-market-corporate-credit-facility"),
    note("Resolución de Banco Popular", 4898, "La Junta Única de Resolución adoptó el dispositivo de resolución el 7 de junio de 2017, tras la evaluación de inviabilidad o probable inviabilidad del BCE. El documento acredita el mecanismo y la fecha. La calificación de experimento pertenece al invitado.", "https://www.srb.europa.eu/en/node/315"),
    note("Casos comparados", 4966, "Ramírez relaciona a Bukele y Milei con su tesis sobre tecnología pública, deuda y contrapesos. También menciona la Transición española, Marruecos, la Marcha Verde y el Sáhara. El tramo incluye valoraciones personales, comparaciones e hipótesis históricas."),
    note("Citas y preguntas rápidas", 5436, "El presentador propone una dinámica de citas y preguntas breves. Aparecen George Orwell y Honoré de Balzac. Las respuestas son opiniones en un formato rápido."),
    note("Ahorro y valoraciones tecnológicas", 6126, "Ramírez describe su experiencia con la hipoteca y pasa a valoraciones bursátiles, inversiones cruzadas en IA y expectativas sobre salidas a bolsa. Cita a Buffett, Dalio y Graham. El análisis registra observaciones personales y pronósticos fechados."),
    note("Identidad corporativa de Palantir", 6561, "El folleto de Palantir presentado ante la SEC identifica a Karp, Cohen y Thiel en su acuerdo de fundadores y describe su estructura de voto. La afirmación del invitado sobre una fundación por la CIA queda sin respaldo en el folleto.", "https://www.sec.gov/Archives/edgar/data/1321655/000119312520239121/d904406ds1a.htm"),
    note("La república tecnológica", 7106, "El editor identifica a Alexander C. Karp y Nicholas W. Zamiska como coautores y fecha la publicación original en febrero de 2025. En la entrevista, la lectura que hace Ramírez del libro se combina con sus opiniones sobre Palantir y el poder corporativo.", "https://sites.prh.com/technologicalrepublicpressrelease"),
    note("Vigilancia y centros de datos", 6964, "El tramo evoca el panóptico de Bentham, el capitalismo de la vigilancia de Zuboff y el uso de infraestructura, energía y agua por centros de datos. El invitado propone oposición pacífica. Las atribuciones específicas sobre datos y operaciones quedan pendientes de documentación."),
    note("Anuncio del Gran Reinicio", 7528, "El Foro Económico Mundial anunció el Great Reset en junio de 2020. Klaus Schwab y Thierry Malleret publicaron posteriormente el libro de ese título. Los objetivos declarados y la interpretación de Ramírez sobre ellos tienen distinta procedencia.", "https://www.weforum.org/media/the-great-reset-a-unique-twin-summit-to-begin-2021"),
    note("11-M y sentencia de casación", 7896, "Ramírez expone una hipótesis propia sobre el 11-M. La sentencia 503/2008 resuelve recursos contra la sentencia de la Audiencia Nacional 65/2007. Las hipótesis que atribuyen la autoría a otros actores carecen de acreditación en las resoluciones citadas.", "https://vlex.es/vid/delito-terrorismo-ta-43498442"),
    note("El 7 de octubre de 2023", 8560, "La comisión internacional de investigación de la ONU examinó los ataques dirigidos por Hamás y otros grupos armados y la actuación posterior de Israel en Gaza. En la entrevista se añaden preguntas e hipótesis sobre conocimiento previo y respuesta institucional, que requieren evidencias específicas.", "https://www.ohchr.org/sites/default/files/documents/hrbodies/hrcouncil/coiopt/statements/2024-06-19-stm-navi-pillay.pdf"),
    note("Acuerdo entre Arabia Saudí e Irán", 8765, "El comunicado trilateral del 10 de marzo de 2023 documenta que ambos países acordaron restablecer relaciones diplomáticas tras las conversaciones auspiciadas por China. La proximidad temporal con acontecimientos posteriores no acredita su relación causal.", "https://www.mfa.gov.cn/eng./zy/gb/202405/t20240531_11367487.html"),
    note("Líbano, Siria y China", 9131, "La entrevista discute el origen y el papel de Hezbolá, las relaciones regionales de Irán y la política comercial china. El invitado propone una lectura sobre el dólar y el oro. Las generalizaciones sobre comunidades religiosas y las hipótesis institucionales se atribuyen al invitado."),
    note("Ucrania y revisión de una previsión", 9850, "Ramírez admite que esperaba que Putin no invadiera Ucrania. La resolución ES-11/1 de la Asamblea General del 2 de marzo de 2022 deplora la agresión rusa y exige la retirada de sus fuerzas. La tesis de un reparto pactado forma parte de la nueva interpretación del invitado.", "https://docs.un.org/es/A/RES/ES-11/1"),
    note("Cierre del episodio", 10103, "El presentador y el invitado cierran la conversación con una invitación a consultar fuentes y la entrega de un recuerdo. El último segmento de subtítulos comienza en 2:51:11.")
  ];
  const people = [
    ["antonio-herrero", "Antonio Herrero", 574], ["albright", "Madeleine Albright", 729],
    ["rato", "Rodrigo Rato", 966], ["strauss-kahn", "Dominique Strauss-Kahn", 966],
    ["lagarde", "Christine Lagarde", 975], ["von-der-leyen", "Ursula von der Leyen", 975],
    ["mario-draghi", "Mario Draghi", 1105], ["macron", "Emmanuel Macron", 1128],
    ["merz", "Friedrich Merz", 1152], ["starmer", "Keir Starmer", 1171],
    ["truss", "Liz Truss", 1180], ["sunak", "Rishi Sunak", 1180], ["meloni", "Giorgia Meloni", 1195],
    ["sanchez", "Pedro Sánchez", 1074], ["trump", "Donald Trump", 1251],
    ["zapatero", "José Luis Rodríguez Zapatero", 1421], ["abalos", "José Luis Ábalos", 1424],
    ["felipe-gonzalez", "Felipe González", 1447], ["feijoo", "Alberto Núñez Feijóo", 1519],
    ["rivera", "Albert Rivera", 1753], ["soros", "George Soros", 1777], ["iglesias", "Pablo Iglesias", 1782],
    ["carter", "Jimmy Carter", 2046], ["giscard", "Valéry Giscard d’Estaing", 2046], ["jomeini", "Ruhollah Jomeini", 2032],
    ["hoover", "J. Edgar Hoover", 2216], ["hayek", "Friedrich Hayek", 2276], ["tocqueville", "Alexis de Tocqueville", 2413],
    ["sharp", "Gene Sharp", 2515], ["huntington", "Samuel Huntington", 2531], ["wesley-clark", "Wesley Clark", 2879],
    ["cesar-vidal", "César Vidal", 3673], ["david-jimenez", "David Jiménez", 3847],
    ["netanyahu", "Benjamin Netanyahu", 4072], ["orban", "Viktor Orbán", 4080], ["bernanke", "Ben Bernanke", 4417],
    ["skarp", "Alex Karp", 4728], ["thiel", "Peter Thiel", 6611], ["bukele", "Nayib Bukele", 4827],
    ["milei", "Javier Milei", 4974], ["caputo", "Luis Caputo", 5261], ["huerta", "Jesús Huerta de Soto", 4966],
    ["kissinger", "Henry Kissinger", 5056], ["carrero-blanco", "Luis Carrero Blanco", 5056],
    ["juan-carlos-i", "Juan Carlos I", 5105], ["hassan-ii", "Hasán II", 5105],
    ["orwell", "George Orwell", 5369], ["balzac", "Honoré de Balzac", 5562],
    ["buffett", "Warren Buffett", 6235], ["dalio", "Ray Dalio", 6243], ["graham", "Benjamin Graham", 6325],
    ["altman", "Sam Altman", 6420], ["amodei", "Dario Amodei", 6807], ["vance", "JD Vance", 6684],
    ["fink", "Larry Fink", 6924], ["dimon", "Jamie Dimon", 7093], ["bentham", "Jeremy Bentham", 6964],
    ["zuboff", "Shoshana Zuboff", 7039], ["yarvin", "Curtis Yarvin", 7167], ["schwab", "Klaus Schwab", 7524],
    ["aznar", "José María Aznar", 8376], ["trillo", "Federico Trillo", 8407], ["xi", "Xi Jinping", 8765],
    ["assad", "Bashar al-Ásad", 8487], ["triffin", "Robert Triffin", 9501], ["hegseth", "Pete Hegseth", 9762],
    ["ben-gvir", "Itamar Ben-Gvir", 9685], ["putin", "Vladímir Putin", 9857], ["nuland", "Victoria Nuland", 9866]
  ];
  const institutions = [
    ["revolut", "Revolut", 794], ["fmi", "Fondo Monetario Internacional", 934], ["bce", "Banco Central Europeo", 941],
    ["ce", "Comisión Europea", 983], ["blackrock", "BlackRock", 1152], ["plus-ultra", "Plus Ultra Líneas Aéreas", 1348],
    ["psoe", "PSOE", 1039], ["pp", "Partido Popular", 1066], ["uco", "Unidad Central Operativa (UCO)", 1493],
    ["otan", "OTAN", 1543], ["podemos", "Podemos", 1731], ["ciudadanos", "Ciudadanos", 1746], ["vox", "Vox", 1949],
    ["trilateral", "Comisión Trilateral", 2119], ["cfr", "Council on Foreign Relations", 2126], ["fbi", "FBI", 2225],
    ["el-mundo", "El Mundo", 3864], ["expansion", "Expansión", 6144], ["financial-times", "Financial Times", 6399],
    ["wsj", "The Wall Street Journal", 6407], ["bloomberg", "Bloomberg", 6407],
    ["fed", "Reserva Federal", 4536], ["jpmorgan", "JPMorgan Chase", 4536], ["state-street", "State Street", 6909],
    ["nvidia", "NVIDIA", 4655], ["deepseek", "DeepSeek", 4671], ["palantir", "Palantir", 6554],
    ["banco-popular", "Banco Popular", 4898], ["spacex", "SpaceX", 6396], ["openai", "OpenAI", 6799],
    ["anthropic", "Anthropic", 6766], ["cia", "CIA", 1660], ["in-q-tel", "In-Q-Tel", 6561],
    ["vanguard", "Vanguard", 6909], ["wef", "Foro Económico Mundial", 7517], ["audiencia", "Audiencia Nacional", 7896],
    ["supremo", "Tribunal Supremo", 7896], ["haaretz", "Haaretz", 8650], ["hamas", "Hamás", 8618],
    ["hezbola", "Hezbolá", 9168], ["onu", "Organización de las Naciones Unidas", 9401],
    ["mossad", "Mossad", 8568]
  ];
  const subjects = [
    ["15m", "Movimiento 15-M", 1731], ["euro-digital", "Euro digital", 3034],
    ["identidad", "Identidad digital europea", 3100], ["guadalupe", "Cumbre de Guadalupe de 1979", 2046],
    ["11m", "Atentados del 11-M", 7871], ["7oct", "Ataques del 7 de octubre de 2023", 8560],
    ["gran-reinicio", "Gran Reinicio", 7439], ["ucrania", "Invasión rusa de Ucrania de 2022", 9850],
    ["stargate", "Proyecto Stargate", 4693], ["genesis", "Genesis Mission", 4693]
  ];
  const nodes = [{
    id: nodeId("episodio"), name: "Podcast · Lorenzo Ramírez con Adrià Solà Pastor (F75)", kind: "Fuente",
    subtitle: "Una Palabra · 26/11/2026",
    note: "Entrevista sobre periodismo, política española, dinero, inteligencia artificial y geopolítica. Cada minutaje corresponde al inicio del pasaje en los subtítulos automáticos. Los contrastes indican su respaldo documental.",
    source: url, topic3d: "global", x: 5700, y: 4400, podcastNotes: texts.sort((a, b) => a.timeSec - b.timeSec)
  }];
  const edges = [];
  const edge = (id, from, to, type, evidence, reference, confidence = "documentado") => {
    edges.push({
      id: nodeId(id), a: nodeId(from), b: nodeId(to), type,
      note: evidence, source: reference, episodeId, confidence,
      claimStatus: from === "episodio" ? "referencia-editorial" : "hecho-documentado"
    });
  };
  const reviewedEntities = [
    ["adria", "Adrià Solà Pastor", 125, "Persona", "Presentador y entrevistador", "Presenta el programa y conduce la entrevista."],
    ["lorenzo", "Lorenzo Ramírez", 22, "Persona", "Invitado y entrevistado", "La introducción lo presenta como periodista de investigación. Es el invitado al que se atribuyen los argumentos de la entrevista."],
    ...people.map((entry) => [...entry, "Persona"]),
    ...institutions.map((entry) => [...entry, "Organización"]),
    ...subjects.map((entry) => [...entry, "Tema"])
  ];
  reviewedEntities.forEach(([id, name, seconds, kind, relation, evidence], index) => {
    nodes.push({
      id: nodeId(id), name, kind, source: at(seconds), topic3d: "global",
      subtitle: relation || "Referencia en la entrevista",
      note: evidence || "Entidad o tema tratado o mencionado en este pasaje de los subtítulos.",
      x: 4800 + (index % 10) * 295, y: 4640 + Math.floor(index / 10) * 112
    });
    edge("referencia-" + id, "episodio", id, relation || "Mención en la entrevista",
      evidence || "El vínculo acredita la presencia en el texto del episodio.", at(seconds));
  });
  const prospectus = "https://www.sec.gov/Archives/edgar/data/1321655/000119312520239121/d904406ds1a.htm";
  const creditFacility = "https://www.newyorkfed.org/markets/secondary-market-corporate-credit-facility";
  edge("karp-palantir", "skarp", "palantir", "Cofundador", "Identificado en el folleto depositado ante la SEC.", prospectus);
  edge("thiel-palantir", "thiel", "palantir", "Cofundador", "Identificado en el folleto depositado ante la SEC.", prospectus);
  edge("fed-blackrock", "fed", "blackrock", "Gestión del crédito corporativo secundario", "Contrato documentado por la Reserva Federal de Nueva York en marzo de 2020.", creditFacility);
  edge("fed-state-street", "fed", "state-street", "Custodia del programa de crédito", "Funciones de custodia y administración documentadas en abril de 2020.", creditFacility);
  edge("bce-euro", "bce", "euro-digital", "Desarrollo del proyecto", "El BCE publica el estado del proyecto y las condiciones para una eventual emisión.", "https://www.ecb.europa.eu/euro/digital_euro/html/index.ns.html");
  edge("schwab-wef", "schwab", "wef", "Fundador del foro", "El Foro identifica a Klaus Schwab como su fundador.", "https://www.weforum.org/media/klaus-schwab-and-thierry-malleret-release-covid-19-the-great-reset-the-first-policy-book-on-the-covid-crisis-globally");
  edge("wef-reinicio", "wef", "gran-reinicio", "Presentación pública de la iniciativa", "El Foro realizó el anuncio el 3 de junio de 2020.", "https://www.weforum.org/media/the-great-reset-a-unique-twin-summit-to-begin-2021");
  edge("supremo-11m", "supremo", "11m", "Sentencia de casación", "Sentencia 503/2008 sobre los recursos relativos a los atentados.", "https://vlex.es/vid/delito-terrorismo-ta-43498442");
  edge("onu-ucrania", "onu", "ucrania", "Resolución de la Asamblea General", "Resolución ES-11/1 aprobada el 2 de marzo de 2022.", "https://docs.un.org/es/A/RES/ES-11/1");

  return {
    metadata: {
      id: episodeId, title, url, publishedAt, sourceOrder: 75,
      channel: "Adrià Solà Pastor", host: "Adrià Solà Pastor", guest: "Lorenzo Ramírez",
      reviewStage: "texto_completo_audio_y_revision_editorial_pendientes",
      transcriptAvailable: true, transcriptTimecodesAvailable: true,
      transcriptTimestampedSegments: 1362, transcriptLastTimestamp: "02:51:11",
      transcriptAudioMatched: false,
      methodologicalNote: "Lectura de los 1.362 segmentos del TXT de subtítulos automáticos archivado en Drive institucional. Las menciones enlazan con el pasaje y los contrastes con su documento de referencia. El cotejo con el audio queda pendiente."
    },
    nodes, edges
  };
})();
