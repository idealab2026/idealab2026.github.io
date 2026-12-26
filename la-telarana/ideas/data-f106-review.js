/* F106 · Ignacio de Loyola y la expansión de los jesuitas */
(function(graph){
"use strict";
const nodes = [
  {
    "id": "idea-f106-hogar",
    "title": "Dos modelos de vida en el hogar de Loyola",
    "statement": "Academia Play sitúa la vocación inicial de Íñigo entre los relatos de hazañas de su familia y las prácticas religiosas de Azpeitia.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F106",
      "title": "Ignacio de Loyola y el impacto de los jesuitas",
      "author": "Academia Play",
      "location": "00:00:24–00:01:06 · segmentos 3 a 8",
      "exactQuote": false
    },
    "inquiry": "¿Qué documentos de la familia permiten distinguir esas dos influencias de una interpretación retrospectiva?",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:00:24–00:01:06 · segmentos 3 a 8",
        "segmentRange": [
          3,
          9
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Academia Play sitúa la vocación inicial de Íñigo entre los relatos de hazañas de su familia y las prácticas religiosas de Azpeitia.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  },
  {
    "id": "idea-f106-corte",
    "title": "El servicio a la Corona abre las puertas de la corte",
    "statement": "La familia puso al joven al cuidado del contador mayor en Arévalo. El aprendizaje incluía retórica, armas y trabajo de despacho.",
    "kind": "mecanismo",
    "domain": "Historia",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F106",
      "title": "Ignacio de Loyola y el impacto de los jesuitas",
      "author": "Academia Play",
      "location": "00:01:15–00:01:55 · segmentos 9 a 14",
      "exactQuote": false
    },
    "inquiry": "¿Qué se conoce del puesto que ocupaba Íñigo y de las tareas que realizaba?",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:01:15–00:01:55 · segmentos 9 a 14",
        "segmentRange": [
          9,
          15
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La familia puso al joven al cuidado del contador mayor en Arévalo. El aprendizaje incluía retórica, armas y trabajo de despacho.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Compañía de Jesús · Vida de Ignacio de Loyola",
        "url": "https://www.jesuits.global/es/saint-blessed/saint-ignatius-of-loyola/"
      }
    ]
  },
  {
    "id": "idea-f106-herida",
    "title": "La herida de Pamplona interrumpe el proyecto de ascenso",
    "statement": "El regreso forzoso a Loyola después de la defensa de Pamplona deja a Íñigo sin el futuro militar que imaginaba.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F106",
      "title": "Ignacio de Loyola y el impacto de los jesuitas",
      "author": "Academia Play",
      "location": "00:01:55–00:02:27 · segmentos 14 a 18",
      "exactQuote": false
    },
    "inquiry": "¿Qué parte de la interpretación del golpe a su orgullo procede del propio Ignacio?",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:01:55–00:02:27 · segmentos 14 a 18",
        "segmentRange": [
          14,
          19
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El regreso forzoso a Loyola después de la defensa de Pamplona deja a Íñigo sin el futuro militar que imaginaba.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Archivo Romano de la Compañía de Jesús · Centenario de la herida de Pamplona",
        "url": "https://arsi.jesuits.global/wp-content/uploads/2022/11/1_AHSI-2022-I-Soto.pdf#page=1"
      }
    ]
  },
  {
    "id": "idea-f106-lectura",
    "title": "Leer vidas de santos cambia el modelo de éxito",
    "statement": "Durante la convalecencia, la lectura de la vida de Cristo y de relatos de santos orienta la imaginación de Íñigo hacia una peregrinación a Jerusalén.",
    "kind": "mecanismo",
    "domain": "Historia",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F106",
      "title": "Ignacio de Loyola y el impacto de los jesuitas",
      "author": "Academia Play",
      "location": "00:02:27–00:03:06 · segmentos 18 a 23",
      "exactQuote": false
    },
    "inquiry": "¿Cómo relata Ignacio el paso de esas lecturas al deseo de peregrinar?",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:02:27–00:03:06 · segmentos 18 a 23",
        "segmentRange": [
          18,
          24
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Durante la convalecencia, la lectura de la vida de Cristo y de relatos de santos orienta la imaginación de Íñigo hacia una peregrinación a Jerusalén.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Compañía de Jesús · Vida de Ignacio de Loyola",
        "url": "https://www.jesuits.global/es/saint-blessed/saint-ignatius-of-loyola/"
      }
    ]
  },
  {
    "id": "idea-f106-regreso",
    "title": "Un proyecto personal bajo la autoridad de la Iglesia",
    "statement": "La orden de salir de Tierra Santa le obliga a revisar dónde y cómo ayudar a las personas. El deseo de servir sobrevive al cambio de destino.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F106",
      "title": "Ignacio de Loyola y el impacto de los jesuitas",
      "author": "Academia Play",
      "location": "00:03:06–00:03:50 · segmentos 23 a 28",
      "exactQuote": false
    },
    "inquiry": "¿Qué distingue la fecha de la orden de la de salida y cuál era la razón de los custodios?",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:03:06–00:03:50 · segmentos 23 a 28",
        "segmentRange": [
          23,
          29
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La orden de salir de Tierra Santa le obliga a revisar dónde y cómo ayudar a las personas. El deseo de servir sobrevive al cambio de destino.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Compañía de Jesús · Ignacio en Tierra Santa",
        "url": "https://www.jesuits.global/sj_files/2023/09/2023-09-18_Ignatius-in-the-Holy-Land_ES.pdf#page=27"
      }
    ]
  },
  {
    "id": "idea-f106-estudios",
    "title": "La formación como condición para ayudar a otros",
    "statement": "Íñigo vincula su propósito de ayudar a las personas a encontrar a Dios con una preparación intelectual exigente que lo lleva a París.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F106",
      "title": "Ignacio de Loyola y el impacto de los jesuitas",
      "author": "Academia Play",
      "location": "00:03:41–00:04:20 · segmentos 27 a 32",
      "exactQuote": false
    },
    "inquiry": "¿Qué estudios siguió antes de París y qué aprendió allí?",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:03:41–00:04:20 · segmentos 27 a 32",
        "segmentRange": [
          27,
          33
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Íñigo vincula su propósito de ayudar a las personas a encontrar a Dios con una preparación intelectual exigente que lo lleva a París.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Compañía de Jesús · Vida de Ignacio de Loyola",
        "url": "https://www.jesuits.global/es/saint-blessed/saint-ignatius-of-loyola/"
      }
    ]
  },
  {
    "id": "idea-f106-amistad",
    "title": "La amistad universitaria se convierte en compromiso religioso",
    "statement": "Las conversaciones y los ejercicios espirituales dan cohesión a siete compañeros que en 1534 comprometen juntos su futuro.",
    "kind": "mecanismo",
    "domain": "Historia",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F106",
      "title": "Ignacio de Loyola y el impacto de los jesuitas",
      "author": "Academia Play",
      "location": "00:04:20–00:04:53 · segmentos 32 a 36",
      "exactQuote": false
    },
    "inquiry": "¿Qué prometieron en Montmartre y qué decisiones seguían abiertas?",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:04:20–00:04:53 · segmentos 32 a 36",
        "segmentRange": [
          32,
          37
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las conversaciones y los ejercicios espirituales dan cohesión a siete compañeros que en 1534 comprometen juntos su futuro.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Compañía de Jesús · Votos de Francisco Javier en Montmartre",
        "url": "https://www.jesuits.global/es/saint-blessed/san-francisco-javier/"
      }
    ]
  },
  {
    "id": "idea-f106-roma",
    "title": "Roma como alternativa a Jerusalén",
    "statement": "La disponibilidad para servir al papa convierte un proyecto de peregrinación en una misión que se puede ejercer desde Roma.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F106",
      "title": "Ignacio de Loyola y el impacto de los jesuitas",
      "author": "Academia Play",
      "location": "00:04:45–00:05:16 · segmentos 35 a 39",
      "exactQuote": false
    },
    "inquiry": "¿Qué preveían los votos si el viaje a Jerusalén se hacía imposible?",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:04:45–00:05:16 · segmentos 35 a 39",
        "segmentRange": [
          35,
          40
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La disponibilidad para servir al papa convierte un proyecto de peregrinación en una misión que se puede ejercer desde Roma.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Jesuitas de España · El grupo de París y su compromiso",
        "url": "https://jesuitas.es/ca/documents/send/7-educaciaon-educsi/24-caracterii-sticas-de-la-educacioi-n-de-la-compani-ii-a-de-jesui-s#page=66"
      }
    ]
  },
  {
    "id": "idea-f106-formula",
    "title": "De un grupo de amigos a una orden reconocida",
    "statement": "La fórmula de vida acordada por los compañeros obtiene en 1540 la aprobación pontificia que da forma institucional a la Compañía de Jesús.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F106",
      "title": "Ignacio de Loyola y el impacto de los jesuitas",
      "author": "Academia Play",
      "location": "00:05:02–00:05:25 · segmentos 37 a 40",
      "exactQuote": false
    },
    "inquiry": "¿Qué compromisos incorpora la fórmula aprobada por Paulo III?",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:05:02–00:05:25 · segmentos 37 a 40",
        "segmentRange": [
          37,
          41
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La fórmula de vida acordada por los compañeros obtiene en 1540 la aprobación pontificia que da forma institucional a la Compañía de Jesús.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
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
    "id": "idea-f106-cartas",
    "title": "Gobernar a distancia mediante cartas",
    "statement": "La correspondencia de Ignacio permitía sostener contactos políticos y eclesiásticos mientras los jesuitas se dispersaban por varios continentes.",
    "kind": "mecanismo",
    "domain": "Historia",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F106",
      "title": "Ignacio de Loyola y el impacto de los jesuitas",
      "author": "Academia Play",
      "location": "00:05:25–00:05:54 · segmentos 40 a 44",
      "exactQuote": false
    },
    "inquiry": "¿Qué instrucciones y respuestas conservan los archivos de la orden?",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:05:25–00:05:54 · segmentos 40 a 44",
        "segmentRange": [
          40,
          45
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La correspondencia de Ignacio permitía sostener contactos políticos y eclesiásticos mientras los jesuitas se dispersaban por varios continentes.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Compañía de Jesús · Vida de Ignacio de Loyola",
        "url": "https://www.jesuits.global/es/saint-blessed/saint-ignatius-of-loyola/"
      }
    ]
  },
  {
    "id": "idea-f106-culturas",
    "title": "Adaptar la predicación a las culturas locales",
    "statement": "El narrador asocia la evangelización en Asia con el intento de transmitir el cristianismo a personas de tradiciones culturales distintas.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F106",
      "title": "Ignacio de Loyola y el impacto de los jesuitas",
      "author": "Academia Play",
      "location": "00:05:54–00:06:16 · segmentos 44 a 47",
      "exactQuote": false
    },
    "inquiry": "¿Qué prácticas locales adoptaron Ricci, Pantoja y Ruggieri y cuáles cuestionaron?",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:05:54–00:06:16 · segmentos 44 a 47",
        "segmentRange": [
          44,
          48
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El narrador asocia la evangelización en Asia con el intento de transmitir el cristianismo a personas de tradiciones culturales distintas.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  },
  {
    "id": "idea-f106-lenguas",
    "title": "El aprendizaje de lenguas en las misiones",
    "statement": "El aprendizaje de lenguas indígenas por Bárzana y las gramáticas atribuidas a Hervás ilustran dos modos distintos de acercarse a una lengua.",
    "kind": "metodo",
    "domain": "Historia",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F106",
      "title": "Ignacio de Loyola y el impacto de los jesuitas",
      "author": "Academia Play",
      "location": "00:06:16–00:06:25 · segmentos 47 a 48",
      "exactQuote": false
    },
    "inquiry": "¿Qué idiomas aprendió cada uno y de cuáles obtuvo información por correspondencia?",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:06:16–00:06:25 · segmentos 47 a 48",
        "segmentRange": [
          47,
          49
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El aprendizaje de lenguas indígenas por Bárzana y las gramáticas atribuidas a Hervás ilustran dos modos distintos de acercarse a una lengua.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      },
      {
        "sourceId": "F106",
        "anchor": "00:06:54–00:07:02 · segmentos 52 a 53",
        "segmentRange": [
          52,
          54
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El aprendizaje de lenguas indígenas por Bárzana y las gramáticas atribuidas a Hervás ilustran dos modos distintos de acercarse a una lengua.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  },
  {
    "id": "idea-f106-viajes",
    "title": "El misionero también registra el territorio",
    "statement": "La historia natural de Acosta y la referencia al Nilo en la misión de Páez muestran el interés geográfico y naturalista de las expediciones.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F106",
      "title": "Ignacio de Loyola y el impacto de los jesuitas",
      "author": "Academia Play",
      "location": "00:06:16–00:06:39 · segmentos 47 a 50",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir el primer testimonio europeo de los conocimientos locales anteriores?",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:06:16–00:06:39 · segmentos 47 a 50",
        "segmentRange": [
          47,
          51
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La historia natural de Acosta y la referencia al Nilo en la misión de Páez muestran el interés geográfico y naturalista de las expediciones.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  },
  {
    "id": "idea-f106-capitolio",
    "title": "La memoria pública de Eusebio Kino",
    "statement": "La estatua de Kino en el Capitolio estadounidense reconoce su actividad misionera en la región fronteriza del noroeste de México y el actual suroeste de Estados Unidos.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F106",
      "title": "Ignacio de Loyola y el impacto de los jesuitas",
      "author": "Academia Play",
      "location": "00:06:25–00:06:39 · segmentos 48 a 50",
      "exactQuote": false
    },
    "inquiry": "¿A qué estado representa la estatua y qué tareas destaca su ficha oficial?",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:06:25–00:06:39 · segmentos 48 a 50",
        "segmentRange": [
          48,
          51
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La estatua de Kino en el Capitolio estadounidense reconoce su actividad misionera en la región fronteriza del noroeste de México y el actual suroeste de Estados Unidos.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Arquitecto del Capitolio de Estados Unidos · Estatua de Eusebio Kino",
        "url": "https://www.aoc.gov/explore-capitol-campus/art/eusebio-kino-statue"
      }
    ]
  },
  {
    "id": "idea-f106-galileo",
    "title": "Observar las fases de Venus y aceptar un modelo del universo",
    "statement": "El intercambio entre Galileo y Clavio permite precisar una observación astronómica. Aceptar esa observación por sí sola deja abierta la elección entre modelos planetarios.",
    "kind": "objecion",
    "domain": "Historia",
    "status": "marco_analitico",
    "origin": "contraste_editorial",
    "source": {
      "sourceId": "F106",
      "title": "Ignacio de Loyola y el impacto de los jesuitas",
      "author": "Academia Play",
      "location": "00:06:39–00:06:54 · segmentos 50 a 52",
      "exactQuote": false
    },
    "inquiry": "¿Qué observaciones comunicó Galileo y qué modelos podían explicarlas?",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:06:39–00:06:54 · segmentos 50 a 52",
        "segmentRange": [
          50,
          53
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El intercambio entre Galileo y Clavio permite precisar una observación astronómica. Aceptar esa observación por sí sola deja abierta la elección entre modelos planetarios.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ],
    "documentaryReferences": [
      {
        "label": "P. Palmieri · Galileo, Clavius y las fases de Venus",
        "url": "https://sites.pitt.edu/~pap7/galileo%20and%20the%20discovery%20of%20the%20phases%20of%20Venus.pdf#page=1"
      }
    ]
  },
  {
    "id": "idea-f106-escuelas",
    "title": "Los colegios pasan de iniciativa imprevista a red mundial",
    "statement": "Academia Play cifra en 621 las instituciones educativas de los jesuitas al suprimirse la orden en 1773 y señala que la enseñanza no figuraba en el proyecto inicial.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F106",
      "title": "Ignacio de Loyola y el impacto de los jesuitas",
      "author": "Academia Play",
      "location": "00:07:02–00:07:27 · segmentos 53 a 56",
      "exactQuote": false
    },
    "inquiry": "¿Qué instituciones y territorios incluye ese recuento y cómo variaba la implantación por región?",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:07:02–00:07:27 · segmentos 53 a 56",
        "segmentRange": [
          53,
          57
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Academia Play cifra en 621 las instituciones educativas de los jesuitas al suprimirse la orden en 1773 y señala que la enseñanza no figuraba en el proyecto inicial.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Anuario de la Compañía de Jesús · Supresión y restauración",
        "url": "https://www.jesuits.global/sj_files/2020/05/annuario2014_sp.pdf#page=31"
      }
    ]
  },
  {
    "id": "idea-f106-vocacion",
    "title": "Buscar a Dios en toda actividad humana",
    "statement": "La interpretación espiritual del vídeo vincula el trabajo cotidiano, la enseñanza y la investigación a la convicción de que Dios actúa en el mundo.",
    "kind": "concepto",
    "domain": "Religión",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F106",
      "title": "Ignacio de Loyola y el impacto de los jesuitas",
      "author": "Academia Play",
      "location": "00:03:41–00:03:57 · segmentos 27 a 29",
      "exactQuote": false
    },
    "inquiry": "¿Cómo explicaron los primeros jesuitas esa conexión entre el servicio y la actividad diaria?",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:03:41–00:03:57 · segmentos 27 a 29",
        "segmentRange": [
          27,
          30
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La interpretación espiritual del vídeo vincula el trabajo cotidiano, la enseñanza y la investigación a la convicción de que Dios actúa en el mundo.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      },
      {
        "sourceId": "F106",
        "anchor": "00:07:27–00:07:43 · segmentos 56 a 58",
        "segmentRange": [
          56,
          59
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La interpretación espiritual del vídeo vincula el trabajo cotidiano, la enseñanza y la investigación a la convicción de que Dios actúa en el mundo.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  }
];
const edges = [
  {
    "id": "r-f106-hogar-corte",
    "from": "idea-f106-hogar",
    "to": "idea-f106-corte",
    "kind": "relaciona",
    "note": "El servicio militar de los mayores se prolonga en las expectativas de formación de Íñigo.",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:00:24–00:01:06 · segmentos 3 a 8",
        "segmentRange": [
          3,
          9
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El servicio militar de los mayores se prolonga en las expectativas de formación de Íñigo.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      },
      {
        "sourceId": "F106",
        "anchor": "00:01:15–00:01:55 · segmentos 9 a 14",
        "segmentRange": [
          9,
          15
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El servicio militar de los mayores se prolonga en las expectativas de formación de Íñigo.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  },
  {
    "id": "r-f106-corte-herida",
    "from": "idea-f106-corte",
    "to": "idea-f106-herida",
    "kind": "relaciona",
    "note": "La herida interrumpe el camino de promoción abierto por la educación cortesana.",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:01:15–00:01:55 · segmentos 9 a 14",
        "segmentRange": [
          9,
          15
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La herida interrumpe el camino de promoción abierto por la educación cortesana.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      },
      {
        "sourceId": "F106",
        "anchor": "00:01:55–00:02:27 · segmentos 14 a 18",
        "segmentRange": [
          14,
          19
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La herida interrumpe el camino de promoción abierto por la educación cortesana.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  },
  {
    "id": "r-f106-herida-lectura",
    "from": "idea-f106-herida",
    "to": "idea-f106-lectura",
    "kind": "relaciona",
    "note": "La inmovilidad durante la recuperación crea el tiempo de lectura que el relato presenta como decisivo.",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:01:55–00:02:27 · segmentos 14 a 18",
        "segmentRange": [
          14,
          19
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La inmovilidad durante la recuperación crea el tiempo de lectura que el relato presenta como decisivo.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      },
      {
        "sourceId": "F106",
        "anchor": "00:02:27–00:03:06 · segmentos 18 a 23",
        "segmentRange": [
          18,
          24
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La inmovilidad durante la recuperación crea el tiempo de lectura que el relato presenta como decisivo.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  },
  {
    "id": "r-f106-lectura-regreso",
    "from": "idea-f106-lectura",
    "to": "idea-f106-regreso",
    "kind": "relaciona",
    "note": "El proyecto de peregrinación surgido de las lecturas entra en conflicto con la decisión de los custodios.",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:02:27–00:03:06 · segmentos 18 a 23",
        "segmentRange": [
          18,
          24
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El proyecto de peregrinación surgido de las lecturas entra en conflicto con la decisión de los custodios.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      },
      {
        "sourceId": "F106",
        "anchor": "00:03:06–00:03:50 · segmentos 23 a 28",
        "segmentRange": [
          23,
          29
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El proyecto de peregrinación surgido de las lecturas entra en conflicto con la decisión de los custodios.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  },
  {
    "id": "r-f106-regreso-estudios",
    "from": "idea-f106-regreso",
    "to": "idea-f106-estudios",
    "kind": "relaciona",
    "note": "La imposibilidad de quedarse en Tierra Santa lleva a reconsiderar la preparación necesaria para servir.",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:03:06–00:03:50 · segmentos 23 a 28",
        "segmentRange": [
          23,
          29
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La imposibilidad de quedarse en Tierra Santa lleva a reconsiderar la preparación necesaria para servir.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      },
      {
        "sourceId": "F106",
        "anchor": "00:03:41–00:04:20 · segmentos 27 a 32",
        "segmentRange": [
          27,
          33
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La imposibilidad de quedarse en Tierra Santa lleva a reconsiderar la preparación necesaria para servir.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  },
  {
    "id": "r-f106-estudios-amistad",
    "from": "idea-f106-estudios",
    "to": "idea-f106-amistad",
    "kind": "relaciona",
    "note": "El lugar de formación proporciona el círculo que acabará asumiendo un compromiso común.",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:03:41–00:04:20 · segmentos 27 a 32",
        "segmentRange": [
          27,
          33
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El lugar de formación proporciona el círculo que acabará asumiendo un compromiso común.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      },
      {
        "sourceId": "F106",
        "anchor": "00:04:20–00:04:53 · segmentos 32 a 36",
        "segmentRange": [
          32,
          37
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El lugar de formación proporciona el círculo que acabará asumiendo un compromiso común.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  },
  {
    "id": "r-f106-amistad-roma",
    "from": "idea-f106-amistad",
    "to": "idea-f106-roma",
    "kind": "relaciona",
    "note": "La decisión de ponerse a disposición del papa mantiene unido al grupo al cambiar de destino.",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:04:20–00:04:53 · segmentos 32 a 36",
        "segmentRange": [
          32,
          37
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La decisión de ponerse a disposición del papa mantiene unido al grupo al cambiar de destino.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      },
      {
        "sourceId": "F106",
        "anchor": "00:04:45–00:05:16 · segmentos 35 a 39",
        "segmentRange": [
          35,
          40
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La decisión de ponerse a disposición del papa mantiene unido al grupo al cambiar de destino.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  },
  {
    "id": "r-f106-roma-formula",
    "from": "idea-f106-roma",
    "to": "idea-f106-formula",
    "kind": "relaciona",
    "note": "La presencia en Roma facilita formular y someter a aprobación la nueva forma de vida.",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:04:45–00:05:16 · segmentos 35 a 39",
        "segmentRange": [
          35,
          40
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La presencia en Roma facilita formular y someter a aprobación la nueva forma de vida.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      },
      {
        "sourceId": "F106",
        "anchor": "00:05:02–00:05:25 · segmentos 37 a 40",
        "segmentRange": [
          37,
          41
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La presencia en Roma facilita formular y someter a aprobación la nueva forma de vida.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  },
  {
    "id": "r-f106-formula-cartas",
    "from": "idea-f106-formula",
    "to": "idea-f106-cartas",
    "kind": "relaciona",
    "note": "El crecimiento de la orden plantea cómo mantener un gobierno común desde Roma.",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:05:02–00:05:25 · segmentos 37 a 40",
        "segmentRange": [
          37,
          41
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El crecimiento de la orden plantea cómo mantener un gobierno común desde Roma.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      },
      {
        "sourceId": "F106",
        "anchor": "00:05:25–00:05:54 · segmentos 40 a 44",
        "segmentRange": [
          40,
          45
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El crecimiento de la orden plantea cómo mantener un gobierno común desde Roma.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  },
  {
    "id": "r-f106-cartas-culturas",
    "from": "idea-f106-cartas",
    "to": "idea-f106-culturas",
    "kind": "relaciona",
    "note": "La correspondencia vincula el gobierno central con misiones que requieren soluciones locales.",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:05:25–00:05:54 · segmentos 40 a 44",
        "segmentRange": [
          40,
          45
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La correspondencia vincula el gobierno central con misiones que requieren soluciones locales.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      },
      {
        "sourceId": "F106",
        "anchor": "00:05:54–00:06:16 · segmentos 44 a 47",
        "segmentRange": [
          44,
          48
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La correspondencia vincula el gobierno central con misiones que requieren soluciones locales.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  },
  {
    "id": "r-f106-culturas-lenguas",
    "from": "idea-f106-culturas",
    "to": "idea-f106-lenguas",
    "kind": "ejemplifica",
    "note": "El conocimiento de las lenguas locales permite adaptar la predicación a sus destinatarios.",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:05:54–00:06:16 · segmentos 44 a 47",
        "segmentRange": [
          44,
          48
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El conocimiento de las lenguas locales permite adaptar la predicación a sus destinatarios.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      },
      {
        "sourceId": "F106",
        "anchor": "00:06:16–00:06:25 · segmentos 47 a 48",
        "segmentRange": [
          47,
          49
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El conocimiento de las lenguas locales permite adaptar la predicación a sus destinatarios.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  },
  {
    "id": "r-f106-culturas-viajes",
    "from": "idea-f106-culturas",
    "to": "idea-f106-viajes",
    "kind": "relaciona",
    "note": "Los desplazamientos misioneros también producen descripciones de la naturaleza y el territorio.",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:05:54–00:06:16 · segmentos 44 a 47",
        "segmentRange": [
          44,
          48
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los desplazamientos misioneros también producen descripciones de la naturaleza y el territorio.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      },
      {
        "sourceId": "F106",
        "anchor": "00:06:16–00:06:39 · segmentos 47 a 50",
        "segmentRange": [
          47,
          51
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los desplazamientos misioneros también producen descripciones de la naturaleza y el territorio.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  },
  {
    "id": "r-f106-viajes-capitolio",
    "from": "idea-f106-viajes",
    "to": "idea-f106-capitolio",
    "kind": "ejemplifica",
    "note": "La memoria de Kino ofrece un ejemplo de cómo se recuerda la presencia misionera en un territorio.",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:06:16–00:06:39 · segmentos 47 a 50",
        "segmentRange": [
          47,
          51
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La memoria de Kino ofrece un ejemplo de cómo se recuerda la presencia misionera en un territorio.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      },
      {
        "sourceId": "F106",
        "anchor": "00:06:25–00:06:39 · segmentos 48 a 50",
        "segmentRange": [
          48,
          51
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La memoria de Kino ofrece un ejemplo de cómo se recuerda la presencia misionera en un territorio.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  },
  {
    "id": "r-f106-vocacion-galileo",
    "from": "idea-f106-vocacion",
    "to": "idea-f106-galileo",
    "kind": "ejemplifica",
    "note": "La labor de los astrónomos ejemplifica la dedicación al estudio que el narrador vincula a la espiritualidad de la orden.",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:03:41–00:03:57 · segmentos 27 a 29",
        "segmentRange": [
          27,
          30
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La labor de los astrónomos ejemplifica la dedicación al estudio que el narrador vincula a la espiritualidad de la orden.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      },
      {
        "sourceId": "F106",
        "anchor": "00:06:39–00:06:54 · segmentos 50 a 52",
        "segmentRange": [
          50,
          53
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La labor de los astrónomos ejemplifica la dedicación al estudio que el narrador vincula a la espiritualidad de la orden.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "r-f106-vocacion-escuelas",
    "from": "idea-f106-vocacion",
    "to": "idea-f106-escuelas",
    "kind": "ejemplifica",
    "note": "La educación se vuelve una forma de servicio a pesar de su ausencia en el diseño inicial.",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:03:41–00:03:57 · segmentos 27 a 29",
        "segmentRange": [
          27,
          30
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La educación se vuelve una forma de servicio a pesar de su ausencia en el diseño inicial.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      },
      {
        "sourceId": "F106",
        "anchor": "00:07:02–00:07:27 · segmentos 53 a 56",
        "segmentRange": [
          53,
          57
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La educación se vuelve una forma de servicio a pesar de su ausencia en el diseño inicial.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  },
  {
    "id": "r-f106-estudios-vocacion",
    "from": "idea-f106-estudios",
    "to": "idea-f106-vocacion",
    "kind": "relaciona",
    "note": "El deseo personal de ayudar a otros a encontrar a Dios reaparece como propósito colectivo.",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:03:41–00:04:20 · segmentos 27 a 32",
        "segmentRange": [
          27,
          33
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El deseo personal de ayudar a otros a encontrar a Dios reaparece como propósito colectivo.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      },
      {
        "sourceId": "F106",
        "anchor": "00:03:41–00:03:57 · segmentos 27 a 29",
        "segmentRange": [
          27,
          30
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El deseo personal de ayudar a otros a encontrar a Dios reaparece como propósito colectivo.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  },
  {
    "id": "r-f106-formula-escuelas",
    "from": "idea-f106-formula",
    "to": "idea-f106-escuelas",
    "kind": "matiza",
    "note": "El contraste entre el proyecto original y la red de colegios permite distinguir el propósito declarado de su desarrollo histórico.",
    "evidence": [
      {
        "sourceId": "F106",
        "anchor": "00:05:02–00:05:25 · segmentos 37 a 40",
        "segmentRange": [
          37,
          41
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El contraste entre el proyecto original y la red de colegios permite distinguir el propósito declarado de su desarrollo histórico.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      },
      {
        "sourceId": "F106",
        "anchor": "00:07:02–00:07:27 · segmentos 53 a 56",
        "segmentRange": [
          53,
          57
        ],
        "archiveSha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El contraste entre el proyecto original y la red de colegios permite distinguir el propósito declarado de su desarrollo histórico.",
        "verifiedFromCanonical": true,
        "speaker": "Academia Play"
      }
    ]
  }
];
if(nodes.some(n=>graph.nodes.some(o=>n.id===o.id)))throw Error("Identificador de idea repetido en F106");
graph.nodes.push(...nodes);
graph.edges.push(...edges);
graph.sourceProgress=graph.sourceProgress||{};
graph.sourceProgress.F106 = {
  "version": 1,
  "source": "IDEA_LAB_DRIVE_CANONICAL",
  "hashBasis": "texto_UTF8_devuelto_por_Drive",
  "sha256": "cc9dcb2f0f931863063112ddb49fd3d9fe3526e1ed825773af04a27ceaed6cfa",
  "unit": "caption_segments",
  "totalUnits": 62,
  "readbackVerified": true,
  "lastRead": "2026-12-26",
  "batches": [
    {
      "start": 0,
      "end": 18,
      "sha256": "bc6e3e8f1cc45119d9003963a0f88dd8d67e7c9845126a9727c7bc5c123fb2ba",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Origen familiar, educación en Arévalo, servicio cortesano y herida en la defensa de Pamplona.",
      "startSec": 0,
      "endSec": 147
    },
    {
      "start": 18,
      "end": 33,
      "sha256": "9b7dfb88529f8fa5810db28e1b96cb057baa7b4b1cce30f4665d8be9906f2126",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Lecturas, peregrinación, salida de Tierra Santa, formación en París y finalidad del servicio.",
      "startSec": 147,
      "endSec": 268
    },
    {
      "start": 33,
      "end": 45,
      "sha256": "cb6c025e6e23b0667d74c2bba48e11394cb1dd20286cedb5a5d2bdcd97f2fe6e",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Compañeros, ejercicios, votos, aprobación pontificia, gobierno por correspondencia y muerte de Ignacio.",
      "startSec": 268,
      "endSec": 362
    },
    {
      "start": 45,
      "end": 62,
      "sha256": "47616ab2b92925056a8439dbdb1c69d41fca638af17e21ec631ddde17386e696",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Misiones, estudio de idiomas, ciencias y artes, red educativa y supresión en 1773. El cierre incluye música y aplausos.",
      "startSec": 362,
      "endSec": 490
    }
  ],
  "ingestionCheck": {
    "sha256": "f36767331b4fcac6bc8bd74cfe1a676bd4a09f8e61c0c31a501aff45b8b3ba65",
    "checkedAt": "2026-12-26",
    "method": "Comparación del texto y los tiempos del documento de Drive con cada segmento del panel de transcripción de YouTube. Huella de las líneas minutadas unidas con LF sin salto final.",
    "result": "62 segmentos verificados, desde 0:00 hasta 8:10. Pendientes el análisis y el cotejo del audio."
  }
};
})(window.IDEALAB_IDEAS_GRAPH);
