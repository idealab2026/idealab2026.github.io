/* F103 · Mario Conde, dos años después de la intervención de Banesto */
(function(graph){
"use strict";
const nodes = [
  {
    "id": "idea-f103-propio",
    "title": "Identidad personal tras perder una posición de poder",
    "statement": "Herrera contrapone la presidencia de Banesto y la cárcel. Conde recuerda días buenos y malos en ambas y dice que su identidad sobrevivió al cargo.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:00:00–00:01:20 · segmentos 0 a 10",
      "exactQuote": false
    },
    "inquiry": "¿Qué cambia al perder la posición y qué permanece?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:00:00–00:01:20 · segmentos 0 a 10",
        "segmentRange": [
          0,
          11
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Herrera contrapone la presidencia de Banesto y la cárcel. Conde recuerda días buenos y malos en ambas y dice que su identidad sobrevivió al cargo.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-orden",
    "title": "La decisión del juez y el clima de opinión",
    "statement": "García-Castellón firmó la orden. Conde cree que la prensa y una comisión crearon alarma social, aunque admite desconocer si hubo presiones directas.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:01:20–00:02:39 · segmentos 10 a 20",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir la presión demostrada de una impresión?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:01:20–00:02:39 · segmentos 10 a 20",
        "segmentRange": [
          10,
          21
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "García-Castellón firmó la orden. Conde cree que la prensa y una comisión crearon alarma social, aunque admite desconocer si hubo presiones directas.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ],
    "documentaryReferences": [
      {
        "label": "El País · Ingreso en Alcalá-Meco, 24 de diciembre de 1994",
        "url": "https://elpais.com/diario/1994/12/24/economia/788223628_850215.html"
      }
    ]
  },
  {
    "id": "idea-f103-prevent",
    "title": "El orden entre investigar y acordar la prisión provisional",
    "statement": "Conde recuerda que el juez iba a hacer comprobaciones con él ya en prisión. Se pregunta si la reforma de 1995 habría cambiado la decisión de 1994.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:02:39–00:03:59 · segmentos 20 a 30",
      "exactQuote": false
    },
    "inquiry": "¿Qué garantías cambiaron después del ingreso?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:02:39–00:03:59 · segmentos 20 a 30",
        "segmentRange": [
          20,
          31
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde recuerda que el juez iba a hacer comprobaciones con él ya en prisión. Se pregunta si la reforma de 1995 habría cambiado la decisión de 1994.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ],
    "documentaryReferences": [
      {
        "label": "BOE · Ley Orgánica 5/1995, redacción original del artículo 504 bis 2",
        "url": "https://boe.es/diario_boe/txt.php?id=BOE-A-1995-12095&lang=es"
      }
    ]
  },
  {
    "id": "idea-f103-salida",
    "title": "La revisión de una medida cautelar por otro tribunal",
    "statement": "Conde recuerda que tres jueces vieron desproporcionada la prisión. Salió el 31 de enero de 1995 tras presentar avales por 2.000 millones de pesetas.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:04:06–00:04:48 · segmentos 31 a 36",
      "exactQuote": false
    },
    "inquiry": "¿Qué decidió la Audiencia y qué quedó sin resolver?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:04:06–00:04:48 · segmentos 31 a 36",
        "segmentRange": [
          31,
          37
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde recuerda que tres jueces vieron desproporcionada la prisión. Salió el 31 de enero de 1995 tras presentar avales por 2.000 millones de pesetas.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:09:31–00:09:48 · segmentos 71 a 73",
        "segmentRange": [
          71,
          74
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde recuerda que tres jueces vieron desproporcionada la prisión. Salió el 31 de enero de 1995 tras presentar avales por 2.000 millones de pesetas.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ],
    "documentaryReferences": [
      {
        "label": "El País · Libertad bajo fianza, 31 de enero de 1995",
        "url": "https://elpais.com/diario/1995/01/31/portada/791506801_850215.html"
      }
    ]
  },
  {
    "id": "idea-f103-puerta",
    "title": "El ingreso penitenciario a través de los objetos cotidianos",
    "statement": "Huellas, foto, cuestionario médico. Entrega la agenda, el dinero y los gemelos. Le dan vales y, al cerrarse la puerta de la celda, se queda solo.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:04:48–00:06:20 · segmentos 36 a 48",
      "exactQuote": false
    },
    "inquiry": "¿Qué objetos marcan el cambio de régimen?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:04:48–00:06:20 · segmentos 36 a 48",
        "segmentRange": [
          36,
          49
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Huellas, foto, cuestionario médico. Entrega la agenda, el dinero y los gemelos. Le dan vales y, al cerrarse la puerta de la celda, se queda solo.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-grupos",
    "title": "La posición social dentro de una comunidad cerrada",
    "statement": "En el patio coincidían 60 o 70 internos. Cada grupo tenía un líder. Conde cree que su fama le daba autoridad aunque no encabezara ninguno.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:06:20–00:08:19 · segmentos 48 a 62",
      "exactQuote": false
    },
    "inquiry": "¿Qué prestigio sobrevive al cambio de entorno?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:06:20–00:08:19 · segmentos 48 a 62",
        "segmentRange": [
          48,
          63
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En el patio coincidían 60 o 70 internos. Cada grupo tenía un líder. Conde cree que su fama le daba autoridad aunque no encabezara ninguno.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-compra",
    "title": "Reinvertir el margen de las compras de los internos",
    "statement": "Quien tenía saldo podía gastar 8.000 pesetas semanales en vales. Conde pensó en una cooperativa para mejorar el módulo o ayudar a pagar fianzas.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:08:19–00:09:48 · segmentos 62 a 73",
      "exactQuote": false
    },
    "inquiry": "¿Qué faltó para constituir la cooperativa?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:08:19–00:09:48 · segmentos 62 a 73",
        "segmentRange": [
          62,
          74
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Quien tenía saldo podía gastar 8.000 pesetas semanales en vales. Conde pensó en una cooperativa para mejorar el módulo o ayudar a pagar fianzas.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-rutina",
    "title": "La rutina laboral como continuidad durante la reclusión",
    "statement": "Se arreglaba cada mañana y trabajaba en la zona común con ordenador e impresora. La rutina de oficina le permitía mantener parte de su vida anterior.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:09:48–00:10:52 · segmentos 73 a 81",
      "exactQuote": false
    },
    "inquiry": "¿Quién tenía acceso a los mismos recursos?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:09:48–00:10:52 · segmentos 73 a 81",
        "segmentRange": [
          73,
          82
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Se arreglaba cada mañana y trabajaba en la zona común con ordenador e impresora. La rutina de oficina le permitía mantener parte de su vida anterior.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-nav",
    "title": "Anticipar el encarcelamiento en familia",
    "statement": "La familia había hablado de la posible detención. Según Conde, verla venir y saber que él estaba sereno alivió el golpe de la primera Navidad separados.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:10:52–00:12:08 · segmentos 81 a 90",
      "exactQuote": false
    },
    "inquiry": "¿De quién procede el relato del efecto sobre los familiares?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:10:52–00:12:08 · segmentos 81 a 90",
        "segmentRange": [
          81,
          91
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La familia había hablado de la posible detención. Según Conde, verla venir y saber que él estaba sereno alivió el golpe de la primera Navidad separados.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-quer",
    "title": "Calendario de declaraciones y filtraciones de prensa",
    "statement": "Conde dice que las declaraciones iban a suspenderse y se reanudaron al filtrarse la querella a El País. Deja abiertas la autoría y la finalidad de la filtración.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:12:08–00:12:59 · segmentos 90 a 96",
      "exactQuote": false
    },
    "inquiry": "¿Puede establecerse el motivo del cambio de calendario?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:12:08–00:12:59 · segmentos 90 a 96",
        "segmentRange": [
          90,
          97
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde dice que las declaraciones iban a suspenderse y se reanudaron al filtrarse la querella a El País. Deja abiertas la autoría y la finalidad de la filtración.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-org",
    "title": "Competencia del órgano e independencia del magistrado",
    "statement": "Con Sevilla y Badalona distingue la competencia del juzgado de la independencia de su titular. Dice reclamar el número 3, lo ocupe quien lo ocupe.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:12:59–00:14:49 · segmentos 96 a 110",
      "exactQuote": false
    },
    "inquiry": "¿Discutir el reparto implica recusar al juez?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:12:59–00:14:49 · segmentos 96 a 110",
        "segmentRange": [
          96,
          111
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Con Sevilla y Badalona distingue la competencia del juzgado de la independencia de su titular. Dice reclamar el número 3, lo ocupe quien lo ocupe.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ],
    "documentaryReferences": [
      {
        "label": "El País · Los dos jueces del Juzgado Central de Instrucción 3",
        "url": "https://elpais.com/diario/1995/04/04/economia/796946416_850215.html"
      }
    ]
  },
  {
    "id": "idea-f103-aplaz",
    "title": "Las demoras de un sumario y los límites de su interpretación",
    "statement": "Abril, junio, septiembre, octubre y noviembre pasan sin el cierre anunciado del sumario. Conde duda de la fuerza de las pruebas, pero admite ignorar la causa.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:14:49–00:16:10 · segmentos 110 a 120",
      "exactQuote": false
    },
    "inquiry": "¿Qué puede inferirse de un plazo incumplido?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:14:49–00:16:10 · segmentos 110 a 120",
        "segmentRange": [
          110,
          121
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Abril, junio, septiembre, octubre y noviembre pasan sin el cierre anunciado del sumario. Conde duda de la fuerza de las pruebas, pero admite ignorar la causa.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-precio",
    "title": "El precio de una empresa y el patrimonio de un accionista",
    "statement": "Herrera cita 58.250 millones de pesetas por los laboratorios. Conde distingue el precio de la empresa de su parte, un 23 % antes de pagar impuestos.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:16:10–00:18:00 · segmentos 120 a 134",
      "exactQuote": false
    },
    "inquiry": "¿Qué parte del importe llega al socio después de impuestos?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:16:10–00:18:00 · segmentos 120 a 134",
        "segmentRange": [
          120,
          135
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Herrera cita 58.250 millones de pesetas por los laboratorios. Conde distingue el precio de la empresa de su parte, un 23 % antes de pagar impuestos.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ],
    "documentaryReferences": [
      {
        "label": "El País · Acuerdo de venta de Antibióticos, 3 de marzo de 1987",
        "url": "https://elpais.com/diario/1987/03/03/economia/541724407_850215.html"
      }
    ]
  },
  {
    "id": "idea-f103-opa",
    "title": "La decisión del socio que puede alterar el control de un banco",
    "statement": "Conde invirtió en Banesto. Dice que, al lanzar su oferta el Banco de Bilbao, pudo doblar la inversión si vendía y debilitaba al consejo. Prefirió seguir.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:18:09–00:19:42 · segmentos 135 a 147",
      "exactQuote": false
    },
    "inquiry": "¿Qué términos se ofrecieron y cuáles son estimaciones?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:18:09–00:19:42 · segmentos 135 a 147",
        "segmentRange": [
          135,
          148
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde invirtió en Banesto. Dice que, al lanzar su oferta el Banco de Bilbao, pudo doblar la inversión si vendía y debilitaba al consejo. Prefirió seguir.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ],
    "documentaryReferences": [
      {
        "label": "El País · Oferta del Banco de Bilbao, 1 de diciembre de 1987",
        "url": "https://elpais.com/diario/1987/12/01/economia/565311603_850215.html"
      }
    ]
  },
  {
    "id": "idea-f103-riesgo",
    "title": "El riesgo como criterio para distinguir inversión y privilegio",
    "statement": "Para Conde, ganar al vender acciones es normal. El privilegio consiste en reducir el riesgo gracias a información reservada, poder político o trato de favor.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:19:49–00:21:17 · segmentos 148 a 159",
      "exactQuote": false
    },
    "inquiry": "¿Cómo podría probarse una ventaja indebida?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:19:49–00:21:17 · segmentos 148 a 159",
        "segmentRange": [
          148,
          160
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Para Conde, ganar al vender acciones es normal. El privilegio consiste en reducir el riesgo gracias a información reservada, poder político o trato de favor.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-republica",
    "title": "Encadenar hipótesis para imaginar una conspiración",
    "statement": "El rumor encadenaba dos relevos, el rey por el príncipe y González por Aznar, para abrir paso a una república. Conde lo considera inverosímil.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:21:25–00:22:25 · segmentos 160 a 167",
      "exactQuote": false
    },
    "inquiry": "¿De qué datos depende cada eslabón?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:21:25–00:22:25 · segmentos 160 a 167",
        "segmentRange": [
          160,
          168
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El rumor encadenaba dos relevos, el rey por el príncipe y González por Aznar, para abrir paso a una república. Conde lo considera inverosímil.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-casa",
    "title": "La amistad con un nombrado y la influencia sobre el nombramiento",
    "statement": "Conde admite que Almansa, sucesor de Sabino Fernández Campo, era amigo suyo desde Deusto. Niega que él provocara la salida de Sabino.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:22:25–00:24:28 · segmentos 167 a 183",
      "exactQuote": false
    },
    "inquiry": "¿Qué prueba el decreto y qué procede de recuerdos?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:22:25–00:24:28 · segmentos 167 a 183",
        "segmentRange": [
          167,
          184
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde admite que Almansa, sucesor de Sabino Fernández Campo, era amigo suyo desde Deusto. Niega que él provocara la salida de Sabino.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ],
    "documentaryReferences": [
      {
        "label": "BOE · Real Decreto 3/1993, de 8 de enero",
        "url": "https://www.boe.es/buscar/doc.php?id=BOE-A-1993-539"
      }
    ]
  },
  {
    "id": "idea-f103-rey",
    "title": "El valor probatorio de una pregunta sobre la Corona",
    "statement": "Herrera pregunta si Javier de la Rosa podía chantajear al rey. Conde lo descarta. La pregunta queda sin pruebas que acrediten el supuesto chantaje.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:24:28–00:24:53 · segmentos 183 a 186",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencia acompaña al rumor?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:24:28–00:24:53 · segmentos 183 a 186",
        "segmentRange": [
          183,
          187
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Herrera pregunta si Javier de la Rosa podía chantajear al rey. Conde lo descarta. La pregunta queda sin pruebas que acrediten el supuesto chantaje.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:25:43–00:26:00 · segmentos 193 a 195",
        "segmentRange": [
          193,
          196
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Herrera pregunta si Javier de la Rosa podía chantajear al rey. Conde lo descarta. La pregunta queda sin pruebas que acrediten el supuesto chantaje.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-eco",
    "title": "La repetición de una acusación y la visibilidad de un desmentido",
    "statement": "Conde sostiene que repetir «chantaje» en portada podía pesar más que los desmentidos de los ministros. Niega que hubiera chantaje al Gobierno.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:25:35–00:28:18 · segmentos 192 a 212",
      "exactQuote": false
    },
    "inquiry": "¿Qué espacio obtuvo cada versión?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:25:35–00:28:18 · segmentos 192 a 212",
        "segmentRange": [
          192,
          213
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde sostiene que repetir «chantaje» en portada podía pesar más que los desmentidos de los ministros. Niega que hubiera chantaje al Gobierno.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-enc",
    "title": "Dos mandatos en una misma reunión",
    "statement": "Santaella representaba a Conde y a Perote. Conde dice que lo envió por Banesto y que ignora qué pudo tratar en nombre del otro cliente.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:28:18–00:30:24 · segmentos 212 a 228",
      "exactQuote": false
    },
    "inquiry": "¿Permite un representante común deducir una negociación conjunta?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:28:18–00:30:24 · segmentos 212 a 228",
        "segmentRange": [
          212,
          229
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Santaella representaba a Conde y a Perote. Conde dice que lo envió por Banesto y que ignora qué pudo tratar en nombre del otro cliente.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-rel",
    "title": "El testimonio indirecto sobre una reunión privada",
    "statement": "Conde aguardó en un restaurante. Lo que cuenta sobre la postura de Belloch respecto al juzgado procede del abogado. Admite que el ministro la discutió.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:30:32–00:31:27 · segmentos 229 a 236",
      "exactQuote": false
    },
    "inquiry": "¿Existe una versión común a los asistentes?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:30:32–00:31:27 · segmentos 229 a 236",
        "segmentRange": [
          229,
          237
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde aguardó en un restaurante. Lo que cuenta sobre la postura de Belloch respecto al juzgado procede del abogado. Admite que el ministro la discutió.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-ind",
    "title": "Distancia entre el valor bursátil y una indemnización",
    "statement": "Conde calcula 7 millones de acciones a 2.000 pesetas, unos 14.000 millones. Es su base para pedir una reparación si ganaba el recurso.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:31:27–00:32:24 · segmentos 236 a 244",
      "exactQuote": false
    },
    "inquiry": "¿Qué habría debido acreditar para cobrar esa suma?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:31:27–00:32:24 · segmentos 236 a 244",
        "segmentRange": [
          236,
          245
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde calcula 7 millones de acciones a 2.000 pesetas, unos 14.000 millones. Es su base para pedir una reparación si ganaba el recurso.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-ig",
    "title": "El precio de un bloque de control y el valor de las acciones restantes",
    "statement": "Dice que rechazó hablar de una venta al BBV y pidió una oferta abierta a todos. Usa ese interés como objeción al supuesto valor nulo del banco.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:32:33–00:33:33 · segmentos 245 a 253",
      "exactQuote": false
    },
    "inquiry": "¿Qué distingue una conversación de una oferta firme?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:32:33–00:33:33 · segmentos 245 a 253",
        "segmentRange": [
          245,
          254
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Dice que rechazó hablar de una venta al BBV y pidió una oferta abierta a todos. Usa ese interés como objeción al supuesto valor nulo del banco.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-dinero",
    "title": "Los beneficiarios de una decisión y sus motivos",
    "statement": "Conde atribuye un móvil político a la intervención. Alega que salió un billón de pesetas en depósitos y otros bancos pudieron captarlos.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:33:33–00:35:03 · segmentos 253 a 266",
      "exactQuote": false
    },
    "inquiry": "¿Identificar posibles beneficiarios demuestra quién decidió?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:33:33–00:35:03 · segmentos 253 a 266",
        "segmentRange": [
          253,
          267
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde atribuye un móvil político a la intervención. Alega que salió un billón de pesetas en depósitos y otros bancos pudieron captarlos.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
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
    "id": "idea-f103-comp",
    "title": "Comparar importes de saneamiento sin igualar los balances",
    "statement": "Conde compara el ajuste de Banesto con el del Central Hispano y cuestiona la diferencia de trato. Las cifras del subtítulo final son confusas.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:35:03–00:35:34 · segmentos 266 a 270",
      "exactQuote": false
    },
    "inquiry": "¿Qué datos harían comparables ambos bancos?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:35:03–00:35:34 · segmentos 266 a 270",
        "segmentRange": [
          266,
          271
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde compara el ajuste de Banesto con el del Central Hispano y cuestiona la diferencia de trato. Las cifras del subtítulo final son confusas.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-fichas",
    "title": "Identificar el objeto antes de imputar una sustracción",
    "statement": "Conde admite que habló con Perote sobre el CESID y niega haber tenido papeles. Pregunta cómo se puede atribuir una sustracción sin mostrar las microfichas.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:35:34–00:37:00 · segmentos 270 a 281",
      "exactQuote": false
    },
    "inquiry": "¿No ver los documentos equivale a demostrar que no existen?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:35:34–00:37:00 · segmentos 270 a 281",
        "segmentRange": [
          270,
          282
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde admite que habló con Perote sobre el CESID y niega haber tenido papeles. Pregunta cómo se puede atribuir una sustracción sin mostrar las microfichas.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-crillon",
    "title": "Riesgo financiero e investigación de la intimidad",
    "statement": "El Supremo archivó la denuncia sobre el informe. Conde pregunta qué podían decir sobre su gestión bancaria las pesquisas que sitúa en su vida matrimonial.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:37:08–00:38:49 · segmentos 282 a 295",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se establece qué información era pertinente?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:37:08–00:38:49 · segmentos 282 a 295",
        "segmentRange": [
          282,
          296
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El Supremo archivó la denuncia sobre el informe. Conde pregunta qué podían decir sobre su gestión bancaria las pesquisas que sitúa en su vida matrimonial.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ],
    "documentaryReferences": [
      {
        "label": "El País · Auto de archivo del caso Crillón, 26 de julio de 1995",
        "url": "https://elpais.com/diario/1995/07/26/espana/806709620_850215.html?outputType=amp"
      }
    ]
  },
  {
    "id": "idea-f103-ordenes",
    "title": "El límite de reconstruir una orden a través de intermediarios",
    "statement": "Según Conde, Sancristóbal le contó en prisión que Roldán recibió instrucciones de Serra. La secuencia depende del relato de terceros y la denuncia se archivó.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:38:56–00:40:16 · segmentos 296 a 306",
      "exactQuote": false
    },
    "inquiry": "¿Quién presenció cada eslabón de la supuesta orden?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:38:56–00:40:16 · segmentos 296 a 306",
        "segmentRange": [
          296,
          307
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Según Conde, Sancristóbal le contó en prisión que Roldán recibió instrucciones de Serra. La secuencia depende del relato de terceros y la denuncia se archivó.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ],
    "documentaryReferences": [
      {
        "label": "El País · Auto de archivo del caso Crillón, 26 de julio de 1995",
        "url": "https://elpais.com/diario/1995/07/26/espana/806709620_850215.html?outputType=amp"
      }
    ]
  },
  {
    "id": "idea-f103-lim",
    "title": "El dinero del contribuyente como instrumento de presión",
    "statement": "Conde propone prohibir que un gobierno use fondos públicos para investigar la intimidad de un posible rival. Le preocupa que gaste en ello el dinero del investigado.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:40:16–00:41:27 · segmentos 306 a 315",
      "exactQuote": false
    },
    "inquiry": "¿Qué garantías separarían supervisión y persecución política?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:40:16–00:41:27 · segmentos 306 a 315",
        "segmentRange": [
          306,
          316
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde propone prohibir que un gobierno use fondos públicos para investigar la intimidad de un posible rival. Le preocupa que gaste en ello el dinero del investigado.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-civ",
    "title": "Instituciones civiles como contrapesos entre elecciones",
    "statement": "Conde niega que quisiera entrar en política. Defiende que las instituciones económicas y culturales ejerzan de contrapeso durante los cuatro años entre urnas.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:41:34–00:42:46 · segmentos 316 a 325",
      "exactQuote": false
    },
    "inquiry": "¿Quién controla a quienes actúan como contrapeso?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:41:34–00:42:46 · segmentos 316 a 325",
        "segmentRange": [
          316,
          326
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde niega que quisiera entrar en política. Defiende que las instituciones económicas y culturales ejerzan de contrapeso durante los cuatro años entre urnas.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-crit",
    "title": "La crítica económica como deber hacia los accionistas",
    "statement": "Conde recuerda que Solchaga cuestionó sus críticas. Replica que, si una decisión económica perjudica a los accionistas, el presidente del banco debe decirlo.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:42:54–00:44:23 · segmentos 326 a 337",
      "exactQuote": false
    },
    "inquiry": "¿A quién representa un banquero que discrepa de un ministro?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:42:54–00:44:23 · segmentos 326 a 337",
        "segmentRange": [
          326,
          338
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde recuerda que Solchaga cuestionó sus críticas. Replica que, si una decisión económica perjudica a los accionistas, el presidente del banco debe decirlo.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-reun",
    "title": "La frecuencia de los encuentros y la confianza entre interlocutores",
    "statement": "Conde sitúa contactos con González en los años de la corporación industrial y cinco o seis reuniones en 1993. Una habría precedido a las elecciones de junio.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:44:30–00:45:40 · segmentos 338 a 347",
      "exactQuote": false
    },
    "inquiry": "¿Qué puede reconstruirse con agendas además de recuerdos?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:44:30–00:45:40 · segmentos 338 a 347",
        "segmentRange": [
          338,
          348
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde sitúa contactos con González en los años de la corporación industrial y cinco o seis reuniones en 1993. Una habría precedido a las elecciones de junio.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-dias",
    "title": "Indicios retrospectivos y avisos previos a una intervención",
    "statement": "A mediados de diciembre, dice Conde, se habló sobre todo del banco portugués Totta y apenas de Banesto. El día 28, el Banco de España sustituyó al consejo.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:45:47–00:46:51 · segmentos 348 a 356",
      "exactQuote": false
    },
    "inquiry": "¿Qué sabían los asistentes en el momento de la reunión?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:45:47–00:46:51 · segmentos 348 a 356",
        "segmentRange": [
          348,
          357
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "A mediados de diciembre, dice Conde, se habló sobre todo del banco portugués Totta y apenas de Banesto. El día 28, el Banco de España sustituyó al consejo.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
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
    "id": "idea-f103-duda",
    "title": "Diferencia entre una confidencia y una prueba sobre un tercero",
    "statement": "Conde invoca una cena con el ministro de Defensa, pero admite que no tiene pruebas de que González conociese o encargase el informe Crillon.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:46:57–00:49:03 · segmentos 357 a 373",
      "exactQuote": false
    },
    "inquiry": "¿Hasta qué persona alcanza el testimonio de primera mano?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:46:57–00:49:03 · segmentos 357 a 373",
        "segmentRange": [
          357,
          374
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde invoca una cena con el ministro de Defensa, pero admite que no tiene pruebas de que González conociese o encargase el informe Crillon.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-urnas",
    "title": "El interés del votante frente al del entrevistado",
    "statement": "Preguntado por Aznar, Conde señala la ventaja del PP en los sondeos. Dice que las cuentas pendientes exigirán un gobierno con capacidad para decidir.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:49:03–00:50:08 · segmentos 373 a 381",
      "exactQuote": false
    },
    "inquiry": "¿Distingue la preferencia personal de la expectativa electoral?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:49:03–00:50:08 · segmentos 373 a 381",
        "segmentRange": [
          373,
          382
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Preguntado por Aznar, Conde señala la ventaja del PP en los sondeos. Dice que las cuentas pendientes exigirán un gobierno con capacidad para decidir.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-cred",
    "title": "Liquidez, deuda y riqueza patrimonial",
    "statement": "Conde dice que apenas genera ingresos y que su familia conserva bienes que sirven de garantía. Afirma que ha comprometido patrimonio para vivir y emprender.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:50:17–00:51:39 · segmentos 382 a 392",
      "exactQuote": false
    },
    "inquiry": "¿Tener bienes garantiza ingresos disponibles para gastar?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:50:17–00:51:39 · segmentos 382 a 392",
        "segmentRange": [
          382,
          393
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde dice que apenas genera ingresos y que su familia conserva bienes que sirven de garantía. Afirma que ha comprometido patrimonio para vivir y emprender.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "idea-f103-libre",
    "title": "La libertad interior después de la prisión",
    "statement": "Conde recuerda las cartas que escribía preso. Dice que conoció internos que se sentían libres y, al salir, personas que vivían sometidas a sus miedos.",
    "kind": "tesis",
    "domain": "Banca y política",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F103",
      "title": "Mario Conde dos años después del Caso Banesto. El programa de Carlos Herrera (22/12/1995).",
      "author": "Carlos Herrera / Mario Conde · sin cotejo de voz",
      "location": "00:51:39–00:52:37 · segmentos 392 a 399",
      "exactQuote": false
    },
    "inquiry": "¿Qué dimensión de la libertad depende del entorno y cuál de la actitud?",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:51:39–00:52:37 · segmentos 392 a 399",
        "segmentRange": [
          392,
          400
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde recuerda las cartas que escribía preso. Dice que conoció internos que se sentían libres y, al salir, personas que vivían sometidas a sus miedos.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  }
];
const edges = [
  {
    "id": "r-f103-propio-orden",
    "from": "idea-f103-propio",
    "to": "idea-f103-orden",
    "kind": "relaciona",
    "note": "La pérdida del cargo precede al debate sobre la privación de libertad.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:00:00–00:01:20 · segmentos 0 a 10",
        "segmentRange": [
          0,
          11
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La pérdida del cargo precede al debate sobre la privación de libertad.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:01:20–00:02:39 · segmentos 10 a 20",
        "segmentRange": [
          10,
          21
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La pérdida del cargo precede al debate sobre la privación de libertad.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-orden-prevent",
    "from": "idea-f103-orden",
    "to": "idea-f103-prevent",
    "kind": "relaciona",
    "note": "La crítica se desplaza del ambiente al procedimiento.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:01:20–00:02:39 · segmentos 10 a 20",
        "segmentRange": [
          10,
          21
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La crítica se desplaza del ambiente al procedimiento.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:02:39–00:03:59 · segmentos 20 a 30",
        "segmentRange": [
          20,
          31
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La crítica se desplaza del ambiente al procedimiento.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-prevent-salida",
    "from": "idea-f103-prevent",
    "to": "idea-f103-salida",
    "kind": "relaciona",
    "note": "La revisión permitió que la causa continuara con el acusado en libertad.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:02:39–00:03:59 · segmentos 20 a 30",
        "segmentRange": [
          20,
          31
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La revisión permitió que la causa continuara con el acusado en libertad.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:04:06–00:04:48 · segmentos 31 a 36",
        "segmentRange": [
          31,
          37
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La revisión permitió que la causa continuara con el acusado en libertad.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-propio-puerta",
    "from": "idea-f103-propio",
    "to": "idea-f103-puerta",
    "kind": "relaciona",
    "note": "El mismo hombre pasa a vivir con reglas ajenas a las del banco.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:00:00–00:01:20 · segmentos 0 a 10",
        "segmentRange": [
          0,
          11
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El mismo hombre pasa a vivir con reglas ajenas a las del banco.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:04:48–00:06:20 · segmentos 36 a 48",
        "segmentRange": [
          36,
          49
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El mismo hombre pasa a vivir con reglas ajenas a las del banco.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-puerta-grupos",
    "from": "idea-f103-puerta",
    "to": "idea-f103-grupos",
    "kind": "relaciona",
    "note": "El trámite uniforme da paso a una jerarquía informal.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:04:48–00:06:20 · segmentos 36 a 48",
        "segmentRange": [
          36,
          49
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El trámite uniforme da paso a una jerarquía informal.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:06:20–00:08:19 · segmentos 48 a 62",
        "segmentRange": [
          48,
          63
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El trámite uniforme da paso a una jerarquía informal.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-grupos-compra",
    "from": "idea-f103-grupos",
    "to": "idea-f103-compra",
    "kind": "relaciona",
    "note": "Una empresa común habría reunido a los grupos del módulo.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:06:20–00:08:19 · segmentos 48 a 62",
        "segmentRange": [
          48,
          63
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una empresa común habría reunido a los grupos del módulo.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:08:19–00:09:48 · segmentos 62 a 73",
        "segmentRange": [
          62,
          74
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una empresa común habría reunido a los grupos del módulo.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-propio-rutina",
    "from": "idea-f103-propio",
    "to": "idea-f103-rutina",
    "kind": "relaciona",
    "note": "La continuidad se concreta en una práctica diaria.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:00:00–00:01:20 · segmentos 0 a 10",
        "segmentRange": [
          0,
          11
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La continuidad se concreta en una práctica diaria.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:09:48–00:10:52 · segmentos 73 a 81",
        "segmentRange": [
          73,
          82
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La continuidad se concreta en una práctica diaria.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-orden-nav",
    "from": "idea-f103-orden",
    "to": "idea-f103-nav",
    "kind": "relaciona",
    "note": "La percepción del clima público también influyó en su casa.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:01:20–00:02:39 · segmentos 10 a 20",
        "segmentRange": [
          10,
          21
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La percepción del clima público también influyó en su casa.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:10:52–00:12:08 · segmentos 81 a 90",
        "segmentRange": [
          81,
          91
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La percepción del clima público también influyó en su casa.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-orden-quer",
    "from": "idea-f103-orden",
    "to": "idea-f103-quer",
    "kind": "relaciona",
    "note": "El relato ofrece un episodio concreto para su tesis sobre la presión ambiental.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:01:20–00:02:39 · segmentos 10 a 20",
        "segmentRange": [
          10,
          21
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El relato ofrece un episodio concreto para su tesis sobre la presión ambiental.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:12:08–00:12:59 · segmentos 90 a 96",
        "segmentRange": [
          90,
          97
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El relato ofrece un episodio concreto para su tesis sobre la presión ambiental.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-quer-org",
    "from": "idea-f103-quer",
    "to": "idea-f103-org",
    "kind": "relaciona",
    "note": "El conflicto procesal se extiende a la asignación del caso.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:12:08–00:12:59 · segmentos 90 a 96",
        "segmentRange": [
          90,
          97
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El conflicto procesal se extiende a la asignación del caso.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:12:59–00:14:49 · segmentos 96 a 110",
        "segmentRange": [
          96,
          111
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El conflicto procesal se extiende a la asignación del caso.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-org-aplaz",
    "from": "idea-f103-org",
    "to": "idea-f103-aplaz",
    "kind": "relaciona",
    "note": "La petición de un juez competente se acompaña de una petición de rapidez.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:12:59–00:14:49 · segmentos 96 a 110",
        "segmentRange": [
          96,
          111
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La petición de un juez competente se acompaña de una petición de rapidez.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:14:49–00:16:10 · segmentos 110 a 120",
        "segmentRange": [
          110,
          121
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La petición de un juez competente se acompaña de una petición de rapidez.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-propio-precio",
    "from": "idea-f103-propio",
    "to": "idea-f103-precio",
    "kind": "relaciona",
    "note": "La fortuna también se discute como medida del éxito personal.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:00:00–00:01:20 · segmentos 0 a 10",
        "segmentRange": [
          0,
          11
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La fortuna también se discute como medida del éxito personal.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:16:10–00:18:00 · segmentos 120 a 134",
        "segmentRange": [
          120,
          135
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La fortuna también se discute como medida del éxito personal.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-precio-opa",
    "from": "idea-f103-precio",
    "to": "idea-f103-opa",
    "kind": "relaciona",
    "note": "El dinero de la venta reaparece como inversión bancaria.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:16:10–00:18:00 · segmentos 120 a 134",
        "segmentRange": [
          120,
          135
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El dinero de la venta reaparece como inversión bancaria.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:18:09–00:19:42 · segmentos 135 a 147",
        "segmentRange": [
          135,
          148
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El dinero de la venta reaparece como inversión bancaria.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-opa-riesgo",
    "from": "idea-f103-opa",
    "to": "idea-f103-riesgo",
    "kind": "relaciona",
    "note": "Conde usa la oportunidad que dice haber rechazado para definir el privilegio.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:18:09–00:19:42 · segmentos 135 a 147",
        "segmentRange": [
          135,
          148
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde usa la oportunidad que dice haber rechazado para definir el privilegio.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:19:49–00:21:17 · segmentos 148 a 159",
        "segmentRange": [
          148,
          160
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde usa la oportunidad que dice haber rechazado para definir el privilegio.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-riesgo-republica",
    "from": "idea-f103-riesgo",
    "to": "idea-f103-republica",
    "kind": "relaciona",
    "note": "Se pasa del poder como ventaja económica a una conjetura de poder político.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:19:49–00:21:17 · segmentos 148 a 159",
        "segmentRange": [
          148,
          160
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Se pasa del poder como ventaja económica a una conjetura de poder político.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:21:25–00:22:25 · segmentos 160 a 167",
        "segmentRange": [
          160,
          168
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Se pasa del poder como ventaja económica a una conjetura de poder político.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-republica-casa",
    "from": "idea-f103-republica",
    "to": "idea-f103-casa",
    "kind": "relaciona",
    "note": "La amistad comprobable y la intervención alegada son cuestiones distintas.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:21:25–00:22:25 · segmentos 160 a 167",
        "segmentRange": [
          160,
          168
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La amistad comprobable y la intervención alegada son cuestiones distintas.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:22:25–00:24:28 · segmentos 167 a 183",
        "segmentRange": [
          167,
          184
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La amistad comprobable y la intervención alegada son cuestiones distintas.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-casa-rey",
    "from": "idea-f103-casa",
    "to": "idea-f103-rey",
    "kind": "relaciona",
    "note": "Ambas preguntas conciernen al entorno del monarca.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:22:25–00:24:28 · segmentos 167 a 183",
        "segmentRange": [
          167,
          184
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ambas preguntas conciernen al entorno del monarca.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:24:28–00:24:53 · segmentos 183 a 186",
        "segmentRange": [
          183,
          187
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ambas preguntas conciernen al entorno del monarca.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-rey-eco",
    "from": "idea-f103-rey",
    "to": "idea-f103-eco",
    "kind": "relaciona",
    "note": "El término reaparece con un destinatario distinto.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:24:28–00:24:53 · segmentos 183 a 186",
        "segmentRange": [
          183,
          187
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El término reaparece con un destinatario distinto.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:25:35–00:28:18 · segmentos 192 a 212",
        "segmentRange": [
          192,
          213
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El término reaparece con un destinatario distinto.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-eco-enc",
    "from": "idea-f103-eco",
    "to": "idea-f103-enc",
    "kind": "relaciona",
    "note": "Conde ofrece una explicación alternativa de la reunión que motivó los titulares.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:25:35–00:28:18 · segmentos 192 a 212",
        "segmentRange": [
          192,
          213
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde ofrece una explicación alternativa de la reunión que motivó los titulares.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:28:18–00:30:24 · segmentos 212 a 228",
        "segmentRange": [
          212,
          229
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde ofrece una explicación alternativa de la reunión que motivó los titulares.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-enc-rel",
    "from": "idea-f103-enc",
    "to": "idea-f103-rel",
    "kind": "relaciona",
    "note": "Distingue el mandato dado al abogado del relato que recibió después.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:28:18–00:30:24 · segmentos 212 a 228",
        "segmentRange": [
          212,
          229
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Distingue el mandato dado al abogado del relato que recibió después.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:30:32–00:31:27 · segmentos 229 a 236",
        "segmentRange": [
          229,
          237
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Distingue el mandato dado al abogado del relato que recibió después.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-rel-ind",
    "from": "idea-f103-rel",
    "to": "idea-f103-ind",
    "kind": "relaciona",
    "note": "El entrevistado explica qué entendía por compensación patrimonial.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:30:32–00:31:27 · segmentos 229 a 236",
        "segmentRange": [
          229,
          237
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El entrevistado explica qué entendía por compensación patrimonial.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:31:27–00:32:24 · segmentos 236 a 244",
        "segmentRange": [
          236,
          245
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El entrevistado explica qué entendía por compensación patrimonial.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-opa-ig",
    "from": "idea-f103-opa",
    "to": "idea-f103-ig",
    "kind": "relaciona",
    "note": "En dos momentos distintos aparece la diferencia entre un socio y el conjunto.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:18:09–00:19:42 · segmentos 135 a 147",
        "segmentRange": [
          135,
          148
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En dos momentos distintos aparece la diferencia entre un socio y el conjunto.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:32:33–00:33:33 · segmentos 245 a 253",
        "segmentRange": [
          245,
          254
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En dos momentos distintos aparece la diferencia entre un socio y el conjunto.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-ig-dinero",
    "from": "idea-f103-ig",
    "to": "idea-f103-dinero",
    "kind": "relaciona",
    "note": "El foco se amplía de la salida de un accionista al reparto del negocio.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:32:33–00:33:33 · segmentos 245 a 253",
        "segmentRange": [
          245,
          254
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El foco se amplía de la salida de un accionista al reparto del negocio.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:33:33–00:35:03 · segmentos 253 a 266",
        "segmentRange": [
          253,
          267
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El foco se amplía de la salida de un accionista al reparto del negocio.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-dinero-comp",
    "from": "idea-f103-dinero",
    "to": "idea-f103-comp",
    "kind": "relaciona",
    "note": "Es otro argumento de Conde sobre la actuación del supervisor.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:33:33–00:35:03 · segmentos 253 a 266",
        "segmentRange": [
          253,
          267
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Es otro argumento de Conde sobre la actuación del supervisor.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:35:03–00:35:34 · segmentos 266 a 270",
        "segmentRange": [
          266,
          271
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Es otro argumento de Conde sobre la actuación del supervisor.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-enc-fichas",
    "from": "idea-f103-enc",
    "to": "idea-f103-fichas",
    "kind": "relaciona",
    "note": "La defensa de Perote abre un problema de prueba distinto de Banesto.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:28:18–00:30:24 · segmentos 212 a 228",
        "segmentRange": [
          212,
          229
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La defensa de Perote abre un problema de prueba distinto de Banesto.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:35:34–00:37:00 · segmentos 270 a 281",
        "segmentRange": [
          270,
          282
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La defensa de Perote abre un problema de prueba distinto de Banesto.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-fichas-crillon",
    "from": "idea-f103-fichas",
    "to": "idea-f103-crillon",
    "kind": "relaciona",
    "note": "Se discute ahora el fin de una investigación y el alcance de sus indicios.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:35:34–00:37:00 · segmentos 270 a 281",
        "segmentRange": [
          270,
          282
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Se discute ahora el fin de una investigación y el alcance de sus indicios.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:37:08–00:38:49 · segmentos 282 a 295",
        "segmentRange": [
          282,
          296
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Se discute ahora el fin de una investigación y el alcance de sus indicios.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-crillon-ordenes",
    "from": "idea-f103-crillon",
    "to": "idea-f103-ordenes",
    "kind": "relaciona",
    "note": "Distingue quién dice conocer el encargo de quién lo pudo documentar.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:37:08–00:38:49 · segmentos 282 a 295",
        "segmentRange": [
          282,
          296
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Distingue quién dice conocer el encargo de quién lo pudo documentar.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:38:56–00:40:16 · segmentos 296 a 306",
        "segmentRange": [
          296,
          307
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Distingue quién dice conocer el encargo de quién lo pudo documentar.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-crillon-lim",
    "from": "idea-f103-crillon",
    "to": "idea-f103-lim",
    "kind": "relaciona",
    "note": "La discrepancia da paso a una propuesta sobre los límites de la investigación.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:37:08–00:38:49 · segmentos 282 a 295",
        "segmentRange": [
          282,
          296
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La discrepancia da paso a una propuesta sobre los límites de la investigación.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:40:16–00:41:27 · segmentos 306 a 315",
        "segmentRange": [
          306,
          316
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La discrepancia da paso a una propuesta sobre los límites de la investigación.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-lim-civ",
    "from": "idea-f103-lim",
    "to": "idea-f103-civ",
    "kind": "relaciona",
    "note": "La propuesta de límites al poder se amplía al control desde la sociedad civil.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:40:16–00:41:27 · segmentos 306 a 315",
        "segmentRange": [
          306,
          316
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La propuesta de límites al poder se amplía al control desde la sociedad civil.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:41:34–00:42:46 · segmentos 316 a 325",
        "segmentRange": [
          316,
          326
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La propuesta de límites al poder se amplía al control desde la sociedad civil.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-civ-crit",
    "from": "idea-f103-civ",
    "to": "idea-f103-crit",
    "kind": "relaciona",
    "note": "La banca sirve de ejemplo de institución con voz pública.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:41:34–00:42:46 · segmentos 316 a 325",
        "segmentRange": [
          316,
          326
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La banca sirve de ejemplo de institución con voz pública.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:42:54–00:44:23 · segmentos 326 a 337",
        "segmentRange": [
          326,
          338
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La banca sirve de ejemplo de institución con voz pública.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-crit-reun",
    "from": "idea-f103-crit",
    "to": "idea-f103-reun",
    "kind": "relaciona",
    "note": "Los contactos privados acompañan a los desacuerdos públicos.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:42:54–00:44:23 · segmentos 326 a 337",
        "segmentRange": [
          326,
          338
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los contactos privados acompañan a los desacuerdos públicos.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:44:30–00:45:40 · segmentos 338 a 347",
        "segmentRange": [
          338,
          348
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los contactos privados acompañan a los desacuerdos públicos.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-dinero-dias",
    "from": "idea-f103-dinero",
    "to": "idea-f103-dias",
    "kind": "relaciona",
    "note": "Conde apoya su tesis política en cómo recuerda las semanas previas.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:33:33–00:35:03 · segmentos 253 a 266",
        "segmentRange": [
          253,
          267
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde apoya su tesis política en cómo recuerda las semanas previas.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:45:47–00:46:51 · segmentos 348 a 356",
        "segmentRange": [
          348,
          357
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Conde apoya su tesis política en cómo recuerda las semanas previas.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-ordenes-duda",
    "from": "idea-f103-ordenes",
    "to": "idea-f103-duda",
    "kind": "relaciona",
    "note": "La propia respuesta pone un límite a la cadena de atribuciones.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:38:56–00:40:16 · segmentos 296 a 306",
        "segmentRange": [
          296,
          307
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La propia respuesta pone un límite a la cadena de atribuciones.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:46:57–00:49:03 · segmentos 357 a 373",
        "segmentRange": [
          357,
          374
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La propia respuesta pone un límite a la cadena de atribuciones.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-civ-urnas",
    "from": "idea-f103-civ",
    "to": "idea-f103-urnas",
    "kind": "relaciona",
    "note": "La legitimidad electoral coexiste con los controles entre elecciones.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:41:34–00:42:46 · segmentos 316 a 325",
        "segmentRange": [
          316,
          326
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La legitimidad electoral coexiste con los controles entre elecciones.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:49:03–00:50:08 · segmentos 373 a 381",
        "segmentRange": [
          373,
          382
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La legitimidad electoral coexiste con los controles entre elecciones.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-precio-cred",
    "from": "idea-f103-precio",
    "to": "idea-f103-cred",
    "kind": "relaciona",
    "note": "La pregunta final sobre el saldo retoma la diferencia entre fortuna y dinero disponible.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:16:10–00:18:00 · segmentos 120 a 134",
        "segmentRange": [
          120,
          135
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La pregunta final sobre el saldo retoma la diferencia entre fortuna y dinero disponible.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:50:17–00:51:39 · segmentos 382 a 392",
        "segmentRange": [
          382,
          393
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La pregunta final sobre el saldo retoma la diferencia entre fortuna y dinero disponible.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  },
  {
    "id": "r-f103-propio-libre",
    "from": "idea-f103-propio",
    "to": "idea-f103-libre",
    "kind": "relaciona",
    "note": "El cierre vuelve a la identidad del banquero en prisión.",
    "evidence": [
      {
        "sourceId": "F103",
        "anchor": "00:00:00–00:01:20 · segmentos 0 a 10",
        "segmentRange": [
          0,
          11
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El cierre vuelve a la identidad del banquero en prisión.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      },
      {
        "sourceId": "F103",
        "anchor": "00:51:39–00:52:37 · segmentos 392 a 399",
        "segmentRange": [
          392,
          400
        ],
        "archiveSha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El cierre vuelve a la identidad del banquero en prisión.",
        "verifiedFromCanonical": true,
        "speaker": "Carlos Herrera / Mario Conde · sin cotejo de voz"
      }
    ]
  }
];
if(nodes.some(n=>graph.nodes.some(o=>n.id===o.id)))throw Error("Identificador de idea repetido en F103");
graph.nodes.push(...nodes);
graph.edges.push(...edges);
graph.sourceProgress=graph.sourceProgress||{};
graph.sourceProgress.F103 = {
  "version": 1,
  "source": "IDEA_LAB_DRIVE_CANONICAL",
  "hashBasis": "texto_UTF8_devuelto_por_Drive",
  "sha256": "d5578cbdb404ca26dcda58f3af5cf8a16d8880c9e203baa3fcb28bcda1df87e9",
  "unit": "caption_segments",
  "totalUnits": 400,
  "readbackVerified": true,
  "lastRead": "2026-12-26",
  "batches": [
    {
      "start": 0,
      "end": 120,
      "sha256": "719da6643415381fe94dbbd8af787997a96d5c67f0b27696c108eccac1a2ec42",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Ingreso y revisión de la prisión, módulo y peculio, hipótesis sobre una cooperativa, familia, querella y competencia del juzgado. Se distinguen las fechas documentadas del recuerdo y de las conjeturas.",
      "startSec": 0,
      "endSec": 970
    },
    {
      "start": 120,
      "end": 193,
      "sha256": "0100b36a22a33860d1852caa48b43f2d8f7af2858da6b119db32253386d48435",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Procedencia del patrimonio, oferta de 1987, sentido de pelotazo, hipótesis republicana y jefatura de la Casa Real. Se reconoce la pausa antes del segundo tramo.",
      "startSec": 970,
      "endSec": 1543
    },
    {
      "start": 193,
      "end": 270,
      "sha256": "5f9f0caf769bad2d8a2f6fec91e71d3078ea47d32d7d6815331a719540fbb5bd",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Recapitulación, encargos del letrado, reunión referida, reparación hipotética, oferta privada y alegaciones sobre la intervención. Se conserva la incertidumbre de las cifras.",
      "startSec": 1543,
      "endSec": 2134
    },
    {
      "start": 270,
      "end": 318,
      "sha256": "2d9d407c5b1ceec439aee68a3cfde8de605f2dc23dc9fc0d62ff8ecedbe389da",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Papeles y microfichas, objeto de la investigación privada, versiones de terceros, resolución judicial y objeción de Conde sobre los límites de los fondos reservados.",
      "startSec": 2134,
      "endSec": 2509
    },
    {
      "start": 318,
      "end": 400,
      "sha256": "6bec417858beacefb540bbc28acb4e78887cab380d7e10f29bc8d14cd98ba505",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Sociedad civil, disenso con Solchaga, cronología relatada de reuniones, cautela sobre las atribuciones, expectativas electorales, crédito y libertad interior.",
      "startSec": 2509,
      "endSec": 3157
    }
  ],
  "ingestionCheck": {
    "sha256": "72eeddf439ffa7d309549b25ee16b6d7cc9f96f4a8aebf61c507ef5b89485b39",
    "checkedAt": "2026-12-26",
    "method": "Comparación del texto y los tiempos del documento de Drive con cada segmento del panel de transcripción de YouTube. Huella de las líneas minutadas unidas con LF sin salto final.",
    "result": "400 segmentos verificados, desde 0:00 hasta 52:37. Pendientes el análisis y el cotejo del audio."
  }
};
})(window.IDEALAB_IDEAS_GRAPH);
