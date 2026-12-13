/* F84: segunda pasada conceptual, independiente del grafo de entidades. */
(function(){
 "use strict";
 const graph=window.IDEALAB_IDEAS_GRAPH;
 if(!graph||!Array.isArray(graph.nodes)||!Array.isArray(graph.edges))throw Error('F84: grafo base no disponible');
 const nodes=[
  {
    "id": "idea-f84-qa-disonancia",
    "title": "Disonancia cognitiva",
    "statement": "Harari usa el término para describir la convivencia de creencias y valores incompatibles en los miembros de una cultura. La tensión psicológica individual debe distinguirse de las contradicciones colectivas entre normas.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 9 · LA FLECHA DE LA HISTORIA",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se distingue la disonancia individual, incluida la motivación para reducirla, de los conflictos colectivos entre valores?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 9 · LA FLECHA DE LA HISTORIA",
        "characterRange": [
          428872,
          429215
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "El autor nombra explícitamente la disonancia cognitiva al tratar creencias y valores contradictorios.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-disonancia-cultura",
    "title": "La disonancia cognitiva puede favorecer la evolución cultural",
    "statement": "Harari sostiene que la capacidad de mantener creencias y valores incompatibles facilita la formación y el mantenimiento de culturas y que las contradicciones pueden estimular su transformación. Es una interpretación cultural del autor, no una consecuencia universal demostrada de la teoría psicológica.",
    "kind": "tesis",
    "domain": "Psicología y cultura",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 9 · LA FLECHA DE LA HISTORIA",
      "exactQuote": false
    },
    "inquiry": "¿En qué condiciones esas tensiones estimulan cambios constructivos, y en cuáles inducen racionalización, polarización o bloqueo?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 9 · LA FLECHA DE LA HISTORIA",
        "characterRange": [
          429217,
          429520
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Harari atribuye una función cultural positiva a la capacidad de sostener creencias incompatibles.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-libertad-igualdad",
    "title": "Tensión entre libertad individual e igualdad",
    "statement": "Harari presenta libertad e igualdad como valores entre los que surgen conflictos de aplicación y utiliza su conciliación como marco para interpretar la política moderna. No toda política de igualdad reduce toda clase de libertad.",
    "kind": "tesis",
    "domain": "Psicología y cultura",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 9 · LA FLECHA DE LA HISTORIA",
      "exactQuote": false
    },
    "inquiry": "¿Qué clases de libertad e igualdad entran en conflicto y qué arreglos institucionales pueden reforzar ambas?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 9 · LA FLECHA DE LA HISTORIA",
        "characterRange": [
          426296,
          426912
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "El capítulo plantea la tensión entre libertad e igualdad desde la Revolución francesa.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-cultura-normas",
    "title": "La cultura como aprendizaje de normas compartidas",
    "statement": "Harari describe las normas, deseos y hábitos aprendidos como una red cultural de disposiciones que permite coordinarse a personas que no se conocen.",
    "kind": "concepto",
    "domain": "Cultura y cooperación",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 9 · LA FLECHA DE LA HISTORIA",
      "exactQuote": false
    },
    "inquiry": "¿Qué mecanismos de aprendizaje social, instituciones e incentivos explican la interiorización de normas y sus diferencias entre grupos?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 9 · LA FLECHA DE LA HISTORIA",
        "characterRange": [
          422390,
          422790
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "El libro define la cultura mediante la interiorización de convenciones compartidas.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-religion-misionera",
    "title": "Universalismo y proselitismo como mecanismos de expansión religiosa",
    "statement": "Harari propone que una religión puede integrar poblaciones diversas cuando presenta sus normas como universalmente válidas y busca extenderlas a nuevos grupos. Es una tipología interpretativa, no una ley histórica sin excepciones.",
    "kind": "mecanismo",
    "domain": "Religión y cultura",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se compara el efecto de la actividad misionera con migración, redes comerciales, instituciones y coerción?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
        "characterRange": [
          529591,
          530720
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "El capítulo contrasta religiones locales con religiones de vocación universal y misionera.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-religion-conflicto",
    "title": "La identidad religiosa compartida no garantiza ausencia de conflicto",
    "statement": "Harari utiliza los conflictos entre confesiones de una misma tradición para cuestionar que compartir una concepción religiosa elimine necesariamente las divisiones políticas, doctrinales y sociales.",
    "kind": "tesis",
    "domain": "Religión y cultura",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
      "exactQuote": false
    },
    "inquiry": "¿Qué condiciones políticas, sociales e institucionales explican que discrepancias doctrinales se conviertan en conflictos?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
        "characterRange": [
          544680,
          545578
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "El autor presenta los conflictos entre católicos y protestantes como ejemplo de divisiones internas de una tradición.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-humanismo",
    "title": "Humanismo como fundamento de valor en la interpretación de Harari",
    "statement": "Harari agrupa ciertas corrientes modernas bajo una definición funcional de humanismo centrada en la valoración de la humanidad. Su clasificación es propia del libro y no equivale a la definición histórica única del humanismo.",
    "kind": "concepto",
    "domain": "Religión y cultura",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
      "exactQuote": false
    },
    "inquiry": "¿Qué diferencias existen entre las definiciones de humanismo en historia intelectual, ética y la tipología del autor?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
        "characterRange": [
          576398,
          576996
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Harari formula una definición propia del humanismo como valoración normativa de la humanidad.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-libre-albedrio",
    "title": "Tensión entre libre albedrío y explicaciones biológicas de la conducta",
    "statement": "El autor cuestiona la coherencia entre ciertas concepciones del libre albedrío empleadas en ética y política y las explicaciones biológicas de la conducta. La existencia de mecanismos neuronales no resuelve por sí misma el debate filosófico sobre responsabilidad y libertad.",
    "kind": "tesis",
    "domain": "Psicología y cultura",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
      "exactQuote": false
    },
    "inquiry": "¿Qué teorías del libre albedrío son compatibles con mecanismos causales biológicos y qué evidencia discrimina entre ellas?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
        "characterRange": [
          590222,
          590864
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "El cierre del capítulo plantea una tensión entre las ciencias de la vida y los fundamentos de las instituciones jurídicas y políticas.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  }
];
 const edges=[
  {
    "id": "r-f84-qa-1",
    "from": "idea-f84-qa-disonancia",
    "to": "idea-f84-qa-disonancia-cultura",
    "kind": "presupone",
    "note": "La tesis cultural se refiere al concepto, pero su definición no demuestra por sí sola el beneficio cultural.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 9 · LA FLECHA DE LA HISTORIA",
        "characterRange": [
          428872,
          429215
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "El autor nombra explícitamente la disonancia cognitiva al tratar creencias y valores contradictorios.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-2",
    "from": "idea-f84-qa-disonancia-cultura",
    "to": "idea-2807",
    "kind": "precisa",
    "note": "La tesis identifica un posible mecanismo de cambio cultural asociado a tensiones internas.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 9 · LA FLECHA DE LA HISTORIA",
        "characterRange": [
          429217,
          429520
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Harari atribuye una función cultural positiva a la capacidad de sostener creencias incompatibles.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-3",
    "from": "idea-f84-qa-libertad-igualdad",
    "to": "idea-2807",
    "kind": "ejemplifica",
    "note": "El conflicto de valores políticos es un ejemplo del mecanismo interpretativo propuesto.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 9 · LA FLECHA DE LA HISTORIA",
        "characterRange": [
          426296,
          426912
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "El capítulo plantea la tensión entre libertad e igualdad desde la Revolución francesa.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-4",
    "from": "idea-f84-qa-cultura-normas",
    "to": "idea-2807",
    "kind": "presupone",
    "note": "La cultura se articula mediante normas compartidas que pueden entrar en tensión.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 9 · LA FLECHA DE LA HISTORIA",
        "characterRange": [
          422390,
          422790
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "El libro define la cultura mediante la interiorización de convenciones compartidas.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-5",
    "from": "idea-f84-qa-religion-misionera",
    "to": "idea-2810",
    "kind": "precisa",
    "note": "Especifica la forma de universalismo religioso del capítulo.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
        "characterRange": [
          529591,
          530720
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "El capítulo contrasta religiones locales con religiones de vocación universal y misionera.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-6",
    "from": "idea-f84-qa-religion-conflicto",
    "to": "idea-2821",
    "kind": "matiza",
    "note": "La existencia de normas religiosas compartidas no permite inferir ausencia de conflictos.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
        "characterRange": [
          544680,
          545578
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "El autor presenta los conflictos entre católicos y protestantes como ejemplo de divisiones internas de una tradición.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-7",
    "from": "idea-f84-qa-humanismo",
    "to": "idea-2821",
    "kind": "ejemplifica",
    "note": "La inclusión de corrientes modernas depende de la definición funcional de religión usada por el autor.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
        "characterRange": [
          576398,
          576996
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Harari formula una definición propia del humanismo como valoración normativa de la humanidad.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-8",
    "from": "idea-f84-qa-libre-albedrio",
    "to": "idea-f84-qa-humanismo",
    "kind": "cuestiona",
    "note": "El autor examina la relación entre ciertos fundamentos antropológicos y las explicaciones biológicas de la conducta.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
        "characterRange": [
          590222,
          590864
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "El cierre del capítulo plantea una tensión entre las ciencias de la vida y los fundamentos de las instituciones jurídicas y políticas.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  }
];
 const ids=new Set(graph.nodes.map(n=>n.id)),eids=new Set(graph.edges.map(e=>e.id));
 for(const n of nodes){if(ids.has(n.id))throw Error('F84: ID duplicado '+n.id);ids.add(n.id);}
 for(const e of edges){if(eids.has(e.id)||!ids.has(e.from)||!ids.has(e.to))throw Error('F84: relación inválida '+e.id);eids.add(e.id);}
 graph.nodes.push(...nodes);graph.edges.push(...edges);
})();
