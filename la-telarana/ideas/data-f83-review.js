/* F83: revisión conceptual de ficción, independiente del grafo de entidades. */
(function(){
"use strict";
const graph=window.IDEALAB_IDEAS_GRAPH;
if(!graph||!Array.isArray(graph.nodes)||!Array.isArray(graph.edges))throw Error("F83: grafo base no disponible");
const nodes=[
  {
    "id": "idea-f83-merito-antiguedad",
    "title": "Mérito demostrado frente a antigüedad",
    "statement": "Morrel contrapone la experiencia de Leclère a la competencia observable del joven Dantès; la edad por sí sola no acredita capacidad. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 1 · Marsella. La llegada",
      "exactQuote": false
    },
    "inquiry": "¿Qué indicadores de competencia deberían pesar más que la antigüedad y cuándo es relevante la experiencia?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          6900,
          9080
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Morrel contrapone la experiencia de Leclère a la competencia observable del joven Dantès; la edad por sí sola no acredita capacidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-rivalidad-estatus",
    "title": "Rivalidad profesional ante una promoción ajena",
    "statement": "Danglars ve amenazada su posición por el ascenso de Dantès y critica su mando. No toda crítica profesional obedece a envidia. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 1 · Marsella. La llegada",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo una rivalidad de estatus produce descrédito y cómo distinguirlo de objeciones justificadas?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          6400,
          9200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars ve amenazada su posición por el ascenso de Dantès y critica su mando. No toda crítica profesional obedece a envidia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-trato-jerarquico",
    "title": "Trato desigual según la posición jerárquica",
    "statement": "El narrador presenta a Danglars como sumiso ante superiores y áspero con inferiores, en contraste con la estima de Dantès. Caracterización literaria, no diagnóstico. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 1 · Marsella. La llegada",
      "exactQuote": false
    },
    "inquiry": "¿Qué relación tiene el trato a subordinados con la legitimidad y la confianza del equipo?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          6300,
          6760
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador presenta a Danglars como sumiso ante superiores y áspero con inferiores, en contraste con la estima de Dantès. Caracterización literaria, no diagnóstico.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-interes-empatia",
    "title": "Tensión entre interés económico y empatía",
    "statement": "Morrel pregunta por la carga antes de comprender la muerte del capitán y se tranquiliza al saber que está intacta. La escena permite explorar prioridades en conflicto. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 1 · Marsella. La llegada",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir responsabilidad económica de menosprecio por pérdidas humanas?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          3070,
          5200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Morrel pregunta por la carga antes de comprender la muerte del capitán y se tranquiliza al saber que está intacta. La escena permite explorar prioridades en conflicto.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-deber-riesgo",
    "title": "Obediencia al deber y exposición política involuntaria",
    "statement": "Dantès presenta la escala en Elba como cumplimiento de órdenes; Morrel advierte que el contacto con Bertrand y Napoleón puede comprometerlo. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 1 · Marsella. La llegada",
      "exactQuote": false
    },
    "inquiry": "¿Qué circunstancias justifican evaluar los riesgos de una orden antes de ejecutarla?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          9250,
          11750
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès presenta la escala en Elba como cumplimiento de órdenes; Morrel advierte que el contacto con Bertrand y Napoleón puede comprometerlo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-atribucion-intencion",
    "title": "Una misma conducta admite atribuciones de intención contrapuestas",
    "statement": "Danglars presenta la escala como capricho y Dantès como cumplimiento de una orden. Observar una conducta no basta para conocer su motivo. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 1 · Marsella. La llegada",
      "exactQuote": false
    },
    "inquiry": "¿Qué documentos o testimonios permitirían discriminar entre explicaciones alternativas?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          7300,
          9600
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars presenta la escala como capricho y Dantès como cumplimiento de una orden. Observar una conducta no basta para conocer su motivo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-informacion-selectiva",
    "title": "Uso estratégico de información incompleta",
    "statement": "Danglars pregunta por una carta, declara haber observado una entrega y solicita que Morrel no informe a Dantès. No queda demostrada su intención última. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Información e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 1 · Marsella. La llegada",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo la asimetría informativa facilita una acusación o una interpretación interesada?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          11900,
          13100
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars pregunta por una carta, declara haber observado una entrega y solicita que Morrel no informe a Dantès. No queda demostrada su intención última.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-deber-familia",
    "title": "La lealtad familiar condiciona las decisiones individuales",
    "statement": "Dantès antepone la visita a su padre y su prometida a una invitación social del naviero; explica su ahorro por la pobreza de su padre. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 1 · Marsella. La llegada",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se ponderan responsabilidades familiares y oportunidades profesionales o sociales?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          13200,
          15350
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès antepone la visita a su padre y su prometida a una invitación social del naviero; explica su ahorro por la pobreza de su padre.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-orgullo-ayuda",
    "title": "El orgullo puede impedir solicitar ayuda",
    "statement": "Dantès caracteriza a su padre como alguien que preferiría pasar necesidad antes que pedir auxilio. Su situación material aún no se confirma. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 1 · Marsella. La llegada",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo el orgullo o el temor a perder autonomía obstaculizan la búsqueda de ayuda?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          13750,
          14130
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès caracteriza a su padre como alguien que preferiría pasar necesidad antes que pedir auxilio. Su situación material aún no se confirma.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-compromiso",
    "title": "El significado moral de una relación afectiva",
    "statement": "Dantès corrige la descripción de Mercédès como amante y distingue su compromiso de esa caracterización. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 1 · Marsella. La llegada",
      "exactQuote": false
    },
    "inquiry": "¿Cómo afectan normas sociales y compromisos explícitos al significado de una relación?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          14200,
          14900
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès corrige la descripción de Mercédès como amante y distingue su compromiso de esa caracterización.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-control-decision",
    "title": "Separación entre apoyo personal y capacidad formal de decisión",
    "statement": "Morrel apoya a Dantès, pero el nombramiento requiere también el voto de su socio. Distinción entre autoridad individual, procedimiento y decisión compartida. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 1 · Marsella. La llegada",
      "exactQuote": false
    },
    "inquiry": "¿Cómo modifica el consentimiento de varios decisores la probabilidad y legitimidad de una promoción?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          15800,
          16800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Morrel apoya a Dantès, pero el nombramiento requiere también el voto de su socio. Distinción entre autoridad individual, procedimiento y decisión compartida.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-enemistad-profesional",
    "title": "Distinguir enemistad personal de desempeño profesional",
    "statement": "Dantès reconoce el conflicto con Danglars sin reprocharle su desempeño comercial; promete respetar a quienes gozan de la confianza de los propietarios. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 1 · Marsella. La llegada",
      "exactQuote": false
    },
    "inquiry": "¿Cómo evaluar imparcialmente el trabajo de una persona con la que existe un conflicto personal?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          16900,
          17720
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès reconoce el conflicto con Danglars sin reprocharle su desempeño comercial; promete respetar a quienes gozan de la confianza de los propietarios.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  }
];
const edges=[
  {
    "id": "r-f83-001",
    "from": "idea-f83-merito-antiguedad",
    "to": "idea-f83-rivalidad-estatus",
    "kind": "relaciona",
    "note": "La promoción basada en competencia da contexto al conflicto de estatus.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          6900,
          9080
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Morrel contrapone la experiencia de Leclère a la competencia observable del joven Dantès; la edad por sí sola no acredita capacidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          6400,
          9200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars ve amenazada su posición por el ascenso de Dantès y critica su mando. No toda crítica profesional obedece a envidia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-002",
    "from": "idea-f83-rivalidad-estatus",
    "to": "idea-f83-trato-jerarquico",
    "kind": "relaciona",
    "note": "El contraste de trato y la pugna por reconocimiento caracterizan a los dos oficiales.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          6400,
          9200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars ve amenazada su posición por el ascenso de Dantès y critica su mando. No toda crítica profesional obedece a envidia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          6300,
          6760
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador presenta a Danglars como sumiso ante superiores y áspero con inferiores, en contraste con la estima de Dantès. Caracterización literaria, no diagnóstico.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-003",
    "from": "idea-f83-rivalidad-estatus",
    "to": "idea-f83-atribucion-intencion",
    "kind": "relaciona",
    "note": "La rivalidad es una explicación literaria posible de la lectura adversa de la escala, no prueba causal.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          6400,
          9200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars ve amenazada su posición por el ascenso de Dantès y critica su mando. No toda crítica profesional obedece a envidia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          7300,
          9600
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars presenta la escala como capricho y Dantès como cumplimiento de una orden. Observar una conducta no basta para conocer su motivo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-004",
    "from": "idea-f83-atribucion-intencion",
    "to": "idea-f83-informacion-selectiva",
    "kind": "relaciona",
    "note": "La selección de información puede cambiar la interpretación de una misma conducta.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          7300,
          9600
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars presenta la escala como capricho y Dantès como cumplimiento de una orden. Observar una conducta no basta para conocer su motivo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          11900,
          13100
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars pregunta por una carta, declara haber observado una entrega y solicita que Morrel no informe a Dantès. No queda demostrada su intención última.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-005",
    "from": "idea-f83-deber-riesgo",
    "to": "idea-f83-atribucion-intencion",
    "kind": "relaciona",
    "note": "Cumplir una orden puede recibir interpretaciones políticas o personales divergentes.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          9250,
          11750
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès presenta la escala en Elba como cumplimiento de órdenes; Morrel advierte que el contacto con Bertrand y Napoleón puede comprometerlo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          7300,
          9600
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars presenta la escala como capricho y Dantès como cumplimiento de una orden. Observar una conducta no basta para conocer su motivo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-006",
    "from": "idea-f83-deber-familia",
    "to": "idea-f83-orgullo-ayuda",
    "kind": "relaciona",
    "note": "El cuidado familiar se relaciona con la posible dificultad del padre para pedir ayuda.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          13200,
          15350
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès antepone la visita a su padre y su prometida a una invitación social del naviero; explica su ahorro por la pobreza de su padre.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          13750,
          14130
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès caracteriza a su padre como alguien que preferiría pasar necesidad antes que pedir auxilio. Su situación material aún no se confirma.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-007",
    "from": "idea-f83-deber-familia",
    "to": "idea-f83-compromiso",
    "kind": "relaciona",
    "note": "Ambas escenas muestran la importancia de compromisos personales.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          13200,
          15350
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès antepone la visita a su padre y su prometida a una invitación social del naviero; explica su ahorro por la pobreza de su padre.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          14200,
          14900
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès corrige la descripción de Mercédès como amante y distingue su compromiso de esa caracterización.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-008",
    "from": "idea-f83-merito-antiguedad",
    "to": "idea-f83-control-decision",
    "kind": "matiza",
    "note": "La competencia no basta cuando el procedimiento exige más de un voto.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          6900,
          9080
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Morrel contrapone la experiencia de Leclère a la competencia observable del joven Dantès; la edad por sí sola no acredita capacidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          15800,
          16800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Morrel apoya a Dantès, pero el nombramiento requiere también el voto de su socio. Distinción entre autoridad individual, procedimiento y decisión compartida.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-009",
    "from": "idea-f83-rivalidad-estatus",
    "to": "idea-f83-enemistad-profesional",
    "kind": "matiza",
    "note": "Dantès distingue la hostilidad interpersonal de la evaluación del trabajo.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          6400,
          9200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars ve amenazada su posición por el ascenso de Dantès y critica su mando. No toda crítica profesional obedece a envidia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          16900,
          17720
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès reconoce el conflicto con Danglars sin reprocharle su desempeño comercial; promete respetar a quienes gozan de la confianza de los propietarios.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-010",
    "from": "idea-f83-interes-empatia",
    "to": "idea-f83-deber-familia",
    "kind": "relaciona",
    "note": "El relato contrapone responsabilidades comerciales y afectivas.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          3070,
          5200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Morrel pregunta por la carga antes de comprender la muerte del capitán y se tranquiliza al saber que está intacta. La escena permite explorar prioridades en conflicto.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          13200,
          15350
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès antepone la visita a su padre y su prometida a una invitación social del naviero; explica su ahorro por la pobreza de su padre.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-011",
    "from": "idea-f83-control-decision",
    "to": "idea-f83-enemistad-profesional",
    "kind": "relaciona",
    "note": "El respeto a la confianza de los propietarios aparece en una estructura de autoridad compartida.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          15800,
          16800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Morrel apoya a Dantès, pero el nombramiento requiere también el voto de su socio. Distinción entre autoridad individual, procedimiento y decisión compartida.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          16900,
          17720
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès reconoce el conflicto con Danglars sin reprocharle su desempeño comercial; promete respetar a quienes gozan de la confianza de los propietarios.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-012",
    "from": "idea-f83-deber-riesgo",
    "to": "idea-0225",
    "kind": "ejemplifica",
    "note": "Ejemplo de ficción para explorar obediencia jerárquica frente a juicio profesional; no prueba empírica.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          9250,
          11750
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès presenta la escala en Elba como cumplimiento de órdenes; Morrel advierte que el contacto con Bertrand y Napoleón puede comprometerlo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-013",
    "from": "idea-f83-rivalidad-estatus",
    "to": "idea-0153",
    "kind": "ejemplifica",
    "note": "La hostilidad ilustra el problema del rencor y la distorsión testimonial, sin corroborarlo en el mundo real.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          6400,
          9200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars ve amenazada su posición por el ascenso de Dantès y critica su mando. No toda crítica profesional obedece a envidia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-014",
    "from": "idea-f83-atribucion-intencion",
    "to": "idea-0114",
    "kind": "relaciona",
    "note": "La divergencia entre explicaciones muestra por qué la intención no puede inferirse automáticamente de la conducta.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          7300,
          9600
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars presenta la escala como capricho y Dantès como cumplimiento de una orden. Observar una conducta no basta para conocer su motivo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-015",
    "from": "idea-f83-interes-empatia",
    "to": "idea-2750",
    "kind": "relaciona",
    "note": "La llegada del barco y la revelación de la pérdida enmarcan las prioridades de Morrel.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 1 · Marsella. La llegada",
        "characterRange": [
          3070,
          5200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Morrel pregunta por la carga antes de comprender la muerte del capitán y se tranquiliza al saber que está intacta. La escena permite explorar prioridades en conflicto.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  }
];
const ids=new Set(graph.nodes.map(n=>n.id));
if(nodes.some(n=>ids.has(n.id)))throw Error("F83: ID duplicado");
for(const n of nodes)ids.add(n.id);
if(edges.some(e=>!ids.has(e.from)||!ids.has(e.to)))throw Error("F83: extremo inexistente");
const progress=graph.sourceProgress["libro-conde-montecristo"];
if(!progress||progress.sha256!=="68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731"||progress.batches.at(-1).end!==3400)throw Error("F83: cobertura anterior no reconciliada");
graph.nodes.push(...nodes);graph.edges.push(...edges);
progress.batches.push({
  "start": 3400,
  "end": 19056,
  "sha256": "7921c1fa397211b589a9e0a5eed59001336b351c439226b7a3111221cab1281e",
  "readAt": "2026-12-14",
  "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y de ambos lotes comprobados; índices UTF-16, sin minutaje.",
  "findings": "Capítulo 1 completo. Interpretaciones literarias de mérito, rivalidad, jerarquía, deber, riesgo, información, familia, afectos y separación entre juicio personal y desempeño; no constituyen prueba empírica."
});progress.lastRead="2026-12-14";
})();
