/* F100 · Roca Barea y la historia de los imperios */
(function(graph){
"use strict";
const nodes = [
  {
    "id": "idea-f100-map",
    "title": "Las omisiones también moldean la memoria histórica",
    "statement": "Roca Barea compara la historia con una casa que tiene habitaciones cerradas. Si solo se iluminan los mismos hechos, los pasillos parecen conducir a ninguna parte.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "00:00:00–00:00:37 · segmentos 0 a 5",
      "exactQuote": false
    },
    "inquiry": "¿Qué hechos ausentes cambiarían la explicación?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:00:00–00:00:37 · segmentos 0 a 5",
        "segmentRange": [
          0,
          6
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Roca Barea compara la historia con una casa que tiene habitaciones cerradas. Si solo se iluminan los mismos hechos, los pasillos parecen conducir a ninguna parte.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "00:01:35–00:05:13 · segmentos 14 a 43",
        "segmentRange": [
          14,
          44
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Roca Barea compara la historia con una casa que tiene habitaciones cerradas. Si solo se iluminan los mismos hechos, los pasillos parecen conducir a ninguna parte.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-rev",
    "title": "Incentivos académicos y revisión histórica",
    "statement": "Para Roca Barea, una ciencia viva revisa sus conclusiones. Cree que el riesgo profesional disuade de volver sobre asuntos polémicos tras el éxito de un libro.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "00:05:21–00:09:15 · segmentos 44 a 75",
      "exactQuote": false
    },
    "inquiry": "¿Se puede medir el abandono de esas líneas de investigación?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:05:21–00:09:15 · segmentos 44 a 75",
        "segmentRange": [
          44,
          76
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Para Roca Barea, una ciencia viva revisa sus conclusiones. Cree que el riesgo profesional disuade de volver sobre asuntos polémicos tras el éxito de un libro.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-pow",
    "title": "El prejuicio cultural como coste diplomático",
    "statement": "Según la lectura de Roca Barea, Powell escribió para sus compatriotas. Temía que los prejuicios de EE. UU. impidieran una alianza con Hispanoamérica.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "00:09:24–00:13:42 · segmentos 76 a 108",
      "exactQuote": false
    },
    "inquiry": "¿Qué decisiones estadounidenses vincula Powell a ese prejuicio?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:09:24–00:13:42 · segmentos 76 a 108",
        "segmentRange": [
          76,
          109
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Según la lectura de Roca Barea, Powell escribió para sus compatriotas. Temía que los prejuicios de EE. UU. impidieran una alianza con Hispanoamérica.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-dur",
    "title": "La duración como criterio de imperio",
    "statement": "Roca Barea reserva el nombre de imperio para un orden que atraviesa generaciones. Roma dejó instituciones durante siglos. La expansión napoleónica se deshizo en una vida.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "00:14:57–00:17:36 · segmentos 118 a 138",
      "exactQuote": false
    },
    "inquiry": "¿Cuántas generaciones necesita un proyecto para cumplir ese criterio?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:14:57–00:17:36 · segmentos 118 a 138",
        "segmentRange": [
          118,
          139
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Roca Barea reserva el nombre de imperio para un orden que atraviesa generaciones. Roma dejó instituciones durante siglos. La expansión napoleónica se deshizo en una vida.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-col",
    "title": "El debate sobre llamar colonia a Nueva España",
    "statement": "La invitada asocia el colonialismo a la industria y sus materias primas. Por ese criterio prefiere llamar a Nueva España reino de ultramar. Es una definición discutida.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "00:17:46–00:20:19 · segmentos 139 a 159",
      "exactQuote": false
    },
    "inquiry": "¿Qué relaciones de dependencia quedan fuera si se adopta esa definición?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:17:46–00:20:19 · segmentos 139 a 159",
        "segmentRange": [
          139,
          160
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La invitada asocia el colonialismo a la industria y sus materias primas. Por ese criterio prefiere llamar a Nueva España reino de ultramar. Es una definición discutida.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-cad",
    "title": "Pertenencia constitucional y representación efectiva",
    "statement": "Cádiz incluyó en la nación a españoles de ambos hemisferios. La propia invitada reconoce el desequilibrio de representantes y las dificultades del viaje desde América.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "00:20:19–00:22:46 · segmentos 159 a 178",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se distribuían la ciudadanía y los escaños?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:20:19–00:22:46 · segmentos 159 a 178",
        "segmentRange": [
          159,
          179
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Cádiz incluyó en la nación a españoles de ambos hemisferios. La propia invitada reconoce el desequilibrio de representantes y las dificultades del viaje desde América.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Congreso de los Diputados · Constitución de 1812, artículos 1 y 18",
        "url": "https://www.congreso.es/constitucion/ficheros/historicas/cons_1812.pdf#page=1"
      }
    ]
  },
  {
    "id": "idea-f100-pob",
    "title": "La ocupación estable depende de la población",
    "statement": "Roca Barea compara el avance comercial chino con las conquistas europeas. Atribuye las alianzas y el mestizaje en América a la escasez de pobladores españoles.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "00:22:53–00:26:32 · segmentos 179 a 207",
      "exactQuote": false
    },
    "inquiry": "¿Cómo varió el papel de cada pueblo aliado por región?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:22:53–00:26:32 · segmentos 179 a 207",
        "segmentRange": [
          179,
          208
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Roca Barea compara el avance comercial chino con las conquistas europeas. Atribuye las alianzas y el mestizaje en América a la escasez de pobladores españoles.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-tre",
    "title": "Rivalidad imperial y relato de la independencia estadounidense",
    "statement": "Tras la Guerra de los Siete Años, Francia perdió posiciones en América. La invitada subraya su apoyo posterior a los rebeldes frente al relato de una ruptura puramente interna.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "00:26:43–00:30:55 · segmentos 208 a 240",
      "exactQuote": false
    },
    "inquiry": "¿Qué peso tuvo la ayuda francesa frente a las causas internas?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:26:43–00:30:55 · segmentos 208 a 240",
        "segmentRange": [
          208,
          241
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Tras la Guerra de los Siete Años, Francia perdió posiciones en América. La invitada subraya su apoyo posterior a los rebeldes frente al relato de una ruptura puramente interna.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Departamento de Estado · Tratados entre EE. UU. y Francia",
        "url": "https://history.state.gov/countries/france"
      }
    ]
  },
  {
    "id": "idea-f100-bar",
    "title": "Los barcos limitaban el traslado de población",
    "statement": "La Victoria volvió con tan poca gente que apenas podían turnarse para achicar agua. Roca Barea usa el viaje de Elcano para mostrar lo difícil que era enviar pobladores.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "00:30:59–00:33:10 · segmentos 241 a 260",
      "exactQuote": false
    },
    "inquiry": "¿En qué difieren una expedición y un flujo migratorio estable?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:30:59–00:33:10 · segmentos 241 a 260",
        "segmentRange": [
          241,
          261
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La Victoria volvió con tan poca gente que apenas podían turnarse para achicar agua. Roca Barea usa el viaje de Elcano para mostrar lo difícil que era enviar pobladores.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Ministerio de Cultura · Carta de Elcano desde Sanlúcar",
        "url": "https://www.cultura.gob.es/cultura/archivos/informacion-general/adquisiciones-donaciones/2014/agi/elcano.html"
      }
    ]
  },
  {
    "id": "idea-f100-ali",
    "title": "La agencia de los aliados indígenas en la conquista",
    "statement": "En el asedio de Tenochtitlan, Cortés contó con numerosos aliados indígenas. Roca Barea pone a los tlaxcaltecas en primer plano al preguntar quién conquistó la ciudad.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "00:33:10–00:33:53 · segmentos 260 a 265",
      "exactQuote": false
    },
    "inquiry": "¿Qué intereses propios perseguía cada pueblo?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:33:10–00:33:53 · segmentos 260 a 265",
        "segmentRange": [
          260,
          266
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En el asedio de Tenochtitlan, Cortés contó con numerosos aliados indígenas. Roca Barea pone a los tlaxcaltecas en primer plano al preguntar quién conquistó la ciudad.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ],
    "documentaryReferences": [
      {
        "label": "INAH · El asedio de Tenochtitlan y los ejércitos aliados",
        "url": "https://mexicograndezaydiversidad.inah.gob.mx/images/fasciculos/MexicoGrandezaDiversidad_F-07.pdf#page=15"
      }
    ]
  },
  {
    "id": "idea-f100-img",
    "title": "La imagen como vehículo de adaptación religiosa",
    "statement": "Para la invitada, las imágenes conectaron el cristianismo con pueblos acostumbrados a ver y tocar a sus dioses. María añadía una figura maternal cercana.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "00:33:53–00:37:48 · segmentos 265 a 295",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo y dónde se difundieron las primeras imágenes?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:33:53–00:37:48 · segmentos 265 a 295",
        "segmentRange": [
          265,
          296
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Para la invitada, las imágenes conectaron el cristianismo con pueblos acostumbrados a ver y tocar a sus dioses. María añadía una figura maternal cercana.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-culto",
    "title": "Devoción e identidad local",
    "statement": "La Virgen del Carmen en Málaga y Guadalupe en México expresan pertenencia local. La invitada reconoce también signos prehispánicos junto a los crucificados.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "00:37:56–00:40:24 · segmentos 296 a 316",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se distingue la integración de símbolos de la imposición religiosa?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:37:56–00:40:24 · segmentos 296 a 316",
        "segmentRange": [
          296,
          317
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La Virgen del Carmen en Málaga y Guadalupe en México expresan pertenencia local. La invitada reconoce también signos prehispánicos junto a los crucificados.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-rel",
    "title": "Una frontera cultural anterior a la Reforma",
    "statement": "Roca Barea se pregunta si la Reforma dejó al descubierto diferencias anteriores a Carlos V entre territorios más y menos romanizados. Irlanda complica su hipótesis.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "00:40:24–00:44:43 · segmentos 316 a 351",
      "exactQuote": false
    },
    "inquiry": "¿Qué otros casos contradicen la geografía propuesta?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:40:24–00:44:43 · segmentos 316 a 351",
        "segmentRange": [
          316,
          352
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Roca Barea se pregunta si la Reforma dejó al descubierto diferencias anteriores a Carlos V entre territorios más y menos romanizados. Irlanda complica su hipótesis.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-dem",
    "title": "Estructura de edades y descenso de la fecundidad",
    "statement": "Pasar de seis hijos a tres todavía deja una población joven. La invitada usa ese ejemplo para explicar por qué la caída de la fecundidad se percibe a ritmos distintos.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "00:44:53–00:49:20 · segmentos 352 a 387",
      "exactQuote": false
    },
    "inquiry": "¿Cómo varía la proyección si se incluye la migración?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:44:53–00:49:20 · segmentos 352 a 387",
        "segmentRange": [
          352,
          388
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Pasar de seis hijos a tres todavía deja una población joven. La invitada usa ese ejemplo para explicar por qué la caída de la fecundidad se percibe a ritmos distintos.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-rus",
    "title": "Los templos supervivientes no miden por sí solos la represión",
    "statement": "Roca Barea recuerda iglesias abiertas tras la caída soviética. Hubo también cierres forzosos documentados. Ella misma duda de la leyenda de Stalin y la Virgen de Kazán.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "00:49:28–00:52:31 · segmentos 388 a 412",
      "exactQuote": false
    },
    "inquiry": "¿Qué iglesias desaparecidas quedan fuera de la observación?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:49:28–00:52:31 · segmentos 388 a 412",
        "segmentRange": [
          388,
          413
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Roca Barea recuerda iglesias abiertas tras la caída soviética. Hubo también cierres forzosos documentados. Ella misma duda de la leyenda de Stalin y la Virgen de Kazán.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Biblioteca del Congreso · Campaña antirreligiosa soviética",
        "url": "https://www.loc.gov/exhibits/archives/intn"
      }
    ]
  },
  {
    "id": "idea-f100-fiesta",
    "title": "La fiesta como soporte de la práctica religiosa",
    "statement": "Frente a los templos reconvertidos en bibliotecas, Roca Barea propone el ejemplo de la Semana Santa. El barrio se reúne para celebrar además de practicar la fe.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "00:52:39–00:54:15 · segmentos 413 a 426",
      "exactQuote": false
    },
    "inquiry": "¿Qué participación es religiosa y cuál cultural?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:52:39–00:54:15 · segmentos 413 a 426",
        "segmentRange": [
          413,
          427
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Frente a los templos reconvertidos en bibliotecas, Roca Barea propone el ejemplo de la Semana Santa. El barrio se reúne para celebrar además de practicar la fe.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-bal",
    "title": "El punto de comparación cambia el balance imperial",
    "statement": "La autora contrapone las guerras previas a Roma y los acueductos posteriores. Sostiene que un balance debe incluir tanto la conquista como el orden que dejó.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "00:54:22–00:56:37 · segmentos 427 a 444",
      "exactQuote": false
    },
    "inquiry": "¿Qué pérdidas de los sometidos faltan en esa comparación?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:54:22–00:56:37 · segmentos 427 a 444",
        "segmentRange": [
          427,
          445
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La autora contrapone las guerras previas a Roma y los acueductos posteriores. Sostiene que un balance debe incluir tanto la conquista como el orden que dejó.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-plan",
    "title": "Protección exterior y bienestar europeo",
    "statement": "La invitada relaciona la protección de EE. UU. con el bienestar europeo. Cita las dos guerras mundiales y el Plan Marshall. Su argumento depende de imaginar Europa sin esa ayuda.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "00:56:46–00:58:42 · segmentos 445 a 460",
      "exactQuote": false
    },
    "inquiry": "¿Cómo separar el efecto de la ayuda del de las políticas internas?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:56:46–00:58:42 · segmentos 445 a 460",
        "segmentRange": [
          445,
          461
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La invitada relaciona la protección de EE. UU. con el bienestar europeo. Cita las dos guerras mundiales y el Plan Marshall. Su argumento depende de imaginar Europa sin esa ayuda.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-paso",
    "title": "La traslación del poder entre imperios",
    "statement": "Roca Barea sigue el poder desde Mesopotamia hasta el Atlántico. Ve en el ascenso de China frente a EE. UU. el último relevo de una secuencia que cree recurrente.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "00:58:46–01:02:07 · segmentos 461 a 490",
      "exactQuote": false
    },
    "inquiry": "¿Qué indicaría que dos potencias van a coexistir en vez de sucederse?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:58:46–01:02:07 · segmentos 461 a 490",
        "segmentRange": [
          461,
          491
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Roca Barea sigue el poder desde Mesopotamia hasta el Atlántico. Ve en el ascenso de China frente a EE. UU. el último relevo de una secuencia que cree recurrente.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-corn",
    "title": "La ficción como vía a la crisis republicana",
    "statement": "En Ingrata patria, Cornelia dirige su casa y educa a dos reformadores asesinados. Roca Barea ve en su fracaso el paso a las guerras civiles que debilitaron la República.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "01:02:10–01:04:35 · segmentos 491 a 510",
      "exactQuote": false
    },
    "inquiry": "¿Qué procede de las fuentes romanas y qué pertenece a la novela?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:02:10–01:04:35 · segmentos 491 a 510",
        "segmentRange": [
          491,
          511
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En Ingrata patria, Cornelia dirige su casa y educa a dos reformadores asesinados. Roca Barea ve en su fracaso el paso a las guerras civiles que debilitaron la República.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-jue",
    "title": "La genealogía de una imagen nacional negativa",
    "statement": "Para Roca Barea, España heredó prejuicios franceses sobre Rusia. A esa primera capa añade la rivalidad británica con el avance ruso hacia el sur.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "01:04:43–01:08:04 · segmentos 511 a 537",
      "exactQuote": false
    },
    "inquiry": "¿Qué textos permiten seguir la transmisión de esos prejuicios?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:04:43–01:08:04 · segmentos 511 a 537",
        "segmentRange": [
          511,
          538
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Para Roca Barea, España heredó prejuicios franceses sobre Rusia. A esa primera capa añade la rivalidad británica con el avance ruso hacia el sur.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-rus2",
    "title": "El acercamiento entre Rusia y China como respuesta a Occidente",
    "statement": "Roca Barea interpreta el discurso de Putin en Berlín como una oferta de cooperación. Atribuye el giro de Rusia hacia China al rechazo occidental y lo cree irreversible.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "01:08:04–01:11:00 · segmentos 537 a 560",
      "exactQuote": false
    },
    "inquiry": "¿Qué factores propios de ambos países explican ese acercamiento?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:08:04–01:11:00 · segmentos 537 a 560",
        "segmentRange": [
          537,
          561
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Roca Barea interpreta el discurso de Putin en Berlín como una oferta de cooperación. Atribuye el giro de Rusia hacia China al rechazo occidental y lo cree irreversible.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Bundestag · Intervención del presidente ruso",
        "url": "https://www.bundestag.de/parlament/geschichte/gastredner/putin"
      }
    ]
  },
  {
    "id": "idea-f100-err",
    "title": "La erosión de alianzas como indicio de declive",
    "statement": "Roca Barea relaciona la pérdida de La Habana con una alianza mal elegida. Hoy reprocha a Washington que se distancie de Europa e Hispanoamérica ante el ascenso de Asia.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "01:11:20–01:13:35 · segmentos 562 a 580",
      "exactQuote": false
    },
    "inquiry": "¿Qué criterios permiten comparar decisiones de épocas tan distintas?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:11:20–01:13:35 · segmentos 562 a 580",
        "segmentRange": [
          562,
          581
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Roca Barea relaciona la pérdida de La Habana con una alianza mal elegida. Hoy reprocha a Washington que se distancie de Europa e Hispanoamérica ante el ascenso de Asia.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-ceu",
    "title": "Un documento citado no equivale a una autorización",
    "statement": "La invitada interpreta un documento estadounidense como respaldo a las aspiraciones de Marruecos. El diálogo no identifica una orden ni demuestra ese apoyo.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "01:13:44–01:15:56 · segmentos 581 a 599",
      "exactQuote": false
    },
    "inquiry": "¿Cuál es el texto completo y qué autoridad lo adoptó?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:13:44–01:15:56 · segmentos 581 a 599",
        "segmentRange": [
          581,
          600
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La invitada interpreta un documento estadounidense como respaldo a las aspiraciones de Marruecos. El diálogo no identifica una orden ni demuestra ese apoyo.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-sur",
    "title": "Garantías de seguridad en el Mediterráneo occidental",
    "statement": "Ante el pronóstico de un Mediterráneo más conflictivo, Roca Barea cuestiona qué protección ofrecen las bases y qué harían juntos España, Portugal e Italia.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "01:16:06–01:21:25 · segmentos 600 a 639",
      "exactQuote": false
    },
    "inquiry": "¿Qué compromisos concretos cubren la frontera sur?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:16:06–01:21:25 · segmentos 600 a 639",
        "segmentRange": [
          600,
          640
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ante el pronóstico de un Mediterráneo más conflictivo, Roca Barea cuestiona qué protección ofrecen las bases y qué harían juntos España, Portugal e Italia.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-asi",
    "title": "Un relevo hegemónico fuera del espacio atlántico",
    "statement": "En la secuencia de Roca Barea, esta vez Occidente perdería la primacía sin que otra potencia occidental la heredara. Encerrarse impediría afrontar el cambio.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "01:21:32–01:24:37 · segmentos 640 a 662",
      "exactQuote": false
    },
    "inquiry": "¿Qué indicadores mostrarían un desplazamiento duradero?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:21:32–01:24:37 · segmentos 640 a 662",
        "segmentRange": [
          640,
          663
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En la secuencia de Roca Barea, esta vez Occidente perdería la primacía sin que otra potencia occidental la heredara. Encerrarse impediría afrontar el cambio.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-pact",
    "title": "Coordinación regional dentro de alianzas mayores",
    "statement": "Propone reunir a los países de la orilla norte del Mediterráneo al menos una vez al año para pactar medidas comunes dentro de la UE y la OTAN.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "01:24:40–01:27:02 · segmentos 663 a 682",
      "exactQuote": false
    },
    "inquiry": "¿Qué competencias asumiría el grupo?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:24:40–01:27:02 · segmentos 663 a 682",
        "segmentRange": [
          663,
          683
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Propone reunir a los países de la orilla norte del Mediterráneo al menos una vez al año para pactar medidas comunes dentro de la UE y la OTAN.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-din",
    "title": "Los accidentes sucesorios y la unión de las coronas",
    "statement": "Los matrimonios no bastaron para unir la península. A la muerte de Sebastián reinó primero Enrique. La crisis de 1580 abrió el camino a Felipe II en Portugal.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "01:27:09–01:30:17 · segmentos 683 a 706",
      "exactQuote": false
    },
    "inquiry": "¿Qué pactos fueron necesarios además del parentesco?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:27:09–01:30:17 · segmentos 683 a 706",
        "segmentRange": [
          683,
          707
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los matrimonios no bastaron para unir la península. A la muerte de Sebastián reinó primero Enrique. La crisis de 1580 abrió el camino a Felipe II en Portugal.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Ministerio de Defensa de Portugal · Las Azores y la sucesión de 1580",
        "url": "https://www.defesa.gov.pt/pt/defesa/organizacao/comissoes/cphm/rphm/edicoes/ANO4/72024/7_9/"
      }
    ]
  },
  {
    "id": "idea-f100-per",
    "title": "Costes desiguales de la defensa de los dominios ibéricos",
    "statement": "La autora sostiene que los rivales atacaron los dominios portugueses de Asia y Brasil porque la monarquía no podía defender tantos frentes. Eso favoreció la ruptura.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "01:30:24–01:35:18 · segmentos 707 a 744",
      "exactQuote": false
    },
    "inquiry": "¿Qué papel desempeñaron las decisiones internas en Portugal?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:30:24–01:35:18 · segmentos 707 a 744",
        "segmentRange": [
          707,
          745
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La autora sostiene que los rivales atacaron los dominios portugueses de Asia y Brasil porque la monarquía no podía defender tantos frentes. Eso favoreció la ruptura.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Assembleia da República · La restauración portuguesa de 1640",
        "url": "https://www.parlamento.pt/VisitaParlamento/Paginas/BiogDuquesadeMantua.aspx"
      }
    ]
  },
  {
    "id": "idea-f100-ley",
    "title": "El origen italiano de una imagen negativa de España",
    "statement": "Según la lectura de Arnoldsson que hace Roca Barea, el humanismo italiano respondió a la expansión aragonesa presentando a los españoles como ajenos al canon romano.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "01:35:20–01:37:24 · segmentos 745 a 764",
      "exactQuote": false
    },
    "inquiry": "¿Qué autores difundieron ese estereotipo y ante qué públicos?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:35:20–01:37:24 · segmentos 745 a 764",
        "segmentRange": [
          745,
          765
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Según la lectura de Arnoldsson que hace Roca Barea, el humanismo italiano respondió a la expansión aragonesa presentando a los españoles como ajenos al canon romano.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-gue",
    "title": "Interés dinástico y división confesional",
    "statement": "La autora invierte el orden habitual de su explicación. Cree que el temor al poder acumulado por los Habsburgo agravó las diferencias religiosas hasta la ruptura.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "01:37:30–01:39:16 · segmentos 765 a 780",
      "exactQuote": false
    },
    "inquiry": "¿Qué conflictos religiosos precedieron a la disputa dinástica?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:37:30–01:39:16 · segmentos 765 a 780",
        "segmentRange": [
          765,
          781
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La autora invierte el orden habitual de su explicación. Cree que el temor al poder acumulado por los Habsburgo agravó las diferencias religiosas hasta la ruptura.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-int",
    "title": "La incorporación de una propaganda exterior al relato nacional",
    "statement": "Roca Barea sostiene que los Borbones justificaron el cambio de dinastía desacreditando a los Austrias. Une ese argumento a la influencia de los lectores de Las Casas.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "01:39:21–01:42:18 · segmentos 781 a 804",
      "exactQuote": false
    },
    "inquiry": "¿Qué textos muestran esa confluencia y qué críticas tienen origen independiente?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:39:21–01:42:18 · segmentos 781 a 804",
        "segmentRange": [
          781,
          805
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Roca Barea sostiene que los Borbones justificaron el cambio de dinastía desacreditando a los Austrias. Une ese argumento a la influencia de los lectores de Las Casas.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-vas",
    "title": "La dificultad de demostrar una ausencia bibliográfica",
    "statement": "Para sostener que faltaban historias de los Austrias, Roca Barea revisó listas de autores y capítulos. Encontrar un vaso basta para probar que existe. Descartarlo exige buscar en toda la casa.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "01:42:29–01:46:38 · segmentos 805 a 836",
      "exactQuote": false
    },
    "inquiry": "¿Qué catálogos y criterios permitirían reproducir la búsqueda?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:42:29–01:46:38 · segmentos 805 a 836",
        "segmentRange": [
          805,
          837
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Para sostener que faltaban historias de los Austrias, Roca Barea revisó listas de autores y capítulos. Encontrar un vaso basta para probar que existe. Descartarlo exige buscar en toda la casa.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-we",
    "title": "La prosperidad previa complica la inferencia causal",
    "statement": "Roca Barea objeta a su lectura de Weber que algunas regiones ya eran prósperas al adoptar el protestantismo. La riqueza anterior impide atribuir todo el crecimiento a la nueva fe.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "01:46:52–01:50:40 · segmentos 839 a 869",
      "exactQuote": false
    },
    "inquiry": "¿Cómo evolucionó la renta respecto a regiones comparables?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:46:52–01:50:40 · segmentos 839 a 869",
        "segmentRange": [
          839,
          870
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Roca Barea objeta a su lectura de Weber que algunas regiones ya eran prósperas al adoptar el protestantismo. La riqueza anterior impide atribuir todo el crecimiento a la nueva fe.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-esc",
    "title": "Las restricciones de acceso alteran las comparaciones educativas",
    "statement": "Antes de atribuir las matrículas a preferencias religiosas, propone mirar quién podía entrar en cada escuela. También cuestiona que todo auge posterior se deba a la ideología previa.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "01:50:47–01:53:19 · segmentos 870 a 890",
      "exactQuote": false
    },
    "inquiry": "¿Qué escuelas restringían la matrícula y cuándo?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:50:47–01:53:19 · segmentos 870 a 890",
        "segmentRange": [
          870,
          891
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Antes de atribuir las matrículas a preferencias religiosas, propone mirar quién podía entrar en cada escuela. También cuestiona que todo auge posterior se deba a la ideología previa.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-pad",
    "title": "El pasado como excusa para el fracaso",
    "statement": "En una escena que recuerda de Padura, unos cubanos imaginan que les habría ido mejor bajo dominio inglés. Para ella, avergonzarse del origen puede excusar la inacción.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "01:53:25–01:57:45 · segmentos 891 a 927",
      "exactQuote": false
    },
    "inquiry": "¿En qué medida una escena de ficción refleja actitudes colectivas?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:53:25–01:57:45 · segmentos 891 a 927",
        "segmentRange": [
          891,
          928
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En una escena que recuerda de Padura, unos cubanos imaginan que les habría ido mejor bajo dominio inglés. Para ella, avergonzarse del origen puede excusar la inacción.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-fis",
    "title": "Movilidad del capital y reparto de la carga fiscal",
    "statement": "Roca Barea sostiene que el capital cruza fronteras más rápido de lo que actúan las haciendas. Cree que el coste de sostener el Estado se desplaza a los salarios.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "01:57:55–01:59:32 · segmentos 928 a 941",
      "exactQuote": false
    },
    "inquiry": "¿Qué muestran los tipos efectivos sobre trabajo y capital en cada país?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:57:55–01:59:32 · segmentos 928 a 941",
        "segmentRange": [
          928,
          942
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Roca Barea sostiene que el capital cruza fronteras más rápido de lo que actúan las haciendas. Cree que el coste de sostener el Estado se desplaza a los salarios.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-mon",
    "title": "La competencia depende de un regulador con capacidad de actuar",
    "statement": "La autora ve una paradoja en la concentración de la banca y la distribución. Las grandes empresas pueden debilitar al Estado que debe impedir los monopolios.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "01:59:41–02:01:59 · segmentos 942 a 960",
      "exactQuote": false
    },
    "inquiry": "¿Cómo ha variado la concentración en cada sector?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:59:41–02:01:59 · segmentos 942 a 960",
        "segmentRange": [
          942,
          961
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La autora ve una paradoja en la concentración de la banca y la distribución. Las grandes empresas pueden debilitar al Estado que debe impedir los monopolios.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "idea-f100-cla",
    "title": "Seguridad material y estabilidad democrática",
    "statement": "Para Roca Barea, la democracia necesita trabajadores con vivienda y margen económico. Si la carga fiscal erosiona esa autonomía, también peligra su estabilidad política.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F100",
      "title": "¿Y si la CONQUISTA de AMÉRICA te la contaron al revés? - M. Elvira Roca Barea | Aladetres 211",
      "author": "María Elvira Roca Barea en Aladetres",
      "location": "02:02:04–02:04:41 · segmentos 961 a 982",
      "exactQuote": false
    },
    "inquiry": "¿Qué indicadores permitirían distinguir la presión tributaria de otros costes?",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "02:02:04–02:04:41 · segmentos 961 a 982",
        "segmentRange": [
          961,
          983
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Para Roca Barea, la democracia necesita trabajadores con vivienda y margen económico. Si la carga fiscal erosiona esa autonomía, también peligra su estabilidad política.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  }
];
const edges = [
  {
    "id": "r-f100-map-rev",
    "from": "idea-f100-map",
    "to": "idea-f100-rev",
    "kind": "relaciona",
    "note": "Las decisiones de investigación ayudan a explicar los vacíos del relato.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:00:00–00:00:37 · segmentos 0 a 5",
        "segmentRange": [
          0,
          6
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las decisiones de investigación ayudan a explicar los vacíos del relato.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "00:05:21–00:09:15 · segmentos 44 a 75",
        "segmentRange": [
          44,
          76
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las decisiones de investigación ayudan a explicar los vacíos del relato.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-map-pow",
    "from": "idea-f100-map",
    "to": "idea-f100-pow",
    "kind": "relaciona",
    "note": "Un relato incompleto podría influir incluso en la elección de aliados.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:00:00–00:00:37 · segmentos 0 a 5",
        "segmentRange": [
          0,
          6
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Un relato incompleto podría influir incluso en la elección de aliados.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "00:09:24–00:13:42 · segmentos 76 a 108",
        "segmentRange": [
          76,
          109
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Un relato incompleto podría influir incluso en la elección de aliados.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-rev-dur",
    "from": "idea-f100-rev",
    "to": "idea-f100-dur",
    "kind": "relaciona",
    "note": "La revisión se aplica primero a las categorías de comparación.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:05:21–00:09:15 · segmentos 44 a 75",
        "segmentRange": [
          44,
          76
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La revisión se aplica primero a las categorías de comparación.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "00:14:57–00:17:36 · segmentos 118 a 138",
        "segmentRange": [
          118,
          139
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La revisión se aplica primero a las categorías de comparación.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-dur-col",
    "from": "idea-f100-dur",
    "to": "idea-f100-col",
    "kind": "relaciona",
    "note": "La tipología de las expansiones condiciona los nombres empleados.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:14:57–00:17:36 · segmentos 118 a 138",
        "segmentRange": [
          118,
          139
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La tipología de las expansiones condiciona los nombres empleados.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "00:17:46–00:20:19 · segmentos 139 a 159",
        "segmentRange": [
          139,
          160
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La tipología de las expansiones condiciona los nombres empleados.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-col-cad",
    "from": "idea-f100-col",
    "to": "idea-f100-cad",
    "kind": "relaciona",
    "note": "El término jurídico no agota el examen de la desigualdad.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:17:46–00:20:19 · segmentos 139 a 159",
        "segmentRange": [
          139,
          160
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El término jurídico no agota el examen de la desigualdad.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "00:20:19–00:22:46 · segmentos 159 a 178",
        "segmentRange": [
          159,
          179
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El término jurídico no agota el examen de la desigualdad.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-dur-pob",
    "from": "idea-f100-dur",
    "to": "idea-f100-pob",
    "kind": "relaciona",
    "note": "La disponibilidad de población es una condición de permanencia.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:14:57–00:17:36 · segmentos 118 a 138",
        "segmentRange": [
          118,
          139
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La disponibilidad de población es una condición de permanencia.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "00:22:53–00:26:32 · segmentos 179 a 207",
        "segmentRange": [
          179,
          208
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La disponibilidad de población es una condición de permanencia.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-map-tre",
    "from": "idea-f100-map",
    "to": "idea-f100-tre",
    "kind": "relaciona",
    "note": "La lectura de la independencia cambia al incorporar la competencia entre potencias.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:00:00–00:00:37 · segmentos 0 a 5",
        "segmentRange": [
          0,
          6
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La lectura de la independencia cambia al incorporar la competencia entre potencias.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "00:26:43–00:30:55 · segmentos 208 a 240",
        "segmentRange": [
          208,
          241
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La lectura de la independencia cambia al incorporar la competencia entre potencias.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-pob-bar",
    "from": "idea-f100-pob",
    "to": "idea-f100-bar",
    "kind": "relaciona",
    "note": "La capacidad de transporte condicionaba la estrategia de asentamiento.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:22:53–00:26:32 · segmentos 179 a 207",
        "segmentRange": [
          179,
          208
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La capacidad de transporte condicionaba la estrategia de asentamiento.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "00:30:59–00:33:10 · segmentos 241 a 260",
        "segmentRange": [
          241,
          261
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La capacidad de transporte condicionaba la estrategia de asentamiento.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-bar-ali",
    "from": "idea-f100-bar",
    "to": "idea-f100-ali",
    "kind": "relaciona",
    "note": "El limitado contingente europeo da relevancia a las alianzas.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:30:59–00:33:10 · segmentos 241 a 260",
        "segmentRange": [
          241,
          261
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El limitado contingente europeo da relevancia a las alianzas.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "00:33:10–00:33:53 · segmentos 260 a 265",
        "segmentRange": [
          260,
          266
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El limitado contingente europeo da relevancia a las alianzas.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-ali-img",
    "from": "idea-f100-ali",
    "to": "idea-f100-img",
    "kind": "relaciona",
    "note": "Del papel de las comunidades locales en la guerra pasa a su papel en la religión.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:33:10–00:33:53 · segmentos 260 a 265",
        "segmentRange": [
          260,
          266
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Del papel de las comunidades locales en la guerra pasa a su papel en la religión.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "00:33:53–00:37:48 · segmentos 265 a 295",
        "segmentRange": [
          265,
          296
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Del papel de las comunidades locales en la guerra pasa a su papel en la religión.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-img-culto",
    "from": "idea-f100-img",
    "to": "idea-f100-culto",
    "kind": "relaciona",
    "note": "Las advocaciones locales concretan la adaptación de la imagen.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:33:53–00:37:48 · segmentos 265 a 295",
        "segmentRange": [
          265,
          296
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las advocaciones locales concretan la adaptación de la imagen.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "00:37:56–00:40:24 · segmentos 296 a 316",
        "segmentRange": [
          296,
          317
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las advocaciones locales concretan la adaptación de la imagen.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-culto-rel",
    "from": "idea-f100-culto",
    "to": "idea-f100-rel",
    "kind": "relaciona",
    "note": "El arraigo local puede persistir bajo una identidad común.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:37:56–00:40:24 · segmentos 296 a 316",
        "segmentRange": [
          296,
          317
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El arraigo local puede persistir bajo una identidad común.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "00:40:24–00:44:43 · segmentos 316 a 351",
        "segmentRange": [
          316,
          352
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El arraigo local puede persistir bajo una identidad común.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-pob-dem",
    "from": "idea-f100-pob",
    "to": "idea-f100-dem",
    "kind": "relaciona",
    "note": "La demografía reaparece como límite de la continuidad.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:22:53–00:26:32 · segmentos 179 a 207",
        "segmentRange": [
          179,
          208
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La demografía reaparece como límite de la continuidad.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "00:44:53–00:49:20 · segmentos 352 a 387",
        "segmentRange": [
          352,
          388
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La demografía reaparece como límite de la continuidad.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-rel-rus",
    "from": "idea-f100-rel",
    "to": "idea-f100-rus",
    "kind": "relaciona",
    "note": "El viaje examina hasta dónde sobrevivió una tradición religiosa.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:40:24–00:44:43 · segmentos 316 a 351",
        "segmentRange": [
          316,
          352
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El viaje examina hasta dónde sobrevivió una tradición religiosa.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "00:49:28–00:52:31 · segmentos 388 a 412",
        "segmentRange": [
          388,
          413
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El viaje examina hasta dónde sobrevivió una tradición religiosa.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-culto-fiesta",
    "from": "idea-f100-culto",
    "to": "idea-f100-fiesta",
    "kind": "relaciona",
    "note": "La fiesta hace visible el vínculo entre culto y barrio.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:37:56–00:40:24 · segmentos 296 a 316",
        "segmentRange": [
          296,
          317
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La fiesta hace visible el vínculo entre culto y barrio.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "00:52:39–00:54:15 · segmentos 413 a 426",
        "segmentRange": [
          413,
          427
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La fiesta hace visible el vínculo entre culto y barrio.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-dur-bal",
    "from": "idea-f100-dur",
    "to": "idea-f100-bal",
    "kind": "relaciona",
    "note": "Para valorar la duración propone comparar condiciones anteriores y posteriores.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:14:57–00:17:36 · segmentos 118 a 138",
        "segmentRange": [
          118,
          139
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Para valorar la duración propone comparar condiciones anteriores y posteriores.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "00:54:22–00:56:37 · segmentos 427 a 444",
        "segmentRange": [
          427,
          445
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Para valorar la duración propone comparar condiciones anteriores y posteriores.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-bal-plan",
    "from": "idea-f100-bal",
    "to": "idea-f100-plan",
    "kind": "relaciona",
    "note": "Aplica la misma comparación al poder estadounidense.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:54:22–00:56:37 · segmentos 427 a 444",
        "segmentRange": [
          427,
          445
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Aplica la misma comparación al poder estadounidense.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "00:56:46–00:58:42 · segmentos 445 a 460",
        "segmentRange": [
          445,
          461
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Aplica la misma comparación al poder estadounidense.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-dur-paso",
    "from": "idea-f100-dur",
    "to": "idea-f100-paso",
    "kind": "relaciona",
    "note": "La sucesión de potencias presupone ciclos de auge y declive.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:14:57–00:17:36 · segmentos 118 a 138",
        "segmentRange": [
          118,
          139
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La sucesión de potencias presupone ciclos de auge y declive.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "00:58:46–01:02:07 · segmentos 461 a 490",
        "segmentRange": [
          461,
          491
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La sucesión de potencias presupone ciclos de auge y declive.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-paso-corn",
    "from": "idea-f100-paso",
    "to": "idea-f100-corn",
    "kind": "relaciona",
    "note": "La larga crisis de Roma permite pensar en un relevo que tardó en llegar.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:58:46–01:02:07 · segmentos 461 a 490",
        "segmentRange": [
          461,
          491
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La larga crisis de Roma permite pensar en un relevo que tardó en llegar.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "01:02:10–01:04:35 · segmentos 491 a 510",
        "segmentRange": [
          491,
          511
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La larga crisis de Roma permite pensar en un relevo que tardó en llegar.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-map-jue",
    "from": "idea-f100-map",
    "to": "idea-f100-jue",
    "kind": "relaciona",
    "note": "Es otro caso de recepción de relatos escritos fuera.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:00:00–00:00:37 · segmentos 0 a 5",
        "segmentRange": [
          0,
          6
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Es otro caso de recepción de relatos escritos fuera.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "01:04:43–01:08:04 · segmentos 511 a 537",
        "segmentRange": [
          511,
          538
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Es otro caso de recepción de relatos escritos fuera.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-jue-rus2",
    "from": "idea-f100-jue",
    "to": "idea-f100-rus2",
    "kind": "relaciona",
    "note": "La orientación exterior de Rusia cambia según las alianzas disponibles.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:04:43–01:08:04 · segmentos 511 a 537",
        "segmentRange": [
          511,
          538
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La orientación exterior de Rusia cambia según las alianzas disponibles.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "01:08:04–01:11:00 · segmentos 537 a 560",
        "segmentRange": [
          537,
          561
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La orientación exterior de Rusia cambia según las alianzas disponibles.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-pow-err",
    "from": "idea-f100-pow",
    "to": "idea-f100-err",
    "kind": "relaciona",
    "note": "Retoma la recomendación de buscar aliados en América.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:09:24–00:13:42 · segmentos 76 a 108",
        "segmentRange": [
          76,
          109
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Retoma la recomendación de buscar aliados en América.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "01:11:20–01:13:35 · segmentos 562 a 580",
        "segmentRange": [
          562,
          581
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Retoma la recomendación de buscar aliados en América.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-err-ceu",
    "from": "idea-f100-err",
    "to": "idea-f100-ceu",
    "kind": "relaciona",
    "note": "La lectura de esa referencia alimenta sus dudas sobre el apoyo exterior.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:11:20–01:13:35 · segmentos 562 a 580",
        "segmentRange": [
          562,
          581
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La lectura de esa referencia alimenta sus dudas sobre el apoyo exterior.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "01:13:44–01:15:56 · segmentos 581 a 599",
        "segmentRange": [
          581,
          600
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La lectura de esa referencia alimenta sus dudas sobre el apoyo exterior.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-ceu-sur",
    "from": "idea-f100-ceu",
    "to": "idea-f100-sur",
    "kind": "relaciona",
    "note": "De las ciudades norteafricanas pasa a la seguridad regional.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:13:44–01:15:56 · segmentos 581 a 599",
        "segmentRange": [
          581,
          600
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "De las ciudades norteafricanas pasa a la seguridad regional.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "01:16:06–01:21:25 · segmentos 600 a 639",
        "segmentRange": [
          600,
          640
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "De las ciudades norteafricanas pasa a la seguridad regional.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-paso-asi",
    "from": "idea-f100-paso",
    "to": "idea-f100-asi",
    "kind": "relaciona",
    "note": "La trayectoria hacia Asia introduce un cambio en el patrón propuesto.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:58:46–01:02:07 · segmentos 461 a 490",
        "segmentRange": [
          461,
          491
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La trayectoria hacia Asia introduce un cambio en el patrón propuesto.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "01:21:32–01:24:37 · segmentos 640 a 662",
        "segmentRange": [
          640,
          663
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La trayectoria hacia Asia introduce un cambio en el patrón propuesto.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-sur-pact",
    "from": "idea-f100-sur",
    "to": "idea-f100-pact",
    "kind": "relaciona",
    "note": "Es la respuesta que propone a la falta de coordinación.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:16:06–01:21:25 · segmentos 600 a 639",
        "segmentRange": [
          600,
          640
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Es la respuesta que propone a la falta de coordinación.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "01:24:40–01:27:02 · segmentos 663 a 682",
        "segmentRange": [
          663,
          683
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Es la respuesta que propone a la falta de coordinación.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-dur-din",
    "from": "idea-f100-dur",
    "to": "idea-f100-din",
    "kind": "relaciona",
    "note": "Compartir monarca no garantiza que perdure una unión.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:14:57–00:17:36 · segmentos 118 a 138",
        "segmentRange": [
          118,
          139
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Compartir monarca no garantiza que perdure una unión.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "01:27:09–01:30:17 · segmentos 683 a 706",
        "segmentRange": [
          683,
          707
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Compartir monarca no garantiza que perdure una unión.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-din-per",
    "from": "idea-f100-din",
    "to": "idea-f100-per",
    "kind": "relaciona",
    "note": "La prueba de la unión fue sostener la defensa común.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:27:09–01:30:17 · segmentos 683 a 706",
        "segmentRange": [
          683,
          707
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La prueba de la unión fue sostener la defensa común.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "01:30:24–01:35:18 · segmentos 707 a 744",
        "segmentRange": [
          707,
          745
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La prueba de la unión fue sostener la defensa común.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-map-ley",
    "from": "idea-f100-map",
    "to": "idea-f100-ley",
    "kind": "relaciona",
    "note": "Es un ejemplo de cómo se acumulan filtros sobre el pasado.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:00:00–00:00:37 · segmentos 0 a 5",
        "segmentRange": [
          0,
          6
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Es un ejemplo de cómo se acumulan filtros sobre el pasado.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "01:35:20–01:37:24 · segmentos 745 a 764",
        "segmentRange": [
          745,
          765
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Es un ejemplo de cómo se acumulan filtros sobre el pasado.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-rel-gue",
    "from": "idea-f100-rel",
    "to": "idea-f100-gue",
    "kind": "relaciona",
    "note": "El interés político se añade a las diferencias culturales previas.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "00:40:24–00:44:43 · segmentos 316 a 351",
        "segmentRange": [
          316,
          352
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El interés político se añade a las diferencias culturales previas.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "01:37:30–01:39:16 · segmentos 765 a 780",
        "segmentRange": [
          765,
          781
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El interés político se añade a las diferencias culturales previas.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-ley-int",
    "from": "idea-f100-ley",
    "to": "idea-f100-int",
    "kind": "relaciona",
    "note": "La polémica pasa del adversario exterior a la legitimación interna.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:35:20–01:37:24 · segmentos 745 a 764",
        "segmentRange": [
          745,
          765
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La polémica pasa del adversario exterior a la legitimación interna.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "01:39:21–01:42:18 · segmentos 781 a 804",
        "segmentRange": [
          781,
          805
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La polémica pasa del adversario exterior a la legitimación interna.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-int-vas",
    "from": "idea-f100-int",
    "to": "idea-f100-vas",
    "kind": "relaciona",
    "note": "La ausencia alegada sería un efecto del relato dinástico.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:39:21–01:42:18 · segmentos 781 a 804",
        "segmentRange": [
          781,
          805
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La ausencia alegada sería un efecto del relato dinástico.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "01:42:29–01:46:38 · segmentos 805 a 836",
        "segmentRange": [
          805,
          837
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La ausencia alegada sería un efecto del relato dinástico.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-gue-we",
    "from": "idea-f100-gue",
    "to": "idea-f100-we",
    "kind": "relaciona",
    "note": "Vuelve a preguntar en qué dirección opera la causalidad.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:37:30–01:39:16 · segmentos 765 a 780",
        "segmentRange": [
          765,
          781
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Vuelve a preguntar en qué dirección opera la causalidad.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "01:46:52–01:50:40 · segmentos 839 a 869",
        "segmentRange": [
          839,
          870
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Vuelve a preguntar en qué dirección opera la causalidad.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-we-esc",
    "from": "idea-f100-we",
    "to": "idea-f100-esc",
    "kind": "relaciona",
    "note": "Añade una posible variable omitida al comparar confesiones.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:46:52–01:50:40 · segmentos 839 a 869",
        "segmentRange": [
          839,
          870
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Añade una posible variable omitida al comparar confesiones.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "01:50:47–01:53:19 · segmentos 870 a 890",
        "segmentRange": [
          870,
          891
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Añade una posible variable omitida al comparar confesiones.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-int-pad",
    "from": "idea-f100-int",
    "to": "idea-f100-pad",
    "kind": "relaciona",
    "note": "Un mito de inferioridad puede persistir en la vida cotidiana.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:39:21–01:42:18 · segmentos 781 a 804",
        "segmentRange": [
          781,
          805
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Un mito de inferioridad puede persistir en la vida cotidiana.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "01:53:25–01:57:45 · segmentos 891 a 927",
        "segmentRange": [
          891,
          928
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Un mito de inferioridad puede persistir en la vida cotidiana.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-err-fis",
    "from": "idea-f100-err",
    "to": "idea-f100-fis",
    "kind": "relaciona",
    "note": "El balance del poder pasa de los Estados a las empresas.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:11:20–01:13:35 · segmentos 562 a 580",
        "segmentRange": [
          562,
          581
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El balance del poder pasa de los Estados a las empresas.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "01:57:55–01:59:32 · segmentos 928 a 941",
        "segmentRange": [
          928,
          942
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El balance del poder pasa de los Estados a las empresas.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-fis-mon",
    "from": "idea-f100-fis",
    "to": "idea-f100-mon",
    "kind": "relaciona",
    "note": "Movilidad y concentración pueden alterar la negociación con los Estados.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:57:55–01:59:32 · segmentos 928 a 941",
        "segmentRange": [
          928,
          942
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Movilidad y concentración pueden alterar la negociación con los Estados.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "01:59:41–02:01:59 · segmentos 942 a 960",
        "segmentRange": [
          942,
          961
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Movilidad y concentración pueden alterar la negociación con los Estados.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  },
  {
    "id": "r-f100-mon-cla",
    "from": "idea-f100-mon",
    "to": "idea-f100-cla",
    "kind": "relaciona",
    "note": "La capacidad de regulación tiene consecuencias distributivas.",
    "evidence": [
      {
        "sourceId": "F100",
        "anchor": "01:59:41–02:01:59 · segmentos 942 a 960",
        "segmentRange": [
          942,
          961
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La capacidad de regulación tiene consecuencias distributivas.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      },
      {
        "sourceId": "F100",
        "anchor": "02:02:04–02:04:41 · segmentos 961 a 982",
        "segmentRange": [
          961,
          983
        ],
        "archiveSha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La capacidad de regulación tiene consecuencias distributivas.",
        "verifiedFromCanonical": true,
        "speaker": "María Elvira Roca Barea en Aladetres"
      }
    ]
  }
];
if(nodes.some(n=>graph.nodes.some(o=>n.id===o.id)))throw Error("Identificador de idea repetido en F100");
graph.nodes.push(...nodes);
graph.edges.push(...edges);
graph.sourceProgress=graph.sourceProgress||{};
graph.sourceProgress.F100 = {
  "version": 1,
  "source": "IDEA_LAB_DRIVE_CANONICAL",
  "hashBasis": "texto_UTF8_devuelto_por_Drive",
  "sha256": "a0aa2f449de5e9f9506603666caa875352e20cf7b3858a24f91182ebca76b118",
  "unit": "caption_segments",
  "totalUnits": 983,
  "readbackVerified": true,
  "lastRead": "2026-12-26",
  "batches": [
    {
      "start": 0,
      "end": 248,
      "sha256": "34a2b5a69e2e7a5e3478b851831798a59c47791ec961debd7394fcb0998c8b30",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Problemas de método y selección, lecturas de Powell, anuncio, expansión y colonia, representación de ultramar, mestizaje y Trece Colonias. Se contrastan las fechas diplomáticas y el texto de 1812.",
      "startSec": 0,
      "endSec": 1909
    },
    {
      "start": 248,
      "end": 492,
      "sha256": "24d1e8335edc13145d954b6c2c0aaf81d9e76c0dbc448a8a1276728fb9792b7d",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Navegación y aliados, adaptaciones religiosas, hipótesis sobre la Reforma, demografía, leyenda de Kazán, balance de las conquistas y relevo imperial. La visita de la autora no sustituye al registro de la represión.",
      "startSec": 1909,
      "endSec": 3739
    },
    {
      "start": 492,
      "end": 745,
      "sha256": "8f137b7576c44502f63e0d1568b171f27920afabb6642abb85c1908cb6329625",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Cornelia y la crisis romana, Gran Juego, acercamiento sino-ruso, Ceuta y cooperación regional, Unión Ibérica y vulnerabilidad de las redes comerciales. Se distinguen las fechas comprobadas de los motivos atribuidos.",
      "startSec": 3739,
      "endSec": 5720
    },
    {
      "start": 745,
      "end": 983,
      "sha256": "b285be1b462f7f7b055b1ee9a795230653227f8dc9392a133113d7581db66362",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Orígenes atribuidos de la leyenda negra, disputa dinástica, método de búsqueda, Weber, novela de Padura y poder empresarial. La conversación termina con presión fiscal, autonomía económica y democracia.",
      "startSec": 5720,
      "endSec": 7481
    }
  ],
  "ingestionCheck": {
    "sha256": "fcd84f1cf1fc0868734eca2de957f81a7dcec64a160ad5adf2b43aad5d6bc23d",
    "checkedAt": "2026-12-26",
    "method": "Comparación del texto y los tiempos del documento de Drive con cada segmento del panel de transcripción de YouTube. Huella de las líneas minutadas unidas con LF sin salto final.",
    "result": "983 segmentos verificados, desde 0:00 hasta 2:04:41. Pendientes el análisis y el cotejo del audio."
  }
};
})(window.IDEALAB_IDEAS_GRAPH);
