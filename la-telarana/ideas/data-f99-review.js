/* F99 · Mario Conde, el poder y la pérdida de libertad */
(function(graph){
"use strict";
const nodes = [
  {
    "id": "idea-f99-azar",
    "title": "Un atasco ausente y la interpretación del azar",
    "statement": "Conde atribuye su llegada a tiempo al hospital al tráfico despejado. A partir de esa contingencia plantea que llamamos azar a las causas que ignoramos.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:02:44–00:04:52 · segmentos 24 a 43",
      "exactQuote": false
    },
    "inquiry": "¿Se puede estimar qué habría pasado si el viaje se hubiera alargado?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:02:44–00:04:52 · segmentos 24 a 43",
        "segmentRange": [
          24,
          44
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde atribuye su llegada a tiempo al hospital al tráfico despejado. A partir de esa contingencia plantea que llamamos azar a las causas que ignoramos.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-vida",
    "title": "La fragilidad devuelve la atención al presente",
    "statement": "La espera sin saber si reaccionaría después de una intervención lleva a Conde a valorar lo que aún puede hacer en el instante actual.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:04:52–00:06:30 · segmentos 43 a 56",
      "exactQuote": false
    },
    "inquiry": "¿Qué cambios de conducta siguieron a la operación?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:04:52–00:06:30 · segmentos 43 a 56",
        "segmentRange": [
          43,
          57
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La espera sin saber si reaccionaría después de una intervención lleva a Conde a valorar lo que aún puede hacer en el instante actual.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-dign",
    "title": "El balance personal cambia la medida del éxito",
    "statement": "Ante los méritos y la riqueza que enumera Sabat, Conde se juzga por si cedió en su dignidad cuando las circunstancias empeoraron.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:06:39–00:09:26 · segmentos 57 a 80",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distingue esa evaluación íntima de la responsabilidad por decisiones concretas?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:06:39–00:09:26 · segmentos 57 a 80",
        "segmentRange": [
          57,
          81
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ante los méritos y la riqueza que enumera Sabat, Conde se juzga por si cedió en su dignidad cuando las circunstancias empeoraron.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-tri",
    "title": "Crédito, prensa y política se refuerzan",
    "statement": "Conde sitúa el poder de la España de los ochenta en la interacción de los dirigentes de la banca, la prensa y los partidos. Se coloca dentro de los tres círculos.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:10:35–00:12:31 · segmentos 89 a 103",
      "exactQuote": false
    },
    "inquiry": "¿Qué decisiones permiten documentar esa influencia recíproca?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:10:35–00:12:31 · segmentos 89 a 103",
        "segmentRange": [
          89,
          104
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde sitúa el poder de la España de los ochenta en la interacción de los dirigentes de la banca, la prensa y los partidos. Se coloca dentro de los tres círculos.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-civil",
    "title": "El poder tutelar reduce el margen de la sociedad civil",
    "statement": "Al recordar su discurso de 1993, Conde cuestiona que los ciudadanos deleguen la responsabilidad de su destino en la clase política.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:12:43–00:14:06 · segmentos 104 a 115",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se distingue la tutela de la provisión de servicios públicos?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:12:43–00:14:06 · segmentos 104 a 115",
        "segmentRange": [
          104,
          116
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Al recordar su discurso de 1993, Conde cuestiona que los ciudadanos deleguen la responsabilidad de su destino en la clase política.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Universidad Complutense de Madrid · Investidura de Mario Conde y posterior retirada del título",
        "url": "https://www.ucm.es/la-universidad-complutense-retira-su-doctorado-honoris-causa-a-mario-conde-26-de-abril/"
      }
    ]
  },
  {
    "id": "idea-f99-dir",
    "title": "La dependencia editorial puede pasar por el crédito",
    "statement": "Conde interpreta una conversación atribuida a un ministro ante cinco banqueros como un intento de influir sobre un periódico. Su relato no demuestra la intervención.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:14:06–00:16:13 · segmentos 115 a 130",
      "exactQuote": false
    },
    "inquiry": "¿Hay actas o testimonios independientes de aquella reunión?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:14:06–00:16:13 · segmentos 115 a 130",
        "segmentRange": [
          115,
          131
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde interpreta una conversación atribuida a un ministro ante cinco banqueros como un intento de influir sobre un periódico. Su relato no demuestra la intervención.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-gest",
    "title": "El votante elige a quien ejecuta decisiones ajenas, según Conde",
    "statement": "El invitado usa la política monetaria común y la negociación del gasto militar para cuestionar la autonomía de los cargos elegidos.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:17:08–00:19:20 · segmentos 137 a 155",
      "exactQuote": false
    },
    "inquiry": "¿Qué competencias están realmente delegadas y cuáles admiten decisión nacional?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:17:08–00:19:20 · segmentos 137 a 155",
        "segmentRange": [
          137,
          156
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El invitado usa la política monetaria común y la negociación del gasto militar para cuestionar la autonomía de los cargos elegidos.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ],
    "documentaryReferences": [
      {
        "label": "BCE · La política monetaria del BCE, capítulo 1",
        "url": "https://www.ecb.europa.eu/pub/pdf/other/monetarypolicy2004es.pdf#page=10"
      }
    ]
  },
  {
    "id": "idea-f99-glob",
    "title": "La internacionalización dificulta identificar al decisor financiero",
    "statement": "Conde contrapone la visibilidad de los cinco banqueros a la gestión de grandes carteras. Su ejemplo de retirada de fondos es hipotético.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:16:13–00:17:08 · segmentos 130 a 137",
      "exactQuote": false
    },
    "inquiry": "¿Qué facultades conserva el titular del capital frente a la gestora?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:16:13–00:17:08 · segmentos 130 a 137",
        "segmentRange": [
          130,
          138
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde contrapone la visibilidad de los cinco banqueros a la gestión de grandes carteras. Su ejemplo de retirada de fondos es hipotético.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:19:57–00:20:11 · segmentos 160 a 164",
        "segmentRange": [
          160,
          165
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde contrapone la visibilidad de los cinco banqueros a la gestión de grandes carteras. Su ejemplo de retirada de fondos es hipotético.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:21:14–00:21:56 · segmentos 173 a 179",
        "segmentRange": [
          173,
          180
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde contrapone la visibilidad de los cinco banqueros a la gestión de grandes carteras. Su ejemplo de retirada de fondos es hipotético.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-plat",
    "title": "Muchas voces pueden depender de pocos canales",
    "statement": "El pódcast permite publicar sin el filtro del periódico, pero Conde observa que las redes que distribuyen ese contenido se concentran en pocas manos.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:20:11–00:21:14 · segmentos 164 a 173",
      "exactQuote": false
    },
    "inquiry": "¿Qué cambia para un creador tras una adquisición de plataformas?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:20:11–00:21:14 · segmentos 164 a 173",
        "segmentRange": [
          164,
          174
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El pódcast permite publicar sin el filtro del periódico, pero Conde observa que las redes que distribuyen ese contenido se concentran en pocas manos.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-aso",
    "title": "La pérdida de asociaciones deja al ciudadano sin interlocutores",
    "statement": "Conde echa en falta ateneos, academias y corporaciones que permitan intervenir entre elecciones. Atribuye su debilitamiento a una estrategia política que no documenta.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:21:56–00:23:18 · segmentos 179 a 191",
      "exactQuote": false
    },
    "inquiry": "¿Qué evolución muestra la participación asociativa?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:21:56–00:23:18 · segmentos 179 a 191",
        "segmentRange": [
          179,
          192
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde echa en falta ateneos, academias y corporaciones que permitan intervenir entre elecciones. Atribuye su debilitamiento a una estrategia política que no documenta.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-valor",
    "title": "El patrimonio puede confundirse con el mérito",
    "statement": "Conde recurre al contraste entre un pequeño hurto y un gran enriquecimiento para denunciar una escala de respeto basada en cantidades.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:23:26–00:24:54 · segmentos 192 a 202",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo deja de importar cómo se obtuvo la riqueza?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:23:26–00:24:54 · segmentos 192 a 202",
        "segmentRange": [
          192,
          203
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde recurre al contraste entre un pequeño hurto y un gran enriquecimiento para denunciar una escala de respeto basada en cantidades.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-cam",
    "title": "Una segunda cámara con experiencia profesional",
    "statement": "Conde propone incorporar a personas con trayectoria en medicina, sindicatos y empresas para compensar el predominio de los partidos.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:25:19–00:26:43 · segmentos 206 a 217",
      "exactQuote": false
    },
    "inquiry": "¿Quién elegiría a esos representantes y ante quién responderían?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:25:19–00:26:43 · segmentos 206 a 217",
        "segmentRange": [
          206,
          218
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde propone incorporar a personas con trayectoria en medicina, sindicatos y empresas para compensar el predominio de los partidos.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-may",
    "title": "La disciplina de partido puede debilitar el control parlamentario",
    "statement": "Conde sostiene que una mayoría disciplinada reduce la capacidad de los diputados de controlar al Ejecutivo. Extiende la crítica a los nombramientos judiciales.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:26:43–00:28:12 · segmentos 217 a 230",
      "exactQuote": false
    },
    "inquiry": "¿Qué designaciones y qué votaciones concretas permiten evaluar su tesis?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:26:43–00:28:12 · segmentos 217 a 230",
        "segmentRange": [
          217,
          231
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde sostiene que una mayoría disciplinada reduce la capacidad de los diputados de controlar al Ejecutivo. Extiende la crítica a los nombramientos judiciales.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-causa",
    "title": "Una decisión bancaria interpretada como represalia",
    "statement": "Conde invoca una llamada y una oferta de salida para atribuir un motivo político a la intervención. El cambio del consejo está documentado. Las motivaciones atribuidas no lo están.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:28:15–00:29:47 · segmentos 231 a 245",
      "exactQuote": false
    },
    "inquiry": "¿Qué revelan los informes de solvencia y los expedientes de la época?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:28:15–00:29:47 · segmentos 231 a 245",
        "segmentRange": [
          231,
          246
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde invoca una llamada y una oferta de salida para atribuir un motivo político a la intervención. El cambio del consejo está documentado. Las motivaciones atribuidas no lo están.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:30:42–00:32:34 · segmentos 252 a 266",
        "segmentRange": [
          252,
          267
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde invoca una llamada y una oferta de salida para atribuir un motivo político a la intervención. El cambio del consejo está documentado. Las motivaciones atribuidas no lo están.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Banco de España · El Fondo de Garantía de Depósitos y el saneamiento bancario",
        "url": "https://www.bde.es/f/webbde/Secciones/Publicaciones/InformesBoletinesRevistas/RevistaEstabilidadFinanciera/02/Fic/estfin03.pdf#page=176"
      }
    ]
  },
  {
    "id": "idea-f99-invers",
    "title": "Una inversión previa como objeción al diagnóstico bancario",
    "statement": "Conde sostiene que una entrada de capital reciente contradecía el deterioro del banco. Una inversión también puede basarse en información incompleta.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:30:51–00:31:27 · segmentos 253 a 257",
      "exactQuote": false
    },
    "inquiry": "¿A qué datos de riesgo accedió el inversor?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:30:51–00:31:27 · segmentos 253 a 257",
        "segmentRange": [
          253,
          258
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde sostiene que una entrada de capital reciente contradecía el deterioro del banco. Una inversión también puede basarse en información incompleta.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-aut",
    "title": "Autoridad personal y facultades jurídicas",
    "statement": "Para Conde, la historia personal del monarca le dio un margen de influencia que el texto constitucional por sí solo no explica.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:32:40–00:33:53 · segmentos 267 a 276",
      "exactQuote": false
    },
    "inquiry": "¿Qué actuaciones muestran el ejercicio de esa influencia?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:32:40–00:33:53 · segmentos 267 a 276",
        "segmentRange": [
          267,
          277
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Para Conde, la historia personal del monarca le dio un margen de influencia que el texto constitucional por sí solo no explica.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-portada",
    "title": "El relato público puede agravar una crisis personal",
    "statement": "Conde encadena bloqueo de fondos, procedimiento penal y difusión en prensa. Recuerda una divergencia entre una conversación privada y la posición de un diario.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:35:02–00:36:53 · segmentos 284 a 299",
      "exactQuote": false
    },
    "inquiry": "¿Qué publicó exactamente el periódico aquel día?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:35:02–00:36:53 · segmentos 284 a 299",
        "segmentRange": [
          284,
          300
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde encadena bloqueo de fondos, procedimiento penal y difusión en prensa. Recuerda una divergencia entre una conversación privada y la posición de un diario.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-ironia",
    "title": "El encierro como protección involuntaria",
    "statement": "Conde reinterpreta su ingreso en prisión a raíz de lo que dice que le contó otro preso sobre un posible ataque contra él.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:36:58–00:40:34 · segmentos 300 a 329",
      "exactQuote": false
    },
    "inquiry": "¿Existe una investigación independiente de esa amenaza?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:36:58–00:40:34 · segmentos 300 a 329",
        "segmentRange": [
          300,
          330
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde reinterpreta su ingreso en prisión a raíz de lo que dice que le contó otro preso sobre un posible ataque contra él.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-limite",
    "title": "Una vivencia de injusticia no basta para una regla general",
    "statement": "Tras recordar la visita de su familia, Conde admite que para generalizar su juicio sobre la justicia necesitaría una base de casos más amplia.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:40:40–00:42:58 · segmentos 330 a 348",
      "exactQuote": false
    },
    "inquiry": "¿Qué muestra representativa permitiría contrastar su juicio?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:40:40–00:42:58 · segmentos 330 a 348",
        "segmentRange": [
          330,
          349
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Tras recordar la visita de su familia, Conde admite que para generalizar su juicio sobre la justicia necesitaría una base de casos más amplia.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-exp",
    "title": "El régimen penitenciario visto por quien lo sufre",
    "statement": "El invitado distingue el miedo en la celda del temor a un atentado. Estudió derecho penitenciario para entender una situación que no había conocido en su formación.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:42:58–00:44:59 · segmentos 348 a 366",
      "exactQuote": false
    },
    "inquiry": "¿Qué parte de la experiencia se aplica a otros presos?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:42:58–00:44:59 · segmentos 348 a 366",
        "segmentRange": [
          348,
          367
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El invitado distingue el miedo en la celda del temor a un atentado. Estudió derecho penitenciario para entender una situación que no había conocido en su formación.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-odio",
    "title": "El rencor ocupa el espacio de otras prioridades",
    "statement": "La imagen de una capilla gallega ayuda a Conde a explicar su rechazo de la venganza. Recuperar la vida le importa más que prolongar el agravio.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:45:09–00:46:43 · segmentos 367 a 379",
      "exactQuote": false
    },
    "inquiry": "¿Cómo separa renunciar al odio de reclamar una reparación?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:45:09–00:46:43 · segmentos 367 a 379",
        "segmentRange": [
          367,
          380
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La imagen de una capilla gallega ayuda a Conde a explicar su rechazo de la venganza. Recuperar la vida le importa más que prolongar el agravio.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-tiempo",
    "title": "La juventud como medida del valor del tiempo",
    "statement": "Sabat dice que Branson cambiaría sus islas por volver a tener treinta años. Conde se pregunta si empleó su tiempo en formarse más allá de memorizar temarios.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:46:46–00:48:42 · segmentos 380 a 396",
      "exactQuote": false
    },
    "inquiry": "¿Qué se aprende con el tiempo que no se obtiene con dinero?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:46:46–00:48:42 · segmentos 380 a 396",
        "segmentRange": [
          380,
          397
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Sabat dice que Branson cambiaría sus islas por volver a tener treinta años. Conde se pregunta si empleó su tiempo en formarse más allá de memorizar temarios.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-talla",
    "title": "El carácter se talla con decisiones",
    "statement": "Una escultura de un hombre tallándose a sí mismo representa para Conde el margen de elección que dejan la biología y la educación.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:48:42–00:50:02 · segmentos 396 a 407",
      "exactQuote": false
    },
    "inquiry": "¿Cómo afectan los condicionantes sociales a ese margen?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:48:42–00:50:02 · segmentos 396 a 407",
        "segmentRange": [
          396,
          408
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una escultura de un hombre tallándose a sí mismo representa para Conde el margen de elección que dejan la biología y la educación.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-venta",
    "title": "Diseñar la venta vale más que cobrarla",
    "statement": "Conde recuerda con más satisfacción la estrategia de una operación empresarial que los 125 millones de dólares que dice haber recibido.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:50:13–00:51:50 · segmentos 408 a 423",
      "exactQuote": false
    },
    "inquiry": "¿Qué parte de su satisfacción depende de la seguridad económica conseguida?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:50:13–00:51:50 · segmentos 408 a 423",
        "segmentRange": [
          408,
          424
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde recuerda con más satisfacción la estrategia de una operación empresarial que los 125 millones de dólares que dice haber recibido.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-cel",
    "title": "Una experiencia adversa como prueba de coherencia",
    "statement": "Conde apenas recuerda el día en que lo nombraron presidente. De su primera celda recuerda el frío, el olor y el golpe de la puerta. Allí puso a prueba sus convicciones.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:52:00–00:54:26 · segmentos 425 a 449",
      "exactQuote": false
    },
    "inquiry": "¿Cómo recuerda el cambio entre el despacho y el encierro?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:52:00–00:54:26 · segmentos 425 a 449",
        "segmentRange": [
          425,
          450
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde apenas recuerda el día en que lo nombraron presidente. De su primera celda recuerda el frío, el olor y el golpe de la puerta. Allí puso a prueba sus convicciones.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-obed",
    "title": "El coste de conservar poder",
    "statement": "Conde cree que sus hijos valoran su resistencia más que su fortuna. Para él, conservar una posición de poder suele exigir concesiones difíciles de aceptar.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:55:43–00:57:20 · segmentos 458 a 471",
      "exactQuote": false
    },
    "inquiry": "¿Qué concesiones concretas atribuye al sistema?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:55:43–00:57:20 · segmentos 458 a 471",
        "segmentRange": [
          458,
          472
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde cree que sus hijos valoran su resistencia más que su fortuna. Para él, conservar una posición de poder suele exigir concesiones difíciles de aceptar.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-ego",
    "title": "La riqueza como clasificación social",
    "statement": "¿Qué permiten cinco mil millones que no permita uno? Para Conde, el premio es superar al vecino. Las grandes fortunas le recuerdan a los títulos nobiliarios.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:57:32–01:01:44 · segmentos 472 a 508",
      "exactQuote": false
    },
    "inquiry": "¿Cuánto consumo adicional explica la acumulación?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:57:32–01:01:44 · segmentos 472 a 508",
        "segmentRange": [
          472,
          509
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "¿Qué permiten cinco mil millones que no permita uno? Para Conde, el premio es superar al vecino. Las grandes fortunas le recuerdan a los títulos nobiliarios.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-fe",
    "title": "La pregunta por la causa sobrevive a la pérdida de fe",
    "statement": "Conde cree en una causa creadora. Recuerda que a los dieciocho años, mientras iba a misa, sintió que perdía la fe. El nihilismo tampoco le convenció.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "01:01:46–01:04:11 · segmentos 509 a 528",
      "exactQuote": false
    },
    "inquiry": "¿Qué diferencia establece entre una causa y un dogma?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:01:46–01:04:11 · segmentos 509 a 528",
        "segmentRange": [
          509,
          529
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde cree en una causa creadora. Recuerda que a los dieciocho años, mientras iba a misa, sintió que perdía la fe. El nihilismo tampoco le convenció.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-conc",
    "title": "Dos explicaciones de la conciencia",
    "statement": "¿La mente produce la conciencia o participa en una conciencia universal? Conde deja abierta la cuestión y dice que prefiere sentir esa vida interior a definirla.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "01:04:20–01:08:10 · segmentos 529 a 557",
      "exactQuote": false
    },
    "inquiry": "¿Qué observación permitiría distinguirlas?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:04:20–01:08:10 · segmentos 529 a 557",
        "segmentRange": [
          529,
          558
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "¿La mente produce la conciencia o participa en una conciencia universal? Conde deja abierta la cuestión y dice que prefiere sentir esa vida interior a definirla.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-of",
    "title": "El propósito del trabajo tras la automatización",
    "statement": "Sabat imagina que una IA prepare mejor un programa o una operación financiera. Si lo que daba sentido al trabajo era hacerlo, ¿bastaría con cobrar una renta?",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "01:08:15–01:09:24 · segmentos 558 a 568",
      "exactQuote": false
    },
    "inquiry": "¿Qué parte de la satisfacción procede de ejecutar personalmente la tarea?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:08:15–01:09:24 · segmentos 558 a 568",
        "segmentRange": [
          558,
          569
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Sabat imagina que una IA prepare mejor un programa o una operación financiera. Si lo que daba sentido al trabajo era hacerlo, ¿bastaría con cobrar una renta?",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-auto",
    "title": "Conducta de autopreservación y conciencia",
    "statement": "Conde interpreta la resistencia al apagado como indicio de conciencia. Los ensayos de Anthropic simulan conflictos de objetivos. No prueban que la máquina sienta.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "01:09:24–01:12:39 · segmentos 568 a 595",
      "exactQuote": false
    },
    "inquiry": "¿Qué conducta distinguiría una estrategia aprendida de una experiencia subjetiva?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:09:24–01:12:39 · segmentos 568 a 595",
        "segmentRange": [
          568,
          596
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde interpreta la resistencia al apagado como indicio de conciencia. Los ensayos de Anthropic simulan conflictos de objetivos. No prueban que la máquina sienta.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Anthropic · Pruebas de comportamiento en escenarios simulados",
        "url": "https://www.anthropic.com/research/agentic-misalignment"
      }
    ]
  },
  {
    "id": "idea-f99-fin",
    "title": "Desaparición de un orden y extinción de la especie",
    "statement": "Sabat imagina una humanidad tan pasajera como los dinosaurios. Conde distingue esa posibilidad del declive que atribuye a Europa y lo compara con la caída de Roma.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "01:12:39–01:14:56 · segmentos 595 a 615",
      "exactQuote": false
    },
    "inquiry": "¿Hasta dónde llega la analogía histórica?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:12:39–01:14:56 · segmentos 595 a 615",
        "segmentRange": [
          595,
          616
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Sabat imagina una humanidad tan pasajera como los dinosaurios. Conde distingue esa posibilidad del declive que atribuye a Europa y lo compara con la caída de Roma.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-cos",
    "title": "El presente humano a escala cósmica",
    "statement": "Isabel la Católica y Jesús parecen cercanos frente a los miles de millones de años del universo. Conde usa esa escala para imaginar una humanidad aún en evolución.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "01:15:09–01:18:17 · segmentos 617 a 644",
      "exactQuote": false
    },
    "inquiry": "¿Qué se puede deducir sobre el futuro a partir de esa diferencia de escalas?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:15:09–01:18:17 · segmentos 617 a 644",
        "segmentRange": [
          617,
          645
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Isabel la Católica y Jesús parecen cercanos frente a los miles de millones de años del universo. Conde usa esa escala para imaginar una humanidad aún en evolución.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-din",
    "title": "La unidad de cuenta sobrevive a la convertibilidad",
    "statement": "Dos ovejas por un burro ilustran para Conde qué aporta una medida común del valor. En 1971 Nixon suspendió el canje oficial de dólares por oro.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "01:18:44–01:20:44 · segmentos 648 a 664",
      "exactQuote": false
    },
    "inquiry": "¿Qué sostiene la confianza en una unidad sin canje por oro?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:18:44–01:20:44 · segmentos 648 a 664",
        "segmentRange": [
          648,
          665
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Dos ovejas por un burro ilustran para Conde qué aporta una medida común del valor. En 1971 Nixon suspendió el canje oficial de dólares por oro.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Federal Reserve History · Fin de la conversión del dólar en oro",
        "url": "https://www.federalreservehistory.org/essays/gold-convertibility-ends"
      }
    ]
  },
  {
    "id": "idea-f99-dep",
    "title": "El crédito crea dinero bancario",
    "statement": "En el ejemplo de Conde, un cliente conserva 50.000 euros y otro recibe un crédito de 25.000. El préstamo crea un depósito y también una deuda.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "01:20:51–01:21:57 · segmentos 665 a 673",
      "exactQuote": false
    },
    "inquiry": "¿Qué límites de balance y liquidez condicionan el préstamo?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:20:51–01:21:57 · segmentos 665 a 673",
        "segmentRange": [
          665,
          674
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En el ejemplo de Conde, un cliente conserva 50.000 euros y otro recibe un crédito de 25.000. El préstamo crea un depósito y también una deuda.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Banco de Inglaterra · La creación de dinero en la economía moderna",
        "url": "https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy"
      }
    ]
  },
  {
    "id": "idea-f99-btc",
    "title": "La escasez no determina por sí sola el precio",
    "statement": "Conde compara la emisión monetaria con los 21 millones de bitcoins previstos. Su pronóstico de subida supone que la demanda siga creciendo.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "01:22:06–01:23:27 · segmentos 674 a 685",
      "exactQuote": false
    },
    "inquiry": "¿Qué sucede cuando la demanda cae?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:22:06–01:23:27 · segmentos 674 a 685",
        "segmentRange": [
          674,
          686
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde compara la emisión monetaria con los 21 millones de bitcoins previstos. Su pronóstico de subida supone que la demanda siga creciendo.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-mon",
    "title": "Activos digitales con una unidad de referencia",
    "statement": "Frente a la volatilidad, Conde describe fichas digitales que toman como referencia el dólar o el oro. La referencia elegida vuelve a importar.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "01:23:37–01:25:53 · segmentos 686 a 701",
      "exactQuote": false
    },
    "inquiry": "¿Qué mecanismos sostienen el canje prometido?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:23:37–01:25:53 · segmentos 686 a 701",
        "segmentRange": [
          686,
          702
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Frente a la volatilidad, Conde describe fichas digitales que toman como referencia el dólar o el oro. La referencia elegida vuelve a importar.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-red",
    "title": "La confianza cambia de intermediario",
    "statement": "La pantalla del móvil muestra un saldo. El registro depende de una red y la cartera permite operar con él. Conde compara esa confianza con la de una sucursal.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "01:25:59–01:29:12 · segmentos 702 a 728",
      "exactQuote": false
    },
    "inquiry": "¿Qué obligaciones cumple cada participante en una transacción?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:25:59–01:29:12 · segmentos 702 a 728",
        "segmentRange": [
          702,
          729
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La pantalla del móvil muestra un saldo. El registro depende de una red y la cartera permite operar con él. Conde compara esa confianza con la de una sucursal.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-eur",
    "title": "Privacidad y límites de saldo del euro digital",
    "statement": "Conde teme que el euro digital permita rastrear compras hoy anónimas. Presenta 3.000 euros como posible límite. El proyecto citado no fija esa cifra.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "01:29:21–01:32:55 · segmentos 729 a 759",
      "exactQuote": false
    },
    "inquiry": "¿Qué datos serían visibles para cada intermediario?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:29:21–01:32:55 · segmentos 729 a 759",
        "segmentRange": [
          729,
          760
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde teme que el euro digital permita rastrear compras hoy anónimas. Presenta 3.000 euros como posible límite. El proyecto citado no fija esa cifra.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ],
    "documentaryReferences": [
      {
        "label": "BCE · Decisión de pasar a la fase de preparación del euro digital",
        "url": "https://www.ecb.europa.eu/press/pr/date/2023/html/ecb.pr231018~111a014ae7.es.html"
      }
    ]
  },
  {
    "id": "idea-f99-pagar",
    "title": "Aceptar el dinero y distribuirlo son funciones distintas",
    "statement": "Un acreedor puede rechazar unas gafas. Conde usa el ejemplo para explicar el curso legal y anticipa que los bancos querrán intervenir en el cobro digital.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "01:33:02–01:35:23 · segmentos 760 a 778",
      "exactQuote": false
    },
    "inquiry": "¿Qué reglas y excepciones se aplicarían a los pagos digitales?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:33:02–01:35:23 · segmentos 760 a 778",
        "segmentRange": [
          760,
          779
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Un acreedor puede rechazar unas gafas. Conde usa el ejemplo para explicar el curso legal y anticipa que los bancos querrán intervenir en el cobro digital.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-met",
    "title": "Las categorías organizan la memoria",
    "statement": "Ante un temario de 550 temas, Conde avanzó muy despacio hasta poder enlazar las categorías. Cuenta que pasó de llevar tres temas a preparar todo Derecho Civil.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "01:35:34–01:38:44 · segmentos 779 a 804",
      "exactQuote": false
    },
    "inquiry": "¿Cómo medía el avance antes de recitar el temario completo?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:35:34–01:38:44 · segmentos 779 a 804",
        "segmentRange": [
          779,
          805
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ante un temario de 550 temas, Conde avanzó muy despacio hasta poder enlazar las categorías. Cuenta que pasó de llevar tres temas a preparar todo Derecho Civil.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-caso",
    "title": "La transferencia a un caso nuevo mide comprensión",
    "statement": "Un opositor sabía repetir el artículo, pero no supo aplicarlo cuando murió el dueño de la finca. Para Conde, resolver el caso es la verdadera prueba.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "01:38:44–01:39:39 · segmentos 804 a 811",
      "exactQuote": false
    },
    "inquiry": "¿Podría resolver el alumno un caso planteado en otros términos?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:38:44–01:39:39 · segmentos 804 a 811",
        "segmentRange": [
          804,
          812
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Un opositor sabía repetir el artículo, pero no supo aplicarlo cuando murió el dueño de la finca. Para Conde, resolver el caso es la verdadera prueba.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-trab",
    "title": "El esfuerzo después del examen",
    "statement": "Conde iba a irse cuando le insistieron en que esperara. Diez minutos después lo llamaron a examen. Atribuye la nota a años de trabajo y sigue estudiando.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "01:39:53–01:43:01 · segmentos 812 a 836",
      "exactQuote": false
    },
    "inquiry": "¿Qué hábitos conservó al acabar la oposición?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:39:53–01:43:01 · segmentos 812 a 836",
        "segmentRange": [
          812,
          837
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde iba a irse cuando le insistieron en que esperara. Diez minutos después lo llamaron a examen. Atribuye la nota a años de trabajo y sigue estudiando.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-vino",
    "title": "Someter la pericia declarada a una prueba",
    "statement": "Un invitado creyó reconocer un vino israelí. Conde le reveló que era de Ciudad Real y dice que nunca más le habló. Él mismo admite que apenas distingue sabores.",
    "kind": "tesis",
    "domain": "Poder y sociedad",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "01:43:43–01:46:02 · segmentos 843 a 865",
      "exactQuote": false
    },
    "inquiry": "¿Qué mostraría una serie de catas a ciegas frente a esta anécdota?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:43:43–01:46:02 · segmentos 843 a 865",
        "segmentRange": [
          843,
          866
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Un invitado creyó reconocer un vino israelí. Conde le reveló que era de Ciudad Real y dice que nunca más le habló. Él mismo admite que apenas distingue sabores.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "idea-f99-pena",
    "title": "Las dos condenas se recuerdan con distinta precisión",
    "statement": "El primer caso, Argentia Trust, supuso cuatro años y seis meses. Conde lo redondea a cuatro y distingue los diez que subieron a veinte en Banesto.",
    "kind": "objecion",
    "domain": "Poder y sociedad",
    "status": "marco_analitico",
    "origin": "contraste_editorial",
    "source": {
      "sourceId": "F99",
      "title": "Mario Conde: La verdad oculta sobre el sistema de poder en la sociedad #LFDE",
      "author": "Mario Conde en conversación con Uri Sabat",
      "location": "00:44:03–00:44:16 · segmentos 356 a 358",
      "exactQuote": false
    },
    "inquiry": "¿A qué resolución corresponde cada cifra?",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:44:03–00:44:16 · segmentos 356 a 358",
        "segmentRange": [
          356,
          359
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El primer caso, Argentia Trust, supuso cuatro años y seis meses. Conde lo redondea a cuatro y distingue los diez que subieron a veinte en Banesto.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Servimedia · Condena de cuatro años y seis meses en Argentia Trust",
        "url": "https://www.servimedia.es/noticias/conde-supremo-condena-4-anos-6-meses-prision-apropiacion-indebida-600-millones-argentia-trust/1411000930"
      }
    ]
  }
];
const edges = [
  {
    "id": "r-f99-azar-vida",
    "from": "idea-f99-azar",
    "to": "idea-f99-vida",
    "kind": "relaciona",
    "note": "El desenlace que dependía de unos minutos hace visible la fragilidad.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:02:44–00:04:52 · segmentos 24 a 43",
        "segmentRange": [
          24,
          44
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El desenlace que dependía de unos minutos hace visible la fragilidad.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:04:52–00:06:30 · segmentos 43 a 56",
        "segmentRange": [
          43,
          57
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El desenlace que dependía de unos minutos hace visible la fragilidad.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-vida-dign",
    "from": "idea-f99-vida",
    "to": "idea-f99-dign",
    "kind": "relaciona",
    "note": "En el hospital la valoración del presente se convierte en un balance de vida.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:04:52–00:06:30 · segmentos 43 a 56",
        "segmentRange": [
          43,
          57
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En el hospital la valoración del presente se convierte en un balance de vida.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:06:39–00:09:26 · segmentos 57 a 80",
        "segmentRange": [
          57,
          81
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En el hospital la valoración del presente se convierte en un balance de vida.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-tri-civil",
    "from": "idea-f99-tri",
    "to": "idea-f99-civil",
    "kind": "relaciona",
    "note": "La concentración de poder plantea cuánto espacio queda para decisiones ciudadanas.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:10:35–00:12:31 · segmentos 89 a 103",
        "segmentRange": [
          89,
          104
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La concentración de poder plantea cuánto espacio queda para decisiones ciudadanas.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:12:43–00:14:06 · segmentos 104 a 115",
        "segmentRange": [
          104,
          116
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La concentración de poder plantea cuánto espacio queda para decisiones ciudadanas.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-tri-dir",
    "from": "idea-f99-tri",
    "to": "idea-f99-dir",
    "kind": "relaciona",
    "note": "La reunión recordada ilustra la interacción que Conde propone entre tres sectores.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:10:35–00:12:31 · segmentos 89 a 103",
        "segmentRange": [
          89,
          104
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La reunión recordada ilustra la interacción que Conde propone entre tres sectores.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:14:06–00:16:13 · segmentos 115 a 130",
        "segmentRange": [
          115,
          131
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La reunión recordada ilustra la interacción que Conde propone entre tres sectores.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-tri-glob",
    "from": "idea-f99-tri",
    "to": "idea-f99-glob",
    "kind": "relaciona",
    "note": "El modelo cambia de escala cuando los intermediarios gestionan carteras internacionales.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:10:35–00:12:31 · segmentos 89 a 103",
        "segmentRange": [
          89,
          104
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El modelo cambia de escala cuando los intermediarios gestionan carteras internacionales.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:16:13–00:17:08 · segmentos 130 a 137",
        "segmentRange": [
          130,
          138
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El modelo cambia de escala cuando los intermediarios gestionan carteras internacionales.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-gest-glob",
    "from": "idea-f99-gest",
    "to": "idea-f99-glob",
    "kind": "relaciona",
    "note": "La distancia respecto al decisor afecta tanto al votante como al ahorrador.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:17:08–00:19:20 · segmentos 137 a 155",
        "segmentRange": [
          137,
          156
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La distancia respecto al decisor afecta tanto al votante como al ahorrador.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:16:13–00:17:08 · segmentos 130 a 137",
        "segmentRange": [
          130,
          138
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La distancia respecto al decisor afecta tanto al votante como al ahorrador.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-dir-plat",
    "from": "idea-f99-dir",
    "to": "idea-f99-plat",
    "kind": "relaciona",
    "note": "La dependencia del propietario de un diario tiene un paralelo en la propiedad de las plataformas.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:14:06–00:16:13 · segmentos 115 a 130",
        "segmentRange": [
          115,
          131
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La dependencia del propietario de un diario tiene un paralelo en la propiedad de las plataformas.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:20:11–00:21:14 · segmentos 164 a 173",
        "segmentRange": [
          164,
          174
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La dependencia del propietario de un diario tiene un paralelo en la propiedad de las plataformas.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-glob-aso",
    "from": "idea-f99-glob",
    "to": "idea-f99-aso",
    "kind": "relaciona",
    "note": "El poder anónimo es aún más difícil de interpelar para un ciudadano aislado.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:16:13–00:17:08 · segmentos 130 a 137",
        "segmentRange": [
          130,
          138
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El poder anónimo es aún más difícil de interpelar para un ciudadano aislado.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:21:56–00:23:18 · segmentos 179 a 191",
        "segmentRange": [
          179,
          192
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El poder anónimo es aún más difícil de interpelar para un ciudadano aislado.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-aso-cam",
    "from": "idea-f99-aso",
    "to": "idea-f99-cam",
    "kind": "relaciona",
    "note": "La cámara propuesta trasladaría esas experiencias sociales al Parlamento.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:21:56–00:23:18 · segmentos 179 a 191",
        "segmentRange": [
          179,
          192
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La cámara propuesta trasladaría esas experiencias sociales al Parlamento.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:25:19–00:26:43 · segmentos 206 a 217",
        "segmentRange": [
          206,
          218
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La cámara propuesta trasladaría esas experiencias sociales al Parlamento.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-cam-may",
    "from": "idea-f99-cam",
    "to": "idea-f99-may",
    "kind": "relaciona",
    "note": "La selección por trayectoria pretende reducir la dependencia de los jefes de partido.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:25:19–00:26:43 · segmentos 206 a 217",
        "segmentRange": [
          206,
          218
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La selección por trayectoria pretende reducir la dependencia de los jefes de partido.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:26:43–00:28:12 · segmentos 217 a 230",
        "segmentRange": [
          217,
          231
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La selección por trayectoria pretende reducir la dependencia de los jefes de partido.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-valor-venta",
    "from": "idea-f99-valor",
    "to": "idea-f99-venta",
    "kind": "relaciona",
    "note": "El balance de la venta distingue la cuantía obtenida y la habilidad que Conde reivindica.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:23:26–00:24:54 · segmentos 192 a 202",
        "segmentRange": [
          192,
          203
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El balance de la venta distingue la cuantía obtenida y la habilidad que Conde reivindica.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:50:13–00:51:50 · segmentos 408 a 423",
        "segmentRange": [
          408,
          424
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El balance de la venta distingue la cuantía obtenida y la habilidad que Conde reivindica.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-tri-causa",
    "from": "idea-f99-tri",
    "to": "idea-f99-causa",
    "kind": "relaciona",
    "note": "El invitado aplica su interpretación del poder a su propia destitución.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:10:35–00:12:31 · segmentos 89 a 103",
        "segmentRange": [
          89,
          104
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El invitado aplica su interpretación del poder a su propia destitución.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:28:15–00:29:47 · segmentos 231 a 245",
        "segmentRange": [
          231,
          246
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El invitado aplica su interpretación del poder a su propia destitución.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-causa-invers",
    "from": "idea-f99-causa",
    "to": "idea-f99-invers",
    "kind": "relaciona",
    "note": "El capital captado es una de las razones que aporta para cuestionar el diagnóstico.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:28:15–00:29:47 · segmentos 231 a 245",
        "segmentRange": [
          231,
          246
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El capital captado es una de las razones que aporta para cuestionar el diagnóstico.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:30:51–00:31:27 · segmentos 253 a 257",
        "segmentRange": [
          253,
          258
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El capital captado es una de las razones que aporta para cuestionar el diagnóstico.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-causa-aut",
    "from": "idea-f99-causa",
    "to": "idea-f99-aut",
    "kind": "relaciona",
    "note": "La conversación atribuida al rey abre la cuestión de los límites de su autoridad.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:28:15–00:29:47 · segmentos 231 a 245",
        "segmentRange": [
          231,
          246
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La conversación atribuida al rey abre la cuestión de los límites de su autoridad.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:32:40–00:33:53 · segmentos 267 a 276",
        "segmentRange": [
          267,
          277
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La conversación atribuida al rey abre la cuestión de los límites de su autoridad.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-dir-portada",
    "from": "idea-f99-dir",
    "to": "idea-f99-portada",
    "kind": "relaciona",
    "note": "Dos anécdotas relacionan la posición editorial con las presiones que Conde percibe.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:14:06–00:16:13 · segmentos 115 a 130",
        "segmentRange": [
          115,
          131
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Dos anécdotas relacionan la posición editorial con las presiones que Conde percibe.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:35:02–00:36:53 · segmentos 284 a 299",
        "segmentRange": [
          284,
          300
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Dos anécdotas relacionan la posición editorial con las presiones que Conde percibe.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-ironia-azar",
    "from": "idea-f99-ironia",
    "to": "idea-f99-azar",
    "kind": "relaciona",
    "note": "Conde equipara el posible efecto protector del encierro con la suerte en el viaje al hospital.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:36:58–00:40:34 · segmentos 300 a 329",
        "segmentRange": [
          300,
          330
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde equipara el posible efecto protector del encierro con la suerte en el viaje al hospital.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:02:44–00:04:52 · segmentos 24 a 43",
        "segmentRange": [
          24,
          44
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde equipara el posible efecto protector del encierro con la suerte en el viaje al hospital.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-limite-exp",
    "from": "idea-f99-limite",
    "to": "idea-f99-exp",
    "kind": "relaciona",
    "note": "Ambas ideas ponen a prueba el alcance de una observación personal.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:40:40–00:42:58 · segmentos 330 a 348",
        "segmentRange": [
          330,
          349
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ambas ideas ponen a prueba el alcance de una observación personal.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:42:58–00:44:59 · segmentos 348 a 366",
        "segmentRange": [
          348,
          367
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ambas ideas ponen a prueba el alcance de una observación personal.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-odio-tiempo",
    "from": "idea-f99-odio",
    "to": "idea-f99-tiempo",
    "kind": "relaciona",
    "note": "El rechazo del rencor se vincula al uso del tiempo disponible.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:45:09–00:46:43 · segmentos 367 a 379",
        "segmentRange": [
          367,
          380
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El rechazo del rencor se vincula al uso del tiempo disponible.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:46:46–00:48:42 · segmentos 380 a 396",
        "segmentRange": [
          380,
          397
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El rechazo del rencor se vincula al uso del tiempo disponible.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-tiempo-talla",
    "from": "idea-f99-tiempo",
    "to": "idea-f99-talla",
    "kind": "relaciona",
    "note": "Conde mide la inversión del tiempo por el carácter que llega a formar.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:46:46–00:48:42 · segmentos 380 a 396",
        "segmentRange": [
          380,
          397
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde mide la inversión del tiempo por el carácter que llega a formar.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:48:42–00:50:02 · segmentos 396 a 407",
        "segmentRange": [
          396,
          408
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde mide la inversión del tiempo por el carácter que llega a formar.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-dign-cel",
    "from": "idea-f99-dign",
    "to": "idea-f99-cel",
    "kind": "relaciona",
    "note": "El contraste entre éxito y dignidad vuelve en el recuerdo de la celda.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:06:39–00:09:26 · segmentos 57 a 80",
        "segmentRange": [
          57,
          81
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El contraste entre éxito y dignidad vuelve en el recuerdo de la celda.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:52:00–00:54:26 · segmentos 425 a 449",
        "segmentRange": [
          425,
          450
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El contraste entre éxito y dignidad vuelve en el recuerdo de la celda.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-cel-obed",
    "from": "idea-f99-cel",
    "to": "idea-f99-obed",
    "kind": "relaciona",
    "note": "La resistencia que atribuye al encierro se vuelve referencia para sus hijos.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:52:00–00:54:26 · segmentos 425 a 449",
        "segmentRange": [
          425,
          450
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La resistencia que atribuye al encierro se vuelve referencia para sus hijos.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:55:43–00:57:20 · segmentos 458 a 471",
        "segmentRange": [
          458,
          472
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La resistencia que atribuye al encierro se vuelve referencia para sus hijos.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-valor-ego",
    "from": "idea-f99-valor",
    "to": "idea-f99-ego",
    "kind": "relaciona",
    "note": "El puesto en una lista desplaza la utilidad de la renta.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:23:26–00:24:54 · segmentos 192 a 202",
        "segmentRange": [
          192,
          203
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El puesto en una lista desplaza la utilidad de la renta.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "00:57:32–01:01:44 · segmentos 472 a 508",
        "segmentRange": [
          472,
          509
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El puesto en una lista desplaza la utilidad de la renta.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-azar-fe",
    "from": "idea-f99-azar",
    "to": "idea-f99-fe",
    "kind": "relaciona",
    "note": "Su interés por las causas reaparece en el terreno religioso.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:02:44–00:04:52 · segmentos 24 a 43",
        "segmentRange": [
          24,
          44
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Su interés por las causas reaparece en el terreno religioso.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "01:01:46–01:04:11 · segmentos 509 a 528",
        "segmentRange": [
          509,
          529
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Su interés por las causas reaparece en el terreno religioso.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-fe-conc",
    "from": "idea-f99-fe",
    "to": "idea-f99-conc",
    "kind": "relaciona",
    "note": "La crisis de fe conduce a estudiar la propia conciencia.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:01:46–01:04:11 · segmentos 509 a 528",
        "segmentRange": [
          509,
          529
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La crisis de fe conduce a estudiar la propia conciencia.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "01:04:20–01:08:10 · segmentos 529 a 557",
        "segmentRange": [
          529,
          558
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La crisis de fe conduce a estudiar la propia conciencia.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-venta-of",
    "from": "idea-f99-venta",
    "to": "idea-f99-of",
    "kind": "relaciona",
    "note": "La satisfacción de diseñar una operación explica qué teme perder Sabat.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:50:13–00:51:50 · segmentos 408 a 423",
        "segmentRange": [
          408,
          424
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La satisfacción de diseñar una operación explica qué teme perder Sabat.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "01:08:15–01:09:24 · segmentos 558 a 568",
        "segmentRange": [
          558,
          569
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La satisfacción de diseñar una operación explica qué teme perder Sabat.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-conc-auto",
    "from": "idea-f99-conc",
    "to": "idea-f99-auto",
    "kind": "relaciona",
    "note": "La discusión sobre el yo se desplaza a la conducta de una máquina.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:04:20–01:08:10 · segmentos 529 a 557",
        "segmentRange": [
          529,
          558
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La discusión sobre el yo se desplaza a la conducta de una máquina.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "01:09:24–01:12:39 · segmentos 568 a 595",
        "segmentRange": [
          568,
          596
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La discusión sobre el yo se desplaza a la conducta de una máquina.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-auto-fin",
    "from": "idea-f99-auto",
    "to": "idea-f99-fin",
    "kind": "relaciona",
    "note": "La amenaza tecnológica lleva a distinguir dos escalas de pérdida.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:09:24–01:12:39 · segmentos 568 a 595",
        "segmentRange": [
          568,
          596
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La amenaza tecnológica lleva a distinguir dos escalas de pérdida.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "01:12:39–01:14:56 · segmentos 595 a 615",
        "segmentRange": [
          595,
          616
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La amenaza tecnológica lleva a distinguir dos escalas de pérdida.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-fin-cos",
    "from": "idea-f99-fin",
    "to": "idea-f99-cos",
    "kind": "relaciona",
    "note": "El tiempo cósmico cambia la perspectiva sobre la duración de la especie.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:12:39–01:14:56 · segmentos 595 a 615",
        "segmentRange": [
          595,
          616
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El tiempo cósmico cambia la perspectiva sobre la duración de la especie.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "01:15:09–01:18:17 · segmentos 617 a 644",
        "segmentRange": [
          617,
          645
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El tiempo cósmico cambia la perspectiva sobre la duración de la especie.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-valor-din",
    "from": "idea-f99-valor",
    "to": "idea-f99-din",
    "kind": "relaciona",
    "note": "La conversación pasa del valor como prestigio a su medición monetaria.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:23:26–00:24:54 · segmentos 192 a 202",
        "segmentRange": [
          192,
          203
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La conversación pasa del valor como prestigio a su medición monetaria.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "01:18:44–01:20:44 · segmentos 648 a 664",
        "segmentRange": [
          648,
          665
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La conversación pasa del valor como prestigio a su medición monetaria.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-din-dep",
    "from": "idea-f99-din",
    "to": "idea-f99-dep",
    "kind": "relaciona",
    "note": "El ejemplo distingue unidad de cuenta y creación de saldos.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:18:44–01:20:44 · segmentos 648 a 664",
        "segmentRange": [
          648,
          665
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El ejemplo distingue unidad de cuenta y creación de saldos.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "01:20:51–01:21:57 · segmentos 665 a 673",
        "segmentRange": [
          665,
          674
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El ejemplo distingue unidad de cuenta y creación de saldos.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-dep-btc",
    "from": "idea-f99-dep",
    "to": "idea-f99-btc",
    "kind": "relaciona",
    "note": "El contraste es entre emisión reglada y crédito bancario.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:20:51–01:21:57 · segmentos 665 a 673",
        "segmentRange": [
          665,
          674
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El contraste es entre emisión reglada y crédito bancario.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "01:22:06–01:23:27 · segmentos 674 a 685",
        "segmentRange": [
          674,
          686
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El contraste es entre emisión reglada y crédito bancario.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-din-mon",
    "from": "idea-f99-din",
    "to": "idea-f99-mon",
    "kind": "relaciona",
    "note": "La cuestión del respaldo reaparece en las monedas digitales.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:18:44–01:20:44 · segmentos 648 a 664",
        "segmentRange": [
          648,
          665
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La cuestión del respaldo reaparece en las monedas digitales.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "01:23:37–01:25:53 · segmentos 686 a 701",
        "segmentRange": [
          686,
          702
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La cuestión del respaldo reaparece en las monedas digitales.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-mon-red",
    "from": "idea-f99-mon",
    "to": "idea-f99-red",
    "kind": "relaciona",
    "note": "El respaldo de un activo y el acceso al registro son problemas distintos.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:23:37–01:25:53 · segmentos 686 a 701",
        "segmentRange": [
          686,
          702
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El respaldo de un activo y el acceso al registro son problemas distintos.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "01:25:59–01:29:12 · segmentos 702 a 728",
        "segmentRange": [
          702,
          729
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El respaldo de un activo y el acceso al registro son problemas distintos.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-red-eur",
    "from": "idea-f99-red",
    "to": "idea-f99-eur",
    "kind": "relaciona",
    "note": "Elegir un sistema de pagos cambia quién puede ver cada operación.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:25:59–01:29:12 · segmentos 702 a 728",
        "segmentRange": [
          702,
          729
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Elegir un sistema de pagos cambia quién puede ver cada operación.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "01:29:21–01:32:55 · segmentos 729 a 759",
        "segmentRange": [
          729,
          760
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Elegir un sistema de pagos cambia quién puede ver cada operación.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-eur-pagar",
    "from": "idea-f99-eur",
    "to": "idea-f99-pagar",
    "kind": "relaciona",
    "note": "La privacidad depende en parte de quién intermedia.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:29:21–01:32:55 · segmentos 729 a 759",
        "segmentRange": [
          729,
          760
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La privacidad depende en parte de quién intermedia.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "01:33:02–01:35:23 · segmentos 760 a 778",
        "segmentRange": [
          760,
          779
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La privacidad depende en parte de quién intermedia.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-tiempo-met",
    "from": "idea-f99-tiempo",
    "to": "idea-f99-met",
    "kind": "relaciona",
    "note": "El método de estudio es una inversión del tiempo.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:46:46–00:48:42 · segmentos 380 a 396",
        "segmentRange": [
          380,
          397
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El método de estudio es una inversión del tiempo.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "01:35:34–01:38:44 · segmentos 779 a 804",
        "segmentRange": [
          779,
          805
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El método de estudio es una inversión del tiempo.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-met-caso",
    "from": "idea-f99-met",
    "to": "idea-f99-caso",
    "kind": "relaciona",
    "note": "El contraejemplo muestra qué falta cuando se recita sin entender.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:35:34–01:38:44 · segmentos 779 a 804",
        "segmentRange": [
          779,
          805
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El contraejemplo muestra qué falta cuando se recita sin entender.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "01:38:44–01:39:39 · segmentos 804 a 811",
        "segmentRange": [
          804,
          812
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El contraejemplo muestra qué falta cuando se recita sin entender.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-met-trab",
    "from": "idea-f99-met",
    "to": "idea-f99-trab",
    "kind": "relaciona",
    "note": "La organización de los temas se apoya en una práctica sostenida.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:35:34–01:38:44 · segmentos 779 a 804",
        "segmentRange": [
          779,
          805
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La organización de los temas se apoya en una práctica sostenida.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "01:39:53–01:43:01 · segmentos 812 a 836",
        "segmentRange": [
          812,
          837
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La organización de los temas se apoya en una práctica sostenida.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-caso-vino",
    "from": "idea-f99-caso",
    "to": "idea-f99-vino",
    "kind": "relaciona",
    "note": "La prueba práctica pone en cuestión una facilidad verbal.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "01:38:44–01:39:39 · segmentos 804 a 811",
        "segmentRange": [
          804,
          812
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La prueba práctica pone en cuestión una facilidad verbal.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      },
      {
        "sourceId": "F99",
        "anchor": "01:43:43–01:46:02 · segmentos 843 a 865",
        "segmentRange": [
          843,
          866
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La prueba práctica pone en cuestión una facilidad verbal.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  },
  {
    "id": "r-f99-pena-exp",
    "from": "idea-f99-pena",
    "to": "idea-f99-exp",
    "kind": "relaciona",
    "note": "Pena judicial y tiempo efectivo de privación de libertad son medidas distintas.",
    "evidence": [
      {
        "sourceId": "F99",
        "anchor": "00:44:03–00:44:16 · segmentos 356 a 358",
        "segmentRange": [
          356,
          359
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Pena judicial y tiempo efectivo de privación de libertad son medidas distintas.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      },
      {
        "sourceId": "F99",
        "anchor": "00:42:58–00:44:59 · segmentos 348 a 366",
        "segmentRange": [
          348,
          367
        ],
        "archiveSha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Pena judicial y tiempo efectivo de privación de libertad son medidas distintas.",
        "verifiedFromCanonical": true,
        "speaker": "Mario Conde en conversación con Uri Sabat"
      }
    ]
  }
];
if(nodes.some(n=>graph.nodes.some(o=>n.id===o.id)))throw Error("Identificador de idea repetido en F99");
graph.nodes.push(...nodes);
graph.edges.push(...edges);
graph.sourceProgress=graph.sourceProgress||{};
graph.sourceProgress.F99 = {
  "version": 1,
  "source": "IDEA_LAB_DRIVE_CANONICAL",
  "hashBasis": "texto_UTF8_devuelto_por_Drive",
  "sha256": "bd7203dcf662c4f3d234703f8ba3a323cd67fb64d41844bdfcc1b60a45c578c7",
  "unit": "caption_segments",
  "totalUnits": 866,
  "readbackVerified": true,
  "lastRead": "2026-12-26",
  "batches": [
    {
      "start": 0,
      "end": 180,
      "sha256": "3cd6be6794b093ed6e33af7b521d010ba4ccb7efcce1e2ea4ac51167a3820499",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Presentación, operación intestinal y balance personal. Se separan la publicidad, los recuerdos del discurso y de una comida de banqueros, las competencias del BCE y la propiedad de plataformas.",
      "startSec": 0,
      "endSec": 1322
    },
    {
      "start": 180,
      "end": 425,
      "sha256": "5bfbc31853de4c6309d8e2c675bc7bbe191dbea41ed842611c801256c2c12ee6",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Sociedad civil, disciplina de voto, intervención, monarquía, prensa y cárcel. Se separan las versiones personales de la sustitución del consejo y las penas judiciales. Tiempo, carácter y venta empresarial.",
      "startSec": 1322,
      "endSec": 3120
    },
    {
      "start": 425,
      "end": 645,
      "sha256": "a5a46b1f14d95a1e707764c4f6cf37a17521cfb6f01e428cebae41cbefce9fc9",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Presidencia frente a celda, afán de acumulación, fe, conciencia, IA y duración de las civilizaciones. Las pruebas simuladas no acreditan una experiencia subjetiva.",
      "startSec": 3120,
      "endSec": 4705
    },
    {
      "start": 645,
      "end": 866,
      "sha256": "3e37896c2fce505b3681d3a75c35e724e1f45707c3d1037f3d6f225357185597",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Unidad de cuenta, dólar, crédito, activos digitales, confianza y proyecto del Eurosistema. Oposiciones, ejemplo de aplicación y cata hasta la despedida. Se distinguen pronósticos y anuncios efectivos.",
      "startSec": 4705,
      "endSec": 6362
    }
  ],
  "ingestionCheck": {
    "sha256": "74512333c59cb90bf41e887b3b9e289664e5a81b33391669b09cba1934402623",
    "checkedAt": "2026-12-26",
    "method": "Comparación del texto y los tiempos del documento de Drive con cada segmento del panel de transcripción de YouTube. Huella de las líneas minutadas unidas con LF sin salto final.",
    "result": "866 segmentos verificados, desde 0:00 hasta 1:46:02. Pendientes el análisis y el cotejo del audio."
  }
};
})(window.IDEALAB_IDEAS_GRAPH);
