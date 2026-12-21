/* Revisión de pasajes. Los índices son de base cero y el límite superior es exclusivo.
   Solo se conservan coordenadas y observaciones editoriales. */
(function(global){
"use strict";
const reviews = {
  "01": {
    "metadata": {
      "id": "coronel-villarejo-2026-08-03",
      "title": "El lado oculto del poder: Así funciona realmente España",
      "url": "https://www.youtube.com/watch?v=cmQVMU80ggk",
      "publishedAt": "2026-08-03"
    },
    "nodes": [
      {
        "id": "ce26-luis-roldan",
        "name": "Luis Roldán",
        "kind": "Persona",
        "subtitle": "Persona · F01",
        "note": "Villarejo menciona a Luis Roldán al describir su propio entorno. El nombre se conserva como mención atribuida. El contexto posterior deja dudas sobre a quién se refiere.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "f01-hospital-maranon",
        "name": "Hospital General Universitario Gregorio Marañón",
        "kind": "Hospital",
        "subtitle": "Hospital · F01",
        "note": "El contexto de ambulancia y traslado identifica un hospital madrileño, no al médico y escritor del mismo nombre.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      }
    ],
    "edges": [
      {
        "id": "f01-rev-entorno",
        "a": "cv26-villarejo",
        "b": "ce26-luis-roldan",
        "type": "Proximidad declarada por el entrevistado",
        "note": "El invitado se sitúa en un entorno político. El pasaje por sí solo no acredita una enemistad ni una relación profesional.",
        "confidence": "hipotesis",
        "claimStatus": "testimonio_pendiente_de_contraste"
      },
      {
        "id": "f01-rev-traslado",
        "a": "cv26-villarejo",
        "b": "f01-hospital-maranon",
        "type": "Traslado relatado por el invitado",
        "note": "La intervención permite identificar el centro que menciona Villarejo. Las circunstancias del traslado proceden de su testimonio.",
        "confidence": "hipotesis",
        "claimStatus": "testimonio_pendiente_de_contraste"
      }
    ],
    "passages": {
      "ce26-luis-roldan": [
        {
          "range": [
            3302,
            3303
          ],
          "time": "01:57:20",
          "spans": [
            {
              "index": 3302,
              "start": 4,
              "end": 15
            }
          ],
          "observation": "Villarejo menciona a Luis Roldán al describir su propio entorno. El nombre se conserva como mención atribuida. El contexto posterior deja dudas sobre a quién se refiere."
        }
      ],
      "f01-hospital-maranon": [
        {
          "range": [
            1622,
            1627
          ],
          "time": "00:57:55",
          "spans": [
            {
              "index": 1623,
              "start": 6,
              "end": 20
            },
            {
              "index": 1625,
              "start": 2,
              "end": 13
            },
            {
              "index": 1625,
              "start": 29,
              "end": 37
            },
            {
              "index": 1626,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "El relato describe el traslado en ambulancia. La denominación del centro se reparte entre dos líneas."
        }
      ],
      "f01-rev-entorno": [
        {
          "range": [
            3296,
            3303
          ],
          "time": "01:57:08",
          "spans": [
            {
              "index": 3297,
              "start": 0,
              "end": 18
            },
            {
              "index": 3300,
              "start": 16,
              "end": 22
            },
            {
              "index": 3301,
              "start": 0,
              "end": 11
            },
            {
              "index": 3302,
              "start": 4,
              "end": 15
            }
          ],
          "observation": "El entrevistado explica por qué dice haber hablado poco con Zapatero y da un nombre. La identidad del aludido requiere cautela."
        }
      ],
      "f01-rev-traslado": [
        {
          "range": [
            1620,
            1627
          ],
          "time": "00:57:49",
          "spans": [
            {
              "index": 1620,
              "start": 10,
              "end": 19
            },
            {
              "index": 1623,
              "start": 6,
              "end": 20
            },
            {
              "index": 1625,
              "start": 2,
              "end": 13
            },
            {
              "index": 1625,
              "start": 29,
              "end": 37
            },
            {
              "index": 1626,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "Describe la intervención de un médico y el traslado al hospital."
        }
      ],
      "study-v1-tandem-2017": [
        {
          "range": [
            1569,
            1570
          ],
          "time": "00:56:05",
          "spans": [
            {
              "index": 1569,
              "start": 0,
              "end": 38
            }
          ],
          "observation": "El invitado fecha su propia detención. La referencia externa documenta el procedimiento."
        }
      ],
      "study-v1-carrero-1973": [
        {
          "range": [
            2176,
            2178
          ],
          "time": "01:17:03",
          "spans": [
            {
              "index": 2177,
              "start": 0,
              "end": 19
            }
          ],
          "observation": "La pregunta identifica el atentado. La fecha y los hechos históricos se consultan en la referencia documental."
        }
      ],
      "study-v1-23f-1981": [
        {
          "range": [
            2324,
            2326
          ],
          "time": "01:22:28",
          "spans": [
            {
              "index": 2324,
              "start": 0,
              "end": 38
            },
            {
              "index": 2325,
              "start": 0,
              "end": 4
            }
          ],
          "observation": "El entrevistador identifica el episodio histórico al preguntar por las incógnitas pendientes."
        }
      ],
      "study-v1-11m-2004": [
        {
          "range": [
            2541,
            2542
          ],
          "time": "01:30:11",
          "spans": [
            {
              "index": 2541,
              "start": 11,
              "end": 14
            }
          ],
          "observation": "La pregunta identifica los atentados. Las atribuciones que siguen son declaraciones de los interlocutores."
        }
      ],
      "cv26-edge-071": [
        {
          "range": [
            2176,
            2180
          ],
          "time": "01:17:03",
          "spans": [
            {
              "index": 2177,
              "start": 0,
              "end": 19
            },
            {
              "index": 2178,
              "start": 5,
              "end": 11
            },
            {
              "index": 2179,
              "start": 0,
              "end": 21
            }
          ],
          "observation": "Villarejo atribuye el atentado a la CIA. Su seguridad al responder no demuestra la acusación."
        }
      ],
      "cv26-edge-073": [
        {
          "range": [
            2176,
            2178
          ],
          "time": "01:17:03",
          "spans": [
            {
              "index": 2177,
              "start": 0,
              "end": 19
            }
          ],
          "observation": "El presentador identifica a la víctima del atentado por su apellido."
        }
      ],
      "cv26-carrero-atentado": [
        {
          "range": [
            2177,
            2178
          ],
          "time": "01:17:05",
          "spans": [
            {
              "index": 2177,
              "start": 0,
              "end": 19
            }
          ],
          "observation": "Mención del atentado al formular la pregunta."
        }
      ],
      "cv26-golpe-23f": [
        {
          "range": [
            2325,
            2326
          ],
          "time": "01:22:30",
          "spans": [
            {
              "index": 2325,
              "start": 0,
              "end": 4
            }
          ],
          "observation": "Mención explícita del 23-F."
        }
      ],
      "cv26-11m-atentado": [
        {
          "range": [
            2541,
            2542
          ],
          "time": "01:30:11",
          "spans": [
            {
              "index": 2541,
              "start": 11,
              "end": 14
            }
          ],
          "observation": "El presentador identifica el tema por la fecha abreviada."
        }
      ],
      "cv26-edge-075": [
        {
          "range": [
            2541,
            2545
          ],
          "time": "01:30:11",
          "spans": [
            {
              "index": 2541,
              "start": 11,
              "end": 14
            },
            {
              "index": 2542,
              "start": 0,
              "end": 19
            },
            {
              "index": 2543,
              "start": 0,
              "end": 13
            },
            {
              "index": 2544,
              "start": 0,
              "end": 25
            }
          ],
          "observation": "Se registra la tesis que defiende el invitado y su respuesta a una pregunta sobre la autoría. Queda sin corroborar."
        }
      ],
      "cv26-kitchen": [
        {
          "range": [
            87,
            93
          ],
          "time": "00:02:52",
          "spans": [
            {
              "index": 88,
              "start": 10,
              "end": 37
            },
            {
              "index": 91,
              "start": 14,
              "end": 24
            }
          ],
          "observation": "El invitado acaba de intervenir en el juicio. La crónica permite identificar la causa pese a la grafía del subtítulo.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20260728/juicio-kitchen-visto-para-sentencia-tras-informe-defensor-exchofer-barcenas/17171234.shtml",
            "label": "RTVE · cierre del juicio Kitchen"
          }
        }
      ],
      "cv26-tandem": [
        {
          "range": [
            125,
            139
          ],
          "time": "00:04:13",
          "spans": [
            {
              "index": 127,
              "start": 11,
              "end": 35
            },
            {
              "index": 130,
              "start": 9,
              "end": 37
            },
            {
              "index": 131,
              "start": 17,
              "end": 25
            },
            {
              "index": 132,
              "start": 12,
              "end": 34
            },
            {
              "index": 134,
              "start": 0,
              "end": 23
            }
          ],
          "observation": "La fecha y el registro sitúan el relato en Tándem. Villarejo sostiene que le faltó acceso al material para defenderse. La cronología identifica la causa.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://elpais.com/espana/2023-07-25/la-audiencia-encaja-la-primera-pieza-del-puzle-sobre-el-presunto-grupo-criminal-de-villarejo.html",
            "label": "El País · cronología periodística del caso Tándem"
          }
        }
      ],
      "cv26-edge-002": [
        {
          "range": [
            125,
            139
          ],
          "time": "00:04:13",
          "spans": [
            {
              "index": 127,
              "start": 11,
              "end": 35
            },
            {
              "index": 130,
              "start": 9,
              "end": 37
            },
            {
              "index": 131,
              "start": 17,
              "end": 25
            },
            {
              "index": 132,
              "start": 12,
              "end": 34
            },
            {
              "index": 134,
              "start": 0,
              "end": 23
            }
          ],
          "observation": "La fecha y el registro sitúan el relato en Tándem. Villarejo sostiene que le faltó acceso al material para defenderse. La cronología identifica la causa.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://elpais.com/espana/2023-07-25/la-audiencia-encaja-la-primera-pieza-del-puzle-sobre-el-presunto-grupo-criminal-de-villarejo.html",
            "label": "El País · cronología periodística del caso Tándem"
          }
        }
      ],
      "cv26-edge-004": [
        {
          "range": [
            345,
            357
          ],
          "time": "00:12:22",
          "spans": [
            {
              "index": 346,
              "start": 0,
              "end": 20
            },
            {
              "index": 350,
              "start": 3,
              "end": 27
            },
            {
              "index": 351,
              "start": 0,
              "end": 18
            },
            {
              "index": 352,
              "start": 3,
              "end": 21
            }
          ],
          "observation": "Villarejo describe su denuncia y explica a qué juzgado atribuye la custodia del material.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-006": [
        {
          "range": [
            195,
            208
          ],
          "time": "00:06:48",
          "spans": [
            {
              "index": 195,
              "start": 32,
              "end": 34
            },
            {
              "index": 196,
              "start": 0,
              "end": 5
            },
            {
              "index": 198,
              "start": 0,
              "end": 15
            },
            {
              "index": 200,
              "start": 0,
              "end": 28
            },
            {
              "index": 206,
              "start": 0,
              "end": 3
            },
            {
              "index": 207,
              "start": 18,
              "end": 32
            }
          ],
          "observation": "El invitado refiere lo que dice haber oído declarar sobre el tratamiento de los archivos. Se habla de parar el trabajo, sin acreditar un borrado.",
          "support": "testimonio"
        },
        {
          "range": [
            1591,
            1598
          ],
          "time": "00:56:48",
          "spans": [
            {
              "index": 1592,
              "start": 7,
              "end": 28
            },
            {
              "index": 1593,
              "start": 0,
              "end": 13
            },
            {
              "index": 1594,
              "start": 0,
              "end": 17
            },
            {
              "index": 1595,
              "start": 4,
              "end": 22
            }
          ],
          "observation": "Aquí describe una petición de custodia. La petición por sí sola no acredita una entrega efectiva.",
          "support": "testimonio"
        }
      ],
      "cv26-dolset": [
        {
          "range": [
            179,
            193
          ],
          "time": "00:06:11",
          "spans": [
            {
              "index": 179,
              "start": 24,
              "end": 39
            },
            {
              "index": 184,
              "start": 0,
              "end": 31
            },
            {
              "index": 189,
              "start": 0,
              "end": 32
            },
            {
              "index": 190,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El invitado atribuye a otra persona una afirmación sobre una compra. El apellido aparece deformado en los subtítulos. La crónica identifica a Pérez Dolset y permite contrastar su propia versión.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20260504/directo-exdirector-del-cni-sanz-roldan-exdao-perez-dolset-protagonizan-quinta-semana-del-juicio-del-caso-kitchen/17051967.shtml",
            "label": "RTVE · crónica de la declaración testifical"
          }
        }
      ],
      "cv26-edge-007": [
        {
          "range": [
            179,
            193
          ],
          "time": "00:06:11",
          "spans": [
            {
              "index": 179,
              "start": 24,
              "end": 39
            },
            {
              "index": 184,
              "start": 0,
              "end": 31
            },
            {
              "index": 189,
              "start": 0,
              "end": 32
            },
            {
              "index": 190,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El invitado atribuye a otra persona una afirmación sobre una compra. El apellido aparece deformado en los subtítulos. La crónica identifica a Pérez Dolset y permite contrastar su propia versión.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20260504/directo-exdirector-del-cni-sanz-roldan-exdao-perez-dolset-protagonizan-quinta-semana-del-juicio-del-caso-kitchen/17051967.shtml",
            "label": "RTVE · crónica de la declaración testifical"
          }
        },
        {
          "range": [
            241,
            252
          ],
          "time": "00:08:32",
          "spans": [
            {
              "index": 241,
              "start": 31,
              "end": 37
            },
            {
              "index": 243,
              "start": 0,
              "end": 32
            },
            {
              "index": 244,
              "start": 0,
              "end": 7
            },
            {
              "index": 246,
              "start": 26,
              "end": 37
            },
            {
              "index": 247,
              "start": 20,
              "end": 38
            }
          ],
          "observation": "El entrevistado continúa el relato sobre el informático. El subtítulo cambia la grafía del apellido. La supuesta intervención en la causa es su versión.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20260504/directo-exdirector-del-cni-sanz-roldan-exdao-perez-dolset-protagonizan-quinta-semana-del-juicio-del-caso-kitchen/17051967.shtml",
            "label": "RTVE · crónica de la declaración testifical"
          }
        }
      ],
      "cv26-edge-008": [
        {
          "range": [
            404,
            414
          ],
          "time": "00:14:24",
          "spans": [
            {
              "index": 405,
              "start": 0,
              "end": 14
            },
            {
              "index": 406,
              "start": 0,
              "end": 6
            },
            {
              "index": 409,
              "start": 21,
              "end": 28
            },
            {
              "index": 410,
              "start": 0,
              "end": 6
            },
            {
              "index": 413,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "Villarejo contrapone la investigación del supuesto proveedor y la aceptación de audios que le atribuye. Es una objeción del entrevistado.",
          "support": "testimonio"
        }
      ],
      "cv26-de-egea": [
        {
          "range": [
            1568,
            1578
          ],
          "time": "00:56:03",
          "spans": [
            {
              "index": 1569,
              "start": 15,
              "end": 38
            },
            {
              "index": 1572,
              "start": 0,
              "end": 17
            },
            {
              "index": 1573,
              "start": 0,
              "end": 10
            },
            {
              "index": 1576,
              "start": 11,
              "end": 18
            }
          ],
          "observation": "El invitado identifica por apellido al instructor a quien dice haber escrito tras la detención. La referencia judicial completa su nombre.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.europapress.es/nacional/noticia-juez-caso-villarejo-renunciara-plaza-magistrado-refuerzo-audiencia-nacional-20181211204733.html",
            "label": "Europa Press · anuncio de renuncia 11-12-2018"
          }
        }
      ],
      "cv26-edge-009": [
        {
          "range": [
            1568,
            1578
          ],
          "time": "00:56:03",
          "spans": [
            {
              "index": 1569,
              "start": 15,
              "end": 38
            },
            {
              "index": 1572,
              "start": 0,
              "end": 17
            },
            {
              "index": 1573,
              "start": 0,
              "end": 10
            },
            {
              "index": 1576,
              "start": 11,
              "end": 18
            }
          ],
          "observation": "El invitado identifica por apellido al instructor a quien dice haber escrito tras la detención. La referencia judicial completa su nombre.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.europapress.es/nacional/noticia-juez-caso-villarejo-renunciara-plaza-magistrado-refuerzo-audiencia-nacional-20181211204733.html",
            "label": "Europa Press · anuncio de renuncia 11-12-2018"
          }
        }
      ],
      "cv26-edge-010": [
        {
          "range": [
            3680,
            3688
          ],
          "time": "02:10:57",
          "spans": [
            {
              "index": 3682,
              "start": 0,
              "end": 9
            },
            {
              "index": 3683,
              "start": 8,
              "end": 38
            },
            {
              "index": 3687,
              "start": 15,
              "end": 32
            }
          ],
          "observation": "El invitado reconstruye una intención que atribuye a Sanz Roldán. Las palabras que pone en boca de terceros no son una grabación de esa conversación.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-011": [
        {
          "range": [
            1585,
            1596
          ],
          "time": "00:56:38",
          "spans": [
            {
              "index": 1586,
              "start": 9,
              "end": 12
            },
            {
              "index": 1587,
              "start": 24,
              "end": 32
            },
            {
              "index": 1589,
              "start": 17,
              "end": 27
            },
            {
              "index": 1594,
              "start": 0,
              "end": 17
            }
          ],
          "observation": "El entrevistado distingue a Sanz Roldán del organismo. El nombramiento en el BOE acredita el cargo. Las imputaciones del invitado quedan sin corroborar.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.boe.es/buscar/doc.php?id=BOE-A-2009-11129",
            "label": "BOE · Real Decreto 1091/2009"
          }
        }
      ],
      "cv26-edge-012": [
        {
          "range": [
            445,
            447
          ],
          "time": "00:15:45",
          "spans": [
            {
              "index": 445,
              "start": 3,
              "end": 32
            },
            {
              "index": 446,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "Declaración en primera persona sobre la colaboración con miembros del CNI.",
          "support": "literal"
        }
      ],
      "cv26-edge-013": [
        {
          "range": [
            456,
            459
          ],
          "time": "00:16:04",
          "spans": [
            {
              "index": 456,
              "start": 3,
              "end": 20
            },
            {
              "index": 457,
              "start": 0,
              "end": 30
            },
            {
              "index": 458,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "Sitúa su colaboración con el CESID en los años ochenta y menciona su excedencia.",
          "support": "literal"
        }
      ],
      "cv26-edge-049": [
        {
          "range": [
            157,
            166
          ],
          "time": "00:05:25",
          "spans": [
            {
              "index": 159,
              "start": 11,
              "end": 33
            },
            {
              "index": 162,
              "start": 5,
              "end": 19
            },
            {
              "index": 164,
              "start": 11,
              "end": 25
            },
            {
              "index": 165,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El nombre y el programa identifican al entrevistador. Villarejo explica las condiciones que dice haber puesto.",
          "support": "testimonio"
        },
        {
          "range": [
            172,
            180
          ],
          "time": "00:06:00",
          "spans": [
            {
              "index": 172,
              "start": 8,
              "end": 23
            },
            {
              "index": 176,
              "start": 29,
              "end": 38
            },
            {
              "index": 177,
              "start": 0,
              "end": 8
            },
            {
              "index": 179,
              "start": 24,
              "end": 39
            }
          ],
          "observation": "Relata el desacuerdo posterior sobre la edición. Solo se recoge la versión del invitado.",
          "support": "testimonio"
        }
      ],
      "cv26-ariza": [
        {
          "range": [
            327,
            332
          ],
          "time": "00:11:37",
          "spans": [
            {
              "index": 329,
              "start": 15,
              "end": 25
            },
            {
              "index": 330,
              "start": 10,
              "end": 23
            },
            {
              "index": 331,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "El invitado usa solo el apellido. La identificación como Julio Ariza queda por contrastar.",
          "support": "contexto"
        }
      ],
      "cv26-plus-caso": [
        {
          "range": [
            327,
            338
          ],
          "time": "00:11:37",
          "spans": [
            {
              "index": 329,
              "start": 0,
              "end": 25
            },
            {
              "index": 333,
              "start": 11,
              "end": 30
            },
            {
              "index": 334,
              "start": 16,
              "end": 38
            },
            {
              "index": 335,
              "start": 9,
              "end": 27
            }
          ],
          "observation": "El pasaje relaciona el nombre de la compañía con una supuesta mediación según Villarejo. No demuestra esa intervención ni especifica un procedimiento de rescate.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-124": [
        {
          "range": [
            327,
            338
          ],
          "time": "00:11:37",
          "spans": [
            {
              "index": 329,
              "start": 0,
              "end": 25
            },
            {
              "index": 333,
              "start": 11,
              "end": 30
            },
            {
              "index": 334,
              "start": 16,
              "end": 38
            },
            {
              "index": 335,
              "start": 9,
              "end": 27
            }
          ],
          "observation": "El pasaje relaciona el nombre de la compañía con una supuesta mediación según Villarejo. No demuestra esa intervención ni especifica un procedimiento de rescate.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-125": [
        {
          "range": [
            327,
            338
          ],
          "time": "00:11:37",
          "spans": [
            {
              "index": 329,
              "start": 0,
              "end": 25
            },
            {
              "index": 333,
              "start": 11,
              "end": 30
            },
            {
              "index": 334,
              "start": 16,
              "end": 38
            },
            {
              "index": 335,
              "start": 9,
              "end": 27
            }
          ],
          "observation": "El pasaje relaciona el nombre de la compañía con una supuesta mediación según Villarejo. No demuestra esa intervención ni especifica un procedimiento de rescate.",
          "support": "testimonio"
        }
      ],
      "cv26-plus-ultra": [
        {
          "range": [
            334,
            335
          ],
          "time": "00:11:57",
          "spans": [
            {
              "index": 334,
              "start": 28,
              "end": 38
            }
          ],
          "observation": "El invitado nombra a la compañía al formular una alegación sobre una mediación.",
          "support": "literal"
        }
      ],
      "cv26-casa-real": [
        {
          "range": [
            591,
            598
          ],
          "time": "00:20:37",
          "spans": [
            {
              "index": 592,
              "start": 4,
              "end": 12
            },
            {
              "index": 593,
              "start": 0,
              "end": 9
            },
            {
              "index": 593,
              "start": 25,
              "end": 36
            },
            {
              "index": 596,
              "start": 0,
              "end": 37
            }
          ],
          "observation": "Se menciona la monarquía como institución. Casa Real es la categoría usada en el grafo y aquí no se atribuye actuación a su personal.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229&p=20260520",
            "label": "BOE · Constitución Española"
          }
        }
      ],
      "cv26-edge-023": [
        {
          "range": [
            810,
            820
          ],
          "time": "00:28:09",
          "spans": [
            {
              "index": 812,
              "start": 0,
              "end": 6
            },
            {
              "index": 812,
              "start": 14,
              "end": 25
            },
            {
              "index": 813,
              "start": 11,
              "end": 30
            },
            {
              "index": 814,
              "start": 0,
              "end": 29
            },
            {
              "index": 818,
              "start": 0,
              "end": 10
            }
          ],
          "observation": "La abdicación identifica a Juan Carlos I. La influencia que le atribuye el entrevistado en los nombramientos no se acredita con esa referencia.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.casareal.es/ES/corona/Paginas/ley-organica-abdicacion.aspx",
            "label": "Casa de S. M. el Rey · abdicación de Juan Carlos I"
          }
        }
      ],
      "cv26-edge-024": [
        {
          "range": [
            492,
            501
          ],
          "time": "00:17:20",
          "spans": [
            {
              "index": 493,
              "start": 19,
              "end": 29
            },
            {
              "index": 494,
              "start": 0,
              "end": 7
            },
            {
              "index": 498,
              "start": 17,
              "end": 28
            },
            {
              "index": 499,
              "start": 0,
              "end": 19
            }
          ],
          "observation": "Villarejo atribuye un propósito a Sanz Roldán. El referente de «su señor» se aclara en el segundo pasaje.",
          "support": "testimonio"
        },
        {
          "range": [
            506,
            512
          ],
          "time": "00:17:45",
          "spans": [
            {
              "index": 506,
              "start": 5,
              "end": 22
            },
            {
              "index": 508,
              "start": 0,
              "end": 16
            },
            {
              "index": 509,
              "start": 6,
              "end": 17
            },
            {
              "index": 511,
              "start": 0,
              "end": 19
            }
          ],
          "observation": "El diálogo precisa a quién se referían. La valoración del resultado pertenece al invitado.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-025": [
        {
          "range": [
            598,
            610
          ],
          "time": "00:20:53",
          "spans": [
            {
              "index": 599,
              "start": 30,
              "end": 38
            },
            {
              "index": 603,
              "start": 0,
              "end": 5
            },
            {
              "index": 604,
              "start": 13,
              "end": 24
            },
            {
              "index": 605,
              "start": 13,
              "end": 31
            },
            {
              "index": 606,
              "start": 7,
              "end": 20
            }
          ],
          "observation": "El entrevistado atribuye intermediarios comunes al rey y a la familia Pujol en conjunto. No individualiza una operación de Jordi Pujol ni aporta documentación bancaria.",
          "support": "contexto"
        }
      ],
      "cv26-interior": [
        {
          "range": [
            684,
            688
          ],
          "time": "00:23:50",
          "spans": [
            {
              "index": 684,
              "start": 7,
              "end": 29
            },
            {
              "index": 685,
              "start": 0,
              "end": 33
            },
            {
              "index": 686,
              "start": 0,
              "end": 8
            },
            {
              "index": 686,
              "start": 21,
              "end": 37
            }
          ],
          "observation": "El nombre del ministerio ocupa dos líneas. Villarejo afirma que siguió colaborando durante la excedencia.",
          "support": "literal"
        }
      ],
      "cv26-edge-129": [
        {
          "range": [
            684,
            688
          ],
          "time": "00:23:50",
          "spans": [
            {
              "index": 684,
              "start": 7,
              "end": 29
            },
            {
              "index": 685,
              "start": 0,
              "end": 33
            },
            {
              "index": 686,
              "start": 0,
              "end": 8
            },
            {
              "index": 686,
              "start": 21,
              "end": 37
            }
          ],
          "observation": "El nombre del ministerio ocupa dos líneas. Villarejo afirma que siguió colaborando durante la excedencia.",
          "support": "literal"
        },
        {
          "range": [
            759,
            768
          ],
          "time": "00:26:23",
          "spans": [
            {
              "index": 760,
              "start": 0,
              "end": 22
            },
            {
              "index": 762,
              "start": 29,
              "end": 38
            },
            {
              "index": 763,
              "start": 13,
              "end": 35
            },
            {
              "index": 764,
              "start": 0,
              "end": 8
            },
            {
              "index": 767,
              "start": 0,
              "end": 18
            }
          ],
          "observation": "El invitado atribuye al ministro una negociación sobre su vuelta y describe el objetivo que, según él, tenía el servicio.",
          "support": "testimonio"
        }
      ],
      "cv26-policia": [
        {
          "range": [
            675,
            683
          ],
          "time": "00:23:29",
          "spans": [
            {
              "index": 676,
              "start": 10,
              "end": 25
            },
            {
              "index": 677,
              "start": 10,
              "end": 25
            },
            {
              "index": 678,
              "start": 0,
              "end": 22
            },
            {
              "index": 682,
              "start": 16,
              "end": 34
            }
          ],
          "observation": "Villarejo narra su ingreso y sus primeros destinos. La adscripción policial se completa con el pasaje en que distingue sus funciones posteriores.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20230510/villarejo-asegura-congreso-operacion-cataluna-se-diseno-entranas-presidencia-rajoy/2445195.shtml",
            "label": "RTVE · comparecencia de Villarejo en el Congreso"
          }
        },
        {
          "range": [
            3427,
            3437
          ],
          "time": "02:01:55",
          "spans": [
            {
              "index": 3427,
              "start": 20,
              "end": 29
            },
            {
              "index": 3429,
              "start": 7,
              "end": 21
            },
            {
              "index": 3430,
              "start": 0,
              "end": 15
            },
            {
              "index": 3436,
              "start": 0,
              "end": 24
            }
          ],
          "observation": "Distingue su etapa de comisario del trabajo que dice haber desempeñado al volver. El subtítulo no da la denominación completa del cuerpo.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-128": [
        {
          "range": [
            675,
            683
          ],
          "time": "00:23:29",
          "spans": [
            {
              "index": 676,
              "start": 10,
              "end": 25
            },
            {
              "index": 677,
              "start": 10,
              "end": 25
            },
            {
              "index": 678,
              "start": 0,
              "end": 22
            },
            {
              "index": 682,
              "start": 16,
              "end": 34
            }
          ],
          "observation": "Villarejo narra su ingreso y sus primeros destinos. La adscripción policial se completa con el pasaje en que distingue sus funciones posteriores.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20230510/villarejo-asegura-congreso-operacion-cataluna-se-diseno-entranas-presidencia-rajoy/2445195.shtml",
            "label": "RTVE · comparecencia de Villarejo en el Congreso"
          }
        },
        {
          "range": [
            3427,
            3437
          ],
          "time": "02:01:55",
          "spans": [
            {
              "index": 3427,
              "start": 20,
              "end": 29
            },
            {
              "index": 3429,
              "start": 7,
              "end": 21
            },
            {
              "index": 3430,
              "start": 0,
              "end": 15
            },
            {
              "index": 3436,
              "start": 0,
              "end": 24
            }
          ],
          "observation": "Distingue su etapa de comisario del trabajo que dice haber desempeñado al volver. El subtítulo no da la denominación completa del cuerpo.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-019": [
        {
          "range": [
            794,
            804
          ],
          "time": "00:27:37",
          "spans": [
            {
              "index": 794,
              "start": 33,
              "end": 36
            },
            {
              "index": 795,
              "start": 0,
              "end": 11
            },
            {
              "index": 797,
              "start": 13,
              "end": 26
            },
            {
              "index": 803,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El relato atribuye el cambio a Soraya. El decreto documenta la adscripción a Presidencia y no los motivos personales.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.boe.es/buscar/doc.php?id=BOE-A-2011-19939",
            "label": "BOE · Real Decreto 1823/2011"
          }
        }
      ],
      "cv26-defensa": [
        {
          "range": [
            804,
            809
          ],
          "time": "00:27:59",
          "spans": [
            {
              "index": 804,
              "start": 27,
              "end": 36
            },
            {
              "index": 806,
              "start": 0,
              "end": 6
            },
            {
              "index": 807,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "Se identifica el ministerio por la respuesta y el nombre de pila por el contexto del relevo. El decreto acredita el regreso del CNI a Defensa.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2018-7575",
            "label": "BOE · Real Decreto 355/2018"
          }
        }
      ],
      "cv26-edge-020": [
        {
          "range": [
            804,
            809
          ],
          "time": "00:27:59",
          "spans": [
            {
              "index": 804,
              "start": 27,
              "end": 36
            },
            {
              "index": 806,
              "start": 0,
              "end": 6
            },
            {
              "index": 807,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "Se identifica el ministerio por la respuesta y el nombre de pila por el contexto del relevo. El decreto acredita el regreso del CNI a Defensa.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2018-7575",
            "label": "BOE · Real Decreto 355/2018"
          }
        }
      ],
      "cv26-edge-021": [
        {
          "range": [
            787,
            795
          ],
          "time": "00:27:18",
          "spans": [
            {
              "index": 788,
              "start": 10,
              "end": 26
            },
            {
              "index": 790,
              "start": 0,
              "end": 6
            },
            {
              "index": 792,
              "start": 0,
              "end": 5
            },
            {
              "index": 793,
              "start": 10,
              "end": 14
            }
          ],
          "observation": "Se compara a dos dirigentes en relación con el PP. La referencia de su comité ejecutivo precisa el cargo de Rajoy.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20120218/listado-del-comite-ejecutivo-nacional-del-pp/499157.shtml",
            "label": "RTVE · comité ejecutivo del PP de 2012"
          }
        }
      ],
      "cv26-edge-018": [
        {
          "range": [
            791,
            797
          ],
          "time": "00:27:29",
          "spans": [
            {
              "index": 792,
              "start": 0,
              "end": 5
            },
            {
              "index": 793,
              "start": 10,
              "end": 14
            },
            {
              "index": 793,
              "start": 33,
              "end": 37
            },
            {
              "index": 794,
              "start": 33,
              "end": 36
            }
          ],
          "observation": "La entrevista menciona a Bono al hablar de los nombramientos. Su cartera de Defensa consta en el decreto de nombramiento.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://boe.es/buscar/doc.php?id=BOE-A-2004-6893&lang=es",
            "label": "BOE · nombramiento del Gobierno de 2004"
          }
        }
      ],
      "cv26-edge-022": [
        {
          "range": [
            2475,
            2482
          ],
          "time": "01:27:56",
          "spans": [
            {
              "index": 2476,
              "start": 0,
              "end": 18
            },
            {
              "index": 2480,
              "start": 0,
              "end": 7
            },
            {
              "index": 2481,
              "start": 15,
              "end": 23
            }
          ],
          "observation": "Villarejo sitúa el relato en un cambio de Gobierno. El decreto firmado por Zapatero es el que vincula a Bono con su gabinete.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://boe.es/buscar/doc.php?id=BOE-A-2004-6893&lang=es",
            "label": "BOE · nombramiento del Gobierno de 2004"
          }
        },
        {
          "range": [
            2521,
            2530
          ],
          "time": "01:29:32",
          "spans": [
            {
              "index": 2521,
              "start": 22,
              "end": 34
            },
            {
              "index": 2524,
              "start": 9,
              "end": 19
            },
            {
              "index": 2525,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "En ese relato sobre la etapa de Zapatero se cita a Bono al hablar de facturas. Su cargo se comprueba en el BOE.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://boe.es/buscar/doc.php?id=BOE-A-2004-6893&lang=es",
            "label": "BOE · nombramiento del Gobierno de 2004"
          }
        }
      ],
      "cv26-edge-017": [
        {
          "range": [
            2328,
            2335
          ],
          "time": "01:22:35",
          "spans": [
            {
              "index": 2329,
              "start": 0,
              "end": 12
            },
            {
              "index": 2330,
              "start": 0,
              "end": 4
            },
            {
              "index": 2333,
              "start": 17,
              "end": 29
            },
            {
              "index": 2334,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "Se menciona a Saiz en el diálogo sobre los servicios de inteligencia. El nombramiento como director del CNI consta en el BOE.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.boe.es/buscar/doc.php?id=BOE-A-2004-7004",
            "label": "BOE · RD 607/2004"
          }
        }
      ],
      "cv26-edge-032": [
        {
          "range": [
            877,
            887
          ],
          "time": "00:30:32",
          "spans": [
            {
              "index": 881,
              "start": 15,
              "end": 25
            },
            {
              "index": 882,
              "start": 3,
              "end": 28
            },
            {
              "index": 883,
              "start": 0,
              "end": 19
            }
          ],
          "observation": "El entrevistado alude a una persona de CiU al narrar sus averiguaciones. Es una alusión individual y no atribuye la conducta a la coalición en conjunto.",
          "support": "contexto"
        }
      ],
      "cv26-jordi-pujol": [
        {
          "range": [
            1829,
            1833
          ],
          "time": "01:05:19",
          "spans": [
            {
              "index": 1829,
              "start": 0,
              "end": 14
            },
            {
              "index": 1829,
              "start": 33,
              "end": 39
            },
            {
              "index": 1831,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "El apellido aparece en singular en la historia sobre la familia. En este pasaje falta el nombre de pila. Se conserva la referencia familiar sin dar por acreditada una contratación personal.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20251123/caso-pujol-historia-fortuna-oculta/16818295.shtml",
            "label": "RTVE · miembros de la familia Pujol"
          }
        }
      ],
      "cv26-pujol-ferrusola": [
        {
          "range": [
            906,
            911
          ],
          "time": "00:31:38",
          "spans": [
            {
              "index": 907,
              "start": 25,
              "end": 33
            },
            {
              "index": 908,
              "start": 16,
              "end": 28
            },
            {
              "index": 909,
              "start": 3,
              "end": 32
            }
          ],
          "observation": "No identifica al hijo. La documentación identifica a Jordi Pujol Ferrusola como primogénito, pero no permite asignarle la operación descrita aquí.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20251123/caso-pujol-historia-fortuna-oculta/16818295.shtml",
            "label": "RTVE · miembros de la familia Pujol"
          }
        }
      ],
      "cv26-edge-027": [
        {
          "range": [
            906,
            911
          ],
          "time": "00:31:38",
          "spans": [
            {
              "index": 907,
              "start": 25,
              "end": 33
            },
            {
              "index": 908,
              "start": 16,
              "end": 28
            },
            {
              "index": 909,
              "start": 3,
              "end": 32
            }
          ],
          "observation": "No identifica al hijo. La documentación identifica a Jordi Pujol Ferrusola como primogénito, pero no permite asignarle la operación descrita aquí.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20251123/caso-pujol-historia-fortuna-oculta/16818295.shtml",
            "label": "RTVE · miembros de la familia Pujol"
          }
        }
      ],
      "cv26-edge-028": [
        {
          "range": [
            1924,
            1929
          ],
          "time": "01:08:11",
          "spans": [
            {
              "index": 1925,
              "start": 15,
              "end": 40
            },
            {
              "index": 1926,
              "start": 17,
              "end": 26
            }
          ],
          "observation": "El parentesco de Jordi Pujol Ferrusola consta en la documentación familiar. El relato deja sin identificar al autor de la supuesta carta.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20251123/caso-pujol-historia-fortuna-oculta/16818295.shtml",
            "label": "RTVE · miembros de la familia Pujol"
          }
        }
      ],
      "cv26-pujol": [
        {
          "range": [
            888,
            893
          ],
          "time": "00:31:00",
          "spans": [
            {
              "index": 888,
              "start": 24,
              "end": 38
            },
            {
              "index": 889,
              "start": 27,
              "end": 36
            },
            {
              "index": 890,
              "start": 10,
              "end": 16
            },
            {
              "index": 890,
              "start": 28,
              "end": 37
            },
            {
              "index": 892,
              "start": 7,
              "end": 27
            }
          ],
          "observation": "El invitado explica qué seguimiento atribuye a su trabajo y en qué países lo sitúa.",
          "support": "literal"
        }
      ],
      "cv26-edge-029": [
        {
          "range": [
            1812,
            1824
          ],
          "time": "01:04:39",
          "spans": [
            {
              "index": 1813,
              "start": 8,
              "end": 13
            },
            {
              "index": 1815,
              "start": 0,
              "end": 35
            },
            {
              "index": 1818,
              "start": 3,
              "end": 21
            },
            {
              "index": 1822,
              "start": 16,
              "end": 34
            }
          ],
          "observation": "El mismo relato enlaza la investigación económica de la familia con la operación a través de una fuente de información.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-030": [
        {
          "range": [
            1816,
            1824
          ],
          "time": "01:04:48",
          "spans": [
            {
              "index": 1818,
              "start": 3,
              "end": 38
            },
            {
              "index": 1819,
              "start": 0,
              "end": 4
            },
            {
              "index": 1821,
              "start": 4,
              "end": 26
            },
            {
              "index": 1822,
              "start": 16,
              "end": 34
            }
          ],
          "observation": "Al hablar en primera persona, Villarejo se incluye en el trabajo de la operación e identifica a Javier de la Rosa como fuente. No aporta aquí justificantes de pagos.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-031": [
        {
          "range": [
            1816,
            1824
          ],
          "time": "01:04:48",
          "spans": [
            {
              "index": 1818,
              "start": 3,
              "end": 38
            },
            {
              "index": 1819,
              "start": 0,
              "end": 4
            },
            {
              "index": 1821,
              "start": 4,
              "end": 26
            },
            {
              "index": 1822,
              "start": 16,
              "end": 34
            }
          ],
          "observation": "Al hablar en primera persona, Villarejo se incluye en el trabajo de la operación e identifica a Javier de la Rosa como fuente. No aporta aquí justificantes de pagos.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-131": [
        {
          "range": [
            1816,
            1824
          ],
          "time": "01:04:48",
          "spans": [
            {
              "index": 1818,
              "start": 3,
              "end": 38
            },
            {
              "index": 1819,
              "start": 0,
              "end": 4
            },
            {
              "index": 1821,
              "start": 4,
              "end": 26
            },
            {
              "index": 1822,
              "start": 16,
              "end": 34
            }
          ],
          "observation": "Al hablar en primera persona, Villarejo se incluye en el trabajo de la operación e identifica a Javier de la Rosa como fuente. No aporta aquí justificantes de pagos.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-033": [
        {
          "range": [
            897,
            905
          ],
          "time": "00:31:18",
          "spans": [
            {
              "index": 900,
              "start": 7,
              "end": 16
            },
            {
              "index": 900,
              "start": 24,
              "end": 34
            },
            {
              "index": 901,
              "start": 0,
              "end": 17
            },
            {
              "index": 904,
              "start": 4,
              "end": 19
            }
          ],
          "observation": "El invitado nombra al banco al formular una acusación. No muestra transferencias ni una resolución que la acredite.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-034": [
        {
          "range": [
            903,
            912
          ],
          "time": "00:31:32",
          "spans": [
            {
              "index": 904,
              "start": 4,
              "end": 19
            },
            {
              "index": 907,
              "start": 3,
              "end": 14
            },
            {
              "index": 911,
              "start": 27,
              "end": 37
            }
          ],
          "observation": "El apellido y el nombre de pila permiten reconocer a Emilio Botín. La historia de la entidad documenta su cargo, sin confirmar el préstamo relatado.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.santander.com/es/sobre-nosotros/nuestra-historia",
            "label": "Banco Santander · historia de la entidad"
          }
        }
      ],
      "cv26-edge-035": [
        {
          "range": [
            917,
            924
          ],
          "time": "00:32:10",
          "spans": [
            {
              "index": 917,
              "start": 25,
              "end": 38
            },
            {
              "index": 919,
              "start": 0,
              "end": 19
            },
            {
              "index": 920,
              "start": 28,
              "end": 39
            }
          ],
          "observation": "La alusión al importe remite a la operación que acaba de atribuir a los Pujol. Se refiere a locales, sin acreditar una participación societaria.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-136": [
        {
          "range": [
            881,
            893
          ],
          "time": "00:30:42",
          "spans": [
            {
              "index": 882,
              "start": 3,
              "end": 28
            },
            {
              "index": 889,
              "start": 27,
              "end": 36
            }
          ],
          "observation": "La conversación pasa de un miembro sin nombre de CiU a la familia Pujol. El vínculo de dirección de Jordi Pujol con CiU procede de la documentación política.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.rtve.es/play/videos/informativo-24h/jordi-pujol-dimite-como-presidente-honorifico-cdc-ciu-su-sueldo-vitalicio/2687216/",
            "label": "RTVE · cargos de Jordi Pujol en CDC y CiU"
          }
        }
      ],
      "cv26-ciu": [
        {
          "range": [
            882,
            883
          ],
          "time": "00:30:47",
          "spans": [
            {
              "index": 882,
              "start": 3,
              "end": 28
            }
          ],
          "observation": "El hablante desarrolla las siglas de la coalición en esta misma línea.",
          "support": "literal"
        }
      ],
      "cv26-ferraz": [
        {
          "range": [
            950,
            958
          ],
          "time": "00:33:22",
          "spans": [
            {
              "index": 953,
              "start": 0,
              "end": 33
            },
            {
              "index": 954,
              "start": 0,
              "end": 7
            },
            {
              "index": 955,
              "start": 9,
              "end": 15
            },
            {
              "index": 957,
              "start": 4,
              "end": 15
            }
          ],
          "observation": "El invitado sitúa la reunión en Ferraz y la asocia a la carta de Sánchez. La referencia de prensa identifica la sede del PSOE.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.eldebate.com/espana/20250605/leire-diez-dolset-entregaron-cerdan-audios-villarejo-reunion-secreta-celebrada-ferraz_304542.html",
            "label": "El Debate · versión de Patricia López sobre la entrega de audios"
          }
        }
      ],
      "cv26-edge-036": [
        {
          "range": [
            950,
            958
          ],
          "time": "00:33:22",
          "spans": [
            {
              "index": 953,
              "start": 0,
              "end": 33
            },
            {
              "index": 954,
              "start": 0,
              "end": 7
            },
            {
              "index": 955,
              "start": 9,
              "end": 15
            },
            {
              "index": 957,
              "start": 4,
              "end": 15
            }
          ],
          "observation": "El invitado sitúa la reunión en Ferraz y la asocia a la carta de Sánchez. La referencia de prensa identifica la sede del PSOE.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.eldebate.com/espana/20250605/leire-diez-dolset-entregaron-cerdan-audios-villarejo-reunion-secreta-celebrada-ferraz_304542.html",
            "label": "El Debate · versión de Patricia López sobre la entrega de audios"
          }
        }
      ],
      "cv26-edge-037": [
        {
          "range": [
            954,
            958
          ],
          "time": "00:33:34",
          "spans": [
            {
              "index": 954,
              "start": 0,
              "end": 7
            },
            {
              "index": 955,
              "start": 9,
              "end": 15
            },
            {
              "index": 956,
              "start": 8,
              "end": 14
            }
          ],
          "observation": "El relato vincula los audios a una persona cuyo apellido se transcribe con variantes. La asistencia de Pérez Dolset procede de su versión recogida en prensa.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.vozpopuli.com/tribunales/dolset-niega-su-reunion-con-sanchez-en-moncloa-pero-reconoce-que-queria-trasladarle-las-grabaciones-de-villarejo.html",
            "label": "Vozpópuli · versión de Pérez Dolset sobre la reunión"
          }
        }
      ],
      "cv26-edge-039": [
        {
          "range": [
            179,
            186
          ],
          "time": "00:06:11",
          "spans": [
            {
              "index": 179,
              "start": 24,
              "end": 39
            },
            {
              "index": 184,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "Aquí solo se identifica a la periodista al hablar del programa de televisión. La referencia sobre su participación en la reunión es periodística.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.eldebate.com/espana/20250605/leire-diez-dolset-entregaron-cerdan-audios-villarejo-reunion-secreta-celebrada-ferraz_304542.html",
            "label": "El Debate · versión de Patricia López sobre la entrega de audios"
          }
        },
        {
          "range": [
            952,
            958
          ],
          "time": "00:33:28",
          "spans": [
            {
              "index": 954,
              "start": 0,
              "end": 7
            },
            {
              "index": 955,
              "start": 9,
              "end": 15
            },
            {
              "index": 955,
              "start": 32,
              "end": 38
            }
          ],
          "observation": "Este es el encuentro al que remite la relación. La frase no nombra a Patricia López. La crónica recoge su versión sobre la entrega de los audios.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.eldebate.com/espana/20250605/leire-diez-dolset-entregaron-cerdan-audios-villarejo-reunion-secreta-celebrada-ferraz_304542.html",
            "label": "El Debate · versión de Patricia López sobre la entrega de audios"
          }
        }
      ],
      "cv26-edge-044": [
        {
          "range": [
            952,
            961
          ],
          "time": "00:33:28",
          "spans": [
            {
              "index": 954,
              "start": 0,
              "end": 7
            },
            {
              "index": 955,
              "start": 9,
              "end": 15
            },
            {
              "index": 955,
              "start": 19,
              "end": 38
            },
            {
              "index": 957,
              "start": 0,
              "end": 15
            },
            {
              "index": 959,
              "start": 5,
              "end": 17
            }
          ],
          "observation": "Villarejo distingue los audios y la nota que, según dice, se llevaron a la reunión. Su origen no queda probado.",
          "support": "testimonio"
        }
      ],
      "cv26-audios-medios": [
        {
          "range": [
            1705,
            1713
          ],
          "time": "01:00:46",
          "spans": [
            {
              "index": 1707,
              "start": 9,
              "end": 25
            },
            {
              "index": 1708,
              "start": 6,
              "end": 16
            },
            {
              "index": 1709,
              "start": 16,
              "end": 40
            },
            {
              "index": 1712,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "Villarejo reconstruye una denuncia que atribuye a Pérez. El enlace aporta contexto judicial y no acredita la supuesta exigencia.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.publico.es/politica/cloacas-interior-florentino-perez-director-cni-me-dijo-hiciera-caso-dosieres-villarejo-inventaba.html",
            "label": "Público · crónica declaración 14-11-2019"
          }
        }
      ],
      "cv26-edge-048": [
        {
          "range": [
            1705,
            1713
          ],
          "time": "01:00:46",
          "spans": [
            {
              "index": 1707,
              "start": 9,
              "end": 25
            },
            {
              "index": 1708,
              "start": 6,
              "end": 16
            },
            {
              "index": 1709,
              "start": 16,
              "end": 40
            },
            {
              "index": 1712,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "Villarejo reconstruye una denuncia que atribuye a Pérez. El enlace aporta contexto judicial y no acredita la supuesta exigencia.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.publico.es/politica/cloacas-interior-florentino-perez-director-cni-me-dijo-hiciera-caso-dosieres-villarejo-inventaba.html",
            "label": "Público · crónica declaración 14-11-2019"
          }
        },
        {
          "range": [
            1753,
            1760
          ],
          "time": "01:02:43",
          "spans": [
            {
              "index": 1754,
              "start": 22,
              "end": 36
            },
            {
              "index": 1755,
              "start": 18,
              "end": 38
            },
            {
              "index": 1758,
              "start": 2,
              "end": 20
            }
          ],
          "observation": "El invitado dramatiza un supuesto cambio de posición. No es una cita judicial literal de Pérez.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-045": [
        {
          "range": [
            1713,
            1720
          ],
          "time": "01:01:08",
          "spans": [
            {
              "index": 1715,
              "start": 0,
              "end": 25
            },
            {
              "index": 1716,
              "start": 6,
              "end": 22
            },
            {
              "index": 1717,
              "start": 10,
              "end": 31
            },
            {
              "index": 1719,
              "start": 0,
              "end": 11
            }
          ],
          "observation": "Villarejo identifica dos medios al reconstruir la denuncia. La información judicial permite contrastar el archivo de la pieza. No se establece responsabilidad de los directores.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.europapress.es/nacional/noticia-juez-archiva-investigacion-contra-moncloacom-confidencial-extorsion-caso-villarejo-20200130190656.html",
            "label": "Europa Press · archivo pieza 19 30-01-2020"
          }
        },
        {
          "range": [
            1741,
            1748
          ],
          "time": "01:02:16",
          "spans": [
            {
              "index": 1741,
              "start": 4,
              "end": 29
            },
            {
              "index": 1746,
              "start": 17,
              "end": 28
            },
            {
              "index": 1747,
              "start": 4,
              "end": 16
            }
          ],
          "observation": "El invitado vuelve a mencionar juntos a los dos medios al hablar de la tramitación de la causa.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.europapress.es/nacional/noticia-juez-archiva-investigacion-contra-moncloacom-confidencial-extorsion-caso-villarejo-20200130190656.html",
            "label": "Europa Press · archivo pieza 19 30-01-2020"
          }
        }
      ],
      "cv26-edge-046": [
        {
          "range": [
            1713,
            1720
          ],
          "time": "01:01:08",
          "spans": [
            {
              "index": 1715,
              "start": 0,
              "end": 25
            },
            {
              "index": 1716,
              "start": 6,
              "end": 22
            },
            {
              "index": 1717,
              "start": 10,
              "end": 31
            },
            {
              "index": 1719,
              "start": 0,
              "end": 11
            }
          ],
          "observation": "Villarejo identifica dos medios al reconstruir la denuncia. La información judicial permite contrastar el archivo de la pieza. No se establece responsabilidad de los directores.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.europapress.es/nacional/noticia-juez-archiva-investigacion-contra-moncloacom-confidencial-extorsion-caso-villarejo-20200130190656.html",
            "label": "Europa Press · archivo pieza 19 30-01-2020"
          }
        },
        {
          "range": [
            1741,
            1748
          ],
          "time": "01:02:16",
          "spans": [
            {
              "index": 1741,
              "start": 4,
              "end": 29
            },
            {
              "index": 1746,
              "start": 17,
              "end": 28
            },
            {
              "index": 1747,
              "start": 4,
              "end": 16
            }
          ],
          "observation": "El invitado vuelve a mencionar juntos a los dos medios al hablar de la tramitación de la causa.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.europapress.es/nacional/noticia-juez-archiva-investigacion-contra-moncloacom-confidencial-extorsion-caso-villarejo-20200130190656.html",
            "label": "Europa Press · archivo pieza 19 30-01-2020"
          }
        }
      ],
      "cv26-edge-047": [
        {
          "range": [
            1730,
            1741
          ],
          "time": "01:01:49",
          "spans": [
            {
              "index": 1733,
              "start": 16,
              "end": 39
            },
            {
              "index": 1734,
              "start": 4,
              "end": 28
            },
            {
              "index": 1735,
              "start": 17,
              "end": 24
            },
            {
              "index": 1736,
              "start": 9,
              "end": 17
            },
            {
              "index": 1738,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "El propio entrevistado interpreta una referencia anónima como alusión a Ferreras. Es una atribución indirecta.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-127": [
        {
          "range": [
            3462,
            3471
          ],
          "time": "02:03:11",
          "spans": [
            {
              "index": 3464,
              "start": 0,
              "end": 7
            },
            {
              "index": 3465,
              "start": 21,
              "end": 34
            },
            {
              "index": 3466,
              "start": 0,
              "end": 5
            },
            {
              "index": 3470,
              "start": 13,
              "end": 30
            }
          ],
          "observation": "El invitado cuenta que tras salir de prisión pidió a las cámaras que dejaran de esperarlo ante su casa. El nombre del canal ocupa dos líneas.",
          "support": "literal"
        }
      ],
      "cv26-edge-126": [
        {
          "range": [
            3700,
            3710
          ],
          "time": "02:11:43",
          "spans": [
            {
              "index": 3702,
              "start": 0,
              "end": 17
            },
            {
              "index": 3705,
              "start": 17,
              "end": 34
            },
            {
              "index": 3707,
              "start": 0,
              "end": 36
            }
          ],
          "observation": "Relaciona una portada de El Mundo con su informe sobre las escuchas. La referencia documental concierne a la nota interna, no a la fecha exacta de la portada.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://elpais.com/diario/1995/06/25/espana/804031205_850215.html",
            "label": "El País · nota interna 05-12-1994, crónica 25-06-1995"
          }
        },
        {
          "range": [
            4051,
            4057
          ],
          "time": "02:24:08",
          "spans": [
            {
              "index": 4051,
              "start": 27,
              "end": 34
            },
            {
              "index": 4052,
              "start": 3,
              "end": 16
            },
            {
              "index": 4053,
              "start": 0,
              "end": 34
            }
          ],
          "observation": "El invitado recuerda una petición de contacto con un periodista y la relaciona con otra portada sobre Francia.",
          "support": "testimonio"
        }
      ],
      "cv26-saunas": [
        {
          "range": [
            964,
            972
          ],
          "time": "00:33:58",
          "spans": [
            {
              "index": 966,
              "start": 14,
              "end": 23
            },
            {
              "index": 968,
              "start": 7,
              "end": 31
            },
            {
              "index": 969,
              "start": 0,
              "end": 19
            },
            {
              "index": 970,
              "start": 18,
              "end": 28
            },
            {
              "index": 971,
              "start": 0,
              "end": 10
            }
          ],
          "observation": "El invitado atribuye al suegro la condición de fuente. La mención de micrófonos se formula como pregunta. Esos dos elementos deben distinguirse.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.newtral.es/saunas-suegro-sanchez/20250715/",
            "label": "Newtral · contraste de autos y contexto, 15-07-2025"
          }
        },
        {
          "range": [
            1108,
            1117
          ],
          "time": "00:39:15",
          "spans": [
            {
              "index": 1108,
              "start": 13,
              "end": 36
            },
            {
              "index": 1110,
              "start": 16,
              "end": 31
            },
            {
              "index": 1114,
              "start": 22,
              "end": 39
            },
            {
              "index": 1116,
              "start": 9,
              "end": 30
            }
          ],
          "observation": "El entrevistado explica el funcionamiento que atribuye a unos equipos de grabación. No muestra en este pasaje las grabaciones.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-053": [
        {
          "range": [
            978,
            986
          ],
          "time": "00:34:23",
          "spans": [
            {
              "index": 979,
              "start": 13,
              "end": 23
            },
            {
              "index": 980,
              "start": 0,
              "end": 16
            },
            {
              "index": 981,
              "start": 0,
              "end": 12
            },
            {
              "index": 984,
              "start": 0,
              "end": 34
            },
            {
              "index": 985,
              "start": 5,
              "end": 24
            }
          ],
          "observation": "Villarejo identifica al coautor y dice que el libro reproduce la nota. La ficha bibliográfica acredita la obra, sin validar su contenido.",
          "support": "literal",
          "documentEvidence": {
            "url": "https://www.casadellibro.com/libro-las-saunas-la-filmoteca-secreta-en-poder-de-pedro-sanchez/9798275864502/17893728",
            "label": "Casa del Libro · ficha bibliográfica"
          }
        },
        {
          "range": [
            1206,
            1209
          ],
          "time": "00:42:40",
          "spans": [
            {
              "index": 1206,
              "start": 13,
              "end": 40
            },
            {
              "index": 1207,
              "start": 4,
              "end": 22
            }
          ],
          "observation": "El invitado se atribuye la elaboración del informe y lo fecha en 2014.",
          "support": "literal"
        }
      ],
      "cv26-edge-054": [
        {
          "range": [
            978,
            986
          ],
          "time": "00:34:23",
          "spans": [
            {
              "index": 979,
              "start": 13,
              "end": 23
            },
            {
              "index": 980,
              "start": 0,
              "end": 16
            },
            {
              "index": 981,
              "start": 0,
              "end": 12
            },
            {
              "index": 984,
              "start": 0,
              "end": 34
            },
            {
              "index": 985,
              "start": 5,
              "end": 24
            }
          ],
          "observation": "Villarejo identifica al coautor y dice que el libro reproduce la nota. La ficha bibliográfica acredita la obra, sin validar su contenido.",
          "support": "literal",
          "documentEvidence": {
            "url": "https://www.casadellibro.com/libro-las-saunas-la-filmoteca-secreta-en-poder-de-pedro-sanchez/9798275864502/17893728",
            "label": "Casa del Libro · ficha bibliográfica"
          }
        }
      ],
      "cv26-franco": [
        {
          "range": [
            995,
            996
          ],
          "time": "00:34:56",
          "spans": [
            {
              "index": 995,
              "start": 9,
              "end": 31
            }
          ],
          "observation": "Villarejo utiliza la muerte de Franco como referencia temporal al hablar de cambios sociales.",
          "support": "literal"
        }
      ],
      "cv26-primarias": [
        {
          "range": [
            1318,
            1329
          ],
          "time": "00:46:48",
          "spans": [
            {
              "index": 1320,
              "start": 13,
              "end": 33
            },
            {
              "index": 1321,
              "start": 0,
              "end": 6
            },
            {
              "index": 1323,
              "start": 3,
              "end": 20
            },
            {
              "index": 1326,
              "start": 10,
              "end": 19
            },
            {
              "index": 1327,
              "start": 32,
              "end": 38
            },
            {
              "index": 1328,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El diálogo pasa de grabaciones a una pregunta sobre dinero. La respuesta relaciona ambos temas con las primarias, sin mostrar un movimiento bancario que los conecte.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://elpais.com/politica/2017/03/28/actualidad/1490686282_840601.html",
            "label": "El País · 28-03-2017"
          }
        }
      ],
      "cv26-edge-055": [
        {
          "range": [
            1318,
            1329
          ],
          "time": "00:46:48",
          "spans": [
            {
              "index": 1320,
              "start": 13,
              "end": 33
            },
            {
              "index": 1321,
              "start": 0,
              "end": 6
            },
            {
              "index": 1323,
              "start": 3,
              "end": 20
            },
            {
              "index": 1326,
              "start": 10,
              "end": 19
            },
            {
              "index": 1327,
              "start": 32,
              "end": 38
            },
            {
              "index": 1328,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El diálogo pasa de grabaciones a una pregunta sobre dinero. La respuesta relaciona ambos temas con las primarias, sin mostrar un movimiento bancario que los conecte.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://elpais.com/politica/2017/03/28/actualidad/1490686282_840601.html",
            "label": "El País · 28-03-2017"
          }
        }
      ],
      "cv26-edge-056": [
        {
          "range": [
            1306,
            1317
          ],
          "time": "00:46:22",
          "spans": [
            {
              "index": 1308,
              "start": 0,
              "end": 13
            },
            {
              "index": 1313,
              "start": 0,
              "end": 10
            },
            {
              "index": 1314,
              "start": 0,
              "end": 35
            }
          ],
          "observation": "Identifica al político y presenta su interpretación como una convicción atribuida a sus fuentes. La hipótesis de financiación se desarrolla después.",
          "support": "testimonio"
        },
        {
          "range": [
            1322,
            1338
          ],
          "time": "00:46:56",
          "spans": [
            {
              "index": 1323,
              "start": 3,
              "end": 20
            },
            {
              "index": 1326,
              "start": 10,
              "end": 19
            },
            {
              "index": 1330,
              "start": 9,
              "end": 16
            },
            {
              "index": 1334,
              "start": 21,
              "end": 33
            },
            {
              "index": 1336,
              "start": 0,
              "end": 11
            }
          ],
          "observation": "Describe un supuesto sistema de aportaciones. La comparecencia sobre Bancal de Rosas sirve para contrastar la financiación, sin dar por acreditada la acusación.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.senado.es/web/composicionorganizacion/senadores/composicionsenado/fichasenador/intervencionessenador/index.html?id1=10089&lang=va_ES&legis=12&tipo=715",
            "label": "Senado · sesión 18"
          }
        }
      ],
      "cv26-edge-057": [
        {
          "range": [
            1326,
            1329
          ],
          "time": "00:47:05",
          "spans": [
            {
              "index": 1326,
              "start": 10,
              "end": 19
            },
            {
              "index": 1327,
              "start": 32,
              "end": 38
            },
            {
              "index": 1328,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "Se nombra el proceso de primarias y la plataforma de financiación. La documentación lo sitúa en el PSOE.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://elpais.com/politica/2017/03/28/actualidad/1490686282_840601.html",
            "label": "El País · 28-03-2017"
          }
        },
        {
          "range": [
            1337,
            1342
          ],
          "time": "00:47:38",
          "spans": [
            {
              "index": 1337,
              "start": 20,
              "end": 36
            },
            {
              "index": 1338,
              "start": 0,
              "end": 4
            },
            {
              "index": 1338,
              "start": 12,
              "end": 31
            }
          ],
          "observation": "El invitado pone una objeción sobre los gastos en boca de otra facción del PSOE.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-058": [
        {
          "range": [
            1351,
            1357
          ],
          "time": "00:48:10",
          "spans": [
            {
              "index": 1352,
              "start": 0,
              "end": 21
            },
            {
              "index": 1353,
              "start": 20,
              "end": 35
            },
            {
              "index": 1354,
              "start": 0,
              "end": 17
            },
            {
              "index": 1355,
              "start": 22,
              "end": 39
            }
          ],
          "observation": "Afirma que mantenía una buena relación con Rubalcaba. Esa afirmación no documenta una entrega de informes.",
          "support": "testimonio"
        },
        {
          "range": [
            1372,
            1380
          ],
          "time": "00:48:53",
          "spans": [
            {
              "index": 1373,
              "start": 0,
              "end": 11
            },
            {
              "index": 1375,
              "start": 8,
              "end": 33
            },
            {
              "index": 1377,
              "start": 9,
              "end": 19
            },
            {
              "index": 1378,
              "start": 12,
              "end": 27
            }
          ],
          "observation": "Al referirse a peticiones de información habla del entorno del político y evita concretar el contenido.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-059": [
        {
          "range": [
            1306,
            1313
          ],
          "time": "00:46:22",
          "spans": [
            {
              "index": 1308,
              "start": 0,
              "end": 13
            },
            {
              "index": 1310,
              "start": 0,
              "end": 9
            },
            {
              "index": 1311,
              "start": 0,
              "end": 17
            }
          ],
          "observation": "Este es el primer término de la comparación editorial. Se recoge un juicio del entrevistado sobre Sánchez.",
          "support": "contexto"
        },
        {
          "range": [
            1355,
            1365
          ],
          "time": "00:48:18",
          "spans": [
            {
              "index": 1355,
              "start": 30,
              "end": 39
            },
            {
              "index": 1356,
              "start": 18,
              "end": 30
            },
            {
              "index": 1359,
              "start": 11,
              "end": 27
            },
            {
              "index": 1363,
              "start": 14,
              "end": 29
            }
          ],
          "observation": "La valoración de Rubalcaba aporta el segundo término de la comparación. Contrastar ambos juicios no implica una actuación conjunta.",
          "support": "contexto"
        }
      ],
      "cv26-confidencial": [
        {
          "range": [
            1746,
            1748
          ],
          "time": "01:02:28",
          "spans": [
            {
              "index": 1746,
              "start": 17,
              "end": 28
            },
            {
              "index": 1747,
              "start": 0,
              "end": 16
            }
          ],
          "observation": "El nombre del segundo medio se lee en la continuación de la frase que enumera los dos.",
          "support": "literal",
          "documentEvidence": {
            "url": "https://www.europapress.es/nacional/noticia-juez-archiva-investigacion-contra-moncloacom-confidencial-extorsion-caso-villarejo-20200130190656.html",
            "label": "Europa Press · archivo pieza 19 30-01-2020"
          }
        }
      ],
      "cv26-sabiniano-gomez": [
        {
          "range": [
            964,
            970
          ],
          "time": "00:33:58",
          "spans": [
            {
              "index": 966,
              "start": 14,
              "end": 23
            },
            {
              "index": 968,
              "start": 7,
              "end": 16
            },
            {
              "index": 969,
              "start": 0,
              "end": 19
            }
          ],
          "observation": "La entrevista usa el parentesco. La crónica identifica a Sabiniano Gómez como suegro del presidente. Su supuesto papel de fuente procede del testimonio.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.newtral.es/saunas-suegro-sanchez/20250715/",
            "label": "Newtral · identificación familiar y contexto judicial"
          }
        }
      ],
      "cv26-edge-050": [
        {
          "range": [
            964,
            970
          ],
          "time": "00:33:58",
          "spans": [
            {
              "index": 966,
              "start": 14,
              "end": 23
            },
            {
              "index": 968,
              "start": 7,
              "end": 16
            },
            {
              "index": 969,
              "start": 0,
              "end": 19
            }
          ],
          "observation": "La entrevista usa el parentesco. La crónica identifica a Sabiniano Gómez como suegro del presidente. Su supuesto papel de fuente procede del testimonio.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.newtral.es/saunas-suegro-sanchez/20250715/",
            "label": "Newtral · identificación familiar y contexto judicial"
          }
        }
      ],
      "cv26-begona-gomez": [
        {
          "range": [
            1183,
            1184
          ],
          "time": "00:41:59",
          "spans": [
            {
              "index": 1183,
              "start": 0,
              "end": 38
            }
          ],
          "observation": "Se nombra a Begoña y se menciona a su padre. La documentación completa los apellidos y el nombre del padre. La gestión de cuentas es una afirmación del invitado.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.newtral.es/saunas-suegro-sanchez/20250715/",
            "label": "Newtral · identificación familiar y contexto judicial"
          }
        }
      ],
      "cv26-edge-051": [
        {
          "range": [
            1183,
            1184
          ],
          "time": "00:41:59",
          "spans": [
            {
              "index": 1183,
              "start": 0,
              "end": 38
            }
          ],
          "observation": "Se nombra a Begoña y se menciona a su padre. La documentación completa los apellidos y el nombre del padre. La gestión de cuentas es una afirmación del invitado.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.newtral.es/saunas-suegro-sanchez/20250715/",
            "label": "Newtral · identificación familiar y contexto judicial"
          }
        }
      ],
      "cv26-edge-052": [
        {
          "range": [
            1052,
            1056
          ],
          "time": "00:37:05",
          "spans": [
            {
              "index": 1052,
              "start": 20,
              "end": 27
            },
            {
              "index": 1053,
              "start": 6,
              "end": 33
            }
          ],
          "observation": "La expresión identifica el parentesco. La referencia complementaria precisa los nombres de Begoña Gómez y Pedro Sánchez.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.newtral.es/saunas-suegro-sanchez/20250715/",
            "label": "Newtral · identificación familiar y contexto judicial"
          }
        }
      ],
      "cv26-edge-135": [
        {
          "range": [
            1224,
            1228
          ],
          "time": "00:43:19",
          "spans": [
            {
              "index": 1224,
              "start": 28,
              "end": 33
            },
            {
              "index": 1225,
              "start": 0,
              "end": 39
            }
          ],
          "observation": "Villarejo nombra al político y al partido. La elección como secretario general está documentada aparte.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20170521/directo-elecciones-primarias-del-psoe/1549221.shtml",
            "label": "RTVE · elección de Pedro Sánchez en las primarias"
          }
        }
      ],
      "cv26-edge-060": [
        {
          "range": [
            1242,
            1252
          ],
          "time": "00:43:57",
          "spans": [
            {
              "index": 1243,
              "start": 0,
              "end": 7
            },
            {
              "index": 1250,
              "start": 14,
              "end": 36
            },
            {
              "index": 1251,
              "start": 0,
              "end": 30
            }
          ],
          "observation": "Villarejo vincula la operación con la investigación de las cuentas de Bárcenas. Su valoración sobre las autorizaciones es parte del testimonio.",
          "support": "literal",
          "documentEvidence": {
            "url": "https://www.congreso.es/backoffice_doc/prensa/notas_prensa/87915_1643879930633.pdf",
            "label": "Congreso de los Diputados · informe y documentación de comisión sobre Kitchen"
          }
        },
        {
          "range": [
            3531,
            3540
          ],
          "time": "02:05:36",
          "spans": [
            {
              "index": 3532,
              "start": 0,
              "end": 7
            },
            {
              "index": 3535,
              "start": 3,
              "end": 20
            },
            {
              "index": 3536,
              "start": 0,
              "end": 11
            },
            {
              "index": 3539,
              "start": 17,
              "end": 32
            }
          ],
          "observation": "El invitado expone su hipótesis sobre el origen de la denominación y el papel de Bárcenas. No la presenta aquí con pruebas.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-061": [
        {
          "range": [
            3497,
            3506
          ],
          "time": "02:04:19",
          "spans": [
            {
              "index": 3498,
              "start": 0,
              "end": 18
            },
            {
              "index": 3499,
              "start": 0,
              "end": 10
            },
            {
              "index": 3504,
              "start": 8,
              "end": 27
            }
          ],
          "observation": "El presentador pregunta por Rajoy y la respuesta relaciona su actuación con la búsqueda de dinero. La atribución es del invitado.",
          "support": "testimonio"
        },
        {
          "range": [
            3517,
            3529
          ],
          "time": "02:05:01",
          "spans": [
            {
              "index": 3518,
              "start": 21,
              "end": 26
            },
            {
              "index": 3520,
              "start": 0,
              "end": 13
            },
            {
              "index": 3522,
              "start": 0,
              "end": 28
            },
            {
              "index": 3527,
              "start": 0,
              "end": 23
            }
          ],
          "observation": "El entrevistado atribuye a Rajoy una intención. Él mismo precisa que no oyó las supuestas grabaciones.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-062": [
        {
          "range": [
            3588,
            3598
          ],
          "time": "02:07:46",
          "spans": [
            {
              "index": 3588,
              "start": 16,
              "end": 35
            },
            {
              "index": 3591,
              "start": 4,
              "end": 20
            },
            {
              "index": 3596,
              "start": 24,
              "end": 38
            }
          ],
          "observation": "Villarejo reconstruye palabras de Cospedal. El documento enlazado permite contrastar su situación procesal sin convertir ese relato en un encargo acreditado.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://efe.com/espana/2026-11-23/dolores-cospedal-imputada-caso-kitchen-audios-villarejo/",
            "label": "EFE · rechazo de nueva imputación 23-11-2026"
          }
        }
      ],
      "cv26-fernandez-diaz": [
        {
          "range": [
            1242,
            1252
          ],
          "time": "00:43:57",
          "spans": [
            {
              "index": 1243,
              "start": 0,
              "end": 7
            },
            {
              "index": 1251,
              "start": 22,
              "end": 30
            }
          ],
          "observation": "Se identifican el procedimiento y Bárcenas. El nombre del ministro y su vínculo institucional con la operación proceden del informe parlamentario recogido por RTVE. No se le nombra aquí.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20220204/congreso-ratifica-rajoy-conocia-espionaje-operacion-kitchen-barcenas-pp/2280700.shtml",
            "label": "RTVE · conclusiones de la comisión parlamentaria sobre Kitchen"
          }
        }
      ],
      "cv26-edge-063": [
        {
          "range": [
            1242,
            1252
          ],
          "time": "00:43:57",
          "spans": [
            {
              "index": 1243,
              "start": 0,
              "end": 7
            },
            {
              "index": 1251,
              "start": 22,
              "end": 30
            }
          ],
          "observation": "Se identifican el procedimiento y Bárcenas. El nombre del ministro y su vínculo institucional con la operación proceden del informe parlamentario recogido por RTVE. No se le nombra aquí.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20220204/congreso-ratifica-rajoy-conocia-espionaje-operacion-kitchen-barcenas-pp/2280700.shtml",
            "label": "RTVE · conclusiones de la comisión parlamentaria sobre Kitchen"
          }
        }
      ],
      "cv26-francisco-martinez": [
        {
          "range": [
            1213,
            1221
          ],
          "time": "00:42:56",
          "spans": [
            {
              "index": 1214,
              "start": 31,
              "end": 37
            },
            {
              "index": 1216,
              "start": 16,
              "end": 36
            },
            {
              "index": 1219,
              "start": 0,
              "end": 21
            }
          ],
          "observation": "La transcripción da el cargo y el contenido de la conversación. La resolución comentada identifica al interlocutor como Francisco Martínez.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://elpais.com/espana/2024-07-17/la-audiencia-nacional-reprocha-la-deplorable-utilizacion-partidista-de-informacion-que-hizo-la-policia-de-rajoy.html",
            "label": "El País · crónica de la resolución de junio de 2024"
          }
        }
      ],
      "cv26-edge-064": [
        {
          "range": [
            1216,
            1223
          ],
          "time": "00:43:03",
          "spans": [
            {
              "index": 1216,
              "start": 16,
              "end": 36
            },
            {
              "index": 1219,
              "start": 13,
              "end": 21
            },
            {
              "index": 1220,
              "start": 6,
              "end": 11
            }
          ],
          "observation": "La conversación que se menciona aquí trata de otro asunto. Ayuda a identificar al secretario de Estado y no prueba una orden en Kitchen.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://elpais.com/espana/2024-07-17/la-audiencia-nacional-reprocha-la-deplorable-utilizacion-partidista-de-informacion-que-hizo-la-policia-de-rajoy.html",
            "label": "El País · crónica del auto de 28 de junio"
          }
        },
        {
          "range": [
            1242,
            1252
          ],
          "time": "00:43:57",
          "spans": [
            {
              "index": 1243,
              "start": 0,
              "end": 7
            },
            {
              "index": 1251,
              "start": 22,
              "end": 30
            }
          ],
          "observation": "El papel de Francisco Martínez en la investigación de Kitchen procede del contexto parlamentario. En este pasaje solo se nombran la operación y la persona investigada.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20220204/congreso-ratifica-rajoy-conocia-espionaje-operacion-kitchen-barcenas-pp/2280700.shtml",
            "label": "RTVE · conclusiones de la comisión parlamentaria sobre Kitchen"
          }
        }
      ],
      "cv26-edge-065": [
        {
          "range": [
            3531,
            3540
          ],
          "time": "02:05:36",
          "spans": [
            {
              "index": 3532,
              "start": 0,
              "end": 7
            },
            {
              "index": 3535,
              "start": 12,
              "end": 20
            },
            {
              "index": 3539,
              "start": 5,
              "end": 32
            }
          ],
          "observation": "Villarejo vincula la operación con una supuesta presión sobre el PP. Esa interpretación pertenece al entrevistado.",
          "support": "literal"
        }
      ],
      "cv26-edge-066": [
        {
          "range": [
            3535,
            3540
          ],
          "time": "02:05:46",
          "spans": [
            {
              "index": 3535,
              "start": 12,
              "end": 20
            },
            {
              "index": 3539,
              "start": 17,
              "end": 32
            }
          ],
          "observation": "Aparecen juntos Bárcenas y el partido. El cargo de extesorero se identifica en la referencia parlamentaria.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20220204/congreso-ratifica-rajoy-conocia-espionaje-operacion-kitchen-barcenas-pp/2280700.shtml",
            "label": "RTVE · conclusiones de la comisión parlamentaria sobre Kitchen"
          }
        }
      ],
      "cv26-edge-067": [
        {
          "range": [
            3588,
            3593
          ],
          "time": "02:07:46",
          "spans": [
            {
              "index": 3588,
              "start": 27,
              "end": 35
            },
            {
              "index": 3591,
              "start": 4,
              "end": 20
            }
          ],
          "observation": "El invitado atribuye a Cospedal unas palabras sobre Mariano. La composición del comité del PP acredita la relación orgánica, sin confirmar esa conversación.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20120218/listado-del-comite-ejecutivo-nacional-del-pp/499157.shtml",
            "label": "RTVE · comité ejecutivo del PP de 2012"
          }
        }
      ],
      "cv26-castor": [
        {
          "range": [
            1436,
            1441
          ],
          "time": "00:51:21",
          "spans": [
            {
              "index": 1437,
              "start": 0,
              "end": 6
            },
            {
              "index": 1437,
              "start": 30,
              "end": 40
            },
            {
              "index": 1438,
              "start": 0,
              "end": 5
            },
            {
              "index": 1439,
              "start": 14,
              "end": 33
            }
          ],
          "observation": "El invitado vincula el proyecto a Florentino Pérez y habla del riesgo de inyección. La concesión documenta la sociedad titular. No prueba responsabilidad personal.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-9760",
            "label": "BOE · RD 855/2008"
          }
        }
      ],
      "cv26-edge-068": [
        {
          "range": [
            1436,
            1441
          ],
          "time": "00:51:21",
          "spans": [
            {
              "index": 1437,
              "start": 0,
              "end": 6
            },
            {
              "index": 1437,
              "start": 30,
              "end": 40
            },
            {
              "index": 1438,
              "start": 0,
              "end": 5
            },
            {
              "index": 1439,
              "start": 14,
              "end": 33
            }
          ],
          "observation": "El invitado vincula el proyecto a Florentino Pérez y habla del riesgo de inyección. La concesión documenta la sociedad titular. No prueba responsabilidad personal.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-9760",
            "label": "BOE · RD 855/2008"
          }
        }
      ],
      "cv26-edge-069": [
        {
          "range": [
            1437,
            1448
          ],
          "time": "00:51:23",
          "spans": [
            {
              "index": 1437,
              "start": 0,
              "end": 6
            },
            {
              "index": 1441,
              "start": 4,
              "end": 29
            },
            {
              "index": 1443,
              "start": 9,
              "end": 23
            },
            {
              "index": 1444,
              "start": 9,
              "end": 14
            }
          ],
          "observation": "La forma coloquial del nombre se interpreta como una alusión a José Blanco. La referencia biográfica no confirma la decisión que le imputa el invitado.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20110711/jose-blanco-voz-del-gobierno-zapatero/260676.shtml",
            "label": "RTVE · perfil de José Blanco"
          }
        }
      ],
      "cv26-yak": [
        {
          "range": [
            2493,
            2506
          ],
          "time": "01:28:37",
          "spans": [
            {
              "index": 2494,
              "start": 4,
              "end": 14
            },
            {
              "index": 2496,
              "start": 0,
              "end": 20
            },
            {
              "index": 2500,
              "start": 4,
              "end": 12
            },
            {
              "index": 2504,
              "start": 0,
              "end": 23
            }
          ],
          "observation": "El entrevistado dice que recibió un encargo y compara costes. La referencia del accidente no acredita la diferencia económica que alega.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.boe.es/buscar/doc.php?id=CE-D-2016-481",
            "label": "Consejo de Estado · dictamen 481/2016"
          }
        }
      ],
      "cv26-edge-094": [
        {
          "range": [
            2485,
            2497
          ],
          "time": "01:28:17",
          "spans": [
            {
              "index": 2486,
              "start": 12,
              "end": 32
            },
            {
              "index": 2489,
              "start": 0,
              "end": 21
            },
            {
              "index": 2492,
              "start": 0,
              "end": 23
            },
            {
              "index": 2494,
              "start": 4,
              "end": 14
            },
            {
              "index": 2496,
              "start": 0,
              "end": 20
            }
          ],
          "observation": "Villarejo dice que recibió un encargo de una persona a la que describe como ministro de Justicia y cuyo nombre no recuerda. No identifica a Bono como autor del encargo.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.congreso.es/es/publicaciones-organo?_publicaciones_id_texto=SEC200512210260.CODI.&_publicaciones_legislatura=VIII&_publicaciones_mode=mostrarTextoIntegro&_publicaciones_texto=&p_p_id=publicaciones&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal",
            "label": "Senado · Comisión de Defensa 21-12-2005"
          }
        },
        {
          "range": [
            2521,
            2530
          ],
          "time": "01:29:32",
          "spans": [
            {
              "index": 2521,
              "start": 22,
              "end": 34
            },
            {
              "index": 2525,
              "start": 0,
              "end": 13
            },
            {
              "index": 2526,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "La mención expresa de Bono se refiere al relato de un libro sobre las facturas. Su intervención sobre el Yak-42 consta también en el Senado.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.congreso.es/es/publicaciones-organo?_publicaciones_id_texto=SEC200512210260.CODI.&_publicaciones_legislatura=VIII&_publicaciones_mode=mostrarTextoIntegro&_publicaciones_texto=&p_p_id=publicaciones&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal",
            "label": "Senado · Comisión de Defensa 21-12-2005"
          }
        }
      ],
      "cv26-edge-095": [
        {
          "range": [
            2495,
            2505
          ],
          "time": "01:28:41",
          "spans": [
            {
              "index": 2496,
              "start": 0,
              "end": 20
            },
            {
              "index": 2500,
              "start": 4,
              "end": 12
            },
            {
              "index": 2503,
              "start": 0,
              "end": 22
            }
          ],
          "observation": "La entrevista discute el coste del vuelo. El dictamen del Consejo de Estado aporta el contexto de la contratación por Defensa. Las cifras citadas son las del invitado.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.boe.es/buscar/doc.php?id=CE-D-2016-481",
            "label": "Consejo de Estado · dictamen 481/2016"
          }
        }
      ],
      "cv26-jose-blanco": [
        {
          "range": [
            1443,
            1444
          ],
          "time": "00:51:39",
          "spans": [
            {
              "index": 1443,
              "start": 9,
              "end": 23
            }
          ],
          "observation": "La grafía del nombre en el subtítulo se interpreta por el apellido y el contexto político. No es una mención literal del nombre de pila.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20110711/jose-blanco-voz-del-gobierno-zapatero/260676.shtml",
            "label": "RTVE · perfil de José Blanco"
          }
        }
      ],
      "cv26-jano": [
        {
          "range": [
            2062,
            2070
          ],
          "time": "01:12:46",
          "spans": [
            {
              "index": 2062,
              "start": 31,
              "end": 38
            },
            {
              "index": 2063,
              "start": 0,
              "end": 4
            },
            {
              "index": 2067,
              "start": 9,
              "end": 35
            }
          ],
          "observation": "El entrevistado nombra el archivo y describe su organización. La comparecencia en el Congreso es otra declaración del mismo testigo.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.congreso.es/es/publicaciones-organo?_publicaciones_id_texto=DSCD-14-CI-14.CODI.&_publicaciones_legislatura=XIV&_publicaciones_mode=mostrarTextoIntegro&_publicaciones_texto=&p_p_id=publicaciones&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal",
            "label": "Congreso · comparecencia Villarejo 27-05-2021"
          }
        },
        {
          "range": [
            2097,
            2108
          ],
          "time": "01:14:07",
          "spans": [
            {
              "index": 2097,
              "start": 5,
              "end": 16
            },
            {
              "index": 2100,
              "start": 30,
              "end": 36
            },
            {
              "index": 2104,
              "start": 0,
              "end": 16
            },
            {
              "index": 2105,
              "start": 17,
              "end": 27
            },
            {
              "index": 2106,
              "start": 0,
              "end": 16
            }
          ],
          "observation": "El invitado pasa del archivo a una supuesta subcarpeta. Menciona su nombre y sugiere su uso. No exhibe el fichero ni identifica a la Fiscalía Anticorrupción como destinataria.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.congreso.es/es/publicaciones-organo?_publicaciones_id_texto=DSCD-14-CI-18.CODI.&_publicaciones_legislatura=XIV&_publicaciones_mode=mostrarTextoIntegro&_publicaciones_texto=&p_p_id=publicaciones&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal",
            "label": "Congreso · comparecencia Villarejo 20-10-2021"
          }
        }
      ],
      "cv26-edge-130": [
        {
          "range": [
            2062,
            2070
          ],
          "time": "01:12:46",
          "spans": [
            {
              "index": 2062,
              "start": 31,
              "end": 38
            },
            {
              "index": 2063,
              "start": 0,
              "end": 4
            },
            {
              "index": 2067,
              "start": 9,
              "end": 35
            }
          ],
          "observation": "El entrevistado nombra el archivo y describe su organización. La comparecencia en el Congreso es otra declaración del mismo testigo.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.congreso.es/es/publicaciones-organo?_publicaciones_id_texto=DSCD-14-CI-14.CODI.&_publicaciones_legislatura=XIV&_publicaciones_mode=mostrarTextoIntegro&_publicaciones_texto=&p_p_id=publicaciones&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal",
            "label": "Congreso · comparecencia Villarejo 27-05-2021"
          }
        },
        {
          "range": [
            2097,
            2108
          ],
          "time": "01:14:07",
          "spans": [
            {
              "index": 2097,
              "start": 5,
              "end": 16
            },
            {
              "index": 2100,
              "start": 30,
              "end": 36
            },
            {
              "index": 2104,
              "start": 0,
              "end": 16
            },
            {
              "index": 2105,
              "start": 17,
              "end": 27
            },
            {
              "index": 2106,
              "start": 0,
              "end": 16
            }
          ],
          "observation": "El invitado pasa del archivo a una supuesta subcarpeta. Menciona su nombre y sugiere su uso. No exhibe el fichero ni identifica a la Fiscalía Anticorrupción como destinataria.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.congreso.es/es/publicaciones-organo?_publicaciones_id_texto=DSCD-14-CI-18.CODI.&_publicaciones_legislatura=XIV&_publicaciones_mode=mostrarTextoIntegro&_publicaciones_texto=&p_p_id=publicaciones&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal",
            "label": "Congreso · comparecencia Villarejo 20-10-2021"
          }
        }
      ],
      "cv26-edge-092": [
        {
          "range": [
            2071,
            2080
          ],
          "time": "01:13:14",
          "spans": [
            {
              "index": 2071,
              "start": 27,
              "end": 39
            },
            {
              "index": 2073,
              "start": 16,
              "end": 29
            },
            {
              "index": 2074,
              "start": 28,
              "end": 39
            },
            {
              "index": 2075,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "Villarejo habla de una evolución de los servicios. El nombre CESID pertenece al contexto institucional. No dice aquí que ese centro creara el archivo.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.cni.es/sobre-el-cni/nuestra-historia",
            "label": "CNI · historia institucional"
          }
        }
      ],
      "cv26-edge-093": [
        {
          "range": [
            404,
            414
          ],
          "time": "00:14:24",
          "spans": [
            {
              "index": 405,
              "start": 0,
              "end": 14
            },
            {
              "index": 409,
              "start": 21,
              "end": 28
            },
            {
              "index": 410,
              "start": 0,
              "end": 6
            },
            {
              "index": 412,
              "start": 9,
              "end": 23
            },
            {
              "index": 413,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "Villarejo cuestiona la valoración de unos audios por un fiscal. Aquí se identifica a Anticorrupción. El pasaje de «Control de Togas» no establece un vínculo con esa fiscalía.",
          "support": "testimonio"
        },
        {
          "range": [
            414,
            421
          ],
          "time": "00:14:46",
          "spans": [
            {
              "index": 414,
              "start": 9,
              "end": 26
            },
            {
              "index": 415,
              "start": 0,
              "end": 14
            },
            {
              "index": 417,
              "start": 11,
              "end": 31
            },
            {
              "index": 418,
              "start": 8,
              "end": 30
            }
          ],
          "observation": "El invitado reconstruye su objeción al fiscal en primera persona. Se documenta su crítica y no el contenido de un acta judicial.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-074": [
        {
          "range": [
            2165,
            2173
          ],
          "time": "01:16:35",
          "spans": [
            {
              "index": 2165,
              "start": 23,
              "end": 34
            },
            {
              "index": 2166,
              "start": 0,
              "end": 7
            },
            {
              "index": 2167,
              "start": 3,
              "end": 6
            },
            {
              "index": 2170,
              "start": 4,
              "end": 14
            }
          ],
          "observation": "Villarejo menciona a ETA al narrar su intervención. La reivindicación del atentado está documentada aparte. Su recuerdo personal no sustituye al comunicado.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://dialnet.unirioja.es/descarga/articulo/10260762.pdf#page=7",
            "label": "Pablo García Varela · reivindicación del atentado"
          }
        }
      ],
      "cv26-carrero-trama": [
        {
          "range": [
            2176,
            2180
          ],
          "time": "01:17:03",
          "spans": [
            {
              "index": 2177,
              "start": 0,
              "end": 19
            },
            {
              "index": 2178,
              "start": 5,
              "end": 11
            },
            {
              "index": 2179,
              "start": 0,
              "end": 21
            }
          ],
          "observation": "La pregunta identifica el atentado y la respuesta formula la hipótesis del invitado sobre la CIA. Su seguridad al contestar no demuestra esa atribución.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20231220/atentado-carrero-blanco-50-anos-magnicidio-sacudio-franquismo/2467276.shtml",
            "label": "RTVE · atentado contra Carrero Blanco"
          }
        }
      ],
      "cv26-edge-070": [
        {
          "range": [
            2176,
            2180
          ],
          "time": "01:17:03",
          "spans": [
            {
              "index": 2177,
              "start": 0,
              "end": 19
            },
            {
              "index": 2178,
              "start": 5,
              "end": 11
            },
            {
              "index": 2179,
              "start": 0,
              "end": 21
            }
          ],
          "observation": "La pregunta identifica el atentado y la respuesta formula la hipótesis del invitado sobre la CIA. Su seguridad al contestar no demuestra esa atribución.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20231220/atentado-carrero-blanco-50-anos-magnicidio-sacudio-franquismo/2467276.shtml",
            "label": "RTVE · atentado contra Carrero Blanco"
          }
        }
      ],
      "cv26-edge-077": [
        {
          "range": [
            2182,
            2184
          ],
          "time": "01:17:12",
          "spans": [
            {
              "index": 2182,
              "start": 0,
              "end": 39
            },
            {
              "index": 2183,
              "start": 0,
              "end": 19
            }
          ],
          "observation": "Baños pregunta por la influencia de la CIA después de hablar de Carrero. El avance inicial yuxtapone esta pregunta y la del 11-M. Son pasajes distintos y no se atribuye el 11-M a la CIA.",
          "support": "episodio",
          "episodeEvidence": {
            "label": "Ficha del episodio F01",
            "url": "https://www.youtube.com/watch?v=cmQVMU80ggk",
            "contribution": "La ficha identifica a Pedro Baños como presentador y a José Manuel Villarejo como invitado. El tratamiento de comisario sitúa el turno de palabra."
          }
        }
      ],
      "cv26-edge-072": [
        {
          "range": [
            2258,
            2266
          ],
          "time": "01:19:56",
          "spans": [
            {
              "index": 2258,
              "start": 0,
              "end": 9
            },
            {
              "index": 2259,
              "start": 12,
              "end": 15
            },
            {
              "index": 2261,
              "start": 0,
              "end": 15
            },
            {
              "index": 2263,
              "start": 0,
              "end": 22
            },
            {
              "index": 2264,
              "start": 9,
              "end": 20
            },
            {
              "index": 2265,
              "start": 15,
              "end": 24
            }
          ],
          "observation": "El viaje tiene respaldo diplomático. La lectura de la salida como una señal para el atentado pertenece a Villarejo.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://history.state.gov/historicaldocuments/frus1969-76ve15p2/d195",
            "label": "FRUS · documento 195, informe diplomático 22-12-1973"
          }
        }
      ],
      "cv26-veintitres": [
        {
          "range": [
            2324,
            2330
          ],
          "time": "01:22:28",
          "spans": [
            {
              "index": 2324,
              "start": 0,
              "end": 26
            },
            {
              "index": 2325,
              "start": 0,
              "end": 4
            },
            {
              "index": 2326,
              "start": 12,
              "end": 26
            },
            {
              "index": 2329,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "La pregunta fija el asunto y el invitado lo introduce hablando de Saiz. La documentación sobre desclasificación se distingue de lo que él cree que falta.",
          "support": "literal",
          "documentEvidence": {
            "url": "https://www.lamoncloa.gob.es/consejodeministros/resumenes/Paginas/2026/240226-rueda-prensa-ministros.aspx",
            "label": "Moncloa · Consejo de Ministros 24-02-2026"
          }
        },
        {
          "range": [
            2408,
            2418
          ],
          "time": "01:25:28",
          "spans": [
            {
              "index": 2408,
              "start": 6,
              "end": 24
            },
            {
              "index": 2409,
              "start": 0,
              "end": 19
            },
            {
              "index": 2415,
              "start": 29,
              "end": 40
            },
            {
              "index": 2416,
              "start": 10,
              "end": 33
            }
          ],
          "observation": "Se describe un supuesto régimen de acceso. El pasaje no identifica expedientes concretos conservados por el CNI.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-082": [
        {
          "range": [
            2324,
            2330
          ],
          "time": "01:22:28",
          "spans": [
            {
              "index": 2324,
              "start": 0,
              "end": 26
            },
            {
              "index": 2325,
              "start": 0,
              "end": 4
            },
            {
              "index": 2326,
              "start": 12,
              "end": 26
            },
            {
              "index": 2329,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "La pregunta fija el asunto y el invitado lo introduce hablando de Saiz. La documentación sobre desclasificación se distingue de lo que él cree que falta.",
          "support": "literal",
          "documentEvidence": {
            "url": "https://www.lamoncloa.gob.es/consejodeministros/resumenes/Paginas/2026/240226-rueda-prensa-ministros.aspx",
            "label": "Moncloa · Consejo de Ministros 24-02-2026"
          }
        }
      ],
      "cv26-edge-084": [
        {
          "range": [
            2342,
            2347
          ],
          "time": "01:23:05",
          "spans": [
            {
              "index": 2342,
              "start": 9,
              "end": 21
            },
            {
              "index": 2344,
              "start": 0,
              "end": 24
            },
            {
              "index": 2345,
              "start": 0,
              "end": 18
            }
          ],
          "observation": "Villarejo atribuye a Saiz una declaración televisiva. El pasaje no acredita que Saiz destruyera documentos ni que diera la orden.",
          "support": "testimonio"
        }
      ],
      "cv26-calderon": [
        {
          "range": [
            2351,
            2356
          ],
          "time": "01:23:25",
          "spans": [
            {
              "index": 2351,
              "start": 14,
              "end": 18
            },
            {
              "index": 2352,
              "start": 7,
              "end": 33
            },
            {
              "index": 2353,
              "start": 22,
              "end": 30
            }
          ],
          "observation": "Villarejo menciona el apellido al retomar el 23-F. La identificación del general se apoya en su nombramiento como director del CESID.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.boe.es/buscar/doc.php?id=BOE-A-1996-11892",
            "label": "BOE · RD 1202/1996"
          }
        }
      ],
      "cv26-edge-083": [
        {
          "range": [
            2351,
            2356
          ],
          "time": "01:23:25",
          "spans": [
            {
              "index": 2351,
              "start": 14,
              "end": 18
            },
            {
              "index": 2352,
              "start": 7,
              "end": 33
            },
            {
              "index": 2353,
              "start": 22,
              "end": 30
            }
          ],
          "observation": "Villarejo menciona el apellido al retomar el 23-F. La identificación del general se apoya en su nombramiento como director del CESID.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.boe.es/buscar/doc.php?id=BOE-A-1996-11892",
            "label": "BOE · RD 1202/1996"
          }
        },
        {
          "range": [
            2399,
            2410
          ],
          "time": "01:25:06",
          "spans": [
            {
              "index": 2400,
              "start": 0,
              "end": 16
            },
            {
              "index": 2403,
              "start": 0,
              "end": 40
            },
            {
              "index": 2408,
              "start": 6,
              "end": 24
            },
            {
              "index": 2409,
              "start": 0,
              "end": 19
            }
          ],
          "observation": "El entrevistado atribuye al general decisiones sobre personal y pasa a describir archivos. El nombramiento no prueba un expurgo documental.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.boe.es/buscar/doc.php?id=BOE-A-1996-11892",
            "label": "BOE · RD 1202/1996"
          }
        }
      ],
      "cv26-edge-085": [
        {
          "range": [
            2328,
            2335
          ],
          "time": "01:22:35",
          "spans": [
            {
              "index": 2329,
              "start": 0,
              "end": 12
            },
            {
              "index": 2331,
              "start": 0,
              "end": 12
            },
            {
              "index": 2333,
              "start": 17,
              "end": 29
            },
            {
              "index": 2334,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "Se menciona el CESID en una pregunta dentro del intercambio sobre el 23-F. La respuesta no establece que Saiz dirigiese el CESID en esa fecha.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.cni.es/sobre-el-cni/nuestra-historia",
            "label": "CNI · historia institucional"
          }
        }
      ],
      "cv26-edge-086": [
        {
          "range": [
            2408,
            2418
          ],
          "time": "01:25:28",
          "spans": [
            {
              "index": 2408,
              "start": 6,
              "end": 24
            },
            {
              "index": 2409,
              "start": 0,
              "end": 19
            },
            {
              "index": 2415,
              "start": 29,
              "end": 40
            },
            {
              "index": 2416,
              "start": 10,
              "end": 33
            }
          ],
          "observation": "Se describe un supuesto régimen de acceso. El pasaje no identifica expedientes concretos conservados por el CNI.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-087": [
        {
          "range": [
            3781,
            3788
          ],
          "time": "02:14:29",
          "spans": [
            {
              "index": 3782,
              "start": 12,
              "end": 18
            },
            {
              "index": 3783,
              "start": 0,
              "end": 4
            },
            {
              "index": 3785,
              "start": 0,
              "end": 7
            },
            {
              "index": 3786,
              "start": 28,
              "end": 38
            }
          ],
          "observation": "Villarejo opina sobre la percepción del papel del rey tras el golpe. La referencia histórica sitúa el episodio y no demuestra esa valoración.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.congreso.es/public_oficiales/L1/CONG/DS/PL/PL_146.PDF",
            "label": "Congreso de los Diputados · Diario de Sesiones de 23/02/1981"
          }
        }
      ],
      "cv26-escuchas": [
        {
          "range": [
            3689,
            3700
          ],
          "time": "02:11:18",
          "spans": [
            {
              "index": 3690,
              "start": 18,
              "end": 22
            },
            {
              "index": 3691,
              "start": 27,
              "end": 35
            },
            {
              "index": 3698,
              "start": 0,
              "end": 11
            },
            {
              "index": 3699,
              "start": 25,
              "end": 33
            }
          ],
          "observation": "El subtítulo altera el apellido. Se identifica a Emilio Alonso Manglano por la mención posterior y por el decreto de cese.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.boe.es/diario_boe/txt.php?id=BOE-A-1995-16535",
            "label": "BOE · cese 07-07-1995"
          }
        },
        {
          "range": [
            3712,
            3717
          ],
          "time": "02:12:08",
          "spans": [
            {
              "index": 3713,
              "start": 0,
              "end": 10
            },
            {
              "index": 3714,
              "start": 15,
              "end": 34
            },
            {
              "index": 3715,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "Vincula las escuchas a una serie de ceses. La noticia sobre las dimisiones identifica al CESID y completa el contexto.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20090223/dimisiones-politicas-historia-democracia-espanola/235849.shtml",
            "label": "RTVE · dimisiones 28-06-1995"
          }
        }
      ],
      "cv26-edge-088": [
        {
          "range": [
            3689,
            3700
          ],
          "time": "02:11:18",
          "spans": [
            {
              "index": 3690,
              "start": 18,
              "end": 22
            },
            {
              "index": 3691,
              "start": 27,
              "end": 35
            },
            {
              "index": 3698,
              "start": 0,
              "end": 11
            },
            {
              "index": 3699,
              "start": 25,
              "end": 33
            }
          ],
          "observation": "El subtítulo altera el apellido. Se identifica a Emilio Alonso Manglano por la mención posterior y por el decreto de cese.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.boe.es/diario_boe/txt.php?id=BOE-A-1995-16535",
            "label": "BOE · cese 07-07-1995"
          }
        }
      ],
      "cv26-edge-089": [
        {
          "range": [
            3704,
            3710
          ],
          "time": "02:11:51",
          "spans": [
            {
              "index": 3705,
              "start": 6,
              "end": 11
            },
            {
              "index": 3705,
              "start": 32,
              "end": 34
            },
            {
              "index": 3707,
              "start": 0,
              "end": 36
            },
            {
              "index": 3708,
              "start": 21,
              "end": 28
            }
          ],
          "observation": "El invitado atribuye a una portada de El Mundo la noticia de su informe. La referencia de prensa sobre la nota permite identificar el episodio de las escuchas del CESID.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://elpais.com/diario/1995/06/25/espana/804031205_850215.html",
            "label": "El País · nota interna 05-12-1994, crónica 25-06-1995"
          }
        },
        {
          "range": [
            3712,
            3717
          ],
          "time": "02:12:08",
          "spans": [
            {
              "index": 3713,
              "start": 0,
              "end": 10
            },
            {
              "index": 3714,
              "start": 15,
              "end": 34
            },
            {
              "index": 3715,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "Vincula las escuchas a una serie de ceses. La noticia sobre las dimisiones identifica al CESID y completa el contexto.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20090223/dimisiones-politicas-historia-democracia-espanola/235849.shtml",
            "label": "RTVE · dimisiones 28-06-1995"
          }
        }
      ],
      "cv26-edge-091": [
        {
          "range": [
            3704,
            3710
          ],
          "time": "02:11:51",
          "spans": [
            {
              "index": 3705,
              "start": 6,
              "end": 11
            },
            {
              "index": 3705,
              "start": 32,
              "end": 34
            },
            {
              "index": 3707,
              "start": 0,
              "end": 36
            },
            {
              "index": 3708,
              "start": 21,
              "end": 28
            }
          ],
          "observation": "El invitado atribuye a una portada de El Mundo la noticia de su informe. La referencia de prensa sobre la nota permite identificar el episodio de las escuchas del CESID.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://elpais.com/diario/1995/06/25/espana/804031205_850215.html",
            "label": "El País · nota interna 05-12-1994, crónica 25-06-1995"
          }
        },
        {
          "range": [
            3737,
            3741
          ],
          "time": "02:13:02",
          "spans": [
            {
              "index": 3739,
              "start": 22,
              "end": 35
            },
            {
              "index": 3740,
              "start": 0,
              "end": 11
            }
          ],
          "observation": "El propio Villarejo se atribuye la denuncia y explica qué le había sorprendido.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-090": [
        {
          "range": [
            3726,
            3737
          ],
          "time": "02:12:42",
          "spans": [
            {
              "index": 3728,
              "start": 0,
              "end": 25
            },
            {
              "index": 3730,
              "start": 0,
              "end": 9
            },
            {
              "index": 3735,
              "start": 0,
              "end": 25
            }
          ],
          "observation": "El entrevistado reinterpreta el motivo de las escuchas. El propósito de protección es su explicación personal.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.boe.es/diario_boe/txt.php?id=BOE-A-1995-16535",
            "label": "BOE · cese 07-07-1995"
          }
        }
      ],
      "cv26-edge-123": [
        {
          "range": [
            3726,
            3737
          ],
          "time": "02:12:42",
          "spans": [
            {
              "index": 3728,
              "start": 0,
              "end": 25
            },
            {
              "index": 3730,
              "start": 0,
              "end": 9
            },
            {
              "index": 3735,
              "start": 0,
              "end": 25
            }
          ],
          "observation": "El entrevistado reinterpreta el motivo de las escuchas. El propósito de protección es su explicación personal.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.boe.es/diario_boe/txt.php?id=BOE-A-1995-16535",
            "label": "BOE · cese 07-07-1995"
          }
        }
      ],
      "cv26-once-m": [
        {
          "range": [
            2541,
            2548
          ],
          "time": "01:30:11",
          "spans": [
            {
              "index": 2541,
              "start": 11,
              "end": 14
            },
            {
              "index": 2542,
              "start": 0,
              "end": 19
            },
            {
              "index": 2543,
              "start": 0,
              "end": 13
            },
            {
              "index": 2544,
              "start": 0,
              "end": 25
            },
            {
              "index": 2545,
              "start": 18,
              "end": 26
            }
          ],
          "observation": "Baños plantea una hipótesis y Villarejo la hace suya. El pasaje no acredita esa explicación de los atentados.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20080717/el-tribunal-supremo-ratifica-la-absolucion-del-el-egipcio-y-exculpa-a-cuatro-condenados/116470.shtml",
            "label": "RTVE · resolución del Supremo 17-07-2008"
          }
        }
      ],
      "cv26-edge-080": [
        {
          "range": [
            2541,
            2548
          ],
          "time": "01:30:11",
          "spans": [
            {
              "index": 2541,
              "start": 11,
              "end": 14
            },
            {
              "index": 2542,
              "start": 0,
              "end": 19
            },
            {
              "index": 2543,
              "start": 0,
              "end": 13
            },
            {
              "index": 2544,
              "start": 0,
              "end": 25
            },
            {
              "index": 2545,
              "start": 18,
              "end": 26
            }
          ],
          "observation": "Baños plantea una hipótesis y Villarejo la hace suya. El pasaje no acredita esa explicación de los atentados.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20080717/el-tribunal-supremo-ratifica-la-absolucion-del-el-egipcio-y-exculpa-a-cuatro-condenados/116470.shtml",
            "label": "RTVE · resolución del Supremo 17-07-2008"
          }
        },
        {
          "range": [
            2463,
            2474
          ],
          "time": "01:27:24",
          "spans": [
            {
              "index": 2464,
              "start": 0,
              "end": 17
            },
            {
              "index": 2468,
              "start": 0,
              "end": 26
            },
            {
              "index": 2469,
              "start": 8,
              "end": 26
            },
            {
              "index": 2472,
              "start": 18,
              "end": 28
            }
          ],
          "observation": "El entrevistado atribuye el origen de su versión a conversaciones con terceros. Es un testimonio indirecto.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20080717/el-tribunal-supremo-ratifica-la-absolucion-del-el-egipcio-y-exculpa-a-cuatro-condenados/116470.shtml",
            "label": "RTVE · resolución del Supremo 17-07-2008"
          }
        }
      ],
      "cv26-dgse": [
        {
          "range": [
            2553,
            2561
          ],
          "time": "01:30:39",
          "spans": [
            {
              "index": 2554,
              "start": 0,
              "end": 7
            },
            {
              "index": 2554,
              "start": 18,
              "end": 34
            },
            {
              "index": 2555,
              "start": 0,
              "end": 20
            }
          ],
          "observation": "Villarejo habla de un servicio francés sin dar sus siglas. DGSE es una identificación editorial tentativa. La ficha institucional solo describe sus funciones y no acredita participación en el 11-M.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.dgse.gouv.fr/fr/nous-connaitre/qui-sommes-nous",
            "label": "DGSE · misión del servicio exterior francés"
          }
        }
      ],
      "cv26-edge-076": [
        {
          "range": [
            2553,
            2561
          ],
          "time": "01:30:39",
          "spans": [
            {
              "index": 2554,
              "start": 0,
              "end": 7
            },
            {
              "index": 2554,
              "start": 18,
              "end": 34
            },
            {
              "index": 2555,
              "start": 0,
              "end": 20
            }
          ],
          "observation": "Villarejo habla de un servicio francés sin dar sus siglas. DGSE es una identificación editorial tentativa. La ficha institucional solo describe sus funciones y no acredita participación en el 11-M.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.dgse.gouv.fr/fr/nous-connaitre/qui-sommes-nous",
            "label": "DGSE · misión del servicio exterior francés"
          }
        }
      ],
      "cv26-edge-078": [
        {
          "range": [
            2592,
            2600
          ],
          "time": "01:31:58",
          "spans": [
            {
              "index": 2593,
              "start": 0,
              "end": 29
            },
            {
              "index": 2594,
              "start": 0,
              "end": 10
            },
            {
              "index": 2595,
              "start": 26,
              "end": 29
            },
            {
              "index": 2596,
              "start": 3,
              "end": 16
            }
          ],
          "observation": "Villarejo atribuye una entrega a la unidad y añade «en teoría». El testimonio no permite tratar la acusación como un hecho probado.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20080717/el-tribunal-supremo-ratifica-la-absolucion-del-el-egipcio-y-exculpa-a-cuatro-condenados/116470.shtml",
            "label": "RTVE · resolución del Supremo 17-07-2008"
          }
        }
      ],
      "cv26-bush": [
        {
          "range": [
            2571,
            2585
          ],
          "time": "01:31:14",
          "spans": [
            {
              "index": 2571,
              "start": 14,
              "end": 28
            },
            {
              "index": 2572,
              "start": 0,
              "end": 4
            },
            {
              "index": 2574,
              "start": 13,
              "end": 18
            },
            {
              "index": 2575,
              "start": 12,
              "end": 16
            },
            {
              "index": 2583,
              "start": 10,
              "end": 22
            }
          ],
          "observation": "El invitado comenta el acercamiento entre Aznar y Bush y discute su relación con el atentado. La referencia diplomática sitúa el episodio de Perejil.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://elpais.com/elpais/2002/07/20/actualidad/1027153017_850215.html",
            "label": "El País · acuerdo Perejil 20-07-2002"
          }
        }
      ],
      "cv26-edge-079": [
        {
          "range": [
            2571,
            2585
          ],
          "time": "01:31:14",
          "spans": [
            {
              "index": 2571,
              "start": 14,
              "end": 28
            },
            {
              "index": 2572,
              "start": 0,
              "end": 4
            },
            {
              "index": 2574,
              "start": 13,
              "end": 18
            },
            {
              "index": 2575,
              "start": 12,
              "end": 16
            },
            {
              "index": 2583,
              "start": 10,
              "end": 22
            }
          ],
          "observation": "El invitado comenta el acercamiento entre Aznar y Bush y discute su relación con el atentado. La referencia diplomática sitúa el episodio de Perejil.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://elpais.com/elpais/2002/07/20/actualidad/1027153017_850215.html",
            "label": "El País · acuerdo Perejil 20-07-2002"
          }
        }
      ],
      "cv26-pegasus": [
        {
          "range": [
            2696,
            2704
          ],
          "time": "01:35:39",
          "spans": [
            {
              "index": 2697,
              "start": 4,
              "end": 30
            },
            {
              "index": 2698,
              "start": 14,
              "end": 23
            },
            {
              "index": 2700,
              "start": 25,
              "end": 32
            },
            {
              "index": 2701,
              "start": 0,
              "end": 8
            },
            {
              "index": 2701,
              "start": 22,
              "end": 29
            }
          ],
          "observation": "Baños pregunta por Marruecos y menciona la información de Ignacio Cembrero. La pregunta no establece quién llevó a cabo el espionaje.",
          "support": "episodio",
          "episodeEvidence": {
            "label": "Ficha del episodio F01",
            "url": "https://www.youtube.com/watch?v=cmQVMU80ggk",
            "contribution": "La ficha identifica a Pedro Baños como presentador y a José Manuel Villarejo como invitado. El tratamiento de comisario sitúa el turno de palabra."
          }
        }
      ],
      "cv26-edge-096": [
        {
          "range": [
            2696,
            2704
          ],
          "time": "01:35:39",
          "spans": [
            {
              "index": 2697,
              "start": 4,
              "end": 30
            },
            {
              "index": 2698,
              "start": 14,
              "end": 23
            },
            {
              "index": 2700,
              "start": 25,
              "end": 32
            },
            {
              "index": 2701,
              "start": 0,
              "end": 8
            },
            {
              "index": 2701,
              "start": 22,
              "end": 29
            }
          ],
          "observation": "Baños pregunta por Marruecos y menciona la información de Ignacio Cembrero. La pregunta no establece quién llevó a cabo el espionaje.",
          "support": "episodio",
          "episodeEvidence": {
            "label": "Ficha del episodio F01",
            "url": "https://www.youtube.com/watch?v=cmQVMU80ggk",
            "contribution": "La ficha identifica a Pedro Baños como presentador y a José Manuel Villarejo como invitado. El tratamiento de comisario sitúa el turno de palabra."
          }
        }
      ],
      "cv26-edge-133": [
        {
          "range": [
            2696,
            2704
          ],
          "time": "01:35:39",
          "spans": [
            {
              "index": 2697,
              "start": 4,
              "end": 30
            },
            {
              "index": 2698,
              "start": 14,
              "end": 23
            },
            {
              "index": 2700,
              "start": 25,
              "end": 32
            },
            {
              "index": 2701,
              "start": 0,
              "end": 8
            },
            {
              "index": 2701,
              "start": 22,
              "end": 29
            }
          ],
          "observation": "Baños pregunta por Marruecos y menciona la información de Ignacio Cembrero. La pregunta no establece quién llevó a cabo el espionaje.",
          "support": "episodio",
          "episodeEvidence": {
            "label": "Ficha del episodio F01",
            "url": "https://www.youtube.com/watch?v=cmQVMU80ggk",
            "contribution": "La ficha identifica a Pedro Baños como presentador y a José Manuel Villarejo como invitado. El tratamiento de comisario sitúa el turno de palabra."
          }
        }
      ],
      "cv26-edge-097": [
        {
          "range": [
            2935,
            2940
          ],
          "time": "01:44:04",
          "spans": [
            {
              "index": 2935,
              "start": 27,
              "end": 34
            },
            {
              "index": 2936,
              "start": 4,
              "end": 31
            },
            {
              "index": 2937,
              "start": 6,
              "end": 30
            }
          ],
          "observation": "Villarejo critica al responsable de seguridad sin nombrarlo. El análisis técnico del CCN y su adscripción al CNI constan en la documentación. No acredita responsabilidad de ese centro.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20230710/audiencia-nacional-archiva-investigacion-pegasus-falta-cooperacion-israel/2451680.shtml",
            "label": "RTVE · análisis de los teléfonos por el CCN y el CNI"
          }
        }
      ],
      "cv26-edge-098": [
        {
          "range": [
            2932,
            2940
          ],
          "time": "01:44:01",
          "spans": [
            {
              "index": 2932,
              "start": 21,
              "end": 28
            },
            {
              "index": 2937,
              "start": 6,
              "end": 30
            },
            {
              "index": 2938,
              "start": 14,
              "end": 25
            }
          ],
          "observation": "El pronombre no basta para identificar al afectado. La identificación de Sánchez se apoya en el tema anterior y en la noticia sobre el análisis de su móvil.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20260122/juez-archiva-caso-pegasus-falta-colaboracion-israel/16905344.shtml",
            "label": "RTVE · segundo archivo 22-01-2026"
          }
        },
        {
          "range": [
            2949,
            2957
          ],
          "time": "01:44:36",
          "spans": [
            {
              "index": 2950,
              "start": 18,
              "end": 34
            },
            {
              "index": 2951,
              "start": 10,
              "end": 19
            },
            {
              "index": 2953,
              "start": 0,
              "end": 21
            },
            {
              "index": 2954,
              "start": 17,
              "end": 33
            }
          ],
          "observation": "El invitado propone un mecanismo para la intrusión. La investigación de los dispositivos no acredita el mecanismo concreto que describe ni la autoría.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20260122/juez-archiva-caso-pegasus-falta-colaboracion-israel/16905344.shtml",
            "label": "RTVE · segundo archivo 22-01-2026"
          }
        }
      ],
      "cv26-edge-132": [
        {
          "range": [
            2932,
            2940
          ],
          "time": "01:44:01",
          "spans": [
            {
              "index": 2932,
              "start": 21,
              "end": 28
            },
            {
              "index": 2935,
              "start": 27,
              "end": 34
            },
            {
              "index": 2936,
              "start": 4,
              "end": 31
            },
            {
              "index": 2937,
              "start": 6,
              "end": 30
            }
          ],
          "observation": "El interlocutor retoma el tema y Villarejo formula una valoración sobre la seguridad.",
          "support": "testimonio"
        },
        {
          "range": [
            2950,
            2957
          ],
          "time": "01:44:38",
          "spans": [
            {
              "index": 2951,
              "start": 0,
              "end": 19
            },
            {
              "index": 2953,
              "start": 0,
              "end": 21
            },
            {
              "index": 2956,
              "start": 0,
              "end": 18
            }
          ],
          "observation": "El entrevistado conjetura acerca de cómo se produjo la intrusión. No presenta una pericia del dispositivo.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-100": [
        {
          "range": [
            2959,
            2962
          ],
          "time": "01:45:03",
          "spans": [
            {
              "index": 2959,
              "start": 18,
              "end": 26
            },
            {
              "index": 2960,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El invitado pasa a Marlaska en el mismo intercambio. La fuente judicial identifica al ministro entre los afectados por Pegasus. La valoración personal del invitado carece de respaldo aquí.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20260122/juez-archiva-caso-pegasus-falta-colaboracion-israel/16905344.shtml",
            "label": "RTVE · segundo archivo 22-01-2026"
          }
        }
      ],
      "cv26-edge-099": [
        {
          "range": [
            2965,
            2967
          ],
          "time": "01:45:14",
          "spans": [
            {
              "index": 2965,
              "start": 2,
              "end": 8
            },
            {
              "index": 2965,
              "start": 9,
              "end": 16
            }
          ],
          "observation": "El «también» incorpora a Robles a la conversación. La referencia sobre los dispositivos identifica a la ministra. El pasaje no documenta el contenido de su teléfono.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20260122/juez-archiva-caso-pegasus-falta-colaboracion-israel/16905344.shtml",
            "label": "RTVE · segundo archivo 22-01-2026"
          }
        }
      ],
      "cv26-marlaska": [
        {
          "range": [
            2959,
            2960
          ],
          "time": "01:45:03",
          "spans": [
            {
              "index": 2959,
              "start": 18,
              "end": 26
            }
          ],
          "observation": "Se dice el segundo apellido. La información sobre Pegasus identifica al ministro Fernando Grande-Marlaska.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20260122/juez-archiva-caso-pegasus-falta-colaboracion-israel/16905344.shtml",
            "label": "RTVE · segundo archivo 22-01-2026"
          }
        }
      ],
      "cv26-edge-110": [
        {
          "range": [
            2728,
            2734
          ],
          "time": "01:36:47",
          "spans": [
            {
              "index": 2729,
              "start": 31,
              "end": 40
            },
            {
              "index": 2730,
              "start": 0,
              "end": 6
            },
            {
              "index": 2731,
              "start": 0,
              "end": 21
            },
            {
              "index": 2733,
              "start": 2,
              "end": 24
            }
          ],
          "observation": "Villarejo recuerda una predicción sobre Maduro y enlaza otra sobre Zapatero. El registro del programa no demuestra sus motivos.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://podcastrex.com/shows/genesis-224-podcast/episodes?page=3",
            "label": "Podcast Rex · listado de episodios agosto 2025"
          }
        }
      ],
      "cv26-hsi": [
        {
          "range": [
            2740,
            2750
          ],
          "time": "01:37:07",
          "spans": [
            {
              "index": 2741,
              "start": 25,
              "end": 28
            },
            {
              "index": 2742,
              "start": 9,
              "end": 33
            },
            {
              "index": 2744,
              "start": 0,
              "end": 11
            },
            {
              "index": 2749,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El subtítulo dice «SHI». La alusión a funcionarios fronterizos sugiere HSI como posibilidad. Ni la identificación ni su participación en la operación se pueden confirmar aquí.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.everycrsreport.com/reports/R44269.html",
            "label": "Congressional Research Service · R44269"
          }
        }
      ],
      "cv26-edge-111": [
        {
          "range": [
            2740,
            2750
          ],
          "time": "01:37:07",
          "spans": [
            {
              "index": 2741,
              "start": 25,
              "end": 28
            },
            {
              "index": 2742,
              "start": 9,
              "end": 33
            },
            {
              "index": 2744,
              "start": 0,
              "end": 11
            },
            {
              "index": 2749,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El subtítulo dice «SHI». La alusión a funcionarios fronterizos sugiere HSI como posibilidad. Ni la identificación ni su participación en la operación se pueden confirmar aquí.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.everycrsreport.com/reports/R44269.html",
            "label": "Congressional Research Service · R44269"
          }
        }
      ],
      "cv26-edge-112": [
        {
          "range": [
            2758,
            2762
          ],
          "time": "01:37:44",
          "spans": [
            {
              "index": 2758,
              "start": 31,
              "end": 37
            },
            {
              "index": 2759,
              "start": 6,
              "end": 14
            },
            {
              "index": 2760,
              "start": 11,
              "end": 19
            },
            {
              "index": 2761,
              "start": 7,
              "end": 11
            }
          ],
          "observation": "Villarejo sostiene que se transmitió información a la UDEF. El pasaje no contiene el material, un registro de entrega ni una confirmación del remitente.",
          "support": "testimonio"
        }
      ],
      "cv26-trump": [
        {
          "range": [
            2773,
            2774
          ],
          "time": "01:38:18",
          "spans": [
            {
              "index": 2773,
              "start": 3,
              "end": 8
            }
          ],
          "observation": "Se nombra a Trump en una pregunta. El nombre no acredita una comunicación.",
          "support": "literal"
        }
      ],
      "cv26-edge-113": [
        {
          "range": [
            2779,
            2785
          ],
          "time": "01:38:32",
          "spans": [
            {
              "index": 2780,
              "start": 25,
              "end": 32
            },
            {
              "index": 2783,
              "start": 14,
              "end": 17
            },
            {
              "index": 2784,
              "start": 4,
              "end": 10
            }
          ],
          "observation": "El interlocutor utiliza a Maduro en una comparación con un supuesto hipotético. Este pasaje no acredita una intervención concreta de la agencia.",
          "support": "testimonio"
        }
      ],
      "cv26-sacyr-bbva": [
        {
          "range": [
            3055,
            3064
          ],
          "time": "01:48:28",
          "spans": [
            {
              "index": 3056,
              "start": 18,
              "end": 34
            },
            {
              "index": 3057,
              "start": 34,
              "end": 38
            },
            {
              "index": 3059,
              "start": 30,
              "end": 39
            },
            {
              "index": 3063,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El diálogo identifica el banco y a Rivero. La comunicación de Sacyr documenta su proyecto de entrada en BBVA. La finalidad que se le atribuye es otra cuestión.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.cnmv.es/portal/hr/resultadobusquedahr?desde=01%2F07%2F1988&division=1&hasta=19%2F05%2F2010&ihr=2&lang=es&nif=A-28013811&page=22",
            "label": "CNMV · hechos relevantes Sacyr 2004–2005"
          }
        }
      ],
      "cv26-edge-101": [
        {
          "range": [
            3055,
            3064
          ],
          "time": "01:48:28",
          "spans": [
            {
              "index": 3056,
              "start": 18,
              "end": 34
            },
            {
              "index": 3057,
              "start": 34,
              "end": 38
            },
            {
              "index": 3059,
              "start": 30,
              "end": 39
            },
            {
              "index": 3063,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El diálogo identifica el banco y a Rivero. La comunicación de Sacyr documenta su proyecto de entrada en BBVA. La finalidad que se le atribuye es otra cuestión.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.cnmv.es/portal/hr/resultadobusquedahr?desde=01%2F07%2F1988&division=1&hasta=19%2F05%2F2010&ihr=2&lang=es&nif=A-28013811&page=22",
            "label": "CNMV · hechos relevantes Sacyr 2004–2005"
          }
        }
      ],
      "cv26-sacyr": [
        {
          "range": [
            3061,
            3065
          ],
          "time": "01:48:44",
          "spans": [
            {
              "index": 3062,
              "start": 5,
              "end": 18
            },
            {
              "index": 3063,
              "start": 0,
              "end": 6
            },
            {
              "index": 3063,
              "start": 36,
              "end": 39
            }
          ],
          "observation": "El apellido del empresario y la operación permiten identificar a Sacyr mediante la comunicación oficial. La expresión «OPA» reproduce la caracterización del invitado.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.cnmv.es/portal/hr/resultadobusquedahr?desde=01%2F07%2F1988&division=1&hasta=19%2F05%2F2010&ihr=2&lang=es&nif=A-28013811&page=22",
            "label": "CNMV · hechos relevantes Sacyr 2004–2005"
          }
        }
      ],
      "cv26-edge-102": [
        {
          "range": [
            3061,
            3065
          ],
          "time": "01:48:44",
          "spans": [
            {
              "index": 3062,
              "start": 5,
              "end": 18
            },
            {
              "index": 3063,
              "start": 0,
              "end": 6
            },
            {
              "index": 3063,
              "start": 36,
              "end": 39
            }
          ],
          "observation": "El apellido del empresario y la operación permiten identificar a Sacyr mediante la comunicación oficial. La expresión «OPA» reproduce la caracterización del invitado.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.cnmv.es/portal/hr/resultadobusquedahr?desde=01%2F07%2F1988&division=1&hasta=19%2F05%2F2010&ihr=2&lang=es&nif=A-28013811&page=22",
            "label": "CNMV · hechos relevantes Sacyr 2004–2005"
          }
        }
      ],
      "cv26-societe": [
        {
          "range": [
            3067,
            3075
          ],
          "time": "01:48:58",
          "spans": [
            {
              "index": 3068,
              "start": 14,
              "end": 32
            },
            {
              "index": 3072,
              "start": 16,
              "end": 36
            },
            {
              "index": 3073,
              "start": 5,
              "end": 20
            },
            {
              "index": 3073,
              "start": 32,
              "end": 36
            }
          ],
          "observation": "El subtítulo dice «siete generales». La entrevista a Del Rivero documenta la intervención de Société Générale en los derivados. No acredita que fuera a quedarse con BBVA.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.publico.es/politica/cloacas-financieras-rivero-admite-societe-generale-articulo-operacion-enriquecio-sacyr-supuesto-asalto-bbva.html",
            "label": "Público · entrevista a Del Rivero sobre los derivados de Sacyr"
          }
        }
      ],
      "cv26-edge-103": [
        {
          "range": [
            3067,
            3075
          ],
          "time": "01:48:58",
          "spans": [
            {
              "index": 3068,
              "start": 14,
              "end": 32
            },
            {
              "index": 3072,
              "start": 16,
              "end": 36
            },
            {
              "index": 3073,
              "start": 5,
              "end": 20
            },
            {
              "index": 3073,
              "start": 32,
              "end": 36
            }
          ],
          "observation": "El subtítulo dice «siete generales». La entrevista a Del Rivero documenta la intervención de Société Générale en los derivados. No acredita que fuera a quedarse con BBVA.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.publico.es/politica/cloacas-financieras-rivero-admite-societe-generale-articulo-operacion-enriquecio-sacyr-supuesto-asalto-bbva.html",
            "label": "Público · entrevista a Del Rivero sobre los derivados de Sacyr"
          }
        },
        {
          "range": [
            3057,
            3062
          ],
          "time": "01:48:33",
          "spans": [
            {
              "index": 3057,
              "start": 34,
              "end": 38
            },
            {
              "index": 3059,
              "start": 14,
              "end": 39
            },
            {
              "index": 3060,
              "start": 23,
              "end": 38
            }
          ],
          "observation": "La frase sobre una cesión a franceses es parte de la interpretación del episodio. La identificación del banco es contextual y la lectura fonética requiere cotejo.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.publico.es/politica/cloacas-financieras-rivero-admite-societe-generale-articulo-operacion-enriquecio-sacyr-supuesto-asalto-bbva.html",
            "label": "Público · entrevista a Del Rivero sobre los derivados de Sacyr"
          }
        }
      ],
      "cv26-edge-105": [
        {
          "range": [
            3075,
            3082
          ],
          "time": "01:49:16",
          "spans": [
            {
              "index": 3075,
              "start": 20,
              "end": 29
            },
            {
              "index": 3078,
              "start": 3,
              "end": 28
            },
            {
              "index": 3080,
              "start": 0,
              "end": 18
            },
            {
              "index": 3081,
              "start": 3,
              "end": 11
            }
          ],
          "observation": "El diálogo vincula a Sebastián con Zapatero. La trayectoria institucional permite identificarlo. El grado de confianza es una valoración personal.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.lamoncloa.gob.es/presidente/actividades/paginas/2008/NuevoGobierno.aspx",
            "label": "Moncloa · nuevo Ejecutivo 12-04-2008"
          }
        }
      ],
      "cv26-edge-134": [
        {
          "range": [
            3097,
            3099
          ],
          "time": "01:50:08",
          "spans": [
            {
              "index": 3097,
              "start": 0,
              "end": 8
            },
            {
              "index": 3097,
              "start": 27,
              "end": 36
            },
            {
              "index": 3098,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El presentador cierra el bloque de BBVA y vuelve a Zapatero. Los subtítulos no permiten atribuirle una pregunta sobre una cesión del banco a Francia.",
          "support": "episodio",
          "episodeEvidence": {
            "label": "Ficha del episodio F01",
            "url": "https://www.youtube.com/watch?v=cmQVMU80ggk",
            "contribution": "La ficha identifica a Pedro Baños como presentador y a José Manuel Villarejo como invitado. El tratamiento de comisario sitúa el turno de palabra."
          }
        },
        {
          "range": [
            3051,
            3060
          ],
          "time": "01:48:21",
          "spans": [
            {
              "index": 3052,
              "start": 4,
              "end": 7
            },
            {
              "index": 3056,
              "start": 18,
              "end": 34
            },
            {
              "index": 3057,
              "start": 34,
              "end": 38
            },
            {
              "index": 3059,
              "start": 30,
              "end": 39
            }
          ],
          "observation": "El asunto cambia del 11-M al banco. La transcripción carece de etiquetas de hablante. No se asigna a Baños la tesis sobre los franceses.",
          "support": "contexto"
        }
      ],
      "cv26-carvajal-venezuela": [
        {
          "range": [
            3176,
            3180
          ],
          "time": "01:52:51",
          "spans": [
            {
              "index": 3176,
              "start": 29,
              "end": 38
            },
            {
              "index": 3177,
              "start": 17,
              "end": 28
            },
            {
              "index": 3178,
              "start": 11,
              "end": 25
            },
            {
              "index": 3179,
              "start": 8,
              "end": 17
            }
          ],
          "observation": "Villarejo afirma que coincidió en Estremera con Carvajal. El relato permite ubicar la conversación, sin dar por comprobada la duración exacta.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20211126/villarejo-intercambio-informacion-pollo-carvajal-podemos-prision/2234363.shtml",
            "label": "RTVE · coincidencia y abogado 26-11-2021"
          }
        }
      ],
      "cv26-edge-106": [
        {
          "range": [
            3176,
            3180
          ],
          "time": "01:52:51",
          "spans": [
            {
              "index": 3176,
              "start": 29,
              "end": 38
            },
            {
              "index": 3177,
              "start": 17,
              "end": 28
            },
            {
              "index": 3178,
              "start": 11,
              "end": 25
            },
            {
              "index": 3179,
              "start": 8,
              "end": 17
            }
          ],
          "observation": "Villarejo afirma que coincidió en Estremera con Carvajal. El relato permite ubicar la conversación, sin dar por comprobada la duración exacta.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20211126/villarejo-intercambio-informacion-pollo-carvajal-podemos-prision/2234363.shtml",
            "label": "RTVE · coincidencia y abogado 26-11-2021"
          }
        },
        {
          "range": [
            3195,
            3200
          ],
          "time": "01:53:32",
          "spans": [
            {
              "index": 3195,
              "start": 3,
              "end": 17
            },
            {
              "index": 3196,
              "start": 10,
              "end": 21
            },
            {
              "index": 3197,
              "start": 9,
              "end": 25
            }
          ],
          "observation": "El entrevistado atribuye a Carvajal una transmisión de información. En este punto no enseña documentación.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-107": [
        {
          "range": [
            3176,
            3180
          ],
          "time": "01:52:51",
          "spans": [
            {
              "index": 3176,
              "start": 29,
              "end": 38
            },
            {
              "index": 3177,
              "start": 17,
              "end": 28
            },
            {
              "index": 3178,
              "start": 11,
              "end": 25
            },
            {
              "index": 3179,
              "start": 8,
              "end": 17
            }
          ],
          "observation": "Villarejo afirma que coincidió en Estremera con Carvajal. El relato permite ubicar la conversación, sin dar por comprobada la duración exacta.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20211126/villarejo-intercambio-informacion-pollo-carvajal-podemos-prision/2234363.shtml",
            "label": "RTVE · coincidencia y abogado 26-11-2021"
          }
        }
      ],
      "cv26-pablo-iglesias": [
        {
          "range": [
            3240,
            3246
          ],
          "time": "01:55:09",
          "spans": [
            {
              "index": 3240,
              "start": 0,
              "end": 7
            },
            {
              "index": 3241,
              "start": 0,
              "end": 8
            },
            {
              "index": 3242,
              "start": 5,
              "end": 12
            },
            {
              "index": 3244,
              "start": 31,
              "end": 38
            }
          ],
          "observation": "El diminutivo y la referencia a Podemos en la coalición apuntan a Pablo Iglesias. La identificación es contextual. El pasaje no acredita un expediente sobre él.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20200110/perfil-pablo-iglesias-vicepresidente-del-gobierno/1995157.shtml",
            "label": "RTVE · Pablo Iglesias en el Gobierno de coalición"
          }
        }
      ],
      "cv26-edge-109": [
        {
          "range": [
            3240,
            3246
          ],
          "time": "01:55:09",
          "spans": [
            {
              "index": 3240,
              "start": 0,
              "end": 7
            },
            {
              "index": 3241,
              "start": 0,
              "end": 8
            },
            {
              "index": 3242,
              "start": 5,
              "end": 12
            },
            {
              "index": 3244,
              "start": 31,
              "end": 38
            }
          ],
          "observation": "El diminutivo y la referencia a Podemos en la coalición apuntan a Pablo Iglesias. La identificación es contextual. El pasaje no acredita un expediente sobre él.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20200110/perfil-pablo-iglesias-vicepresidente-del-gobierno/1995157.shtml",
            "label": "RTVE · Pablo Iglesias en el Gobierno de coalición"
          }
        },
        {
          "range": [
            3246,
            3254
          ],
          "time": "01:55:24",
          "spans": [
            {
              "index": 3247,
              "start": 0,
              "end": 8
            },
            {
              "index": 3248,
              "start": 3,
              "end": 10
            },
            {
              "index": 3249,
              "start": 3,
              "end": 12
            },
            {
              "index": 3250,
              "start": 3,
              "end": 21
            },
            {
              "index": 3253,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El entrevistado habla de informes sobre Podemos y Venezuela. No describe una prueba individual contra Iglesias ni aporta aquí los informes.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20220302/audiencia-nacional-rechaza-policia-investigue-supuestos-pagos-a-podemos/2300513.shtml",
            "label": "RTVE · recurso Fiscalía 02-03-2022"
          }
        }
      ],
      "cv26-edge-108": [
        {
          "range": [
            3251,
            3255
          ],
          "time": "01:55:34",
          "spans": [
            {
              "index": 3251,
              "start": 22,
              "end": 31
            },
            {
              "index": 3252,
              "start": 0,
              "end": 11
            },
            {
              "index": 3253,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El relato identifica a Carvajal como el sujeto de las frases siguientes. No se aporta el material mencionado.",
          "support": "testimonio"
        },
        {
          "range": [
            3258,
            3267
          ],
          "time": "01:55:49",
          "spans": [
            {
              "index": 3258,
              "start": 17,
              "end": 31
            },
            {
              "index": 3260,
              "start": 9,
              "end": 24
            },
            {
              "index": 3264,
              "start": 2,
              "end": 31
            },
            {
              "index": 3265,
              "start": 12,
              "end": 35
            }
          ],
          "observation": "El invitado pasa a Zapatero y distingue información de desinformación. No muestra los documentos que atribuye a Carvajal.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-114": [
        {
          "range": [
            4069,
            4078
          ],
          "time": "02:24:42",
          "spans": [
            {
              "index": 4069,
              "start": 0,
              "end": 13
            },
            {
              "index": 4070,
              "start": 1,
              "end": 18
            },
            {
              "index": 4071,
              "start": 0,
              "end": 7
            },
            {
              "index": 4076,
              "start": 25,
              "end": 33
            },
            {
              "index": 4077,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "La pregunta pide una previsión. Villarejo condiciona su pronóstico sobre Sánchez a lo que cree que hará Zapatero. No describe un pacto ya ocurrido.",
          "support": "testimonio"
        }
      ],
      "cv26-martin-blas": [
        {
          "range": [
            3400,
            3408
          ],
          "time": "02:00:53",
          "spans": [
            {
              "index": 3402,
              "start": 0,
              "end": 16
            },
            {
              "index": 3403,
              "start": 0,
              "end": 34
            },
            {
              "index": 3406,
              "start": 0,
              "end": 36
            },
            {
              "index": 3407,
              "start": 0,
              "end": 4
            }
          ],
          "observation": "El cargo y el nombre de pila identifican a Marcelino Martín-Blas. El propio invitado contrapone el conflicto posterior con una buena relación inicial.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.congreso.es/es/publicaciones-organo?_publicaciones_id_texto=DSCD-15-CI-16.CODI.&_publicaciones_legislatura=XV&_publicaciones_mode=mostrarTextoIntegro&_publicaciones_texto=&p_p_id=publicaciones&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal",
            "label": "Congreso · Diario de Sesiones CI 16, 19-11-2024"
          }
        }
      ],
      "cv26-edge-115": [
        {
          "range": [
            3400,
            3408
          ],
          "time": "02:00:53",
          "spans": [
            {
              "index": 3402,
              "start": 0,
              "end": 16
            },
            {
              "index": 3403,
              "start": 0,
              "end": 34
            },
            {
              "index": 3406,
              "start": 0,
              "end": 36
            },
            {
              "index": 3407,
              "start": 0,
              "end": 4
            }
          ],
          "observation": "El cargo y el nombre de pila identifican a Marcelino Martín-Blas. El propio invitado contrapone el conflicto posterior con una buena relación inicial.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.congreso.es/es/publicaciones-organo?_publicaciones_id_texto=DSCD-15-CI-16.CODI.&_publicaciones_legislatura=XV&_publicaciones_mode=mostrarTextoIntegro&_publicaciones_texto=&p_p_id=publicaciones&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal",
            "label": "Congreso · Diario de Sesiones CI 16, 19-11-2024"
          }
        }
      ],
      "cv26-edge-116": [
        {
          "range": [
            3607,
            3616
          ],
          "time": "02:08:30",
          "spans": [
            {
              "index": 3609,
              "start": 17,
              "end": 28
            },
            {
              "index": 3610,
              "start": 23,
              "end": 37
            },
            {
              "index": 3611,
              "start": 26,
              "end": 37
            },
            {
              "index": 3612,
              "start": 0,
              "end": 4
            },
            {
              "index": 3613,
              "start": 23,
              "end": 33
            }
          ],
          "observation": "El nombre aparece partido entre dos líneas. Villarejo atribuye la noticia de una reunión a Maza. El nombramiento acredita el cargo, no la conversación.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2016-11134",
            "label": "BOE · RD 545/2016"
          }
        },
        {
          "range": [
            3654,
            3660
          ],
          "time": "02:10:01",
          "spans": [
            {
              "index": 3655,
              "start": 15,
              "end": 36
            },
            {
              "index": 3656,
              "start": 0,
              "end": 3
            },
            {
              "index": 3657,
              "start": 0,
              "end": 18
            },
            {
              "index": 3658,
              "start": 4,
              "end": 18
            }
          ],
          "observation": "Este segundo fragmento recoge el contenido que el invitado atribuye a la conversación. La reunión queda sin corroborar.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-117": [
        {
          "range": [
            4016,
            4022
          ],
          "time": "02:22:51",
          "spans": [
            {
              "index": 4017,
              "start": 23,
              "end": 35
            },
            {
              "index": 4018,
              "start": 0,
              "end": 8
            },
            {
              "index": 4019,
              "start": 3,
              "end": 18
            },
            {
              "index": 4020,
              "start": 0,
              "end": 26
            },
            {
              "index": 4021,
              "start": 0,
              "end": 15
            }
          ],
          "observation": "Villarejo vincula a Pastor Ridruejo con Fraga y con los orígenes de Alianza Popular. El propio relato distingue esa etapa de la posterior denominación del PP.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20080612/tres-decadas-de-congresos-nacionales-de-alianza-popular-al-partido-popular-de-fraga-a-rajoy/86130.shtml",
            "label": "RTVE · congresos nacionales AP/PP"
          }
        }
      ],
      "cv26-edge-118": [
        {
          "range": [
            4016,
            4022
          ],
          "time": "02:22:51",
          "spans": [
            {
              "index": 4017,
              "start": 23,
              "end": 35
            },
            {
              "index": 4018,
              "start": 0,
              "end": 8
            },
            {
              "index": 4019,
              "start": 3,
              "end": 18
            },
            {
              "index": 4020,
              "start": 0,
              "end": 26
            },
            {
              "index": 4021,
              "start": 0,
              "end": 15
            }
          ],
          "observation": "Villarejo vincula a Pastor Ridruejo con Fraga y con los orígenes de Alianza Popular. El propio relato distingue esa etapa de la posterior denominación del PP.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.rtve.es/noticias/20080612/tres-decadas-de-congresos-nacionales-de-alianza-popular-al-partido-popular-de-fraga-a-rajoy/86130.shtml",
            "label": "RTVE · congresos nacionales AP/PP"
          }
        },
        {
          "range": [
            4057,
            4060
          ],
          "time": "02:24:20",
          "spans": [
            {
              "index": 4057,
              "start": 18,
              "end": 39
            },
            {
              "index": 4058,
              "start": 0,
              "end": 13
            },
            {
              "index": 4059,
              "start": 22,
              "end": 37
            }
          ],
          "observation": "El invitado atribuye a Pastor un cargo partidario. Su biografía sirve de contexto a la trayectoria y no corrobora los diálogos privados.",
          "support": "testimonio",
          "documentEvidence": {
            "url": "https://historia-hispanica.rah.es/biografias/35944-felix-pastor-ridruejo",
            "label": "Real Academia de la Historia · Félix Pastor Ridruejo"
          }
        }
      ],
      "cv26-edge-119": [
        {
          "range": [
            4025,
            4036
          ],
          "time": "02:23:09",
          "spans": [
            {
              "index": 4025,
              "start": 27,
              "end": 32
            },
            {
              "index": 4027,
              "start": 17,
              "end": 22
            },
            {
              "index": 4029,
              "start": 0,
              "end": 8
            },
            {
              "index": 4032,
              "start": 0,
              "end": 39
            },
            {
              "index": 4035,
              "start": 4,
              "end": 10
            }
          ],
          "observation": "El nombre de Aznar se deduce de la presidencia autonómica y la foto de las Azores. La conversación que Villarejo atribuye a Pastor no aparece documentada aquí.",
          "support": "contexto",
          "documentEvidence": {
            "url": "https://www.lamoncloa.gob.es/presidente/presidentes/paginas/AznarLopez_BIO.aspx",
            "label": "La Moncloa · trayectoria de José María Aznar"
          }
        }
      ],
      "cv26-edge-120": [
        {
          "range": [
            3987,
            3993
          ],
          "time": "02:21:50",
          "spans": [
            {
              "index": 3987,
              "start": 10,
              "end": 27
            },
            {
              "index": 3990,
              "start": 5,
              "end": 24
            },
            {
              "index": 3991,
              "start": 11,
              "end": 33
            },
            {
              "index": 3992,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El entrevistado relata una petición de apoyo a Carrillo y atribuye a este la intervención de Curiel.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-121": [
        {
          "range": [
            3992,
            3996
          ],
          "time": "02:21:59",
          "spans": [
            {
              "index": 3992,
              "start": 0,
              "end": 14
            },
            {
              "index": 3994,
              "start": 3,
              "end": 26
            },
            {
              "index": 3995,
              "start": 0,
              "end": 26
            }
          ],
          "observation": "Villarejo atribuye a Curiel una declaración de apoyo del Partido Comunista a la huelga. El episodio no reproduce el registro original.",
          "support": "testimonio"
        }
      ],
      "cv26-edge-122": [
        {
          "range": [
            3971,
            3980
          ],
          "time": "02:21:10",
          "spans": [
            {
              "index": 3971,
              "start": 32,
              "end": 38
            },
            {
              "index": 3972,
              "start": 19,
              "end": 24
            },
            {
              "index": 3979,
              "start": 9,
              "end": 30
            }
          ],
          "observation": "El invitado nombra a Rosón al recordar la movilización policial. La fecha y la cartera concreta de Interior constan en su nombramiento.",
          "support": "mixta",
          "documentEvidence": {
            "url": "https://www.congreso.es/es/historico-diputados?_historicodiputados_mvcRenderCommandName=mostrarDetalle&_historicodiputados_nume=66635&p_p_id=historicodiputados&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal",
            "label": "Congreso · biografía institucional de Juan José Rosón"
          }
        }
      ],
      "cv26-maduro": [
        {
          "range": [
            2730,
            2731
          ],
          "time": "01:36:51",
          "spans": [
            {
              "index": 2730,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "Se pronuncia el apellido al recordar una predicción sobre su futuro.",
          "support": "literal"
        }
      ],
      "cv26-pce": [
        {
          "range": [
            3994,
            3995
          ],
          "time": "02:22:04",
          "spans": [
            {
              "index": 3994,
              "start": 3,
              "end": 20
            }
          ],
          "observation": "Se nombra al partido al referirse al apoyo a la huelga.",
          "support": "literal"
        }
      ]
    },
    "ideas": [
      {
        "id": "idea-f01-rev-informacion-familia",
        "title": "Información a la familia durante la custodia",
        "statement": "Para evaluar cómo se informa de un traslado bajo custodia importa reconstruir quién avisó, por qué vía y en qué momento. El testimonio sitúa la primera noticia familiar en la radio.",
        "kind": "concepto",
        "domain": "Instituciones y garantías",
        "status": "marco_analitico",
        "origin": "desglose_editorial",
        "source": {
          "sourceId": "F01",
          "title": "El lado oculto del poder: Así funciona realmente España",
          "location": "00:57:57–00:58:18",
          "exactQuote": false
        },
        "inquiry": "¿Hay constancia de avisos directos y de la hora de cada comunicación?",
        "evidence": [
          {
            "sourceId": "F01",
            "anchor": "00:57:57–00:58:18",
            "segmentRange": [
              1623,
              1634
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "Villarejo relata el traslado y sostiene que su esposa se enteró por la radio. La secuencia de avisos queda por comprobar."
          }
        ]
      }
    ],
    "links": [
      {
        "id": "r-f01-rev-informacion-familia",
        "from": "idea-f01-rev-informacion-familia",
        "to": "idea-0047",
        "kind": "complementa",
        "note": "La privación de libertad da contexto a la cuestión específica de cómo se informa a los allegados.",
        "strength": "conceptual",
        "evidence": [
          {
            "sourceId": "F01",
            "anchor": "00:57:57–00:58:18",
            "segmentRange": [
              1623,
              1634
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "Villarejo relata el traslado y sostiene que su esposa se enteró por la radio. La secuencia de avisos queda por comprobar."
          }
        ]
      }
    ],
    "decisions": [
      {
        "name": "Luis Roldán",
        "id": "ce26-luis-roldan",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Gregorio Marañón",
        "id": "f01-hospital-maranon",
        "disposition": "institución en lugar de persona",
        "occurrences": 1
      }
    ],
    "revisedRelations": {
      "cv26-edge-103": {
        "type": "Intermediación documentada en los derivados",
        "reason": "La transcripción automática no identifica inequívocamente al banco. La intervención como intermediario se distingue de la hipótesis del invitado sobre el destino final."
      },
      "cv26-edge-109": {
        "type": "Alusión contextual a Podemos",
        "reason": "La alusión a «Pablito» se interpreta por la coalición. La entrevista no acredita un informe sobre Iglesias a título personal."
      },
      "cv26-edge-111": {
        "type": "Agencia sin identificar con certeza",
        "reason": "Las siglas del subtítulo son ambiguas. HSI es una posibilidad sin confirmar."
      },
      "cv26-edge-134": {
        "type": "Transición del tema bancario a Zapatero",
        "reason": "El presentador redirige el diálogo tras el bloque bancario. El texto no permite atribuirle la afirmación sobre una posible cesión a Francia."
      },
      "cv26-edge-027": {
        "type": "Contexto familiar · hijo sin identificar",
        "reason": "El invitado no individualiza al hijo al que se refiere. El parentesco documentado no autoriza a atribuir la operación a Jordi Pujol Ferrusola."
      },
      "cv26-edge-037": {
        "type": "Reunión según la versión de Pérez Dolset",
        "reason": "La asistencia se documenta mediante la crónica. El subtítulo asocia unos audios a un apellido transcrito de forma variable."
      },
      "cv26-edge-039": {
        "type": "Asistencia según la crónica de prensa",
        "reason": "La entrevista nombra a Patricia López al hablar de un programa de televisión y describe la reunión en otro pasaje. La asistencia procede de la fuente periodística."
      },
      "cv26-edge-055": {
        "type": "Hipótesis planteada en la entrevista",
        "reason": "El paso de una pregunta sobre los fondos a las primarias no acredita un vínculo financiero."
      },
      "cv26-edge-063": {
        "type": "Contexto ministerial documentado",
        "reason": "El nombre del ministro procede del contraste documental. El pasaje solo identifica la operación."
      },
      "cv26-edge-064": {
        "type": "Cargo documentado en el caso Kitchen",
        "reason": "Se distingue la conversación sobre los locales del contexto institucional de la operación Kitchen."
      },
      "cv26-edge-076": {
        "type": "Servicio francés sin especificar",
        "reason": "El invitado no cita las siglas DGSE. La identificación es tentativa y no demuestra participación."
      },
      "cv26-edge-077": {
        "type": "Pregunta de Baños sobre la influencia de la CIA",
        "reason": "La entrevista separa esta pregunta de la dedicada al 11-M. El montaje inicial las yuxtapone. No hay base para atribuir a la CIA una intervención en el 11-M.",
        "a": "cv26-pedro-banos"
      },
      "cv26-edge-084": {
        "type": "Declaración que el invitado atribuye a Saiz",
        "reason": "El invitado no identifica a la persona que habría destruido los archivos."
      },
      "cv26-edge-093": {
        "type": "Crítica de Villarejo a la actuación de Anticorrupción",
        "reason": "Villarejo critica al fiscal por el tratamiento de los audios. Cuando habla de «Control de Togas» no vincula esa carpeta con la Fiscalía Anticorrupción.",
        "a": "cv26-villarejo"
      },
      "cv26-edge-094": {
        "type": "Mención de Bono al hablar de las facturas del Yak-42",
        "reason": "El nombre de Bono aparece en la referencia a un libro. Villarejo no identifica a Bono como autor del encargo de investigación."
      },
      "cv26-edge-097": {
        "type": "Análisis técnico documentado por el CCN",
        "reason": "El análisis de los teléfonos consta en la documentación judicial. El entrevistado no atribuye explícitamente la responsabilidad al CNI."
      }
    }
  },
  "02": {
    "metadata": {
      "id": "coronel-villarejo-ceuta-2026-10-12",
      "title": "Elecciones 2026: EL ESCÁNDALO QUE PODRÍA SACUDIR ESPAÑA",
      "url": "https://www.youtube.com/watch?v=qARZpON9_j0",
      "publishedAt": "2026-10-12"
    },
    "nodes": [],
    "edges": [
      {
        "id": "f02-rev-vivienda",
        "a": "ce26-villarejo",
        "b": "ce26-pablo-iglesias",
        "type": "Ejemplo empleado en una pregunta sobre vivienda",
        "note": "El invitado pregunta por las condiciones de una transmisión de vivienda protegida y duda del plazo aplicable. La pregunta deja la legalidad del caso sin determinar.",
        "confidence": "documentado",
        "claimStatus": "pregunta_sin_contrastar"
      }
    ],
    "passages": {
      "ce26-pablo-iglesias": [
        {
          "range": [
            1565,
            1566
          ],
          "time": "01:00:20",
          "spans": [
            {
              "index": 1565,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El invitado se compara de forma irónica con Pablo Iglesias al hablar de sus estudios."
        },
        {
          "range": [
            2196,
            2197
          ],
          "time": "01:23:26",
          "spans": [
            {
              "index": 2196,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "Pablo Iglesias vuelve a aparecer en una pregunta sobre una vivienda de protección oficial."
        }
      ],
      "ce26-full-a25": [
        {
          "range": [
            1562,
            1569
          ],
          "time": "01:00:14",
          "spans": [
            {
              "index": 1563,
              "start": 22,
              "end": 30
            },
            {
              "index": 1564,
              "start": 0,
              "end": 9
            },
            {
              "index": 1565,
              "start": 0,
              "end": 14
            },
            {
              "index": 1566,
              "start": 15,
              "end": 33
            }
          ],
          "observation": "La comparación es irónica. Este pasaje solo sostiene la alusión a Iglesias, sin atribuirle una posición sobre la Guerra Civil."
        }
      ],
      "f02-rev-vivienda": [
        {
          "range": [
            2195,
            2202
          ],
          "time": "01:23:24",
          "spans": [
            {
              "index": 2196,
              "start": 0,
              "end": 14
            },
            {
              "index": 2197,
              "start": 0,
              "end": 18
            },
            {
              "index": 2199,
              "start": 17,
              "end": 37
            },
            {
              "index": 2200,
              "start": 11,
              "end": 18
            },
            {
              "index": 2201,
              "start": 2,
              "end": 9
            }
          ],
          "observation": "Se menciona a Iglesias al preguntar por la venta. El propio interlocutor duda de las restricciones que seguían vigentes."
        }
      ],
      "ce26-angel-olivares": [
        {
          "range": [
            140,
            143
          ],
          "time": "00:05:23",
          "spans": [
            {
              "index": 141,
              "start": 15,
              "end": 28
            },
            {
              "index": 142,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El cargo y el apellido sitúan a Olivares como director de la Policía. Su nombre completo consta en la documentación."
        }
      ],
      "ce26-audit1-edge-36": [
        {
          "range": [
            136,
            145
          ],
          "time": "00:05:13",
          "spans": [
            {
              "index": 136,
              "start": 21,
              "end": 32
            },
            {
              "index": 138,
              "start": 23,
              "end": 27
            },
            {
              "index": 141,
              "start": 21,
              "end": 28
            },
            {
              "index": 142,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "Se habla del caso Roldán y del director de la Policía de la época. La acusación sobre un informe requiere prueba aparte."
        }
      ],
      "ce26-juan-jesus-vivas": [
        {
          "range": [
            299,
            300
          ],
          "time": "00:12:05",
          "spans": [
            {
              "index": 299,
              "start": 30,
              "end": 35
            }
          ],
          "observation": "El apellido se menciona al hablar de los avisos. La identidad completa procede de la referencia externa."
        }
      ],
      "ce26-audit1-edge-38": [
        {
          "range": [
            296,
            302
          ],
          "time": "00:11:59",
          "spans": [
            {
              "index": 296,
              "start": 24,
              "end": 31
            },
            {
              "index": 297,
              "start": 0,
              "end": 23
            },
            {
              "index": 299,
              "start": 30,
              "end": 35
            },
            {
              "index": 301,
              "start": 4,
              "end": 20
            }
          ],
          "observation": "La entrevista atribuye a Vivas una reacción a los avisos. El diálogo reconstruido es la versión del entrevistado."
        }
      ],
      "ce26-audit2-edge-44": [
        {
          "range": [
            852,
            862
          ],
          "time": "00:33:42",
          "spans": [
            {
              "index": 852,
              "start": 16,
              "end": 26
            },
            {
              "index": 853,
              "start": 13,
              "end": 34
            },
            {
              "index": 854,
              "start": 0,
              "end": 7
            },
            {
              "index": 858,
              "start": 23,
              "end": 31
            },
            {
              "index": 861,
              "start": 19,
              "end": 28
            }
          ],
          "observation": "La alusión al antiguo director relaciona el apellido deformado por el subtítulo con la asesoría a Iberdrola. La incompatibilidad alegada requiere otro contraste."
        }
      ],
      "study-f02-sanz-roldan-iberdrola-2020": [
        {
          "range": [
            852,
            862
          ],
          "time": "00:33:42",
          "spans": [
            {
              "index": 852,
              "start": 16,
              "end": 26
            },
            {
              "index": 858,
              "start": 23,
              "end": 31
            },
            {
              "index": 861,
              "start": 19,
              "end": 28
            }
          ],
          "observation": "El relato alude al paso a la empresa. La fecha y las condiciones del nombramiento proceden de la información publicada."
        }
      ],
      "study-f02-reforma-arrendamientos-1985": [
        {
          "range": [
            2001,
            2005
          ],
          "time": "01:16:42",
          "spans": [
            {
              "index": 2001,
              "start": 14,
              "end": 23
            },
            {
              "index": 2003,
              "start": 27,
              "end": 37
            },
            {
              "index": 2004,
              "start": 10,
              "end": 15
            }
          ],
          "observation": "El entrevistado evoca la reforma por el apellido del ministro. El texto legal aporta fecha y alcance."
        }
      ],
      "ce26-rdl-boyer": [
        {
          "range": [
            2003,
            2005
          ],
          "time": "01:16:47",
          "spans": [
            {
              "index": 2003,
              "start": 27,
              "end": 37
            },
            {
              "index": 2004,
              "start": 10,
              "end": 15
            }
          ],
          "observation": "El entrevistado identifica un cambio del régimen de alquileres con Boyer. El número de la norma procede del documento."
        }
      ],
      "ce26-hassan-ii": [
        {
          "range": [
            1025,
            1028
          ],
          "time": "00:40:29",
          "spans": [
            {
              "index": 1025,
              "start": 5,
              "end": 15
            },
            {
              "index": 1027,
              "start": 6,
              "end": 24
            }
          ],
          "observation": "El nombre del padre aparece con otra grafía junto al de Mohamed VI."
        }
      ],
      "ce26-audit1-edge-39": [
        {
          "range": [
            237,
            245
          ],
          "time": "00:09:33",
          "spans": [
            {
              "index": 239,
              "start": 3,
              "end": 19
            },
            {
              "index": 242,
              "start": 3,
              "end": 9
            },
            {
              "index": 243,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "El invitado rectifica el topónimo y dice Tánger. La especificación Med corresponde a la ficha documental y no figura en las palabras citadas."
        }
      ],
      "ce26-tanger-med": [
        {
          "range": [
            237,
            245
          ],
          "time": "00:09:33",
          "spans": [
            {
              "index": 239,
              "start": 3,
              "end": 19
            },
            {
              "index": 242,
              "start": 3,
              "end": 9
            },
            {
              "index": 243,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "El invitado rectifica el topónimo y dice Tánger. La especificación Med corresponde a la ficha documental y no figura en las palabras citadas."
        }
      ],
      "ce26-cannabis-marruecos": [
        {
          "range": [
            231,
            237
          ],
          "time": "00:09:18",
          "spans": [
            {
              "index": 232,
              "start": 3,
              "end": 9
            },
            {
              "index": 233,
              "start": 6,
              "end": 12
            },
            {
              "index": 235,
              "start": 19,
              "end": 27
            }
          ],
          "observation": "El invitado sitúa la actividad de cultivo en una zona concreta. Su valoración sobre el producto se mantiene atribuida."
        }
      ],
      "ce26-full-a16": [
        {
          "range": [
            316,
            323
          ],
          "time": "00:12:45",
          "spans": [
            {
              "index": 316,
              "start": 4,
              "end": 17
            },
            {
              "index": 319,
              "start": 8,
              "end": 21
            },
            {
              "index": 320,
              "start": 10,
              "end": 33
            },
            {
              "index": 322,
              "start": 4,
              "end": 20
            }
          ],
          "observation": "El propio invitado encuadra la explicación de la convocatoria como su convicción. La fecha es de la documentación electoral."
        }
      ],
      "ce26-full-a23": [
        {
          "range": [
            326,
            334
          ],
          "time": "00:13:12",
          "spans": [
            {
              "index": 327,
              "start": 30,
              "end": 38
            },
            {
              "index": 330,
              "start": 0,
              "end": 9
            },
            {
              "index": 333,
              "start": 3,
              "end": 9
            }
          ],
          "observation": "Zapatero aparece en una enumeración antes del cambio de asunto a Tetuán. Esa proximidad no acredita intervención en negocios ni contratos."
        }
      ],
      "ce26-full-a10": [
        {
          "range": [
            352,
            365
          ],
          "time": "00:14:22",
          "spans": [
            {
              "index": 354,
              "start": 3,
              "end": 9
            },
            {
              "index": 359,
              "start": 6,
              "end": 10
            },
            {
              "index": 361,
              "start": 0,
              "end": 13
            },
            {
              "index": 363,
              "start": 3,
              "end": 8
            }
          ],
          "observation": "Se menciona a Bono y se atribuye a terceros una versión sobre compras. El pasaje carece de respaldo contractual."
        }
      ],
      "ce26-alegacion-bono-tetuan": [
        {
          "range": [
            352,
            365
          ],
          "time": "00:14:22",
          "spans": [
            {
              "index": 354,
              "start": 3,
              "end": 9
            },
            {
              "index": 359,
              "start": 6,
              "end": 10
            },
            {
              "index": 361,
              "start": 0,
              "end": 13
            },
            {
              "index": 363,
              "start": 3,
              "end": 8
            }
          ],
          "observation": "Se menciona a Bono y se atribuye a terceros una versión sobre compras. El pasaje carece de respaldo contractual."
        },
        {
          "range": [
            372,
            378
          ],
          "time": "00:15:09",
          "spans": [
            {
              "index": 373,
              "start": 0,
              "end": 6
            },
            {
              "index": 374,
              "start": 16,
              "end": 34
            },
            {
              "index": 376,
              "start": 0,
              "end": 15
            }
          ],
          "observation": "El relato pasa a una agrupación de empresas y a supuestos suministros. Aquí no se nombra a Bono como parte del contrato."
        }
      ],
      "ce26-alegacion-fuga-bolanos": [
        {
          "range": [
            397,
            411
          ],
          "time": "00:16:11",
          "spans": [
            {
              "index": 400,
              "start": 15,
              "end": 34
            },
            {
              "index": 403,
              "start": 18,
              "end": 25
            },
            {
              "index": 407,
              "start": 29,
              "end": 32
            },
            {
              "index": 410,
              "start": 13,
              "end": 31
            }
          ],
          "observation": "Se atribuye al CNI una sospecha que afecta al entorno del ministro. El invitado no exhibe el supuesto informe ni demuestra responsabilidad personal."
        },
        {
          "range": [
            474,
            480
          ],
          "time": "00:19:06",
          "spans": [
            {
              "index": 475,
              "start": 0,
              "end": 16
            },
            {
              "index": 477,
              "start": 0,
              "end": 23
            }
          ],
          "observation": "Se expone una acusación sobre el destino de la información. No queda acreditada en la entrevista."
        }
      ],
      "ce26-full-a04": [
        {
          "range": [
            397,
            411
          ],
          "time": "00:16:11",
          "spans": [
            {
              "index": 400,
              "start": 15,
              "end": 34
            },
            {
              "index": 403,
              "start": 18,
              "end": 25
            },
            {
              "index": 407,
              "start": 29,
              "end": 32
            },
            {
              "index": 410,
              "start": 13,
              "end": 31
            }
          ],
          "observation": "Se atribuye al CNI una sospecha que afecta al entorno del ministro. El invitado no exhibe el supuesto informe ni demuestra responsabilidad personal."
        }
      ],
      "ce26-full-a05": [
        {
          "range": [
            397,
            411
          ],
          "time": "00:16:11",
          "spans": [
            {
              "index": 400,
              "start": 15,
              "end": 34
            },
            {
              "index": 403,
              "start": 18,
              "end": 25
            },
            {
              "index": 407,
              "start": 29,
              "end": 32
            },
            {
              "index": 410,
              "start": 13,
              "end": 31
            }
          ],
          "observation": "Se atribuye al CNI una sospecha que afecta al entorno del ministro. El invitado no exhibe el supuesto informe ni demuestra responsabilidad personal."
        }
      ],
      "ce26-alegacion-grabaciones": [
        {
          "range": [
            592,
            607
          ],
          "time": "00:23:41",
          "spans": [
            {
              "index": 592,
              "start": 3,
              "end": 11
            },
            {
              "index": 597,
              "start": 14,
              "end": 28
            },
            {
              "index": 599,
              "start": 0,
              "end": 7
            },
            {
              "index": 602,
              "start": 5,
              "end": 16
            }
          ],
          "observation": "El entrevistado mezcla una sospecha y comentarios de terceros. La ficha identifica Pegasus. Aquí faltan las pruebas técnicas del contenido extraído."
        }
      ],
      "ce26-full-a12": [
        {
          "range": [
            592,
            607
          ],
          "time": "00:23:41",
          "spans": [
            {
              "index": 592,
              "start": 3,
              "end": 11
            },
            {
              "index": 597,
              "start": 14,
              "end": 28
            },
            {
              "index": 599,
              "start": 0,
              "end": 7
            },
            {
              "index": 602,
              "start": 5,
              "end": 16
            }
          ],
          "observation": "El entrevistado mezcla una sospecha y comentarios de terceros. La ficha identifica Pegasus. Aquí faltan las pruebas técnicas del contenido extraído."
        }
      ],
      "ce26-full-a11": [
        {
          "range": [
            615,
            619
          ],
          "time": "00:24:42",
          "spans": [
            {
              "index": 616,
              "start": 18,
              "end": 25
            },
            {
              "index": 617,
              "start": 33,
              "end": 39
            },
            {
              "index": 618,
              "start": 16,
              "end": 21
            }
          ],
          "observation": "Se reformula una acusación en la conversación. La comparación con el bloque de vivienda se limita a cómo se plantea una sospecha. No se aporta el material mencionado."
        }
      ],
      "ce26-full-a27": [
        {
          "range": [
            615,
            619
          ],
          "time": "00:24:42",
          "spans": [
            {
              "index": 616,
              "start": 18,
              "end": 25
            },
            {
              "index": 617,
              "start": 33,
              "end": 39
            },
            {
              "index": 618,
              "start": 16,
              "end": 21
            }
          ],
          "observation": "Se reformula una acusación en la conversación. La comparación con el bloque de vivienda se limita a cómo se plantea una sospecha. No se aporta el material mencionado."
        },
        {
          "range": [
            1919,
            1935
          ],
          "time": "01:13:34",
          "spans": [
            {
              "index": 1919,
              "start": 24,
              "end": 32
            },
            {
              "index": 1920,
              "start": 22,
              "end": 32
            },
            {
              "index": 1923,
              "start": 0,
              "end": 11
            },
            {
              "index": 1933,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "Se pregunta por planificación y se comenta un fallecimiento. La secuencia no demuestra causalidad. La comparación con la sospecha sobre vídeos es editorial."
        }
      ],
      "ce26-full-a24": [
        {
          "range": [
            616,
            631
          ],
          "time": "00:24:44",
          "spans": [
            {
              "index": 616,
              "start": 18,
              "end": 25
            },
            {
              "index": 621,
              "start": 25,
              "end": 35
            },
            {
              "index": 624,
              "start": 0,
              "end": 14
            },
            {
              "index": 626,
              "start": 0,
              "end": 11
            },
            {
              "index": 629,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El invitado describe una cercanía política y alterna el nombre y el apodo. Su explicación sobre los motivos del ascenso es una interpretación."
        }
      ],
      "ce26-sucesion-marruecos": [
        {
          "range": [
            969,
            976
          ],
          "time": "00:38:09",
          "spans": [
            {
              "index": 969,
              "start": 14,
              "end": 31
            },
            {
              "index": 970,
              "start": 24,
              "end": 34
            },
            {
              "index": 972,
              "start": 25,
              "end": 28
            }
          ],
          "observation": "La conversación se refiere al rey y al heredero mediante su título. La identidad completa del heredero procede de la documentación institucional. Las especulaciones carecen de prueba aquí."
        },
        {
          "range": [
            1112,
            1118
          ],
          "time": "00:43:41",
          "spans": [
            {
              "index": 1112,
              "start": 26,
              "end": 33
            },
            {
              "index": 1113,
              "start": 19,
              "end": 27
            },
            {
              "index": 1116,
              "start": 23,
              "end": 27
            }
          ],
          "observation": "El invitado formula una expectativa sobre la sucesión. Se conserva su carácter hipotético."
        }
      ],
      "ce26-full-a20": [
        {
          "range": [
            969,
            976
          ],
          "time": "00:38:09",
          "spans": [
            {
              "index": 969,
              "start": 14,
              "end": 31
            },
            {
              "index": 970,
              "start": 24,
              "end": 34
            },
            {
              "index": 972,
              "start": 25,
              "end": 28
            }
          ],
          "observation": "La conversación se refiere al rey y al heredero mediante su título. La identidad completa del heredero procede de la documentación institucional. Las especulaciones carecen de prueba aquí."
        }
      ],
      "ce26-full-a21": [
        {
          "range": [
            969,
            976
          ],
          "time": "00:38:09",
          "spans": [
            {
              "index": 969,
              "start": 14,
              "end": 31
            },
            {
              "index": 970,
              "start": 24,
              "end": 34
            },
            {
              "index": 972,
              "start": 25,
              "end": 28
            }
          ],
          "observation": "La conversación se refiere al rey y al heredero mediante su título. La identidad completa del heredero procede de la documentación institucional. Las especulaciones carecen de prueba aquí."
        }
      ],
      "ce26-full-a22": [
        {
          "range": [
            1216,
            1234
          ],
          "time": "00:47:38",
          "spans": [
            {
              "index": 1218,
              "start": 9,
              "end": 23
            },
            {
              "index": 1220,
              "start": 16,
              "end": 32
            },
            {
              "index": 1228,
              "start": 23,
              "end": 28
            },
            {
              "index": 1231,
              "start": 0,
              "end": 11
            }
          ],
          "observation": "El invitado relaciona una pugna entre servicios con beneficios del tráfico de drogas. Ese relato no demuestra la causa de la crisis fronteriza."
        }
      ],
      "ce26-alegacion-reunion-marzo": [
        {
          "range": [
            1247,
            1270
          ],
          "time": "00:48:51",
          "spans": [
            {
              "index": 1248,
              "start": 3,
              "end": 6
            },
            {
              "index": 1253,
              "start": 16,
              "end": 31
            },
            {
              "index": 1260,
              "start": 14,
              "end": 34
            },
            {
              "index": 1262,
              "start": 0,
              "end": 16
            },
            {
              "index": 1269,
              "start": 9,
              "end": 12
            }
          ],
          "observation": "El invitado atribuye al CNI información sobre una reunión previa. Aporta una fecha, pero el supuesto encuentro y su relación con Ceuta quedan sin corroborar."
        }
      ],
      "ce26-full-a06": [
        {
          "range": [
            1247,
            1270
          ],
          "time": "00:48:51",
          "spans": [
            {
              "index": 1248,
              "start": 3,
              "end": 6
            },
            {
              "index": 1253,
              "start": 16,
              "end": 31
            },
            {
              "index": 1260,
              "start": 14,
              "end": 34
            },
            {
              "index": 1262,
              "start": 0,
              "end": 16
            },
            {
              "index": 1269,
              "start": 9,
              "end": 12
            }
          ],
          "observation": "El invitado atribuye al CNI información sobre una reunión previa. Aporta una fecha, pero el supuesto encuentro y su relación con Ceuta quedan sin corroborar."
        }
      ],
      "ce26-full-a07": [
        {
          "range": [
            1247,
            1270
          ],
          "time": "00:48:51",
          "spans": [
            {
              "index": 1248,
              "start": 3,
              "end": 6
            },
            {
              "index": 1253,
              "start": 16,
              "end": 31
            },
            {
              "index": 1260,
              "start": 14,
              "end": 34
            },
            {
              "index": 1262,
              "start": 0,
              "end": 16
            },
            {
              "index": 1269,
              "start": 9,
              "end": 12
            }
          ],
          "observation": "El invitado atribuye al CNI información sobre una reunión previa. Aporta una fecha, pero el supuesto encuentro y su relación con Ceuta quedan sin corroborar."
        }
      ],
      "ce26-propuesta-barcos": [
        {
          "range": [
            1273,
            1287
          ],
          "time": "00:49:43",
          "spans": [
            {
              "index": 1274,
              "start": 7,
              "end": 27
            },
            {
              "index": 1276,
              "start": 8,
              "end": 13
            },
            {
              "index": 1280,
              "start": 0,
              "end": 6
            },
            {
              "index": 1284,
              "start": 0,
              "end": 10
            },
            {
              "index": 1285,
              "start": 29,
              "end": 38
            }
          ],
          "observation": "Villarejo describe una medida que atribuye a terceros. La intervención permite atribuirle el relato de la propuesta. Su adopción oficial y su ejecución quedan sin verificar."
        }
      ],
      "ce26-extra-barcos-propuesta": [
        {
          "range": [
            1273,
            1287
          ],
          "time": "00:49:43",
          "spans": [
            {
              "index": 1274,
              "start": 7,
              "end": 27
            },
            {
              "index": 1276,
              "start": 8,
              "end": 13
            },
            {
              "index": 1280,
              "start": 0,
              "end": 6
            },
            {
              "index": 1284,
              "start": 0,
              "end": 10
            },
            {
              "index": 1285,
              "start": 29,
              "end": 38
            }
          ],
          "observation": "Villarejo describe una medida que atribuye a terceros. La intervención permite atribuirle el relato de la propuesta. Su adopción oficial y su ejecución quedan sin verificar."
        }
      ],
      "ce26-extra-barcos-ceuta": [
        {
          "range": [
            1273,
            1287
          ],
          "time": "00:49:43",
          "spans": [
            {
              "index": 1274,
              "start": 7,
              "end": 27
            },
            {
              "index": 1276,
              "start": 8,
              "end": 13
            },
            {
              "index": 1280,
              "start": 0,
              "end": 6
            },
            {
              "index": 1284,
              "start": 0,
              "end": 10
            },
            {
              "index": 1285,
              "start": 29,
              "end": 38
            }
          ],
          "observation": "Villarejo describe una medida que atribuye a terceros. La intervención permite atribuirle el relato de la propuesta. Su adopción oficial y su ejecución quedan sin verificar."
        }
      ],
      "ce26-opinion-historia": [
        {
          "range": [
            1505,
            1519
          ],
          "time": "00:58:06",
          "spans": [
            {
              "index": 1508,
              "start": 4,
              "end": 10
            },
            {
              "index": 1511,
              "start": 0,
              "end": 12
            },
            {
              "index": 1515,
              "start": 9,
              "end": 22
            },
            {
              "index": 1517,
              "start": 14,
              "end": 20
            }
          ],
          "observation": "La comparación política con Sánchez se formula aquí. La alusión a la Guerra Civil corresponde a otro tramo del relato."
        },
        {
          "range": [
            1582,
            1590
          ],
          "time": "01:00:59",
          "spans": [
            {
              "index": 1583,
              "start": 21,
              "end": 31
            },
            {
              "index": 1586,
              "start": 20,
              "end": 32
            },
            {
              "index": 1589,
              "start": 5,
              "end": 29
            }
          ],
          "observation": "El entrevistado expresa una interpretación causal de la Guerra Civil. Su lectura es una opinión histórica."
        }
      ],
      "ce26-full-a26": [
        {
          "range": [
            1505,
            1519
          ],
          "time": "00:58:06",
          "spans": [
            {
              "index": 1508,
              "start": 4,
              "end": 10
            },
            {
              "index": 1511,
              "start": 0,
              "end": 12
            },
            {
              "index": 1515,
              "start": 9,
              "end": 22
            },
            {
              "index": 1517,
              "start": 14,
              "end": 20
            }
          ],
          "observation": "La comparación política con Sánchez se formula aquí. La alusión a la Guerra Civil corresponde a otro tramo del relato."
        }
      ],
      "ce26-conspiracion-vivienda": [
        {
          "range": [
            1919,
            1935
          ],
          "time": "01:13:34",
          "spans": [
            {
              "index": 1919,
              "start": 24,
              "end": 32
            },
            {
              "index": 1920,
              "start": 22,
              "end": 32
            },
            {
              "index": 1923,
              "start": 0,
              "end": 11
            },
            {
              "index": 1933,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "Se pregunta por planificación y se comenta un fallecimiento. La secuencia no demuestra causalidad. La comparación con la sospecha sobre vídeos es editorial."
        }
      ],
      "ce26-alegacion-operacion-marruecos": [
        {
          "range": [
            2419,
            2429
          ],
          "time": "01:31:35",
          "spans": [
            {
              "index": 2421,
              "start": 9,
              "end": 34
            },
            {
              "index": 2425,
              "start": 17,
              "end": 26
            },
            {
              "index": 2427,
              "start": 16,
              "end": 25
            }
          ],
          "observation": "El entrevistado expone la tesis de su libro sobre la crisis de Ceuta. Habla de servicios de inteligencia y en el otro pasaje menciona al CNI. La entrevista no aporta esos documentos."
        }
      ],
      "ce26-full-a08": [
        {
          "range": [
            2419,
            2429
          ],
          "time": "01:31:35",
          "spans": [
            {
              "index": 2421,
              "start": 9,
              "end": 34
            },
            {
              "index": 2425,
              "start": 17,
              "end": 26
            },
            {
              "index": 2427,
              "start": 16,
              "end": 25
            }
          ],
          "observation": "El entrevistado expone la tesis de su libro sobre la crisis de Ceuta. Habla de servicios de inteligencia y en el otro pasaje menciona al CNI. La entrevista no aporta esos documentos."
        }
      ],
      "ce26-full-a09": [
        {
          "range": [
            2419,
            2429
          ],
          "time": "01:31:35",
          "spans": [
            {
              "index": 2421,
              "start": 9,
              "end": 34
            },
            {
              "index": 2425,
              "start": 17,
              "end": 26
            },
            {
              "index": 2427,
              "start": 16,
              "end": 25
            }
          ],
          "observation": "El entrevistado expone la tesis de su libro sobre la crisis de Ceuta. Habla de servicios de inteligencia y en el otro pasaje menciona al CNI. La entrevista no aporta esos documentos."
        },
        {
          "range": [
            1243,
            1249
          ],
          "time": "00:48:42",
          "spans": [
            {
              "index": 1245,
              "start": 13,
              "end": 30
            },
            {
              "index": 1247,
              "start": 18,
              "end": 29
            },
            {
              "index": 1248,
              "start": 3,
              "end": 6
            }
          ],
          "observation": "El invitado nombra al CNI como supuesto conocedor de una reunión. Esta declaración no acredita el contenido de un informe."
        }
      ],
      "ce26-ceuta-crisis": [
        {
          "range": [
            1651,
            1656
          ],
          "time": "01:03:43",
          "spans": [
            {
              "index": 1652,
              "start": 3,
              "end": 30
            },
            {
              "index": 1653,
              "start": 0,
              "end": 16
            }
          ],
          "observation": "El invitado califica la entrada en Ceuta como una prueba para el Gobierno. La cronología oficial aporta las fechas y las vías de entrada. La expresión que emplea es una valoración.",
          "support": "mixta"
        }
      ],
      "study-v2-ceuta-crisis-2026": [
        {
          "range": [
            1651,
            1656
          ],
          "time": "01:03:43",
          "spans": [
            {
              "index": 1652,
              "start": 3,
              "end": 30
            },
            {
              "index": 1653,
              "start": 0,
              "end": 16
            }
          ],
          "observation": "El invitado califica la entrada en Ceuta como una prueba para el Gobierno. La cronología oficial aporta las fechas y las vías de entrada. La expresión que emplea es una valoración.",
          "support": "mixta"
        }
      ],
      "ce26-espana-gobierno": [
        {
          "range": [
            278,
            285
          ],
          "time": "00:11:12",
          "spans": [
            {
              "index": 280,
              "start": 0,
              "end": 11
            },
            {
              "index": 281,
              "start": 20,
              "end": 40
            },
            {
              "index": 282,
              "start": 0,
              "end": 9
            },
            {
              "index": 283,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "Baños plantea una posible connivencia en una pregunta. El fragmento identifica al Gobierno español y recoge una sospecha sin acreditar un acuerdo.",
          "support": "testimonio"
        }
      ],
      "ce26-interior": [
        {
          "range": [
            499,
            506
          ],
          "time": "00:19:55",
          "spans": [
            {
              "index": 504,
              "start": 24,
              "end": 37
            },
            {
              "index": 505,
              "start": 0,
              "end": 18
            }
          ],
          "observation": "Se menciona la Secretaría de Estado de Interior al recordar una conversación. La referencia identifica el área ministerial, sin precisar el contenido de un expediente.",
          "support": "contexto"
        }
      ],
      "ce26-policia": [
        {
          "range": [
            268,
            276
          ],
          "time": "00:10:54",
          "spans": [
            {
              "index": 272,
              "start": 0,
              "end": 37
            },
            {
              "index": 273,
              "start": 0,
              "end": 5
            },
            {
              "index": 273,
              "start": 10,
              "end": 27
            }
          ],
          "observation": "Baños enumera servicios de información y distingue el de la policía del de la Guardia Civil. La denominación institucional procede del contraste.",
          "support": "mixta"
        }
      ],
      "ce26-dgst": [
        {
          "range": [
            1217,
            1224
          ],
          "time": "00:47:41",
          "spans": [
            {
              "index": 1220,
              "start": 16,
              "end": 32
            },
            {
              "index": 1221,
              "start": 0,
              "end": 35
            }
          ],
          "observation": "El relato diferencia dos servicios marroquíes por sus funciones. Las siglas oficiales se obtienen del documento enlazado. El pasaje no detalla los destinatarios de una nota.",
          "support": "contexto"
        }
      ],
      "ce26-dged": [
        {
          "range": [
            1217,
            1224
          ],
          "time": "00:47:41",
          "spans": [
            {
              "index": 1220,
              "start": 16,
              "end": 32
            },
            {
              "index": 1221,
              "start": 0,
              "end": 35
            }
          ],
          "observation": "El relato diferencia dos servicios marroquíes por sus funciones. Las siglas oficiales se obtienen del documento enlazado. El pasaje no detalla los destinatarios de una nota.",
          "support": "contexto"
        }
      ],
      "ce26-avisos": [
        {
          "range": [
            1247,
            1255
          ],
          "time": "00:48:51",
          "spans": [
            {
              "index": 1247,
              "start": 9,
              "end": 38
            },
            {
              "index": 1248,
              "start": 0,
              "end": 6
            },
            {
              "index": 1250,
              "start": 12,
              "end": 39
            }
          ],
          "observation": "El diálogo afirma que el CNI transmitió información al Gobierno. El registro documental identifica los avisos concretos de julio. La fecha de marzo se refiere a una supuesta reunión.",
          "support": "mixta"
        }
      ],
      "ce26-edge-8": [
        {
          "range": [
            1247,
            1255
          ],
          "time": "00:48:51",
          "spans": [
            {
              "index": 1247,
              "start": 9,
              "end": 38
            },
            {
              "index": 1248,
              "start": 0,
              "end": 6
            },
            {
              "index": 1250,
              "start": 12,
              "end": 39
            }
          ],
          "observation": "El diálogo afirma que el CNI transmitió información al Gobierno. El registro documental identifica los avisos concretos de julio. La fecha de marzo se refiere a una supuesta reunión.",
          "support": "mixta"
        }
      ],
      "ce26-debate-alertas": [
        {
          "range": [
            111,
            117
          ],
          "time": "00:04:13",
          "spans": [
            {
              "index": 112,
              "start": 28,
              "end": 40
            },
            {
              "index": 113,
              "start": 0,
              "end": 39
            },
            {
              "index": 114,
              "start": 0,
              "end": 5
            },
            {
              "index": 114,
              "start": 26,
              "end": 39
            },
            {
              "index": 115,
              "start": 16,
              "end": 26
            }
          ],
          "observation": "Villarejo cuestiona que los servicios ignoraran lo que se preparaba. Distinguir conocimiento previo y alerta formal exige consultar las comunicaciones.",
          "support": "testimonio"
        }
      ],
      "ce26-edge-3": [
        {
          "range": [
            111,
            117
          ],
          "time": "00:04:13",
          "spans": [
            {
              "index": 112,
              "start": 28,
              "end": 40
            },
            {
              "index": 113,
              "start": 0,
              "end": 39
            },
            {
              "index": 114,
              "start": 0,
              "end": 5
            },
            {
              "index": 114,
              "start": 26,
              "end": 39
            },
            {
              "index": 115,
              "start": 16,
              "end": 26
            }
          ],
          "observation": "Villarejo cuestiona que los servicios ignoraran lo que se preparaba. Distinguir conocimiento previo y alerta formal exige consultar las comunicaciones.",
          "support": "testimonio"
        }
      ],
      "ce26-edge-14": [
        {
          "range": [
            111,
            117
          ],
          "time": "00:04:13",
          "spans": [
            {
              "index": 112,
              "start": 28,
              "end": 40
            },
            {
              "index": 113,
              "start": 0,
              "end": 39
            },
            {
              "index": 114,
              "start": 0,
              "end": 5
            },
            {
              "index": 114,
              "start": 26,
              "end": 39
            },
            {
              "index": 115,
              "start": 16,
              "end": 26
            }
          ],
          "observation": "Villarejo cuestiona que los servicios ignoraran lo que se preparaba. Distinguir conocimiento previo y alerta formal exige consultar las comunicaciones.",
          "support": "testimonio"
        }
      ],
      "ce26-hipotesis-marruecos": [
        {
          "range": [
            1253,
            1270
          ],
          "time": "00:49:00",
          "spans": [
            {
              "index": 1253,
              "start": 16,
              "end": 31
            },
            {
              "index": 1254,
              "start": 0,
              "end": 12
            },
            {
              "index": 1260,
              "start": 6,
              "end": 34
            },
            {
              "index": 1261,
              "start": 14,
              "end": 34
            },
            {
              "index": 1262,
              "start": 0,
              "end": 16
            },
            {
              "index": 1268,
              "start": 17,
              "end": 40
            },
            {
              "index": 1269,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "Villarejo describe una supuesta reunión preparatoria y sostiene que el CNI conocía sus detalles. El relato no prueba que un servicio extranjero organizara la entrada.",
          "support": "testimonio"
        },
        {
          "range": [
            1273,
            1279
          ],
          "time": "00:49:43",
          "spans": [
            {
              "index": 1274,
              "start": 33,
              "end": 39
            },
            {
              "index": 1275,
              "start": 0,
              "end": 20
            },
            {
              "index": 1276,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "La continuación sitúa la discusión en Ceuta y da paso a una propuesta de respuesta. Por sí sola no acredita la hipótesis sobre la preparación.",
          "support": "contexto"
        },
        {
          "range": [
            1304,
            1315
          ],
          "time": "00:50:51",
          "spans": [
            {
              "index": 1306,
              "start": 0,
              "end": 17
            },
            {
              "index": 1309,
              "start": 4,
              "end": 23
            },
            {
              "index": 1311,
              "start": 12,
              "end": 27
            },
            {
              "index": 1312,
              "start": 9,
              "end": 25
            }
          ],
          "observation": "El invitado interpreta la retirada como indicio de planificación militar. La secuencia que describe es su argumento, sin verificación independiente.",
          "support": "testimonio"
        },
        {
          "range": [
            1323,
            1329
          ],
          "time": "00:51:39",
          "spans": [
            {
              "index": 1324,
              "start": 25,
              "end": 36
            },
            {
              "index": 1325,
              "start": 0,
              "end": 7
            },
            {
              "index": 1325,
              "start": 24,
              "end": 37
            },
            {
              "index": 1327,
              "start": 0,
              "end": 37
            }
          ],
          "observation": "Villarejo afirma que se identificó a militares y a personal de inteligencia. La atribución de responsabilidades sigue siendo su hipótesis.",
          "support": "testimonio"
        }
      ],
      "ce26-edge-17": [
        {
          "range": [
            1253,
            1270
          ],
          "time": "00:49:00",
          "spans": [
            {
              "index": 1253,
              "start": 16,
              "end": 31
            },
            {
              "index": 1254,
              "start": 0,
              "end": 12
            },
            {
              "index": 1260,
              "start": 6,
              "end": 34
            },
            {
              "index": 1261,
              "start": 14,
              "end": 34
            },
            {
              "index": 1262,
              "start": 0,
              "end": 16
            },
            {
              "index": 1268,
              "start": 17,
              "end": 40
            },
            {
              "index": 1269,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "Villarejo describe una supuesta reunión preparatoria y sostiene que el CNI conocía sus detalles. El relato no prueba que un servicio extranjero organizara la entrada.",
          "support": "testimonio",
          "episodeEvidence": {
            "label": "Ficha del episodio F02",
            "url": "https://zarza.com/podcasts/el-canal-del-coronel-7082028/episodio/elecciones-2026-el-escandalo-que-podria-sacudir-espana/",
            "contribution": "La publicación identifica al presentador y al invitado y sitúa los temas de la conversación. Las afirmaciones corresponden a los interlocutores."
          }
        },
        {
          "range": [
            1273,
            1279
          ],
          "time": "00:49:43",
          "spans": [
            {
              "index": 1274,
              "start": 33,
              "end": 39
            },
            {
              "index": 1275,
              "start": 0,
              "end": 20
            },
            {
              "index": 1276,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "La continuación sitúa la discusión en Ceuta y da paso a una propuesta de respuesta. Por sí sola no acredita la hipótesis sobre la preparación.",
          "support": "contexto",
          "episodeEvidence": {
            "label": "Ficha del episodio F02",
            "url": "https://zarza.com/podcasts/el-canal-del-coronel-7082028/episodio/elecciones-2026-el-escandalo-que-podria-sacudir-espana/",
            "contribution": "La publicación identifica al presentador y al invitado y sitúa los temas de la conversación. Las afirmaciones corresponden a los interlocutores."
          }
        },
        {
          "range": [
            1304,
            1315
          ],
          "time": "00:50:51",
          "spans": [
            {
              "index": 1306,
              "start": 0,
              "end": 17
            },
            {
              "index": 1309,
              "start": 4,
              "end": 23
            },
            {
              "index": 1311,
              "start": 12,
              "end": 27
            },
            {
              "index": 1312,
              "start": 9,
              "end": 25
            }
          ],
          "observation": "El invitado interpreta la retirada como indicio de planificación militar. La secuencia que describe es su argumento, sin verificación independiente.",
          "support": "testimonio",
          "episodeEvidence": {
            "label": "Ficha del episodio F02",
            "url": "https://zarza.com/podcasts/el-canal-del-coronel-7082028/episodio/elecciones-2026-el-escandalo-que-podria-sacudir-espana/",
            "contribution": "La publicación identifica al presentador y al invitado y sitúa los temas de la conversación. Las afirmaciones corresponden a los interlocutores."
          }
        },
        {
          "range": [
            1323,
            1329
          ],
          "time": "00:51:39",
          "spans": [
            {
              "index": 1324,
              "start": 25,
              "end": 36
            },
            {
              "index": 1325,
              "start": 0,
              "end": 7
            },
            {
              "index": 1325,
              "start": 24,
              "end": 37
            },
            {
              "index": 1327,
              "start": 0,
              "end": 37
            }
          ],
          "observation": "Villarejo afirma que se identificó a militares y a personal de inteligencia. La atribución de responsabilidades sigue siendo su hipótesis.",
          "support": "testimonio",
          "episodeEvidence": {
            "label": "Ficha del episodio F02",
            "url": "https://zarza.com/podcasts/el-canal-del-coronel-7082028/episodio/elecciones-2026-el-escandalo-que-podria-sacudir-espana/",
            "contribution": "La publicación identifica al presentador y al invitado y sitúa los temas de la conversación. Las afirmaciones corresponden a los interlocutores."
          }
        }
      ],
      "ce26-narcotrafico": [
        {
          "range": [
            1056,
            1062
          ],
          "time": "00:41:38",
          "spans": [
            {
              "index": 1056,
              "start": 0,
              "end": 15
            },
            {
              "index": 1057,
              "start": 7,
              "end": 13
            },
            {
              "index": 1059,
              "start": 12,
              "end": 40
            },
            {
              "index": 1061,
              "start": 16,
              "end": 30
            }
          ],
          "observation": "El invitado atribuye el control del narcotráfico al Majzén y pasa a hablar de España. Es otro tema de la entrevista. No demuestra una relación causal con la entrada en Ceuta.",
          "support": "testimonio",
          "episodeEvidence": {
            "label": "Ficha del episodio F02",
            "url": "https://zarza.com/podcasts/el-canal-del-coronel-7082028/episodio/elecciones-2026-el-escandalo-que-podria-sacudir-espana/",
            "contribution": "La publicación identifica al presentador y al invitado y sitúa los temas de la conversación. Las afirmaciones corresponden a los interlocutores."
          }
        }
      ],
      "ce26-edge-18": [
        {
          "range": [
            1056,
            1062
          ],
          "time": "00:41:38",
          "spans": [
            {
              "index": 1056,
              "start": 0,
              "end": 15
            },
            {
              "index": 1057,
              "start": 7,
              "end": 13
            },
            {
              "index": 1059,
              "start": 12,
              "end": 40
            },
            {
              "index": 1061,
              "start": 16,
              "end": 30
            }
          ],
          "observation": "El invitado atribuye el control del narcotráfico al Majzén y pasa a hablar de España. Es otro tema de la entrevista. No demuestra una relación causal con la entrada en Ceuta.",
          "support": "testimonio",
          "episodeEvidence": {
            "label": "Ficha del episodio F02",
            "url": "https://zarza.com/podcasts/el-canal-del-coronel-7082028/episodio/elecciones-2026-el-escandalo-que-podria-sacudir-espana/",
            "contribution": "La publicación identifica al presentador y al invitado y sitúa los temas de la conversación. Las afirmaciones corresponden a los interlocutores."
          }
        }
      ],
      "ce26-casteleiro": [
        {
          "range": [
            150,
            151
          ],
          "time": "00:05:52",
          "spans": [
            {
              "index": 150,
              "start": 14,
              "end": 37
            }
          ],
          "observation": "El invitado nombra a la directora por su nombre de pila. El pasaje sobre la comisión precisa el servicio y la documentación aporta el apellido y el nombramiento.",
          "support": "mixta"
        },
        {
          "range": [
            157,
            165
          ],
          "time": "00:06:12",
          "spans": [
            {
              "index": 161,
              "start": 0,
              "end": 17
            },
            {
              "index": 159,
              "start": 0,
              "end": 20
            }
          ],
          "observation": "Se precisa el cargo de la persona de la que se venía hablando. La explicación de su ausencia es la versión del invitado.",
          "support": "mixta"
        }
      ],
      "ce26-full-a14": [
        {
          "range": [
            150,
            151
          ],
          "time": "00:05:52",
          "spans": [
            {
              "index": 150,
              "start": 14,
              "end": 37
            }
          ],
          "observation": "El invitado nombra a la directora por su nombre de pila. El pasaje sobre la comisión precisa el servicio y la documentación aporta el apellido y el nombramiento.",
          "support": "mixta"
        },
        {
          "range": [
            157,
            165
          ],
          "time": "00:06:12",
          "spans": [
            {
              "index": 161,
              "start": 0,
              "end": 17
            },
            {
              "index": 159,
              "start": 0,
              "end": 20
            }
          ],
          "observation": "Se precisa el cargo de la persona de la que se venía hablando. La explicación de su ausencia es la versión del invitado.",
          "support": "mixta"
        }
      ],
      "ce26-moulay-hassan": [
        {
          "range": [
            965,
            971
          ],
          "time": "00:38:01",
          "spans": [
            {
              "index": 969,
              "start": 14,
              "end": 34
            },
            {
              "index": 970,
              "start": 0,
              "end": 9
            },
            {
              "index": 970,
              "start": 24,
              "end": 34
            }
          ],
          "observation": "El diálogo identifica al rey y al heredero por su título. La referencia institucional aporta el nombre del heredero. La insinuación sobre filiación carece de respaldo en el pasaje.",
          "support": "contexto"
        }
      ],
      "ce26-full-a19": [
        {
          "range": [
            965,
            971
          ],
          "time": "00:38:01",
          "spans": [
            {
              "index": 969,
              "start": 14,
              "end": 34
            },
            {
              "index": 970,
              "start": 0,
              "end": 9
            },
            {
              "index": 970,
              "start": 24,
              "end": 34
            }
          ],
          "observation": "El diálogo identifica al rey y al heredero por su título. La referencia institucional aporta el nombre del heredero. La insinuación sobre filiación carece de respaldo en el pasaje.",
          "support": "contexto"
        }
      ],
      "ce26-elecciones-29n": [
        {
          "range": [
            315,
            323
          ],
          "time": "00:12:42",
          "spans": [
            {
              "index": 316,
              "start": 4,
              "end": 17
            },
            {
              "index": 319,
              "start": 8,
              "end": 33
            },
            {
              "index": 320,
              "start": 0,
              "end": 33
            }
          ],
          "observation": "Se atribuye a Sánchez la convocatoria. El motivo que propone Villarejo es su interpretación. El decreto aporta la fecha y el alcance de la convocatoria.",
          "support": "mixta"
        },
        {
          "range": [
            2321,
            2322
          ],
          "time": "01:28:01",
          "spans": [
            {
              "index": 2321,
              "start": 14,
              "end": 40
            }
          ],
          "observation": "El presentador utiliza el 29 de noviembre como horizonte del diálogo. La identificación del día como fecha electoral procede del documento de convocatoria.",
          "support": "contexto"
        }
      ],
      "ce26-full-a15": [
        {
          "range": [
            315,
            323
          ],
          "time": "00:12:42",
          "spans": [
            {
              "index": 316,
              "start": 4,
              "end": 17
            },
            {
              "index": 319,
              "start": 8,
              "end": 33
            },
            {
              "index": 320,
              "start": 0,
              "end": 33
            }
          ],
          "observation": "Se atribuye a Sánchez la convocatoria. El motivo que propone Villarejo es su interpretación. El decreto aporta la fecha y el alcance de la convocatoria.",
          "support": "mixta"
        }
      ],
      "study-v2-elecciones-convocatoria-2026": [
        {
          "range": [
            315,
            323
          ],
          "time": "00:12:42",
          "spans": [
            {
              "index": 316,
              "start": 4,
              "end": 17
            },
            {
              "index": 319,
              "start": 8,
              "end": 33
            },
            {
              "index": 320,
              "start": 0,
              "end": 33
            }
          ],
          "observation": "Se atribuye a Sánchez la convocatoria. El motivo que propone Villarejo es su interpretación. El decreto aporta la fecha y el alcance de la convocatoria.",
          "support": "mixta"
        },
        {
          "range": [
            2321,
            2322
          ],
          "time": "01:28:01",
          "spans": [
            {
              "index": 2321,
              "start": 14,
              "end": 40
            }
          ],
          "observation": "El presentador utiliza el 29 de noviembre como horizonte del diálogo. La identificación del día como fecha electoral procede del documento de convocatoria.",
          "support": "contexto"
        }
      ],
      "ce26-cifras-retornos-ceuta": [
        {
          "range": [
            1328,
            1336
          ],
          "time": "00:51:51",
          "spans": [
            {
              "index": 1329,
              "start": 3,
              "end": 18
            },
            {
              "index": 1330,
              "start": 5,
              "end": 17
            },
            {
              "index": 1329,
              "start": 4,
              "end": 9
            },
            {
              "index": 1333,
              "start": 24,
              "end": 37
            }
          ],
          "observation": "Villarejo contrapone varias cifras sobre quienes se habrían marchado o seguirían en Ceuta. Son estimaciones del relato. El balance documentado se consulta por separado.",
          "support": "testimonio"
        }
      ],
      "ce26-extra-cifras-crisis": [
        {
          "range": [
            1328,
            1336
          ],
          "time": "00:51:51",
          "spans": [
            {
              "index": 1329,
              "start": 3,
              "end": 18
            },
            {
              "index": 1330,
              "start": 5,
              "end": 17
            },
            {
              "index": 1329,
              "start": 4,
              "end": 9
            },
            {
              "index": 1333,
              "start": 24,
              "end": 37
            }
          ],
          "observation": "Villarejo contrapone varias cifras sobre quienes se habrían marchado o seguirían en Ceuta. Son estimaciones del relato. El balance documentado se consulta por separado.",
          "support": "testimonio"
        }
      ],
      "ce26-luis-roldan": [
        {
          "range": [
            134,
            140
          ],
          "time": "00:05:09",
          "spans": [
            {
              "index": 134,
              "start": 17,
              "end": 33
            },
            {
              "index": 136,
              "start": 21,
              "end": 32
            },
            {
              "index": 138,
              "start": 23,
              "end": 27
            }
          ],
          "observation": "El caso se identifica por el apellido y la referencia a Laos. La acusación que formula el invitado sobre un informe requiere prueba independiente.",
          "support": "contexto"
        }
      ],
      "ce26-comision-gastos-reservados": [
        {
          "range": [
            160,
            166
          ],
          "time": "00:06:20",
          "spans": [
            {
              "index": 161,
              "start": 0,
              "end": 17
            },
            {
              "index": 162,
              "start": 8,
              "end": 28
            },
            {
              "index": 165,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "La entrevista emplea el nombre coloquial de la comisión al hablar de la directora del CNI. La fuente institucional precisa la denominación y las competencias.",
          "support": "mixta"
        }
      ],
      "ce26-audit1-edge-37": [
        {
          "range": [
            160,
            166
          ],
          "time": "00:06:20",
          "spans": [
            {
              "index": 161,
              "start": 0,
              "end": 17
            },
            {
              "index": 162,
              "start": 8,
              "end": 28
            },
            {
              "index": 165,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "La entrevista emplea el nombre coloquial de la comisión al hablar de la directora del CNI. La fuente institucional precisa la denominación y las competencias.",
          "support": "mixta"
        }
      ],
      "ce26-las-saunas": [
        {
          "range": [
            554,
            555
          ],
          "time": "00:22:07",
          "spans": [
            {
              "index": 554,
              "start": 26,
              "end": 36
            }
          ],
          "observation": "El invitado da el título del libro en esta línea.",
          "support": "literal"
        }
      ],
      "ce26-audit2-edge-41": [
        {
          "range": [
            553,
            556
          ],
          "time": "00:22:04",
          "spans": [
            {
              "index": 553,
              "start": 11,
              "end": 39
            },
            {
              "index": 554,
              "start": 0,
              "end": 11
            },
            {
              "index": 554,
              "start": 26,
              "end": 36
            }
          ],
          "observation": "Villarejo da el título y dice que lo escribió con Joaquín. La referencia bibliográfica completa el apellido del coautor.",
          "support": "mixta"
        }
      ],
      "ce26-audit2-edge-42": [
        {
          "range": [
            553,
            556
          ],
          "time": "00:22:04",
          "spans": [
            {
              "index": 553,
              "start": 11,
              "end": 39
            },
            {
              "index": 554,
              "start": 0,
              "end": 11
            },
            {
              "index": 554,
              "start": 26,
              "end": 36
            }
          ],
          "observation": "Villarejo da el título y dice que lo escribió con Joaquín. La referencia bibliográfica completa el apellido del coautor.",
          "support": "mixta"
        }
      ],
      "ce26-fuerzas-armadas": [
        {
          "range": [
            655,
            665
          ],
          "time": "00:26:13",
          "spans": [
            {
              "index": 655,
              "start": 19,
              "end": 28
            },
            {
              "index": 656,
              "start": 0,
              "end": 11
            },
            {
              "index": 661,
              "start": 0,
              "end": 20
            },
            {
              "index": 664,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El invitado compara al ejército español con el marroquí. La ficha agrupa la referencia bajo Fuerzas Armadas. Las valoraciones sobre su capacidad son del hablante.",
          "support": "contexto"
        }
      ],
      "ce26-regulares-ceuta": [
        {
          "range": [
            756,
            764
          ],
          "time": "00:30:12",
          "spans": [
            {
              "index": 757,
              "start": 0,
              "end": 5
            },
            {
              "index": 761,
              "start": 19,
              "end": 37
            },
            {
              "index": 762,
              "start": 8,
              "end": 33
            },
            {
              "index": 763,
              "start": 0,
              "end": 18
            }
          ],
          "observation": "Se menciona a los Regulares de Ceuta. La identificación de la unidad, su número y su adscripción militar proceden del registro institucional.",
          "support": "mixta"
        }
      ],
      "ce26-audit2-edge-43": [
        {
          "range": [
            756,
            764
          ],
          "time": "00:30:12",
          "spans": [
            {
              "index": 757,
              "start": 0,
              "end": 5
            },
            {
              "index": 761,
              "start": 19,
              "end": 37
            },
            {
              "index": 762,
              "start": 8,
              "end": 33
            },
            {
              "index": 763,
              "start": 0,
              "end": 18
            }
          ],
          "observation": "Se menciona a los Regulares de Ceuta. La identificación de la unidad, su número y su adscripción militar proceden del registro institucional.",
          "support": "mixta"
        }
      ],
      "ce26-sanz-roldan": [
        {
          "range": [
            852,
            862
          ],
          "time": "00:33:42",
          "spans": [
            {
              "index": 852,
              "start": 16,
              "end": 26
            },
            {
              "index": 853,
              "start": 13,
              "end": 34
            },
            {
              "index": 854,
              "start": 0,
              "end": 7
            },
            {
              "index": 858,
              "start": 23,
              "end": 31
            },
            {
              "index": 861,
              "start": 19,
              "end": 28
            }
          ],
          "observation": "El apellido aparece deformado en los subtítulos. El cargo y la empresa permiten contrastar la identidad. El permiso de compatibilidad procede del registro, no de la acusación del invitado.",
          "support": "mixta"
        }
      ],
      "ce26-audit2-edge-45": [
        {
          "range": [
            852,
            862
          ],
          "time": "00:33:42",
          "spans": [
            {
              "index": 852,
              "start": 16,
              "end": 26
            },
            {
              "index": 853,
              "start": 13,
              "end": 34
            },
            {
              "index": 854,
              "start": 0,
              "end": 7
            },
            {
              "index": 858,
              "start": 23,
              "end": 31
            },
            {
              "index": 861,
              "start": 19,
              "end": 28
            }
          ],
          "observation": "El apellido aparece deformado en los subtítulos. El cargo y la empresa permiten contrastar la identidad. El permiso de compatibilidad procede del registro, no de la acusación del invitado.",
          "support": "mixta"
        }
      ],
      "ce26-iran-contra": [
        {
          "range": [
            1099,
            1108
          ],
          "time": "00:43:11",
          "spans": [
            {
              "index": 1101,
              "start": 17,
              "end": 25
            },
            {
              "index": 1102,
              "start": 30,
              "end": 36
            },
            {
              "index": 1105,
              "start": 20,
              "end": 29
            },
            {
              "index": 1107,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "Villarejo emplea el nombre alternativo Irangate y menciona a Nicaragua y a Oliver North. El episodio se identifica por esas referencias. Su explicación de la financiación queda atribuida.",
          "support": "contexto"
        }
      ],
      "ce26-audit2-edge-50": [
        {
          "range": [
            1099,
            1108
          ],
          "time": "00:43:11",
          "spans": [
            {
              "index": 1101,
              "start": 17,
              "end": 25
            },
            {
              "index": 1102,
              "start": 30,
              "end": 36
            },
            {
              "index": 1105,
              "start": 20,
              "end": 29
            },
            {
              "index": 1107,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "Villarejo emplea el nombre alternativo Irangate y menciona a Nicaragua y a Oliver North. El episodio se identifica por esas referencias. Su explicación de la financiación queda atribuida.",
          "support": "contexto"
        }
      ],
      "ce26-constitucion-1978": [
        {
          "range": [
            714,
            715
          ],
          "time": "00:28:34",
          "spans": [
            {
              "index": 714,
              "start": 0,
              "end": 36
            }
          ],
          "observation": "La Constitución aparece en una distinción entre lealtades institucionales. El año y el alcance normativo proceden del texto legal.",
          "support": "contexto"
        }
      ],
      "ce26-interconexion-electrica": [
        {
          "range": [
            1769,
            1775
          ],
          "time": "01:08:00",
          "spans": [
            {
              "index": 1770,
              "start": 0,
              "end": 23
            },
            {
              "index": 1773,
              "start": 0,
              "end": 20
            },
            {
              "index": 1774,
              "start": 3,
              "end": 20
            }
          ],
          "observation": "Villarejo presenta distintas vías de presión sobre Marruecos. Este tramo fija el país al que se refiere al enumerar después las conexiones energéticas.",
          "support": "contexto"
        },
        {
          "range": [
            1780,
            1786
          ],
          "time": "01:08:24",
          "spans": [
            {
              "index": 1780,
              "start": 19,
              "end": 30
            },
            {
              "index": 1781,
              "start": 0,
              "end": 9
            },
            {
              "index": 1784,
              "start": 10,
              "end": 16
            }
          ],
          "observation": "El invitado incluye la interconexión eléctrica en su enumeración y la distingue del suministro de gas. La referencia técnica describe la infraestructura.",
          "support": "mixta"
        }
      ],
      "ce26-audit2-edge-51": [
        {
          "range": [
            1769,
            1775
          ],
          "time": "01:08:00",
          "spans": [
            {
              "index": 1770,
              "start": 0,
              "end": 23
            },
            {
              "index": 1773,
              "start": 0,
              "end": 20
            },
            {
              "index": 1774,
              "start": 3,
              "end": 20
            }
          ],
          "observation": "Villarejo presenta distintas vías de presión sobre Marruecos. Este tramo fija el país al que se refiere al enumerar después las conexiones energéticas.",
          "support": "contexto"
        },
        {
          "range": [
            1780,
            1786
          ],
          "time": "01:08:24",
          "spans": [
            {
              "index": 1780,
              "start": 19,
              "end": 30
            },
            {
              "index": 1781,
              "start": 0,
              "end": 9
            },
            {
              "index": 1784,
              "start": 10,
              "end": 16
            }
          ],
          "observation": "El invitado incluye la interconexión eléctrica en su enumeración y la distingue del suministro de gas. La referencia técnica describe la infraestructura.",
          "support": "mixta"
        }
      ],
      "ce26-edge-2": [
        {
          "range": [
            47,
            54
          ],
          "time": "00:01:46",
          "spans": [
            {
              "index": 48,
              "start": 0,
              "end": 32
            },
            {
              "index": 49,
              "start": 0,
              "end": 9
            },
            {
              "index": 50,
              "start": 0,
              "end": 15
            },
            {
              "index": 52,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "La presentación identifica al invitado y anuncia Ceuta como asunto central. Su intervención posterior contiene la valoración de la crisis.",
          "support": "episodio",
          "episodeEvidence": {
            "label": "Ficha del episodio F02",
            "url": "https://zarza.com/podcasts/el-canal-del-coronel-7082028/episodio/elecciones-2026-el-escandalo-que-podria-sacudir-espana/",
            "contribution": "La publicación identifica al presentador y al invitado y sitúa los temas de la conversación. Las afirmaciones corresponden a los interlocutores."
          }
        },
        {
          "range": [
            1651,
            1656
          ],
          "time": "01:03:43",
          "spans": [
            {
              "index": 1652,
              "start": 10,
              "end": 30
            },
            {
              "index": 1653,
              "start": 0,
              "end": 16
            },
            {
              "index": 1654,
              "start": 25,
              "end": 38
            }
          ],
          "observation": "El invitado evalúa la respuesta del Gobierno ante la entrada. La ficha registra su intervención como entrevistado.",
          "support": "testimonio",
          "episodeEvidence": {
            "label": "Ficha del episodio F02",
            "url": "https://zarza.com/podcasts/el-canal-del-coronel-7082028/episodio/elecciones-2026-el-escandalo-que-podria-sacudir-espana/",
            "contribution": "La publicación identifica al presentador y al invitado y sitúa los temas de la conversación. Las afirmaciones corresponden a los interlocutores."
          }
        }
      ],
      "ce26-edge-13": [
        {
          "range": [
            171,
            179
          ],
          "time": "00:06:50",
          "spans": [
            {
              "index": 175,
              "start": 0,
              "end": 35
            },
            {
              "index": 176,
              "start": 9,
              "end": 16
            }
          ],
          "observation": "Villarejo incluye la inteligencia militar entre los servicios que trabajaron en la crisis. El nombre completo y la hora de recepción de una comunicación proceden del registro.",
          "support": "mixta"
        }
      ],
      "ce26-edge-16": [
        {
          "range": [
            128,
            135
          ],
          "time": "00:04:56",
          "spans": [
            {
              "index": 132,
              "start": 0,
              "end": 39
            }
          ],
          "observation": "El invitado cuestiona la desclasificación y menciona una cifra de memoria. El documento oficial permite distinguir los informes publicados de su estimación.",
          "support": "mixta"
        }
      ],
      "ce26-edge-19": [
        {
          "range": [
            397,
            404
          ],
          "time": "00:16:11",
          "spans": [
            {
              "index": 398,
              "start": 26,
              "end": 37
            },
            {
              "index": 399,
              "start": 0,
              "end": 33
            },
            {
              "index": 400,
              "start": 15,
              "end": 34
            },
            {
              "index": 401,
              "start": 11,
              "end": 36
            }
          ],
          "observation": "Villarejo alega una filtración hacia un servicio marroquí. La entrevista no aporta el informe que menciona.",
          "support": "testimonio",
          "episodeEvidence": {
            "label": "Ficha del episodio F02",
            "url": "https://zarza.com/podcasts/el-canal-del-coronel-7082028/episodio/elecciones-2026-el-escandalo-que-podria-sacudir-espana/",
            "contribution": "La publicación identifica al presentador y al invitado y sitúa los temas de la conversación. Las afirmaciones corresponden a los interlocutores."
          }
        },
        {
          "range": [
            436,
            442
          ],
          "time": "00:17:51",
          "spans": [
            {
              "index": 436,
              "start": 12,
              "end": 36
            },
            {
              "index": 437,
              "start": 17,
              "end": 37
            }
          ],
          "observation": "En la continuación identifica al CNI como supuesto emisor del aviso. La mención no demuestra una infiltración del propio CNI.",
          "support": "testimonio",
          "episodeEvidence": {
            "label": "Ficha del episodio F02",
            "url": "https://zarza.com/podcasts/el-canal-del-coronel-7082028/episodio/elecciones-2026-el-escandalo-que-podria-sacudir-espana/",
            "contribution": "La publicación identifica al presentador y al invitado y sitúa los temas de la conversación. Las afirmaciones corresponden a los interlocutores."
          }
        }
      ],
      "ce26-full-a17": [
        {
          "range": [
            450,
            457
          ],
          "time": "00:18:15",
          "spans": [
            {
              "index": 450,
              "start": 3,
              "end": 27
            },
            {
              "index": 452,
              "start": 28,
              "end": 35
            },
            {
              "index": 453,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "El diálogo vincula el teléfono del presidente con Pegasus en 2021. La documentación identifica al afectado. El relato sobre la ruta del vuelo no determina quién realizó el ataque.",
          "support": "mixta"
        }
      ],
      "ce26-extra-barcos-derecho": [
        {
          "range": [
            1279,
            1290
          ],
          "time": "00:49:59",
          "spans": [
            {
              "index": 1280,
              "start": 0,
              "end": 19
            },
            {
              "index": 1284,
              "start": 0,
              "end": 18
            },
            {
              "index": 1288,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "La propuesta de traslado colectivo es del invitado. La comparación con las garantías de devolución corresponde al análisis jurídico externo.",
          "support": "mixta"
        }
      ],
      "ce26-audit1-edge-35": [
        {
          "range": [
            134,
            145
          ],
          "time": "00:05:09",
          "spans": [
            {
              "index": 134,
              "start": 17,
              "end": 33
            },
            {
              "index": 140,
              "start": 32,
              "end": 40
            },
            {
              "index": 141,
              "start": 0,
              "end": 31
            },
            {
              "index": 142,
              "start": 0,
              "end": 8
            },
            {
              "index": 143,
              "start": 0,
              "end": 31
            }
          ],
          "observation": "El entrevistado sitúa a Robles y al entonces director de la Policía en su relato sobre Laos. El nombramiento y las fechas se documentan aparte. La coincidencia institucional no prueba la acusación.",
          "support": "mixta"
        }
      ],
      "ce26-audit2-edge-40": [
        {
          "range": [
            495,
            502
          ],
          "time": "00:19:46",
          "spans": [
            {
              "index": 496,
              "start": 3,
              "end": 19
            },
            {
              "index": 499,
              "start": 9,
              "end": 19
            },
            {
              "index": 500,
              "start": 14,
              "end": 36
            },
            {
              "index": 501,
              "start": 0,
              "end": 18
            }
          ],
          "observation": "Villarejo menciona el acceso de Sánchez a la secretaría general y el año. El registro del partido completa la fecha de ratificación.",
          "support": "mixta"
        }
      ],
      "study-f02-psoe-ratificacion-2014": [
        {
          "range": [
            495,
            502
          ],
          "time": "00:19:46",
          "spans": [
            {
              "index": 496,
              "start": 3,
              "end": 19
            },
            {
              "index": 499,
              "start": 9,
              "end": 19
            },
            {
              "index": 500,
              "start": 14,
              "end": 36
            },
            {
              "index": 501,
              "start": 0,
              "end": 18
            }
          ],
          "observation": "Villarejo menciona el acceso de Sánchez a la secretaría general y el año. El registro del partido completa la fecha de ratificación.",
          "support": "mixta"
        }
      ]
    },
    "ideas": [
      {
        "id": "idea-f02-rev-plazo-vivienda",
        "title": "Una restricción de venta puede tener plazo",
        "statement": "Un ejemplo sobre viviendas protegidas exige identificar el régimen de la vivienda y la fecha de transmisión. El propio invitado deja abierta la posibilidad de que una limitación inicial hubiera caducado.",
        "kind": "concepto",
        "domain": "Vivienda y regulación",
        "status": "marco_analitico",
        "origin": "desglose_editorial",
        "source": {
          "sourceId": "F02",
          "title": "Elecciones 2026: EL ESCÁNDALO QUE PODRÍA SACUDIR ESPAÑA",
          "location": "01:23:14–01:23:37",
          "exactQuote": false
        },
        "inquiry": "¿Qué régimen, plazo y fecha constan en la calificación y en la transmisión?",
        "evidence": [
          {
            "sourceId": "F02",
            "anchor": "01:23:14–01:23:37",
            "segmentRange": [
              2191,
              2202
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "El interlocutor pasa de afirmar una prohibición a dudar de si aún seguía en vigor para el caso concreto."
          }
        ]
      }
    ],
    "links": [
      {
        "id": "r-f02-rev-plazo-vivienda",
        "from": "idea-f02-rev-plazo-vivienda",
        "to": "idea-0119",
        "kind": "complementa",
        "note": "El fin social de la vivienda se analiza por separado de las restricciones aplicables en cada fecha.",
        "strength": "conceptual",
        "evidence": [
          {
            "sourceId": "F02",
            "anchor": "01:23:14–01:23:37",
            "segmentRange": [
              2191,
              2202
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "El interlocutor pasa de afirmar una prohibición a dudar de si aún seguía en vigor para el caso concreto."
          }
        ]
      }
    ],
    "decisions": [
      {
        "name": "Pablo Iglesias",
        "id": "ce26-pablo-iglesias",
        "disposition": "variante",
        "occurrences": 2
      }
    ],
    "passageAudit": true
  },
  "03": {
    "metadata": {
      "id": "vaquero-145-joaquin-abad-2026-09-10",
      "title": "LA VIDA SECRETA DE FELIPE VI y el LOBBY GAY del PSOE: Lo que nadie se ha atrevido a publicar | #145",
      "url": "https://www.youtube.com/watch?v=vUxPc3dTw5Y",
      "publishedAt": "2026-09-10"
    },
    "nodes": [
      {
        "id": "on-felipe-gonzalez",
        "name": "Felipe González",
        "kind": "Persona",
        "subtitle": "Persona · F03",
        "note": "Felipe González sirve de referencia temporal para situar una conversación sobre la presidencia de las Cortes.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "vf150-alicia-sanz",
        "name": "Alicia Sanz",
        "kind": "Persona",
        "subtitle": "Persona · F03",
        "note": "Alicia Sanz se presenta en el espacio de publicidad de la entrevista.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "vf150-fernando-grande-marlaska",
        "name": "Fernando Grande-Marlaska",
        "kind": "Persona",
        "subtitle": "Persona · F03",
        "note": "Grande-Marlaska figura en dos enumeraciones de los interlocutores. La inclusión en una lista carece por sí sola de valor probatorio sobre vínculos personales.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "cv26-robles",
        "name": "Margarita Robles",
        "kind": "Persona",
        "subtitle": "Persona · F03",
        "note": "El interlocutor expresa dudas al mencionar a Margarita Robles. El pasaje solo permite registrar que la nombra.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "f73-luis-planas",
        "name": "Luis Planas",
        "kind": "Persona",
        "subtitle": "Persona · F03",
        "note": "Se nombra a Planas en una enumeración de políticos a propósito de Marruecos. La valoración es de los participantes.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "f78-irene-montero",
        "name": "Irene Montero",
        "kind": "Persona",
        "subtitle": "Persona · F03",
        "note": "Se menciona a Irene Montero en una conversación sobre el espacio electoral de Podemos y el PSOE.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "f78-alfonso-guerra",
        "name": "Alfonso Guerra",
        "kind": "Persona",
        "subtitle": "Persona · F03",
        "note": "El invitado atribuye una reacción a Alfonso Guerra al contar su versión del congreso socialista. El entrevistador pide que se aclare ese motivo.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "f79-oscar-puente",
        "name": "Óscar Puente",
        "kind": "Persona",
        "subtitle": "Persona · F03",
        "note": "Se cita a Óscar Puente al interpretar unas palabras públicas sobre la sucesión. La existencia de un pacto previo es una conjetura.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      }
    ],
    "edges": [
      {
        "id": "f03-rev-gonzalez",
        "a": "rv145-episodio",
        "b": "on-felipe-gonzalez",
        "type": "Mención en el episodio",
        "note": "Felipe González sirve de referencia temporal para situar una conversación sobre la presidencia de las Cortes.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f03-rev-marlaska",
        "a": "rv145-episodio",
        "b": "vf150-fernando-grande-marlaska",
        "type": "Mención en el episodio",
        "note": "Grande-Marlaska figura en dos enumeraciones de los interlocutores. La inclusión en una lista carece por sí sola de valor probatorio sobre vínculos personales.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f03-rev-robles",
        "a": "rv145-episodio",
        "b": "cv26-robles",
        "type": "Mención en el episodio",
        "note": "El interlocutor expresa dudas al mencionar a Margarita Robles. El pasaje solo permite registrar que la nombra.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f03-rev-planas",
        "a": "rv145-episodio",
        "b": "f73-luis-planas",
        "type": "Mención en el episodio",
        "note": "Se nombra a Planas en una enumeración de políticos a propósito de Marruecos. La valoración es de los participantes.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f03-rev-montero",
        "a": "rv145-episodio",
        "b": "f78-irene-montero",
        "type": "Mención en el episodio",
        "note": "Se menciona a Irene Montero en una conversación sobre el espacio electoral de Podemos y el PSOE.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f03-rev-comunicacion",
        "a": "vf150-alicia-sanz",
        "b": "rv145-roberto-vaquero",
        "type": "Trabajo de comunicación descrito en publicidad",
        "note": "En el anuncio, Sanz indica que ha gestionado canales y campañas de Roberto Vaquero.",
        "confidence": "documentado",
        "claimStatus": "autopresentacion_publicitaria"
      },
      {
        "id": "f03-rev-congreso",
        "a": "f78-alfonso-guerra",
        "b": "rv145-congreso-psoe-2000",
        "type": "Reacción atribuida en un relato del congreso",
        "note": "El invitado atribuye una reacción a Guerra. La versión del entrevistado carece aquí de confirmación independiente.",
        "confidence": "documentado",
        "claimStatus": "relato_del_invitado"
      },
      {
        "id": "f03-rev-oratoria",
        "a": "f78-alfonso-guerra",
        "b": "f79-oscar-puente",
        "type": "Comparación de estilos oratorios",
        "note": "Los participantes contrastan la oratoria de los dos políticos. La valoración expresa una preferencia personal.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      }
    ],
    "passages": {
      "on-felipe-gonzalez": [
        {
          "range": [
            79,
            80
          ],
          "time": "00:02:18",
          "spans": [
            {
              "index": 79,
              "start": 23,
              "end": 38
            }
          ],
          "observation": "Felipe González sirve de referencia temporal para situar una conversación sobre la presidencia de las Cortes."
        },
        {
          "range": [
            80,
            81
          ],
          "time": "00:02:21",
          "spans": [
            {
              "index": 80,
              "start": 24,
              "end": 39
            }
          ],
          "observation": "Felipe González sirve de referencia temporal para situar una conversación sobre la presidencia de las Cortes."
        },
        {
          "range": [
            513,
            515
          ],
          "time": "00:15:44",
          "spans": [
            {
              "index": 513,
              "start": 32,
              "end": 38
            },
            {
              "index": 514,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "Los interlocutores incluyen a González en una enumeración sobre Marruecos. Es una valoración de los participantes."
        }
      ],
      "vf150-alicia-sanz": [
        {
          "range": [
            2054,
            2055
          ],
          "time": "00:59:14",
          "spans": [
            {
              "index": 2054,
              "start": 23,
              "end": 34
            }
          ],
          "observation": "Alicia Sanz se presenta en el espacio de publicidad de la entrevista."
        },
        {
          "range": [
            2064,
            2065
          ],
          "time": "00:59:35",
          "spans": [
            {
              "index": 2064,
              "start": 10,
              "end": 21
            }
          ],
          "observation": "La segunda aparición corresponde al nombre de su agencia de comunicación."
        }
      ],
      "vf150-fernando-grande-marlaska": [
        {
          "range": [
            512,
            514
          ],
          "time": "00:15:42",
          "spans": [
            {
              "index": 512,
              "start": 29,
              "end": 37
            },
            {
              "index": 513,
              "start": 0,
              "end": 15
            }
          ],
          "observation": "Grande-Marlaska figura en dos enumeraciones de los interlocutores. La inclusión en una lista carece por sí sola de valor probatorio sobre vínculos personales."
        },
        {
          "range": [
            522,
            524
          ],
          "time": "00:15:59",
          "spans": [
            {
              "index": 522,
              "start": 27,
              "end": 35
            },
            {
              "index": 523,
              "start": 0,
              "end": 15
            }
          ],
          "observation": "Grande-Marlaska figura en dos enumeraciones de los interlocutores. La inclusión en una lista carece por sí sola de valor probatorio sobre vínculos personales."
        }
      ],
      "cv26-robles": [
        {
          "range": [
            672,
            673
          ],
          "time": "00:20:22",
          "spans": [
            {
              "index": 672,
              "start": 22,
              "end": 38
            }
          ],
          "observation": "El interlocutor expresa dudas al mencionar a Margarita Robles. El pasaje solo permite registrar que la nombra."
        }
      ],
      "f73-luis-planas": [
        {
          "range": [
            509,
            510
          ],
          "time": "00:15:37",
          "spans": [
            {
              "index": 509,
              "start": 20,
              "end": 31
            }
          ],
          "observation": "Se nombra a Planas en una enumeración de políticos a propósito de Marruecos. La valoración es de los participantes."
        }
      ],
      "f78-irene-montero": [
        {
          "range": [
            1065,
            1066
          ],
          "time": "00:30:43",
          "spans": [
            {
              "index": 1065,
              "start": 15,
              "end": 28
            }
          ],
          "observation": "Se menciona a Irene Montero en una conversación sobre el espacio electoral de Podemos y el PSOE."
        }
      ],
      "f78-alfonso-guerra": [
        {
          "range": [
            1674,
            1675
          ],
          "time": "00:48:46",
          "spans": [
            {
              "index": 1674,
              "start": 9,
              "end": 23
            }
          ],
          "observation": "El invitado atribuye una reacción a Alfonso Guerra al contar su versión del congreso socialista. El entrevistador pide que se aclare ese motivo."
        },
        {
          "range": [
            1684,
            1685
          ],
          "time": "00:49:01",
          "spans": [
            {
              "index": 1684,
              "start": 15,
              "end": 29
            }
          ],
          "observation": "El invitado atribuye una reacción a Alfonso Guerra al contar su versión del congreso socialista. El entrevistador pide que se aclare ese motivo."
        },
        {
          "range": [
            1866,
            1872
          ],
          "time": "00:54:06",
          "spans": [
            {
              "index": 1866,
              "start": 0,
              "end": 6
            },
            {
              "index": 1870,
              "start": 19,
              "end": 27
            }
          ],
          "observation": "El apellido de Guerra reaparece al valorar su forma de hablar en público."
        }
      ],
      "f79-oscar-puente": [
        {
          "range": [
            712,
            713
          ],
          "time": "00:21:25",
          "spans": [
            {
              "index": 712,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "Se cita a Óscar Puente al interpretar unas palabras públicas sobre la sucesión. La existencia de un pacto previo es una conjetura."
        },
        {
          "range": [
            716,
            717
          ],
          "time": "00:21:32",
          "spans": [
            {
              "index": 716,
              "start": 3,
              "end": 15
            }
          ],
          "observation": "Se cita a Óscar Puente al interpretar unas palabras públicas sobre la sucesión. La existencia de un pacto previo es una conjetura."
        },
        {
          "range": [
            1872,
            1873
          ],
          "time": "00:54:16",
          "spans": [
            {
              "index": 1872,
              "start": 20,
              "end": 32
            }
          ],
          "observation": "Puente sirve de término de comparación en la valoración de la oratoria de Guerra."
        }
      ],
      "f03-rev-gonzalez": [
        {
          "range": [
            79,
            80
          ],
          "time": "00:02:18",
          "spans": [
            {
              "index": 79,
              "start": 23,
              "end": 38
            }
          ],
          "observation": "Felipe González sirve de referencia temporal para situar una conversación sobre la presidencia de las Cortes."
        },
        {
          "range": [
            80,
            81
          ],
          "time": "00:02:21",
          "spans": [
            {
              "index": 80,
              "start": 24,
              "end": 39
            }
          ],
          "observation": "Felipe González sirve de referencia temporal para situar una conversación sobre la presidencia de las Cortes."
        },
        {
          "range": [
            513,
            515
          ],
          "time": "00:15:44",
          "spans": [
            {
              "index": 513,
              "start": 32,
              "end": 38
            },
            {
              "index": 514,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "Los interlocutores incluyen a González en una enumeración sobre Marruecos. Es una valoración de los participantes."
        }
      ],
      "f03-rev-marlaska": [
        {
          "range": [
            512,
            514
          ],
          "time": "00:15:42",
          "spans": [
            {
              "index": 512,
              "start": 29,
              "end": 37
            },
            {
              "index": 513,
              "start": 0,
              "end": 15
            }
          ],
          "observation": "Grande-Marlaska figura en dos enumeraciones de los interlocutores. La inclusión en una lista carece por sí sola de valor probatorio sobre vínculos personales."
        },
        {
          "range": [
            522,
            524
          ],
          "time": "00:15:59",
          "spans": [
            {
              "index": 522,
              "start": 27,
              "end": 35
            },
            {
              "index": 523,
              "start": 0,
              "end": 15
            }
          ],
          "observation": "Grande-Marlaska figura en dos enumeraciones de los interlocutores. La inclusión en una lista carece por sí sola de valor probatorio sobre vínculos personales."
        }
      ],
      "f03-rev-robles": [
        {
          "range": [
            672,
            673
          ],
          "time": "00:20:22",
          "spans": [
            {
              "index": 672,
              "start": 22,
              "end": 38
            }
          ],
          "observation": "El interlocutor expresa dudas al mencionar a Margarita Robles. El pasaje solo permite registrar que la nombra."
        }
      ],
      "f03-rev-planas": [
        {
          "range": [
            509,
            510
          ],
          "time": "00:15:37",
          "spans": [
            {
              "index": 509,
              "start": 20,
              "end": 31
            }
          ],
          "observation": "Se nombra a Planas en una enumeración de políticos a propósito de Marruecos. La valoración es de los participantes."
        }
      ],
      "f03-rev-montero": [
        {
          "range": [
            1065,
            1066
          ],
          "time": "00:30:43",
          "spans": [
            {
              "index": 1065,
              "start": 15,
              "end": 28
            }
          ],
          "observation": "Se menciona a Irene Montero en una conversación sobre el espacio electoral de Podemos y el PSOE."
        }
      ],
      "f03-rev-comunicacion": [
        {
          "range": [
            2053,
            2066
          ],
          "time": "00:59:13",
          "spans": [
            {
              "index": 2054,
              "start": 23,
              "end": 34
            },
            {
              "index": 2056,
              "start": 15,
              "end": 27
            },
            {
              "index": 2057,
              "start": 13,
              "end": 28
            },
            {
              "index": 2064,
              "start": 10,
              "end": 28
            }
          ],
          "observation": "Sanz distingue su trabajo para el presentador del lanzamiento de su agencia. Interviene en el anuncio."
        }
      ],
      "f03-rev-congreso": [
        {
          "range": [
            1664,
            1679
          ],
          "time": "00:48:23",
          "spans": [
            {
              "index": 1665,
              "start": 25,
              "end": 33
            },
            {
              "index": 1666,
              "start": 16,
              "end": 25
            },
            {
              "index": 1674,
              "start": 9,
              "end": 23
            },
            {
              "index": 1677,
              "start": 13,
              "end": 21
            }
          ],
          "observation": "El invitado identifica a los contendientes del congreso y propone un motivo para el resultado. La documentación acredita la elección, mientras que los motivos se atribuyen al invitado."
        }
      ],
      "study-f03-congreso-psoe-2000": [
        {
          "range": [
            1664,
            1679
          ],
          "time": "00:48:23",
          "spans": [
            {
              "index": 1665,
              "start": 25,
              "end": 33
            },
            {
              "index": 1666,
              "start": 16,
              "end": 25
            },
            {
              "index": 1674,
              "start": 9,
              "end": 23
            },
            {
              "index": 1677,
              "start": 13,
              "end": 21
            }
          ],
          "observation": "El invitado identifica a los contendientes del congreso y propone un motivo para el resultado. La documentación acredita la elección, mientras que los motivos se atribuyen al invitado."
        }
      ],
      "rv145-congreso-psoe-2000": [
        {
          "range": [
            1664,
            1679
          ],
          "time": "00:48:23",
          "spans": [
            {
              "index": 1665,
              "start": 25,
              "end": 33
            },
            {
              "index": 1666,
              "start": 16,
              "end": 25
            },
            {
              "index": 1674,
              "start": 9,
              "end": 23
            },
            {
              "index": 1677,
              "start": 13,
              "end": 21
            }
          ],
          "observation": "El invitado identifica a los contendientes del congreso y propone un motivo para el resultado. La documentación acredita la elección, mientras que los motivos se atribuyen al invitado."
        }
      ],
      "f03-rev-oratoria": [
        {
          "range": [
            1866,
            1875
          ],
          "time": "00:54:06",
          "spans": [
            {
              "index": 1866,
              "start": 0,
              "end": 6
            },
            {
              "index": 1870,
              "start": 19,
              "end": 27
            },
            {
              "index": 1872,
              "start": 20,
              "end": 32
            }
          ],
          "observation": "Se compara cómo hablan dos políticos. La comparación se limita al estilo al hablar."
        }
      ],
      "study-f03-incendio-cronica-1985": [
        {
          "range": [
            2493,
            2501
          ],
          "time": "01:11:09",
          "spans": [
            {
              "index": 2494,
              "start": 27,
              "end": 37
            },
            {
              "index": 2495,
              "start": 0,
              "end": 19
            },
            {
              "index": 2499,
              "start": 9,
              "end": 14
            }
          ],
          "observation": "Abad cuenta el incendio y la reparación. El nombre del periódico y la fecha se completan con la referencia documental."
        }
      ],
      "rv145-incendio-cronica": [
        {
          "range": [
            2493,
            2501
          ],
          "time": "01:11:09",
          "spans": [
            {
              "index": 2494,
              "start": 27,
              "end": 37
            },
            {
              "index": 2495,
              "start": 0,
              "end": 19
            },
            {
              "index": 2499,
              "start": 9,
              "end": 14
            }
          ],
          "observation": "Abad cuenta el incendio y la reparación. El nombre del periódico y la fecha se completan con la referencia documental."
        }
      ],
      "rv145-tramo8-edge-9": [
        {
          "range": [
            2493,
            2501
          ],
          "time": "01:11:09",
          "spans": [
            {
              "index": 2494,
              "start": 27,
              "end": 37
            },
            {
              "index": 2495,
              "start": 0,
              "end": 19
            },
            {
              "index": 2499,
              "start": 9,
              "end": 14
            }
          ],
          "observation": "Abad cuenta el incendio y la reparación. El nombre del periódico y la fecha se completan con la referencia documental."
        }
      ],
      "study-f03-mocion-2023": [
        {
          "range": [
            1772,
            1776
          ],
          "time": "00:51:34",
          "spans": [
            {
              "index": 1773,
              "start": 17,
              "end": 34
            },
            {
              "index": 1774,
              "start": 3,
              "end": 10
            }
          ],
          "observation": "Los participantes identifican la moción por el candidato. El resultado y la fecha corresponden a la crónica parlamentaria."
        }
      ],
      "rv145-mocion-2023": [
        {
          "range": [
            1772,
            1776
          ],
          "time": "00:51:34",
          "spans": [
            {
              "index": 1773,
              "start": 17,
              "end": 34
            },
            {
              "index": 1774,
              "start": 3,
              "end": 10
            }
          ],
          "observation": "Los participantes identifican la moción por el candidato. El resultado y la fecha corresponden a la crónica parlamentaria."
        }
      ],
      "rv145-tramo6-edge-1": [
        {
          "range": [
            1772,
            1776
          ],
          "time": "00:51:34",
          "spans": [
            {
              "index": 1773,
              "start": 17,
              "end": 34
            },
            {
              "index": 1774,
              "start": 3,
              "end": 10
            }
          ],
          "observation": "Los participantes identifican la moción por el candidato. El resultado y la fecha corresponden a la crónica parlamentaria."
        }
      ],
      "rv145-tamames": [
        {
          "range": [
            1772,
            1776
          ],
          "time": "00:51:34",
          "spans": [
            {
              "index": 1773,
              "start": 17,
              "end": 34
            },
            {
              "index": 1774,
              "start": 3,
              "end": 10
            }
          ],
          "observation": "Los participantes identifican la moción por el candidato. El resultado y la fecha corresponden a la crónica parlamentaria."
        }
      ],
      "study-f03-botsuana-2012": [
        {
          "range": [
            1324,
            1328
          ],
          "time": "00:38:30",
          "spans": [
            {
              "index": 1325,
              "start": 17,
              "end": 25
            },
            {
              "index": 1326,
              "start": 19,
              "end": 35
            }
          ],
          "observation": "La conversación identifica el viaje por la cacería. Las disculpas y su fecha proceden de la documentación enlazada."
        }
      ],
      "rv145-botsuana-2012": [
        {
          "range": [
            1324,
            1328
          ],
          "time": "00:38:30",
          "spans": [
            {
              "index": 1325,
              "start": 17,
              "end": 25
            },
            {
              "index": 1326,
              "start": 19,
              "end": 35
            }
          ],
          "observation": "La conversación identifica el viaje por la cacería. Las disculpas y su fecha proceden de la documentación enlazada."
        }
      ],
      "study-f03-perejil-formalizacion-2002": [
        {
          "range": [
            3181,
            3189
          ],
          "time": "01:30:16",
          "spans": [
            {
              "index": 3182,
              "start": 0,
              "end": 7
            },
            {
              "index": 3184,
              "start": 9,
              "end": 18
            },
            {
              "index": 3185,
              "start": 9,
              "end": 25
            },
            {
              "index": 3188,
              "start": 11,
              "end": 18
            }
          ],
          "observation": "Se comenta un acuerdo en torno al islote. La fecha y las partes se documentan aparte. Las condiciones citadas reflejan la versión oral."
        }
      ],
      "rv145-perejil-2002": [
        {
          "range": [
            3181,
            3189
          ],
          "time": "01:30:16",
          "spans": [
            {
              "index": 3182,
              "start": 0,
              "end": 7
            },
            {
              "index": 3184,
              "start": 9,
              "end": 18
            },
            {
              "index": 3185,
              "start": 9,
              "end": 25
            },
            {
              "index": 3188,
              "start": 11,
              "end": 18
            }
          ],
          "observation": "Se comenta un acuerdo en torno al islote. La fecha y las partes se documentan aparte. Las condiciones citadas reflejan la versión oral."
        }
      ],
      "rv145-felipe-vi": [
        {
          "range": [
            1404,
            1412
          ],
          "time": "00:40:53",
          "spans": [
            {
              "index": 1405,
              "start": 0,
              "end": 28
            },
            {
              "index": 1409,
              "start": 25,
              "end": 37
            },
            {
              "index": 1410,
              "start": 0,
              "end": 3
            }
          ],
          "observation": "Abad nombra a Felipe al hablar de su formación como rey. La ficha identifica a Felipe VI. La valoración sobre su carácter es del entrevistado.",
          "support": "episodio",
          "episodeEvidence": {
            "label": "Ficha del episodio F03",
            "url": "https://www.ivoox.com/vida-secreta-de-felipe-vi-el-audios-mp3_rf_180376510_1.html",
            "contribution": "La ficha permite identificar a los participantes y el asunto del episodio. La atribución de cada declaración depende del diálogo."
          },
          "documentEvidence": {
            "label": "RTVE · biografía de Felipe VI",
            "url": "https://www.rtve.es/noticias/proclamacion-felipe-vi/biografia/"
          }
        }
      ],
      "rv145-edge-royal-title": [
        {
          "range": [
            1404,
            1412
          ],
          "time": "00:40:53",
          "spans": [
            {
              "index": 1405,
              "start": 0,
              "end": 28
            },
            {
              "index": 1409,
              "start": 25,
              "end": 37
            },
            {
              "index": 1410,
              "start": 0,
              "end": 3
            }
          ],
          "observation": "Abad nombra a Felipe al hablar de su formación como rey. La ficha identifica a Felipe VI. La valoración sobre su carácter es del entrevistado.",
          "support": "episodio",
          "episodeEvidence": {
            "label": "Ficha del episodio F03",
            "url": "https://www.ivoox.com/vida-secreta-de-felipe-vi-el-audios-mp3_rf_180376510_1.html",
            "contribution": "La ficha permite identificar a los participantes y el asunto del episodio. La atribución de cada declaración depende del diálogo."
          }
        }
      ],
      "rv145-episodio": [
        {
          "range": [
            30,
            35
          ],
          "time": "00:00:58",
          "spans": [
            {
              "index": 31,
              "start": 12,
              "end": 27
            },
            {
              "index": 34,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "La bienvenida da el nombre del programa y el del invitado. El número y la fecha se obtienen de la publicación.",
          "support": "episodio",
          "episodeEvidence": {
            "label": "Ficha del episodio F03",
            "url": "https://www.ivoox.com/vida-secreta-de-felipe-vi-el-audios-mp3_rf_180376510_1.html",
            "contribution": "La ficha permite identificar a los participantes y el asunto del episodio. La atribución de cada declaración depende del diálogo."
          }
        }
      ],
      "rv145-alegaciones-vigilancia": [
        {
          "range": [
            242,
            252
          ],
          "time": "00:07:38",
          "spans": [
            {
              "index": 244,
              "start": 20,
              "end": 36
            },
            {
              "index": 247,
              "start": 0,
              "end": 16
            },
            {
              "index": 249,
              "start": 10,
              "end": 32
            }
          ],
          "observation": "El invitado describe un supuesto intercambio de vigilancia por protección. Se registra la alegación, sin dar por comprobados el acuerdo ni las grabaciones.",
          "support": "episodio",
          "episodeEvidence": {
            "label": "Ficha del episodio F03",
            "url": "https://www.ivoox.com/vida-secreta-de-felipe-vi-el-audios-mp3_rf_180376510_1.html",
            "contribution": "La sinopsis identifica el tema de las grabaciones. El relato y las preguntas se distinguen en los subtítulos."
          }
        },
        {
          "range": [
            252,
            260
          ],
          "time": "00:07:55",
          "spans": [
            {
              "index": 254,
              "start": 0,
              "end": 25
            },
            {
              "index": 255,
              "start": 31,
              "end": 39
            },
            {
              "index": 258,
              "start": 0,
              "end": 18
            }
          ],
          "observation": "El presentador pregunta por la supuesta finalidad de la grabación. La respuesta generaliza sobre los servicios secretos sin aportar una prueba del caso.",
          "support": "testimonio",
          "episodeEvidence": {
            "label": "Ficha del episodio F03",
            "url": "https://www.ivoox.com/vida-secreta-de-felipe-vi-el-audios-mp3_rf_180376510_1.html",
            "contribution": "La sinopsis identifica el tema de las grabaciones. El relato y las preguntas se distinguen en los subtítulos."
          }
        }
      ],
      "rv145-edge-reported-topic": [
        {
          "range": [
            242,
            252
          ],
          "time": "00:07:38",
          "spans": [
            {
              "index": 244,
              "start": 20,
              "end": 36
            },
            {
              "index": 247,
              "start": 0,
              "end": 16
            },
            {
              "index": 249,
              "start": 10,
              "end": 32
            }
          ],
          "observation": "El invitado describe un supuesto intercambio de vigilancia por protección. Se registra la alegación, sin dar por comprobados el acuerdo ni las grabaciones.",
          "support": "episodio",
          "episodeEvidence": {
            "label": "Ficha del episodio F03",
            "url": "https://www.ivoox.com/vida-secreta-de-felipe-vi-el-audios-mp3_rf_180376510_1.html",
            "contribution": "La sinopsis identifica el tema de las grabaciones. El relato y las preguntas se distinguen en los subtítulos."
          }
        },
        {
          "range": [
            252,
            260
          ],
          "time": "00:07:55",
          "spans": [
            {
              "index": 254,
              "start": 0,
              "end": 25
            },
            {
              "index": 255,
              "start": 31,
              "end": 39
            },
            {
              "index": 258,
              "start": 0,
              "end": 18
            }
          ],
          "observation": "El presentador pregunta por la supuesta finalidad de la grabación. La respuesta generaliza sobre los servicios secretos sin aportar una prueba del caso.",
          "support": "testimonio",
          "episodeEvidence": {
            "label": "Ficha del episodio F03",
            "url": "https://www.ivoox.com/vida-secreta-de-felipe-vi-el-audios-mp3_rf_180376510_1.html",
            "contribution": "La sinopsis identifica el tema de las grabaciones. El relato y las preguntas se distinguen en los subtítulos."
          }
        }
      ],
      "rv145-nueva-izquierda": [
        {
          "range": [
            1036,
            1045
          ],
          "time": "00:30:01",
          "spans": [
            {
              "index": 1041,
              "start": 15,
              "end": 34
            },
            {
              "index": 1042,
              "start": 0,
              "end": 16
            },
            {
              "index": 1042,
              "start": 26,
              "end": 39
            },
            {
              "index": 1043,
              "start": 0,
              "end": 30
            }
          ],
          "observation": "Se recuerda el paso al PSOE de una corriente vinculada a Izquierda Unida. La identificación como Nueva Izquierda y la aprobación formal proceden del documento enlazado.",
          "support": "mixta"
        }
      ],
      "rv145-tramo3-edge-3": [
        {
          "range": [
            1036,
            1045
          ],
          "time": "00:30:01",
          "spans": [
            {
              "index": 1041,
              "start": 15,
              "end": 34
            },
            {
              "index": 1042,
              "start": 0,
              "end": 16
            },
            {
              "index": 1042,
              "start": 26,
              "end": 39
            },
            {
              "index": 1043,
              "start": 0,
              "end": 30
            }
          ],
          "observation": "Se recuerda el paso al PSOE de una corriente vinculada a Izquierda Unida. La identificación como Nueva Izquierda y la aprobación formal proceden del documento enlazado.",
          "support": "mixta"
        }
      ],
      "study-f03-nueva-izquierda-2001": [
        {
          "range": [
            1036,
            1045
          ],
          "time": "00:30:01",
          "spans": [
            {
              "index": 1041,
              "start": 15,
              "end": 34
            },
            {
              "index": 1042,
              "start": 0,
              "end": 16
            },
            {
              "index": 1042,
              "start": 26,
              "end": 39
            },
            {
              "index": 1043,
              "start": 0,
              "end": 30
            }
          ],
          "observation": "Se recuerda el paso al PSOE de una corriente vinculada a Izquierda Unida. La identificación como Nueva Izquierda y la aprobación formal proceden del documento enlazado.",
          "support": "mixta"
        }
      ],
      "rv145-almeida": [
        {
          "range": [
            1041,
            1044
          ],
          "time": "00:30:07",
          "spans": [
            {
              "index": 1041,
              "start": 15,
              "end": 22
            },
            {
              "index": 1042,
              "start": 12,
              "end": 16
            },
            {
              "index": 1043,
              "start": 15,
              "end": 30
            }
          ],
          "observation": "El apellido y la trayectoria política permiten identificar a Cristina Almeida mediante la referencia de contraste.",
          "support": "contexto"
        }
      ],
      "rv145-lopez-garrido": [
        {
          "range": [
            1041,
            1044
          ],
          "time": "00:30:07",
          "spans": [
            {
              "index": 1041,
              "start": 27,
              "end": 34
            },
            {
              "index": 1042,
              "start": 12,
              "end": 16
            },
            {
              "index": 1043,
              "start": 15,
              "end": 30
            }
          ],
          "observation": "El apellido, junto a Almeida y al paso de la corriente al PSOE, permite identificar a Diego López Garrido en la documentación.",
          "support": "contexto"
        }
      ],
      "rv145-elecciones-madrid-2021": [
        {
          "range": [
            1007,
            1013
          ],
          "time": "00:29:16",
          "spans": [
            {
              "index": 1007,
              "start": 23,
              "end": 37
            },
            {
              "index": 1009,
              "start": 17,
              "end": 23
            },
            {
              "index": 1010,
              "start": 9,
              "end": 21
            }
          ],
          "observation": "El presentador alude a la candidatura de Iglesias frente a Ayuso en Madrid. El año y los resultados proceden del registro electoral.",
          "support": "mixta"
        }
      ],
      "rv145-tramo3-edge-8": [
        {
          "range": [
            1007,
            1013
          ],
          "time": "00:29:16",
          "spans": [
            {
              "index": 1007,
              "start": 23,
              "end": 37
            },
            {
              "index": 1009,
              "start": 17,
              "end": 23
            },
            {
              "index": 1010,
              "start": 9,
              "end": 21
            }
          ],
          "observation": "El presentador alude a la candidatura de Iglesias frente a Ayuso en Madrid. El año y los resultados proceden del registro electoral.",
          "support": "mixta"
        }
      ],
      "study-f03-madrid-2021": [
        {
          "range": [
            1007,
            1013
          ],
          "time": "00:29:16",
          "spans": [
            {
              "index": 1007,
              "start": 23,
              "end": 37
            },
            {
              "index": 1009,
              "start": 17,
              "end": 23
            },
            {
              "index": 1010,
              "start": 9,
              "end": 21
            }
          ],
          "observation": "El presentador alude a la candidatura de Iglesias frente a Ayuso en Madrid. El año y los resultados proceden del registro electoral.",
          "support": "mixta"
        }
      ],
      "rv145-juan-carlos-i": [
        {
          "range": [
            1228,
            1231
          ],
          "time": "00:35:33",
          "spans": [
            {
              "index": 1229,
              "start": 0,
              "end": 14
            },
            {
              "index": 1229,
              "start": 33,
              "end": 37
            },
            {
              "index": 1230,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El nombre se reparte entre dos líneas y se menciona en el contexto de la reina Sofía. La mención no confirma lo que luego se dice sobre su vida privada.",
          "support": "contexto"
        }
      ],
      "rv145-pablo-i": [
        {
          "range": [
            1136,
            1137
          ],
          "time": "00:32:57",
          "spans": [
            {
              "index": 1136,
              "start": 0,
              "end": 36
            }
          ],
          "observation": "Se identifica a Pablo I y su parentesco con Sofía en la misma frase.",
          "support": "literal"
        }
      ],
      "rv145-tramo4-edge-3": [
        {
          "range": [
            1136,
            1137
          ],
          "time": "00:32:57",
          "spans": [
            {
              "index": 1136,
              "start": 0,
              "end": 36
            }
          ],
          "observation": "Se identifica a Pablo I y su parentesco con Sofía en la misma frase.",
          "support": "literal"
        }
      ],
      "rv145-federica": [
        {
          "range": [
            1295,
            1300
          ],
          "time": "00:37:36",
          "spans": [
            {
              "index": 1296,
              "start": 14,
              "end": 22
            },
            {
              "index": 1298,
              "start": 0,
              "end": 11
            }
          ],
          "observation": "Abad alude a la madre de Sofía por su nombre de pila. La ficha biográfica completa la identificación. Solo se registra el parentesco.",
          "support": "contexto"
        }
      ],
      "rv145-tramo4-edge-4": [
        {
          "range": [
            1295,
            1300
          ],
          "time": "00:37:36",
          "spans": [
            {
              "index": 1296,
              "start": 14,
              "end": 22
            },
            {
              "index": 1298,
              "start": 0,
              "end": 11
            }
          ],
          "observation": "Abad alude a la madre de Sofía por su nombre de pila. La ficha biográfica completa la identificación. Solo se registra el parentesco.",
          "support": "contexto"
        }
      ],
      "rv145-proclamacion-2014": [
        {
          "range": [
            1357,
            1365
          ],
          "time": "00:39:26",
          "spans": [
            {
              "index": 1361,
              "start": 0,
              "end": 7
            },
            {
              "index": 1362,
              "start": 29,
              "end": 40
            },
            {
              "index": 1363,
              "start": 0,
              "end": 4
            }
          ],
          "observation": "Los interlocutores sitúan en 2014 el comienzo del reinado. La fecha exacta de proclamación se obtiene de la documentación institucional.",
          "support": "contexto"
        },
        {
          "range": [
            1404,
            1412
          ],
          "time": "00:40:53",
          "spans": [
            {
              "index": 1405,
              "start": 0,
              "end": 28
            },
            {
              "index": 1409,
              "start": 25,
              "end": 37
            },
            {
              "index": 1410,
              "start": 0,
              "end": 3
            }
          ],
          "observation": "El diálogo precisa que se refiere a Felipe y a su formación como rey. El acto de proclamación no se describe aquí.",
          "support": "contexto"
        }
      ],
      "rv145-tramo4-edge-8": [
        {
          "range": [
            1357,
            1365
          ],
          "time": "00:39:26",
          "spans": [
            {
              "index": 1361,
              "start": 0,
              "end": 7
            },
            {
              "index": 1362,
              "start": 29,
              "end": 40
            },
            {
              "index": 1363,
              "start": 0,
              "end": 4
            }
          ],
          "observation": "Los interlocutores sitúan en 2014 el comienzo del reinado. La fecha exacta de proclamación se obtiene de la documentación institucional.",
          "support": "contexto"
        },
        {
          "range": [
            1404,
            1412
          ],
          "time": "00:40:53",
          "spans": [
            {
              "index": 1405,
              "start": 0,
              "end": 28
            },
            {
              "index": 1409,
              "start": 25,
              "end": 37
            },
            {
              "index": 1410,
              "start": 0,
              "end": 3
            }
          ],
          "observation": "El diálogo precisa que se refiere a Felipe y a su formación como rey. El acto de proclamación no se describe aquí.",
          "support": "contexto"
        }
      ],
      "rv145-constitucion": [
        {
          "range": [
            2964,
            2970
          ],
          "time": "01:24:22",
          "spans": [
            {
              "index": 2965,
              "start": 7,
              "end": 38
            },
            {
              "index": 2967,
              "start": 0,
              "end": 19
            },
            {
              "index": 2967,
              "start": 34,
              "end": 40
            },
            {
              "index": 2968,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "Se cita expresamente el artículo 116 al hablar de la disolución de las Cortes. La interpretación de los interlocutores debe cotejarse con el texto legal.",
          "support": "literal"
        }
      ],
      "rv145-fuerzas-armadas": [
        {
          "range": [
            3047,
            3059
          ],
          "time": "01:26:33",
          "spans": [
            {
              "index": 3048,
              "start": 0,
              "end": 23
            },
            {
              "index": 3050,
              "start": 5,
              "end": 12
            },
            {
              "index": 3056,
              "start": 6,
              "end": 14
            },
            {
              "index": 3057,
              "start": 3,
              "end": 15
            }
          ],
          "observation": "El supuesto envío del ejército a Ceuta se plantea como una posibilidad. La ficha encuadra la mención bajo Fuerzas Armadas.",
          "support": "contexto"
        }
      ],
      "rv145-gobierno": [
        {
          "range": [
            1368,
            1376
          ],
          "time": "00:39:46",
          "spans": [
            {
              "index": 1369,
              "start": 0,
              "end": 32
            },
            {
              "index": 1371,
              "start": 11,
              "end": 16
            },
            {
              "index": 1372,
              "start": 5,
              "end": 26
            }
          ],
          "observation": "Abad atribuye al Gobierno la autorización de un desplazamiento y menciona a Defensa. El motivo que sugiere no está documentado en el pasaje.",
          "support": "testimonio"
        }
      ],
      "rv145-letizia": [
        {
          "range": [
            1423,
            1426
          ],
          "time": "00:41:34",
          "spans": [
            {
              "index": 1423,
              "start": 19,
              "end": 35
            },
            {
              "index": 1424,
              "start": 0,
              "end": 18
            }
          ],
          "observation": "La pregunta identifica a los dos contrayentes. La fecha y el lugar de celebración se obtienen de la documentación, sin validar conjeturas sobre la pareja.",
          "support": "mixta"
        }
      ],
      "rv145-boda-2004": [
        {
          "range": [
            1423,
            1426
          ],
          "time": "00:41:34",
          "spans": [
            {
              "index": 1423,
              "start": 19,
              "end": 35
            },
            {
              "index": 1424,
              "start": 0,
              "end": 18
            }
          ],
          "observation": "La pregunta identifica a los dos contrayentes. La fecha y el lugar de celebración se obtienen de la documentación, sin validar conjeturas sobre la pareja.",
          "support": "mixta"
        }
      ],
      "rv145-tramo5-edge-4": [
        {
          "range": [
            1423,
            1426
          ],
          "time": "00:41:34",
          "spans": [
            {
              "index": 1423,
              "start": 19,
              "end": 35
            },
            {
              "index": 1424,
              "start": 0,
              "end": 18
            }
          ],
          "observation": "La pregunta identifica a los dos contrayentes. La fecha y el lugar de celebración se obtienen de la documentación, sin validar conjeturas sobre la pareja.",
          "support": "mixta"
        }
      ],
      "rv145-tramo5-edge-5": [
        {
          "range": [
            1423,
            1426
          ],
          "time": "00:41:34",
          "spans": [
            {
              "index": 1423,
              "start": 19,
              "end": 35
            },
            {
              "index": 1424,
              "start": 0,
              "end": 18
            }
          ],
          "observation": "La pregunta identifica a los dos contrayentes. La fecha y el lugar de celebración se obtienen de la documentación, sin validar conjeturas sobre la pareja.",
          "support": "mixta"
        }
      ],
      "rv145-tramo5-edge-6": [
        {
          "range": [
            1423,
            1426
          ],
          "time": "00:41:34",
          "spans": [
            {
              "index": 1423,
              "start": 19,
              "end": 35
            },
            {
              "index": 1424,
              "start": 0,
              "end": 18
            }
          ],
          "observation": "La pregunta identifica a los dos contrayentes. La fecha y el lugar de celebración se obtienen de la documentación, sin validar conjeturas sobre la pareja.",
          "support": "mixta"
        }
      ],
      "study-f03-boda-2004": [
        {
          "range": [
            1423,
            1426
          ],
          "time": "00:41:34",
          "spans": [
            {
              "index": 1423,
              "start": 19,
              "end": 35
            },
            {
              "index": 1424,
              "start": 0,
              "end": 18
            }
          ],
          "observation": "La pregunta identifica a los dos contrayentes. La fecha y el lugar de celebración se obtienen de la documentación, sin validar conjeturas sobre la pareja.",
          "support": "mixta"
        }
      ],
      "rv145-vera": [
        {
          "range": [
            2018,
            2021
          ],
          "time": "00:58:17",
          "spans": [
            {
              "index": 2018,
              "start": 38,
              "end": 39
            },
            {
              "index": 2019,
              "start": 0,
              "end": 9
            },
            {
              "index": 2019,
              "start": 13,
              "end": 32
            }
          ],
          "observation": "El apellido Vera aparece junto al de Barrionuevo en la discusión sobre los GAL. El registro judicial permite precisar el nombre.",
          "support": "contexto"
        }
      ],
      "rv145-congreso": [
        {
          "range": [
            1842,
            1846
          ],
          "time": "00:53:23",
          "spans": [
            {
              "index": 1844,
              "start": 0,
              "end": 39
            },
            {
              "index": 1845,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "Abad identifica la cámara en la que cubría la actividad parlamentaria.",
          "support": "literal"
        }
      ],
      "rv145-amnistia-2024": [
        {
          "range": [
            1757,
            1763
          ],
          "time": "00:51:07",
          "spans": [
            {
              "index": 1757,
              "start": 13,
              "end": 20
            },
            {
              "index": 1759,
              "start": 30,
              "end": 36
            },
            {
              "index": 1760,
              "start": 0,
              "end": 22
            }
          ],
          "observation": "Los interlocutores comentan la aprobación de la amnistía al evocar una rueda de prensa. La referencia legal aporta el número y la fecha, sin autenticar una cita de Bolaños.",
          "support": "mixta"
        }
      ],
      "study-f03-amnistia-2024": [
        {
          "range": [
            1757,
            1763
          ],
          "time": "00:51:07",
          "spans": [
            {
              "index": 1757,
              "start": 13,
              "end": 20
            },
            {
              "index": 1759,
              "start": 30,
              "end": 36
            },
            {
              "index": 1760,
              "start": 0,
              "end": 22
            }
          ],
          "observation": "Los interlocutores comentan la aprobación de la amnistía al evocar una rueda de prensa. La referencia legal aporta el número y la fecha, sin autenticar una cita de Bolaños.",
          "support": "mixta"
        }
      ],
      "rv145-galindo": [
        {
          "range": [
            1983,
            1987
          ],
          "time": "00:57:20",
          "spans": [
            {
              "index": 1984,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "Se nombra a Galindo en el intercambio sobre los GAL. El documento aporta la identificación completa. La mención no relata una sentencia.",
          "support": "contexto"
        }
      ],
      "rv145-stampa": [
        {
          "range": [
            2201,
            2206
          ],
          "time": "01:03:07",
          "spans": [
            {
              "index": 2202,
              "start": 28,
              "end": 38
            },
            {
              "index": 2203,
              "start": 0,
              "end": 17
            }
          ],
          "observation": "Vaquero recuerda haber invitado al fiscal. El subtítulo altera el apellido Stampa. El nombre completo y el número de la entrevista se contrastan con la publicación.",
          "support": "mixta"
        }
      ],
      "rv145-podcast-111": [
        {
          "range": [
            2201,
            2206
          ],
          "time": "01:03:07",
          "spans": [
            {
              "index": 2202,
              "start": 28,
              "end": 38
            },
            {
              "index": 2203,
              "start": 0,
              "end": 17
            }
          ],
          "observation": "Vaquero recuerda haber invitado al fiscal. El subtítulo altera el apellido Stampa. El nombre completo y el número de la entrevista se contrastan con la publicación.",
          "support": "mixta"
        }
      ],
      "rv145-tramo7-edge-10": [
        {
          "range": [
            2201,
            2206
          ],
          "time": "01:03:07",
          "spans": [
            {
              "index": 2202,
              "start": 28,
              "end": 38
            },
            {
              "index": 2203,
              "start": 0,
              "end": 17
            }
          ],
          "observation": "Vaquero recuerda haber invitado al fiscal. El subtítulo altera el apellido Stampa. El nombre completo y el número de la entrevista se contrastan con la publicación.",
          "support": "mixta"
        }
      ],
      "rv145-tramo7-edge-11": [
        {
          "range": [
            2201,
            2206
          ],
          "time": "01:03:07",
          "spans": [
            {
              "index": 2202,
              "start": 28,
              "end": 38
            },
            {
              "index": 2203,
              "start": 0,
              "end": 17
            }
          ],
          "observation": "Vaquero recuerda haber invitado al fiscal. El subtítulo altera el apellido Stampa. El nombre completo y el número de la entrevista se contrastan con la publicación.",
          "support": "mixta"
        }
      ],
      "rv145-podcast-67": [
        {
          "range": [
            2127,
            2136
          ],
          "time": "01:01:16",
          "spans": [
            {
              "index": 2127,
              "start": 0,
              "end": 26
            },
            {
              "index": 2130,
              "start": 0,
              "end": 22
            },
            {
              "index": 2134,
              "start": 9,
              "end": 17
            }
          ],
          "observation": "Vaquero explica por qué aplazó una entrevista con Villarejo. El número 67 se identifica por la ficha del otro episodio.",
          "support": "contexto"
        },
        {
          "range": [
            2139,
            2146
          ],
          "time": "01:01:35",
          "spans": [
            {
              "index": 2140,
              "start": 12,
              "end": 20
            },
            {
              "index": 2141,
              "start": 11,
              "end": 38
            }
          ],
          "observation": "La continuación confirma que hubo varias visitas. No permite identificar por sí sola cuál de ellas fue la número 67.",
          "support": "contexto"
        }
      ],
      "rv145-tramo7-edge-8": [
        {
          "range": [
            2127,
            2136
          ],
          "time": "01:01:16",
          "spans": [
            {
              "index": 2127,
              "start": 0,
              "end": 26
            },
            {
              "index": 2130,
              "start": 0,
              "end": 22
            },
            {
              "index": 2134,
              "start": 9,
              "end": 17
            }
          ],
          "observation": "Vaquero explica por qué aplazó una entrevista con Villarejo. El número 67 se identifica por la ficha del otro episodio.",
          "support": "contexto"
        },
        {
          "range": [
            2139,
            2146
          ],
          "time": "01:01:35",
          "spans": [
            {
              "index": 2140,
              "start": 12,
              "end": 20
            },
            {
              "index": 2141,
              "start": 11,
              "end": 38
            }
          ],
          "observation": "La continuación confirma que hubo varias visitas. No permite identificar por sí sola cuál de ellas fue la número 67.",
          "support": "contexto"
        }
      ],
      "rv145-tramo7-edge-9": [
        {
          "range": [
            2127,
            2136
          ],
          "time": "01:01:16",
          "spans": [
            {
              "index": 2127,
              "start": 0,
              "end": 26
            },
            {
              "index": 2130,
              "start": 0,
              "end": 22
            },
            {
              "index": 2134,
              "start": 9,
              "end": 17
            }
          ],
          "observation": "Vaquero explica por qué aplazó una entrevista con Villarejo. El número 67 se identifica por la ficha del otro episodio.",
          "support": "contexto"
        },
        {
          "range": [
            2139,
            2146
          ],
          "time": "01:01:35",
          "spans": [
            {
              "index": 2140,
              "start": 12,
              "end": 20
            },
            {
              "index": 2141,
              "start": 11,
              "end": 38
            }
          ],
          "observation": "La continuación confirma que hubo varias visitas. No permite identificar por sí sola cuál de ellas fue la número 67.",
          "support": "contexto"
        }
      ],
      "rv145-cronica": [
        {
          "range": [
            559,
            565
          ],
          "time": "00:17:09",
          "spans": [
            {
              "index": 560,
              "start": 0,
              "end": 26
            },
            {
              "index": 563,
              "start": 0,
              "end": 22
            }
          ],
          "observation": "Abad se identifica como director de La Crónica. El nombre completo de la cabecera se obtiene por contraste. No se fija la duración con las cifras vacilantes de la entrevista.",
          "support": "mixta"
        }
      ],
      "rv145-tramo7-edge-12": [
        {
          "range": [
            559,
            565
          ],
          "time": "00:17:09",
          "spans": [
            {
              "index": 560,
              "start": 0,
              "end": 26
            },
            {
              "index": 563,
              "start": 0,
              "end": 22
            }
          ],
          "observation": "Abad se identifica como director de La Crónica. El nombre completo de la cabecera se obtiene por contraste. No se fija la duración con las cifras vacilantes de la entrevista.",
          "support": "mixta"
        }
      ],
      "rv145-asensio": [
        {
          "range": [
            848,
            851
          ],
          "time": "00:25:00",
          "spans": [
            {
              "index": 848,
              "start": 14,
              "end": 36
            },
            {
              "index": 849,
              "start": 16,
              "end": 28
            }
          ],
          "observation": "Abad nombra a la persona con la que dice haberse enfrentado. El alcance del litigio se documenta por separado.",
          "support": "testimonio"
        },
        {
          "range": [
            2437,
            2441
          ],
          "time": "01:09:17",
          "spans": [
            {
              "index": 2438,
              "start": 29,
              "end": 33
            },
            {
              "index": 2439,
              "start": 0,
              "end": 7
            },
            {
              "index": 2440,
              "start": 3,
              "end": 10
            }
          ],
          "observation": "La pregunta y la respuesta recuperan el nombre completo, dividido entre dos líneas, y lo sitúan en Almería. La caracterización es del entrevistado.",
          "support": "literal"
        }
      ],
      "rv145-tramo8-edge-2": [
        {
          "range": [
            848,
            851
          ],
          "time": "00:25:00",
          "spans": [
            {
              "index": 848,
              "start": 14,
              "end": 36
            },
            {
              "index": 849,
              "start": 16,
              "end": 28
            }
          ],
          "observation": "Abad nombra a la persona con la que dice haberse enfrentado. El alcance del litigio se documenta por separado.",
          "support": "testimonio"
        }
      ],
      "rv145-poulin": [
        {
          "range": [
            2792,
            2798
          ],
          "time": "01:19:28",
          "spans": [
            {
              "index": 2792,
              "start": 21,
              "end": 27
            },
            {
              "index": 2794,
              "start": 11,
              "end": 22
            },
            {
              "index": 2795,
              "start": 28,
              "end": 39
            },
            {
              "index": 2796,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El subtítulo transcribe el apellido como Paulín. La referencia al homicidio instruido en Almería por Garzón y la crónica permiten identificar a Christian Poulin.",
          "support": "mixta"
        }
      ],
      "rv145-caso-poulin": [
        {
          "range": [
            2792,
            2798
          ],
          "time": "01:19:28",
          "spans": [
            {
              "index": 2792,
              "start": 21,
              "end": 27
            },
            {
              "index": 2794,
              "start": 11,
              "end": 22
            },
            {
              "index": 2795,
              "start": 28,
              "end": 39
            },
            {
              "index": 2796,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El subtítulo transcribe el apellido como Paulín. La referencia al homicidio instruido en Almería por Garzón y la crónica permiten identificar a Christian Poulin.",
          "support": "mixta"
        }
      ],
      "rv145-tramo8-edge-3": [
        {
          "range": [
            2792,
            2798
          ],
          "time": "01:19:28",
          "spans": [
            {
              "index": 2792,
              "start": 21,
              "end": 27
            },
            {
              "index": 2794,
              "start": 11,
              "end": 22
            },
            {
              "index": 2795,
              "start": 28,
              "end": 39
            },
            {
              "index": 2796,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El subtítulo transcribe el apellido como Paulín. La referencia al homicidio instruido en Almería por Garzón y la crónica permiten identificar a Christian Poulin.",
          "support": "mixta"
        }
      ],
      "study-f03-poulin-1992": [
        {
          "range": [
            2792,
            2798
          ],
          "time": "01:19:28",
          "spans": [
            {
              "index": 2792,
              "start": 21,
              "end": 27
            },
            {
              "index": 2794,
              "start": 11,
              "end": 22
            },
            {
              "index": 2795,
              "start": 28,
              "end": 39
            },
            {
              "index": 2796,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El subtítulo transcribe el apellido como Paulín. La referencia al homicidio instruido en Almería por Garzón y la crónica permiten identificar a Christian Poulin.",
          "support": "mixta"
        }
      ],
      "rv145-garzon": [
        {
          "range": [
            2743,
            2746
          ],
          "time": "01:18:11",
          "spans": [
            {
              "index": 2744,
              "start": 18,
              "end": 36
            },
            {
              "index": 2745,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "Se identifica al juez por apellido, profesión y destino. La fuente enlazada completa el nombre.",
          "support": "contexto"
        }
      ],
      "rv145-ataque-abad-1989": [
        {
          "range": [
            2542,
            2547
          ],
          "time": "01:12:23",
          "spans": [
            {
              "index": 2542,
              "start": 8,
              "end": 31
            },
            {
              "index": 2545,
              "start": 15,
              "end": 38
            },
            {
              "index": 2546,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "El entrevistado distingue dos ataques. Identifica el primero por el trayecto hacia su domicilio en verano. La fecha procede de la crónica.",
          "support": "testimonio"
        },
        {
          "range": [
            2554,
            2567
          ],
          "time": "01:12:45",
          "spans": [
            {
              "index": 2557,
              "start": 22,
              "end": 36
            },
            {
              "index": 2558,
              "start": 0,
              "end": 8
            },
            {
              "index": 2560,
              "start": 6,
              "end": 16
            },
            {
              "index": 2563,
              "start": 5,
              "end": 22
            },
            {
              "index": 2566,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "El coche detenido en el camino de casa y los agresores con el rostro cubierto permiten contrastar este episodio con la crónica de 1989. El pasaje no establece la autoría.",
          "support": "mixta"
        }
      ],
      "rv145-tramo8-edge-10": [
        {
          "range": [
            2542,
            2547
          ],
          "time": "01:12:23",
          "spans": [
            {
              "index": 2542,
              "start": 8,
              "end": 31
            },
            {
              "index": 2545,
              "start": 15,
              "end": 38
            },
            {
              "index": 2546,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "El entrevistado distingue dos ataques. Identifica el primero por el trayecto hacia su domicilio en verano. La fecha procede de la crónica.",
          "support": "testimonio"
        },
        {
          "range": [
            2554,
            2567
          ],
          "time": "01:12:45",
          "spans": [
            {
              "index": 2557,
              "start": 22,
              "end": 36
            },
            {
              "index": 2558,
              "start": 0,
              "end": 8
            },
            {
              "index": 2560,
              "start": 6,
              "end": 16
            },
            {
              "index": 2563,
              "start": 5,
              "end": 22
            },
            {
              "index": 2566,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "El coche detenido en el camino de casa y los agresores con el rostro cubierto permiten contrastar este episodio con la crónica de 1989. El pasaje no establece la autoría.",
          "support": "mixta"
        }
      ],
      "study-f03-ataque-abad-1989": [
        {
          "range": [
            2542,
            2547
          ],
          "time": "01:12:23",
          "spans": [
            {
              "index": 2542,
              "start": 8,
              "end": 31
            },
            {
              "index": 2545,
              "start": 15,
              "end": 38
            },
            {
              "index": 2546,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "El entrevistado distingue dos ataques. Identifica el primero por el trayecto hacia su domicilio en verano. La fecha procede de la crónica.",
          "support": "testimonio"
        },
        {
          "range": [
            2554,
            2567
          ],
          "time": "01:12:45",
          "spans": [
            {
              "index": 2557,
              "start": 22,
              "end": 36
            },
            {
              "index": 2558,
              "start": 0,
              "end": 8
            },
            {
              "index": 2560,
              "start": 6,
              "end": 16
            },
            {
              "index": 2563,
              "start": 5,
              "end": 22
            },
            {
              "index": 2566,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "El coche detenido en el camino de casa y los agresores con el rostro cubierto permiten contrastar este episodio con la crónica de 1989. El pasaje no establece la autoría.",
          "support": "mixta"
        }
      ],
      "rv145-ataque-abad-1992": [
        {
          "range": [
            2595,
            2609
          ],
          "time": "01:13:49",
          "spans": [
            {
              "index": 2596,
              "start": 0,
              "end": 14
            },
            {
              "index": 2596,
              "start": 20,
              "end": 34
            },
            {
              "index": 2597,
              "start": 0,
              "end": 6
            },
            {
              "index": 2599,
              "start": 19,
              "end": 27
            },
            {
              "index": 2603,
              "start": 0,
              "end": 36
            }
          ],
          "observation": "El segundo relato describe disparos en la ciudad cuando Abad circulaba con escolta. La crónica de 1992 sitúa el ataque en una vía urbana y aporta la fecha.",
          "support": "mixta"
        }
      ],
      "rv145-tramo8-edge-11": [
        {
          "range": [
            2595,
            2609
          ],
          "time": "01:13:49",
          "spans": [
            {
              "index": 2596,
              "start": 0,
              "end": 14
            },
            {
              "index": 2596,
              "start": 20,
              "end": 34
            },
            {
              "index": 2597,
              "start": 0,
              "end": 6
            },
            {
              "index": 2599,
              "start": 19,
              "end": 27
            },
            {
              "index": 2603,
              "start": 0,
              "end": 36
            }
          ],
          "observation": "El segundo relato describe disparos en la ciudad cuando Abad circulaba con escolta. La crónica de 1992 sitúa el ataque en una vía urbana y aporta la fecha.",
          "support": "mixta"
        }
      ],
      "study-f03-ataque-abad-1992": [
        {
          "range": [
            2595,
            2609
          ],
          "time": "01:13:49",
          "spans": [
            {
              "index": 2596,
              "start": 0,
              "end": 14
            },
            {
              "index": 2596,
              "start": 20,
              "end": 34
            },
            {
              "index": 2597,
              "start": 0,
              "end": 6
            },
            {
              "index": 2599,
              "start": 19,
              "end": 27
            },
            {
              "index": 2603,
              "start": 0,
              "end": 36
            }
          ],
          "observation": "El segundo relato describe disparos en la ciudad cuando Abad circulaba con escolta. La crónica de 1992 sitúa el ataque en una vía urbana y aporta la fecha.",
          "support": "mixta"
        }
      ],
      "rv145-muerte-asensio": [
        {
          "range": [
            2716,
            2726
          ],
          "time": "01:17:29",
          "spans": [
            {
              "index": 2716,
              "start": 4,
              "end": 11
            },
            {
              "index": 2722,
              "start": 2,
              "end": 36
            },
            {
              "index": 2723,
              "start": 0,
              "end": 12
            },
            {
              "index": 2725,
              "start": 9,
              "end": 26
            }
          ],
          "observation": "Abad distingue la muerte posterior de Asensio del homicidio mencionado antes. La crónica aporta el año. Estas palabras no identifican al autor.",
          "support": "mixta"
        }
      ],
      "rv145-tramo8-edge-12": [
        {
          "range": [
            2716,
            2726
          ],
          "time": "01:17:29",
          "spans": [
            {
              "index": 2716,
              "start": 4,
              "end": 11
            },
            {
              "index": 2722,
              "start": 2,
              "end": 36
            },
            {
              "index": 2723,
              "start": 0,
              "end": 12
            },
            {
              "index": 2725,
              "start": 9,
              "end": 26
            }
          ],
          "observation": "Abad distingue la muerte posterior de Asensio del homicidio mencionado antes. La crónica aporta el año. Estas palabras no identifican al autor.",
          "support": "mixta"
        }
      ],
      "study-f03-asensio-2004": [
        {
          "range": [
            2716,
            2726
          ],
          "time": "01:17:29",
          "spans": [
            {
              "index": 2716,
              "start": 4,
              "end": 11
            },
            {
              "index": 2722,
              "start": 2,
              "end": 36
            },
            {
              "index": 2723,
              "start": 0,
              "end": 12
            },
            {
              "index": 2725,
              "start": 9,
              "end": 26
            }
          ],
          "observation": "Abad distingue la muerte posterior de Asensio del homicidio mencionado antes. La crónica aporta el año. Estas palabras no identifican al autor.",
          "support": "mixta"
        }
      ],
      "rv145-tramo4-edge-1": [
        {
          "range": [
            1108,
            1115
          ],
          "time": "00:32:08",
          "spans": [
            {
              "index": 1110,
              "start": 7,
              "end": 33
            },
            {
              "index": 1111,
              "start": 8,
              "end": 22
            }
          ],
          "observation": "Se menciona al padre de Felipe sin nombrarlo. El nombre de Juan Carlos I y el parentesco proceden de la ficha biográfica.",
          "support": "contexto"
        }
      ],
      "rv145-tramo4-edge-2": [
        {
          "range": [
            1404,
            1412
          ],
          "time": "00:40:53",
          "spans": [
            {
              "index": 1405,
              "start": 0,
              "end": 28
            },
            {
              "index": 1409,
              "start": 25,
              "end": 37
            },
            {
              "index": 1410,
              "start": 0,
              "end": 3
            }
          ],
          "observation": "Abad identifica a Sofía al describir la educación de Felipe. La referencia biográfica confirma el parentesco.",
          "support": "contexto"
        }
      ],
      "rv145-tramo4-edge-6": [
        {
          "range": [
            1324,
            1329
          ],
          "time": "00:38:30",
          "spans": [
            {
              "index": 1325,
              "start": 0,
              "end": 25
            },
            {
              "index": 1326,
              "start": 0,
              "end": 8
            },
            {
              "index": 1327,
              "start": 6,
              "end": 12
            }
          ],
          "observation": "El entrevistado evoca el viaje por el lugar y la cacería. La atribución a Juan Carlos I, la fecha y las disculpas se documentan aparte.",
          "support": "mixta"
        }
      ],
      "rv145-tramo5-edge-7": [
        {
          "range": [
            1655,
            1668
          ],
          "time": "00:48:09",
          "spans": [
            {
              "index": 1656,
              "start": 21,
              "end": 30
            },
            {
              "index": 1660,
              "start": 0,
              "end": 15
            },
            {
              "index": 1665,
              "start": 25,
              "end": 33
            },
            {
              "index": 1666,
              "start": 27,
              "end": 40
            },
            {
              "index": 1667,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "Abad sitúa a Bono en un congreso para decidir la dirección del PSOE. El número del congreso y las cifras de votos se obtienen del registro del partido.",
          "support": "contexto"
        },
        {
          "range": [
            1674,
            1683
          ],
          "time": "00:48:46",
          "spans": [
            {
              "index": 1676,
              "start": 19,
              "end": 36
            },
            {
              "index": 1677,
              "start": 2,
              "end": 21
            }
          ],
          "observation": "Abad relata que se impuso Zapatero. El resultado se contrasta con la documentación. La intención que atribuye a los votantes es su interpretación.",
          "support": "mixta"
        }
      ],
      "rv145-tramo5-edge-8": [
        {
          "range": [
            1655,
            1668
          ],
          "time": "00:48:09",
          "spans": [
            {
              "index": 1656,
              "start": 21,
              "end": 30
            },
            {
              "index": 1660,
              "start": 0,
              "end": 15
            },
            {
              "index": 1665,
              "start": 25,
              "end": 33
            },
            {
              "index": 1666,
              "start": 27,
              "end": 40
            },
            {
              "index": 1667,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "Abad sitúa a Bono en un congreso para decidir la dirección del PSOE. El número del congreso y las cifras de votos se obtienen del registro del partido.",
          "support": "contexto"
        },
        {
          "range": [
            1674,
            1683
          ],
          "time": "00:48:46",
          "spans": [
            {
              "index": 1676,
              "start": 19,
              "end": 36
            },
            {
              "index": 1677,
              "start": 2,
              "end": 21
            }
          ],
          "observation": "Abad relata que se impuso Zapatero. El resultado se contrasta con la documentación. La intención que atribuye a los votantes es su interpretación.",
          "support": "mixta"
        }
      ],
      "rv145-tramo5-edge-9": [
        {
          "range": [
            1655,
            1668
          ],
          "time": "00:48:09",
          "spans": [
            {
              "index": 1656,
              "start": 21,
              "end": 30
            },
            {
              "index": 1660,
              "start": 0,
              "end": 15
            },
            {
              "index": 1665,
              "start": 25,
              "end": 33
            },
            {
              "index": 1666,
              "start": 27,
              "end": 40
            },
            {
              "index": 1667,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "Abad sitúa a Bono en un congreso para decidir la dirección del PSOE. El número del congreso y las cifras de votos se obtienen del registro del partido.",
          "support": "contexto"
        },
        {
          "range": [
            1674,
            1683
          ],
          "time": "00:48:46",
          "spans": [
            {
              "index": 1676,
              "start": 19,
              "end": 36
            },
            {
              "index": 1677,
              "start": 2,
              "end": 21
            }
          ],
          "observation": "Abad relata que se impuso Zapatero. El resultado se contrasta con la documentación. La intención que atribuye a los votantes es su interpretación.",
          "support": "mixta"
        }
      ],
      "rv145-tramo6-edge-3": [
        {
          "range": [
            1771,
            1788
          ],
          "time": "00:51:33",
          "spans": [
            {
              "index": 1773,
              "start": 10,
              "end": 34
            },
            {
              "index": 1774,
              "start": 3,
              "end": 10
            },
            {
              "index": 1782,
              "start": 19,
              "end": 36
            },
            {
              "index": 1783,
              "start": 0,
              "end": 4
            }
          ],
          "observation": "Al comentar la moción de Tamames se identifica a Sánchez entre quienes respondieron. El papel formal del Gobierno se documenta en el registro parlamentario.",
          "support": "testimonio"
        }
      ],
      "rv145-tramo6-edge-9": [
        {
          "range": [
            1802,
            1809
          ],
          "time": "00:52:18",
          "spans": [
            {
              "index": 1802,
              "start": 17,
              "end": 33
            },
            {
              "index": 1806,
              "start": 0,
              "end": 10
            }
          ],
          "observation": "El diálogo sitúa a Anguita en el contexto parlamentario. La condición de diputado y las legislaturas se obtienen de la ficha del Congreso.",
          "support": "contexto"
        }
      ],
      "rv145-tramo6-edge-15": [
        {
          "range": [
            2018,
            2024
          ],
          "time": "00:58:17",
          "spans": [
            {
              "index": 2019,
              "start": 0,
              "end": 32
            },
            {
              "index": 2020,
              "start": 9,
              "end": 23
            },
            {
              "index": 2022,
              "start": 17,
              "end": 37
            }
          ],
          "observation": "La conversación alude a la salida de prisión de Vera y Barrionuevo. Los indultos parciales y su extensión se acreditan con los decretos. El motivo insinuado queda sin corroborar.",
          "support": "contexto"
        }
      ],
      "rv145-tramo6-edge-16": [
        {
          "range": [
            2018,
            2024
          ],
          "time": "00:58:17",
          "spans": [
            {
              "index": 2019,
              "start": 0,
              "end": 32
            },
            {
              "index": 2020,
              "start": 9,
              "end": 23
            },
            {
              "index": 2022,
              "start": 17,
              "end": 37
            }
          ],
          "observation": "La conversación alude a la salida de prisión de Vera y Barrionuevo. Los indultos parciales y su extensión se acreditan con los decretos. El motivo insinuado queda sin corroborar.",
          "support": "contexto"
        }
      ],
      "study-f03-indultos-1998": [
        {
          "range": [
            2018,
            2024
          ],
          "time": "00:58:17",
          "spans": [
            {
              "index": 2019,
              "start": 0,
              "end": 32
            },
            {
              "index": 2020,
              "start": 9,
              "end": 23
            },
            {
              "index": 2022,
              "start": 17,
              "end": 37
            }
          ],
          "observation": "La conversación alude a la salida de prisión de Vera y Barrionuevo. Los indultos parciales y su extensión se acreditan con los decretos. El motivo insinuado queda sin corroborar.",
          "support": "contexto"
        }
      ],
      "rv145-tramo8-edge-4": [
        {
          "range": [
            2712,
            2722
          ],
          "time": "01:17:22",
          "spans": [
            {
              "index": 2713,
              "start": 1,
              "end": 16
            },
            {
              "index": 2719,
              "start": 1,
              "end": 18
            },
            {
              "index": 2717,
              "start": 16,
              "end": 23
            }
          ],
          "observation": "Se atribuye a Asensio la muerte de una persona que aquí no se nombra. El nombre de la víctima aparece más adelante. Las fases procesales constan en la crónica.",
          "support": "testimonio"
        },
        {
          "range": [
            2792,
            2798
          ],
          "time": "01:19:28",
          "spans": [
            {
              "index": 2792,
              "start": 3,
              "end": 10
            },
            {
              "index": 2792,
              "start": 21,
              "end": 27
            },
            {
              "index": 2794,
              "start": 11,
              "end": 22
            },
            {
              "index": 2796,
              "start": 2,
              "end": 8
            }
          ],
          "observation": "Abad distingue instrucción y juicio. La documentación identifica a Poulin y permite comprobar la actuación del juez en el procedimiento contra Asensio.",
          "support": "mixta"
        }
      ],
      "rv145-tramo8-edge-5": [
        {
          "range": [
            2792,
            2798
          ],
          "time": "01:19:28",
          "spans": [
            {
              "index": 2792,
              "start": 3,
              "end": 10
            },
            {
              "index": 2792,
              "start": 21,
              "end": 27
            },
            {
              "index": 2794,
              "start": 11,
              "end": 22
            },
            {
              "index": 2796,
              "start": 2,
              "end": 8
            }
          ],
          "observation": "Abad distingue instrucción y juicio. La documentación identifica a Poulin y permite comprobar la actuación del juez en el procedimiento contra Asensio.",
          "support": "mixta"
        }
      ],
      "rv145-tramo8-edge-6": [
        {
          "range": [
            2741,
            2750
          ],
          "time": "01:18:08",
          "spans": [
            {
              "index": 2741,
              "start": 4,
              "end": 10
            },
            {
              "index": 2744,
              "start": 29,
              "end": 36
            },
            {
              "index": 2745,
              "start": 0,
              "end": 7
            },
            {
              "index": 2748,
              "start": 16,
              "end": 36
            }
          ],
          "observation": "El relato identifica a Garzón como juez destinado en Almería antes de su traslado. Los motivos que aduce el interlocutor no quedan acreditados.",
          "support": "testimonio"
        },
        {
          "range": [
            2785,
            2793
          ],
          "time": "01:19:14",
          "spans": [
            {
              "index": 2787,
              "start": 10,
              "end": 36
            },
            {
              "index": 2788,
              "start": 0,
              "end": 34
            },
            {
              "index": 2791,
              "start": 0,
              "end": 18
            },
            {
              "index": 2792,
              "start": 21,
              "end": 27
            }
          ],
          "observation": "Se identifican los órganos de destino. El puesto y su fecha se precisan con el documento externo.",
          "support": "mixta"
        }
      ],
      "rv145-tramo9-edge-1": [
        {
          "range": [
            3179,
            3189
          ],
          "time": "01:30:13",
          "spans": [
            {
              "index": 3179,
              "start": 25,
              "end": 36
            },
            {
              "index": 3182,
              "start": 0,
              "end": 7
            },
            {
              "index": 3184,
              "start": 9,
              "end": 18
            },
            {
              "index": 3185,
              "start": 9,
              "end": 25
            }
          ],
          "observation": "Los participantes hablan de un acuerdo sobre Perejil. Los gobiernos intervinientes y los términos diplomáticos se identifican en el documento, sin atribuirles aquí una negociación secreta.",
          "support": "contexto"
        }
      ],
      "rv145-tramo9-edge-2": [
        {
          "range": [
            3179,
            3189
          ],
          "time": "01:30:13",
          "spans": [
            {
              "index": 3179,
              "start": 25,
              "end": 36
            },
            {
              "index": 3182,
              "start": 0,
              "end": 7
            },
            {
              "index": 3184,
              "start": 9,
              "end": 18
            },
            {
              "index": 3185,
              "start": 9,
              "end": 25
            }
          ],
          "observation": "Los participantes hablan de un acuerdo sobre Perejil. Los gobiernos intervinientes y los términos diplomáticos se identifican en el documento, sin atribuirles aquí una negociación secreta.",
          "support": "contexto"
        }
      ],
      "study-f03-abad-prision-1992": [
        {
          "range": [
            2386,
            2392
          ],
          "time": "01:07:56",
          "spans": [
            {
              "index": 2387,
              "start": 33,
              "end": 35
            },
            {
              "index": 2388,
              "start": 0,
              "end": 21
            },
            {
              "index": 2389,
              "start": 0,
              "end": 21
            }
          ],
          "observation": "Abad relata en primera persona su ingreso en prisión y el motivo. La fecha y la duración se contrastan con la prensa de la época.",
          "support": "mixta"
        }
      ]
    },
    "ideas": [
      {
        "id": "idea-f03-rev-sucesion",
        "title": "Hablar de sucesión no prueba un acuerdo interno",
        "statement": "El comentario público de un dirigente da pie a una hipótesis sobre una decisión colectiva. Para sostenerla haría falta documentar quién pactó qué y cuándo.",
        "kind": "concepto",
        "domain": "Interpretación del discurso político",
        "status": "marco_analitico",
        "origin": "desglose_editorial",
        "source": {
          "sourceId": "F03",
          "title": "LA VIDA SECRETA DE FELIPE VI y el LOBBY GAY del PSOE: Lo que nadie se ha atrevido a publicar | #145",
          "location": "00:21:25–00:21:36",
          "exactQuote": false
        },
        "inquiry": "¿Existe una decisión previa que pueda contrastarse con las palabras públicas?",
        "evidence": [
          {
            "sourceId": "F03",
            "anchor": "00:21:25–00:21:36",
            "segmentRange": [
              712,
              719
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "De unas declaraciones sobre sucesión, el interlocutor infiere un acuerdo interno. El pasaje no aporta la conversación privada."
          }
        ]
      },
      {
        "id": "idea-f03-rev-impresion",
        "title": "La impresión alternativa permite mantener la publicación",
        "statement": "Abad cuenta que el daño a la rotativa duró meses. Encargar la impresión fuera permitió que el periódico siguiera saliendo durante la reparación.",
        "kind": "concepto",
        "domain": "Continuidad de la prensa",
        "status": "marco_analitico",
        "origin": "desglose_editorial",
        "source": {
          "sourceId": "F03",
          "title": "LA VIDA SECRETA DE FELIPE VI y el LOBBY GAY del PSOE: Lo que nadie se ha atrevido a publicar | #145",
          "location": "01:11:10–01:11:22",
          "exactQuote": false
        },
        "inquiry": "¿Qué ediciones salieron de otra imprenta durante la reparación?",
        "evidence": [
          {
            "sourceId": "F03",
            "anchor": "01:11:10–01:11:22",
            "segmentRange": [
              2494,
              2505
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "El invitado distingue el tiempo que tardó la reparación del tiempo de interrupción de la publicación."
          }
        ]
      }
    ],
    "links": [
      {
        "id": "r-f03-rev-sucesion",
        "from": "idea-f03-rev-sucesion",
        "to": "idea-0064",
        "kind": "complementa",
        "note": "La predicción sobre una futura sucesión se puede evaluar por separado de la hipótesis del acuerdo previo.",
        "strength": "conceptual",
        "evidence": [
          {
            "sourceId": "F03",
            "anchor": "00:21:25–00:21:36",
            "segmentRange": [
              712,
              719
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "De unas declaraciones sobre sucesión, el interlocutor infiere un acuerdo interno. El pasaje no aporta la conversación privada."
          }
        ]
      },
      {
        "id": "r-f03-rev-impresion",
        "from": "idea-f03-rev-impresion",
        "to": "idea-0144",
        "kind": "complementa",
        "note": "El recurso a una segunda imprenta concreta cómo se sostuvo la publicación ante la intimidación.",
        "strength": "conceptual",
        "evidence": [
          {
            "sourceId": "F03",
            "anchor": "01:11:10–01:11:22",
            "segmentRange": [
              2494,
              2505
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "El invitado distingue el tiempo que tardó la reparación del tiempo de interrupción de la publicación."
          }
        ]
      }
    ],
    "decisions": [
      {
        "name": "Felipe González",
        "id": "on-felipe-gonzalez",
        "disposition": "alta en la fuente",
        "occurrences": 3
      },
      {
        "name": "Alicia Sanz",
        "id": "vf150-alicia-sanz",
        "disposition": "alta en la fuente",
        "occurrences": 2
      },
      {
        "name": "Fernando Grande-Marlaska",
        "id": "vf150-fernando-grande-marlaska",
        "disposition": "alta en la fuente",
        "occurrences": 2
      },
      {
        "name": "Margarita Robles",
        "id": "cv26-robles",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Luis Planas",
        "id": "f73-luis-planas",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Irene Montero",
        "id": "f78-irene-montero",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Alfonso Guerra",
        "id": "f78-alfonso-guerra",
        "disposition": "alta en la fuente",
        "occurrences": 2
      },
      {
        "name": "Óscar Puente",
        "id": "f79-oscar-puente",
        "disposition": "alta en la fuente",
        "occurrences": 3
      }
    ],
    "passageAudit": true
  },
  "04": {
    "metadata": {
      "id": "canal-coronel-margarita-torres-lerma-2024-04-04",
      "title": "La cara oculta de la Historia - El duque de Lerma y la corrupción política en España",
      "url": "https://www.youtube.com/watch?v=DLgQ78xC-54",
      "publishedAt": "2024-04-04"
    },
    "nodes": [],
    "edges": [],
    "passages": {
      "f04-tramo6-edge-1": [
        {
          "range": [
            1459,
            1465
          ],
          "time": "00:51:44",
          "spans": [
            {
              "index": 1461,
              "start": 0,
              "end": 16
            },
            {
              "index": 1462,
              "start": 0,
              "end": 11
            },
            {
              "index": 1463,
              "start": 3,
              "end": 20
            }
          ],
          "observation": "La historiadora menciona a Calderón entre los colaboradores del duque. La valoración de los encargos es suya."
        }
      ],
      "f04-red-patronazgo-lerma": [
        {
          "range": [
            1562,
            1570
          ],
          "time": "00:55:07",
          "spans": [
            {
              "index": 1563,
              "start": 18,
              "end": 25
            },
            {
              "index": 1564,
              "start": 11,
              "end": 21
            },
            {
              "index": 1567,
              "start": 13,
              "end": 27
            }
          ],
          "observation": "La invitada explica qué papel atribuye a los allegados en las compras. La cuota de suelo que menciona necesitaría un registro de propiedades."
        }
      ],
      "f04-tramo5-edge-3": [
        {
          "range": [
            1562,
            1570
          ],
          "time": "00:55:07",
          "spans": [
            {
              "index": 1563,
              "start": 18,
              "end": 25
            },
            {
              "index": 1564,
              "start": 11,
              "end": 21
            },
            {
              "index": 1567,
              "start": 13,
              "end": 27
            }
          ],
          "observation": "La invitada explica qué papel atribuye a los allegados en las compras. La cuota de suelo que menciona necesitaría un registro de propiedades."
        }
      ],
      "study-v4-corte-traslado-valladolid-1601": [
        {
          "range": [
            1570,
            1577
          ],
          "time": "00:55:27",
          "spans": [
            {
              "index": 1570,
              "start": 10,
              "end": 25
            },
            {
              "index": 1571,
              "start": 0,
              "end": 35
            },
            {
              "index": 1576,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "La invitada atribuye al duque la propuesta de trasladar la Corte. Los subtítulos deforman el topónimo y el título. La fecha se documenta aparte."
        }
      ],
      "f04-edge-lerma-court": [
        {
          "range": [
            1570,
            1577
          ],
          "time": "00:55:27",
          "spans": [
            {
              "index": 1570,
              "start": 10,
              "end": 25
            },
            {
              "index": 1571,
              "start": 0,
              "end": 35
            },
            {
              "index": 1576,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "La invitada atribuye al duque la propuesta de trasladar la Corte. Los subtítulos deforman el topónimo y el título. La fecha se documenta aparte."
        }
      ],
      "f04-corte-valladolid": [
        {
          "range": [
            1570,
            1577
          ],
          "time": "00:55:27",
          "spans": [
            {
              "index": 1570,
              "start": 10,
              "end": 25
            },
            {
              "index": 1571,
              "start": 0,
              "end": 35
            },
            {
              "index": 1576,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "La invitada atribuye al duque la propuesta de trasladar la Corte. Los subtítulos deforman el topónimo y el título. La fecha se documenta aparte."
        },
        {
          "range": [
            1615,
            1621
          ],
          "time": "00:57:12",
          "spans": [
            {
              "index": 1615,
              "start": 32,
              "end": 39
            },
            {
              "index": 1616,
              "start": 0,
              "end": 17
            },
            {
              "index": 1618,
              "start": 14,
              "end": 30
            }
          ],
          "observation": "Se escenifica la propuesta de regreso y se cuenta la vuelta de la Corte. La fecha efectiva se toma de la documentación, separada de la fecha que se da para las compras."
        }
      ],
      "study-f04-corte-regreso-madrid-1606": [
        {
          "range": [
            1615,
            1621
          ],
          "time": "00:57:12",
          "spans": [
            {
              "index": 1615,
              "start": 32,
              "end": 39
            },
            {
              "index": 1616,
              "start": 0,
              "end": 17
            },
            {
              "index": 1618,
              "start": 14,
              "end": 30
            }
          ],
          "observation": "Se escenifica la propuesta de regreso y se cuenta la vuelta de la Corte. La fecha efectiva se toma de la documentación, separada de la fecha que se da para las compras."
        }
      ],
      "study-f04-lerma-caida-1618": [
        {
          "range": [
            1680,
            1688
          ],
          "time": "00:59:36",
          "spans": [
            {
              "index": 1681,
              "start": 3,
              "end": 29
            },
            {
              "index": 1685,
              "start": 0,
              "end": 37
            },
            {
              "index": 1686,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "La historiadora vincula la caída del duque con su hijo Uceda. La cronología documenta el relevo. La interpretación de los motivos es de la invitada."
        }
      ],
      "f04-tramo6-edge-3": [
        {
          "range": [
            1680,
            1688
          ],
          "time": "00:59:36",
          "spans": [
            {
              "index": 1681,
              "start": 3,
              "end": 29
            },
            {
              "index": 1685,
              "start": 0,
              "end": 37
            },
            {
              "index": 1686,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "La historiadora vincula la caída del duque con su hijo Uceda. La cronología documenta el relevo. La interpretación de los motivos es de la invitada."
        }
      ],
      "f04-tramo7-edge-3": [
        {
          "range": [
            1793,
            1798
          ],
          "time": "01:03:31",
          "spans": [
            {
              "index": 1793,
              "start": 25,
              "end": 30
            },
            {
              "index": 1794,
              "start": 4,
              "end": 8
            },
            {
              "index": 1795,
              "start": 0,
              "end": 15
            },
            {
              "index": 1796,
              "start": 10,
              "end": 17
            }
          ],
          "observation": "La explicación de la minoría de edad de Isabel II sitúa a su madre al frente de la regencia."
        }
      ],
      "f04-tramo7-edge-8": [
        {
          "range": [
            1911,
            1916
          ],
          "time": "01:07:49",
          "spans": [
            {
              "index": 1911,
              "start": 7,
              "end": 23
            },
            {
              "index": 1914,
              "start": 0,
              "end": 11
            }
          ],
          "observation": "La historiadora menciona una partida de fondos al comentar los negocios de la regente. La finalidad que le atribuye requeriría justificar cada pago."
        }
      ],
      "f04-negocios-regencia": [
        {
          "range": [
            1913,
            1922
          ],
          "time": "01:07:56",
          "spans": [
            {
              "index": 1914,
              "start": 0,
              "end": 11
            },
            {
              "index": 1915,
              "start": 13,
              "end": 37
            },
            {
              "index": 1920,
              "start": 10,
              "end": 28
            }
          ],
          "observation": "La invitada distingue el acceso a la información que atribuye a la regente de la gestión que adjudica al marido. Las operaciones concretas se documentan aparte."
        }
      ],
      "f04-edge-regent-business": [
        {
          "range": [
            1913,
            1922
          ],
          "time": "01:07:56",
          "spans": [
            {
              "index": 1914,
              "start": 0,
              "end": 11
            },
            {
              "index": 1915,
              "start": 13,
              "end": 37
            },
            {
              "index": 1920,
              "start": 10,
              "end": 28
            }
          ],
          "observation": "La invitada distingue el acceso a la información que atribuye a la regente de la gestión que adjudica al marido. Las operaciones concretas se documentan aparte."
        }
      ],
      "f04-edge-munoz-business": [
        {
          "range": [
            1913,
            1922
          ],
          "time": "01:07:56",
          "spans": [
            {
              "index": 1914,
              "start": 0,
              "end": 11
            },
            {
              "index": 1915,
              "start": 13,
              "end": 37
            },
            {
              "index": 1920,
              "start": 10,
              "end": 28
            }
          ],
          "observation": "La invitada distingue el acceso a la información que atribuye a la regente de la gestión que adjudica al marido. Las operaciones concretas se documentan aparte."
        }
      ],
      "study-f04-gloriosa-1868": [
        {
          "range": [
            1941,
            1943
          ],
          "time": "01:08:54",
          "spans": [
            {
              "index": 1941,
              "start": 18,
              "end": 29
            },
            {
              "index": 1942,
              "start": 19,
              "end": 35
            }
          ],
          "observation": "Se identifica la revolución por su nombre, el año y la salida de los Borbones. La fecha de inicio se toma de la cronología."
        }
      ],
      "f04-edge-strauss-scandal": [
        {
          "range": [
            2169,
            2179
          ],
          "time": "01:17:08",
          "spans": [
            {
              "index": 2170,
              "start": 23,
              "end": 30
            },
            {
              "index": 2171,
              "start": 24,
              "end": 30
            },
            {
              "index": 2173,
              "start": 0,
              "end": 5
            },
            {
              "index": 2178,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "El cierre del juego da lugar a una reclamación del promotor. La carta que se dramatiza aquí no permite fechar la denuncia parlamentaria."
        }
      ],
      "f04-edge-lerroux-scandal": [
        {
          "range": [
            2062,
            2069
          ],
          "time": "01:13:01",
          "spans": [
            {
              "index": 2062,
              "start": 26,
              "end": 35
            },
            {
              "index": 2067,
              "start": 16,
              "end": 27
            }
          ],
          "observation": "Al presentar la ruleta, la historiadora la vincula con la caída del político. La referencia histórica permite resolver la deformación del apellido."
        }
      ],
      "study-f04-lerroux-cese-ministro-1935": [
        {
          "range": [
            2264,
            2275
          ],
          "time": "01:20:33",
          "spans": [
            {
              "index": 2265,
              "start": 3,
              "end": 12
            },
            {
              "index": 2267,
              "start": 9,
              "end": 38
            },
            {
              "index": 2271,
              "start": 13,
              "end": 20
            }
          ],
          "observation": "Se representa la salida de Lerroux a raíz del escándalo. La cartera y la fecha se acreditan con el documento de cese. El diálogo es una recreación."
        }
      ],
      "f04-ventas-1601": [
        {
          "range": [
            1563,
            1577
          ],
          "time": "00:55:09",
          "spans": [
            {
              "index": 1563,
              "start": 18,
              "end": 38
            },
            {
              "index": 1564,
              "start": 0,
              "end": 21
            },
            {
              "index": 1565,
              "start": 13,
              "end": 21
            },
            {
              "index": 1571,
              "start": 0,
              "end": 35
            },
            {
              "index": 1574,
              "start": 14,
              "end": 37
            },
            {
              "index": 1576,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "La historiadora relaciona la adquisición previa de terrenos y palacios con la demanda que generó el traslado. Las escrituras precisan qué inmuebles compró la Corona y cuándo. Las estimaciones de precios son de la entrevistada.",
          "support": "mixta"
        }
      ],
      "f04-edge-lerma-sales": [
        {
          "range": [
            1563,
            1577
          ],
          "time": "00:55:09",
          "spans": [
            {
              "index": 1563,
              "start": 18,
              "end": 38
            },
            {
              "index": 1564,
              "start": 0,
              "end": 21
            },
            {
              "index": 1565,
              "start": 13,
              "end": 21
            },
            {
              "index": 1571,
              "start": 0,
              "end": 35
            },
            {
              "index": 1574,
              "start": 14,
              "end": 37
            },
            {
              "index": 1576,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "La historiadora relaciona la adquisición previa de terrenos y palacios con la demanda que generó el traslado. Las escrituras precisan qué inmuebles compró la Corona y cuándo. Las estimaciones de precios son de la entrevistada.",
          "support": "mixta"
        }
      ],
      "f04-edge-sales-royal": [
        {
          "range": [
            1563,
            1577
          ],
          "time": "00:55:09",
          "spans": [
            {
              "index": 1563,
              "start": 18,
              "end": 38
            },
            {
              "index": 1564,
              "start": 0,
              "end": 21
            },
            {
              "index": 1565,
              "start": 13,
              "end": 21
            },
            {
              "index": 1571,
              "start": 0,
              "end": 35
            },
            {
              "index": 1574,
              "start": 14,
              "end": 37
            },
            {
              "index": 1576,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "La historiadora relaciona la adquisición previa de terrenos y palacios con la demanda que generó el traslado. Las escrituras precisan qué inmuebles compró la Corona y cuándo. Las estimaciones de precios son de la entrevistada.",
          "support": "mixta"
        }
      ],
      "f04-edge-court-sales": [
        {
          "range": [
            1563,
            1577
          ],
          "time": "00:55:09",
          "spans": [
            {
              "index": 1563,
              "start": 18,
              "end": 38
            },
            {
              "index": 1564,
              "start": 0,
              "end": 21
            },
            {
              "index": 1565,
              "start": 13,
              "end": 21
            },
            {
              "index": 1571,
              "start": 0,
              "end": 35
            },
            {
              "index": 1574,
              "start": 14,
              "end": 37
            },
            {
              "index": 1576,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "La historiadora relaciona la adquisición previa de terrenos y palacios con la demanda que generó el traslado. Las escrituras precisan qué inmuebles compró la Corona y cuándo. Las estimaciones de precios son de la entrevistada.",
          "support": "mixta"
        },
        {
          "range": [
            1543,
            1552
          ],
          "time": "00:54:26",
          "spans": [
            {
              "index": 1543,
              "start": 22,
              "end": 26
            },
            {
              "index": 1544,
              "start": 18,
              "end": 34
            },
            {
              "index": 1545,
              "start": 3,
              "end": 9
            },
            {
              "index": 1550,
              "start": 20,
              "end": 38
            }
          ],
          "observation": "La historiadora sitúa en 1601 la propuesta al rey de trasladar la corte desde Madrid. La justificación higiénica es parte de su relato.",
          "support": "testimonio"
        }
      ],
      "study-v4-lerma-venta-corona-1601": [
        {
          "range": [
            1563,
            1577
          ],
          "time": "00:55:09",
          "spans": [
            {
              "index": 1563,
              "start": 18,
              "end": 38
            },
            {
              "index": 1564,
              "start": 0,
              "end": 21
            },
            {
              "index": 1565,
              "start": 13,
              "end": 21
            },
            {
              "index": 1571,
              "start": 0,
              "end": 35
            },
            {
              "index": 1574,
              "start": 14,
              "end": 37
            },
            {
              "index": 1576,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "La historiadora relaciona la adquisición previa de terrenos y palacios con la demanda que generó el traslado. Las escrituras precisan qué inmuebles compró la Corona y cuándo. Las estimaciones de precios son de la entrevistada.",
          "support": "mixta"
        }
      ],
      "f04-enrique-iv": [
        {
          "range": [
            714,
            726
          ],
          "time": "00:25:03",
          "spans": [
            {
              "index": 714,
              "start": 10,
              "end": 23
            },
            {
              "index": 714,
              "start": 38,
              "end": 40
            },
            {
              "index": 715,
              "start": 0,
              "end": 7
            },
            {
              "index": 724,
              "start": 24,
              "end": 37
            },
            {
              "index": 725,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "La historiadora alude al rey de Francia sin nombrarlo. El registro de autoridad aporta la identificación del monarca. La propuesta militar que relata requiere contraste propio.",
          "support": "contexto"
        }
      ],
      "f04-villamizar-1607": [
        {
          "range": [
            1000,
            1017
          ],
          "time": "00:35:30",
          "spans": [
            {
              "index": 1000,
              "start": 26,
              "end": 34
            },
            {
              "index": 1001,
              "start": 0,
              "end": 5
            },
            {
              "index": 1001,
              "start": 32,
              "end": 40
            },
            {
              "index": 1002,
              "start": 0,
              "end": 7
            },
            {
              "index": 1009,
              "start": 28,
              "end": 40
            },
            {
              "index": 1010,
              "start": 0,
              "end": 9
            },
            {
              "index": 1015,
              "start": 10,
              "end": 20
            },
            {
              "index": 1016,
              "start": 10,
              "end": 21
            }
          ],
          "observation": "El relato sitúa la emboscada ante la catedral de León e identifica a la víctima por el apellido. El estudio histórico permite contrastar la identificación y la fecha.",
          "support": "mixta"
        },
        {
          "range": [
            1197,
            1200
          ],
          "time": "00:42:28",
          "spans": [
            {
              "index": 1197,
              "start": 28,
              "end": 36
            },
            {
              "index": 1198,
              "start": 0,
              "end": 10
            },
            {
              "index": 1199,
              "start": 3,
              "end": 7
            }
          ],
          "observation": "El cierre del relato proporciona el nombre y el año en varias líneas. La correspondencia con el personaje del estudio se considera probable.",
          "support": "mixta"
        }
      ],
      "f04-tramo4-edge-1": [
        {
          "range": [
            1000,
            1017
          ],
          "time": "00:35:30",
          "spans": [
            {
              "index": 1000,
              "start": 26,
              "end": 34
            },
            {
              "index": 1001,
              "start": 0,
              "end": 5
            },
            {
              "index": 1001,
              "start": 32,
              "end": 40
            },
            {
              "index": 1002,
              "start": 0,
              "end": 7
            },
            {
              "index": 1009,
              "start": 28,
              "end": 40
            },
            {
              "index": 1010,
              "start": 0,
              "end": 9
            },
            {
              "index": 1015,
              "start": 10,
              "end": 20
            },
            {
              "index": 1016,
              "start": 10,
              "end": 21
            }
          ],
          "observation": "El relato sitúa la emboscada ante la catedral de León e identifica a la víctima por el apellido. El estudio histórico permite contrastar la identificación y la fecha.",
          "support": "mixta"
        },
        {
          "range": [
            1197,
            1200
          ],
          "time": "00:42:28",
          "spans": [
            {
              "index": 1197,
              "start": 28,
              "end": 36
            },
            {
              "index": 1198,
              "start": 0,
              "end": 10
            },
            {
              "index": 1199,
              "start": 3,
              "end": 7
            }
          ],
          "observation": "El cierre del relato proporciona el nombre y el año en varias líneas. La correspondencia con el personaje del estudio se considera probable.",
          "support": "mixta"
        }
      ],
      "study-f04-villamizar-1607": [
        {
          "range": [
            1000,
            1017
          ],
          "time": "00:35:30",
          "spans": [
            {
              "index": 1000,
              "start": 26,
              "end": 34
            },
            {
              "index": 1001,
              "start": 0,
              "end": 5
            },
            {
              "index": 1001,
              "start": 32,
              "end": 40
            },
            {
              "index": 1002,
              "start": 0,
              "end": 7
            },
            {
              "index": 1009,
              "start": 28,
              "end": 40
            },
            {
              "index": 1010,
              "start": 0,
              "end": 9
            },
            {
              "index": 1015,
              "start": 10,
              "end": 20
            },
            {
              "index": 1016,
              "start": 10,
              "end": 21
            }
          ],
          "observation": "El relato sitúa la emboscada ante la catedral de León e identifica a la víctima por el apellido. El estudio histórico permite contrastar la identificación y la fecha.",
          "support": "mixta"
        },
        {
          "range": [
            1197,
            1200
          ],
          "time": "00:42:28",
          "spans": [
            {
              "index": 1197,
              "start": 28,
              "end": 36
            },
            {
              "index": 1198,
              "start": 0,
              "end": 10
            },
            {
              "index": 1199,
              "start": 3,
              "end": 7
            }
          ],
          "observation": "El cierre del relato proporciona el nombre y el año en varias líneas. La correspondencia con el personaje del estudio se considera probable.",
          "support": "mixta"
        }
      ],
      "f04-suspension-pagos-1607": [
        {
          "range": [
            1448,
            1454
          ],
          "time": "00:51:24",
          "spans": [
            {
              "index": 1449,
              "start": 0,
              "end": 36
            },
            {
              "index": 1450,
              "start": 0,
              "end": 6
            },
            {
              "index": 1450,
              "start": 18,
              "end": 39
            }
          ],
          "observation": "Se describe una crisis de pagos en la etapa de Lerma. La identificación de la suspensión de 1607 y su alcance proceden del estudio histórico. El pasaje no fecha la medida.",
          "support": "contexto"
        }
      ],
      "f04-tramo6-edge-7": [
        {
          "range": [
            1448,
            1454
          ],
          "time": "00:51:24",
          "spans": [
            {
              "index": 1449,
              "start": 0,
              "end": 36
            },
            {
              "index": 1450,
              "start": 0,
              "end": 6
            },
            {
              "index": 1450,
              "start": 18,
              "end": 39
            }
          ],
          "observation": "Se describe una crisis de pagos en la etapa de Lerma. La identificación de la suspensión de 1607 y su alcance proceden del estudio histórico. El pasaje no fecha la medida.",
          "support": "contexto"
        }
      ],
      "study-f04-suspension-pagos-1607": [
        {
          "range": [
            1448,
            1454
          ],
          "time": "00:51:24",
          "spans": [
            {
              "index": 1449,
              "start": 0,
              "end": 36
            },
            {
              "index": 1450,
              "start": 0,
              "end": 6
            },
            {
              "index": 1450,
              "start": 18,
              "end": 39
            }
          ],
          "observation": "Se describe una crisis de pagos en la etapa de Lerma. La identificación de la suspensión de 1607 y su alcance proceden del estudio histórico. El pasaje no fecha la medida.",
          "support": "contexto"
        }
      ],
      "f04-luisa-fernanda": [
        {
          "range": [
            1770,
            1775
          ],
          "time": "01:02:43",
          "spans": [
            {
              "index": 1770,
              "start": 4,
              "end": 18
            },
            {
              "index": 1772,
              "start": 20,
              "end": 34
            }
          ],
          "observation": "El relato cuenta dos hijas sin nombrar aquí a la segunda. La ficha de archivo identifica a María Luisa Fernanda y precisa la filiación.",
          "support": "contexto"
        }
      ],
      "f04-tramo7-edge-4": [
        {
          "range": [
            1770,
            1775
          ],
          "time": "01:02:43",
          "spans": [
            {
              "index": 1770,
              "start": 4,
              "end": 18
            },
            {
              "index": 1772,
              "start": 20,
              "end": 34
            }
          ],
          "observation": "El relato cuenta dos hijas sin nombrar aquí a la segunda. La ficha de archivo identifica a María Luisa Fernanda y precisa la filiación.",
          "support": "contexto"
        }
      ],
      "f04-tramo7-edge-5": [
        {
          "range": [
            1770,
            1775
          ],
          "time": "01:02:43",
          "spans": [
            {
              "index": 1770,
              "start": 4,
              "end": 18
            },
            {
              "index": 1772,
              "start": 20,
              "end": 34
            }
          ],
          "observation": "El relato cuenta dos hijas sin nombrar aquí a la segunda. La ficha de archivo identifica a María Luisa Fernanda y precisa la filiación.",
          "support": "contexto"
        }
      ],
      "f04-jose-valdivia": [
        {
          "range": [
            2153,
            2160
          ],
          "time": "01:16:34",
          "spans": [
            {
              "index": 2156,
              "start": 14,
              "end": 32
            },
            {
              "index": 2157,
              "start": 10,
              "end": 39
            }
          ],
          "observation": "La historiadora se refiere al cargo. El nombre del responsable procede del dictamen. Lo que afirma sobre pagos no queda probado por la identificación del cargo.",
          "support": "contexto"
        }
      ],
      "f04-edge-perez-king": [
        {
          "range": [
            395,
            401
          ],
          "time": "00:13:48",
          "spans": [
            {
              "index": 396,
              "start": 0,
              "end": 13
            },
            {
              "index": 398,
              "start": 23,
              "end": 36
            },
            {
              "index": 399,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "La frase atribuye a Antonio Pérez el cargo de secretario del rey. La grafía incompleta del ordinal se resuelve con la referencia histórica.",
          "support": "mixta"
        }
      ],
      "f04-edge-perez-aragon": [
        {
          "range": [
            649,
            656
          ],
          "time": "00:22:49",
          "spans": [
            {
              "index": 651,
              "start": 0,
              "end": 8
            },
            {
              "index": 652,
              "start": 21,
              "end": 39
            },
            {
              "index": 653,
              "start": 0,
              "end": 6
            },
            {
              "index": 653,
              "start": 20,
              "end": 38
            }
          ],
          "observation": "La historiadora explica el recurso de Pérez al fuero aragonés. La controversia sobre la jurisdicción precede al relato de la revuelta.",
          "support": "testimonio"
        },
        {
          "range": [
            671,
            678
          ],
          "time": "00:23:38",
          "spans": [
            {
              "index": 672,
              "start": 23,
              "end": 36
            },
            {
              "index": 674,
              "start": 10,
              "end": 34
            },
            {
              "index": 676,
              "start": 16,
              "end": 35
            },
            {
              "index": 677,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "En este tramo se unen el lugar, la intervención regia y el nombre de la revuelta. La cronología aporta el año.",
          "support": "mixta"
        }
      ],
      "study-v4-alteraciones-aragon-1591": [
        {
          "range": [
            649,
            656
          ],
          "time": "00:22:49",
          "spans": [
            {
              "index": 651,
              "start": 0,
              "end": 8
            },
            {
              "index": 652,
              "start": 21,
              "end": 39
            },
            {
              "index": 653,
              "start": 0,
              "end": 6
            },
            {
              "index": 653,
              "start": 20,
              "end": 38
            }
          ],
          "observation": "La historiadora explica el recurso de Pérez al fuero aragonés. La controversia sobre la jurisdicción precede al relato de la revuelta.",
          "support": "testimonio"
        },
        {
          "range": [
            671,
            678
          ],
          "time": "00:23:38",
          "spans": [
            {
              "index": 672,
              "start": 23,
              "end": 36
            },
            {
              "index": 674,
              "start": 10,
              "end": 34
            },
            {
              "index": 676,
              "start": 16,
              "end": 35
            },
            {
              "index": 677,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "En este tramo se unen el lugar, la intervención regia y el nombre de la revuelta. La cronología aporta el año.",
          "support": "mixta"
        }
      ],
      "f04-edge-king-aragon": [
        {
          "range": [
            671,
            678
          ],
          "time": "00:23:38",
          "spans": [
            {
              "index": 672,
              "start": 23,
              "end": 36
            },
            {
              "index": 674,
              "start": 10,
              "end": 34
            },
            {
              "index": 676,
              "start": 16,
              "end": 35
            },
            {
              "index": 677,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "En este tramo se unen el lugar, la intervención regia y el nombre de la revuelta. La cronología aporta el año.",
          "support": "mixta"
        }
      ],
      "f04-edge-king-lerma": [
        {
          "range": [
            1312,
            1324
          ],
          "time": "00:46:34",
          "spans": [
            {
              "index": 1316,
              "start": 3,
              "end": 25
            },
            {
              "index": 1318,
              "start": 20,
              "end": 39
            },
            {
              "index": 1319,
              "start": 0,
              "end": 16
            },
            {
              "index": 1320,
              "start": 11,
              "end": 23
            }
          ],
          "observation": "La entrevistada explica la influencia de Lerma por el acceso al príncipe y la confianza adquirida. El título de valido y la identificación del monarca proceden del contraste histórico.",
          "support": "contexto"
        }
      ],
      "f04-edge-court-monarchy": [
        {
          "range": [
            1543,
            1552
          ],
          "time": "00:54:26",
          "spans": [
            {
              "index": 1543,
              "start": 22,
              "end": 26
            },
            {
              "index": 1544,
              "start": 18,
              "end": 34
            },
            {
              "index": 1545,
              "start": 3,
              "end": 9
            },
            {
              "index": 1550,
              "start": 20,
              "end": 38
            }
          ],
          "observation": "La historiadora sitúa en 1601 la propuesta al rey de trasladar la corte desde Madrid. La justificación higiénica es parte de su relato.",
          "support": "testimonio"
        },
        {
          "range": [
            1570,
            1573
          ],
          "time": "00:55:27",
          "spans": [
            {
              "index": 1570,
              "start": 10,
              "end": 25
            },
            {
              "index": 1571,
              "start": 0,
              "end": 35
            }
          ],
          "observation": "El destino se identifica en la continuación. El documento aporta la identificación del monarca como Felipe III.",
          "support": "mixta"
        }
      ],
      "f04-edge-couple": [
        {
          "range": [
            1781,
            1786
          ],
          "time": "01:03:06",
          "spans": [
            {
              "index": 1782,
              "start": 0,
              "end": 15
            },
            {
              "index": 1783,
              "start": 29,
              "end": 36
            },
            {
              "index": 1784,
              "start": 0,
              "end": 14
            },
            {
              "index": 1785,
              "start": 8,
              "end": 25
            }
          ],
          "observation": "El nombre del guardia se completa en dos líneas. El título aparece deformado en los subtítulos. La fuente documental identifica a los cónyuges.",
          "support": "mixta"
        },
        {
          "range": [
            1808,
            1812
          ],
          "time": "01:04:10",
          "spans": [
            {
              "index": 1809,
              "start": 19,
              "end": 34
            },
            {
              "index": 1810,
              "start": 11,
              "end": 33
            },
            {
              "index": 1811,
              "start": 0,
              "end": 23
            }
          ],
          "observation": "La continuación identifica el matrimonio de la regente y el día. Hay que distinguir la boda de su formalización pública posterior.",
          "support": "mixta"
        }
      ],
      "f04-tramo3-edge-1": [
        {
          "range": [
            619,
            624
          ],
          "time": "00:21:45",
          "spans": [
            {
              "index": 621,
              "start": 10,
              "end": 34
            },
            {
              "index": 622,
              "start": 4,
              "end": 39
            },
            {
              "index": 623,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "La entrevistada sitúa las dos detenciones en la misma causa. El archivo permite reconocer a la princesa de Éboli pese a la grafía del subtítulo.",
          "support": "mixta"
        }
      ],
      "f04-tramo3-edge-4": [
        {
          "range": [
            769,
            779
          ],
          "time": "00:27:02",
          "spans": [
            {
              "index": 772,
              "start": 19,
              "end": 34
            },
            {
              "index": 773,
              "start": 8,
              "end": 35
            },
            {
              "index": 777,
              "start": 30,
              "end": 37
            },
            {
              "index": 778,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "Se nombra la obra que dejó Pérez y se comenta su influencia. La atribución de esa influencia es una interpretación de la historiadora.",
          "support": "literal"
        }
      ],
      "f04-tramo4-edge-2": [
        {
          "range": [
            1247,
            1250
          ],
          "time": "00:44:15",
          "spans": [
            {
              "index": 1247,
              "start": 30,
              "end": 38
            },
            {
              "index": 1248,
              "start": 0,
              "end": 8
            },
            {
              "index": 1249,
              "start": 0,
              "end": 27
            }
          ],
          "observation": "Se identifica a Juana como hija de los Reyes Católicos. El documento permite desglosar el título colectivo en los dos progenitores.",
          "support": "mixta"
        }
      ],
      "f04-tramo4-edge-3": [
        {
          "range": [
            1247,
            1250
          ],
          "time": "00:44:15",
          "spans": [
            {
              "index": 1247,
              "start": 30,
              "end": 38
            },
            {
              "index": 1248,
              "start": 0,
              "end": 8
            },
            {
              "index": 1249,
              "start": 0,
              "end": 27
            }
          ],
          "observation": "Se identifica a Juana como hija de los Reyes Católicos. El documento permite desglosar el título colectivo en los dos progenitores.",
          "support": "mixta"
        }
      ],
      "f04-tramo4-edge-4": [
        {
          "range": [
            1270,
            1279
          ],
          "time": "00:45:03",
          "spans": [
            {
              "index": 1271,
              "start": 0,
              "end": 10
            },
            {
              "index": 1275,
              "start": 10,
              "end": 35
            },
            {
              "index": 1278,
              "start": 8,
              "end": 25
            }
          ],
          "observation": "El relato menciona a Juana, a su marido y el sobrenombre de Felipe. Se marca el parentesco sin asumir las valoraciones de la entrevistada.",
          "support": "mixta"
        }
      ],
      "f04-tramo4-edge-5": [
        {
          "range": [
            1247,
            1249
          ],
          "time": "00:44:15",
          "spans": [
            {
              "index": 1247,
              "start": 30,
              "end": 38
            },
            {
              "index": 1248,
              "start": 0,
              "end": 33
            }
          ],
          "observation": "La frase da el nombre de la madre y el del hijo. La ficha de Carlos reúne sus dos títulos.",
          "support": "literal"
        }
      ],
      "f04-tramo5-edge-1": [
        {
          "range": [
            1377,
            1380
          ],
          "time": "00:48:54",
          "spans": [
            {
              "index": 1377,
              "start": 31,
              "end": 39
            },
            {
              "index": 1378,
              "start": 0,
              "end": 9
            },
            {
              "index": 1378,
              "start": 14,
              "end": 30
            }
          ],
          "observation": "El vínculo conyugal aparece al presentar a la reina. El ordinal es confuso en el subtítulo y la referencia histórica identifica a Felipe III.",
          "support": "mixta"
        }
      ],
      "f04-tramo5-edge-2": [
        {
          "range": [
            1374,
            1386
          ],
          "time": "00:48:46",
          "spans": [
            {
              "index": 1374,
              "start": 22,
              "end": 34
            },
            {
              "index": 1377,
              "start": 34,
              "end": 39
            },
            {
              "index": 1378,
              "start": 0,
              "end": 9
            },
            {
              "index": 1379,
              "start": 29,
              "end": 40
            },
            {
              "index": 1380,
              "start": 0,
              "end": 5
            },
            {
              "index": 1381,
              "start": 25,
              "end": 36
            }
          ],
          "observation": "La historiadora describe la oposición de Margarita a la actuación del duque y el aviso a su esposo. La conversación que recrea es una dramatización.",
          "support": "testimonio"
        }
      ],
      "f04-tramo5-edge-4": [
        {
          "range": [
            1398,
            1403
          ],
          "time": "00:49:37",
          "spans": [
            {
              "index": 1399,
              "start": 0,
              "end": 5
            },
            {
              "index": 1400,
              "start": 0,
              "end": 15
            },
            {
              "index": 1400,
              "start": 28,
              "end": 40
            },
            {
              "index": 1401,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "La historiadora atribuye a Lerma un papel decisivo. El contraste histórico distingue el apoyo del valido de la decisión de la Corona y sus órganos.",
          "support": "testimonio"
        },
        {
          "range": [
            1438,
            1440
          ],
          "time": "00:51:05",
          "spans": [
            {
              "index": 1438,
              "start": 24,
              "end": 40
            },
            {
              "index": 1439,
              "start": 0,
              "end": 16
            }
          ],
          "observation": "La entrevistada fecha la expulsión. El reinado y el procedimiento de decisión se precisan mediante el documento.",
          "support": "mixta"
        }
      ],
      "f04-tramo5-edge-5": [
        {
          "range": [
            1398,
            1403
          ],
          "time": "00:49:37",
          "spans": [
            {
              "index": 1399,
              "start": 0,
              "end": 5
            },
            {
              "index": 1400,
              "start": 0,
              "end": 15
            },
            {
              "index": 1400,
              "start": 28,
              "end": 40
            },
            {
              "index": 1401,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "La historiadora atribuye a Lerma un papel decisivo. El contraste histórico distingue el apoyo del valido de la decisión de la Corona y sus órganos.",
          "support": "testimonio"
        },
        {
          "range": [
            1438,
            1440
          ],
          "time": "00:51:05",
          "spans": [
            {
              "index": 1438,
              "start": 24,
              "end": 40
            },
            {
              "index": 1439,
              "start": 0,
              "end": 16
            }
          ],
          "observation": "La entrevistada fecha la expulsión. El reinado y el procedimiento de decisión se precisan mediante el documento.",
          "support": "mixta"
        }
      ],
      "f04-tramo6-edge-5": [
        {
          "range": [
            1650,
            1657
          ],
          "time": "00:58:33",
          "spans": [
            {
              "index": 1650,
              "start": 25,
              "end": 39
            },
            {
              "index": 1655,
              "start": 9,
              "end": 36
            },
            {
              "index": 1656,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "Se describe la concesión del capelo a Lerma. El documento identifica al pontífice y permite fechar la investidura.",
          "support": "mixta"
        }
      ],
      "f04-tramo6-edge-6": [
        {
          "range": [
            1650,
            1657
          ],
          "time": "00:58:33",
          "spans": [
            {
              "index": 1650,
              "start": 25,
              "end": 39
            },
            {
              "index": 1655,
              "start": 9,
              "end": 36
            },
            {
              "index": 1656,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "Se describe la concesión del capelo a Lerma. El documento identifica al pontífice y permite fechar la investidura.",
          "support": "mixta"
        }
      ],
      "f04-tramo7-edge-2": [
        {
          "range": [
            1753,
            1757
          ],
          "time": "01:02:07",
          "spans": [
            {
              "index": 1753,
              "start": 10,
              "end": 24
            },
            {
              "index": 1754,
              "start": 0,
              "end": 5
            },
            {
              "index": 1755,
              "start": 14,
              "end": 25
            }
          ],
          "observation": "El subtítulo dice Fernando VI. La referencia biográfica identifica al esposo de María Cristina como Fernando VII. El vínculo paterno se completa con la mención a Isabel.",
          "support": "contexto"
        },
        {
          "range": [
            1793,
            1798
          ],
          "time": "01:03:31",
          "spans": [
            {
              "index": 1793,
              "start": 0,
              "end": 30
            },
            {
              "index": 1794,
              "start": 0,
              "end": 8
            },
            {
              "index": 1795,
              "start": 0,
              "end": 15
            },
            {
              "index": 1796,
              "start": 10,
              "end": 17
            }
          ],
          "observation": "La continuación identifica a la hija y la regencia materna. El documento de filiación permite precisar la paternidad sin reproducir el error del ordinal.",
          "support": "mixta"
        }
      ],
      "f04-tramo7-edge-6": [
        {
          "range": [
            1821,
            1826
          ],
          "time": "01:04:36",
          "spans": [
            {
              "index": 1822,
              "start": 0,
              "end": 10
            },
            {
              "index": 1823,
              "start": 0,
              "end": 19
            },
            {
              "index": 1825,
              "start": 0,
              "end": 39
            }
          ],
          "observation": "La historiadora enumera honores y atribuye la concesión a la hijastra de Muñoz. La ficha precisa la forma del título.",
          "support": "mixta"
        }
      ],
      "f04-tramo7-edge-15": [
        {
          "range": [
            1941,
            1946
          ],
          "time": "01:08:54",
          "spans": [
            {
              "index": 1942,
              "start": 31,
              "end": 35
            },
            {
              "index": 1943,
              "start": 17,
              "end": 30
            },
            {
              "index": 1944,
              "start": 0,
              "end": 15
            },
            {
              "index": 1944,
              "start": 26,
              "end": 30
            }
          ],
          "observation": "La alusión al candidato de Saboya y a su valedor aparece deformada en el subtítulo. La referencia del Congreso identifica a Amadeo y a Prim. El año 1868 corresponde al cambio previo de régimen.",
          "support": "contexto"
        }
      ],
      "study-f04-amadeo-eleccion-1870": [
        {
          "range": [
            1941,
            1946
          ],
          "time": "01:08:54",
          "spans": [
            {
              "index": 1942,
              "start": 31,
              "end": 35
            },
            {
              "index": 1943,
              "start": 17,
              "end": 30
            },
            {
              "index": 1944,
              "start": 0,
              "end": 15
            },
            {
              "index": 1944,
              "start": 26,
              "end": 30
            }
          ],
          "observation": "La alusión al candidato de Saboya y a su valedor aparece deformada en el subtítulo. La referencia del Congreso identifica a Amadeo y a Prim. El año 1868 corresponde al cambio previo de régimen.",
          "support": "contexto"
        }
      ],
      "f04-tramo8-edge-1": [
        {
          "range": [
            2072,
            2077
          ],
          "time": "01:13:31",
          "spans": [
            {
              "index": 2074,
              "start": 9,
              "end": 32
            },
            {
              "index": 2075,
              "start": 0,
              "end": 8
            },
            {
              "index": 2075,
              "start": 19,
              "end": 29
            }
          ],
          "observation": "La historiadora presenta a los promotores como socios al explicar el nombre de la ruleta. La grafía de ambos apellidos se contrasta con el expediente.",
          "support": "mixta"
        }
      ],
      "f04-tramo8-edge-2": [
        {
          "range": [
            2105,
            2109
          ],
          "time": "01:14:46",
          "spans": [
            {
              "index": 2106,
              "start": 13,
              "end": 23
            },
            {
              "index": 2107,
              "start": 7,
              "end": 16
            }
          ],
          "observation": "Al hablar de los intermediarios, el relato establece el parentesco con Alejandro. Más adelante se precisa el nombre del sobrino.",
          "support": "testimonio"
        },
        {
          "range": [
            2147,
            2153
          ],
          "time": "01:16:20",
          "spans": [
            {
              "index": 2149,
              "start": 30,
              "end": 37
            },
            {
              "index": 2150,
              "start": 10,
              "end": 37
            }
          ],
          "observation": "Se nombra a Aurelio y se identifica el parentesco. El vínculo adoptivo se documenta por separado. El porcentaje que se menciona procede del relato.",
          "support": "mixta"
        }
      ],
      "f04-tramo8-edge-12": [
        {
          "range": [
            2163,
            2172
          ],
          "time": "01:16:55",
          "spans": [
            {
              "index": 2166,
              "start": 12,
              "end": 35
            },
            {
              "index": 2169,
              "start": 21,
              "end": 29
            },
            {
              "index": 2170,
              "start": 23,
              "end": 30
            }
          ],
          "observation": "El episodio sitúa el juego en el casino de San Sebastián y describe una intervención policial. La referencia parlamentaria respalda la explotación de la sala.",
          "support": "mixta"
        }
      ],
      "study-f04-juana-reclusion-1509": [
        {
          "range": [
            1261,
            1266
          ],
          "time": "00:44:45",
          "spans": [
            {
              "index": 1261,
              "start": 7,
              "end": 12
            },
            {
              "index": 1263,
              "start": 17,
              "end": 36
            },
            {
              "index": 1264,
              "start": 0,
              "end": 6
            },
            {
              "index": 1265,
              "start": 0,
              "end": 16
            }
          ],
          "observation": "El topónimo se reparte entre dos líneas. La historiadora sitúa allí la reclusión de Juana. La cronología precisa la fecha.",
          "support": "mixta"
        }
      ]
    },
    "ideas": [
      {
        "id": "idea-f04-rev-capacidad",
        "title": "El coste de acoger a la Corte recae también en la ciudad",
        "statement": "La llegada de la Corte obliga a alojar y alimentar a quienes se trasladan con ella. El episodio pone ese coste colectivo junto a las ganancias que atribuye a los propietarios de inmuebles.",
        "kind": "concepto",
        "domain": "Historia urbana",
        "status": "marco_analitico",
        "origin": "desglose_editorial",
        "source": {
          "sourceId": "F04",
          "title": "La cara oculta de la Historia - El duque de Lerma y la corrupción política en España",
          "location": "00:56:23–00:56:38",
          "exactQuote": false
        },
        "inquiry": "¿Cómo cambiaron los alquileres, el abastecimiento y las cuentas municipales con el traslado?",
        "evidence": [
          {
            "sourceId": "F04",
            "anchor": "00:56:23–00:56:38",
            "segmentRange": [
              1594,
              1603
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "La historiadora explica la dificultad de abastecer a la población desplazada. La cifra que propone queda como estimación de la invitada."
          }
        ]
      }
    ],
    "links": [
      {
        "id": "r-f04-rev-capacidad",
        "from": "idea-f04-rev-capacidad",
        "to": "idea-0194",
        "kind": "complementa",
        "note": "La revalorización de inmuebles y el coste de acoger a los recién llegados recaen en grupos distintos.",
        "strength": "conceptual",
        "evidence": [
          {
            "sourceId": "F04",
            "anchor": "00:56:23–00:56:38",
            "segmentRange": [
              1594,
              1603
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "La historiadora explica la dificultad de abastecer a la población desplazada. La cifra que propone queda como estimación de la invitada."
          }
        ]
      }
    ],
    "decisions": [],
    "passageAudit": true
  },
  "05": {
    "metadata": {
      "id": "web-psoe-map-2026-source05",
      "title": "Mapa de la corrupción del PSOE",
      "url": "https://latramapsoe.es/",
      "publishedAt": "2026-06-14"
    },
    "nodes": [
      {
        "id": "on-pedro-sanchez",
        "name": "Pedro Sánchez",
        "kind": "Persona",
        "subtitle": "Persona · F05",
        "note": "La portada delimita el ámbito de la recopilación al nombrar al presidente del Gobierno. La mención en el encabezado no le atribuye una situación procesal.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "on-jose-luis-rodriguez-zapatero",
        "name": "José Luis Rodríguez Zapatero",
        "kind": "Persona",
        "subtitle": "Persona · F05",
        "note": "La web incluye al expresidente en una ficha y lo menciona en la descripción de una pieza separada. Se recoge la clasificación del editor.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "vf150-begona-gomez",
        "name": "Begoña Gómez",
        "kind": "Persona",
        "subtitle": "Persona · F05",
        "note": "La web nombra a Gómez. Se separa la identidad de la persona de los expedientes que la citan.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "cv26-leire-diez",
        "name": "Leire Díez",
        "kind": "Persona",
        "subtitle": "Persona · F05",
        "note": "La ficha de Díez reúne referencias a varios procedimientos. La situación de cada uno requiere su resolución específica.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "cv26-dolset",
        "name": "Javier Pérez Dolset",
        "kind": "Persona",
        "subtitle": "Persona · F05",
        "note": "La ficha de Pérez Dolset en el índice personal remite a un procedimiento de Madrid. La mención registra la clasificación del editor.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      }
    ],
    "edges": [
      {
        "id": "f05-rev-portada",
        "a": "f05-portal",
        "b": "on-pedro-sanchez",
        "type": "Referencia del portal",
        "note": "La portada delimita el ámbito de la recopilación al nombrar al presidente del Gobierno. La mención en el encabezado no le atribuye una situación procesal.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f05-rev-zapatero",
        "a": "f05-portal",
        "b": "on-jose-luis-rodriguez-zapatero",
        "type": "Referencia del portal",
        "note": "La web incluye al expresidente en una ficha y lo menciona en la descripción de una pieza separada. Se recoge la clasificación del editor.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f05-rev-gomez",
        "a": "f05-portal",
        "b": "vf150-begona-gomez",
        "type": "Referencia del portal",
        "note": "La web nombra a Gómez. Se separa la identidad de la persona de los expedientes que la citan.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f05-rev-diez",
        "a": "f05-portal",
        "b": "cv26-leire-diez",
        "type": "Referencia del portal",
        "note": "La ficha de Díez reúne referencias a varios procedimientos. La situación de cada uno requiere su resolución específica.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f05-rev-dolset",
        "a": "f05-portal",
        "b": "cv26-dolset",
        "type": "Referencia del portal",
        "note": "La ficha de Pérez Dolset en el índice personal remite a un procedimiento de Madrid. La mención registra la clasificación del editor.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f05-rev-distincion",
        "a": "f05-portal",
        "b": "vf150-begona-gomez",
        "type": "Aclaración de alcance en la ficha de Red.es",
        "note": "La ficha delimita expresamente la atribución procesal de esta pieza. Se conserva esa salvedad al indexar el nombre.",
        "confidence": "documentado",
        "claimStatus": "aclaracion_del_editor"
      }
    ],
    "passages": {
      "on-pedro-sanchez": [
        {
          "range": [
            13,
            14
          ],
          "time": "Línea 14",
          "spans": [
            {
              "index": 13,
              "start": 172,
              "end": 185
            }
          ],
          "observation": "La portada delimita el ámbito de la recopilación al nombrar al presidente del Gobierno. La mención en el encabezado no le atribuye una situación procesal."
        }
      ],
      "on-jose-luis-rodriguez-zapatero": [
        {
          "range": [
            53,
            54
          ],
          "time": "Línea 54",
          "spans": [
            {
              "index": 53,
              "start": 335,
              "end": 363
            }
          ],
          "observation": "La web incluye al expresidente en una ficha y lo menciona en la descripción de una pieza separada. Se recoge la clasificación del editor."
        },
        {
          "range": [
            220,
            221
          ],
          "time": "Línea 221",
          "spans": [
            {
              "index": 220,
              "start": 6,
              "end": 34
            }
          ],
          "observation": "El nombre de la ficha personal se distingue del de los procedimientos que enumera el portal."
        }
      ],
      "vf150-begona-gomez": [
        {
          "range": [
            40,
            41
          ],
          "time": "Línea 41",
          "spans": [
            {
              "index": 40,
              "start": 106,
              "end": 118
            }
          ],
          "observation": "La web nombra a Gómez. Se separa la identidad de la persona de los expedientes que la citan."
        },
        {
          "range": [
            54,
            55
          ],
          "time": "Línea 55",
          "spans": [
            {
              "index": 54,
              "start": 320,
              "end": 332
            },
            {
              "index": 54,
              "start": 855,
              "end": 867
            }
          ],
          "observation": "El editor aclara expresamente que Gómez queda fuera de la imputación que describe para la pieza de Red.es."
        },
        {
          "range": [
            126,
            127
          ],
          "time": "Línea 127",
          "spans": [
            {
              "index": 126,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "La web nombra a Gómez. Se separa la identidad de la persona de los expedientes que la citan."
        },
        {
          "range": [
            233,
            234
          ],
          "time": "Línea 234",
          "spans": [
            {
              "index": 233,
              "start": 6,
              "end": 18
            }
          ],
          "observation": "La web nombra a Gómez. Se separa la identidad de la persona de los expedientes que la citan."
        },
        {
          "range": [
            234,
            235
          ],
          "time": "Línea 235",
          "spans": [
            {
              "index": 234,
              "start": 38,
              "end": 50
            }
          ],
          "observation": "La referencia de Barrabés menciona a Gómez como contexto de su propia ficha."
        }
      ],
      "cv26-leire-diez": [
        {
          "range": [
            55,
            56
          ],
          "time": "Línea 56",
          "spans": [
            {
              "index": 55,
              "start": 537,
              "end": 547
            }
          ],
          "observation": "El nombre también se utiliza al titular una investigación. El título de un caso y la persona son registros distintos."
        },
        {
          "range": [
            57,
            58
          ],
          "time": "Línea 58",
          "spans": [
            {
              "index": 57,
              "start": 116,
              "end": 126
            },
            {
              "index": 57,
              "start": 348,
              "end": 358
            }
          ],
          "observation": "El portal comunica una citación sobre contratación de Correos."
        },
        {
          "range": [
            94,
            95
          ],
          "time": "Línea 95",
          "spans": [
            {
              "index": 94,
              "start": 0,
              "end": 10
            }
          ],
          "observation": "La ficha de Díez reúne referencias a varios procedimientos. La situación de cada uno requiere su resolución específica."
        },
        {
          "range": [
            247,
            248
          ],
          "time": "Línea 248",
          "spans": [
            {
              "index": 247,
              "start": 6,
              "end": 16
            }
          ],
          "observation": "La ficha de Díez reúne referencias a varios procedimientos. La situación de cada uno requiere su resolución específica."
        }
      ],
      "cv26-dolset": [
        {
          "range": [
            299,
            300
          ],
          "time": "Línea 300",
          "spans": [
            {
              "index": 299,
              "start": 6,
              "end": 25
            }
          ],
          "observation": "La ficha de Pérez Dolset en el índice personal remite a un procedimiento de Madrid. La mención registra la clasificación del editor."
        }
      ],
      "f05-cerdan": [
        {
          "range": [
            104,
            105
          ],
          "time": "Línea 105",
          "spans": [
            {
              "index": 104,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "El índice y las fichas utilizan formas abreviadas de Santos Cerdán León. Se conserva la identidad que consta en la documentación."
        },
        {
          "range": [
            222,
            223
          ],
          "time": "Línea 223",
          "spans": [
            {
              "index": 222,
              "start": 6,
              "end": 19
            }
          ],
          "observation": "El índice y las fichas utilizan formas abreviadas de Santos Cerdán León. Se conserva la identidad que consta en la documentación."
        },
        {
          "range": [
            223,
            224
          ],
          "time": "Línea 224",
          "spans": [
            {
              "index": 223,
              "start": 38,
              "end": 51
            }
          ],
          "observation": "El índice y las fichas utilizan formas abreviadas de Santos Cerdán León. Se conserva la identidad que consta en la documentación."
        }
      ],
      "f05-koldo-garcia": [
        {
          "range": [
            42,
            43
          ],
          "time": "Línea 43",
          "spans": [
            {
              "index": 42,
              "start": 342,
              "end": 354
            },
            {
              "index": 42,
              "start": 469,
              "end": 481
            }
          ],
          "observation": "El índice y las fichas utilizan formas abreviadas de Koldo García Izaguirre. Se conserva la identidad que consta en la documentación."
        },
        {
          "range": [
            120,
            121
          ],
          "time": "Línea 121",
          "spans": [
            {
              "index": 120,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "El índice y las fichas utilizan formas abreviadas de Koldo García Izaguirre. Se conserva la identidad que consta en la documentación."
        },
        {
          "range": [
            224,
            225
          ],
          "time": "Línea 225",
          "spans": [
            {
              "index": 224,
              "start": 6,
              "end": 18
            }
          ],
          "observation": "El índice y las fichas utilizan formas abreviadas de Koldo García Izaguirre. Se conserva la identidad que consta en la documentación."
        },
        {
          "range": [
            231,
            232
          ],
          "time": "Línea 232",
          "spans": [
            {
              "index": 231,
              "start": 33,
              "end": 45
            }
          ],
          "observation": "El índice y las fichas utilizan formas abreviadas de Koldo García Izaguirre. Se conserva la identidad que consta en la documentación."
        },
        {
          "range": [
            232,
            233
          ],
          "time": "Línea 233",
          "spans": [
            {
              "index": 232,
              "start": 33,
              "end": 45
            }
          ],
          "observation": "El índice y las fichas utilizan formas abreviadas de Koldo García Izaguirre. Se conserva la identidad que consta en la documentación."
        }
      ],
      "f05-abalos": [
        {
          "range": [
            42,
            43
          ],
          "time": "Línea 43",
          "spans": [
            {
              "index": 42,
              "start": 312,
              "end": 328
            }
          ],
          "observation": "El índice y las fichas utilizan formas abreviadas de José Luis Ábalos Meco. Se conserva la identidad que consta en la documentación."
        },
        {
          "range": [
            114,
            115
          ],
          "time": "Línea 115",
          "spans": [
            {
              "index": 114,
              "start": 0,
              "end": 16
            }
          ],
          "observation": "El índice y las fichas utilizan formas abreviadas de José Luis Ábalos Meco. Se conserva la identidad que consta en la documentación."
        },
        {
          "range": [
            221,
            222
          ],
          "time": "Línea 222",
          "spans": [
            {
              "index": 221,
              "start": 6,
              "end": 22
            }
          ],
          "observation": "El índice y las fichas utilizan formas abreviadas de José Luis Ábalos Meco. Se conserva la identidad que consta en la documentación."
        },
        {
          "range": [
            224,
            225
          ],
          "time": "Línea 225",
          "spans": [
            {
              "index": 224,
              "start": 43,
              "end": 59
            }
          ],
          "observation": "El índice y las fichas utilizan formas abreviadas de José Luis Ábalos Meco. Se conserva la identidad que consta en la documentación."
        }
      ],
      "f05-victor-aldama": [
        {
          "range": [
            42,
            43
          ],
          "time": "Línea 43",
          "spans": [
            {
              "index": 42,
              "start": 371,
              "end": 387
            }
          ],
          "observation": "El índice y las fichas utilizan formas abreviadas de Víctor de Aldama Delgado. Se conserva la identidad que consta en la documentación."
        },
        {
          "range": [
            136,
            137
          ],
          "time": "Línea 137",
          "spans": [
            {
              "index": 136,
              "start": 0,
              "end": 16
            }
          ],
          "observation": "El índice y las fichas utilizan formas abreviadas de Víctor de Aldama Delgado. Se conserva la identidad que consta en la documentación."
        },
        {
          "range": [
            225,
            226
          ],
          "time": "Línea 226",
          "spans": [
            {
              "index": 225,
              "start": 6,
              "end": 22
            }
          ],
          "observation": "El índice y las fichas utilizan formas abreviadas de Víctor de Aldama Delgado. Se conserva la identidad que consta en la documentación."
        },
        {
          "range": [
            273,
            274
          ],
          "time": "Línea 274",
          "spans": [
            {
              "index": 273,
              "start": 41,
              "end": 57
            }
          ],
          "observation": "El índice y las fichas utilizan formas abreviadas de Víctor de Aldama Delgado. Se conserva la identidad que consta en la documentación."
        }
      ],
      "f05-rev-portada": [
        {
          "range": [
            13,
            14
          ],
          "time": "Línea 14",
          "spans": [
            {
              "index": 13,
              "start": 172,
              "end": 185
            }
          ],
          "observation": "La portada delimita el ámbito de la recopilación al nombrar al presidente del Gobierno. La mención en el encabezado no le atribuye una situación procesal."
        }
      ],
      "f05-rev-zapatero": [
        {
          "range": [
            53,
            54
          ],
          "time": "Línea 54",
          "spans": [
            {
              "index": 53,
              "start": 335,
              "end": 363
            }
          ],
          "observation": "La web incluye al expresidente en una ficha y lo menciona en la descripción de una pieza separada. Se recoge la clasificación del editor."
        },
        {
          "range": [
            220,
            221
          ],
          "time": "Línea 221",
          "spans": [
            {
              "index": 220,
              "start": 6,
              "end": 34
            }
          ],
          "observation": "El nombre de la ficha personal se distingue del de los procedimientos que enumera el portal."
        }
      ],
      "f05-rev-gomez": [
        {
          "range": [
            40,
            41
          ],
          "time": "Línea 41",
          "spans": [
            {
              "index": 40,
              "start": 106,
              "end": 118
            }
          ],
          "observation": "La web nombra a Gómez. Se separa la identidad de la persona de los expedientes que la citan."
        },
        {
          "range": [
            54,
            55
          ],
          "time": "Línea 55",
          "spans": [
            {
              "index": 54,
              "start": 320,
              "end": 332
            },
            {
              "index": 54,
              "start": 855,
              "end": 867
            }
          ],
          "observation": "El editor aclara expresamente que Gómez queda fuera de la imputación que describe para la pieza de Red.es."
        },
        {
          "range": [
            126,
            127
          ],
          "time": "Línea 127",
          "spans": [
            {
              "index": 126,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "La web nombra a Gómez. Se separa la identidad de la persona de los expedientes que la citan."
        },
        {
          "range": [
            233,
            234
          ],
          "time": "Línea 234",
          "spans": [
            {
              "index": 233,
              "start": 6,
              "end": 18
            }
          ],
          "observation": "La web nombra a Gómez. Se separa la identidad de la persona de los expedientes que la citan."
        },
        {
          "range": [
            234,
            235
          ],
          "time": "Línea 235",
          "spans": [
            {
              "index": 234,
              "start": 38,
              "end": 50
            }
          ],
          "observation": "La referencia de Barrabés menciona a Gómez como contexto de su propia ficha."
        }
      ],
      "f05-rev-diez": [
        {
          "range": [
            55,
            56
          ],
          "time": "Línea 56",
          "spans": [
            {
              "index": 55,
              "start": 537,
              "end": 547
            }
          ],
          "observation": "El nombre también se utiliza al titular una investigación. El título de un caso y la persona son registros distintos."
        },
        {
          "range": [
            57,
            58
          ],
          "time": "Línea 58",
          "spans": [
            {
              "index": 57,
              "start": 116,
              "end": 126
            },
            {
              "index": 57,
              "start": 348,
              "end": 358
            }
          ],
          "observation": "El portal comunica una citación sobre contratación de Correos."
        },
        {
          "range": [
            94,
            95
          ],
          "time": "Línea 95",
          "spans": [
            {
              "index": 94,
              "start": 0,
              "end": 10
            }
          ],
          "observation": "La ficha de Díez reúne referencias a varios procedimientos. La situación de cada uno requiere su resolución específica."
        },
        {
          "range": [
            247,
            248
          ],
          "time": "Línea 248",
          "spans": [
            {
              "index": 247,
              "start": 6,
              "end": 16
            }
          ],
          "observation": "La ficha de Díez reúne referencias a varios procedimientos. La situación de cada uno requiere su resolución específica."
        }
      ],
      "f05-rev-dolset": [
        {
          "range": [
            299,
            300
          ],
          "time": "Línea 300",
          "spans": [
            {
              "index": 299,
              "start": 6,
              "end": 25
            }
          ],
          "observation": "La ficha de Pérez Dolset en el índice personal remite a un procedimiento de Madrid. La mención registra la clasificación del editor."
        }
      ],
      "f05-redes-pieza": [
        {
          "range": [
            54,
            55
          ],
          "time": "Línea 55",
          "spans": [
            {
              "index": 54,
              "start": 231,
              "end": 242
            },
            {
              "index": 54,
              "start": 279,
              "end": 303
            },
            {
              "index": 54,
              "start": 39,
              "end": 45
            }
          ],
          "observation": "El portal fecha la apertura de la pieza sobre contratación de Red.es. El alcance del procedimiento se comprueba por separado."
        }
      ],
      "study-f05-redes-apertura-2026": [
        {
          "range": [
            54,
            55
          ],
          "time": "Línea 55",
          "spans": [
            {
              "index": 54,
              "start": 231,
              "end": 242
            },
            {
              "index": 54,
              "start": 279,
              "end": 303
            },
            {
              "index": 54,
              "start": 39,
              "end": 45
            }
          ],
          "observation": "El portal fecha la apertura de la pieza sobre contratación de Red.es. El alcance del procedimiento se comprueba por separado."
        }
      ],
      "f05-rev-distincion": [
        {
          "range": [
            54,
            55
          ],
          "time": "Línea 55",
          "spans": [
            {
              "index": 54,
              "start": 39,
              "end": 45
            },
            {
              "index": 54,
              "start": 855,
              "end": 909
            }
          ],
          "observation": "El portal distingue a la persona que da nombre a la causa matriz de las personas a las que atribuye una imputación en esta pieza."
        }
      ],
      "f05-cloacas-economica": [
        {
          "range": [
            55,
            56
          ],
          "time": "Línea 56",
          "spans": [
            {
              "index": 55,
              "start": 70,
              "end": 89
            },
            {
              "index": 55,
              "start": 235,
              "end": 260
            },
            {
              "index": 55,
              "start": 421,
              "end": 428
            },
            {
              "index": 55,
              "start": 537,
              "end": 547
            }
          ],
          "observation": "El texto refiere la apertura de una pieza económica y el rastreo de cuentas. La fecha del acto y la de su comunicación pueden diferir."
        }
      ],
      "study-f05-cloacas-apertura-2026": [
        {
          "range": [
            55,
            56
          ],
          "time": "Línea 56",
          "spans": [
            {
              "index": 55,
              "start": 70,
              "end": 89
            },
            {
              "index": 55,
              "start": 235,
              "end": 260
            },
            {
              "index": 55,
              "start": 421,
              "end": 428
            },
            {
              "index": 55,
              "start": 537,
              "end": 547
            }
          ],
          "observation": "El texto refiere la apertura de una pieza económica y el rastreo de cuentas. La fecha del acto y la de su comunicación pueden diferir."
        }
      ],
      "f05-koldo-mascarillas": [
        {
          "range": [
            42,
            43
          ],
          "time": "Línea 43",
          "spans": [
            {
              "index": 42,
              "start": 17,
              "end": 28
            },
            {
              "index": 42,
              "start": 58,
              "end": 81
            }
          ],
          "observation": "La ficha presenta el objeto de la pieza principal. Se distingue la petición de la Fiscalía de la decisión judicial."
        }
      ],
      "f05-km-abalos": [
        {
          "range": [
            221,
            222
          ],
          "time": "Línea 222",
          "spans": [
            {
              "index": 221,
              "start": 6,
              "end": 22
            },
            {
              "index": 221,
              "start": 93,
              "end": 102
            },
            {
              "index": 221,
              "start": 117,
              "end": 128
            }
          ],
          "observation": "La ficha asocia esta persona a la pieza de mascarillas y la clasifica como condenada. El fallo enlazado permite precisar el alcance para cada persona."
        }
      ],
      "study-f05-koldo-sentencia-2026": [
        {
          "range": [
            221,
            222
          ],
          "time": "Línea 222",
          "spans": [
            {
              "index": 221,
              "start": 6,
              "end": 22
            },
            {
              "index": 221,
              "start": 93,
              "end": 102
            },
            {
              "index": 221,
              "start": 117,
              "end": 128
            }
          ],
          "observation": "La ficha asocia esta persona a la pieza de mascarillas y la clasifica como condenada. El fallo enlazado permite precisar el alcance para cada persona."
        }
      ],
      "f05-km-koldo": [
        {
          "range": [
            224,
            225
          ],
          "time": "Línea 225",
          "spans": [
            {
              "index": 224,
              "start": 6,
              "end": 18
            },
            {
              "index": 224,
              "start": 77,
              "end": 86
            },
            {
              "index": 224,
              "start": 101,
              "end": 112
            }
          ],
          "observation": "La ficha asocia esta persona a la pieza de mascarillas y la clasifica como condenada. El fallo enlazado permite precisar el alcance para cada persona."
        }
      ],
      "f05-km-aldama": [
        {
          "range": [
            225,
            226
          ],
          "time": "Línea 226",
          "spans": [
            {
              "index": 225,
              "start": 6,
              "end": 22
            },
            {
              "index": 225,
              "start": 58,
              "end": 67
            },
            {
              "index": 225,
              "start": 82,
              "end": 93
            }
          ],
          "observation": "La ficha asocia esta persona a la pieza de mascarillas y la clasifica como condenada. El fallo enlazado permite precisar el alcance para cada persona."
        }
      ],
      "f05-portal": [
        {
          "range": [
            9,
            14
          ],
          "time": "Línea 10",
          "spans": [
            {
              "index": 9,
              "start": 0,
              "end": 10
            },
            {
              "index": 10,
              "start": 0,
              "end": 10
            },
            {
              "index": 11,
              "start": 0,
              "end": 3
            },
            {
              "index": 12,
              "start": 0,
              "end": 4
            },
            {
              "index": 13,
              "start": 0,
              "end": 45
            }
          ],
          "observation": "El encabezado y la descripción identifican el portal y el criterio de selección de las fichas.",
          "support": "literal"
        }
      ],
      "f05-audit": [
        {
          "range": [
            29,
            31
          ],
          "time": "Línea 30",
          "spans": [
            {
              "index": 30,
              "start": 0,
              "end": 26
            },
            {
              "index": 30,
              "start": 28,
              "end": 53
            }
          ],
          "observation": "El aviso del editor exige distinguir las causas abiertas de las que tienen sentencia firme. La atribución individual requiere consultar cada resolución.",
          "support": "literal"
        },
        {
          "range": [
            23,
            29
          ],
          "time": "Línea 24",
          "spans": [
            {
              "index": 24,
              "start": 0,
              "end": 10
            },
            {
              "index": 26,
              "start": 0,
              "end": 10
            },
            {
              "index": 28,
              "start": 0,
              "end": 24
            }
          ],
          "observation": "El propio recuento separa tres situaciones procesales. La lista reúne categorías distintas.",
          "support": "literal"
        }
      ],
      "f05-edge-audit": [
        {
          "range": [
            29,
            31
          ],
          "time": "Línea 30",
          "spans": [
            {
              "index": 30,
              "start": 0,
              "end": 26
            },
            {
              "index": 30,
              "start": 28,
              "end": 53
            }
          ],
          "observation": "El aviso del editor exige distinguir las causas abiertas de las que tienen sentencia firme. La atribución individual requiere consultar cada resolución.",
          "support": "literal"
        },
        {
          "range": [
            23,
            29
          ],
          "time": "Línea 24",
          "spans": [
            {
              "index": 24,
              "start": 0,
              "end": 10
            },
            {
              "index": 26,
              "start": 0,
              "end": 10
            },
            {
              "index": 28,
              "start": 0,
              "end": 24
            }
          ],
          "observation": "El propio recuento separa tres situaciones procesales. La lista reúne categorías distintas.",
          "support": "literal"
        }
      ],
      "f05-auditoria-inventario-historico-2026": [
        {
          "range": [
            15,
            23
          ],
          "time": "Línea 16",
          "spans": [
            {
              "index": 17,
              "start": 0,
              "end": 3
            },
            {
              "index": 18,
              "start": 0,
              "end": 21
            },
            {
              "index": 19,
              "start": 0,
              "end": 2
            },
            {
              "index": 20,
              "start": 0,
              "end": 15
            },
            {
              "index": 21,
              "start": 0,
              "end": 4
            },
            {
              "index": 22,
              "start": 0,
              "end": 32
            }
          ],
          "observation": "La portada combina un recuento de personas y una suma de máximos. La conciliación con versiones anteriores requiere el índice de cada fecha.",
          "support": "mixta"
        },
        {
          "range": [
            141,
            149
          ],
          "time": "Línea 142",
          "spans": [
            {
              "index": 144,
              "start": 103,
              "end": 114
            },
            {
              "index": 148,
              "start": 177,
              "end": 189
            },
            {
              "index": 144,
              "start": 6,
              "end": 21
            },
            {
              "index": 148,
              "start": 195,
              "end": 216
            }
          ],
          "observation": "En el mismo bloque aparecen dos bases distintas, 97 y 131 personas. El texto explica la operación, pero deja sin justificar el cambio de denominador.",
          "support": "mixta"
        },
        {
          "range": [
            208,
            214
          ],
          "time": "Línea 209",
          "spans": [
            {
              "index": 211,
              "start": 0,
              "end": 3
            },
            {
              "index": 212,
              "start": 0,
              "end": 8
            },
            {
              "index": 213,
              "start": 62,
              "end": 111
            }
          ],
          "observation": "El directorio define las unidades del recuento. El contraste con el índice histórico y la comprobación de duplicados pertenecen a la auditoría.",
          "support": "mixta"
        }
      ],
      "f05-audit7-inventario": [
        {
          "range": [
            15,
            23
          ],
          "time": "Línea 16",
          "spans": [
            {
              "index": 17,
              "start": 0,
              "end": 3
            },
            {
              "index": 18,
              "start": 0,
              "end": 21
            },
            {
              "index": 19,
              "start": 0,
              "end": 2
            },
            {
              "index": 20,
              "start": 0,
              "end": 15
            },
            {
              "index": 21,
              "start": 0,
              "end": 4
            },
            {
              "index": 22,
              "start": 0,
              "end": 32
            }
          ],
          "observation": "La portada combina un recuento de personas y una suma de máximos. La conciliación con versiones anteriores requiere el índice de cada fecha.",
          "support": "mixta"
        },
        {
          "range": [
            141,
            149
          ],
          "time": "Línea 142",
          "spans": [
            {
              "index": 144,
              "start": 103,
              "end": 114
            },
            {
              "index": 148,
              "start": 177,
              "end": 189
            },
            {
              "index": 144,
              "start": 6,
              "end": 21
            },
            {
              "index": 148,
              "start": 195,
              "end": 216
            }
          ],
          "observation": "En el mismo bloque aparecen dos bases distintas, 97 y 131 personas. El texto explica la operación, pero deja sin justificar el cambio de denominador.",
          "support": "mixta"
        },
        {
          "range": [
            208,
            214
          ],
          "time": "Línea 209",
          "spans": [
            {
              "index": 211,
              "start": 0,
              "end": 3
            },
            {
              "index": 212,
              "start": 0,
              "end": 8
            },
            {
              "index": 213,
              "start": 62,
              "end": 111
            }
          ],
          "observation": "El directorio define las unidades del recuento. El contraste con el índice histórico y la comprobación de duplicados pertenecen a la auditoría.",
          "support": "mixta"
        }
      ],
      "f05-auditoria-baremo-penal-2026": [
        {
          "range": [
            141,
            149
          ],
          "time": "Línea 142",
          "spans": [
            {
              "index": 144,
              "start": 103,
              "end": 114
            },
            {
              "index": 148,
              "start": 177,
              "end": 189
            },
            {
              "index": 144,
              "start": 6,
              "end": 21
            },
            {
              "index": 148,
              "start": 195,
              "end": 216
            }
          ],
          "observation": "En el mismo bloque aparecen dos bases distintas, 97 y 131 personas. El texto explica la operación, pero deja sin justificar el cambio de denominador.",
          "support": "mixta"
        },
        {
          "range": [
            149,
            152
          ],
          "time": "Línea 150",
          "spans": [
            {
              "index": 149,
              "start": 4,
              "end": 27
            },
            {
              "index": 150,
              "start": 23,
              "end": 35
            },
            {
              "index": 151,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "La primera fila permite ver cómo asigna el editor un máximo a un delito. Su comprobación jurídica requiere el texto legal citado por la auditoría.",
          "support": "mixta"
        }
      ],
      "f05-causa-fiscal": [
        {
          "range": [
            39,
            40
          ],
          "time": "Línea 40",
          "spans": [
            {
              "index": 39,
              "start": 5,
              "end": 35
            },
            {
              "index": 39,
              "start": 116,
              "end": 135
            },
            {
              "index": 39,
              "start": 476,
              "end": 510
            }
          ],
          "observation": "La primera ficha identifica al afectado, el tribunal y la resolución. La numeración de la causa y de la sentencia procede de la documentación de contraste.",
          "support": "mixta"
        }
      ],
      "f05-sts-1000-2025": [
        {
          "range": [
            39,
            40
          ],
          "time": "Línea 40",
          "spans": [
            {
              "index": 39,
              "start": 5,
              "end": 35
            },
            {
              "index": 39,
              "start": 116,
              "end": 135
            },
            {
              "index": 39,
              "start": 476,
              "end": 510
            }
          ],
          "observation": "La primera ficha identifica al afectado, el tribunal y la resolución. La numeración de la causa y de la sentencia procede de la documentación de contraste.",
          "support": "mixta"
        },
        {
          "range": [
            307,
            308
          ],
          "time": "Línea 308",
          "spans": [
            {
              "index": 307,
              "start": 6,
              "end": 25
            },
            {
              "index": 307,
              "start": 165,
              "end": 195
            },
            {
              "index": 307,
              "start": 245,
              "end": 258
            },
            {
              "index": 307,
              "start": 262,
              "end": 281
            }
          ],
          "observation": "La entrada individual precisa el artículo y la pena que atribuye al fallo. El documento de contraste identifica la sentencia.",
          "support": "mixta"
        }
      ],
      "f05-caso-portal": [
        {
          "range": [
            39,
            40
          ],
          "time": "Línea 40",
          "spans": [
            {
              "index": 39,
              "start": 5,
              "end": 35
            },
            {
              "index": 39,
              "start": 116,
              "end": 135
            },
            {
              "index": 39,
              "start": 476,
              "end": 510
            }
          ],
          "observation": "La primera ficha identifica al afectado, el tribunal y la resolución. La numeración de la causa y de la sentencia procede de la documentación de contraste.",
          "support": "mixta"
        }
      ],
      "f05-edge-sts": [
        {
          "range": [
            39,
            40
          ],
          "time": "Línea 40",
          "spans": [
            {
              "index": 39,
              "start": 5,
              "end": 35
            },
            {
              "index": 39,
              "start": 116,
              "end": 135
            },
            {
              "index": 39,
              "start": 476,
              "end": 510
            }
          ],
          "observation": "La primera ficha identifica al afectado, el tribunal y la resolución. La numeración de la causa y de la sentencia procede de la documentación de contraste.",
          "support": "mixta"
        },
        {
          "range": [
            307,
            308
          ],
          "time": "Línea 308",
          "spans": [
            {
              "index": 307,
              "start": 6,
              "end": 25
            },
            {
              "index": 307,
              "start": 165,
              "end": 195
            },
            {
              "index": 307,
              "start": 245,
              "end": 258
            },
            {
              "index": 307,
              "start": 262,
              "end": 281
            }
          ],
          "observation": "La entrada individual precisa el artículo y la pena que atribuye al fallo. El documento de contraste identifica la sentencia.",
          "support": "mixta"
        }
      ],
      "f05-causa-david": [
        {
          "range": [
            41,
            42
          ],
          "time": "Línea 42",
          "spans": [
            {
              "index": 41,
              "start": 5,
              "end": 23
            },
            {
              "index": 41,
              "start": 83,
              "end": 104
            },
            {
              "index": 41,
              "start": 262,
              "end": 295
            }
          ],
          "observation": "La ficha delimita la investigación sobre la contratación y menciona la institución provincial.",
          "support": "literal"
        }
      ],
      "f05-diputacion-badajoz": [
        {
          "range": [
            41,
            42
          ],
          "time": "Línea 42",
          "spans": [
            {
              "index": 41,
              "start": 5,
              "end": 23
            },
            {
              "index": 41,
              "start": 83,
              "end": 104
            },
            {
              "index": 41,
              "start": 262,
              "end": 295
            }
          ],
          "observation": "La ficha delimita la investigación sobre la contratación y menciona la institución provincial.",
          "support": "literal"
        }
      ],
      "f05-edge-portal-david": [
        {
          "range": [
            41,
            42
          ],
          "time": "Línea 42",
          "spans": [
            {
              "index": 41,
              "start": 5,
              "end": 23
            },
            {
              "index": 41,
              "start": 83,
              "end": 104
            },
            {
              "index": 41,
              "start": 262,
              "end": 295
            }
          ],
          "observation": "La ficha delimita la investigación sobre la contratación y menciona la institución provincial.",
          "support": "literal"
        }
      ],
      "f05-edge-david-diputacion": [
        {
          "range": [
            41,
            42
          ],
          "time": "Línea 42",
          "spans": [
            {
              "index": 41,
              "start": 5,
              "end": 23
            },
            {
              "index": 41,
              "start": 83,
              "end": 104
            },
            {
              "index": 41,
              "start": 262,
              "end": 295
            }
          ],
          "observation": "La ficha delimita la investigación sobre la contratación y menciona la institución provincial.",
          "support": "literal"
        }
      ],
      "f05-audiencia-badajoz": [
        {
          "range": [
            41,
            42
          ],
          "time": "Línea 42",
          "spans": [
            {
              "index": 41,
              "start": 5,
              "end": 23
            },
            {
              "index": 41,
              "start": 413,
              "end": 448
            },
            {
              "index": 41,
              "start": 451,
              "end": 484
            }
          ],
          "observation": "El pie de la ficha distingue el juzgado de instrucción de la audiencia ante la que sitúa el juicio.",
          "support": "mixta"
        }
      ],
      "f05-edge-david-audiencia": [
        {
          "range": [
            41,
            42
          ],
          "time": "Línea 42",
          "spans": [
            {
              "index": 41,
              "start": 5,
              "end": 23
            },
            {
              "index": 41,
              "start": 413,
              "end": 448
            },
            {
              "index": 41,
              "start": 451,
              "end": 484
            }
          ],
          "observation": "El pie de la ficha distingue el juzgado de instrucción de la audiencia ante la que sitúa el juicio.",
          "support": "mixta"
        }
      ],
      "f05-sentencia-david-2026": [
        {
          "range": [
            236,
            238
          ],
          "time": "Línea 237",
          "spans": [
            {
              "index": 236,
              "start": 6,
              "end": 19
            },
            {
              "index": 237,
              "start": 6,
              "end": 27
            },
            {
              "index": 236,
              "start": 108,
              "end": 117
            },
            {
              "index": 236,
              "start": 179,
              "end": 199
            }
          ],
          "observation": "El directorio registra la condena de ambos en el mismo caso. La fecha, las penas concretas y el carácter recurrible se documentan aparte.",
          "support": "mixta"
        }
      ],
      "f05-edge-audiencia-sentencia-david": [
        {
          "range": [
            236,
            238
          ],
          "time": "Línea 237",
          "spans": [
            {
              "index": 236,
              "start": 6,
              "end": 19
            },
            {
              "index": 237,
              "start": 6,
              "end": 27
            },
            {
              "index": 236,
              "start": 108,
              "end": 117
            },
            {
              "index": 236,
              "start": 179,
              "end": 199
            }
          ],
          "observation": "El directorio registra la condena de ambos en el mismo caso. La fecha, las penas concretas y el carácter recurrible se documentan aparte.",
          "support": "mixta"
        }
      ],
      "f05-edge-causa-david-sentencia": [
        {
          "range": [
            236,
            238
          ],
          "time": "Línea 237",
          "spans": [
            {
              "index": 236,
              "start": 6,
              "end": 19
            },
            {
              "index": 237,
              "start": 6,
              "end": 27
            },
            {
              "index": 236,
              "start": 108,
              "end": 117
            },
            {
              "index": 236,
              "start": 179,
              "end": 199
            }
          ],
          "observation": "El directorio registra la condena de ambos en el mismo caso. La fecha, las penas concretas y el carácter recurrible se documentan aparte.",
          "support": "mixta"
        }
      ],
      "study-f05-david-sentencia-2026": [
        {
          "range": [
            236,
            238
          ],
          "time": "Línea 237",
          "spans": [
            {
              "index": 236,
              "start": 6,
              "end": 19
            },
            {
              "index": 237,
              "start": 6,
              "end": 27
            },
            {
              "index": 236,
              "start": 108,
              "end": 117
            },
            {
              "index": 236,
              "start": 179,
              "end": 199
            }
          ],
          "observation": "El directorio registra la condena de ambos en el mismo caso. La fecha, las penas concretas y el carácter recurrible se documentan aparte.",
          "support": "mixta"
        }
      ],
      "f05-km-portal": [
        {
          "range": [
            42,
            43
          ],
          "time": "Línea 43",
          "spans": [
            {
              "index": 42,
              "start": 5,
              "end": 29
            },
            {
              "index": 42,
              "start": 58,
              "end": 81
            },
            {
              "index": 42,
              "start": 193,
              "end": 219
            }
          ],
          "observation": "La cuarta ficha identifica la pieza de contratos sanitarios y explica qué adjudicaciones agrupa.",
          "support": "literal"
        }
      ],
      "f05-sts-418-2026": [
        {
          "range": [
            221,
            222
          ],
          "time": "Línea 222",
          "spans": [
            {
              "index": 221,
              "start": 6,
              "end": 22
            },
            {
              "index": 221,
              "start": 276,
              "end": 309
            },
            {
              "index": 221,
              "start": 329,
              "end": 362
            }
          ],
          "observation": "La ficha individual de Ábalos sitúa la sentencia de mascarillas y la pena que le atribuye. La copia del fallo permite identificar su número.",
          "support": "mixta"
        },
        {
          "range": [
            224,
            226
          ],
          "time": "Línea 225",
          "spans": [
            {
              "index": 224,
              "start": 6,
              "end": 28
            },
            {
              "index": 225,
              "start": 6,
              "end": 22
            },
            {
              "index": 224,
              "start": 329,
              "end": 362
            }
          ],
          "observation": "Las otras dos entradas citan la misma resolución sobre mascarillas. El alcance del fallo se comprueba por separado para cada acusado.",
          "support": "mixta"
        }
      ],
      "f05-km-sentencia": [
        {
          "range": [
            221,
            222
          ],
          "time": "Línea 222",
          "spans": [
            {
              "index": 221,
              "start": 6,
              "end": 22
            },
            {
              "index": 221,
              "start": 276,
              "end": 309
            },
            {
              "index": 221,
              "start": 329,
              "end": 362
            }
          ],
          "observation": "La ficha individual de Ábalos sitúa la sentencia de mascarillas y la pena que le atribuye. La copia del fallo permite identificar su número.",
          "support": "mixta"
        },
        {
          "range": [
            224,
            226
          ],
          "time": "Línea 225",
          "spans": [
            {
              "index": 224,
              "start": 6,
              "end": 28
            },
            {
              "index": 225,
              "start": 6,
              "end": 22
            },
            {
              "index": 224,
              "start": 329,
              "end": 362
            }
          ],
          "observation": "Las otras dos entradas citan la misma resolución sobre mascarillas. El alcance del fallo se comprueba por separado para cada acusado.",
          "support": "mixta"
        }
      ],
      "f05-an-jci2": [
        {
          "range": [
            226,
            227
          ],
          "time": "Línea 227",
          "spans": [
            {
              "index": 226,
              "start": 66,
              "end": 90
            },
            {
              "index": 226,
              "start": 93,
              "end": 119
            }
          ],
          "observation": "El directorio menciona expresamente el juzgado central número 2. Su competencia en otras piezas depende de la documentación judicial.",
          "support": "mixta"
        }
      ],
      "f05-koldo-obras": [
        {
          "range": [
            42,
            44
          ],
          "time": "Línea 43",
          "spans": [
            {
              "index": 42,
              "start": 5,
              "end": 29
            },
            {
              "index": 43,
              "start": 5,
              "end": 30
            },
            {
              "index": 43,
              "start": 112,
              "end": 144
            },
            {
              "index": 43,
              "start": 175,
              "end": 196
            }
          ],
          "observation": "Las dos fichas consecutivas distinguen las compras sanitarias de la investigación sobre obras. La fecha y el contenido del auto de separación se consultan en el documento citado.",
          "support": "mixta"
        }
      ],
      "f05-op-portal": [
        {
          "range": [
            42,
            44
          ],
          "time": "Línea 43",
          "spans": [
            {
              "index": 42,
              "start": 5,
              "end": 29
            },
            {
              "index": 43,
              "start": 5,
              "end": 30
            },
            {
              "index": 43,
              "start": 112,
              "end": 144
            },
            {
              "index": 43,
              "start": 175,
              "end": 196
            }
          ],
          "observation": "Las dos fichas consecutivas distinguen las compras sanitarias de la investigación sobre obras. La fecha y el contenido del auto de separación se consultan en el documento citado.",
          "support": "mixta"
        }
      ],
      "f05-op-separacion": [
        {
          "range": [
            42,
            44
          ],
          "time": "Línea 43",
          "spans": [
            {
              "index": 42,
              "start": 5,
              "end": 29
            },
            {
              "index": 43,
              "start": 5,
              "end": 30
            },
            {
              "index": 43,
              "start": 112,
              "end": 144
            },
            {
              "index": 43,
              "start": 175,
              "end": 196
            }
          ],
          "observation": "Las dos fichas consecutivas distinguen las compras sanitarias de la investigación sobre obras. La fecha y el contenido del auto de separación se consultan en el documento citado.",
          "support": "mixta"
        }
      ],
      "study-f05-koldo-separacion-obras-2025": [
        {
          "range": [
            42,
            44
          ],
          "time": "Línea 43",
          "spans": [
            {
              "index": 42,
              "start": 5,
              "end": 29
            },
            {
              "index": 43,
              "start": 5,
              "end": 30
            },
            {
              "index": 43,
              "start": 112,
              "end": 144
            },
            {
              "index": 43,
              "start": 175,
              "end": 196
            }
          ],
          "observation": "Las dos fichas consecutivas distinguen las compras sanitarias de la investigación sobre obras. La fecha y el contenido del auto de separación se consultan en el documento citado.",
          "support": "mixta"
        }
      ],
      "f05-acciona-construccion": [
        {
          "range": [
            289,
            292
          ],
          "time": "Línea 290",
          "spans": [
            {
              "index": 289,
              "start": 32,
              "end": 52
            },
            {
              "index": 290,
              "start": 6,
              "end": 23
            },
            {
              "index": 291,
              "start": 6,
              "end": 34
            },
            {
              "index": 289,
              "start": 69,
              "end": 94
            }
          ],
          "observation": "El directorio menciona a Acciona al describir los cargos de tres personas. La razón social precisa y su participación en contratos requieren fuentes externas.",
          "support": "mixta"
        }
      ],
      "f05-financiacion-psoe": [
        {
          "range": [
            44,
            45
          ],
          "time": "Línea 45",
          "spans": [
            {
              "index": 44,
              "start": 32,
              "end": 56
            },
            {
              "index": 44,
              "start": 142,
              "end": 168
            },
            {
              "index": 44,
              "start": 206,
              "end": 218
            }
          ],
          "observation": "La sexta ficha identifica una línea separada de investigación sobre pagos en efectivo. Su apertura y su cronología constan en la fuente de contraste.",
          "support": "mixta"
        }
      ],
      "f05-fin-portal": [
        {
          "range": [
            44,
            45
          ],
          "time": "Línea 45",
          "spans": [
            {
              "index": 44,
              "start": 32,
              "end": 56
            },
            {
              "index": 44,
              "start": 142,
              "end": 168
            },
            {
              "index": 44,
              "start": 206,
              "end": 218
            }
          ],
          "observation": "La sexta ficha identifica una línea separada de investigación sobre pagos en efectivo. Su apertura y su cronología constan en la fuente de contraste.",
          "support": "mixta"
        }
      ],
      "f05-fin-apertura-noviembre-2025": [
        {
          "range": [
            44,
            45
          ],
          "time": "Línea 45",
          "spans": [
            {
              "index": 44,
              "start": 32,
              "end": 56
            },
            {
              "index": 44,
              "start": 142,
              "end": 168
            },
            {
              "index": 44,
              "start": 206,
              "end": 218
            }
          ],
          "observation": "La sexta ficha identifica una línea separada de investigación sobre pagos en efectivo. Su apertura y su cronología constan en la fuente de contraste.",
          "support": "mixta"
        }
      ],
      "f05-fin-audit4-1": [
        {
          "range": [
            44,
            45
          ],
          "time": "Línea 45",
          "spans": [
            {
              "index": 44,
              "start": 32,
              "end": 56
            },
            {
              "index": 44,
              "start": 142,
              "end": 168
            },
            {
              "index": 44,
              "start": 206,
              "end": 218
            }
          ],
          "observation": "La sexta ficha identifica una línea separada de investigación sobre pagos en efectivo. Su apertura y su cronología constan en la fuente de contraste.",
          "support": "mixta"
        }
      ],
      "study-f05-fin-apertura-noviembre-2025": [
        {
          "range": [
            44,
            45
          ],
          "time": "Línea 45",
          "spans": [
            {
              "index": 44,
              "start": 32,
              "end": 56
            },
            {
              "index": 44,
              "start": 142,
              "end": 168
            },
            {
              "index": 44,
              "start": 206,
              "end": 218
            }
          ],
          "observation": "La sexta ficha identifica una línea separada de investigación sobre pagos en efectivo. Su apertura y su cronología constan en la fuente de contraste.",
          "support": "mixta"
        }
      ],
      "f05-hidrocarburos": [
        {
          "range": [
            45,
            46
          ],
          "time": "Línea 46",
          "spans": [
            {
              "index": 45,
              "start": 5,
              "end": 23
            },
            {
              "index": 45,
              "start": 73,
              "end": 103
            },
            {
              "index": 45,
              "start": 413,
              "end": 431
            }
          ],
          "observation": "El editor delimita la investigación tributaria por el impuesto y el sector. La identificación de la sociedad concreta procede del expediente externo.",
          "support": "mixta"
        }
      ],
      "f05-hc-portal": [
        {
          "range": [
            45,
            46
          ],
          "time": "Línea 46",
          "spans": [
            {
              "index": 45,
              "start": 5,
              "end": 23
            },
            {
              "index": 45,
              "start": 73,
              "end": 103
            },
            {
              "index": 45,
              "start": 413,
              "end": 431
            }
          ],
          "observation": "El editor delimita la investigación tributaria por el impuesto y el sector. La identificación de la sociedad concreta procede del expediente externo.",
          "support": "mixta"
        }
      ],
      "f05-an-jci5": [
        {
          "range": [
            225,
            226
          ],
          "time": "Línea 226",
          "spans": [
            {
              "index": 225,
              "start": 96,
              "end": 114
            },
            {
              "index": 225,
              "start": 156,
              "end": 161
            }
          ],
          "observation": "La entrada individual incluye hidrocarburos y el juzgado central número 5. La documentación externa precisa la competencia y las actuaciones.",
          "support": "mixta"
        }
      ],
      "f05-hc-organo": [
        {
          "range": [
            225,
            226
          ],
          "time": "Línea 226",
          "spans": [
            {
              "index": 225,
              "start": 96,
              "end": 114
            },
            {
              "index": 225,
              "start": 156,
              "end": 161
            }
          ],
          "observation": "La entrada individual incluye hidrocarburos y el juzgado central número 5. La documentación externa precisa la competencia y las actuaciones.",
          "support": "mixta"
        }
      ],
      "f05-hc-aldama": [
        {
          "range": [
            225,
            226
          ],
          "time": "Línea 226",
          "spans": [
            {
              "index": 225,
              "start": 6,
              "end": 22
            },
            {
              "index": 225,
              "start": 96,
              "end": 114
            },
            {
              "index": 225,
              "start": 367,
              "end": 394
            }
          ],
          "observation": "La ficha distingue la investigación de hidrocarburos del fallo sobre mascarillas. La medida cautelar en la primera causa procede de la referencia externa.",
          "support": "mixta"
        }
      ],
      "f05-leire-causa": [
        {
          "range": [
            46,
            47
          ],
          "time": "Línea 47",
          "spans": [
            {
              "index": 46,
              "start": 5,
              "end": 25
            },
            {
              "index": 46,
              "start": 28,
              "end": 42
            },
            {
              "index": 46,
              "start": 176,
              "end": 208
            },
            {
              "index": 46,
              "start": 384,
              "end": 418
            }
          ],
          "observation": "La ficha identifica la presunta interferencia y el juzgado inicial. La fecha de incoación procede de la noticia enlazada.",
          "support": "mixta"
        }
      ],
      "f05-leire-madrid9": [
        {
          "range": [
            46,
            47
          ],
          "time": "Línea 47",
          "spans": [
            {
              "index": 46,
              "start": 5,
              "end": 25
            },
            {
              "index": 46,
              "start": 28,
              "end": 42
            },
            {
              "index": 46,
              "start": 176,
              "end": 208
            },
            {
              "index": 46,
              "start": 384,
              "end": 418
            }
          ],
          "observation": "La ficha identifica la presunta interferencia y el juzgado inicial. La fecha de incoación procede de la noticia enlazada.",
          "support": "mixta"
        }
      ],
      "f05-ld-portal": [
        {
          "range": [
            46,
            47
          ],
          "time": "Línea 47",
          "spans": [
            {
              "index": 46,
              "start": 5,
              "end": 25
            },
            {
              "index": 46,
              "start": 28,
              "end": 42
            },
            {
              "index": 46,
              "start": 176,
              "end": 208
            },
            {
              "index": 46,
              "start": 384,
              "end": 418
            }
          ],
          "observation": "La ficha identifica la presunta interferencia y el juzgado inicial. La fecha de incoación procede de la noticia enlazada.",
          "support": "mixta"
        }
      ],
      "study-f05-leire-apertura-2025": [
        {
          "range": [
            46,
            47
          ],
          "time": "Línea 47",
          "spans": [
            {
              "index": 46,
              "start": 5,
              "end": 25
            },
            {
              "index": 46,
              "start": 28,
              "end": 42
            },
            {
              "index": 46,
              "start": 176,
              "end": 208
            },
            {
              "index": 46,
              "start": 384,
              "end": 418
            }
          ],
          "observation": "La ficha identifica la presunta interferencia y el juzgado inicial. La fecha de incoación procede de la noticia enlazada.",
          "support": "mixta"
        }
      ],
      "f05-sepi-hirurok": [
        {
          "range": [
            47,
            48
          ],
          "time": "Línea 48",
          "spans": [
            {
              "index": 47,
              "start": 5,
              "end": 24
            },
            {
              "index": 47,
              "start": 122,
              "end": 156
            },
            {
              "index": 47,
              "start": 401,
              "end": 421
            }
          ],
          "observation": "La novena ficha identifica las diligencias y describe el objeto de la investigación como una hipótesis.",
          "support": "literal"
        }
      ],
      "f05-sepi-hir-portal": [
        {
          "range": [
            47,
            48
          ],
          "time": "Línea 48",
          "spans": [
            {
              "index": 47,
              "start": 5,
              "end": 24
            },
            {
              "index": 47,
              "start": 122,
              "end": 156
            },
            {
              "index": 47,
              "start": 401,
              "end": 421
            }
          ],
          "observation": "La novena ficha identifica las diligencias y describe el objeto de la investigación como una hipótesis.",
          "support": "literal"
        }
      ],
      "f05-sepi-tubos-prestamo": [
        {
          "range": [
            320,
            321
          ],
          "time": "Línea 321",
          "spans": [
            {
              "index": 320,
              "start": 36,
              "end": 61
            },
            {
              "index": 320,
              "start": 64,
              "end": 83
            }
          ],
          "observation": "El directorio agrupa la operación de Tubos Reunidos con las pesquisas de Hirurok. El instrumento financiero y sus condiciones se identifican en documentación aparte.",
          "support": "mixta"
        }
      ],
      "f05-sepi-hir-tubos": [
        {
          "range": [
            320,
            321
          ],
          "time": "Línea 321",
          "spans": [
            {
              "index": 320,
              "start": 36,
              "end": 61
            },
            {
              "index": 320,
              "start": 64,
              "end": 83
            }
          ],
          "observation": "El directorio agrupa la operación de Tubos Reunidos con las pesquisas de Hirurok. El instrumento financiero y sus condiciones se identifican en documentación aparte.",
          "support": "mixta"
        }
      ],
      "f05-pu-rescate": [
        {
          "range": [
            48,
            49
          ],
          "time": "Línea 49",
          "spans": [
            {
              "index": 48,
              "start": 5,
              "end": 20
            },
            {
              "index": 48,
              "start": 122,
              "end": 164
            },
            {
              "index": 48,
              "start": 231,
              "end": 250
            },
            {
              "index": 48,
              "start": 684,
              "end": 710
            }
          ],
          "observation": "La ficha distingue el apoyo financiero y las pesquisas posteriores sobre la operación. Las condiciones y la fecha de autorización se obtienen del acuerdo citado.",
          "support": "mixta"
        }
      ],
      "f05-pu-causa": [
        {
          "range": [
            48,
            49
          ],
          "time": "Línea 49",
          "spans": [
            {
              "index": 48,
              "start": 5,
              "end": 20
            },
            {
              "index": 48,
              "start": 122,
              "end": 164
            },
            {
              "index": 48,
              "start": 231,
              "end": 250
            },
            {
              "index": 48,
              "start": 684,
              "end": 710
            }
          ],
          "observation": "La ficha distingue el apoyo financiero y las pesquisas posteriores sobre la operación. Las condiciones y la fecha de autorización se obtienen del acuerdo citado.",
          "support": "mixta"
        }
      ],
      "f05-pu-causa-rescate": [
        {
          "range": [
            48,
            49
          ],
          "time": "Línea 49",
          "spans": [
            {
              "index": 48,
              "start": 5,
              "end": 20
            },
            {
              "index": 48,
              "start": 122,
              "end": 164
            },
            {
              "index": 48,
              "start": 231,
              "end": 250
            },
            {
              "index": 48,
              "start": 684,
              "end": 710
            }
          ],
          "observation": "La ficha distingue el apoyo financiero y las pesquisas posteriores sobre la operación. Las condiciones y la fecha de autorización se obtienen del acuerdo citado.",
          "support": "mixta"
        }
      ],
      "f05-pu-causa-portal": [
        {
          "range": [
            48,
            49
          ],
          "time": "Línea 49",
          "spans": [
            {
              "index": 48,
              "start": 5,
              "end": 20
            },
            {
              "index": 48,
              "start": 122,
              "end": 164
            },
            {
              "index": 48,
              "start": 231,
              "end": 250
            },
            {
              "index": 48,
              "start": 684,
              "end": 710
            }
          ],
          "observation": "La ficha distingue el apoyo financiero y las pesquisas posteriores sobre la operación. Las condiciones y la fecha de autorización se obtienen del acuerdo citado.",
          "support": "mixta"
        }
      ],
      "study-f05-pu-rescate-2021": [
        {
          "range": [
            48,
            49
          ],
          "time": "Línea 49",
          "spans": [
            {
              "index": 48,
              "start": 5,
              "end": 20
            },
            {
              "index": 48,
              "start": 122,
              "end": 164
            },
            {
              "index": 48,
              "start": 231,
              "end": 250
            },
            {
              "index": 48,
              "start": 684,
              "end": 710
            }
          ],
          "observation": "La ficha distingue el apoyo financiero y las pesquisas posteriores sobre la operación. Las condiciones y la fecha de autorización se obtienen del acuerdo citado.",
          "support": "mixta"
        }
      ],
      "f05-mediador-principal": [
        {
          "range": [
            50,
            51
          ],
          "time": "Línea 51",
          "spans": [
            {
              "index": 50,
              "start": 5,
              "end": 31
            },
            {
              "index": 50,
              "start": 82,
              "end": 90
            },
            {
              "index": 50,
              "start": 239,
              "end": 268
            }
          ],
          "observation": "La ficha identifica el asunto por sus dos nombres, la zona y uno de los investigados. La delimitación procesal de las distintas piezas figura en la documentación externa.",
          "support": "mixta"
        }
      ],
      "f05-mediador-portal": [
        {
          "range": [
            50,
            51
          ],
          "time": "Línea 51",
          "spans": [
            {
              "index": 50,
              "start": 5,
              "end": 31
            },
            {
              "index": 50,
              "start": 82,
              "end": 90
            },
            {
              "index": 50,
              "start": 239,
              "end": 268
            }
          ],
          "observation": "La ficha identifica el asunto por sus dos nombres, la zona y uno de los investigados. La delimitación procesal de las distintas piezas figura en la documentación externa.",
          "support": "mixta"
        }
      ],
      "f05-ae-rescate": [
        {
          "range": [
            51,
            52
          ],
          "time": "Línea 52",
          "spans": [
            {
              "index": 51,
              "start": 271,
              "end": 300
            },
            {
              "index": 51,
              "start": 311,
              "end": 358
            }
          ],
          "observation": "El editor identifica la financiación de Air Europa y la entidad que la concedió. La fecha, el desglose y las condiciones se documentan en el acuerdo citado.",
          "support": "mixta"
        }
      ],
      "study-f05-ae-rescate-2020": [
        {
          "range": [
            51,
            52
          ],
          "time": "Línea 52",
          "spans": [
            {
              "index": 51,
              "start": 271,
              "end": 300
            },
            {
              "index": 51,
              "start": 311,
              "end": 358
            }
          ],
          "observation": "El editor identifica la financiación de Air Europa y la entidad que la concedió. La fecha, el desglose y las condiciones se documentan en el acuerdo citado.",
          "support": "mixta"
        }
      ],
      "f05-ae-causa": [
        {
          "range": [
            51,
            52
          ],
          "time": "Línea 52",
          "spans": [
            {
              "index": 51,
              "start": 122,
              "end": 160
            },
            {
              "index": 51,
              "start": 179,
              "end": 205
            },
            {
              "index": 51,
              "start": 211,
              "end": 220
            },
            {
              "index": 51,
              "start": 394,
              "end": 412
            }
          ],
          "observation": "La ficha atribuye al juzgado la admisión de querellas sobre el rescate y la petición del expediente. Se distingue la fecha del auto de la publicación de la noticia.",
          "support": "mixta"
        }
      ],
      "f05-ae-causa-rescate": [
        {
          "range": [
            51,
            52
          ],
          "time": "Línea 52",
          "spans": [
            {
              "index": 51,
              "start": 122,
              "end": 160
            },
            {
              "index": 51,
              "start": 179,
              "end": 205
            },
            {
              "index": 51,
              "start": 211,
              "end": 220
            },
            {
              "index": 51,
              "start": 394,
              "end": 412
            }
          ],
          "observation": "La ficha atribuye al juzgado la admisión de querellas sobre el rescate y la petición del expediente. Se distingue la fecha del auto de la publicación de la noticia.",
          "support": "mixta"
        }
      ],
      "f05-ae-causa-portal": [
        {
          "range": [
            51,
            52
          ],
          "time": "Línea 52",
          "spans": [
            {
              "index": 51,
              "start": 122,
              "end": 160
            },
            {
              "index": 51,
              "start": 179,
              "end": 205
            },
            {
              "index": 51,
              "start": 211,
              "end": 220
            },
            {
              "index": 51,
              "start": 394,
              "end": 412
            }
          ],
          "observation": "La ficha atribuye al juzgado la admisión de querellas sobre el rescate y la petición del expediente. Se distingue la fecha del auto de la publicación de la noticia.",
          "support": "mixta"
        }
      ],
      "study-f05-ae-apertura-2026": [
        {
          "range": [
            51,
            52
          ],
          "time": "Línea 52",
          "spans": [
            {
              "index": 51,
              "start": 122,
              "end": 160
            },
            {
              "index": 51,
              "start": 179,
              "end": 205
            },
            {
              "index": 51,
              "start": 211,
              "end": 220
            },
            {
              "index": 51,
              "start": 394,
              "end": 412
            }
          ],
          "observation": "La ficha atribuye al juzgado la admisión de querellas sobre el rescate y la petición del expediente. Se distingue la fecha del auto de la publicación de la noticia.",
          "support": "mixta"
        }
      ],
      "f05-forest-ucoma-hipotesis": [
        {
          "range": [
            49,
            50
          ],
          "time": "Línea 50",
          "spans": [
            {
              "index": 49,
              "start": 5,
              "end": 26
            },
            {
              "index": 49,
              "start": 93,
              "end": 110
            },
            {
              "index": 49,
              "start": 333,
              "end": 349
            }
          ],
          "observation": "El editor recoge una sospecha de contraprestaciones por licencias. La cuantía y la atribución policial se encuentran en la documentación citada y siguen sujetas a contraste.",
          "support": "mixta"
        }
      ],
      "f05-ld-organo": [
        {
          "range": [
            341,
            343
          ],
          "time": "Línea 342",
          "spans": [
            {
              "index": 341,
              "start": 81,
              "end": 101
            },
            {
              "index": 341,
              "start": 104,
              "end": 130
            },
            {
              "index": 342,
              "start": 36,
              "end": 73
            }
          ],
          "observation": "Las dos entradas sitúan este asunto en el juzgado central número 5. La evolución desde el juzgado madrileño se explica en la documentación procesal.",
          "support": "mixta"
        }
      ],
      "f05-ld-correos": [
        {
          "range": [
            247,
            248
          ],
          "time": "Línea 248",
          "spans": [
            {
              "index": 247,
              "start": 6,
              "end": 16
            },
            {
              "index": 247,
              "start": 125,
              "end": 145
            },
            {
              "index": 247,
              "start": 147,
              "end": 159
            }
          ],
          "observation": "La misma persona aparece en dos procedimientos diferenciados. El registro compartido permite identificar la coincidencia sin equiparar los hechos.",
          "support": "literal"
        }
      ],
      "f05-leire-nacionalidad-villalobos": [
        {
          "range": [
            348,
            349
          ],
          "time": "Línea 349",
          "spans": [
            {
              "index": 348,
              "start": 35,
              "end": 73
            },
            {
              "index": 348,
              "start": 110,
              "end": 125
            },
            {
              "index": 348,
              "start": 142,
              "end": 162
            }
          ],
          "observation": "El editor conecta la gestión de la nacionalidad con el caso. Las diligencias y las fechas de citación se consultan en la referencia externa.",
          "support": "mixta"
        }
      ],
      "f05-fin-audit4-7": [
        {
          "range": [
            348,
            349
          ],
          "time": "Línea 349",
          "spans": [
            {
              "index": 348,
              "start": 35,
              "end": 73
            },
            {
              "index": 348,
              "start": 110,
              "end": 125
            },
            {
              "index": 348,
              "start": 142,
              "end": 162
            }
          ],
          "observation": "El editor conecta la gestión de la nacionalidad con el caso. Las diligencias y las fechas de citación se consultan en la referencia externa.",
          "support": "mixta"
        }
      ],
      "f05-leire-guardia-civil-2026": [
        {
          "range": [
            346,
            347
          ],
          "time": "Línea 347",
          "spans": [
            {
              "index": 346,
              "start": 6,
              "end": 21
            },
            {
              "index": 346,
              "start": 24,
              "end": 62
            },
            {
              "index": 346,
              "start": 65,
              "end": 76
            },
            {
              "index": 346,
              "start": 79,
              "end": 99
            }
          ],
          "observation": "El directorio incluye al exdirector como investigado. La fecha y la secuencia de incorporación al procedimiento corresponden a la comunicación de prensa.",
          "support": "mixta"
        }
      ],
      "f05-audit10-2": [
        {
          "range": [
            346,
            347
          ],
          "time": "Línea 347",
          "spans": [
            {
              "index": 346,
              "start": 6,
              "end": 21
            },
            {
              "index": 346,
              "start": 24,
              "end": 62
            },
            {
              "index": 346,
              "start": 65,
              "end": 76
            },
            {
              "index": 346,
              "start": 79,
              "end": 99
            }
          ],
          "observation": "El directorio incluye al exdirector como investigado. La fecha y la secuencia de incorporación al procedimiento corresponden a la comunicación de prensa.",
          "support": "mixta"
        }
      ],
      "study-f05-leire-guardia-civil-2026": [
        {
          "range": [
            346,
            347
          ],
          "time": "Línea 347",
          "spans": [
            {
              "index": 346,
              "start": 6,
              "end": 21
            },
            {
              "index": 346,
              "start": 24,
              "end": 62
            },
            {
              "index": 346,
              "start": 65,
              "end": 76
            },
            {
              "index": 346,
              "start": 79,
              "end": 99
            }
          ],
          "observation": "El directorio incluye al exdirector como investigado. La fecha y la secuencia de incorporación al procedimiento corresponden a la comunicación de prensa.",
          "support": "mixta"
        }
      ],
      "f05-moscoso-causa-portal": [
        {
          "range": [
            52,
            53
          ],
          "time": "Línea 53",
          "spans": [
            {
              "index": 52,
              "start": 5,
              "end": 40
            },
            {
              "index": 52,
              "start": 106,
              "end": 128
            },
            {
              "index": 52,
              "start": 63,
              "end": 79
            }
          ],
          "observation": "Esta es la etiqueta que usa el editor. La referencia de contraste describe un nombramiento de jueza de paz. La coincidencia del nombre no permite equiparar ambos motivos.",
          "support": "mixta"
        }
      ],
      "f05-joyas-causa": [
        {
          "range": [
            53,
            54
          ],
          "time": "Línea 54",
          "spans": [
            {
              "index": 53,
              "start": 48,
              "end": 82
            },
            {
              "index": 53,
              "start": 108,
              "end": 135
            },
            {
              "index": 53,
              "start": 28,
              "end": 33
            }
          ],
          "observation": "La ficha distingue la pieza de joyas de la investigación principal, con una hipótesis propia. La fecha de apertura se obtiene de la comunicación externa.",
          "support": "mixta"
        }
      ],
      "f05-joyas-pu": [
        {
          "range": [
            53,
            54
          ],
          "time": "Línea 54",
          "spans": [
            {
              "index": 53,
              "start": 48,
              "end": 82
            },
            {
              "index": 53,
              "start": 108,
              "end": 135
            },
            {
              "index": 53,
              "start": 28,
              "end": 33
            }
          ],
          "observation": "La ficha distingue la pieza de joyas de la investigación principal, con una hipótesis propia. La fecha de apertura se obtiene de la comunicación externa.",
          "support": "mixta"
        }
      ],
      "f05-joyas-portal": [
        {
          "range": [
            53,
            54
          ],
          "time": "Línea 54",
          "spans": [
            {
              "index": 53,
              "start": 48,
              "end": 82
            },
            {
              "index": 53,
              "start": 108,
              "end": 135
            },
            {
              "index": 53,
              "start": 28,
              "end": 33
            }
          ],
          "observation": "La ficha distingue la pieza de joyas de la investigación principal, con una hipótesis propia. La fecha de apertura se obtiene de la comunicación externa.",
          "support": "mixta"
        }
      ],
      "study-f05-joyas-apertura-2026": [
        {
          "range": [
            53,
            54
          ],
          "time": "Línea 54",
          "spans": [
            {
              "index": 53,
              "start": 48,
              "end": 82
            },
            {
              "index": 53,
              "start": 108,
              "end": 135
            },
            {
              "index": 53,
              "start": 28,
              "end": 33
            }
          ],
          "observation": "La ficha distingue la pieza de joyas de la investigación principal, con una hipótesis propia. La fecha de apertura se obtiene de la comunicación externa.",
          "support": "mixta"
        }
      ],
      "f05-redes-exp044": [
        {
          "range": [
            54,
            55
          ],
          "time": "Línea 55",
          "spans": [
            {
              "index": 54,
              "start": 352,
              "end": 384
            },
            {
              "index": 54,
              "start": 444,
              "end": 467
            },
            {
              "index": 54,
              "start": 524,
              "end": 535
            },
            {
              "index": 54,
              "start": 602,
              "end": 606
            }
          ],
          "observation": "La adjudicación y los participantes identifican el contrato. La referencia oficial precisa el expediente y el importe de adjudicación, que difiere de la cifra que da el portal.",
          "support": "mixta"
        }
      ],
      "f05-redes-pieza-exp": [
        {
          "range": [
            54,
            55
          ],
          "time": "Línea 55",
          "spans": [
            {
              "index": 54,
              "start": 352,
              "end": 384
            },
            {
              "index": 54,
              "start": 444,
              "end": 467
            },
            {
              "index": 54,
              "start": 524,
              "end": 535
            },
            {
              "index": 54,
              "start": 602,
              "end": 606
            }
          ],
          "observation": "La adjudicación y los participantes identifican el contrato. La referencia oficial precisa el expediente y el importe de adjudicación, que difiere de la cifra que da el portal.",
          "support": "mixta"
        }
      ],
      "f05-redes-pieza-portal": [
        {
          "range": [
            54,
            55
          ],
          "time": "Línea 55",
          "spans": [
            {
              "index": 54,
              "start": 352,
              "end": 384
            },
            {
              "index": 54,
              "start": 444,
              "end": 467
            },
            {
              "index": 54,
              "start": 524,
              "end": 535
            },
            {
              "index": 54,
              "start": 602,
              "end": 606
            }
          ],
          "observation": "La adjudicación y los participantes identifican el contrato. La referencia oficial precisa el expediente y el importe de adjudicación, que difiere de la cifra que da el portal.",
          "support": "mixta"
        }
      ],
      "study-f05-redes-adjudicacion-2021": [
        {
          "range": [
            54,
            55
          ],
          "time": "Línea 55",
          "spans": [
            {
              "index": 54,
              "start": 352,
              "end": 384
            },
            {
              "index": 54,
              "start": 444,
              "end": 467
            },
            {
              "index": 54,
              "start": 524,
              "end": 535
            },
            {
              "index": 54,
              "start": 602,
              "end": 606
            }
          ],
          "observation": "La adjudicación y los participantes identifican el contrato. La referencia oficial precisa el expediente y el importe de adjudicación, que difiere de la cifra que da el portal.",
          "support": "mixta"
        }
      ],
      "f05-redes-ute": [
        {
          "range": [
            54,
            55
          ],
          "time": "Línea 55",
          "spans": [
            {
              "index": 54,
              "start": 475,
              "end": 501
            },
            {
              "index": 54,
              "start": 524,
              "end": 535
            },
            {
              "index": 54,
              "start": 602,
              "end": 606
            }
          ],
          "observation": "La ficha nombra a las dos empresas de la unión adjudicataria. La denominación administrativa se contrasta con el anuncio de formalización.",
          "support": "mixta"
        }
      ],
      "f05-redes-adj-ute": [
        {
          "range": [
            54,
            55
          ],
          "time": "Línea 55",
          "spans": [
            {
              "index": 54,
              "start": 475,
              "end": 501
            },
            {
              "index": 54,
              "start": 524,
              "end": 535
            },
            {
              "index": 54,
              "start": 602,
              "end": 606
            }
          ],
          "observation": "La ficha nombra a las dos empresas de la unión adjudicataria. La denominación administrativa se contrasta con el anuncio de formalización.",
          "support": "mixta"
        }
      ],
      "f05-redes-uco": [
        {
          "range": [
            54,
            55
          ],
          "time": "Línea 55",
          "spans": [
            {
              "index": 54,
              "start": 801,
              "end": 853
            }
          ],
          "observation": "El editor menciona el informe policial y el aspecto de las ofertas que examinaba.",
          "support": "literal"
        }
      ],
      "f05-redes-uco-pieza": [
        {
          "range": [
            54,
            55
          ],
          "time": "Línea 55",
          "spans": [
            {
              "index": 54,
              "start": 801,
              "end": 853
            }
          ],
          "observation": "El editor menciona el informe policial y el aspecto de las ofertas que examinaba.",
          "support": "literal"
        }
      ],
      "f05-cloacas-cuentas": [
        {
          "range": [
            55,
            56
          ],
          "time": "Línea 56",
          "spans": [
            {
              "index": 55,
              "start": 409,
              "end": 428
            },
            {
              "index": 55,
              "start": 443,
              "end": 460
            },
            {
              "index": 55,
              "start": 532,
              "end": 547
            }
          ],
          "observation": "El texto identifica la diligencia bancaria dentro de la pieza económica. La referencia judicial delimita su alcance.",
          "support": "mixta"
        }
      ],
      "f05-cloacas-cuentas-pieza": [
        {
          "range": [
            55,
            56
          ],
          "time": "Línea 56",
          "spans": [
            {
              "index": 55,
              "start": 409,
              "end": 428
            },
            {
              "index": 55,
              "start": 443,
              "end": 460
            },
            {
              "index": 55,
              "start": 532,
              "end": 547
            }
          ],
          "observation": "El texto identifica la diligencia bancaria dentro de la pieza económica. La referencia judicial delimita su alcance.",
          "support": "mixta"
        }
      ],
      "f05-cloacas-pieza-leire": [
        {
          "range": [
            55,
            56
          ],
          "time": "Línea 56",
          "spans": [
            {
              "index": 55,
              "start": 5,
              "end": 19
            },
            {
              "index": 55,
              "start": 273,
              "end": 290
            },
            {
              "index": 55,
              "start": 123,
              "end": 149
            },
            {
              "index": 55,
              "start": 532,
              "end": 547
            }
          ],
          "observation": "La ficha explica la separación de la investigación de pagos y su conexión con el procedimiento anterior.",
          "support": "literal"
        }
      ],
      "f05-cloacas-pieza-portal": [
        {
          "range": [
            55,
            56
          ],
          "time": "Línea 56",
          "spans": [
            {
              "index": 55,
              "start": 5,
              "end": 19
            },
            {
              "index": 55,
              "start": 273,
              "end": 290
            },
            {
              "index": 55,
              "start": 123,
              "end": 149
            },
            {
              "index": 55,
              "start": 532,
              "end": 547
            }
          ],
          "observation": "La ficha explica la separación de la investigación de pagos y su conexión con el procedimiento anterior.",
          "support": "literal"
        }
      ],
      "f05-ceuta-causa": [
        {
          "range": [
            56,
            57
          ],
          "time": "Línea 57",
          "spans": [
            {
              "index": 56,
              "start": 61,
              "end": 97
            },
            {
              "index": 56,
              "start": 107,
              "end": 131
            },
            {
              "index": 56,
              "start": 133,
              "end": 167
            }
          ],
          "observation": "El portal fecha el episodio fronterizo e identifica al órgano instructor. La decisión de asumir la competencia se fecha en la documentación externa.",
          "support": "mixta"
        }
      ],
      "f05-ceuta-portal": [
        {
          "range": [
            56,
            57
          ],
          "time": "Línea 57",
          "spans": [
            {
              "index": 56,
              "start": 61,
              "end": 97
            },
            {
              "index": 56,
              "start": 107,
              "end": 131
            },
            {
              "index": 56,
              "start": 133,
              "end": 167
            }
          ],
          "observation": "El portal fecha el episodio fronterizo e identifica al órgano instructor. La decisión de asumir la competencia se fecha en la documentación externa.",
          "support": "mixta"
        }
      ],
      "study-f05-ceuta-competencia-2026": [
        {
          "range": [
            56,
            57
          ],
          "time": "Línea 57",
          "spans": [
            {
              "index": 56,
              "start": 61,
              "end": 97
            },
            {
              "index": 56,
              "start": 107,
              "end": 131
            },
            {
              "index": 56,
              "start": 133,
              "end": 167
            }
          ],
          "observation": "El portal fecha el episodio fronterizo e identifica al órgano instructor. La decisión de asumir la competencia se fecha en la documentación externa.",
          "support": "mixta"
        }
      ],
      "f05-ceuta-citacion-triano": [
        {
          "range": [
            56,
            57
          ],
          "time": "Línea 57",
          "spans": [
            {
              "index": 56,
              "start": 465,
              "end": 477
            },
            {
              "index": 56,
              "start": 520,
              "end": 558
            },
            {
              "index": 56,
              "start": 560,
              "end": 585
            }
          ],
          "observation": "El texto identifica al exdelegado y su situación procesal según el portal. La citación y su fecha constan en la fuente de contraste.",
          "support": "mixta"
        }
      ],
      "f05-ceuta-tri-causa": [
        {
          "range": [
            56,
            57
          ],
          "time": "Línea 57",
          "spans": [
            {
              "index": 56,
              "start": 465,
              "end": 477
            },
            {
              "index": 56,
              "start": 520,
              "end": 558
            },
            {
              "index": 56,
              "start": 560,
              "end": 585
            }
          ],
          "observation": "El texto identifica al exdelegado y su situación procesal según el portal. La citación y su fecha constan en la fuente de contraste.",
          "support": "mixta"
        }
      ],
      "study-f05-ceuta-citacion-2026": [
        {
          "range": [
            56,
            57
          ],
          "time": "Línea 57",
          "spans": [
            {
              "index": 56,
              "start": 465,
              "end": 477
            },
            {
              "index": 56,
              "start": 520,
              "end": 558
            },
            {
              "index": 56,
              "start": 560,
              "end": 585
            }
          ],
          "observation": "El texto identifica al exdelegado y su situación procesal según el portal. La citación y su fecha constan en la fuente de contraste.",
          "support": "mixta"
        }
      ],
      "f05-leire-correos": [
        {
          "range": [
            57,
            58
          ],
          "time": "Línea 58",
          "spans": [
            {
              "index": 57,
              "start": 5,
              "end": 17
            },
            {
              "index": 57,
              "start": 61,
              "end": 93
            },
            {
              "index": 57,
              "start": 99,
              "end": 126
            }
          ],
          "observation": "El editor separa la investigación de estos pagos e identifica a las dos personas citadas.",
          "support": "literal"
        }
      ],
      "f05-correos-portal": [
        {
          "range": [
            57,
            58
          ],
          "time": "Línea 58",
          "spans": [
            {
              "index": 57,
              "start": 5,
              "end": 17
            },
            {
              "index": 57,
              "start": 61,
              "end": 93
            },
            {
              "index": 57,
              "start": 99,
              "end": 126
            }
          ],
          "observation": "El editor separa la investigación de estos pagos e identifica a las dos personas citadas.",
          "support": "literal"
        }
      ],
      "f05-correos-auto": [
        {
          "range": [
            57,
            58
          ],
          "time": "Línea 58",
          "spans": [
            {
              "index": 57,
              "start": 158,
              "end": 179
            },
            {
              "index": 57,
              "start": 286,
              "end": 324
            },
            {
              "index": 57,
              "start": 587,
              "end": 601
            }
          ],
          "observation": "La ficha describe la apertura de la pieza y la convocatoria a declarar. La fecha del auto y la vía procesal de admisión se documentan aparte.",
          "support": "mixta"
        }
      ],
      "f05-correos-auto-causa": [
        {
          "range": [
            57,
            58
          ],
          "time": "Línea 58",
          "spans": [
            {
              "index": 57,
              "start": 158,
              "end": 179
            },
            {
              "index": 57,
              "start": 286,
              "end": 324
            },
            {
              "index": 57,
              "start": 587,
              "end": 601
            }
          ],
          "observation": "La ficha describe la apertura de la pieza y la convocatoria a declarar. La fecha del auto y la vía procesal de admisión se documentan aparte.",
          "support": "mixta"
        }
      ],
      "study-f05-correos-apertura-2026": [
        {
          "range": [
            57,
            58
          ],
          "time": "Línea 58",
          "spans": [
            {
              "index": 57,
              "start": 158,
              "end": 179
            },
            {
              "index": 57,
              "start": 286,
              "end": 324
            },
            {
              "index": 57,
              "start": 587,
              "end": 601
            }
          ],
          "observation": "La ficha describe la apertura de la pieza y la convocatoria a declarar. La fecha del auto y la vía procesal de admisión se documentan aparte.",
          "support": "mixta"
        }
      ]
    },
    "ideas": [
      {
        "id": "idea-f05-rev-exclusion",
        "title": "Una mención puede delimitar a quién se excluye",
        "statement": "Una persona puede aparecer en la descripción de una pieza precisamente porque el editor aclara que queda fuera de una imputación. Al indexar el nombre debe conservarse el sentido de esa aclaración.",
        "kind": "concepto",
        "domain": "Lectura de expedientes",
        "status": "marco_analitico",
        "origin": "desglose_editorial",
        "source": {
          "sourceId": "F05",
          "title": "Mapa de la corrupción del PSOE",
          "location": "Línea 55",
          "exactQuote": false
        },
        "inquiry": "¿La frase atribuye una condición procesal o descarta expresamente su aplicación a esta persona?",
        "evidence": [
          {
            "sourceId": "F05",
            "anchor": "Línea 55",
            "characterRange": [
              8303,
              9287
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "El portal distingue a la persona que da nombre a la causa matriz de las personas a las que atribuye una imputación en esta pieza."
          }
        ]
      }
    ],
    "links": [
      {
        "id": "r-f05-rev-exclusion",
        "from": "idea-f05-rev-exclusion",
        "to": "idea-0205",
        "kind": "complementa",
        "note": "La ficha de Red.es muestra por qué la situación se identifica por persona y por pieza.",
        "strength": "conceptual",
        "evidence": [
          {
            "sourceId": "F05",
            "anchor": "Línea 55",
            "characterRange": [
              8303,
              9287
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "El portal distingue a la persona que da nombre a la causa matriz de las personas a las que atribuye una imputación en esta pieza."
          }
        ]
      }
    ],
    "decisions": [
      {
        "name": "Pedro Sánchez",
        "id": "on-pedro-sanchez",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "José Luis Rodríguez Zapatero",
        "id": "on-jose-luis-rodriguez-zapatero",
        "disposition": "alta en la fuente",
        "occurrences": 2
      },
      {
        "name": "Begoña Gómez",
        "id": "vf150-begona-gomez",
        "disposition": "alta en la fuente",
        "occurrences": 6
      },
      {
        "name": "Leire Díez",
        "id": "cv26-leire-diez",
        "disposition": "alta en la fuente",
        "occurrences": 5
      },
      {
        "name": "Javier Pérez Dolset",
        "id": "cv26-dolset",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Santos Cerdán",
        "id": "f05-cerdan",
        "disposition": "variante",
        "occurrences": 3
      },
      {
        "name": "Koldo García",
        "id": "f05-koldo-garcia",
        "disposition": "variante",
        "occurrences": 6
      },
      {
        "name": "José Luis Ábalos",
        "id": "f05-abalos",
        "disposition": "variante",
        "occurrences": 4
      },
      {
        "name": "Víctor de Aldama",
        "id": "f05-victor-aldama",
        "disposition": "variante",
        "occurrences": 4
      }
    ],
    "passageAudit": true
  },
  "06": {
    "metadata": {
      "id": "wild-project-253-villarejo-2024",
      "title": "The Wild Project #253 ft Comisario Villarejo",
      "url": "https://www.youtube.com/watch?v=fxvXXVrkRb4",
      "publishedAt": "2024-01-04"
    },
    "nodes": [
      {
        "id": "on-pedro-sanchez",
        "name": "Pedro Sánchez",
        "kind": "Persona",
        "subtitle": "Persona · F06",
        "note": "Sánchez aparece en las opiniones políticas del entrevistado.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "on-felipe-gonzalez",
        "name": "Felipe González",
        "kind": "Persona",
        "subtitle": "Persona · F06",
        "note": "El invitado recuerda contactos de su etapa policial y sindical y menciona a González.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "vf150-pablo-iglesias",
        "name": "Pablo Iglesias",
        "kind": "Persona",
        "subtitle": "Persona · F06",
        "note": "Se menciona a Iglesias al hablar del caso Dina y, más adelante, de Podemos.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "cv26-rajoy",
        "name": "Mariano Rajoy",
        "kind": "Persona",
        "subtitle": "Persona · F06",
        "note": "El interlocutor sitúa una victoria de Rajoy en un año que difiere del registro electoral. Se mantiene la discrepancia.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "cv26-barcenas",
        "name": "Luis Bárcenas",
        "kind": "Persona",
        "subtitle": "Persona · F06",
        "note": "El apellido de Bárcenas aparece al tratar el caso Kitchen.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "cv26-carvajal",
        "name": "Hugo Carvajal",
        "kind": "Persona",
        "subtitle": "Persona · F06",
        "note": "El invitado afirma haber coincidido con Carvajal en prisión. Se registra su testimonio.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "f44-marco-antonio",
        "name": "Marco Antonio",
        "kind": "Persona",
        "subtitle": "Persona · F06",
        "note": "El nombre y la alusión a veinte siglos apuntan al personaje romano. La autoría de la frase atribuida queda por verificar.",
        "claimStatus": "atribucion_sin_verificar",
        "referenceOnly": true
      },
      {
        "id": "sf1821-alberto-pozas",
        "name": "Alberto Pozas",
        "kind": "Persona",
        "subtitle": "Persona · F06",
        "note": "El entrevistado menciona a Pozas cuando explica de quién dice haber recibido información.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "sf1821-javier-lopez-madrid",
        "name": "Javier López Madrid",
        "kind": "Persona",
        "subtitle": "Persona · F06",
        "note": "El nombre aparece en una pregunta que formula una acusación y da paso a una respuesta de rechazo. Se conserva el carácter de pregunta.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "twp312-gurtel",
        "name": "Caso Gürtel",
        "kind": "Acontecimiento",
        "subtitle": "Acontecimiento · F06",
        "note": "El invitado cita el caso para argumentar sobre el uso de información. Sus valoraciones se mantienen atribuidas.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "cv26-kitchen",
        "name": "Operación Kitchen",
        "kind": "Trama",
        "subtitle": "Trama · F06",
        "note": "La entrevista aborda Kitchen en relación con Bárcenas y la utilización de información.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      }
    ],
    "edges": [
      {
        "id": "f06-rev-sanchez",
        "a": "twp253-episodio",
        "b": "on-pedro-sanchez",
        "type": "Mención en el episodio",
        "note": "Sánchez aparece en las opiniones políticas del entrevistado.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f06-rev-iglesias",
        "a": "twp253-episodio",
        "b": "vf150-pablo-iglesias",
        "type": "Mención en el episodio",
        "note": "Se menciona a Iglesias al hablar del caso Dina y, más adelante, de Podemos.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f06-rev-lopez-madrid",
        "a": "twp253-episodio",
        "b": "sf1821-javier-lopez-madrid",
        "type": "Mención en el episodio",
        "note": "El nombre aparece en una pregunta que formula una acusación y da paso a una respuesta de rechazo. Se conserva el carácter de pregunta.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f06-rev-gonzalez",
        "a": "twp253-villarejo",
        "b": "on-felipe-gonzalez",
        "type": "Entrevista relatada por el invitado",
        "note": "Villarejo dice que habló en persona con González al inicio de su etapa de gobierno.",
        "confidence": "documentado",
        "claimStatus": "testimonio"
      },
      {
        "id": "f06-rev-elecciones",
        "a": "cv26-rajoy",
        "b": "twp253-elecciones-2011",
        "type": "Referencia electoral con corrección de fecha",
        "note": "La conversación identifica la victoria por Rajoy y la mayoría. La fecha se toma de la documentación electoral.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f06-rev-barcenas",
        "a": "twp253-villarejo",
        "b": "cv26-barcenas",
        "type": "Coincidencia que describe el entrevistado",
        "note": "El invitado matiza la naturaleza del encuentro al relatar que estaban en el mismo restaurante.",
        "confidence": "documentado",
        "claimStatus": "testimonio"
      },
      {
        "id": "f06-rev-carvajal",
        "a": "twp253-villarejo",
        "b": "cv26-carvajal",
        "type": "Coincidencia en prisión según el entrevistado",
        "note": "Villarejo afirma que coincidió con Carvajal en prisión y que intercambiaron datos. El contenido de ese intercambio queda por contrastar.",
        "confidence": "documentado",
        "claimStatus": "testimonio"
      },
      {
        "id": "f06-rev-marco-antonio",
        "a": "twp253-episodio",
        "b": "f44-marco-antonio",
        "type": "Cita atribuida durante la conversación",
        "note": "El nombre y la distancia temporal explican la identificación. El episodio no aporta una obra ni una referencia que autentique la cita.",
        "confidence": "documentado",
        "claimStatus": "atribucion_sin_verificar"
      },
      {
        "id": "f06-rev-pozas",
        "a": "twp253-villarejo",
        "b": "sf1821-alberto-pozas",
        "type": "Origen de información según el invitado",
        "note": "Villarejo nombra a Pozas como intermediario. El pasaje no demuestra quién obtuvo la información originalmente.",
        "confidence": "documentado",
        "claimStatus": "testimonio"
      },
      {
        "id": "f06-rev-kitchen",
        "a": "twp253-episodio",
        "b": "cv26-kitchen",
        "type": "Caso introducido por el entrevistador",
        "note": "La pregunta comienza con el nombre del caso y la respuesta incluye a Bárcenas.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f06-rev-gurtel",
        "a": "twp253-episodio",
        "b": "twp312-gurtel",
        "type": "Caso comentado en la entrevista",
        "note": "El entrevistado opina sobre la utilización de información y menciona Gürtel.",
        "confidence": "documentado",
        "claimStatus": "opinion_atribuida"
      }
    ],
    "passages": {
      "on-pedro-sanchez": [
        {
          "range": [
            4935,
            4936
          ],
          "time": "03:35:41",
          "spans": [
            {
              "index": 4935,
              "start": 13,
              "end": 26
            }
          ],
          "observation": "La referencia sitúa una campaña de Sánchez en el relato sobre Pozas."
        },
        {
          "range": [
            4936,
            4937
          ],
          "time": "03:35:45",
          "spans": [
            {
              "index": 4936,
              "start": 20,
              "end": 33
            }
          ],
          "observation": "El entrevistado concreta la campaña electoral a la que se refiere."
        },
        {
          "range": [
            6261,
            6262
          ],
          "time": "04:32:11",
          "spans": [
            {
              "index": 6261,
              "start": 22,
              "end": 35
            }
          ],
          "observation": "Sánchez aparece en las opiniones políticas del entrevistado."
        },
        {
          "range": [
            6266,
            6268
          ],
          "time": "04:32:22",
          "spans": [
            {
              "index": 6266,
              "start": 32,
              "end": 37
            },
            {
              "index": 6267,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "Sánchez aparece en las opiniones políticas del entrevistado."
        },
        {
          "range": [
            6353,
            6355
          ],
          "time": "04:36:08",
          "spans": [
            {
              "index": 6353,
              "start": 28,
              "end": 33
            },
            {
              "index": 6354,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "Sánchez aparece en las opiniones políticas del entrevistado."
        },
        {
          "range": [
            6498,
            6499
          ],
          "time": "04:42:44",
          "spans": [
            {
              "index": 6498,
              "start": 17,
              "end": 30
            }
          ],
          "observation": "Sánchez aparece en las opiniones políticas del entrevistado."
        }
      ],
      "on-felipe-gonzalez": [
        {
          "range": [
            957,
            958
          ],
          "time": "00:42:07",
          "spans": [
            {
              "index": 957,
              "start": 25,
              "end": 40
            }
          ],
          "observation": "El invitado recuerda contactos de su etapa policial y sindical y menciona a González."
        },
        {
          "range": [
            1491,
            1493
          ],
          "time": "01:05:45",
          "spans": [
            {
              "index": 1491,
              "start": 26,
              "end": 32
            },
            {
              "index": 1492,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "Habla de grabaciones que dice no haber recuperado. Su contenido queda sin verificar."
        },
        {
          "range": [
            1515,
            1517
          ],
          "time": "01:06:48",
          "spans": [
            {
              "index": 1515,
              "start": 27,
              "end": 33
            },
            {
              "index": 1516,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El invitado recuerda contactos de su etapa policial y sindical y menciona a González."
        }
      ],
      "vf150-pablo-iglesias": [
        {
          "range": [
            4884,
            4885
          ],
          "time": "03:33:27",
          "spans": [
            {
              "index": 4884,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "Se menciona a Iglesias al hablar del caso Dina y, más adelante, de Podemos."
        },
        {
          "range": [
            4899,
            4900
          ],
          "time": "03:34:05",
          "spans": [
            {
              "index": 4899,
              "start": 4,
              "end": 18
            }
          ],
          "observation": "Se menciona a Iglesias al hablar del caso Dina y, más adelante, de Podemos."
        },
        {
          "range": [
            6300,
            6302
          ],
          "time": "04:33:50",
          "spans": [
            {
              "index": 6300,
              "start": 27,
              "end": 32
            },
            {
              "index": 6301,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El presentador solicita una valoración política de Iglesias y de Podemos."
        },
        {
          "range": [
            6360,
            6361
          ],
          "time": "04:36:29",
          "spans": [
            {
              "index": 6360,
              "start": 2,
              "end": 16
            }
          ],
          "observation": "Se menciona a Iglesias al hablar del caso Dina y, más adelante, de Podemos."
        }
      ],
      "cv26-rajoy": [
        {
          "range": [
            2812,
            2813
          ],
          "time": "02:03:44",
          "spans": [
            {
              "index": 2812,
              "start": 13,
              "end": 26
            }
          ],
          "observation": "El interlocutor sitúa una victoria de Rajoy en un año que difiere del registro electoral. Se mantiene la discrepancia."
        }
      ],
      "cv26-barcenas": [
        {
          "range": [
            2334,
            2335
          ],
          "time": "01:42:48",
          "spans": [
            {
              "index": 2334,
              "start": 4,
              "end": 17
            }
          ],
          "observation": "El apellido de Bárcenas aparece al tratar el caso Kitchen."
        },
        {
          "range": [
            2455,
            2456
          ],
          "time": "01:48:14",
          "spans": [
            {
              "index": 2455,
              "start": 12,
              "end": 25
            }
          ],
          "observation": "Al preguntarle si habló con Bárcenas, el invitado matiza que coincidieron en una ocasión."
        }
      ],
      "cv26-carvajal": [
        {
          "range": [
            4975,
            4977
          ],
          "time": "03:37:22",
          "spans": [
            {
              "index": 4975,
              "start": 32,
              "end": 36
            },
            {
              "index": 4976,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El invitado afirma haber coincidido con Carvajal en prisión. Se registra su testimonio."
        }
      ],
      "f44-marco-antonio": [
        {
          "range": [
            6296,
            6297
          ],
          "time": "04:33:38",
          "spans": [
            {
              "index": 6296,
              "start": 3,
              "end": 16
            }
          ],
          "observation": "El nombre y la alusión a veinte siglos apuntan al personaje romano. La autoría de la frase atribuida queda por verificar."
        }
      ],
      "sf1821-alberto-pozas": [
        {
          "range": [
            4933,
            4934
          ],
          "time": "03:35:34",
          "spans": [
            {
              "index": 4933,
              "start": 9,
              "end": 22
            }
          ],
          "observation": "El entrevistado menciona a Pozas cuando explica de quién dice haber recibido información."
        }
      ],
      "sf1821-javier-lopez-madrid": [
        {
          "range": [
            3969,
            3971
          ],
          "time": "02:54:52",
          "spans": [
            {
              "index": 3969,
              "start": 24,
              "end": 36
            },
            {
              "index": 3970,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El nombre aparece en una pregunta que formula una acusación y da paso a una respuesta de rechazo. Se conserva el carácter de pregunta."
        }
      ],
      "f06-rev-sanchez": [
        {
          "range": [
            4935,
            4936
          ],
          "time": "03:35:41",
          "spans": [
            {
              "index": 4935,
              "start": 13,
              "end": 26
            }
          ],
          "observation": "La referencia sitúa una campaña de Sánchez en el relato sobre Pozas."
        },
        {
          "range": [
            4936,
            4937
          ],
          "time": "03:35:45",
          "spans": [
            {
              "index": 4936,
              "start": 20,
              "end": 33
            }
          ],
          "observation": "El entrevistado concreta la campaña electoral a la que se refiere."
        },
        {
          "range": [
            6261,
            6262
          ],
          "time": "04:32:11",
          "spans": [
            {
              "index": 6261,
              "start": 22,
              "end": 35
            }
          ],
          "observation": "Sánchez aparece en las opiniones políticas del entrevistado."
        },
        {
          "range": [
            6266,
            6268
          ],
          "time": "04:32:22",
          "spans": [
            {
              "index": 6266,
              "start": 32,
              "end": 37
            },
            {
              "index": 6267,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "Sánchez aparece en las opiniones políticas del entrevistado."
        },
        {
          "range": [
            6353,
            6355
          ],
          "time": "04:36:08",
          "spans": [
            {
              "index": 6353,
              "start": 28,
              "end": 33
            },
            {
              "index": 6354,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "Sánchez aparece en las opiniones políticas del entrevistado."
        },
        {
          "range": [
            6498,
            6499
          ],
          "time": "04:42:44",
          "spans": [
            {
              "index": 6498,
              "start": 17,
              "end": 30
            }
          ],
          "observation": "Sánchez aparece en las opiniones políticas del entrevistado."
        }
      ],
      "f06-rev-iglesias": [
        {
          "range": [
            4884,
            4885
          ],
          "time": "03:33:27",
          "spans": [
            {
              "index": 4884,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "Se menciona a Iglesias al hablar del caso Dina y, más adelante, de Podemos."
        },
        {
          "range": [
            4899,
            4900
          ],
          "time": "03:34:05",
          "spans": [
            {
              "index": 4899,
              "start": 4,
              "end": 18
            }
          ],
          "observation": "Se menciona a Iglesias al hablar del caso Dina y, más adelante, de Podemos."
        },
        {
          "range": [
            6300,
            6302
          ],
          "time": "04:33:50",
          "spans": [
            {
              "index": 6300,
              "start": 27,
              "end": 32
            },
            {
              "index": 6301,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El presentador solicita una valoración política de Iglesias y de Podemos."
        },
        {
          "range": [
            6360,
            6361
          ],
          "time": "04:36:29",
          "spans": [
            {
              "index": 6360,
              "start": 2,
              "end": 16
            }
          ],
          "observation": "Se menciona a Iglesias al hablar del caso Dina y, más adelante, de Podemos."
        }
      ],
      "f06-rev-lopez-madrid": [
        {
          "range": [
            3969,
            3971
          ],
          "time": "02:54:52",
          "spans": [
            {
              "index": 3969,
              "start": 24,
              "end": 36
            },
            {
              "index": 3970,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El nombre aparece en una pregunta que formula una acusación y da paso a una respuesta de rechazo. Se conserva el carácter de pregunta."
        }
      ],
      "f06-rev-gonzalez": [
        {
          "range": [
            955,
            961
          ],
          "time": "00:41:59",
          "spans": [
            {
              "index": 956,
              "start": 22,
              "end": 32
            },
            {
              "index": 957,
              "start": 10,
              "end": 40
            },
            {
              "index": 959,
              "start": 7,
              "end": 16
            }
          ],
          "observation": "El invitado recuerda la reunión al describir su papel sindical. La fuente aporta su recuerdo."
        }
      ],
      "f06-rev-elecciones": [
        {
          "range": [
            2810,
            2814
          ],
          "time": "02:03:37",
          "spans": [
            {
              "index": 2811,
              "start": 0,
              "end": 4
            },
            {
              "index": 2811,
              "start": 5,
              "end": 25
            },
            {
              "index": 2812,
              "start": 13,
              "end": 26
            }
          ],
          "observation": "El relato desplaza a 2012 la victoria por mayoría absoluta. La referencia electoral de la cronología la sitúa en noviembre de 2011."
        }
      ],
      "study-twp253-elecciones-2011": [
        {
          "range": [
            2810,
            2814
          ],
          "time": "02:03:37",
          "spans": [
            {
              "index": 2811,
              "start": 0,
              "end": 4
            },
            {
              "index": 2811,
              "start": 5,
              "end": 25
            },
            {
              "index": 2812,
              "start": 13,
              "end": 26
            }
          ],
          "observation": "El relato desplaza a 2012 la victoria por mayoría absoluta. La referencia electoral de la cronología la sitúa en noviembre de 2011."
        }
      ],
      "twp253-elecciones-2011": [
        {
          "range": [
            2810,
            2814
          ],
          "time": "02:03:37",
          "spans": [
            {
              "index": 2811,
              "start": 0,
              "end": 4
            },
            {
              "index": 2811,
              "start": 5,
              "end": 25
            },
            {
              "index": 2812,
              "start": 13,
              "end": 26
            }
          ],
          "observation": "El relato desplaza a 2012 la victoria por mayoría absoluta. La referencia electoral de la cronología la sitúa en noviembre de 2011."
        }
      ],
      "twp253-tramo7-1": [
        {
          "range": [
            2810,
            2814
          ],
          "time": "02:03:37",
          "spans": [
            {
              "index": 2811,
              "start": 0,
              "end": 4
            },
            {
              "index": 2811,
              "start": 5,
              "end": 25
            },
            {
              "index": 2812,
              "start": 13,
              "end": 26
            }
          ],
          "observation": "El relato desplaza a 2012 la victoria por mayoría absoluta. La referencia electoral de la cronología la sitúa en noviembre de 2011."
        }
      ],
      "f06-rev-barcenas": [
        {
          "range": [
            2455,
            2462
          ],
          "time": "01:48:14",
          "spans": [
            {
              "index": 2455,
              "start": 12,
              "end": 25
            },
            {
              "index": 2456,
              "start": 7,
              "end": 23
            },
            {
              "index": 2457,
              "start": 0,
              "end": 18
            },
            {
              "index": 2458,
              "start": 27,
              "end": 37
            }
          ],
          "observation": "Ante una pregunta sobre si habían hablado, el invitado describe una coincidencia en un restaurante. Ese relato no permite dar por supuesta una reunión acordada."
        }
      ],
      "f06-rev-carvajal": [
        {
          "range": [
            4975,
            4980
          ],
          "time": "03:37:22",
          "spans": [
            {
              "index": 4975,
              "start": 32,
              "end": 36
            },
            {
              "index": 4976,
              "start": 0,
              "end": 8
            },
            {
              "index": 4976,
              "start": 22,
              "end": 28
            },
            {
              "index": 4978,
              "start": 13,
              "end": 26
            }
          ],
          "observation": "El testimonio identifica el lugar y el tipo de contacto alegado."
        }
      ],
      "f06-rev-marco-antonio": [
        {
          "range": [
            6296,
            6300
          ],
          "time": "04:33:38",
          "spans": [
            {
              "index": 6296,
              "start": 3,
              "end": 16
            },
            {
              "index": 6298,
              "start": 25,
              "end": 34
            }
          ],
          "observation": "Atribución oral a una figura de la Antigüedad. La identificación del personaje no valida la cita."
        }
      ],
      "f06-rev-pozas": [
        {
          "range": [
            4932,
            4941
          ],
          "time": "03:35:32",
          "spans": [
            {
              "index": 4933,
              "start": 9,
              "end": 22
            },
            {
              "index": 4938,
              "start": 12,
              "end": 23
            },
            {
              "index": 4939,
              "start": 11,
              "end": 26
            },
            {
              "index": 4940,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "Se distingue la persona mencionada como transmisor de la información de quien pudo obtenerla."
        }
      ],
      "study-twp253-drive-burgos": [
        {
          "range": [
            278,
            281
          ],
          "time": "00:12:18",
          "spans": [
            {
              "index": 279,
              "start": 0,
              "end": 16
            },
            {
              "index": 279,
              "start": 23,
              "end": 27
            }
          ],
          "observation": "El año y la alusión al proceso permiten resolver el topónimo truncado del subtítulo. La cronología aporta la fecha de inicio."
        }
      ],
      "twp253-drive-burgos": [
        {
          "range": [
            278,
            281
          ],
          "time": "00:12:18",
          "spans": [
            {
              "index": 279,
              "start": 0,
              "end": 16
            },
            {
              "index": 279,
              "start": 23,
              "end": 27
            }
          ],
          "observation": "El año y la alusión al proceso permiten resolver el topónimo truncado del subtítulo. La cronología aporta la fecha de inicio."
        }
      ],
      "twp253-drive-audit-edge-twp253-drive-burgos": [
        {
          "range": [
            278,
            281
          ],
          "time": "00:12:18",
          "spans": [
            {
              "index": 279,
              "start": 0,
              "end": 16
            },
            {
              "index": 279,
              "start": 23,
              "end": 27
            }
          ],
          "observation": "El año y la alusión al proceso permiten resolver el topónimo truncado del subtítulo. La cronología aporta la fecha de inicio."
        }
      ],
      "study-twp253-boe-ingreso-1972": [
        {
          "range": [
            131,
            135
          ],
          "time": "00:05:49",
          "spans": [
            {
              "index": 132,
              "start": 26,
              "end": 33
            },
            {
              "index": 133,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El invitado fecha su incorporación a la Policía. Su inclusión en la lista de aprobados se comprueba en el documento oficial."
        }
      ],
      "twp253-boe-ingreso-1972": [
        {
          "range": [
            131,
            135
          ],
          "time": "00:05:49",
          "spans": [
            {
              "index": 132,
              "start": 26,
              "end": 33
            },
            {
              "index": 133,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El invitado fecha su incorporación a la Policía. Su inclusión en la lista de aprobados se comprueba en el documento oficial."
        }
      ],
      "twp253-tramo1-0": [
        {
          "range": [
            131,
            135
          ],
          "time": "00:05:49",
          "spans": [
            {
              "index": 132,
              "start": 26,
              "end": 33
            },
            {
              "index": 133,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El invitado fecha su incorporación a la Policía. Su inclusión en la lista de aprobados se comprueba en el documento oficial."
        }
      ],
      "twp312-gurtel": [
        {
          "range": [
            2380,
            2381
          ],
          "time": "01:44:55",
          "spans": [
            {
              "index": 2380,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El caso se menciona en la conversación con el nombre sin tilde en el subtítulo."
        },
        {
          "range": [
            2446,
            2447
          ],
          "time": "01:47:53",
          "spans": [
            {
              "index": 2446,
              "start": 26,
              "end": 32
            }
          ],
          "observation": "El caso se menciona en la conversación con el nombre sin tilde en el subtítulo."
        },
        {
          "range": [
            2451,
            2452
          ],
          "time": "01:48:05",
          "spans": [
            {
              "index": 2451,
              "start": 0,
              "end": 6
            },
            {
              "index": 2451,
              "start": 15,
              "end": 21
            }
          ],
          "observation": "El caso se menciona en la conversación con el nombre sin tilde en el subtítulo."
        },
        {
          "range": [
            2479,
            2480
          ],
          "time": "01:49:13",
          "spans": [
            {
              "index": 2479,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El caso se menciona en la conversación con el nombre sin tilde en el subtítulo."
        },
        {
          "range": [
            2516,
            2517
          ],
          "time": "01:51:00",
          "spans": [
            {
              "index": 2516,
              "start": 3,
              "end": 9
            }
          ],
          "observation": "El caso se menciona en la conversación con el nombre sin tilde en el subtítulo."
        }
      ],
      "cv26-kitchen": [
        {
          "range": [
            2326,
            2327
          ],
          "time": "01:42:27",
          "spans": [
            {
              "index": 2326,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "El entrevistador plantea el ejemplo por el nombre de la operación."
        },
        {
          "range": [
            2333,
            2334
          ],
          "time": "01:42:44",
          "spans": [
            {
              "index": 2333,
              "start": 0,
              "end": 7
            },
            {
              "index": 2333,
              "start": 25,
              "end": 32
            }
          ],
          "observation": "El entrevistador plantea el ejemplo por el nombre de la operación."
        }
      ],
      "f06-rev-kitchen": [
        {
          "range": [
            2332,
            2337
          ],
          "time": "01:42:42",
          "spans": [
            {
              "index": 2333,
              "start": 0,
              "end": 7
            },
            {
              "index": 2334,
              "start": 4,
              "end": 17
            },
            {
              "index": 2336,
              "start": 9,
              "end": 24
            }
          ],
          "observation": "Se identifica el asunto que se discute, sin atribuir una actuación a la persona citada."
        }
      ],
      "f06-rev-gurtel": [
        {
          "range": [
            2445,
            2452
          ],
          "time": "01:47:50",
          "spans": [
            {
              "index": 2446,
              "start": 21,
              "end": 32
            },
            {
              "index": 2448,
              "start": 3,
              "end": 31
            },
            {
              "index": 2451,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El invitado interpreta la finalidad de la información. La mención del caso no prueba esa finalidad."
        }
      ],
      "twp253-lo2-1986": [
        {
          "range": [
            115,
            122
          ],
          "time": "00:05:07",
          "spans": [
            {
              "index": 117,
              "start": 6,
              "end": 32
            },
            {
              "index": 120,
              "start": 16,
              "end": 30
            },
            {
              "index": 121,
              "start": 14,
              "end": 40
            }
          ],
          "observation": "Villarejo identifica los dos cuerpos y describe su integración. La disposición transitoria citada precisa la base legal y la fecha.",
          "support": "mixta"
        }
      ],
      "twp253-tramo1-3": [
        {
          "range": [
            115,
            122
          ],
          "time": "00:05:07",
          "spans": [
            {
              "index": 117,
              "start": 6,
              "end": 32
            },
            {
              "index": 120,
              "start": 16,
              "end": 30
            },
            {
              "index": 121,
              "start": 14,
              "end": 40
            }
          ],
          "observation": "Villarejo identifica los dos cuerpos y describe su integración. La disposición transitoria citada precisa la base legal y la fecha.",
          "support": "mixta"
        }
      ],
      "twp253-tramo1-1": [
        {
          "range": [
            223,
            230
          ],
          "time": "00:09:57",
          "spans": [
            {
              "index": 225,
              "start": 12,
              "end": 38
            },
            {
              "index": 226,
              "start": 0,
              "end": 32
            },
            {
              "index": 228,
              "start": 12,
              "end": 26
            }
          ],
          "observation": "El entrevistado se atribuye la secretaría del sindicato y relata su participación en una huelga.",
          "support": "testimonio"
        },
        {
          "range": [
            966,
            975
          ],
          "time": "00:42:31",
          "spans": [
            {
              "index": 966,
              "start": 0,
              "end": 12
            },
            {
              "index": 967,
              "start": 0,
              "end": 18
            },
            {
              "index": 972,
              "start": 8,
              "end": 24
            }
          ],
          "observation": "Al preguntarle por su cargo sindical, explica también el modelo de dirección que intentó organizar.",
          "support": "testimonio"
        }
      ],
      "twp253-drive-bps": [
        {
          "range": [
            265,
            272
          ],
          "time": "00:11:44",
          "spans": [
            {
              "index": 266,
              "start": 28,
              "end": 36
            },
            {
              "index": 267,
              "start": 0,
              "end": 6
            },
            {
              "index": 268,
              "start": 0,
              "end": 31
            },
            {
              "index": 271,
              "start": 0,
              "end": 26
            }
          ],
          "observation": "Distingue la denominación de prensa de la que usaba en el cuerpo y afirma haber pertenecido a esa brigada. La pertenencia por sí sola no acredita una actuación concreta.",
          "support": "testimonio"
        }
      ],
      "twp253-drive-audit-edge-twp253-drive-bps": [
        {
          "range": [
            265,
            272
          ],
          "time": "00:11:44",
          "spans": [
            {
              "index": 266,
              "start": 28,
              "end": 36
            },
            {
              "index": 267,
              "start": 0,
              "end": 6
            },
            {
              "index": 268,
              "start": 0,
              "end": 31
            },
            {
              "index": 271,
              "start": 0,
              "end": 26
            }
          ],
          "observation": "Distingue la denominación de prensa de la que usaba en el cuerpo y afirma haber pertenecido a esa brigada. La pertenencia por sí sola no acredita una actuación concreta.",
          "support": "testimonio"
        }
      ],
      "twp253-drive-audit-edge-twp253-drive-conesa": [
        {
          "range": [
            270,
            274
          ],
          "time": "00:11:56",
          "spans": [
            {
              "index": 271,
              "start": 0,
              "end": 26
            },
            {
              "index": 272,
              "start": 21,
              "end": 40
            },
            {
              "index": 273,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "Villarejo explica su paso por la brigada y divide el nombre del compañero entre dos subtítulos. Afirma que trabajaron juntos.",
          "support": "testimonio"
        }
      ],
      "twp253-tramo2-0": [
        {
          "range": [
            530,
            536
          ],
          "time": "00:23:25",
          "spans": [
            {
              "index": 530,
              "start": 18,
              "end": 28
            },
            {
              "index": 532,
              "start": 20,
              "end": 39
            },
            {
              "index": 533,
              "start": 0,
              "end": 14
            },
            {
              "index": 534,
              "start": 30,
              "end": 37
            }
          ],
          "observation": "El nombre se transcribe de forma aproximada en un relato de viaje. La identificación se contrasta con la documentación de extradición, que no da fe del viaje.",
          "support": "mixta"
        }
      ],
      "twp253-rtve-1981": [
        {
          "range": [
            975,
            982
          ],
          "time": "00:42:55",
          "spans": [
            {
              "index": 979,
              "start": 0,
              "end": 12
            },
            {
              "index": 980,
              "start": 8,
              "end": 18
            },
            {
              "index": 981,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El invitado recuerda el programa, la presentadora y la entrevista. La ficha de RTVE aporta la fecha y precisa en qué calidad intervino.",
          "support": "mixta"
        }
      ],
      "twp253-tramo3-0": [
        {
          "range": [
            975,
            982
          ],
          "time": "00:42:55",
          "spans": [
            {
              "index": 979,
              "start": 0,
              "end": 12
            },
            {
              "index": 980,
              "start": 8,
              "end": 18
            },
            {
              "index": 981,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El invitado recuerda el programa, la presentadora y la entrevista. La ficha de RTVE aporta la fecha y precisa en qué calidad intervino.",
          "support": "mixta"
        }
      ],
      "study-twp253-rtve-1981": [
        {
          "range": [
            975,
            982
          ],
          "time": "00:42:55",
          "spans": [
            {
              "index": 979,
              "start": 0,
              "end": 12
            },
            {
              "index": 980,
              "start": 8,
              "end": 18
            },
            {
              "index": 981,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El invitado recuerda el programa, la presentadora y la entrevista. La ficha de RTVE aporta la fecha y precisa en qué calidad intervino.",
          "support": "mixta"
        }
      ],
      "twp253-excedencia": [
        {
          "range": [
            990,
            997
          ],
          "time": "00:43:37",
          "spans": [
            {
              "index": 992,
              "start": 7,
              "end": 24
            },
            {
              "index": 994,
              "start": 0,
              "end": 21
            },
            {
              "index": 995,
              "start": 0,
              "end": 19
            }
          ],
          "observation": "El invitado sitúa el trabajo en seguros durante la excedencia. La fecha de inicio se contrasta con la prensa.",
          "support": "testimonio"
        },
        {
          "range": [
            1511,
            1526
          ],
          "time": "01:06:39",
          "spans": [
            {
              "index": 1512,
              "start": 0,
              "end": 18
            },
            {
              "index": 1514,
              "start": 0,
              "end": 10
            },
            {
              "index": 1523,
              "start": 0,
              "end": 33
            },
            {
              "index": 1525,
              "start": 0,
              "end": 16
            }
          ],
          "observation": "La pregunta identifica la situación administrativa. En su respuesta Villarejo describe para quién dice que trabajaba durante esa etapa.",
          "support": "testimonio"
        }
      ],
      "twp253-tramo1-2": [
        {
          "range": [
            990,
            997
          ],
          "time": "00:43:37",
          "spans": [
            {
              "index": 992,
              "start": 7,
              "end": 24
            },
            {
              "index": 994,
              "start": 0,
              "end": 21
            },
            {
              "index": 995,
              "start": 0,
              "end": 19
            }
          ],
          "observation": "El invitado sitúa el trabajo en seguros durante la excedencia. La fecha de inicio se contrasta con la prensa.",
          "support": "testimonio"
        },
        {
          "range": [
            1511,
            1526
          ],
          "time": "01:06:39",
          "spans": [
            {
              "index": 1512,
              "start": 0,
              "end": 18
            },
            {
              "index": 1514,
              "start": 0,
              "end": 10
            },
            {
              "index": 1523,
              "start": 0,
              "end": 33
            },
            {
              "index": 1525,
              "start": 0,
              "end": 16
            }
          ],
          "observation": "La pregunta identifica la situación administrativa. En su respuesta Villarejo describe para quién dice que trabajaba durante esa etapa.",
          "support": "testimonio"
        }
      ],
      "twp253-grabaciones": [
        {
          "range": [
            1464,
            1476
          ],
          "time": "01:04:35",
          "spans": [
            {
              "index": 1470,
              "start": 9,
              "end": 36
            },
            {
              "index": 1472,
              "start": 23,
              "end": 34
            },
            {
              "index": 1474,
              "start": 20,
              "end": 38
            }
          ],
          "observation": "Villarejo relata cómo habría obtenido información de archivos y cómo se discutió el acceso a un correo. Es su versión sobre la procedencia.",
          "support": "testimonio"
        },
        {
          "range": [
            1477,
            1487
          ],
          "time": "01:05:05",
          "spans": [
            {
              "index": 1479,
              "start": 31,
              "end": 34
            },
            {
              "index": 1480,
              "start": 0,
              "end": 6
            },
            {
              "index": 1481,
              "start": 35,
              "end": 38
            },
            {
              "index": 1482,
              "start": 7,
              "end": 28
            },
            {
              "index": 1484,
              "start": 23,
              "end": 37
            },
            {
              "index": 1486,
              "start": 19,
              "end": 29
            }
          ],
          "observation": "Atribuye la grabación a terceros y explica que pide copias para comprobar la autenticidad.",
          "support": "testimonio"
        },
        {
          "range": [
            6652,
            6656
          ],
          "time": "04:49:15",
          "spans": [
            {
              "index": 6653,
              "start": 0,
              "end": 32
            },
            {
              "index": 6654,
              "start": 11,
              "end": 17
            },
            {
              "index": 6655,
              "start": 0,
              "end": 11
            }
          ],
          "observation": "El invitado atribuye al CNI la posesión de las grabaciones y explica dónde dice haberlas guardado. El pasaje por sí solo no establece la cadena de custodia.",
          "support": "testimonio"
        },
        {
          "range": [
            6773,
            6784
          ],
          "time": "04:54:19",
          "spans": [
            {
              "index": 6775,
              "start": 11,
              "end": 29
            },
            {
              "index": 6776,
              "start": 20,
              "end": 33
            },
            {
              "index": 6777,
              "start": 0,
              "end": 8
            },
            {
              "index": 6779,
              "start": 21,
              "end": 35
            },
            {
              "index": 6781,
              "start": 7,
              "end": 18
            }
          ],
          "observation": "Al final del episodio distingue las grabaciones que dice haber hecho de las que atribuye a una activación remota.",
          "support": "testimonio"
        }
      ],
      "twp253-edge-materials": [
        {
          "range": [
            1464,
            1476
          ],
          "time": "01:04:35",
          "spans": [
            {
              "index": 1470,
              "start": 9,
              "end": 36
            },
            {
              "index": 1472,
              "start": 23,
              "end": 34
            },
            {
              "index": 1474,
              "start": 20,
              "end": 38
            }
          ],
          "observation": "Villarejo relata cómo habría obtenido información de archivos y cómo se discutió el acceso a un correo. Es su versión sobre la procedencia.",
          "support": "testimonio"
        },
        {
          "range": [
            1477,
            1487
          ],
          "time": "01:05:05",
          "spans": [
            {
              "index": 1479,
              "start": 31,
              "end": 34
            },
            {
              "index": 1480,
              "start": 0,
              "end": 6
            },
            {
              "index": 1481,
              "start": 35,
              "end": 38
            },
            {
              "index": 1482,
              "start": 7,
              "end": 28
            },
            {
              "index": 1484,
              "start": 23,
              "end": 37
            },
            {
              "index": 1486,
              "start": 19,
              "end": 29
            }
          ],
          "observation": "Atribuye la grabación a terceros y explica que pide copias para comprobar la autenticidad.",
          "support": "testimonio"
        },
        {
          "range": [
            6652,
            6656
          ],
          "time": "04:49:15",
          "spans": [
            {
              "index": 6653,
              "start": 0,
              "end": 32
            },
            {
              "index": 6654,
              "start": 11,
              "end": 17
            },
            {
              "index": 6655,
              "start": 0,
              "end": 11
            }
          ],
          "observation": "El invitado atribuye al CNI la posesión de las grabaciones y explica dónde dice haberlas guardado. El pasaje por sí solo no establece la cadena de custodia.",
          "support": "testimonio"
        },
        {
          "range": [
            6773,
            6784
          ],
          "time": "04:54:19",
          "spans": [
            {
              "index": 6775,
              "start": 11,
              "end": 29
            },
            {
              "index": 6776,
              "start": 20,
              "end": 33
            },
            {
              "index": 6777,
              "start": 0,
              "end": 8
            },
            {
              "index": 6779,
              "start": 21,
              "end": 35
            },
            {
              "index": 6781,
              "start": 7,
              "end": 18
            }
          ],
          "observation": "Al final del episodio distingue las grabaciones que dice haber hecho de las que atribuye a una activación remota.",
          "support": "testimonio"
        }
      ],
      "twp253-edge-intel-materials": [
        {
          "range": [
            6652,
            6656
          ],
          "time": "04:49:15",
          "spans": [
            {
              "index": 6653,
              "start": 0,
              "end": 32
            },
            {
              "index": 6654,
              "start": 11,
              "end": 17
            },
            {
              "index": 6655,
              "start": 0,
              "end": 11
            }
          ],
          "observation": "El invitado atribuye al CNI la posesión de las grabaciones y explica dónde dice haberlas guardado. El pasaje por sí solo no establece la cadena de custodia.",
          "support": "testimonio"
        }
      ],
      "twp253-tramo4-3": [
        {
          "range": [
            1725,
            1731
          ],
          "time": "01:15:52",
          "spans": [
            {
              "index": 1726,
              "start": 24,
              "end": 35
            },
            {
              "index": 1728,
              "start": 9,
              "end": 28
            },
            {
              "index": 1729,
              "start": 22,
              "end": 32
            },
            {
              "index": 1730,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "Villarejo asocia la financiación de la Contra con el narcotráfico. El informe externo examina una controversia más delimitada y permite acotar esa afirmación.",
          "support": "mixta"
        }
      ],
      "twp253-tramo4-4": [
        {
          "range": [
            1733,
            1742
          ],
          "time": "01:16:10",
          "spans": [
            {
              "index": 1734,
              "start": 11,
              "end": 17
            },
            {
              "index": 1736,
              "start": 12,
              "end": 32
            },
            {
              "index": 1737,
              "start": 0,
              "end": 20
            }
          ],
          "observation": "El invitado alude al tráfico de armas en México. El nombre de la operación procede del contraste documental. El pasaje no identifica el expediente ni demuestra el motivo que atribuye.",
          "support": "mixta"
        }
      ],
      "twp253-tramo5-0": [
        {
          "range": [
            1819,
            1827
          ],
          "time": "01:19:52",
          "spans": [
            {
              "index": 1820,
              "start": 0,
              "end": 8
            },
            {
              "index": 1822,
              "start": 3,
              "end": 19
            },
            {
              "index": 1822,
              "start": 25,
              "end": 35
            },
            {
              "index": 1823,
              "start": 0,
              "end": 5
            },
            {
              "index": 1825,
              "start": 14,
              "end": 22
            }
          ],
          "observation": "El ejemplo contrapone la idea de blanqueo del invitado con el manejo de efectivo. La ley citada sirve para valorar esa interpretación.",
          "support": "mixta"
        }
      ],
      "twp253-casteleiro-2022": [
        {
          "range": [
            2069,
            2076
          ],
          "time": "01:30:50",
          "spans": [
            {
              "index": 2071,
              "start": 0,
              "end": 16
            },
            {
              "index": 2073,
              "start": 9,
              "end": 18
            }
          ],
          "observation": "El cargo y el nombre de pila aparecen en tramos distintos de la transcripción. El decreto permite completar la identidad y acreditar el nombramiento. Las demás alusiones son del entrevistado.",
          "support": "mixta"
        }
      ],
      "twp253-tramo5-2": [
        {
          "range": [
            2069,
            2076
          ],
          "time": "01:30:50",
          "spans": [
            {
              "index": 2071,
              "start": 0,
              "end": 16
            },
            {
              "index": 2073,
              "start": 9,
              "end": 18
            }
          ],
          "observation": "El cargo y el nombre de pila aparecen en tramos distintos de la transcripción. El decreto permite completar la identidad y acreditar el nombramiento. Las demás alusiones son del entrevistado.",
          "support": "mixta"
        }
      ],
      "twp253-secretos-1968": [
        {
          "range": [
            2096,
            2109
          ],
          "time": "01:32:00",
          "spans": [
            {
              "index": 2098,
              "start": 17,
              "end": 31
            },
            {
              "index": 2099,
              "start": 16,
              "end": 32
            },
            {
              "index": 2101,
              "start": 21,
              "end": 25
            },
            {
              "index": 2105,
              "start": 15,
              "end": 25
            },
            {
              "index": 2108,
              "start": 0,
              "end": 15
            }
          ],
          "observation": "El invitado asocia una norma de 1968 con la clasificación y la fiscalización de operaciones. El texto legal delimita su alcance.",
          "support": "mixta"
        }
      ],
      "twp253-tramo5-1": [
        {
          "range": [
            2096,
            2109
          ],
          "time": "01:32:00",
          "spans": [
            {
              "index": 2098,
              "start": 17,
              "end": 31
            },
            {
              "index": 2099,
              "start": 16,
              "end": 32
            },
            {
              "index": 2101,
              "start": 21,
              "end": 25
            },
            {
              "index": 2105,
              "start": 15,
              "end": 25
            },
            {
              "index": 2108,
              "start": 0,
              "end": 15
            }
          ],
          "observation": "El invitado asocia una norma de 1968 con la clasificación y la fiscalización de operaciones. El texto legal delimita su alcance.",
          "support": "mixta"
        }
      ],
      "twp253-doctrina-botin": [
        {
          "range": [
            2257,
            2264
          ],
          "time": "01:39:25",
          "spans": [
            {
              "index": 2258,
              "start": 0,
              "end": 14
            },
            {
              "index": 2260,
              "start": 11,
              "end": 37
            },
            {
              "index": 2261,
              "start": 10,
              "end": 30
            }
          ],
          "observation": "El entrevistado nombra la doctrina e interpreta el papel de la acusación. La sentencia permite contrastar los requisitos procesales precisos.",
          "support": "mixta"
        }
      ],
      "twp253-tramo5-3": [
        {
          "range": [
            2257,
            2264
          ],
          "time": "01:39:25",
          "spans": [
            {
              "index": 2258,
              "start": 0,
              "end": 14
            },
            {
              "index": 2260,
              "start": 11,
              "end": 37
            },
            {
              "index": 2261,
              "start": 10,
              "end": 30
            }
          ],
          "observation": "El entrevistado nombra la doctrina e interpreta el papel de la acusación. La sentencia permite contrastar los requisitos procesales precisos.",
          "support": "mixta"
        }
      ],
      "twp253-tramo2-3": [
        {
          "range": [
            666,
            672
          ],
          "time": "00:29:37",
          "spans": [
            {
              "index": 667,
              "start": 4,
              "end": 30
            },
            {
              "index": 668,
              "start": 5,
              "end": 23
            },
            {
              "index": 669,
              "start": 9,
              "end": 29
            }
          ],
          "observation": "Villarejo explica qué función atribuye a sus empresas y cómo dice haber utilizado los beneficios. La identificación del grupo investigado en Tándem se documenta por separado.",
          "support": "mixta"
        }
      ],
      "twp253-tramo3-1": [
        {
          "range": [
            1042,
            1056
          ],
          "time": "00:45:54",
          "spans": [
            {
              "index": 1045,
              "start": 35,
              "end": 39
            },
            {
              "index": 1046,
              "start": 0,
              "end": 3
            },
            {
              "index": 1049,
              "start": 11,
              "end": 24
            },
            {
              "index": 1052,
              "start": 7,
              "end": 24
            }
          ],
          "observation": "La respuesta expresa una opinión sobre los GAL. La sentencia de Marey se aporta como contraste judicial de ese contexto y se refiere a hechos y personas concretas.",
          "support": "mixta"
        }
      ],
      "twp253-tramo3-2": [
        {
          "range": [
            1360,
            1368
          ],
          "time": "00:59:57",
          "spans": [
            {
              "index": 1360,
              "start": 27,
              "end": 37
            },
            {
              "index": 1361,
              "start": 0,
              "end": 23
            },
            {
              "index": 1364,
              "start": 8,
              "end": 28
            },
            {
              "index": 1364,
              "start": 36,
              "end": 38
            },
            {
              "index": 1365,
              "start": 0,
              "end": 10
            },
            {
              "index": 1367,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "El entrevistado presenta su atribución como una convicción. La nota diplomática de contraste documenta la reacción al atentado y no demuestra esa tesis.",
          "support": "mixta"
        },
        {
          "range": [
            1373,
            1380
          ],
          "time": "01:00:28",
          "spans": [
            {
              "index": 1375,
              "start": 0,
              "end": 27
            },
            {
              "index": 1375,
              "start": 28,
              "end": 36
            }
          ],
          "observation": "Se delimita el indicio que aduce sobre la agenda de Kissinger. El memorando enlazado trata las consecuencias del atentado.",
          "support": "mixta"
        }
      ],
      "twp253-cia-1947": [
        {
          "range": [
            1390,
            1395
          ],
          "time": "01:01:16",
          "spans": [
            {
              "index": 1391,
              "start": 14,
              "end": 31
            },
            {
              "index": 1393,
              "start": 14,
              "end": 39
            },
            {
              "index": 1394,
              "start": 0,
              "end": 3
            }
          ],
          "observation": "El invitado describe el paso de un servicio anterior a la CIA. Su identificación como OSS y el instrumento legal de creación proceden de la historia institucional.",
          "support": "mixta"
        }
      ],
      "twp253-tramo4-0": [
        {
          "range": [
            1390,
            1395
          ],
          "time": "01:01:16",
          "spans": [
            {
              "index": 1391,
              "start": 14,
              "end": 31
            },
            {
              "index": 1393,
              "start": 14,
              "end": 39
            },
            {
              "index": 1394,
              "start": 0,
              "end": 3
            }
          ],
          "observation": "El invitado describe el paso de un servicio anterior a la CIA. Su identificación como OSS y el instrumento legal de creación proceden de la historia institucional.",
          "support": "mixta"
        }
      ],
      "twp253-tramo4-1": [
        {
          "range": [
            1651,
            1666
          ],
          "time": "01:12:43",
          "spans": [
            {
              "index": 1653,
              "start": 0,
              "end": 18
            },
            {
              "index": 1659,
              "start": 28,
              "end": 40
            },
            {
              "index": 1660,
              "start": 30,
              "end": 37
            },
            {
              "index": 1661,
              "start": 0,
              "end": 17
            },
            {
              "index": 1662,
              "start": 27,
              "end": 37
            }
          ],
          "observation": "La clasificación del personal y los porcentajes son estimaciones del entrevistado. La ley citada sirve para contrastar las funciones de la institución.",
          "support": "mixta"
        }
      ],
      "twp253-cni-filtraciones-2023": [
        {
          "range": [
            1689,
            1696
          ],
          "time": "01:14:23",
          "spans": [
            {
              "index": 1690,
              "start": 0,
              "end": 24
            },
            {
              "index": 1691,
              "start": 21,
              "end": 31
            },
            {
              "index": 1692,
              "start": 10,
              "end": 32
            }
          ],
          "observation": "El invitado alude a una noticia sobre dos personas en una conversación sobre inteligencia. La fuente externa identifica la investigación y su fecha. Esa noticia no acredita la generalización anterior.",
          "support": "mixta"
        }
      ],
      "twp253-tramo4-2": [
        {
          "range": [
            1689,
            1696
          ],
          "time": "01:14:23",
          "spans": [
            {
              "index": 1690,
              "start": 0,
              "end": 24
            },
            {
              "index": 1691,
              "start": 21,
              "end": 31
            },
            {
              "index": 1692,
              "start": 10,
              "end": 32
            }
          ],
          "observation": "El invitado alude a una noticia sobre dos personas en una conversación sobre inteligencia. La fuente externa identifica la investigación y su fecha. Esa noticia no acredita la generalización anterior.",
          "support": "mixta"
        }
      ],
      "study-twp253-cni-filtraciones-2023": [
        {
          "range": [
            1689,
            1696
          ],
          "time": "01:14:23",
          "spans": [
            {
              "index": 1690,
              "start": 0,
              "end": 24
            },
            {
              "index": 1691,
              "start": 21,
              "end": 31
            },
            {
              "index": 1692,
              "start": 10,
              "end": 32
            }
          ],
          "observation": "El invitado alude a una noticia sobre dos personas en una conversación sobre inteligencia. La fuente externa identifica la investigación y su fecha. Esa noticia no acredita la generalización anterior.",
          "support": "mixta"
        }
      ],
      "twp253-kitchen-declaracion-villarejo-2021": [
        {
          "range": [
            2564,
            2572
          ],
          "time": "01:52:57",
          "spans": [
            {
              "index": 2566,
              "start": 3,
              "end": 30
            },
            {
              "index": 2567,
              "start": 24,
              "end": 40
            },
            {
              "index": 2568,
              "start": 0,
              "end": 8
            },
            {
              "index": 2569,
              "start": 4,
              "end": 14
            }
          ],
          "observation": "Villarejo relata lo que afirma haber declarado y atribuye a Rajoy un contacto por mensajes. La identificación de la comparecencia sobre Kitchen y la versión discrepante proceden de los diarios de sesiones.",
          "support": "mixta"
        }
      ],
      "twp253-tramo6-0": [
        {
          "range": [
            2564,
            2572
          ],
          "time": "01:52:57",
          "spans": [
            {
              "index": 2566,
              "start": 3,
              "end": 30
            },
            {
              "index": 2567,
              "start": 24,
              "end": 40
            },
            {
              "index": 2568,
              "start": 0,
              "end": 8
            },
            {
              "index": 2569,
              "start": 4,
              "end": 14
            }
          ],
          "observation": "Villarejo relata lo que afirma haber declarado y atribuye a Rajoy un contacto por mensajes. La identificación de la comparecencia sobre Kitchen y la versión discrepante proceden de los diarios de sesiones.",
          "support": "mixta"
        }
      ],
      "twp253-tramo6-1": [
        {
          "range": [
            2564,
            2572
          ],
          "time": "01:52:57",
          "spans": [
            {
              "index": 2566,
              "start": 3,
              "end": 30
            },
            {
              "index": 2567,
              "start": 24,
              "end": 40
            },
            {
              "index": 2568,
              "start": 0,
              "end": 8
            },
            {
              "index": 2569,
              "start": 4,
              "end": 14
            }
          ],
          "observation": "Villarejo relata lo que afirma haber declarado y atribuye a Rajoy un contacto por mensajes. La identificación de la comparecencia sobre Kitchen y la versión discrepante proceden de los diarios de sesiones.",
          "support": "mixta"
        }
      ],
      "study-twp253-kitchen-declaracion-villarejo-2021": [
        {
          "range": [
            2564,
            2572
          ],
          "time": "01:52:57",
          "spans": [
            {
              "index": 2566,
              "start": 3,
              "end": 30
            },
            {
              "index": 2567,
              "start": 24,
              "end": 40
            },
            {
              "index": 2568,
              "start": 0,
              "end": 8
            },
            {
              "index": 2569,
              "start": 4,
              "end": 14
            }
          ],
          "observation": "Villarejo relata lo que afirma haber declarado y atribuye a Rajoy un contacto por mensajes. La identificación de la comparecencia sobre Kitchen y la versión discrepante proceden de los diarios de sesiones.",
          "support": "mixta"
        }
      ],
      "twp253-tramo6-2": [
        {
          "range": [
            2446,
            2455
          ],
          "time": "01:47:53",
          "spans": [
            {
              "index": 2446,
              "start": 21,
              "end": 32
            },
            {
              "index": 2452,
              "start": 13,
              "end": 40
            },
            {
              "index": 2453,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "El entrevistado interpreta el uso de la información en Gürtel. El contraste documental trata la recuperación de fondos, cuyo importe y fecha no aparecen en este fragmento.",
          "support": "mixta"
        }
      ],
      "twp253-nicolas-absolucion-firme-2023": [
        {
          "range": [
            2719,
            2727
          ],
          "time": "01:59:39",
          "spans": [
            {
              "index": 2719,
              "start": 30,
              "end": 39
            },
            {
              "index": 2720,
              "start": 0,
              "end": 16
            },
            {
              "index": 2721,
              "start": 4,
              "end": 7
            },
            {
              "index": 2721,
              "start": 19,
              "end": 35
            },
            {
              "index": 2723,
              "start": 33,
              "end": 40
            },
            {
              "index": 2724,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "El relato localiza la investigación sobre el origen de una grabación. La referencia de contraste precisa el alcance de su desenlace.",
          "support": "mixta"
        },
        {
          "range": [
            2780,
            2787
          ],
          "time": "02:02:14",
          "spans": [
            {
              "index": 2781,
              "start": 0,
              "end": 10
            },
            {
              "index": 2782,
              "start": 20,
              "end": 26
            },
            {
              "index": 2783,
              "start": 9,
              "end": 24
            },
            {
              "index": 2783,
              "start": 27,
              "end": 39
            }
          ],
          "observation": "El invitado relata la absolución al terminar su explicación sobre la llamada. La firmeza y la fecha se acreditan en la noticia citada.",
          "support": "mixta"
        },
        {
          "range": [
            4181,
            4186
          ],
          "time": "03:03:33",
          "spans": [
            {
              "index": 4183,
              "start": 12,
              "end": 27
            },
            {
              "index": 4184,
              "start": 16,
              "end": 37
            }
          ],
          "observation": "En una segunda mención reúne el nombre del asunto y el sentido del fallo. La noticia externa precisa su firmeza.",
          "support": "mixta"
        }
      ],
      "twp253-tramo6-3": [
        {
          "range": [
            2719,
            2727
          ],
          "time": "01:59:39",
          "spans": [
            {
              "index": 2719,
              "start": 30,
              "end": 39
            },
            {
              "index": 2720,
              "start": 0,
              "end": 16
            },
            {
              "index": 2721,
              "start": 4,
              "end": 7
            },
            {
              "index": 2721,
              "start": 19,
              "end": 35
            },
            {
              "index": 2723,
              "start": 33,
              "end": 40
            },
            {
              "index": 2724,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "El relato localiza la investigación sobre el origen de una grabación. La referencia de contraste precisa el alcance de su desenlace.",
          "support": "mixta"
        },
        {
          "range": [
            2780,
            2787
          ],
          "time": "02:02:14",
          "spans": [
            {
              "index": 2781,
              "start": 0,
              "end": 10
            },
            {
              "index": 2782,
              "start": 20,
              "end": 26
            },
            {
              "index": 2783,
              "start": 9,
              "end": 24
            },
            {
              "index": 2783,
              "start": 27,
              "end": 39
            }
          ],
          "observation": "El invitado relata la absolución al terminar su explicación sobre la llamada. La firmeza y la fecha se acreditan en la noticia citada.",
          "support": "mixta"
        },
        {
          "range": [
            4181,
            4186
          ],
          "time": "03:03:33",
          "spans": [
            {
              "index": 4183,
              "start": 12,
              "end": 27
            },
            {
              "index": 4184,
              "start": 16,
              "end": 37
            }
          ],
          "observation": "En una segunda mención reúne el nombre del asunto y el sentido del fallo. La noticia externa precisa su firmeza.",
          "support": "mixta"
        }
      ],
      "study-twp253-nicolas-absolucion-firme-2023": [
        {
          "range": [
            2780,
            2787
          ],
          "time": "02:02:14",
          "spans": [
            {
              "index": 2781,
              "start": 0,
              "end": 10
            },
            {
              "index": 2782,
              "start": 20,
              "end": 26
            },
            {
              "index": 2783,
              "start": 9,
              "end": 24
            },
            {
              "index": 2783,
              "start": 27,
              "end": 39
            }
          ],
          "observation": "El invitado relata la absolución al terminar su explicación sobre la llamada. La firmeza y la fecha se acreditan en la noticia citada.",
          "support": "mixta"
        }
      ],
      "twp253-edge-pujol-topic": [
        {
          "range": [
            2791,
            2800
          ],
          "time": "02:02:46",
          "spans": [
            {
              "index": 2791,
              "start": 23,
              "end": 32
            },
            {
              "index": 2792,
              "start": 0,
              "end": 8
            },
            {
              "index": 2796,
              "start": 19,
              "end": 33
            },
            {
              "index": 2798,
              "start": 3,
              "end": 16
            }
          ],
          "observation": "La pregunta identifica la operación y la hipótesis que se plantea al invitado. La respuesta posterior concreta la referencia a la familia.",
          "support": "contexto"
        },
        {
          "range": [
            2802,
            2808
          ],
          "time": "02:03:16",
          "spans": [
            {
              "index": 2804,
              "start": 21,
              "end": 29
            },
            {
              "index": 2805,
              "start": 0,
              "end": 12
            },
            {
              "index": 2805,
              "start": 26,
              "end": 38
            },
            {
              "index": 2806,
              "start": 0,
              "end": 10
            },
            {
              "index": 2806,
              "start": 18,
              "end": 37
            }
          ],
          "observation": "Villarejo enmarca el asunto en sus supuestas notas sobre la familia. Esta referencia es colectiva.",
          "support": "testimonio"
        },
        {
          "range": [
            2892,
            2900
          ],
          "time": "02:07:19",
          "spans": [
            {
              "index": 2892,
              "start": 9,
              "end": 17
            },
            {
              "index": 2895,
              "start": 3,
              "end": 14
            },
            {
              "index": 2894,
              "start": 30,
              "end": 40
            },
            {
              "index": 2898,
              "start": 17,
              "end": 39
            }
          ],
          "observation": "La alusión al mayor de la familia se interpreta en el contexto de la conversación política y la documentación sobre Jordi Pujol. El encuentro y las intenciones atribuidas son la versión del invitado.",
          "support": "mixta"
        }
      ],
      "twp253-jordi-pujol": [
        {
          "range": [
            2892,
            2900
          ],
          "time": "02:07:19",
          "spans": [
            {
              "index": 2892,
              "start": 9,
              "end": 17
            },
            {
              "index": 2895,
              "start": 3,
              "end": 14
            },
            {
              "index": 2894,
              "start": 30,
              "end": 40
            },
            {
              "index": 2898,
              "start": 17,
              "end": 39
            }
          ],
          "observation": "La alusión al mayor de la familia se interpreta en el contexto de la conversación política y la documentación sobre Jordi Pujol. El encuentro y las intenciones atribuidas son la versión del invitado.",
          "support": "mixta"
        }
      ],
      "twp253-tramo7-2": [
        {
          "range": [
            2844,
            2858
          ],
          "time": "02:05:07",
          "spans": [
            {
              "index": 2845,
              "start": 0,
              "end": 14
            },
            {
              "index": 2846,
              "start": 6,
              "end": 14
            },
            {
              "index": 2852,
              "start": 10,
              "end": 23
            },
            {
              "index": 2856,
              "start": 14,
              "end": 29
            }
          ],
          "observation": "El invitado evoca el caso Banca Catalana y la respuesta política. La identificación de Jordi Pujol y la decisión judicial proceden de la hemeroteca.",
          "support": "mixta"
        }
      ],
      "twp253-elecciones-catalunya-2012": [
        {
          "range": [
            2900,
            2911
          ],
          "time": "02:07:41",
          "spans": [
            {
              "index": 2901,
              "start": 25,
              "end": 35
            },
            {
              "index": 2902,
              "start": 0,
              "end": 7
            },
            {
              "index": 2904,
              "start": 0,
              "end": 24
            },
            {
              "index": 2908,
              "start": 22,
              "end": 38
            },
            {
              "index": 2910,
              "start": 36,
              "end": 39
            }
          ],
          "observation": "El invitado enlaza la difusión de un borrador y la pérdida de escaños. Los datos del Parlament sitúan la elección y el resultado. La secuencia temporal no prueba causalidad.",
          "support": "mixta"
        }
      ],
      "twp253-tramo7-3": [
        {
          "range": [
            2900,
            2911
          ],
          "time": "02:07:41",
          "spans": [
            {
              "index": 2901,
              "start": 25,
              "end": 35
            },
            {
              "index": 2902,
              "start": 0,
              "end": 7
            },
            {
              "index": 2904,
              "start": 0,
              "end": 24
            },
            {
              "index": 2908,
              "start": 22,
              "end": 38
            },
            {
              "index": 2910,
              "start": 36,
              "end": 39
            }
          ],
          "observation": "El invitado enlaza la difusión de un borrador y la pérdida de escaños. Los datos del Parlament sitúan la elección y el resultado. La secuencia temporal no prueba causalidad.",
          "support": "mixta"
        }
      ],
      "study-twp253-elecciones-catalunya-2012": [
        {
          "range": [
            2900,
            2911
          ],
          "time": "02:07:41",
          "spans": [
            {
              "index": 2901,
              "start": 25,
              "end": 35
            },
            {
              "index": 2902,
              "start": 0,
              "end": 7
            },
            {
              "index": 2904,
              "start": 0,
              "end": 24
            },
            {
              "index": 2908,
              "start": 22,
              "end": 38
            },
            {
              "index": 2910,
              "start": 36,
              "end": 39
            }
          ],
          "observation": "El invitado enlaza la difusión de un borrador y la pérdida de escaños. Los datos del Parlament sitúan la elección y el resultado. La secuencia temporal no prueba causalidad.",
          "support": "mixta"
        }
      ],
      "twp253-tramo7-4": [
        {
          "range": [
            2947,
            2956
          ],
          "time": "02:09:50",
          "spans": [
            {
              "index": 2949,
              "start": 26,
              "end": 33
            },
            {
              "index": 2951,
              "start": 0,
              "end": 8
            },
            {
              "index": 2951,
              "start": 21,
              "end": 32
            },
            {
              "index": 2948,
              "start": 4,
              "end": 17
            }
          ],
          "observation": "Se recoge la hipótesis financiera que atribuye a Oleguer. La referencia de contraste documenta el desenlace procesal y permite distinguirlo de esa hipótesis.",
          "support": "mixta"
        }
      ],
      "twp253-tramo7-5": [
        {
          "range": [
            3081,
            3088
          ],
          "time": "02:15:48",
          "spans": [
            {
              "index": 3082,
              "start": 6,
              "end": 22
            },
            {
              "index": 3083,
              "start": 0,
              "end": 11
            },
            {
              "index": 3084,
              "start": 17,
              "end": 31
            }
          ],
          "observation": "La entrevista propone una conexión entre cuentas. La memoria fiscal documenta movimientos distintos, sin acreditar la cuenta compartida que se sugiere aquí.",
          "support": "mixta"
        }
      ],
      "twp253-rosell-querella-archivo-2023": [
        {
          "range": [
            3314,
            3322
          ],
          "time": "02:26:09",
          "spans": [
            {
              "index": 3317,
              "start": 14,
              "end": 39
            },
            {
              "index": 3318,
              "start": 17,
              "end": 26
            },
            {
              "index": 3320,
              "start": 7,
              "end": 12
            },
            {
              "index": 3320,
              "start": 30,
              "end": 40
            }
          ],
          "observation": "Villarejo alude al cierre de una causa relacionada con Rosell. La referencia de prensa identifica la querella y el archivo, distintos del proceso contra Rosell.",
          "support": "mixta"
        }
      ],
      "twp253-tramo8-3": [
        {
          "range": [
            3314,
            3322
          ],
          "time": "02:26:09",
          "spans": [
            {
              "index": 3317,
              "start": 14,
              "end": 39
            },
            {
              "index": 3318,
              "start": 17,
              "end": 26
            },
            {
              "index": 3320,
              "start": 7,
              "end": 12
            },
            {
              "index": 3320,
              "start": 30,
              "end": 40
            }
          ],
          "observation": "Villarejo alude al cierre de una causa relacionada con Rosell. La referencia de prensa identifica la querella y el archivo, distintos del proceso contra Rosell.",
          "support": "mixta"
        }
      ],
      "study-twp253-rosell-querella-archivo-2023": [
        {
          "range": [
            3314,
            3322
          ],
          "time": "02:26:09",
          "spans": [
            {
              "index": 3317,
              "start": 14,
              "end": 39
            },
            {
              "index": 3318,
              "start": 17,
              "end": 26
            },
            {
              "index": 3320,
              "start": 7,
              "end": 12
            },
            {
              "index": 3320,
              "start": 30,
              "end": 40
            }
          ],
          "observation": "Villarejo alude al cierre de una causa relacionada con Rosell. La referencia de prensa identifica la querella y el archivo, distintos del proceso contra Rosell.",
          "support": "mixta"
        }
      ],
      "twp253-tramo8-2": [
        {
          "range": [
            3333,
            3346
          ],
          "time": "02:26:59",
          "spans": [
            {
              "index": 3334,
              "start": 0,
              "end": 4
            },
            {
              "index": 3334,
              "start": 27,
              "end": 38
            },
            {
              "index": 3335,
              "start": 0,
              "end": 9
            },
            {
              "index": 3345,
              "start": 20,
              "end": 26
            }
          ],
          "observation": "El pasaje trata la prisión que recuerda el entrevistado. El resultado absolutorio de ese procedimiento y su confirmación se documentan aparte.",
          "support": "mixta"
        }
      ],
      "twp253-tramo8-5": [
        {
          "range": [
            3373,
            3383
          ],
          "time": "02:28:44",
          "spans": [
            {
              "index": 3375,
              "start": 10,
              "end": 18
            },
            {
              "index": 3375,
              "start": 31,
              "end": 39
            },
            {
              "index": 3378,
              "start": 0,
              "end": 24
            },
            {
              "index": 3381,
              "start": 35,
              "end": 39
            },
            {
              "index": 3382,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "La entrevista atribuye encargos de informes a personas vinculadas al club. La declaración de contraste trata otros encargos y no demuestra la supuesta intervención de la presidencia.",
          "support": "mixta"
        },
        {
          "range": [
            3462,
            3470
          ],
          "time": "02:32:41",
          "spans": [
            {
              "index": 3465,
              "start": 5,
              "end": 13
            },
            {
              "index": 3467,
              "start": 0,
              "end": 7
            },
            {
              "index": 3467,
              "start": 23,
              "end": 31
            },
            {
              "index": 3468,
              "start": 23,
              "end": 31
            }
          ],
          "observation": "Al volver sobre los informes, el invitado menciona a un detective cuyo nombre dice no recordar. La referencia judicial aporta contexto sin identificar ambos relatos como un mismo hecho.",
          "support": "mixta"
        }
      ],
      "twp253-tramo8-6": [
        {
          "range": [
            3557,
            3574
          ],
          "time": "02:36:55",
          "spans": [
            {
              "index": 3557,
              "start": 16,
              "end": 31
            },
            {
              "index": 3558,
              "start": 0,
              "end": 11
            },
            {
              "index": 3558,
              "start": 21,
              "end": 31
            },
            {
              "index": 3564,
              "start": 33,
              "end": 38
            },
            {
              "index": 3565,
              "start": 0,
              "end": 12
            },
            {
              "index": 3567,
              "start": 7,
              "end": 13
            }
          ],
          "observation": "El invitado alega irregularidades electorales. La sentencia civil permite contrastar la regla del voto por correo y no demuestra la falsificación que él atribuye.",
          "support": "mixta"
        }
      ],
      "twp253-tramo8-7": [
        {
          "range": [
            3540,
            3550
          ],
          "time": "02:36:05",
          "spans": [
            {
              "index": 3542,
              "start": 17,
              "end": 25
            },
            {
              "index": 3545,
              "start": 28,
              "end": 36
            },
            {
              "index": 3546,
              "start": 0,
              "end": 19
            },
            {
              "index": 3548,
              "start": 0,
              "end": 23
            }
          ],
          "observation": "El presentador formula la pregunta sobre Negreira y el invitado limita expresamente su conocimiento. Las testificales de la ficha son posteriores.",
          "support": "mixta"
        }
      ]
    },
    "ideas": [
      {
        "id": "idea-f06-rev-coincidencia",
        "title": "Estar en el mismo lugar no acredita una reunión concertada",
        "statement": "La respuesta sobre el restaurante distingue tres hechos que exigen pruebas distintas. Dos personas pueden compartir un lugar, reconocerse o haber concertado una conversación.",
        "kind": "concepto",
        "domain": "Valor de los testimonios",
        "status": "marco_analitico",
        "origin": "desglose_editorial",
        "source": {
          "sourceId": "F06",
          "title": "The Wild Project #253 ft Comisario Villarejo",
          "location": "01:48:14–01:48:28",
          "exactQuote": false
        },
        "inquiry": "¿Qué permite comprobar el registro sobre la presencia, el reconocimiento y el contenido de una conversación?",
        "evidence": [
          {
            "sourceId": "F06",
            "anchor": "01:48:14–01:48:28",
            "segmentRange": [
              2455,
              2462
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "Ante una pregunta sobre si habían hablado, el invitado describe una coincidencia en un restaurante. Ese relato no permite dar por supuesta una reunión acordada."
          }
        ]
      }
    ],
    "links": [
      {
        "id": "r-f06-rev-coincidencia",
        "from": "idea-f06-rev-coincidencia",
        "to": "idea-0114",
        "kind": "complementa",
        "note": "La coincidencia espacial basta para situar una escena. Atribuirle intención requiere evidencia adicional.",
        "strength": "conceptual",
        "evidence": [
          {
            "sourceId": "F06",
            "anchor": "01:48:14–01:48:28",
            "segmentRange": [
              2455,
              2462
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "Ante una pregunta sobre si habían hablado, el invitado describe una coincidencia en un restaurante. Ese relato no permite dar por supuesta una reunión acordada."
          }
        ]
      }
    ],
    "decisions": [
      {
        "name": "Pedro Sánchez",
        "id": "on-pedro-sanchez",
        "disposition": "alta en la fuente",
        "occurrences": 6
      },
      {
        "name": "Felipe González",
        "id": "on-felipe-gonzalez",
        "disposition": "alta en la fuente",
        "occurrences": 3
      },
      {
        "name": "Pablo Iglesias",
        "id": "vf150-pablo-iglesias",
        "disposition": "alta en la fuente",
        "occurrences": 4
      },
      {
        "name": "Mariano Rajoy",
        "id": "cv26-rajoy",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Luis Bárcenas",
        "id": "cv26-barcenas",
        "disposition": "alta en la fuente",
        "occurrences": 2
      },
      {
        "name": "Hugo Carvajal",
        "id": "cv26-carvajal",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Marco Antonio",
        "id": "f44-marco-antonio",
        "disposition": "alusión histórica con autoría pendiente",
        "occurrences": 1
      },
      {
        "name": "Alberto Pozas",
        "id": "sf1821-alberto-pozas",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Javier López Madrid",
        "id": "sf1821-javier-lopez-madrid",
        "disposition": "alta en la fuente",
        "occurrences": 1
      }
    ],
    "passageAudit": true
  },
  "07": {
    "metadata": {
      "id": "wild-project-312-javi-chicote-2025",
      "title": "The Wild Project #312 - Javi Chicote | Guantánamo, espías y corrupción",
      "url": "https://www.youtube.com/watch?v=oGIlCmHsc4g",
      "publishedAt": "2025-01-23"
    },
    "nodes": [
      {
        "id": "on-donald-trump",
        "name": "Donald Trump",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "Trump aparece en el debate sobre política estadounidense y la interpretación de resultados electorales.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "on-elon-musk",
        "name": "Elon Musk",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "Musk aparece junto a Trump como ejemplo de las referencias utilizadas en el debate público.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "on-felipe-gonzalez",
        "name": "Felipe González",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "González aparece en ejemplos sobre política española.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "on-nicolas-maduro",
        "name": "Nicolás Maduro",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "Maduro aparece en una broma sobre un posible combate. El intercambio es hipotético.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "cv26-villarejo",
        "name": "José Manuel Villarejo",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "Los interlocutores identifican al comisario Villarejo durante el relato del caso Ausbanc.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "cv26-santos-cerdan",
        "name": "Santos Cerdán",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "Se menciona a Cerdán al reconstruir la trayectoria de Koldo García.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "cv26-risto-mejide",
        "name": "Risto Mejide",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "Chicote recuerda una pregunta que le hizo Mejide durante una intervención en televisión.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "cv26-suarez",
        "name": "Adolfo Suárez",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "Suárez aparece en la comparación sobre el papel de las parejas de presidentes.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "rv145-sofia",
        "name": "Sofía de Grecia",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "Se cita a Sofía de Grecia al explicar la sucesión hereditaria en la Corona.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "rv145-blas-pinar",
        "name": "Blas Piñar",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "El invitado utiliza la referencia a Piñar y a Fuerza Nueva al describir una trayectoria política.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "f75-david-jimenez",
        "name": "David Jiménez",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "Se alude al periodista David Jiménez y a sus críticas al ejercicio de la profesión.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "f78-torcuato",
        "name": "Torcuato Fernández-Miranda",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "El invitado recurre a una metáfora cinematográfica para explicar el papel que atribuye a Fernández-Miranda en la reforma política.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "f79-oscar-puente",
        "name": "Óscar Puente",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "Puente es uno de los ministros empleados como ejemplo al comparar estilos de intervención pública.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "f79-carlos-cuerpo",
        "name": "Carlos Cuerpo",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "El invitado menciona al ministro Cuerpo para ilustrar un estilo de comunicación que valora como moderado.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "sf1821-felipe-vi",
        "name": "Felipe VI",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "Se debate la diferencia entre el desempeño de Felipe VI y el sistema de acceso al cargo.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "sf1821-fidel-castro",
        "name": "Fidel Castro",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "El invitado atribuye a Castro una protesta sobre el pago por la base estadounidense en Cuba.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "sf1821-richard-nixon",
        "name": "Richard Nixon",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "Se cita a Nixon al narrar el desenlace del caso Watergate.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "sf1821-jeff-bezos",
        "name": "Jeff Bezos",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "Se menciona a Bezos en una pregunta sobre la presencia pública de empresarios en actos de Trump.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "f80-isabel-diaz-ayuso",
        "name": "Isabel Díaz Ayuso",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "Se nombra a Ayuso al identificar el puesto de su jefe de gabinete.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "f82-yolanda-diaz",
        "name": "Yolanda Díaz",
        "kind": "Persona",
        "subtitle": "Persona · F07",
        "note": "Díaz aparece en un ejemplo hipotético sobre etiquetas ideológicas. El ejemplo no le atribuye la frase.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "rv145-fuerza-nueva",
        "name": "Fuerza Nueva",
        "kind": "Organización",
        "subtitle": "Organización · F07",
        "note": "La organización se cita al explicar una referencia política de Miguel Bernad.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "f07-watergate",
        "name": "Caso Watergate",
        "kind": "Acontecimiento",
        "subtitle": "Acontecimiento · F07",
        "note": "El episodio usa Watergate para explicar la investigación periodística, el trato con informantes y el desenlace político del caso.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "cv26-kitchen",
        "name": "Operación Kitchen",
        "kind": "Trama",
        "subtitle": "Trama · F07",
        "note": "La entrevista utiliza Kitchen en una comparación con un caso estadounidense.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      }
    ],
    "edges": [
      {
        "id": "f07-rev-trump",
        "a": "twp312-episode",
        "b": "on-donald-trump",
        "type": "Mención en la entrevista",
        "note": "Trump aparece en el debate sobre política estadounidense y la interpretación de resultados electorales.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-musk",
        "a": "twp312-episode",
        "b": "on-elon-musk",
        "type": "Mención en la entrevista",
        "note": "Musk aparece junto a Trump como ejemplo de las referencias utilizadas en el debate público.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-gonzalez",
        "a": "twp312-episode",
        "b": "on-felipe-gonzalez",
        "type": "Mención en la entrevista",
        "note": "González aparece en ejemplos sobre política española.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-maduro",
        "a": "twp312-episode",
        "b": "on-nicolas-maduro",
        "type": "Broma en la conversación",
        "note": "Maduro aparece en una broma sobre un posible combate. El intercambio es hipotético.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-villarejo",
        "a": "twp312-episode",
        "b": "cv26-villarejo",
        "type": "Mención en la entrevista",
        "note": "Los interlocutores identifican al comisario Villarejo durante el relato del caso Ausbanc.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-cerdan",
        "a": "twp312-episode",
        "b": "cv26-santos-cerdan",
        "type": "Mención en la entrevista",
        "note": "Se menciona a Cerdán al reconstruir la trayectoria de Koldo García.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-mejide",
        "a": "twp312-episode",
        "b": "cv26-risto-mejide",
        "type": "Mención en la entrevista",
        "note": "Chicote recuerda una pregunta que le hizo Mejide durante una intervención en televisión.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-suarez",
        "a": "twp312-episode",
        "b": "cv26-suarez",
        "type": "Mención en la entrevista",
        "note": "Suárez aparece en la comparación sobre el papel de las parejas de presidentes.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-sofia",
        "a": "twp312-episode",
        "b": "rv145-sofia",
        "type": "Mención en la entrevista",
        "note": "Se cita a Sofía de Grecia al explicar la sucesión hereditaria en la Corona.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-pinar",
        "a": "twp312-episode",
        "b": "rv145-blas-pinar",
        "type": "Mención en la entrevista",
        "note": "El invitado utiliza la referencia a Piñar y a Fuerza Nueva al describir una trayectoria política.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-jimenez",
        "a": "twp312-episode",
        "b": "f75-david-jimenez",
        "type": "Mención en la entrevista",
        "note": "Se alude al periodista David Jiménez y a sus críticas al ejercicio de la profesión.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-miranda",
        "a": "twp312-episode",
        "b": "f78-torcuato",
        "type": "Mención en la entrevista",
        "note": "El invitado recurre a una metáfora cinematográfica para explicar el papel que atribuye a Fernández-Miranda en la reforma política.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-puente",
        "a": "twp312-episode",
        "b": "f79-oscar-puente",
        "type": "Mención en la entrevista",
        "note": "Puente es uno de los ministros empleados como ejemplo al comparar estilos de intervención pública.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-cuerpo",
        "a": "twp312-episode",
        "b": "f79-carlos-cuerpo",
        "type": "Mención en la entrevista",
        "note": "El invitado menciona al ministro Cuerpo para ilustrar un estilo de comunicación que valora como moderado.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-felipe",
        "a": "twp312-episode",
        "b": "sf1821-felipe-vi",
        "type": "Mención en la entrevista",
        "note": "Se debate la diferencia entre el desempeño de Felipe VI y el sistema de acceso al cargo.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-castro",
        "a": "twp312-episode",
        "b": "sf1821-fidel-castro",
        "type": "Mención en la entrevista",
        "note": "El invitado atribuye a Castro una protesta sobre el pago por la base estadounidense en Cuba.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-nixon",
        "a": "twp312-episode",
        "b": "sf1821-richard-nixon",
        "type": "Mención en la entrevista",
        "note": "Se cita a Nixon al narrar el desenlace del caso Watergate.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-bezos",
        "a": "twp312-episode",
        "b": "sf1821-jeff-bezos",
        "type": "Mención en la entrevista",
        "note": "Se menciona a Bezos en una pregunta sobre la presencia pública de empresarios en actos de Trump.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-ayuso",
        "a": "twp312-episode",
        "b": "f80-isabel-diaz-ayuso",
        "type": "Mención en la entrevista",
        "note": "Se nombra a Ayuso al identificar el puesto de su jefe de gabinete.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-diaz",
        "a": "twp312-episode",
        "b": "f82-yolanda-diaz",
        "type": "Ejemplo hipotético",
        "note": "Díaz aparece en un ejemplo hipotético sobre etiquetas ideológicas. El ejemplo no le atribuye la frase.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-transicion",
        "a": "cv26-suarez",
        "b": "f78-torcuato",
        "type": "Reparto de funciones en la interpretación de Chicote",
        "note": "El invitado compara el papel político de Suárez con la elaboración de la reforma que atribuye a Fernández-Miranda.",
        "confidence": "documentado",
        "claimStatus": "interpretacion_del_invitado"
      },
      {
        "id": "f07-rev-filiacion",
        "a": "rv145-sofia",
        "b": "sf1821-felipe-vi",
        "type": "Madre e hijo",
        "note": "Los progenitores de Felipe VI se identifican en una explicación del carácter hereditario del cargo.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-fuerza",
        "a": "rv145-blas-pinar",
        "b": "rv145-fuerza-nueva",
        "type": "Referencia política en el relato",
        "note": "El pasaje identifica a Piñar y a Fuerza Nueva al explicar una trayectoria política.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-parentesco",
        "a": "twp312-begona-gomez",
        "b": "twp312-pedro-sanchez",
        "type": "Contexto familiar en la entrevista",
        "note": "El programa identifica a Gómez como esposa del presidente y a Sánchez como ocupante del cargo. Este parentesco no implica responsabilidad por actos de otra persona.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-nixon-watergate",
        "a": "sf1821-richard-nixon",
        "b": "f07-watergate",
        "type": "Dimisión en el contexto de Watergate",
        "note": "La cronología de los Archivos Nacionales sitúa la dimisión el 9 de agosto de 1974. La entrevista interpreta el peso de la investigación periodística.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f07-rev-comparacion",
        "a": "f07-watergate",
        "b": "cv26-kitchen",
        "type": "Analogía propuesta en la conversación",
        "note": "El invitado utiliza un caso español como referencia al explicar Watergate. La comparación no acredita conexiones operativas.",
        "confidence": "documentado",
        "claimStatus": "comparacion"
      }
    ],
    "passages": {
      "on-donald-trump": [
        {
          "range": [
            1032,
            1034
          ],
          "time": "00:36:27",
          "spans": [
            {
              "index": 1032,
              "start": 32,
              "end": 38
            },
            {
              "index": 1033,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "La pregunta abre el debate sobre el regreso de Trump a la Casa Blanca."
        },
        {
          "range": [
            1035,
            1036
          ],
          "time": "00:36:34",
          "spans": [
            {
              "index": 1035,
              "start": 17,
              "end": 29
            }
          ],
          "observation": "Trump aparece en el debate sobre política estadounidense y la interpretación de resultados electorales."
        },
        {
          "range": [
            1108,
            1110
          ],
          "time": "00:39:04",
          "spans": [
            {
              "index": 1108,
              "start": 34,
              "end": 40
            },
            {
              "index": 1109,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "El invitado expresa una previsión sobre Canadá y Groenlandia."
        },
        {
          "range": [
            1440,
            1441
          ],
          "time": "00:50:44",
          "spans": [
            {
              "index": 1440,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "Se pregunta por el acercamiento público de empresarios a Trump."
        },
        {
          "range": [
            1630,
            1632
          ],
          "time": "00:57:58",
          "spans": [
            {
              "index": 1630,
              "start": 30,
              "end": 36
            },
            {
              "index": 1631,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "Trump aparece en el debate sobre política estadounidense y la interpretación de resultados electorales."
        },
        {
          "range": [
            1797,
            1799
          ],
          "time": "01:04:03",
          "spans": [
            {
              "index": 1797,
              "start": 29,
              "end": 35
            },
            {
              "index": 1798,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "El presentador pregunta por las relaciones entre España y Estados Unidos."
        }
      ],
      "on-elon-musk": [
        {
          "range": [
            1135,
            1137
          ],
          "time": "00:40:03",
          "spans": [
            {
              "index": 1135,
              "start": 36,
              "end": 40
            },
            {
              "index": 1136,
              "start": 0,
              "end": 4
            }
          ],
          "observation": "Musk aparece junto a Trump como ejemplo de las referencias utilizadas en el debate público."
        },
        {
          "range": [
            1449,
            1453
          ],
          "time": "00:51:06",
          "spans": [
            {
              "index": 1449,
              "start": 19,
              "end": 28
            },
            {
              "index": 1451,
              "start": 0,
              "end": 9
            },
            {
              "index": 1452,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "El contexto de Tesla aclara el apellido deformado por el subtítulo."
        }
      ],
      "on-felipe-gonzalez": [
        {
          "range": [
            217,
            218
          ],
          "time": "00:07:55",
          "spans": [
            {
              "index": 217,
              "start": 17,
              "end": 32
            }
          ],
          "observation": "Chicote explica el origen de una investigación sobre la generación de González."
        },
        {
          "range": [
            286,
            287
          ],
          "time": "00:10:15",
          "spans": [
            {
              "index": 286,
              "start": 5,
              "end": 20
            }
          ],
          "observation": "González aparece en ejemplos sobre política española."
        },
        {
          "range": [
            1905,
            1906
          ],
          "time": "01:07:49",
          "spans": [
            {
              "index": 1905,
              "start": 16,
              "end": 31
            }
          ],
          "observation": "El invitado evoca un criterio sobre presupuestos que atribuye a González."
        },
        {
          "range": [
            3881,
            3883
          ],
          "time": "02:19:58",
          "spans": [
            {
              "index": 3881,
              "start": 31,
              "end": 37
            },
            {
              "index": 3882,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "La mención forma parte de una comparación sobre el papel de las parejas de presidentes."
        },
        {
          "range": [
            6824,
            6826
          ],
          "time": "04:11:59",
          "spans": [
            {
              "index": 6824,
              "start": 26,
              "end": 32
            },
            {
              "index": 6825,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "Se menciona a González entre los interlocutores de una serie de encuentros relatados."
        }
      ],
      "on-nicolas-maduro": [
        {
          "range": [
            3362,
            3363
          ],
          "time": "02:01:35",
          "spans": [
            {
              "index": 3362,
              "start": 4,
              "end": 18
            }
          ],
          "observation": "Maduro aparece en una broma sobre un posible combate. El intercambio es hipotético."
        }
      ],
      "cv26-villarejo": [
        {
          "range": [
            4201,
            4202
          ],
          "time": "02:32:08",
          "spans": [
            {
              "index": 4201,
              "start": 6,
              "end": 27
            }
          ],
          "observation": "Los interlocutores identifican al comisario Villarejo durante el relato del caso Ausbanc."
        }
      ],
      "cv26-santos-cerdan": [
        {
          "range": [
            2944,
            2945
          ],
          "time": "01:46:14",
          "spans": [
            {
              "index": 2944,
              "start": 6,
              "end": 19
            }
          ],
          "observation": "Se menciona a Cerdán al reconstruir la trayectoria de Koldo García."
        },
        {
          "range": [
            5421,
            5422
          ],
          "time": "03:18:53",
          "spans": [
            {
              "index": 5421,
              "start": 18,
              "end": 31
            }
          ],
          "observation": "El invitado atribuye a Cerdán la dirección de un gabinete de crisis."
        }
      ],
      "cv26-risto-mejide": [
        {
          "range": [
            3227,
            3228
          ],
          "time": "01:56:45",
          "spans": [
            {
              "index": 3227,
              "start": 15,
              "end": 27
            }
          ],
          "observation": "Chicote recuerda una pregunta que le hizo Mejide durante una intervención en televisión."
        }
      ],
      "cv26-suarez": [
        {
          "range": [
            3882,
            3883
          ],
          "time": "02:20:02",
          "spans": [
            {
              "index": 3882,
              "start": 12,
              "end": 25
            }
          ],
          "observation": "Suárez aparece en la comparación sobre el papel de las parejas de presidentes."
        },
        {
          "range": [
            6880,
            6881
          ],
          "time": "04:14:21",
          "spans": [
            {
              "index": 6880,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "El periodista menciona a Suárez en un relato sobre una entrega de dinero. El pasaje solo acredita la atribución."
        },
        {
          "range": [
            7032,
            7037
          ],
          "time": "04:20:05",
          "spans": [
            {
              "index": 7034,
              "start": 25,
              "end": 31
            },
            {
              "index": 7035,
              "start": 2,
              "end": 28
            }
          ],
          "observation": "El invitado compara las funciones de Suárez y de Fernández-Miranda en la Transición."
        }
      ],
      "twp312-luis-roldan": [
        {
          "range": [
            170,
            171
          ],
          "time": "00:06:02",
          "spans": [
            {
              "index": 170,
              "start": 0,
              "end": 11
            }
          ],
          "observation": "El nombre abreviado y el cargo en la Guardia Civil corresponden a Luis Roldán Ibáñez, ya registrado."
        }
      ],
      "rv145-sofia": [
        {
          "range": [
            7095,
            7096
          ],
          "time": "04:22:35",
          "spans": [
            {
              "index": 7095,
              "start": 23,
              "end": 38
            }
          ],
          "observation": "Se cita a Sofía de Grecia al explicar la sucesión hereditaria en la Corona."
        }
      ],
      "rv145-blas-pinar": [
        {
          "range": [
            3956,
            3957
          ],
          "time": "02:22:46",
          "spans": [
            {
              "index": 3956,
              "start": 16,
              "end": 26
            }
          ],
          "observation": "El invitado utiliza la referencia a Piñar y a Fuerza Nueva al describir una trayectoria política."
        }
      ],
      "f75-david-jimenez": [
        {
          "range": [
            531,
            532
          ],
          "time": "00:18:39",
          "spans": [
            {
              "index": 531,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "Se alude al periodista David Jiménez y a sus críticas al ejercicio de la profesión."
        },
        {
          "range": [
            4423,
            4424
          ],
          "time": "02:40:52",
          "spans": [
            {
              "index": 4423,
              "start": 19,
              "end": 32
            }
          ],
          "observation": "La conversación se detiene en el libro de Jiménez."
        },
        {
          "range": [
            4424,
            4425
          ],
          "time": "02:40:55",
          "spans": [
            {
              "index": 4424,
              "start": 15,
              "end": 28
            }
          ],
          "observation": "Se comenta el uso de nombres ficticios en el libro."
        },
        {
          "range": [
            7203,
            7204
          ],
          "time": "04:26:24",
          "spans": [
            {
              "index": 7203,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "Se alude al periodista David Jiménez y a sus críticas al ejercicio de la profesión."
        },
        {
          "range": [
            8325,
            8326
          ],
          "time": "05:09:51",
          "spans": [
            {
              "index": 8325,
              "start": 8,
              "end": 21
            }
          ],
          "observation": "Se alude al periodista David Jiménez y a sus críticas al ejercicio de la profesión."
        },
        {
          "range": [
            8343,
            8344
          ],
          "time": "05:10:30",
          "spans": [
            {
              "index": 8343,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "El invitado explica sus reservas sobre aludir a personas reconocibles mediante seudónimos."
        }
      ],
      "f78-torcuato": [
        {
          "range": [
            7035,
            7036
          ],
          "time": "04:20:13",
          "spans": [
            {
              "index": 7035,
              "start": 2,
              "end": 28
            }
          ],
          "observation": "El invitado recurre a una metáfora cinematográfica para explicar el papel que atribuye a Fernández-Miranda en la reforma política."
        }
      ],
      "f79-oscar-puente": [
        {
          "range": [
            1853,
            1854
          ],
          "time": "01:05:59",
          "spans": [
            {
              "index": 1853,
              "start": 19,
              "end": 31
            }
          ],
          "observation": "Puente es uno de los ministros empleados como ejemplo al comparar estilos de intervención pública."
        }
      ],
      "f79-carlos-cuerpo": [
        {
          "range": [
            1863,
            1864
          ],
          "time": "01:06:22",
          "spans": [
            {
              "index": 1863,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "El invitado menciona al ministro Cuerpo para ilustrar un estilo de comunicación que valora como moderado."
        }
      ],
      "sf1821-felipe-vi": [
        {
          "range": [
            7084,
            7085
          ],
          "time": "04:22:07",
          "spans": [
            {
              "index": 7084,
              "start": 16,
              "end": 25
            }
          ],
          "observation": "Se debate la diferencia entre el desempeño de Felipe VI y el sistema de acceso al cargo."
        },
        {
          "range": [
            7091,
            7092
          ],
          "time": "04:22:28",
          "spans": [
            {
              "index": 7091,
              "start": 7,
              "end": 16
            }
          ],
          "observation": "La alusión introduce la cuestión del carácter hereditario del cargo."
        },
        {
          "range": [
            7100,
            7101
          ],
          "time": "04:22:49",
          "spans": [
            {
              "index": 7100,
              "start": 14,
              "end": 23
            }
          ],
          "observation": "La comparación con una república es hipotética."
        }
      ],
      "sf1821-fidel-castro": [
        {
          "range": [
            7463,
            7464
          ],
          "time": "04:36:14",
          "spans": [
            {
              "index": 7463,
              "start": 9,
              "end": 21
            }
          ],
          "observation": "El invitado atribuye a Castro una protesta sobre el pago por la base estadounidense en Cuba."
        }
      ],
      "sf1821-richard-nixon": [
        {
          "range": [
            1500,
            1501
          ],
          "time": "00:52:55",
          "spans": [
            {
              "index": 1500,
              "start": 9,
              "end": 22
            },
            {
              "index": 1500,
              "start": 23,
              "end": 36
            }
          ],
          "observation": "Se cita a Nixon al narrar el desenlace del caso Watergate."
        },
        {
          "range": [
            6263,
            6264
          ],
          "time": "03:50:36",
          "spans": [
            {
              "index": 6263,
              "start": 12,
              "end": 25
            }
          ],
          "observation": "La segunda explicación se centra en el papel de una fuente confidencial."
        }
      ],
      "sf1821-jeff-bezos": [
        {
          "range": [
            1441,
            1443
          ],
          "time": "00:50:46",
          "spans": [
            {
              "index": 1441,
              "start": 33,
              "end": 37
            },
            {
              "index": 1442,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "Se menciona a Bezos en una pregunta sobre la presencia pública de empresarios en actos de Trump."
        },
        {
          "range": [
            1483,
            1486
          ],
          "time": "00:52:15",
          "spans": [
            {
              "index": 1483,
              "start": 10,
              "end": 15
            },
            {
              "index": 1484,
              "start": 0,
              "end": 15
            }
          ],
          "observation": "El apellido se repite al hablar de la propiedad del diario."
        }
      ],
      "f80-isabel-diaz-ayuso": [
        {
          "range": [
            5050,
            5051
          ],
          "time": "03:04:39",
          "spans": [
            {
              "index": 5050,
              "start": 20,
              "end": 37
            }
          ],
          "observation": "Se nombra a Ayuso al identificar el puesto de su jefe de gabinete."
        }
      ],
      "f82-yolanda-diaz": [
        {
          "range": [
            1583,
            1584
          ],
          "time": "00:56:09",
          "spans": [
            {
              "index": 1583,
              "start": 5,
              "end": 17
            }
          ],
          "observation": "Díaz aparece en un ejemplo hipotético sobre etiquetas ideológicas. El ejemplo no le atribuye la frase."
        }
      ],
      "f07-rev-trump": [
        {
          "range": [
            1032,
            1034
          ],
          "time": "00:36:27",
          "spans": [
            {
              "index": 1032,
              "start": 32,
              "end": 38
            },
            {
              "index": 1033,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "La pregunta abre el debate sobre el regreso de Trump a la Casa Blanca."
        },
        {
          "range": [
            1035,
            1036
          ],
          "time": "00:36:34",
          "spans": [
            {
              "index": 1035,
              "start": 17,
              "end": 29
            }
          ],
          "observation": "Trump aparece en el debate sobre política estadounidense y la interpretación de resultados electorales."
        },
        {
          "range": [
            1108,
            1110
          ],
          "time": "00:39:04",
          "spans": [
            {
              "index": 1108,
              "start": 34,
              "end": 40
            },
            {
              "index": 1109,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "El invitado expresa una previsión sobre Canadá y Groenlandia."
        },
        {
          "range": [
            1440,
            1441
          ],
          "time": "00:50:44",
          "spans": [
            {
              "index": 1440,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "Se pregunta por el acercamiento público de empresarios a Trump."
        },
        {
          "range": [
            1630,
            1632
          ],
          "time": "00:57:58",
          "spans": [
            {
              "index": 1630,
              "start": 30,
              "end": 36
            },
            {
              "index": 1631,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "Trump aparece en el debate sobre política estadounidense y la interpretación de resultados electorales."
        },
        {
          "range": [
            1797,
            1799
          ],
          "time": "01:04:03",
          "spans": [
            {
              "index": 1797,
              "start": 29,
              "end": 35
            },
            {
              "index": 1798,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "El presentador pregunta por las relaciones entre España y Estados Unidos."
        }
      ],
      "f07-rev-musk": [
        {
          "range": [
            1135,
            1137
          ],
          "time": "00:40:03",
          "spans": [
            {
              "index": 1135,
              "start": 36,
              "end": 40
            },
            {
              "index": 1136,
              "start": 0,
              "end": 4
            }
          ],
          "observation": "Musk aparece junto a Trump como ejemplo de las referencias utilizadas en el debate público."
        }
      ],
      "f07-rev-gonzalez": [
        {
          "range": [
            217,
            218
          ],
          "time": "00:07:55",
          "spans": [
            {
              "index": 217,
              "start": 17,
              "end": 32
            }
          ],
          "observation": "Chicote explica el origen de una investigación sobre la generación de González."
        },
        {
          "range": [
            286,
            287
          ],
          "time": "00:10:15",
          "spans": [
            {
              "index": 286,
              "start": 5,
              "end": 20
            }
          ],
          "observation": "González aparece en ejemplos sobre política española."
        },
        {
          "range": [
            1905,
            1906
          ],
          "time": "01:07:49",
          "spans": [
            {
              "index": 1905,
              "start": 16,
              "end": 31
            }
          ],
          "observation": "El invitado evoca un criterio sobre presupuestos que atribuye a González."
        },
        {
          "range": [
            3881,
            3883
          ],
          "time": "02:19:58",
          "spans": [
            {
              "index": 3881,
              "start": 31,
              "end": 37
            },
            {
              "index": 3882,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "La mención forma parte de una comparación sobre el papel de las parejas de presidentes."
        },
        {
          "range": [
            6824,
            6826
          ],
          "time": "04:11:59",
          "spans": [
            {
              "index": 6824,
              "start": 26,
              "end": 32
            },
            {
              "index": 6825,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "Se menciona a González entre los interlocutores de una serie de encuentros relatados."
        }
      ],
      "f07-rev-maduro": [
        {
          "range": [
            3362,
            3363
          ],
          "time": "02:01:35",
          "spans": [
            {
              "index": 3362,
              "start": 4,
              "end": 18
            }
          ],
          "observation": "Maduro aparece en una broma sobre un posible combate. El intercambio es hipotético."
        }
      ],
      "f07-rev-villarejo": [
        {
          "range": [
            4201,
            4202
          ],
          "time": "02:32:08",
          "spans": [
            {
              "index": 4201,
              "start": 6,
              "end": 27
            }
          ],
          "observation": "Los interlocutores identifican al comisario Villarejo durante el relato del caso Ausbanc."
        }
      ],
      "f07-rev-cerdan": [
        {
          "range": [
            2944,
            2945
          ],
          "time": "01:46:14",
          "spans": [
            {
              "index": 2944,
              "start": 6,
              "end": 19
            }
          ],
          "observation": "Se menciona a Cerdán al reconstruir la trayectoria de Koldo García."
        },
        {
          "range": [
            5421,
            5422
          ],
          "time": "03:18:53",
          "spans": [
            {
              "index": 5421,
              "start": 18,
              "end": 31
            }
          ],
          "observation": "El invitado atribuye a Cerdán la dirección de un gabinete de crisis."
        }
      ],
      "f07-rev-mejide": [
        {
          "range": [
            3227,
            3228
          ],
          "time": "01:56:45",
          "spans": [
            {
              "index": 3227,
              "start": 15,
              "end": 27
            }
          ],
          "observation": "Chicote recuerda una pregunta que le hizo Mejide durante una intervención en televisión."
        }
      ],
      "f07-rev-suarez": [
        {
          "range": [
            3882,
            3883
          ],
          "time": "02:20:02",
          "spans": [
            {
              "index": 3882,
              "start": 12,
              "end": 25
            }
          ],
          "observation": "Suárez aparece en la comparación sobre el papel de las parejas de presidentes."
        },
        {
          "range": [
            6880,
            6881
          ],
          "time": "04:14:21",
          "spans": [
            {
              "index": 6880,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "El periodista menciona a Suárez en un relato sobre una entrega de dinero. El pasaje solo acredita la atribución."
        }
      ],
      "f07-rev-sofia": [
        {
          "range": [
            7095,
            7096
          ],
          "time": "04:22:35",
          "spans": [
            {
              "index": 7095,
              "start": 23,
              "end": 38
            }
          ],
          "observation": "Se cita a Sofía de Grecia al explicar la sucesión hereditaria en la Corona."
        }
      ],
      "f07-rev-pinar": [
        {
          "range": [
            3956,
            3957
          ],
          "time": "02:22:46",
          "spans": [
            {
              "index": 3956,
              "start": 16,
              "end": 26
            }
          ],
          "observation": "El invitado utiliza la referencia a Piñar y a Fuerza Nueva al describir una trayectoria política."
        }
      ],
      "f07-rev-jimenez": [
        {
          "range": [
            531,
            532
          ],
          "time": "00:18:39",
          "spans": [
            {
              "index": 531,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "Se alude al periodista David Jiménez y a sus críticas al ejercicio de la profesión."
        },
        {
          "range": [
            4423,
            4424
          ],
          "time": "02:40:52",
          "spans": [
            {
              "index": 4423,
              "start": 19,
              "end": 32
            }
          ],
          "observation": "La conversación se detiene en el libro de Jiménez."
        },
        {
          "range": [
            4424,
            4425
          ],
          "time": "02:40:55",
          "spans": [
            {
              "index": 4424,
              "start": 15,
              "end": 28
            }
          ],
          "observation": "Se comenta el uso de nombres ficticios en el libro."
        },
        {
          "range": [
            7203,
            7204
          ],
          "time": "04:26:24",
          "spans": [
            {
              "index": 7203,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "Se alude al periodista David Jiménez y a sus críticas al ejercicio de la profesión."
        },
        {
          "range": [
            8325,
            8326
          ],
          "time": "05:09:51",
          "spans": [
            {
              "index": 8325,
              "start": 8,
              "end": 21
            }
          ],
          "observation": "Se alude al periodista David Jiménez y a sus críticas al ejercicio de la profesión."
        },
        {
          "range": [
            8343,
            8344
          ],
          "time": "05:10:30",
          "spans": [
            {
              "index": 8343,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "El invitado explica sus reservas sobre aludir a personas reconocibles mediante seudónimos."
        }
      ],
      "f07-rev-miranda": [
        {
          "range": [
            7035,
            7036
          ],
          "time": "04:20:13",
          "spans": [
            {
              "index": 7035,
              "start": 2,
              "end": 28
            }
          ],
          "observation": "El invitado recurre a una metáfora cinematográfica para explicar el papel que atribuye a Fernández-Miranda en la reforma política."
        }
      ],
      "f07-rev-puente": [
        {
          "range": [
            1853,
            1854
          ],
          "time": "01:05:59",
          "spans": [
            {
              "index": 1853,
              "start": 19,
              "end": 31
            }
          ],
          "observation": "Puente es uno de los ministros empleados como ejemplo al comparar estilos de intervención pública."
        }
      ],
      "f07-rev-cuerpo": [
        {
          "range": [
            1863,
            1864
          ],
          "time": "01:06:22",
          "spans": [
            {
              "index": 1863,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "El invitado menciona al ministro Cuerpo para ilustrar un estilo de comunicación que valora como moderado."
        }
      ],
      "f07-rev-felipe": [
        {
          "range": [
            7084,
            7085
          ],
          "time": "04:22:07",
          "spans": [
            {
              "index": 7084,
              "start": 16,
              "end": 25
            }
          ],
          "observation": "Se debate la diferencia entre el desempeño de Felipe VI y el sistema de acceso al cargo."
        },
        {
          "range": [
            7091,
            7092
          ],
          "time": "04:22:28",
          "spans": [
            {
              "index": 7091,
              "start": 7,
              "end": 16
            }
          ],
          "observation": "La alusión introduce la cuestión del carácter hereditario del cargo."
        },
        {
          "range": [
            7100,
            7101
          ],
          "time": "04:22:49",
          "spans": [
            {
              "index": 7100,
              "start": 14,
              "end": 23
            }
          ],
          "observation": "La comparación con una república es hipotética."
        }
      ],
      "f07-rev-castro": [
        {
          "range": [
            7463,
            7464
          ],
          "time": "04:36:14",
          "spans": [
            {
              "index": 7463,
              "start": 9,
              "end": 21
            }
          ],
          "observation": "El invitado atribuye a Castro una protesta sobre el pago por la base estadounidense en Cuba."
        }
      ],
      "f07-rev-nixon": [
        {
          "range": [
            1500,
            1501
          ],
          "time": "00:52:55",
          "spans": [
            {
              "index": 1500,
              "start": 9,
              "end": 22
            },
            {
              "index": 1500,
              "start": 23,
              "end": 36
            }
          ],
          "observation": "Se cita a Nixon al narrar el desenlace del caso Watergate."
        },
        {
          "range": [
            6263,
            6264
          ],
          "time": "03:50:36",
          "spans": [
            {
              "index": 6263,
              "start": 12,
              "end": 25
            }
          ],
          "observation": "La segunda explicación se centra en el papel de una fuente confidencial."
        }
      ],
      "f07-rev-bezos": [
        {
          "range": [
            1441,
            1443
          ],
          "time": "00:50:46",
          "spans": [
            {
              "index": 1441,
              "start": 33,
              "end": 37
            },
            {
              "index": 1442,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "Se menciona a Bezos en una pregunta sobre la presencia pública de empresarios en actos de Trump."
        }
      ],
      "f07-rev-ayuso": [
        {
          "range": [
            5050,
            5051
          ],
          "time": "03:04:39",
          "spans": [
            {
              "index": 5050,
              "start": 20,
              "end": 37
            }
          ],
          "observation": "Se nombra a Ayuso al identificar el puesto de su jefe de gabinete."
        }
      ],
      "f07-rev-diaz": [
        {
          "range": [
            1583,
            1584
          ],
          "time": "00:56:09",
          "spans": [
            {
              "index": 1583,
              "start": 5,
              "end": 17
            }
          ],
          "observation": "Díaz aparece en un ejemplo hipotético sobre etiquetas ideológicas. El ejemplo no le atribuye la frase."
        }
      ],
      "twp312-edge-roldan": [
        {
          "range": [
            169,
            174
          ],
          "time": "00:06:01",
          "spans": [
            {
              "index": 170,
              "start": 0,
              "end": 11
            },
            {
              "index": 170,
              "start": 12,
              "end": 28
            },
            {
              "index": 171,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "El cargo permite identificar a la persona utilizada como ejemplo al discutir las oportunidades de corrupción."
        }
      ],
      "f07-rev-transicion": [
        {
          "range": [
            7032,
            7041
          ],
          "time": "04:20:05",
          "spans": [
            {
              "index": 7034,
              "start": 25,
              "end": 31
            },
            {
              "index": 7035,
              "start": 11,
              "end": 28
            },
            {
              "index": 7039,
              "start": 20,
              "end": 37
            },
            {
              "index": 7040,
              "start": 28,
              "end": 38
            }
          ],
          "observation": "La analogía distingue a quien impulsa una transformación de quien diseña su vía legislativa."
        }
      ],
      "f07-rev-filiacion": [
        {
          "range": [
            7091,
            7096
          ],
          "time": "04:22:28",
          "spans": [
            {
              "index": 7091,
              "start": 7,
              "end": 16
            },
            {
              "index": 7094,
              "start": 13,
              "end": 17
            },
            {
              "index": 7095,
              "start": 23,
              "end": 38
            }
          ],
          "observation": "El parentesco aparece expresamente en el razonamiento sobre la sucesión."
        }
      ],
      "study-v7-supremo-guertel-2020": [
        {
          "range": [
            6075,
            6086
          ],
          "time": "03:43:41",
          "spans": [
            {
              "index": 6076,
              "start": 3,
              "end": 5
            },
            {
              "index": 6077,
              "start": 3,
              "end": 9
            },
            {
              "index": 6079,
              "start": 13,
              "end": 31
            },
            {
              "index": 6081,
              "start": 0,
              "end": 17
            }
          ],
          "observation": "El invitado comenta el alcance económico de la sentencia de Gürtel. El fallo enlazado precisa los importes y el resultado del recurso."
        }
      ],
      "twp312-edge-pp-case": [
        {
          "range": [
            6075,
            6086
          ],
          "time": "03:43:41",
          "spans": [
            {
              "index": 6076,
              "start": 3,
              "end": 5
            },
            {
              "index": 6077,
              "start": 3,
              "end": 9
            },
            {
              "index": 6079,
              "start": 13,
              "end": 31
            },
            {
              "index": 6081,
              "start": 0,
              "end": 17
            }
          ],
          "observation": "El invitado comenta el alcance económico de la sentencia de Gürtel. El fallo enlazado precisa los importes y el resultado del recurso."
        }
      ],
      "twp312-edge-gurtel-topic": [
        {
          "range": [
            6075,
            6086
          ],
          "time": "03:43:41",
          "spans": [
            {
              "index": 6076,
              "start": 3,
              "end": 5
            },
            {
              "index": 6077,
              "start": 3,
              "end": 9
            },
            {
              "index": 6079,
              "start": 13,
              "end": 31
            },
            {
              "index": 6081,
              "start": 0,
              "end": 17
            }
          ],
          "observation": "El invitado comenta el alcance económico de la sentencia de Gürtel. El fallo enlazado precisa los importes y el resultado del recurso."
        }
      ],
      "twp312-gurtel": [
        {
          "range": [
            6075,
            6086
          ],
          "time": "03:43:41",
          "spans": [
            {
              "index": 6076,
              "start": 3,
              "end": 5
            },
            {
              "index": 6077,
              "start": 3,
              "end": 9
            },
            {
              "index": 6079,
              "start": 13,
              "end": 31
            },
            {
              "index": 6081,
              "start": 0,
              "end": 17
            }
          ],
          "observation": "El invitado comenta el alcance económico de la sentencia de Gürtel. El fallo enlazado precisa los importes y el resultado del recurso."
        }
      ],
      "study-v7-supremo-ausbanc-manos-limpias-2024": [
        {
          "range": [
            4221,
            4229
          ],
          "time": "02:32:59",
          "spans": [
            {
              "index": 4222,
              "start": 17,
              "end": 35
            },
            {
              "index": 4223,
              "start": 0,
              "end": 6
            },
            {
              "index": 4226,
              "start": 20,
              "end": 27
            },
            {
              "index": 4228,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El invitado distingue la condena inicial de la absolución posterior. La sentencia aporta la fecha y la identidad de todos los absueltos."
        }
      ],
      "twp312-absolucion-2024": [
        {
          "range": [
            4221,
            4229
          ],
          "time": "02:32:59",
          "spans": [
            {
              "index": 4222,
              "start": 17,
              "end": 35
            },
            {
              "index": 4223,
              "start": 0,
              "end": 6
            },
            {
              "index": 4226,
              "start": 20,
              "end": 27
            },
            {
              "index": 4228,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El invitado distingue la condena inicial de la absolución posterior. La sentencia aporta la fecha y la identidad de todos los absueltos."
        }
      ],
      "twp312-edge-pineda-abs": [
        {
          "range": [
            4221,
            4229
          ],
          "time": "02:32:59",
          "spans": [
            {
              "index": 4222,
              "start": 17,
              "end": 35
            },
            {
              "index": 4223,
              "start": 0,
              "end": 6
            },
            {
              "index": 4226,
              "start": 20,
              "end": 27
            },
            {
              "index": 4228,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El invitado distingue la condena inicial de la absolución posterior. La sentencia aporta la fecha y la identidad de todos los absueltos."
        }
      ],
      "twp312-edge-bernad-abs": [
        {
          "range": [
            4344,
            4350
          ],
          "time": "02:38:01",
          "spans": [
            {
              "index": 4347,
              "start": 14,
              "end": 34
            },
            {
              "index": 4348,
              "start": 6,
              "end": 13
            }
          ],
          "observation": "El apellido de Bernad aparece deformado cuando se retoma la absolución. La resolución judicial confirma la identidad."
        }
      ],
      "rv145-fuerza-nueva": [
        {
          "range": [
            3956,
            3958
          ],
          "time": "02:22:46",
          "spans": [
            {
              "index": 3956,
              "start": 30,
              "end": 36
            },
            {
              "index": 3957,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "La denominación de la organización queda repartida en dos segmentos."
        }
      ],
      "f07-rev-fuerza": [
        {
          "range": [
            3953,
            3958
          ],
          "time": "02:22:39",
          "spans": [
            {
              "index": 3954,
              "start": 3,
              "end": 17
            },
            {
              "index": 3956,
              "start": 16,
              "end": 26
            },
            {
              "index": 3956,
              "start": 30,
              "end": 36
            },
            {
              "index": 3957,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "El invitado asocia a Piñar con la organización al describir la trayectoria de Bernad. El pasaje por sí solo no acredita un cargo concreto."
        }
      ],
      "f07-rev-parentesco": [
        {
          "range": [
            3659,
            3663
          ],
          "time": "02:12:29",
          "spans": [
            {
              "index": 3660,
              "start": 6,
              "end": 18
            },
            {
              "index": 3661,
              "start": 11,
              "end": 31
            }
          ],
          "observation": "Se nombra a Gómez y se indica el cargo de su esposo. La otra referencia identifica al presidente del que se habla."
        },
        {
          "range": [
            3827,
            3833
          ],
          "time": "02:18:10",
          "spans": [
            {
              "index": 3830,
              "start": 7,
              "end": 20
            },
            {
              "index": 3831,
              "start": 0,
              "end": 23
            }
          ],
          "observation": "El entrevistado nombra a Sánchez y el cargo al que se refiere al comentar el personal de confianza."
        }
      ],
      "twp312-pedro-sanchez-contexto": [
        {
          "range": [
            3827,
            3833
          ],
          "time": "02:18:10",
          "spans": [
            {
              "index": 3830,
              "start": 7,
              "end": 20
            },
            {
              "index": 3831,
              "start": 0,
              "end": 23
            }
          ],
          "observation": "El entrevistado nombra a Sánchez y el cargo al que se refiere al comentar el personal de confianza."
        }
      ],
      "f07-watergate": [
        {
          "range": [
            1489,
            1490
          ],
          "time": "00:52:28",
          "spans": [
            {
              "index": 1489,
              "start": 20,
              "end": 29
            }
          ],
          "observation": "El invitado vuelve al caso al tratar la historia de la investigación periodística."
        },
        {
          "range": [
            1495,
            1496
          ],
          "time": "00:52:44",
          "spans": [
            {
              "index": 1495,
              "start": 3,
              "end": 12
            }
          ],
          "observation": "El invitado vuelve al caso al tratar la historia de la investigación periodística."
        },
        {
          "range": [
            6213,
            6214
          ],
          "time": "03:48:46",
          "spans": [
            {
              "index": 6213,
              "start": 13,
              "end": 22
            }
          ],
          "observation": "El invitado vuelve al caso al tratar la historia de la investigación periodística."
        },
        {
          "range": [
            6302,
            6303
          ],
          "time": "03:52:23",
          "spans": [
            {
              "index": 6302,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "El invitado vuelve al caso al tratar la historia de la investigación periodística."
        },
        {
          "range": [
            6311,
            6312
          ],
          "time": "03:52:45",
          "spans": [
            {
              "index": 6311,
              "start": 22,
              "end": 31
            }
          ],
          "observation": "El invitado vuelve al caso al tratar la historia de la investigación periodística."
        },
        {
          "range": [
            6313,
            6314
          ],
          "time": "03:52:48",
          "spans": [
            {
              "index": 6313,
              "start": 21,
              "end": 30
            }
          ],
          "observation": "El invitado vuelve al caso al tratar la historia de la investigación periodística."
        },
        {
          "range": [
            6315,
            6316
          ],
          "time": "03:52:53",
          "spans": [
            {
              "index": 6315,
              "start": 15,
              "end": 24
            }
          ],
          "observation": "El invitado vuelve al caso al tratar la historia de la investigación periodística."
        },
        {
          "range": [
            6337,
            6338
          ],
          "time": "03:53:50",
          "spans": [
            {
              "index": 6337,
              "start": 28,
              "end": 37
            }
          ],
          "observation": "El invitado vuelve al caso al tratar la historia de la investigación periodística."
        },
        {
          "range": [
            6790,
            6791
          ],
          "time": "04:10:40",
          "spans": [
            {
              "index": 6790,
              "start": 9,
              "end": 18
            }
          ],
          "observation": "El invitado vuelve al caso al tratar la historia de la investigación periodística."
        }
      ],
      "f07-rev-nixon-watergate": [
        {
          "range": [
            1495,
            1503
          ],
          "time": "00:52:44",
          "spans": [
            {
              "index": 1495,
              "start": 3,
              "end": 12
            },
            {
              "index": 1500,
              "start": 9,
              "end": 22
            },
            {
              "index": 1501,
              "start": 33,
              "end": 40
            }
          ],
          "observation": "El relato coloca la dimisión después de la investigación. La cronología aporta la fecha exacta."
        }
      ],
      "cv26-kitchen": [
        {
          "range": [
            6314,
            6315
          ],
          "time": "03:52:51",
          "spans": [
            {
              "index": 6314,
              "start": 26,
              "end": 33
            }
          ],
          "observation": "El caso español se usa como referencia para una comparación."
        }
      ],
      "f07-rev-comparacion": [
        {
          "range": [
            6311,
            6316
          ],
          "time": "03:52:45",
          "spans": [
            {
              "index": 6311,
              "start": 22,
              "end": 31
            },
            {
              "index": 6314,
              "start": 3,
              "end": 18
            },
            {
              "index": 6314,
              "start": 26,
              "end": 33
            }
          ],
          "observation": "La semejanza se presenta como limitada. Se conservan separados los dos casos."
        }
      ],
      "study-v7-watergate-1972": [
        {
          "range": [
            1488,
            1497
          ],
          "time": "00:52:26",
          "spans": [
            {
              "index": 1489,
              "start": 15,
              "end": 29
            },
            {
              "index": 1492,
              "start": 0,
              "end": 4
            },
            {
              "index": 1493,
              "start": 12,
              "end": 38
            },
            {
              "index": 1495,
              "start": 3,
              "end": 12
            }
          ],
          "observation": "El relato sitúa la intrusión a principios de junio de 1972. La reseña del Senado permite corregir el día al 17 de junio."
        }
      ],
      "study-v7-nixon-dimision-1974": [
        {
          "range": [
            1496,
            1504
          ],
          "time": "00:52:47",
          "spans": [
            {
              "index": 1496,
              "start": 31,
              "end": 39
            },
            {
              "index": 1500,
              "start": 9,
              "end": 22
            },
            {
              "index": 1501,
              "start": 33,
              "end": 40
            }
          ],
          "observation": "El invitado recuerda la dimisión al comentar la investigación. La fecha exacta procede de los Archivos Nacionales."
        }
      ],
      "twp312-journalism": [
        {
          "range": [
            6373,
            6385
          ],
          "time": "03:55:15",
          "spans": [
            {
              "index": 6373,
              "start": 24,
              "end": 39
            },
            {
              "index": 6374,
              "start": 0,
              "end": 10
            },
            {
              "index": 6378,
              "start": 0,
              "end": 8
            },
            {
              "index": 6381,
              "start": 12,
              "end": 31
            }
          ],
          "observation": "Chicote vincula la confianza de sus informantes con el compromiso de mantener su identidad en reserva incluso ante una citación.",
          "support": "testimonio"
        },
        {
          "range": [
            5216,
            5224
          ],
          "time": "03:11:25",
          "spans": [
            {
              "index": 5218,
              "start": 12,
              "end": 40
            },
            {
              "index": 5219,
              "start": 23,
              "end": 32
            },
            {
              "index": 5222,
              "start": 14,
              "end": 25
            },
            {
              "index": 5223,
              "start": 10,
              "end": 19
            }
          ],
          "observation": "Al reconstruir cómo recibió una pista, omite detalles que podrían revelar quién se la proporcionó. Es un ejemplo de la práctica descrita.",
          "support": "testimonio"
        },
        {
          "range": [
            6728,
            6734
          ],
          "time": "04:08:22",
          "spans": [
            {
              "index": 6729,
              "start": 6,
              "end": 24
            },
            {
              "index": 6730,
              "start": 9,
              "end": 35
            },
            {
              "index": 6733,
              "start": 20,
              "end": 39
            }
          ],
          "observation": "Expone dos límites profesionales, proteger a quien informa y evitar cualquier coacción al recabar datos.",
          "support": "testimonio"
        }
      ],
      "twp312-edge-method": [
        {
          "range": [
            6373,
            6385
          ],
          "time": "03:55:15",
          "spans": [
            {
              "index": 6373,
              "start": 24,
              "end": 39
            },
            {
              "index": 6374,
              "start": 0,
              "end": 10
            },
            {
              "index": 6378,
              "start": 0,
              "end": 8
            },
            {
              "index": 6381,
              "start": 12,
              "end": 31
            }
          ],
          "observation": "Chicote vincula la confianza de sus informantes con el compromiso de mantener su identidad en reserva incluso ante una citación.",
          "support": "testimonio"
        },
        {
          "range": [
            5216,
            5224
          ],
          "time": "03:11:25",
          "spans": [
            {
              "index": 5218,
              "start": 12,
              "end": 40
            },
            {
              "index": 5219,
              "start": 23,
              "end": 32
            },
            {
              "index": 5222,
              "start": 14,
              "end": 25
            },
            {
              "index": 5223,
              "start": 10,
              "end": 19
            }
          ],
          "observation": "Al reconstruir cómo recibió una pista, omite detalles que podrían revelar quién se la proporcionó. Es un ejemplo de la práctica descrita.",
          "support": "testimonio"
        },
        {
          "range": [
            6728,
            6734
          ],
          "time": "04:08:22",
          "spans": [
            {
              "index": 6729,
              "start": 6,
              "end": 24
            },
            {
              "index": 6730,
              "start": 9,
              "end": 35
            },
            {
              "index": 6733,
              "start": 20,
              "end": 39
            }
          ],
          "observation": "Expone dos límites profesionales, proteger a quien informa y evitar cualquier coacción al recabar datos.",
          "support": "testimonio"
        }
      ],
      "twp312-edge-abc": [
        {
          "range": [
            405,
            411
          ],
          "time": "00:14:28",
          "spans": [
            {
              "index": 405,
              "start": 24,
              "end": 31
            },
            {
              "index": 406,
              "start": 0,
              "end": 20
            },
            {
              "index": 407,
              "start": 18,
              "end": 28
            }
          ],
          "observation": "El propio invitado identifica el medio y el área que dirige en el momento de la entrevista.",
          "support": "testimonio"
        }
      ],
      "twp312-koldo-garcia": [
        {
          "range": [
            2763,
            2772
          ],
          "time": "01:39:25",
          "spans": [
            {
              "index": 2765,
              "start": 0,
              "end": 10
            },
            {
              "index": 2765,
              "start": 11,
              "end": 16
            },
            {
              "index": 2766,
              "start": 23,
              "end": 38
            },
            {
              "index": 2767,
              "start": 0,
              "end": 25
            },
            {
              "index": 2770,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "Chicote presenta a Koldo como interlocutor de sus reportajes y cuenta cómo le comunicó su intención de publicar. El subtítulo altera la inicial del nombre.",
          "support": "testimonio"
        },
        {
          "range": [
            2908,
            2912
          ],
          "time": "01:44:42",
          "spans": [
            {
              "index": 2909,
              "start": 29,
              "end": 35
            },
            {
              "index": 2910,
              "start": 0,
              "end": 22
            },
            {
              "index": 2910,
              "start": 30,
              "end": 35
            }
          ],
          "observation": "El nombre se entiende por el cargo que le atribuye y su vínculo con Ábalos. Se conserva la grafía del subtítulo.",
          "support": "contexto"
        }
      ],
      "twp312-edge-koldo": [
        {
          "range": [
            2763,
            2772
          ],
          "time": "01:39:25",
          "spans": [
            {
              "index": 2765,
              "start": 0,
              "end": 10
            },
            {
              "index": 2765,
              "start": 11,
              "end": 16
            },
            {
              "index": 2766,
              "start": 23,
              "end": 38
            },
            {
              "index": 2767,
              "start": 0,
              "end": 25
            },
            {
              "index": 2770,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "Chicote presenta a Koldo como interlocutor de sus reportajes y cuenta cómo le comunicó su intención de publicar. El subtítulo altera la inicial del nombre.",
          "support": "testimonio"
        },
        {
          "range": [
            2908,
            2912
          ],
          "time": "01:44:42",
          "spans": [
            {
              "index": 2909,
              "start": 29,
              "end": 35
            },
            {
              "index": 2910,
              "start": 0,
              "end": 22
            },
            {
              "index": 2910,
              "start": 30,
              "end": 35
            }
          ],
          "observation": "El nombre se entiende por el cargo que le atribuye y su vínculo con Ábalos. Se conserva la grafía del subtítulo.",
          "support": "contexto"
        }
      ],
      "twp312-delcy-rodriguez": [
        {
          "range": [
            3249,
            3255
          ],
          "time": "01:57:31",
          "spans": [
            {
              "index": 3249,
              "start": 13,
              "end": 26
            },
            {
              "index": 3250,
              "start": 7,
              "end": 20
            },
            {
              "index": 3251,
              "start": 10,
              "end": 37
            },
            {
              "index": 3252,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El invitado atribuye a su propio trabajo la publicación de la noticia sobre el viaje de la vicepresidenta venezolana.",
          "support": "testimonio"
        },
        {
          "range": [
            3295,
            3301
          ],
          "time": "01:59:06",
          "spans": [
            {
              "index": 3296,
              "start": 18,
              "end": 25
            },
            {
              "index": 3297,
              "start": 6,
              "end": 29
            },
            {
              "index": 3298,
              "start": 30,
              "end": 34
            },
            {
              "index": 3299,
              "start": 0,
              "end": 9
            },
            {
              "index": 3299,
              "start": 16,
              "end": 33
            },
            {
              "index": 3300,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "La forma abreviada del nombre y el apellido se reparten entre dos líneas. El aeropuerto y el cargo completan la identificación dentro del relato.",
          "support": "testimonio"
        }
      ],
      "twp312-edge-delcy": [
        {
          "range": [
            3249,
            3255
          ],
          "time": "01:57:31",
          "spans": [
            {
              "index": 3249,
              "start": 13,
              "end": 26
            },
            {
              "index": 3250,
              "start": 7,
              "end": 20
            },
            {
              "index": 3251,
              "start": 10,
              "end": 37
            },
            {
              "index": 3252,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El invitado atribuye a su propio trabajo la publicación de la noticia sobre el viaje de la vicepresidenta venezolana.",
          "support": "testimonio"
        },
        {
          "range": [
            3295,
            3301
          ],
          "time": "01:59:06",
          "spans": [
            {
              "index": 3296,
              "start": 18,
              "end": 25
            },
            {
              "index": 3297,
              "start": 6,
              "end": 29
            },
            {
              "index": 3298,
              "start": 30,
              "end": 34
            },
            {
              "index": 3299,
              "start": 0,
              "end": 9
            },
            {
              "index": 3299,
              "start": 16,
              "end": 33
            },
            {
              "index": 3300,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "La forma abreviada del nombre y el apellido se reparten entre dos líneas. El aeropuerto y el cargo completan la identificación dentro del relato.",
          "support": "testimonio"
        }
      ],
      "twp312-edge-ucm-topic": [
        {
          "range": [
            3738,
            3746
          ],
          "time": "02:15:13",
          "spans": [
            {
              "index": 3738,
              "start": 22,
              "end": 28
            },
            {
              "index": 3739,
              "start": 0,
              "end": 11
            },
            {
              "index": 3742,
              "start": 18,
              "end": 29
            },
            {
              "index": 3743,
              "start": 0,
              "end": 21
            }
          ],
          "observation": "Chicote identifica la institución en la que sitúa la actividad docente y recuerda su propio vínculo académico.",
          "support": "contexto"
        },
        {
          "range": [
            3750,
            3756
          ],
          "time": "02:15:37",
          "spans": [
            {
              "index": 3751,
              "start": 0,
              "end": 6
            },
            {
              "index": 3751,
              "start": 23,
              "end": 30
            },
            {
              "index": 3752,
              "start": 26,
              "end": 33
            },
            {
              "index": 3753,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "En la continuación del relato sobre la universidad, distingue versiones sobre quién propuso la cátedra.",
          "support": "testimonio"
        },
        {
          "range": [
            3839,
            3849
          ],
          "time": "02:18:34",
          "spans": [
            {
              "index": 3841,
              "start": 0,
              "end": 23
            },
            {
              "index": 3843,
              "start": 0,
              "end": 18
            },
            {
              "index": 3846,
              "start": 25,
              "end": 35
            },
            {
              "index": 3847,
              "start": 0,
              "end": 8
            },
            {
              "index": 3848,
              "start": 27,
              "end": 38
            }
          ],
          "observation": "El periodista explica qué comunicación dice haber publicado para documentar la colaboración universitaria.",
          "support": "testimonio"
        }
      ],
      "twp312-miguel-bernad": [
        {
          "range": [
            3953,
            3960
          ],
          "time": "02:22:39",
          "spans": [
            {
              "index": 3953,
              "start": 26,
              "end": 39
            },
            {
              "index": 3954,
              "start": 0,
              "end": 17
            },
            {
              "index": 3958,
              "start": 0,
              "end": 23
            }
          ],
          "observation": "El diálogo identifica al dirigente con el sindicato. La referencia de contraste resuelve la grafía del apellido, transcrito con una letra adicional.",
          "support": "contexto"
        },
        {
          "range": [
            3968,
            3975
          ],
          "time": "02:23:10",
          "spans": [
            {
              "index": 3972,
              "start": 17,
              "end": 34
            },
            {
              "index": 3973,
              "start": 0,
              "end": 22
            }
          ],
          "observation": "El periodista atribuye al protagonista del relato la creación del sindicato y comenta el origen de su nombre.",
          "support": "testimonio"
        },
        {
          "range": [
            4002,
            4012
          ],
          "time": "02:24:29",
          "spans": [
            {
              "index": 4003,
              "start": 20,
              "end": 34
            },
            {
              "index": 4006,
              "start": 6,
              "end": 15
            },
            {
              "index": 4009,
              "start": 8,
              "end": 27
            },
            {
              "index": 4010,
              "start": 23,
              "end": 40
            },
            {
              "index": 4011,
              "start": 0,
              "end": 11
            }
          ],
          "observation": "Chicote explica cómo conoció a Bernad y describe la relación que dice haber mantenido con él como fuente.",
          "support": "testimonio"
        }
      ],
      "twp312-edge-bernard": [
        {
          "range": [
            3953,
            3960
          ],
          "time": "02:22:39",
          "spans": [
            {
              "index": 3953,
              "start": 26,
              "end": 39
            },
            {
              "index": 3954,
              "start": 0,
              "end": 17
            },
            {
              "index": 3958,
              "start": 0,
              "end": 23
            }
          ],
          "observation": "El diálogo identifica al dirigente con el sindicato. La referencia de contraste resuelve la grafía del apellido, transcrito con una letra adicional.",
          "support": "contexto"
        },
        {
          "range": [
            3968,
            3975
          ],
          "time": "02:23:10",
          "spans": [
            {
              "index": 3972,
              "start": 17,
              "end": 34
            },
            {
              "index": 3973,
              "start": 0,
              "end": 22
            }
          ],
          "observation": "El periodista atribuye al protagonista del relato la creación del sindicato y comenta el origen de su nombre.",
          "support": "testimonio"
        },
        {
          "range": [
            4002,
            4012
          ],
          "time": "02:24:29",
          "spans": [
            {
              "index": 4003,
              "start": 20,
              "end": 34
            },
            {
              "index": 4006,
              "start": 6,
              "end": 15
            },
            {
              "index": 4009,
              "start": 8,
              "end": 27
            },
            {
              "index": 4010,
              "start": 23,
              "end": 40
            },
            {
              "index": 4011,
              "start": 0,
              "end": 11
            }
          ],
          "observation": "Chicote explica cómo conoció a Bernad y describe la relación que dice haber mantenido con él como fuente.",
          "support": "testimonio"
        }
      ],
      "twp312-edge-bernad-org": [
        {
          "range": [
            3953,
            3960
          ],
          "time": "02:22:39",
          "spans": [
            {
              "index": 3953,
              "start": 26,
              "end": 39
            },
            {
              "index": 3954,
              "start": 0,
              "end": 17
            },
            {
              "index": 3958,
              "start": 0,
              "end": 23
            }
          ],
          "observation": "El diálogo identifica al dirigente con el sindicato. La referencia de contraste resuelve la grafía del apellido, transcrito con una letra adicional.",
          "support": "contexto"
        },
        {
          "range": [
            3968,
            3975
          ],
          "time": "02:23:10",
          "spans": [
            {
              "index": 3972,
              "start": 17,
              "end": 34
            },
            {
              "index": 3973,
              "start": 0,
              "end": 22
            }
          ],
          "observation": "El periodista atribuye al protagonista del relato la creación del sindicato y comenta el origen de su nombre.",
          "support": "testimonio"
        }
      ],
      "twp312-luis-pineda": [
        {
          "range": [
            4156,
            4160
          ],
          "time": "02:30:13",
          "spans": [
            {
              "index": 4156,
              "start": 21,
              "end": 25
            },
            {
              "index": 4156,
              "start": 28,
              "end": 39
            },
            {
              "index": 4158,
              "start": 0,
              "end": 31
            }
          ],
          "observation": "El invitado nombra a Pineda y describe la asociación, abreviada en los subtítulos. La denominación completa y el cargo se comprueban en la referencia externa.",
          "support": "mixta"
        }
      ],
      "twp312-ausbanc": [
        {
          "range": [
            4156,
            4160
          ],
          "time": "02:30:13",
          "spans": [
            {
              "index": 4156,
              "start": 21,
              "end": 25
            },
            {
              "index": 4156,
              "start": 28,
              "end": 39
            },
            {
              "index": 4158,
              "start": 0,
              "end": 31
            }
          ],
          "observation": "El invitado nombra a Pineda y describe la asociación, abreviada en los subtítulos. La denominación completa y el cargo se comprueban en la referencia externa.",
          "support": "mixta"
        },
        {
          "range": [
            4157,
            4168
          ],
          "time": "02:30:18",
          "spans": [
            {
              "index": 4158,
              "start": 0,
              "end": 31
            },
            {
              "index": 4160,
              "start": 0,
              "end": 26
            },
            {
              "index": 4164,
              "start": 19,
              "end": 35
            },
            {
              "index": 4165,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "El ejemplo explica el modelo de publicidad y las calificaciones que el entrevistado atribuye a las publicaciones de la asociación.",
          "support": "testimonio"
        }
      ],
      "twp312-edge-pineda": [
        {
          "range": [
            4156,
            4160
          ],
          "time": "02:30:13",
          "spans": [
            {
              "index": 4156,
              "start": 21,
              "end": 25
            },
            {
              "index": 4156,
              "start": 28,
              "end": 39
            },
            {
              "index": 4158,
              "start": 0,
              "end": 31
            }
          ],
          "observation": "El invitado nombra a Pineda y describe la asociación, abreviada en los subtítulos. La denominación completa y el cargo se comprueban en la referencia externa.",
          "support": "mixta"
        },
        {
          "range": [
            4157,
            4168
          ],
          "time": "02:30:18",
          "spans": [
            {
              "index": 4158,
              "start": 0,
              "end": 31
            },
            {
              "index": 4160,
              "start": 0,
              "end": 26
            },
            {
              "index": 4164,
              "start": 19,
              "end": 35
            },
            {
              "index": 4165,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "El ejemplo explica el modelo de publicidad y las calificaciones que el entrevistado atribuye a las publicaciones de la asociación.",
          "support": "testimonio"
        }
      ],
      "twp312-edge-pineda-ausbanc": [
        {
          "range": [
            4156,
            4160
          ],
          "time": "02:30:13",
          "spans": [
            {
              "index": 4156,
              "start": 21,
              "end": 25
            },
            {
              "index": 4156,
              "start": 28,
              "end": 39
            },
            {
              "index": 4158,
              "start": 0,
              "end": 31
            }
          ],
          "observation": "El invitado nombra a Pineda y describe la asociación, abreviada en los subtítulos. La denominación completa y el cargo se comprueban en la referencia externa.",
          "support": "mixta"
        }
      ],
      "twp312-francisco-correa": [
        {
          "range": [
            5940,
            5955
          ],
          "time": "03:38:43",
          "spans": [
            {
              "index": 5944,
              "start": 6,
              "end": 22
            },
            {
              "index": 5948,
              "start": 10,
              "end": 24
            },
            {
              "index": 5950,
              "start": 21,
              "end": 34
            },
            {
              "index": 5953,
              "start": 27,
              "end": 35
            },
            {
              "index": 5954,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "Chicote identifica al empresario y describe la función de intermediación que le atribuye en su reconstrucción de Gürtel.",
          "support": "testimonio"
        },
        {
          "range": [
            6006,
            6008
          ],
          "time": "03:41:11",
          "spans": [
            {
              "index": 6006,
              "start": 26,
              "end": 38
            },
            {
              "index": 6007,
              "start": 0,
              "end": 11
            }
          ],
          "observation": "El apellido y la función que le atribuye el periodista aparecen en dos subtítulos consecutivos.",
          "support": "contexto"
        }
      ],
      "twp312-edge-correa-case": [
        {
          "range": [
            5940,
            5955
          ],
          "time": "03:38:43",
          "spans": [
            {
              "index": 5944,
              "start": 6,
              "end": 22
            },
            {
              "index": 5948,
              "start": 10,
              "end": 24
            },
            {
              "index": 5950,
              "start": 21,
              "end": 34
            },
            {
              "index": 5953,
              "start": 27,
              "end": 35
            },
            {
              "index": 5954,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "Chicote identifica al empresario y describe la función de intermediación que le atribuye en su reconstrucción de Gürtel.",
          "support": "testimonio"
        },
        {
          "range": [
            6006,
            6008
          ],
          "time": "03:41:11",
          "spans": [
            {
              "index": 6006,
              "start": 26,
              "end": 38
            },
            {
              "index": 6007,
              "start": 0,
              "end": 11
            }
          ],
          "observation": "El apellido y la función que le atribuye el periodista aparecen en dos subtítulos consecutivos.",
          "support": "contexto"
        }
      ],
      "twp312-juan-jose-moreno": [
        {
          "range": [
            6090,
            6100
          ],
          "time": "03:44:14",
          "spans": [
            {
              "index": 6090,
              "start": 14,
              "end": 20
            },
            {
              "index": 6094,
              "start": 16,
              "end": 30
            },
            {
              "index": 6095,
              "start": 29,
              "end": 38
            },
            {
              "index": 6096,
              "start": 0,
              "end": 21
            },
            {
              "index": 6099,
              "start": 0,
              "end": 15
            }
          ],
          "observation": "Chicote identifica a los dos concejales al explicar el origen de Gürtel. Para Moreno usa la forma familiar Juanjo.",
          "support": "contexto"
        },
        {
          "range": [
            6118,
            6124
          ],
          "time": "03:45:13",
          "spans": [
            {
              "index": 6118,
              "start": 33,
              "end": 36
            },
            {
              "index": 6119,
              "start": 0,
              "end": 10
            },
            {
              "index": 6120,
              "start": 3,
              "end": 29
            },
            {
              "index": 6121,
              "start": 30,
              "end": 39
            },
            {
              "index": 6122,
              "start": 0,
              "end": 21
            }
          ],
          "observation": "La segunda mención explica el desacuerdo que, según Chicote, motivó la iniciativa de los concejales.",
          "support": "testimonio"
        }
      ],
      "twp312-edge-moreno-topic": [
        {
          "range": [
            6090,
            6100
          ],
          "time": "03:44:14",
          "spans": [
            {
              "index": 6090,
              "start": 14,
              "end": 20
            },
            {
              "index": 6094,
              "start": 16,
              "end": 30
            },
            {
              "index": 6095,
              "start": 29,
              "end": 38
            },
            {
              "index": 6096,
              "start": 0,
              "end": 21
            },
            {
              "index": 6099,
              "start": 0,
              "end": 15
            }
          ],
          "observation": "Chicote identifica a los dos concejales al explicar el origen de Gürtel. Para Moreno usa la forma familiar Juanjo.",
          "support": "contexto"
        },
        {
          "range": [
            6118,
            6124
          ],
          "time": "03:45:13",
          "spans": [
            {
              "index": 6118,
              "start": 33,
              "end": 36
            },
            {
              "index": 6119,
              "start": 0,
              "end": 10
            },
            {
              "index": 6120,
              "start": 3,
              "end": 29
            },
            {
              "index": 6121,
              "start": 30,
              "end": 39
            },
            {
              "index": 6122,
              "start": 0,
              "end": 21
            }
          ],
          "observation": "La segunda mención explica el desacuerdo que, según Chicote, motivó la iniciativa de los concejales.",
          "support": "testimonio"
        }
      ],
      "twp312-edge-penas-topic": [
        {
          "range": [
            6132,
            6143
          ],
          "time": "03:45:49",
          "spans": [
            {
              "index": 6132,
              "start": 27,
              "end": 37
            },
            {
              "index": 6138,
              "start": 9,
              "end": 18
            },
            {
              "index": 6139,
              "start": 10,
              "end": 39
            },
            {
              "index": 6140,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El invitado describe la relación personal y el momento en que Peñas empieza a registrar las conversaciones.",
          "support": "testimonio"
        },
        {
          "range": [
            6158,
            6163
          ],
          "time": "03:46:48",
          "spans": [
            {
              "index": 6159,
              "start": 0,
              "end": 11
            },
            {
              "index": 6159,
              "start": 12,
              "end": 24
            },
            {
              "index": 6159,
              "start": 29,
              "end": 39
            }
          ],
          "observation": "Al retomar el relato de las grabaciones, el periodista menciona a Peñas y al abogado que lo acompañaba.",
          "support": "testimonio"
        }
      ],
      "twp312-mocion-2018": [
        {
          "range": [
            2897,
            2900
          ],
          "time": "01:44:14",
          "spans": [
            {
              "index": 2897,
              "start": 28,
              "end": 37
            },
            {
              "index": 2898,
              "start": 0,
              "end": 14
            },
            {
              "index": 2898,
              "start": 21,
              "end": 37
            },
            {
              "index": 2899,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "La conversación sitúa el cambio de Gobierno en 2018. El día de la votación se comprueba en el registro del Congreso.",
          "support": "contexto"
        },
        {
          "range": [
            4416,
            4419
          ],
          "time": "02:40:34",
          "spans": [
            {
              "index": 4416,
              "start": 0,
              "end": 31
            },
            {
              "index": 4417,
              "start": 0,
              "end": 28
            }
          ],
          "observation": "Chicote vuelve a fechar la moción al contar en qué medio trabajaba entonces.",
          "support": "testimonio"
        },
        {
          "range": [
            4659,
            4662
          ],
          "time": "02:49:31",
          "spans": [
            {
              "index": 4660,
              "start": 14,
              "end": 38
            },
            {
              "index": 4661,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "El entrevistado concreta el mes al ordenar temporalmente sus publicaciones sobre el nuevo Gobierno.",
          "support": "contexto"
        },
        {
          "range": [
            6068,
            6080
          ],
          "time": "03:43:26",
          "spans": [
            {
              "index": 6068,
              "start": 22,
              "end": 33
            },
            {
              "index": 6071,
              "start": 22,
              "end": 39
            },
            {
              "index": 6076,
              "start": 29,
              "end": 38
            },
            {
              "index": 6077,
              "start": 0,
              "end": 9
            },
            {
              "index": 6079,
              "start": 0,
              "end": 31
            }
          ],
          "observation": "Chicote relaciona el debate de la moción con la sentencia de Gürtel. Su valoración política y el registro parlamentario tienen alcances distintos.",
          "support": "mixta"
        }
      ],
      "twp312-edge-censure": [
        {
          "range": [
            6068,
            6080
          ],
          "time": "03:43:26",
          "spans": [
            {
              "index": 6068,
              "start": 22,
              "end": 33
            },
            {
              "index": 6071,
              "start": 22,
              "end": 39
            },
            {
              "index": 6076,
              "start": 29,
              "end": 38
            },
            {
              "index": 6077,
              "start": 0,
              "end": 9
            },
            {
              "index": 6079,
              "start": 0,
              "end": 31
            }
          ],
          "observation": "Chicote relaciona el debate de la moción con la sentencia de Gürtel. Su valoración política y el registro parlamentario tienen alcances distintos.",
          "support": "mixta"
        },
        {
          "range": [
            6085,
            6092
          ],
          "time": "03:44:03",
          "spans": [
            {
              "index": 6086,
              "start": 0,
              "end": 9
            },
            {
              "index": 6087,
              "start": 26,
              "end": 35
            },
            {
              "index": 6088,
              "start": 0,
              "end": 7
            },
            {
              "index": 6089,
              "start": 4,
              "end": 25
            },
            {
              "index": 6090,
              "start": 14,
              "end": 20
            }
          ],
          "observation": "En el cierre del argumento, el invitado enlaza el fallo con el relevo de Gobierno. Se conserva la atribución de esa interpretación.",
          "support": "testimonio"
        }
      ]
    },
    "ideas": [
      {
        "id": "idea-f07-rev-propiedad",
        "title": "Un cambio de propietario obliga a fechar las comparaciones entre etapas de un periódico",
        "statement": "El ejemplo del Washington Post enlaza a su propietario actual con el recuerdo de Watergate. Para atribuir una línea editorial a un dueño resulta decisivo comprobar a qué etapa corresponde cada decisión.",
        "kind": "concepto",
        "domain": "Historia del periodismo",
        "status": "marco_analitico",
        "origin": "desglose_editorial",
        "source": {
          "sourceId": "F07",
          "title": "The Wild Project #312 - Javi Chicote | Guantánamo, espías y corrupción",
          "location": "00:52:15–00:52:29",
          "exactQuote": false
        },
        "inquiry": "¿Quién era propietario y qué equipo dirigía la redacción en la fecha investigada?",
        "evidence": [
          {
            "sourceId": "F07",
            "anchor": "00:52:15–00:52:29",
            "segmentRange": [
              1483,
              1491
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "El invitado pasa de la propiedad actual del periódico a una investigación realizada bajo otra dirección."
          }
        ]
      }
    ],
    "links": [
      {
        "id": "r-f07-rev-propiedad",
        "from": "idea-f07-rev-propiedad",
        "to": "idea-0328",
        "kind": "complementa",
        "note": "Atribuir un alineamiento político al propietario exige situar cada decisión en su periodo.",
        "strength": "conceptual",
        "evidence": [
          {
            "sourceId": "F07",
            "anchor": "00:52:15–00:52:29",
            "segmentRange": [
              1483,
              1491
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "El invitado pasa de la propiedad actual del periódico a una investigación realizada bajo otra dirección."
          }
        ]
      }
    ],
    "decisions": [
      {
        "name": "Donald Trump",
        "id": "on-donald-trump",
        "disposition": "alta en la fuente",
        "occurrences": 6
      },
      {
        "name": "Elon Musk",
        "id": "on-elon-musk",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Felipe González",
        "id": "on-felipe-gonzalez",
        "disposition": "alta en la fuente",
        "occurrences": 5
      },
      {
        "name": "Nicolás Maduro",
        "id": "on-nicolas-maduro",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "José Manuel Villarejo",
        "id": "cv26-villarejo",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Santos Cerdán",
        "id": "cv26-santos-cerdan",
        "disposition": "alta en la fuente",
        "occurrences": 2
      },
      {
        "name": "Risto Mejide",
        "id": "cv26-risto-mejide",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Adolfo Suárez",
        "id": "cv26-suarez",
        "disposition": "alta en la fuente",
        "occurrences": 2
      },
      {
        "name": "Luis Roldán",
        "id": "twp312-luis-roldan",
        "disposition": "variante",
        "occurrences": 1
      },
      {
        "name": "Sofía de Grecia",
        "id": "rv145-sofia",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Blas Piñar",
        "id": "rv145-blas-pinar",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "David Jiménez",
        "id": "f75-david-jimenez",
        "disposition": "alta en la fuente",
        "occurrences": 6
      },
      {
        "name": "Torcuato Fernández-Miranda",
        "id": "f78-torcuato",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Óscar Puente",
        "id": "f79-oscar-puente",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Carlos Cuerpo",
        "id": "f79-carlos-cuerpo",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Felipe VI",
        "id": "sf1821-felipe-vi",
        "disposition": "alta en la fuente",
        "occurrences": 3
      },
      {
        "name": "Fidel Castro",
        "id": "sf1821-fidel-castro",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Richard Nixon",
        "id": "sf1821-richard-nixon",
        "disposition": "alta en la fuente",
        "occurrences": 3
      },
      {
        "name": "Jeff Bezos",
        "id": "sf1821-jeff-bezos",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Isabel Díaz Ayuso",
        "id": "f80-isabel-diaz-ayuso",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Yolanda Díaz",
        "id": "f82-yolanda-diaz",
        "disposition": "alta en la fuente",
        "occurrences": 1
      }
    ],
    "passageAudit": true,
    "documentNotes": {
      "study-v7-guantanamo-primeros-detenidos-2002": "El reportaje relata la visita de Chicote a Guantánamo. La fecha y el número de los primeros detenidos proceden de la historia institucional de la base.",
      "study-v7-premio-chicote-apm-2019": "La fecha y la denominación del premio figuran en el anuncio de la asociación profesional. No se identifica una intervención que relate esa concesión."
    }
  },
  "08": {
    "metadata": {
      "id": "vaquero-67-villarejo-2025-10",
      "title": "VILLAREJO DESTAPA TODA la VERDAD sobre MADURO, ZAPATERO e IGLESIAS | Comisario Villarejo #67",
      "url": "https://www.youtube.com/watch?v=i4aTDf0yBac",
      "publishedAt": ""
    },
    "nodes": [
      {
        "id": "on-donald-trump",
        "name": "Donald Trump",
        "kind": "Persona",
        "subtitle": "Persona · F08",
        "note": "Trump aparece en el comentario sobre un indulto y, después, en una opinión del invitado sobre su personalidad.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "on-pedro-sanchez",
        "name": "Pedro Sánchez",
        "kind": "Persona",
        "subtitle": "Persona · F08",
        "note": "El invitado se refiere a Sánchez en su valoración de la política española.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "on-felipe-gonzalez",
        "name": "Felipe González",
        "kind": "Persona",
        "subtitle": "Persona · F08",
        "note": "El invitado recuerda conversaciones con González sobre la organización de la Policía.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "vf150-alberto-saiz",
        "name": "Alberto Saiz",
        "kind": "Persona",
        "subtitle": "Persona · F08",
        "note": "El apellido de Saiz figura con tilde en el subtítulo. La referencia a su cargo permite resolver la variante.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "cv26-florentino",
        "name": "Florentino Pérez",
        "kind": "Persona",
        "subtitle": "Persona · F08",
        "note": "El invitado menciona una denuncia que atribuye a Pérez. El pasaje por sí solo no acredita los hechos denunciados.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "cv26-carrillo",
        "name": "Santiago Carrillo",
        "kind": "Persona",
        "subtitle": "Persona · F08",
        "note": "Villarejo dice que comió con Carrillo y recuerda un apoyo recibido durante una huelga.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "cv26-curiel",
        "name": "Enrique Curiel",
        "kind": "Persona",
        "subtitle": "Persona · F08",
        "note": "El invitado identifica a Curiel como interlocutor de confianza en sus contactos políticos.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "f50-napoleon",
        "name": "Napoleón Bonaparte",
        "kind": "Persona",
        "subtitle": "Persona · F08",
        "note": "El invitado menciona a Napoleón al recordar el recorrido de Fouché durante los cambios de régimen en Francia.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "libro-conde-montecristo-revolucion-francesa",
        "name": "Revolución francesa",
        "kind": "Acontecimiento",
        "subtitle": "Acontecimiento · F08",
        "note": "La Revolución francesa aparece como referencia histórica en una analogía sobre el servicio a gobiernos distintos.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "f08-joseph-fouche",
        "name": "Joseph Fouché",
        "kind": "Persona",
        "subtitle": "Persona · F08",
        "note": "El subtítulo deforma el apellido. El cargo policial, la referencia a Francia y la mención de Napoleón permiten identificar al ministro con la ficha de la Asamblea Nacional francesa.",
        "claimStatus": "identificacion_contextual",
        "referenceOnly": true,
        "source": "https://www2.assemblee-nationale.fr/sycomore/fiche/10237"
      }
    ],
    "edges": [
      {
        "id": "f08-rev-trump",
        "a": "f08-episode",
        "b": "on-donald-trump",
        "type": "Mención en el episodio",
        "note": "Trump aparece en el comentario sobre un indulto y, después, en una opinión del invitado sobre su personalidad.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f08-rev-sanchez",
        "a": "f08-episode",
        "b": "on-pedro-sanchez",
        "type": "Mención en el episodio",
        "note": "El invitado se refiere a Sánchez en su valoración de la política española.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f08-rev-saiz",
        "a": "f08-episode",
        "b": "vf150-alberto-saiz",
        "type": "Mención en el episodio",
        "note": "El apellido de Saiz figura con tilde en el subtítulo. La referencia a su cargo permite resolver la variante.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f08-rev-perez",
        "a": "f08-episode",
        "b": "cv26-florentino",
        "type": "Mención en el episodio",
        "note": "El invitado menciona una denuncia que atribuye a Pérez. El pasaje por sí solo no acredita los hechos denunciados.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f08-rev-gonzalez",
        "a": "f08-villarejo",
        "b": "on-felipe-gonzalez",
        "type": "Cena relatada por el entrevistado",
        "note": "Villarejo rememora una conversación sobre la Policía al comienzo de la etapa socialista.",
        "confidence": "documentado",
        "claimStatus": "testimonio"
      },
      {
        "id": "f08-rev-carrillo",
        "a": "f08-villarejo",
        "b": "cv26-carrillo",
        "type": "Encuentro recordado por el invitado",
        "note": "Villarejo relata un encuentro con Carrillo y lo sitúa en el contexto de su actividad sindical.",
        "confidence": "documentado",
        "claimStatus": "testimonio"
      },
      {
        "id": "f08-rev-curiel",
        "a": "f08-villarejo",
        "b": "cv26-curiel",
        "type": "Interlocución descrita por el invitado",
        "note": "El entrevistado presenta a Curiel como una vía de contacto en el entorno de Carrillo.",
        "confidence": "documentado",
        "claimStatus": "testimonio"
      },
      {
        "id": "f08-rev-napoleon",
        "a": "f08-joseph-fouche",
        "b": "f50-napoleon",
        "type": "Ejemplo sobre continuidad política",
        "note": "La entrevista utiliza la carrera de Fouché como ejemplo de adaptación al poder de Bonaparte. La biografía parlamentaria aporta el contexto histórico.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "f08-rev-revolucion",
        "a": "f08-joseph-fouche",
        "b": "libro-conde-montecristo-revolucion-francesa",
        "type": "Periodo citado en la comparación",
        "note": "El ejemplo comienza con la Revolución francesa y se prolonga hasta la etapa napoleónica. El pasaje resume una trayectoria.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      }
    ],
    "passages": {
      "on-donald-trump": [
        {
          "range": [
            754,
            755
          ],
          "time": "00:31:42",
          "spans": [
            {
              "index": 754,
              "start": 21,
              "end": 33
            }
          ],
          "observation": "Trump aparece en el comentario sobre un indulto y, después, en una opinión del invitado sobre su personalidad."
        },
        {
          "range": [
            762,
            764
          ],
          "time": "00:32:00",
          "spans": [
            {
              "index": 762,
              "start": 29,
              "end": 35
            },
            {
              "index": 763,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "Trump aparece en el comentario sobre un indulto y, después, en una opinión del invitado sobre su personalidad."
        }
      ],
      "on-pedro-sanchez": [
        {
          "range": [
            201,
            202
          ],
          "time": "00:08:17",
          "spans": [
            {
              "index": 201,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "La mención se refiere al equipo de una campaña electoral."
        },
        {
          "range": [
            479,
            480
          ],
          "time": "00:19:59",
          "spans": [
            {
              "index": 479,
              "start": 6,
              "end": 19
            }
          ],
          "observation": "El invitado se refiere a Sánchez en su valoración de la política española."
        },
        {
          "range": [
            902,
            903
          ],
          "time": "00:37:27",
          "spans": [
            {
              "index": 902,
              "start": 10,
              "end": 23
            }
          ],
          "observation": "El invitado se refiere a Sánchez en su valoración de la política española."
        },
        {
          "range": [
            924,
            925
          ],
          "time": "00:38:34",
          "spans": [
            {
              "index": 924,
              "start": 21,
              "end": 34
            }
          ],
          "observation": "El invitado se refiere a Sánchez en su valoración de la política española."
        },
        {
          "range": [
            928,
            929
          ],
          "time": "00:38:43",
          "spans": [
            {
              "index": 928,
              "start": 13,
              "end": 26
            }
          ],
          "observation": "Villarejo afirma que Sánchez lo nombró en una intervención. Se conserva la atribución."
        }
      ],
      "on-felipe-gonzalez": [
        {
          "range": [
            1421,
            1422
          ],
          "time": "00:58:23",
          "spans": [
            {
              "index": 1421,
              "start": 4,
              "end": 19
            }
          ],
          "observation": "El invitado recuerda conversaciones con González sobre la organización de la Policía."
        },
        {
          "range": [
            1523,
            1524
          ],
          "time": "01:02:23",
          "spans": [
            {
              "index": 1523,
              "start": 3,
              "end": 18
            }
          ],
          "observation": "El invitado recuerda conversaciones con González sobre la organización de la Policía."
        },
        {
          "range": [
            1610,
            1611
          ],
          "time": "01:06:05",
          "spans": [
            {
              "index": 1610,
              "start": 0,
              "end": 15
            }
          ],
          "observation": "El invitado recuerda conversaciones con González sobre la organización de la Policía."
        }
      ],
      "vf150-alberto-saiz": [
        {
          "range": [
            1283,
            1284
          ],
          "time": "00:52:48",
          "spans": [
            {
              "index": 1283,
              "start": 15,
              "end": 27
            }
          ],
          "observation": "El apellido de Saiz figura con tilde en el subtítulo. La referencia a su cargo permite resolver la variante."
        }
      ],
      "f08-iglesias": [
        {
          "range": [
            65,
            66
          ],
          "time": "00:02:30",
          "spans": [
            {
              "index": 65,
              "start": 13,
              "end": 27
            }
          ],
          "observation": "La forma breve remite a la persona identificada en la ficha como Pablo Iglesias Turrión."
        },
        {
          "range": [
            176,
            177
          ],
          "time": "00:07:13",
          "spans": [
            {
              "index": 176,
              "start": 9,
              "end": 23
            }
          ],
          "observation": "La forma breve remite a la persona identificada en la ficha como Pablo Iglesias Turrión."
        },
        {
          "range": [
            251,
            252
          ],
          "time": "00:10:31",
          "spans": [
            {
              "index": 251,
              "start": 23,
              "end": 37
            }
          ],
          "observation": "La forma breve remite a la persona identificada en la ficha como Pablo Iglesias Turrión."
        },
        {
          "range": [
            463,
            464
          ],
          "time": "00:19:16",
          "spans": [
            {
              "index": 463,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "La alusión distingue lo que Villarejo afirma conocer de primera mano de sus conjeturas sobre la campaña."
        },
        {
          "range": [
            1248,
            1249
          ],
          "time": "00:51:16",
          "spans": [
            {
              "index": 1248,
              "start": 9,
              "end": 23
            }
          ],
          "observation": "El invitado vuelve a mencionar a Iglesias al hablar del informe PISA."
        },
        {
          "range": [
            176,
            182
          ],
          "time": "00:07:13",
          "spans": [
            {
              "index": 176,
              "start": 9,
              "end": 23
            },
            {
              "index": 177,
              "start": 0,
              "end": 18
            },
            {
              "index": 180,
              "start": 0,
              "end": 26
            }
          ],
          "observation": "Se discute el sentido de una respuesta en una entrevista previa. La identidad completa figura en la ficha promocional."
        }
      ],
      "cv26-florentino": [
        {
          "range": [
            2071,
            2072
          ],
          "time": "01:24:35",
          "spans": [
            {
              "index": 2071,
              "start": 13,
              "end": 29
            }
          ],
          "observation": "El invitado menciona una denuncia que atribuye a Pérez. El pasaje por sí solo no acredita los hechos denunciados."
        }
      ],
      "cv26-carrillo": [
        {
          "range": [
            1317,
            1318
          ],
          "time": "00:54:10",
          "spans": [
            {
              "index": 1317,
              "start": 20,
              "end": 37
            }
          ],
          "observation": "Villarejo dice que comió con Carrillo y recuerda un apoyo recibido durante una huelga."
        }
      ],
      "cv26-curiel": [
        {
          "range": [
            1358,
            1359
          ],
          "time": "00:55:48",
          "spans": [
            {
              "index": 1358,
              "start": 4,
              "end": 18
            }
          ],
          "observation": "El invitado identifica a Curiel como interlocutor de confianza en sus contactos políticos."
        }
      ],
      "f08-rev-trump": [
        {
          "range": [
            754,
            755
          ],
          "time": "00:31:42",
          "spans": [
            {
              "index": 754,
              "start": 21,
              "end": 33
            }
          ],
          "observation": "Trump aparece en el comentario sobre un indulto y, después, en una opinión del invitado sobre su personalidad."
        },
        {
          "range": [
            762,
            764
          ],
          "time": "00:32:00",
          "spans": [
            {
              "index": 762,
              "start": 29,
              "end": 35
            },
            {
              "index": 763,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "Trump aparece en el comentario sobre un indulto y, después, en una opinión del invitado sobre su personalidad."
        }
      ],
      "f08-rev-sanchez": [
        {
          "range": [
            201,
            202
          ],
          "time": "00:08:17",
          "spans": [
            {
              "index": 201,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "La mención se refiere al equipo de una campaña electoral."
        },
        {
          "range": [
            479,
            480
          ],
          "time": "00:19:59",
          "spans": [
            {
              "index": 479,
              "start": 6,
              "end": 19
            }
          ],
          "observation": "El invitado se refiere a Sánchez en su valoración de la política española."
        },
        {
          "range": [
            902,
            903
          ],
          "time": "00:37:27",
          "spans": [
            {
              "index": 902,
              "start": 10,
              "end": 23
            }
          ],
          "observation": "El invitado se refiere a Sánchez en su valoración de la política española."
        },
        {
          "range": [
            924,
            925
          ],
          "time": "00:38:34",
          "spans": [
            {
              "index": 924,
              "start": 21,
              "end": 34
            }
          ],
          "observation": "El invitado se refiere a Sánchez en su valoración de la política española."
        },
        {
          "range": [
            928,
            929
          ],
          "time": "00:38:43",
          "spans": [
            {
              "index": 928,
              "start": 13,
              "end": 26
            }
          ],
          "observation": "Villarejo afirma que Sánchez lo nombró en una intervención. Se conserva la atribución."
        }
      ],
      "f08-rev-saiz": [
        {
          "range": [
            1283,
            1284
          ],
          "time": "00:52:48",
          "spans": [
            {
              "index": 1283,
              "start": 15,
              "end": 27
            }
          ],
          "observation": "El apellido de Saiz figura con tilde en el subtítulo. La referencia a su cargo permite resolver la variante."
        }
      ],
      "f08-rev-perez": [
        {
          "range": [
            2071,
            2072
          ],
          "time": "01:24:35",
          "spans": [
            {
              "index": 2071,
              "start": 13,
              "end": 29
            }
          ],
          "observation": "El invitado menciona una denuncia que atribuye a Pérez. El pasaje por sí solo no acredita los hechos denunciados."
        }
      ],
      "f08-rev-gonzalez": [
        {
          "range": [
            1419,
            1426
          ],
          "time": "00:58:14",
          "spans": [
            {
              "index": 1419,
              "start": 0,
              "end": 7
            },
            {
              "index": 1420,
              "start": 33,
              "end": 37
            },
            {
              "index": 1421,
              "start": 4,
              "end": 19
            }
          ],
          "observation": "La identidad del interlocutor y la ocasión proceden del propio relato del invitado."
        }
      ],
      "f08-rev-carrillo": [
        {
          "range": [
            1316,
            1322
          ],
          "time": "00:54:06",
          "spans": [
            {
              "index": 1317,
              "start": 9,
              "end": 37
            },
            {
              "index": 1320,
              "start": 0,
              "end": 6
            },
            {
              "index": 1321,
              "start": 3,
              "end": 20
            }
          ],
          "observation": "El invitado dice haber tenido un encuentro personal y evoca el apoyo recibido durante una huelga."
        }
      ],
      "f08-rev-curiel": [
        {
          "range": [
            1355,
            1362
          ],
          "time": "00:55:39",
          "spans": [
            {
              "index": 1357,
              "start": 5,
              "end": 17
            },
            {
              "index": 1358,
              "start": 4,
              "end": 18
            },
            {
              "index": 1361,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "El entrevistado identifica a Curiel como intermediario. El pasaje distingue el interlocutor habitual de la persona de la que se está hablando."
        }
      ],
      "f08-edge-iglesias": [
        {
          "range": [
            176,
            182
          ],
          "time": "00:07:13",
          "spans": [
            {
              "index": 176,
              "start": 9,
              "end": 23
            },
            {
              "index": 177,
              "start": 0,
              "end": 18
            },
            {
              "index": 180,
              "start": 0,
              "end": 26
            }
          ],
          "observation": "Se discute el sentido de una respuesta en una entrevista previa. La identidad completa figura en la ficha promocional."
        }
      ],
      "f08-maduro": [
        {
          "range": [
            14,
            15
          ],
          "time": "00:00:35",
          "spans": [
            {
              "index": 14,
              "start": 27,
              "end": 33
            }
          ],
          "observation": "Además de la referencia promocional, el nombre se pronuncia en la conversación. Esta mención por sí sola no prueba una relación con las demás personas citadas."
        },
        {
          "range": [
            6,
            11
          ],
          "time": "00:00:16",
          "spans": [
            {
              "index": 6,
              "start": 13,
              "end": 34
            },
            {
              "index": 7,
              "start": 0,
              "end": 6
            },
            {
              "index": 7,
              "start": 12,
              "end": 31
            },
            {
              "index": 8,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El avance presenta una pregunta sobre la continuidad de Maduro y la predicción del invitado.",
          "support": "testimonio"
        },
        {
          "range": [
            695,
            698
          ],
          "time": "00:29:13",
          "spans": [
            {
              "index": 695,
              "start": 12,
              "end": 38
            },
            {
              "index": 696,
              "start": 12,
              "end": 25
            },
            {
              "index": 697,
              "start": 0,
              "end": 19
            }
          ],
          "observation": "La respuesta formula una previsión y conserva la expresión de probabilidad del entrevistado.",
          "support": "testimonio"
        }
      ],
      "f08-edge-maduro": [
        {
          "range": [
            14,
            15
          ],
          "time": "00:00:35",
          "spans": [
            {
              "index": 14,
              "start": 27,
              "end": 33
            }
          ],
          "observation": "Además de la referencia promocional, el nombre se pronuncia en la conversación. Esta mención por sí sola no prueba una relación con las demás personas citadas."
        },
        {
          "range": [
            6,
            11
          ],
          "time": "00:00:16",
          "spans": [
            {
              "index": 6,
              "start": 13,
              "end": 34
            },
            {
              "index": 7,
              "start": 0,
              "end": 6
            },
            {
              "index": 7,
              "start": 12,
              "end": 31
            },
            {
              "index": 8,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El avance presenta una pregunta sobre la continuidad de Maduro y la predicción del invitado.",
          "support": "testimonio"
        },
        {
          "range": [
            695,
            698
          ],
          "time": "00:29:13",
          "spans": [
            {
              "index": 695,
              "start": 12,
              "end": 38
            },
            {
              "index": 696,
              "start": 12,
              "end": 25
            },
            {
              "index": 697,
              "start": 0,
              "end": 19
            }
          ],
          "observation": "La respuesta formula una previsión y conserva la expresión de probabilidad del entrevistado.",
          "support": "testimonio"
        },
        {
          "range": [
            811,
            819
          ],
          "time": "00:33:58",
          "spans": [
            {
              "index": 812,
              "start": 27,
              "end": 33
            },
            {
              "index": 813,
              "start": 0,
              "end": 6
            },
            {
              "index": 813,
              "start": 9,
              "end": 36
            },
            {
              "index": 815,
              "start": 4,
              "end": 23
            },
            {
              "index": 817,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "El presentador plantea un escenario hipotético y el invitado matiza su respuesta. La pregunta vincula dos temas de la entrevista y no acredita una operación conjunta.",
          "support": "testimonio"
        }
      ],
      "f08-zapatero": [
        {
          "range": [
            15,
            16
          ],
          "time": "00:00:37",
          "spans": [
            {
              "index": 15,
              "start": 15,
              "end": 23
            }
          ],
          "observation": "Además de la referencia promocional, el nombre se pronuncia en la conversación. Esta mención por sí sola no prueba una relación con las demás personas citadas."
        },
        {
          "range": [
            811,
            819
          ],
          "time": "00:33:58",
          "spans": [
            {
              "index": 812,
              "start": 27,
              "end": 33
            },
            {
              "index": 813,
              "start": 0,
              "end": 6
            },
            {
              "index": 813,
              "start": 9,
              "end": 36
            },
            {
              "index": 815,
              "start": 4,
              "end": 23
            },
            {
              "index": 817,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "El presentador plantea un escenario hipotético y el invitado matiza su respuesta. La pregunta vincula dos temas de la entrevista y no acredita una operación conjunta.",
          "support": "testimonio"
        },
        {
          "range": [
            842,
            855
          ],
          "time": "00:35:04",
          "spans": [
            {
              "index": 842,
              "start": 30,
              "end": 38
            },
            {
              "index": 843,
              "start": 0,
              "end": 5
            },
            {
              "index": 843,
              "start": 19,
              "end": 32
            },
            {
              "index": 850,
              "start": 0,
              "end": 33
            },
            {
              "index": 851,
              "start": 33,
              "end": 39
            },
            {
              "index": 852,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "Villarejo relata el contenido de una comunicación que dice haber visto y rectifica el nombre al hablar. El pasaje conserva la rectificación y la atribución indirecta.",
          "support": "testimonio"
        }
      ],
      "f08-edge-zapatero": [
        {
          "range": [
            15,
            16
          ],
          "time": "00:00:37",
          "spans": [
            {
              "index": 15,
              "start": 15,
              "end": 23
            }
          ],
          "observation": "Además de la referencia promocional, el nombre se pronuncia en la conversación. Esta mención por sí sola no prueba una relación con las demás personas citadas."
        },
        {
          "range": [
            811,
            819
          ],
          "time": "00:33:58",
          "spans": [
            {
              "index": 812,
              "start": 27,
              "end": 33
            },
            {
              "index": 813,
              "start": 0,
              "end": 6
            },
            {
              "index": 813,
              "start": 9,
              "end": 36
            },
            {
              "index": 815,
              "start": 4,
              "end": 23
            },
            {
              "index": 817,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "El presentador plantea un escenario hipotético y el invitado matiza su respuesta. La pregunta vincula dos temas de la entrevista y no acredita una operación conjunta.",
          "support": "testimonio"
        },
        {
          "range": [
            842,
            855
          ],
          "time": "00:35:04",
          "spans": [
            {
              "index": 842,
              "start": 30,
              "end": 38
            },
            {
              "index": 843,
              "start": 0,
              "end": 5
            },
            {
              "index": 843,
              "start": 19,
              "end": 32
            },
            {
              "index": 850,
              "start": 0,
              "end": 33
            },
            {
              "index": 851,
              "start": 33,
              "end": 39
            },
            {
              "index": 852,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "Villarejo relata el contenido de una comunicación que dice haber visto y rectifica el nombre al hablar. El pasaje conserva la rectificación y la atribución indirecta.",
          "support": "testimonio"
        }
      ],
      "f08-podemos": [
        {
          "range": [
            400,
            401
          ],
          "time": "00:16:13",
          "spans": [
            {
              "index": 400,
              "start": 10,
              "end": 17
            }
          ],
          "observation": "Además de la referencia promocional, el nombre se pronuncia en la conversación. Esta mención por sí sola no prueba una relación con las demás personas citadas."
        },
        {
          "range": [
            0,
            6
          ],
          "time": "00:00:00",
          "spans": [
            {
              "index": 0,
              "start": 7,
              "end": 23
            },
            {
              "index": 1,
              "start": 0,
              "end": 9
            },
            {
              "index": 2,
              "start": 33,
              "end": 38
            },
            {
              "index": 3,
              "start": 0,
              "end": 11
            },
            {
              "index": 3,
              "start": 19,
              "end": 38
            }
          ],
          "observation": "En el avance, Villarejo afirma haber recibido información sobre reuniones. En este pasaje habla de contactos, sin citar el procedimiento sobre financiación.",
          "support": "testimonio"
        },
        {
          "range": [
            396,
            412
          ],
          "time": "00:16:00",
          "spans": [
            {
              "index": 396,
              "start": 26,
              "end": 30
            },
            {
              "index": 397,
              "start": 0,
              "end": 11
            },
            {
              "index": 398,
              "start": 0,
              "end": 9
            },
            {
              "index": 400,
              "start": 0,
              "end": 17
            },
            {
              "index": 400,
              "start": 18,
              "end": 38
            },
            {
              "index": 408,
              "start": 17,
              "end": 33
            },
            {
              "index": 409,
              "start": 0,
              "end": 10
            }
          ],
          "observation": "El entrevistado amplía el relato sobre supuestas reuniones en Venezuela. La providencia judicial recogida en el contexto de la fuente trata una cuestión distinta.",
          "support": "testimonio"
        },
        {
          "range": [
            468,
            477
          ],
          "time": "00:19:30",
          "spans": [
            {
              "index": 469,
              "start": 11,
              "end": 22
            },
            {
              "index": 469,
              "start": 29,
              "end": 33
            },
            {
              "index": 470,
              "start": 0,
              "end": 8
            },
            {
              "index": 474,
              "start": 0,
              "end": 38
            }
          ],
          "observation": "Villarejo reproduce un consejo que dice haber dado ante una posible extradición. El pasaje permite identificar al partido y al interlocutor, sin acreditar el contenido de la información.",
          "support": "testimonio"
        },
        {
          "range": [
            624,
            630
          ],
          "time": "00:26:06",
          "spans": [
            {
              "index": 624,
              "start": 0,
              "end": 4
            },
            {
              "index": 625,
              "start": 3,
              "end": 8
            },
            {
              "index": 626,
              "start": 0,
              "end": 9
            },
            {
              "index": 627,
              "start": 20,
              "end": 37
            },
            {
              "index": 628,
              "start": 30,
              "end": 38
            }
          ],
          "observation": "El invitado atribuye a Hugo datos sobre los asistentes a reuniones. La frase resulta insuficiente para deducir una transferencia de dinero.",
          "support": "testimonio"
        }
      ],
      "f08-edge-podemos": [
        {
          "range": [
            400,
            401
          ],
          "time": "00:16:13",
          "spans": [
            {
              "index": 400,
              "start": 10,
              "end": 17
            }
          ],
          "observation": "Además de la referencia promocional, el nombre se pronuncia en la conversación. Esta mención por sí sola no prueba una relación con las demás personas citadas."
        },
        {
          "range": [
            0,
            6
          ],
          "time": "00:00:00",
          "spans": [
            {
              "index": 0,
              "start": 7,
              "end": 23
            },
            {
              "index": 1,
              "start": 0,
              "end": 9
            },
            {
              "index": 2,
              "start": 33,
              "end": 38
            },
            {
              "index": 3,
              "start": 0,
              "end": 11
            },
            {
              "index": 3,
              "start": 19,
              "end": 38
            }
          ],
          "observation": "En el avance, Villarejo afirma haber recibido información sobre reuniones. En este pasaje habla de contactos, sin citar el procedimiento sobre financiación.",
          "support": "testimonio"
        },
        {
          "range": [
            396,
            412
          ],
          "time": "00:16:00",
          "spans": [
            {
              "index": 396,
              "start": 26,
              "end": 30
            },
            {
              "index": 397,
              "start": 0,
              "end": 11
            },
            {
              "index": 398,
              "start": 0,
              "end": 9
            },
            {
              "index": 400,
              "start": 0,
              "end": 17
            },
            {
              "index": 400,
              "start": 18,
              "end": 38
            },
            {
              "index": 408,
              "start": 17,
              "end": 33
            },
            {
              "index": 409,
              "start": 0,
              "end": 10
            }
          ],
          "observation": "El entrevistado amplía el relato sobre supuestas reuniones en Venezuela. La providencia judicial recogida en el contexto de la fuente trata una cuestión distinta.",
          "support": "testimonio"
        },
        {
          "range": [
            468,
            477
          ],
          "time": "00:19:30",
          "spans": [
            {
              "index": 469,
              "start": 11,
              "end": 22
            },
            {
              "index": 469,
              "start": 29,
              "end": 33
            },
            {
              "index": 470,
              "start": 0,
              "end": 8
            },
            {
              "index": 474,
              "start": 0,
              "end": 38
            }
          ],
          "observation": "Villarejo reproduce un consejo que dice haber dado ante una posible extradición. El pasaje permite identificar al partido y al interlocutor, sin acreditar el contenido de la información.",
          "support": "testimonio"
        },
        {
          "range": [
            624,
            630
          ],
          "time": "00:26:06",
          "spans": [
            {
              "index": 624,
              "start": 0,
              "end": 4
            },
            {
              "index": 625,
              "start": 3,
              "end": 8
            },
            {
              "index": 626,
              "start": 0,
              "end": 9
            },
            {
              "index": 627,
              "start": 20,
              "end": 37
            },
            {
              "index": 628,
              "start": 30,
              "end": 38
            }
          ],
          "observation": "El invitado atribuye a Hugo datos sobre los asistentes a reuniones. La frase resulta insuficiente para deducir una transferencia de dinero.",
          "support": "testimonio"
        }
      ],
      "f50-napoleon": [
        {
          "range": [
            608,
            609
          ],
          "time": "00:25:24",
          "spans": [
            {
              "index": 608,
              "start": 28,
              "end": 36
            }
          ],
          "observation": "El nombre se refiere a Napoleón en la comparación sobre el ministro francés."
        }
      ],
      "libro-conde-montecristo-revolucion-francesa": [
        {
          "range": [
            608,
            609
          ],
          "time": "00:25:24",
          "spans": [
            {
              "index": 608,
              "start": 3,
              "end": 22
            }
          ],
          "observation": "Se nombra el periodo histórico sin fechar un episodio concreto."
        }
      ],
      "f08-joseph-fouche": [
        {
          "range": [
            605,
            610
          ],
          "time": "00:25:17",
          "spans": [
            {
              "index": 605,
              "start": 32,
              "end": 37
            },
            {
              "index": 606,
              "start": 24,
              "end": 32
            },
            {
              "index": 607,
              "start": 0,
              "end": 18
            },
            {
              "index": 608,
              "start": 3,
              "end": 22
            },
            {
              "index": 608,
              "start": 28,
              "end": 36
            }
          ],
          "observation": "La grafía del subtítulo se resuelve mediante el cargo y el contexto histórico. La ficha de la Asamblea Nacional francesa aporta el nombre completo.",
          "documentEvidence": {
            "url": "https://www2.assemblee-nationale.fr/sycomore/fiche/10237",
            "label": "Asamblea Nacional francesa · Joseph Fouché"
          }
        }
      ],
      "f08-rev-napoleon": [
        {
          "range": [
            605,
            610
          ],
          "time": "00:25:17",
          "spans": [
            {
              "index": 605,
              "start": 32,
              "end": 37
            },
            {
              "index": 606,
              "start": 24,
              "end": 32
            },
            {
              "index": 607,
              "start": 0,
              "end": 18
            },
            {
              "index": 608,
              "start": 3,
              "end": 22
            },
            {
              "index": 608,
              "start": 28,
              "end": 36
            }
          ],
          "observation": "La grafía del subtítulo se resuelve mediante el cargo y el contexto histórico. La ficha de la Asamblea Nacional francesa aporta el nombre completo.",
          "documentEvidence": {
            "url": "https://www2.assemblee-nationale.fr/sycomore/fiche/10237",
            "label": "Asamblea Nacional francesa · Joseph Fouché"
          }
        }
      ],
      "f08-rev-revolucion": [
        {
          "range": [
            605,
            610
          ],
          "time": "00:25:17",
          "spans": [
            {
              "index": 605,
              "start": 32,
              "end": 37
            },
            {
              "index": 606,
              "start": 24,
              "end": 32
            },
            {
              "index": 607,
              "start": 0,
              "end": 18
            },
            {
              "index": 608,
              "start": 3,
              "end": 22
            },
            {
              "index": 608,
              "start": 28,
              "end": 36
            }
          ],
          "observation": "La grafía del subtítulo se resuelve mediante el cargo y el contexto histórico. La ficha de la Asamblea Nacional francesa aporta el nombre completo.",
          "documentEvidence": {
            "url": "https://www2.assemblee-nationale.fr/sycomore/fiche/10237",
            "label": "Asamblea Nacional francesa · Joseph Fouché"
          }
        }
      ],
      "f08-hugo-carvajal": [
        {
          "range": [
            442,
            447
          ],
          "time": "00:18:12",
          "spans": [
            {
              "index": 443,
              "start": 7,
              "end": 36
            },
            {
              "index": 444,
              "start": 0,
              "end": 29
            },
            {
              "index": 445,
              "start": 25,
              "end": 35
            },
            {
              "index": 446,
              "start": 0,
              "end": 18
            }
          ],
          "observation": "Villarejo identifica al interlocutor por nombre, apodo y cargo y describe dónde dice haber coincidido con él. El testimonio se distingue de la documentación judicial estadounidense.",
          "support": "testimonio"
        },
        {
          "range": [
            537,
            545
          ],
          "time": "00:22:31",
          "spans": [
            {
              "index": 538,
              "start": 30,
              "end": 33
            },
            {
              "index": 539,
              "start": 18,
              "end": 38
            },
            {
              "index": 540,
              "start": 0,
              "end": 16
            },
            {
              "index": 541,
              "start": 31,
              "end": 37
            }
          ],
          "observation": "El entrevistado evoca un intento de extradición y duda sobre el cargo diplomático. En este fragmento no habla de una declaración de culpabilidad.",
          "support": "testimonio"
        },
        {
          "range": [
            2457,
            2461
          ],
          "time": "01:40:33",
          "spans": [
            {
              "index": 2457,
              "start": 28,
              "end": 33
            },
            {
              "index": 2458,
              "start": 0,
              "end": 8
            },
            {
              "index": 2459,
              "start": 0,
              "end": 26
            }
          ],
          "observation": "Cerca del final, el invitado vuelve a mencionar el tiempo que dice haber compartido con Carvajal.",
          "support": "testimonio"
        }
      ],
      "f08-mencion-carvajal": [
        {
          "range": [
            442,
            447
          ],
          "time": "00:18:12",
          "spans": [
            {
              "index": 443,
              "start": 7,
              "end": 36
            },
            {
              "index": 444,
              "start": 0,
              "end": 29
            },
            {
              "index": 445,
              "start": 25,
              "end": 35
            },
            {
              "index": 446,
              "start": 0,
              "end": 18
            }
          ],
          "observation": "Villarejo identifica al interlocutor por nombre, apodo y cargo y describe dónde dice haber coincidido con él. El testimonio se distingue de la documentación judicial estadounidense.",
          "support": "testimonio"
        },
        {
          "range": [
            537,
            545
          ],
          "time": "00:22:31",
          "spans": [
            {
              "index": 538,
              "start": 30,
              "end": 33
            },
            {
              "index": 539,
              "start": 18,
              "end": 38
            },
            {
              "index": 540,
              "start": 0,
              "end": 16
            },
            {
              "index": 541,
              "start": 31,
              "end": 37
            }
          ],
          "observation": "El entrevistado evoca un intento de extradición y duda sobre el cargo diplomático. En este fragmento no habla de una declaración de culpabilidad.",
          "support": "testimonio"
        },
        {
          "range": [
            549,
            568
          ],
          "time": "00:23:06",
          "spans": [
            {
              "index": 551,
              "start": 3,
              "end": 16
            },
            {
              "index": 556,
              "start": 0,
              "end": 12
            },
            {
              "index": 560,
              "start": 26,
              "end": 32
            },
            {
              "index": 563,
              "start": 21,
              "end": 36
            },
            {
              "index": 566,
              "start": 16,
              "end": 29
            }
          ],
          "observation": "El nombre, la supuesta intervención del servicio de inteligencia y la atribución al propio interesado aparecen separados. El conjunto permite leer la alegación como testimonio indirecto.",
          "support": "testimonio"
        },
        {
          "range": [
            2457,
            2461
          ],
          "time": "01:40:33",
          "spans": [
            {
              "index": 2457,
              "start": 28,
              "end": 33
            },
            {
              "index": 2458,
              "start": 0,
              "end": 8
            },
            {
              "index": 2459,
              "start": 0,
              "end": 26
            }
          ],
          "observation": "Cerca del final, el invitado vuelve a mencionar el tiempo que dice haber compartido con Carvajal.",
          "support": "testimonio"
        }
      ],
      "f08-antonio-tejero": [
        {
          "range": [
            1249,
            1260
          ],
          "time": "00:51:18",
          "spans": [
            {
              "index": 1252,
              "start": 0,
              "end": 11
            },
            {
              "index": 1252,
              "start": 30,
              "end": 36
            },
            {
              "index": 1253,
              "start": 4,
              "end": 18
            },
            {
              "index": 1254,
              "start": 21,
              "end": 35
            },
            {
              "index": 1258,
              "start": 20,
              "end": 26
            }
          ],
          "observation": "El invitado interpreta qué habría entendido Tejero e identifica a quienes menciona en ese contexto. Los subtítulos permiten localizar su interpretación sin demostrar la intención de los aludidos.",
          "support": "testimonio"
        }
      ],
      "f08-mencion-tejero": [
        {
          "range": [
            1249,
            1260
          ],
          "time": "00:51:18",
          "spans": [
            {
              "index": 1252,
              "start": 0,
              "end": 11
            },
            {
              "index": 1252,
              "start": 30,
              "end": 36
            },
            {
              "index": 1253,
              "start": 4,
              "end": 18
            },
            {
              "index": 1254,
              "start": 21,
              "end": 35
            },
            {
              "index": 1258,
              "start": 20,
              "end": 26
            }
          ],
          "observation": "El invitado interpreta qué habría entendido Tejero e identifica a quienes menciona en ese contexto. Los subtítulos permiten localizar su interpretación sin demostrar la intención de los aludidos.",
          "support": "testimonio"
        }
      ]
    },
    "ideas": [
      {
        "id": "idea-f08-rev-interlocucion",
        "title": "Un testigo puede alternar contacto directo e intermediación",
        "statement": "El invitado recuerda una reunión personal y también identifica la vía que utilizaba para mantener el contacto. La procedencia de cada mensaje se debe establecer por separado.",
        "kind": "concepto",
        "domain": "Procedencia de testimonios",
        "status": "marco_analitico",
        "origin": "desglose_editorial",
        "source": {
          "sourceId": "F08",
          "title": "VILLAREJO DESTAPA TODA la VERDAD sobre MADURO, ZAPATERO e IGLESIAS | Comisario Villarejo #67",
          "location": "00:55:39–00:55:53",
          "exactQuote": false
        },
        "inquiry": "¿Qué parte de la información atribuye el testigo a una conversación personal y cuál recibió por otra vía?",
        "evidence": [
          {
            "sourceId": "F08",
            "anchor": "00:54:06–00:54:21",
            "segmentRange": [
              1316,
              1322
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "El invitado dice haber tenido un encuentro personal y evoca el apoyo recibido durante una huelga."
          },
          {
            "sourceId": "F08",
            "anchor": "00:55:39–00:55:53",
            "segmentRange": [
              1355,
              1362
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "El entrevistado identifica a Curiel como intermediario. El pasaje distingue el interlocutor habitual de la persona de la que se está hablando."
          }
        ]
      },
      {
        "id": "idea-f08-rev-permanencia",
        "title": "Permanecer tras un cambio de gobierno admite distintas explicaciones",
        "statement": "El invitado atribuye su continuidad al valor de sus capacidades. El ejemplo de Fouché plantea otra cuestión, la de cuánto depende esa continuidad del conocimiento acumulado o de la adaptación política.",
        "kind": "concepto",
        "domain": "Continuidad institucional",
        "status": "marco_analitico",
        "origin": "desglose_editorial",
        "source": {
          "sourceId": "F08",
          "title": "VILLAREJO DESTAPA TODA la VERDAD sobre MADURO, ZAPATERO e IGLESIAS | Comisario Villarejo #67",
          "location": "00:25:17–00:25:50",
          "exactQuote": false
        },
        "inquiry": "¿Qué funciones se mantuvieron y qué motivos alegó cada gobierno para conservarlas?",
        "evidence": [
          {
            "sourceId": "F08",
            "anchor": "00:25:17–00:25:50",
            "segmentRange": [
              605,
              619
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "El entrevistado pasa del ejemplo histórico a su propia experiencia. Explica la continuidad desde su perspectiva personal."
          }
        ]
      }
    ],
    "links": [
      {
        "id": "r-f08-rev-interlocucion",
        "from": "idea-f08-rev-interlocucion",
        "to": "idea-0128",
        "kind": "complementa",
        "note": "Identificar a la persona que hizo de intermediaria permite delimitar el conocimiento directo del testigo.",
        "strength": "conceptual",
        "evidence": [
          {
            "sourceId": "F08",
            "anchor": "00:55:39–00:55:53",
            "segmentRange": [
              1355,
              1362
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "El entrevistado identifica a Curiel como intermediario. El pasaje distingue el interlocutor habitual de la persona de la que se está hablando."
          }
        ]
      },
      {
        "id": "r-f08-rev-permanencia",
        "from": "idea-f08-rev-permanencia",
        "to": "idea-0086",
        "kind": "complementa",
        "note": "La permanencia de un profesional a través de cambios políticos abre la pregunta por la misión a la que sirve.",
        "strength": "conceptual",
        "evidence": [
          {
            "sourceId": "F08",
            "anchor": "00:25:17–00:25:50",
            "segmentRange": [
              605,
              619
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "El entrevistado pasa del ejemplo histórico a su propia experiencia. Explica la continuidad desde su perspectiva personal."
          }
        ]
      }
    ],
    "decisions": [
      {
        "name": "Donald Trump",
        "id": "on-donald-trump",
        "disposition": "alta en la fuente",
        "occurrences": 2
      },
      {
        "name": "Pedro Sánchez",
        "id": "on-pedro-sanchez",
        "disposition": "alta en la fuente",
        "occurrences": 5
      },
      {
        "name": "Felipe González",
        "id": "on-felipe-gonzalez",
        "disposition": "alta en la fuente",
        "occurrences": 3
      },
      {
        "name": "Alberto Saiz",
        "id": "vf150-alberto-saiz",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Pablo Iglesias",
        "id": "f08-iglesias",
        "disposition": "variante",
        "occurrences": 5
      },
      {
        "name": "Florentino Pérez",
        "id": "cv26-florentino",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Santiago Carrillo",
        "id": "cv26-carrillo",
        "disposition": "alta en la fuente",
        "occurrences": 1
      },
      {
        "name": "Enrique Curiel",
        "id": "cv26-curiel",
        "disposition": "alta en la fuente",
        "occurrences": 1
      }
    ],
    "passageAudit": true,
    "documentNotes": {
      "f08-archivo-2022": "La providencia acredita el archivo de la causa. Las menciones a reuniones en la entrevista no describen esa decisión judicial.",
      "f08-edge-archivo": "El vínculo entre el partido y el archivo se establece con la resolución judicial. Las alusiones a Podemos en la entrevista tienen otro alcance.",
      "study-v8-archivo-causa-financiacion-podemos-2022": "La fecha y el alcance del archivo proceden de la providencia enlazada. El episodio aborda otras alegaciones y no relata ese acto procesal.",
      "study-f08-carvajal-declaracion-culpabilidad-2025": "El invitado habla de Carvajal y de su extradición. La declaración de culpabilidad corresponde al comunicado estadounidense y carece de pasaje propio en la entrevista."
    }
  },
  "09": {
    "metadata": {
      "id": "idealab-f09-villarejo-vaquero",
      "title": "Villarejo · saunas y espionaje marroquí · Vaquero Podcast",
      "url": "https://www.youtube.com/watch?v=10vGOskN6hY",
      "publishedAt": "2026-02-03"
    },
    "nodes": [
      {
        "id": "f09-patricia-lopez-por-identificar",
        "name": "Patricia López (identidad por aclarar en F09)",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "El entrevistado pronuncia el nombre en un relato sobre una aparición televisiva. El pasaje carece de datos suficientes para identificar con seguridad a la persona.",
        "claimStatus": "identidad_pendiente",
        "referenceOnly": true
      },
      {
        "id": "f50-julio-cesar",
        "name": "Julio César",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "El invitado recurre a Julio César como ejemplo histórico en un razonamiento sobre la deslealtad entre personas cercanas.",
        "claimStatus": "mencion_en_la_transcripcion",
        "referenceOnly": true
      },
      {
        "id": "f75-feijoo",
        "name": "Alberto Núñez Feijóo",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "El entrevistado opina sobre Feijóo y comenta su uso de un informe. La transcripción deforma el apellido.",
        "claimStatus": "opinion_atribuida",
        "referenceOnly": true
      },
      {
        "id": "on-nicolas-maduro",
        "name": "Nicolás Maduro",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "La conversación se refiere a Maduro tanto al valorar la salida de Carvajal como al especular sobre una posible oferta. Los hechos narrados requieren contraste.",
        "claimStatus": "alegacion_no_verificada",
        "referenceOnly": true
      },
      {
        "id": "on-jose-luis-rodriguez-zapatero",
        "name": "José Luis Rodríguez Zapatero",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "La transcripción identifica al expresidente por el apellido. Las afirmaciones sobre Venezuela se atribuyen a los interlocutores.",
        "claimStatus": "alegacion_no_verificada",
        "referenceOnly": true
      },
      {
        "id": "sf1821-corinna-larsen",
        "name": "Corinna Larsen",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "El apellido y la referencia al rey distinguen a Larsen de otras personas llamadas Corina. La grafía se normaliza en la ficha.",
        "claimStatus": "alegacion_no_verificada",
        "referenceOnly": true
      },
      {
        "id": "sf1821-felipe-vi",
        "name": "Felipe VI",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "El título de rey y el contexto familiar completan la identificación de Felipe VI.",
        "claimStatus": "alegacion_no_verificada",
        "referenceOnly": true
      },
      {
        "id": "sf1821-letizia-ortiz",
        "name": "Letizia Ortiz",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "El intercambio sobre la familia real utiliza la forma Leticia en el subtítulo. El perfil del episodio normaliza el nombre.",
        "claimStatus": "alegacion_no_verificada",
        "referenceOnly": true
      },
      {
        "id": "rv145-sofia",
        "name": "Sofía de Grecia",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "El título de reina, el nombre y la referencia inmediata a Juan Carlos identifican a Sofía.",
        "claimStatus": "alegacion_no_verificada",
        "referenceOnly": true
      },
      {
        "id": "cv26-joaquin-abad",
        "name": "Joaquín Abad",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "El invitado menciona una presentación junto a Joaquín Abad.",
        "claimStatus": "mencion_contextual",
        "referenceOnly": true
      },
      {
        "id": "cv26-robles",
        "name": "Margarita Robles",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "El nombre de Robles aparece en comentarios cuya veracidad no se puede establecer a partir de la sola entrevista.",
        "claimStatus": "alegacion_no_verificada",
        "referenceOnly": true
      },
      {
        "id": "cv26-cospedal",
        "name": "María Dolores de Cospedal",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "La mención a Cospedal acompaña un comentario sobre unos audios. El nombre completo procede del perfil del episodio.",
        "claimStatus": "mencion_contextual",
        "referenceOnly": true
      },
      {
        "id": "cv26-carmen-calvo",
        "name": "Carmen Calvo",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "El entrevistado recuerda una expresión que atribuye a Calvo.",
        "claimStatus": "mencion_contextual",
        "referenceOnly": true
      },
      {
        "id": "cv26-risto-mejide",
        "name": "Risto Mejide",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "El perfil asocia el nombre de pila al presentador. La vacilación del hablante queda recogida y requiere cotejo de audio.",
        "claimStatus": "mencion_contextual",
        "referenceOnly": true
      },
      {
        "id": "sf1821-javier-ruiz",
        "name": "Javier Ruiz",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "El perfil resuelve la forma diminutiva y el apellido en el contexto de una intervención en televisión.",
        "claimStatus": "opinion_atribuida",
        "referenceOnly": true
      },
      {
        "id": "sf1821-alberto-pozas",
        "name": "Alberto Pozas",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "El contexto de la campaña y el nombre de pila explican la normalización del apellido incompleto del subtítulo.",
        "claimStatus": "declaracion_de_parte",
        "referenceOnly": true
      },
      {
        "id": "sf1821-dina-bousselham",
        "name": "Dina Bousselham",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "La referencia al móvil y a Iglesias sitúa el nombre de Dina en el caso. El apellido se completa con el perfil del episodio.",
        "claimStatus": "declaracion_de_parte",
        "referenceOnly": true
      },
      {
        "id": "cv26-rajoy",
        "name": "Mariano Rajoy",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "La conversación identifica a Rajoy por su apellido. La interpretación de motivos que lo rodea pertenece al invitado.",
        "claimStatus": "alegacion_no_verificada",
        "referenceOnly": true
      },
      {
        "id": "on-felipe-gonzalez",
        "name": "Felipe González",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "González aparece en el relato del entrevistado sobre Cuba. La mención no corrobora los pagos de los que habla.",
        "claimStatus": "alegacion_no_verificada",
        "referenceOnly": true
      },
      {
        "id": "sf1821-fidel-castro",
        "name": "Fidel Castro",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "El invitado nombra a Castro en su versión de lo ocurrido en Cuba.",
        "claimStatus": "alegacion_no_verificada",
        "referenceOnly": true
      },
      {
        "id": "cv26-carrero",
        "name": "Luis Carrero Blanco",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "El apellido compuesto identifica a Carrero Blanco en un relato sobre la amnistía y el extrañamiento.",
        "claimStatus": "mencion_contextual",
        "referenceOnly": true
      },
      {
        "id": "vf150-francisco-franco",
        "name": "Francisco Franco",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "La muerte de Franco aparece como referencia temporal de la conversación.",
        "claimStatus": "mencion_contextual",
        "referenceOnly": true
      },
      {
        "id": "cv26-bono",
        "name": "José Bono",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "El perfil del episodio completa el apellido Bono en un comentario de carácter patrimonial. Se mantiene la atribución al entrevistado.",
        "claimStatus": "alegacion_no_verificada",
        "referenceOnly": true
      },
      {
        "id": "sf1821-javier-lopez-madrid",
        "name": "Javier López Madrid",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "El apellido compuesto de López Madrid aparece repartido entre dos segmentos. El perfil del episodio concreta el nombre de pila.",
        "claimStatus": "alegacion_no_verificada",
        "referenceOnly": true
      },
      {
        "id": "cv26-pedro-banos",
        "name": "Pedro Baños",
        "kind": "Persona",
        "subtitle": "Persona · F09",
        "note": "El apellido incompleto, el rango y la referencia al canal explican la posible identificación. Pendiente de cotejo de audio.",
        "claimStatus": "identidad_pendiente",
        "referenceOnly": true
      }
    ],
    "edges": [
      {
        "id": "f09-rev-homonima",
        "a": "f09-episodio",
        "b": "f09-patricia-lopez-por-identificar",
        "type": "Nombre pendiente de desambiguación",
        "note": "Se conserva la mención literal en un registro separado. Haría falta cotejar el audio y la referencia televisiva para identificar a la persona.",
        "confidence": "hipotesis",
        "claimStatus": "identidad_pendiente"
      },
      {
        "id": "f09-rev-cesar",
        "a": "f09-episodio",
        "b": "f50-julio-cesar",
        "type": "Alusión histórica",
        "note": "La referencia a César sirve como analogía. La cita y su literalidad quedan sin verificar.",
        "confidence": "documentado",
        "claimStatus": "mencion_en_la_transcripcion"
      },
      {
        "id": "sf9-f75-feijoo",
        "a": "f09-episodio",
        "b": "f75-feijoo",
        "type": "Mención de persona en la fuente 9",
        "note": "El entrevistado opina sobre Feijóo y comenta su uso de un informe. La transcripción deforma el apellido.",
        "claimStatus": "opinion_atribuida",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-on-nicolas-maduro",
        "a": "f09-episodio",
        "b": "on-nicolas-maduro",
        "type": "Mención de persona en la fuente 9",
        "note": "La conversación se refiere a Maduro tanto al valorar la salida de Carvajal como al especular sobre una posible oferta. Los hechos narrados requieren contraste.",
        "claimStatus": "alegacion_no_verificada",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-on-jose-luis-rodriguez-zapatero",
        "a": "f09-episodio",
        "b": "on-jose-luis-rodriguez-zapatero",
        "type": "Mención de persona en la fuente 9",
        "note": "La transcripción identifica al expresidente por el apellido. Las afirmaciones sobre Venezuela se atribuyen a los interlocutores.",
        "claimStatus": "alegacion_no_verificada",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-sf1821-corinna-larsen",
        "a": "f09-episodio",
        "b": "sf1821-corinna-larsen",
        "type": "Mención de persona en la fuente 9",
        "note": "El apellido y la referencia al rey distinguen a Larsen de otras personas llamadas Corina. La grafía se normaliza en la ficha.",
        "claimStatus": "alegacion_no_verificada",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-sf1821-felipe-vi",
        "a": "f09-episodio",
        "b": "sf1821-felipe-vi",
        "type": "Mención de persona en la fuente 9",
        "note": "El título de rey y el contexto familiar completan la identificación de Felipe VI.",
        "claimStatus": "alegacion_no_verificada",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-sf1821-letizia-ortiz",
        "a": "f09-episodio",
        "b": "sf1821-letizia-ortiz",
        "type": "Mención de persona en la fuente 9",
        "note": "El intercambio sobre la familia real utiliza la forma Leticia en el subtítulo. El perfil del episodio normaliza el nombre.",
        "claimStatus": "alegacion_no_verificada",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-rv145-sofia",
        "a": "f09-episodio",
        "b": "rv145-sofia",
        "type": "Mención de persona en la fuente 9",
        "note": "El título de reina, el nombre y la referencia inmediata a Juan Carlos identifican a Sofía.",
        "claimStatus": "alegacion_no_verificada",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-cv26-joaquin-abad",
        "a": "f09-episodio",
        "b": "cv26-joaquin-abad",
        "type": "Mención de persona en la fuente 9",
        "note": "El invitado menciona una presentación junto a Joaquín Abad.",
        "claimStatus": "mencion_contextual",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-cv26-robles",
        "a": "f09-episodio",
        "b": "cv26-robles",
        "type": "Mención de persona en la fuente 9",
        "note": "El nombre de Robles aparece en comentarios cuya veracidad no se puede establecer a partir de la sola entrevista.",
        "claimStatus": "alegacion_no_verificada",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-cv26-cospedal",
        "a": "f09-episodio",
        "b": "cv26-cospedal",
        "type": "Mención de persona en la fuente 9",
        "note": "La mención a Cospedal acompaña un comentario sobre unos audios. El nombre completo procede del perfil del episodio.",
        "claimStatus": "mencion_contextual",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-cv26-carmen-calvo",
        "a": "f09-episodio",
        "b": "cv26-carmen-calvo",
        "type": "Mención de persona en la fuente 9",
        "note": "El entrevistado recuerda una expresión que atribuye a Calvo.",
        "claimStatus": "mencion_contextual",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-cv26-risto-mejide",
        "a": "f09-episodio",
        "b": "cv26-risto-mejide",
        "type": "Mención de persona en la fuente 9",
        "note": "El perfil asocia el nombre de pila al presentador. La vacilación del hablante queda recogida y requiere cotejo de audio.",
        "claimStatus": "mencion_contextual",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-sf1821-javier-ruiz",
        "a": "f09-episodio",
        "b": "sf1821-javier-ruiz",
        "type": "Mención de persona en la fuente 9",
        "note": "El perfil resuelve la forma diminutiva y el apellido en el contexto de una intervención en televisión.",
        "claimStatus": "opinion_atribuida",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-sf1821-alberto-pozas",
        "a": "f09-episodio",
        "b": "sf1821-alberto-pozas",
        "type": "Mención de persona en la fuente 9",
        "note": "El contexto de la campaña y el nombre de pila explican la normalización del apellido incompleto del subtítulo.",
        "claimStatus": "declaracion_de_parte",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-sf1821-dina-bousselham",
        "a": "f09-episodio",
        "b": "sf1821-dina-bousselham",
        "type": "Mención de persona en la fuente 9",
        "note": "La referencia al móvil y a Iglesias sitúa el nombre de Dina en el caso. El apellido se completa con el perfil del episodio.",
        "claimStatus": "declaracion_de_parte",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-cv26-rajoy",
        "a": "f09-episodio",
        "b": "cv26-rajoy",
        "type": "Mención de persona en la fuente 9",
        "note": "La conversación identifica a Rajoy por su apellido. La interpretación de motivos que lo rodea pertenece al invitado.",
        "claimStatus": "alegacion_no_verificada",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-on-felipe-gonzalez",
        "a": "f09-episodio",
        "b": "on-felipe-gonzalez",
        "type": "Mención de persona en la fuente 9",
        "note": "González aparece en el relato del entrevistado sobre Cuba. La mención no corrobora los pagos de los que habla.",
        "claimStatus": "alegacion_no_verificada",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-sf1821-fidel-castro",
        "a": "f09-episodio",
        "b": "sf1821-fidel-castro",
        "type": "Mención de persona en la fuente 9",
        "note": "El invitado nombra a Castro en su versión de lo ocurrido en Cuba.",
        "claimStatus": "alegacion_no_verificada",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-cv26-carrero",
        "a": "f09-episodio",
        "b": "cv26-carrero",
        "type": "Mención de persona en la fuente 9",
        "note": "El apellido compuesto identifica a Carrero Blanco en un relato sobre la amnistía y el extrañamiento.",
        "claimStatus": "mencion_contextual",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-vf150-francisco-franco",
        "a": "f09-episodio",
        "b": "vf150-francisco-franco",
        "type": "Mención de persona en la fuente 9",
        "note": "La muerte de Franco aparece como referencia temporal de la conversación.",
        "claimStatus": "mencion_contextual",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-cv26-bono",
        "a": "f09-episodio",
        "b": "cv26-bono",
        "type": "Mención de persona en la fuente 9",
        "note": "El perfil del episodio completa el apellido Bono en un comentario de carácter patrimonial. Se mantiene la atribución al entrevistado.",
        "claimStatus": "alegacion_no_verificada",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-sf1821-javier-lopez-madrid",
        "a": "f09-episodio",
        "b": "sf1821-javier-lopez-madrid",
        "type": "Mención de persona en la fuente 9",
        "note": "El apellido compuesto de López Madrid aparece repartido entre dos segmentos. El perfil del episodio concreta el nombre de pila.",
        "claimStatus": "alegacion_no_verificada",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf9-cv26-pedro-banos",
        "a": "f09-episodio",
        "b": "cv26-pedro-banos",
        "type": "Posible identidad citada en la fuente 9",
        "note": "El apellido incompleto, el rango y la referencia al canal explican la posible identificación. Pendiente de cotejo de audio.",
        "claimStatus": "identidad_pendiente",
        "confidence": "hipotesis",
        "referenceOnly": true
      }
    ],
    "passages": {
      "f09-iglesias": [
        {
          "range": [
            312,
            314
          ],
          "time": "00:13:13",
          "spans": [
            {
              "index": 312,
              "start": 26,
              "end": 31
            },
            {
              "index": 313,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "La forma breve se corresponde con la ficha de Pablo Iglesias Turrión en este episodio. Se registra la mención y se mantienen las afirmaciones atribuidas."
        },
        {
          "range": [
            328,
            329
          ],
          "time": "00:13:50",
          "spans": [
            {
              "index": 328,
              "start": 3,
              "end": 17
            }
          ],
          "observation": "La forma breve se corresponde con la ficha de Pablo Iglesias Turrión en este episodio. Se registra la mención y se mantienen las afirmaciones atribuidas."
        },
        {
          "range": [
            1103,
            1104
          ],
          "time": "00:45:49",
          "spans": [
            {
              "index": 1103,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "La forma breve se corresponde con la ficha de Pablo Iglesias Turrión en este episodio. Se registra la mención y se mantienen las afirmaciones atribuidas."
        },
        {
          "range": [
            1220,
            1221
          ],
          "time": "00:50:56",
          "spans": [
            {
              "index": 1220,
              "start": 22,
              "end": 36
            }
          ],
          "observation": "La forma breve se corresponde con la ficha de Pablo Iglesias Turrión en este episodio. Se registra la mención y se mantienen las afirmaciones atribuidas."
        },
        {
          "range": [
            1408,
            1409
          ],
          "time": "00:58:53",
          "spans": [
            {
              "index": 1408,
              "start": 18,
              "end": 32
            }
          ],
          "observation": "La forma breve se corresponde con la ficha de Pablo Iglesias Turrión en este episodio. Se registra la mención y se mantienen las afirmaciones atribuidas."
        }
      ],
      "f09-edge-iglesias": [
        {
          "range": [
            312,
            314
          ],
          "time": "00:13:13",
          "spans": [
            {
              "index": 312,
              "start": 26,
              "end": 31
            },
            {
              "index": 313,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "La forma breve se corresponde con la ficha de Pablo Iglesias Turrión en este episodio. Se registra la mención y se mantienen las afirmaciones atribuidas."
        },
        {
          "range": [
            328,
            329
          ],
          "time": "00:13:50",
          "spans": [
            {
              "index": 328,
              "start": 3,
              "end": 17
            }
          ],
          "observation": "La forma breve se corresponde con la ficha de Pablo Iglesias Turrión en este episodio. Se registra la mención y se mantienen las afirmaciones atribuidas."
        },
        {
          "range": [
            1103,
            1104
          ],
          "time": "00:45:49",
          "spans": [
            {
              "index": 1103,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "La forma breve se corresponde con la ficha de Pablo Iglesias Turrión en este episodio. Se registra la mención y se mantienen las afirmaciones atribuidas."
        },
        {
          "range": [
            1220,
            1221
          ],
          "time": "00:50:56",
          "spans": [
            {
              "index": 1220,
              "start": 22,
              "end": 36
            }
          ],
          "observation": "La forma breve se corresponde con la ficha de Pablo Iglesias Turrión en este episodio. Se registra la mención y se mantienen las afirmaciones atribuidas."
        },
        {
          "range": [
            1408,
            1409
          ],
          "time": "00:58:53",
          "spans": [
            {
              "index": 1408,
              "start": 18,
              "end": 32
            }
          ],
          "observation": "La forma breve se corresponde con la ficha de Pablo Iglesias Turrión en este episodio. Se registra la mención y se mantienen las afirmaciones atribuidas."
        }
      ],
      "f09-patricia-lopez-por-identificar": [
        {
          "range": [
            2545,
            2546
          ],
          "time": "01:46:05",
          "spans": [
            {
              "index": 2545,
              "start": 15,
              "end": 29
            }
          ],
          "observation": "El entrevistado pronuncia el nombre en un relato sobre una aparición televisiva. El pasaje carece de datos suficientes para identificar con seguridad a la persona."
        }
      ],
      "f09-rev-homonima": [
        {
          "range": [
            2542,
            2548
          ],
          "time": "01:45:57",
          "spans": [
            {
              "index": 2542,
              "start": 0,
              "end": 13
            },
            {
              "index": 2545,
              "start": 15,
              "end": 29
            }
          ],
          "observation": "El nombre aparece en el relato sobre una rectificación. La coincidencia del nombre es insuficiente para asignar el relato a otra ficha."
        }
      ],
      "f50-julio-cesar": [
        {
          "range": [
            2873,
            2874
          ],
          "time": "01:59:41",
          "spans": [
            {
              "index": 2873,
              "start": 15,
              "end": 26
            }
          ],
          "observation": "El invitado recurre a Julio César como ejemplo histórico en un razonamiento sobre la deslealtad entre personas cercanas."
        }
      ],
      "f09-rev-cesar": [
        {
          "range": [
            2869,
            2878
          ],
          "time": "01:59:33",
          "spans": [
            {
              "index": 2869,
              "start": 0,
              "end": 10
            },
            {
              "index": 2873,
              "start": 15,
              "end": 26
            },
            {
              "index": 2876,
              "start": 0,
              "end": 11
            }
          ],
          "observation": "Se usa una analogía sobre la caída de un dirigente. El episodio no establece con ella quién intervino en el caso contemporáneo."
        }
      ],
      "f75-feijoo": [
        {
          "range": [
            3462,
            3463
          ],
          "time": "02:24:25",
          "spans": [
            {
              "index": 3462,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El entrevistado opina sobre Feijóo y comenta su uso de un informe. La transcripción deforma el apellido."
        },
        {
          "range": [
            276,
            277
          ],
          "time": "00:11:44",
          "spans": [
            {
              "index": 276,
              "start": 30,
              "end": 35
            }
          ],
          "observation": "El entrevistado opina sobre Feijóo y comenta su uso de un informe. La transcripción deforma el apellido."
        },
        {
          "range": [
            680,
            681
          ],
          "time": "00:28:26",
          "spans": [
            {
              "index": 680,
              "start": 4,
              "end": 9
            }
          ],
          "observation": "El entrevistado opina sobre Feijóo y comenta su uso de un informe. La transcripción deforma el apellido."
        },
        {
          "range": [
            687,
            688
          ],
          "time": "00:28:44",
          "spans": [
            {
              "index": 687,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "El entrevistado opina sobre Feijóo y comenta su uso de un informe. La transcripción deforma el apellido."
        }
      ],
      "sf9-f75-feijoo": [
        {
          "range": [
            3462,
            3463
          ],
          "time": "02:24:25",
          "spans": [
            {
              "index": 3462,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El entrevistado opina sobre Feijóo y comenta su uso de un informe. La transcripción deforma el apellido."
        },
        {
          "range": [
            276,
            277
          ],
          "time": "00:11:44",
          "spans": [
            {
              "index": 276,
              "start": 30,
              "end": 35
            }
          ],
          "observation": "El entrevistado opina sobre Feijóo y comenta su uso de un informe. La transcripción deforma el apellido."
        },
        {
          "range": [
            680,
            681
          ],
          "time": "00:28:26",
          "spans": [
            {
              "index": 680,
              "start": 4,
              "end": 9
            }
          ],
          "observation": "El entrevistado opina sobre Feijóo y comenta su uso de un informe. La transcripción deforma el apellido."
        },
        {
          "range": [
            687,
            688
          ],
          "time": "00:28:44",
          "spans": [
            {
              "index": 687,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "El entrevistado opina sobre Feijóo y comenta su uso de un informe. La transcripción deforma el apellido."
        }
      ],
      "on-nicolas-maduro": [
        {
          "range": [
            338,
            339
          ],
          "time": "00:14:15",
          "spans": [
            {
              "index": 338,
              "start": 34,
              "end": 40
            }
          ],
          "observation": "La conversación se refiere a Maduro tanto al valorar la salida de Carvajal como al especular sobre una posible oferta. Los hechos narrados requieren contraste."
        },
        {
          "range": [
            518,
            519
          ],
          "time": "00:21:30",
          "spans": [
            {
              "index": 518,
              "start": 28,
              "end": 34
            }
          ],
          "observation": "La conversación se refiere a Maduro tanto al valorar la salida de Carvajal como al especular sobre una posible oferta. Los hechos narrados requieren contraste."
        },
        {
          "range": [
            2661,
            2662
          ],
          "time": "01:50:46",
          "spans": [
            {
              "index": 2661,
              "start": 12,
              "end": 18
            }
          ],
          "observation": "La conversación se refiere a Maduro tanto al valorar la salida de Carvajal como al especular sobre una posible oferta. Los hechos narrados requieren contraste."
        },
        {
          "range": [
            2708,
            2709
          ],
          "time": "01:52:59",
          "spans": [
            {
              "index": 2708,
              "start": 27,
              "end": 33
            }
          ],
          "observation": "La conversación se refiere a Maduro tanto al valorar la salida de Carvajal como al especular sobre una posible oferta. Los hechos narrados requieren contraste."
        },
        {
          "range": [
            2807,
            2808
          ],
          "time": "01:56:58",
          "spans": [
            {
              "index": 2807,
              "start": 9,
              "end": 15
            }
          ],
          "observation": "La conversación se refiere a Maduro tanto al valorar la salida de Carvajal como al especular sobre una posible oferta. Los hechos narrados requieren contraste."
        },
        {
          "range": [
            2635,
            2641
          ],
          "time": "01:49:41",
          "spans": [
            {
              "index": 2638,
              "start": 0,
              "end": 6
            },
            {
              "index": 2639,
              "start": 9,
              "end": 17
            }
          ],
          "observation": "El entrevistador plantea las consecuencias de la salida de Carvajal para el Gobierno de Maduro."
        },
        {
          "range": [
            2877,
            2883
          ],
          "time": "01:59:50",
          "spans": [
            {
              "index": 2878,
              "start": 4,
              "end": 13
            },
            {
              "index": 2879,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "Se atribuye una supuesta oferta a terceros. Es un testimonio indirecto."
        }
      ],
      "sf9-on-nicolas-maduro": [
        {
          "range": [
            338,
            339
          ],
          "time": "00:14:15",
          "spans": [
            {
              "index": 338,
              "start": 34,
              "end": 40
            }
          ],
          "observation": "La conversación se refiere a Maduro tanto al valorar la salida de Carvajal como al especular sobre una posible oferta. Los hechos narrados requieren contraste."
        },
        {
          "range": [
            518,
            519
          ],
          "time": "00:21:30",
          "spans": [
            {
              "index": 518,
              "start": 28,
              "end": 34
            }
          ],
          "observation": "La conversación se refiere a Maduro tanto al valorar la salida de Carvajal como al especular sobre una posible oferta. Los hechos narrados requieren contraste."
        },
        {
          "range": [
            2661,
            2662
          ],
          "time": "01:50:46",
          "spans": [
            {
              "index": 2661,
              "start": 12,
              "end": 18
            }
          ],
          "observation": "La conversación se refiere a Maduro tanto al valorar la salida de Carvajal como al especular sobre una posible oferta. Los hechos narrados requieren contraste."
        },
        {
          "range": [
            2708,
            2709
          ],
          "time": "01:52:59",
          "spans": [
            {
              "index": 2708,
              "start": 27,
              "end": 33
            }
          ],
          "observation": "La conversación se refiere a Maduro tanto al valorar la salida de Carvajal como al especular sobre una posible oferta. Los hechos narrados requieren contraste."
        },
        {
          "range": [
            2807,
            2808
          ],
          "time": "01:56:58",
          "spans": [
            {
              "index": 2807,
              "start": 9,
              "end": 15
            }
          ],
          "observation": "La conversación se refiere a Maduro tanto al valorar la salida de Carvajal como al especular sobre una posible oferta. Los hechos narrados requieren contraste."
        },
        {
          "range": [
            2635,
            2641
          ],
          "time": "01:49:41",
          "spans": [
            {
              "index": 2638,
              "start": 0,
              "end": 6
            },
            {
              "index": 2639,
              "start": 9,
              "end": 17
            }
          ],
          "observation": "El entrevistador plantea las consecuencias de la salida de Carvajal para el Gobierno de Maduro."
        },
        {
          "range": [
            2877,
            2883
          ],
          "time": "01:59:50",
          "spans": [
            {
              "index": 2878,
              "start": 4,
              "end": 13
            },
            {
              "index": 2879,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "Se atribuye una supuesta oferta a terceros. Es un testimonio indirecto."
        }
      ],
      "on-jose-luis-rodriguez-zapatero": [
        {
          "range": [
            339,
            340
          ],
          "time": "00:14:17",
          "spans": [
            {
              "index": 339,
              "start": 2,
              "end": 10
            }
          ],
          "observation": "La transcripción identifica al expresidente por el apellido. Las afirmaciones sobre Venezuela se atribuyen a los interlocutores."
        },
        {
          "range": [
            847,
            848
          ],
          "time": "00:35:28",
          "spans": [
            {
              "index": 847,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "La transcripción identifica al expresidente por el apellido. Las afirmaciones sobre Venezuela se atribuyen a los interlocutores."
        },
        {
          "range": [
            3327,
            3328
          ],
          "time": "02:18:53",
          "spans": [
            {
              "index": 3327,
              "start": 25,
              "end": 33
            }
          ],
          "observation": "La transcripción identifica al expresidente por el apellido. Las afirmaciones sobre Venezuela se atribuyen a los interlocutores."
        },
        {
          "range": [
            3435,
            3436
          ],
          "time": "02:23:03",
          "spans": [
            {
              "index": 3435,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "La transcripción identifica al expresidente por el apellido. Las afirmaciones sobre Venezuela se atribuyen a los interlocutores."
        },
        {
          "range": [
            3445,
            3446
          ],
          "time": "02:23:31",
          "spans": [
            {
              "index": 3445,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "La transcripción identifica al expresidente por el apellido. Las afirmaciones sobre Venezuela se atribuyen a los interlocutores."
        },
        {
          "range": [
            3362,
            3370
          ],
          "time": "02:20:09",
          "spans": [
            {
              "index": 3362,
              "start": 0,
              "end": 8
            },
            {
              "index": 3364,
              "start": 0,
              "end": 11
            },
            {
              "index": 3368,
              "start": 27,
              "end": 32
            }
          ],
          "observation": "El interlocutor recurre al relato de un tercero sobre una carta. El documento no se reproduce en el pasaje."
        }
      ],
      "sf9-on-jose-luis-rodriguez-zapatero": [
        {
          "range": [
            339,
            340
          ],
          "time": "00:14:17",
          "spans": [
            {
              "index": 339,
              "start": 2,
              "end": 10
            }
          ],
          "observation": "La transcripción identifica al expresidente por el apellido. Las afirmaciones sobre Venezuela se atribuyen a los interlocutores."
        },
        {
          "range": [
            847,
            848
          ],
          "time": "00:35:28",
          "spans": [
            {
              "index": 847,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "La transcripción identifica al expresidente por el apellido. Las afirmaciones sobre Venezuela se atribuyen a los interlocutores."
        },
        {
          "range": [
            3327,
            3328
          ],
          "time": "02:18:53",
          "spans": [
            {
              "index": 3327,
              "start": 25,
              "end": 33
            }
          ],
          "observation": "La transcripción identifica al expresidente por el apellido. Las afirmaciones sobre Venezuela se atribuyen a los interlocutores."
        },
        {
          "range": [
            3435,
            3436
          ],
          "time": "02:23:03",
          "spans": [
            {
              "index": 3435,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "La transcripción identifica al expresidente por el apellido. Las afirmaciones sobre Venezuela se atribuyen a los interlocutores."
        },
        {
          "range": [
            3445,
            3446
          ],
          "time": "02:23:31",
          "spans": [
            {
              "index": 3445,
              "start": 0,
              "end": 8
            }
          ],
          "observation": "La transcripción identifica al expresidente por el apellido. Las afirmaciones sobre Venezuela se atribuyen a los interlocutores."
        },
        {
          "range": [
            3362,
            3370
          ],
          "time": "02:20:09",
          "spans": [
            {
              "index": 3362,
              "start": 0,
              "end": 8
            },
            {
              "index": 3364,
              "start": 0,
              "end": 11
            },
            {
              "index": 3368,
              "start": 27,
              "end": 32
            }
          ],
          "observation": "El interlocutor recurre al relato de un tercero sobre una carta. El documento no se reproduce en el pasaje."
        }
      ],
      "sf1821-corinna-larsen": [
        {
          "range": [
            538,
            539
          ],
          "time": "00:22:18",
          "spans": [
            {
              "index": 538,
              "start": 24,
              "end": 37
            }
          ],
          "observation": "El apellido y la referencia al rey distinguen a Larsen de otras personas llamadas Corina. La grafía se normaliza en la ficha."
        },
        {
          "range": [
            539,
            540
          ],
          "time": "00:22:21",
          "spans": [
            {
              "index": 539,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "El apellido y la referencia al rey distinguen a Larsen de otras personas llamadas Corina. La grafía se normaliza en la ficha."
        }
      ],
      "sf9-sf1821-corinna-larsen": [
        {
          "range": [
            538,
            539
          ],
          "time": "00:22:18",
          "spans": [
            {
              "index": 538,
              "start": 24,
              "end": 37
            }
          ],
          "observation": "El apellido y la referencia al rey distinguen a Larsen de otras personas llamadas Corina. La grafía se normaliza en la ficha."
        },
        {
          "range": [
            539,
            540
          ],
          "time": "00:22:21",
          "spans": [
            {
              "index": 539,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "El apellido y la referencia al rey distinguen a Larsen de otras personas llamadas Corina. La grafía se normaliza en la ficha."
        }
      ],
      "sf1821-felipe-vi": [
        {
          "range": [
            2436,
            2437
          ],
          "time": "01:41:30",
          "spans": [
            {
              "index": 2436,
              "start": 27,
              "end": 37
            }
          ],
          "observation": "El título de rey y el contexto familiar completan la identificación de Felipe VI."
        }
      ],
      "sf9-sf1821-felipe-vi": [
        {
          "range": [
            2436,
            2437
          ],
          "time": "01:41:30",
          "spans": [
            {
              "index": 2436,
              "start": 27,
              "end": 37
            }
          ],
          "observation": "El título de rey y el contexto familiar completan la identificación de Felipe VI."
        }
      ],
      "sf1821-letizia-ortiz": [
        {
          "range": [
            2432,
            2433
          ],
          "time": "01:41:20",
          "spans": [
            {
              "index": 2432,
              "start": 22,
              "end": 29
            }
          ],
          "observation": "El intercambio sobre la familia real utiliza la forma Leticia en el subtítulo. El perfil del episodio normaliza el nombre."
        },
        {
          "range": [
            2440,
            2441
          ],
          "time": "01:41:43",
          "spans": [
            {
              "index": 2440,
              "start": 12,
              "end": 19
            }
          ],
          "observation": "El intercambio sobre la familia real utiliza la forma Leticia en el subtítulo. El perfil del episodio normaliza el nombre."
        }
      ],
      "sf9-sf1821-letizia-ortiz": [
        {
          "range": [
            2432,
            2433
          ],
          "time": "01:41:20",
          "spans": [
            {
              "index": 2432,
              "start": 22,
              "end": 29
            }
          ],
          "observation": "El intercambio sobre la familia real utiliza la forma Leticia en el subtítulo. El perfil del episodio normaliza el nombre."
        },
        {
          "range": [
            2440,
            2441
          ],
          "time": "01:41:43",
          "spans": [
            {
              "index": 2440,
              "start": 12,
              "end": 19
            }
          ],
          "observation": "El intercambio sobre la familia real utiliza la forma Leticia en el subtítulo. El perfil del episodio normaliza el nombre."
        }
      ],
      "rv145-sofia": [
        {
          "range": [
            2431,
            2433
          ],
          "time": "01:41:18",
          "spans": [
            {
              "index": 2431,
              "start": 31,
              "end": 36
            },
            {
              "index": 2432,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "El título de reina, el nombre y la referencia inmediata a Juan Carlos identifican a Sofía."
        }
      ],
      "sf9-rv145-sofia": [
        {
          "range": [
            2431,
            2433
          ],
          "time": "01:41:18",
          "spans": [
            {
              "index": 2431,
              "start": 31,
              "end": 36
            },
            {
              "index": 2432,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "El título de reina, el nombre y la referencia inmediata a Juan Carlos identifican a Sofía."
        }
      ],
      "cv26-joaquin-abad": [
        {
          "range": [
            184,
            185
          ],
          "time": "00:07:43",
          "spans": [
            {
              "index": 184,
              "start": 6,
              "end": 18
            }
          ],
          "observation": "El invitado menciona una presentación junto a Joaquín Abad."
        }
      ],
      "sf9-cv26-joaquin-abad": [
        {
          "range": [
            184,
            185
          ],
          "time": "00:07:43",
          "spans": [
            {
              "index": 184,
              "start": 6,
              "end": 18
            }
          ],
          "observation": "El invitado menciona una presentación junto a Joaquín Abad."
        }
      ],
      "cv26-robles": [
        {
          "range": [
            23,
            24
          ],
          "time": "00:00:50",
          "spans": [
            {
              "index": 23,
              "start": 0,
              "end": 16
            }
          ],
          "observation": "El nombre de Robles aparece en comentarios cuya veracidad no se puede establecer a partir de la sola entrevista."
        },
        {
          "range": [
            792,
            793
          ],
          "time": "00:33:12",
          "spans": [
            {
              "index": 792,
              "start": 3,
              "end": 19
            }
          ],
          "observation": "El nombre de Robles aparece en comentarios cuya veracidad no se puede establecer a partir de la sola entrevista."
        },
        {
          "range": [
            794,
            795
          ],
          "time": "00:33:17",
          "spans": [
            {
              "index": 794,
              "start": 10,
              "end": 26
            }
          ],
          "observation": "El nombre de Robles aparece en comentarios cuya veracidad no se puede establecer a partir de la sola entrevista."
        },
        {
          "range": [
            2037,
            2038
          ],
          "time": "01:25:12",
          "spans": [
            {
              "index": 2037,
              "start": 3,
              "end": 19
            }
          ],
          "observation": "El nombre de Robles aparece en comentarios cuya veracidad no se puede establecer a partir de la sola entrevista."
        }
      ],
      "sf9-cv26-robles": [
        {
          "range": [
            23,
            24
          ],
          "time": "00:00:50",
          "spans": [
            {
              "index": 23,
              "start": 0,
              "end": 16
            }
          ],
          "observation": "El nombre de Robles aparece en comentarios cuya veracidad no se puede establecer a partir de la sola entrevista."
        },
        {
          "range": [
            792,
            793
          ],
          "time": "00:33:12",
          "spans": [
            {
              "index": 792,
              "start": 3,
              "end": 19
            }
          ],
          "observation": "El nombre de Robles aparece en comentarios cuya veracidad no se puede establecer a partir de la sola entrevista."
        },
        {
          "range": [
            794,
            795
          ],
          "time": "00:33:17",
          "spans": [
            {
              "index": 794,
              "start": 10,
              "end": 26
            }
          ],
          "observation": "El nombre de Robles aparece en comentarios cuya veracidad no se puede establecer a partir de la sola entrevista."
        },
        {
          "range": [
            2037,
            2038
          ],
          "time": "01:25:12",
          "spans": [
            {
              "index": 2037,
              "start": 3,
              "end": 19
            }
          ],
          "observation": "El nombre de Robles aparece en comentarios cuya veracidad no se puede establecer a partir de la sola entrevista."
        }
      ],
      "cv26-cospedal": [
        {
          "range": [
            1597,
            1598
          ],
          "time": "01:06:57",
          "spans": [
            {
              "index": 1597,
              "start": 3,
              "end": 11
            }
          ],
          "observation": "La mención a Cospedal acompaña un comentario sobre unos audios. El nombre completo procede del perfil del episodio."
        }
      ],
      "sf9-cv26-cospedal": [
        {
          "range": [
            1597,
            1598
          ],
          "time": "01:06:57",
          "spans": [
            {
              "index": 1597,
              "start": 3,
              "end": 11
            }
          ],
          "observation": "La mención a Cospedal acompaña un comentario sobre unos audios. El nombre completo procede del perfil del episodio."
        }
      ],
      "cv26-carmen-calvo": [
        {
          "range": [
            1785,
            1786
          ],
          "time": "01:15:03",
          "spans": [
            {
              "index": 1785,
              "start": 27,
              "end": 39
            }
          ],
          "observation": "El entrevistado recuerda una expresión que atribuye a Calvo."
        }
      ],
      "sf9-cv26-carmen-calvo": [
        {
          "range": [
            1785,
            1786
          ],
          "time": "01:15:03",
          "spans": [
            {
              "index": 1785,
              "start": 27,
              "end": 39
            }
          ],
          "observation": "El entrevistado recuerda una expresión que atribuye a Calvo."
        }
      ],
      "cv26-risto-mejide": [
        {
          "range": [
            665,
            667
          ],
          "time": "00:27:50",
          "spans": [
            {
              "index": 665,
              "start": 0,
              "end": 10
            },
            {
              "index": 666,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "La referencia al periodista alterna dos formas de su nombre. El apellido procede del perfil."
        }
      ],
      "sf9-cv26-risto-mejide": [
        {
          "range": [
            665,
            667
          ],
          "time": "00:27:50",
          "spans": [
            {
              "index": 665,
              "start": 0,
              "end": 10
            },
            {
              "index": 666,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "La referencia al periodista alterna dos formas de su nombre. El apellido procede del perfil."
        }
      ],
      "sf1821-javier-ruiz": [
        {
          "range": [
            684,
            686
          ],
          "time": "00:28:36",
          "spans": [
            {
              "index": 684,
              "start": 6,
              "end": 20
            },
            {
              "index": 685,
              "start": 0,
              "end": 19
            }
          ],
          "observation": "El entrevistado emplea un diminutivo al referirse a una intervención televisiva."
        }
      ],
      "sf9-sf1821-javier-ruiz": [
        {
          "range": [
            684,
            686
          ],
          "time": "00:28:36",
          "spans": [
            {
              "index": 684,
              "start": 6,
              "end": 20
            },
            {
              "index": 685,
              "start": 0,
              "end": 19
            }
          ],
          "observation": "El entrevistado emplea un diminutivo al referirse a una intervención televisiva."
        }
      ],
      "sf1821-alberto-pozas": [
        {
          "range": [
            1410,
            1418
          ],
          "time": "00:59:00",
          "spans": [
            {
              "index": 1413,
              "start": 12,
              "end": 19
            },
            {
              "index": 1415,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "El relato identifica a un periodista y describe la función que le atribuye. La ficha completa la grafía."
        }
      ],
      "sf9-sf1821-alberto-pozas": [
        {
          "range": [
            1410,
            1418
          ],
          "time": "00:59:00",
          "spans": [
            {
              "index": 1413,
              "start": 12,
              "end": 19
            },
            {
              "index": 1415,
              "start": 0,
              "end": 12
            }
          ],
          "observation": "El relato identifica a un periodista y describe la función que le atribuye. La ficha completa la grafía."
        }
      ],
      "sf1821-dina-bousselham": [
        {
          "range": [
            1106,
            1110
          ],
          "time": "00:45:57",
          "spans": [
            {
              "index": 1108,
              "start": 0,
              "end": 8
            },
            {
              "index": 1108,
              "start": 14,
              "end": 27
            }
          ],
          "observation": "La pregunta del entrevistador relaciona dos nombres con el asunto del teléfono."
        }
      ],
      "sf9-sf1821-dina-bousselham": [
        {
          "range": [
            1106,
            1110
          ],
          "time": "00:45:57",
          "spans": [
            {
              "index": 1108,
              "start": 0,
              "end": 8
            },
            {
              "index": 1108,
              "start": 14,
              "end": 27
            }
          ],
          "observation": "La pregunta del entrevistador relaciona dos nombres con el asunto del teléfono."
        }
      ],
      "cv26-rajoy": [
        {
          "range": [
            3536,
            3537
          ],
          "time": "02:27:29",
          "spans": [
            {
              "index": 3536,
              "start": 26,
              "end": 31
            }
          ],
          "observation": "La conversación identifica a Rajoy por su apellido. La interpretación de motivos que lo rodea pertenece al invitado."
        }
      ],
      "sf9-cv26-rajoy": [
        {
          "range": [
            3536,
            3537
          ],
          "time": "02:27:29",
          "spans": [
            {
              "index": 3536,
              "start": 26,
              "end": 31
            }
          ],
          "observation": "La conversación identifica a Rajoy por su apellido. La interpretación de motivos que lo rodea pertenece al invitado."
        }
      ],
      "on-felipe-gonzalez": [
        {
          "range": [
            2940,
            2941
          ],
          "time": "02:02:31",
          "spans": [
            {
              "index": 2940,
              "start": 13,
              "end": 28
            }
          ],
          "observation": "González aparece en el relato del entrevistado sobre Cuba. La mención no corrobora los pagos de los que habla."
        }
      ],
      "sf9-on-felipe-gonzalez": [
        {
          "range": [
            2940,
            2941
          ],
          "time": "02:02:31",
          "spans": [
            {
              "index": 2940,
              "start": 13,
              "end": 28
            }
          ],
          "observation": "González aparece en el relato del entrevistado sobre Cuba. La mención no corrobora los pagos de los que habla."
        }
      ],
      "sf1821-fidel-castro": [
        {
          "range": [
            2944,
            2945
          ],
          "time": "02:02:43",
          "spans": [
            {
              "index": 2944,
              "start": 7,
              "end": 19
            }
          ],
          "observation": "El invitado nombra a Castro en su versión de lo ocurrido en Cuba."
        }
      ],
      "sf9-sf1821-fidel-castro": [
        {
          "range": [
            2944,
            2945
          ],
          "time": "02:02:43",
          "spans": [
            {
              "index": 2944,
              "start": 7,
              "end": 19
            }
          ],
          "observation": "El invitado nombra a Castro en su versión de lo ocurrido en Cuba."
        }
      ],
      "cv26-carrero": [
        {
          "range": [
            2935,
            2936
          ],
          "time": "02:02:18",
          "spans": [
            {
              "index": 2935,
              "start": 9,
              "end": 23
            }
          ],
          "observation": "El apellido compuesto identifica a Carrero Blanco en un relato sobre la amnistía y el extrañamiento."
        }
      ],
      "sf9-cv26-carrero": [
        {
          "range": [
            2935,
            2936
          ],
          "time": "02:02:18",
          "spans": [
            {
              "index": 2935,
              "start": 9,
              "end": 23
            }
          ],
          "observation": "El apellido compuesto identifica a Carrero Blanco en un relato sobre la amnistía y el extrañamiento."
        }
      ],
      "vf150-francisco-franco": [
        {
          "range": [
            1836,
            1837
          ],
          "time": "01:17:04",
          "spans": [
            {
              "index": 1836,
              "start": 16,
              "end": 22
            }
          ],
          "observation": "La muerte de Franco aparece como referencia temporal de la conversación."
        }
      ],
      "sf9-vf150-francisco-franco": [
        {
          "range": [
            1836,
            1837
          ],
          "time": "01:17:04",
          "spans": [
            {
              "index": 1836,
              "start": 16,
              "end": 22
            }
          ],
          "observation": "La muerte de Franco aparece como referencia temporal de la conversación."
        }
      ],
      "cv26-bono": [
        {
          "range": [
            2012,
            2013
          ],
          "time": "01:24:13",
          "spans": [
            {
              "index": 2012,
              "start": 17,
              "end": 21
            }
          ],
          "observation": "El perfil del episodio completa el apellido Bono en un comentario de carácter patrimonial. Se mantiene la atribución al entrevistado."
        }
      ],
      "sf9-cv26-bono": [
        {
          "range": [
            2012,
            2013
          ],
          "time": "01:24:13",
          "spans": [
            {
              "index": 2012,
              "start": 17,
              "end": 21
            }
          ],
          "observation": "El perfil del episodio completa el apellido Bono en un comentario de carácter patrimonial. Se mantiene la atribución al entrevistado."
        }
      ],
      "sf1821-javier-lopez-madrid": [
        {
          "range": [
            2275,
            2277
          ],
          "time": "01:35:21",
          "spans": [
            {
              "index": 2275,
              "start": 28,
              "end": 33
            },
            {
              "index": 2276,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El apellido compuesto de López Madrid aparece repartido entre dos segmentos. El perfil del episodio concreta el nombre de pila."
        }
      ],
      "sf9-sf1821-javier-lopez-madrid": [
        {
          "range": [
            2275,
            2277
          ],
          "time": "01:35:21",
          "spans": [
            {
              "index": 2275,
              "start": 28,
              "end": 33
            },
            {
              "index": 2276,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El apellido compuesto de López Madrid aparece repartido entre dos segmentos. El perfil del episodio concreta el nombre de pila."
        }
      ],
      "cv26-pedro-banos": [
        {
          "range": [
            3338,
            3342
          ],
          "time": "02:19:18",
          "spans": [
            {
              "index": 3339,
              "start": 0,
              "end": 10
            },
            {
              "index": 3340,
              "start": 0,
              "end": 7
            },
            {
              "index": 3341,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "El rango y el canal acompañan a un apellido incompleto. La identificación como Pedro Baños sigue siendo provisional."
        }
      ],
      "sf9-cv26-pedro-banos": [
        {
          "range": [
            3338,
            3342
          ],
          "time": "02:19:18",
          "spans": [
            {
              "index": 3339,
              "start": 0,
              "end": 10
            },
            {
              "index": 3340,
              "start": 0,
              "end": 7
            },
            {
              "index": 3341,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "El rango y el canal acompañan a un apellido incompleto. La identificación como Pedro Baños sigue siendo provisional."
        }
      ],
      "f09-sanchez": [
        {
          "range": [
            186,
            195
          ],
          "time": "00:07:48",
          "spans": [
            {
              "index": 187,
              "start": 14,
              "end": 38
            },
            {
              "index": 188,
              "start": 3,
              "end": 16
            },
            {
              "index": 192,
              "start": 29,
              "end": 38
            },
            {
              "index": 193,
              "start": 18,
              "end": 33
            }
          ],
          "observation": "El pasaje identifica el proceso político y recoge lo que atribuye el entrevistado a una fundación. El resultado electoral se documenta en la ficha de la cronología.",
          "support": "testimonio"
        },
        {
          "range": [
            226,
            233
          ],
          "time": "00:09:35",
          "spans": [
            {
              "index": 226,
              "start": 27,
              "end": 34
            },
            {
              "index": 227,
              "start": 27,
              "end": 30
            },
            {
              "index": 230,
              "start": 0,
              "end": 13
            },
            {
              "index": 230,
              "start": 14,
              "end": 26
            }
          ],
          "observation": "Villarejo menciona un informe y una denuncia que sitúa en momentos distintos. El subtítulo abrevia el nombre del partido. El relato no permite verificar esos trámites.",
          "support": "testimonio"
        },
        {
          "range": [
            1595,
            1600
          ],
          "time": "01:06:51",
          "spans": [
            {
              "index": 1595,
              "start": 10,
              "end": 23
            },
            {
              "index": 1596,
              "start": 10,
              "end": 23
            },
            {
              "index": 1597,
              "start": 3,
              "end": 11
            }
          ],
          "observation": "El entrevistado se refiere a una petición para que se vuelva a citar a Cospedal. Se recoge su versión sobre una eventual diligencia.",
          "support": "testimonio"
        },
        {
          "range": [
            2014,
            2023
          ],
          "time": "01:24:17",
          "spans": [
            {
              "index": 2015,
              "start": 0,
              "end": 26
            },
            {
              "index": 2019,
              "start": 0,
              "end": 13
            },
            {
              "index": 2021,
              "start": 0,
              "end": 20
            }
          ],
          "observation": "El comentario sobre la trayectoria de Sánchez incluye a la persona a la que Villarejo atribuye un papel en sus inicios políticos.",
          "support": "testimonio"
        },
        {
          "range": [
            3541,
            3546
          ],
          "time": "02:27:42",
          "spans": [
            {
              "index": 3542,
              "start": 28,
              "end": 33
            },
            {
              "index": 3543,
              "start": 0,
              "end": 7
            },
            {
              "index": 3543,
              "start": 28,
              "end": 38
            },
            {
              "index": 3544,
              "start": 0,
              "end": 34
            }
          ],
          "observation": "Los subtítulos reúnen el nombre del político, el cargo y la denominación del partido. El contexto es la sucesión interna de 2014, distinta de las primarias de 2017.",
          "support": "contexto"
        },
        {
          "range": [
            2024,
            2035
          ],
          "time": "01:24:43",
          "spans": [
            {
              "index": 2028,
              "start": 0,
              "end": 9
            },
            {
              "index": 2028,
              "start": 18,
              "end": 29
            },
            {
              "index": 2029,
              "start": 0,
              "end": 12
            },
            {
              "index": 2032,
              "start": 28,
              "end": 35
            },
            {
              "index": 2033,
              "start": 27,
              "end": 34
            }
          ],
          "observation": "El entrevistador plantea una hipótesis sobre el origen de la información. La formulación de la pregunta no prueba que se obtuvieran grabaciones.",
          "support": "contexto"
        }
      ],
      "f09-edge-sanchez": [
        {
          "range": [
            186,
            195
          ],
          "time": "00:07:48",
          "spans": [
            {
              "index": 187,
              "start": 14,
              "end": 38
            },
            {
              "index": 188,
              "start": 3,
              "end": 16
            },
            {
              "index": 192,
              "start": 29,
              "end": 38
            },
            {
              "index": 193,
              "start": 18,
              "end": 33
            }
          ],
          "observation": "El pasaje identifica el proceso político y recoge lo que atribuye el entrevistado a una fundación. El resultado electoral se documenta en la ficha de la cronología.",
          "support": "testimonio"
        },
        {
          "range": [
            226,
            233
          ],
          "time": "00:09:35",
          "spans": [
            {
              "index": 226,
              "start": 27,
              "end": 34
            },
            {
              "index": 227,
              "start": 27,
              "end": 30
            },
            {
              "index": 230,
              "start": 0,
              "end": 13
            },
            {
              "index": 230,
              "start": 14,
              "end": 26
            }
          ],
          "observation": "Villarejo menciona un informe y una denuncia que sitúa en momentos distintos. El subtítulo abrevia el nombre del partido. El relato no permite verificar esos trámites.",
          "support": "testimonio"
        },
        {
          "range": [
            1595,
            1600
          ],
          "time": "01:06:51",
          "spans": [
            {
              "index": 1595,
              "start": 10,
              "end": 23
            },
            {
              "index": 1596,
              "start": 10,
              "end": 23
            },
            {
              "index": 1597,
              "start": 3,
              "end": 11
            }
          ],
          "observation": "El entrevistado se refiere a una petición para que se vuelva a citar a Cospedal. Se recoge su versión sobre una eventual diligencia.",
          "support": "testimonio"
        },
        {
          "range": [
            2014,
            2023
          ],
          "time": "01:24:17",
          "spans": [
            {
              "index": 2015,
              "start": 0,
              "end": 26
            },
            {
              "index": 2019,
              "start": 0,
              "end": 13
            },
            {
              "index": 2021,
              "start": 0,
              "end": 20
            }
          ],
          "observation": "El comentario sobre la trayectoria de Sánchez incluye a la persona a la que Villarejo atribuye un papel en sus inicios políticos.",
          "support": "testimonio"
        },
        {
          "range": [
            3541,
            3546
          ],
          "time": "02:27:42",
          "spans": [
            {
              "index": 3542,
              "start": 28,
              "end": 33
            },
            {
              "index": 3543,
              "start": 0,
              "end": 7
            },
            {
              "index": 3543,
              "start": 28,
              "end": 38
            },
            {
              "index": 3544,
              "start": 0,
              "end": 34
            }
          ],
          "observation": "Los subtítulos reúnen el nombre del político, el cargo y la denominación del partido. El contexto es la sucesión interna de 2014, distinta de las primarias de 2017.",
          "support": "contexto"
        },
        {
          "range": [
            2024,
            2035
          ],
          "time": "01:24:43",
          "spans": [
            {
              "index": 2028,
              "start": 0,
              "end": 9
            },
            {
              "index": 2028,
              "start": 18,
              "end": 29
            },
            {
              "index": 2029,
              "start": 0,
              "end": 12
            },
            {
              "index": 2032,
              "start": 28,
              "end": 35
            },
            {
              "index": 2033,
              "start": 27,
              "end": 34
            }
          ],
          "observation": "El entrevistador plantea una hipótesis sobre el origen de la información. La formulación de la pregunta no prueba que se obtuvieran grabaciones.",
          "support": "contexto"
        }
      ],
      "f09-psoe": [
        {
          "range": [
            226,
            233
          ],
          "time": "00:09:35",
          "spans": [
            {
              "index": 226,
              "start": 27,
              "end": 34
            },
            {
              "index": 227,
              "start": 27,
              "end": 30
            },
            {
              "index": 230,
              "start": 0,
              "end": 13
            },
            {
              "index": 230,
              "start": 14,
              "end": 26
            }
          ],
          "observation": "Villarejo menciona un informe y una denuncia que sitúa en momentos distintos. El subtítulo abrevia el nombre del partido. El relato no permite verificar esos trámites.",
          "support": "testimonio"
        },
        {
          "range": [
            1497,
            1506
          ],
          "time": "01:02:38",
          "spans": [
            {
              "index": 1499,
              "start": 27,
              "end": 38
            },
            {
              "index": 1500,
              "start": 7,
              "end": 30
            },
            {
              "index": 1504,
              "start": 33,
              "end": 40
            },
            {
              "index": 1505,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "Esta mención literal corresponde a un aviso de suscripción del programa. La frase habla de la financiación del propio canal y no fundamenta alegaciones sobre las cuentas del partido.",
          "support": "literal"
        },
        {
          "range": [
            3541,
            3546
          ],
          "time": "02:27:42",
          "spans": [
            {
              "index": 3542,
              "start": 28,
              "end": 33
            },
            {
              "index": 3543,
              "start": 0,
              "end": 7
            },
            {
              "index": 3543,
              "start": 28,
              "end": 38
            },
            {
              "index": 3544,
              "start": 0,
              "end": 34
            }
          ],
          "observation": "Los subtítulos reúnen el nombre del político, el cargo y la denominación del partido. El contexto es la sucesión interna de 2014, distinta de las primarias de 2017.",
          "support": "contexto"
        }
      ],
      "f09-edge-psoe": [
        {
          "range": [
            226,
            233
          ],
          "time": "00:09:35",
          "spans": [
            {
              "index": 226,
              "start": 27,
              "end": 34
            },
            {
              "index": 227,
              "start": 27,
              "end": 30
            },
            {
              "index": 230,
              "start": 0,
              "end": 13
            },
            {
              "index": 230,
              "start": 14,
              "end": 26
            }
          ],
          "observation": "Villarejo menciona un informe y una denuncia que sitúa en momentos distintos. El subtítulo abrevia el nombre del partido. El relato no permite verificar esos trámites.",
          "support": "testimonio"
        },
        {
          "range": [
            1497,
            1506
          ],
          "time": "01:02:38",
          "spans": [
            {
              "index": 1499,
              "start": 27,
              "end": 38
            },
            {
              "index": 1500,
              "start": 7,
              "end": 30
            },
            {
              "index": 1504,
              "start": 33,
              "end": 40
            },
            {
              "index": 1505,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "Esta mención literal corresponde a un aviso de suscripción del programa. La frase habla de la financiación del propio canal y no fundamenta alegaciones sobre las cuentas del partido.",
          "support": "literal"
        },
        {
          "range": [
            3541,
            3546
          ],
          "time": "02:27:42",
          "spans": [
            {
              "index": 3542,
              "start": 28,
              "end": 33
            },
            {
              "index": 3543,
              "start": 0,
              "end": 7
            },
            {
              "index": 3543,
              "start": 28,
              "end": 38
            },
            {
              "index": 3544,
              "start": 0,
              "end": 34
            }
          ],
          "observation": "Los subtítulos reúnen el nombre del político, el cargo y la denominación del partido. El contexto es la sucesión interna de 2014, distinta de las primarias de 2017.",
          "support": "contexto"
        }
      ],
      "f09-cni": [
        {
          "range": [
            26,
            30
          ],
          "time": "00:00:57",
          "spans": [
            {
              "index": 27,
              "start": 35,
              "end": 38
            },
            {
              "index": 28,
              "start": 11,
              "end": 32
            }
          ],
          "observation": "En el avance se atribuye al CNI la conservación de archivos. La referencia identifica al organismo, sin acreditar la existencia o el contenido de esos archivos.",
          "support": "testimonio"
        },
        {
          "range": [
            1399,
            1404
          ],
          "time": "00:58:29",
          "spans": [
            {
              "index": 1399,
              "start": 17,
              "end": 39
            },
            {
              "index": 1400,
              "start": 0,
              "end": 7
            },
            {
              "index": 1401,
              "start": 0,
              "end": 3
            },
            {
              "index": 1401,
              "start": 10,
              "end": 18
            },
            {
              "index": 1401,
              "start": 28,
              "end": 36
            },
            {
              "index": 1402,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "Villarejo describe su papel y afirma que recibía encargos de dos instituciones. Es una declaración sobre su propia actividad.",
          "support": "testimonio"
        },
        {
          "range": [
            2637,
            2646
          ],
          "time": "01:49:44",
          "spans": [
            {
              "index": 2637,
              "start": 28,
              "end": 39
            },
            {
              "index": 2638,
              "start": 0,
              "end": 6
            },
            {
              "index": 2639,
              "start": 3,
              "end": 17
            },
            {
              "index": 2641,
              "start": 23,
              "end": 36
            },
            {
              "index": 2644,
              "start": 24,
              "end": 39
            }
          ],
          "observation": "A la pregunta por la salida de Carvajal de Venezuela sigue la versión del entrevistado sobre una supuesta ayuda. Se mantiene la atribución al invitado.",
          "support": "testimonio"
        }
      ],
      "f09-edge-cni": [
        {
          "range": [
            26,
            30
          ],
          "time": "00:00:57",
          "spans": [
            {
              "index": 27,
              "start": 35,
              "end": 38
            },
            {
              "index": 28,
              "start": 11,
              "end": 32
            }
          ],
          "observation": "En el avance se atribuye al CNI la conservación de archivos. La referencia identifica al organismo, sin acreditar la existencia o el contenido de esos archivos.",
          "support": "testimonio"
        },
        {
          "range": [
            1399,
            1404
          ],
          "time": "00:58:29",
          "spans": [
            {
              "index": 1399,
              "start": 17,
              "end": 39
            },
            {
              "index": 1400,
              "start": 0,
              "end": 7
            },
            {
              "index": 1401,
              "start": 0,
              "end": 3
            },
            {
              "index": 1401,
              "start": 10,
              "end": 18
            },
            {
              "index": 1401,
              "start": 28,
              "end": 36
            },
            {
              "index": 1402,
              "start": 0,
              "end": 7
            }
          ],
          "observation": "Villarejo describe su papel y afirma que recibía encargos de dos instituciones. Es una declaración sobre su propia actividad.",
          "support": "testimonio"
        },
        {
          "range": [
            2637,
            2646
          ],
          "time": "01:49:44",
          "spans": [
            {
              "index": 2637,
              "start": 28,
              "end": 39
            },
            {
              "index": 2638,
              "start": 0,
              "end": 6
            },
            {
              "index": 2639,
              "start": 3,
              "end": 17
            },
            {
              "index": 2641,
              "start": 23,
              "end": 36
            },
            {
              "index": 2644,
              "start": 24,
              "end": 39
            }
          ],
          "observation": "A la pregunta por la salida de Carvajal de Venezuela sigue la versión del entrevistado sobre una supuesta ayuda. Se mantiene la atribución al invitado.",
          "support": "testimonio"
        }
      ],
      "f09-marruecos": [
        {
          "range": [
            627,
            632
          ],
          "time": "00:26:10",
          "spans": [
            {
              "index": 628,
              "start": 3,
              "end": 19
            },
            {
              "index": 628,
              "start": 28,
              "end": 37
            },
            {
              "index": 629,
              "start": 0,
              "end": 34
            },
            {
              "index": 630,
              "start": 0,
              "end": 34
            }
          ],
          "observation": "El entrevistado identifica por su denominación al servicio marroquí al que atribuye información. El testimonio no permite verificar la custodia del material.",
          "support": "testimonio"
        },
        {
          "range": [
            757,
            761
          ],
          "time": "00:31:43",
          "spans": [
            {
              "index": 758,
              "start": 35,
              "end": 38
            },
            {
              "index": 759,
              "start": 0,
              "end": 8
            },
            {
              "index": 759,
              "start": 20,
              "end": 29
            },
            {
              "index": 760,
              "start": 0,
              "end": 11
            }
          ],
          "observation": "La cifra y el país se mencionan en una pregunta sobre inversión ferroviaria. El pasaje tiene un sentido distinto del bloque sobre inteligencia.",
          "support": "contexto"
        },
        {
          "range": [
            2024,
            2035
          ],
          "time": "01:24:43",
          "spans": [
            {
              "index": 2028,
              "start": 0,
              "end": 9
            },
            {
              "index": 2028,
              "start": 18,
              "end": 29
            },
            {
              "index": 2029,
              "start": 0,
              "end": 12
            },
            {
              "index": 2032,
              "start": 28,
              "end": 35
            },
            {
              "index": 2033,
              "start": 27,
              "end": 34
            }
          ],
          "observation": "El entrevistador plantea una hipótesis sobre el origen de la información. La formulación de la pregunta no prueba que se obtuvieran grabaciones.",
          "support": "contexto"
        }
      ],
      "f09-edge-marruecos": [
        {
          "range": [
            627,
            632
          ],
          "time": "00:26:10",
          "spans": [
            {
              "index": 628,
              "start": 3,
              "end": 19
            },
            {
              "index": 628,
              "start": 28,
              "end": 37
            },
            {
              "index": 629,
              "start": 0,
              "end": 34
            },
            {
              "index": 630,
              "start": 0,
              "end": 34
            }
          ],
          "observation": "El entrevistado identifica por su denominación al servicio marroquí al que atribuye información. El testimonio no permite verificar la custodia del material.",
          "support": "testimonio"
        },
        {
          "range": [
            757,
            761
          ],
          "time": "00:31:43",
          "spans": [
            {
              "index": 758,
              "start": 35,
              "end": 38
            },
            {
              "index": 759,
              "start": 0,
              "end": 8
            },
            {
              "index": 759,
              "start": 20,
              "end": 29
            },
            {
              "index": 760,
              "start": 0,
              "end": 11
            }
          ],
          "observation": "La cifra y el país se mencionan en una pregunta sobre inversión ferroviaria. El pasaje tiene un sentido distinto del bloque sobre inteligencia.",
          "support": "contexto"
        },
        {
          "range": [
            2024,
            2035
          ],
          "time": "01:24:43",
          "spans": [
            {
              "index": 2028,
              "start": 0,
              "end": 9
            },
            {
              "index": 2028,
              "start": 18,
              "end": 29
            },
            {
              "index": 2029,
              "start": 0,
              "end": 12
            },
            {
              "index": 2032,
              "start": 28,
              "end": 35
            },
            {
              "index": 2033,
              "start": 27,
              "end": 34
            }
          ],
          "observation": "El entrevistador plantea una hipótesis sobre el origen de la información. La formulación de la pregunta no prueba que se obtuvieran grabaciones.",
          "support": "contexto"
        }
      ],
      "f09-carvajal": [
        {
          "range": [
            334,
            338
          ],
          "time": "00:14:06",
          "spans": [
            {
              "index": 335,
              "start": 22,
              "end": 40
            },
            {
              "index": 336,
              "start": 0,
              "end": 8
            },
            {
              "index": 336,
              "start": 17,
              "end": 38
            }
          ],
          "observation": "El entrevistado usa el apodo y el nombre completo al hablar de su encuentro. Los dos subtítulos permiten asociarlos con la misma persona.",
          "support": "testimonio"
        },
        {
          "range": [
            401,
            410
          ],
          "time": "00:16:37",
          "spans": [
            {
              "index": 402,
              "start": 7,
              "end": 33
            },
            {
              "index": 403,
              "start": 33,
              "end": 40
            },
            {
              "index": 404,
              "start": 0,
              "end": 3
            },
            {
              "index": 406,
              "start": 0,
              "end": 6
            },
            {
              "index": 407,
              "start": 25,
              "end": 34
            }
          ],
          "observation": "Al retomar el encuentro, el entrevistado añade cuánto duró y dónde dice haber coincidido con Carvajal.",
          "support": "testimonio"
        },
        {
          "range": [
            433,
            437
          ],
          "time": "00:17:48",
          "spans": [
            {
              "index": 433,
              "start": 0,
              "end": 14
            },
            {
              "index": 433,
              "start": 15,
              "end": 30
            },
            {
              "index": 434,
              "start": 12,
              "end": 24
            },
            {
              "index": 436,
              "start": 2,
              "end": 9
            }
          ],
          "observation": "El invitado atribuye a Carvajal información sobre presuntos pagos. El texto documenta la atribución y no permite verificar transferencias.",
          "support": "testimonio"
        },
        {
          "range": [
            2637,
            2646
          ],
          "time": "01:49:44",
          "spans": [
            {
              "index": 2637,
              "start": 28,
              "end": 39
            },
            {
              "index": 2638,
              "start": 0,
              "end": 6
            },
            {
              "index": 2639,
              "start": 3,
              "end": 17
            },
            {
              "index": 2641,
              "start": 23,
              "end": 36
            },
            {
              "index": 2644,
              "start": 24,
              "end": 39
            }
          ],
          "observation": "A la pregunta por la salida de Carvajal de Venezuela sigue la versión del entrevistado sobre una supuesta ayuda. Se mantiene la atribución al invitado.",
          "support": "testimonio"
        }
      ],
      "f09-edge-carvajal": [
        {
          "range": [
            334,
            338
          ],
          "time": "00:14:06",
          "spans": [
            {
              "index": 335,
              "start": 22,
              "end": 40
            },
            {
              "index": 336,
              "start": 0,
              "end": 8
            },
            {
              "index": 336,
              "start": 17,
              "end": 38
            }
          ],
          "observation": "El entrevistado usa el apodo y el nombre completo al hablar de su encuentro. Los dos subtítulos permiten asociarlos con la misma persona.",
          "support": "testimonio"
        },
        {
          "range": [
            401,
            410
          ],
          "time": "00:16:37",
          "spans": [
            {
              "index": 402,
              "start": 7,
              "end": 33
            },
            {
              "index": 403,
              "start": 33,
              "end": 40
            },
            {
              "index": 404,
              "start": 0,
              "end": 3
            },
            {
              "index": 406,
              "start": 0,
              "end": 6
            },
            {
              "index": 407,
              "start": 25,
              "end": 34
            }
          ],
          "observation": "Al retomar el encuentro, el entrevistado añade cuánto duró y dónde dice haber coincidido con Carvajal.",
          "support": "testimonio"
        },
        {
          "range": [
            433,
            437
          ],
          "time": "00:17:48",
          "spans": [
            {
              "index": 433,
              "start": 0,
              "end": 14
            },
            {
              "index": 433,
              "start": 15,
              "end": 30
            },
            {
              "index": 434,
              "start": 12,
              "end": 24
            },
            {
              "index": 436,
              "start": 2,
              "end": 9
            }
          ],
          "observation": "El invitado atribuye a Carvajal información sobre presuntos pagos. El texto documenta la atribución y no permite verificar transferencias.",
          "support": "testimonio"
        },
        {
          "range": [
            2637,
            2646
          ],
          "time": "01:49:44",
          "spans": [
            {
              "index": 2637,
              "start": 28,
              "end": 39
            },
            {
              "index": 2638,
              "start": 0,
              "end": 6
            },
            {
              "index": 2639,
              "start": 3,
              "end": 17
            },
            {
              "index": 2641,
              "start": 23,
              "end": 36
            },
            {
              "index": 2644,
              "start": 24,
              "end": 39
            }
          ],
          "observation": "A la pregunta por la salida de Carvajal de Venezuela sigue la versión del entrevistado sobre una supuesta ayuda. Se mantiene la atribución al invitado.",
          "support": "testimonio"
        }
      ],
      "f09-garcia": [
        {
          "range": [
            252,
            259
          ],
          "time": "00:10:45",
          "spans": [
            {
              "index": 254,
              "start": 22,
              "end": 38
            },
            {
              "index": 255,
              "start": 14,
              "end": 27
            },
            {
              "index": 257,
              "start": 7,
              "end": 28
            }
          ],
          "observation": "Se identifica a la persona y la declaración que el invitado reproduce de memoria. El contenido atribuido requiere la fuente original.",
          "support": "testimonio"
        }
      ],
      "f09-edge-garcia": [
        {
          "range": [
            252,
            259
          ],
          "time": "00:10:45",
          "spans": [
            {
              "index": 254,
              "start": 22,
              "end": 38
            },
            {
              "index": 255,
              "start": 14,
              "end": 27
            },
            {
              "index": 257,
              "start": 7,
              "end": 28
            }
          ],
          "observation": "Se identifica a la persona y la declaración que el invitado reproduce de memoria. El contenido atribuido requiere la fuente original.",
          "support": "testimonio"
        }
      ],
      "f09-rubalcaba": [
        {
          "range": [
            3552,
            3559
          ],
          "time": "02:28:15",
          "spans": [
            {
              "index": 3552,
              "start": 34,
              "end": 38
            },
            {
              "index": 3556,
              "start": 0,
              "end": 18
            },
            {
              "index": 3557,
              "start": 0,
              "end": 30
            },
            {
              "index": 3558,
              "start": 3,
              "end": 9
            }
          ],
          "observation": "El entrevistado vincula dos acontecimientos de 2014 y atribuye un acuerdo a Rubalcaba y Rajoy. Es su interpretación sobre la abdicación.",
          "support": "testimonio"
        }
      ],
      "f09-edge-rubalcaba": [
        {
          "range": [
            3552,
            3559
          ],
          "time": "02:28:15",
          "spans": [
            {
              "index": 3552,
              "start": 34,
              "end": 38
            },
            {
              "index": 3556,
              "start": 0,
              "end": 18
            },
            {
              "index": 3557,
              "start": 0,
              "end": 30
            },
            {
              "index": 3558,
              "start": 3,
              "end": 9
            }
          ],
          "observation": "El entrevistado vincula dos acontecimientos de 2014 y atribuye un acuerdo a Rubalcaba y Rajoy. Es su interpretación sobre la abdicación.",
          "support": "testimonio"
        }
      ],
      "f09-rey": [
        {
          "range": [
            2431,
            2438
          ],
          "time": "01:41:18",
          "spans": [
            {
              "index": 2431,
              "start": 10,
              "end": 25
            },
            {
              "index": 2431,
              "start": 31,
              "end": 36
            },
            {
              "index": 2432,
              "start": 0,
              "end": 5
            },
            {
              "index": 2432,
              "start": 22,
              "end": 29
            },
            {
              "index": 2436,
              "start": 27,
              "end": 37
            }
          ],
          "observation": "El contexto identifica a dos reyes distintos en un comentario sobre la familia real. Las opiniones sobre la familia se atribuyen al entrevistado.",
          "support": "testimonio"
        },
        {
          "range": [
            3471,
            3477
          ],
          "time": "02:24:49",
          "spans": [
            {
              "index": 3471,
              "start": 3,
              "end": 16
            },
            {
              "index": 3473,
              "start": 8,
              "end": 11
            },
            {
              "index": 3474,
              "start": 0,
              "end": 9
            },
            {
              "index": 3474,
              "start": 25,
              "end": 36
            }
          ],
          "observation": "El presentador evoca lo dicho en una entrevista anterior al introducir el tema de Corinna Larsen y Juan Carlos I.",
          "support": "contexto"
        }
      ],
      "f09-edge-rey": [
        {
          "range": [
            2431,
            2438
          ],
          "time": "01:41:18",
          "spans": [
            {
              "index": 2431,
              "start": 10,
              "end": 25
            },
            {
              "index": 2431,
              "start": 31,
              "end": 36
            },
            {
              "index": 2432,
              "start": 0,
              "end": 5
            },
            {
              "index": 2432,
              "start": 22,
              "end": 29
            },
            {
              "index": 2436,
              "start": 27,
              "end": 37
            }
          ],
          "observation": "El contexto identifica a dos reyes distintos en un comentario sobre la familia real. Las opiniones sobre la familia se atribuyen al entrevistado.",
          "support": "testimonio"
        },
        {
          "range": [
            3471,
            3477
          ],
          "time": "02:24:49",
          "spans": [
            {
              "index": 3471,
              "start": 3,
              "end": 16
            },
            {
              "index": 3473,
              "start": 8,
              "end": 11
            },
            {
              "index": 3474,
              "start": 0,
              "end": 9
            },
            {
              "index": 3474,
              "start": 25,
              "end": 36
            }
          ],
          "observation": "El presentador evoca lo dicho en una entrevista anterior al introducir el tema de Corinna Larsen y Juan Carlos I.",
          "support": "contexto"
        }
      ],
      "f09-marlaska": [
        {
          "range": [
            974,
            982
          ],
          "time": "00:40:33",
          "spans": [
            {
              "index": 974,
              "start": 11,
              "end": 17
            },
            {
              "index": 978,
              "start": 15,
              "end": 23
            },
            {
              "index": 978,
              "start": 32,
              "end": 40
            },
            {
              "index": 979,
              "start": 0,
              "end": 17
            }
          ],
          "observation": "El invitado atribuye una orden a Marlaska al narrar su estancia penitenciaria. El texto permite identificar al aludido y mantiene la orden como alegación.",
          "support": "testimonio"
        },
        {
          "range": [
            3449,
            3452
          ],
          "time": "02:23:43",
          "spans": [
            {
              "index": 3450,
              "start": 3,
              "end": 17
            },
            {
              "index": 3450,
              "start": 19,
              "end": 40
            }
          ],
          "observation": "La segunda mención usa otra grafía del apellido. El hablante formula una previsión sobre el regreso a la judicatura.",
          "support": "contexto"
        }
      ],
      "f09-edge-marlaska": [
        {
          "range": [
            974,
            982
          ],
          "time": "00:40:33",
          "spans": [
            {
              "index": 974,
              "start": 11,
              "end": 17
            },
            {
              "index": 978,
              "start": 15,
              "end": 23
            },
            {
              "index": 978,
              "start": 32,
              "end": 40
            },
            {
              "index": 979,
              "start": 0,
              "end": 17
            }
          ],
          "observation": "El invitado atribuye una orden a Marlaska al narrar su estancia penitenciaria. El texto permite identificar al aludido y mantiene la orden como alegación.",
          "support": "testimonio"
        },
        {
          "range": [
            3449,
            3452
          ],
          "time": "02:23:43",
          "spans": [
            {
              "index": 3450,
              "start": 3,
              "end": 17
            },
            {
              "index": 3450,
              "start": 19,
              "end": 40
            }
          ],
          "observation": "La segunda mención usa otra grafía del apellido. El hablante formula una previsión sobre el regreso a la judicatura.",
          "support": "contexto"
        }
      ]
    },
    "ideas": [
      {
        "id": "idea-f09-rev-cercania",
        "title": "La cercanía a un dirigente permite plantear hipótesis sobre una caída",
        "statement": "La analogía con César propone que un colaborador cercano puede tener acceso y motivos para desplazar al dirigente. La comparación deja sin probar quién actuó en el caso comentado.",
        "kind": "concepto",
        "domain": "Análisis de analogías históricas",
        "status": "marco_analitico",
        "origin": "desglose_editorial",
        "source": {
          "sourceId": "F09",
          "title": "Villarejo · saunas y espionaje marroquí · Vaquero Podcast",
          "location": "01:59:33–01:59:50",
          "exactQuote": false
        },
        "inquiry": "¿Qué actuaciones y comunicaciones propias del caso permiten comprobar la hipótesis?",
        "evidence": [
          {
            "sourceId": "F09",
            "anchor": "01:59:33–01:59:50",
            "segmentRange": [
              2869,
              2878
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "Se usa una analogía sobre la caída de un dirigente. El episodio no establece con ella quién intervino en el caso contemporáneo."
          }
        ]
      }
    ],
    "links": [
      {
        "id": "r-f09-rev-cercania",
        "from": "idea-f09-rev-cercania",
        "to": "idea-0128",
        "kind": "complementa",
        "note": "Al pasar de la analogía a versiones de terceros conviene separar hipótesis y testimonios comprobables.",
        "strength": "conceptual",
        "evidence": [
          {
            "sourceId": "F09",
            "anchor": "01:59:33–01:59:50",
            "segmentRange": [
              2869,
              2878
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "Se usa una analogía sobre la caída de un dirigente. El episodio no establece con ella quién intervino en el caso contemporáneo."
          }
        ]
      }
    ],
    "decisions": [
      {
        "name": "Pablo Iglesias",
        "id": "f09-iglesias",
        "disposition": "variante",
        "occurrences": 5
      },
      {
        "name": "Patricia López",
        "id": "f09-patricia-lopez-por-identificar",
        "disposition": "mención sin identificar, separada del perfil homónimo",
        "occurrences": 1
      },
      {
        "name": "Julio César",
        "id": "f50-julio-cesar",
        "disposition": "alta en la fuente",
        "occurrences": 1
      }
    ],
    "passageAudit": true
  },
  "10": {
    "metadata": {
      "id": "idealab-f10-source",
      "title": "La historia oculta de España · Juan Manuel de Prada",
      "url": "https://www.youtube.com/watch?v=_pK1VQpH5X4",
      "publishedAt": ""
    },
    "nodes": [
      {
        "id": "on-donald-trump",
        "name": "Donald Trump",
        "kind": "Persona",
        "subtitle": "Persona · F10",
        "note": "El entrevistado emplea a Trump como ejemplo político y comenta actuaciones de su administración.",
        "claimStatus": "opinion_atribuida",
        "referenceOnly": true
      },
      {
        "id": "f21-putin",
        "name": "Vladímir Putin",
        "kind": "Persona",
        "subtitle": "Persona · F10",
        "note": "Putin aparece al discutir la política europea hacia Rusia y el uso de paralelismos históricos.",
        "claimStatus": "opinion_atribuida",
        "referenceOnly": true
      },
      {
        "id": "on-pedro-sanchez",
        "name": "Pedro Sánchez",
        "kind": "Persona",
        "subtitle": "Persona · F10",
        "note": "El presentador formula una pregunta sobre la duración de la legislatura al mencionar a Sánchez.",
        "claimStatus": "opinion_atribuida",
        "referenceOnly": true
      },
      {
        "id": "f75-milei",
        "name": "Javier Milei",
        "kind": "Persona",
        "subtitle": "Persona · F10",
        "note": "El subtítulo usa una grafía ambigua. El perfil propone a Javier Milei por el contexto de la conversación sobre las nuevas derechas, pendiente de escuchar el audio.",
        "claimStatus": "identidad_pendiente",
        "referenceOnly": true
      },
      {
        "id": "on-nicolas-maduro",
        "name": "Nicolás Maduro",
        "kind": "Persona",
        "subtitle": "Persona · F10",
        "note": "El invitado distingue su valoración personal de Maduro de su posición sobre una intervención extranjera.",
        "claimStatus": "opinion_atribuida",
        "referenceOnly": true
      },
      {
        "id": "cv26-carrero",
        "name": "Luis Carrero Blanco",
        "kind": "Persona",
        "subtitle": "Persona · F10",
        "note": "El interlocutor cita a Carrero Blanco al tratar los pronósticos sobre la guerra. El nombre propio se completa con el perfil.",
        "claimStatus": "declaracion_de_parte",
        "referenceOnly": true
      },
      {
        "id": "sf1821-agustin-munoz-grandes",
        "name": "Agustín Muñoz Grandes",
        "kind": "Persona",
        "subtitle": "Persona · F10",
        "note": "El rango y los apellidos identifican a Muñoz Grandes al comentar el recibimiento a los retornados.",
        "claimStatus": "declaracion_de_parte",
        "referenceOnly": true
      },
      {
        "id": "f13-stalin",
        "name": "Iósif Stalin",
        "kind": "Persona",
        "subtitle": "Persona · F10",
        "note": "La muerte de Stalin es la referencia temporal que utiliza el entrevistado en su relato sobre los prisioneros.",
        "claimStatus": "opinion_atribuida",
        "referenceOnly": true
      },
      {
        "id": "sf1821-nikita-jrushchov",
        "name": "Nikita Jrushchov",
        "kind": "Persona",
        "subtitle": "Persona · F10",
        "note": "El perfil interpreta una transcripción fonética del apellido en el contexto de la sucesión soviética. La decisión se atribuye al relato.",
        "claimStatus": "declaracion_de_parte",
        "referenceOnly": true
      },
      {
        "id": "f13-churchill",
        "name": "Winston Churchill",
        "kind": "Persona",
        "subtitle": "Persona · F10",
        "note": "Churchill aparece en un comentario sobre las preferencias de Franco y su correspondencia.",
        "claimStatus": "opinion_atribuida",
        "referenceOnly": true
      },
      {
        "id": "f11-primo",
        "name": "José Antonio Primo de Rivera",
        "kind": "Persona",
        "subtitle": "Persona · F10",
        "note": "El nombre compuesto, el contexto falangista y la referencia a los años treinta explican la identificación del perfil.",
        "claimStatus": "opinion_atribuida",
        "referenceOnly": true
      }
    ],
    "edges": [
      {
        "id": "sf10-on-donald-trump",
        "a": "f10-episodio",
        "b": "on-donald-trump",
        "type": "Mención de persona en la fuente 10",
        "note": "El entrevistado emplea a Trump como ejemplo político y comenta actuaciones de su administración.",
        "claimStatus": "opinion_atribuida",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf10-f21-putin",
        "a": "f10-episodio",
        "b": "f21-putin",
        "type": "Mención de persona en la fuente 10",
        "note": "Putin aparece al discutir la política europea hacia Rusia y el uso de paralelismos históricos.",
        "claimStatus": "opinion_atribuida",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf10-on-pedro-sanchez",
        "a": "f10-episodio",
        "b": "on-pedro-sanchez",
        "type": "Mención de persona en la fuente 10",
        "note": "El presentador formula una pregunta sobre la duración de la legislatura al mencionar a Sánchez.",
        "claimStatus": "opinion_atribuida",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf10-f75-milei",
        "a": "f10-episodio",
        "b": "f75-milei",
        "type": "Posible identidad citada en la fuente 10",
        "note": "El subtítulo usa una grafía ambigua. El perfil propone a Javier Milei por el contexto de la conversación sobre las nuevas derechas, pendiente de escuchar el audio.",
        "claimStatus": "identidad_pendiente",
        "confidence": "hipotesis",
        "referenceOnly": true
      },
      {
        "id": "sf10-on-nicolas-maduro",
        "a": "f10-episodio",
        "b": "on-nicolas-maduro",
        "type": "Mención de persona en la fuente 10",
        "note": "El invitado distingue su valoración personal de Maduro de su posición sobre una intervención extranjera.",
        "claimStatus": "opinion_atribuida",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf10-cv26-carrero",
        "a": "f10-episodio",
        "b": "cv26-carrero",
        "type": "Mención de persona en la fuente 10",
        "note": "El interlocutor cita a Carrero Blanco al tratar los pronósticos sobre la guerra. El nombre propio se completa con el perfil.",
        "claimStatus": "declaracion_de_parte",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf10-sf1821-agustin-munoz-grandes",
        "a": "f10-episodio",
        "b": "sf1821-agustin-munoz-grandes",
        "type": "Mención de persona en la fuente 10",
        "note": "El rango y los apellidos identifican a Muñoz Grandes al comentar el recibimiento a los retornados.",
        "claimStatus": "declaracion_de_parte",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf10-f13-stalin",
        "a": "f10-episodio",
        "b": "f13-stalin",
        "type": "Mención de persona en la fuente 10",
        "note": "La muerte de Stalin es la referencia temporal que utiliza el entrevistado en su relato sobre los prisioneros.",
        "claimStatus": "opinion_atribuida",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf10-sf1821-nikita-jrushchov",
        "a": "f10-episodio",
        "b": "sf1821-nikita-jrushchov",
        "type": "Mención de persona en la fuente 10",
        "note": "El perfil interpreta una transcripción fonética del apellido en el contexto de la sucesión soviética. La decisión se atribuye al relato.",
        "claimStatus": "declaracion_de_parte",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf10-f13-churchill",
        "a": "f10-episodio",
        "b": "f13-churchill",
        "type": "Mención de persona en la fuente 10",
        "note": "Churchill aparece en un comentario sobre las preferencias de Franco y su correspondencia.",
        "claimStatus": "opinion_atribuida",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "sf10-f11-primo",
        "a": "f10-episodio",
        "b": "f11-primo",
        "type": "Mención de persona en la fuente 10",
        "note": "El nombre compuesto, el contexto falangista y la referencia a los años treinta explican la identificación del perfil.",
        "claimStatus": "opinion_atribuida",
        "confidence": "documentado",
        "referenceOnly": true
      },
      {
        "id": "f10-rev-informe",
        "a": "cv26-carrero",
        "b": "f10-franco",
        "type": "Informe descrito en la entrevista",
        "note": "El episodio atribuye a Carrero un razonamiento basado en los recursos disponibles para combatir. La conversación con Franco se presenta como relato histórico.",
        "confidence": "documentado",
        "claimStatus": "relato_historico"
      },
      {
        "id": "f10-rev-cartas",
        "a": "f10-franco",
        "b": "f13-churchill",
        "type": "Correspondencia mencionada en el episodio",
        "note": "El interlocutor alude a un intercambio epistolar durante la guerra. Quedan por contrastar las cartas y su contenido.",
        "confidence": "documentado",
        "claimStatus": "relato_historico"
      },
      {
        "id": "f10-rev-analogia",
        "a": "f21-putin",
        "b": "f10-hitler",
        "type": "Analogía histórica cuestionada",
        "note": "El invitado critica un paralelismo entre dirigentes de épocas distintas. La referencia es retórica.",
        "confidence": "documentado",
        "claimStatus": "comparacion_cuestionada"
      }
    ],
    "passages": {
      "on-donald-trump": [
        {
          "range": [
            1023,
            1024
          ],
          "time": "00:40:02",
          "spans": [
            {
              "index": 1023,
              "start": 22,
              "end": 27
            }
          ],
          "observation": "El entrevistado emplea a Trump como ejemplo político y comenta actuaciones de su administración."
        },
        {
          "range": [
            1156,
            1157
          ],
          "time": "00:45:21",
          "spans": [
            {
              "index": 1156,
              "start": 17,
              "end": 22
            }
          ],
          "observation": "El entrevistado emplea a Trump como ejemplo político y comenta actuaciones de su administración."
        },
        {
          "range": [
            1431,
            1432
          ],
          "time": "00:56:13",
          "spans": [
            {
              "index": 1431,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "El entrevistado emplea a Trump como ejemplo político y comenta actuaciones de su administración."
        },
        {
          "range": [
            1526,
            1527
          ],
          "time": "00:59:52",
          "spans": [
            {
              "index": 1526,
              "start": 7,
              "end": 12
            }
          ],
          "observation": "El entrevistado emplea a Trump como ejemplo político y comenta actuaciones de su administración."
        },
        {
          "range": [
            1617,
            1618
          ],
          "time": "01:03:43",
          "spans": [
            {
              "index": 1617,
              "start": 19,
              "end": 24
            }
          ],
          "observation": "El entrevistado emplea a Trump como ejemplo político y comenta actuaciones de su administración."
        }
      ],
      "sf10-on-donald-trump": [
        {
          "range": [
            1023,
            1024
          ],
          "time": "00:40:02",
          "spans": [
            {
              "index": 1023,
              "start": 22,
              "end": 27
            }
          ],
          "observation": "El entrevistado emplea a Trump como ejemplo político y comenta actuaciones de su administración."
        },
        {
          "range": [
            1156,
            1157
          ],
          "time": "00:45:21",
          "spans": [
            {
              "index": 1156,
              "start": 17,
              "end": 22
            }
          ],
          "observation": "El entrevistado emplea a Trump como ejemplo político y comenta actuaciones de su administración."
        },
        {
          "range": [
            1431,
            1432
          ],
          "time": "00:56:13",
          "spans": [
            {
              "index": 1431,
              "start": 0,
              "end": 5
            }
          ],
          "observation": "El entrevistado emplea a Trump como ejemplo político y comenta actuaciones de su administración."
        },
        {
          "range": [
            1526,
            1527
          ],
          "time": "00:59:52",
          "spans": [
            {
              "index": 1526,
              "start": 7,
              "end": 12
            }
          ],
          "observation": "El entrevistado emplea a Trump como ejemplo político y comenta actuaciones de su administración."
        },
        {
          "range": [
            1617,
            1618
          ],
          "time": "01:03:43",
          "spans": [
            {
              "index": 1617,
              "start": 19,
              "end": 24
            }
          ],
          "observation": "El entrevistado emplea a Trump como ejemplo político y comenta actuaciones de su administración."
        }
      ],
      "f21-putin": [
        {
          "range": [
            1782,
            1783
          ],
          "time": "01:10:39",
          "spans": [
            {
              "index": 1782,
              "start": 11,
              "end": 16
            }
          ],
          "observation": "Putin aparece al discutir la política europea hacia Rusia y el uso de paralelismos históricos."
        },
        {
          "range": [
            1842,
            1843
          ],
          "time": "01:13:09",
          "spans": [
            {
              "index": 1842,
              "start": 3,
              "end": 8
            }
          ],
          "observation": "Putin aparece al discutir la política europea hacia Rusia y el uso de paralelismos históricos."
        },
        {
          "range": [
            1843,
            1844
          ],
          "time": "01:13:12",
          "spans": [
            {
              "index": 1843,
              "start": 28,
              "end": 33
            }
          ],
          "observation": "Putin aparece al discutir la política europea hacia Rusia y el uso de paralelismos históricos."
        }
      ],
      "sf10-f21-putin": [
        {
          "range": [
            1782,
            1783
          ],
          "time": "01:10:39",
          "spans": [
            {
              "index": 1782,
              "start": 11,
              "end": 16
            }
          ],
          "observation": "Putin aparece al discutir la política europea hacia Rusia y el uso de paralelismos históricos."
        },
        {
          "range": [
            1842,
            1843
          ],
          "time": "01:13:09",
          "spans": [
            {
              "index": 1842,
              "start": 3,
              "end": 8
            }
          ],
          "observation": "Putin aparece al discutir la política europea hacia Rusia y el uso de paralelismos históricos."
        },
        {
          "range": [
            1843,
            1844
          ],
          "time": "01:13:12",
          "spans": [
            {
              "index": 1843,
              "start": 28,
              "end": 33
            }
          ],
          "observation": "Putin aparece al discutir la política europea hacia Rusia y el uso de paralelismos históricos."
        }
      ],
      "on-pedro-sanchez": [
        {
          "range": [
            2041,
            2042
          ],
          "time": "01:21:16",
          "spans": [
            {
              "index": 2041,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "El presentador formula una pregunta sobre la duración de la legislatura al mencionar a Sánchez."
        }
      ],
      "sf10-on-pedro-sanchez": [
        {
          "range": [
            2041,
            2042
          ],
          "time": "01:21:16",
          "spans": [
            {
              "index": 2041,
              "start": 0,
              "end": 13
            }
          ],
          "observation": "El presentador formula una pregunta sobre la duración de la legislatura al mencionar a Sánchez."
        }
      ],
      "f75-milei": [
        {
          "range": [
            1021,
            1026
          ],
          "time": "00:39:58",
          "spans": [
            {
              "index": 1022,
              "start": 0,
              "end": 8
            },
            {
              "index": 1023,
              "start": 22,
              "end": 27
            },
            {
              "index": 1024,
              "start": 18,
              "end": 23
            }
          ],
          "observation": "La grafía del nombre es incierta. La conversación aporta el contexto político y se conserva la identificación provisional."
        }
      ],
      "sf10-f75-milei": [
        {
          "range": [
            1021,
            1026
          ],
          "time": "00:39:58",
          "spans": [
            {
              "index": 1022,
              "start": 0,
              "end": 8
            },
            {
              "index": 1023,
              "start": 22,
              "end": 27
            },
            {
              "index": 1024,
              "start": 18,
              "end": 23
            }
          ],
          "observation": "La grafía del nombre es incierta. La conversación aporta el contexto político y se conserva la identificación provisional."
        }
      ],
      "on-nicolas-maduro": [
        {
          "range": [
            1529,
            1530
          ],
          "time": "01:00:05",
          "spans": [
            {
              "index": 1529,
              "start": 17,
              "end": 23
            }
          ],
          "observation": "El invitado distingue su valoración personal de Maduro de su posición sobre una intervención extranjera."
        },
        {
          "range": [
            1533,
            1534
          ],
          "time": "01:00:16",
          "spans": [
            {
              "index": 1533,
              "start": 32,
              "end": 38
            }
          ],
          "observation": "El invitado distingue su valoración personal de Maduro de su posición sobre una intervención extranjera."
        },
        {
          "range": [
            1578,
            1579
          ],
          "time": "01:02:18",
          "spans": [
            {
              "index": 1578,
              "start": 27,
              "end": 33
            }
          ],
          "observation": "El invitado distingue su valoración personal de Maduro de su posición sobre una intervención extranjera."
        },
        {
          "range": [
            1580,
            1581
          ],
          "time": "01:02:24",
          "spans": [
            {
              "index": 1580,
              "start": 19,
              "end": 25
            }
          ],
          "observation": "El invitado distingue su valoración personal de Maduro de su posición sobre una intervención extranjera."
        }
      ],
      "sf10-on-nicolas-maduro": [
        {
          "range": [
            1529,
            1530
          ],
          "time": "01:00:05",
          "spans": [
            {
              "index": 1529,
              "start": 17,
              "end": 23
            }
          ],
          "observation": "El invitado distingue su valoración personal de Maduro de su posición sobre una intervención extranjera."
        },
        {
          "range": [
            1533,
            1534
          ],
          "time": "01:00:16",
          "spans": [
            {
              "index": 1533,
              "start": 32,
              "end": 38
            }
          ],
          "observation": "El invitado distingue su valoración personal de Maduro de su posición sobre una intervención extranjera."
        },
        {
          "range": [
            1578,
            1579
          ],
          "time": "01:02:18",
          "spans": [
            {
              "index": 1578,
              "start": 27,
              "end": 33
            }
          ],
          "observation": "El invitado distingue su valoración personal de Maduro de su posición sobre una intervención extranjera."
        },
        {
          "range": [
            1580,
            1581
          ],
          "time": "01:02:24",
          "spans": [
            {
              "index": 1580,
              "start": 19,
              "end": 25
            }
          ],
          "observation": "El invitado distingue su valoración personal de Maduro de su posición sobre una intervención extranjera."
        }
      ],
      "cv26-carrero": [
        {
          "range": [
            304,
            305
          ],
          "time": "00:11:29",
          "spans": [
            {
              "index": 304,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El interlocutor cita a Carrero Blanco al tratar los pronósticos sobre la guerra. El nombre propio se completa con el perfil."
        },
        {
          "range": [
            305,
            306
          ],
          "time": "00:11:31",
          "spans": [
            {
              "index": 305,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El interlocutor cita a Carrero Blanco al tratar los pronósticos sobre la guerra. El nombre propio se completa con el perfil."
        },
        {
          "range": [
            436,
            438
          ],
          "time": "00:16:39",
          "spans": [
            {
              "index": 436,
              "start": 33,
              "end": 40
            },
            {
              "index": 437,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El interlocutor cita a Carrero Blanco al tratar los pronósticos sobre la guerra. El nombre propio se completa con el perfil."
        },
        {
          "range": [
            452,
            453
          ],
          "time": "00:17:11",
          "spans": [
            {
              "index": 452,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El interlocutor cita a Carrero Blanco al tratar los pronósticos sobre la guerra. El nombre propio se completa con el perfil."
        },
        {
          "range": [
            453,
            454
          ],
          "time": "00:17:14",
          "spans": [
            {
              "index": 453,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El interlocutor cita a Carrero Blanco al tratar los pronósticos sobre la guerra. El nombre propio se completa con el perfil."
        },
        {
          "range": [
            456,
            458
          ],
          "time": "00:17:18",
          "spans": [
            {
              "index": 456,
              "start": 31,
              "end": 38
            },
            {
              "index": 457,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El interlocutor cita a Carrero Blanco al tratar los pronósticos sobre la guerra. El nombre propio se completa con el perfil."
        },
        {
          "range": [
            458,
            459
          ],
          "time": "00:17:22",
          "spans": [
            {
              "index": 458,
              "start": 26,
              "end": 40
            }
          ],
          "observation": "El interlocutor cita a Carrero Blanco al tratar los pronósticos sobre la guerra. El nombre propio se completa con el perfil."
        }
      ],
      "sf10-cv26-carrero": [
        {
          "range": [
            304,
            305
          ],
          "time": "00:11:29",
          "spans": [
            {
              "index": 304,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El interlocutor cita a Carrero Blanco al tratar los pronósticos sobre la guerra. El nombre propio se completa con el perfil."
        },
        {
          "range": [
            305,
            306
          ],
          "time": "00:11:31",
          "spans": [
            {
              "index": 305,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El interlocutor cita a Carrero Blanco al tratar los pronósticos sobre la guerra. El nombre propio se completa con el perfil."
        },
        {
          "range": [
            436,
            438
          ],
          "time": "00:16:39",
          "spans": [
            {
              "index": 436,
              "start": 33,
              "end": 40
            },
            {
              "index": 437,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El interlocutor cita a Carrero Blanco al tratar los pronósticos sobre la guerra. El nombre propio se completa con el perfil."
        },
        {
          "range": [
            452,
            453
          ],
          "time": "00:17:11",
          "spans": [
            {
              "index": 452,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El interlocutor cita a Carrero Blanco al tratar los pronósticos sobre la guerra. El nombre propio se completa con el perfil."
        },
        {
          "range": [
            453,
            454
          ],
          "time": "00:17:14",
          "spans": [
            {
              "index": 453,
              "start": 0,
              "end": 14
            }
          ],
          "observation": "El interlocutor cita a Carrero Blanco al tratar los pronósticos sobre la guerra. El nombre propio se completa con el perfil."
        },
        {
          "range": [
            456,
            458
          ],
          "time": "00:17:18",
          "spans": [
            {
              "index": 456,
              "start": 31,
              "end": 38
            },
            {
              "index": 457,
              "start": 0,
              "end": 6
            }
          ],
          "observation": "El interlocutor cita a Carrero Blanco al tratar los pronósticos sobre la guerra. El nombre propio se completa con el perfil."
        },
        {
          "range": [
            458,
            459
          ],
          "time": "00:17:22",
          "spans": [
            {
              "index": 458,
              "start": 26,
              "end": 40
            }
          ],
          "observation": "El interlocutor cita a Carrero Blanco al tratar los pronósticos sobre la guerra. El nombre propio se completa con el perfil."
        }
      ],
      "sf1821-agustin-munoz-grandes": [
        {
          "range": [
            289,
            290
          ],
          "time": "00:10:59",
          "spans": [
            {
              "index": 289,
              "start": 8,
              "end": 21
            }
          ],
          "observation": "El rango y los apellidos identifican a Muñoz Grandes al comentar el recibimiento a los retornados."
        }
      ],
      "sf10-sf1821-agustin-munoz-grandes": [
        {
          "range": [
            289,
            290
          ],
          "time": "00:10:59",
          "spans": [
            {
              "index": 289,
              "start": 8,
              "end": 21
            }
          ],
          "observation": "El rango y los apellidos identifican a Muñoz Grandes al comentar el recibimiento a los retornados."
        }
      ],
      "f13-stalin": [
        {
          "range": [
            275,
            276
          ],
          "time": "00:10:28",
          "spans": [
            {
              "index": 275,
              "start": 17,
              "end": 23
            }
          ],
          "observation": "La muerte de Stalin es la referencia temporal que utiliza el entrevistado en su relato sobre los prisioneros."
        }
      ],
      "sf10-f13-stalin": [
        {
          "range": [
            275,
            276
          ],
          "time": "00:10:28",
          "spans": [
            {
              "index": 275,
              "start": 17,
              "end": 23
            }
          ],
          "observation": "La muerte de Stalin es la referencia temporal que utiliza el entrevistado en su relato sobre los prisioneros."
        }
      ],
      "sf1821-nikita-jrushchov": [
        {
          "range": [
            275,
            280
          ],
          "time": "00:10:28",
          "spans": [
            {
              "index": 275,
              "start": 17,
              "end": 23
            },
            {
              "index": 275,
              "start": 30,
              "end": 36
            },
            {
              "index": 276,
              "start": 10,
              "end": 17
            },
            {
              "index": 279,
              "start": 26,
              "end": 37
            }
          ],
          "observation": "El nombre transcrito se resuelve mediante el contexto político y el perfil del episodio. La identificación queda sujeta al cotejo de audio."
        }
      ],
      "sf10-sf1821-nikita-jrushchov": [
        {
          "range": [
            275,
            280
          ],
          "time": "00:10:28",
          "spans": [
            {
              "index": 275,
              "start": 17,
              "end": 23
            },
            {
              "index": 275,
              "start": 30,
              "end": 36
            },
            {
              "index": 276,
              "start": 10,
              "end": 17
            },
            {
              "index": 279,
              "start": 26,
              "end": 37
            }
          ],
          "observation": "El nombre transcrito se resuelve mediante el contexto político y el perfil del episodio. La identificación queda sujeta al cotejo de audio."
        }
      ],
      "f13-churchill": [
        {
          "range": [
            489,
            490
          ],
          "time": "00:18:23",
          "spans": [
            {
              "index": 489,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "Churchill aparece en un comentario sobre las preferencias de Franco y su correspondencia."
        }
      ],
      "sf10-f13-churchill": [
        {
          "range": [
            489,
            490
          ],
          "time": "00:18:23",
          "spans": [
            {
              "index": 489,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "Churchill aparece en un comentario sobre las preferencias de Franco y su correspondencia."
        }
      ],
      "f11-primo": [
        {
          "range": [
            570,
            574
          ],
          "time": "00:21:24",
          "spans": [
            {
              "index": 570,
              "start": 25,
              "end": 36
            },
            {
              "index": 571,
              "start": 32,
              "end": 36
            },
            {
              "index": 572,
              "start": 0,
              "end": 7
            },
            {
              "index": 573,
              "start": 18,
              "end": 25
            }
          ],
          "observation": "El nombre de pila se reparte en dos segmentos. El perfil completa los apellidos a partir del contexto."
        }
      ],
      "sf10-f11-primo": [
        {
          "range": [
            570,
            574
          ],
          "time": "00:21:24",
          "spans": [
            {
              "index": 570,
              "start": 25,
              "end": 36
            },
            {
              "index": 571,
              "start": 32,
              "end": 36
            },
            {
              "index": 572,
              "start": 0,
              "end": 7
            },
            {
              "index": 573,
              "start": 18,
              "end": 25
            }
          ],
          "observation": "El nombre de pila se reparte en dos segmentos. El perfil completa los apellidos a partir del contexto."
        }
      ],
      "f10-rev-informe": [
        {
          "range": [
            448,
            460
          ],
          "time": "00:17:02",
          "spans": [
            {
              "index": 449,
              "start": 4,
              "end": 24
            },
            {
              "index": 452,
              "start": 0,
              "end": 14
            },
            {
              "index": 452,
              "start": 25,
              "end": 31
            },
            {
              "index": 458,
              "start": 0,
              "end": 9
            }
          ],
          "observation": "Se describe un pronóstico razonado y su presentación a Franco. El testimonio no permite comprobar por sí solo el escrito citado."
        }
      ],
      "f10-rev-cartas": [
        {
          "range": [
            487,
            492
          ],
          "time": "00:18:19",
          "spans": [
            {
              "index": 487,
              "start": 0,
              "end": 6
            },
            {
              "index": 489,
              "start": 0,
              "end": 9
            },
            {
              "index": 490,
              "start": 0,
              "end": 24
            }
          ],
          "observation": "El pasaje identifica a los corresponsales y el periodo aproximado. La atribución de simpatías es una interpretación."
        }
      ],
      "f10-rev-analogia": [
        {
          "range": [
            1841,
            1847
          ],
          "time": "01:13:06",
          "spans": [
            {
              "index": 1842,
              "start": 3,
              "end": 8
            },
            {
              "index": 1843,
              "start": 14,
              "end": 20
            },
            {
              "index": 1844,
              "start": 13,
              "end": 25
            }
          ],
          "observation": "El entrevistado reproduce la comparación para cuestionarla. El sentido de la crítica depende también de las líneas siguientes."
        }
      ],
      "study-f10-semiramis-barcelona-1954": [
        {
          "range": [
            283,
            291
          ],
          "time": "00:10:45",
          "spans": [
            {
              "index": 284,
              "start": 22,
              "end": 31
            },
            {
              "index": 287,
              "start": 8,
              "end": 17
            },
            {
              "index": 289,
              "start": 8,
              "end": 21
            }
          ],
          "observation": "Se identifican el barco, la ciudad y la persona que recibe a los retornados. La fecha se verifica en la ficha de la fotografía."
        }
      ]
    },
    "ideas": [
      {
        "id": "idea-f10-rev-comparacion",
        "title": "Citar una comparación puede ser una forma de rechazarla",
        "statement": "La conversación reproduce un paralelismo entre Putin y Hitler para criticarlo. Si la cita termina en la comparación, la ficha atribuye al hablante la tesis que está discutiendo.",
        "kind": "concepto",
        "domain": "Análisis del discurso",
        "status": "marco_analitico",
        "origin": "desglose_editorial",
        "source": {
          "sourceId": "F10",
          "title": "La historia oculta de España · Juan Manuel de Prada",
          "location": "01:13:06–01:13:18",
          "exactQuote": false
        },
        "inquiry": "¿Dónde acaba la opinión reproducida y empieza la valoración de quien la cita?",
        "evidence": [
          {
            "sourceId": "F10",
            "anchor": "01:13:06–01:13:18",
            "segmentRange": [
              1841,
              1847
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "El entrevistado reproduce la comparación para cuestionarla. El sentido de la crítica depende también de las líneas siguientes."
          }
        ]
      }
    ],
    "links": [
      {
        "id": "r-f10-rev-comparacion",
        "from": "idea-f10-rev-comparacion",
        "to": "idea-0093",
        "kind": "complementa",
        "note": "Antes de evaluar un parecido hace falta identificar quién lo propone y quién lo cuestiona.",
        "strength": "conceptual",
        "evidence": [
          {
            "sourceId": "F10",
            "anchor": "01:13:06–01:13:18",
            "segmentRange": [
              1841,
              1847
            ],
            "role": "interpretacion_editorial",
            "verifiedFromCanonical": true,
            "readAt": "2026-12-21",
            "description": "El entrevistado reproduce la comparación para cuestionarla. El sentido de la crítica depende también de las líneas siguientes."
          }
        ]
      }
    ],
    "decisions": []
  }
};
global.IDEA_TELARANA_PASSAGE_REVIEWS=reviews;
// Las notas originales de F01 usaban un minuto orientativo. Sustituimos solo
// esa nota editorial y conservamos las comprobaciones y documentos posteriores.
function reconcileF01(study,review){
 if(!study)return;
 const records=new Map([...study.nodes,...study.edges].map(record=>[record.id,record]));
 for(const [id,pins] of Object.entries(review.passages)){
  if(!pins[0].support)continue;
  const record=records.get(id),change=review.revisedRelations[id];
  if(!record)throw new Error("F01 sin ficha para "+id);
  if(["cv26-hsi","cv26-ariza","cv26-dgse","cv26-pujol-ferrusola"].includes(id)){
   record.claimStatus="identidad_por_contrastar";
   record.confidence="indicio";
  }
  if(change){
   record.type=change.type;
   if(change.a)record.a=change.a;
   record.claimStatus=change.a?"relato":"identificacion_contextual";
   record.confidence=change.a?"documentado":"indicio";
  }
  const notes=record.podcastNotes||[];
  const previous=notes.find(n=>n.episodeId===review.metadata.id&&Number.isFinite(n.timeSec));
  const exact=pins.map(pin=>{
   const timeSec=pin.time.split(":").reduce((seconds,part)=>seconds*60+Number(part),0);
   const source=review.metadata.url+"&t="+timeSec+"s";
   return {episodeId:review.metadata.id,f01Passage:true,title:"F01 · "+pin.time+" · "+(record.type||record.name),
    publishedAt:review.metadata.publishedAt,sourceOrder:1,timeSec,source,transcriptSource:source,
    status:record.claimStatus||previous?.status||"relato",text:pin.observation,
    transcriptVerified:true,audioVerified:false,minuteVerified:false,
    transcriptLocator:{unit:"caption_segments",segmentIndex:pin.range[0],endSegmentExclusive:pin.range[1],timecode:pin.time,indexBasis:"zero_based"}};
  });
  record.podcastNotes=[...exact,...notes.filter(n=>n!==previous&&!n.f01Passage)];
  record.source=exact[0].source;
  record.note=change?.reason||exact.map(n=>n.text).join(" ");
  record.review={...record.review,source:record.source,evidence:record.note,reviewDate:"2026-12-21"};
 }
}
reconcileF01(global.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO,reviews["01"]);
// Incorporar los pasajes complementarios sin sustituir el documento de
// contraste ni atribuir al invitado datos que solo constan en ese documento.
const originals={
 "02":["IDEA_TELARANA_EPISODE_CEUTA_2026","IDEA_TELARANA_CEUTA_TRANSCRIPT_REVIEW"],
 "03":["IDEA_TELARANA_SOURCE03_EDITORIAL"],"04":["IDEA_TELARANA_SOURCE04_HISTORICAL"],
 "05":["IDEA_TELARANA_SOURCE05_EDITORIAL"],"06":["IDEA_TELARANA_SOURCE06_PODCAST"],
 "07":["IDEA_TELARANA_SOURCE07_PODCAST"],"08":["IDEA_TELARANA_SOURCE08_EDITORIAL"],
 "09":["IDEA_TELARANA_SOURCE09_REVIEW"],"10":["IDEA_TELARANA_F10_REVIEW"]
};
function addReviewedSources(code,review){
 if(!review.passageAudit)return;
 for(const name of originals[code]){
  const study=global[name];
  if(!study)continue;
  for(const record of [...study.nodes,...study.edges]){
   const refs=review.passages[record.id]?.filter(pin=>pin.support);
   if(!refs?.length)continue;
   const description=refs.map(pin=>pin.observation).join(" ");
   const notes=(record.podcastNotes||[]).filter(n=>n.passageReview!==code);
   if(refs.some(pin=>pin.episodeEvidence)&&/sinopsis|resumen.editorial|no transcrita|no se dispone todavía|hasta disponer del texto/i.test([record.note,record.claimStatus,notes[0]?.status].join(" "))){
    record.note=description;
    record.claimStatus="mencion_en_la_transcripcion";
    for(const n of notes)if(/sinopsis|resumen.editorial|no transcrita|no se dispone todavía|hasta disponer del texto/i.test(n.status+" "+n.title+" "+n.text)){
     n.text=description;
     n.status="referencia_editorial";
    }
   }
   const exact=refs.map(pin=>{
    const timeSec=code==="05"?null:pin.time.split(":").reduce((n,t)=>n*60+Number(t),0);
    const source=review.metadata.url+(timeSec===null?"":"&t="+timeSec+"s");
    const [start,end]=pin.range;
    const location=timeSec===null?"Líneas "+(start+1)+"–"+end:pin.time;
    return {passageReview:code,episodeId:review.metadata.id,sourceOrder:Number(code),
     publishedAt:review.metadata.publishedAt,title:"F"+code+" · "+location+" · "+(record.name||record.type),
     text:pin.observation,status:pin.support,source,timeSec,transcriptVerified:true,audioVerified:false,minuteVerified:false,
     transcriptLocator:{unit:timeSec===null?"document_lines":"caption_segments",segmentIndex:start,endSegmentExclusive:end,timecode:pin.time,indexBasis:"zero_based"}};
   });
   record.podcastNotes=[...exact,...notes];
  }
 }
}
for(const [code,review] of Object.entries(reviews)){
 addReviewedSources(code,review);
 const {metadata,passages}=review;
 // Mantener separada la red conceptual. No añadir sus nodos al grafo de entidades.
 const graph=global.IDEALAB_IDEAS_GRAPH;
 if(graph){
  for(const node of review.ideas)graph.nodes.push(node);
  for(const edge of review.links)graph.edges.push(edge);
 }
 for(const item of [...review.nodes,...review.edges]){
  item.episodeId=metadata.id;
  item.source=item.source||metadata.url;
  item.podcastNotes=(passages[item.id]||[]).map(pin=>{
   const note={episodeId:metadata.id,sourceOrder:Number(code),publishedAt:metadata.publishedAt,
    title:"F"+code+" · "+pin.time+" · referencia de lectura",source:metadata.url,
    text:pin.observation,status:item.claimStatus||"mencion_en_la_transcripcion",timeSec:null,
    transcriptVerified:true,audioVerified:false,minuteVerified:false};
   if(code!=="05"){
    note.timeSec=pin.time.split(":").reduce((n,s)=>n*60+Number(s),0);
    note.source=note.transcriptSource=metadata.url+"&t="+note.timeSec+"s";
    note.transcriptLocator={unit:"caption_segments",segmentIndex:pin.range[0],endSegmentExclusive:pin.range[1],timecode:pin.time,indexBasis:"zero_based"};
   }
   return note;
  });
 }
}
})(window);
