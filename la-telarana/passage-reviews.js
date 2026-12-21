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
