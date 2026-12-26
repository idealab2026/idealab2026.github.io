/* F102 · Javier Sierra, del arte a los archivos vaticanos */
(function(graph){
"use strict";
const nodes = [
  {
    "id": "idea-f102-pista",
    "title": "La interpretación se construye a partir del detalle",
    "statement": "Los repintes de la Última cena, dos retratos de Lisa y un objeto en un cielo florentino llevan a Sierra a preguntar qué añade el espectador a lo que ve.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:00:00–00:01:14 · segmentos 0 a 10",
      "exactQuote": false
    },
    "inquiry": "¿Qué parte de la pregunta procede de la obra y cuál del observador?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:00:00–00:01:14 · segmentos 0 a 10",
        "segmentRange": [
          0,
          11
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los repintes de la Última cena, dos retratos de Lisa y un objeto en un cielo florentino llevan a Sierra a preguntar qué añade el espectador a lo que ve.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-leer",
    "title": "La elección de lecturas orienta la investigación",
    "statement": "Sierra reserva meses sin viajes para leer antes de escribir. Busca información con un plan, pero añade lecturas imprevistas para ampliar su mirada.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:01:22–00:03:51 · segmentos 11 a 29",
      "exactQuote": false
    },
    "inquiry": "¿Cómo abrir una búsqueda dirigida a hallazgos imprevistos?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:01:22–00:03:51 · segmentos 11 a 29",
        "segmentRange": [
          11,
          30
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Sierra reserva meses sin viajes para leer antes de escribir. Busca información con un plan, pero añade lecturas imprevistas para ampliar su mirada.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-gusto",
    "title": "El juicio del novelista que también lee como artesano",
    "statement": "Sierra estudia la estructura de una novela de Dolores Redondo. De Uclés esperaba más por las críticas y dice que como lector le decepcionó la trama.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:03:53–00:05:44 · segmentos 30 a 44",
      "exactQuote": false
    },
    "inquiry": "¿Puede separarse el disfrute de la lectura del examen de la técnica?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:03:53–00:05:44 · segmentos 30 a 44",
        "segmentRange": [
          30,
          45
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Sierra estudia la estructura de una novela de Dolores Redondo. De Uclés esperaba más por las críticas y dice que como lector le decepcionó la trama.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-inte",
    "title": "La demanda de intelectuales en épocas de cambio",
    "statement": "Fidalgo recuerda a Marsé, Pla y Torrente Ballester. Sierra atribuye su visibilidad a una España en transición que necesitaba voces para interpretar los cambios.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:05:47–00:07:41 · segmentos 45 a 60",
      "exactQuote": false
    },
    "inquiry": "¿Cuánto depende la visibilidad de un escritor del momento político?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:05:47–00:07:41 · segmentos 45 a 60",
        "segmentRange": [
          45,
          61
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Fidalgo recuerda a Marsé, Pla y Torrente Ballester. Sierra atribuye su visibilidad a una España en transición que necesitaba voces para interpretar los cambios.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-jur",
    "title": "La doble exigencia literaria y comercial del jurado",
    "statement": "El jurado debe detectar textos hechos con IA y elegir una novela de calidad que llegue a muchos lectores. La editorial arriesga una gran inversión en promoción.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:07:52–00:10:33 · segmentos 61 a 82",
      "exactQuote": false
    },
    "inquiry": "¿Qué puede evaluar un jurado y qué se decide tras la publicación?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:07:52–00:10:33 · segmentos 61 a 82",
        "segmentRange": [
          61,
          83
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El jurado debe detectar textos hechos con IA y elegir una novela de calidad que llegue a muchos lectores. La editorial arriesga una gran inversión en promoción.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-lector",
    "title": "El éxito de un libro frente al gusto del crítico",
    "statement": "Al leer se puede contrastar la historia con otras. Sierra cree que la promoción por sí sola no explica las ventas de la novela de Uclés que a él le decepcionó.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:10:42–00:12:04 · segmentos 83 a 94",
      "exactQuote": false
    },
    "inquiry": "¿En qué momento la publicidad deja paso a la recomendación de lectores?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:10:42–00:12:04 · segmentos 83 a 94",
        "segmentRange": [
          83,
          95
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Al leer se puede contrastar la historia con otras. Sierra cree que la promoción por sí sola no explica las ventas de la novela de Uclés que a él le decepcionó.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-arco",
    "title": "Complejidad narrativa ante la continuidad de los temas",
    "statement": "El amor y la muerte siguen ahí, pero las tramas se entrecruzan más. En La añoranza, una joven se enamora de un hombre mayor y descubre la poesía de Machado.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:12:07–00:14:39 · segmentos 95 a 114",
      "exactQuote": false
    },
    "inquiry": "¿Cambia lo que se cuenta o el modo de organizar la historia?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:12:07–00:14:39 · segmentos 95 a 114",
        "segmentRange": [
          95,
          115
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El amor y la muerte siguen ahí, pero las tramas se entrecruzan más. En La añoranza, una joven se enamora de un hombre mayor y descubre la poesía de Machado.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Premio Planeta · comunicación de los premiados de 2026",
        "url": "https://premioplaneta.es/docs/prensa.html"
      }
    ]
  },
  {
    "id": "idea-f102-premio",
    "title": "Los premios como acceso a nuevos autores",
    "statement": "Sierra recuerda el salto de Eslava Galán desde la enseñanza y el premio de Espido Freire a los 25 años. El fallo crea una cita anual con nuevos libros.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:14:39–00:16:33 · segmentos 114 a 129",
      "exactQuote": false
    },
    "inquiry": "¿Puede una marca consolidada reducir el riesgo de descubrir a un autor?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:14:39–00:16:33 · segmentos 114 a 129",
        "segmentRange": [
          114,
          130
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Sierra recuerda el salto de Eslava Galán desde la enseñanza y el premio de Espido Freire a los 25 años. El fallo crea una cita anual con nuevos libros.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-voz",
    "title": "La frontera entre juego literario y testimonio de un fenómeno",
    "statement": "Torrente Ballester dictaba al magnetófono. Según recuerda Sierra, el escritor bromeaba con que en las cintas se colaban voces ajenas y llegaban a la novela.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:16:41–00:18:58 · segmentos 130 a 149",
      "exactQuote": false
    },
    "inquiry": "¿Qué se podría deducir sin oír las grabaciones?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:16:41–00:18:58 · segmentos 130 a 149",
        "segmentRange": [
          130,
          150
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Torrente Ballester dictaba al magnetófono. Según recuerda Sierra, el escritor bromeaba con que en las cintas se colaban voces ajenas y llegaban a la novela.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-experto",
    "title": "La diferencia entre soltura mediática y conocimiento",
    "statement": "Tras las inundaciones de Valencia, Sierra echó en falta especialistas. Un buen comunicador puede ignorar la materia y un vídeo de medio minuto puede dejar fuera los datos clave.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:19:07–00:22:00 · segmentos 150 a 173",
      "exactQuote": false
    },
    "inquiry": "¿Qué aporta el experto cuando se le da tiempo para desarrollar una respuesta?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:19:07–00:22:00 · segmentos 150 a 173",
        "segmentRange": [
          150,
          174
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Tras las inundaciones de Valencia, Sierra echó en falta especialistas. Un buen comunicador puede ignorar la materia y un vídeo de medio minuto puede dejar fuera los datos clave.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-capa",
    "title": "La restauración como metáfora de la investigación",
    "statement": "Sierra cuenta que el equipo de Brambilla tuvo que retirar hasta seis capas de la Última cena. Para el novelista, conocer también exige retirar versiones superpuestas.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:22:05–00:24:57 · segmentos 174 a 196",
      "exactQuote": false
    },
    "inquiry": "¿Qué queda de una obra tras separar las intervenciones sucesivas?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:22:05–00:24:57 · segmentos 174 a 196",
        "segmentRange": [
          174,
          197
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Sierra cuenta que el equipo de Brambilla tuvo que retirar hasta seis capas de la Última cena. Para el novelista, conocer también exige retirar versiones superpuestas.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-encargo",
    "title": "Los límites de deducir una entrega del silencio documental",
    "statement": "Si Leonardo cobró el retrato de Lisa, ¿por qué se lo llevó a Francia? A Sierra le intriga que un cliente sin cuadro no dejara noticia de una protesta.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:25:04–00:27:25 · segmentos 197 a 214",
      "exactQuote": false
    },
    "inquiry": "¿Qué otros motivos explicarían la ausencia de reclamación?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:25:04–00:27:25 · segmentos 197 a 214",
        "segmentRange": [
          197,
          215
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Si Leonardo cobró el retrato de Lisa, ¿por qué se lo llevó a Francia? A Sierra le intriga que un cliente sin cuadro no dejara noticia de una protesta.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-copia",
    "title": "Los cambios simultáneos y la hipótesis de la entrega",
    "statement": "Los retoques coincidentes apuntan a trabajo en paralelo. Que el cliente recibiera la tabla de Madrid es una hipótesis. El Prado identifica su madera como nogal.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:27:25–00:30:00 · segmentos 214 a 233",
      "exactQuote": false
    },
    "inquiry": "¿Qué informa la pintura subyacente sobre el taller y qué falta para conocer al receptor?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:27:25–00:30:00 · segmentos 214 a 233",
        "segmentRange": [
          214,
          234
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los retoques coincidentes apuntan a trabajo en paralelo. Que el cliente recibiera la tabla de Madrid es una hipótesis. El Prado identifica su madera como nogal.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Museo del Prado · memoria de 2012 y soporte de la Gioconda",
        "url": "https://content3.cdnprado.net/imagenes/proyectos/personalizacion/7317a29a-d846-4c54-9034-6a114c3658fe/cms/pdf/memoria_2012.pdf#page=103"
      }
    ]
  },
  {
    "id": "idea-f102-mirada",
    "title": "La mirada del espectador como fuente del misterio",
    "statement": "Una misma boca inquieta a un espectador y a otro le parece corriente. Sierra cree que cada uno proyecta sobre el cuadro su memoria y sus propias preguntas.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:30:12–00:31:21 · segmentos 234 a 244",
      "exactQuote": false
    },
    "inquiry": "¿Qué queda de la inquietud si se altera el contexto de la imagen?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:30:12–00:31:21 · segmentos 234 a 244",
        "segmentRange": [
          234,
          245
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una misma boca inquieta a un espectador y a otro le parece corriente. Sierra cree que cada uno proyecta sobre el cuadro su memoria y sus propias preguntas.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-culto",
    "title": "La superposición de espacios sagrados y el parentesco entre ritos",
    "statement": "Cerca del Coliseo, una escalera conduce de una iglesia a un mitreo. Sierra ve ecos rituales entre ambos cultos. La descripción encaja con San Clemente.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:31:28–00:35:17 · segmentos 245 a 274",
      "exactQuote": false
    },
    "inquiry": "¿Compartir un emplazamiento demuestra transmisión de un rito?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:31:28–00:35:17 · segmentos 245 a 274",
        "segmentRange": [
          245,
          275
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Cerca del Coliseo, una escalera conduce de una iglesia a un mitreo. Sierra ve ecos rituales entre ambos cultos. La descripción encaja con San Clemente.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Basílica de San Clemente · niveles y mitreo",
        "url": "https://www.basilicasanclemente.com/i-luoghi-della-basilica/"
      }
    ]
  },
  {
    "id": "idea-f102-ruta",
    "title": "La mediación personal en el descubrimiento de una ciudad",
    "statement": "Gómez Borrero indicaba a Sierra qué cripta pedir que le abrieran. Esas sorpresas explican que prefiera el desorden de Roma a la belleza ordenada de Florencia.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:35:24–00:37:53 · segmentos 275 a 294",
      "exactQuote": false
    },
    "inquiry": "¿Cómo cambia un viaje cuando interviene el conocimiento de quien vive allí?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:35:24–00:37:53 · segmentos 275 a 294",
        "segmentRange": [
          275,
          295
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Gómez Borrero indicaba a Sierra qué cripta pedir que le abrieran. Esas sorpresas explican que prefiera el desorden de Roma a la belleza ordenada de Florencia.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-huella",
    "title": "La huella material y el relato sobre su origen",
    "statement": "Una feligresa mostró a Sierra libros y maderas quemados. El coleccionista interpretaba esas huellas como advertencias de almas del purgatorio.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:38:00–00:40:26 · segmentos 295 a 313",
      "exactQuote": false
    },
    "inquiry": "¿Puede datarse la marca y distinguirse cómo se produjo?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:38:00–00:40:26 · segmentos 295 a 313",
        "segmentRange": [
          295,
          314
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una feligresa mostró a Sierra libros y maderas quemados. El coleccionista interpretaba esas huellas como advertencias de almas del purgatorio.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-freno",
    "title": "Una colección material no valida la teoría que la originó",
    "statement": "La colección que Sierra asocia a Lombroso conserva cráneos e instrumentos. La frenología pretendía deducir quién delinquiría a partir de la forma de la cabeza.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:40:30–00:42:06 · segmentos 314 a 326",
      "exactQuote": false
    },
    "inquiry": "¿Qué haría falta para justificar una predicción sobre una conducta?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:40:30–00:42:06 · segmentos 314 a 326",
        "segmentRange": [
          314,
          327
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La colección que Sierra asocia a Lombroso conserva cráneos e instrumentos. La frenología pretendía deducir quién delinquiría a partir de la forma de la cabeza.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-ovni",
    "title": "El recorrido de la mirada dentro de una pintura",
    "statement": "Al fondo de una Virgen florentina, un hombre y un perro miran una forma oscura que irradia luz. Sierra deja abierta la identidad del objeto.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:42:14–00:44:23 · segmentos 327 a 344",
      "exactQuote": false
    },
    "inquiry": "¿Cómo dirige el autor la atención hacia una forma secundaria?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:42:14–00:44:23 · segmentos 327 a 344",
        "segmentRange": [
          327,
          345
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Al fondo de una Virgen florentina, un hombre y un perro miran una forma oscura que irradia luz. Sierra deja abierta la identidad del objeto.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-nevada",
    "title": "La cultura visual actual aplicada a imágenes antiguas",
    "statement": "En El milagro de la nieve, el cielo le recuerda a Sierra las naves de Independence Day. Él mismo propone otra posibilidad, nubes pintadas con geometría inusual.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:44:33–00:45:52 · segmentos 345 a 355",
      "exactQuote": false
    },
    "inquiry": "¿Qué habría visto un espectador anterior al cine?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:44:33–00:45:52 · segmentos 345 a 355",
        "segmentRange": [
          345,
          356
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En El milagro de la nieve, el cielo le recuerda a Sierra las naves de Independence Day. Él mismo propone otra posibilidad, nubes pintadas con geometría inusual.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-leon",
    "title": "Semejanza formal e hipótesis de memoria compartida",
    "statement": "Una talla de marfil combina cuerpo humano y cabeza de león. A Sierra le recuerda el emblema de Peugeot y le hace pensar en el inconsciente colectivo de Jung.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:46:01–00:48:26 · segmentos 356 a 377",
      "exactQuote": false
    },
    "inquiry": "¿Qué transmisión demostraría algo más que un parecido?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:46:01–00:48:26 · segmentos 356 a 377",
        "segmentRange": [
          356,
          378
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una talla de marfil combina cuerpo humano y cabeza de león. A Sierra le recuerda el emblema de Peugeot y le hace pensar en el inconsciente colectivo de Jung.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-ciudad",
    "title": "La arquitectura como materia de ficción",
    "statement": "Marsé y Mendoza hicieron de Barcelona un escenario literario. Para Sierra, La sombra del viento convirtió ese mapa reconocible en una ciudad de leyenda.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:48:29–00:49:43 · segmentos 378 a 387",
      "exactQuote": false
    },
    "inquiry": "¿Qué añade una novela al mapa físico de una ciudad?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:48:29–00:49:43 · segmentos 378 a 387",
        "segmentRange": [
          378,
          388
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Marsé y Mendoza hicieron de Barcelona un escenario literario. Para Sierra, La sombra del viento convirtió ese mapa reconocible en una ciudad de leyenda.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-fachada",
    "title": "La visibilidad de una institución como hipótesis de autoridad",
    "statement": "El Capitolio domina una colina y el Reichstag destaca por su cúpula. Sierra se pregunta si el Congreso español, eclipsado por el Palace, inspira menos respeto.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:49:50–00:52:10 · segmentos 388 a 407",
      "exactQuote": false
    },
    "inquiry": "¿Cómo aislar la influencia del edificio de la confianza en sus ocupantes?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:49:50–00:52:10 · segmentos 388 a 407",
        "segmentRange": [
          388,
          408
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El Capitolio domina una colina y el Reichstag destaca por su cúpula. Sierra se pregunta si el Congreso español, eclipsado por el Palace, inspira menos respeto.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-puerta",
    "title": "La distancia entre el gobernante y la calle",
    "statement": "Frente a la puerta reconocible de Downing Street, la residencia española queda apartada de la calle. Sierra interpreta esa distancia como un mensaje político.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:52:17–00:53:43 · segmentos 408 a 418",
      "exactQuote": false
    },
    "inquiry": "¿Es la cercanía visual equivalente a la accesibilidad política?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:52:17–00:53:43 · segmentos 408 a 418",
        "segmentRange": [
          408,
          419
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Frente a la puerta reconocible de Downing Street, la residencia española queda apartada de la calle. Sierra interpreta esa distancia como un mensaje político.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-drac",
    "title": "La leyenda y el relieve dentro de la cuadrícula urbana",
    "statement": "En la cuadrícula del Eixample, el tejado de la Casa Batlló evoca al dragón de San Jorge. La Sagrada Familia funciona como una montaña visible desde la ciudad.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:53:52–00:56:03 · segmentos 419 a 435",
      "exactQuote": false
    },
    "inquiry": "¿Cómo convierte un elemento constructivo una leyenda en paisaje?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:53:52–00:56:03 · segmentos 419 a 435",
        "segmentRange": [
          419,
          436
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En la cuadrícula del Eixample, el tejado de la Casa Batlló evoca al dragón de San Jorge. La Sagrada Familia funciona como una montaña visible desde la ciudad.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-grial",
    "title": "La ficción sonora como forma de recorrer el patrimonio",
    "statement": "Una ficción sobre las ocho llaves guiaba al oyente por Cataluña tras el Grial. El centenario de Gaudí inspiró a Sierra otra ruta, ahora por los edificios del arquitecto.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:56:12–00:57:34 · segmentos 436 a 446",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se convierte un edificio en una pista de intriga?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:56:12–00:57:34 · segmentos 436 a 446",
        "segmentRange": [
          436,
          447
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una ficción sobre las ocho llaves guiaba al oyente por Cataluña tras el Grial. El centenario de Gaudí inspiró a Sierra otra ruta, ahora por los edificios del arquitecto.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-relator",
    "title": "La diferencia entre investigar un hecho y admitirlo como milagro",
    "statement": "Sierra soñaba con ser relator. En las causas de santidad se estudian vida y virtudes, y especialistas examinan los hechos que se presentan como milagros.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "00:57:43–00:59:59 · segmentos 447 a 464",
      "exactQuote": false
    },
    "inquiry": "¿Qué parte de la investigación puede someterse a examen experto?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:57:43–00:59:59 · segmentos 447 a 464",
        "segmentRange": [
          447,
          465
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Sierra soñaba con ser relator. En las causas de santidad se estudian vida y virtudes, y especialistas examinan los hechos que se presentan como milagros.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-vener",
    "title": "El alcance de un decreto sobre virtudes heroicas",
    "statement": "En 2025 se reconocieron las virtudes heroicas de Gaudí. Sierra distingue su condición de venerable del reconocimiento de un milagro para la beatificación.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:00:07–01:01:06 · segmentos 465 a 472",
      "exactQuote": false
    },
    "inquiry": "¿Qué se ha reconocido formalmente y qué sigue pendiente en el relato?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:00:07–01:01:06 · segmentos 465 a 472",
        "segmentRange": [
          465,
          473
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En 2025 se reconocieron las virtudes heroicas de Gaudí. Sierra distingue su condición de venerable del reconocimiento de un milagro para la beatificación.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Santa Sede · decreto sobre las virtudes de Antoni Gaudí",
        "url": "https://press.vatican.va/content/salastampa/it/bollettino/pubblico/2025/04/14/0252/00477.html"
      }
    ]
  },
  {
    "id": "idea-f102-fic",
    "title": "Un expediente como motor narrativo de ficción",
    "statement": "En seis capítulos, un investigador escéptico sigue a una médium que tiene visiones en edificios de Gaudí. La sospecha de fraude mueve la historia.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:01:10–01:02:15 · segmentos 473 a 481",
      "exactQuote": false
    },
    "inquiry": "¿Qué elementos del argumento pertenecen al guion?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:01:10–01:02:15 · segmentos 473 a 481",
        "segmentRange": [
          473,
          482
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En seis capítulos, un investigador escéptico sigue a una médium que tiene visiones en edificios de Gaudí. La sospecha de fraude mueve la historia.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Turismo de Cataluña · ficha de La estación fantasma",
        "url": "https://www.catalunya.com/es/podcasts/la-estacion-fantasma"
      }
    ]
  },
  {
    "id": "idea-f102-bosque",
    "title": "La arquitectura como mediación entre cobijo y naturaleza",
    "statement": "Gaudí aprendió cálculo antes de imitar curvas y ramificaciones. Ana Mombiedro explica cómo sus edificios pueden proteger del exterior sin borrar la sensación de bosque.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:02:20–01:06:49 · segmentos 482 a 518",
      "exactQuote": false
    },
    "inquiry": "¿Qué rasgos constructivos cambian la experiencia de estar a cubierto?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:02:20–01:06:49 · segmentos 482 a 518",
        "segmentRange": [
          482,
          519
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Gaudí aprendió cálculo antes de imitar curvas y ramificaciones. Ana Mombiedro explica cómo sus edificios pueden proteger del exterior sin borrar la sensación de bosque.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-altura",
    "title": "La altura como límite simbólico de la creación",
    "statement": "Gaudí heredó una obra neogótica y planteó 18 torres. Sierra lee la decisión de quedar por debajo de Montjuïc como un gesto de humildad ante Dios.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:06:53–01:10:53 · segmentos 519 a 549",
      "exactQuote": false
    },
    "inquiry": "¿Qué documenta la maqueta y qué interpreta el observador?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:06:53–01:10:53 · segmentos 519 a 549",
        "segmentRange": [
          519,
          550
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Gaudí heredó una obra neogótica y planteó 18 torres. Sierra lee la decisión de quedar por debajo de Montjuïc como un gesto de humildad ante Dios.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-asc",
    "title": "La entrega al proyecto y su relato biográfico",
    "statement": "Gaudí llegó a vivir en el templo. Sierra cuenta que, tras el atropello, su ropa humilde dificultó que lo identificaran. Murió en 1926.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:11:02–01:14:02 · segmentos 550 a 575",
      "exactQuote": false
    },
    "inquiry": "¿Qué se conoce del accidente y qué explicación del desenlace es conjetural?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:11:02–01:14:02 · segmentos 550 a 575",
        "segmentRange": [
          550,
          576
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Gaudí llegó a vivir en el templo. Sierra cuenta que, tras el atropello, su ropa humilde dificultó que lo identificaran. Murió en 1926.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-crece",
    "title": "La continuidad creativa de una obra entre generaciones",
    "statement": "La guerra destruyó parte del taller. Otros artistas siguieron la obra. En la fachada de la Pasión, el cuadrado de Subirachs suma 33 por filas y columnas.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:14:02–01:16:10 · segmentos 575 a 592",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir el proyecto original de lo añadido por los sucesores?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:14:02–01:16:10 · segmentos 575 a 592",
        "segmentRange": [
          575,
          593
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La guerra destruyó parte del taller. Otros artistas siguieron la obra. En la fachada de la Pasión, el cuadrado de Subirachs suma 33 por filas y columnas.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Sagrada Familia · cuadrado de la fachada de la Pasión",
        "url": "https://blog.sagradafamilia.org/es/el-cuadrado-magico-de-la-fachada-de-la-pasion/"
      }
    ]
  },
  {
    "id": "idea-f102-montana",
    "title": "El templo entendido como paisaje de ascenso",
    "statement": "Sierra pasa de los cielos estrellados del románico a las vidrieras de Gaudí. En las torres cree reconocer Montserrat, la montaña sagrada que imagina llevada a Barcelona.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:16:14–01:20:01 · segmentos 593 a 621",
      "exactQuote": false
    },
    "inquiry": "¿Hasta dónde llega la analogía entre relieve y arquitectura?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:16:14–01:20:01 · segmentos 593 a 621",
        "segmentRange": [
          593,
          622
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Sierra pasa de los cielos estrellados del románico a las vidrieras de Gaudí. En las torres cree reconocer Montserrat, la montaña sagrada que imagina llevada a Barcelona.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-parque",
    "title": "Lecturas alquímicas de la forma y el recorrido",
    "statement": "En Bellesguard, Sierra sigue el recuerdo de Martín el Humano. En el Parque Güell interpreta la salamandra, el horno y la piedra sin pulir como símbolos de transformación.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:20:08–01:21:48 · segmentos 622 a 635",
      "exactQuote": false
    },
    "inquiry": "¿Qué demostraría una intención simbólica del arquitecto?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:20:08–01:21:48 · segmentos 622 a 635",
        "segmentRange": [
          622,
          636
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En Bellesguard, Sierra sigue el recuerdo de Martín el Humano. En el Parque Güell interpreta la salamandra, el horno y la piedra sin pulir como símbolos de transformación.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-estacion",
    "title": "Una infraestructura real en el cierre de un relato ficticio",
    "statement": "Entre Sagrada Familia y Sant Pau, el metro pasa sin detenerse en la estación Gaudí. Esa parada fuera de uso da título al pódcast y escenario al desenlace.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:21:48–01:23:09 · segmentos 635 a 645",
      "exactQuote": false
    },
    "inquiry": "¿Cómo cambia el efecto del misterio al situarlo en un lugar que se puede ver?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:21:48–01:23:09 · segmentos 635 a 645",
        "segmentRange": [
          635,
          646
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Entre Sagrada Familia y Sant Pau, el metro pasa sin detenerse en la estación Gaudí. Esa parada fuera de uso da título al pódcast y escenario al desenlace.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-blando",
    "title": "El rigor detrás de la apariencia fantástica",
    "statement": "Las columnas inclinadas del Parque Güell requieren cálculos precisos. Sierra las compara con los relojes blandos de Dalí y su curiosidad por la física.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:23:18–01:26:07 · segmentos 646 a 667",
      "exactQuote": false
    },
    "inquiry": "¿Qué trabajo técnico permite imitar la irregularidad de la naturaleza?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:23:18–01:26:07 · segmentos 646 a 667",
        "segmentRange": [
          646,
          668
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las columnas inclinadas del Parque Güell requieren cálculos precisos. Sierra las compara con los relojes blandos de Dalí y su curiosidad por la física.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-foto",
    "title": "La reputación de un creador puede circular a través de otro",
    "statement": "Según Sierra, Dalí pedía posar en edificios de Gaudí. Los lectores querían saber dónde estaba el pintor y las fotografías devolvieron visibilidad al arquitecto.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:26:07–01:28:48 · segmentos 667 a 687",
      "exactQuote": false
    },
    "inquiry": "¿Cuánto de esa recuperación se debe a las imágenes publicadas?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:26:07–01:28:48 · segmentos 667 a 687",
        "segmentRange": [
          667,
          688
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Según Sierra, Dalí pedía posar en edificios de Gaudí. Los lectores querían saber dónde estaba el pintor y las fotografías devolvieron visibilidad al arquitecto.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-merc",
    "title": "La promoción de una obra y el dominio del oficio",
    "statement": "Dalí aprendió a ser memorable en televisión y diseñó el logo de Chupa Chups. Sierra destaca también su precisión técnica al pintar mundos imposibles como los del Bosco.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:28:57–01:31:56 · segmentos 688 a 710",
      "exactQuote": false
    },
    "inquiry": "¿La habilidad publicitaria basta para explicar el valor pictórico?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:28:57–01:31:56 · segmentos 688 a 710",
        "segmentRange": [
          688,
          711
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Dalí aprendió a ser memorable en televisión y diseñó el logo de Chupa Chups. Sierra destaca también su precisión técnica al pintar mundos imposibles como los del Bosco.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-oficio",
    "title": "La disciplina hace sostenible una ruptura creativa",
    "statement": "Apartarse de lo aprendido abre un camino. Sierra añade una tercera cualidad a la pareja de loco y genio, la constancia de trabajar hasta dominar ese camino.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:32:04–01:33:07 · segmentos 711 a 719",
      "exactQuote": false
    },
    "inquiry": "¿En qué momento se convierte una intuición en oficio?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:32:04–01:33:07 · segmentos 711 a 719",
        "segmentRange": [
          711,
          720
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Apartarse de lo aprendido abre un camino. Sierra añade una tercera cualidad a la pareja de loco y genio, la constancia de trabajar hasta dominar ese camino.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-autor",
    "title": "El juicio estético frente a la obligación de ser ejemplar",
    "statement": "Ante las vidas de Dalí y Caravaggio, Sierra defiende juzgar el legado artístico por separado. El museo de Figueres le parece un autorretrato mental de Dalí.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:33:18–01:37:20 · segmentos 720 a 753",
      "exactQuote": false
    },
    "inquiry": "¿Cambia una pintura al conocer la biografía del autor?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:33:18–01:37:20 · segmentos 720 a 753",
        "segmentRange": [
          720,
          754
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ante las vidas de Dalí y Caravaggio, Sierra defiende juzgar el legado artístico por separado. El museo de Figueres le parece un autorretrato mental de Dalí.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-creus",
    "title": "El territorio y el deseo de sobrevivir en la obra",
    "statement": "Sierra reconoce en el cabo de Creus las formas de los cuadros de Dalí. Cree que el pintor buscó la inmortalidad en la alquimia y la encontró al perdurar su obra.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:37:29–01:39:25 · segmentos 754 a 768",
      "exactQuote": false
    },
    "inquiry": "¿Qué parte del paisaje permite reconocer el origen de una forma?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:37:29–01:39:25 · segmentos 754 a 768",
        "segmentRange": [
          754,
          769
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Sierra reconoce en el cabo de Creus las formas de los cuadros de Dalí. Cree que el pintor buscó la inmortalidad en la alquimia y la encontró al perdurar su obra.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-viaje",
    "title": "El cambio de ritmo entre recoger material y darle forma",
    "statement": "Después de recorrer los oráculos del Peloponeso en goleta, Sierra quiere pasar meses en casa. Su próxima novela aún es una mesa llena de notas y libros por ordenar.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:39:33–01:41:19 · segmentos 769 a 783",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo conviene dejar de buscar información y empezar a organizarla?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:39:33–01:41:19 · segmentos 769 a 783",
        "segmentRange": [
          769,
          784
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Después de recorrer los oráculos del Peloponeso en goleta, Sierra quiere pasar meses en casa. Su próxima novela aún es una mesa llena de notas y libros por ordenar.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-folios",
    "title": "La reescritura como condición de la fluidez",
    "statement": "Escribe en casa para tener a mano las fichas. Un día puede producir seis páginas y al siguiente descartarlas todas. La naturalidad final exige corregir.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:41:28–01:44:02 · segmentos 784 a 805",
      "exactQuote": false
    },
    "inquiry": "¿Cómo saber qué páginas ya no sirven al conjunto?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:41:28–01:44:02 · segmentos 784 a 805",
        "segmentRange": [
          784,
          806
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Escribe en casa para tener a mano las fichas. Un día puede producir seis páginas y al siguiente descartarlas todas. La naturalidad final exige corregir.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-nota",
    "title": "La selección de ideas entre el hallazgo y la dispersión",
    "statement": "Sierra anima a sus hijos a compartir lo que saben. Él anota enseguida las soluciones que imagina al despertar y reserva las pistas laterales para otra novela.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:44:02–01:46:24 · segmentos 805 a 824",
      "exactQuote": false
    },
    "inquiry": "¿Cómo guardar un descubrimiento sin abandonar el hilo principal?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:44:02–01:46:24 · segmentos 805 a 824",
        "segmentRange": [
          805,
          825
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Sierra anima a sus hijos a compartir lo que saben. Él anota enseguida las soluciones que imagina al despertar y reserva las pistas laterales para otra novela.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-vuelve",
    "title": "La relectura cambia con la experiencia del autor y del lector",
    "statement": "Dos sellos le recuerdan que leyó Caballo de Troya en tres días en 1986. Al releer La cena secreta encontró conexiones que ni él había visto al escribirla.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:46:32–01:50:07 · segmentos 825 a 853",
      "exactQuote": false
    },
    "inquiry": "¿Qué aporta el tiempo a la interpretación de una obra propia?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:46:32–01:50:07 · segmentos 825 a 853",
        "segmentRange": [
          825,
          854
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Dos sellos le recuerdan que leyó Caballo de Troya en tres días en 1986. Al releer La cena secreta encontró conexiones que ni él había visto al escribirla.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-ficha",
    "title": "La curiosidad convertida en un método de archivo local",
    "statement": "Sierra guarda pistas por provincia y pueblo. Antes de salir en coche mira qué queda de paso. Una sola parada convierte un trayecto habitual en una investigación.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:50:07–01:52:59 · segmentos 853 a 875",
      "exactQuote": false
    },
    "inquiry": "¿Cómo guiar una visita sin cerrarse al hallazgo inesperado?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:50:07–01:52:59 · segmentos 853 a 875",
        "segmentRange": [
          853,
          876
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Sierra guarda pistas por provincia y pueblo. Antes de salir en coche mira qué queda de paso. Una sola parada convierte un trayecto habitual en una investigación.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "idea-f102-fin",
    "title": "El calendario editorial condicionado por el criterio del autor",
    "statement": "Sierra contempla finales de 2027 o principios de 2028 para su novela. Subordina el plazo a que el libro esté bien construido y aporte algo al lector.",
    "kind": "tesis",
    "domain": "Arte y religión",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F102",
      "title": "Los investigadores de lo sobrenatural del Vaticano - Javier Sierra",
      "author": "Javier Sierra en conversación con Álex Fidalgo",
      "location": "01:53:06–01:54:44 · segmentos 876 a 889",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo compensa aplazar la entrega de un manuscrito?",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:53:06–01:54:44 · segmentos 876 a 889",
        "segmentRange": [
          876,
          890
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Sierra contempla finales de 2027 o principios de 2028 para su novela. Subordina el plazo a que el libro esté bien construido y aporte algo al lector.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  }
];
const edges = [
  {
    "id": "r-f102-pista-leer",
    "from": "idea-f102-pista",
    "to": "idea-f102-leer",
    "kind": "relaciona",
    "note": "El hábito de buscar detalles comienza con la selección de lecturas.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:00:00–00:01:14 · segmentos 0 a 10",
        "segmentRange": [
          0,
          11
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El hábito de buscar detalles comienza con la selección de lecturas.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:01:22–00:03:51 · segmentos 11 a 29",
        "segmentRange": [
          11,
          30
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El hábito de buscar detalles comienza con la selección de lecturas.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-leer-gusto",
    "from": "idea-f102-leer",
    "to": "idea-f102-gusto",
    "kind": "relaciona",
    "note": "Las lecturas alternan placer y aprendizaje técnico.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:01:22–00:03:51 · segmentos 11 a 29",
        "segmentRange": [
          11,
          30
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las lecturas alternan placer y aprendizaje técnico.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:03:53–00:05:44 · segmentos 30 a 44",
        "segmentRange": [
          30,
          45
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las lecturas alternan placer y aprendizaje técnico.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-gusto-inte",
    "from": "idea-f102-gusto",
    "to": "idea-f102-inte",
    "kind": "relaciona",
    "note": "La valoración personal se distingue del lugar público de un escritor.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:03:53–00:05:44 · segmentos 30 a 44",
        "segmentRange": [
          30,
          45
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La valoración personal se distingue del lugar público de un escritor.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:05:47–00:07:41 · segmentos 45 a 60",
        "segmentRange": [
          45,
          61
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La valoración personal se distingue del lugar público de un escritor.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-inte-jur",
    "from": "idea-f102-inte",
    "to": "idea-f102-jur",
    "kind": "relaciona",
    "note": "El criterio editorial condiciona quién llega al público.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:05:47–00:07:41 · segmentos 45 a 60",
        "segmentRange": [
          45,
          61
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El criterio editorial condiciona quién llega al público.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:07:52–00:10:33 · segmentos 61 a 82",
        "segmentRange": [
          61,
          83
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El criterio editorial condiciona quién llega al público.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-jur-lector",
    "from": "idea-f102-jur",
    "to": "idea-f102-lector",
    "kind": "relaciona",
    "note": "El juicio posterior del lector completa el trabajo del jurado.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:07:52–00:10:33 · segmentos 61 a 82",
        "segmentRange": [
          61,
          83
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El juicio posterior del lector completa el trabajo del jurado.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:10:42–00:12:04 · segmentos 83 a 94",
        "segmentRange": [
          83,
          95
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El juicio posterior del lector completa el trabajo del jurado.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-gusto-arco",
    "from": "idea-f102-gusto",
    "to": "idea-f102-arco",
    "kind": "relaciona",
    "note": "La estructura permite comparar relatos de distintas épocas.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:03:53–00:05:44 · segmentos 30 a 44",
        "segmentRange": [
          30,
          45
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La estructura permite comparar relatos de distintas épocas.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:12:07–00:14:39 · segmentos 95 a 114",
        "segmentRange": [
          95,
          115
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La estructura permite comparar relatos de distintas épocas.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-jur-premio",
    "from": "idea-f102-jur",
    "to": "idea-f102-premio",
    "kind": "relaciona",
    "note": "El alcance comercial puede abrir espacio a primeras trayectorias.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:07:52–00:10:33 · segmentos 61 a 82",
        "segmentRange": [
          61,
          83
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El alcance comercial puede abrir espacio a primeras trayectorias.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:14:39–00:16:33 · segmentos 114 a 129",
        "segmentRange": [
          114,
          130
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El alcance comercial puede abrir espacio a primeras trayectorias.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-pista-voz",
    "from": "idea-f102-pista",
    "to": "idea-f102-voz",
    "kind": "relaciona",
    "note": "Una anécdota admite interpretaciones distintas según su procedencia.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:00:00–00:01:14 · segmentos 0 a 10",
        "segmentRange": [
          0,
          11
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una anécdota admite interpretaciones distintas según su procedencia.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:16:41–00:18:58 · segmentos 130 a 149",
        "segmentRange": [
          130,
          150
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una anécdota admite interpretaciones distintas según su procedencia.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-inte-experto",
    "from": "idea-f102-inte",
    "to": "idea-f102-experto",
    "kind": "relaciona",
    "note": "La elección de portavoces determina qué voces llegan a la audiencia.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:05:47–00:07:41 · segmentos 45 a 60",
        "segmentRange": [
          45,
          61
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La elección de portavoces determina qué voces llegan a la audiencia.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:19:07–00:22:00 · segmentos 150 a 173",
        "segmentRange": [
          150,
          174
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La elección de portavoces determina qué voces llegan a la audiencia.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-pista-capa",
    "from": "idea-f102-pista",
    "to": "idea-f102-capa",
    "kind": "relaciona",
    "note": "La impresión inmediata puede ocultar la historia material del objeto.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:00:00–00:01:14 · segmentos 0 a 10",
        "segmentRange": [
          0,
          11
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La impresión inmediata puede ocultar la historia material del objeto.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:22:05–00:24:57 · segmentos 174 a 196",
        "segmentRange": [
          174,
          197
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La impresión inmediata puede ocultar la historia material del objeto.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-capa-encargo",
    "from": "idea-f102-capa",
    "to": "idea-f102-encargo",
    "kind": "relaciona",
    "note": "La historia del encargo plantea una nueva pregunta sobre los originales.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:22:05–00:24:57 · segmentos 174 a 196",
        "segmentRange": [
          174,
          197
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La historia del encargo plantea una nueva pregunta sobre los originales.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:25:04–00:27:25 · segmentos 197 a 214",
        "segmentRange": [
          197,
          215
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La historia del encargo plantea una nueva pregunta sobre los originales.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-encargo-copia",
    "from": "idea-f102-encargo",
    "to": "idea-f102-copia",
    "kind": "relaciona",
    "note": "La segunda tabla ofrece una respuesta posible a la pregunta contractual.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:25:04–00:27:25 · segmentos 197 a 214",
        "segmentRange": [
          197,
          215
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La segunda tabla ofrece una respuesta posible a la pregunta contractual.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:27:25–00:30:00 · segmentos 214 a 233",
        "segmentRange": [
          214,
          234
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La segunda tabla ofrece una respuesta posible a la pregunta contractual.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-copia-mirada",
    "from": "idea-f102-copia",
    "to": "idea-f102-mirada",
    "kind": "relaciona",
    "note": "El soporte permite mediciones distintas de la experiencia subjetiva.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:27:25–00:30:00 · segmentos 214 a 233",
        "segmentRange": [
          214,
          234
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El soporte permite mediciones distintas de la experiencia subjetiva.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:30:12–00:31:21 · segmentos 234 a 244",
        "segmentRange": [
          234,
          245
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El soporte permite mediciones distintas de la experiencia subjetiva.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-capa-culto",
    "from": "idea-f102-capa",
    "to": "idea-f102-culto",
    "kind": "relaciona",
    "note": "Se baja por estratos urbanos como se retiran capas de una pintura.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:22:05–00:24:57 · segmentos 174 a 196",
        "segmentRange": [
          174,
          197
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Se baja por estratos urbanos como se retiran capas de una pintura.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:31:28–00:35:17 · segmentos 245 a 274",
        "segmentRange": [
          245,
          275
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Se baja por estratos urbanos como se retiran capas de una pintura.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-culto-ruta",
    "from": "idea-f102-culto",
    "to": "idea-f102-ruta",
    "kind": "relaciona",
    "note": "La visita depende de saber dónde buscar fuera de la ruta habitual.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:31:28–00:35:17 · segmentos 245 a 274",
        "segmentRange": [
          245,
          275
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La visita depende de saber dónde buscar fuera de la ruta habitual.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:35:24–00:37:53 · segmentos 275 a 294",
        "segmentRange": [
          275,
          295
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La visita depende de saber dónde buscar fuera de la ruta habitual.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-mirada-huella",
    "from": "idea-f102-mirada",
    "to": "idea-f102-huella",
    "kind": "relaciona",
    "note": "La atribución de una causa añade una lectura al objeto material.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:30:12–00:31:21 · segmentos 234 a 244",
        "segmentRange": [
          234,
          245
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La atribución de una causa añade una lectura al objeto material.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:38:00–00:40:26 · segmentos 295 a 313",
        "segmentRange": [
          295,
          314
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La atribución de una causa añade una lectura al objeto material.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-huella-freno",
    "from": "idea-f102-huella",
    "to": "idea-f102-freno",
    "kind": "relaciona",
    "note": "La observación física admite inferencias mal fundadas.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:38:00–00:40:26 · segmentos 295 a 313",
        "segmentRange": [
          295,
          314
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La observación física admite inferencias mal fundadas.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:40:30–00:42:06 · segmentos 314 a 326",
        "segmentRange": [
          314,
          327
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La observación física admite inferencias mal fundadas.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-mirada-ovni",
    "from": "idea-f102-mirada",
    "to": "idea-f102-ovni",
    "kind": "relaciona",
    "note": "El espectador sigue las pistas que le ofrecen otras figuras.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:30:12–00:31:21 · segmentos 234 a 244",
        "segmentRange": [
          234,
          245
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El espectador sigue las pistas que le ofrecen otras figuras.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:42:14–00:44:23 · segmentos 327 a 344",
        "segmentRange": [
          327,
          345
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El espectador sigue las pistas que le ofrecen otras figuras.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-ovni-nevada",
    "from": "idea-f102-ovni",
    "to": "idea-f102-nevada",
    "kind": "relaciona",
    "note": "Ambos cielos se leen con categorías modernas.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:42:14–00:44:23 · segmentos 327 a 344",
        "segmentRange": [
          327,
          345
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ambos cielos se leen con categorías modernas.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:44:33–00:45:52 · segmentos 345 a 355",
        "segmentRange": [
          345,
          356
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ambos cielos se leen con categorías modernas.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-nevada-leon",
    "from": "idea-f102-nevada",
    "to": "idea-f102-leon",
    "kind": "relaciona",
    "note": "La interpretación de una imagen cambia según las comparaciones disponibles.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:44:33–00:45:52 · segmentos 345 a 355",
        "segmentRange": [
          345,
          356
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La interpretación de una imagen cambia según las comparaciones disponibles.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:46:01–00:48:26 · segmentos 356 a 377",
        "segmentRange": [
          356,
          378
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La interpretación de una imagen cambia según las comparaciones disponibles.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-ruta-ciudad",
    "from": "idea-f102-ruta",
    "to": "idea-f102-ciudad",
    "kind": "relaciona",
    "note": "Los desvíos del caminante se convierten en escenarios narrativos.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:35:24–00:37:53 · segmentos 275 a 294",
        "segmentRange": [
          275,
          295
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los desvíos del caminante se convierten en escenarios narrativos.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:48:29–00:49:43 · segmentos 378 a 387",
        "segmentRange": [
          378,
          388
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los desvíos del caminante se convierten en escenarios narrativos.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-ciudad-fachada",
    "from": "idea-f102-ciudad",
    "to": "idea-f102-fachada",
    "kind": "relaciona",
    "note": "Los símbolos urbanos también orientan la lectura política.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:48:29–00:49:43 · segmentos 378 a 387",
        "segmentRange": [
          378,
          388
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los símbolos urbanos también orientan la lectura política.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:49:50–00:52:10 · segmentos 388 a 407",
        "segmentRange": [
          388,
          408
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los símbolos urbanos también orientan la lectura política.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-fachada-puerta",
    "from": "idea-f102-fachada",
    "to": "idea-f102-puerta",
    "kind": "relaciona",
    "note": "El foco pasa del edificio legislativo a la casa del gobernante.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:49:50–00:52:10 · segmentos 388 a 407",
        "segmentRange": [
          388,
          408
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El foco pasa del edificio legislativo a la casa del gobernante.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:52:17–00:53:43 · segmentos 408 a 418",
        "segmentRange": [
          408,
          419
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El foco pasa del edificio legislativo a la casa del gobernante.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-ciudad-drac",
    "from": "idea-f102-ciudad",
    "to": "idea-f102-drac",
    "kind": "relaciona",
    "note": "La arquitectura ofrece figuras concretas al imaginario literario.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:48:29–00:49:43 · segmentos 378 a 387",
        "segmentRange": [
          378,
          388
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La arquitectura ofrece figuras concretas al imaginario literario.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:53:52–00:56:03 · segmentos 419 a 435",
        "segmentRange": [
          419,
          436
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La arquitectura ofrece figuras concretas al imaginario literario.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-ciudad-grial",
    "from": "idea-f102-ciudad",
    "to": "idea-f102-grial",
    "kind": "relaciona",
    "note": "El escenario deja de ser un fondo cuando el oyente debe recorrerlo.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:48:29–00:49:43 · segmentos 378 a 387",
        "segmentRange": [
          378,
          388
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El escenario deja de ser un fondo cuando el oyente debe recorrerlo.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:56:12–00:57:34 · segmentos 436 a 446",
        "segmentRange": [
          436,
          447
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El escenario deja de ser un fondo cuando el oyente debe recorrerlo.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-huella-relator",
    "from": "idea-f102-huella",
    "to": "idea-f102-relator",
    "kind": "relaciona",
    "note": "Una atribución sobrenatural exige distinguir la observación de su lectura religiosa.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:38:00–00:40:26 · segmentos 295 a 313",
        "segmentRange": [
          295,
          314
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una atribución sobrenatural exige distinguir la observación de su lectura religiosa.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "00:57:43–00:59:59 · segmentos 447 a 464",
        "segmentRange": [
          447,
          465
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una atribución sobrenatural exige distinguir la observación de su lectura religiosa.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-relator-vener",
    "from": "idea-f102-relator",
    "to": "idea-f102-vener",
    "kind": "relaciona",
    "note": "La causa concreta permite separar los pasos del procedimiento.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:57:43–00:59:59 · segmentos 447 a 464",
        "segmentRange": [
          447,
          465
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La causa concreta permite separar los pasos del procedimiento.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:00:07–01:01:06 · segmentos 465 a 472",
        "segmentRange": [
          465,
          473
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La causa concreta permite separar los pasos del procedimiento.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-vener-fic",
    "from": "idea-f102-vener",
    "to": "idea-f102-fic",
    "kind": "relaciona",
    "note": "La ficción parte de una causa real y añade dos personajes.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:00:07–01:01:06 · segmentos 465 a 472",
        "segmentRange": [
          465,
          473
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La ficción parte de una causa real y añade dos personajes.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:01:10–01:02:15 · segmentos 473 a 481",
        "segmentRange": [
          473,
          482
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La ficción parte de una causa real y añade dos personajes.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-fachada-bosque",
    "from": "idea-f102-fachada",
    "to": "idea-f102-bosque",
    "kind": "relaciona",
    "note": "El efecto del espacio pasa del terreno político al sensorial.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:49:50–00:52:10 · segmentos 388 a 407",
        "segmentRange": [
          388,
          408
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El efecto del espacio pasa del terreno político al sensorial.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:02:20–01:06:49 · segmentos 482 a 518",
        "segmentRange": [
          482,
          519
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El efecto del espacio pasa del terreno político al sensorial.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-bosque-altura",
    "from": "idea-f102-bosque",
    "to": "idea-f102-altura",
    "kind": "relaciona",
    "note": "La naturaleza ofrece tanto formas como una escala.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:02:20–01:06:49 · segmentos 482 a 518",
        "segmentRange": [
          482,
          519
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La naturaleza ofrece tanto formas como una escala.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:06:53–01:10:53 · segmentos 519 a 549",
        "segmentRange": [
          519,
          550
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La naturaleza ofrece tanto formas como una escala.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-altura-asc",
    "from": "idea-f102-altura",
    "to": "idea-f102-asc",
    "kind": "relaciona",
    "note": "La idea de humildad se proyecta también sobre sus hábitos.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:06:53–01:10:53 · segmentos 519 a 549",
        "segmentRange": [
          519,
          550
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La idea de humildad se proyecta también sobre sus hábitos.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:11:02–01:14:02 · segmentos 550 a 575",
        "segmentRange": [
          550,
          576
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La idea de humildad se proyecta también sobre sus hábitos.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-asc-crece",
    "from": "idea-f102-asc",
    "to": "idea-f102-crece",
    "kind": "relaciona",
    "note": "El proyecto se prolonga después de la muerte de su autor.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:11:02–01:14:02 · segmentos 550 a 575",
        "segmentRange": [
          550,
          576
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El proyecto se prolonga después de la muerte de su autor.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:14:02–01:16:10 · segmentos 575 a 592",
        "segmentRange": [
          575,
          593
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El proyecto se prolonga después de la muerte de su autor.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-altura-montana",
    "from": "idea-f102-altura",
    "to": "idea-f102-montana",
    "kind": "relaciona",
    "note": "El límite de altura convive con la voluntad de elevar la mirada.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:06:53–01:10:53 · segmentos 519 a 549",
        "segmentRange": [
          519,
          550
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El límite de altura convive con la voluntad de elevar la mirada.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:16:14–01:20:01 · segmentos 593 a 621",
        "segmentRange": [
          593,
          622
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El límite de altura convive con la voluntad de elevar la mirada.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-montana-parque",
    "from": "idea-f102-montana",
    "to": "idea-f102-parque",
    "kind": "relaciona",
    "note": "El visitante organiza una ruta a través de símbolos.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:16:14–01:20:01 · segmentos 593 a 621",
        "segmentRange": [
          593,
          622
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El visitante organiza una ruta a través de símbolos.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:20:08–01:21:48 · segmentos 622 a 635",
        "segmentRange": [
          622,
          636
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El visitante organiza una ruta a través de símbolos.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-fic-estacion",
    "from": "idea-f102-fic",
    "to": "idea-f102-estacion",
    "kind": "relaciona",
    "note": "La trama inventada vuelve a un espacio reconocible del metro.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:01:10–01:02:15 · segmentos 473 a 481",
        "segmentRange": [
          473,
          482
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La trama inventada vuelve a un espacio reconocible del metro.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:21:48–01:23:09 · segmentos 635 a 645",
        "segmentRange": [
          635,
          646
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La trama inventada vuelve a un espacio reconocible del metro.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-bosque-blando",
    "from": "idea-f102-bosque",
    "to": "idea-f102-blando",
    "kind": "relaciona",
    "note": "El cálculo de los apoyos permite que el bosque aparente naturalidad.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:02:20–01:06:49 · segmentos 482 a 518",
        "segmentRange": [
          482,
          519
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El cálculo de los apoyos permite que el bosque aparente naturalidad.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:23:18–01:26:07 · segmentos 646 a 667",
        "segmentRange": [
          646,
          668
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El cálculo de los apoyos permite que el bosque aparente naturalidad.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-inte-foto",
    "from": "idea-f102-inte",
    "to": "idea-f102-foto",
    "kind": "relaciona",
    "note": "Los intermediarios culturales también deciden qué autores se redescubren.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:05:47–00:07:41 · segmentos 45 a 60",
        "segmentRange": [
          45,
          61
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los intermediarios culturales también deciden qué autores se redescubren.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:26:07–01:28:48 · segmentos 667 a 687",
        "segmentRange": [
          667,
          688
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los intermediarios culturales también deciden qué autores se redescubren.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-foto-merc",
    "from": "idea-f102-foto",
    "to": "idea-f102-merc",
    "kind": "relaciona",
    "note": "La notoriedad del pintor servía para mostrar su obra y la de otros.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:26:07–01:28:48 · segmentos 667 a 687",
        "segmentRange": [
          667,
          688
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La notoriedad del pintor servía para mostrar su obra y la de otros.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:28:57–01:31:56 · segmentos 688 a 710",
        "segmentRange": [
          688,
          711
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La notoriedad del pintor servía para mostrar su obra y la de otros.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-blando-oficio",
    "from": "idea-f102-blando",
    "to": "idea-f102-oficio",
    "kind": "relaciona",
    "note": "El cálculo explica parte del esfuerzo que hace posible una forma extraña.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:23:18–01:26:07 · segmentos 646 a 667",
        "segmentRange": [
          646,
          668
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El cálculo explica parte del esfuerzo que hace posible una forma extraña.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:32:04–01:33:07 · segmentos 711 a 719",
        "segmentRange": [
          711,
          720
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El cálculo explica parte del esfuerzo que hace posible una forma extraña.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-merc-autor",
    "from": "idea-f102-merc",
    "to": "idea-f102-autor",
    "kind": "relaciona",
    "note": "La figura pública y la producción artística se juzgan con criterios diferentes.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:28:57–01:31:56 · segmentos 688 a 710",
        "segmentRange": [
          688,
          711
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La figura pública y la producción artística se juzgan con criterios diferentes.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:33:18–01:37:20 · segmentos 720 a 753",
        "segmentRange": [
          720,
          754
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La figura pública y la producción artística se juzgan con criterios diferentes.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-autor-creus",
    "from": "idea-f102-autor",
    "to": "idea-f102-creus",
    "kind": "relaciona",
    "note": "La obra conserva una mirada personal más allá de la biografía.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:33:18–01:37:20 · segmentos 720 a 753",
        "segmentRange": [
          720,
          754
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La obra conserva una mirada personal más allá de la biografía.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:37:29–01:39:25 · segmentos 754 a 768",
        "segmentRange": [
          754,
          769
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La obra conserva una mirada personal más allá de la biografía.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-leer-viaje",
    "from": "idea-f102-leer",
    "to": "idea-f102-viaje",
    "kind": "relaciona",
    "note": "Las salidas aportan material al periodo de trabajo reservado.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:01:22–00:03:51 · segmentos 11 a 29",
        "segmentRange": [
          11,
          30
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las salidas aportan material al periodo de trabajo reservado.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:39:33–01:41:19 · segmentos 769 a 783",
        "segmentRange": [
          769,
          784
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las salidas aportan material al periodo de trabajo reservado.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-oficio-folios",
    "from": "idea-f102-oficio",
    "to": "idea-f102-folios",
    "kind": "relaciona",
    "note": "El oficio de novelista concreta la defensa del trabajo constante.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:32:04–01:33:07 · segmentos 711 a 719",
        "segmentRange": [
          711,
          720
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El oficio de novelista concreta la defensa del trabajo constante.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:41:28–01:44:02 · segmentos 784 a 805",
        "segmentRange": [
          784,
          806
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El oficio de novelista concreta la defensa del trabajo constante.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-folios-nota",
    "from": "idea-f102-folios",
    "to": "idea-f102-nota",
    "kind": "relaciona",
    "note": "Guardar y descartar son decisiones complementarias.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:41:28–01:44:02 · segmentos 784 a 805",
        "segmentRange": [
          784,
          806
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Guardar y descartar son decisiones complementarias.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:44:02–01:46:24 · segmentos 805 a 824",
        "segmentRange": [
          805,
          825
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Guardar y descartar son decisiones complementarias.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-mirada-vuelve",
    "from": "idea-f102-mirada",
    "to": "idea-f102-vuelve",
    "kind": "relaciona",
    "note": "El lector que vuelve a la obra también ha cambiado.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "00:30:12–00:31:21 · segmentos 234 a 244",
        "segmentRange": [
          234,
          245
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El lector que vuelve a la obra también ha cambiado.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:46:32–01:50:07 · segmentos 825 a 853",
        "segmentRange": [
          825,
          854
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El lector que vuelve a la obra también ha cambiado.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-viaje-ficha",
    "from": "idea-f102-viaje",
    "to": "idea-f102-ficha",
    "kind": "relaciona",
    "note": "El trabajo de campo también se puede organizar cerca de casa.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:39:33–01:41:19 · segmentos 769 a 783",
        "segmentRange": [
          769,
          784
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El trabajo de campo también se puede organizar cerca de casa.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:50:07–01:52:59 · segmentos 853 a 875",
        "segmentRange": [
          853,
          876
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El trabajo de campo también se puede organizar cerca de casa.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  },
  {
    "id": "r-f102-folios-fin",
    "from": "idea-f102-folios",
    "to": "idea-f102-fin",
    "kind": "relaciona",
    "note": "La decisión de seguir revisando determina la fecha de entrega.",
    "evidence": [
      {
        "sourceId": "F102",
        "anchor": "01:41:28–01:44:02 · segmentos 784 a 805",
        "segmentRange": [
          784,
          806
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La decisión de seguir revisando determina la fecha de entrega.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      },
      {
        "sourceId": "F102",
        "anchor": "01:53:06–01:54:44 · segmentos 876 a 889",
        "segmentRange": [
          876,
          890
        ],
        "archiveSha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La decisión de seguir revisando determina la fecha de entrega.",
        "verifiedFromCanonical": true,
        "speaker": "Javier Sierra en conversación con Álex Fidalgo"
      }
    ]
  }
];
if(nodes.some(n=>graph.nodes.some(o=>n.id===o.id)))throw Error("Identificador de idea repetido en F102");
graph.nodes.push(...nodes);
graph.edges.push(...edges);
graph.sourceProgress=graph.sourceProgress||{};
graph.sourceProgress.F102 = {
  "version": 1,
  "source": "IDEA_LAB_DRIVE_CANONICAL",
  "hashBasis": "texto_UTF8_devuelto_por_Drive",
  "sha256": "3ad6a6c8333910064a11cbd76ddf14c2641577d6bae98857116882a3e3e7450b",
  "unit": "caption_segments",
  "totalUnits": 890,
  "readbackVerified": true,
  "lastRead": "2026-12-26",
  "batches": [
    {
      "start": 0,
      "end": 174,
      "sha256": "e59c0344c4349c2c6909d21a18538c7f2b6f7152a337d9edd021fb2d9557c796",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Avance artístico, lecturas, premios, dictado, comunicación y experiencia de la dana. Se distingue el título oficial de la forma automática.",
      "startSec": 0,
      "endSec": 1325
    },
    {
      "start": 174,
      "end": 314,
      "sha256": "de3a47dcf58c59bd11a865eb3044220b0842a4cca9487360ebbe9e37c8a634f6",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Mural, retratos, ciudades y espacios de culto. Se han contrastado el soporte de la tabla del Prado y la identificación probable del mitreo.",
      "startSec": 1325,
      "endSec": 2430
    },
    {
      "start": 314,
      "end": 436,
      "sha256": "141541346d9d04bb3c2a1857fe357e69c66cfc59007b9766daf211eea3558a35",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Colecciones, iconografía, escultura prehistórica y lectura política y literaria de la arquitectura. Los paralelos se atribuyen al escritor.",
      "startSec": 2430,
      "endSec": 3372
    },
    {
      "start": 436,
      "end": 646,
      "sha256": "45ef5cad3250ebbbd36d3754dea5b6e752053ef628f2383c80360f516743468e",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Ficción y causas de santidad, formación de Gaudí, accidente y obra. El cuadrado se sitúa en la fachada de la Pasión según la basílica.",
      "startSec": 3372,
      "endSec": 4998
    },
    {
      "start": 646,
      "end": 890,
      "sha256": "4785d59180608ade7bc081afa2920c5e8a0015e5c1ac0619df0226c79dcd6e36",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Dalí, publicidad, ética y legado, escritura, relectura, viajes y despedida. Se distingue la fecha de muerte documentada de la enunciada y se conserva la incertidumbre editorial.",
      "startSec": 4998,
      "endSec": 6884
    }
  ],
  "ingestionCheck": {
    "sha256": "0aeb406c3d6f09dbffe820f1e322a8bda1f2dcc63ea40486f6d35e9220bb29d4",
    "checkedAt": "2026-12-26",
    "method": "Comparación del texto y los tiempos del documento de Drive con cada segmento del panel de transcripción de YouTube. Huella de las líneas minutadas unidas con LF sin salto final.",
    "result": "890 segmentos verificados, desde 0:00 hasta 1:54:44. Pendientes el análisis y el cotejo del audio."
  }
};
})(window.IDEALAB_IDEAS_GRAPH);
