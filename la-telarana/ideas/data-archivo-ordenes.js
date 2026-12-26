/* referencia complementaria · Diez formas de vida religiosa en la Iglesia católica */
(function(graph){
"use strict";
const nodes = [
  {
    "id": "idea-archivo-ordenes-renuncia",
    "title": "Una renuncia pública abre el camino de la pobreza franciscana",
    "statement": "El canal liga la ruptura de Francisco de Asís con las expectativas familiares a una comunidad que recorría caminos, vivía de limosnas y servía a los pobres.",
    "kind": "tesis",
    "domain": "Religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:00:03–00:00:36 · segmentos 1 a 5",
      "exactQuote": false
    },
    "inquiry": "¿Qué etapas de la conversión de Francisco reúne el vídeo en una sola escena?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:00:03–00:00:36 · segmentos 1 a 5",
        "segmentRange": [
          1,
          6
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El canal liga la ruptura de Francisco de Asís con las expectativas familiares a una comunidad que recorría caminos, vivía de limosnas y servía a los pobres.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Benedicto XVI · Vida de Francisco de Asís",
        "url": "https://www.vatican.va/content/benedict-xvi/es/audiences/2010/documents/hf_ben-xvi_aud_20100127.html"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-signos",
    "title": "Dos signos distintos de la espiritualidad franciscana",
    "statement": "La tradición atribuye a Francisco las llagas de Cristo y el canal interpreta los tres nudos del cordón como recuerdo de la pobreza, la castidad y la obediencia.",
    "kind": "concepto",
    "domain": "Religión",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:00:36–00:01:00 · segmentos 5 a 8",
      "exactQuote": false
    },
    "inquiry": "¿Qué distingue el relato sobre la experiencia personal del significado colectivo del hábito?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:00:36–00:01:00 · segmentos 5 a 8",
        "segmentRange": [
          5,
          9
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La tradición atribuye a Francisco las llagas de Cristo y el canal interpreta los tres nudos del cordón como recuerdo de la pobreza, la castidad y la obediencia.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-custodia",
    "title": "La custodia franciscana de Tierra Santa tiene una historia institucional",
    "statement": "Los franciscanos cuidan santuarios de Jerusalén. El siglo XI de la transcripción precede a Francisco de Asís y las bulas que reconocieron la custodia datan de 1342.",
    "kind": "objecion",
    "domain": "Religión",
    "status": "marco_analitico",
    "origin": "contraste_editorial",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:01:00–00:01:09 · segmentos 8 a 9",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se distingue la llegada de los primeros frailes del reconocimiento formal de la custodia?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:01:00–00:01:09 · segmentos 8 a 9",
        "segmentRange": [
          8,
          10
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los franciscanos cuidan santuarios de Jerusalén. El siglo XI de la transcripción precede a Francisco de Asís y las bulas que reconocieron la custodia datan de 1342.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Custodia de Tierra Santa · Las bulas de 1342",
        "url": "https://www.custodia.org/es/la-custodia-y-su-historia/"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-envio",
    "title": "La misión jesuita exige disponibilidad para viajar",
    "statement": "El compromiso de aceptar destinos señalados por el papa da sentido a la imagen militar que usa el narrador para describir a los primeros jesuitas.",
    "kind": "mecanismo",
    "domain": "Religión",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:01:26–00:01:45 · segmentos 11 a 14",
      "exactQuote": false
    },
    "inquiry": "¿Qué alcance tiene el voto especial de obediencia en las misiones de la Compañía?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:01:26–00:01:45 · segmentos 11 a 14",
        "segmentRange": [
          11,
          15
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El compromiso de aceptar destinos señalados por el papa da sentido a la imagen militar que usa el narrador para describir a los primeros jesuitas.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Compañía de Jesús · Bula de aprobación de 1540",
        "url": "https://www.jesuits.global/es/2021/09/26/el-27-de-septiembre-de-1540-la-compania-de-jesus-recibio-la-aprobacion-papal/"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-lengua",
    "title": "Hablar la lengua local y crear escuelas son dos estrategias de misión",
    "statement": "El canal compara el acceso a la corte china mediante la lengua y la indumentaria con las escuelas, hospitales y orquestas de las reducciones del Paraguay.",
    "kind": "mecanismo",
    "domain": "Religión",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:01:45–00:02:09 · segmentos 14 a 17",
      "exactQuote": false
    },
    "inquiry": "¿Qué papel desempeñaron los guaraníes en la organización de esas comunidades?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:01:45–00:02:09 · segmentos 14 a 17",
        "segmentRange": [
          14,
          18
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El canal compara el acceso a la corte china mediante la lengua y la indumentaria con las escuelas, hospitales y orquestas de las reducciones del Paraguay.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-estudios",
    "title": "De la escuela de una reducción a la universidad jesuita",
    "statement": "La enseñanza aparece en los poblados guaraníes y en centros como Georgetown, Fordham y la Gregoriana de Roma. El lema de la orden enlaza la educación con su finalidad religiosa.",
    "kind": "tesis",
    "domain": "Religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:02:02–00:02:24 · segmentos 16 a 19",
      "exactQuote": false
    },
    "inquiry": "¿Cómo variaban los destinatarios y contenidos de esas escuelas y universidades?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:02:02–00:02:24 · segmentos 16 a 19",
        "segmentRange": [
          16,
          20
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La enseñanza aparece en los poblados guaraníes y en centros como Georgetown, Fordham y la Gregoriana de Roma. El lema de la orden enlaza la educación con su finalidad religiosa.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-javier",
    "title": "El viaje de Francisco Javier ilustra el alcance de las misiones",
    "statement": "El itinerario narrado pasa por la India, Sri Lanka y Japón. La cifra de bautismos de la transcripción presenta una secuencia numérica defectuosa y queda abierta.",
    "kind": "tesis",
    "domain": "Religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:02:31–00:02:40 · segmentos 20 a 21",
      "exactQuote": false
    },
    "inquiry": "¿Qué recuentos se pueden reconstruir con sus cartas y los registros de misión?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:02:31–00:02:40 · segmentos 20 a 21",
        "segmentRange": [
          20,
          22
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El itinerario narrado pasa por la India, Sri Lanka y Japón. La cifra de bautismos de la transcripción presenta una secuencia numérica defectuosa y queda abierta.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-argumento",
    "title": "La predicación dominica se apoya en el estudio",
    "statement": "El canal presenta la respuesta de Domingo de Guzmán al catarismo como un trabajo de estudio y argumentación pública. La contemplación prepara al predicador para enseñar.",
    "kind": "mecanismo",
    "domain": "Religión",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:02:50–00:03:18 · segmentos 22 a 26",
      "exactQuote": false
    },
    "inquiry": "¿Qué formación exigían las primeras comunidades de predicadores?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:02:50–00:03:18 · segmentos 22 a 26",
        "segmentRange": [
          22,
          27
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El canal presenta la respuesta de Domingo de Guzmán al catarismo como un trabajo de estudio y argumentación pública. La contemplación prepara al predicador para enseñar.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Orden de Predicadores · Honorio III y la confirmación de 1216",
        "url": "https://es.op.org/nuestra-historia/"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-sintesis",
    "title": "Tomás de Aquino conecta tradiciones filosóficas",
    "statement": "La Suma teológica sirve al narrador para ilustrar la incorporación de autores griegos y árabes al razonamiento de un teólogo cristiano.",
    "kind": "tesis",
    "domain": "Religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:03:10–00:03:35 · segmentos 25 a 28",
      "exactQuote": false
    },
    "inquiry": "¿Qué autores y pasajes de la obra permiten examinar esa síntesis?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:03:10–00:03:35 · segmentos 25 a 28",
        "segmentRange": [
          25,
          29
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La Suma teológica sirve al narrador para ilustrar la incorporación de autores griegos y árabes al razonamiento de un teólogo cristiano.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-avi",
    "title": "Catalina de Siena y la vuelta del papado a Roma",
    "statement": "El relato atribuye a Catalina un papel decisivo en el regreso. La transcripción nombra a Gregorio X, pero el papa que volvió de Aviñón en 1377 fue Gregorio XI.",
    "kind": "objecion",
    "domain": "Religión",
    "status": "marco_analitico",
    "origin": "contraste_editorial",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:03:35–00:03:52 · segmentos 28 a 30",
      "exactQuote": false
    },
    "inquiry": "¿Qué peso tuvieron las cartas de Catalina entre los motivos del regreso?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:03:35–00:03:52 · segmentos 28 a 30",
        "segmentRange": [
          28,
          31
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El relato atribuye a Catalina un papel decisivo en el regreso. La transcripción nombra a Gregorio X, pero el papa que volvió de Aviñón en 1377 fue Gregorio XI.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Juan Pablo II · El regreso de Gregorio XI a Roma",
        "url": "https://www.vatican.va/content/john-paul-ii/es/homilies/1980/documents/hf_jp-ii_hom_19800914_siena.pdf#page=3"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-regla",
    "title": "La regla benedictina organiza trabajo y oración",
    "statement": "El lema de rezar y trabajar resume un reparto del día que permitía sostener escuelas, cultivar la tierra y copiar manuscritos dentro de la comunidad.",
    "kind": "concepto",
    "domain": "Religión",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:04:05–00:04:39 · segmentos 32 a 36",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distribuía la regla las horas de oración, lectura y trabajo?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:04:05–00:04:39 · segmentos 32 a 36",
        "segmentRange": [
          32,
          37
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El lema de rezar y trabajar resume un reparto del día que permitía sostener escuelas, cultivar la tierra y copiar manuscritos dentro de la comunidad.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Juan Pablo II · Benito en Subiaco y Montecasino",
        "url": "https://www.vatican.va/content/john-paul-ii/en/speeches/1979/may/documents/hf_jp-ii_spe_19790517_montecassino-abbazia.pdf#page=2"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-memoria",
    "title": "La copia de manuscritos ayudó a transmitir la cultura clásica",
    "statement": "La narración destaca la labor de los monasterios y va más allá al imaginar que sin ellos el Renacimiento habría sido imposible. El segundo juicio requiere considerar otras vías de transmisión.",
    "kind": "objecion",
    "domain": "Religión",
    "status": "marco_analitico",
    "origin": "contraste_editorial",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:04:31–00:04:56 · segmentos 35 a 38",
      "exactQuote": false
    },
    "inquiry": "¿Qué textos se conservaron también en bibliotecas bizantinas o en traducciones árabes?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:04:31–00:04:56 · segmentos 35 a 38",
        "segmentRange": [
          35,
          39
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La narración destaca la labor de los monasterios y va más allá al imaginar que sin ellos el Renacimiento habría sido imposible. El segundo juicio requiere considerar otras vías de transmisión.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-ruta",
    "title": "Una misión en Inglaterra abre nuevas rutas hacia el continente",
    "statement": "El canal sigue el envío de Agustín de Canterbury a Inglaterra y la posterior difusión del cristianismo desde las islas hacia la Europa germánica.",
    "kind": "tesis",
    "domain": "Religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:04:56–00:05:14 · segmentos 38 a 40",
      "exactQuote": false
    },
    "inquiry": "¿Qué misiones concretas permiten seguir la segunda etapa de ese recorrido?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:04:56–00:05:14 · segmentos 38 a 40",
        "segmentRange": [
          38,
          41
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El canal sigue el envío de Agustín de Canterbury a Inglaterra y la posterior difusión del cristianismo desde las islas hacia la Europa germánica.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-monte",
    "title": "Los ermitaños del Carmelo se adaptan a la vida mendicante",
    "statement": "La salida de Tierra Santa y el traslado a Europa llevaron a los carmelitas a combinar su tradición eremítica con otra forma de sostenerse en comunidad.",
    "kind": "mecanismo",
    "domain": "Religión",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:05:14–00:05:32 · segmentos 40 a 42",
      "exactQuote": false
    },
    "inquiry": "¿Qué cambió en la vida cotidiana con el traslado a Europa?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:05:14–00:05:32 · segmentos 40 a 42",
        "segmentRange": [
          40,
          43
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La salida de Tierra Santa y el traslado a Europa llevaron a los carmelitas a combinar su tradición eremítica con otra forma de sostenerse en comunidad.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-oracion",
    "title": "La reforma carmelita sitúa la oración en el centro de la jornada",
    "statement": "Teresa de Jesús y Juan de la Cruz buscaron mayor austeridad en las comunidades reformadas. La fundación de San José de Ávila en 1562 corrige el siglo que aparece en el subtítulo.",
    "kind": "tesis",
    "domain": "Religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:05:32–00:05:59 · segmentos 42 a 45",
      "exactQuote": false
    },
    "inquiry": "¿En qué pasos se extendió la reforma desde el primer convento?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:05:32–00:05:59 · segmentos 42 a 45",
        "segmentRange": [
          42,
          46
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Teresa de Jesús y Juan de la Cruz buscaron mayor austeridad en las comunidades reformadas. La fundación de San José de Ávila en 1562 corrige el siglo que aparece en el subtítulo.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Benedicto XVI · Fundación de San José de Ávila",
        "url": "https://www.vatican.va/content/benedict-xvi/es/messages/pont-messages/2012/documents/hf_ben-xvi_mes_20120716_avila.html"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-poesia",
    "title": "La experiencia mística se comunica mediante libros, poemas y objetos",
    "statement": "El castillo interior de Teresa, el Cántico espiritual de Juan de la Cruz y el escapulario representan formas distintas de transmitir la espiritualidad del Carmelo.",
    "kind": "concepto",
    "domain": "Religión",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:05:50–00:06:16 · segmentos 44 a 47",
      "exactQuote": false
    },
    "inquiry": "¿Qué papel corresponde a la escritura y cuál a una práctica devocional?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:05:50–00:06:16 · segmentos 44 a 47",
        "segmentRange": [
          44,
          48
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El castillo interior de Teresa, el Cántico espiritual de Juan de la Cruz y el escapulario representan formas distintas de transmitir la espiritualidad del Carmelo.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-herencia",
    "title": "Una regla puede preceder en siglos a la orden que la adopta",
    "statement": "Agustín de Hipona dejó una regla de vida en común que inspiró a varios grupos. La organización medieval de los agustinos fue posterior a la vida del autor.",
    "kind": "concepto",
    "domain": "Religión",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:06:16–00:06:42 · segmentos 47 a 50",
      "exactQuote": false
    },
    "inquiry": "¿Qué comunidades se unieron en el siglo XIII y qué norma compartían?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:06:16–00:06:42 · segmentos 47 a 50",
        "segmentRange": [
          47,
          51
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Agustín de Hipona dejó una regla de vida en común que inspiró a varios grupos. La organización medieval de los agustinos fue posterior a la vida del autor.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Orden de San Agustín · Origen y vida comunitaria",
        "url": "https://www.augustinianorder.org/who-we-are"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-trayectorias",
    "title": "Tres trayectorias agustinas con resultados muy diferentes",
    "statement": "La Reforma promovida por Lutero, la asistencia a los pobres de Tomás de Villanueva y los experimentos de Mendel muestran la variedad de actividades de los miembros de la orden.",
    "kind": "tesis",
    "domain": "Religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:06:50–00:07:20 · segmentos 51 a 55",
      "exactQuote": false
    },
    "inquiry": "¿Qué parte de cada trayectoria se explica por la vida conventual y qué decisiones fueron personales?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:06:50–00:07:20 · segmentos 51 a 55",
        "segmentRange": [
          51,
          56
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La Reforma promovida por Lutero, la asistencia a los pobres de Tomás de Villanueva y los experimentos de Mendel muestran la variedad de actividades de los miembros de la orden.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-guisantes",
    "title": "Un huerto monástico sirve de laboratorio para el estudio de la herencia",
    "statement": "Los cruces de guisantes de Mendel en Brno permitieron reconocer regularidades en la transmisión de rasgos entre generaciones.",
    "kind": "mecanismo",
    "domain": "Religión",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:07:12–00:07:20 · segmentos 54 a 55",
      "exactQuote": false
    },
    "inquiry": "¿Qué características observó y cómo comparó a los descendientes?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:07:12–00:07:20 · segmentos 54 a 55",
        "segmentRange": [
          54,
          56
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los cruces de guisantes de Mendel en Brno permitieron reconocer regularidades en la transmisión de rasgos entre generaciones.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Universidad Masaryk · Los experimentos de Mendel en Brno",
        "url": "https://web.sci.muni.cz/en/current-news/a-scientific-approach-to-solving-the-question-of-what-is-inherited-and-how-experiments-with-peas"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-ran",
    "title": "La reforma de La Trapa intensificó la disciplina cisterciense",
    "statement": "La oración, la lectura espiritual, el trabajo manual y la restricción del habla articulan el horario descrito por el canal. La reforma de Rancé corresponde al siglo XVII.",
    "kind": "tesis",
    "domain": "Religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:07:28–00:07:57 · segmentos 56 a 60",
      "exactQuote": false
    },
    "inquiry": "¿Qué normas eran propias de La Trapa y cuáles compartía con otros monasterios?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:07:28–00:07:57 · segmentos 56 a 60",
        "segmentRange": [
          56,
          61
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La oración, la lectura espiritual, el trabajo manual y la restricción del habla articulan el horario descrito por el canal. La reforma de Rancé corresponde al siglo XVII.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Cistercienses de la Estricta Observancia · Las reformas del siglo XVII",
        "url": "https://www.ocso.org/about-us/our-history/"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-lema",
    "title": "El lema atribuido a los trapenses pertenece a los cartujos",
    "statement": "La imagen de una cruz inmóvil mientras gira el mundo se conserva en la tradición cartuja. La transcripción la atribuye a los trapenses y mezcla así dos tradiciones monásticas.",
    "kind": "objecion",
    "domain": "Religión",
    "status": "marco_analitico",
    "origin": "contraste_editorial",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:07:57–00:08:20 · segmentos 60 a 63",
      "exactQuote": false
    },
    "inquiry": "¿En qué documentos identifica cada comunidad sus emblemas?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:07:57–00:08:20 · segmentos 60 a 63",
        "segmentRange": [
          60,
          64
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La imagen de una cruz inmóvil mientras gira el mundo se conserva en la tradición cartuja. La transcripción la atribuye a los trapenses y mezcla así dos tradiciones monásticas.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Orden de los Cartujos · Lema en el himnario de la orden",
        "url": "https://chartreux.org/moines/wp-content/uploads/2021/12/hymni_v16.pdf#page=3"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-cerveza",
    "title": "El trabajo artesanal sostiene la vida monástica",
    "statement": "Las cervezas belgas Chimay y Orval ilustran cómo una actividad productiva puede financiar los gastos de los monasterios trapenses.",
    "kind": "mecanismo",
    "domain": "Religión",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:07:57–00:07:57 · segmentos 60 a 60",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se distribuyen los ingresos entre la comunidad y sus obras asistenciales?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:07:57–00:07:57 · segmentos 60 a 60",
        "segmentRange": [
          60,
          61
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las cervezas belgas Chimay y Orval ilustran cómo una actividad productiva puede financiar los gastos de los monasterios trapenses.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:08:20–00:08:27 · segmentos 63 a 64",
        "segmentRange": [
          63,
          65
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las cervezas belgas Chimay y Orval ilustran cómo una actividad productiva puede financiar los gastos de los monasterios trapenses.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-presencia",
    "title": "Don Bosco convierte la presencia del educador en prevención",
    "statement": "En el Turín industrial, Bosco ofrecía acogida y formación a jóvenes sin apoyo familiar. El sistema preventivo combina trato afectuoso, razones y acompañamiento diario.",
    "kind": "metodo",
    "domain": "Religión",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:08:36–00:09:07 · segmentos 65 a 69",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se tradujo ese método en talleres, oratorios y centros juveniles?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:08:36–00:09:07 · segmentos 65 a 69",
        "segmentRange": [
          65,
          70
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En el Turín industrial, Bosco ofrecía acogida y formación a jóvenes sin apoyo familiar. El sistema preventivo combina trato afectuoso, razones y acompañamiento diario.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Salesianos de Don Bosco · Fundación de la congregación en Turín",
        "url": "https://www.sdb.org/es/RM_Recursos/BS_Messaggi/Don_Ch%C3%A1vez/Mensaje_del_RM_150_aniversario_SDB"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-alegria",
    "title": "La alegría cotidiana como ideal educativo salesiano",
    "statement": "La historia de Domingo Savio, alumno de Bosco, presenta la vida ordinaria como espacio de santidad. La canonización correspondió a Pío XII en 1954.",
    "kind": "tesis",
    "domain": "Religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:09:14–00:09:29 · segmentos 70 a 72",
      "exactQuote": false
    },
    "inquiry": "¿Por qué se eligió a un alumno como ejemplo de la pedagogía salesiana?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:09:14–00:09:29 · segmentos 70 a 72",
        "segmentRange": [
          70,
          73
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La historia de Domingo Savio, alumno de Bosco, presenta la vida ordinaria como espacio de santidad. La canonización correspondió a Pío XII en 1954.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Pío XII · Canonización de Domingo Savio",
        "url": "https://www.vatican.va/content/pius-xii/it/speeches/1954/documents/hf_p-xii_spe_19540612_canonizzazione.html"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-rural",
    "title": "Los redentoristas se desplazan hasta las poblaciones rurales aisladas",
    "statement": "Alfonso María de Ligorio orientó su congregación hacia familias campesinas del sur de Italia que rara vez recibían la visita de un sacerdote.",
    "kind": "mecanismo",
    "domain": "Religión",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:09:38–00:09:57 · segmentos 73 a 76",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se identificaban y recorrían los pueblos con menor atención pastoral?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:09:38–00:09:57 · segmentos 73 a 76",
        "segmentRange": [
          73,
          77
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Alfonso María de Ligorio orientó su congregación hacia familias campesinas del sur de Italia que rara vez recibían la visita de un sacerdote.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Redentoristas · Fundación de la congregación",
        "url": "https://www.cssr.news/spanish/2023/11/descubra-mas-sobre-la-vocacion-misionera-redentorista/"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-conciencia",
    "title": "La teología moral de Ligorio se dirige a decisiones concretas",
    "statement": "El canal presenta la Teología moral como una guía para que el confesor aplicase criterios prácticos y misericordiosos al escuchar a cada penitente.",
    "kind": "metodo",
    "domain": "Religión",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:09:57–00:10:13 · segmentos 76 a 78",
      "exactQuote": false
    },
    "inquiry": "¿Qué ejemplos de la obra muestran ese modo de resolver casos de conciencia?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:09:57–00:10:13 · segmentos 76 a 78",
        "segmentRange": [
          76,
          79
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El canal presenta la Teología moral como una guía para que el confesor aplicase criterios prácticos y misericordiosos al escuchar a cada penitente.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-mayela",
    "title": "La devoción a Gerardo Mayela sobrevivió a su época",
    "statement": "La popularidad de Mayela entre las embarazadas pertenece a la historia de su devoción. Su muerte en 1755 hace incompatible la identificación del hermano como religioso del siglo XX.",
    "kind": "objecion",
    "domain": "Religión",
    "status": "marco_analitico",
    "origin": "contraste_editorial",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:10:24–00:10:40 · segmentos 79 a 81",
      "exactQuote": false
    },
    "inquiry": "¿Qué distingue la biografía documentada de los milagros que se le atribuyen?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:10:24–00:10:40 · segmentos 79 a 81",
        "segmentRange": [
          79,
          82
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La popularidad de Mayela entre las embarazadas pertenece a la historia de su devoción. Su muerte en 1755 hace incompatible la identificación del hermano como religioso del siglo XX.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Diccionario de espiritualidad redentorista · Gerardo Mayela",
        "url": "https://www.cssr.news/formation/wp-content/uploads/2020/07/Diccionario-Espiritualidad-2012-Espa%C3%B1ol.pdf#page=198"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-volver",
    "title": "La reforma capuchina recupera la pobreza de los primeros frailes",
    "statement": "La búsqueda de una vida itinerante dio lugar a una rama franciscana reconocida en 1528. La capucha puntiaguda del hábito identifica a sus miembros.",
    "kind": "tesis",
    "domain": "Religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:10:40–00:11:02 · segmentos 81 a 84",
      "exactQuote": false
    },
    "inquiry": "¿Qué diferencia hay entre el arranque de la reforma y la fecha de autorización?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:10:40–00:11:02 · segmentos 81 a 84",
        "segmentRange": [
          81,
          85
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La búsqueda de una vida itinerante dio lugar a una rama franciscana reconocida en 1528. La capucha puntiaguda del hábito identifica a sus miembros.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Capuchinos · Aprobación de la reforma",
        "url": "https://www.ofmcap.org/the-zeal-for-religion/"
      }
    ]
  },
  {
    "id": "idea-archivo-ordenes-cuidado",
    "title": "Del confesionario de Pío a la asistencia en epidemias",
    "statement": "La atención individual en la confesión y el cuidado de enfermos en el Milán de 1630 ilustran dos vertientes del servicio capuchino. El canal vincula el segundo episodio con Los novios de Manzoni.",
    "kind": "tesis",
    "domain": "Religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "archivo-ordenes",
      "title": "10 Órdenes Católicas Explicadas en 12 Minutos",
      "author": "Entiende La Fe",
      "location": "00:11:09–00:11:42 · segmentos 85 a 89",
      "exactQuote": false
    },
    "inquiry": "¿Qué datos sobre la peste aporta la documentación de la época y qué reelabora la novela?",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:11:09–00:11:42 · segmentos 85 a 89",
        "segmentRange": [
          85,
          90
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La atención individual en la confesión y el cuidado de enfermos en el Milán de 1630 ilustran dos vertientes del servicio capuchino. El canal vincula el segundo episodio con Los novios de Manzoni.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Santa Sede · Canonización de Pío de Pietrelcina",
        "url": "https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20020616_index_padre-pio_sp.html"
      }
    ]
  }
];
const edges = [
  {
    "id": "r-archivo-ordenes-renuncia-signos",
    "from": "idea-archivo-ordenes-renuncia",
    "to": "idea-archivo-ordenes-signos",
    "kind": "ejemplifica",
    "note": "El cordón del hábito recuerda el compromiso de pobreza que el relato sitúa en la renuncia de Francisco.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:00:03–00:00:36 · segmentos 1 a 5",
        "segmentRange": [
          1,
          6
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El cordón del hábito recuerda el compromiso de pobreza que el relato sitúa en la renuncia de Francisco.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:00:36–00:01:00 · segmentos 5 a 8",
        "segmentRange": [
          5,
          9
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El cordón del hábito recuerda el compromiso de pobreza que el relato sitúa en la renuncia de Francisco.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-renuncia-custodia",
    "from": "idea-archivo-ordenes-renuncia",
    "to": "idea-archivo-ordenes-custodia",
    "kind": "relaciona",
    "note": "Una comunidad nacida para recorrer caminos asumió también la atención estable de santuarios.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:00:03–00:00:36 · segmentos 1 a 5",
        "segmentRange": [
          1,
          6
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una comunidad nacida para recorrer caminos asumió también la atención estable de santuarios.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:01:00–00:01:09 · segmentos 8 a 9",
        "segmentRange": [
          8,
          10
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una comunidad nacida para recorrer caminos asumió también la atención estable de santuarios.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-envio-lengua",
    "from": "idea-archivo-ordenes-envio",
    "to": "idea-archivo-ordenes-lengua",
    "kind": "ejemplifica",
    "note": "La llegada a territorios nuevos exigió aprender lenguas y conocer las costumbres locales.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:01:26–00:01:45 · segmentos 11 a 14",
        "segmentRange": [
          11,
          15
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La llegada a territorios nuevos exigió aprender lenguas y conocer las costumbres locales.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:01:45–00:02:09 · segmentos 14 a 17",
        "segmentRange": [
          14,
          18
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La llegada a territorios nuevos exigió aprender lenguas y conocer las costumbres locales.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-lengua-estudios",
    "from": "idea-archivo-ordenes-lengua",
    "to": "idea-archivo-ordenes-estudios",
    "kind": "relaciona",
    "note": "La escuela aparece como parte de una comunidad guaraní organizada en torno a una reducción.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:01:45–00:02:09 · segmentos 14 a 17",
        "segmentRange": [
          14,
          18
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La escuela aparece como parte de una comunidad guaraní organizada en torno a una reducción.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:02:02–00:02:24 · segmentos 16 a 19",
        "segmentRange": [
          16,
          20
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La escuela aparece como parte de una comunidad guaraní organizada en torno a una reducción.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-envio-javier",
    "from": "idea-archivo-ordenes-envio",
    "to": "idea-archivo-ordenes-javier",
    "kind": "ejemplifica",
    "note": "El viaje de Javier concreta la disponibilidad para aceptar misiones lejanas.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:01:26–00:01:45 · segmentos 11 a 14",
        "segmentRange": [
          11,
          15
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El viaje de Javier concreta la disponibilidad para aceptar misiones lejanas.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:02:31–00:02:40 · segmentos 20 a 21",
        "segmentRange": [
          20,
          22
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El viaje de Javier concreta la disponibilidad para aceptar misiones lejanas.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-argumento-sintesis",
    "from": "idea-archivo-ordenes-argumento",
    "to": "idea-archivo-ordenes-sintesis",
    "kind": "ejemplifica",
    "note": "El estudio previo a la enseñanza encuentra un ejemplo en la síntesis filosófica de Tomás.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:02:50–00:03:18 · segmentos 22 a 26",
        "segmentRange": [
          22,
          27
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El estudio previo a la enseñanza encuentra un ejemplo en la síntesis filosófica de Tomás.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:03:10–00:03:35 · segmentos 25 a 28",
        "segmentRange": [
          25,
          29
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El estudio previo a la enseñanza encuentra un ejemplo en la síntesis filosófica de Tomás.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-argumento-avi",
    "from": "idea-archivo-ordenes-argumento",
    "to": "idea-archivo-ordenes-avi",
    "kind": "relaciona",
    "note": "La palabra como instrumento de persuasión aparece también en la intervención de Catalina.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:02:50–00:03:18 · segmentos 22 a 26",
        "segmentRange": [
          22,
          27
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La palabra como instrumento de persuasión aparece también en la intervención de Catalina.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:03:35–00:03:52 · segmentos 28 a 30",
        "segmentRange": [
          28,
          31
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La palabra como instrumento de persuasión aparece también en la intervención de Catalina.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-regla-memoria",
    "from": "idea-archivo-ordenes-regla",
    "to": "idea-archivo-ordenes-memoria",
    "kind": "relaciona",
    "note": "El trabajo organizado por la regla permitió dedicar tiempo a la copia de manuscritos.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:04:05–00:04:39 · segmentos 32 a 36",
        "segmentRange": [
          32,
          37
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El trabajo organizado por la regla permitió dedicar tiempo a la copia de manuscritos.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:04:31–00:04:56 · segmentos 35 a 38",
        "segmentRange": [
          35,
          39
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El trabajo organizado por la regla permitió dedicar tiempo a la copia de manuscritos.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-memoria-ruta",
    "from": "idea-archivo-ordenes-memoria",
    "to": "idea-archivo-ordenes-ruta",
    "kind": "relaciona",
    "note": "La escuela monástica y los viajes de los misioneros fueron vías distintas de difusión cultural.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:04:31–00:04:56 · segmentos 35 a 38",
        "segmentRange": [
          35,
          39
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La escuela monástica y los viajes de los misioneros fueron vías distintas de difusión cultural.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:04:56–00:05:14 · segmentos 38 a 40",
        "segmentRange": [
          38,
          41
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La escuela monástica y los viajes de los misioneros fueron vías distintas de difusión cultural.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-ruta-envio",
    "from": "idea-archivo-ordenes-ruta",
    "to": "idea-archivo-ordenes-envio",
    "kind": "relaciona",
    "note": "Los viajes a Inglaterra y a Asia permiten comparar misiones de distintas épocas.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:04:56–00:05:14 · segmentos 38 a 40",
        "segmentRange": [
          38,
          41
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los viajes a Inglaterra y a Asia permiten comparar misiones de distintas épocas.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:01:26–00:01:45 · segmentos 11 a 14",
        "segmentRange": [
          11,
          15
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los viajes a Inglaterra y a Asia permiten comparar misiones de distintas épocas.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-monte-oracion",
    "from": "idea-archivo-ordenes-monte",
    "to": "idea-archivo-ordenes-oracion",
    "kind": "relaciona",
    "note": "La reforma carmelita retomó el ideal de contemplación en comunidades ya establecidas en Europa.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:05:14–00:05:32 · segmentos 40 a 42",
        "segmentRange": [
          40,
          43
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La reforma carmelita retomó el ideal de contemplación en comunidades ya establecidas en Europa.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:05:32–00:05:59 · segmentos 42 a 45",
        "segmentRange": [
          42,
          46
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La reforma carmelita retomó el ideal de contemplación en comunidades ya establecidas en Europa.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-oracion-poesia",
    "from": "idea-archivo-ordenes-oracion",
    "to": "idea-archivo-ordenes-poesia",
    "kind": "ejemplifica",
    "note": "La reforma de Teresa y Juan se transmitió también a través de sus escritos.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:05:32–00:05:59 · segmentos 42 a 45",
        "segmentRange": [
          42,
          46
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La reforma de Teresa y Juan se transmitió también a través de sus escritos.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:05:50–00:06:16 · segmentos 44 a 47",
        "segmentRange": [
          44,
          48
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La reforma de Teresa y Juan se transmitió también a través de sus escritos.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-herencia-trayectorias",
    "from": "idea-archivo-ordenes-herencia",
    "to": "idea-archivo-ordenes-trayectorias",
    "kind": "relaciona",
    "note": "La adopción de una regla común dejó margen para actividades de signo muy distinto.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:06:16–00:06:42 · segmentos 47 a 50",
        "segmentRange": [
          47,
          51
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La adopción de una regla común dejó margen para actividades de signo muy distinto.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:06:50–00:07:20 · segmentos 51 a 55",
        "segmentRange": [
          51,
          56
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La adopción de una regla común dejó margen para actividades de signo muy distinto.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-trayectorias-guisantes",
    "from": "idea-archivo-ordenes-trayectorias",
    "to": "idea-archivo-ordenes-guisantes",
    "kind": "ejemplifica",
    "note": "El trabajo de Mendel concreta la vertiente científica de esa diversidad.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:06:50–00:07:20 · segmentos 51 a 55",
        "segmentRange": [
          51,
          56
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El trabajo de Mendel concreta la vertiente científica de esa diversidad.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:07:12–00:07:20 · segmentos 54 a 55",
        "segmentRange": [
          54,
          56
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El trabajo de Mendel concreta la vertiente científica de esa diversidad.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-guisantes-regla",
    "from": "idea-archivo-ordenes-guisantes",
    "to": "idea-archivo-ordenes-regla",
    "kind": "relaciona",
    "note": "Los jardines conventuales podían sostener tanto la producción de alimentos como la investigación.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:07:12–00:07:20 · segmentos 54 a 55",
        "segmentRange": [
          54,
          56
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los jardines conventuales podían sostener tanto la producción de alimentos como la investigación.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:04:05–00:04:39 · segmentos 32 a 36",
        "segmentRange": [
          32,
          37
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los jardines conventuales podían sostener tanto la producción de alimentos como la investigación.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-ran-lema",
    "from": "idea-archivo-ordenes-ran",
    "to": "idea-archivo-ordenes-lema",
    "kind": "matiza",
    "note": "La severidad de los usos descritos no basta para atribuir un lema cartujo a la comunidad trapense.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:07:28–00:07:57 · segmentos 56 a 60",
        "segmentRange": [
          56,
          61
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La severidad de los usos descritos no basta para atribuir un lema cartujo a la comunidad trapense.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:07:57–00:08:20 · segmentos 60 a 63",
        "segmentRange": [
          60,
          64
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La severidad de los usos descritos no basta para atribuir un lema cartujo a la comunidad trapense.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-ran-cerveza",
    "from": "idea-archivo-ordenes-ran",
    "to": "idea-archivo-ordenes-cerveza",
    "kind": "ejemplifica",
    "note": "El trabajo cotidiano de la comunidad incluye actividades que contribuyen a sostenerla.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:07:28–00:07:57 · segmentos 56 a 60",
        "segmentRange": [
          56,
          61
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El trabajo cotidiano de la comunidad incluye actividades que contribuyen a sostenerla.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:07:57–00:07:57 · segmentos 60 a 60",
        "segmentRange": [
          60,
          61
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El trabajo cotidiano de la comunidad incluye actividades que contribuyen a sostenerla.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-cerveza-renuncia",
    "from": "idea-archivo-ordenes-cerveza",
    "to": "idea-archivo-ordenes-renuncia",
    "kind": "relaciona",
    "note": "Producir para mantener un monasterio y depender de limosnas son dos formas de sostener una comunidad.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:07:57–00:07:57 · segmentos 60 a 60",
        "segmentRange": [
          60,
          61
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Producir para mantener un monasterio y depender de limosnas son dos formas de sostener una comunidad.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:00:03–00:00:36 · segmentos 1 a 5",
        "segmentRange": [
          1,
          6
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Producir para mantener un monasterio y depender de limosnas son dos formas de sostener una comunidad.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-presencia-alegria",
    "from": "idea-archivo-ordenes-presencia",
    "to": "idea-archivo-ordenes-alegria",
    "kind": "ejemplifica",
    "note": "La experiencia de un alumno de Bosco ilustra el lugar de la alegría en la educación salesiana.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:08:36–00:09:07 · segmentos 65 a 69",
        "segmentRange": [
          65,
          70
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La experiencia de un alumno de Bosco ilustra el lugar de la alegría en la educación salesiana.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:09:14–00:09:29 · segmentos 70 a 72",
        "segmentRange": [
          70,
          73
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La experiencia de un alumno de Bosco ilustra el lugar de la alegría en la educación salesiana.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-presencia-estudios",
    "from": "idea-archivo-ordenes-presencia",
    "to": "idea-archivo-ordenes-estudios",
    "kind": "relaciona",
    "note": "El taller profesional y la escuela de una reducción responden a necesidades locales distintas.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:08:36–00:09:07 · segmentos 65 a 69",
        "segmentRange": [
          65,
          70
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El taller profesional y la escuela de una reducción responden a necesidades locales distintas.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:02:02–00:02:24 · segmentos 16 a 19",
        "segmentRange": [
          16,
          20
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El taller profesional y la escuela de una reducción responden a necesidades locales distintas.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-presencia-rural",
    "from": "idea-archivo-ordenes-presencia",
    "to": "idea-archivo-ordenes-rural",
    "kind": "relaciona",
    "note": "Bosco y Ligorio organizaron comunidades en torno a poblaciones que carecían de atención estable.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:08:36–00:09:07 · segmentos 65 a 69",
        "segmentRange": [
          65,
          70
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bosco y Ligorio organizaron comunidades en torno a poblaciones que carecían de atención estable.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:09:38–00:09:57 · segmentos 73 a 76",
        "segmentRange": [
          73,
          77
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bosco y Ligorio organizaron comunidades en torno a poblaciones que carecían de atención estable.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-rural-conciencia",
    "from": "idea-archivo-ordenes-rural",
    "to": "idea-archivo-ordenes-conciencia",
    "kind": "relaciona",
    "note": "La cercanía a los campesinos encuentra un paralelo en la orientación práctica que Ligorio ofrece al confesor.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:09:38–00:09:57 · segmentos 73 a 76",
        "segmentRange": [
          73,
          77
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La cercanía a los campesinos encuentra un paralelo en la orientación práctica que Ligorio ofrece al confesor.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:09:57–00:10:13 · segmentos 76 a 78",
        "segmentRange": [
          76,
          79
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La cercanía a los campesinos encuentra un paralelo en la orientación práctica que Ligorio ofrece al confesor.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-rural-mayela",
    "from": "idea-archivo-ordenes-rural",
    "to": "idea-archivo-ordenes-mayela",
    "kind": "relaciona",
    "note": "La actividad del hermano Mayela se inscribe en la misma congregación fundada por Ligorio.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:09:38–00:09:57 · segmentos 73 a 76",
        "segmentRange": [
          73,
          77
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La actividad del hermano Mayela se inscribe en la misma congregación fundada por Ligorio.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:10:24–00:10:40 · segmentos 79 a 81",
        "segmentRange": [
          79,
          82
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La actividad del hermano Mayela se inscribe en la misma congregación fundada por Ligorio.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-renuncia-volver",
    "from": "idea-archivo-ordenes-renuncia",
    "to": "idea-archivo-ordenes-volver",
    "kind": "relaciona",
    "note": "Los capuchinos reivindicaron el modelo de pobreza de los comienzos franciscanos.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:00:03–00:00:36 · segmentos 1 a 5",
        "segmentRange": [
          1,
          6
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los capuchinos reivindicaron el modelo de pobreza de los comienzos franciscanos.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:10:40–00:11:02 · segmentos 81 a 84",
        "segmentRange": [
          81,
          85
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los capuchinos reivindicaron el modelo de pobreza de los comienzos franciscanos.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-volver-cuidado",
    "from": "idea-archivo-ordenes-volver",
    "to": "idea-archivo-ordenes-cuidado",
    "kind": "relaciona",
    "note": "La atención a enfermos prolonga la dedicación a los más pobres que animó la reforma.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:10:40–00:11:02 · segmentos 81 a 84",
        "segmentRange": [
          81,
          85
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La atención a enfermos prolonga la dedicación a los más pobres que animó la reforma.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:11:09–00:11:42 · segmentos 85 a 89",
        "segmentRange": [
          85,
          90
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La atención a enfermos prolonga la dedicación a los más pobres que animó la reforma.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  },
  {
    "id": "r-archivo-ordenes-conciencia-cuidado",
    "from": "idea-archivo-ordenes-conciencia",
    "to": "idea-archivo-ordenes-cuidado",
    "kind": "relaciona",
    "note": "El manual para confesores de Ligorio y las horas de confesionario de Pío iluminan dos facetas de la misma práctica.",
    "evidence": [
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:09:57–00:10:13 · segmentos 76 a 78",
        "segmentRange": [
          76,
          79
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El manual para confesores de Ligorio y las horas de confesionario de Pío iluminan dos facetas de la misma práctica.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      },
      {
        "sourceId": "archivo-ordenes",
        "anchor": "00:11:09–00:11:42 · segmentos 85 a 89",
        "segmentRange": [
          85,
          90
        ],
        "archiveSha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El manual para confesores de Ligorio y las horas de confesionario de Pío iluminan dos facetas de la misma práctica.",
        "verifiedFromCanonical": true,
        "speaker": "Entiende La Fe"
      }
    ]
  }
];
if(nodes.some(n=>graph.nodes.some(o=>n.id===o.id)))throw Error("Identificador de idea repetido en referencia complementaria");
graph.nodes.push(...nodes);
graph.edges.push(...edges);
graph.sourceProgress=graph.sourceProgress||{};
graph.sourceProgress["archivo-ordenes"] = {
  "version": 1,
  "source": "IDEA_LAB_DRIVE_CANONICAL",
  "hashBasis": "texto_UTF8_devuelto_por_Drive",
  "sha256": "e6bc29d22c5703c340e449c702d73f1c618128fbe03910c0675f63615d8ee33f",
  "unit": "caption_segments",
  "totalUnits": 91,
  "readbackVerified": true,
  "lastRead": "2026-12-26",
  "batches": [
    {
      "start": 0,
      "end": 22,
      "sha256": "8f9ff42f7f801ea64b770aff21053ec58bab43a460679711afa6fc3ea7ad79e2",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Franciscanos y jesuitas. El texto automático confunde la fecha de la custodia de Tierra Santa y presenta una cifra de bautismos ilegible.",
      "startSec": 0,
      "endSec": 170
    },
    {
      "start": 22,
      "end": 40,
      "sha256": "db183840396d331a0ee35ecff21f4ce5b837bc75d7e76c03ab1d1ec1d3dc73b1",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Dominicos y benedictinos. Se contrasta la identidad del papa que regresó de Aviñón y se separa la labor monástica de la conjetura sobre el Renacimiento.",
      "startSec": 170,
      "endSec": 314
    },
    {
      "start": 40,
      "end": 65,
      "sha256": "82681d9523359e359f8d1b499a27b06e948b73403a437ce34a31796d7a558877",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Carmelitas, agustinos y trapenses. Se cotejan la reforma de Ávila, el siglo de la estricta observancia y la atribución de un lema cartujo.",
      "startSec": 314,
      "endSec": 516
    },
    {
      "start": 65,
      "end": 91,
      "sha256": "ab2f337e06190cdff83a4f0c1681141daedfefb9c0072a7c76e2528ac489d892",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Salesianos, redentoristas y capuchinos. Se identifica al papa de la canonización de Savio y se distingue la reforma capuchina de su aprobación. Se incluye el cierre del canal.",
      "startSec": 516,
      "endSec": 711
    }
  ],
  "ingestionCheck": {
    "sha256": "13222e294d931eb5599a1b0fa1c108703f2d02675c1e1f7d6465a391775f54c8",
    "checkedAt": "2026-12-26",
    "method": "Comparación del texto y los tiempos del documento de Drive con cada segmento del panel de transcripción de YouTube. Huella de las líneas minutadas unidas con LF sin salto final.",
    "result": "91 segmentos verificados, desde 0:00 hasta 11:51. Pendientes el análisis y el cotejo del audio."
  }
};
})(window.IDEALAB_IDEAS_GRAPH);
