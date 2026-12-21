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
    ]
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
    ]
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
    ]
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
    "decisions": []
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
for(const [code,review] of Object.entries(reviews)){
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
