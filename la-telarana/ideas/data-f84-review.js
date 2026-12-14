/* F84: segunda pasada conceptual, independiente del grafo de entidades. */
(function(){
 "use strict";
 const graph=window.IDEALAB_IDEAS_GRAPH;
 if(!graph||!Array.isArray(graph.nodes)||!Array.isArray(graph.edges))throw Error('F84: grafo base no disponible');
 const nodes=[
  {
    "id": "idea-f84-qa-disonancia",
    "title": "Disonancia cognitiva",
    "statement": "Harari usa el término para describir la convivencia de creencias y valores incompatibles en los miembros de una cultura. La tensión psicológica individual debe distinguirse de las contradicciones colectivas entre normas. La teoría psicológica de Festinger (1957) es un antecedente documental independiente: la aplicación cultural de Harari no equivale a una verificación de sus hipótesis.",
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
    ],
    "documentaryReferences": [
      {
        "label": "Leon Festinger · A Theory of Cognitive Dissonance (1957), catálogo NLM",
        "url": "https://www.ncbi.nlm.nih.gov/nlmcatalog/60644"
      },
      {
        "label": "Festinger · exposición original de la teoría, Stanford University Press",
        "url": "https://doi.org/10.1515/9781503620766-002"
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
  },
  {
    "id": "idea-f84-qa-entrecruzamiento",
    "title": "Teoría del entrecruzamiento",
    "statement": "Hipótesis histórica de mezcla entre poblaciones humanas arcaicas y sapiens. Harari expone una versión de fusión poblacional; el flujo genético documentado no exige una fusión completa.",
    "kind": "concepto",
    "domain": "Evolución y genética",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 1 · UN ANIMAL SIN IMPORTANCIA",
      "exactQuote": false
    },
    "inquiry": "¿Qué proporción, cronología y distribución del flujo génico respaldan los datos genómicos?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · UN ANIMAL SIN IMPORTANCIA",
        "characterRange": [
          27845,
          28482
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-sustitucion",
    "title": "Teoría de la sustitución",
    "statement": "Hipótesis histórica de reemplazo de poblaciones arcaicas sin mezcla reproductiva, presentada por Harari como alternativa extrema. La evidencia de introgresión contradice una sustitución absolutamente carente de mezcla.",
    "kind": "concepto",
    "domain": "Evolución y genética",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 1 · UN ANIMAL SIN IMPORTANCIA",
      "exactQuote": false
    },
    "inquiry": "¿Qué procesos de reemplazo, mestizaje y supervivencia local explican conjuntamente los datos?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · UN ANIMAL SIN IMPORTANCIA",
        "characterRange": [
          28380,
          29014
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-chismorreo",
    "title": "Teoría del chismorreo",
    "statement": "Hipótesis de que la comunicación sobre la reputación de terceros favorece la cooperación al identificar aliados y comportamientos oportunistas. No implica que sea el único origen del lenguaje humano.",
    "kind": "concepto",
    "domain": "Cognición y cooperación",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 2 · EL ÁRBOL DEL SABER",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencia distingue esta hipótesis de otras explicaciones de la evolución del lenguaje?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 2 · EL ÁRBOL DEL SABER",
        "characterRange": [
          46940,
          47571
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-trampa-lujo",
    "title": "Trampa del lujo",
    "statement": "Una innovación inicialmente ventajosa puede crear nuevas necesidades, compromisos y costes de reversión. Harari lo usa para interpretar la transición agrícola, no como una ley causal universal.",
    "kind": "mecanismo",
    "domain": "Economía y cultura",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 5 · EL MAYOR FRAUDE DE LA HISTORIA",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo los costes de salida y la dependencia de trayectoria superan las mejoras de bienestar?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 5 · EL MAYOR FRAUDE DE LA HISTORIA",
        "characterRange": [
          200533,
          201158
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-orden-imaginado",
    "title": "Orden imaginado",
    "statement": "Orden normativo mantenido mediante creencias compartidas y plasmado en instituciones y en el entorno material. Su carácter intersubjetivo no significa que carezca de consecuencias reales.",
    "kind": "concepto",
    "domain": "Cultura y cooperación",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 6 · CONSTRUYENDO PIRÁMIDES",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se distingue la legitimidad social de una institución de su eficacia y de la coerción?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 6 · CONSTRUYENDO PIRÁMIDES",
        "characterRange": [
          254994,
          255634
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-escritura-parcial",
    "title": "Escritura parcial",
    "statement": "Harari distingue sistemas de signos especializados en ciertos dominios de información, como la contabilidad, de sistemas capaces de registrar el lenguaje general. La distinción no implica inferioridad funcional en todos los usos.",
    "kind": "concepto",
    "domain": "Información y administración",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 7 · SOBRECARGA DE MEMORIA",
      "exactQuote": false
    },
    "inquiry": "¿Qué tipos de datos puede representar cada sistema?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 7 · SOBRECARGA DE MEMORIA",
        "characterRange": [
          279331,
          279958
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-escritura-completa",
    "title": "Escritura completa",
    "statement": "Sistemas que representan de manera amplia el lenguaje hablado, frente a sistemas especializados en datos restringidos. La cobertura expresiva y la eficiencia administrativa son propiedades diferentes.",
    "kind": "concepto",
    "domain": "Información y administración",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 7 · SOBRECARGA DE MEMORIA",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se comparan las capacidades lingüísticas de distintos sistemas de notación?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 7 · SOBRECARGA DE MEMORIA",
        "characterRange": [
          279381,
          280009
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-caos-nivel-dos",
    "title": "Caos de nivel dos",
    "statement": "Término utilizado por Harari para sistemas en los que las previsiones publicadas pueden alterar el comportamiento que se pretende anticipar. No equivale necesariamente al caos determinista matemático.",
    "kind": "concepto",
    "domain": "Predicción y sistemas complejos",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 13 · EL SECRETO DEL ÉXITO",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo una predicción es autorrealizadora, autodestructiva o no altera el sistema?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 13 · EL SECRETO DEL ÉXITO",
        "characterRange": [
          599273,
          599900
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-memetica",
    "title": "Memética",
    "statement": "Enfoque que modeliza la difusión cultural mediante replicación de unidades de información. Harari lo presenta como analogía evolutiva; su capacidad explicativa depende de cómo se definan, midan y transmitan las unidades.",
    "kind": "concepto",
    "domain": "Evolución cultural",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 13 · EL SECRETO DEL ÉXITO",
      "exactQuote": false
    },
    "inquiry": "¿Qué predicciones comprobables separan la memética de otras teorías de transmisión cultural?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 13 · EL SECRETO DEL ÉXITO",
        "characterRange": [
          605485,
          606103
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-posmodernismo-discurso",
    "title": "Discursos y reproducción cultural en la lectura del posmodernismo",
    "statement": "Harari aproxima la interpretación de la cultura como difusión de discursos a la memética. Es una comparación del autor y no una definición exhaustiva de todas las corrientes posmodernas.",
    "kind": "concepto",
    "domain": "Evolución cultural",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 13 · EL SECRETO DEL ÉXITO",
      "exactQuote": false
    },
    "inquiry": "¿Qué diferencias metodológicas existen entre el análisis de discursos y los modelos de selección cultural?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 13 · EL SECRETO DEL ÉXITO",
        "characterRange": [
          606184,
          606807
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-suma-cero",
    "title": "Juego de suma cero",
    "statement": "Marco en el que las ganancias de unas partes se compensan con las pérdidas de otras. Harari lo utiliza para contrastar expectativas de riqueza fija con crecimiento económico agregado; esa caracterización histórica requiere matices.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 16 · EL CREDO CAPITALISTA",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo existe creación de valor agregado y cuándo mera transferencia de riqueza?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 16 · EL CREDO CAPITALISTA",
        "characterRange": [
          756601,
          757229
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-consumismo",
    "title": "Consumismo",
    "statement": "Harari interpreta el aumento del consumo y la transformación de las normas de austeridad como elementos complementarios de la producción industrial. Conviene distinguir normas culturales, demanda efectiva y capacidad adquisitiva.",
    "kind": "concepto",
    "domain": "Economía y cultura",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 17 · LAS RUEDAS DE LA INDUSTRIA",
      "exactQuote": false
    },
    "inquiry": "¿Cómo interactúan producción, demanda, publicidad, crédito e ingresos?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 17 · LAS RUEDAS DE LA INDUSTRIA",
        "characterRange": [
          849257,
          849877
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-comunidades-imaginadas",
    "title": "Comunidades imaginadas",
    "statement": "Colectivos cuyos miembros se reconocen como parte del mismo grupo pese a no conocerse personalmente. Harari analiza su papel en Estados y mercados; la identidad compartida no exige homogeneidad.",
    "kind": "concepto",
    "domain": "Identidad y cultura",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 18 · UNA REVOLUCIÓN PERMANENTE",
      "exactQuote": false
    },
    "inquiry": "¿Qué mecanismos de comunicación, símbolos e instituciones sostienen pertenencias a gran escala?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 18 · UNA REVOLUCIÓN PERMANENTE",
        "characterRange": [
          884580,
          885212
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-expectativas-bienestar",
    "title": "Bienestar y expectativas subjetivas",
    "statement": "Harari presenta la satisfacción como dependiente de la relación entre condiciones experimentadas y expectativas. Es una hipótesis sobre una dimensión del bienestar, no una explicación suficiente de todas sus causas.",
    "kind": "tesis",
    "domain": "Psicología y bienestar",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 19 · Y VIVIERON FELICES POR SIEMPRE JAMÁS",
      "exactQuote": false
    },
    "inquiry": "¿Qué medidas distinguen adaptación hedónica, expectativas, condiciones objetivas y bienestar afectivo?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 19 · Y VIVIERON FELICES POR SIEMPRE JAMÁS",
        "characterRange": [
          934406,
          935039
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-gen-egoista",
    "title": "Teoría del gen egoísta",
    "statement": "Perspectiva centrada en la selección de variantes genéticas que el autor utiliza para distinguir éxito reproductivo de bienestar individual. La expresión egoísta es una metáfora evolutiva, no una atribución de intención a los genes.",
    "kind": "concepto",
    "domain": "Evolución y bienestar",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 19 · Y VIVIERON FELICES POR SIEMPRE JAMÁS",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo divergen la aptitud biológica, la conducta cooperativa y el bienestar individual?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 19 · Y VIVIERON FELICES POR SIEMPRE JAMÁS",
        "characterRange": [
          962003,
          962635
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-diseno-biologico",
    "title": "Diseño inteligente como intervención deliberada sobre organismos",
    "statement": "Harari emplea esta expresión para referirse a la modificación deliberada de organismos por agentes humanos. No se debe confundir con la doctrina creacionista homónima ni interpretar como desaparición de la selección natural.",
    "kind": "concepto",
    "domain": "Biotecnología y evolución",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 20 · EL FINAL DE HOMO SAPIENS",
      "exactQuote": false
    },
    "inquiry": "¿Cómo interactúan edición genética, selección y otros procesos evolutivos en organismos modificados?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 20 · EL FINAL DE HOMO SAPIENS",
        "characterRange": [
          971071,
          971699
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-realidad-imaginada",
    "title": "Realidad imaginada",
    "statement": "Harari usa esta expresión para realidades que adquieren eficacia social mediante creencias compartidas. Distingue la creencia sincera de la falsedad intencional; no toda representación compartida es una mentira.",
    "kind": "concepto",
    "domain": "Cognición y cooperación",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 2 · EL ÁRBOL DEL SABER",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se distingue una convención intersubjetiva de una afirmación empírica falsa?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 2 · EL ÁRBOL DEL SABER",
        "characterRange": [
          68458,
          69086
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-intersubjetividad",
    "title": "Realidad objetiva, subjetiva e intersubjetiva",
    "statement": "El texto distingue fenómenos independientes de las creencias individuales, experiencias dependientes de una conciencia y fenómenos sostenidos por redes de conciencias. Se trata de una distinción analítica, no de una jerarquía de importancia.",
    "kind": "concepto",
    "domain": "Cultura y cooperación",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 6 · CONSTRUYENDO PIRÁMIDES",
      "exactQuote": false
    },
    "inquiry": "¿Qué casos ponen a prueba las fronteras entre los tres tipos?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 6 · CONSTRUYENDO PIRÁMIDES",
        "characterRange": [
          262790,
          263414
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-convertibilidad-universal",
    "title": "Convertibilidad monetaria universal",
    "statement": "Harari describe la capacidad del dinero para facilitar intercambios entre bienes, servicios y ámbitos diferentes. La convertibilidad real está limitada por instituciones, derechos, precios y restricciones normativas.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 10 · EL OLOR DEL DINERO",
      "exactQuote": false
    },
    "inquiry": "¿Qué bienes o derechos no son intercambiables por dinero y por qué?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 10 · EL OLOR DEL DINERO",
        "characterRange": [
          476305,
          476940
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-confianza-universal",
    "title": "Confianza monetaria entre desconocidos",
    "statement": "El autor describe el dinero como intermediario aceptado que reduce la necesidad de confianza personal entre agentes. El mecanismo requiere confianza en la aceptación futura y en las instituciones del sistema monetario.",
    "kind": "mecanismo",
    "domain": "Economía",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 10 · EL OLOR DEL DINERO",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo sustituye el dinero la confianza interpersonal y cuándo necesita complementarla?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 10 · EL OLOR DEL DINERO",
        "characterRange": [
          476460,
          477089
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-mandato-cielo",
    "title": "Mandato del Cielo",
    "statement": "Harari expone una doctrina de legitimación imperial china que atribuye al Cielo la autorización de un gobernante para ejercer el poder. No representa de manera exhaustiva todos los usos históricos de la doctrina.",
    "kind": "concepto",
    "domain": "Política y legitimidad",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 11 · VISIONES IMPERIALES",
      "exactQuote": false
    },
    "inquiry": "¿Cómo cambiaron sus usos políticos entre dinastías y en situaciones de pérdida de legitimidad?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 11 · VISIONES IMPERIALES",
        "characterRange": [
          500656,
          501283
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-animismo",
    "title": "Animismo",
    "statement": "El texto caracteriza sistemas religiosos en los que entidades naturales y otros seres tienen agencia o cualidades espirituales, y señala la continuidad de algunas prácticas en tradiciones politeístas. No se presupone una secuencia universal de evolución religiosa.",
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
    "inquiry": "¿Qué diferencias antropológicas existen entre prácticas denominadas animistas?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
        "characterRange": [
          535449,
          536067
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-politeismo",
    "title": "Politeísmo",
    "statement": "Harari examina tradiciones con varias deidades y diferencia entre poderes particulares y un posible principio general de orden. Su interpretación histórica requiere distinguir creencias, prácticas e instituciones concretas.",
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
    "inquiry": "¿Cómo se relacionan culto, autoridad y concepciones del orden en distintas tradiciones?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
        "characterRange": [
          537828,
          538448
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-monoteismo",
    "title": "Monoteísmo",
    "statement": "El libro examina sistemas religiosos centrados en una divinidad única y su tratamiento del problema del mal. No se presupone que todas las tradiciones monoteístas compartan idénticas soluciones doctrinales.",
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
    "inquiry": "¿Qué diferencias existen entre las teodiceas de las distintas tradiciones?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
        "characterRange": [
          552904,
          553524
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-dualismo",
    "title": "Dualismo religioso",
    "statement": "Harari explica una visión en que el bien y el mal se conciben como poderes enfrentados e independientes. Esta descripción se refiere al dualismo religioso del pasaje, no a todas las formas de dualismo filosófico.",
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
    "inquiry": "¿Cómo se distingue este planteamiento de otras explicaciones metafísicas y morales del mal?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
        "characterRange": [
          553170,
          553788
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-caos-nivel-uno",
    "title": "Caos de nivel uno",
    "statement": "Harari distingue sistemas que no cambian su dinámica por conocer una predicción sobre ellos de aquellos en que la previsión modifica el comportamiento. No implica que los primeros sean siempre predecibles ni identifica esta tipología con la definición matemática de caos.",
    "kind": "concepto",
    "domain": "Predicción y sistemas complejos",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 13 · EL SECRETO DEL ÉXITO",
      "exactQuote": false
    },
    "inquiry": "¿Qué límites de predicción persisten cuando no existe retroalimentación informativa?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 13 · EL SECRETO DEL ÉXITO",
        "characterRange": [
          598910,
          599537
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-proyecto-gilgamesh",
    "title": "Proyecto Gilgamesh",
    "statement": "Nombre metafórico utilizado por Harari para agrupar investigaciones y aspiraciones orientadas a vencer la muerte. No es el nombre de una institución científica única y no se confunde con un programa clínico específico.",
    "kind": "concepto",
    "domain": "Ciencia y longevidad",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 14 · EL DESCUBRIMIENTO DE LA IGNORANCIA",
      "exactQuote": false
    },
    "inquiry": "¿Qué diferencias existen entre reducir mortalidad evitable, retrasar envejecimiento y eliminar la muerte?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 14 · EL DESCUBRIMIENTO DE LA IGNORANCIA",
        "characterRange": [
          667055,
          667683
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-felicidad-bioquimica",
    "title": "Regulación bioquímica del bienestar",
    "statement": "Harari presenta una interpretación biológica del bienestar según la cual procesos neurobiológicos contribuyen a estabilizar las experiencias de satisfacción. No se deduce que factores sociales, psicológicos y materiales carezcan de efectos causales.",
    "kind": "tesis",
    "domain": "Psicología y bienestar",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 19 · Y VIVIERON FELICES POR SIEMPRE JAMÁS",
      "exactQuote": false
    },
    "inquiry": "¿Qué muestran los estudios longitudinales sobre diferencias individuales, adaptación y efectos ambientales?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 19 · Y VIVIERON FELICES POR SIEMPRE JAMÁS",
        "characterRange": [
          947626,
          948246
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-ingenieria-biologica",
    "title": "Ingeniería biológica",
    "statement": "Harari distingue la intervención deliberada sobre organismos biológicos como una vía de modificación de capacidades y rasgos. Su definición abarca diversas tecnologías y no implica que toda intervención sea edición genética.",
    "kind": "concepto",
    "domain": "Biotecnología y evolución",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 20 · EL FINAL DE HOMO SAPIENS",
      "exactQuote": false
    },
    "inquiry": "¿Qué diferencias hay entre modificar genes, tejidos, desarrollo o condiciones ambientales?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 20 · EL FINAL DE HOMO SAPIENS",
        "characterRange": [
          977066,
          977696
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-ingenieria-ciborgs",
    "title": "Ingeniería de cíborgs",
    "statement": "El libro identifica la combinación de componentes biológicos y artificiales como otra vía de intervención sobre capacidades. Distingue la integración funcional de una sustitución total del organismo.",
    "kind": "concepto",
    "domain": "Biotecnología y evolución",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 20 · EL FINAL DE HOMO SAPIENS",
      "exactQuote": false
    },
    "inquiry": "¿Qué separa una prótesis, una interfaz cerebro-máquina y un sistema de ampliación de capacidades?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 20 · EL FINAL DE HOMO SAPIENS",
        "characterRange": [
          976885,
          977516
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-vida-inorganica",
    "title": "Ingeniería de vida inorgánica",
    "statement": "Harari plantea la eventual construcción de sistemas no orgánicos como una tercera vía de transformación. Es un marco prospectivo, no una demostración de que los sistemas informáticos posean vida o experiencia consciente.",
    "kind": "concepto",
    "domain": "Biotecnología y evolución",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 20 · EL FINAL DE HOMO SAPIENS",
      "exactQuote": false
    },
    "inquiry": "¿Qué criterios operativos permitirían distinguir simulación, autonomía, vida y conciencia?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 20 · EL FINAL DE HOMO SAPIENS",
        "characterRange": [
          977017,
          977642
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-concepto-especie",
    "title": "Concepto biológico de especie",
    "statement": "Harari introduce un criterio reproductivo para distinguir especies. La capacidad de producir descendencia fértil no ofrece una frontera absoluta en todos los organismos ni permite por sí sola clasificar poblaciones fósiles. El propio capítulo reconoce casos intermedios entre linajes.",
    "kind": "concepto",
    "domain": "Evolución humana",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 1 · Un animal sin importancia",
      "exactQuote": false
    },
    "inquiry": "¿Qué criterios genéticos, morfológicos y reproductivos permiten delimitar poblaciones extinguidas?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          2817,
          3633
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-aislamiento-reproductivo",
    "title": "Aislamiento reproductivo y especiación gradual",
    "statement": "El aislamiento reproductivo puede acumularse gradualmente entre poblaciones divergentes; un flujo genético limitado no exige una fusión completa. Es una interpretación de la evidencia de introgresión, no una prueba de una frontera taxonómica exacta.",
    "kind": "mecanismo",
    "domain": "Evolución humana",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 1 · Un animal sin importancia",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencia permite cuantificar las barreras reproductivas entre linajes antiguos?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          32228,
          33050
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Sümer et al. · Nature, genomas humanos tempranos, 2024",
        "url": "https://www.nature.com/articles/s41586-024-08420-x"
      }
    ]
  },
  {
    "id": "idea-f84-qa-parentesco-simios",
    "title": "Parentesco evolutivo entre humanos y otros grandes simios",
    "statement": "Los humanos pertenecen a los homínidos y comparten ancestros con otros grandes simios. La imagen de una única hembra con dos hijas hace intuitiva la divergencia, pero no describe literalmente un proceso de especiación poblacional ni una fecha exacta.",
    "kind": "concepto",
    "domain": "Evolución humana",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 1 · Un animal sin importancia",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se distingue un ancestro común de una especie actual y de una población ancestral?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          5115,
          5919
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Smithsonian · genética y parentesco entre primates",
        "url": "https://humanorigins.si.edu/evidence/genetics"
      },
      {
        "label": "NCBI MeSH · Hominidae",
        "url": "https://www.ncbi.nlm.nih.gov/mesh/D015186"
      }
    ]
  },
  {
    "id": "idea-f84-qa-nanismo-insular",
    "title": "Nanismo insular en homininos",
    "statement": "El capítulo interpreta el tamaño de los homininos de Flores como adaptación de poblaciones aisladas a un ambiente insular con recursos limitados. Los fósiles de Mata Menge estudiados en 2024 respaldan una reducción corporal temprana; la ascendencia exacta y las presiones selectivas siguen siendo inferencias.",
    "kind": "mecanismo",
    "domain": "Evolución humana",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 1 · Un animal sin importancia",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir reducción evolutiva del tamaño de otros factores que afectan a la talla de los fósiles?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          8259,
          9075
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Kaifu et al. · Nature Communications, 2024",
        "url": "https://www.nature.com/articles/s41467-024-50649-7"
      }
    ]
  },
  {
    "id": "idea-f84-qa-bipedismo",
    "title": "Bipedismo: ventajas y costes adaptativos",
    "statement": "La locomoción erguida libera las manos de parte de sus funciones locomotoras y cambia el reparto de cargas esqueléticas. El texto expone beneficios y costes, pero su balance evolutivo no demuestra que una sola ventaja explique el origen del bipedismo.",
    "kind": "mecanismo",
    "domain": "Evolución humana",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 1 · Un animal sin importancia",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencias anatómicas, ambientales y energéticas permiten evaluar hipótesis sobre el bipedismo?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          14460,
          15273
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Smithsonian · Walking Upright",
        "url": "https://humanorigins.si.edu/human-characteristics/walking-upright"
      }
    ]
  },
  {
    "id": "idea-f84-qa-dilema-obstetrico",
    "title": "Dilema obstétrico e hipótesis metabólica de la gestación",
    "statement": "Harari expone una explicación de la dependencia neonatal a partir de las restricciones pélvicas y el crecimiento cerebral. Dunsworth et al. cuestionan que el canal del parto determine principalmente el momento del nacimiento y proponen límites metabólicos maternos. Son explicaciones que deben evaluarse, no una causalidad establecida exclusivamente por el bipedismo.",
    "kind": "tesis",
    "domain": "Evolución humana",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 1 · Un animal sin importancia",
      "exactQuote": false
    },
    "inquiry": "¿Qué parte de la dificultad del parto y de la maduración neonatal explican la pelvis, el metabolismo y otros factores?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          15794,
          16610
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Dunsworth et al. · PNAS, 2012",
        "url": "https://pubmed.ncbi.nlm.nih.gov/22932870/"
      }
    ]
  },
  {
    "id": "idea-f84-qa-plasticidad-desarrollo",
    "title": "Plasticidad del desarrollo y transmisión cultural",
    "statement": "Harari conecta la maduración prolongada de los humanos con la capacidad de adquirir normas, conocimientos y comportamientos diversos. La plasticidad del desarrollo no significa que la educación pueda moldear cualquier rasgo sin restricciones biológicas o sociales.",
    "kind": "mecanismo",
    "domain": "Evolución humana",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 1 · Un animal sin importancia",
      "exactQuote": false
    },
    "inquiry": "¿Cómo interactúan maduración, aprendizaje, entorno y predisposiciones biológicas en la transmisión cultural?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          17311,
          18125
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-carroñeo-medula",
    "title": "Aprovechamiento de médula ósea como hipótesis de nicho ecológico",
    "statement": "El autor presenta el aprovechamiento de huesos y médula como posible especialización de algunos homininos tempranos. Los útiles líticos y las marcas de procesamiento permiten estudiar prácticas alimentarias, pero no demuestran que todos los primeros humanos ocuparan un único nicho.",
    "kind": "tesis",
    "domain": "Evolución humana",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 1 · Un animal sin importancia",
      "exactQuote": false
    },
    "inquiry": "¿Qué patrones de marcas, contextos fósiles y herramientas distinguen estrategias de acceso a recursos animales?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          18767,
          19593
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-ascenso-trofico",
    "title": "Ascenso rápido en la cadena alimentaria y desequilibrio ecológico",
    "statement": "Harari propone que el ascenso humano acelerado en las redes tróficas dejó menos tiempo para el ajuste ecológico y contribuyó a efectos ambientales. Su extensión a ansiedades humanas y conflictos históricos es especulativa; no se presenta como causalidad probada.",
    "kind": "tesis",
    "domain": "Evolución humana",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 1 · Un animal sin importancia",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencia ecológica permite distinguir velocidad de expansión, intensidad de depredación y otros factores de impacto?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          20142,
          20975
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-tecnologia-capacidad",
    "title": "Tecnología como ampliación de capacidades biológicas",
    "statement": "El control del fuego sirve a Harari para ilustrar cómo una técnica permite aprovechar procesos físicos más allá de la fuerza corporal inmediata. No convierte el recurso en ilimitado: depende de materiales, energía disponible, conocimiento y condiciones ambientales.",
    "kind": "mecanismo",
    "domain": "Evolución humana",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 1 · Un animal sin importancia",
      "exactQuote": false
    },
    "inquiry": "¿En qué sentido las tecnologías amplían el conjunto de acciones posibles y cuáles son sus restricciones?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          24718,
          25535
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-excepcionalismo-humano",
    "title": "Excepcionalismo humano y contingencia de la supervivencia de un solo linaje",
    "statement": "Harari sugiere que la ausencia de otras especies humanas vivas facilita concebir a Homo sapiens como separado del reino animal. Es un argumento contrafactual sobre creencias culturales, no una explicación empírica suficiente de su origen ni de la desaparición de otros linajes.",
    "kind": "tesis",
    "domain": "Evolución humana",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 1 · Un animal sin importancia",
      "exactQuote": false
    },
    "inquiry": "¿Qué concepciones religiosas y filosóficas de la condición humana pueden compararse con la evidencia evolutiva?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          36517,
          37336
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-composicionalidad-lenguaje",
    "title": "Composicionalidad del lenguaje",
    "statement": "La combinación productiva de unidades permite expresar mensajes nuevos. Harari la contrapone a repertorios de señales animales; la comparación debe distinguir semántica, sintaxis y productividad.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 2 · El árbol del saber",
      "exactQuote": false
    },
    "inquiry": "¿Qué propiedades de la productividad lingüística son compartidas con sistemas comunicativos no humanos?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 2 · El árbol del saber",
        "characterRange": [
          44599,
          44690
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el capítulo 2; contraste y formulación editorial diferenciados del texto.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-alarmas-animales",
    "title": "Comunicación semántica y alarmas animales",
    "statement": "Harari usa alarmas de monos como ejemplo de comunicación referencial. Seyfarth, Cheney y Marler (1980) identificaron respuestas diferenciadas a leopardos, águilas y serpientes; el ejemplo del león del libro no coincide con el experimento original. Esto no demuestra una sintaxis equivalente a la humana.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 2 · El árbol del saber",
      "exactQuote": false
    },
    "inquiry": "¿Qué nivel de contenido referencial y aprendizaje permite atribuir el diseño experimental?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 2 · El árbol del saber",
        "characterRange": [
          43523,
          43597
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el capítulo 2; contraste y formulación editorial diferenciados del texto.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Seyfarth, Cheney y Marler (1980), Science",
        "url": "https://pubmed.ncbi.nlm.nih.gov/7433999/"
      }
    ]
  },
  {
    "id": "idea-f84-qa-responsabilidad-limitada",
    "title": "Responsabilidad limitada frente a personalidad jurídica",
    "statement": "La personalidad jurídica separa la identidad legal de la sociedad de sus integrantes. La responsabilidad limitada acota, conforme al régimen aplicable, la exposición patrimonial de los socios. Son instituciones relacionadas pero no idénticas; no equivalen a inmunidad personal absoluta.",
    "kind": "concepto",
    "domain": "Economía e instituciones",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 2 · El árbol del saber",
      "exactQuote": false
    },
    "inquiry": "¿Qué reglas, garantías y excepciones se aplican a cada tipo societario?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 2 · El árbol del saber",
        "characterRange": [
          61790,
          61828
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el capítulo 2; contraste y formulación editorial diferenciados del texto.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-coaliciones-jerarquia",
    "title": "Coaliciones como fundamento de la jerarquía social",
    "statement": "Harari plantea que el liderazgo de un chimpancé puede depender de alianzas duraderas y no únicamente de fuerza individual. La capacidad de formar alianzas es distinta de atribuir un motivo concreto a cada interacción.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 2 · El árbol del saber",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se compara el efecto de las alianzas, fuerza física y edad en el rango social?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 2 · El árbol del saber",
        "characterRange": [
          52577,
          52614
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el capítulo 2; contraste y formulación editorial diferenciados del texto.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-neandertal-limite-arqueologico",
    "title": "Límites de la inferencia sobre cooperación neandertal",
    "statement": "La ausencia de un tipo de artefacto no identifica por sí sola una incapacidad cognitiva. Las estructuras de Bruniquel, datadas en unos 176.500 años, aportan evidencia de organización técnica neandertal anterior al intervalo cognitivo de Harari; su función social o ritual permanece incierta.",
    "kind": "metodo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 2 · El árbol del saber",
      "exactQuote": false
    },
    "inquiry": "¿Qué combinaciones de evidencia arqueológica permiten distinguir capacidad de coordinación, transmisión cultural y lenguaje?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 2 · El árbol del saber",
        "characterRange": [
          75947,
          75995
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el capítulo 2; contraste y formulación editorial diferenciados del texto.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Jaubert et al. (2016), Nature",
        "url": "https://www.nature.com/articles/nature18291"
      }
    ]
  },
  {
    "id": "idea-f84-qa-cambio-institucional-sin-mutacion",
    "title": "Cambio institucional sin cambio genético individual",
    "statement": "El ejemplo de una persona que vive bajo varios regímenes alemanes ilustra que un cambio institucional puede producirse durante una vida sin una mutación genética que lo desencadene. No demuestra independencia total entre evolución biológica y cultura.",
    "kind": "tesis",
    "domain": "Economía e instituciones",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 2 · El árbol del saber",
      "exactQuote": false
    },
    "inquiry": "¿Qué mecanismos políticos, sociales y económicos explican la transición institucional?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 2 · El árbol del saber",
        "characterRange": [
          75216,
          75260
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el capítulo 2; contraste y formulación editorial diferenciados del texto.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-hipotesis-comuna-antigua",
    "title": "Hipótesis de la comuna antigua",
    "statement": "Una escuela plantea que la crianza y las relaciones de los recolectores ancestrales se organizaban colectivamente y atribuye dificultades modernas a un desajuste con ese modelo. La evidencia de sistemas de paternidad compartida no demuestra un patrón ancestral universal ni causalidad sobre divorcio o bienestar.",
    "kind": "tesis",
    "domain": "Psicología y cultura",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 3 · Un día en la vida de Adán y Eva",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencia permite separar la diversidad etnográfica de una reconstrucción universal de la familia?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 3 · Un día en la vida de Adán y Eva",
        "characterRange": [
          91554,
          91587
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado y formulación editorial diferenciada de una comprobación empírica.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-hipotesis-monogamia-eterna",
    "title": "Hipótesis de la monogamia ancestral",
    "statement": "Harari contrapone a la comuna antigua una escuela que considera las parejas relativamente estables y las familias nucleares rasgos fundamentales. La existencia de vínculos de pareja no excluye hogares extensos, relaciones no monógamas ni crianza cooperativa.",
    "kind": "tesis",
    "domain": "Psicología y cultura",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 3 · Un día en la vida de Adán y Eva",
      "exactQuote": false
    },
    "inquiry": "¿Qué datos arqueológicos, genéticos y comparativos distinguen estabilidad de pareja de exclusividad sexual?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 3 · Un día en la vida de Adán y Eva",
        "characterRange": [
          93329,
          93347
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado y formulación editorial diferenciada de una comprobación empírica.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-sedentarismo-preagricola",
    "title": "Sedentarismo anterior a la agricultura",
    "statement": "La abundancia y estacionalidad de recursos, junto con su conservación, pueden permitir asentamientos relativamente duraderos sin cultivar plantas. Agricultura y sedentarización son procesos relacionados, no sinónimos.",
    "kind": "concepto",
    "domain": "Economía e instituciones",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 3 · Un día en la vida de Adán y Eva",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencias permiten fechar y medir la permanencia de un asentamiento recolector?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 3 · Un día en la vida de Adán y Eva",
        "characterRange": [
          106979,
          107025
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado y formulación editorial diferenciada de una comprobación empírica.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-diversificacion-dieta-resiliencia",
    "title": "Diversificación alimentaria y resiliencia ante escasez",
    "statement": "Harari argumenta que disponer de recursos alternativos puede reducir la exposición a la pérdida de un alimento. La diversidad efectiva, su disponibilidad simultánea, la movilidad y el almacenamiento condicionan esa capacidad; no garantizan nutrición ideal.",
    "kind": "mecanismo",
    "domain": "Economía e instituciones",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 3 · Un día en la vida de Adán y Eva",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo una dieta diversificada reduce el riesgo de escasez frente a otras estrategias de subsistencia?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 3 · Un día en la vida de Adán y Eva",
        "characterRange": [
          116556,
          116597
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado y formulación editorial diferenciada de una comprobación empírica.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-coevolucion-perro-humano",
    "title": "Coevolución y comunicación entre perros y humanos",
    "statement": "El autor interpreta la adaptación recíproca de humanos y perros como resultado de interacciones durante generaciones. Evidencia de cuidado y convivencia no demuestra por sí sola una trayectoria genética recíproca específica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "sin_contrastar",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 3 · Un día en la vida de Adán y Eva",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencia conductual y genética discrimina selección, aprendizaje y adaptación recíproca?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 3 · Un día en la vida de Adán y Eva",
        "characterRange": [
          102805,
          102839
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado y formulación editorial diferenciada de una comprobación empírica.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-teismo",
    "title": "Teísmo y jerarquía entre humanos y divinidades",
    "statement": "Harari emplea teísmo como categoría comparativa de religiones centradas en dioses. Su descripción jerárquica es una caracterización del autor, no una definición exhaustiva de todas las tradiciones teístas.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 3 · Un día en la vida de Adán y Eva",
      "exactQuote": false
    },
    "inquiry": "¿Qué casos religiosos no encajan en una oposición binaria entre animismo y teísmo?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 3 · Un día en la vida de Adán y Eva",
        "characterRange": [
          126050,
          126059
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado y formulación editorial diferenciada de una comprobación empírica.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "idea-f84-qa-sesgo-trauma-mortalidad",
    "title": "Lesiones óseas frente a mortalidad atribuible a violencia",
    "statement": "El registro óseo no captura necesariamente lesiones de tejidos blandos, mortalidad indirecta ni a quienes no fueron enterrados en un cementerio. La presencia de traumatismos tampoco implica que todos fueran letales. El porcentaje de esqueletos lesionados no es directamente la tasa de muertes por violencia.",
    "kind": "metodo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "fuente_primaria",
    "source": {
      "sourceId": "libro-sapiens",
      "title": "Sapiens. De animales a dioses",
      "author": "Yuval Noah Harari",
      "location": "Capítulo 3 · Un día en la vida de Adán y Eva",
      "exactQuote": false
    },
    "inquiry": "¿Qué denominadores, diagnósticos y selección funeraria permiten aproximar una tasa de mortalidad causal?",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 3 · Un día en la vida de Adán y Eva",
        "characterRange": [
          135121,
          135151
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado y formulación editorial diferenciada de una comprobación empírica.",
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
  },
  {
    "id": "r-f84-qa-9",
    "from": "idea-f84-qa-entrecruzamiento",
    "to": "idea-2764",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · UN ANIMAL SIN IMPORTANCIA",
        "characterRange": [
          27845,
          28482
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-10",
    "from": "idea-f84-qa-sustitucion",
    "to": "idea-2764",
    "kind": "cuestiona",
    "note": "Delimita los supuestos o alcance de las formulaciones; no demuestra una incompatibilidad universal.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · UN ANIMAL SIN IMPORTANCIA",
        "characterRange": [
          28380,
          29014
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-11",
    "from": "idea-f84-qa-chismorreo",
    "to": "idea-2767",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 2 · EL ÁRBOL DEL SABER",
        "characterRange": [
          46940,
          47571
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-12",
    "from": "idea-f84-qa-trampa-lujo",
    "to": "idea-2791",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 5 · EL MAYOR FRAUDE DE LA HISTORIA",
        "characterRange": [
          200533,
          201158
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-13",
    "from": "idea-f84-qa-orden-imaginado",
    "to": "idea-2797",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 6 · CONSTRUYENDO PIRÁMIDES",
        "characterRange": [
          254994,
          255634
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-14",
    "from": "idea-f84-qa-escritura-parcial",
    "to": "idea-2798",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 7 · SOBRECARGA DE MEMORIA",
        "characterRange": [
          279331,
          279958
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-15",
    "from": "idea-f84-qa-escritura-completa",
    "to": "idea-f84-qa-escritura-parcial",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 7 · SOBRECARGA DE MEMORIA",
        "characterRange": [
          279381,
          280009
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-16",
    "from": "idea-f84-qa-caos-nivel-dos",
    "to": "idea-2828",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 13 · EL SECRETO DEL ÉXITO",
        "characterRange": [
          599273,
          599900
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-17",
    "from": "idea-f84-qa-memetica",
    "to": "idea-2829",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 13 · EL SECRETO DEL ÉXITO",
        "characterRange": [
          605485,
          606103
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-18",
    "from": "idea-f84-qa-posmodernismo-discurso",
    "to": "idea-f84-qa-memetica",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 13 · EL SECRETO DEL ÉXITO",
        "characterRange": [
          606184,
          606807
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-19",
    "from": "idea-f84-qa-suma-cero",
    "to": "idea-2843",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 16 · EL CREDO CAPITALISTA",
        "characterRange": [
          756601,
          757229
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-20",
    "from": "idea-f84-qa-consumismo",
    "to": "idea-2851",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 17 · LAS RUEDAS DE LA INDUSTRIA",
        "characterRange": [
          849257,
          849877
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-21",
    "from": "idea-f84-qa-comunidades-imaginadas",
    "to": "idea-2855",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 18 · UNA REVOLUCIÓN PERMANENTE",
        "characterRange": [
          884580,
          885212
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-22",
    "from": "idea-f84-qa-expectativas-bienestar",
    "to": "idea-2858",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 19 · Y VIVIERON FELICES POR SIEMPRE JAMÁS",
        "characterRange": [
          934406,
          935039
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-23",
    "from": "idea-f84-qa-gen-egoista",
    "to": "idea-2862",
    "kind": "cuestiona",
    "note": "Delimita los supuestos o alcance de las formulaciones; no demuestra una incompatibilidad universal.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 19 · Y VIVIERON FELICES POR SIEMPRE JAMÁS",
        "characterRange": [
          962003,
          962635
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-24",
    "from": "idea-f84-qa-diseno-biologico",
    "to": "idea-2864",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 20 · EL FINAL DE HOMO SAPIENS",
        "characterRange": [
          971071,
          971699
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-25",
    "from": "idea-f84-qa-realidad-imaginada",
    "to": "idea-2771",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 2 · EL ÁRBOL DEL SABER",
        "characterRange": [
          68458,
          69086
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-26",
    "from": "idea-f84-qa-intersubjetividad",
    "to": "idea-f84-qa-orden-imaginado",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 6 · CONSTRUYENDO PIRÁMIDES",
        "characterRange": [
          262790,
          263414
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-27",
    "from": "idea-f84-qa-convertibilidad-universal",
    "to": "idea-2816",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 10 · EL OLOR DEL DINERO",
        "characterRange": [
          476305,
          476940
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-28",
    "from": "idea-f84-qa-confianza-universal",
    "to": "idea-2814",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 10 · EL OLOR DEL DINERO",
        "characterRange": [
          476460,
          477089
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-29",
    "from": "idea-f84-qa-mandato-cielo",
    "to": "idea-2818",
    "kind": "ejemplifica",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 11 · VISIONES IMPERIALES",
        "characterRange": [
          500656,
          501283
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-30",
    "from": "idea-f84-qa-animismo",
    "to": "idea-2822",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
        "characterRange": [
          535449,
          536067
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-31",
    "from": "idea-f84-qa-politeismo",
    "to": "idea-2821",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
        "characterRange": [
          537828,
          538448
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-32",
    "from": "idea-f84-qa-monoteismo",
    "to": "idea-2823",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
        "characterRange": [
          552904,
          553524
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-33",
    "from": "idea-f84-qa-dualismo",
    "to": "idea-2823",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 12 · LA LEY DE LA RELIGIÓN",
        "characterRange": [
          553170,
          553788
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-34",
    "from": "idea-f84-qa-caos-nivel-uno",
    "to": "idea-f84-qa-caos-nivel-dos",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 13 · EL SECRETO DEL ÉXITO",
        "characterRange": [
          598910,
          599537
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-35",
    "from": "idea-f84-qa-proyecto-gilgamesh",
    "to": "idea-2835",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 14 · EL DESCUBRIMIENTO DE LA IGNORANCIA",
        "characterRange": [
          667055,
          667683
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-36",
    "from": "idea-f84-qa-felicidad-bioquimica",
    "to": "idea-f84-qa-expectativas-bienestar",
    "kind": "cuestiona",
    "note": "Delimita el alcance de las formulaciones; no demuestra una incompatibilidad universal.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 19 · Y VIVIERON FELICES POR SIEMPRE JAMÁS",
        "characterRange": [
          947626,
          948246
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-37",
    "from": "idea-f84-qa-ingenieria-biologica",
    "to": "idea-f84-qa-diseno-biologico",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 20 · EL FINAL DE HOMO SAPIENS",
        "characterRange": [
          977066,
          977696
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-38",
    "from": "idea-f84-qa-ingenieria-ciborgs",
    "to": "idea-2865",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 20 · EL FINAL DE HOMO SAPIENS",
        "characterRange": [
          976885,
          977516
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-39",
    "from": "idea-f84-qa-vida-inorganica",
    "to": "idea-2867",
    "kind": "precisa",
    "note": "Explicita un término o mecanismo del argumento. La conexión es conceptual y no una prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 20 · EL FINAL DE HOMO SAPIENS",
        "characterRange": [
          977017,
          977642
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el texto canónico. La atribución del concepto o tesis no equivale a verificación factual.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-40",
    "from": "idea-f84-qa-concepto-especie",
    "to": "idea-2759",
    "kind": "precisa",
    "note": "Conecta un mecanismo o distinción explícita con el argumento relacionado. La conexión conceptual no constituye prueba causal.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          2817,
          3633
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-41",
    "from": "idea-f84-qa-aislamiento-reproductivo",
    "to": "idea-2764",
    "kind": "precisa",
    "note": "Conecta un mecanismo o distinción explícita con el argumento relacionado. La conexión conceptual no constituye prueba causal.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          32228,
          33050
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-42",
    "from": "idea-f84-qa-parentesco-simios",
    "to": "idea-2759",
    "kind": "precisa",
    "note": "Conecta un mecanismo o distinción explícita con el argumento relacionado. La conexión conceptual no constituye prueba causal.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          5115,
          5919
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-43",
    "from": "idea-f84-qa-nanismo-insular",
    "to": "idea-2759",
    "kind": "ejemplifica",
    "note": "Conecta un mecanismo o distinción explícita con el argumento relacionado. La conexión conceptual no constituye prueba causal.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          8259,
          9075
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-44",
    "from": "idea-f84-qa-bipedismo",
    "to": "idea-2762",
    "kind": "precisa",
    "note": "Conecta un mecanismo o distinción explícita con el argumento relacionado. La conexión conceptual no constituye prueba causal.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          14460,
          15273
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-45",
    "from": "idea-f84-qa-dilema-obstetrico",
    "to": "idea-2761",
    "kind": "cuestiona",
    "note": "Delimita el alcance de la hipótesis previa y presenta una explicación alternativa, no una refutación de toda la relación.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          15794,
          16610
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-46",
    "from": "idea-f84-qa-plasticidad-desarrollo",
    "to": "idea-2761",
    "kind": "precisa",
    "note": "Conecta un mecanismo o distinción explícita con el argumento relacionado. La conexión conceptual no constituye prueba causal.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          17311,
          18125
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-47",
    "from": "idea-f84-qa-carroñeo-medula",
    "to": "idea-2762",
    "kind": "ejemplifica",
    "note": "Conecta un mecanismo o distinción explícita con el argumento relacionado. La conexión conceptual no constituye prueba causal.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          18767,
          19593
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-48",
    "from": "idea-f84-qa-ascenso-trofico",
    "to": "idea-2788",
    "kind": "precisa",
    "note": "Conecta un mecanismo o distinción explícita con el argumento relacionado. La conexión conceptual no constituye prueba causal.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          20142,
          20975
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-49",
    "from": "idea-f84-qa-tecnologia-capacidad",
    "to": "idea-2763",
    "kind": "precisa",
    "note": "Conecta un mecanismo o distinción explícita con el argumento relacionado. La conexión conceptual no constituye prueba causal.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          24718,
          25535
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-50",
    "from": "idea-f84-qa-excepcionalismo-humano",
    "to": "idea-f84-qa-parentesco-simios",
    "kind": "precisa",
    "note": "Conecta un mecanismo o distinción explícita con el argumento relacionado. La conexión conceptual no constituye prueba causal.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 1 · Un animal sin importancia",
        "characterRange": [
          36517,
          37336
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-13",
        "role": "atribucion_textual",
        "description": "Relectura secuencial del capítulo 1 y localización del pasaje. La atribución a Harari se diferencia de los contrastes externos.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-51",
    "from": "idea-f84-qa-composicionalidad-lenguaje",
    "to": "idea-2766",
    "kind": "precisa",
    "note": "Es una propiedad lingüística concreta, no una prueba de una mutación cerebral única.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 2 · El árbol del saber",
        "characterRange": [
          44599,
          44690
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el capítulo 2; contraste y formulación editorial diferenciados del texto.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-52",
    "from": "idea-f84-qa-alarmas-animales",
    "to": "idea-f84-qa-composicionalidad-lenguaje",
    "kind": "precisa",
    "note": "Distingue la clasificación semántica de amenazas de la productividad combinatoria del lenguaje.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 2 · El árbol del saber",
        "characterRange": [
          43523,
          43597
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el capítulo 2; contraste y formulación editorial diferenciados del texto.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-53",
    "from": "idea-f84-qa-responsabilidad-limitada",
    "to": "idea-2770",
    "kind": "precisa",
    "note": "Separa continuidad e identidad jurídica del alcance de la responsabilidad patrimonial.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 2 · El árbol del saber",
        "characterRange": [
          61790,
          61828
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el capítulo 2; contraste y formulación editorial diferenciados del texto.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-54",
    "from": "idea-f84-qa-coaliciones-jerarquia",
    "to": "idea-2767",
    "kind": "precisa",
    "note": "Introduce una estructura de alianzas distinta del mecanismo de reputación y selección de colaboradores.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 2 · El árbol del saber",
        "characterRange": [
          52577,
          52614
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el capítulo 2; contraste y formulación editorial diferenciados del texto.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-55",
    "from": "idea-f84-qa-neandertal-limite-arqueologico",
    "to": "idea-2766",
    "kind": "cuestiona",
    "note": "La evidencia material anterior obliga a matizar una separación cognitiva absoluta y repentina.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 2 · El árbol del saber",
        "characterRange": [
          75947,
          75995
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el capítulo 2; contraste y formulación editorial diferenciados del texto.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-56",
    "from": "idea-f84-qa-cambio-institucional-sin-mutacion",
    "to": "idea-2772",
    "kind": "precisa",
    "note": "El ejemplo histórico delimita una manifestación concreta del cambio cultural dentro de restricciones biológicas.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 2 · El árbol del saber",
        "characterRange": [
          75216,
          75260
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado en el capítulo 2; contraste y formulación editorial diferenciados del texto.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-57",
    "from": "idea-f84-qa-hipotesis-comuna-antigua",
    "to": "idea-2775",
    "kind": "precisa",
    "note": "Distinción conceptual que precisa el mecanismo o los límites de la idea relacionada.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 3 · Un día en la vida de Adán y Eva",
        "characterRange": [
          91554,
          91587
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado y formulación editorial diferenciada de una comprobación empírica.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-58",
    "from": "idea-f84-qa-hipotesis-monogamia-eterna",
    "to": "idea-f84-qa-hipotesis-comuna-antigua",
    "kind": "cuestiona",
    "note": "Tesis alternativas cuya validez debe evaluarse sin convertirlas en dicotomía exhaustiva.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 3 · Un día en la vida de Adán y Eva",
        "characterRange": [
          93329,
          93347
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado y formulación editorial diferenciada de una comprobación empírica.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-59",
    "from": "idea-f84-qa-sedentarismo-preagricola",
    "to": "idea-f84-qa-trampa-lujo",
    "kind": "precisa",
    "note": "Distinción conceptual que precisa el mecanismo o los límites de la idea relacionada.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 3 · Un día en la vida de Adán y Eva",
        "characterRange": [
          106979,
          107025
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado y formulación editorial diferenciada de una comprobación empírica.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-60",
    "from": "idea-f84-qa-diversificacion-dieta-resiliencia",
    "to": "idea-2780",
    "kind": "precisa",
    "note": "Distinción conceptual que precisa el mecanismo o los límites de la idea relacionada.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 3 · Un día en la vida de Adán y Eva",
        "characterRange": [
          116556,
          116597
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado y formulación editorial diferenciada de una comprobación empírica.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-61",
    "from": "idea-f84-qa-coevolucion-perro-humano",
    "to": "idea-2778",
    "kind": "precisa",
    "note": "Distinción conceptual que precisa el mecanismo o los límites de la idea relacionada.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 3 · Un día en la vida de Adán y Eva",
        "characterRange": [
          102805,
          102839
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado y formulación editorial diferenciada de una comprobación empírica.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-62",
    "from": "idea-f84-qa-teismo",
    "to": "idea-f84-qa-animismo",
    "kind": "precisa",
    "note": "Distinción conceptual que precisa el mecanismo o los límites de la idea relacionada.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 3 · Un día en la vida de Adán y Eva",
        "characterRange": [
          126050,
          126059
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado y formulación editorial diferenciada de una comprobación empírica.",
        "verifiedFromCanonical": true,
        "speaker": "Yuval Noah Harari"
      }
    ]
  },
  {
    "id": "r-f84-qa-63",
    "from": "idea-f84-qa-sesgo-trauma-mortalidad",
    "to": "idea-2784",
    "kind": "precisa",
    "note": "Distinción conceptual que precisa el mecanismo o los límites de la idea relacionada.",
    "evidence": [
      {
        "sourceId": "libro-sapiens",
        "anchor": "Capítulo 3 · Un día en la vida de Adán y Eva",
        "characterRange": [
          135121,
          135151
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
        "readAt": "2026-12-14",
        "role": "atribucion_textual",
        "description": "Pasaje localizado y formulación editorial diferenciada de una comprobación empírica.",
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
 // F84, capítulo 2: contraste independiente de nodos base; no duplica identidades.
 const chapter2Contrasts=[
  {
    "id": "idea-2766",
    "note": "McBrearty y Brooks (2000) proponen una aparición gradual y geográficamente heterogénea de la conducta moderna; esto cuestiona una revolución súbita, sin identificar ni excluir por sí solo mutaciones específicas.",
    "refs": [
      {
        "label": "McBrearty y Brooks (2000), Journal of Human Evolution",
        "url": "https://doi.org/10.1006/jhev.2000.0435"
      },
      {
        "label": "Jaubert et al. (2016), construcciones neandertales de Bruniquel, Nature",
        "url": "https://doi.org/10.1038/nature18291"
      }
    ]
  },
  {
    "id": "idea-2768",
    "note": "Dunbar (1992) desarrolló una relación comparativa entre neocórtex y tamaño grupal. Lindenfors et al. (2021) obtienen estimaciones muy sensibles al método y amplios intervalos de incertidumbre; 150 no debe presentarse como techo cognitivo universal.",
    "refs": [
      {
        "label": "Dunbar (1992), Journal of Human Evolution",
        "url": "https://doi.org/10.1016/0047-2484(92)90081-J"
      },
      {
        "label": "Lindenfors, Wartel y Lind (2021), Biology Letters",
        "url": "https://doi.org/10.1098/rsbl.2021.0158"
      }
    ]
  },
  {
    "id": "idea-2772",
    "note": "Whiten et al. (1999) identificaron 39 patrones conductuales habituales en unas comunidades de chimpancés y ausentes en otras sin explicación ecológica identificada. La variación cultural no es exclusiva de sapiens; ello no implica equivalencia de escala o complejidad institucional.",
    "refs": [
      {
        "label": "Whiten et al. (1999), Cultures in chimpanzees, Nature",
        "url": "https://doi.org/10.1038/21415"
      }
    ]
  }
];
 for(const patch of chapter2Contrasts){const n=graph.nodes.find(x=>x.id===patch.id);if(!n)throw Error('F84: idea base ausente '+patch.id);if(!n.statement.includes(patch.note))n.statement+=' '+patch.note;const refs=n.documentaryReferences||[];n.documentaryReferences=[...refs,...patch.refs.filter(r=>!refs.some(x=>x.url===r.url))];}


 // F84: contrastes de la tercera lectura secuencial.
 const chapter3Contrasts=[
  {
    "id": "idea-2780",
    "note": "Dyble et al. (2019), estudio de asignación de tiempo entre campamentos agta, encontró menor ocio asociado a mayor participación en trabajos no recolectores, especialmente en mujeres. La asociación contemporánea no establece una diferencia universal para todas las transiciones neolíticas.",
    "refs": [
      {
        "label": "Dyble et al. (2019) · Nature Human Behaviour",
        "url": "https://www.nature.com/articles/s41562-019-0614-6"
      }
    ]
  },
  {
    "id": "idea-2781",
    "note": "La revisión de Gurven (2024) estima esperanza de vida al nacer de aproximadamente 30 años en las poblaciones recolectoras estudiadas, pero una duración modal de vida adulta cercana a siete décadas. Son dos estadísticos distintos, obtenidos de poblaciones contemporáneas, no medidas directas de todo el Paleolítico.",
    "refs": [
      {
        "label": "Gurven (2024) · Cambridge University Press",
        "url": "https://www.cambridge.org/core/books/biodemography-of-ageing-and-longevity/lifespan-and-mortality-in-huntergatherer-and-other-subsistence-populations/26D89CBBA8A66838EBC6A041246FFC24"
      }
    ]
  },
  {
    "id": "idea-2783",
    "note": "El estudio de genomas de Sungir (Sikora et al., 2017) indica parentesco limitado entre los individuos analizados. No permite identificar de manera inequívoca herencia de rango, sacrificio ni motivo de sus ajuares.",
    "refs": [
      {
        "label": "Sikora et al. (2017) · Science",
        "url": "https://pubmed.ncbi.nlm.nih.gov/28982795/"
      }
    ]
  },
  {
    "id": "idea-2784",
    "note": "El reanálisis de Jebel Sahaba (Crevecoeur et al., 2021) distingue lesiones curadas y no curadas y favorece episodios reiterados de violencia frente a un único episodio. No extrapola una tasa universal a todas las sociedades preagrícolas.",
    "refs": [
      {
        "label": "Crevecoeur et al. (2021) · Scientific Reports",
        "url": "https://www.nature.com/articles/s41598-021-89386-y"
      }
    ]
  },
  {
    "id": "idea-2778",
    "note": "El perro de Bonn-Oberkassel, revisado por Janssens et al. (2018), vivió hace unos 14.223 años y presenta indicios compatibles con cuidados humanos. No establece el comienzo ni lugar de la domesticación.",
    "refs": [
      {
        "label": "Janssens et al. (2018) · Journal of Archaeological Science",
        "url": "https://doi.org/10.1016/j.jas.2018.01.004"
      }
    ]
  }
];
 for(const patch of chapter3Contrasts){const n=graph.nodes.find(x=>x.id===patch.id);if(!n)throw Error('F84: idea base ausente '+patch.id);if(!n.statement.includes(patch.note))n.statement+=' '+patch.note;const refs=n.documentaryReferences||[];n.documentaryReferences=[...refs,...patch.refs.filter(r=>!refs.some(x=>x.url===r.url))];}

 // F84: capítulo 4, contrastes parciales; no acredita cierre editorial.
 const chapter4Contrasts=[
  {
    "id": "idea-2785",
    "note": "La evidencia de Madjedbebe, datada por Clarkson et al. (2017) en unos 65.000 años, y la revisión radiocarbónica de Polinesia oriental de Wilmshurst et al. (2011) muestran que las cronologías de poblamiento deben evaluarse región por región. Las travesías inferidas no determinan por sí solas embarcaciones ni tecnología concreta.",
    "refs": [
      {
        "label": "Clarkson et al. (2017) · Nature",
        "url": "https://www.nature.com/articles/nature22968"
      },
      {
        "label": "Wilmshurst et al. (2011) · PNAS",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3033267/"
      }
    ]
  },
  {
    "id": "idea-2786",
    "note": "Los análisis de Australia occidental (2017) y oriental (2020) atribuyen distinto peso a presión humana y deterioro ambiental. El genoma de los mamuts de Wrangel (2024) tampoco resuelve la causa terminal de la extinción. No es válido generalizar una causalidad única a todas las regiones.",
    "refs": [
      {
        "label": "Van der Kaars et al. (2017) · Nature Communications",
        "url": "https://www.nature.com/articles/ncomms14142"
      },
      {
        "label": "Hocknull et al. (2020) · Nature Communications",
        "url": "https://www.nature.com/articles/s41467-020-15785-w"
      },
      {
        "label": "Dehasque et al. (2024) · Cell",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38942016/"
      }
    ]
  }
];
 for(const patch of chapter4Contrasts){const n=graph.nodes.find(x=>x.id===patch.id);if(!n)throw Error('F84: idea base ausente '+patch.id);if(!n.statement.includes(patch.note))n.statement+=' '+patch.note;const refs=n.documentaryReferences||[];n.documentaryReferences=[...refs,...patch.refs.filter(r=>!refs.some(x=>x.url===r.url))];}
})();
