/* F101 · Peter Thiel, la IA y el futuro de Occidente */
(function(graph){
"use strict";
const nodes = [
  {
    "id": "idea-f101-bits",
    "title": "La diferencia entre progreso digital y material",
    "statement": "Para Thiel, desde los años setenta avanzaron el software y las comunicaciones mucho más que la ingeniería nuclear o la mecánica.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:00:03–00:01:48 · segmentos 0 a 15",
      "exactQuote": false
    },
    "inquiry": "¿Qué sectores habría que comparar para medir el cambio técnico?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:00:03–00:01:48 · segmentos 0 a 15",
        "segmentRange": [
          0,
          16
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Para Thiel, desde los años setenta avanzaron el software y las comunicaciones mucho más que la ingeniería nuclear o la mecánica.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-suma",
    "title": "El crecimiento como salida al reparto de pérdidas",
    "statement": "Si cada mejora exige que otro pierda, crece la polarización. Thiel cree que la IA podría reactivar el crecimiento más de lo que logró internet.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:01:48–00:03:15 · segmentos 16 a 26",
      "exactQuote": false
    },
    "inquiry": "¿En qué condiciones se traduciría la IA en mejoras compartidas?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:01:48–00:03:15 · segmentos 16 a 26",
        "segmentRange": [
          16,
          27
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Si cada mejora exige que otro pierda, crece la polarización. Thiel cree que la IA podría reactivar el crecimiento más de lo que logró internet.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-riesgo",
    "title": "La incertidumbre de las probabilidades de extinción",
    "statement": "Thiel duda que sea posible calcular la probabilidad de perder el control de la IA. Un riesgo del 5 % le parecería grave. Es un supuesto.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:03:15–00:05:27 · segmentos 26 a 43",
      "exactQuote": false
    },
    "inquiry": "¿Puede una respuesta de un modelo medir un riesgo real?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:03:15–00:05:27 · segmentos 26 a 43",
        "segmentRange": [
          26,
          44
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Thiel duda que sea posible calcular la probabilidad de perder el control de la IA. Un riesgo del 5 % le parecería grave. Es un supuesto.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-costo",
    "title": "La expectativa de progreso entre generaciones",
    "statement": "Las clases medias esperan que sus hijos vivan mejor. Para Thiel, frenar la innovación también arriesga la estabilidad que se intenta proteger.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:05:30–00:06:52 · segmentos 44 a 55",
      "exactQuote": false
    },
    "inquiry": "¿Cómo comparar el daño de actuar con el de permanecer inmóvil?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:05:30–00:06:52 · segmentos 44 a 55",
        "segmentRange": [
          44,
          56
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las clases medias esperan que sus hijos vivan mejor. Para Thiel, frenar la innovación también arriesga la estabilidad que se intenta proteger.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-freno",
    "title": "Coordinación internacional y asimetría del freno tecnológico",
    "statement": "Un freno mundial exigiría poder para imponerlo. Thiel teme que, si unos países obedecen y otros siguen, la ventaja pase a China.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:07:00–00:08:33 · segmentos 56 a 68",
      "exactQuote": false
    },
    "inquiry": "¿Quién podría imponer una pausa global y con qué límites?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:07:00–00:08:33 · segmentos 56 a 68",
        "segmentRange": [
          56,
          69
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Un freno mundial exigiría poder para imponerlo. Thiel teme que, si unos países obedecen y otros siguen, la ventaja pase a China.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-culpa",
    "title": "Límites de atribuir la oposición tecnológica a un rival",
    "statement": "Döpfner pregunta por una posible campaña china contra la IA. Thiel dice conocer poco la evidencia y atribuye más peso al rechazo interno.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:08:42–00:10:01 · segmentos 69 a 80",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencia distinguiría una campaña de una protesta local?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:08:42–00:10:01 · segmentos 69 a 80",
        "segmentRange": [
          69,
          81
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Döpfner pregunta por una posible campaña china contra la IA. Thiel dice conocer poco la evidencia y atribuye más peso al rechazo interno.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-ventas",
    "title": "La proximidad del cambio tecnológico y su rechazo",
    "statement": "Thiel ve más protestas en EE. UU. porque allí la IA ya cambia empresas. Cita la aceleración de las ventas de Palantir frente a la espera europea.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:10:10–00:12:03 · segmentos 81 a 95",
      "exactQuote": false
    },
    "inquiry": "¿Basta el ejemplo de una empresa para comparar continentes?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:10:10–00:12:03 · segmentos 81 a 95",
        "segmentRange": [
          81,
          96
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Thiel ve más protestas en EE. UU. porque allí la IA ya cambia empresas. Cita la aceleración de las ventas de Palantir frente a la espera europea.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-demo",
    "title": "La pérdida de expectativas y el desgaste del centro político",
    "statement": "Thiel teme que, sin una expectativa de mejora común, los extremos ganen votos prometiendo redistribuir un pastel que dejó de crecer.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:12:10–00:13:06 · segmentos 96 a 103",
      "exactQuote": false
    },
    "inquiry": "¿Qué relación existe entre productividad y legitimidad democrática?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:12:10–00:13:06 · segmentos 96 a 103",
        "segmentRange": [
          96,
          104
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Thiel teme que, sin una expectativa de mejora común, los extremos ganen votos prometiendo redistribuir un pastel que dejó de crecer.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-tres",
    "title": "La diferencia entre utilidad, eficacia y juicio moral",
    "statement": "Un cuchillo permite cocinar o matar. Thiel añade otra distinción. Un Ferrari puede consumir demasiado y funcionar bien. Un mal coche falla al circular.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:13:14–00:14:33 · segmentos 104 a 114",
      "exactQuote": false
    },
    "inquiry": "¿Medir el rendimiento resuelve el juicio sobre los usos de una herramienta?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:13:14–00:14:33 · segmentos 104 a 114",
        "segmentRange": [
          104,
          115
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Un cuchillo permite cocinar o matar. Thiel añade otra distinción. Un Ferrari puede consumir demasiado y funcionar bien. Un mal coche falla al circular.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-fausto",
    "title": "La competencia como dimensión del juicio sobre el poder",
    "statement": "El Fausto de Marlowe acaba condenado y el de Goethe se redime. Thiel usa el contraste para reprochar que la discusión moral oculte la incompetencia.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:14:38–00:15:50 · segmentos 115 a 124",
      "exactQuote": false
    },
    "inquiry": "¿Son equiparables la eficacia y la bondad del resultado?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:14:38–00:15:50 · segmentos 115 a 124",
        "segmentRange": [
          115,
          125
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El Fausto de Marlowe acaba condenado y el de Goethe se redime. Thiel usa el contraste para reprochar que la discusión moral oculte la incompetencia.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-libre",
    "title": "Libertad, voto y estrategia de despolitización",
    "statement": "Thiel aclara que dudaba de ganar elecciones con un programa libertario y buscaba reducir el peso de la política. Niega querer retirar el voto.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:15:58–00:18:17 · segmentos 125 a 143",
      "exactQuote": false
    },
    "inquiry": "¿Qué cambia al leer la tesis junto a la aclaración del autor?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:15:58–00:18:17 · segmentos 125 a 143",
        "segmentRange": [
          125,
          144
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Thiel aclara que dudaba de ganar elecciones con un programa libertario y buscaba reducir el peso de la política. Niega querer retirar el voto.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Cato Unbound · The Education of a Libertarian, de Peter Thiel",
        "url": "https://www.cato-unbound.org/2009/04/13/peter-thiel/education-libertarian/"
      }
    ]
  },
  {
    "id": "idea-f101-weim",
    "title": "El riesgo de una mayoría contraria a la democracia",
    "statement": "Thiel recuerda que nazis y comunistas superaron juntos la mitad del voto. Le preocupa que una mayoría pueda debilitar las reglas que la hicieron posible.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:18:20–00:19:57 · segmentos 144 a 156",
      "exactQuote": false
    },
    "inquiry": "¿Hasta dónde se puede trasladar el ejemplo de Weimar al presente?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:18:20–00:19:57 · segmentos 144 a 156",
        "segmentRange": [
          144,
          157
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Thiel recuerda que nazis y comunistas superaron juntos la mitad del voto. Le preocupa que una mayoría pueda debilitar las reglas que la hicieron posible.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-casa",
    "title": "La vivienda y la legitimidad política entre generaciones",
    "statement": "Para Thiel, Die Linke capta el malestar de jóvenes que no pueden pagar un piso. Reconocer el problema da votos aunque la solución se discuta.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:20:05–00:23:27 · segmentos 157 a 182",
      "exactQuote": false
    },
    "inquiry": "¿Puede un diagnóstico acertado compensar una solución débil?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:20:05–00:23:27 · segmentos 157 a 182",
        "segmentRange": [
          157,
          183
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Para Thiel, Die Linke capta el malestar de jóvenes que no pueden pagar un piso. Reconocer el problema da votos aunque la solución se discuta.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-afd",
    "title": "La protesta como indicador de un fallo de representación",
    "statement": "Thiel atribuye el avance de la AfD a los fallos del centro. Cuestiona su capacidad para cuadrar el presupuesto y sus posiciones sobre Ucrania, China e Israel.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:23:27–00:25:03 · segmentos 182 a 195",
      "exactQuote": false
    },
    "inquiry": "¿Se transfiere el acierto del diagnóstico a la política exterior?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:23:27–00:25:03 · segmentos 182 a 195",
        "segmentRange": [
          182,
          196
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Thiel atribuye el avance de la AfD a los fallos del centro. Cuestiona su capacidad para cuadrar el presupuesto y sus posiciones sobre Ucrania, China e Israel.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-dos",
    "title": "Los costes opuestos de la división y el conformismo",
    "statement": "Thiel apoyó a Trump ante el desgaste de las élites. Critica las luchas internas del primer mandato y el exceso de pruebas de lealtad en el segundo.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:25:07–00:26:48 · segmentos 196 a 209",
      "exactQuote": false
    },
    "inquiry": "¿Cómo seleccionar personas capaces de disentir y de trabajar juntas?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:25:07–00:26:48 · segmentos 196 a 209",
        "segmentRange": [
          196,
          210
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Thiel apoyó a Trump ante el desgaste de las élites. Critica las luchas internas del primer mandato y el exceso de pruebas de lealtad en el segundo.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-sand",
    "title": "Renovación de bases y pérdida de control de los partidos",
    "statement": "Mientras Trump desplazaba a los Bush, Sanders atrajo a jóvenes al socialismo democrático. Thiel dice que la organización pasó de 5.000 a 50.000 socios.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:26:56–00:30:08 · segmentos 210 a 233",
      "exactQuote": false
    },
    "inquiry": "¿Son comparables ganar una primaria y transformar una organización?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:26:56–00:30:08 · segmentos 210 a 233",
        "segmentRange": [
          210,
          234
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Mientras Trump desplazaba a los Bush, Sanders atrajo a jóvenes al socialismo democrático. Thiel dice que la organización pasó de 5.000 a 50.000 socios.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-vance",
    "title": "Apoyo a una carrera y atribución del mérito",
    "statement": "Thiel animó a Vance a escribir mientras trabajaba en un fondo. En 2022 le ayudó con la campaña al Senado. Prefiere a Vance frente a Rubio.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:30:16–00:32:01 · segmentos 234 a 246",
      "exactQuote": false
    },
    "inquiry": "¿Cómo separar el efecto de una red del mérito del candidato?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:30:16–00:32:01 · segmentos 234 a 246",
        "segmentRange": [
          234,
          247
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Thiel animó a Vance a escribir mientras trabajaba en un fondo. En 2022 le ayudó con la campaña al Senado. Prefiere a Vance frente a Rubio.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-futu",
    "title": "La victoria de hoy y el riesgo que se asume mañana",
    "statement": "Una victoria amplia en las legislativas podría animar a los demócratas a arriesgar con un socialista. Thiel cifra esa posibilidad en el 50 % como juicio personal.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:32:09–00:33:44 · segmentos 247 a 260",
      "exactQuote": false
    },
    "inquiry": "¿Qué cambia si el partido cree asegurada la siguiente elección?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:32:09–00:33:44 · segmentos 247 a 260",
        "segmentRange": [
          247,
          261
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una victoria amplia en las legislativas podría animar a los demócratas a arriesgar con un socialista. Thiel cifra esa posibilidad en el 50 % como juicio personal.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-arg",
    "title": "El deterioro prolongado como incentivo político incierto",
    "statement": "Thiel teme que EE. UU. y Europa repitan el largo declive que atribuye a Argentina. Confía en Milei y duda de que haga falta empeorar para reaccionar.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:33:54–00:35:56 · segmentos 261 a 275",
      "exactQuote": false
    },
    "inquiry": "¿Qué desencadena una reforma antes de que la crisis se agrave?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:33:54–00:35:56 · segmentos 261 a 275",
        "segmentRange": [
          261,
          276
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Thiel teme que EE. UU. y Europa repitan el largo declive que atribuye a Argentina. Confía en Milei y duda de que haga falta empeorar para reaccionar.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-fiscal",
    "title": "La deuda como forma de aplazar decisiones de distribución",
    "statement": "Si suben los intereses, aplazar ajustes sale más caro. Thiel reprocha a Merz seguir endeudándose y prevé una elección entre subir impuestos y recortar.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:36:04–00:38:41 · segmentos 276 a 296",
      "exactQuote": false
    },
    "inquiry": "¿Cuánto margen fiscal deja un coste financiero creciente?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:36:04–00:38:41 · segmentos 276 a 296",
        "segmentRange": [
          276,
          297
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Si suben los intereses, aplazar ajustes sale más caro. Thiel reprocha a Merz seguir endeudándose y prevé una elección entre subir impuestos y recortar.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-polit",
    "title": "La distancia entre interés e influencia política",
    "statement": "Thiel descarta presentarse a las elecciones. Piensa a menudo en política, pero procura apartarla cuando interfiere con el trabajo que sí puede hacer.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:38:50–00:39:35 · segmentos 297 a 303",
      "exactQuote": false
    },
    "inquiry": "¿Cómo repartir el tiempo entre problemas colectivos y tareas al alcance de uno?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:38:50–00:39:35 · segmentos 297 a 303",
        "segmentRange": [
          297,
          304
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Thiel descarta presentarse a las elecciones. Piensa a menudo en política, pero procura apartarla cuando interfiere con el trabajo que sí puede hacer.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-ali",
    "title": "Autonomía industrial según las capacidades de cada sector",
    "statement": "A EE. UU. le conviene una Europa capaz de producir. Thiel propone competir donde pueda liderar y cooperar con empresas americanas donde la distancia sea grande.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:39:42–00:41:59 · segmentos 304 a 321",
      "exactQuote": false
    },
    "inquiry": "¿Cómo reconocer el momento de cooperar en vez de duplicar esfuerzos?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:39:42–00:41:59 · segmentos 304 a 321",
        "segmentRange": [
          304,
          322
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "A EE. UU. le conviene una Europa capaz de producir. Thiel propone competir donde pueda liderar y cooperar con empresas americanas donde la distancia sea grande.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-vuelo",
    "title": "El punto de partida condiciona la política industrial",
    "statement": "El Concorde permitió competir en vuelo supersónico. Minitel quedó atrás frente a internet. Para Thiel, la posición europea en IA se parece al segundo caso.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:42:08–00:43:23 · segmentos 322 a 332",
      "exactQuote": false
    },
    "inquiry": "¿Qué diferencia una apuesta ambiciosa de la protección de una red rezagada?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:42:08–00:43:23 · segmentos 322 a 332",
        "segmentRange": [
          322,
          333
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El Concorde permitió competir en vuelo supersónico. Minitel quedó atrás frente a internet. Para Thiel, la posición europea en IA se parece al segundo caso.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-escala",
    "title": "La venta temprana como límite a la escala empresarial",
    "statement": "Thiel sospecha que algunos fundadores alemanes venden en cuanto la empresa funciona. Cita a Musk y Zuckerberg como ejemplos de seguir creciendo.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:43:30–00:44:40 · segmentos 333 a 343",
      "exactQuote": false
    },
    "inquiry": "¿Es aversión al riesgo, falta de financiación o decisión de venta?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:43:30–00:44:40 · segmentos 333 a 343",
        "segmentRange": [
          333,
          344
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Thiel sospecha que algunos fundadores alemanes venden en cuanto la empresa funciona. Cita a Musk y Zuckerberg como ejemplos de seguir creciendo.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-here",
    "title": "Lo que mide el origen de las grandes fortunas",
    "statement": "En su comparación de las 50 mayores fortunas por país, Thiel dice que los 20 alemanes nacidos desde 1965 heredaron. En EE. UU., 9 de 12 crearon su fortuna.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:44:52–00:46:22 · segmentos 344 a 355",
      "exactQuote": false
    },
    "inquiry": "¿Representa esa muestra la capacidad de innovación de un país?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:44:52–00:46:22 · segmentos 344 a 355",
        "segmentRange": [
          344,
          356
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En su comparación de las 50 mayores fortunas por país, Thiel dice que los 20 alemanes nacidos desde 1965 heredaron. En EE. UU., 9 de 12 crearon su fortuna.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-cultura",
    "title": "Pertenencia emocional y juicio político sobre el país de origen",
    "statement": "Thiel salió de Alemania con un año. Estudiaba en inglés y en casa hablaba alemán. Los abuelos y la lengua explican un vínculo que persiste pese a sus críticas.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:46:22–00:48:25 · segmentos 355 a 372",
      "exactQuote": false
    },
    "inquiry": "¿Cómo conviven la crítica del presente y la pertenencia familiar?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:46:22–00:48:25 · segmentos 355 a 372",
        "segmentRange": [
          355,
          373
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Thiel salió de Alemania con un año. Estudiaba en inglés y en casa hablaba alemán. Los abuelos y la lengua explican un vínculo que persiste pese a sus críticas.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-dosmundos",
    "title": "El fundador entre las redes de acceso y la mirada externa",
    "statement": "Karp y Thiel pasaron por Stanford. Levchin llegó de Ucrania a Chicago. Thiel cree que combinar acceso a redes y distancia del entorno favorece emprender.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:48:31–00:51:00 · segmentos 373 a 392",
      "exactQuote": false
    },
    "inquiry": "¿Qué se pierde si solo se destaca el origen periférico?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:48:31–00:51:00 · segmentos 373 a 392",
        "segmentRange": [
          373,
          393
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Karp y Thiel pasaron por Stanford. Levchin llegó de Ucrania a Chicago. Thiel cree que combinar acceso a redes y distancia del entorno favorece emprender.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-pensar",
    "title": "La dependencia del consenso en la oposición automática",
    "statement": "Invertir el signo de lo que opina la mayoría sigue dejando a la mayoría la elección de las ideas. Thiel prefiere formarse un criterio propio.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:51:05–00:52:22 · segmentos 393 a 403",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir independencia de simple reacción?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:51:05–00:52:22 · segmentos 393 a 403",
        "segmentRange": [
          393,
          404
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Invertir el signo de lo que opina la mayoría sigue dejando a la mayoría la elección de las ideas. Thiel prefiere formarse un criterio propio.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-sm",
    "title": "El coste de especializarse en una parte del proceso",
    "statement": "Cada especialista fabrica más alfileres, pero puede perder de vista la fábrica. Thiel busca conexiones entre historia, psicología, economía y tecnología.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:52:33–00:53:41 · segmentos 404 a 413",
      "exactQuote": false
    },
    "inquiry": "¿Quién comprueba que las partes encajan entre sí?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:52:33–00:53:41 · segmentos 404 a 413",
        "segmentRange": [
          404,
          414
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Cada especialista fabrica más alfileres, pero puede perder de vista la fábrica. Thiel busca conexiones entre historia, psicología, economía y tecnología.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-juego",
    "title": "La dificultad de trasladar reglas del juego a la sociedad",
    "statement": "De adolescente, Thiel veía el ajedrez como clave de toda la realidad. Aún juega en línea, aunque admite que un tablero no explica cómo influir en política.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:53:50–00:55:31 · segmentos 414 a 427",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo deja de ser útil una analogía estratégica?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:53:50–00:55:31 · segmentos 414 a 427",
        "segmentRange": [
          414,
          428
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "De adolescente, Thiel veía el ajedrez como clave de toda la realidad. Aún juega en línea, aunque admite que un tablero no explica cómo influir en política.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-hijos",
    "title": "La familia como ampliación del horizonte temporal",
    "statement": "Su hija mayor tendrá 81 años en 2100. Thiel dice que la paternidad cambió su calendario mental, antes centrado en el año siguiente.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:55:39–00:56:34 · segmentos 428 a 435",
      "exactQuote": false
    },
    "inquiry": "¿Cómo cambia una decisión cuando afecta al próximo siglo?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:55:39–00:56:34 · segmentos 428 a 435",
        "segmentRange": [
          428,
          436
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Su hija mayor tendrá 81 años en 2100. Thiel dice que la paternidad cambió su calendario mental, antes centrado en el año siguiente.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-vida",
    "title": "La longevidad como meta de la ciencia moderna",
    "statement": "El miedo a envejecer influye en sus inversiones. Thiel evoca a Bacon y Franklin para preguntar por qué se ha perdido ambición frente a males como el alzhéimer.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:56:42–00:59:06 · segmentos 436 a 454",
      "exactQuote": false
    },
    "inquiry": "¿Qué papel juega el temor personal en las prioridades de inversión?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:56:42–00:59:06 · segmentos 436 a 454",
        "segmentRange": [
          436,
          455
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El miedo a envejecer influye en sus inversiones. Thiel evoca a Bacon y Franklin para preguntar por qué se ha perdido ambición frente a males como el alzhéimer.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-rever",
    "title": "La distancia entre una analogía computacional y una intervención médica",
    "statement": "Tras recordar los plazos fallidos frente al cáncer, Thiel especula con entender el organismo como información reversible. No ofrece resultados clínicos.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "00:59:14–01:00:29 · segmentos 455 a 464",
      "exactQuote": false
    },
    "inquiry": "¿Es reversible un organismo por el hecho de poder describirlo con datos?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:59:14–01:00:29 · segmentos 455 a 464",
        "segmentRange": [
          455,
          465
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Tras recordar los plazos fallidos frente al cáncer, Thiel especula con entender el organismo como información reversible. No ofrece resultados clínicos.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-cuerpo",
    "title": "Continuidad física e identidad en la prolongación de la vida",
    "statement": "Una simulación de su mente sería otro ser, dice Thiel. Su idea cristiana de vida eterna exige conservar el cuerpo y transformar también el alma.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "01:00:29–01:02:18 · segmentos 464 a 478",
      "exactQuote": false
    },
    "inquiry": "¿Qué tendría que conservarse para que una copia fuera la misma persona?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "01:00:29–01:02:18 · segmentos 464 a 478",
        "segmentRange": [
          464,
          479
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una simulación de su mente sería otro ser, dice Thiel. Su idea cristiana de vida eterna exige conservar el cuerpo y transformar también el alma.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-demencia",
    "title": "La prioridad de preservar las capacidades cognitivas",
    "statement": "Ante la petición de una innovación cercana, Thiel elige el deterioro cognitivo. Quiere invertir en intentar frenarlo y reconoce la dificultad de conseguirlo.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "01:02:25–01:03:14 · segmentos 479 a 486",
      "exactQuote": false
    },
    "inquiry": "¿Qué resultados permitirían medir una mejora?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "01:02:25–01:03:14 · segmentos 479 a 486",
        "segmentRange": [
          479,
          487
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ante la petición de una innovación cercana, Thiel elige el deterioro cognitivo. Quiere invertir en intentar frenarlo y reconoce la dificultad de conseguirlo.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "idea-f101-cierre",
    "title": "La diferencia entre expresar una idea y compartir el temor de fondo",
    "statement": "Thiel cree que su temor al Anticristo parece menos insólito si se traduce en miedo al totalitarismo. Supone que otros lo comparten en privado.",
    "kind": "tesis",
    "domain": "Tecnología y poder",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F101",
      "title": "Peter Thiel: The AI Crisis, Europe’s Decline & the Battle for America",
      "author": "Peter Thiel en conversación con Mathias Döpfner",
      "location": "01:03:24–01:05:24 · segmentos 487 a 503",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se sabría si ese acuerdo privado existe?",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "01:03:24–01:05:24 · segmentos 487 a 503",
        "segmentRange": [
          487,
          504
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Thiel cree que su temor al Anticristo parece menos insólito si se traduce en miedo al totalitarismo. Supone que otros lo comparten en privado.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  }
];
const edges = [
  {
    "id": "r-f101-bits-suma",
    "from": "idea-f101-bits",
    "to": "idea-f101-suma",
    "kind": "relaciona",
    "note": "La brecha entre sectores sostiene la explicación económica del conflicto.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:00:03–00:01:48 · segmentos 0 a 15",
        "segmentRange": [
          0,
          16
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La brecha entre sectores sostiene la explicación económica del conflicto.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:01:48–00:03:15 · segmentos 16 a 26",
        "segmentRange": [
          16,
          27
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La brecha entre sectores sostiene la explicación económica del conflicto.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-suma-riesgo",
    "from": "idea-f101-suma",
    "to": "idea-f101-riesgo",
    "kind": "relaciona",
    "note": "La expectativa de crecimiento se enfrenta a la posibilidad de daños difíciles de medir.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:01:48–00:03:15 · segmentos 16 a 26",
        "segmentRange": [
          16,
          27
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La expectativa de crecimiento se enfrenta a la posibilidad de daños difíciles de medir.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:03:15–00:05:27 · segmentos 26 a 43",
        "segmentRange": [
          26,
          44
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La expectativa de crecimiento se enfrenta a la posibilidad de daños difíciles de medir.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-riesgo-costo",
    "from": "idea-f101-riesgo",
    "to": "idea-f101-costo",
    "kind": "relaciona",
    "note": "La precaución exige valorar también el escenario sin crecimiento.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:03:15–00:05:27 · segmentos 26 a 43",
        "segmentRange": [
          26,
          44
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La precaución exige valorar también el escenario sin crecimiento.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:05:30–00:06:52 · segmentos 44 a 55",
        "segmentRange": [
          44,
          56
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La precaución exige valorar también el escenario sin crecimiento.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-costo-freno",
    "from": "idea-f101-costo",
    "to": "idea-f101-freno",
    "kind": "relaciona",
    "note": "Al coste social se añade el de perder posición frente a otros países.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:05:30–00:06:52 · segmentos 44 a 55",
        "segmentRange": [
          44,
          56
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Al coste social se añade el de perder posición frente a otros países.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:07:00–00:08:33 · segmentos 56 a 68",
        "segmentRange": [
          56,
          69
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Al coste social se añade el de perder posición frente a otros países.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-freno-culpa",
    "from": "idea-f101-freno",
    "to": "idea-f101-culpa",
    "kind": "relaciona",
    "note": "Un posible beneficiario de la pausa no queda por ello identificado como su promotor.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:07:00–00:08:33 · segmentos 56 a 68",
        "segmentRange": [
          56,
          69
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Un posible beneficiario de la pausa no queda por ello identificado como su promotor.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:08:42–00:10:01 · segmentos 69 a 80",
        "segmentRange": [
          69,
          81
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Un posible beneficiario de la pausa no queda por ello identificado como su promotor.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-culpa-ventas",
    "from": "idea-f101-culpa",
    "to": "idea-f101-ventas",
    "kind": "relaciona",
    "note": "La exposición al cambio ofrece una explicación interna de la protesta.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:08:42–00:10:01 · segmentos 69 a 80",
        "segmentRange": [
          69,
          81
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La exposición al cambio ofrece una explicación interna de la protesta.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:10:10–00:12:03 · segmentos 81 a 95",
        "segmentRange": [
          81,
          96
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La exposición al cambio ofrece una explicación interna de la protesta.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-suma-demo",
    "from": "idea-f101-suma",
    "to": "idea-f101-demo",
    "kind": "relaciona",
    "note": "La pugna por recursos escasos se traslada a la competencia electoral.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:01:48–00:03:15 · segmentos 16 a 26",
        "segmentRange": [
          16,
          27
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La pugna por recursos escasos se traslada a la competencia electoral.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:12:10–00:13:06 · segmentos 96 a 103",
        "segmentRange": [
          96,
          104
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La pugna por recursos escasos se traslada a la competencia electoral.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-demo-tres",
    "from": "idea-f101-demo",
    "to": "idea-f101-tres",
    "kind": "relaciona",
    "note": "La evaluación del instrumento condiciona qué se le exige a la política.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:12:10–00:13:06 · segmentos 96 a 103",
        "segmentRange": [
          96,
          104
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La evaluación del instrumento condiciona qué se le exige a la política.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:13:14–00:14:33 · segmentos 104 a 114",
        "segmentRange": [
          104,
          115
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La evaluación del instrumento condiciona qué se le exige a la política.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-tres-fausto",
    "from": "idea-f101-tres",
    "to": "idea-f101-fausto",
    "kind": "relaciona",
    "note": "El ejemplo literario traslada al conocimiento la distinción formulada con los coches.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:13:14–00:14:33 · segmentos 104 a 114",
        "segmentRange": [
          104,
          115
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El ejemplo literario traslada al conocimiento la distinción formulada con los coches.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:14:38–00:15:50 · segmentos 115 a 124",
        "segmentRange": [
          115,
          125
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El ejemplo literario traslada al conocimiento la distinción formulada con los coches.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-demo-libre",
    "from": "idea-f101-demo",
    "to": "idea-f101-libre",
    "kind": "relaciona",
    "note": "El reparo a la eficacia electoral del liberalismo explica parte de la crítica a Thiel.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:12:10–00:13:06 · segmentos 96 a 103",
        "segmentRange": [
          96,
          104
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El reparo a la eficacia electoral del liberalismo explica parte de la crítica a Thiel.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:15:58–00:18:17 · segmentos 125 a 143",
        "segmentRange": [
          125,
          144
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El reparo a la eficacia electoral del liberalismo explica parte de la crítica a Thiel.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-libre-weim",
    "from": "idea-f101-libre",
    "to": "idea-f101-weim",
    "kind": "relaciona",
    "note": "El debate sobre los límites de la mayoría pasa a un caso histórico.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:15:58–00:18:17 · segmentos 125 a 143",
        "segmentRange": [
          125,
          144
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El debate sobre los límites de la mayoría pasa a un caso histórico.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:18:20–00:19:57 · segmentos 144 a 156",
        "segmentRange": [
          144,
          157
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El debate sobre los límites de la mayoría pasa a un caso histórico.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-costo-casa",
    "from": "idea-f101-costo",
    "to": "idea-f101-casa",
    "kind": "relaciona",
    "note": "Los alquileres concretan la pérdida de expectativas de los jóvenes.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:05:30–00:06:52 · segmentos 44 a 55",
        "segmentRange": [
          44,
          56
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los alquileres concretan la pérdida de expectativas de los jóvenes.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:20:05–00:23:27 · segmentos 157 a 182",
        "segmentRange": [
          157,
          183
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los alquileres concretan la pérdida de expectativas de los jóvenes.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-casa-afd",
    "from": "idea-f101-casa",
    "to": "idea-f101-afd",
    "kind": "relaciona",
    "note": "Ambos extremos se benefician de problemas que el centro deja sin resolver.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:20:05–00:23:27 · segmentos 157 a 182",
        "segmentRange": [
          157,
          183
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ambos extremos se benefician de problemas que el centro deja sin resolver.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:23:27–00:25:03 · segmentos 182 a 195",
        "segmentRange": [
          182,
          196
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ambos extremos se benefician de problemas que el centro deja sin resolver.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-afd-dos",
    "from": "idea-f101-afd",
    "to": "idea-f101-dos",
    "kind": "relaciona",
    "note": "Una ruptura con el centro tampoco garantiza capacidad para gobernar.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:23:27–00:25:03 · segmentos 182 a 195",
        "segmentRange": [
          182,
          196
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una ruptura con el centro tampoco garantiza capacidad para gobernar.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:25:07–00:26:48 · segmentos 196 a 209",
        "segmentRange": [
          196,
          210
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una ruptura con el centro tampoco garantiza capacidad para gobernar.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-dos-sand",
    "from": "idea-f101-dos",
    "to": "idea-f101-sand",
    "kind": "relaciona",
    "note": "Una victoria electoral y una renovación militante pueden alterar las élites por vías distintas.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:25:07–00:26:48 · segmentos 196 a 209",
        "segmentRange": [
          196,
          210
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una victoria electoral y una renovación militante pueden alterar las élites por vías distintas.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:26:56–00:30:08 · segmentos 210 a 233",
        "segmentRange": [
          210,
          234
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una victoria electoral y una renovación militante pueden alterar las élites por vías distintas.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-sand-vance",
    "from": "idea-f101-sand",
    "to": "idea-f101-vance",
    "kind": "relaciona",
    "note": "El apoyo personal ofrece otra vía de renovación política.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:26:56–00:30:08 · segmentos 210 a 233",
        "segmentRange": [
          210,
          234
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El apoyo personal ofrece otra vía de renovación política.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:30:16–00:32:01 · segmentos 234 a 246",
        "segmentRange": [
          234,
          247
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El apoyo personal ofrece otra vía de renovación política.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-sand-futu",
    "from": "idea-f101-sand",
    "to": "idea-f101-futu",
    "kind": "relaciona",
    "note": "La energía de la militancia se convierte en una hipótesis sobre la nominación.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:26:56–00:30:08 · segmentos 210 a 233",
        "segmentRange": [
          210,
          234
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La energía de la militancia se convierte en una hipótesis sobre la nominación.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:32:09–00:33:44 · segmentos 247 a 260",
        "segmentRange": [
          247,
          261
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La energía de la militancia se convierte en una hipótesis sobre la nominación.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-futu-arg",
    "from": "idea-f101-futu",
    "to": "idea-f101-arg",
    "kind": "relaciona",
    "note": "Ambas hipótesis cuestionan que la historia siga una dirección fija.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:32:09–00:33:44 · segmentos 247 a 260",
        "segmentRange": [
          247,
          261
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ambas hipótesis cuestionan que la historia siga una dirección fija.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:33:54–00:35:56 · segmentos 261 a 275",
        "segmentRange": [
          261,
          276
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ambas hipótesis cuestionan que la historia siga una dirección fija.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-arg-fiscal",
    "from": "idea-f101-arg",
    "to": "idea-f101-fiscal",
    "kind": "relaciona",
    "note": "La deriva se traduce en una decisión presupuestaria concreta.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:33:54–00:35:56 · segmentos 261 a 275",
        "segmentRange": [
          261,
          276
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La deriva se traduce en una decisión presupuestaria concreta.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:36:04–00:38:41 · segmentos 276 a 296",
        "segmentRange": [
          276,
          297
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La deriva se traduce en una decisión presupuestaria concreta.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-libre-polit",
    "from": "idea-f101-libre",
    "to": "idea-f101-polit",
    "kind": "relaciona",
    "note": "El ideal de despolitizar encuentra un límite en la atención cotidiana.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:15:58–00:18:17 · segmentos 125 a 143",
        "segmentRange": [
          125,
          144
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El ideal de despolitizar encuentra un límite en la atención cotidiana.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:38:50–00:39:35 · segmentos 297 a 303",
        "segmentRange": [
          297,
          304
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El ideal de despolitizar encuentra un límite en la atención cotidiana.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-ventas-ali",
    "from": "idea-f101-ventas",
    "to": "idea-f101-ali",
    "kind": "relaciona",
    "note": "El diagnóstico de retraso da paso a una estrategia sectorial.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:10:10–00:12:03 · segmentos 81 a 95",
        "segmentRange": [
          81,
          96
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El diagnóstico de retraso da paso a una estrategia sectorial.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:39:42–00:41:59 · segmentos 304 a 321",
        "segmentRange": [
          304,
          322
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El diagnóstico de retraso da paso a una estrategia sectorial.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-ali-vuelo",
    "from": "idea-f101-ali",
    "to": "idea-f101-vuelo",
    "kind": "relaciona",
    "note": "Dos proyectos sirven como prueba de la distinción.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:39:42–00:41:59 · segmentos 304 a 321",
        "segmentRange": [
          304,
          322
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Dos proyectos sirven como prueba de la distinción.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:42:08–00:43:23 · segmentos 322 a 332",
        "segmentRange": [
          322,
          333
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Dos proyectos sirven como prueba de la distinción.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-ali-escala",
    "from": "idea-f101-ali",
    "to": "idea-f101-escala",
    "kind": "relaciona",
    "note": "El liderazgo industrial presupone empresas capaces de crecer.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:39:42–00:41:59 · segmentos 304 a 321",
        "segmentRange": [
          304,
          322
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El liderazgo industrial presupone empresas capaces de crecer.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:43:30–00:44:40 · segmentos 333 a 343",
        "segmentRange": [
          333,
          344
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El liderazgo industrial presupone empresas capaces de crecer.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-escala-here",
    "from": "idea-f101-escala",
    "to": "idea-f101-here",
    "kind": "relaciona",
    "note": "La procedencia del patrimonio funciona como indicador indirecto de nuevas empresas.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:43:30–00:44:40 · segmentos 333 a 343",
        "segmentRange": [
          333,
          344
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La procedencia del patrimonio funciona como indicador indirecto de nuevas empresas.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:44:52–00:46:22 · segmentos 344 a 355",
        "segmentRange": [
          344,
          356
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La procedencia del patrimonio funciona como indicador indirecto de nuevas empresas.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-here-cultura",
    "from": "idea-f101-here",
    "to": "idea-f101-cultura",
    "kind": "relaciona",
    "note": "La implicación personal ayuda a situar la dureza de su diagnóstico alemán.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:44:52–00:46:22 · segmentos 344 a 355",
        "segmentRange": [
          344,
          356
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La implicación personal ayuda a situar la dureza de su diagnóstico alemán.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:46:22–00:48:25 · segmentos 355 a 372",
        "segmentRange": [
          355,
          373
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La implicación personal ayuda a situar la dureza de su diagnóstico alemán.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-cultura-dosmundos",
    "from": "idea-f101-cultura",
    "to": "idea-f101-dosmundos",
    "kind": "relaciona",
    "note": "La experiencia entre dos culturas reaparece al hablar de los cofundadores.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:46:22–00:48:25 · segmentos 355 a 372",
        "segmentRange": [
          355,
          373
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La experiencia entre dos culturas reaparece al hablar de los cofundadores.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:48:31–00:51:00 · segmentos 373 a 392",
        "segmentRange": [
          373,
          393
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La experiencia entre dos culturas reaparece al hablar de los cofundadores.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-dosmundos-pensar",
    "from": "idea-f101-dosmundos",
    "to": "idea-f101-pensar",
    "kind": "relaciona",
    "note": "La distancia del grupo puede facilitar un criterio autónomo.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:48:31–00:51:00 · segmentos 373 a 392",
        "segmentRange": [
          373,
          393
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La distancia del grupo puede facilitar un criterio autónomo.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:51:05–00:52:22 · segmentos 393 a 403",
        "segmentRange": [
          393,
          404
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La distancia del grupo puede facilitar un criterio autónomo.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-pensar-sm",
    "from": "idea-f101-pensar",
    "to": "idea-f101-sm",
    "kind": "relaciona",
    "note": "Cruzar campos evita depender de una perspectiva única.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:51:05–00:52:22 · segmentos 393 a 403",
        "segmentRange": [
          393,
          404
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Cruzar campos evita depender de una perspectiva única.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:52:33–00:53:41 · segmentos 404 a 413",
        "segmentRange": [
          404,
          414
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Cruzar campos evita depender de una perspectiva única.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-sm-juego",
    "from": "idea-f101-sm",
    "to": "idea-f101-juego",
    "kind": "relaciona",
    "note": "La curiosidad general no convierte una sola disciplina en explicación universal.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:52:33–00:53:41 · segmentos 404 a 413",
        "segmentRange": [
          404,
          414
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La curiosidad general no convierte una sola disciplina en explicación universal.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:53:50–00:55:31 · segmentos 414 a 427",
        "segmentRange": [
          414,
          428
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La curiosidad general no convierte una sola disciplina en explicación universal.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-costo-hijos",
    "from": "idea-f101-costo",
    "to": "idea-f101-hijos",
    "kind": "relaciona",
    "note": "La expectativa intergeneracional adquiere una escala personal.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:05:30–00:06:52 · segmentos 44 a 55",
        "segmentRange": [
          44,
          56
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La expectativa intergeneracional adquiere una escala personal.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:55:39–00:56:34 · segmentos 428 a 435",
        "segmentRange": [
          428,
          436
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La expectativa intergeneracional adquiere una escala personal.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-hijos-vida",
    "from": "idea-f101-hijos",
    "to": "idea-f101-vida",
    "kind": "relaciona",
    "note": "La ampliación del horizonte da paso a la duración de la propia vida.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:55:39–00:56:34 · segmentos 428 a 435",
        "segmentRange": [
          428,
          436
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La ampliación del horizonte da paso a la duración de la propia vida.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:56:42–00:59:06 · segmentos 436 a 454",
        "segmentRange": [
          436,
          455
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La ampliación del horizonte da paso a la duración de la propia vida.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-vida-rever",
    "from": "idea-f101-vida",
    "to": "idea-f101-rever",
    "kind": "relaciona",
    "note": "Una aspiración científica no fija un plazo de cumplimiento.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:56:42–00:59:06 · segmentos 436 a 454",
        "segmentRange": [
          436,
          455
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una aspiración científica no fija un plazo de cumplimiento.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "00:59:14–01:00:29 · segmentos 455 a 464",
        "segmentRange": [
          455,
          465
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una aspiración científica no fija un plazo de cumplimiento.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-rever-cuerpo",
    "from": "idea-f101-rever",
    "to": "idea-f101-cuerpo",
    "kind": "relaciona",
    "note": "Revertir cambios corporales difiere de reproducir información.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:59:14–01:00:29 · segmentos 455 a 464",
        "segmentRange": [
          455,
          465
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Revertir cambios corporales difiere de reproducir información.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "01:00:29–01:02:18 · segmentos 464 a 478",
        "segmentRange": [
          464,
          479
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Revertir cambios corporales difiere de reproducir información.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-vida-demencia",
    "from": "idea-f101-vida",
    "to": "idea-f101-demencia",
    "kind": "relaciona",
    "note": "La meta de longevidad se concreta en una capacidad que se desea preservar.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:56:42–00:59:06 · segmentos 436 a 454",
        "segmentRange": [
          436,
          455
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La meta de longevidad se concreta en una capacidad que se desea preservar.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "01:02:25–01:03:14 · segmentos 479 a 486",
        "segmentRange": [
          479,
          487
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La meta de longevidad se concreta en una capacidad que se desea preservar.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  },
  {
    "id": "r-f101-pensar-cierre",
    "from": "idea-f101-pensar",
    "to": "idea-f101-cierre",
    "kind": "relaciona",
    "note": "Su prueba de independencia depende de saber qué cree realmente la mayoría.",
    "evidence": [
      {
        "sourceId": "F101",
        "anchor": "00:51:05–00:52:22 · segmentos 393 a 403",
        "segmentRange": [
          393,
          404
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Su prueba de independencia depende de saber qué cree realmente la mayoría.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      },
      {
        "sourceId": "F101",
        "anchor": "01:03:24–01:05:24 · segmentos 487 a 503",
        "segmentRange": [
          487,
          504
        ],
        "archiveSha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Su prueba de independencia depende de saber qué cree realmente la mayoría.",
        "verifiedFromCanonical": true,
        "speaker": "Peter Thiel en conversación con Mathias Döpfner"
      }
    ]
  }
];
if(nodes.some(n=>graph.nodes.some(o=>n.id===o.id)))throw Error("Identificador de idea repetido en F101");
graph.nodes.push(...nodes);
graph.edges.push(...edges);
graph.sourceProgress=graph.sourceProgress||{};
graph.sourceProgress.F101 = {
  "version": 1,
  "source": "IDEA_LAB_DRIVE_CANONICAL",
  "hashBasis": "texto_UTF8_devuelto_por_Drive",
  "sha256": "39d26f49602a11fc748b83b30828e42f564629c11cd5f14dc528f23d3835c697",
  "unit": "caption_segments",
  "totalUnits": 504,
  "readbackVerified": true,
  "lastRead": "2026-12-26",
  "batches": [
    {
      "start": 0,
      "end": 196,
      "sha256": "8a1b9130498147f4ca1e582ce96f0a42943be3387c67d8aff50e315de0312927",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Desaceleración, peligros de la IA y democracia. Se han separado ejemplos de ficción, analogías electorales e interpretaciones del escrito de 2009.",
      "startSec": 3,
      "endSec": 1507
    },
    {
      "start": 196,
      "end": 304,
      "sha256": "dfd669b8cea53595ae7848671efde794163e03fa8e070521ab83101241520ece",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Dos mandatos de Trump, primarias, Vance, Argentina y alternativas fiscales. Las apuestas electorales permanecen como escenarios atribuidos.",
      "startSec": 1507,
      "endSec": 2382
    },
    {
      "start": 304,
      "end": 355,
      "sha256": "e237118b37de6554065bc810ff096cbc23faa0ac69b3a71f066fe9216e8bedeb",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Alianzas, soberanía tecnológica y creación de empresas. Se separan las cifras atribuidas al inversor de los vuelos documentados.",
      "startSec": 2382,
      "endSec": 2782
    },
    {
      "start": 355,
      "end": 504,
      "sha256": "967e9589e5c9bd50dbf6c7d7a0d70f1909c3630a9654bde70177cd105bd53bb7",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Orígenes, cofundadores, familia, filosofía del progreso, identidad, deterioro cognitivo y pregunta final. Se conserva el cierre musical.",
      "startSec": 2782,
      "endSec": 3924
    }
  ],
  "ingestionCheck": {
    "sha256": "4b736abf25be16130a67ef38c37365ecb0d1a50e00fbe590763dbb1ff6919a73",
    "checkedAt": "2026-12-26",
    "method": "Comparación del texto y los tiempos del documento de Drive con cada segmento del panel de transcripción de YouTube. Huella de las líneas minutadas unidas con LF sin salto final.",
    "result": "504 segmentos verificados, desde 0:03 hasta 1:05:24. Pendientes el análisis y el cotejo del audio."
  }
};
})(window.IDEALAB_IDEAS_GRAPH);
