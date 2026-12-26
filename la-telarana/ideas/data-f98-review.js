/* F98 · El poder de una grabación y los límites de una filtración */
(function(graph){
"use strict";
const nodes = [
  {
    "id": "idea-f98-querella",
    "title": "La querella también cuesta si se gana",
    "statement": "Bleda cuenta cómo el apodo de un empresario acabó ante un juez. La defensa exigía tiempo y recursos incluso cuando podía justificar las palabras que había usado.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "00:03:54–00:04:46 · segmentos 21 a 28",
      "exactQuote": false
    },
    "inquiry": "¿Qué resolvió el juez y qué parte del coste recayó en la redacción?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:03:54–00:04:46 · segmentos 21 a 28",
        "segmentRange": [
          21,
          29
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda cuenta cómo el apodo de un empresario acabó ante un juez. La defensa exigía tiempo y recursos incluso cuando podía justificar las palabras que había usado.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "00:05:16–00:06:40 · segmentos 31 a 41",
        "segmentRange": [
          31,
          42
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda cuenta cómo el apodo de un empresario acabó ante un juez. La defensa exigía tiempo y recursos incluso cuando podía justificar las palabras que había usado.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-grabar",
    "title": "Grabar, vender y publicar son decisiones distintas",
    "statement": "Bleda reconoce haber publicado el vídeo de Pedro J. Ramírez. Separa su decisión de la de quien obtuvo la cinta y de lo que, según dice, hicieron quienes negociaron verla.",
    "kind": "concepto",
    "domain": "Comunicación",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "00:15:15–00:16:37 · segmentos 108 a 119",
      "exactQuote": false
    },
    "inquiry": "¿Quién tuvo acceso a cada copia y en qué momento?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:15:15–00:16:37 · segmentos 108 a 119",
        "segmentRange": [
          108,
          120
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda reconoce haber publicado el vídeo de Pedro J. Ramírez. Separa su decisión de la de quien obtuvo la cinta y de lo que, según dice, hicieron quienes negociaron verla.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "02:47:02–02:47:38 · segmentos 1259 a 1264",
        "segmentRange": [
          1259,
          1265
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda reconoce haber publicado el vídeo de Pedro J. Ramírez. Separa su decisión de la de quien obtuvo la cinta y de lo que, según dice, hicieron quienes negociaron verla.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-espera",
    "title": "Guardar una imagen permite elegir el momento",
    "statement": "El ejemplo de Cifuentes plantea que una grabación antigua puede adquirir eficacia política años después. El calendario de difusión se convierte así en una decisión de poder.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "00:14:30–00:15:13 · segmentos 101 a 107",
      "exactQuote": false
    },
    "inquiry": "¿Qué datos permiten reconstruir la cadena de custodia y la decisión de difundirla?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:14:30–00:15:13 · segmentos 101 a 107",
        "segmentRange": [
          101,
          108
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El ejemplo de Cifuentes plantea que una grabación antigua puede adquirir eficacia política años después. El calendario de difusión se convierte así en una decisión de poder.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-secuencia",
    "title": "Un aviso anterior admite varias lecturas",
    "statement": "Bleda relaciona una frase de Vera y una novela de Posadas con un vídeo posterior. Las coincidencias no permiten saber qué material conocía cada uno en esas fechas.",
    "kind": "objecion",
    "domain": "Comunicación",
    "status": "marco_analitico",
    "origin": "contraste_editorial",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "00:17:07–00:18:32 · segmentos 124 a 135",
      "exactQuote": false
    },
    "inquiry": "¿Se conserva una referencia inequívoca al vídeo anterior a su publicación?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:17:07–00:18:32 · segmentos 124 a 135",
        "segmentRange": [
          124,
          136
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda relaciona una frase de Vera y una novela de Posadas con un vídeo posterior. Las coincidencias no permiten saber qué material conocía cada uno en esas fechas.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "idea-f98-huella",
    "title": "Una huella auténtica puede acompañar un relato falso",
    "statement": "Bleda sostiene que una ficha habría servido para simular una entrevista con Anglés. Aun si la huella fuera suya, faltaría demostrar que procedía del vaso descrito por el periódico.",
    "kind": "metodo",
    "domain": "Comunicación",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "00:18:39–00:19:46 · segmentos 136 a 145",
      "exactQuote": false
    },
    "inquiry": "¿Quién tomó la muestra y cómo se documentó su traslado?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:18:39–00:19:46 · segmentos 136 a 145",
        "segmentRange": [
          136,
          146
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda sostiene que una ficha habría servido para simular una entrevista con Anglés. Aun si la huella fuera suya, faltaría demostrar que procedía del vaso descrito por el periódico.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-noche",
    "title": "La segunda redacción",
    "statement": "Bleda diferencia el trabajo visible de centenares de empleados de las reuniones nocturnas donde, según él, se fijaba la línea del periódico.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "00:19:54–00:20:33 · segmentos 146 a 151",
      "exactQuote": false
    },
    "inquiry": "¿Qué decisiones editoriales puede relacionar con una reunión concreta?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:19:54–00:20:33 · segmentos 146 a 151",
        "segmentRange": [
          146,
          152
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda diferencia el trabajo visible de centenares de empleados de las reuniones nocturnas donde, según él, se fijaba la línea del periódico.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-eco",
    "title": "Dos cabeceras pueden depender de una sola fuente",
    "statement": "Según Bleda, el Ya daba cabida a una versión sobre los GAL y El País se hacía eco. Dos publicaciones encadenadas cuentan como una sola procedencia si la segunda no comprueba por su cuenta.",
    "kind": "metodo",
    "domain": "Comunicación",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "00:20:33–00:21:36 · segmentos 151 a 160",
      "exactQuote": false
    },
    "inquiry": "¿Qué elementos añadió la segunda redacción tras contrastar el material?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:20:33–00:21:36 · segmentos 151 a 160",
        "segmentRange": [
          151,
          161
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Según Bleda, el Ya daba cabida a una versión sobre los GAL y El País se hacía eco. Dos publicaciones encadenadas cuentan como una sola procedencia si la segunda no comprueba por su cuenta.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-rotulo",
    "title": "El orden de los rostros sugiere pertenencia",
    "statement": "Al recordar un vídeo en el que aparecía junto a responsables de Interior, Bleda describe cómo un montaje puede hacer pasar la proximidad de dos imágenes por pertenencia a un grupo.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "00:22:01–00:23:20 · segmentos 163 a 173",
      "exactQuote": false
    },
    "inquiry": "¿Qué prueba de relación queda al retirar los rótulos?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:22:01–00:23:20 · segmentos 163 a 173",
        "segmentRange": [
          163,
          174
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Al recordar un vídeo en el que aparecía junto a responsables de Interior, Bleda describe cómo un montaje puede hacer pasar la proximidad de dos imágenes por pertenencia a un grupo.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-archivo",
    "title": "El archivo permite volver a una declaración",
    "statement": "Bleda relata que una hemeroteca recuperó la intervención de un periodista cuando este negó haber dicho algo. Conservar la pieza entera permite evaluar el sentido de las palabras.",
    "kind": "metodo",
    "domain": "Comunicación",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "00:23:39–00:24:35 · segmentos 176 a 182",
      "exactQuote": false
    },
    "inquiry": "¿Puede comprobarse la frase junto con la pregunta que la precedió?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:23:39–00:24:35 · segmentos 176 a 182",
        "segmentRange": [
          176,
          183
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda relata que una hemeroteca recuperó la intervención de un periodista cuando este negó haber dicho algo. Conservar la pieza entera permite evaluar el sentido de las palabras.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-filtro",
    "title": "La agenda de quien filtra",
    "statement": "El caso Argentia sirve para distinguir la búsqueda propia de documentos de una entrega interesada. El informante puede escoger el momento, el destinatario y qué piezas quedan fuera.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "00:25:49–00:27:35 · segmentos 192 a 205",
      "exactQuote": false
    },
    "inquiry": "¿Qué parte de la investigación puede repetirse sin depender del filtrador?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:25:49–00:27:35 · segmentos 192 a 205",
        "segmentRange": [
          192,
          206
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El caso Argentia sirve para distinguir la búsqueda propia de documentos de una entrega interesada. El informante puede escoger el momento, el destinatario y qué piezas quedan fuera.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "00:27:43–00:28:11 · segmentos 206 a 209",
        "segmentRange": [
          206,
          210
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El caso Argentia sirve para distinguir la búsqueda propia de documentos de una entrega interesada. El informante puede escoger el momento, el destinatario y qué piezas quedan fuera.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-barra",
    "title": "La franqueza de una cena",
    "statement": "Bleda concede más valor a una confidencia informal que a las declaraciones de una reunión. La soltura al hablar no permite distinguir un recuerdo directo de un rumor repetido.",
    "kind": "metodo",
    "domain": "Comunicación",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "00:29:39–00:30:42 · segmentos 219 a 227",
      "exactQuote": false
    },
    "inquiry": "¿Quién estuvo presente en el hecho que se cuenta?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:29:39–00:30:42 · segmentos 219 a 227",
        "segmentRange": [
          219,
          228
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda concede más valor a una confidencia informal que a las declaraciones de una reunión. La soltura al hablar no permite distinguir un recuerdo directo de un rumor repetido.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "00:31:10–00:31:34 · segmentos 231 a 234",
        "segmentRange": [
          231,
          235
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda concede más valor a una confidencia informal que a las declaraciones de una reunión. La soltura al hablar no permite distinguir un recuerdo directo de un rumor repetido.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-pacto",
    "title": "Una transición política leída como pacto",
    "statement": "El invitado interpreta la sucesión de González por Aznar y los indultos como indicios de un pacto. Reconoce que no puede mostrar el acuerdo. Los decretos acreditan las medidas de gracia.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "00:30:55–00:32:13 · segmentos 229 a 239",
      "exactQuote": false
    },
    "inquiry": "¿Qué documento vincularía los indultos con un compromiso anterior?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:30:55–00:32:13 · segmentos 229 a 239",
        "segmentRange": [
          229,
          240
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El invitado interpreta la sucesión de González por Aznar y los indultos como indicios de un pacto. Reconoce que no puede mostrar el acuerdo. Los decretos acreditan las medidas de gracia.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "00:34:02–00:35:51 · segmentos 253 a 266",
        "segmentRange": [
          253,
          267
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El invitado interpreta la sucesión de González por Aznar y los indultos como indicios de un pacto. Reconoce que no puede mostrar el acuerdo. Los decretos acreditan las medidas de gracia.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ],
    "documentaryReferences": [
      {
        "label": "BOE · Real Decreto 2846/1998, indulto a Vera",
        "url": "https://www.boe.es/diario_boe/txt.php?id=BOE-A-1999-1553"
      }
    ]
  },
  {
    "id": "idea-f98-borroso",
    "title": "No publicar cuando falla la identificación",
    "statement": "Bleda recuerda que se negó a difundir otra cinta porque la imagen era tan mala que no podía reconocer con seguridad a la persona que aparecía.",
    "kind": "metodo",
    "domain": "Comunicación",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "00:39:07–00:40:22 · segmentos 291 a 301",
      "exactQuote": false
    },
    "inquiry": "¿Qué rasgos habrían permitido identificar a la persona sin sugerir primero su nombre?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:39:07–00:40:22 · segmentos 291 a 301",
        "segmentRange": [
          291,
          302
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda recuerda que se negó a difundir otra cinta porque la imagen era tan mala que no podía reconocer con seguridad a la persona que aparecía.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-silencio",
    "title": "La reacción de otros medios como pista",
    "statement": "Bleda interpreta preguntas y silencios de otros periodistas como señales de que sabían más de lo publicado. Esa reacción también puede responder a curiosidad o cautela.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "00:40:30–00:42:15 · segmentos 302 a 317",
      "exactQuote": false
    },
    "inquiry": "¿Se conserva una declaración directa de los periodistas a los que se refiere?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:40:30–00:42:15 · segmentos 302 a 317",
        "segmentRange": [
          302,
          318
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda interpreta preguntas y silencios de otros periodistas como señales de que sabían más de lo publicado. Esa reacción también puede responder a curiosidad o cautela.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-prueba",
    "title": "Del trato personal a la intervención concreta",
    "statement": "El entrevistado admite que la presencia de un magistrado en encuentros sociales no le permite afirmar qué hizo después. Una promesa atribuida a terceros deja abierta su ejecución.",
    "kind": "metodo",
    "domain": "Comunicación",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "00:43:01–00:44:08 · segmentos 323 a 331",
      "exactQuote": false
    },
    "inquiry": "¿Existe registro de la gestión y de su efecto judicial?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:43:01–00:44:08 · segmentos 323 a 331",
        "segmentRange": [
          323,
          332
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El entrevistado admite que la presencia de un magistrado en encuentros sociales no le permite afirmar qué hizo después. Una promesa atribuida a terceros deja abierta su ejecución.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-duelo",
    "title": "Una explicación posible sigue siendo una hipótesis",
    "statement": "Bleda ensaya versiones sobre el fallecimiento de Érika Ortiz y termina calificando de hipotética la intervención que plantea. Los datos íntimos atribuidos a terceros no permiten resolver la causa.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "00:45:14–00:46:35 · segmentos 339 a 350",
      "exactQuote": false
    },
    "inquiry": "¿Qué dato independiente permitiría discriminar entre sus versiones?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:45:14–00:46:35 · segmentos 339 a 350",
        "segmentRange": [
          339,
          351
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda ensaya versiones sobre el fallecimiento de Érika Ortiz y termina calificando de hipotética la intervención que plantea. Los datos íntimos atribuidos a terceros no permiten resolver la causa.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "00:51:11–00:52:36 · segmentos 385 a 395",
        "segmentRange": [
          385,
          396
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda ensaya versiones sobre el fallecimiento de Érika Ortiz y termina calificando de hipotética la intervención que plantea. Los datos íntimos atribuidos a terceros no permiten resolver la causa.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-mandato",
    "title": "La inteligencia también opera dentro del país",
    "statement": "El invitado presenta la información exterior como misión central del CNI. La ley española le permite actuar dentro o fuera del territorio nacional y fija funciones específicas.",
    "kind": "objecion",
    "domain": "Comunicación",
    "status": "marco_analitico",
    "origin": "contraste_editorial",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "00:52:44–00:53:21 · segmentos 396 a 401",
      "exactQuote": false
    },
    "inquiry": "¿Qué habilitación concreta correspondería a cada intervención discutida?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:52:44–00:53:21 · segmentos 396 a 401",
        "segmentRange": [
          396,
          402
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El invitado presenta la información exterior como misión central del CNI. La ley española le permite actuar dentro o fuera del territorio nacional y fija funciones específicas.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ],
    "documentaryReferences": [
      {
        "label": "BOE · Ley 11/2002, artículo 4.a",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2002-8628#a4"
      }
    ]
  },
  {
    "id": "idea-f98-cargo",
    "title": "El destino posterior se interpreta como premio",
    "statement": "El invitado usa embajadas y nombramientos posteriores para cuestionar la rendición de cuentas. La trayectoria por sí sola no acredita un favor o un intercambio.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "00:53:30–00:54:54 · segmentos 402 a 412",
      "exactQuote": false
    },
    "inquiry": "¿Qué decisión y qué criterios constan en el expediente del nombramiento?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:53:30–00:54:54 · segmentos 402 a 412",
        "segmentRange": [
          402,
          413
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El invitado usa embajadas y nombramientos posteriores para cuestionar la rendición de cuentas. La trayectoria por sí sola no acredita un favor o un intercambio.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "00:55:13–00:56:01 · segmentos 414 a 420",
        "segmentRange": [
          414,
          421
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El invitado usa embajadas y nombramientos posteriores para cuestionar la rendición de cuentas. La trayectoria por sí sola no acredita un favor o un intercambio.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-crisis",
    "title": "Cómo una represalia cambia el riesgo civil",
    "statement": "En la secuencia de Bleda, al ataque sobre la base francesa siguieron la destrucción de aviones marfileños y amenazas en la calle. Él dice que anticipó el riesgo y dio la alerta.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "00:59:38–01:01:35 · segmentos 447 a 461",
      "exactQuote": false
    },
    "inquiry": "¿Qué parte de la secuencia observó Bleda y cuál reconstruyó después?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:59:38–01:01:35 · segmentos 447 a 461",
        "segmentRange": [
          447,
          462
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En la secuencia de Bleda, al ataque sobre la base francesa siguieron la destrucción de aviones marfileños y amenazas en la calle. Él dice que anticipó el riesgo y dio la alerta.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "01:01:45–01:03:48 · segmentos 462 a 478",
        "segmentRange": [
          462,
          479
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En la secuencia de Bleda, al ataque sobre la base francesa siguieron la destrucción de aviones marfileños y amenazas en la calle. Él dice que anticipó el riesgo y dio la alerta.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Naciones Unidas · S/2004/962, ataque en Bouaké",
        "url": "https://digitallibrary.un.org/record/537132/files/S_2004_962-EN.pdf#page=4"
      }
    ]
  },
  {
    "id": "idea-f98-vieira",
    "title": "Un testimonio cercano también puede fallar",
    "statement": "El informe de la ONU fecha la muerte de Vieira horas después de la de Tagme e indica que la esposa del presidente salió ilesa. Ese detalle contradice de forma directa la narración de Bleda.",
    "kind": "objecion",
    "domain": "Comunicación",
    "status": "marco_analitico",
    "origin": "contraste_editorial",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "01:04:33–01:05:34 · segmentos 484 a 491",
      "exactQuote": false
    },
    "inquiry": "¿Qué fuente independiente sostiene el móvil que atribuye al ataque?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:04:33–01:05:34 · segmentos 484 a 491",
        "segmentRange": [
          484,
          492
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El informe de la ONU fecha la muerte de Vieira horas después de la de Tagme e indica que la esposa del presidente salió ilesa. Ese detalle contradice de forma directa la narración de Bleda.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Naciones Unidas · S/2009/169, apartados 4 y 5",
        "url": "https://digitallibrary.un.org/record/650842/files/S_2009_169-EN.pdf#page=1"
      }
    ]
  },
  {
    "id": "idea-f98-autor",
    "title": "Detectar el espionaje y atribuirlo exigen pruebas distintas",
    "statement": "El Gobierno comunicó intrusiones en teléfonos oficiales. La pregunta de Baños y las conjeturas del invitado sobre Marruecos no identifican al operador de Pegasus.",
    "kind": "objecion",
    "domain": "Comunicación",
    "status": "marco_analitico",
    "origin": "contraste_editorial",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "01:06:41–01:07:37 · segmentos 500 a 507",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencia vincularía la infección a un responsable concreto?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:06:41–01:07:37 · segmentos 500 a 507",
        "segmentRange": [
          500,
          508
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El Gobierno comunicó intrusiones en teléfonos oficiales. La pregunta de Baños y las conjeturas del invitado sobre Marruecos no identifican al operador de Pegasus.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ],
    "documentaryReferences": [
      {
        "label": "La Moncloa · Comparecencia del 10 de mayo de 2022",
        "url": "https://www.lamoncloa.gob.es/consejodeministros/ruedas/Documents/2022/Consejo%202022.05.10.pdf#page=4"
      }
    ]
  },
  {
    "id": "idea-f98-tenis",
    "title": "Comprobar el lugar y la fecha de una noticia",
    "statement": "Bleda afirma que estaba junto a Obiang cuando leyó que el presidente se hallaba hospitalizado en otro país. Fechar el ejemplar y el partido permitiría confrontar las dos versiones.",
    "kind": "metodo",
    "domain": "Comunicación",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "01:09:23–01:09:57 · segmentos 521 a 526",
      "exactQuote": false
    },
    "inquiry": "¿Coincidían la fecha de edición, la llegada del periódico y la de la hospitalización?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:09:23–01:09:57 · segmentos 521 a 526",
        "segmentRange": [
          521,
          527
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda afirma que estaba junto a Obiang cuando leyó que el presidente se hallaba hospitalizado en otro país. Fechar el ejemplar y el partido permitiría confrontar las dos versiones.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-trafico",
    "title": "Conocer la ruta puede resultar insuficiente",
    "statement": "El invitado describe la presión sobre policías, la retirada de medios y la capacidad del dinero ilegal para comprar colaboración. La llamada que relata es un testimonio personal, sin identificación independiente del interlocutor.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "01:12:21–01:13:13 · segmentos 543 a 550",
      "exactQuote": false
    },
    "inquiry": "¿Qué intervención quedó sin recursos y qué consta sobre quién decidió retirarlos?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:12:21–01:13:13 · segmentos 543 a 550",
        "segmentRange": [
          543,
          551
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El invitado describe la presión sobre policías, la retirada de medios y la capacidad del dinero ilegal para comprar colaboración. La llamada que relata es un testimonio personal, sin identificación independiente del interlocutor.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "01:13:59–01:15:19 · segmentos 556 a 566",
        "segmentRange": [
          556,
          567
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El invitado describe la presión sobre policías, la retirada de medios y la capacidad del dinero ilegal para comprar colaboración. La llamada que relata es un testimonio personal, sin identificación independiente del interlocutor.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "01:15:23–01:17:06 · segmentos 567 a 580",
        "segmentRange": [
          567,
          581
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El invitado describe la presión sobre policías, la retirada de medios y la capacidad del dinero ilegal para comprar colaboración. La llamada que relata es un testimonio personal, sin identificación independiente del interlocutor.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-apellidos",
    "title": "Compartir apellido no prueba una red",
    "statement": "La anécdota del hotel enlaza invitados, apellidos y alusiones a cárteles. Sin identificación de las personas o documentos de la reunión, esa cadena no acredita una colaboración.",
    "kind": "objecion",
    "domain": "Comunicación",
    "status": "marco_analitico",
    "origin": "contraste_editorial",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "01:18:45–01:19:42 · segmentos 592 a 599",
      "exactQuote": false
    },
    "inquiry": "¿Hay constancia de asistencia y una relación distinta de la coincidencia del apellido?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:18:45–01:19:42 · segmentos 592 a 599",
        "segmentRange": [
          592,
          600
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La anécdota del hotel enlaza invitados, apellidos y alusiones a cárteles. Sin identificación de las personas o documentos de la reunión, esa cadena no acredita una colaboración.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "idea-f98-tagle",
    "title": "El salto entre un crimen y el motivo que se le atribuye",
    "statement": "Bleda relaciona el asesinato de la fiscal con negociaciones y un mensaje en una sopa de letras. La Fiscalía acredita el atentado, pero esa interpretación exige demostrar autor, fecha y destinatario del presunto mensaje.",
    "kind": "objecion",
    "domain": "Comunicación",
    "status": "marco_analitico",
    "origin": "contraste_editorial",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "01:20:37–01:22:03 · segmentos 606 a 616",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencia uniría esa publicación a la planificación del ataque?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:20:37–01:22:03 · segmentos 606 a 616",
        "segmentRange": [
          606,
          617
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda relaciona el asesinato de la fiscal con negociaciones y un mensaje en una sopa de letras. La Fiscalía acredita el atentado, pero esa interpretación exige demostrar autor, fecha y destinatario del presunto mensaje.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Fiscalía General del Estado · Homenaje a las víctimas del terrorismo",
        "url": "https://www.fiscal.es/documents/13333297/13855533/2017-NOTICIAS-FGE.pdf/a6f7cb15-3b3e-11e8-dcc5-3fc5117a0b8e?download=true&t=1762781358509&version=1.0#page=85"
      }
    ]
  },
  {
    "id": "idea-f98-encargo",
    "title": "La oferta de un diario contra la oposición",
    "statement": "Bleda afirma que desde Miraflores le ofrecieron abrir un medio dedicado a desacreditar adversarios. Distingue la propuesta que dice haber recibido de sus conjeturas sobre cómo se financiaba a terceros.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "01:23:49–01:25:19 · segmentos 629 a 640",
      "exactQuote": false
    },
    "inquiry": "¿Qué documento concreta el encargo y quién habría financiado la publicación?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:23:49–01:25:19 · segmentos 629 a 640",
        "segmentRange": [
          629,
          641
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda afirma que desde Miraflores le ofrecieron abrir un medio dedicado a desacreditar adversarios. Distingue la propuesta que dice haber recibido de sus conjeturas sobre cómo se financiaba a terceros.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-farol",
    "title": "La eficacia de una cinta que aún no tenía",
    "statement": "Bleda cuenta que aceptó guardar un vídeo que todavía no había recibido. Quien daba por hecho que ya disponía de él, según su versión, pidió que evitara publicarlo.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "01:29:50–01:31:29 · segmentos 674 a 686",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo recibió realmente la grabación y quién creía que la tenía antes?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:29:50–01:31:29 · segmentos 674 a 686",
        "segmentRange": [
          674,
          687
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda cuenta que aceptó guardar un vídeo que todavía no había recibido. Quien daba por hecho que ya disponía de él, según su versión, pidió que evitara publicarlo.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "01:31:55–01:33:12 · segmentos 690 a 699",
        "segmentRange": [
          690,
          700
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda cuenta que aceptó guardar un vídeo que todavía no había recibido. Quien daba por hecho que ya disponía de él, según su versión, pidió que evitara publicarlo.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-control",
    "title": "Un secreto como mecanismo de dependencia",
    "statement": "Los interlocutores plantean que conocer una vulnerabilidad puede convertirla en instrumento de presión al elegir a alguien para un puesto. Es una hipótesis general sobre incentivos.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "01:33:35–01:34:42 · segmentos 702 a 711",
      "exactQuote": false
    },
    "inquiry": "¿Puede identificarse un nombramiento afectado por una amenaza concreta?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:33:35–01:34:42 · segmentos 702 a 711",
        "segmentRange": [
          702,
          712
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los interlocutores plantean que conocer una vulnerabilidad puede convertirla en instrumento de presión al elegir a alguien para un puesto. Es una hipótesis general sobre incentivos.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-sumario",
    "title": "Una dirección de red no identifica por sí sola al usuario",
    "statement": "El invitado mezcla resultados de rastreo, archivos que dice que se buscaron y dificultades de acceso a un sumario. Ninguna de esas referencias por separado prueba una conducta personal.",
    "kind": "objecion",
    "domain": "Comunicación",
    "status": "marco_analitico",
    "origin": "contraste_editorial",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "01:34:42–01:35:57 · segmentos 711 a 720",
      "exactQuote": false
    },
    "inquiry": "¿Qué quedó acreditado mediante peritaje, con qué fecha y en qué dispositivo?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:34:42–01:35:57 · segmentos 711 a 720",
        "segmentRange": [
          711,
          721
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El invitado mezcla resultados de rastreo, archivos que dice que se buscaron y dificultades de acceso a un sumario. Ninguna de esas referencias por separado prueba una conducta personal.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      },
      {
        "sourceId": "F98",
        "anchor": "01:36:36–01:37:53 · segmentos 725 a 735",
        "segmentRange": [
          725,
          736
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El invitado mezcla resultados de rastreo, archivos que dice que se buscaron y dificultades de acceso a un sumario. Ninguna de esas referencias por separado prueba una conducta personal.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "idea-f98-dilema",
    "title": "Una pregunta que presupone la respuesta",
    "statement": "Al preguntar a una fuente si organizó algo el padre o el hijo, Bleda da por sentado que ocurrió y que uno de los dos intervino. Elegir entre ambos no demuestra esas premisas.",
    "kind": "objecion",
    "domain": "Comunicación",
    "status": "marco_analitico",
    "origin": "contraste_editorial",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "01:40:15–01:40:58 · segmentos 752 a 758",
      "exactQuote": false
    },
    "inquiry": "¿Cómo habría respondido la fuente a una pregunta abierta?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:40:15–01:40:58 · segmentos 752 a 758",
        "segmentRange": [
          752,
          759
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Al preguntar a una fuente si organizó algo el padre o el hijo, Bleda da por sentado que ocurrió y que uno de los dos intervino. Elegir entre ambos no demuestra esas premisas.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      },
      {
        "sourceId": "F98",
        "anchor": "01:42:10–01:42:44 · segmentos 767 a 771",
        "segmentRange": [
          767,
          772
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Al preguntar a una fuente si organizó algo el padre o el hijo, Bleda da por sentado que ocurrió y que uno de los dos intervino. Elegir entre ambos no demuestra esas premisas.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "idea-f98-corte",
    "title": "Un rótulo que cambia de referente",
    "statement": "En el documental sobre Biondo, Bleda advierte que un texto continúa sobre imágenes de los reyes grabadas dos años después. La yuxtaposición puede sugerir un vínculo sin probarlo.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "01:44:58–01:46:29 · segmentos 788 a 800",
      "exactQuote": false
    },
    "inquiry": "¿Qué fechas corresponden al testimonio, al plano de archivo y al montaje final?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:44:58–01:46:29 · segmentos 788 a 800",
        "segmentRange": [
          788,
          801
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En el documental sobre Biondo, Bleda advierte que un texto continúa sobre imágenes de los reyes grabadas dos años después. La yuxtaposición puede sugerir un vínculo sin probarlo.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-edicion",
    "title": "Tres horas grabadas y diez segundos emitidos",
    "statement": "Según Bleda, una entrevistada se quejó de que apenas se utilizó su intervención. Para saber si cambió el sentido habría que comparar lo emitido con la respuesta completa.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "01:46:40–01:48:24 · segmentos 802 a 815",
      "exactQuote": false
    },
    "inquiry": "¿Se suprimió una matización que alteraría la conclusión?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:46:40–01:48:24 · segmentos 802 a 815",
        "segmentRange": [
          802,
          816
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Según Bleda, una entrevistada se quejó de que apenas se utilizó su intervención. Para saber si cambió el sentido habría que comparar lo emitido con la respuesta completa.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-borrado",
    "title": "Un volumen de datos no revela su contenido",
    "statement": "El entrevistado cita una cifra de gigabytes supuestamente borrados. La cantidad no identifica los archivos, al autor ni su relación con la muerte de Biondo. Bleda también acota lo que atribuye a la viuda.",
    "kind": "objecion",
    "domain": "Comunicación",
    "status": "marco_analitico",
    "origin": "contraste_editorial",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "01:51:16–01:52:42 · segmentos 837 a 848",
      "exactQuote": false
    },
    "inquiry": "¿Se dispone de un inventario recuperado y una pericia sobre el origen de la operación?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:51:16–01:52:42 · segmentos 837 a 848",
        "segmentRange": [
          837,
          849
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El entrevistado cita una cifra de gigabytes supuestamente borrados. La cantidad no identifica los archivos, al autor ni su relación con la muerte de Biondo. Bleda también acota lo que atribuye a la viuda.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      },
      {
        "sourceId": "F98",
        "anchor": "01:53:09–01:54:10 · segmentos 852 a 859",
        "segmentRange": [
          852,
          860
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El entrevistado cita una cifra de gigabytes supuestamente borrados. La cantidad no identifica los archivos, al autor ni su relación con la muerte de Biondo. Bleda también acota lo que atribuye a la viuda.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "idea-f98-publicidad",
    "title": "Presionar a un medio desde sus ingresos",
    "statement": "Bleda sostiene que retirar publicidad y suscripciones institucionales debilitó a El Alcázar. Añade el papel de emisarios cercanos para intentar moderar la crítica.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "01:58:24–01:59:25 · segmentos 892 a 900",
      "exactQuote": false
    },
    "inquiry": "¿Qué parte de la facturación procedía de esos contratos y cuándo se cancelaron?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:58:24–01:59:25 · segmentos 892 a 900",
        "segmentRange": [
          892,
          901
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda sostiene que retirar publicidad y suscripciones institucionales debilitó a El Alcázar. Añade el papel de emisarios cercanos para intentar moderar la crítica.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "01:59:34–02:00:38 · segmentos 901 a 908",
        "segmentRange": [
          901,
          909
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda sostiene que retirar publicidad y suscripciones institucionales debilitó a El Alcázar. Añade el papel de emisarios cercanos para intentar moderar la crítica.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-cadena",
    "title": "Distinguir la fuente del testigo",
    "statement": "Bleda admite que carece de pruebas sobre la paternidad que sugiere en el caso Mozarowsky. La noticia de otra supuesta reunión pasa por Conesa e Izquierdo antes de llegar al invitado.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "02:06:07–02:06:57 · segmentos 949 a 955",
      "exactQuote": false
    },
    "inquiry": "¿Qué afirmación procede de un asistente identificable y cuál se añadió al transmitirla?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "02:06:07–02:06:57 · segmentos 949 a 955",
        "segmentRange": [
          949,
          956
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda admite que carece de pruebas sobre la paternidad que sugiere en el caso Mozarowsky. La noticia de otra supuesta reunión pasa por Conesa e Izquierdo antes de llegar al invitado.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "02:09:56–02:10:47 · segmentos 976 a 982",
        "segmentRange": [
          976,
          983
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda admite que carece de pruebas sobre la paternidad que sugiere en el caso Mozarowsky. La noticia de otra supuesta reunión pasa por Conesa e Izquierdo antes de llegar al invitado.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "02:11:25–02:12:36 · segmentos 987 a 996",
        "segmentRange": [
          987,
          997
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda admite que carece de pruebas sobre la paternidad que sugiere en el caso Mozarowsky. La noticia de otra supuesta reunión pasa por Conesa e Izquierdo antes de llegar al invitado.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-cercania",
    "title": "Dos muertes próximas no establecen una orden",
    "statement": "El invitado vincula la muerte de la actriz con atentados posteriores. La cronología documenta cuándo murió Herguedas. Falta acreditar que alguien comunicara un objetivo con el motivo descrito.",
    "kind": "objecion",
    "domain": "Comunicación",
    "status": "marco_analitico",
    "origin": "contraste_editorial",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "02:15:47–02:17:23 · segmentos 1022 a 1035",
      "exactQuote": false
    },
    "inquiry": "¿Qué documento o testimonio directo permitiría reconstruir esa orden?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "02:15:47–02:17:23 · segmentos 1022 a 1035",
        "segmentRange": [
          1022,
          1036
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El invitado vincula la muerte de la actriz con atentados posteriores. La cronología documenta cuándo murió Herguedas. Falta acreditar que alguien comunicara un objetivo con el motivo descrito.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      },
      {
        "sourceId": "F98",
        "anchor": "02:17:32–02:18:13 · segmentos 1036 a 1042",
        "segmentRange": [
          1036,
          1043
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El invitado vincula la muerte de la actriz con atentados posteriores. La cronología documenta cuándo murió Herguedas. Falta acreditar que alguien comunicara un objetivo con el motivo descrito.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Centro Memorial de las Víctimas del Terrorismo · Cronología del GRAPO",
        "url": "https://www.memorialvt.com/wp-content/uploads/2025/10/Cat%C3%A1logo_digital_grapo_b.pdf#page=34"
      }
    ]
  },
  {
    "id": "idea-f98-audios",
    "title": "El archivo del comisario selecciona lo que se conoce",
    "statement": "Bleda valora que las grabaciones de Villarejo permitan escuchar conversaciones antes inaccesibles. El conocimiento obtenido depende también de qué se grabó, qué se retuvo y qué se hizo público.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "02:20:32–02:22:09 · segmentos 1059 a 1071",
      "exactQuote": false
    },
    "inquiry": "¿Qué parte de la conversación queda fuera de cada fragmento?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "02:20:32–02:22:09 · segmentos 1059 a 1071",
        "segmentRange": [
          1059,
          1072
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda valora que las grabaciones de Villarejo permitan escuchar conversaciones antes inaccesibles. El conocimiento obtenido depende también de qué se grabó, qué se retuvo y qué se hizo público.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-viral",
    "title": "La difusión puede ser más rápida que la autenticación",
    "statement": "Baños plantea que una imagen comprometedora se propaga antes de que su protagonista pueda defenderse. Ambos relacionan esa desventaja con la capacidad de alterar imágenes mediante inteligencia artificial.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "02:22:53–02:24:45 · segmentos 1077 a 1090",
      "exactQuote": false
    },
    "inquiry": "¿Quién conserva el archivo original y su secuencia de creación?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "02:22:53–02:24:45 · segmentos 1077 a 1090",
        "segmentRange": [
          1077,
          1091
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Baños plantea que una imagen comprometedora se propaga antes de que su protagonista pueda defenderse. Ambos relacionan esa desventaja con la capacidad de alterar imágenes mediante inteligencia artificial.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-proceso",
    "title": "El coste de defenderse y el fondo de la denuncia",
    "statement": "El invitado relaciona los años de instrucción con el coste personal de litigar. En el caso Presencia distingue el trato procesal recibido de la verdad de cada denuncia.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "02:25:08–02:27:02 · segmentos 1094 a 1109",
      "exactQuote": false
    },
    "inquiry": "¿Qué resoluciones afectan a la situación del denunciante y cuáles examinan lo denunciado?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "02:25:08–02:27:02 · segmentos 1094 a 1109",
        "segmentRange": [
          1094,
          1110
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El invitado relaciona los años de instrucción con el coste personal de litigar. En el caso Presencia distingue el trato procesal recibido de la verdad de cada denuncia.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "02:28:47–02:30:57 · segmentos 1121 a 1136",
        "segmentRange": [
          1121,
          1137
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El invitado relaciona los años de instrucción con el coste personal de litigar. En el caso Presencia distingue el trato procesal recibido de la verdad de cada denuncia.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-montones",
    "title": "El tamaño de un expediente no mide su fiabilidad",
    "statement": "Bleda dice que acepta unas sospechas de los Royuela y descarta otras. La cantidad de papeles no sustituye la comprobación específica de cada caso.",
    "kind": "metodo",
    "domain": "Comunicación",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "02:31:30–02:32:23 · segmentos 1140 a 1147",
      "exactQuote": false
    },
    "inquiry": "¿Qué documento original y qué testigo independiente sostienen cada acusación?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "02:31:30–02:32:23 · segmentos 1140 a 1147",
        "segmentRange": [
          1140,
          1148
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda dice que acepta unas sospechas de los Royuela y descarta otras. La cantidad de papeles no sustituye la comprobación específica de cada caso.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "02:34:03–02:35:02 · segmentos 1159 a 1166",
        "segmentRange": [
          1159,
          1167
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda dice que acepta unas sospechas de los Royuela y descarta otras. La cantidad de papeles no sustituye la comprobación específica de cada caso.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-gal",
    "title": "Los límites de la lucha contra ETA",
    "statement": "Bleda defiende una reacción contundente y llega a proponer una unidad con licencia para matar. Al mismo tiempo reprocha a los GAL el daño a inocentes y el uso de recursos reservados.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "02:36:21–02:38:50 · segmentos 1177 a 1195",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se evitarían errores de identificación y abusos en la propuesta que formula?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "02:36:21–02:38:50 · segmentos 1177 a 1195",
        "segmentRange": [
          1177,
          1196
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda defiende una reacción contundente y llega a proponer una unidad con licencia para matar. Al mismo tiempo reprocha a los GAL el daño a inocentes y el uso de recursos reservados.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "02:40:13–02:41:04 · segmentos 1206 a 1213",
        "segmentRange": [
          1206,
          1214
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda defiende una reacción contundente y llega a proponer una unidad con licencia para matar. Al mismo tiempo reprocha a los GAL el daño a inocentes y el uso de recursos reservados.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-dinero",
    "title": "Seguir los pagos hasta quien dio la orden",
    "statement": "Bleda considera insuficiente estudiar a los ejecutores y pide examinar el destino del dinero reservado. Su denuncia de beneficios privados necesita justificantes y atribuciones individualizadas.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "02:38:32–02:40:25 · segmentos 1193 a 1208",
      "exactQuote": false
    },
    "inquiry": "¿Qué persona autorizó cada gasto y quién recibió el dinero?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "02:38:32–02:40:25 · segmentos 1193 a 1208",
        "segmentRange": [
          1193,
          1209
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda considera insuficiente estudiar a los ejecutores y pide examinar el destino del dinero reservado. Su denuncia de beneficios privados necesita justificantes y atribuciones individualizadas.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-salario",
    "title": "La precariedad reduce el margen para decir que no",
    "statement": "Los interlocutores relacionan bajos salarios y dependencia de quienes pagan las noticias con la dificultad de rechazar presiones editoriales.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "02:41:17–02:43:10 · segmentos 1215 a 1229",
      "exactQuote": false
    },
    "inquiry": "¿Cómo financia el medio el tiempo necesario para verificar una noticia?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "02:41:17–02:43:10 · segmentos 1215 a 1229",
        "segmentRange": [
          1215,
          1230
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los interlocutores relacionan bajos salarios y dependencia de quienes pagan las noticias con la dificultad de rechazar presiones editoriales.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "idea-f98-cinta",
    "title": "Ver una cinta y quedarse con una copia",
    "statement": "En la versión final de Bleda, una cadena pagó por ver el vídeo y conservó una copia. También propone una causa para la salida de Pepe Navarro y admite que el propio presentador discrepa.",
    "kind": "tesis",
    "domain": "Comunicación",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F98",
      "title": "Desvelando los secretos más inconfesables",
      "author": "Javier Bleda",
      "location": "02:47:02–02:48:26 · segmentos 1259 a 1270",
      "exactQuote": false
    },
    "inquiry": "¿Qué permitía el acuerdo de visionado y qué dijo cada parte de la posterior cancelación?",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "02:47:02–02:48:26 · segmentos 1259 a 1270",
        "segmentRange": [
          1259,
          1271
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En la versión final de Bleda, una cadena pagó por ver el vídeo y conservó una copia. También propone una causa para la salida de Pepe Navarro y admite que el propio presentador discrepa.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  }
];
const edges = [
  {
    "id": "r-f98-querella-proceso",
    "from": "idea-f98-querella",
    "to": "idea-f98-proceso",
    "kind": "relaciona",
    "note": "Una defensa puede consumir años y recursos aunque el desenlace sea favorable.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:03:54–00:04:46 · segmentos 21 a 28",
        "segmentRange": [
          21,
          29
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una defensa puede consumir años y recursos aunque el desenlace sea favorable.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "02:25:08–02:27:02 · segmentos 1094 a 1109",
        "segmentRange": [
          1094,
          1110
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una defensa puede consumir años y recursos aunque el desenlace sea favorable.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-proceso-montones",
    "from": "idea-f98-proceso",
    "to": "idea-f98-montones",
    "kind": "relaciona",
    "note": "El resultado procesal del denunciante no resuelve el valor de cada documento.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "02:25:08–02:27:02 · segmentos 1094 a 1109",
        "segmentRange": [
          1094,
          1110
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El resultado procesal del denunciante no resuelve el valor de cada documento.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "02:31:30–02:32:23 · segmentos 1140 a 1147",
        "segmentRange": [
          1140,
          1148
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El resultado procesal del denunciante no resuelve el valor de cada documento.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-grabar-cinta",
    "from": "idea-f98-grabar",
    "to": "idea-f98-cinta",
    "kind": "ejemplo",
    "note": "La negociación por el visionado es un eslabón distinto de la publicación.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:15:15–00:16:37 · segmentos 108 a 119",
        "segmentRange": [
          108,
          120
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La negociación por el visionado es un eslabón distinto de la publicación.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "02:47:02–02:48:26 · segmentos 1259 a 1270",
        "segmentRange": [
          1259,
          1271
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La negociación por el visionado es un eslabón distinto de la publicación.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-espera-farol",
    "from": "idea-f98-espera",
    "to": "idea-f98-farol",
    "kind": "relaciona",
    "note": "La posibilidad de publicar da poder tanto a quien guarda un vídeo como a quien se supone que lo tiene.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:14:30–00:15:13 · segmentos 101 a 107",
        "segmentRange": [
          101,
          108
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La posibilidad de publicar da poder tanto a quien guarda un vídeo como a quien se supone que lo tiene.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "01:29:50–01:31:29 · segmentos 674 a 686",
        "segmentRange": [
          674,
          687
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La posibilidad de publicar da poder tanto a quien guarda un vídeo como a quien se supone que lo tiene.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-secuencia-espera",
    "from": "idea-f98-secuencia",
    "to": "idea-f98-espera",
    "kind": "relaciona",
    "note": "Un comentario anterior a la difusión puede indicar conocimiento previo o simple coincidencia.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:17:07–00:18:32 · segmentos 124 a 135",
        "segmentRange": [
          124,
          136
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Un comentario anterior a la difusión puede indicar conocimiento previo o simple coincidencia.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      },
      {
        "sourceId": "F98",
        "anchor": "00:14:30–00:15:13 · segmentos 101 a 107",
        "segmentRange": [
          101,
          108
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Un comentario anterior a la difusión puede indicar conocimiento previo o simple coincidencia.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-huella-sumario",
    "from": "idea-f98-huella",
    "to": "idea-f98-sumario",
    "kind": "relaciona",
    "note": "Una huella y una dirección de red requieren identificar cómo se obtuvo el dato y qué acción demuestra.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:18:39–00:19:46 · segmentos 136 a 145",
        "segmentRange": [
          136,
          146
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una huella y una dirección de red requieren identificar cómo se obtuvo el dato y qué acción demuestra.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "01:34:42–01:35:57 · segmentos 711 a 720",
        "segmentRange": [
          711,
          721
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una huella y una dirección de red requieren identificar cómo se obtuvo el dato y qué acción demuestra.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "r-f98-noche-eco",
    "from": "idea-f98-noche",
    "to": "idea-f98-eco",
    "kind": "relaciona",
    "note": "El control sobre la primera redacción podría condicionar también lo que reproducen otras.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:19:54–00:20:33 · segmentos 146 a 151",
        "segmentRange": [
          146,
          152
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El control sobre la primera redacción podría condicionar también lo que reproducen otras.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "00:20:33–00:21:36 · segmentos 151 a 160",
        "segmentRange": [
          151,
          161
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El control sobre la primera redacción podría condicionar también lo que reproducen otras.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-rotulo-corte",
    "from": "idea-f98-rotulo",
    "to": "idea-f98-corte",
    "kind": "relaciona",
    "note": "Ambas secuencias permiten sugerir una relación a través de la proximidad de imágenes.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:22:01–00:23:20 · segmentos 163 a 173",
        "segmentRange": [
          163,
          174
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ambas secuencias permiten sugerir una relación a través de la proximidad de imágenes.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "01:44:58–01:46:29 · segmentos 788 a 800",
        "segmentRange": [
          788,
          801
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ambas secuencias permiten sugerir una relación a través de la proximidad de imágenes.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-archivo-secuencia",
    "from": "idea-f98-archivo",
    "to": "idea-f98-secuencia",
    "kind": "relaciona",
    "note": "La fecha del original permite comprobar si una declaración precedió a una publicación.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:23:39–00:24:35 · segmentos 176 a 182",
        "segmentRange": [
          176,
          183
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La fecha del original permite comprobar si una declaración precedió a una publicación.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "00:17:07–00:18:32 · segmentos 124 a 135",
        "segmentRange": [
          124,
          136
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La fecha del original permite comprobar si una declaración precedió a una publicación.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "r-f98-filtro-archivo",
    "from": "idea-f98-filtro",
    "to": "idea-f98-archivo",
    "kind": "relaciona",
    "note": "Consultar el archivo íntegro permite detectar qué omitió el informante.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:25:49–00:27:35 · segmentos 192 a 205",
        "segmentRange": [
          192,
          206
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Consultar el archivo íntegro permite detectar qué omitió el informante.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "00:23:39–00:24:35 · segmentos 176 a 182",
        "segmentRange": [
          176,
          183
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Consultar el archivo íntegro permite detectar qué omitió el informante.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-barra-pacto",
    "from": "idea-f98-barra",
    "to": "idea-f98-pacto",
    "kind": "relaciona",
    "note": "Las conversaciones informales explican la confianza que el invitado deposita en la versión del pacto.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:29:39–00:30:42 · segmentos 219 a 227",
        "segmentRange": [
          219,
          228
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las conversaciones informales explican la confianza que el invitado deposita en la versión del pacto.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "00:30:55–00:32:13 · segmentos 229 a 239",
        "segmentRange": [
          229,
          240
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las conversaciones informales explican la confianza que el invitado deposita en la versión del pacto.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-borroso-viral",
    "from": "idea-f98-borroso",
    "to": "idea-f98-viral",
    "kind": "relaciona",
    "note": "Las imágenes difíciles de identificar se vuelven más problemáticas cuanto más rápida es su difusión.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:39:07–00:40:22 · segmentos 291 a 301",
        "segmentRange": [
          291,
          302
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las imágenes difíciles de identificar se vuelven más problemáticas cuanto más rápida es su difusión.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "02:22:53–02:24:45 · segmentos 1077 a 1090",
        "segmentRange": [
          1077,
          1091
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las imágenes difíciles de identificar se vuelven más problemáticas cuanto más rápida es su difusión.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-silencio-farol",
    "from": "idea-f98-silencio",
    "to": "idea-f98-farol",
    "kind": "relaciona",
    "note": "La reacción de un tercero puede nacer de lo que cree que alguien posee.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:40:30–00:42:15 · segmentos 302 a 317",
        "segmentRange": [
          302,
          318
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La reacción de un tercero puede nacer de lo que cree que alguien posee.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "01:29:50–01:31:29 · segmentos 674 a 686",
        "segmentRange": [
          674,
          687
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La reacción de un tercero puede nacer de lo que cree que alguien posee.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-prueba-barra",
    "from": "idea-f98-prueba",
    "to": "idea-f98-barra",
    "kind": "relaciona",
    "note": "La familiaridad con una fuente permite hacer preguntas, pero la respuesta todavía exige corroboración.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:43:01–00:44:08 · segmentos 323 a 331",
        "segmentRange": [
          323,
          332
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La familiaridad con una fuente permite hacer preguntas, pero la respuesta todavía exige corroboración.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "00:29:39–00:30:42 · segmentos 219 a 227",
        "segmentRange": [
          219,
          228
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La familiaridad con una fuente permite hacer preguntas, pero la respuesta todavía exige corroboración.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-duelo-dilema",
    "from": "idea-f98-duelo",
    "to": "idea-f98-dilema",
    "kind": "relaciona",
    "note": "Considerar explicaciones alternativas evita dar por sentada la intervención de un tercero.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:45:14–00:46:35 · segmentos 339 a 350",
        "segmentRange": [
          339,
          351
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Considerar explicaciones alternativas evita dar por sentada la intervención de un tercero.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "01:40:15–01:40:58 · segmentos 752 a 758",
        "segmentRange": [
          752,
          759
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Considerar explicaciones alternativas evita dar por sentada la intervención de un tercero.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "r-f98-mandato-cargo",
    "from": "idea-f98-mandato",
    "to": "idea-f98-cargo",
    "kind": "relaciona",
    "note": "Conocer la competencia legal permite examinar por separado los criterios de nombramiento.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:52:44–00:53:21 · segmentos 396 a 401",
        "segmentRange": [
          396,
          402
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conocer la competencia legal permite examinar por separado los criterios de nombramiento.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      },
      {
        "sourceId": "F98",
        "anchor": "00:53:30–00:54:54 · segmentos 402 a 412",
        "segmentRange": [
          402,
          413
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conocer la competencia legal permite examinar por separado los criterios de nombramiento.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-crisis-vieira",
    "from": "idea-f98-crisis",
    "to": "idea-f98-vieira",
    "kind": "relaciona",
    "note": "La presencia del narrador en un país aporta perspectiva local y deja abierta la contrastación del resto del relato.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "00:59:38–01:01:35 · segmentos 447 a 461",
        "segmentRange": [
          447,
          462
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La presencia del narrador en un país aporta perspectiva local y deja abierta la contrastación del resto del relato.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "01:04:33–01:05:34 · segmentos 484 a 491",
        "segmentRange": [
          484,
          492
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La presencia del narrador en un país aporta perspectiva local y deja abierta la contrastación del resto del relato.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "r-f98-autor-sumario",
    "from": "idea-f98-autor",
    "to": "idea-f98-sumario",
    "kind": "relaciona",
    "note": "Encontrar una huella digital y establecer quién la dejó requieren evidencias diferentes.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:06:41–01:07:37 · segmentos 500 a 507",
        "segmentRange": [
          500,
          508
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Encontrar una huella digital y establecer quién la dejó requieren evidencias diferentes.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      },
      {
        "sourceId": "F98",
        "anchor": "01:34:42–01:35:57 · segmentos 711 a 720",
        "segmentRange": [
          711,
          721
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Encontrar una huella digital y establecer quién la dejó requieren evidencias diferentes.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "r-f98-tenis-archivo",
    "from": "idea-f98-tenis",
    "to": "idea-f98-archivo",
    "kind": "relaciona",
    "note": "El ejemplar original permite cotejar las fechas de la anécdota.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:09:23–01:09:57 · segmentos 521 a 526",
        "segmentRange": [
          521,
          527
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El ejemplar original permite cotejar las fechas de la anécdota.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "00:23:39–00:24:35 · segmentos 176 a 182",
        "segmentRange": [
          176,
          183
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El ejemplar original permite cotejar las fechas de la anécdota.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-trafico-control",
    "from": "idea-f98-trafico",
    "to": "idea-f98-control",
    "kind": "relaciona",
    "note": "Las dos hipótesis apuntan a formas de condicionar a quien debería actuar con autonomía.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:12:21–01:13:13 · segmentos 543 a 550",
        "segmentRange": [
          543,
          551
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las dos hipótesis apuntan a formas de condicionar a quien debería actuar con autonomía.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "01:33:35–01:34:42 · segmentos 702 a 711",
        "segmentRange": [
          702,
          712
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las dos hipótesis apuntan a formas de condicionar a quien debería actuar con autonomía.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-apellidos-prueba",
    "from": "idea-f98-apellidos",
    "to": "idea-f98-prueba",
    "kind": "relaciona",
    "note": "El contacto social no establece que se haya realizado una gestión concreta.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:18:45–01:19:42 · segmentos 592 a 599",
        "segmentRange": [
          592,
          600
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El contacto social no establece que se haya realizado una gestión concreta.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      },
      {
        "sourceId": "F98",
        "anchor": "00:43:01–00:44:08 · segmentos 323 a 331",
        "segmentRange": [
          323,
          332
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El contacto social no establece que se haya realizado una gestión concreta.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-tagle-cercania",
    "from": "idea-f98-tagle",
    "to": "idea-f98-cercania",
    "kind": "relaciona",
    "note": "Ambas explicaciones postulan una instrucción oculta que la cronología sola no acredita.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:20:37–01:22:03 · segmentos 606 a 616",
        "segmentRange": [
          606,
          617
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ambas explicaciones postulan una instrucción oculta que la cronología sola no acredita.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      },
      {
        "sourceId": "F98",
        "anchor": "02:15:47–02:17:23 · segmentos 1022 a 1035",
        "segmentRange": [
          1022,
          1036
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ambas explicaciones postulan una instrucción oculta que la cronología sola no acredita.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "r-f98-encargo-noche",
    "from": "idea-f98-encargo",
    "to": "idea-f98-noche",
    "kind": "relaciona",
    "note": "El interés del promotor de un periódico puede determinar la selección de noticias.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:23:49–01:25:19 · segmentos 629 a 640",
        "segmentRange": [
          629,
          641
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El interés del promotor de un periódico puede determinar la selección de noticias.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "00:19:54–00:20:33 · segmentos 146 a 151",
        "segmentRange": [
          146,
          152
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El interés del promotor de un periódico puede determinar la selección de noticias.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-farol-control",
    "from": "idea-f98-farol",
    "to": "idea-f98-control",
    "kind": "relaciona",
    "note": "La amenaza percibida basta para que alguien intente negociar.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:29:50–01:31:29 · segmentos 674 a 686",
        "segmentRange": [
          674,
          687
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La amenaza percibida basta para que alguien intente negociar.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "01:33:35–01:34:42 · segmentos 702 a 711",
        "segmentRange": [
          702,
          712
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La amenaza percibida basta para que alguien intente negociar.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-edicion-corte",
    "from": "idea-f98-edicion",
    "to": "idea-f98-corte",
    "kind": "relaciona",
    "note": "Recortar un testimonio y elegir el plano siguiente permiten alterar su lectura.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:46:40–01:48:24 · segmentos 802 a 815",
        "segmentRange": [
          802,
          816
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Recortar un testimonio y elegir el plano siguiente permiten alterar su lectura.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "01:44:58–01:46:29 · segmentos 788 a 800",
        "segmentRange": [
          788,
          801
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Recortar un testimonio y elegir el plano siguiente permiten alterar su lectura.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-borrado-dilema",
    "from": "idea-f98-borrado",
    "to": "idea-f98-dilema",
    "kind": "relaciona",
    "note": "La ausencia de un dato no permite elegir entre las explicaciones que se han propuesto.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:51:16–01:52:42 · segmentos 837 a 848",
        "segmentRange": [
          837,
          849
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La ausencia de un dato no permite elegir entre las explicaciones que se han propuesto.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      },
      {
        "sourceId": "F98",
        "anchor": "01:40:15–01:40:58 · segmentos 752 a 758",
        "segmentRange": [
          752,
          759
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La ausencia de un dato no permite elegir entre las explicaciones que se han propuesto.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "r-f98-publicidad-salario",
    "from": "idea-f98-publicidad",
    "to": "idea-f98-salario",
    "kind": "relaciona",
    "note": "La dependencia económica puede afectar tanto a la cabecera como a cada redactor.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:58:24–01:59:25 · segmentos 892 a 900",
        "segmentRange": [
          892,
          901
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La dependencia económica puede afectar tanto a la cabecera como a cada redactor.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "02:41:17–02:43:10 · segmentos 1215 a 1229",
        "segmentRange": [
          1215,
          1230
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La dependencia económica puede afectar tanto a la cabecera como a cada redactor.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-cadena-eco",
    "from": "idea-f98-cadena",
    "to": "idea-f98-eco",
    "kind": "relaciona",
    "note": "Varios relatos pueden remontarse a un único testigo.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "02:06:07–02:06:57 · segmentos 949 a 955",
        "segmentRange": [
          949,
          956
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Varios relatos pueden remontarse a un único testigo.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "00:20:33–00:21:36 · segmentos 151 a 160",
        "segmentRange": [
          151,
          161
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Varios relatos pueden remontarse a un único testigo.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-audios-filtro",
    "from": "idea-f98-audios",
    "to": "idea-f98-filtro",
    "kind": "relaciona",
    "note": "La selección de grabaciones condiciona qué se conoce de una conversación.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "02:20:32–02:22:09 · segmentos 1059 a 1071",
        "segmentRange": [
          1059,
          1072
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La selección de grabaciones condiciona qué se conoce de una conversación.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "00:25:49–00:27:35 · segmentos 192 a 205",
        "segmentRange": [
          192,
          206
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La selección de grabaciones condiciona qué se conoce de una conversación.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-gal-dinero",
    "from": "idea-f98-gal",
    "to": "idea-f98-dinero",
    "kind": "relaciona",
    "note": "La evaluación del uso de la fuerza incluye quién decide y quién financia una operación.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "02:36:21–02:38:50 · segmentos 1177 a 1195",
        "segmentRange": [
          1177,
          1196
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La evaluación del uso de la fuerza incluye quién decide y quién financia una operación.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "02:38:32–02:40:25 · segmentos 1193 a 1208",
        "segmentRange": [
          1193,
          1209
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La evaluación del uso de la fuerza incluye quién decide y quién financia una operación.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-cinta-audios",
    "from": "idea-f98-cinta",
    "to": "idea-f98-audios",
    "kind": "relaciona",
    "note": "El acceso al original y el control de las copias determinan la posibilidad de difundir material privado.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "02:47:02–02:48:26 · segmentos 1259 a 1270",
        "segmentRange": [
          1259,
          1271
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El acceso al original y el control de las copias determinan la posibilidad de difundir material privado.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "02:20:32–02:22:09 · segmentos 1059 a 1071",
        "segmentRange": [
          1059,
          1072
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El acceso al original y el control de las copias determinan la posibilidad de difundir material privado.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-dinero-trafico",
    "from": "idea-f98-dinero",
    "to": "idea-f98-trafico",
    "kind": "relaciona",
    "note": "Contrastar los incentivos económicos exige identificar pagos y beneficiarios.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "02:38:32–02:40:25 · segmentos 1193 a 1208",
        "segmentRange": [
          1193,
          1209
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Contrastar los incentivos económicos exige identificar pagos y beneficiarios.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "01:12:21–01:13:13 · segmentos 543 a 550",
        "segmentRange": [
          543,
          551
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Contrastar los incentivos económicos exige identificar pagos y beneficiarios.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-salario-filtro",
    "from": "idea-f98-salario",
    "to": "idea-f98-filtro",
    "kind": "relaciona",
    "note": "El poco tiempo para investigar facilita la publicación de material preparado por un interesado.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "02:41:17–02:43:10 · segmentos 1215 a 1229",
        "segmentRange": [
          1215,
          1230
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El poco tiempo para investigar facilita la publicación de material preparado por un interesado.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "00:25:49–00:27:35 · segmentos 192 a 205",
        "segmentRange": [
          192,
          206
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El poco tiempo para investigar facilita la publicación de material preparado por un interesado.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  },
  {
    "id": "r-f98-cadena-cercania",
    "from": "idea-f98-cadena",
    "to": "idea-f98-cercania",
    "kind": "relaciona",
    "note": "La conexión entre fallecimientos solo podría sostenerse si se comprueba la transmisión de las instrucciones.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "02:06:07–02:06:57 · segmentos 949 a 955",
        "segmentRange": [
          949,
          956
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La conexión entre fallecimientos solo podría sostenerse si se comprueba la transmisión de las instrucciones.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      },
      {
        "sourceId": "F98",
        "anchor": "02:15:47–02:17:23 · segmentos 1022 a 1035",
        "segmentRange": [
          1022,
          1036
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La conexión entre fallecimientos solo podría sostenerse si se comprueba la transmisión de las instrucciones.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      }
    ]
  },
  {
    "id": "r-f98-vieira-tenis",
    "from": "idea-f98-vieira",
    "to": "idea-f98-tenis",
    "kind": "relaciona",
    "note": "Bleda cuestiona una noticia por su propia experiencia y otro documento contradice su testimonio sobre Guinea-Bisáu.",
    "evidence": [
      {
        "sourceId": "F98",
        "anchor": "01:04:33–01:05:34 · segmentos 484 a 491",
        "segmentRange": [
          484,
          492
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda cuestiona una noticia por su propia experiencia y otro documento contradice su testimonio sobre Guinea-Bisáu.",
        "verifiedFromCanonical": true,
        "speaker": "Contraste editorial"
      },
      {
        "sourceId": "F98",
        "anchor": "01:09:23–01:09:57 · segmentos 521 a 526",
        "segmentRange": [
          521,
          527
        ],
        "archiveSha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Bleda cuestiona una noticia por su propia experiencia y otro documento contradice su testimonio sobre Guinea-Bisáu.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Bleda"
      }
    ]
  }
];
if(nodes.some(n=>graph.nodes.some(o=>n.id===o.id)))throw Error("Identificador de idea repetido en F98");
graph.nodes.push(...nodes);
graph.edges.push(...edges);
graph.sourceProgress=graph.sourceProgress||{};
graph.sourceProgress.F98 = {
  "version": 1,
  "source": "IDEA_LAB_DRIVE_CANONICAL",
  "hashBasis": "texto_UTF8_devuelto_por_Drive",
  "sha256": "903dc294a7137bb6311f9ec9d3ddea8c17a3caf4c9010793671d61bfe6f9152b",
  "unit": "caption_segments",
  "totalUnits": 1284,
  "readbackVerified": true,
  "lastRead": "2026-12-26",
  "batches": [
    {
      "start": 0,
      "end": 278,
      "sha256": "41a6da6b645f4d14d9e574f41300eb3f8c069ead9dc01471042d8421b164d917",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Trayectoria, costes de una querella, publicación del vídeo de Pedro J. Ramírez, montajes, filtraciones y política de indultos.",
      "startSec": 22,
      "endSec": 2243
    },
    {
      "start": 278,
      "end": 385,
      "sha256": "83eabe188d856ceba20461c447a7ee43e584578327764f3a50aa7388107c4276",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Identificación dudosa en grabaciones, comprobación con otros medios, alcance del testimonio y libros sobre la familia real.",
      "startSec": 2243,
      "endSec": 3071
    },
    {
      "start": 385,
      "end": 525,
      "sha256": "0a43c2972b86548beb0ad078e83358abdd5e49710828a8079f50e347e66e1349",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Funciones del CNI, crisis de Costa de Marfil y Guinea-Bisáu, Pegasus y negocios en Guinea Ecuatorial.",
      "startSec": 3071,
      "endSec": 4189
    },
    {
      "start": 525,
      "end": 650,
      "sha256": "f40559a863dc83e2410fddb82335fb459c1666ce7ff115224e361e34c7d5e32a",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Contraste sobre Obiang, redes de narcotráfico, violencia de ETA y propuestas editoriales en Venezuela.",
      "startSec": 4189,
      "endSec": 5205
    },
    {
      "start": 650,
      "end": 800,
      "sha256": "25ace8ffd525e0c3e866b39e1ca82535286ed54cc1079409a4c030a33db0fd12",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Chantaje y faroles con imágenes, archivos reservados, caso Biondo, testimonios de terceros e interpretación del montaje audiovisual.",
      "startSec": 5205,
      "endSec": 6389
    },
    {
      "start": 800,
      "end": 942,
      "sha256": "d47698ee05ab3a9676a5bb0cc0d4d96b7202a453b31001004bd141ed9fa7a172",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Intereses de producción, entrevistas recortadas, límites de la acusación, publicidad institucional y cobertura de la Corona.",
      "startSec": 6389,
      "endSec": 7510
    },
    {
      "start": 942,
      "end": 1112,
      "sha256": "2629c87d6427625dacf38bf164666784d901ed02fd4b7a69c432a1562ec0be8e",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Fuentes indirectas sobre Mozarowsky, relatos incompatibles, secuestros del GRAPO y riesgos de manipular las grabaciones.",
      "startSec": 7510,
      "endSec": 8846
    },
    {
      "start": 1112,
      "end": 1284,
      "sha256": "3c1093a76023782be31d6f8928eb98d2e3f6d573811bc1a7b9ac9d2ece667438",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Coste de litigar, expediente Royuela, fondos reservados, GAL, condiciones laborales y control de las copias del vídeo en televisión.",
      "startSec": 8846,
      "endSec": 10211
    }
  ],
  "ingestionCheck": {
    "sha256": "d92c38180b7297fbff6e56630941df599ace4bc7ebdacaae61be0d7bdb7561dc",
    "checkedAt": "2026-12-26",
    "method": "Comparación del texto y los tiempos del documento de Drive con cada segmento del panel de transcripción de YouTube. Huella de las líneas minutadas unidas con LF sin salto final.",
    "result": "1284 segmentos verificados, desde 0:22 hasta 2:50:11. Pendientes el análisis y el cotejo del audio."
  }
};
})(window.IDEALAB_IDEAS_GRAPH);
