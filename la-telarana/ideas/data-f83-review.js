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

/* F83 capítulo 2: ampliación de ideas existentes y nuevas interpretaciones de ficción. */
(function(){
"use strict";
const graph=window.IDEALAB_IDEAS_GRAPH;
const progress=graph.sourceProgress["libro-conde-montecristo"];
if(!progress||progress.sha256!=="68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731"||progress.batches.at(-1).end!==19056)throw Error("F83: capítulo 2 sin cursor reconciliado");
const nodes=[
  {
    "id": "idea-f83-ambivalencia-beneficio",
    "title": "Ambivalencia moral ante el beneficio derivado de una desgracia",
    "statement": "Edmond no deseó la muerte de Leclère, pero admite alegrarse por la posibilidad de ascender. La escena distingue intención previa, beneficio sobrevenido y evaluación moral. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 2 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿Qué responsabilidad moral tiene quien obtiene un beneficio no buscado a partir del infortunio ajeno?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          20870,
          21420
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond no deseó la muerte de Leclère, pero admite alegrarse por la posibilidad de ascender. La escena distingue intención previa, beneficio sobrevenido y evaluación moral.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-deuda-terceros",
    "title": "Las obligaciones financieras pueden trasladar costes a terceros",
    "statement": "El padre emplea 140 de los 200 francos destinados a su sustento en pagar una deuda del hijo; le quedan 60 para tres meses. La obligación de uno repercute sobre otro. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 2 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo los arreglos financieros familiares trasladan riesgos a quienes tienen menos capacidad de absorberlos?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          22360,
          23020
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El padre emplea 140 de los 200 francos destinados a su sustento en pagar una deuda del hijo; le quedan 60 para tres meses. La obligación de uno repercute sobre otro.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-reputacion-presion",
    "title": "La amenaza reputacional puede utilizarse como instrumento de presión",
    "statement": "Según el padre, la amenaza de acudir al empleador de Edmond induce el pago, pese a comprometer sus propios medios de subsistencia. El relato ilustra un mecanismo de presión por una reputación vulnerable. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 2 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir el ejercicio legítimo de cobro de una presión indebida basada en el riesgo reputacional?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          22420,
          23020
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Según el padre, la amenaza de acudir al empleador de Edmond induce el pago, pese a comprometer sus propios medios de subsistencia. El relato ilustra un mecanismo de presión por una reputación vulnerable.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-gratitud-deuda",
    "title": "La gratitud no se extingue necesariamente al saldar una deuda",
    "statement": "Dantès distingue la liquidación monetaria del reconocimiento moral hacia quien prestó ayuda. Es la posición ética del personaje, no una obligación jurídica ni una regla universal. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 2 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo la reciprocidad moral subsiste después del cumplimiento contractual y cuándo genera dependencia?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          25200,
          25620
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès distingue la liquidación monetaria del reconocimiento moral hacia quien prestó ayuda. Es la posición ética del personaje, no una obligación jurídica ni una regla universal.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-riqueza-senal",
    "title": "La riqueza visible puede alterar la percepción social",
    "statement": "Caderousse repara en las monedas y el narrador le atribuye codicia; Edmond atribuye el dinero a su padre. La escena presenta la gestión de señales de riqueza, no una inferencia universal sobre el vecino. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 2 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿Qué efectos puede tener la riqueza percibida sobre confianza, comparación social y expectativas de ayuda?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          25950,
          26900
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse repara en las monedas y el narrador le atribuye codicia; Edmond atribuye el dinero a su padre. La escena presenta la gestión de señales de riqueza, no una inferencia universal sobre el vecino.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-adulacion-merito",
    "title": "La adulación estratégica frente a la promoción por mérito",
    "statement": "Caderousse aconseja halagar a quien decide el ascenso. Dantès sostiene que espera acceder al cargo sin recurrir a ello. La escena enfrenta patronazgo, cálculo interpersonal y criterio profesional. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 2 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿En qué estructuras organizativas la adulación funciona como sustituto de la evaluación del mérito?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          27350,
          27980
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse aconseja halagar a quien decide el ascenso. Dantès sostiene que espera acceder al cargo sin recurrir a ello. La escena enfrenta patronazgo, cálculo interpersonal y criterio profesional.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-celos-insinuacion",
    "title": "Las insinuaciones pueden activar inseguridad sin aportar pruebas",
    "statement": "Caderousse introduce supuestos pretendientes y vincula la aceptación amorosa al ascenso. Dantès manifiesta inquietud, pero reafirma su confianza en Mercédès. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 2 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿Cómo influye la información ambigua y socialmente interesada sobre la confianza en una pareja?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          28300,
          29700
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse introduce supuestos pretendientes y vincula la aceptación amorosa al ascenso. Dantès manifiesta inquietud, pero reafirma su confianza en Mercédès.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-amor-estatus",
    "title": "El compromiso afectivo frente a la conveniencia de estatus",
    "statement": "Caderousse vincula la fidelidad al éxito profesional; Dantès cree que Mercédès será fiel con independencia de su cargo. La oposición es un conflicto de perspectivas narrativas. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 2 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿En qué medida el compromiso afectivo es independiente del estatus y de las oportunidades alternativas?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          28750,
          29550
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse vincula la fidelidad al éxito profesional; Dantès cree que Mercédès será fiel con independencia de su cargo. La oposición es un conflicto de perspectivas narrativas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-generosidad-insolencia",
    "title": "Una conducta generosa puede interpretarse como ostentación",
    "statement": "Caderousse presenta como insolencia los ofrecimientos de servicios y dinero de Dantès, aun cuando la escena anterior los describe como ofrecimientos de ayuda. Ilustra la dependencia del juicio respecto de expectativas y rivalidad. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 2 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿Cómo separar el significado atribuido por un observador de la intención y la conducta observables?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          30180,
          30780
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse presenta como insolencia los ofrecimientos de servicios y dinero de Dantès, aun cuando la escena anterior los describe como ofrecimientos de ayuda. Ilustra la dependencia del juicio respecto de expectativas y rivalidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-alianza-hostilidad",
    "title": "La hostilidad compartida puede facilitar alianzas contra terceros",
    "statement": "Danglars busca información de Caderousse y expresa que ambos pueden impedir el ascenso de Edmond. El episodio muestra convergencia de intereses, pero no prueba aún una actuación coordinada posterior. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 2 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿Qué transforma un interés adverso compartido en una alianza efectiva y qué evidencia permite reconocerla?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          29900,
          31350
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars busca información de Caderousse y expresa que ambos pueden impedir el ascenso de Edmond. El episodio muestra convergencia de intereses, pero no prueba aún una actuación coordinada posterior.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-observacion-inferencia",
    "title": "Observar una relación no demuestra la intención atribuida",
    "statement": "Caderousse ha visto a un joven acompañando a Mercédès y supone que la corteja. Su declaración permite separar observación, interpretación y corroboración de una intención. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 2 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencias distinguirían un vínculo familiar de un interés sentimental?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          31350,
          31980
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse ha visto a un joven acompañando a Mercédès y supone que la corteja. Su declaración permite separar observación, interpretación y corroboración de una intención.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  }
];
const edges=[
  {
    "id": "r-f83-c2-001",
    "from": "idea-f83-ambivalencia-beneficio",
    "to": "idea-f83-merito-antiguedad",
    "kind": "relaciona",
    "note": "La expectativa de ascenso suscita un dilema moral distinto del mérito.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          20870,
          21420
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond no deseó la muerte de Leclère, pero admite alegrarse por la posibilidad de ascender. La escena distingue intención previa, beneficio sobrevenido y evaluación moral.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          27350,
          27980
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès rechaza el consejo de lisonjear al naviero para conseguir la capitanía; la escena amplía la oposición entre competencia y estrategias de promoción.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c2-002",
    "from": "idea-f83-deuda-terceros",
    "to": "idea-f83-deber-familia",
    "kind": "ejemplifica",
    "note": "El pago por el padre ilustra el coste familiar de una decisión financiera.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          22360,
          23020
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El padre emplea 140 de los 200 francos destinados a su sustento en pagar una deuda del hijo; le quedan 60 para tres meses. La obligación de uno repercute sobre otro.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          22360,
          24050
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El padre sacrifica parte de su sustento para proteger la reputación profesional del hijo; Edmond entrega sus ahorros al descubrirlo. El cuidado familiar es recíproco.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c2-003",
    "from": "idea-f83-reputacion-presion",
    "to": "idea-f83-deuda-terceros",
    "kind": "relaciona",
    "note": "La amenaza reputacional explica en el relato por qué el padre asume la deuda.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          22420,
          23020
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Según el padre, la amenaza de acudir al empleador de Edmond induce el pago, pese a comprometer sus propios medios de subsistencia. El relato ilustra un mecanismo de presión por una reputación vulnerable.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          22360,
          23020
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El padre emplea 140 de los 200 francos destinados a su sustento en pagar una deuda del hijo; le quedan 60 para tres meses. La obligación de uno repercute sobre otro.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c2-004",
    "from": "idea-f83-reputacion-presion",
    "to": "idea-f83-orgullo-ayuda",
    "kind": "relaciona",
    "note": "La protección de la reputación contribuye a ocultar la necesidad material.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          22420,
          23020
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Según el padre, la amenaza de acudir al empleador de Edmond induce el pago, pese a comprometer sus propios medios de subsistencia. El relato ilustra un mecanismo de presión por una reputación vulnerable.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          23700,
          24050
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El padre pide gastar con moderación para evitar que los vecinos sepan que esperaba dinero de su hijo; la escena amplía la relación entre orgullo, ocultación de necesidad y reputación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c2-005",
    "from": "idea-f83-gratitud-deuda",
    "to": "idea-f83-deuda-terceros",
    "kind": "matiza",
    "note": "La deuda económica y la obligación moral son dimensiones diferentes.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          25200,
          25620
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès distingue la liquidación monetaria del reconocimiento moral hacia quien prestó ayuda. Es la posición ética del personaje, no una obligación jurídica ni una regla universal.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          22360,
          23020
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El padre emplea 140 de los 200 francos destinados a su sustento en pagar una deuda del hijo; le quedan 60 para tres meses. La obligación de uno repercute sobre otro.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c2-006",
    "from": "idea-f83-riqueza-senal",
    "to": "idea-f83-generosidad-insolencia",
    "kind": "relaciona",
    "note": "Los signos visibles de riqueza afectan a la interpretación de un ofrecimiento de ayuda.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          25950,
          26900
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse repara en las monedas y el narrador le atribuye codicia; Edmond atribuye el dinero a su padre. La escena presenta la gestión de señales de riqueza, no una inferencia universal sobre el vecino.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          30180,
          30780
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse presenta como insolencia los ofrecimientos de servicios y dinero de Dantès, aun cuando la escena anterior los describe como ofrecimientos de ayuda. Ilustra la dependencia del juicio respecto de expectativas y rivalidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c2-007",
    "from": "idea-f83-adulacion-merito",
    "to": "idea-f83-merito-antiguedad",
    "kind": "matiza",
    "note": "Añade el problema de la adulación al contraste entre antigüedad y capacidad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          27350,
          27980
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse aconseja halagar a quien decide el ascenso. Dantès sostiene que espera acceder al cargo sin recurrir a ello. La escena enfrenta patronazgo, cálculo interpersonal y criterio profesional.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          27350,
          27980
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès rechaza el consejo de lisonjear al naviero para conseguir la capitanía; la escena amplía la oposición entre competencia y estrategias de promoción.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c2-008",
    "from": "idea-f83-adulacion-merito",
    "to": "idea-f83-control-decision",
    "kind": "relaciona",
    "note": "La dependencia del decisor puede crear incentivos para halagarlo.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          27350,
          27980
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse aconseja halagar a quien decide el ascenso. Dantès sostiene que espera acceder al cargo sin recurrir a ello. La escena enfrenta patronazgo, cálculo interpersonal y criterio profesional.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c2-009",
    "from": "idea-f83-celos-insinuacion",
    "to": "idea-f83-amor-estatus",
    "kind": "relaciona",
    "note": "La insinuación usa el estatus profesional para poner en duda la confianza sentimental.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          28300,
          29700
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse introduce supuestos pretendientes y vincula la aceptación amorosa al ascenso. Dantès manifiesta inquietud, pero reafirma su confianza en Mercédès.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          28750,
          29550
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse vincula la fidelidad al éxito profesional; Dantès cree que Mercédès será fiel con independencia de su cargo. La oposición es un conflicto de perspectivas narrativas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c2-010",
    "from": "idea-f83-celos-insinuacion",
    "to": "idea-f83-observacion-inferencia",
    "kind": "relaciona",
    "note": "La supuesta rivalidad amorosa nace de información insuficiente.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          28300,
          29700
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse introduce supuestos pretendientes y vincula la aceptación amorosa al ascenso. Dantès manifiesta inquietud, pero reafirma su confianza en Mercédès.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          31350,
          31980
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse ha visto a un joven acompañando a Mercédès y supone que la corteja. Su declaración permite separar observación, interpretación y corroboración de una intención.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c2-011",
    "from": "idea-f83-amor-estatus",
    "to": "idea-f83-compromiso",
    "kind": "relaciona",
    "note": "Amplía la distinción entre compromiso afectivo y cálculo de conveniencia.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          28750,
          29550
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse vincula la fidelidad al éxito profesional; Dantès cree que Mercédès será fiel con independencia de su cargo. La oposición es un conflicto de perspectivas narrativas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          28300,
          29700
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès reafirma su confianza en la fidelidad de Mercédès al margen del ascenso; se contrapone a una lectura interesada del vínculo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c2-012",
    "from": "idea-f83-generosidad-insolencia",
    "to": "idea-f83-atribucion-intencion",
    "kind": "ejemplifica",
    "note": "El mismo ofrecimiento recibe sentidos divergentes.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          30180,
          30780
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse presenta como insolencia los ofrecimientos de servicios y dinero de Dantès, aun cuando la escena anterior los describe como ofrecimientos de ayuda. Ilustra la dependencia del juicio respecto de expectativas y rivalidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          30180,
          31980
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse califica de insolencia la ayuda ofrecida y presupone cortejo a partir de la compañía de un primo; se refuerza la distinción entre observación e inferencia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c2-013",
    "from": "idea-f83-alianza-hostilidad",
    "to": "idea-f83-rivalidad-estatus",
    "kind": "relaciona",
    "note": "La rivalidad puede motivar una convergencia contra el ascenso ajeno.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          29900,
          31350
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars busca información de Caderousse y expresa que ambos pueden impedir el ascenso de Edmond. El episodio muestra convergencia de intereses, pero no prueba aún una actuación coordinada posterior.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          29900,
          31000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse interpreta el ascenso de Edmond como una amenaza de superioridad social y Danglars expresa la intención de impedirlo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c2-014",
    "from": "idea-f83-alianza-hostilidad",
    "to": "idea-f83-informacion-selectiva",
    "kind": "relaciona",
    "note": "La búsqueda de información precede a la eventual coordinación.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          29900,
          31350
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars busca información de Caderousse y expresa que ambos pueden impedir el ascenso de Edmond. El episodio muestra convergencia de intereses, pero no prueba aún una actuación coordinada posterior.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          29900,
          32400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars interroga a Caderousse sobre el ascenso, el dinero y la vida privada de Edmond; propone esperar para deducir lo sucedido por su expresión.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c2-015",
    "from": "idea-f83-observacion-inferencia",
    "to": "idea-f83-atribucion-intencion",
    "kind": "ejemplifica",
    "note": "El supuesto cortejo muestra la distancia entre hecho observado e intención atribuida.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          31350,
          31980
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse ha visto a un joven acompañando a Mercédès y supone que la corteja. Su declaración permite separar observación, interpretación y corroboración de una intención.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          30180,
          31980
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse califica de insolencia la ayuda ofrecida y presupone cortejo a partir de la compañía de un primo; se refuerza la distinción entre observación e inferencia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c2-016",
    "from": "idea-f83-adulacion-merito",
    "to": "idea-3038",
    "kind": "ejemplifica",
    "note": "Ejemplo literario de tensión entre adulación y criterios de promoción; no verifica el argumento de otra fuente.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          27350,
          27980
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse aconseja halagar a quien decide el ascenso. Dantès sostiene que espera acceder al cargo sin recurrir a ello. La escena enfrenta patronazgo, cálculo interpersonal y criterio profesional.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c2-017",
    "from": "idea-f83-deuda-terceros",
    "to": "idea-1600",
    "kind": "relaciona",
    "note": "Ambas ideas permiten explorar dependencia personal y deuda, sin equiparar el contexto romano con la ficción.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          22360,
          23020
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El padre emplea 140 de los 200 francos destinados a su sustento en pagar una deuda del hijo; le quedan 60 para tres meses. La obligación de uno repercute sobre otro.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c2-018",
    "from": "idea-f83-alianza-hostilidad",
    "to": "idea-2539",
    "kind": "matiza",
    "note": "El episodio distingue intereses convergentes de coordinación demostrada; es analogía narrativa.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          29900,
          31350
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars busca información de Caderousse y expresa que ambos pueden impedir el ascenso de Edmond. El episodio muestra convergencia de intereses, pero no prueba aún una actuación coordinada posterior.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c2-019",
    "from": "idea-f83-gratitud-deuda",
    "to": "idea-0234",
    "kind": "relaciona",
    "note": "Analogía conceptual sobre reciprocidad percibida, no confirmación empírica.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 2 · El padre y el hijo",
        "characterRange": [
          25200,
          25620
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès distingue la liquidación monetaria del reconocimiento moral hacia quien prestó ayuda. Es la posición ética del personaje, no una obligación jurídica ni una regla universal.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  }
];
const enrich=[
  {
    "id": "idea-f83-orgullo-ayuda",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 2 · El padre y el hijo",
      "characterRange": [
        23700,
        24050
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El padre pide gastar con moderación para evitar que los vecinos sepan que esperaba dinero de su hijo; la escena amplía la relación entre orgullo, ocultación de necesidad y reputación.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-deber-familia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 2 · El padre y el hijo",
      "characterRange": [
        22360,
        24050
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El padre sacrifica parte de su sustento para proteger la reputación profesional del hijo; Edmond entrega sus ahorros al descubrirlo. El cuidado familiar es recíproco.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-merito-antiguedad",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 2 · El padre y el hijo",
      "characterRange": [
        27350,
        27980
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Dantès rechaza el consejo de lisonjear al naviero para conseguir la capitanía; la escena amplía la oposición entre competencia y estrategias de promoción.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-rivalidad-estatus",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 2 · El padre y el hijo",
      "characterRange": [
        29900,
        31000
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Caderousse interpreta el ascenso de Edmond como una amenaza de superioridad social y Danglars expresa la intención de impedirlo.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-informacion-selectiva",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 2 · El padre y el hijo",
      "characterRange": [
        29900,
        32400
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Danglars interroga a Caderousse sobre el ascenso, el dinero y la vida privada de Edmond; propone esperar para deducir lo sucedido por su expresión.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-atribucion-intencion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 2 · El padre y el hijo",
      "characterRange": [
        30180,
        31980
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Caderousse califica de insolencia la ayuda ofrecida y presupone cortejo a partir de la compañía de un primo; se refuerza la distinción entre observación e inferencia.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-compromiso",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 2 · El padre y el hijo",
      "characterRange": [
        28300,
        29700
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Dantès reafirma su confianza en la fidelidad de Mercédès al margen del ascenso; se contrapone a una lectura interesada del vínculo.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  }
];
const ids=new Map(graph.nodes.map(n=>[n.id,n]));
if(nodes.some(n=>ids.has(n.id)))throw Error("F83: idea duplicada");
for(const n of nodes)ids.set(n.id,n);
if(edges.some(e=>!ids.has(e.from)||!ids.has(e.to))||enrich.some(e=>!ids.has(e.id)))throw Error("F83: extremo inexistente");
for(const entry of enrich)ids.get(entry.id).evidence.push(entry.evidence);
graph.nodes.push(...nodes);graph.edges.push(...edges);
progress.batches.push({
  "start": 19056,
  "end": 32795,
  "sha256": "f7b4ee1629f58fe0d8af17ea0f4a6c78fbb78a983ee7b24cc1588bcf25cc5faa",
  "readAt": "2026-12-14",
  "method": "Lectura directa del TXT canónico institucional; SHA-256 de archivo y lote verificados, índices UTF-16, sin minutaje.",
  "findings": "Capítulo 2 completo: ambivalencia moral, traslado de costes de deuda, presión reputacional, gratitud, riqueza visible, adulación, confianza afectiva, interpretación interesada, convergencia hostil y distinción entre observación e inferencia."
});progress.lastRead="2026-12-14";
})();

/* F83 capítulo 3: nuevas interpretaciones de ficción y ampliación de ideas previas. */
(function(){
"use strict";
const graph=window.IDEALAB_IDEAS_GRAPH;
const progress=graph.sourceProgress["libro-conde-montecristo"];
if(!progress||progress.sha256!=="68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731"||progress.batches.at(-1).end!==32795)throw Error("F83: capítulo 3 sin cursor reconciliado");
const nodes=[
  {
    "id": "idea-f83-costumbre-ley",
    "title": "La costumbre social no equivale a una obligación jurídica",
    "statement": "Fernand invoca la endogamia como ley sagrada; Mercédès responde que es una costumbre y niega que obligue a casarse. Es una distinción planteada por personajes, no una descripción del derecho vigente. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 3 · Los catalanes",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo una norma social opera como presión sin poseer fuerza jurídica, y cómo se protege la autonomía individual?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          36300,
          37580
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Fernand invoca la endogamia como ley sagrada; Mercédès responde que es una costumbre y niega que obligue a casarse. Es una distinción planteada por personajes, no una descripción del derecho vigente.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-endogamia-identidad",
    "title": "Endogamia y conservación de la identidad comunitaria",
    "statement": "El narrador relaciona la escasa mezcla matrimonial de los Catalans con la conservación de lengua y costumbres. Es una explicación literaria del origen y continuidad de una comunidad, no prueba etnográfica ni modelo causal validado. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Sociedad",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 3 · Los catalanes",
      "exactQuote": false
    },
    "inquiry": "¿Qué papel desempeñan las redes matrimoniales, transmisión lingüística y entorno social en la continuidad cultural de comunidades migrantes?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          33190,
          34500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador relaciona la escasa mezcla matrimonial de los Catalans con la conservación de lengua y costumbres. Es una explicación literaria del origen y continuidad de una comunidad, no prueba etnográfica ni modelo causal validado.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-autonomia-afectiva",
    "title": "La reciprocidad afectiva no puede imponerse por parentesco ni tradición",
    "statement": "Mercédès reconoce afecto fraternal por Fernand, pero rechaza el matrimonio; el propio Fernand admite después que ella es libre de amar a quien quiera. La tradición o el amor unilateral no crean consentimiento. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 3 · Los catalanes",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se distingue la elección afectiva libre de la presión familiar y comunitaria?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          35700,
          37580
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès reconoce afecto fraternal por Fernand, pero rechaza el matrimonio; el propio Fernand admite después que ella es libre de amar a quien quiera. La tradición o el amor unilateral no crean consentimiento.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-ayuda-sin-contraprestacion",
    "title": "La ayuda material no genera por sí sola derecho a una relación afectiva",
    "statement": "Mercédès reconoce que la pesca que comparte Fernand es ayuda económica y explica por qué la acepta, pero mantiene su negativa a casarse. La dependencia material no equivale a consentimiento ni reciprocidad romántica. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 3 · Los catalanes",
      "exactQuote": false
    },
    "inquiry": "¿Cómo evitar que la dependencia económica se convierta en expectativa de contraprestaciones personales no consentidas?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          36900,
          38350
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès reconoce que la pesca que comparte Fernand es ayuda económica y explica por qué la acepta, pero mantiene su negativa a casarse. La dependencia material no equivale a consentimiento ni reciprocidad romántica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-promesa-limites",
    "title": "Integridad moral y límites de las promesas",
    "statement": "Mercédès se niega a prometer a Fernand una fidelidad conyugal que no cree poder cumplir; ofrece únicamente amistad. La escena permite distinguir prometer sinceramente de prometer para evitar conflicto. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 3 · Los catalanes",
      "exactQuote": false
    },
    "inquiry": "¿Qué relación existe entre la posibilidad real de cumplir una promesa y la responsabilidad moral de formularla?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          37900,
          38360
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès se niega a prometer a Fernand una fidelidad conyugal que no cree poder cumplir; ofrece únicamente amistad. La escena permite distinguir prometer sinceramente de prometer para evitar conflicto.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-adaptacion-rechazo",
    "title": "El rechazo afectivo puede reinterpretarse erróneamente como falta de estatus",
    "statement": "Fernand interpreta que la pobreza o el oficio lo hacen inadecuado y propone cambiar de profesión; Mercédès insiste en que su amor pertenece a otra persona. El relato ilustra un error de atribución, no una ley psicológica. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 3 · Los catalanes",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir causas expresadas por otra persona de explicaciones que se elaboran para preservar una esperanza?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          38300,
          39460
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Fernand interpreta que la pobreza o el oficio lo hacen inadecuado y propone cambiar de profesión; Mercédès insiste en que su amor pertenece a otra persona. El relato ilustra un error de atribución, no una ley psicológica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-restriccion-militar",
    "title": "Las obligaciones institucionales limitan las opciones vitales individuales",
    "statement": "Mercédès recuerda a Fernand que sus obligaciones militares restringen sus proyectos profesionales. Es una restricción dentro del relato, no una validación de la legislación militar de 1815. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 3 · Los catalanes",
      "exactQuote": false
    },
    "inquiry": "¿En qué medida obligaciones públicas y restricciones económicas limitan proyectos profesionales y familiares?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          36640,
          38860
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès recuerda a Fernand que sus obligaciones militares restringen sus proyectos profesionales. Es una restricción dentro del relato, no una validación de la legislación militar de 1815.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-violencia-afecto",
    "title": "La eliminación del rival no puede producir consentimiento afectivo",
    "statement": "Mercédès advierte a Fernand que agredir a Edmond no le proporcionaría su amor: perdería su amistad o ganaría su rechazo. La escena cuestiona la lógica de la rivalidad posesiva. Interpretación de ficción, no evidencia empírica.",
    "kind": "objecion",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 3 · Los catalanes",
      "exactQuote": false
    },
    "inquiry": "¿Por qué la imposición o eliminación de alternativas no equivale a obtener el consentimiento de otra persona?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          39550,
          40270
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès advierte a Fernand que agredir a Edmond no le proporcionaría su amor: perdería su amistad o ganaría su rechazo. La escena cuestiona la lógica de la rivalidad posesiva.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-apariencia-hostilidad",
    "title": "Los gestos de cortesía no prueban una reconciliación",
    "statement": "Fernand termina saludando a Edmond a petición de Mercédès, pero su hostilidad persiste según el narrador. La conducta externa puede diferir de la disposición interna. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 3 · Los catalanes",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencias permiten distinguir una cortesía impuesta de una reconciliación auténtica?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          42550,
          44300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Fernand termina saludando a Edmond a petición de Mercédès, pero su hostilidad persiste según el narrador. La conducta externa puede diferir de la disposición interna.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-provocacion-identidad",
    "title": "La invocación del honor colectivo puede utilizarse para provocar a un individuo",
    "statement": "Caderousse asocia el carácter catalán y la reputación de Fernand con la obligación de no aceptar un rival. El análisis identifica la presión retórica y no atribuye rasgos de violencia a un grupo real. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 3 · Los catalanes",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se utilizan estereotipos de grupo y expectativas de honor para presionar comportamientos personales?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          47000,
          47570
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse asocia el carácter catalán y la reputación de Fernand con la obligación de no aceptar un rival. El análisis identifica la presión retórica y no atribuye rasgos de violencia a un grupo real.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-instrumentalizar-celos",
    "title": "Instrumentalización de emociones ajenas para objetivos propios",
    "statement": "Danglars observa el rechazo y los celos de Fernand, simula compasión y evalúa si puede aprovecharlos para perjudicar a Edmond. Es una lectura de conductas narradas, no prueba de una regularidad psicológica universal. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 3 · Los catalanes",
      "exactQuote": false
    },
    "inquiry": "¿Cómo reconocer cuándo una muestra de empatía puede tener una finalidad instrumental y qué alternativas explicativas existen?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          44400,
          51600
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars observa el rechazo y los celos de Fernand, simula compasión y evalúa si puede aprovecharlos para perjudicar a Edmond. Es una lectura de conductas narradas, no prueba de una regularidad psicológica universal.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-embriaguez-coordinacion",
    "title": "La embriaguez puede limitar la capacidad de actuar coordinadamente",
    "statement": "El narrador describe cómo el vino afecta a Caderousse y Danglars considera que su estado reduce su utilidad para sus propósitos. No constituye evidencia experimental sobre alcohol y coordinación. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 3 · Los catalanes",
      "exactQuote": false
    },
    "inquiry": "¿Qué efectos tiene la intoxicación sobre la toma de decisiones, la inhibición y la coordinación interpersonal?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          47580,
          51600
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador describe cómo el vino afecta a Caderousse y Danglars considera que su estado reduce su utilidad para sus propósitos. No constituye evidencia experimental sobre alcohol y coordinación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-felicidad-atencion",
    "title": "La felicidad intensa puede reducir la atención a señales del entorno",
    "statement": "Edmond explica que no vio a sus conocidos porque estaba feliz, y el narrador describe la absorción mutua de los enamorados. El pasaje motiva una hipótesis sobre atención selectiva, no un diagnóstico ni prueba empírica. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 3 · Los catalanes",
      "exactQuote": false
    },
    "inquiry": "¿Cómo afecta una emoción positiva intensa a la atención disponible para información social periférica?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          41200,
          42550
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond explica que no vio a sus conocidos porque estaba feliz, y el narrador describe la absorción mutua de los enamorados. El pasaje motiva una hipótesis sobre atención selectiva, no un diagnóstico ni prueba empírica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-sufrimiento-urgencia",
    "title": "La experiencia del sufrimiento puede aumentar la urgencia por disfrutar de la felicidad",
    "statement": "Edmond justifica la premura de la boda afirmando que quien ha sufrido apenas puede creer en la dicha. La idea procede de su interpretación de la experiencia, no de un resultado empírico. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 3 · Los catalanes",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo las experiencias de pérdida o incertidumbre aumentan la urgencia por asegurar resultados positivos?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          53300,
          53980
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond justifica la premura de la boda afirmando que quien ha sufrido apenas puede creer en la dicha. La idea procede de su interpretación de la experiencia, no de un resultado empírico.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-titulo-anticipado",
    "title": "Distinguir expectativas, proyectos y estados ya alcanzados",
    "statement": "Mercédès rechaza el apellido marital antes de casarse y Edmond el título de capitán antes de recibirlo. El capítulo contrapone expectativas próximas y estados efectivos; también muestra una superstición asociada a anticiparlos. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 3 · Los catalanes",
      "exactQuote": false
    },
    "inquiry": "¿Cómo separar un resultado esperado de uno confirmado al evaluar hechos y decisiones?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          51900,
          53450
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès rechaza el apellido marital antes de casarse y Edmond el título de capitán antes de recibirlo. El capítulo contrapone expectativas próximas y estados efectivos; también muestra una superstición asociada a anticiparlos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  }
];
const edges=[
  {
    "id": "r-f83-c3-001",
    "from": "idea-f83-costumbre-ley",
    "to": "idea-f83-autonomia-afectiva",
    "kind": "relaciona",
    "note": "La distinción entre costumbre y ley permite cuestionar la imposición matrimonial.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          36300,
          37580
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Fernand invoca la endogamia como ley sagrada; Mercédès responde que es una costumbre y niega que obligue a casarse. Es una distinción planteada por personajes, no una descripción del derecho vigente.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          35700,
          37580
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès reconoce afecto fraternal por Fernand, pero rechaza el matrimonio; el propio Fernand admite después que ella es libre de amar a quien quiera. La tradición o el amor unilateral no crean consentimiento.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-002",
    "from": "idea-f83-endogamia-identidad",
    "to": "idea-f83-costumbre-ley",
    "kind": "matiza",
    "note": "La posible función de conservación cultural no transforma una práctica en obligación individual.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          33190,
          34500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador relaciona la escasa mezcla matrimonial de los Catalans con la conservación de lengua y costumbres. Es una explicación literaria del origen y continuidad de una comunidad, no prueba etnográfica ni modelo causal validado.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          36300,
          37580
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Fernand invoca la endogamia como ley sagrada; Mercédès responde que es una costumbre y niega que obligue a casarse. Es una distinción planteada por personajes, no una descripción del derecho vigente.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-003",
    "from": "idea-f83-ayuda-sin-contraprestacion",
    "to": "idea-f83-autonomia-afectiva",
    "kind": "relaciona",
    "note": "La recepción de ayuda no elimina la libertad de elección.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          36900,
          38350
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès reconoce que la pesca que comparte Fernand es ayuda económica y explica por qué la acepta, pero mantiene su negativa a casarse. La dependencia material no equivale a consentimiento ni reciprocidad romántica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          35700,
          37580
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès reconoce afecto fraternal por Fernand, pero rechaza el matrimonio; el propio Fernand admite después que ella es libre de amar a quien quiera. La tradición o el amor unilateral no crean consentimiento.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-004",
    "from": "idea-f83-ayuda-sin-contraprestacion",
    "to": "idea-f83-gratitud-deuda",
    "kind": "matiza",
    "note": "El reconocimiento moral de una ayuda no implica un derecho a exigir reciprocidad romántica.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          36900,
          38350
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès reconoce que la pesca que comparte Fernand es ayuda económica y explica por qué la acepta, pero mantiene su negativa a casarse. La dependencia material no equivale a consentimiento ni reciprocidad romántica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          36900,
          38350
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès agradece la ayuda económica del primo sin considerar que ello la obligue a un compromiso matrimonial.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-005",
    "from": "idea-f83-promesa-limites",
    "to": "idea-f83-compromiso",
    "kind": "relaciona",
    "note": "La sinceridad sobre lo que puede prometerse sostiene la distinción de compromisos.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          37900,
          38360
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès se niega a prometer a Fernand una fidelidad conyugal que no cree poder cumplir; ofrece únicamente amistad. La escena permite distinguir prometer sinceramente de prometer para evitar conflicto.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          35700,
          40750
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès define explícitamente los límites de su afecto y mantiene el compromiso con Edmond.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-006",
    "from": "idea-f83-autonomia-afectiva",
    "to": "idea-f83-violencia-afecto",
    "kind": "relaciona",
    "note": "El consentimiento no surge de la eliminación de un rival.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          35700,
          37580
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès reconoce afecto fraternal por Fernand, pero rechaza el matrimonio; el propio Fernand admite después que ella es libre de amar a quien quiera. La tradición o el amor unilateral no crean consentimiento.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          39550,
          40270
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès advierte a Fernand que agredir a Edmond no le proporcionaría su amor: perdería su amistad o ganaría su rechazo. La escena cuestiona la lógica de la rivalidad posesiva.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-007",
    "from": "idea-f83-adaptacion-rechazo",
    "to": "idea-f83-amor-estatus",
    "kind": "ejemplifica",
    "note": "Fernand propone cambiar su estatus pese a que Mercédès expresa otra razón.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          38300,
          39460
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Fernand interpreta que la pobreza o el oficio lo hacen inadecuado y propone cambiar de profesión; Mercédès insiste en que su amor pertenece a otra persona. El relato ilustra un error de atribución, no una ley psicológica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          37800,
          39460
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Fernand atribuye el rechazo a pobreza u oficio, pero Mercédès insiste en su amor por otra persona; amplía el conflicto entre estatus y elección afectiva.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-008",
    "from": "idea-f83-restriccion-militar",
    "to": "idea-f83-adaptacion-rechazo",
    "kind": "matiza",
    "note": "Los proyectos de cambio de profesión encuentran una restricción institucional en el relato.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          36640,
          38860
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès recuerda a Fernand que sus obligaciones militares restringen sus proyectos profesionales. Es una restricción dentro del relato, no una validación de la legislación militar de 1815.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          38300,
          39460
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Fernand interpreta que la pobreza o el oficio lo hacen inadecuado y propone cambiar de profesión; Mercédès insiste en que su amor pertenece a otra persona. El relato ilustra un error de atribución, no una ley psicológica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-009",
    "from": "idea-f83-apariencia-hostilidad",
    "to": "idea-f83-observacion-inferencia",
    "kind": "relaciona",
    "note": "Un saludo puede ser observable sin que acredite una intención amistosa.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          42550,
          44300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Fernand termina saludando a Edmond a petición de Mercédès, pero su hostilidad persiste según el narrador. La conducta externa puede diferir de la disposición interna.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          42550,
          43300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond interpreta miradas y falta de respuesta al saludo como hostilidad; se distingue el indicio observable del juicio sobre intención.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-010",
    "from": "idea-f83-provocacion-identidad",
    "to": "idea-f83-instrumentalizar-celos",
    "kind": "ejemplifica",
    "note": "La reputación colectiva se invoca como palanca para incitar a un individuo.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          47000,
          47570
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse asocia el carácter catalán y la reputación de Fernand con la obligación de no aceptar un rival. El análisis identifica la presión retórica y no atribuye rasgos de violencia a un grupo real.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          44400,
          51600
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars observa el rechazo y los celos de Fernand, simula compasión y evalúa si puede aprovecharlos para perjudicar a Edmond. Es una lectura de conductas narradas, no prueba de una regularidad psicológica universal.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-011",
    "from": "idea-f83-instrumentalizar-celos",
    "to": "idea-f83-alianza-hostilidad",
    "kind": "relaciona",
    "note": "La explotación de motivos ajenos puede facilitar convergencias contra terceros.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          44400,
          51600
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars observa el rechazo y los celos de Fernand, simula compasión y evalúa si puede aprovecharlos para perjudicar a Edmond. Es una lectura de conductas narradas, no prueba de una regularidad psicológica universal.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          44400,
          51600
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Se amplía el grupo de personajes adversos a Dantès; Danglars examina sus motivaciones y su posible utilidad, sin acuerdo ejecutado todavía.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-012",
    "from": "idea-f83-instrumentalizar-celos",
    "to": "idea-f83-informacion-selectiva",
    "kind": "relaciona",
    "note": "Danglars usa observación y preguntas para evaluar los motivos de los demás.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          44400,
          51600
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars observa el rechazo y los celos de Fernand, simula compasión y evalúa si puede aprovecharlos para perjudicar a Edmond. Es una lectura de conductas narradas, no prueba de una regularidad psicológica universal.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          53500,
          54400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars relaciona la comisión de París con una carta y concibe una idea; no se revela su contenido ni aplicación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-013",
    "from": "idea-f83-embriaguez-coordinacion",
    "to": "idea-f83-alianza-hostilidad",
    "kind": "matiza",
    "note": "El estado de Caderousse limita su utilidad percibida para una eventual alianza.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          47580,
          51600
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador describe cómo el vino afecta a Caderousse y Danglars considera que su estado reduce su utilidad para sus propósitos. No constituye evidencia experimental sobre alcohol y coordinación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          44400,
          51600
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Se amplía el grupo de personajes adversos a Dantès; Danglars examina sus motivaciones y su posible utilidad, sin acuerdo ejecutado todavía.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-014",
    "from": "idea-f83-felicidad-atencion",
    "to": "idea-f83-generosidad-insolencia",
    "kind": "matiza",
    "note": "La falta de atención no implica necesariamente arrogancia.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          41200,
          42550
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond explica que no vio a sus conocidos porque estaba feliz, y el narrador describe la absorción mutua de los enamorados. El pasaje motiva una hipótesis sobre atención selectiva, no un diagnóstico ni prueba empírica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          51600,
          52020
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse atribuye a orgullo la falta de saludo; Edmond la explica como distracción por felicidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-015",
    "from": "idea-f83-sufrimiento-urgencia",
    "to": "idea-f83-titulo-anticipado",
    "kind": "relaciona",
    "note": "La urgencia por disfrutar de un resultado no lo convierte en un hecho consumado.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          53300,
          53980
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond justifica la premura de la boda afirmando que quien ha sufrido apenas puede creer en la dicha. La idea procede de su interpretación de la experiencia, no de un resultado empírico.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          51900,
          53450
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès rechaza el apellido marital antes de casarse y Edmond el título de capitán antes de recibirlo. El capítulo contrapone expectativas próximas y estados efectivos; también muestra una superstición asociada a anticiparlos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-016",
    "from": "idea-f83-titulo-anticipado",
    "to": "idea-f83-control-decision",
    "kind": "ejemplifica",
    "note": "La expectativa de ascenso no sustituye el nombramiento formal.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          51900,
          53450
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès rechaza el apellido marital antes de casarse y Edmond el título de capitán antes de recibirlo. El capítulo contrapone expectativas próximas y estados efectivos; también muestra una superstición asociada a anticiparlos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          52800,
          53500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond rechaza que se le dé un cargo que todavía no ha obtenido formalmente.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-017",
    "from": "idea-f83-autonomia-afectiva",
    "to": "idea-f83-celos-insinuacion",
    "kind": "matiza",
    "note": "Las insinuaciones no anulan la libertad ni la confianza de los implicados.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          35700,
          37580
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès reconoce afecto fraternal por Fernand, pero rechaza el matrimonio; el propio Fernand admite después que ella es libre de amar a quien quiera. La tradición o el amor unilateral no crean consentimiento.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          38800,
          40270
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Fernand sugiere que Edmond podría ser infiel o no regresar; Mercédès rechaza la insinuación y reafirma su confianza.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-018",
    "from": "idea-f83-adaptacion-rechazo",
    "to": "idea-f83-observacion-inferencia",
    "kind": "relaciona",
    "note": "Una causa atribuida no equivale a la razón que expresa la otra persona.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          38300,
          39460
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Fernand interpreta que la pobreza o el oficio lo hacen inadecuado y propone cambiar de profesión; Mercédès insiste en que su amor pertenece a otra persona. El relato ilustra un error de atribución, no una ley psicológica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          42550,
          43300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond interpreta miradas y falta de respuesta al saludo como hostilidad; se distingue el indicio observable del juicio sobre intención.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-019",
    "from": "idea-f83-violencia-afecto",
    "to": "idea-f83-instrumentalizar-celos",
    "kind": "matiza",
    "note": "La reacción emocional que otro intenta aprovechar puede ser contenida por límites y compromisos explícitos.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          39550,
          40270
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès advierte a Fernand que agredir a Edmond no le proporcionaría su amor: perdería su amistad o ganaría su rechazo. La escena cuestiona la lógica de la rivalidad posesiva.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          44400,
          51600
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars observa el rechazo y los celos de Fernand, simula compasión y evalúa si puede aprovecharlos para perjudicar a Edmond. Es una lectura de conductas narradas, no prueba de una regularidad psicológica universal.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-020",
    "from": "idea-f83-promesa-limites",
    "to": "idea-f83-ayuda-sin-contraprestacion",
    "kind": "relaciona",
    "note": "Aceptar ayuda no exige prometer una relación que no se desea.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          37900,
          38360
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès se niega a prometer a Fernand una fidelidad conyugal que no cree poder cumplir; ofrece únicamente amistad. La escena permite distinguir prometer sinceramente de prometer para evitar conflicto.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          36900,
          38350
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès reconoce que la pesca que comparte Fernand es ayuda económica y explica por qué la acepta, pero mantiene su negativa a casarse. La dependencia material no equivale a consentimiento ni reciprocidad romántica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-021",
    "from": "idea-f83-costumbre-ley",
    "to": "idea-f83-restriccion-militar",
    "kind": "matiza",
    "note": "El relato contrapone una costumbre social con una obligación institucional percibida.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          36300,
          37580
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Fernand invoca la endogamia como ley sagrada; Mercédès responde que es una costumbre y niega que obligue a casarse. Es una distinción planteada por personajes, no una descripción del derecho vigente.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          36640,
          38860
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès recuerda a Fernand que sus obligaciones militares restringen sus proyectos profesionales. Es una restricción dentro del relato, no una validación de la legislación militar de 1815.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-022",
    "from": "idea-f83-instrumentalizar-celos",
    "to": "idea-f83-rivalidad-estatus",
    "kind": "relaciona",
    "note": "Las motivaciones adversas son diferentes y pueden ser aprovechadas por un tercero.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          44400,
          51600
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars observa el rechazo y los celos de Fernand, simula compasión y evalúa si puede aprovecharlos para perjudicar a Edmond. Es una lectura de conductas narradas, no prueba de una regularidad psicológica universal.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          48500,
          51600
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El ascenso de Edmond y su éxito amoroso provocan reacciones hostiles diferentes en Caderousse, Fernand y Danglars.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-023",
    "from": "idea-f83-felicidad-atencion",
    "to": "idea-f83-observacion-inferencia",
    "kind": "relaciona",
    "note": "La explicación de Edmond contrapone distracción y orgullo como inferencias de la misma conducta.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          41200,
          42550
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond explica que no vio a sus conocidos porque estaba feliz, y el narrador describe la absorción mutua de los enamorados. El pasaje motiva una hipótesis sobre atención selectiva, no un diagnóstico ni prueba empírica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          42550,
          43300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond interpreta miradas y falta de respuesta al saludo como hostilidad; se distingue el indicio observable del juicio sobre intención.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-024",
    "from": "idea-f83-provocacion-identidad",
    "to": "idea-f83-autonomia-afectiva",
    "kind": "matiza",
    "note": "La presión mediante expectativas de grupo entra en conflicto con la autonomía de los personajes.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          47000,
          47570
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse asocia el carácter catalán y la reputación de Fernand con la obligación de no aceptar un rival. El análisis identifica la presión retórica y no atribuye rasgos de violencia a un grupo real.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          35700,
          37580
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès reconoce afecto fraternal por Fernand, pero rechaza el matrimonio; el propio Fernand admite después que ella es libre de amar a quien quiera. La tradición o el amor unilateral no crean consentimiento.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c3-025",
    "from": "idea-f83-sufrimiento-urgencia",
    "to": "idea-f83-compromiso",
    "kind": "relaciona",
    "note": "Edmond conecta la premura de la boda con su deseo de asegurar la felicidad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          53300,
          53980
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond justifica la premura de la boda afirmando que quien ha sufrido apenas puede creer en la dicha. La idea procede de su interpretación de la experiencia, no de un resultado empírico.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      },
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 3 · Los catalanes",
        "characterRange": [
          35700,
          40750
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès define explícitamente los límites de su afecto y mantiene el compromiso con Edmond.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  }
];
const enrich=[
  {
    "id": "idea-f83-amor-estatus",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 3 · Los catalanes",
      "characterRange": [
        37800,
        39460
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Fernand atribuye el rechazo a pobreza u oficio, pero Mercédès insiste en su amor por otra persona; amplía el conflicto entre estatus y elección afectiva.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-compromiso",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 3 · Los catalanes",
      "characterRange": [
        35700,
        40750
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Mercédès define explícitamente los límites de su afecto y mantiene el compromiso con Edmond.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-alianza-hostilidad",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 3 · Los catalanes",
      "characterRange": [
        44400,
        51600
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Se amplía el grupo de personajes adversos a Dantès; Danglars examina sus motivaciones y su posible utilidad, sin acuerdo ejecutado todavía.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-informacion-selectiva",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 3 · Los catalanes",
      "characterRange": [
        53500,
        54400
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Danglars relaciona la comisión de París con una carta y concibe una idea; no se revela su contenido ni aplicación.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-rivalidad-estatus",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 3 · Los catalanes",
      "characterRange": [
        48500,
        51600
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El ascenso de Edmond y su éxito amoroso provocan reacciones hostiles diferentes en Caderousse, Fernand y Danglars.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-celos-insinuacion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 3 · Los catalanes",
      "characterRange": [
        38800,
        40270
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Fernand sugiere que Edmond podría ser infiel o no regresar; Mercédès rechaza la insinuación y reafirma su confianza.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-observacion-inferencia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 3 · Los catalanes",
      "characterRange": [
        42550,
        43300
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Edmond interpreta miradas y falta de respuesta al saludo como hostilidad; se distingue el indicio observable del juicio sobre intención.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-deber-riesgo",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 3 · Los catalanes",
      "characterRange": [
        53500,
        54060
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Edmond explica que debe ir a París por una comisión que considera sagrada; Danglars empieza a atribuirle otra finalidad.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-gratitud-deuda",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 3 · Los catalanes",
      "characterRange": [
        36900,
        38350
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Mercédès agradece la ayuda económica del primo sin considerar que ello la obligue a un compromiso matrimonial.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-generosidad-insolencia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 3 · Los catalanes",
      "characterRange": [
        51600,
        52020
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Caderousse atribuye a orgullo la falta de saludo; Edmond la explica como distracción por felicidad.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-control-decision",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 3 · Los catalanes",
      "characterRange": [
        52800,
        53500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Edmond rechaza que se le dé un cargo que todavía no ha obtenido formalmente.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  }
];
const ids=new Map(graph.nodes.map(n=>[n.id,n]));
if(nodes.some(n=>ids.has(n.id)))throw Error("F83: idea duplicada");
for(const n of nodes)ids.set(n.id,n);
if(edges.some(e=>!ids.has(e.from)||!ids.has(e.to))||enrich.some(e=>!ids.has(e.id)))throw Error("F83: extremo inexistente");
for(const entry of enrich)ids.get(entry.id).evidence.push(entry.evidence);
graph.nodes.push(...nodes);graph.edges.push(...edges);
progress.batches.push({
  "start": 32795,
  "end": 54594,
  "sha256": "1af9a043c8e0060e9924d2d51fbd14d129a7aeb549c4284db3bf80e3b2713968",
  "readAt": "2026-12-14",
  "method": "Lectura directa del TXT canónico institucional; SHA-256 de archivo y lote verificados, índices UTF-16, sin minutaje.",
  "findings": "Capítulo 3 completo: autonomía afectiva, costumbre frente a ley, identidad comunitaria, límites de la ayuda, promesas, estatus y rechazo, obligaciones institucionales, rivalidad, honor, instrumentalización de emociones, atención y estados esperados frente a confirmados."
});progress.lastRead="2026-12-14";
})();

/* F83 capítulos 4–8: lote editorial, con cinco lecturas canónicas independientes. */
(function(){
"use strict";
const graph=window.IDEALAB_IDEAS_GRAPH;
const progress=graph.sourceProgress["libro-conde-montecristo"];
if(!progress||progress.sha256!=="68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731"||progress.batches.at(-1).end!==54594)throw Error("F83: lote 4–8 sin cursor reconciliado");
const nodes=[
  {
    "id": "idea-f83-coalicion-motivos",
    "title": "Una coalición puede surgir de motivaciones personales diferentes",
    "statement": "Danglars quiere impedir la capitanía y Fernand separar a los novios; cooperar no presupone objetivos finales idénticos. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 4 · Complot",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir interés compartido y motivaciones finales distintas?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          55824,
          57007
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars quiere impedir la capitanía y Fernand separar a los novios; cooperar no presupone objetivos finales idénticos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-denuncia-interesada",
    "title": "Una denuncia puede combinar hechos parciales con imputaciones no verificadas",
    "statement": "El itinerario narrado se convierte en acusación política que añade afirmaciones no comprobadas; datos ciertos no validan toda la inferencia. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 4 · Complot",
      "exactQuote": false
    },
    "inquiry": "¿Qué elementos de una acusación son observaciones y cuáles alegaciones?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          63472,
          64640
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El itinerario narrado se convierte en acusación política que añade afirmaciones no comprobadas; datos ciertos no validan toda la inferencia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-responsabilidad-delegada",
    "title": "Delegar una acción no elimina la responsabilidad de quien la promueve",
    "statement": "Danglars redacta y abandona el documento; Fernand lo recoge. Se plantea responsabilidad moral diferenciada, no calificación penal. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 4 · Complot",
      "exactQuote": false
    },
    "inquiry": "¿Cómo valorar la contribución de quien induce, redacta o facilita un perjuicio?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          66930,
          67750
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars redacta y abandona el documento; Fernand lo recoge. Se plantea responsabilidad moral diferenciada, no calificación penal.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-broma-negacion",
    "title": "Presentar una acción dañina como broma puede funcionar como negación de responsabilidad",
    "statement": "Danglars caracteriza la denuncia como una broma ante las objeciones; explicación verbal y conducta pueden diferir. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 4 · Complot",
      "exactQuote": false
    },
    "inquiry": "¿Cómo evaluar una explicación de broma frente a conductas observables?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          64924,
          66109
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars caracteriza la denuncia como una broma ante las objeciones; explicación verbal y conducta pueden diferir.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-objecion-ineficaz",
    "title": "La desaprobación moral no equivale a impedir un daño",
    "statement": "Caderousse reconoce la injusticia pero no evita que el documento quede accesible. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 4 · Complot",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo una objeción verbal exige acciones adicionales?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          64810,
          65977
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse reconoce la injusticia pero no evita que el documento quede accesible.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-riesgo-terceros",
    "title": "Los intereses de terceros pueden restringir la conducta de un antagonista",
    "statement": "El temor de Fernand por Mercédès condiciona su rivalidad sin eliminar la hostilidad. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 4 · Complot",
      "exactQuote": false
    },
    "inquiry": "¿Cómo cambian las opciones al considerar consecuencias indirectas?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          55680,
          56856
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El temor de Fernand por Mercédès condiciona su rivalidad sin eliminar la hostilidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-anonimato-atribucion",
    "title": "El anonimato dificulta atribuir la procedencia de una acusación sin determinar su veracidad",
    "statement": "La denuncia no identifica autor; el lector conoce al redactor. El anonimato no vuelve verdadera o falsa una afirmación. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 4 · Complot",
      "exactQuote": false
    },
    "inquiry": "¿Cómo contrastar una denuncia anónima?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          63472,
          64640
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La denuncia no identifica autor; el lector conoce al redactor. El anonimato no vuelve verdadera o falsa una afirmación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-poder-palabra",
    "title": "La comunicación puede producir consecuencias institucionales graves",
    "statement": "Caderousse reconoce el potencial dañino de una acusación escrita. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 4 · Complot",
      "exactQuote": false
    },
    "inquiry": "¿Qué garantías evitan consecuencias irreversibles de imputaciones insuficientemente probadas?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          61907,
          63091
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse reconoce el potencial dañino de una acusación escrita.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-proyeccion-odio",
    "title": "La propia hostilidad puede sesgar la atribución de hostilidad a otros",
    "statement": "Fernand afirma reconocer en los demás el sentimiento propio; no se valida la máxima como regla universal. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 4 · Complot",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo la emoción propia favorece inferencias sesgadas?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          59670,
          60844
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Fernand afirma reconocer en los demás el sentimiento propio; no se valida la máxima como regla universal.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-falsa-compasion",
    "title": "La compasión fingida puede ocultar un interés propio",
    "statement": "Danglars declara ayudar por conmiseración mientras el narrador revela su objetivo profesional. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 4 · Complot",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencia distingue motivación declarada y conducta?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          59817,
          60996
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars declara ayudar por conmiseración mientras el narrador revela su objetivo profesional.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-incapacitacion-objecion",
    "title": "La vulnerabilidad de un testigo puede debilitar su capacidad de oposición",
    "statement": "El estado de Caderousse deteriora su capacidad de intervenir; se analiza su vulnerabilidad narrativa. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 4 · Complot",
      "exactQuote": false
    },
    "inquiry": "¿Cómo afectan las condiciones de vulnerabilidad a una objeción?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          62342,
          63520
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El estado de Caderousse deteriora su capacidad de intervenir; se analiza su vulnerabilidad narrativa.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-legitimidad-liderazgo",
    "title": "La legitimidad del liderazgo puede depender de la aceptación de los subordinados",
    "statement": "Los marineros celebran el respaldo de Morrel a Edmond; el narrador contrapone elección y preferencias de subordinados. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 5 · El banquete de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se relacionan competencia, aceptación y legitimidad?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          69147,
          70331
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Los marineros celebran el respaldo de Morrel a Edmond; el narrador contrapone elección y preferencias de subordinados.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-fragilidad-bienestar",
    "title": "El bienestar inesperado puede generar temor a perderlo",
    "statement": "Edmond teme la facilidad con que parece obtener felicidad; el lector conoce un peligro ignorado. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 5 · El banquete de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo el bienestar percibido produce ansiedad anticipatoria?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          74486,
          75671
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond teme la facilidad con que parece obtener felicidad; el lector conoce un peligro ignorado.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-autoridad-rol",
    "title": "La autoridad institucional puede limitar la actuación personal del agente",
    "statement": "El comisario ejecuta una orden que dice desconocer en detalle; cumplir una función no prueba la justicia de la orden. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 5 · El banquete de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Cómo conciliar ejecución de órdenes y responsabilidad individual?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          81390,
          82583
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El comisario ejecuta una orden que dice desconocer en detalle; cumplir una función no prueba la justicia de la orden.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-complicidad-omision",
    "title": "La omisión de información relevante puede contribuir a una injusticia",
    "statement": "Caderousse considera revelar el complot pero se retira al temer consecuencias propias. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 5 · El banquete de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo el conocimiento de un daño exige actuar?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          87468,
          88639
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse considera revelar el complot pero se retira al temer consecuencias propias.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-miedo-asociacion",
    "title": "El miedo a ser asociado con un acusado puede desalentar su defensa",
    "statement": "Danglars invoca el riesgo de considerar cómplice a quien defienda a Edmond. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 5 · El banquete de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Cómo proteger a testigos y defensores ante sospechas por asociación?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          87804,
          88981
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars invoca el riesgo de considerar cómplice a quien defienda a Edmond.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-explicacion-alternativa-interesada",
    "title": "Una explicación alternativa puede distraer de una causa conocida por quien la propone",
    "statement": "Danglars sugiere contrabando mientras conoce la denuncia política. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 5 · El banquete de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Cómo contrastar explicaciones cuando el informante posee intereses?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          85453,
          86639
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars sugiere contrabando mientras conoce la denuncia política.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-culpa-desplazada",
    "title": "Atribuir toda la culpa al último actor puede ocultar contribuciones previas",
    "statement": "Danglars culpa a Fernand y Caderousse recuerda el consejo que originó el documento. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 5 · El banquete de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distribuir responsabilidad entre promotor, ejecutor y testigo?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          85000,
          86174
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars culpa a Fernand y Caderousse recuerda el consejo que originó el documento.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-beneficio-conflicto",
    "title": "Un beneficio adverso para terceros permite investigar conflictos de interés",
    "statement": "Danglars consigue mando provisional y celebra el resultado esperado; el beneficio por sí solo no prueba autoría en casos reales. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 5 · El banquete de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencia adicional permite acreditar un conflicto de intereses?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          93504,
          94187
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Danglars consigue mando provisional y celebra el resultado esperado; el beneficio por sí solo no prueba autoría en casos reales.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-recuerdo-contextual",
    "title": "Un acontecimiento posterior puede activar recuerdos previamente poco accesibles",
    "statement": "El arresto hace que Caderousse recuerde la conversación pese a su embriaguez; no es constatación neuropsicológica. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 5 · El banquete de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Cómo afectan contexto y estado a la fiabilidad de los recuerdos?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          82397,
          83581
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El arresto hace que Caderousse recuerde la conversación pese a su embriaguez; no es constatación neuropsicológica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-solidaridad-afliccion",
    "title": "Una adversidad compartida puede fortalecer la solidaridad",
    "statement": "Mercédès y el padre se consuelan ante la pérdida común. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 5 · El banquete de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo el sufrimiento común favorece apoyo recíproco?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          84439,
          85625
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès y el padre se consuelan ante la pérdida común.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-confianza-asimetrica",
    "title": "La confianza institucional puede persistir frente a indicios de abuso",
    "statement": "Edmond espera que se corrija el error; Danglars explota la confianza de Morrel. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 5 · El banquete de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Cómo actualizar confianza cuando aparecen indicios de actuación interesada?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          83214,
          84391
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond espera que se corrija el error; Danglars explota la confianza de Morrel.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-polarizacion-memoria",
    "title": "La memoria de agravios políticos puede mantener la polarización",
    "statement": "Los invitados evocan pérdidas y exilio para exigir severidad contra adversarios. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Sociedad",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 6 · El sustituto del procurador del rey",
      "exactQuote": false
    },
    "inquiry": "¿Cómo contribuye la memoria de pérdidas a divisiones entre grupos?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          102903,
          104072
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Los invitados evocan pérdidas y exilio para exigir severidad contra adversarios.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-igualdad-retorica",
    "title": "Un valor político puede recibir interpretaciones opuestas",
    "statement": "Villefort contrapone igualdad que abate y que eleva; es su retórica, no descripción objetiva de regímenes. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 6 · El sustituto del procurador del rey",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir igualdad de derechos, movilidad y nivelación?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          99998,
          101169
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort contrapone igualdad que abate y que eleva; es su retórica, no descripción objetiva de regímenes.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-culpa-filiacion",
    "title": "La filiación política familiar no determina responsabilidad individual",
    "statement": "La marquesa sospecha de Villefort por su padre; él afirma haber adoptado otras ideas. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 6 · El sustituto del procurador del rey",
      "exactQuote": false
    },
    "inquiry": "¿Cómo evaluar responsabilidad sin imputación por parentesco?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          101098,
          102268
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La marquesa sospecha de Villefort por su padre; él afirma haber adoptado otras ideas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-lealtad-performativa",
    "title": "La presión por demostrar lealtad puede incentivar exhibición política",
    "statement": "Se exige a Villefort inflexibilidad debido a su ascendencia política. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 6 · El sustituto del procurador del rey",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo demostrar lealtad se convierte en criterio de promoción?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          103279,
          104461
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Se exige a Villefort inflexibilidad debido a su ascendencia política.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-patronazgo-matrimonial",
    "title": "El matrimonio puede entrelazar afectos, posición social e incentivos profesionales",
    "statement": "El entorno destaca la familia de Renée y apoyo atribuido al rey, sin reducir el afecto a una transacción. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Sociedad",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 6 · El sustituto del procurador del rey",
      "exactQuote": false
    },
    "inquiry": "¿Cómo influyen redes familiares en oportunidades profesionales?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          111063,
          112233
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El entorno destaca la familia de Renée y apoyo atribuido al rey, sin reducir el afecto a una transacción.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-justicia-combate",
    "title": "Concebir un proceso judicial como combate tensiona la búsqueda imparcial de verdad",
    "statement": "Villefort define la acusación como victoria o derrota; vencer puede entrar en conflicto con evaluar pruebas. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 6 · El sustituto del procurador del rey",
      "exactQuote": false
    },
    "inquiry": "¿Qué salvaguardas evitan confundir éxito del acusador con condena?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          108088,
          109272
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort define la acusación como victoria o derrota; vencer puede entrar en conflicto con evaluar pruebas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-incentivos-procesos",
    "title": "La ambición profesional puede incentivar la preferencia por casos graves",
    "statement": "Villefort reconoce que desea procesos políticos para su carrera. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 6 · El sustituto del procurador del rey",
      "exactQuote": false
    },
    "inquiry": "¿Qué métricas profesionales podrían favorecer sesgos en la valoración de casos?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          107530,
          108724
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort reconoce que desea procesos políticos para su carrera.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-justicia-espectaculo",
    "title": "El sufrimiento judicial puede convertirse en espectáculo",
    "statement": "La hija de Salvieux pide asistir por curiosidad; Villefort describe un drama real. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 6 · El sustituto del procurador del rey",
      "exactQuote": false
    },
    "inquiry": "¿Cómo afecta el espectáculo a la dignidad del acusado?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          106375,
          107557
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La hija de Salvieux pide asistir por curiosidad; Villefort describe un drama real.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-presuncion-inocencia",
    "title": "Distinguir acusado de culpable protege contra el juicio anticipado",
    "statement": "Renée corrige a su madre; no se presenta como análisis jurídico del derecho de 1815. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 6 · El sustituto del procurador del rey",
      "exactQuote": false
    },
    "inquiry": "¿Cómo afecta el lenguaje de culpabilidad anticipada a la valoración?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          115290,
          116462
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Renée corrige a su madre; no se presenta como análisis jurídico del derecho de 1815.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-deshumanizacion-justicia",
    "title": "Las metáforas de enfermedad o maleza pueden deshumanizar al acusado",
    "statement": "Renée recuerda que el objeto de esa descripción es una persona. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 6 · El sustituto del procurador del rey",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo el lenguaje despersonalizador facilita decisiones que ignoran dignidad?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          115988,
          117162
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Renée recuerda que el objeto de esa descripción es una persona.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-venganza-institucional",
    "title": "La función punitiva puede interpretarse como reparación o venganza",
    "statement": "Villefort distingue reparar de vengar al hablar de su función. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 6 · El sustituto del procurador del rey",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir reparación, prevención, retribución y venganza?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          105766,
          106934
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort distingue reparar de vengar al hablar de su función.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-doble-audiencia",
    "title": "Las promesas pueden adaptarse a audiencias con intereses diferentes",
    "statement": "Villefort promete severidad ante la marquesa mientras sugiere indulgencia a Renée. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 6 · El sustituto del procurador del rey",
      "exactQuote": false
    },
    "inquiry": "¿Cómo evaluar compromisos ante expectativas incompatibles?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          116890,
          117431
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort promete severidad ante la marquesa mientras sugiere indulgencia a Renée.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-severidad-seguridad",
    "title": "La seguridad del Estado no elimina la exigencia de proporcionalidad",
    "statement": "La marquesa invoca la estabilidad del trono frente a la petición de clemencia. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 6 · El sustituto del procurador del rey",
      "exactQuote": false
    },
    "inquiry": "¿Qué garantías deben acompañar medidas justificadas por seguridad?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          116522,
          117431
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La marquesa invoca la estabilidad del trono frente a la petición de clemencia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-anacronismo-interno",
    "title": "La cronología interna de una fuente literaria puede revelar anacronismos",
    "statement": "El diálogo menciona la Santa Alianza antes de la fecha de su firma indicada por la propia nota. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 6 · El sustituto del procurador del rey",
      "exactQuote": false
    },
    "inquiry": "¿Cómo contrastar tiempo narrativo y cronología documental?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          104465,
          105630
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El diálogo menciona la Santa Alianza antes de la fecha de su firma indicada por la propia nota.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-conflicto-imparcialidad",
    "title": "Un conflicto de interés personal puede alterar la valoración judicial de una evidencia",
    "statement": "Villefort cambia su decisión de liberar al acusado cuando descubre que el destinatario es su padre. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 7 · El interrogatorio",
      "exactQuote": false
    },
    "inquiry": "¿Qué mecanismos de abstención, revisión y trazabilidad protegen la imparcialidad?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          136562,
          137754
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort cambia su decisión de liberar al acusado cuando descubre que el destinatario es su padre.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-destruccion-prueba",
    "title": "Destruir evidencia puede impedir revisar independientemente una decisión",
    "statement": "Villefort destruye el documento decisivo y mantiene al acusado retenido. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 7 · El interrogatorio",
      "exactQuote": false
    },
    "inquiry": "¿Cómo proteger la conservación de documentos necesarios para controlar decisiones?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          137764,
          138938
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort destruye el documento decisivo y mantiene al acusado retenido.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-custodia-evidencia",
    "title": "La custodia de evidencia requiere distinguir recepción, examen y disposición",
    "statement": "El comisario informa de documentos incautados y el sustituto localiza y elimina una carta. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 7 · El interrogatorio",
      "exactQuote": false
    },
    "inquiry": "¿Qué controles permiten reconstruir la trayectoria de una evidencia?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          119293,
          120463
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El comisario informa de documentos incautados y el sustituto localiza y elimina una carta.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-hechos-intencion-politica",
    "title": "Transportar un documento no demuestra conocer su contenido ni compartir su finalidad",
    "statement": "Edmond reconoce transporte pero declara desconocer contenido; posesión, conocimiento e intención son cuestiones distintas. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 7 · El interrogatorio",
      "exactQuote": false
    },
    "inquiry": "¿Qué prueba permite inferir conocimiento o intención además de posesión?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          134739,
          135923
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond reconoce transporte pero declara desconocer contenido; posesión, conocimiento e intención son cuestiones distintas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-sesgo-lenguaje",
    "title": "Una expresión ambigua puede interpretarse como afiliación cuando existe sesgo previo",
    "statement": "Villefort toma una expresión colectiva de Morrel como posible indicio de sociedad secreta. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 7 · El interrogatorio",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir expresión ordinaria y señal informativa de afiliación?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          121825,
          123015
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort toma una expresión colectiva de Morrel como posible indicio de sociedad secreta.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-impresion-prejuicio",
    "title": "Una regla general de desconfianza puede desplazar indebidamente una valoración inicial",
    "statement": "Villefort reprime una impresión favorable en nombre de una máxima política; tampoco el aspecto físico prueba inocencia. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 7 · El interrogatorio",
      "exactQuote": false
    },
    "inquiry": "¿Cómo evitar que intuiciones y prejuicios sustituyan evidencia verificable?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          123417,
          124608
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort reprime una impresión favorable en nombre de una máxima política; tampoco el aspecto físico prueba inocencia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-empatia-semejanza",
    "title": "La semejanza biográfica puede aumentar empatía sin garantizar imparcialidad",
    "statement": "Ambos celebraban su compromiso; la coincidencia favorece simpatía inicial. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 7 · El interrogatorio",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo identificarse con otra persona mejora trato y cuándo introduce favoritismo?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          125308,
          126496
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Ambos celebraban su compromiso; la coincidencia favorece simpatía inicial.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-elocuencia-autoimagen",
    "title": "La búsqueda de imagen elocuente puede competir con el propósito de una conversación institucional",
    "statement": "Villefort imagina su discurso social mientras el acusado espera. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 7 · El interrogatorio",
      "exactQuote": false
    },
    "inquiry": "¿Cómo afecta la reputación del decisor a la atención prestada al evaluado?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          125788,
          126974
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort imagina su discurso social mientras el acusado espera.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-rivalidad-inadvertida",
    "title": "El éxito personal no garantiza identificar los intereses adversos",
    "statement": "Edmond minimiza la posibilidad de tener enemigos; Villefort señala la posible envidia. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 7 · El interrogatorio",
      "exactQuote": false
    },
    "inquiry": "¿Cómo reconocer conflictos sin caer en desconfianza generalizada?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          128801,
          129987
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond minimiza la posibilidad de tener enemigos; Villefort señala la posible envidia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-obediencia-limites",
    "title": "Cumplir un deber profesional no resuelve por sí solo la evaluación de sus consecuencias",
    "statement": "Edmond entiende la orden como obligación; Villefort inicialmente califica su conducta de imprudencia legítima. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 7 · El interrogatorio",
      "exactQuote": false
    },
    "inquiry": "¿Cómo ponderar deber, conocimiento disponible y consecuencias?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          132248,
          133429
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond entiende la orden como obligación; Villefort inicialmente califica su conducta de imprudencia legítima.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-secreto-interes",
    "title": "La confidencialidad puede proteger más al decisor que a quien confía en él",
    "statement": "Villefort presenta destrucción y silencio como favor mientras teme por su carrera. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 7 · El interrogatorio",
      "exactQuote": false
    },
    "inquiry": "¿Cómo evaluar si una exigencia de confidencialidad protege legítimamente al afectado?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          137986,
          139161
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort presenta destrucción y silencio como favor mientras teme por su carrera.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-gratitud-dependencia",
    "title": "La gratitud hacia una autoridad puede reducir la capacidad de cuestionarla",
    "statement": "Edmond interpreta la destrucción como favor y promete obedecer sin conocer el interés privado del sustituto. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 7 · El interrogatorio",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo una percepción de deuda moral desalienta la verificación?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          137907,
          139097
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond interpreta la destrucción como favor y promete obedecer sin conocer el interés privado del sustituto.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-crisis-oportunidad",
    "title": "Una amenaza profesional puede reinterpretarse como oportunidad de carrera",
    "statement": "Villefort pasa del temor a su ruina a considerar un posible beneficio. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 7 · El interrogatorio",
      "exactQuote": false
    },
    "inquiry": "¿Cómo cambia la gestión de crisis cuando puede generar beneficio personal?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          140234,
          140718
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort pasa del temor a su ruina a considerar un posible beneficio.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-apariencia-inocencia",
    "title": "El comportamiento afable de un acusado no constituye por sí solo prueba de inocencia",
    "statement": "La impresión favorable de Villefort se basa en parte en rostro, franqueza y afecto. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 7 · El interrogatorio",
      "exactQuote": false
    },
    "inquiry": "¿Qué sesgos aparecen al inferir culpa o inocencia por maneras y expresiones?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          127469,
          128661
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La impresión favorable de Villefort se basa en parte en rostro, franqueza y afecto.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-incertidumbre-custodia",
    "title": "La incertidumbre sobre el destino puede intensificar el sufrimiento en custodia",
    "statement": "El traslado ocurre sin explicación suficiente y Edmond pide saber adónde lo llevan. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 8 · El castillo de If",
      "exactQuote": false
    },
    "inquiry": "¿Cómo afecta la información sobre el procedimiento a percepción de control y bienestar?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          146587,
          147779
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El traslado ocurre sin explicación suficiente y Edmond pide saber adónde lo llevan.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-informacion-procedimental",
    "title": "Conocer el fundamento de una medida es distinto de recibir una promesa personal",
    "statement": "Edmond pregunta por averiguaciones y formalidades mientras el gendarme se limita a comunicar el destino. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 8 · El castillo de If",
      "exactQuote": false
    },
    "inquiry": "¿Qué información permite comprender e impugnar una decisión?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          151239,
          152411
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond pregunta por averiguaciones y formalidades mientras el gendarme se limita a comunicar el destino.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-confianza-vulnerada",
    "title": "La confianza en una autoridad puede aumentar vulnerabilidad ante su engaño",
    "statement": "Edmond interpreta las palabras del sustituto como garantía y descubre la contradicción con su encierro. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 8 · El castillo de If",
      "exactQuote": false
    },
    "inquiry": "¿Qué controles reducen dependencia excesiva de una garantía personal?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          158573,
          159769
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond interpreta las palabras del sustituto como garantía y descubre la contradicción con su encierro.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-esperanza-interpretacion",
    "title": "La esperanza puede sesgar la interpretación de señales ambiguas",
    "statement": "Edmond interpreta indicios como anuncios posibles de libertad hasta conocer su destino. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 8 · El castillo de If",
      "exactQuote": false
    },
    "inquiry": "¿Cómo afectan las expectativas positivas a interpretar información ambigua?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          147068,
          148244
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond interpreta indicios como anuncios posibles de libertad hasta conocer su destino.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-contrafactual-arrepentimiento",
    "title": "El arrepentimiento retrospectivo puede centrarse en alternativas antes inciertas",
    "statement": "Edmond imagina lo que habría podido hacer de conocer su destino; se diferencia decisión bajo incertidumbre y retrospectiva. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 8 · El castillo de If",
      "exactQuote": false
    },
    "inquiry": "¿Cómo evaluar decisiones con la información disponible entonces?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          157600,
          158785
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond imagina lo que habría podido hacer de conocer su destino; se diferencia decisión bajo incertidumbre y retrospectiva.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-aislamiento-afliccion",
    "title": "El aislamiento y la incertidumbre pueden agravar la aflicción psicológica",
    "statement": "El narrador describe insomnio, tristeza y pérdida de contacto familiar; no diagnóstico clínico. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 8 · El castillo de If",
      "exactQuote": false
    },
    "inquiry": "¿Cómo influyen aislamiento y condiciones materiales en el bienestar?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          156309,
          157489
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador describe insomnio, tristeza y pérdida de contacto familiar; no diagnóstico clínico.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-burocracia-derechos",
    "title": "El cumplimiento de reglamentos puede tensionar necesidades y vías de reclamación",
    "statement": "El carcelero invoca reglamento para negar petición de audiencia. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 8 · El castillo de If",
      "exactQuote": false
    },
    "inquiry": "¿Qué distingue restricción legítima de obstáculo que deja sin recurso?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          158992,
          160176
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El carcelero invoca reglamento para negar petición de audiencia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-incentivos-carcel",
    "title": "Los incentivos económicos del custodio pueden influir en el trato al detenido",
    "statement": "El narrador atribuye al carcelero preocupación por ingresos; no se generaliza a prisiones históricas. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 8 · El castillo de If",
      "exactQuote": false
    },
    "inquiry": "¿Cómo diseñar incentivos compatibles con dignidad y derechos?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          159486,
          160669
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador atribuye al carcelero preocupación por ingresos; no se generaliza a prisiones históricas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-etiquetado-desacuerdo",
    "title": "Etiquetar el desacuerdo como incapacidad mental puede justificar más restricciones",
    "statement": "El carcelero atribuye locura al abate y a Edmond; el traslado sigue a un conflicto. No es diagnóstico. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 8 · El castillo de If",
      "exactQuote": false
    },
    "inquiry": "¿Qué controles evitan sustituir evaluación objetiva por etiqueta?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          162486,
          163285
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El carcelero atribuye locura al abate y a Edmond; el traslado sigue a un conflicto. No es diagnóstico.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-coercion-escalada",
    "title": "Un conflicto sin canal de resolución puede escalar y producir nuevas restricciones",
    "statement": "La negativa a atender peticiones incrementa desesperación y conflicto; se agrava la reclusión. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 8 · El castillo de If",
      "exactQuote": false
    },
    "inquiry": "¿Qué vías de diálogo y revisión reducen escalada en custodia?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          156736,
          157900
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La negativa a atender peticiones incrementa desesperación y conflicto; se agrava la reclusión.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-autoconcepto-rol",
    "title": "La identidad profesional puede persistir aunque cambie la posición social",
    "statement": "Edmond apela a su identidad de marino para reclamar trato digno. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 8 · El castillo de If",
      "exactQuote": false
    },
    "inquiry": "¿Cómo afecta una pérdida abrupta de posición a identidad y trato?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          149054,
          150224
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond apela a su identidad de marino para reclamar trato digno.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-dignidad-custodia",
    "title": "Las necesidades de comunicación y dignidad van más allá de la subsistencia material",
    "statement": "El carcelero ofrece alimento y alojamiento mientras Edmond insiste en comprender y comunicar su situación. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 8 · El castillo de If",
      "exactQuote": false
    },
    "inquiry": "¿Qué garantías deben considerarse además de subsistencia?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          155358,
          156539
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El carcelero ofrece alimento y alojamiento mientras Edmond insiste en comprender y comunicar su situación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  }
];
const edges=[
  {
    "id": "r-f83-c4-001",
    "from": "idea-f83-coalicion-motivos",
    "to": "idea-f83-alianza-hostilidad",
    "kind": "relaciona",
    "note": "Distingue intereses convergentes y coordinación observada.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          66930,
          67750
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Distingue intereses convergentes y coordinación observada.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c4-002",
    "from": "idea-f83-denuncia-interesada",
    "to": "idea-f83-informacion-selectiva",
    "kind": "relaciona",
    "note": "La selección de datos se materializa en imputación.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          63472,
          64640
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La selección de datos se materializa en imputación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c4-003",
    "from": "idea-f83-denuncia-interesada",
    "to": "idea-f83-atribucion-intencion",
    "kind": "relaciona",
    "note": "Distingue hechos narrados de atribuciones sobre el fin del viaje.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          63472,
          64640
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Distingue hechos narrados de atribuciones sobre el fin del viaje.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c4-004",
    "from": "idea-f83-anonimato-atribucion",
    "to": "idea-f83-denuncia-interesada",
    "kind": "relaciona",
    "note": "Autoría y validez son cuestiones independientes.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          63472,
          64640
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Autoría y validez son cuestiones independientes.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c4-005",
    "from": "idea-f83-poder-palabra",
    "to": "idea-f83-denuncia-interesada",
    "kind": "relaciona",
    "note": "Una acusación escrita puede activar consecuencias institucionales.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          61907,
          63091
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Una acusación escrita puede activar consecuencias institucionales.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c4-006",
    "from": "idea-f83-responsabilidad-delegada",
    "to": "idea-f83-broma-negacion",
    "kind": "relaciona",
    "note": "La apariencia de broma no resuelve responsabilidad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          64924,
          66109
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La apariencia de broma no resuelve responsabilidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c4-007",
    "from": "idea-f83-objecion-ineficaz",
    "to": "idea-f83-incapacitacion-objecion",
    "kind": "relaciona",
    "note": "La vulnerabilidad limita la eficacia de la objeción.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          62342,
          63520
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La vulnerabilidad limita la eficacia de la objeción.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c4-008",
    "from": "idea-f83-incapacitacion-objecion",
    "to": "idea-f83-embriaguez-coordinacion",
    "kind": "relaciona",
    "note": "El estado del testigo incide en su intervención.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          62342,
          63520
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El estado del testigo incide en su intervención.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c4-009",
    "from": "idea-f83-riesgo-terceros",
    "to": "idea-f83-violencia-afecto",
    "kind": "relaciona",
    "note": "El perjuicio indirecto esperado restringe la elección.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          55680,
          56856
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El perjuicio indirecto esperado restringe la elección.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c4-010",
    "from": "idea-f83-falsa-compasion",
    "to": "idea-f83-instrumentalizar-celos",
    "kind": "relaciona",
    "note": "La compasión aparente oculta un interés.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          59817,
          60996
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La compasión aparente oculta un interés.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c4-011",
    "from": "idea-f83-proyeccion-odio",
    "to": "idea-f83-atribucion-intencion",
    "kind": "relaciona",
    "note": "La emoción propia no prueba intención ajena.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          59670,
          60844
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La emoción propia no prueba intención ajena.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c4-012",
    "from": "idea-f83-coalicion-motivos",
    "to": "idea-f83-responsabilidad-delegada",
    "kind": "relaciona",
    "note": "Los papeles de promotor y ejecutor difieren.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 4 · Complot",
        "characterRange": [
          66930,
          67750
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Los papeles de promotor y ejecutor difieren.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c5-001",
    "from": "idea-f83-complicidad-omision",
    "to": "idea-f83-objecion-ineficaz",
    "kind": "relaciona",
    "note": "La objeción no se traduce en revelación.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          87468,
          88639
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La objeción no se traduce en revelación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c5-002",
    "from": "idea-f83-miedo-asociacion",
    "to": "idea-f83-complicidad-omision",
    "kind": "relaciona",
    "note": "El riesgo percibido contribuye al silencio.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          87804,
          88981
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El riesgo percibido contribuye al silencio.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c5-003",
    "from": "idea-f83-culpa-desplazada",
    "to": "idea-f83-responsabilidad-delegada",
    "kind": "relaciona",
    "note": "Distingue autoría, inducción y ejecución.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          85000,
          86174
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Distingue autoría, inducción y ejecución.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c5-004",
    "from": "idea-f83-culpa-desplazada",
    "to": "idea-f83-broma-negacion",
    "kind": "relaciona",
    "note": "Son justificaciones diferentes.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          91967,
          93173
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Son justificaciones diferentes.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c5-005",
    "from": "idea-f83-explicacion-alternativa-interesada",
    "to": "idea-f83-denuncia-interesada",
    "kind": "relaciona",
    "note": "La hipótesis alternativa distrae del documento.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          85453,
          86639
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La hipótesis alternativa distrae del documento.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c5-006",
    "from": "idea-f83-beneficio-conflicto",
    "to": "idea-f83-rivalidad-estatus",
    "kind": "relaciona",
    "note": "Se materializa el beneficio esperado.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          93504,
          94187
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Se materializa el beneficio esperado.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c5-007",
    "from": "idea-f83-legitimidad-liderazgo",
    "to": "idea-f83-merito-antiguedad",
    "kind": "relaciona",
    "note": "La aceptación añade una dimensión al mérito.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          69147,
          70331
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La aceptación añade una dimensión al mérito.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c5-008",
    "from": "idea-f83-recuerdo-contextual",
    "to": "idea-f83-embriaguez-coordinacion",
    "kind": "relaciona",
    "note": "Contrasta capacidad disminuida y recuerdo posterior.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          82397,
          83581
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Contrasta capacidad disminuida y recuerdo posterior.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c5-009",
    "from": "idea-f83-solidaridad-afliccion",
    "to": "idea-f83-deber-familia",
    "kind": "relaciona",
    "note": "La adversidad vincula a los familiares.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          84439,
          85625
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La adversidad vincula a los familiares.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c5-010",
    "from": "idea-f83-fragilidad-bienestar",
    "to": "idea-f83-felicidad-atencion",
    "kind": "relaciona",
    "note": "Alegría y temor coexisten.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          74486,
          75671
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Alegría y temor coexisten.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c5-011",
    "from": "idea-f83-autoridad-rol",
    "to": "idea-f83-denuncia-interesada",
    "kind": "relaciona",
    "note": "Ejecutar la orden no valida la denuncia.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          81390,
          82583
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Ejecutar la orden no valida la denuncia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c5-012",
    "from": "idea-f83-confianza-asimetrica",
    "to": "idea-f83-beneficio-conflicto",
    "kind": "relaciona",
    "note": "El beneficiario recibe la confianza del empleador.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 5 · El banquete de compromiso",
        "characterRange": [
          93504,
          94187
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El beneficiario recibe la confianza del empleador.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c6-001",
    "from": "idea-f83-polarizacion-memoria",
    "to": "idea-f83-severidad-seguridad",
    "kind": "relaciona",
    "note": "Los agravios influyen en las exigencias de severidad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          102903,
          104072
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Los agravios influyen en las exigencias de severidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c6-002",
    "from": "idea-f83-culpa-filiacion",
    "to": "idea-f83-lealtad-performativa",
    "kind": "relaciona",
    "note": "La sospecha familiar intensifica la exhibición.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          103279,
          104461
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La sospecha familiar intensifica la exhibición.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c6-003",
    "from": "idea-f83-culpa-filiacion",
    "to": "idea-f83-miedo-asociacion",
    "kind": "relaciona",
    "note": "Distingue responsabilidad y vínculos con terceros.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          101098,
          102268
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Distingue responsabilidad y vínculos con terceros.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c6-004",
    "from": "idea-f83-patronazgo-matrimonial",
    "to": "idea-f83-lealtad-performativa",
    "kind": "relaciona",
    "note": "El apoyo puede depender de alineamiento.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          111063,
          112233
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El apoyo puede depender de alineamiento.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c6-005",
    "from": "idea-f83-justicia-combate",
    "to": "idea-f83-incentivos-procesos",
    "kind": "relaciona",
    "note": "El éxito del acusador se asocia a vencer.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          108088,
          109272
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El éxito del acusador se asocia a vencer.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c6-006",
    "from": "idea-f83-incentivos-procesos",
    "to": "idea-f83-beneficio-conflicto",
    "kind": "relaciona",
    "note": "Interés profesional como conflicto potencial.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          107530,
          108724
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Interés profesional como conflicto potencial.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c6-007",
    "from": "idea-f83-presuncion-inocencia",
    "to": "idea-f83-denuncia-interesada",
    "kind": "relaciona",
    "note": "La denuncia no implica culpabilidad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          115290,
          116462
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La denuncia no implica culpabilidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c6-008",
    "from": "idea-f83-presuncion-inocencia",
    "to": "idea-f83-autoridad-rol",
    "kind": "relaciona",
    "note": "La orden no justifica prejuzgar.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          115290,
          116462
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La orden no justifica prejuzgar.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c6-009",
    "from": "idea-f83-deshumanizacion-justicia",
    "to": "idea-f83-justicia-espectaculo",
    "kind": "relaciona",
    "note": "Ambas perspectivas desplazan atención de la persona.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          115988,
          117162
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Ambas perspectivas desplazan atención de la persona.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c6-010",
    "from": "idea-f83-venganza-institucional",
    "to": "idea-f83-justicia-combate",
    "kind": "relaciona",
    "note": "Confrontación y visión vindicativa de la pena.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          105766,
          106934
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Confrontación y visión vindicativa de la pena.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c6-011",
    "from": "idea-f83-doble-audiencia",
    "to": "idea-f83-lealtad-performativa",
    "kind": "relaciona",
    "note": "Se ajustan mensajes a expectativas.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          116890,
          117431
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Se ajustan mensajes a expectativas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c6-012",
    "from": "idea-f83-severidad-seguridad",
    "to": "idea-f83-presuncion-inocencia",
    "kind": "relaciona",
    "note": "Seguridad no elimina distinción entre acusado y culpable.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          116522,
          117431
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Seguridad no elimina distinción entre acusado y culpable.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c6-013",
    "from": "idea-f83-igualdad-retorica",
    "to": "idea-f83-polarizacion-memoria",
    "kind": "relaciona",
    "note": "El significado político emerge del antagonismo.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          99998,
          101169
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El significado político emerge del antagonismo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c6-014",
    "from": "idea-f83-anacronismo-interno",
    "to": "idea-f83-titulo-anticipado",
    "kind": "relaciona",
    "note": "Las referencias temporales exigen distinguir previsto y efectivo.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 6 · El sustituto del procurador del rey",
        "characterRange": [
          104465,
          105630
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Las referencias temporales exigen distinguir previsto y efectivo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c7-001",
    "from": "idea-f83-conflicto-imparcialidad",
    "to": "idea-f83-beneficio-conflicto",
    "kind": "relaciona",
    "note": "Aparece interés familiar y profesional del decisor.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          136562,
          137754
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Aparece interés familiar y profesional del decisor.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c7-002",
    "from": "idea-f83-conflicto-imparcialidad",
    "to": "idea-f83-presuncion-inocencia",
    "kind": "relaciona",
    "note": "La decisión requiere separar sospecha y prueba pese a intereses privados.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          137257,
          138429
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La decisión requiere separar sospecha y prueba pese a intereses privados.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c7-003",
    "from": "idea-f83-destruccion-prueba",
    "to": "idea-f83-custodia-evidencia",
    "kind": "relaciona",
    "note": "La eliminación rompe continuidad documental.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          137764,
          138938
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La eliminación rompe continuidad documental.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c7-004",
    "from": "idea-f83-destruccion-prueba",
    "to": "idea-f83-secreto-interes",
    "kind": "relaciona",
    "note": "Destrucción y secreto limitan revisión externa.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          137986,
          139161
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Destrucción y secreto limitan revisión externa.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c7-005",
    "from": "idea-f83-hechos-intencion-politica",
    "to": "idea-f83-denuncia-interesada",
    "kind": "relaciona",
    "note": "Una carta no prueba todas las afirmaciones de la acusación.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          134739,
          135923
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Una carta no prueba todas las afirmaciones de la acusación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c7-006",
    "from": "idea-f83-hechos-intencion-politica",
    "to": "idea-f83-obediencia-limites",
    "kind": "relaciona",
    "note": "El conocimiento del fin de la orden importa para valorar responsabilidad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          132248,
          133429
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El conocimiento del fin de la orden importa para valorar responsabilidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c7-007",
    "from": "idea-f83-sesgo-lenguaje",
    "to": "idea-f83-observacion-inferencia",
    "kind": "relaciona",
    "note": "Una fórmula ambigua no demuestra afiliación.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          121825,
          123015
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Una fórmula ambigua no demuestra afiliación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c7-008",
    "from": "idea-f83-impresion-prejuicio",
    "to": "idea-f83-apariencia-inocencia",
    "kind": "relaciona",
    "note": "Ni intuición favorable ni desfavorable sustituye comprobación.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          123417,
          124608
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Ni intuición favorable ni desfavorable sustituye comprobación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c7-009",
    "from": "idea-f83-empatia-semejanza",
    "to": "idea-f83-conflicto-imparcialidad",
    "kind": "relaciona",
    "note": "La simpatía inicial no resiste el interés privado.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          125308,
          126496
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La simpatía inicial no resiste el interés privado.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c7-010",
    "from": "idea-f83-elocuencia-autoimagen",
    "to": "idea-f83-justicia-combate",
    "kind": "relaciona",
    "note": "La autoimagen puede desplazar el fin del procedimiento.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          125788,
          126974
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La autoimagen puede desplazar el fin del procedimiento.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c7-011",
    "from": "idea-f83-rivalidad-inadvertida",
    "to": "idea-f83-rivalidad-estatus",
    "kind": "relaciona",
    "note": "La percepción de rivales difiere entre Edmond y Villefort.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          128801,
          129987
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La percepción de rivales difiere entre Edmond y Villefort.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c7-012",
    "from": "idea-f83-secreto-interes",
    "to": "idea-f83-confianza-asimetrica",
    "kind": "relaciona",
    "note": "El acusado ignora la motivación del decisor.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          137986,
          139161
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El acusado ignora la motivación del decisor.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c7-013",
    "from": "idea-f83-gratitud-dependencia",
    "to": "idea-f83-gratitud-deuda",
    "kind": "relaciona",
    "note": "La gratitud puede convertirse en dependencia.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          137907,
          139097
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La gratitud puede convertirse en dependencia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c7-014",
    "from": "idea-f83-crisis-oportunidad",
    "to": "idea-f83-incentivos-procesos",
    "kind": "relaciona",
    "note": "El riesgo para la carrera puede transformarse en incentivo.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          140234,
          140718
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El riesgo para la carrera puede transformarse en incentivo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c7-015",
    "from": "idea-f83-obediencia-limites",
    "to": "idea-f83-deber-riesgo",
    "kind": "relaciona",
    "note": "La obediencia de buena fe no elimina riesgo político.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 7 · El interrogatorio",
        "characterRange": [
          132248,
          133429
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La obediencia de buena fe no elimina riesgo político.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c8-001",
    "from": "idea-f83-incertidumbre-custodia",
    "to": "idea-f83-informacion-procedimental",
    "kind": "relaciona",
    "note": "Falta de información aumenta incertidumbre.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          146587,
          147779
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Falta de información aumenta incertidumbre.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c8-002",
    "from": "idea-f83-informacion-procedimental",
    "to": "idea-f83-presuncion-inocencia",
    "kind": "relaciona",
    "note": "El detenido necesita conocer el fundamento y revisión.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          151239,
          152411
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El detenido necesita conocer el fundamento y revisión.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c8-003",
    "from": "idea-f83-confianza-vulnerada",
    "to": "idea-f83-confianza-asimetrica",
    "kind": "relaciona",
    "note": "Una promesa sin controles crea expectativas erróneas.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          158573,
          159769
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Una promesa sin controles crea expectativas erróneas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c8-004",
    "from": "idea-f83-confianza-vulnerada",
    "to": "idea-f83-contrafactual-arrepentimiento",
    "kind": "relaciona",
    "note": "La decepción induce reevaluación retrospectiva.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          157600,
          158785
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La decepción induce reevaluación retrospectiva.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c8-005",
    "from": "idea-f83-esperanza-interpretacion",
    "to": "idea-f83-sesgo-lenguaje",
    "kind": "relaciona",
    "note": "Expectativas orientan señales ambiguas.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          147068,
          148244
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Expectativas orientan señales ambiguas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c8-006",
    "from": "idea-f83-aislamiento-afliccion",
    "to": "idea-f83-incertidumbre-custodia",
    "kind": "relaciona",
    "note": "Aislamiento y falta de información se acumulan.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          156309,
          157489
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Aislamiento y falta de información se acumulan.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c8-007",
    "from": "idea-f83-burocracia-derechos",
    "to": "idea-f83-autoridad-rol",
    "kind": "relaciona",
    "note": "Invocar reglamento no resuelve legitimidad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          158992,
          160176
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Invocar reglamento no resuelve legitimidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c8-008",
    "from": "idea-f83-incentivos-carcel",
    "to": "idea-f83-beneficio-conflicto",
    "kind": "relaciona",
    "note": "Intereses económicos interfieren potencialmente en custodia.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          159486,
          160669
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Intereses económicos interfieren potencialmente en custodia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c8-009",
    "from": "idea-f83-etiquetado-desacuerdo",
    "to": "idea-f83-deshumanizacion-justicia",
    "kind": "relaciona",
    "note": "La etiqueta desplaza atención de la situación concreta.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          162486,
          163285
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La etiqueta desplaza atención de la situación concreta.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c8-010",
    "from": "idea-f83-coercion-escalada",
    "to": "idea-f83-burocracia-derechos",
    "kind": "relaciona",
    "note": "Ausencia de canal de recurso contribuye a tensión.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          158992,
          160176
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Ausencia de canal de recurso contribuye a tensión.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c8-011",
    "from": "idea-f83-coercion-escalada",
    "to": "idea-f83-etiquetado-desacuerdo",
    "kind": "relaciona",
    "note": "El conflicto acaba asociado a agravamiento de encierro.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          162486,
          163285
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El conflicto acaba asociado a agravamiento de encierro.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c8-012",
    "from": "idea-f83-autoconcepto-rol",
    "to": "idea-f83-dignidad-custodia",
    "kind": "relaciona",
    "note": "El detenido reclama reconocimiento.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          149054,
          150224
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El detenido reclama reconocimiento.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c8-013",
    "from": "idea-f83-dignidad-custodia",
    "to": "idea-f83-aislamiento-afliccion",
    "kind": "relaciona",
    "note": "Provisión material y bienestar psicológico son dimensiones distintas.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          155358,
          156539
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Provisión material y bienestar psicológico son dimensiones distintas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c8-014",
    "from": "idea-f83-contrafactual-arrepentimiento",
    "to": "idea-f83-conflicto-imparcialidad",
    "kind": "relaciona",
    "note": "La pérdida de confianza surge de una decisión con intereses privados.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 8 · El castillo de If",
        "characterRange": [
          158573,
          159769
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La pérdida de confianza surge de una decisión con intereses privados.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  }
];
const enrich=[
  {
    "id": "idea-f83-alianza-hostilidad",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 4 · Complot",
      "characterRange": [
        66930,
        67750
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La convergencia hostil se transforma en redacción y recogida del documento.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-informacion-selectiva",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 4 · Complot",
      "characterRange": [
        63472,
        64640
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La acusación selecciona datos y añade alegaciones sobre correspondencia.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-instrumentalizar-celos",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 4 · Complot",
      "characterRange": [
        55680,
        56856
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Danglars adapta el discurso al propósito de Fernand.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-embriaguez-coordinacion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 4 · Complot",
      "characterRange": [
        62342,
        63520
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Caderousse objeta pero pierde capacidad de intervenir.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-violencia-afecto",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 4 · Complot",
      "characterRange": [
        55680,
        56856
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El temor por Mercédès condiciona las opciones de Fernand.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-atribucion-intencion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 4 · Complot",
      "characterRange": [
        63472,
        64640
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El itinerario no demuestra las intenciones políticas atribuidas.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-responsabilidad-delegada",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 5 · El banquete de compromiso",
      "characterRange": [
        85000,
        86174
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Caderousse recuerda la contribución de quien aconseja la acción.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-broma-negacion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 5 · El banquete de compromiso",
      "characterRange": [
        91967,
        93173
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La caracterización como broma persiste tras el arresto.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-objecion-ineficaz",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 5 · El banquete de compromiso",
      "characterRange": [
        87468,
        88639
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Considera revelar la verdad pero se abstiene.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-denuncia-interesada",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 5 · El banquete de compromiso",
      "characterRange": [
        87005,
        88177
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Coincide el motivo del arresto, sin prueba de culpabilidad.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-rivalidad-estatus",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 5 · El banquete de compromiso",
      "characterRange": [
        93504,
        94187
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Danglars consigue mando provisional.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-merito-antiguedad",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 5 · El banquete de compromiso",
      "characterRange": [
        69147,
        70331
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Los marineros celebran el nombramiento esperado.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-deber-familia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 5 · El banquete de compromiso",
      "characterRange": [
        84439,
        85625
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El padre y Mercédès se apoyan.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-felicidad-atencion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 5 · El banquete de compromiso",
      "characterRange": [
        70000,
        71176
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Los enamorados no advierten la sonrisa de Fernand.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-informacion-selectiva",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 5 · El banquete de compromiso",
      "characterRange": [
        85453,
        86639
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Danglars ofrece otra hipótesis y retiene información.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-autoridad-rol",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 6 · El sustituto del procurador del rey",
      "characterRange": [
        103427,
        104615
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Villefort justifica la severidad por profesión y circunstancias.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-beneficio-conflicto",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 6 · El sustituto del procurador del rey",
      "characterRange": [
        107530,
        108724
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La carrera crea incentivos para recibir asuntos graves.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-adulacion-merito",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 6 · El sustituto del procurador del rey",
      "characterRange": [
        111755,
        112918
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El apoyo social y político a Villefort se mezcla con la evaluación de su talento.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-denuncia-interesada",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 6 · El sustituto del procurador del rey",
      "characterRange": [
        114388,
        115569
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Una denuncia anónima activa respuesta institucional.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-miedo-asociacion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 6 · El sustituto del procurador del rey",
      "characterRange": [
        103279,
        104461
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El parentesco aumenta presión para demostrar lealtad.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-broma-negacion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 6 · El sustituto del procurador del rey",
      "characterRange": [
        114388,
        115569
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La denuncia que Danglars llama broma produce consecuencias institucionales.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-denuncia-interesada",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 7 · El interrogatorio",
      "characterRange": [
        130573,
        131741
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La posesión de una carta no acredita todas las imputaciones.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-presuncion-inocencia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 7 · El interrogatorio",
      "characterRange": [
        119241,
        120441
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El comisario reconoce desconocer la conspiración pese al arresto.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-beneficio-conflicto",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 7 · El interrogatorio",
      "characterRange": [
        140234,
        140718
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Villefort cambia al aparecer riesgo personal y vislumbra beneficio.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-justicia-combate",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 7 · El interrogatorio",
      "characterRange": [
        129504,
        130692
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La discrecionalidad se vuelve relevante tras descubrir la carta.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-culpa-filiacion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 7 · El interrogatorio",
      "characterRange": [
        136562,
        137754
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El parentesco político amenaza la carrera.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-deber-riesgo",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 7 · El interrogatorio",
      "characterRange": [
        132248,
        133429
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El transporte se explica como obediencia a una última orden.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-confianza-asimetrica",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 7 · El interrogatorio",
      "characterRange": [
        137907,
        139097
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Edmond cree recibir un favor sin conocer interés privado.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-observacion-inferencia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 7 · El interrogatorio",
      "characterRange": [
        121825,
        123015
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Villefort infiere afiliación a partir de una expresión.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-promesa-limites",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 7 · El interrogatorio",
      "characterRange": [
        137257,
        138429
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La promesa de libertad cambia tras el conflicto de intereses.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-confianza-asimetrica",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 8 · El castillo de If",
      "characterRange": [
        158573,
        159769
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La promesa contrasta con el encierro.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-autoridad-rol",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 8 · El castillo de If",
      "characterRange": [
        146587,
        147779
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Gendarme y carcelero invocan normas para restringir información.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-presuncion-inocencia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 8 · El castillo de If",
      "characterRange": [
        151239,
        152411
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El relato muestra prisión sin sentencia narrada.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-promesa-limites",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 8 · El castillo de If",
      "characterRange": [
        151369,
        152563
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Las expectativas derivadas de la promesa no se cumplen.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-destruccion-prueba",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 8 · El castillo de If",
      "characterRange": [
        147363,
        148564
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Edmond confía en la destrucción como garantía, pero no es liberado.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-orgullo-ayuda",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 8 · El castillo de If",
      "characterRange": [
        148357,
        149537
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "No expresa su necesidad de contacto por vergüenza ante los guardias.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-sufrimiento-urgencia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 8 · El castillo de If",
      "characterRange": [
        158502,
        159699
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La preocupación familiar se intensifica con la privación de contacto.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  }
];
const ids=new Map(graph.nodes.map(n=>[n.id,n]));
if(nodes.some(n=>ids.has(n.id)))throw Error("F83: idea duplicada");
for(const n of nodes)ids.set(n.id,n);
if(edges.some(e=>!ids.has(e.from)||!ids.has(e.to))||enrich.some(e=>!ids.has(e.id)))throw Error("F83: extremo inexistente");
for(const entry of enrich)ids.get(entry.id).evidence.push(entry.evidence);
graph.nodes.push(...nodes);graph.edges.push(...edges);
progress.batches.push(...[
  {
    "start": 54594,
    "end": 67750,
    "sha256": "0e83ff64a7feba1518de8a8637adf470ec91cfb8d70b1d495a794e6f9981927a",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 4 · Complot completo. Denuncia anónima, conspiración narrativa, corresponsabilidad, atribución, objeción moral y motivos divergentes."
  },
  {
    "start": 67750,
    "end": 94187,
    "sha256": "a0ead975e5d30573ac491b8456be3614446132fcfe57d8022058943e3e1a84b2",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 5 · El banquete de compromiso completo. Banquete, arresto, sospecha política, silencio bajo presión, desplazamiento de responsabilidad, mando provisional y legitimidad del liderazgo."
  },
  {
    "start": 94187,
    "end": 117431,
    "sha256": "f7f61b4608493292a40e05c49b0b6f0c64f41987189eb302205bad5ce7532ab6",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 6 · El sustituto del procurador del rey completo. Familia Saint-Méran, Noirtier, referentes históricos y anacronismo posible, incentivos judiciales, presunción de inocencia, polarización y retórica."
  },
  {
    "start": 117431,
    "end": 140718,
    "sha256": "6f13bb3f1f12d9c51fd93a9df2d906f8ad244eba8efd89d76921fcf148f141d9",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 7 · El interrogatorio completo. Interrogatorio, identificación de Gérard de Villefort, destinatario Noirtier, documentos diferenciados, conflictos de interés, destrucción de evidencia y distinción entre posesión e intención."
  },
  {
    "start": 140718,
    "end": 163285,
    "sha256": "39476f2c199cd4d1815b46ba675fa738164c6b2fceaad2826a274dad5bb272db",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 8 · El castillo de If completo. Traslado, prisión, autoridades y abate aún anónimo, incertidumbre, confianza, condiciones de custodia, etiquetado y discrepancia de fechas narrativas."
  }
]);progress.lastRead="2026-12-14";
})();

/* F83 capítulos 9–13: lectura canónica y revisión individual. */
(function(){
"use strict";
const graph=window.IDEALAB_IDEAS_GRAPH;
const progress=graph.sourceProgress["libro-conde-montecristo"];
if(!progress||progress.sha256!=="68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731"||progress.batches.at(-1).end!==163285)throw Error("F83: cursor previo no reconciliado");
const nodes=[
  {
    "id": "idea-f83-informacion-privilegiada",
    "title": "Asimetría informativa y ventaja financiera",
    "statement": "Villefort aconseja vender títulos estatales antes de divulgar una amenaza al régimen. La escena permite distinguir ventaja informativa, interés privado y deber público. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 9 · La noche de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo el uso de información no pública en beneficio privado genera conflicto de interés?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 9 · La noche de compromiso",
        "characterRange": [
          164600,
          166000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort aconseja vender títulos estatales antes de divulgar una amenaza al régimen. La escena permite distinguir ventaja informativa, interés privado y deber público.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-apropiacion-merito",
    "title": "Competencia por apropiarse del mérito de una información",
    "statement": "Villefort quiere excluir al guardasellos para recibir personalmente el reconocimiento de la noticia. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 9 · La noche de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Cómo altera la competencia por el crédito los canales institucionales de comunicación?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 9 · La noche de compromiso",
        "characterRange": [
          165900,
          167400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort quiere excluir al guardasellos para recibir personalmente el reconocimiento de la noticia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-remordimiento-reparacion",
    "title": "Sentir remordimiento no equivale a reparar un daño",
    "statement": "El narrador presenta el remordimiento del magistrado, que pese a reconocer el daño mantiene su decisión. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 9 · La noche de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Qué distingue conciencia moral, arrepentimiento y reparación efectiva?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 9 · La noche de compromiso",
        "characterRange": [
          169200,
          172500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador presenta el remordimiento del magistrado, que pese a reconocer el daño mantiene su decisión.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-inocencia-reconocida",
    "title": "La injusticia consciente difiere del error de buena fe",
    "statement": "Villefort considera justas sus condenas anteriores, pero reconoce interiormente la inocencia de Edmond; la culpa moral cambia cuando sabe que daña a quien no merece castigo. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 9 · La noche de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Cómo debe valorarse la intención frente a una equivocación judicial?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 9 · La noche de compromiso",
        "characterRange": [
          169500,
          171200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort considera justas sus condenas anteriores, pero reconoce interiormente la inocencia de Edmond; la culpa moral cambia cuando sabe que daña a quien no merece castigo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-intervencion-moral-contingente",
    "title": "Una intervención moral puede modificar una decisión aún reversible",
    "statement": "El narrador imagina que una súplica de Renée o Mercédès habría podido modificar la decisión de Villefort. Es un contrafactual literario, no una predicción comprobada. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 9 · La noche de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Qué oportunidades de rectificación existen antes de consolidar una injusticia?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 9 · La noche de compromiso",
        "characterRange": [
          170900,
          172500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador imagina que una súplica de Renée o Mercédès habría podido modificar la decisión de Villefort. Es un contrafactual literario, no una predicción comprobada.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-dolor-atencion",
    "title": "El dolor intenso puede monopolizar la atención",
    "statement": "Mercédès queda absorbida por la desaparición de Edmond y apenas percibe su entorno. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 9 · La noche de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Cómo afecta una pérdida incierta a la atención y al funcionamiento cotidiano?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 9 · La noche de compromiso",
        "characterRange": [
          172500,
          173900
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès queda absorbida por la desaparición de Edmond e apenas percibe su entorno.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-evitacion-malestar",
    "title": "Evitar el malestar no resuelve la responsabilidad pendiente",
    "statement": "Caderousse intenta atenuar la inquietud con alcohol en vez de actuar a favor de Edmond. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 9 · La noche de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo el afrontamiento evitativo prolonga un problema moral o interpersonal?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 9 · La noche de compromiso",
        "characterRange": [
          174100,
          175150
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse intenta atenuar la inquietud con alcohol en vez de actuar a favor de Edmond.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-reduccion-economica",
    "title": "Reducir el valor humano a un cálculo económico puede excluir obligaciones morales",
    "statement": "El narrador caracteriza a Danglars como alguien que subordina la consideración de las personas al cálculo de ganancias y pérdidas. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 9 · La noche de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Qué valores no deben reducirse a una única métrica de utilidad?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 9 · La noche de compromiso",
        "characterRange": [
          174850,
          175650
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador caracteriza a Danglars como alguien que subordina la consideración de las personas al cálculo de ganancias y pérdidas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-apariencia-normalidad",
    "title": "La apariencia de normalidad puede ocultar una crisis conocida",
    "statement": "Villefort modera su paso para no despertar alarma mientras prepara su viaje urgente. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Información e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 9 · La noche de compromiso",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo la gestión de la apariencia protege legítimamente la estabilidad y cuándo oculta información relevante?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 9 · La noche de compromiso",
        "characterRange": [
          167300,
          168000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort modera su paso para no despertar alarma mientras prepara su viaje urgente.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-senales-desatendidas",
    "title": "La complacencia puede llevar a desatender señales tempranas de riesgo",
    "statement": "Luis XVIII resta importancia a advertencias insistentes mientras se concentra en una tarea ajena a la crisis. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Información e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 10 · El pequeño gabinete de las Tuileries",
      "exactQuote": false
    },
    "inquiry": "¿Qué mecanismos de escalamiento evitan descartar alertas por exceso de confianza?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
        "characterRange": [
          177900,
          181300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Luis XVIII resta importancia a advertencias insistentes mientras se concentra en una tarea ajena a la crisis.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-latencia-inteligencia",
    "title": "La antigüedad de un informe condiciona su valor operativo",
    "statement": "El rey descubre que el parte tranquilizador está fechado el 20 de febrero cuando ya es 3 de marzo. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Información e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 10 · El pequeño gabinete de las Tuileries",
      "exactQuote": false
    },
    "inquiry": "¿Cómo medir la vigencia de información sobre un adversario dinámico?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
        "characterRange": [
          185800,
          187200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El rey descubre que el parte tranquilizador está fechado el 20 de febrero cuando ya es 3 de marzo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-sesgo-confirmacion-politica",
    "title": "La interpretación tranquilizadora de señales ambiguas puede reforzar expectativas previas",
    "statement": "Dandré y el rey interpretan conductas de Napoleón como signos de debilidad, pese a la advertencia alternativa de Blacas. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 10 · El pequeño gabinete de las Tuileries",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencias independientes permitirían cuestionar la interpretación dominante?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
        "characterRange": [
          181700,
          185400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dandré y el rey interpretan conductas de Napoleón como signos de debilidad, pese a la advertencia alternativa de Blacas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-denuncias-incentivo",
    "title": "Los incentivos de los informantes pueden reducir la calidad de las denuncias",
    "statement": "Dandré atribuye numerosas denuncias a la expectativa de obtener recompensa y a conjeturas sin corroborar. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Información e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 10 · El pequeño gabinete de las Tuileries",
      "exactQuote": false
    },
    "inquiry": "¿Cómo separar incentivos, fiabilidad de la fuente y verificación de una alerta?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
        "characterRange": [
          186400,
          187450
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dandré atribuye numerosas denuncias a la expectativa de obtener recompensa y a conjeturas sin corroborar.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-persistencia-alerta",
    "title": "La persistencia de una advertencia no demuestra su verdad, pero justifica evaluarla",
    "statement": "Blacas mantiene su advertencia y solicita que el rey interrogue directamente al informante pese a la discrepancia con el ministro. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 10 · El pequeño gabinete de las Tuileries",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo debe investigarse una hipótesis minoritaria por su gravedad potencial?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
        "characterRange": [
          178000,
          187900
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Blacas mantiene su advertencia y solicita que el rey interrogue directamente al informante pese a la discrepancia con el ministro.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-acceso-jerarquia",
    "title": "El protocolo jerárquico puede demorar la llegada de información crítica",
    "statement": "La recomendación y la orden real permiten a Villefort superar barreras de acceso y etiqueta. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 10 · El pequeño gabinete de las Tuileries",
      "exactQuote": false
    },
    "inquiry": "¿Qué canales extraordinarios de escalamiento conservan control sin introducir demoras indebidas?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
        "characterRange": [
          187700,
          190800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La recomendación y la orden real permiten a Villefort superar barreras de acceso y etiqueta.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-reputacion-informante",
    "title": "La reputación del informante puede cambiar la receptividad ante una misma alerta",
    "statement": "El rey cambia de actitud cuando conoce la identidad de Villefort, a quien considera ambicioso y capaz. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 10 · El pequeño gabinete de las Tuileries",
      "exactQuote": false
    },
    "inquiry": "¿Cómo ponderar credibilidad sin confundir reputación con validez del contenido?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
        "characterRange": [
          188400,
          190000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El rey cambia de actitud cuando conoce la identidad de Villefort, a quien considera ambicioso y capaz.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-prediccion-condicional",
    "title": "Una previsión de crisis debe distinguir hipótesis, probabilidades y hechos conocidos",
    "statement": "Villefort enumera destinos posibles de Napoleón; el rey proyecta respuestas políticas y apoyo popular sin disponer aún de confirmación. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 10 · El pequeño gabinete de las Tuileries",
      "exactQuote": false
    },
    "inquiry": "¿Qué supuestos deberían explicitarse antes de tratar un escenario como resultado seguro?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
        "characterRange": [
          191500,
          195433
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort enumera destinos posibles de Napoleón; el rey proyecta respuestas políticas y apoyo popular sin disponer aún de confirmación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-omision-version",
    "title": "Una comunicación puede ser parcialmente correcta y seguir siendo engañosa por omisión",
    "statement": "Villefort informa de la amenaza mientras oculta la carta y su destinatario e introduce imputaciones contra Edmond que contradicen la escena del interrogatorio. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Información e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 10 · El pequeño gabinete de las Tuileries",
      "exactQuote": false
    },
    "inquiry": "¿Qué información ausente alteraría sustancialmente la interpretación del destinatario?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
        "characterRange": [
          191200,
          194000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort informa de la amenaza mientras oculta la carta y su destinatario e introduce imputaciones contra Edmond que contradicen la escena del interrogatorio.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-medio-velocidad",
    "title": "La velocidad del canal no garantiza que exista información fiable que transmitir",
    "statement": "Luis XVIII contrasta el viaje urgente con la velocidad del telégrafo sin considerar el acceso a la información que posee el mensajero. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Información e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 10 · El pequeño gabinete de las Tuileries",
      "exactQuote": false
    },
    "inquiry": "¿Qué parte de la latencia corresponde a detección, análisis, transmisión y decisión?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
        "characterRange": [
          187400,
          188300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Luis XVIII contrasta el viaje urgente con la velocidad del telégrafo sin considerar el acceso a la información que posee el mensajero.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-fallo-no-traicion",
    "title": "Un fallo institucional no demuestra automáticamente traición",
    "statement": "Blacas diferencia la incapacidad colectiva para anticipar la crisis de una traición intencional de Dandré. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 11 · El ogro de Córcega",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencia distingue negligencia, incapacidad y actuación deliberada?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 11 · El ogro de Córcega",
        "characterRange": [
          196800,
          197800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Blacas diferencia la incapacidad colectiva para anticipar la crisis de una traición intencional de Dandré.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-recursos-resultados",
    "title": "Disponer de recursos de inteligencia no garantiza anticipación eficaz",
    "statement": "El rey contrapone el aparato policial y sus recursos con el aviso de un magistrado que carecía de ellos. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Información e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 11 · El ogro de Córcega",
      "exactQuote": false
    },
    "inquiry": "¿Qué métricas de calidad y capacidad analítica complementan el presupuesto de inteligencia?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 11 · El ogro de Córcega",
        "characterRange": [
          200000,
          202500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El rey contrapone el aparato policial y sus recursos con el aviso de un magistrado que carecía de ellos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-ceguera-colectiva",
    "title": "Los fallos de anticipación pueden ser compartidos por una organización",
    "statement": "Blacas reconoce una ceguera común, y Luis XVIII atribuye la crisis a incapacidad de quienes lo rodean. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Información e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 11 · El ogro de Córcega",
      "exactQuote": false
    },
    "inquiry": "¿Cómo identificar causas sistémicas sin disolver responsabilidades individuales?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 11 · El ogro de Córcega",
        "characterRange": [
          196800,
          202500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Blacas reconoce una ceguera común, y Luis XVIII atribuye la crisis a incapacidad de quienes lo rodean.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-ridiculo-legitimidad",
    "title": "Una sorpresa política puede deteriorar legitimidad a través de la percepción pública de incompetencia",
    "statement": "Luis XVIII teme la pérdida de poder y el ridículo que acompaña a haber sido sorprendido. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Sociedad",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 11 · El ogro de Córcega",
      "exactQuote": false
    },
    "inquiry": "¿Qué diferencia hay entre fracaso operativo y pérdida reputacional?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 11 · El ogro de Córcega",
        "characterRange": [
          199700,
          201300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Luis XVIII teme la pérdida de poder y el ridículo que acompaña a haber sido sorprendido.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-modestia-estrategica",
    "title": "La modestia estratégica puede proteger relaciones de poder",
    "statement": "Villefort reduce públicamente su mérito y defiende a Dandré para no crear un adversario capaz de investigar su secreto. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 11 · El ogro de Córcega",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo la moderación del propio mérito es generosidad y cuándo una estrategia de autoprotección?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 11 · El ogro de Córcega",
        "characterRange": [
          201900,
          204500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort reduce públicamente su mérito y defiende a Dandré para no crear un adversario capaz de investigar su secreto.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-pista-no-resolucion",
    "title": "Localizar una pista no equivale a esclarecer un delito",
    "statement": "El rey critica una investigación que presenta la existencia de una pista como si implicara haber resuelto el caso. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 11 · El ogro de Córcega",
      "exactQuote": false
    },
    "inquiry": "¿Qué hitos probatorios separan una línea de investigación de una conclusión acreditada?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 11 · El ogro de Córcega",
        "characterRange": [
          204500,
          207800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El rey critica una investigación que presenta la existencia de una pista como si implicara haber resuelto el caso.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-hipotesis-muerte",
    "title": "Un hallazgo permite varias hipótesis sobre una muerte sin demostrar por sí mismo su causa",
    "statement": "Dandré presenta la muerte de Quesnel como posible asesinato frente a la interpretación inicial de suicidio; la reunión y las descripciones son indicios. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 11 · El ogro de Córcega",
      "exactQuote": false
    },
    "inquiry": "¿Qué pruebas permitirían discriminar entre hipótesis alternativas?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 11 · El ogro de Córcega",
        "characterRange": [
          204500,
          207200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dandré presenta la muerte de Quesnel como posible asesinato frente a la interpretación inicial de suicidio; la reunión y las descripciones son indicios.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-premio-informacion",
    "title": "Recompensar una alerta acertada sin examinar su procedencia puede incentivar versiones interesadas",
    "statement": "Villefort recibe una condecoración por el aviso, aunque el lector conoce su versión distorsionada del caso Dantès. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 11 · El ogro de Córcega",
      "exactQuote": false
    },
    "inquiry": "¿Cómo evaluar tanto el resultado de una alerta como la integridad del proceso que la produjo?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 11 · El ogro de Córcega",
        "characterRange": [
          207800,
          210300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort recibe una condecoración por el aviso, aunque el lector conoce su versión distorsionada del caso Dantès.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-responsabilidad-politica-penal",
    "title": "La filiación política de un presunto autor no sustituye la investigación de un delito",
    "statement": "El rey exige castigar un eventual homicidio con independencia del bando político de sus responsables. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 11 · El ogro de Córcega",
      "exactQuote": false
    },
    "inquiry": "¿Qué garantías aseguran que el juicio no dependa de afinidad política?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 11 · El ogro de Córcega",
        "characterRange": [
          206300,
          207200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El rey exige castigar un eventual homicidio con independencia del bando político de sus responsables.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-instrumentalizacion-persona",
    "title": "Reducir a las personas a obstáculos políticos facilita justificar su eliminación",
    "statement": "Noirtier subordina la vida individual a intereses e ideas políticas y discute si la muerte del general debe calificarse de asesinato. Se analiza su razonamiento, no se lo legitima. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 12 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿Qué principios de dignidad y responsabilidad limitan la razón de Estado?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 12 · El padre y el hijo",
        "characterRange": [
          216700,
          218500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Noirtier subordina la vida individual a intereses e ideas políticas y discute si la muerte del general debe calificarse de asesinato. Se analiza su razonamiento, no se lo legitima.",
        "verifiedFromCanonical": true,
        "speaker": "Noirtier (personaje ficticio)"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-doble-rasero-politico",
    "title": "La misma violencia puede recibir juicios diferentes según el bando que la ejerce",
    "statement": "Noirtier contrapone la persecución de sus adversarios con las ejecuciones promovidas por su hijo y plantea represalias. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 12 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿Cómo formular criterios morales y jurídicos independientes de la afiliación política?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 12 · El padre y el hijo",
        "characterRange": [
          216700,
          218500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Noirtier contrapone la persecución de sus adversarios con las ejecuciones promovidas por su hijo y plantea represalias.",
        "verifiedFromCanonical": true,
        "speaker": "Noirtier (personaje ficticio)"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-interes-vinculo-familiar",
    "title": "La protección familiar puede surgir de intereses profesionales convergentes",
    "statement": "Noirtier interpreta la destrucción de la carta como protección simultánea de su seguridad y de la carrera de Villefort. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 12 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿Cómo separar afecto, obligación familiar e incentivo instrumental?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 12 · El padre y el hijo",
        "characterRange": [
          214400,
          216400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Noirtier interpreta la destrucción de la carta como protección simultánea de su seguridad y de la carrera de Villefort.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-redes-informales-inteligencia",
    "title": "Una red informal motivada puede competir con los canales oficiales de información",
    "statement": "Noirtier contrasta los recursos económicos del poder con la adhesión política de sus redes y afirma disponer de información comparable. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Información e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 12 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿Qué factores de cobertura, motivación y verificación explican el rendimiento de redes formales e informales?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 12 · El padre y el hijo",
        "characterRange": [
          218700,
          221200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Noirtier contrasta los recursos económicos del poder con la adhesión política de sus redes y afirma disponer de información comparable.",
        "verifiedFromCanonical": true,
        "speaker": "Noirtier (personaje ficticio)"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-adhesion-ambicion",
    "title": "La adhesión política puede incluir expectativas de recompensa futura",
    "statement": "Noirtier vincula la adhesión de quienes esperan recuperar el poder con su ambición. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 12 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir convicción ideológica, lealtad personal e interés por recompensas?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 12 · El padre y el hijo",
        "characterRange": [
          219000,
          221200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Noirtier vincula la adhesión de quienes esperan recuperar el poder con su ambición.",
        "verifiedFromCanonical": true,
        "speaker": "Noirtier (personaje ficticio)"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-denominacion-legitimidad",
    "title": "Las denominaciones políticas pueden expresar y reforzar percepciones de legitimidad",
    "statement": "Noirtier contrapone las etiquetas peyorativas y honoríficas usadas para Napoleón en distintas ciudades como representación del cambio de apoyo político; no se confirma su distribución real. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Información e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 12 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿Cómo cambia la percepción de un actor cuando cambia la etiqueta empleada?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 12 · El padre y el hijo",
        "characterRange": [
          222700,
          224200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Noirtier contrapone las etiquetas peyorativas y honoríficas usadas para Napoleón en distintas ciudades como representación del cambio de apoyo político; no se confirma su distribución real.",
        "verifiedFromCanonical": true,
        "speaker": "Noirtier (personaje ficticio)"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-pronostico-disenso",
    "title": "Pronósticos divergentes pueden revelar supuestos incompatibles sobre el apoyo popular",
    "statement": "Padre e hijo predicen reacciones opuestas de las ciudades y del ejército ante Napoleón. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 12 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿Qué indicadores observables y criterios de actualización permiten comparar ambas previsiones?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 12 · El padre y el hijo",
        "characterRange": [
          218000,
          220000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Padre e hijo predicen reacciones opuestas de las ciudades y del ejército ante Napoleón.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-cambio-identidad-poder",
    "title": "La alternancia de poder puede volver valiosa una alianza antes comprometida",
    "statement": "Noirtier prevé que el cambio de régimen permitirá devolver a su hijo la protección recibida. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 12 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿En qué circunstancias las relaciones transversales funcionan como seguro político?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 12 · El padre y el hijo",
        "characterRange": [
          222700,
          225200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Noirtier prevé que el cambio de régimen permitirá devolver a su hijo la protección recibida.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-testimonio-interesado",
    "title": "La versión de un participante con interés propio necesita corroboración independiente",
    "statement": "Noirtier admite la reunión pero sostiene que Quesnel salió libre; su relato no basta para decidir qué ocurrió después. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 12 · El padre y el hijo",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencia independiente podría corroborar o refutar la versión?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 12 · El padre y el hijo",
        "characterRange": [
          216700,
          218500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Noirtier admite la reunión pero sostiene que Quesnel salió libre; su relato no basta para decidir qué ocurrió después.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-legalidad-regimen",
    "title": "Una alternancia de régimen puede cambiar la valoración política de la misma conducta",
    "statement": "Morrel sostiene que contactos antes considerados incriminatorios se vuelven meritorios bajo Napoleón; ello plantea la diferencia entre legalidad, justicia y conveniencia política. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 13 · Los Cien Días",
      "exactQuote": false
    },
    "inquiry": "¿Qué garantías impiden que una conducta cambie arbitrariamente de valoración según el gobierno?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          231000,
          235000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Morrel sostiene que contactos antes considerados incriminatorios se vuelven meritorios bajo Napoleón; ello plantea la diferencia entre legalidad, justicia y conveniencia política.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-seguro-politico",
    "title": "Los vínculos con bandos rivales pueden proteger una carrera ante la alternancia política",
    "statement": "Noirtier protege a Villefort bajo Napoleón, mientras el matrimonio con Renée sería ventajoso si retornase Luis XVIII. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 13 · Los Cien Días",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se distingue diversificación relacional de oportunismo y conflicto de interés?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          226300,
          230000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Noirtier protege a Villefort bajo Napoleón, mientras el matrimonio con Renée sería ventajoso si retornase Luis XVIII.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-adaptacion-discurso",
    "title": "Adaptar el discurso al régimen vigente puede preservar poder sin cambiar convicciones",
    "statement": "Villefort explica a Morrel que las victorias de Napoleón han modificado su juicio de legitimidad, mientras oculta su interés por mantener a Edmond preso. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 13 · Los Cien Días",
      "exactQuote": false
    },
    "inquiry": "¿Qué conductas permiten distinguir una conversión sincera de una adaptación interesada?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          233000,
          235000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort explica a Morrel que las victorias de Napoleón han modificado su juicio de legitimidad, mientras oculta su interés por mantener a Edmond preso.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-ritual-dominacion",
    "title": "Los rituales de autoridad pueden preservar asimetrías incluso tras un cambio político",
    "statement": "Villefort hace esperar a Morrel y mantiene una actitud distante que resta fuerza a su interlocutor pese a la posición política favorable de este. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Sociedad",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 13 · Los Cien Días",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo las formalidades organizativas funcionan como instrumentos de subordinación?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          229500,
          232100
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort hace esperar a Morrel y mantiene una actitud distante que resta fuerza a su interlocutor pese a la posición política favorable de este.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-apariencia-colaboracion",
    "title": "La apariencia de colaboración puede neutralizar una reclamación legítima",
    "statement": "Villefort dicta y certifica una petición que promete remitir, pero la guarda para impedir que comprometa sus intereses. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Información e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 13 · Los Cien Días",
      "exactQuote": false
    },
    "inquiry": "¿Qué controles de trazabilidad y confirmación de recepción impiden esta clase de bloqueo?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          237000,
          240200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort dicta y certifica una petición que promete remitir, pero la guarda para impedir que comprometa sus intereses.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-opacidad-registro",
    "title": "La falta de trazabilidad de una detención dificulta la rendición de cuentas",
    "statement": "Villefort sostiene que la detención política puede excluirse de los registros y el paradero de Dantès permanece desconocido para Morrel. La descripción institucional necesita corroboración histórica. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 13 · Los Cien Días",
      "exactQuote": false
    },
    "inquiry": "¿Qué requisitos de registro, acceso y revisión protegen los derechos del detenido?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          233000,
          237574
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort sostiene que la detención política puede excluirse de los registros y el paradero de Dantès permanece desconocido para Morrel. La descripción institucional necesita corroboración histórica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-continuidad-institucional",
    "title": "Regímenes políticamente opuestos pueden conservar prácticas institucionales semejantes",
    "statement": "Villefort afirma que los gobiernos sucesivos reproducen mecanismos penitenciarios anteriores. Es una tesis de un personaje, no una conclusión histórica verificada. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 13 · Los Cien Días",
      "exactQuote": false
    },
    "inquiry": "¿Qué comparación normativa y empírica permite comprobar continuidad y cambio entre regímenes?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          236000,
          237574
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort afirma que los gobiernos sucesivos reproducen mecanismos penitenciarios anteriores. Es una tesis de un personaje, no una conclusión histórica verificada.",
        "verifiedFromCanonical": true,
        "speaker": "Villefort (personaje ficticio)"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-escalada-compromiso",
    "title": "Las consecuencias de una decisión anterior pueden incentivar perseverar en ella",
    "statement": "El narrador indica que Villefort ha avanzado demasiado en la injusticia para estar dispuesto a retroceder y sigue ocultando el caso. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 13 · Los Cien Días",
      "exactQuote": false
    },
    "inquiry": "¿Qué mecanismos de revisión permiten corregir decisiones pese a costes reputacionales y personales?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          238000,
          240200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador indica que Villefort ha avanzado demasiado en la injusticia para estar dispuesto a retroceder y sigue ocultando el caso.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-resultado-azar",
    "title": "Un resultado favorable por azar no valida la calidad ni la moralidad de la decisión",
    "statement": "La acusación de Danglars coincide fortuitamente con el retorno de Napoleón y él atribuye la coincidencia a la Providencia. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 13 · Los Cien Días",
      "exactQuote": false
    },
    "inquiry": "¿Cómo evitar que un acierto casual justifique retrospectivamente una decisión injustificada?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          240900,
          242200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La acusación de Danglars coincide fortuitamente con el retorno de Napoleón y él atribuye la coincidencia a la Providencia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-autojustificacion",
    "title": "Una narrativa de autojustificación puede ocultar motivaciones moralmente problemáticas",
    "statement": "El narrador presenta a Fernand elaborando una justificación para la violencia contra su rival y engañándose sobre sus propios propósitos. No constituye diagnóstico. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 13 · Los Cien Días",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir explicación de una conducta, racionalización y justificación moral?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          242500,
          244100
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador presenta a Fernand elaborando una justificación para la violencia contra su rival y engañándose sobre sus propios propósitos. No constituye diagnóstico.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-gratitud-no-amor",
    "title": "La gratitud hacia alguien no implica reciprocidad romántica",
    "statement": "Mercédès expresa afecto amistoso y gratitud a Fernand, quien interpreta esas muestras como esperanza de una futura unión. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 13 · Los Cien Días",
      "exactQuote": false
    },
    "inquiry": "¿Qué señales distinguen gratitud, amistad, dependencia y consentimiento afectivo?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          243300,
          245100
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Mercédès expresa afecto amistoso y gratitud a Fernand, quien interpreta esas muestras como esperanza de una futura unión.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-convicciones-resiliencia",
    "title": "Las convicciones personales pueden ofrecer un límite frente a la desesperación",
    "statement": "El narrador atribuye a la religión de Mercédès un papel protector ante su desesperación. No permite generalizar eficacia clínica. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 13 · Los Cien Días",
      "exactQuote": false
    },
    "inquiry": "¿Qué recursos personales y sociales favorecen la resiliencia en situaciones de pérdida?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          245000,
          246334
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador atribuye a la religión de Mercédès un papel protector ante su desesperación. No permite generalizar eficacia clínica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-solidaridad-riesgo",
    "title": "La solidaridad puede exigir asumir un coste reputacional o político",
    "statement": "Morrel ayuda al padre de Edmond cuando hacerlo puede interpretarse como apoyo a un supuesto adversario político. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 13 · Los Cien Días",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir solidaridad de mera beneficencia cuando existen costes personales?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          245700,
          246334
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Morrel ayuda al padre de Edmond cuando hacerlo puede interpretarse como apoyo a un supuesto adversario político.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  }
];
const edges=[
  {
    "id": "r-f83-c9-001",
    "from": "idea-f83-informacion-privilegiada",
    "to": "idea-f83-conflicto-imparcialidad",
    "kind": "relaciona",
    "note": "El interés privado puede entrar en tensión con el deber del cargo.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 9 · La noche de compromiso",
        "characterRange": [
          164600,
          166000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El interés privado puede entrar en tensión con el deber del cargo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c9-002",
    "from": "idea-f83-apropiacion-merito",
    "to": "idea-f83-informacion-selectiva",
    "kind": "ejemplifica",
    "note": "La retención de información preserva el reconocimiento personal.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 9 · La noche de compromiso",
        "characterRange": [
          165900,
          167400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La retención de información preserva el reconocimiento personal.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c9-003",
    "from": "idea-f83-remordimiento-reparacion",
    "to": "idea-f83-inocencia-reconocida",
    "kind": "relaciona",
    "note": "La conciencia de la inocencia hace visible la distancia entre culpa y corrección.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 9 · La noche de compromiso",
        "characterRange": [
          169500,
          172500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La conciencia de la inocencia hace visible la distancia entre culpa y corrección.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c9-004",
    "from": "idea-f83-intervencion-moral-contingente",
    "to": "idea-f83-remordimiento-reparacion",
    "kind": "matiza",
    "note": "El contrafactual del narrador señala una ocasión de rectificación, no su resultado real.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 9 · La noche de compromiso",
        "characterRange": [
          170900,
          172500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El contrafactual del narrador señala una ocasión de rectificación, no su resultado real.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c9-005",
    "from": "idea-f83-evitacion-malestar",
    "to": "idea-f83-complicidad-omision",
    "kind": "ejemplifica",
    "note": "Evitar el malestar deja sin corregir la contribución al daño.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 9 · La noche de compromiso",
        "characterRange": [
          174100,
          175150
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Evitar el malestar deja sin corregir la contribución al daño.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c9-006",
    "from": "idea-f83-reduccion-economica",
    "to": "idea-f83-interes-empatia",
    "kind": "ejemplifica",
    "note": "La caracterización de Danglars extrema la tensión entre interés y empatía.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 9 · La noche de compromiso",
        "characterRange": [
          174850,
          175650
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La caracterización de Danglars extrema la tensión entre interés y empatía.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c9-007",
    "from": "idea-f83-dolor-atencion",
    "to": "idea-f83-incertidumbre-custodia",
    "kind": "relaciona",
    "note": "La incertidumbre alcanza también a allegados sin noticias.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 9 · La noche de compromiso",
        "characterRange": [
          172500,
          173900
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La incertidumbre alcanza también a allegados sin noticias.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c9-008",
    "from": "idea-f83-apariencia-normalidad",
    "to": "idea-f83-secreto-interes",
    "kind": "relaciona",
    "note": "La conducta externa evita revelar una situación conocida por el magistrado.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 9 · La noche de compromiso",
        "characterRange": [
          167300,
          168000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La conducta externa evita revelar una situación conocida por el magistrado.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c10-001",
    "from": "idea-f83-senales-desatendidas",
    "to": "idea-f83-latencia-inteligencia",
    "kind": "relaciona",
    "note": "La confianza en datos desactualizados agrava el riesgo de ignorar alertas.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
        "characterRange": [
          185800,
          187200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La confianza en datos desactualizados agrava el riesgo de ignorar alertas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c10-002",
    "from": "idea-f83-sesgo-confirmacion-politica",
    "to": "idea-f83-senales-desatendidas",
    "kind": "ejemplifica",
    "note": "La interpretación de debilidad refuerza el descarte de una hipótesis rival.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
        "characterRange": [
          181700,
          185400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La interpretación de debilidad refuerza el descarte de una hipótesis rival.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c10-003",
    "from": "idea-f83-persistencia-alerta",
    "to": "idea-f83-sesgo-confirmacion-politica",
    "kind": "objecion",
    "note": "La insistencia de Blacas mantiene abierta una interpretación que el rey da por improbable.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
        "characterRange": [
          178000,
          187900
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La insistencia de Blacas mantiene abierta una interpretación que el rey da por improbable.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c10-004",
    "from": "idea-f83-denuncias-incentivo",
    "to": "idea-f83-denuncia-interesada",
    "kind": "relaciona",
    "note": "La recompensa esperada puede afectar el motivo de una imputación sin determinar su veracidad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
        "characterRange": [
          186400,
          187450
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La recompensa esperada puede afectar el motivo de una imputación sin determinar su veracidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c10-005",
    "from": "idea-f83-acceso-jerarquia",
    "to": "idea-f83-medio-velocidad",
    "kind": "relaciona",
    "note": "La eficacia del aviso depende de detección, transmisión y acceso al decisor.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
        "characterRange": [
          187400,
          190800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La eficacia del aviso depende de detección, transmisión y acceso al decisor.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c10-006",
    "from": "idea-f83-reputacion-informante",
    "to": "idea-f83-observacion-inferencia",
    "kind": "matiza",
    "note": "La identidad percibida no demuestra la exactitud de la información.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
        "characterRange": [
          188400,
          190000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La identidad percibida no demuestra la exactitud de la información.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c10-007",
    "from": "idea-f83-prediccion-condicional",
    "to": "idea-f83-latencia-inteligencia",
    "kind": "relaciona",
    "note": "La calidad temporal del dato limita las previsiones de evolución.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
        "characterRange": [
          191500,
          195433
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La calidad temporal del dato limita las previsiones de evolución.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c10-008",
    "from": "idea-f83-omision-version",
    "to": "idea-f83-informacion-selectiva",
    "kind": "ejemplifica",
    "note": "Una noticia acertada puede encubrir información decisiva.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
        "characterRange": [
          191200,
          194000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Una noticia acertada puede encubrir información decisiva.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c10-009",
    "from": "idea-f83-omision-version",
    "to": "idea-f83-conflicto-imparcialidad",
    "kind": "ejemplifica",
    "note": "El interés familiar explica la distorsión del relato del interrogatorio.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
        "characterRange": [
          192400,
          194000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El interés familiar explica la distorsión del relato del interrogatorio.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c11-001",
    "from": "idea-f83-fallo-no-traicion",
    "to": "idea-f83-ceguera-colectiva",
    "kind": "relaciona",
    "note": "Blacas interpreta el fallo como ceguera antes que deslealtad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 11 · El ogro de Córcega",
        "characterRange": [
          196800,
          197800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Blacas interpreta el fallo como ceguera antes que deslealtad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c11-002",
    "from": "idea-f83-recursos-resultados",
    "to": "idea-f83-latencia-inteligencia",
    "kind": "relaciona",
    "note": "La capacidad presupuestaria no impide un aviso tardío.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 11 · El ogro de Córcega",
        "characterRange": [
          200000,
          202500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La capacidad presupuestaria no impide un aviso tardío.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c11-003",
    "from": "idea-f83-ceguera-colectiva",
    "to": "idea-f83-senales-desatendidas",
    "kind": "relaciona",
    "note": "La sorpresa posterior evidencia el coste de no evaluar señales previas en la narración.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 11 · El ogro de Córcega",
        "characterRange": [
          196800,
          202500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La sorpresa posterior evidencia el coste de no evaluar señales previas en la narración.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c11-004",
    "from": "idea-f83-ridiculo-legitimidad",
    "to": "idea-f83-recursos-resultados",
    "kind": "relaciona",
    "note": "La percepción del fallo afecta la autoridad del decisor.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 11 · El ogro de Córcega",
        "characterRange": [
          199700,
          202500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La percepción del fallo afecta la autoridad del decisor.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c11-005",
    "from": "idea-f83-modestia-estrategica",
    "to": "idea-f83-secreto-interes",
    "kind": "ejemplifica",
    "note": "La defensa del ministro protege al magistrado de una investigación adversa.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 11 · El ogro de Córcega",
        "characterRange": [
          201900,
          204500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La defensa del ministro protege al magistrado de una investigación adversa.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c11-006",
    "from": "idea-f83-pista-no-resolucion",
    "to": "idea-f83-hipotesis-muerte",
    "kind": "relaciona",
    "note": "La descripción de un visitante no determina la causa de la muerte.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 11 · El ogro de Córcega",
        "characterRange": [
          204500,
          207800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La descripción de un visitante no determina la causa de la muerte.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c11-007",
    "from": "idea-f83-premio-informacion",
    "to": "idea-f83-omision-version",
    "kind": "relaciona",
    "note": "Se premia una noticia correcta sin advertir las omisiones del informante.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 11 · El ogro de Córcega",
        "characterRange": [
          207800,
          210300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Se premia una noticia correcta sin advertir las omisiones del informante.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c11-008",
    "from": "idea-f83-responsabilidad-politica-penal",
    "to": "idea-f83-presuncion-inocencia",
    "kind": "relaciona",
    "note": "La identificación política no reemplaza la demostración del delito.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 11 · El ogro de Córcega",
        "characterRange": [
          206300,
          207200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La identificación política no reemplaza la demostración del delito.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c12-001",
    "from": "idea-f83-instrumentalizacion-persona",
    "to": "idea-f83-doble-rasero-politico",
    "kind": "relaciona",
    "note": "La subordinación del individuo al interés político facilita criterios morales dependientes del bando.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 12 · El padre y el hijo",
        "characterRange": [
          216700,
          218500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La subordinación del individuo al interés político facilita criterios morales dependientes del bando.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c12-002",
    "from": "idea-f83-instrumentalizacion-persona",
    "to": "idea-f83-deshumanizacion-justicia",
    "kind": "relaciona",
    "note": "Ambas ideas examinan el peligro de negar individualidad al adversario.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 12 · El padre y el hijo",
        "characterRange": [
          216700,
          218500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Ambas ideas examinan el peligro de negar individualidad al adversario.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c12-003",
    "from": "idea-f83-interes-vinculo-familiar",
    "to": "idea-f83-conflicto-imparcialidad",
    "kind": "ejemplifica",
    "note": "Los intereses de padre e hijo explican la parcialidad del magistrado.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 12 · El padre y el hijo",
        "characterRange": [
          214400,
          216400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Los intereses de padre e hijo explican la parcialidad del magistrado.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c12-004",
    "from": "idea-f83-redes-informales-inteligencia",
    "to": "idea-f83-recursos-resultados",
    "kind": "matiza",
    "note": "Noirtier atribuye la eficacia a adhesión y no únicamente al presupuesto.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 12 · El padre y el hijo",
        "characterRange": [
          218700,
          221200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Noirtier atribuye la eficacia a adhesión y no únicamente al presupuesto.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c12-005",
    "from": "idea-f83-adhesion-ambicion",
    "to": "idea-f83-redes-informales-inteligencia",
    "kind": "relaciona",
    "note": "Los incentivos de los miembros condicionan su participación en una red.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 12 · El padre y el hijo",
        "characterRange": [
          219000,
          221200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Los incentivos de los miembros condicionan su participación en una red.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c12-006",
    "from": "idea-f83-denominacion-legitimidad",
    "to": "idea-f83-sesgo-lenguaje",
    "kind": "ejemplifica",
    "note": "El vocabulario político cambia la interpretación de un mismo actor.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 12 · El padre y el hijo",
        "characterRange": [
          222700,
          224200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El vocabulario político cambia la interpretación de un mismo actor.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c12-007",
    "from": "idea-f83-pronostico-disenso",
    "to": "idea-f83-prediccion-condicional",
    "kind": "ejemplifica",
    "note": "Las previsiones dependen de supuestos distintos acerca de la sociedad y el ejército.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 12 · El padre y el hijo",
        "characterRange": [
          218000,
          220000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Las previsiones dependen de supuestos distintos acerca de la sociedad y el ejército.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c12-008",
    "from": "idea-f83-cambio-identidad-poder",
    "to": "idea-f83-interes-vinculo-familiar",
    "kind": "relaciona",
    "note": "El parentesco ofrece protección estratégica en escenarios políticos distintos.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 12 · El padre y el hijo",
        "characterRange": [
          222700,
          225200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El parentesco ofrece protección estratégica en escenarios políticos distintos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c12-009",
    "from": "idea-f83-testimonio-interesado",
    "to": "idea-f83-hipotesis-muerte",
    "kind": "matiza",
    "note": "El testimonio aporta una hipótesis pero exige confirmación independiente.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 12 · El padre y el hijo",
        "characterRange": [
          216700,
          218500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El testimonio aporta una hipótesis pero exige confirmación independiente.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c12-010",
    "from": "idea-f83-testimonio-interesado",
    "to": "idea-f83-pista-no-resolucion",
    "kind": "relaciona",
    "note": "Ni el relato del interesado ni la pista policial resuelven el caso por sí solos.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 12 · El padre y el hijo",
        "characterRange": [
          216700,
          218500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Ni el relato del interesado ni la pista policial resuelven el caso por sí solos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c13-001",
    "from": "idea-f83-legalidad-regimen",
    "to": "idea-f83-continuidad-institucional",
    "kind": "matiza",
    "note": "Cambiar las etiquetas políticas no implica cambiar los mecanismos institucionales.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          231000,
          237574
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Cambiar las etiquetas políticas no implica cambiar los mecanismos institucionales.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c13-002",
    "from": "idea-f83-seguro-politico",
    "to": "idea-f83-cambio-identidad-poder",
    "kind": "ejemplifica",
    "note": "El cambio de régimen vuelve útil una relación previamente comprometedora.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          226300,
          230000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El cambio de régimen vuelve útil una relación previamente comprometedora.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c13-003",
    "from": "idea-f83-seguro-politico",
    "to": "idea-f83-patronazgo-matrimonial",
    "kind": "relaciona",
    "note": "La alianza matrimonial se evalúa según su rentabilidad política.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          229000,
          230000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La alianza matrimonial se evalúa según su rentabilidad política.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c13-004",
    "from": "idea-f83-adaptacion-discurso",
    "to": "idea-f83-lealtad-performativa",
    "kind": "ejemplifica",
    "note": "Villefort modifica el discurso de lealtad para adaptarse al nuevo poder.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          233000,
          235000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Villefort modifica el discurso de lealtad para adaptarse al nuevo poder.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c13-005",
    "from": "idea-f83-ritual-dominacion",
    "to": "idea-f83-trato-jerarquico",
    "kind": "relaciona",
    "note": "El ritual refuerza la distancia entre el magistrado y el peticionario.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          229500,
          232100
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El ritual refuerza la distancia entre el magistrado y el peticionario.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c13-006",
    "from": "idea-f83-apariencia-colaboracion",
    "to": "idea-f83-confianza-vulnerada",
    "kind": "ejemplifica",
    "note": "La aparente diligencia genera confianza y evita una vía alternativa.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          237000,
          240200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La aparente diligencia genera confianza y evita una vía alternativa.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c13-007",
    "from": "idea-f83-opacidad-registro",
    "to": "idea-f83-informacion-procedimental",
    "kind": "relaciona",
    "note": "Sin registro verificable no hay acceso claro al fundamento y estado de la detención.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          233000,
          237574
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Sin registro verificable no hay acceso claro al fundamento y estado de la detención.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c13-008",
    "from": "idea-f83-continuidad-institucional",
    "to": "idea-f83-burocracia-derechos",
    "kind": "relaciona",
    "note": "La permanencia de mecanismos administrativos puede perpetuar limitaciones de derechos.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          236000,
          237574
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La permanencia de mecanismos administrativos puede perpetuar limitaciones de derechos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c13-009",
    "from": "idea-f83-escalada-compromiso",
    "to": "idea-f83-remordimiento-reparacion",
    "kind": "relaciona",
    "note": "Reconocer el daño no basta cuando rectificar amenaza la posición adquirida.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          238000,
          240200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Reconocer el daño no basta cuando rectificar amenaza la posición adquirida.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c13-010",
    "from": "idea-f83-resultado-azar",
    "to": "idea-f83-denuncia-interesada",
    "kind": "matiza",
    "note": "La coincidencia posterior de la denuncia con la crisis no acredita la acusación individual.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          240900,
          242200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La coincidencia posterior de la denuncia con la crisis no acredita la acusación individual.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c13-011",
    "from": "idea-f83-autojustificacion",
    "to": "idea-f83-violencia-afecto",
    "kind": "relaciona",
    "note": "El narrador examina la racionalización de una acción violenta que no produce reciprocidad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          242500,
          244100
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador examina la racionalización de una acción violenta que no produce reciprocidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c13-012",
    "from": "idea-f83-gratitud-no-amor",
    "to": "idea-f83-autonomia-afectiva",
    "kind": "ejemplifica",
    "note": "La gratitud no crea derecho a una relación.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          243300,
          245100
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La gratitud no crea derecho a una relación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c13-013",
    "from": "idea-f83-convicciones-resiliencia",
    "to": "idea-f83-aislamiento-afliccion",
    "kind": "matiza",
    "note": "El relato presenta una convicción como límite frente a la desesperación, sin generalización empírica.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          245000,
          246334
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El relato presenta una convicción como límite frente a la desesperación, sin generalización empírica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c13-014",
    "from": "idea-f83-solidaridad-riesgo",
    "to": "idea-f83-miedo-asociacion",
    "kind": "objecion",
    "note": "Morrel ayuda aun cuando otros podrían interpretar esa conducta como adhesión al acusado.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 13 · Los Cien Días",
        "characterRange": [
          245700,
          246334
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Morrel ayuda aun cuando otros podrían interpretar esa conducta como adhesión al acusado.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  }
];
const enrich=[
  {
    "id": "idea-f83-miedo-asociacion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 9 · La noche de compromiso",
      "characterRange": [
        173500,
        174800
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El rumor político limita los apoyos que Morrel consigue para Edmond.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-conflicto-imparcialidad",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 9 · La noche de compromiso",
      "characterRange": [
        169500,
        172500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Villefort reconoce el daño al inocente pero mantiene su decisión por ambición.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-complicidad-omision",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 9 · La noche de compromiso",
      "characterRange": [
        174100,
        175150
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Caderousse se inquieta, pero no busca corregir el daño.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-interes-empatia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 9 · La noche de compromiso",
      "characterRange": [
        174850,
        175650
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El narrador contrapone el cálculo de Danglars con el sufrimiento ajeno.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-deber-familia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 9 · La noche de compromiso",
      "characterRange": [
        164700,
        167500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La información política de Villefort beneficia potencialmente a la familia de su prometida.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-informacion-selectiva",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
      "characterRange": [
        179500,
        184700
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El narrador indica que Villefort comunica a Blacas lo suficiente para alarmarlo, pero preserva el valor de su secreto.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-elocuencia-autoimagen",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
      "characterRange": [
        179000,
        181300
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El rey se concentra en sus comentarios clásicos pese a las advertencias del cortesano.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-apropiacion-merito",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
      "characterRange": [
        179500,
        180500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Blacas también contempla aprovechar la información de Villefort en su favor.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-culpa-filiacion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
      "characterRange": [
        188900,
        190000
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El rey valora la ambición del hijo de Noirtier pese a la filiación de su padre.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-denuncia-interesada",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 10 · El pequeño gabinete de las Tuileries",
      "characterRange": [
        192400,
        194000
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Villefort construye su versión de la amenaza mediante imputaciones sobre Edmond y omisión de la carta.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-latencia-inteligencia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 11 · El ogro de Córcega",
      "characterRange": [
        196300,
        199800
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El despacho telegráfico anuncia un acontecimiento ya ocurrido y omite datos relevantes.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-reputacion-informante",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 11 · El ogro de Córcega",
      "characterRange": [
        201000,
        204500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El rey premia al magistrado por anticipar la noticia frente a la policía.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-omision-version",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 11 · El ogro de Córcega",
      "characterRange": [
        201900,
        204500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Villefort teme que una investigación del ministro revele su manipulación anterior.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-secreto-interes",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 11 · El ogro de Córcega",
      "characterRange": [
        204500,
        207200
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Las noticias sobre el general Quesnel amenazan indirectamente el secreto familiar del magistrado.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-prediccion-condicional",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 11 · El ogro de Córcega",
      "characterRange": [
        197700,
        199800
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Los protagonistas discuten posibles reacciones regionales sin disponer de toda la información.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-pista-no-resolucion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 12 · El padre y el hijo",
      "characterRange": [
        215900,
        218500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Noirtier cuestiona las pruebas de la acusación y satiriza el valor de una pista policial.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-hipotesis-muerte",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 12 · El padre y el hijo",
      "characterRange": [
        213700,
        218500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El diálogo aporta versiones incompatibles acerca de la muerte de Quesnel sin resolver la causa.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-destruccion-prueba",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 12 · El padre y el hijo",
      "characterRange": [
        214400,
        216400
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Villefort confiesa la quema de la carta; desaparece una evidencia capaz de afectar a ambos.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-latencia-inteligencia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 12 · El padre y el hijo",
      "characterRange": [
        218700,
        220000
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Noirtier reprocha al poder disponer de información telegráfica tardía y parcial.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-sesgo-lenguaje",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 12 · El padre y el hijo",
      "characterRange": [
        222700,
        224200
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Las etiquetas usurpador y emperador expresan marcos de legitimidad opuestos.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-culpa-filiacion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 12 · El padre y el hijo",
      "characterRange": [
        214400,
        216400
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El parentesco de Villefort con el destinatario amenaza su carrera sin acreditar sus convicciones políticas.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-cambio-identidad-poder",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 13 · Los Cien Días",
      "characterRange": [
        226300,
        230000
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El narrador presenta la protección recíproca de Noirtier y Villefort materializándose durante la alternancia política.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-patronazgo-matrimonial",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 13 · Los Cien Días",
      "characterRange": [
        229000,
        230000
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Villefort aplaza su matrimonio porque el valor de la alianza familiar depende del régimen.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-confianza-vulnerada",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 13 · Los Cien Días",
      "characterRange": [
        237000,
        240200
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Morrel confía en una promesa de trámite que el magistrado no cumple.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-burocracia-derechos",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 13 · Los Cien Días",
      "characterRange": [
        233000,
        237574
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Villefort usa explicaciones procedimentales y ausencia de registros para frustrar la reclamación.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-miedo-asociacion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 13 · Los Cien Días",
      "characterRange": [
        240000,
        246334
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Tras Waterloo se vuelve arriesgado defender a un detenido identificado como bonapartista y ayudar a su padre.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-falsa-compasion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 13 · Los Cien Días",
      "characterRange": [
        237000,
        240200
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La benevolencia aparente de Villefort oculta la decisión de retener la petición.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-autonomia-afectiva",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 13 · Los Cien Días",
      "characterRange": [
        243300,
        245100
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Mercédès mantiene su afecto amistoso mientras Fernand proyecta una unión futura.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-restriccion-militar",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 13 · Los Cien Días",
      "characterRange": [
        243300,
        246334
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La movilización altera los planes de Fernand y Caderousse.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-promesa-limites",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 13 · Los Cien Días",
      "characterRange": [
        237000,
        240200
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La promesa de Villefort de remitir la petición no se cumple en el relato.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-conflicto-imparcialidad",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 13 · Los Cien Días",
      "characterRange": [
        238000,
        240200
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La preservación de la carrera y del secreto prima sobre la revisión de la prisión.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  }
];
const ids=new Map(graph.nodes.map(n=>[n.id,n]));
if(nodes.some(n=>ids.has(n.id)))throw Error("F83: idea duplicada");
for(const n of nodes)ids.set(n.id,n);
if(edges.some(e=>!ids.has(e.from)||!ids.has(e.to))||enrich.some(e=>!ids.has(e.id)))throw Error("F83: extremo inexistente");
for(const entry of enrich)ids.get(entry.id).evidence.push(entry.evidence);
graph.nodes.push(...nodes);graph.edges.push(...edges);
progress.batches.push(...[
  {
    "start": 163285,
    "end": 176260,
    "sha256": "d44e789795f6f719c4738e3a2f7bf987e13245eaa9c03ecdcbaee6e2013970b5",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 9 · La noche de compromiso completo. Información privilegiada y papel del Estado, intermediación de Salvieux, remordimiento de Villefort, abandono de Mercédès, estigmatización de Edmond y reacciones contrapuestas al daño."
  },
  {
    "start": 176260,
    "end": 195433,
    "sha256": "d022ed36e23186ffba7bc2110df8788c6798805df431dc199ece56067f250087",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 10 · El pequeño gabinete de las Tuileries completo. Advertencia de Blacas, informes policiales desfasados, barreras de etiqueta y acceso, interpretación interesada de señales, revelación selectiva de Villefort; referentes clásicos e históricos."
  },
  {
    "start": 195433,
    "end": 212167,
    "sha256": "bdecb01e049dcd713c62e754032441aeb2ceba42559ffb254e298b6e79b6e4fd",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 11 · El ogro de Córcega completo. Confirmación narrativa del desembarco, fracaso de inteligencia, reacción regia, investigación de Quesnel, cálculo de alianzas y condecoración de Villefort; fechas y acusaciones requieren contraste independiente."
  },
  {
    "start": 212167,
    "end": 226074,
    "sha256": "7cdf49e170ef2f901783e1e788e7a985d91c497fa325066cf13f57106e263b91",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 12 · El padre y el hijo completo. Identificación de Noirtier como visitante, club bonapartista, versiones contrapuestas de la muerte de Quesnel, justificación de violencia política, inteligencia de redes y protección familiar."
  },
  {
    "start": 226074,
    "end": 246334,
    "sha256": "f223812340d2a0b9f989601b17d0ced5eec4594c81e2aa9fe3593078e99cb2df",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 13 · Los Cien Días completo. Alternancia de regímenes, protección recíproca, petición de Morrel retenida, prisión sin solución, traslado y matrimonio de Villefort, cambios vitales de Danglars y Fernand, muerte del padre de Edmond y solidaridad bajo riesgo político."
  }
]);progress.lastRead="2026-12-14";
})();

/* F83 capítulos 14–18: revisión canónica individual. */
(function(){
"use strict";
const graph=window.IDEALAB_IDEAS_GRAPH;
const progress=graph.sourceProgress["libro-conde-montecristo"];
if(!progress||progress.sha256!=="68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731"||progress.batches.at(-1).end!==246334)throw Error("F83: cursor previo no reconciliado");
const nodes=[
  {
    "id": "idea-f83-auditoria-ritual",
    "title": "Una inspección formal puede perder su función de control",
    "statement": "El inspector considera inútiles las visitas y busca cumplir formalmente su obligación; las respuestas repetidas no motivan una investigación individual. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 14 · El preso furioso y el preso loco",
      "exactQuote": false
    },
    "inquiry": "¿Qué indicadores permiten distinguir cumplimiento ritual de control eficaz?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 14 · El preso furioso y el preso loco",
        "characterRange": [
          246500,
          251500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El inspector considera inútiles las visitas y busca cumplir formalmente su obligación; las respuestas repetidas no motivan una investigación individual.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-justicia-no-indulto",
    "title": "Solicitar un juicio justo no equivale a pedir clemencia",
    "statement": "Edmond exige conocer la imputación y ser juzgado; sus peticiones no buscan perdón por un delito admitido. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 14 · El preso furioso y el preso loco",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se distingue revisión de legalidad, declaración de inocencia y ejercicio de clemencia?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 14 · El preso furioso y el preso loco",
        "characterRange": [
          251500,
          255900
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond exige conocer la imputación y ser juzgado; sus peticiones no buscan perdón por un delito admitido.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-tiempo-subjetivo",
    "title": "La duración subjetiva de una privación depende de sus condiciones",
    "statement": "Dantès contrapone la duración cronológica de su encierro a la experiencia de una vida suspendida. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 14 · El preso furioso y el preso loco",
      "exactQuote": false
    },
    "inquiry": "¿Qué factores diferencian tiempo de calendario y tiempo experimentado?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 14 · El preso furioso y el preso loco",
        "characterRange": [
          253100,
          254900
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès contrapone la duración cronológica de su encierro a la experiencia de una vida suspendida.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-sesgo-autoridad-registro",
    "title": "La autoridad de un registro no sustituye la verificación de su procedencia",
    "statement": "El inspector confía en una anotación categórica pese a las diferencias materiales que señala el narrador y a la ausencia de revisión contradictoria. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 14 · El preso furioso y el preso loco",
      "exactQuote": false
    },
    "inquiry": "¿Qué controles sobre autoría, modificaciones y versiones necesita un registro que afecta derechos?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 14 · El preso furioso y el preso loco",
        "characterRange": [
          267100,
          268700
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El inspector confía en una anotación categórica pese a las diferencias materiales que señala el narrador y a la ausencia de revisión contradictoria.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-falsacion-rechazada",
    "title": "Una afirmación improbable puede evaluarse mediante una prueba que permita refutarla",
    "statement": "Faria ofrece una comprobación de su afirmación sobre el tesoro, pero los funcionarios descartan explorarla por considerarlo demente. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 14 · El preso furioso y el preso loco",
      "exactQuote": false
    },
    "inquiry": "¿Qué coste, riesgo y poder discriminante tendría una prueba independiente?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 14 · El preso furioso y el preso loco",
        "characterRange": [
          262000,
          265800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria ofrece una comprobación de su afirmación sobre el tesoro, pero los funcionarios descartan explorarla por considerarlo demente.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-credibilidad-circular",
    "title": "Una etiqueta previa puede convertir cualquier declaración en confirmación de la etiqueta",
    "statement": "El gobernador anticipa la oferta de Faria y su repetición se toma como prueba de locura, sin evaluar el contenido por separado. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 14 · El preso furioso y el preso loco",
      "exactQuote": false
    },
    "inquiry": "¿Cómo evitar que un juicio sobre la fuente determine circularmente el valor de toda su evidencia?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 14 · El preso furioso y el preso loco",
        "characterRange": [
          256700,
          266000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El gobernador anticipa la oferta de Faria y su repetición se toma como prueba de locura, sin evaluar el contenido por separado.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-riqueza-supuesta-impunidad",
    "title": "La asociación entre riqueza e impunidad puede sesgar la evaluación de una afirmación",
    "statement": "El inspector razona que si Faria fuese realmente rico no estaría preso; el narrador caracteriza ese razonamiento como corrupto. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Sociedad",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 14 · El preso furioso y el preso loco",
      "exactQuote": false
    },
    "inquiry": "¿Qué supuestos sobre poder económico y trato institucional subyacen a esa inferencia?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 14 · El preso furioso y el preso loco",
        "characterRange": [
          265200,
          266500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El inspector razona que si Faria fuese realmente rico no estaría preso; el narrador caracteriza ese razonamiento como corrupto.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-identidad-numero",
    "title": "La simplificación administrativa puede despersonalizar a las personas",
    "statement": "El nuevo gobernador reemplaza los nombres por números para facilitar su gestión. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Sociedad",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 14 · El preso furioso y el preso loco",
      "exactQuote": false
    },
    "inquiry": "¿Cómo combinar eficiencia administrativa con reconocimiento de la identidad y dignidad individual?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 14 · El preso furioso y el preso loco",
        "characterRange": [
          269700,
          270442
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El nuevo gobernador reemplaza los nombres por números para facilitar su gestión.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-plazos-autoajuste",
    "title": "La esperanza puede llevar a reajustar plazos sin evidencia nueva",
    "statement": "Edmond extiende repetidamente sus expectativas de libertad sin recibir novedades tras la inspección. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 14 · El preso furioso y el preso loco",
      "exactQuote": false
    },
    "inquiry": "¿Qué criterios de actualización evitan confundir el paso del tiempo con una mayor probabilidad de resolución?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 14 · El preso furioso y el preso loco",
        "characterRange": [
          268500,
          270000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond extiende repetidamente sus expectativas de libertad sin recibir novedades tras la inspección.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-diagnostico-conducta-aislada",
    "title": "La conducta en un contexto coercitivo no basta para atribuir un trastorno mental",
    "statement": "El inspector y el gobernador interpretan la reacción de los presos como indicio de locura o cordura. Es una representación literaria, no evaluación clínica. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 14 · El preso furioso y el preso loco",
      "exactQuote": false
    },
    "inquiry": "¿Qué alternativas contextuales y evaluación profesional se requieren antes de etiquetar?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 14 · El preso furioso y el preso loco",
        "characterRange": [
          248500,
          253300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El inspector y el gobernador interpretan la reacción de los presos como indicio de locura o cordura. Es una representación literaria, no evaluación clínica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-compania-necesidad",
    "title": "La necesidad de compañía puede modificar la valoración de condiciones materiales",
    "statement": "Edmond llega a preferir otras condiciones penitenciarias si implican contacto humano; hablar le parece valioso aunque no reciba respuesta. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 15 · El número 34 y el número 27",
      "exactQuote": false
    },
    "inquiry": "¿Qué dimensiones de la privación social no captan las métricas materiales?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 15 · El número 34 y el número 27",
        "characterRange": [
          270442,
          273500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond llega a preferir otras condiciones penitenciarias si implican contacto humano; hablar le parece valioso aunque no reciba respuesta.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-esperanza-agencia",
    "title": "Recuperar una posibilidad de acción puede transformar la experiencia de impotencia",
    "statement": "La percepción de una posible compañía devuelve a Edmond un objetivo y modifica su disposición vital. Es una trayectoria narrativa, no una pauta clínica. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 15 · El número 34 y el número 27",
      "exactQuote": false
    },
    "inquiry": "¿Qué papel desempeñan objetivos y apoyo social en la recuperación de agencia?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 15 · El número 34 y el número 27",
        "characterRange": [
          284400,
          291400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La percepción de una posible compañía devuelve a Edmond un objetivo y modifica su disposición vital. Es una trayectoria narrativa, no una pauta clínica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-hipotesis-discriminantes",
    "title": "Las hipótesis alternativas deben producir predicciones distinguibles",
    "statement": "Edmond compara dos explicaciones posibles de una señal y observa la respuesta para reducir incertidumbre, sin demostrar todavía su interpretación. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 15 · El número 34 y el número 27",
      "exactQuote": false
    },
    "inquiry": "¿Qué observaciones discriminan las hipótesis y qué explicaciones siguen abiertas?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 15 · El número 34 y el número 27",
        "characterRange": [
          286500,
          291400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond compara dos explicaciones posibles de una señal y observa la respuesta para reducir incertidumbre, sin demostrar todavía su interpretación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-error-acumulado-medicion",
    "title": "Pequeños errores de medición pueden acumularse hasta producir grandes desviaciones",
    "statement": "El preso 27 atribuye un fracaso a la imprecisión de su croquis y a una desviación acumulada. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 15 · El número 34 y el número 27",
      "exactQuote": false
    },
    "inquiry": "¿Cómo propagar incertidumbres de medición antes de ejecutar un plan?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 15 · El número 34 y el número 27",
        "characterRange": [
          301900,
          303500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El preso 27 atribuye un fracaso a la imprecisión de su croquis y a una desviación acumulada.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-actividad-percepcion-tiempo",
    "title": "Un proyecto significativo puede cambiar la percepción subjetiva del tiempo",
    "statement": "La atención de Edmond pasa de esperar pasivamente a ocuparse en una tarea orientada a un fin. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 15 · El número 34 y el número 27",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir actividad con propósito, mera distracción y presión improductiva?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 15 · El número 34 y el número 27",
        "characterRange": [
          290000,
          295000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La atención de Edmond pasa de esperar pasivamente a ocuparse en una tarea orientada a un fin.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-confianza-edad",
    "title": "La edad percibida no demuestra la fiabilidad moral de una persona",
    "statement": "El preso 27 toma la juventud de Edmond como señal de que no lo traicionará. La inferencia es del personaje y no prueba una regla general. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 15 · El número 34 y el número 27",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencias conductuales serían más pertinentes que una generalización por edad?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 15 · El número 34 y el número 27",
        "characterRange": [
          303300,
          304700
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El preso 27 toma la juventud de Edmond como señal de que no lo traicionará. La inferencia es del personaje y no prueba una regla general.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-cambio-valor-relativo",
    "title": "El valor de una opción cambia con el conjunto de alternativas disponibles",
    "statement": "Edmond, ante el aislamiento, llega a valorar opciones que antes consideraba inaceptables. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 15 · El número 34 y el número 27",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se modifica la utilidad de una alternativa cuando se deteriora el punto de referencia?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 15 · El número 34 y el número 27",
        "characterRange": [
          270600,
          273500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond, ante el aislamiento, llega a valorar opciones que antes consideraba inaceptables.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-compromiso-rigido",
    "title": "Un compromiso previo puede volverse perjudicial cuando cambian las circunstancias",
    "statement": "La narración muestra a Edmond aferrado a una decisión autodestructiva pese a sus dudas, hasta que la nueva esperanza cambia su situación. No se reproducen métodos. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 15 · El número 34 y el número 27",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo rectificar es más razonable que mantener una promesa incompatible con el bienestar?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 15 · El número 34 y el número 27",
        "characterRange": [
          280000,
          284400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La narración muestra a Edmond aferrado a una decisión autodestructiva pese a sus dudas, hasta que la nueva esperanza cambia su situación. No se reproducen métodos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-solidaridad-afinidad",
    "title": "La solidaridad puede surgir antes de conocer plenamente a otra persona",
    "statement": "Edmond ofrece amistad y ayuda al otro preso antes de conocer su nombre. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Sociedad",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 15 · El número 34 y el número 27",
      "exactQuote": false
    },
    "inquiry": "¿Qué experiencias compartidas favorecen confianza y cooperación entre desconocidos?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 15 · El número 34 y el número 27",
        "characterRange": [
          303300,
          308237
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond ofrece amistad y ayuda al otro preso antes de conocer su nombre.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-limites-morales-medios",
    "title": "Un fin legítimo no justifica automáticamente todos los medios",
    "statement": "Faria considera injusta su prisión, pero rechaza quitar una vida para recuperar la libertad. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 16 · Un sabio italiano",
      "exactQuote": false
    },
    "inquiry": "¿Qué restricciones éticas deben mantenerse aun al perseguir un fin legítimo?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          321500,
          324500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria considera injusta su prisión, pero rechaza quitar una vida para recuperar la libertad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-moral-natural-social",
    "title": "El origen de la prohibición moral puede atribuirse a la naturaleza o a normas sociales",
    "statement": "Faria sostiene que el rechazo del homicidio es natural y no solo legal; es una tesis filosófica del personaje, no un hecho universal demostrado. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 16 · Un sabio italiano",
      "exactQuote": false
    },
    "inquiry": "¿Qué argumentos y evidencia diferencian las teorías naturalistas y sociales de la moral?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          323500,
          324500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria sostiene que el rechazo del homicidio es natural y no solo legal; es una tesis filosófica del personaje, no un hecho universal demostrado.",
        "verifiedFromCanonical": true,
        "speaker": "Abate Faria (personaje ficticio)"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-ejemplo-autoeficacia",
    "title": "Observar la perseverancia de otra persona puede ampliar la percepción de lo posible",
    "statement": "Dantès reevalúa sus capacidades al conocer los esfuerzos y paciencia del abate. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 16 · Un sabio italiano",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo el aprendizaje por observación aumenta la agencia sin producir expectativas irreales?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          319000,
          322000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Dantès reevalúa sus capacidades al conocer los esfuerzos y paciencia del abate.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-fracaso-parcial-aprendizaje",
    "title": "Un resultado fallido puede contener información y capacidades reutilizables",
    "statement": "La tentativa frustrada del abate pone de manifiesto su capacidad de trabajo y el error de una medición; Edmond lo interpreta como ejemplo. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 16 · Un sabio italiano",
      "exactQuote": false
    },
    "inquiry": "¿Qué aprendizajes pueden conservarse sin repetir el mismo error?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          310800,
          322000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La tentativa frustrada del abate pone de manifiesto su capacidad de trabajo y el error de una medición; Edmond lo interpreta como ejemplo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-resignacion-providencia",
    "title": "Una interpretación fatalista puede transformar un fracaso en una renuncia definitiva",
    "statement": "Faria interpreta inicialmente el fracaso de su empresa como voluntad divina y decide no insistir. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 16 · Un sabio italiano",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir aceptación de límites reales y abandono por una interpretación no contrastable?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          313400,
          319000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria interpreta inicialmente el fracaso de su empresa como voluntad divina y decide no insistir.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-seleccion-conocimiento",
    "title": "Seleccionar y releer obras fundamentales puede favorecer la retención del conocimiento",
    "statement": "Faria sostiene que estudió repetidamente una selección de ciento cincuenta obras y las recuerda en prisión; las cifras y resultados son narrativos. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 16 · Un sabio italiano",
      "exactQuote": false
    },
    "inquiry": "¿Qué criterios de selección, repetición y aplicación permiten evaluar una biblioteca de aprendizaje?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          326400,
          327800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria sostiene que estudió repetidamente una selección de ciento cincuenta obras y las recuerda en prisión; las cifras y resultados son narrativos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-vocabulario-funcional",
    "title": "El dominio funcional de un idioma no requiere conocer todo su diccionario",
    "statement": "Faria describe el uso de un vocabulario limitado y combinaciones para hacerse entender, no para alcanzar elocuencia. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 16 · Un sabio italiano",
      "exactQuote": false
    },
    "inquiry": "¿Qué vocabulario y estructuras resultan suficientes para distintos objetivos comunicativos?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          327800,
          329200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria describe el uso de un vocabulario limitado y combinaciones para hacerse entender, no para alcanzar elocuencia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-libertad-intelectual",
    "title": "El estudio puede proporcionar una forma de autonomía intelectual en condiciones restrictivas",
    "statement": "Faria presenta la escritura, el estudio histórico y las lenguas como formas de mantener activo su pensamiento durante el encierro. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 16 · Un sabio italiano",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir autonomía intelectual de libertad material y jurídica?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          324400,
          329827
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria presenta la escritura, el estudio histórico y las lenguas como formas de mantener activo su pensamiento durante el encierro.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-analogias-historicas-politica",
    "title": "Las analogías históricas pueden orientar una previsión sin demostrar que se repetirá",
    "statement": "Faria compara la restauración francesa con la experiencia política inglesa y pronostica concesiones constitucionales. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 16 · Un sabio italiano",
      "exactQuote": false
    },
    "inquiry": "¿Qué semejanzas y diferencias deben examinarse antes de extrapolar un precedente histórico?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          314700,
          316300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria compara la restauración francesa con la experiencia política inglesa y pronostica concesiones constitucionales.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-unidad-estado-faria",
    "title": "La unidad política es presentada por Faria como condición de fortaleza italiana",
    "statement": "El abate atribuye debilidad y tiranía a la fragmentación de Italia y defiende un poder unificado. Es una posición política ficticia. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 16 · Un sabio italiano",
      "exactQuote": false
    },
    "inquiry": "¿En qué condiciones la integración estatal favorece capacidad, independencia y derechos?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          315800,
          318000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El abate atribuye debilidad y tiranía a la fragmentación de Italia y defiende un poder unificado. Es una posición política ficticia.",
        "verifiedFromCanonical": true,
        "speaker": "Abate Faria (personaje ficticio)"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-espera-oportunidad",
    "title": "La paciencia estratégica puede consistir en esperar condiciones adecuadas, no en inacción",
    "statement": "Faria contrapone planes meditados y oportunidades fortuitas a una acción precipitada; no se extraen procedimientos de evasión. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 16 · Un sabio italiano",
      "exactQuote": false
    },
    "inquiry": "¿Qué criterios permiten decidir cuándo actuar y cuándo esperar?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          324000,
          325300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria contrapone planes meditados y oportunidades fortuitas a una acción precipitada; no se extraen procedimientos de evasión.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-adversidad-concentracion",
    "title": "La escasez de estímulos puede concentrar recursos intelectuales, pero no garantiza creatividad",
    "statement": "Faria atribuye parte de su inventiva a la concentración impuesta por la prisión y reconoce que en libertad quizá habría producido menos. Es su interpretación. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 17 · El calabozo del abate",
      "exactQuote": false
    },
    "inquiry": "¿En qué condiciones la restricción favorece creatividad y cuándo la deteriora?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          337000,
          338700
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria atribuye parte de su inventiva a la concentración impuesta por la prisión y reconoce que en libertad quizá habría producido menos. Es su interpretación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-cui-bono",
    "title": "Identificar a los beneficiarios de un daño orienta la investigación, pero no prueba autoría",
    "statement": "Faria pregunta quién se beneficia de la desaparición de Edmond; formula hipótesis sobre intereses profesionales y afectivos. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 17 · El calabozo del abate",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencias adicionales distinguen motivo, oportunidad, medios y autoría?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          339000,
          341200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria pregunta quién se beneficia de la desaparición de Edmond; formula hipótesis sobre intereses profesionales y afectivos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-intereses-toda-escala",
    "title": "Los incentivos individuales existen tanto en posiciones humildes como elevadas",
    "statement": "Faria compara los intereses de un sucesor al trono y de un empleado que aspira al salario de otro. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 17 · El calabozo del abate",
      "exactQuote": false
    },
    "inquiry": "¿Cómo identificar el valor relativo de un incentivo para cada actor?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          339000,
          341200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria compara los intereses de un sucesor al trono y de un empleado que aspira al salario de otro.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-acceso-informacion-autor",
    "title": "El acceso a detalles no públicos puede ayudar a delimitar hipótesis de autoría",
    "statement": "Faria examina quién pudo conocer los detalles que aparecían en la denuncia; tener acceso no equivale a haber escrito el documento. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 17 · El calabozo del abate",
      "exactQuote": false
    },
    "inquiry": "¿Qué fuentes alternativas y cadenas de transmisión podrían explicar el mismo conocimiento?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          341000,
          346300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria examina quién pudo conocer los detalles que aparecían en la denuncia; tener acceso no equivale a haber escrito el documento.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-caligrafia-no-identidad",
    "title": "La semejanza gráfica de una escritura no demuestra identidad del autor",
    "statement": "Faria realiza una comparación informal y propone que la denuncia se escribió de forma alterada. Su generalización sobre la escritura no constituye método pericial validado. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 17 · El calabozo del abate",
      "exactQuote": false
    },
    "inquiry": "¿Qué comparación pericial y control de alternativas exige una atribución documental?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          342500,
          345000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria realiza una comparación informal y propone que la denuncia se escribió de forma alterada. Su generalización sobre la escritura no constituye método pericial validado.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-estereotipo-investigacion",
    "title": "Los estereotipos de nacionalidad pueden distorsionar la valoración de un sospechoso",
    "statement": "Faria y Edmond atribuyen a Fernand conductas probables por su origen. Son generalizaciones de personajes sin fundamento probatorio. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 17 · El calabozo del abate",
      "exactQuote": false
    },
    "inquiry": "¿Cómo excluir atribuciones grupales al investigar conductas individuales?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          344500,
          346300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria y Edmond atribuyen a Fernand conductas probables por su origen. Son generalizaciones de personajes sin fundamento probatorio.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-perspectiva-externa",
    "title": "Una perspectiva externa puede conectar hechos que una persona afectada no ha relacionado",
    "statement": "Faria ordena el testimonio de Edmond y detecta relaciones entre incentivos, documentos y parentesco que este no comprendía. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 17 · El calabozo del abate",
      "exactQuote": false
    },
    "inquiry": "¿Cómo combinar distancia analítica con revisión independiente de las hipótesis?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          337300,
          350800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria ordena el testimonio de Edmond y detecta relaciones entre incentivos, documentos y parentesco que este no comprendía.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-conocimiento-venganza",
    "title": "Descubrir una injusticia puede transformar el sufrimiento en deseo de venganza",
    "statement": "Faria lamenta haber despertado en Edmond un deseo de venganza al ayudarlo a reconstruir las causas de su encierro. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 17 · El calabozo del abate",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir esclarecimiento de responsabilidades, justicia y represalia?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          349000,
          352000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria lamenta haber despertado en Edmond un deseo de venganza al ayudarlo a reconstruir las causas de su encierro.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-memoria-comprension",
    "title": "Memorizar información no equivale a comprenderla ni saber aplicarla",
    "statement": "Faria diferencia erudición, principios y capacidad de aplicación filosófica. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 17 · El calabozo del abate",
      "exactQuote": false
    },
    "inquiry": "¿Qué evaluaciones distinguen recuerdo, comprensión, transferencia y aplicación?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          351800,
          353900
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria diferencia erudición, principios y capacidad de aplicación filosófica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-aprendizaje-transferencia",
    "title": "El conocimiento previo facilita la adquisición de habilidades relacionadas",
    "statement": "La narración atribuye parte del aprendizaje de idiomas de Edmond a su conocimiento previo de italiano y griego moderno. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 17 · El calabozo del abate",
      "exactQuote": false
    },
    "inquiry": "¿Qué componentes de conocimientos anteriores se transfieren a nuevos dominios?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          353500,
          355200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La narración atribuye parte del aprendizaje de idiomas de Edmond a su conocimiento previo de italiano y griego moderno.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-mentoria-transformacion",
    "title": "La mentoría puede combinar formación intelectual, social y moral",
    "statement": "Faria enseña ciencias, lenguas, historia y maneras sociales, mientras la relación proporciona compañía y orientación. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Sociedad",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 17 · El calabozo del abate",
      "exactQuote": false
    },
    "inquiry": "¿Qué dimensiones del aprendizaje dependen de interacción y cuáles de estudio autónomo?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          351800,
          359800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria enseña ciencias, lenguas, historia y maneras sociales, mientras la relación proporciona compañía y orientación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-tiempo-inversion-aprendizaje",
    "title": "El tiempo dedicado a aprender no es necesariamente tiempo perdido frente a un objetivo inmediato",
    "statement": "Edmond lamenta el tiempo transcurrido; Faria le pregunta si realmente lo han perdido después de un año de formación. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 17 · El calabozo del abate",
      "exactQuote": false
    },
    "inquiry": "¿Cómo valorar inversión en capacidades frente a resultados inmediatos?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          355000,
          357200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond lamenta el tiempo transcurrido; Faria le pregunta si realmente lo han perdido después de un año de formación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-lealtad-coste",
    "title": "La lealtad se manifiesta cuando mantener un vínculo implica renunciar a una ventaja propia",
    "statement": "Edmond rechaza marcharse sin Faria pese a que este lo libera de su compromiso. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 17 · El calabozo del abate",
      "exactQuote": false
    },
    "inquiry": "¿Qué distingue lealtad libre, obligación, dependencia y sacrificio desproporcionado?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          364200,
          368452
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond rechaza marcharse sin Faria pese a que este lo libera de su compromiso.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-incertidumbre-pronostico",
    "title": "Una experiencia familiar de enfermedad no determina con certeza el desenlace individual",
    "statement": "Faria anticipa su desenlace a partir de experiencias anteriores y familiares; Edmond cuestiona su certeza. No se ofrece interpretación clínica. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 17 · El calabozo del abate",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencia profesional se requiere para formular un pronóstico individual?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          364700,
          367200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria anticipa su desenlace a partir de experiencias anteriores y familiares; Edmond cuestiona su certeza. No se ofrece interpretación clínica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-reputacion-inercia",
    "title": "La reputación de riqueza puede sobrevivir a la pérdida de patrimonio",
    "statement": "Faria describe al último Spada como alguien que conserva fama de riqueza pese a carecer de la fortuna atribuida a su familia. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 18 · El tesoro",
      "exactQuote": false
    },
    "inquiry": "¿Qué señales permiten distinguir reputación, ingresos efectivos y patrimonio disponible?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          375400,
          377000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria describe al último Spada como alguien que conserva fama de riqueza pese a carecer de la fortuna atribuida a su familia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-patrimonio-liquidez",
    "title": "Poseer activos valiosos no garantiza disponer de liquidez",
    "statement": "Faria menciona rentas, patrimonio vinculado y familias con joyas pero sin recursos disponibles. Sus cifras son narrativas. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 18 · El tesoro",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir valor nominal, ingresos, restricciones de disposición y liquidez?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          384000,
          395000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria menciona rentas, patrimonio vinculado y familias con joyas pero sin recursos disponibles. Sus cifras son narrativas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-cargos-renta-poder",
    "title": "Los cargos públicos o eclesiásticos pueden convertirse en fuente de renta cuando se mercantilizan",
    "statement": "El relato atribuido a Faria describe una supuesta compraventa de dignidades y empleos. No se verifica la acusación histórica. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 18 · El tesoro",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencia y mecanismos institucionales permiten identificar corrupción y venta de cargos?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          376600,
          379000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El relato atribuido a Faria describe una supuesta compraventa de dignidades y empleos. No se verifica la acusación histórica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-reconstruccion-documental",
    "title": "La reconstrucción de un texto incompleto debe distinguir lo conservado de lo inferido",
    "statement": "Faria completa un documento parcialmente dañado según longitud y continuidad del texto; las palabras recuperadas no tienen el mismo estatuto que las conjeturas. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 18 · El tesoro",
      "exactQuote": false
    },
    "inquiry": "¿Cómo representar alternativas, incertidumbre y trazabilidad en una edición crítica?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          389000,
          392800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria completa un documento parcialmente dañado según longitud y continuidad del texto; las palabras recuperadas no tienen el mismo estatuto que las conjeturas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-convergencia-evidencia",
    "title": "La coincidencia de indicios documentales y financieros puede apoyar una hipótesis sin cerrarla",
    "statement": "Faria combina archivos, cambios de patrimonio, un fragmento y una reconstrucción para sostener la existencia del tesoro. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 18 · El tesoro",
      "exactQuote": false
    },
    "inquiry": "¿Qué comprobación independiente distinguiría una hipótesis coherente de una conclusión acreditada?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          385000,
          392800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria combina archivos, cambios de patrimonio, un fragmento y una reconstrucción para sostener la existencia del tesoro.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-azar-preparacion",
    "title": "La serendipia puede depender de reconocer el valor de una señal inesperada",
    "statement": "El relato muestra a Faria encontrando fortuitamente evidencia que llevaba años buscando y reconociendo su posible importancia. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 18 · El tesoro",
      "exactQuote": false
    },
    "inquiry": "¿Qué papel tienen conocimiento previo y atención en los descubrimientos fortuitos?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          386000,
          389800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El relato muestra a Faria encontrando fortuitamente evidencia que llevaba años buscando y reconociendo su posible importancia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-titularidad-hallazgo",
    "title": "Encontrar información sobre un bien no equivale a adquirir legítimamente su propiedad",
    "statement": "Edmond pregunta si existe un titular más legítimo; Faria sostiene que heredó el breviario y lo que contenía, sin comprobación jurídica externa. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 18 · El tesoro",
      "exactQuote": false
    },
    "inquiry": "¿Qué pruebas de titularidad y sucesión serían necesarias antes de ejercer un derecho?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          392300,
          395230
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond pregunta si existe un titular más legítimo; Faria sostiene que heredó el breviario y lo que contenía, sin comprobación jurídica externa.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-herencia-incertidumbre",
    "title": "Un legado aparente puede ocultar un significado patrimonial que requiere interpretación",
    "statement": "La historia del breviario distingue el testamento visible de una declaración oculta y de su reconstrucción. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 18 · El tesoro",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se evalúan autenticidad, intención del testador y cadena de custodia de documentos?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          380000,
          392800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La historia del breviario distingue el testamento visible de una declaración oculta y de su reconstrucción.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-confianza-delicadeza",
    "title": "La delicadeza hacia una persona puede retrasar la evaluación abierta de sus afirmaciones",
    "statement": "Edmond evita hablar del tesoro para no herir a Faria, aun cuando duda de lo que afirma. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 18 · El tesoro",
      "exactQuote": false
    },
    "inquiry": "¿Cómo combinar respeto interpersonal con una discusión franca y probatoria?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          368452,
          375400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond evita hablar del tesoro para no herir a Faria, aun cuando duda de lo que afirma.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-narracion-anidada",
    "title": "Una crónica citada dentro de una ficción no se convierte por ello en fuente histórica primaria",
    "statement": "Faria reproduce una supuesta historia de Roma dentro de su propio relato; ambos niveles están incorporados a una novela. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 18 · El tesoro",
      "exactQuote": false
    },
    "inquiry": "¿Cómo rastrear niveles de atribución y comprobar independientemente un documento histórico?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          375400,
          384500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria reproduce una supuesta historia de Roma dentro de su propio relato; ambos niveles están incorporados a una novela.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-custodia-conocimiento",
    "title": "El valor de información singular puede perderse si no se transmite ni documenta",
    "statement": "Faria teme que el tesoro se pierda si muere sin transmitir lo que sabe. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Información e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 18 · El tesoro",
      "exactQuote": false
    },
    "inquiry": "¿Cómo diseñar sucesión y conservación de conocimiento con controles de acceso?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          368452,
          373000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria teme que el tesoro se pierda si muere sin transmitir lo que sabe.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-familia-elegida",
    "title": "Los vínculos de filiación afectiva pueden surgir sin parentesco biológico",
    "statement": "Faria llama hijo a Edmond y fundamenta su generosidad en la relación construida durante el cautiverio. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Sociedad",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 18 · El tesoro",
      "exactQuote": false
    },
    "inquiry": "¿Qué distingue parentesco jurídico, filiación biológica y vínculo de cuidado elegido?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          392300,
          395230
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria llama hijo a Edmond y fundamenta su generosidad en la relación construida durante el cautiverio.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-conversion-monetaria-historica",
    "title": "Una equivalencia nominal entre monedas históricas requiere supuestos explícitos",
    "statement": "Faria estima una fortuna en escudos romanos y expresa otra cifra en su moneda; no aporta metodología verificable de conversión ni valoración actual. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 18 · El tesoro",
      "exactQuote": false
    },
    "inquiry": "¿Qué fecha, patrón monetario, contenido metálico o índice permitirían comparar valores históricos?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          392300,
          395230
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria estima una fortuna en escudos romanos y expresa otra cifra en su moneda; no aporta metodología verificable de conversión ni valoración actual.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  }
];
const edges=[
  {
    "id": "r-f83-c14-001",
    "from": "idea-f83-auditoria-ritual",
    "to": "idea-f83-burocracia-derechos",
    "kind": "ejemplifica",
    "note": "El cumplimiento formal no garantiza atender el objeto de la reclamación.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 14 · El preso furioso y el preso loco",
        "characterRange": [
          246500,
          255900
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El cumplimiento formal no garantiza atender el objeto de la reclamación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c14-002",
    "from": "idea-f83-justicia-no-indulto",
    "to": "idea-f83-presuncion-inocencia",
    "kind": "relaciona",
    "note": "El preso demanda una decisión probatoria, no clemencia.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 14 · El preso furioso y el preso loco",
        "characterRange": [
          251500,
          255900
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El preso demanda una decisión probatoria, no clemencia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c14-003",
    "from": "idea-f83-sesgo-autoridad-registro",
    "to": "idea-f83-opacidad-registro",
    "kind": "relaciona",
    "note": "La alteración no investigada compromete la trazabilidad del expediente.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 14 · El preso furioso y el preso loco",
        "characterRange": [
          267100,
          268700
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La alteración no investigada compromete la trazabilidad del expediente.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c14-004",
    "from": "idea-f83-falsacion-rechazada",
    "to": "idea-f83-credibilidad-circular",
    "kind": "objecion",
    "note": "Una prueba independiente podría cuestionar el juicio previo sobre el informante.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 14 · El preso furioso y el preso loco",
        "characterRange": [
          262000,
          265800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Una prueba independiente podría cuestionar el juicio previo sobre el informante.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c14-005",
    "from": "idea-f83-diagnostico-conducta-aislada",
    "to": "idea-f83-etiquetado-desacuerdo",
    "kind": "matiza",
    "note": "La reacción ante la coerción admite interpretaciones alternativas.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 14 · El preso furioso y el preso loco",
        "characterRange": [
          248500,
          253300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La reacción ante la coerción admite interpretaciones alternativas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c14-006",
    "from": "idea-f83-identidad-numero",
    "to": "idea-f83-dignidad-custodia",
    "kind": "ejemplifica",
    "note": "El trato administrativo puede invisibilizar la individualidad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 14 · El preso furioso y el preso loco",
        "characterRange": [
          269700,
          270442
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El trato administrativo puede invisibilizar la individualidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c14-007",
    "from": "idea-f83-plazos-autoajuste",
    "to": "idea-f83-esperanza-interpretacion",
    "kind": "ejemplifica",
    "note": "La expectativa se preserva mediante revisiones de plazo sin noticias.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 14 · El preso furioso y el preso loco",
        "characterRange": [
          268500,
          270000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La expectativa se preserva mediante revisiones de plazo sin noticias.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c14-008",
    "from": "idea-f83-tiempo-subjetivo",
    "to": "idea-f83-incertidumbre-custodia",
    "kind": "relaciona",
    "note": "La ausencia de un horizonte conocido intensifica la experiencia del tiempo.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 14 · El preso furioso y el preso loco",
        "characterRange": [
          253100,
          254900
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La ausencia de un horizonte conocido intensifica la experiencia del tiempo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c14-009",
    "from": "idea-f83-riqueza-supuesta-impunidad",
    "to": "idea-f83-credibilidad-circular",
    "kind": "relaciona",
    "note": "El supuesto social sobre riqueza refuerza el descarte de la declaración.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 14 · El preso furioso y el preso loco",
        "characterRange": [
          265200,
          266500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El supuesto social sobre riqueza refuerza el descarte de la declaración.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c15-001",
    "from": "idea-f83-compania-necesidad",
    "to": "idea-f83-aislamiento-afliccion",
    "kind": "relaciona",
    "note": "La necesidad social se hace visible en el aislamiento prolongado.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 15 · El número 34 y el número 27",
        "characterRange": [
          270442,
          273500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La necesidad social se hace visible en el aislamiento prolongado.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c15-002",
    "from": "idea-f83-esperanza-agencia",
    "to": "idea-f83-actividad-percepcion-tiempo",
    "kind": "relaciona",
    "note": "Una posibilidad de cambio crea un objetivo que reorganiza la experiencia cotidiana.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 15 · El número 34 y el número 27",
        "characterRange": [
          284400,
          295000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Una posibilidad de cambio crea un objetivo que reorganiza la experiencia cotidiana.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c15-003",
    "from": "idea-f83-hipotesis-discriminantes",
    "to": "idea-f83-observacion-inferencia",
    "kind": "matiza",
    "note": "Las observaciones permiten seleccionar hipótesis, no eliminar automáticamente toda incertidumbre.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 15 · El número 34 y el número 27",
        "characterRange": [
          286500,
          291400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Las observaciones permiten seleccionar hipótesis, no eliminar automáticamente toda incertidumbre.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c15-004",
    "from": "idea-f83-error-acumulado-medicion",
    "to": "idea-f83-prediccion-condicional",
    "kind": "relaciona",
    "note": "Un cálculo depende de la precisión de sus supuestos y medidas.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 15 · El número 34 y el número 27",
        "characterRange": [
          301900,
          303500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Un cálculo depende de la precisión de sus supuestos y medidas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c15-005",
    "from": "idea-f83-confianza-edad",
    "to": "idea-f83-reputacion-informante",
    "kind": "matiza",
    "note": "La característica atribuida al interlocutor no acredita su fiabilidad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 15 · El número 34 y el número 27",
        "characterRange": [
          303300,
          304700
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La característica atribuida al interlocutor no acredita su fiabilidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c15-006",
    "from": "idea-f83-cambio-valor-relativo",
    "to": "idea-f83-compania-necesidad",
    "kind": "ejemplifica",
    "note": "La privación de contacto cambia las preferencias del preso.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 15 · El número 34 y el número 27",
        "characterRange": [
          270600,
          273500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La privación de contacto cambia las preferencias del preso.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c15-007",
    "from": "idea-f83-compromiso-rigido",
    "to": "idea-f83-esperanza-agencia",
    "kind": "relaciona",
    "note": "Una nueva perspectiva permite reconsiderar una decisión perjudicial.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 15 · El número 34 y el número 27",
        "characterRange": [
          280000,
          291400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Una nueva perspectiva permite reconsiderar una decisión perjudicial.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c15-008",
    "from": "idea-f83-solidaridad-afinidad",
    "to": "idea-f83-solidaridad-afliccion",
    "kind": "ejemplifica",
    "note": "La experiencia compartida propicia el ofrecimiento de compañía.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 15 · El número 34 y el número 27",
        "characterRange": [
          303300,
          308237
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La experiencia compartida propicia el ofrecimiento de compañía.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c16-001",
    "from": "idea-f83-limites-morales-medios",
    "to": "idea-f83-moral-natural-social",
    "kind": "relaciona",
    "note": "Faria fundamenta su límite moral en una interpretación de la naturaleza humana.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          321500,
          324500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria fundamenta su límite moral en una interpretación de la naturaleza humana.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c16-002",
    "from": "idea-f83-ejemplo-autoeficacia",
    "to": "idea-f83-fracaso-parcial-aprendizaje",
    "kind": "ejemplifica",
    "note": "El esfuerzo fallido sirve a Edmond como ejemplo de capacidad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          319000,
          322000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El esfuerzo fallido sirve a Edmond como ejemplo de capacidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c16-003",
    "from": "idea-f83-resignacion-providencia",
    "to": "idea-f83-espera-oportunidad",
    "kind": "matiza",
    "note": "La aceptación inicial del fracaso se combina después con disponibilidad ante una oportunidad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          313400,
          325300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La aceptación inicial del fracaso se combina después con disponibilidad ante una oportunidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c16-004",
    "from": "idea-f83-seleccion-conocimiento",
    "to": "idea-f83-libertad-intelectual",
    "kind": "ejemplifica",
    "note": "El conocimiento retenido permite estudiar sin acceso continuo a libros.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          326400,
          327800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El conocimiento retenido permite estudiar sin acceso continuo a libros.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c16-005",
    "from": "idea-f83-vocabulario-funcional",
    "to": "idea-f83-seleccion-conocimiento",
    "kind": "relaciona",
    "note": "Ambas escenas distinguen amplitud enciclopédica y suficiencia funcional.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          326400,
          329200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Ambas escenas distinguen amplitud enciclopédica y suficiencia funcional.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c16-006",
    "from": "idea-f83-analogias-historicas-politica",
    "to": "idea-f83-prediccion-condicional",
    "kind": "relaciona",
    "note": "Un precedente proporciona una hipótesis, no una predicción cierta.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          314700,
          316300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Un precedente proporciona una hipótesis, no una predicción cierta.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c16-007",
    "from": "idea-f83-unidad-estado-faria",
    "to": "idea-f83-analogias-historicas-politica",
    "kind": "relaciona",
    "note": "La discusión política usa precedentes históricos para interpretar el futuro.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          315000,
          318000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La discusión política usa precedentes históricos para interpretar el futuro.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c16-008",
    "from": "idea-f83-espera-oportunidad",
    "to": "idea-f83-limites-morales-medios",
    "kind": "relaciona",
    "note": "El rechazo de un medio violento condiciona el ritmo de decisión.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          321500,
          325300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El rechazo de un medio violento condiciona el ritmo de decisión.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c16-009",
    "from": "idea-f83-libertad-intelectual",
    "to": "idea-f83-actividad-percepcion-tiempo",
    "kind": "relaciona",
    "note": "La actividad intelectual organiza el tiempo y proporciona autonomía subjetiva.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 16 · Un sabio italiano",
        "characterRange": [
          324400,
          329827
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La actividad intelectual organiza el tiempo y proporciona autonomía subjetiva.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c17-001",
    "from": "idea-f83-cui-bono",
    "to": "idea-f83-beneficio-conflicto",
    "kind": "matiza",
    "note": "El beneficio indica un posible motivo, no la autoría.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          339000,
          341200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El beneficio indica un posible motivo, no la autoría.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c17-002",
    "from": "idea-f83-intereses-toda-escala",
    "to": "idea-f83-cui-bono",
    "kind": "relaciona",
    "note": "El análisis de motivos considera los incentivos relativos de cada actor.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          339000,
          341200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El análisis de motivos considera los incentivos relativos de cada actor.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c17-003",
    "from": "idea-f83-acceso-informacion-autor",
    "to": "idea-f83-cui-bono",
    "kind": "relaciona",
    "note": "Motivo y acceso a la información son criterios distintos.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          341000,
          346300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Motivo y acceso a la información son criterios distintos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c17-004",
    "from": "idea-f83-caligrafia-no-identidad",
    "to": "idea-f83-acceso-informacion-autor",
    "kind": "matiza",
    "note": "La semejanza de escritura no completa por sí sola la atribución.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          342500,
          345000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La semejanza de escritura no completa por sí sola la atribución.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c17-005",
    "from": "idea-f83-estereotipo-investigacion",
    "to": "idea-f83-observacion-inferencia",
    "kind": "objecion",
    "note": "Una característica grupal no permite inferir la conducta individual.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          344500,
          346300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Una característica grupal no permite inferir la conducta individual.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c17-006",
    "from": "idea-f83-perspectiva-externa",
    "to": "idea-f83-conflicto-imparcialidad",
    "kind": "ejemplifica",
    "note": "El interlocutor externo conecta un hecho con el posible interés del magistrado.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          346500,
          350800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El interlocutor externo conecta un hecho con el posible interés del magistrado.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c17-007",
    "from": "idea-f83-conocimiento-venganza",
    "to": "idea-f83-venganza-institucional",
    "kind": "relaciona",
    "note": "La reacción personal ante una injusticia plantea la diferencia entre justicia y represalia.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          349000,
          352000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La reacción personal ante una injusticia plantea la diferencia entre justicia y represalia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c17-008",
    "from": "idea-f83-adversidad-concentracion",
    "to": "idea-f83-libertad-intelectual",
    "kind": "relaciona",
    "note": "Faria atribuye su trabajo intelectual a unas restricciones particulares.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          337000,
          338700
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria atribuye su trabajo intelectual a unas restricciones particulares.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c17-009",
    "from": "idea-f83-memoria-comprension",
    "to": "idea-f83-seleccion-conocimiento",
    "kind": "matiza",
    "note": "La retención de obras necesita comprensión y aplicación.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          351800,
          353900
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La retención de obras necesita comprensión y aplicación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c17-010",
    "from": "idea-f83-aprendizaje-transferencia",
    "to": "idea-f83-memoria-comprension",
    "kind": "relaciona",
    "note": "Los conocimientos previos pueden facilitar nuevos aprendizajes.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          353500,
          355200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Los conocimientos previos pueden facilitar nuevos aprendizajes.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c17-011",
    "from": "idea-f83-mentoria-transformacion",
    "to": "idea-f83-aprendizaje-transferencia",
    "kind": "relaciona",
    "note": "El maestro organiza y conecta aprendizajes en varios ámbitos.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          351800,
          359800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El maestro organiza y conecta aprendizajes en varios ámbitos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c17-012",
    "from": "idea-f83-tiempo-inversion-aprendizaje",
    "to": "idea-f83-mentoria-transformacion",
    "kind": "ejemplifica",
    "note": "El tiempo de formación tiene valor aunque no resuelva la prisión.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          355000,
          357200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El tiempo de formación tiene valor aunque no resuelva la prisión.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c17-013",
    "from": "idea-f83-lealtad-coste",
    "to": "idea-f83-solidaridad-riesgo",
    "kind": "ejemplifica",
    "note": "El compromiso de Edmond comporta un coste personal.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          364200,
          368452
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El compromiso de Edmond comporta un coste personal.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c17-014",
    "from": "idea-f83-incertidumbre-pronostico",
    "to": "idea-f83-hipotesis-discriminantes",
    "kind": "relaciona",
    "note": "La evaluación de desenlaces necesita evidencia que permita discriminar posibilidades.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 17 · El calabozo del abate",
        "characterRange": [
          364700,
          367200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La evaluación de desenlaces necesita evidencia que permita discriminar posibilidades.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c18-001",
    "from": "idea-f83-reputacion-inercia",
    "to": "idea-f83-patrimonio-liquidez",
    "kind": "relaciona",
    "note": "La percepción social de riqueza no equivale a disponibilidad patrimonial.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          375400,
          395000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La percepción social de riqueza no equivale a disponibilidad patrimonial.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c18-002",
    "from": "idea-f83-cargos-renta-poder",
    "to": "idea-f83-conflicto-imparcialidad",
    "kind": "relaciona",
    "note": "El interés patrimonial puede entrar en tensión con el deber institucional.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          376600,
          379000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El interés patrimonial puede entrar en tensión con el deber institucional.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c18-003",
    "from": "idea-f83-reconstruccion-documental",
    "to": "idea-f83-convergencia-evidencia",
    "kind": "relaciona",
    "note": "La reconstrucción complementa otras pistas, pero conserva incertidumbre.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          385000,
          392800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La reconstrucción complementa otras pistas, pero conserva incertidumbre.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c18-004",
    "from": "idea-f83-reconstruccion-documental",
    "to": "idea-f83-caligrafia-no-identidad",
    "kind": "relaciona",
    "note": "Ambos casos distinguen evidencia material de atribuciones conjeturales.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          389000,
          392800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Ambos casos distinguen evidencia material de atribuciones conjeturales.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c18-005",
    "from": "idea-f83-convergencia-evidencia",
    "to": "idea-f83-hipotesis-discriminantes",
    "kind": "relaciona",
    "note": "La convergencia debe compararse con explicaciones alternativas.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          385000,
          392800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La convergencia debe compararse con explicaciones alternativas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c18-006",
    "from": "idea-f83-azar-preparacion",
    "to": "idea-f83-resultado-azar",
    "kind": "matiza",
    "note": "El azar puede facilitar un hallazgo sin validar por sí mismo toda la hipótesis.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          386000,
          389800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El azar puede facilitar un hallazgo sin validar por sí mismo toda la hipótesis.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c18-007",
    "from": "idea-f83-titularidad-hallazgo",
    "to": "idea-f83-herencia-incertidumbre",
    "kind": "relaciona",
    "note": "El derecho al patrimonio depende de la autenticidad y alcance de la sucesión.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          380000,
          395230
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El derecho al patrimonio depende de la autenticidad y alcance de la sucesión.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c18-008",
    "from": "idea-f83-confianza-delicadeza",
    "to": "idea-f83-credibilidad-circular",
    "kind": "matiza",
    "note": "El respeto y la etiqueta previa pueden dificultar la evaluación directa.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          368452,
          375400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El respeto y la etiqueta previa pueden dificultar la evaluación directa.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c18-009",
    "from": "idea-f83-narracion-anidada",
    "to": "idea-f83-testimonio-interesado",
    "kind": "relaciona",
    "note": "Los niveles de relato condicionan el peso de la atribución.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          375400,
          384500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Los niveles de relato condicionan el peso de la atribución.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c18-010",
    "from": "idea-f83-custodia-conocimiento",
    "to": "idea-f83-secreto-interes",
    "kind": "relaciona",
    "note": "La confidencialidad protege la información, pero puede comprometer su continuidad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          368452,
          373000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La confidencialidad protege la información, pero puede comprometer su continuidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c18-011",
    "from": "idea-f83-familia-elegida",
    "to": "idea-f83-lealtad-coste",
    "kind": "ejemplifica",
    "note": "El vínculo construido da sentido al ofrecimiento patrimonial.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          392300,
          395230
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El vínculo construido da sentido al ofrecimiento patrimonial.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c18-012",
    "from": "idea-f83-conversion-monetaria-historica",
    "to": "idea-f83-patrimonio-liquidez",
    "kind": "matiza",
    "note": "La cuantificación nominal no establece por sí sola el valor disponible.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 18 · El tesoro",
        "characterRange": [
          392300,
          395230
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La cuantificación nominal no establece por sí sola el valor disponible.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  }
];
const enrich=[
  {
    "id": "idea-f83-etiquetado-desacuerdo",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 14 · El preso furioso y el preso loco",
      "characterRange": [
        249000,
        265800
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La etiqueta de demente condiciona la escucha de Faria y la interpretación de su conducta.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-incertidumbre-custodia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 14 · El preso furioso y el preso loco",
      "characterRange": [
        253100,
        256700
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Edmond identifica la falta de información sobre juicio y destino como fuente central de sufrimiento.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-confianza-vulnerada",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 14 · El preso furioso y el preso loco",
      "characterRange": [
        255000,
        256700
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Dantès recomienda confiar en el magistrado que lo perjudicó, sin conocer el conflicto de interés.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-burocracia-derechos",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 14 · El preso furioso y el preso loco",
      "characterRange": [
        251500,
        255900
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El inspector vuelve a las preguntas rutinarias aunque el preso demanda un juicio.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-opacidad-registro",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 14 · El preso furioso y el preso loco",
      "characterRange": [
        267100,
        268700
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Una anotación incriminatoria tardía bloquea la revisión de la detención.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-dignidad-custodia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 14 · El preso furioso y el preso loco",
      "characterRange": [
        269700,
        270442
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La asignación de números ilustra la pérdida administrativa de identidad personal.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-aislamiento-afliccion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 15 · El número 34 y el número 27",
      "characterRange": [
        270442,
        276500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La narración representa la soledad prolongada y la necesidad de comunicación.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-dignidad-custodia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 15 · El número 34 y el número 27",
      "characterRange": [
        270442,
        273500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Dantès pide conversación, libros y compañía, no solo subsistencia.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-convicciones-resiliencia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 15 · El número 34 y el número 27",
      "characterRange": [
        273400,
        276500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La oración se presenta como recurso ante la desesperación, con eficacia fluctuante en la escena.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-coercion-escalada",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 15 · El número 34 y el número 27",
      "characterRange": [
        272000,
        273500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La institución interpreta una petición de compañía como amenaza y la rechaza.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-tiempo-subjetivo",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 15 · El número 34 y el número 27",
      "characterRange": [
        280000,
        308237
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El capítulo contrapone pérdida de la cuenta del tiempo y atención intensa a señales de compañía.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-esperanza-interpretacion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 15 · El número 34 y el número 27",
      "characterRange": [
        284400,
        291400
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Edmond considera señales ambiguas de una posible ayuda y contrasta explicaciones.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-error-acumulado-medicion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 16 · Un sabio italiano",
      "characterRange": [
        310800,
        313400
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Faria atribuye la desviación a instrumentos y medidas insuficientes.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-promesa-limites",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 16 · Un sabio italiano",
      "characterRange": [
        321500,
        324500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El abate establece un límite moral a la cooperación con Edmond.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-actividad-percepcion-tiempo",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 16 · Un sabio italiano",
      "characterRange": [
        324400,
        329827
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La lectura y escritura llenan el tiempo de cautiverio.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-convicciones-resiliencia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 16 · Un sabio italiano",
      "characterRange": [
        313400,
        319000
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Faria interpreta su fracaso mediante sus convicciones religiosas, que también influyen en su renuncia.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-atribucion-intencion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 16 · Un sabio italiano",
      "characterRange": [
        316000,
        318000
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Faria atribuye su arresto a su proyecto político, sin verificación independiente.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-solidaridad-afinidad",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 16 · Un sabio italiano",
      "characterRange": [
        308237,
        315000
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Dantès valora al nuevo compañero incluso cuando no puede ayudarlo a escapar.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-beneficio-conflicto",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 17 · El calabozo del abate",
      "characterRange": [
        339000,
        341200
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Faria usa los beneficios profesionales y afectivos como punto de partida para identificar motivos.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-conflicto-imparcialidad",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 17 · El calabozo del abate",
      "characterRange": [
        346500,
        350800
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Faria relaciona el destinatario Noirtier con la conducta de Villefort.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-destruccion-prueba",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 17 · El calabozo del abate",
      "characterRange": [
        346500,
        350800
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El recuerdo de la carta quemada adquiere un significado distinto al descubrir el parentesco.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-observacion-inferencia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 17 · El calabozo del abate",
      "characterRange": [
        341000,
        346300
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La presencia y acceso a información permiten formular hipótesis, no atribuir automáticamente responsabilidad.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-libertad-intelectual",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 17 · El calabozo del abate",
      "characterRange": [
        351800,
        355200
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El estudio en compañía se convierte en una forma de autonomía durante la prisión.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-limites-morales-medios",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 17 · El calabozo del abate",
      "characterRange": [
        354500,
        357200
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El abate sigue rechazando el homicidio y condiciona su cooperación al compromiso de Edmond.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-solidaridad-riesgo",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 17 · El calabozo del abate",
      "characterRange": [
        364200,
        368452
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Edmond permanece voluntariamente con su amigo pese a perder una ventaja personal.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-promesa-limites",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 17 · El calabozo del abate",
      "characterRange": [
        364200,
        368452
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Faria lo libera de su palabra, pero Edmond reafirma libremente su compromiso.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-falsacion-rechazada",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 18 · El tesoro",
      "characterRange": [
        368452,
        375400
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Faria entrega el fragmento a Edmond como evidencia para que pueda reconsiderar su incredulidad.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-credibilidad-circular",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 18 · El tesoro",
      "characterRange": [
        368452,
        375400
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Edmond duda de la locura atribuida al abate al contrastarla con sus otras capacidades.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-testimonio-interesado",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 18 · El tesoro",
      "characterRange": [
        375400,
        392800
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El relato patrimonial de Faria requiere distinguir su versión, documentos ficticios y comprobaciones externas.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-secreto-interes",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 18 · El tesoro",
      "characterRange": [
        368452,
        395230
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Faria dice haber reservado la información hasta confiar plenamente en Edmond.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-lealtad-coste",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 18 · El tesoro",
      "characterRange": [
        392300,
        395230
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La confianza se traduce en un ofrecimiento patrimonial desinteresado.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-confianza-edad",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 18 · El tesoro",
      "characterRange": [
        368452,
        371600
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Faria explica que ha probado el carácter de Edmond antes de transmitir el secreto, en vez de basarse únicamente en una primera impresión.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-resultado-azar",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 18 · El tesoro",
      "characterRange": [
        386000,
        389800
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El descubrimiento fortuito del fragmento no convierte retrospectivamente toda inferencia posterior en certeza.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-conflicto-imparcialidad",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 18 · El tesoro",
      "characterRange": [
        376600,
        384500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El relato interno presenta la tensión entre poder, decisión institucional e interés patrimonial, sin acreditar acusaciones históricas.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  }
];
const ids=new Map(graph.nodes.map(n=>[n.id,n]));
if(nodes.some(n=>ids.has(n.id)))throw Error("F83: idea duplicada");
for(const n of nodes)ids.set(n.id,n);
if(edges.some(e=>!ids.has(e.from)||!ids.has(e.to))||enrich.some(e=>!ids.has(e.id)))throw Error("F83: extremo inexistente");
for(const entry of enrich)ids.get(entry.id).evidence.push(entry.evidence);
graph.nodes.push(...nodes);graph.edges.push(...edges);
progress.batches.push(...[
  {
    "start": 246334,
    "end": 270442,
    "sha256": "b295948ee8c18da0025ff10854cd2bc145fd94ea9bf02e029f779274af6c1f5c",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 14 · El preso furioso y el preso loco completo. Inspección penitenciaria, petición de justicia de Edmond, identificación de Faria y Antoine, ofertas de tesoro, registro incriminatorio y reducción administrativa de personas a números."
  },
  {
    "start": 270442,
    "end": 308237,
    "sha256": "afbcc5acbf575fe6e0fdee2d3edd29dfcbe28b62dc90bc45c89fefdac15af819",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 15 · El número 34 y el número 27 completo. Desesperación y recuperación de esperanza, contraste de hipótesis ante un ruido, primer diálogo de los presos 34 y 27, confianza incipiente y discrepancias cronológicas."
  },
  {
    "start": 308237,
    "end": 329827,
    "sha256": "19fad40d18df90529500430107ed16399b8439efd30c5968edfe6db0aa61db6a",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 16 · Un sabio italiano completo. Autobiografía y tesis política del abate, referentes históricos y autores, aprendizaje autodidacta, resignación, ejemplo y límites éticos de la búsqueda de libertad."
  },
  {
    "start": 329827,
    "end": 368452,
    "sha256": "65a118ea9590aaf28a2477bba498a2755596532d62876eb281ca7ab49b36c366",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 17 · El calabozo del abate completo. Instrumentos de estudio, investigación retrospectiva de la denuncia, inferencias y sesgos, descubrimiento del parentesco de Villefort, educación, crisis de salud de Faria y promesa de lealtad."
  },
  {
    "start": 368452,
    "end": 395230,
    "sha256": "d5ac2f239128362ec1eb8c42ef48c74fa180faae977038c45cfc95cc2460f360",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 18 · El tesoro completo. Relato de los Spada y los Borgia, documento parcialmente quemado, reconstrucción conjetural, búsqueda patrimonial, estimación del tesoro, legitimidad de la herencia y vínculo filial elegido."
  }
]);progress.lastRead="2026-12-14";
})();

/* F83 capítulos 19–23: revisión canónica individual. */
(function(){
"use strict";
const graph=window.IDEALAB_IDEAS_GRAPH;
const progress=graph.sourceProgress["libro-conde-montecristo"];
if(!progress||progress.sha256!=="68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731"||progress.batches.at(-1).end!==395230)throw Error("F83: cursor previo no reconciliado");
const nodes=[
  {
    "id": "idea-f83-conocimiento-capital-inalienable",
    "title": "El conocimiento constituye una riqueza que no se reduce a la propiedad material",
    "statement": "Edmond considera que la formación y el vínculo con Faria valen más que un tesoro incierto y representan capacidades que el poder no puede simplemente confiscar. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 19 · El tercer acceso",
      "exactQuote": false
    },
    "inquiry": "¿Qué parte del capital humano conserva su valor cuando se pierden recursos materiales?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 19 · El tercer acceso",
        "characterRange": [
          398100,
          400000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond considera que la formación y el vínculo con Faria valen más que un tesoro incierto y representan capacidades que el poder no puede simplemente confiscar.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-riqueza-medios-fines",
    "title": "La riqueza amplía la capacidad de actuar, pero no determina la finalidad moral",
    "statement": "Faria piensa en los beneficios que una fortuna permitiría aportar a los amigos; Edmond piensa también en el poder que daría sobre los enemigos. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 19 · El tercer acceso",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir capacidad instrumental y finalidad ética de la riqueza?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 19 · El tercer acceso",
        "characterRange": [
          395230,
          396500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria piensa en los beneficios que una fortuna permitiría aportar a los amigos; Edmond piensa también en el poder que daría sobre los enemigos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-persistencia-evidencia-tiempo",
    "title": "La existencia pasada de un bien no demuestra su permanencia en el presente",
    "statement": "Edmond distingue la posible existencia original del tesoro de la hipótesis de que siga allí tras varios siglos. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 19 · El tercer acceso",
      "exactQuote": false
    },
    "inquiry": "¿Qué pruebas de continuidad y conservación serían necesarias para inferir la existencia actual?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 19 · El tercer acceso",
        "characterRange": [
          396300,
          397300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond distingue la posible existencia original del tesoro de la hipótesis de que siga allí tras varios siglos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-redundancia-conocimiento",
    "title": "La preservación de conocimiento crítico requiere redundancia y continuidad",
    "statement": "Faria intenta asegurar la continuidad del contenido del documento mediante la memoria de Edmond; la destrucción de una copia implica también un coste de trazabilidad. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Información e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 19 · El tercer acceso",
      "exactQuote": false
    },
    "inquiry": "¿Cómo equilibrar redundancia, confidencialidad, fiabilidad de la memoria y conservación documental?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 19 · El tercer acceso",
        "characterRange": [
          399000,
          401200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria intenta asegurar la continuidad del contenido del documento mediante la memoria de Edmond; la destrucción de una copia implica también un coste de trazabilidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-virtud-eleccion",
    "title": "El valor moral de una acción puede depender de que existan alternativas reales",
    "statement": "Edmond observa que la imposibilidad material de escapar le priva incluso de elegir libremente cumplir su promesa de permanecer con Faria. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 19 · El tercer acceso",
      "exactQuote": false
    },
    "inquiry": "¿Qué diferencia hay entre una conducta voluntaria y el mismo resultado impuesto por las circunstancias?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 19 · El tercer acceso",
        "characterRange": [
          397200,
          398500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond observa que la imposibilidad material de escapar le priva incluso de elegir libremente cumplir su promesa de permanecer con Faria.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-altruismo-final-vida",
    "title": "El cuidado puede prolongarse como preocupación por el futuro de otra persona",
    "statement": "Faria centra sus esperanzas en la vida futura de Edmond y en transmitirle su legado. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 19 · El tercer acceso",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se distingue el cuidado genuino de la proyección de deseos propios?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 19 · El tercer acceso",
        "characterRange": [
          399500,
          407300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Faria centra sus esperanzas en la vida futura de Edmond y en transmitirle su legado.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-responsabilidad-protocolo",
    "title": "El cumplimiento de formalidades puede responder a la autoprotección del responsable",
    "statement": "El gobernador insiste en las formalidades de comprobación de la muerte para cubrir su responsabilidad. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 19 · El tercer acceso",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo los procedimientos protegen derechos y cuándo se convierten en defensa burocrática?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 19 · El tercer acceso",
        "characterRange": [
          412500,
          415000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El gobernador insiste en las formalidades de comprobación de la muerte para cubrir su responsabilidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-empatia-proximidad",
    "title": "La proximidad afectiva modifica la percepción de una pérdida",
    "statement": "Edmond experimenta dolor ante la indiferencia y las burlas de los funcionarios, que no compartían su relación con Faria. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 19 · El tercer acceso",
      "exactQuote": false
    },
    "inquiry": "¿Qué permite mantener el respeto debido a personas con las que no existe un vínculo afectivo?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 19 · El tercer acceso",
        "characterRange": [
          410000,
          417281
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond experimenta dolor ante la indiferencia y las burlas de los funcionarios, que no compartían su relación con Faria.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-apariencia-conducta-privada",
    "title": "La conducta visible no revela necesariamente las capacidades ni las intenciones privadas",
    "statement": "El carcelero describe a Faria como inofensivo y supone que nunca habría intentado salir, mientras el lector conoce una historia diferente. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 19 · El tercer acceso",
      "exactQuote": false
    },
    "inquiry": "¿Qué límites tiene inferir conductas no observadas a partir de un comportamiento habitual?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 19 · El tercer acceso",
        "characterRange": [
          412000,
          416500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El carcelero describe a Faria como inofensivo y supone que nunca habría intentado salir, mientras el lector conoce una historia diferente.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-duelo-sentido",
    "title": "La pérdida de un vínculo significativo puede alterar el sentido vital y las motivaciones",
    "statement": "Tras la muerte de Faria, Edmond vuelve a experimentar soledad intensa y posteriormente expresa deseo de recuperar la libertad. Es una representación literaria, no una pauta clínica. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 20 · El cementerio del castillo de If",
      "exactQuote": false
    },
    "inquiry": "¿Qué papel desempeñan los vínculos, el apoyo y las nuevas fuentes de sentido durante el duelo?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 20 · El cementerio del castillo de If",
        "characterRange": [
          417281,
          420281
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Tras la muerte de Faria, Edmond vuelve a experimentar soledad intensa y posteriormente expresa deseo de recuperar la libertad. Es una representación literaria, no una pauta clínica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-sufrimiento-no-finalidad",
    "title": "El sufrimiento pasado no obliga a asumir riesgos futuros",
    "statement": "Edmond invoca los años padecidos para defender su decisión de seguir viviendo; el argumento invita a distinguir sentido personal, costes hundidos y evaluación de alternativas actuales. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 20 · El cementerio del castillo de If",
      "exactQuote": false
    },
    "inquiry": "¿Cómo evitar que el pasado determine por sí solo las decisiones presentes?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 20 · El cementerio del castillo de If",
        "characterRange": [
          418500,
          420281
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond invoca los años padecidos para defender su decisión de seguir viviendo; el argumento invita a distinguir sentido personal, costes hundidos y evaluación de alternativas actuales.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-riesgo-desesperacion",
    "title": "La falta de alternativas percibidas puede modificar la tolerancia al riesgo",
    "statement": "Edmond considera una opción de enorme incertidumbre al percibir que las vías ordinarias están cerradas; no se detallan métodos ni se recomienda imitar su conducta. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 20 · El cementerio del castillo de If",
      "exactQuote": false
    },
    "inquiry": "¿Qué relación existe entre alternativas percibidas, desesperación y valoración de riesgo?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 20 · El cementerio del castillo de If",
        "characterRange": [
          419200,
          423200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond considera una opción de enorme incertidumbre al percibir que las vías ordinarias están cerradas; no se detallan métodos ni se recomienda imitar su conducta.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-supuesto-operativo-erroneo",
    "title": "Un plan puede fracasar cuando un supuesto básico sobre el entorno es falso",
    "statement": "Edmond anticipa un destino funerario distinto del que finalmente encuentra. El caso muestra el coste de basar decisiones en información no comprobada. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 20 · El cementerio del castillo de If",
      "exactQuote": false
    },
    "inquiry": "¿Qué supuestos críticos deben validarse y qué contingencias siguen abiertas?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 20 · El cementerio del castillo de If",
        "characterRange": [
          420281,
          428173
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond anticipa un destino funerario distinto del que finalmente encuentra. El caso muestra el coste de basar decisiones en información no comprobada.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-rutina-deteccion",
    "title": "Una rutina repetida puede reducir la atención a señales de cambio",
    "statement": "La narración muestra que los hábitos previos condicionan las expectativas de los encargados de la prisión. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 20 · El cementerio del castillo de If",
      "exactQuote": false
    },
    "inquiry": "¿Cómo diseñar verificaciones proporcionadas que no dependan exclusivamente de la familiaridad?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 20 · El cementerio del castillo de If",
        "characterRange": [
          421500,
          423500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La narración muestra que los hábitos previos condicionan las expectativas de los encargados de la prisión.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-proposito-justicia-venganza",
    "title": "Recuperar un propósito no vuelve moralmente legítimo cualquier objetivo",
    "statement": "Edmond combina el deseo de vivir, agradecer a amigos y castigar a adversarios. La recuperación de agencia no valida la venganza. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 20 · El cementerio del castillo de If",
      "exactQuote": false
    },
    "inquiry": "¿Cómo orientar un propósito de recuperación hacia justicia y reparación sin justificar daño?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 20 · El cementerio del castillo de If",
        "characterRange": [
          418500,
          420281
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond combina el deseo de vivir, agradecer a amigos y castigar a adversarios. La recuperación de agencia no valida la venganza.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-competencia-conservada",
    "title": "Una competencia adquirida previamente puede conservar valor tras una interrupción",
    "statement": "Edmond comprueba dentro del relato que mantiene capacidades marítimas tras el cautiverio, recordando la importancia de conservarlas. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 21 · La isla de Tiboulen",
      "exactQuote": false
    },
    "inquiry": "¿Qué distingue capacidades retenidas, deterioro y readaptación después de una interrupción?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 21 · La isla de Tiboulen",
        "characterRange": [
          431000,
          434000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond comprueba dentro del relato que mantiene capacidades marítimas tras el cautiverio, recordando la importancia de conservarlas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-miedo-percepcion-amenazas",
    "title": "El miedo intenso puede sesgar la percepción hacia amenazas no confirmadas",
    "statement": "Edmond interpreta elementos ambiguos del entorno como posibles señales de persecución. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 21 · La isla de Tiboulen",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencias permiten diferenciar señales reales de amenaza y expectativas inducidas por miedo?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 21 · La isla de Tiboulen",
        "characterRange": [
          431000,
          434000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond interpreta elementos ambiguos del entorno como posibles señales de persecución.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-recursos-fisicos-decision",
    "title": "La evaluación de alternativas cambia cuando disminuyen los recursos físicos disponibles",
    "statement": "El personaje experimenta agotamiento y modifica su evaluación de opciones de auxilio; no se extraen recomendaciones de supervivencia. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 21 · La isla de Tiboulen",
      "exactQuote": false
    },
    "inquiry": "¿Cómo incorporar fatiga, límites físicos y necesidad de ayuda en decisiones bajo presión?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 21 · La isla de Tiboulen",
        "characterRange": [
          438000,
          446200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El personaje experimenta agotamiento y modifica su evaluación de opciones de auxilio; no se extraen recomendaciones de supervivencia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-auxilio-prejuicio-apariencia",
    "title": "La apariencia puede generar prejuicios que obstaculicen una decisión de ayuda",
    "statement": "Jacopo admite haber dudado por el aspecto de Edmond, pero finalmente lo auxilia. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Sociedad",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 21 · La isla de Tiboulen",
      "exactQuote": false
    },
    "inquiry": "¿Cómo evitar que una impresión superficial sustituya la evaluación de una necesidad de ayuda?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 21 · La isla de Tiboulen",
        "characterRange": [
          446000,
          449300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Jacopo admite haber dudado por el aspecto de Edmond, pero finalmente lo auxilia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-identidad-declarada-verificada",
    "title": "Una identidad declarada no equivale a una identidad acreditada",
    "statement": "Edmond adopta una identidad verbal falsa en el relato; la narración distingue la afirmación de su verdadera biografía. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 21 · La isla de Tiboulen",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencia independiente permite validar una identidad sin confundir coherencia narrativa con verificación?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 21 · La isla de Tiboulen",
        "characterRange": [
          446000,
          449300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond adopta una identidad verbal falsa en el relato; la narración distingue la afirmación de su verdadera biografía.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-competencia-demostrada",
    "title": "Una prueba de desempeño puede aportar evidencia superior a una promesa de capacidad",
    "statement": "El patrón deja de depender exclusivamente de las afirmaciones de Edmond cuando observa su competencia marítima. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 21 · La isla de Tiboulen",
      "exactQuote": false
    },
    "inquiry": "¿Qué pruebas de desempeño son relevantes para una decisión de contratación?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 21 · La isla de Tiboulen",
        "characterRange": [
          448000,
          452300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El patrón deja de depender exclusivamente de las afirmaciones de Edmond cuando observa su competencia marítima.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-equidad-merito-salarial",
    "title": "La igualdad de remuneración y la retribución según competencia pueden entrar en tensión",
    "statement": "Edmond propone cobrar lo mismo que sus compañeros, mientras Jacopo sostiene que su mayor competencia merece otra valoración. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 21 · La isla de Tiboulen",
      "exactQuote": false
    },
    "inquiry": "¿Cómo equilibrar igualdad, aportación marginal y negociación contractual?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 21 · La isla de Tiboulen",
        "characterRange": [
          450000,
          452300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond propone cobrar lo mismo que sus compañeros, mientras Jacopo sostiene que su mayor competencia merece otra valoración.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-interes-utilidad-confianza",
    "title": "La utilidad esperada de una persona puede influir en la disposición a investigar dudas sobre ella",
    "statement": "El patrón valora positivamente la incorporación de Edmond aun cuando contempla la posibilidad de una identidad diferente. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 21 · La isla de Tiboulen",
      "exactQuote": false
    },
    "inquiry": "¿Cómo separar utilidad profesional, credibilidad y diligencia debida?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 21 · La isla de Tiboulen",
        "characterRange": [
          452000,
          453500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El patrón valora positivamente la incorporación de Edmond aun cuando contempla la posibilidad de una identidad diferente.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-tiempo-identidad-biografica",
    "title": "La pérdida de referencias temporales puede alterar la continuidad biográfica",
    "statement": "Edmond necesita conocer la fecha y confronta los catorce años de vida transcurridos. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 21 · La isla de Tiboulen",
      "exactQuote": false
    },
    "inquiry": "¿Cómo afecta el acceso a referencias temporales a la reconstrucción de una historia personal?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 21 · La isla de Tiboulen",
        "characterRange": [
          452000,
          454999
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond necesita conocer la fecha y confronta los catorce años de vida transcurridos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-identidad-transformada",
    "title": "Los cambios prolongados pueden alterar el reconocimiento de la propia identidad",
    "statement": "Edmond compara su aspecto, su memoria y su carácter actual con la imagen que conservaba de su juventud. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 22 · Los contrabandistas",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se reconcilian continuidad biográfica y cambios físicos, emocionales o sociales?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          457500,
          461300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond compara su aspecto, su memoria y su carácter actual con la imagen que conservaba de su juventud.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-ignorancia-deliberada",
    "title": "Un incentivo puede favorecer la ignorancia deliberada de información inconveniente",
    "statement": "El narrador plantea que el patrón podría preferir desconocer aspectos del origen de un tripulante útil. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 22 · Los contrabandistas",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencia permite distinguir falta de información, negligencia e ignorancia deliberada?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          455000,
          458000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador plantea que el patrón podría preferir desconocer aspectos del origen de un tripulante útil.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-comunicacion-linguistica-costes",
    "title": "El conocimiento de idiomas puede reducir barreras y costes de intermediación",
    "statement": "El narrador atribuye al patrón una competencia lingüística que facilita la comunicación directa. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 22 · Los contrabandistas",
      "exactQuote": false
    },
    "inquiry": "¿Qué costes, errores y dependencias se reducen cuando existe competencia lingüística compartida?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          455000,
          456300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador atribuye al patrón una competencia lingüística que facilita la comunicación directa.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-tolerancia-dolor-moral",
    "title": "Resistir el dolor físico no equivale a desarrollar fortaleza moral",
    "statement": "Edmond interpreta su reacción ante una herida como señal de transformación, mientras el narrador observa su creciente indiferencia ante el sufrimiento ajeno. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 22 · Los contrabandistas",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir tolerancia física, regulación emocional y responsabilidad moral?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          465000,
          467500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond interpreta su reacción ante una herida como señal de transformación, mientras el narrador observa su creciente indiferencia ante el sufrimiento ajeno.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-ayuda-no-transaccion",
    "title": "La ayuda desinteresada no tiene por qué convertirse en una transacción económica",
    "statement": "Jacopo rechaza el pago que Edmond le ofrece por haberlo cuidado. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 22 · Los contrabandistas",
      "exactQuote": false
    },
    "inquiry": "¿Qué motivaciones y obligaciones distinguen reciprocidad, amistad y relación mercantil?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          466000,
          468400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Jacopo rechaza el pago que Edmond le ofrece por haberlo cuidado.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-contraejemplo-generalizacion",
    "title": "Una experiencia incompatible con una visión absoluta obliga a reconsiderarla",
    "statement": "El narrador contrapone la visión sombría de Edmond y el optimismo satirizado por Pangloss con una acción altruista de Jacopo. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 22 · Los contrabandistas",
      "exactQuote": false
    },
    "inquiry": "¿Qué observaciones refutan una afirmación universal y qué generalización más limitada quedaría?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          466000,
          469100
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador contrapone la visión sombría de Edmond y el optimismo satirizado por Pangloss con una acción altruista de Jacopo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-mentoria-cadena",
    "title": "El conocimiento recibido puede multiplicar su valor al ser transmitido a terceros",
    "statement": "Edmond reproduce con Jacopo el papel formativo que Faria desempeñó con él. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Sociedad",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 22 · Los contrabandistas",
      "exactQuote": false
    },
    "inquiry": "¿Qué condiciones permiten que una mentoría genere nuevas cadenas de aprendizaje?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          467000,
          469100
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond reproduce con Jacopo el papel formativo que Faria desempeñó con él.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-aspiracion-movilidad",
    "title": "El aprendizaje puede ampliar las aspiraciones de movilidad profesional",
    "statement": "Edmond anima a Jacopo a imaginar una futura posición de capitán mediante el desarrollo de capacidades. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Sociedad",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 22 · Los contrabandistas",
      "exactQuote": false
    },
    "inquiry": "¿Qué barreras estructurales y capacidades individuales condicionan la movilidad?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          467000,
          469100
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond anima a Jacopo a imaginar una futura posición de capitán mediante el desarrollo de capacidades.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-paciencia-objetivos",
    "title": "Distinguir objetivos ciertos de expectativas inciertas puede ayudar a ordenar prioridades",
    "statement": "Edmond reconoce que la libertad ya obtenida tenía valor propio, aunque ahora espere una riqueza no confirmada. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 22 · Los contrabandistas",
      "exactQuote": false
    },
    "inquiry": "¿Cómo asignar valor a resultados alcanzados sin subordinarlos a expectativas futuras?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          462000,
          464200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond reconoce que la libertad ya obtenida tenía valor propio, aunque ahora espere una riqueza no confirmada.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-riesgo-cero",
    "title": "Pretender eliminar toda incertidumbre puede paralizar una decisión",
    "statement": "El narrador presenta a Edmond como extremadamente prudente y consciente de que no toda incertidumbre puede eliminarse. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 22 · Los contrabandistas",
      "exactQuote": false
    },
    "inquiry": "¿Qué incertidumbre residual resulta aceptable y qué condiciones justificarían no actuar?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          468900,
          470000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador presenta a Edmond como extremadamente prudente y consciente de que no toda incertidumbre puede eliminarse.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-redes-coordinacion",
    "title": "El poder de una red depende de la capacidad de coordinar voluntades dispersas",
    "statement": "Edmond observa la red de marineros y reflexiona sobre el poder de quien consiguiera coordinarla. No se extraen técnicas de organización ilícita. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 22 · Los contrabandistas",
      "exactQuote": false
    },
    "inquiry": "¿Qué diferencia existe entre autoridad formal, coordinación voluntaria y poder de red?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          469000,
          471000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond observa la red de marineros y reflexiona sobre el poder de quien consiguiera coordinarla. No se extraen técnicas de organización ilícita.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-adaptacion-aspiraciones",
    "title": "Al alcanzar un objetivo pueden surgir aspiraciones que reduzcan su valor percibido",
    "statement": "El narrador observa que Edmond, que antes solo deseaba la libertad, comienza a considerar insuficiente ese logro ante la expectativa de riqueza. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 23 · La isla de Monte-Cristo",
      "exactQuote": false
    },
    "inquiry": "¿Qué diferencia hay entre adaptación hedónica, ambición productiva e insatisfacción persistente?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          481000,
          482500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador observa que Edmond, que antes solo deseaba la libertad, comienza a considerar insuficiente ese logro ante la expectativa de riqueza.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-expectativa-referencia-riqueza",
    "title": "Una expectativa de ganancia puede cambiar el punto de referencia con que se evalúa la riqueza actual",
    "statement": "Edmond juzga modestas las ganancias de la tripulación en comparación con el tesoro esperado, y reconoce que podría valorarlas de modo distinto si se desengañara. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 23 · La isla de Monte-Cristo",
      "exactQuote": false
    },
    "inquiry": "¿Cómo afectan las expectativas y los puntos de referencia a la percepción de riqueza?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          481000,
          482500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond juzga modestas las ganancias de la tripulación en comparación con el tesoro esperado, y reconoce que podría valorarlas de modo distinto si se desengañara.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-ansiedad-anticipatoria",
    "title": "La incertidumbre sobre un resultado de gran valor puede aumentar la ansiedad anticipatoria",
    "statement": "Edmond alterna expectativas y temores e imagina resultados incompatibles antes de llegar a la isla. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 23 · La isla de Monte-Cristo",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir valoración racional de escenarios y rumiación anticipatoria?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          472262,
          477800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond alterna expectativas y temores e imagina resultados incompatibles antes de llegar a la isla.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-liderazgo-claridad",
    "title": "La claridad de las instrucciones y la competencia pueden favorecer liderazgo informal",
    "statement": "El narrador atribuye la disposición de la tripulación a obedecer a la claridad y facilidad de ejecución de las órdenes de Edmond. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 23 · La isla de Monte-Cristo",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir legitimidad ganada, autoridad formal y aceptación voluntaria?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          474000,
          476000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador atribuye la disposición de la tripulación a obedecer a la claridad y facilidad de ejecución de las órdenes de Edmond.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-soledad-elegida",
    "title": "La soledad elegida no tiene el mismo significado que el aislamiento impuesto",
    "statement": "Tras años de privación de compañía, Edmond busca ocasionalmente momentos voluntarios de reflexión. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 23 · La isla de Monte-Cristo",
      "exactQuote": false
    },
    "inquiry": "¿Qué diferencias producen autonomía, contexto y posibilidad de reconexión en la experiencia de la soledad?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          474800,
          476800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Tras años de privación de compañía, Edmond busca ocasionalmente momentos voluntarios de reflexión.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-evidencia-ausencia",
    "title": "La ausencia de conocimiento sobre un fenómeno no demuestra su inexistencia",
    "statement": "Jacopo dice no conocer cuevas en la isla; Edmond considera otras explicaciones en lugar de tratar esa respuesta como prueba concluyente. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 23 · La isla de Monte-Cristo",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo una ausencia de observación constituye evidencia negativa y cuándo solo falta de información?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          477000,
          479500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Jacopo dice no conocer cuevas en la isla; Edmond considera otras explicaciones en lugar de tratar esa respuesta como prueba concluyente.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-indicios-atribucion",
    "title": "Un indicio material requiere distinguir su observación de la atribución de su origen",
    "statement": "Edmond interpreta ciertas marcas como señales humanas y plantea que pudieron proceder de Spada, pero no tiene aún prueba independiente de autoría. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 23 · La isla de Monte-Cristo",
      "exactQuote": false
    },
    "inquiry": "¿Qué evidencias podrían fechar o atribuir un indicio sin confundir observación e interpretación?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          481500,
          484400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond interpreta ciertas marcas como señales humanas y plantea que pudieron proceder de Spada, pero no tiene aún prueba independiente de autoría.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-cuidado-coste-oportunidad",
    "title": "Una decisión de cuidado puede implicar renunciar a ingresos o a planes propios",
    "statement": "El patrón considera retrasar su actividad y Jacopo ofrece permanecer con Edmond aunque pierda su parte de las ganancias. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 23 · La isla de Monte-Cristo",
      "exactQuote": false
    },
    "inquiry": "¿Cómo evaluar el coste de oportunidad en acciones de solidaridad sin reducir su significado al dinero?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          484000,
          490150
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El patrón considera retrasar su actividad y Jacopo ofrece permanecer con Edmond aunque pierda su parte de las ganancias.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-confianza-grupo-estigma",
    "title": "La pertenencia a un grupo estigmatizado no determina la conducta moral individual",
    "statement": "Los marineros, descritos como contrabandistas, muestran solidaridad hacia un compañero; la escena no legitima su actividad ilícita. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Sociedad",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 23 · La isla de Monte-Cristo",
      "exactQuote": false
    },
    "inquiry": "¿Cómo valorar una conducta individual sin inferirla de la categoría social o profesional?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          484000,
          490150
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Los marineros, descritos como contrabandistas, muestran solidaridad hacia un compañero; la escena no legitima su actividad ilícita.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-conflicto-secreto-afecto",
    "title": "Preservar un interés secreto puede entrar en tensión con la confianza de quienes ofrecen ayuda",
    "statement": "Edmond busca permanecer solo y rechaza la ayuda de Jacopo, cuyo gesto interpreta como generoso. El episodio plantea un conflicto ético, no una técnica de engaño. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 23 · La isla de Monte-Cristo",
      "exactQuote": false
    },
    "inquiry": "¿Cómo compatibilizar privacidad, autonomía y deberes hacia quienes actúan de buena fe?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          484000,
          490150
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond busca permanecer solo y rechaza la ayuda de Jacopo, cuyo gesto interpreta como generoso. El episodio plantea un conflicto ético, no una técnica de engaño.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-hipotesis-preferida-infalibilidad",
    "title": "La confianza en un maestro puede sesgar la evaluación de una hipótesis propia",
    "statement": "Edmond alterna dudas con la convicción de que Faria no pudo equivocarse; la confianza personal no confirma el origen de los indicios. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 23 · La isla de Monte-Cristo",
      "exactQuote": false
    },
    "inquiry": "¿Cómo someter a revisión una hipótesis de una fuente altamente respetada?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          477000,
          484400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond alterna dudas con la convicción de que Faria no pudo equivocarse; la confianza personal no confirma el origen de los indicios.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  }
];
const edges=[
  {
    "id": "r-f83-c19-001",
    "from": "idea-f83-conocimiento-capital-inalienable",
    "to": "idea-f83-libertad-intelectual",
    "kind": "ejemplifica",
    "note": "La formación aparece como una capacidad que permanece durante el encierro.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 19 · El tercer acceso",
        "characterRange": [
          398100,
          400000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La formación aparece como una capacidad que permanece durante el encierro.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c19-002",
    "from": "idea-f83-riqueza-medios-fines",
    "to": "idea-f83-reduccion-economica",
    "kind": "matiza",
    "note": "La misma riqueza puede emplearse con fines morales opuestos.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 19 · El tercer acceso",
        "characterRange": [
          395230,
          396500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La misma riqueza puede emplearse con fines morales opuestos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c19-003",
    "from": "idea-f83-persistencia-evidencia-tiempo",
    "to": "idea-f83-convergencia-evidencia",
    "kind": "matiza",
    "note": "La evidencia documental antigua no resuelve la continuidad temporal del patrimonio.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 19 · El tercer acceso",
        "characterRange": [
          396300,
          397300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La evidencia documental antigua no resuelve la continuidad temporal del patrimonio.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c19-004",
    "from": "idea-f83-redundancia-conocimiento",
    "to": "idea-f83-custodia-conocimiento",
    "kind": "relaciona",
    "note": "La continuidad requiere preservar información más allá de un soporte.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 19 · El tercer acceso",
        "characterRange": [
          399000,
          401200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La continuidad requiere preservar información más allá de un soporte.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c19-005",
    "from": "idea-f83-virtud-eleccion",
    "to": "idea-f83-lealtad-coste",
    "kind": "matiza",
    "note": "El sacrificio voluntario se distingue del impuesto por una restricción.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 19 · El tercer acceso",
        "characterRange": [
          397200,
          398500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El sacrificio voluntario se distingue del impuesto por una restricción.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c19-006",
    "from": "idea-f83-altruismo-final-vida",
    "to": "idea-f83-familia-elegida",
    "kind": "ejemplifica",
    "note": "La preocupación por el futuro expresa el vínculo filial.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 19 · El tercer acceso",
        "characterRange": [
          399500,
          407300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La preocupación por el futuro expresa el vínculo filial.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c19-007",
    "from": "idea-f83-responsabilidad-protocolo",
    "to": "idea-f83-auditoria-ritual",
    "kind": "relaciona",
    "note": "El procedimiento puede perder su finalidad cuando se centra en el cumplimiento.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 19 · El tercer acceso",
        "characterRange": [
          412500,
          415000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El procedimiento puede perder su finalidad cuando se centra en el cumplimiento.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c19-008",
    "from": "idea-f83-empatia-proximidad",
    "to": "idea-f83-dignidad-custodia",
    "kind": "relaciona",
    "note": "La ausencia de un vínculo personal no elimina el deber de trato digno.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 19 · El tercer acceso",
        "characterRange": [
          410000,
          417281
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La ausencia de un vínculo personal no elimina el deber de trato digno.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c19-009",
    "from": "idea-f83-apariencia-conducta-privada",
    "to": "idea-f83-observacion-inferencia",
    "kind": "ejemplifica",
    "note": "La conducta visible es insuficiente para inferir acciones desconocidas.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 19 · El tercer acceso",
        "characterRange": [
          412000,
          416500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La conducta visible es insuficiente para inferir acciones desconocidas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c20-001",
    "from": "idea-f83-duelo-sentido",
    "to": "idea-f83-compania-necesidad",
    "kind": "relaciona",
    "note": "La pérdida del vínculo revela el valor del contacto humano.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 20 · El cementerio del castillo de If",
        "characterRange": [
          417281,
          420281
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La pérdida del vínculo revela el valor del contacto humano.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c20-002",
    "from": "idea-f83-sufrimiento-no-finalidad",
    "to": "idea-f83-compromiso-rigido",
    "kind": "matiza",
    "note": "La experiencia previa puede motivar una decisión sin justificar persistencia irreflexiva.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 20 · El cementerio del castillo de If",
        "characterRange": [
          418500,
          420281
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La experiencia previa puede motivar una decisión sin justificar persistencia irreflexiva.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c20-003",
    "from": "idea-f83-riesgo-desesperacion",
    "to": "idea-f83-esperanza-agencia",
    "kind": "relaciona",
    "note": "La percepción de alternativas cambia la disposición a actuar.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 20 · El cementerio del castillo de If",
        "characterRange": [
          419200,
          423200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La percepción de alternativas cambia la disposición a actuar.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c20-004",
    "from": "idea-f83-supuesto-operativo-erroneo",
    "to": "idea-f83-error-acumulado-medicion",
    "kind": "relaciona",
    "note": "Ambos ejemplos muestran el efecto de supuestos incorrectos sobre un resultado.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 20 · El cementerio del castillo de If",
        "characterRange": [
          420281,
          428173
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Ambos ejemplos muestran el efecto de supuestos incorrectos sobre un resultado.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c20-005",
    "from": "idea-f83-rutina-deteccion",
    "to": "idea-f83-apariencia-conducta-privada",
    "kind": "relaciona",
    "note": "La confianza en hábitos observables puede limitar la evaluación de cambios.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 20 · El cementerio del castillo de If",
        "characterRange": [
          421500,
          423500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La confianza en hábitos observables puede limitar la evaluación de cambios.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c20-006",
    "from": "idea-f83-proposito-justicia-venganza",
    "to": "idea-f83-limites-morales-medios",
    "kind": "matiza",
    "note": "La recuperación de libertad no legitima una represalia.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 20 · El cementerio del castillo de If",
        "characterRange": [
          418500,
          420281
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La recuperación de libertad no legitima una represalia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c21-001",
    "from": "idea-f83-competencia-conservada",
    "to": "idea-f83-ejemplo-autoeficacia",
    "kind": "relaciona",
    "note": "Las capacidades previas pueden sostener la percepción de agencia.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 21 · La isla de Tiboulen",
        "characterRange": [
          431000,
          434000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Las capacidades previas pueden sostener la percepción de agencia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c21-002",
    "from": "idea-f83-miedo-percepcion-amenazas",
    "to": "idea-f83-observacion-inferencia",
    "kind": "matiza",
    "note": "Una percepción ambigua no demuestra que exista una amenaza.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 21 · La isla de Tiboulen",
        "characterRange": [
          431000,
          434000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Una percepción ambigua no demuestra que exista una amenaza.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c21-003",
    "from": "idea-f83-recursos-fisicos-decision",
    "to": "idea-f83-riesgo-desesperacion",
    "kind": "relaciona",
    "note": "La disponibilidad real de recursos condiciona la valoración de alternativas.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 21 · La isla de Tiboulen",
        "characterRange": [
          438000,
          446200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La disponibilidad real de recursos condiciona la valoración de alternativas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c21-004",
    "from": "idea-f83-auxilio-prejuicio-apariencia",
    "to": "idea-f83-estereotipo-investigacion",
    "kind": "relaciona",
    "note": "Una característica percibida no demuestra la conducta individual.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 21 · La isla de Tiboulen",
        "characterRange": [
          446000,
          449300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Una característica percibida no demuestra la conducta individual.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c21-005",
    "from": "idea-f83-identidad-declarada-verificada",
    "to": "idea-f83-testimonio-interesado",
    "kind": "ejemplifica",
    "note": "Una versión personal necesita corroboración.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 21 · La isla de Tiboulen",
        "characterRange": [
          446000,
          449300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Una versión personal necesita corroboración.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c21-006",
    "from": "idea-f83-competencia-demostrada",
    "to": "idea-f83-merito-antiguedad",
    "kind": "ejemplifica",
    "note": "El desempeño observado aporta evidencia de capacidad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 21 · La isla de Tiboulen",
        "characterRange": [
          448000,
          452300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El desempeño observado aporta evidencia de capacidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c21-007",
    "from": "idea-f83-equidad-merito-salarial",
    "to": "idea-f83-competencia-demostrada",
    "kind": "relaciona",
    "note": "La valoración de una habilidad puede influir en la remuneración.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 21 · La isla de Tiboulen",
        "characterRange": [
          450000,
          452300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La valoración de una habilidad puede influir en la remuneración.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c21-008",
    "from": "idea-f83-interes-utilidad-confianza",
    "to": "idea-f83-conflicto-imparcialidad",
    "kind": "relaciona",
    "note": "El beneficio esperado puede sesgar la evaluación.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 21 · La isla de Tiboulen",
        "characterRange": [
          452000,
          453500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El beneficio esperado puede sesgar la evaluación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c21-009",
    "from": "idea-f83-tiempo-identidad-biografica",
    "to": "idea-f83-autoconcepto-rol",
    "kind": "relaciona",
    "note": "El personaje debe reconciliar su historia personal con el tiempo perdido.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 21 · La isla de Tiboulen",
        "characterRange": [
          452000,
          454999
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El personaje debe reconciliar su historia personal con el tiempo perdido.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c22-001",
    "from": "idea-f83-identidad-transformada",
    "to": "idea-f83-tiempo-identidad-biografica",
    "kind": "relaciona",
    "note": "El reconocimiento de uno mismo exige reconciliar cambios y continuidad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          457500,
          461300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El reconocimiento de uno mismo exige reconciliar cambios y continuidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c22-002",
    "from": "idea-f83-ignorancia-deliberada",
    "to": "idea-f83-interes-utilidad-confianza",
    "kind": "ejemplifica",
    "note": "El beneficio esperado puede desincentivar una verificación.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          455000,
          458000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El beneficio esperado puede desincentivar una verificación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c22-003",
    "from": "idea-f83-comunicacion-linguistica-costes",
    "to": "idea-f83-vocabulario-funcional",
    "kind": "relaciona",
    "note": "La utilidad comunicativa de un idioma puede reducir intermediación.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          455000,
          456300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La utilidad comunicativa de un idioma puede reducir intermediación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c22-004",
    "from": "idea-f83-tolerancia-dolor-moral",
    "to": "idea-f83-limites-morales-medios",
    "kind": "matiza",
    "note": "La resistencia física no legitima la indiferencia hacia otras personas.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          465000,
          467500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La resistencia física no legitima la indiferencia hacia otras personas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c22-005",
    "from": "idea-f83-ayuda-no-transaccion",
    "to": "idea-f83-reduccion-economica",
    "kind": "objecion",
    "note": "El gesto altruista no se explica necesariamente por una recompensa.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          466000,
          468400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El gesto altruista no se explica necesariamente por una recompensa.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c22-006",
    "from": "idea-f83-contraejemplo-generalizacion",
    "to": "idea-f83-hipotesis-discriminantes",
    "kind": "relaciona",
    "note": "Las observaciones discordantes ayudan a limitar generalizaciones.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          466000,
          469100
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Las observaciones discordantes ayudan a limitar generalizaciones.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c22-007",
    "from": "idea-f83-mentoria-cadena",
    "to": "idea-f83-mentoria-transformacion",
    "kind": "ejemplifica",
    "note": "El discípulo se convierte en formador de otra persona.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          467000,
          469100
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El discípulo se convierte en formador de otra persona.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c22-008",
    "from": "idea-f83-aspiracion-movilidad",
    "to": "idea-f83-ejemplo-autoeficacia",
    "kind": "relaciona",
    "note": "La formación y los ejemplos pueden ampliar las expectativas.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          467000,
          469100
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La formación y los ejemplos pueden ampliar las expectativas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c22-009",
    "from": "idea-f83-paciencia-objetivos",
    "to": "idea-f83-cambio-valor-relativo",
    "kind": "relaciona",
    "note": "La libertad tiene valor propio antes de aspirar a una fortuna.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          462000,
          464200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La libertad tiene valor propio antes de aspirar a una fortuna.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c22-010",
    "from": "idea-f83-riesgo-cero",
    "to": "idea-f83-espera-oportunidad",
    "kind": "matiza",
    "note": "Esperar no elimina necesariamente la incertidumbre residual.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          468900,
          470000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Esperar no elimina necesariamente la incertidumbre residual.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c22-011",
    "from": "idea-f83-redes-coordinacion",
    "to": "idea-f83-legitimidad-liderazgo",
    "kind": "relaciona",
    "note": "El poder colectivo depende en parte de coordinar la acción de otros.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 22 · Los contrabandistas",
        "characterRange": [
          469000,
          471000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El poder colectivo depende en parte de coordinar la acción de otros.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c23-001",
    "from": "idea-f83-adaptacion-aspiraciones",
    "to": "idea-f83-expectativa-referencia-riqueza",
    "kind": "relaciona",
    "note": "Las nuevas expectativas pueden modificar el valor subjetivo de lo ya conseguido.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          481000,
          482500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Las nuevas expectativas pueden modificar el valor subjetivo de lo ya conseguido.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c23-002",
    "from": "idea-f83-ansiedad-anticipatoria",
    "to": "idea-f83-esperanza-interpretacion",
    "kind": "relaciona",
    "note": "Una expectativa muy valiosa aumenta la atención a posibles señales.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          472262,
          477800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Una expectativa muy valiosa aumenta la atención a posibles señales.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c23-003",
    "from": "idea-f83-liderazgo-claridad",
    "to": "idea-f83-legitimidad-liderazgo",
    "kind": "ejemplifica",
    "note": "La competencia y la claridad generan aceptación del liderazgo.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          474000,
          476000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La competencia y la claridad generan aceptación del liderazgo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c23-004",
    "from": "idea-f83-soledad-elegida",
    "to": "idea-f83-aislamiento-afliccion",
    "kind": "matiza",
    "note": "La soledad voluntaria se distingue de una privación coercitiva de contacto.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          474800,
          476800
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La soledad voluntaria se distingue de una privación coercitiva de contacto.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c23-005",
    "from": "idea-f83-evidencia-ausencia",
    "to": "idea-f83-hipotesis-discriminantes",
    "kind": "relaciona",
    "note": "La ausencia observada debe analizarse según el alcance de la búsqueda.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          477000,
          479500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La ausencia observada debe analizarse según el alcance de la búsqueda.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c23-006",
    "from": "idea-f83-indicios-atribucion",
    "to": "idea-f83-observacion-inferencia",
    "kind": "ejemplifica",
    "note": "Una marca observada no identifica a su autor.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          481500,
          484400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Una marca observada no identifica a su autor.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c23-007",
    "from": "idea-f83-cuidado-coste-oportunidad",
    "to": "idea-f83-lealtad-coste",
    "kind": "ejemplifica",
    "note": "La disposición a asumir un coste expresa solidaridad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          484000,
          490150
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La disposición a asumir un coste expresa solidaridad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c23-008",
    "from": "idea-f83-confianza-grupo-estigma",
    "to": "idea-f83-estereotipo-investigacion",
    "kind": "objecion",
    "note": "La conducta individual no se deduce de una etiqueta grupal.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          484000,
          490150
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La conducta individual no se deduce de una etiqueta grupal.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c23-009",
    "from": "idea-f83-conflicto-secreto-afecto",
    "to": "idea-f83-secreto-interes",
    "kind": "relaciona",
    "note": "La reserva de información puede tensionar el vínculo de confianza.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          484000,
          490150
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La reserva de información puede tensionar el vínculo de confianza.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c23-010",
    "from": "idea-f83-hipotesis-preferida-infalibilidad",
    "to": "idea-f83-credibilidad-circular",
    "kind": "matiza",
    "note": "La confianza en una persona no sustituye la evaluación de su afirmación.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 23 · La isla de Monte-Cristo",
        "characterRange": [
          477000,
          484400
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La confianza en una persona no sustituye la evaluación de su afirmación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  }
];
const enrich=[
  {
    "id": "idea-f83-lealtad-coste",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 19 · El tercer acceso",
      "characterRange": [
        397000,
        400000
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Edmond reafirma su vínculo con Faria incluso cuando la fuga parece imposible.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-mentoria-transformacion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 19 · El tercer acceso",
      "characterRange": [
        398100,
        400000
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Edmond valora la formación lingüística, científica y moral que ha recibido.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-custodia-conocimiento",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 19 · El tercer acceso",
      "characterRange": [
        399000,
        401200
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Faria busca impedir que la información desaparezca con la pérdida del documento.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-diagnostico-conducta-aislada",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 19 · El tercer acceso",
      "characterRange": [
        414000,
        416600
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El médico califica de monomanía la creencia en el tesoro sin verificarla; no se convierte en diagnóstico actual.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-incertidumbre-pronostico",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 19 · El tercer acceso",
      "characterRange": [
        401200,
        410500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El pronóstico fatal de Faria se cumple dentro del relato, sin valor clínico generalizable.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-familia-elegida",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 19 · El tercer acceso",
      "characterRange": [
        405500,
        407300
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Faria vuelve a tratar a Edmond como hijo y le transmite sus deseos para el futuro.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-esperanza-agencia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 20 · El cementerio del castillo de If",
      "characterRange": [
        417281,
        420281
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La pérdida de Faria cambia las posibilidades que Edmond percibe; posteriormente recupera un propósito.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-incertidumbre-custodia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 20 · El cementerio del castillo de If",
      "characterRange": [
        417281,
        423200
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La falta de una salida conocida agrava la desesperación del personaje.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-conocimiento-venganza",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 20 · El cementerio del castillo de If",
      "characterRange": [
        418500,
        420281
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El recuerdo de quienes considera responsables reaparece al decidir recuperar su libertad.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-prediccion-condicional",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 20 · El cementerio del castillo de If",
      "characterRange": [
        420281,
        428173
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El desenlace contradice una expectativa central del personaje sobre el traslado.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-merito-antiguedad",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 21 · La isla de Tiboulen",
      "characterRange": [
        448000,
        452300
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El patrón observa la competencia de Edmond antes de valorar su contratación.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-apariencia-inocencia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 21 · La isla de Tiboulen",
      "characterRange": [
        446000,
        449300
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El aspecto físico suscita sospechas, sin constituir prueba de conducta.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-gratitud-deuda",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 21 · La isla de Tiboulen",
      "characterRange": [
        446000,
        452300
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Edmond agradece la ayuda de Jacopo y expresa disposición a compensar la ayuda material.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-tiempo-subjetivo",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 21 · La isla de Tiboulen",
      "characterRange": [
        452000,
        454999
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La fecha revelada contrasta el tiempo transcurrido con la percepción del preso.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-conocimiento-venganza",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 21 · La isla de Tiboulen",
      "characterRange": [
        453800,
        454999
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El personaje retoma su deseo de venganza tras salir de prisión.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-identidad-declarada-verificada",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 22 · Los contrabandistas",
      "characterRange": [
        455000,
        458000
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La historia del personaje sigue siendo distinta de la identidad que declara ante la tripulación.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-lealtad-coste",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 22 · Los contrabandistas",
      "characterRange": [
        466000,
        469100
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Jacopo cuida a Edmond sin exigir compensación económica.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-espera-oportunidad",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 22 · Los contrabandistas",
      "characterRange": [
        462000,
        472262
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Edmond distingue impaciencia y espera de condiciones propicias.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-conocimiento-capital-inalienable",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 22 · Los contrabandistas",
      "characterRange": [
        467000,
        469000
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Las competencias recibidas de Faria se transmiten a otro marinero.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-mentoria-transformacion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 22 · Los contrabandistas",
      "characterRange": [
        467000,
        469100
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Edmond comienza a ejercer un papel formativo semejante al de su maestro.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-reputacion-informante",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 22 · Los contrabandistas",
      "characterRange": [
        455000,
        458000
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La utilidad y pericia de Edmond influyen en la evaluación del patrón.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-estereotipo-investigacion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 22 · Los contrabandistas",
      "characterRange": [
        457500,
        461300
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El narrador describe la interpretación social de la apariencia transformada del protagonista.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-cambio-valor-relativo",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 23 · La isla de Monte-Cristo",
      "characterRange": [
        481000,
        482500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La expectativa de un tesoro cambia la percepción de ganancias que antes podían resultar importantes.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-legitimidad-liderazgo",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 23 · La isla de Monte-Cristo",
      "characterRange": [
        474000,
        476000
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La competencia reconocida de Edmond le permite dirigir a sus compañeros sin ostentar formalmente el mando.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-esperanza-interpretacion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 23 · La isla de Monte-Cristo",
      "characterRange": [
        472262,
        477800
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Las expectativas alternan imágenes de fortuna y de fracaso.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-lealtad-coste",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 23 · La isla de Monte-Cristo",
      "characterRange": [
        487000,
        490150
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Jacopo ofrece sacrificar sus ganancias para ayudar a Edmond.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-convergencia-evidencia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 23 · La isla de Monte-Cristo",
      "characterRange": [
        477000,
        484400
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El personaje busca relacionar las referencias del documento con indicios del entorno.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-anacronismo-interno",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 23 · La isla de Monte-Cristo",
      "characterRange": [
        477000,
        479500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La afirmación de que Edmond no había desembarcado antes contradice el capítulo 19; se conserva la discrepancia.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-ayuda-no-transaccion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 23 · La isla de Monte-Cristo",
      "characterRange": [
        487000,
        490150
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Jacopo no condiciona su ofrecimiento a un pago.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-confianza-delicadeza",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 23 · La isla de Monte-Cristo",
      "characterRange": [
        484000,
        490150
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Edmond aprecia la generosidad de Jacopo aunque mantiene reservado su propósito.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  }
];
const ids=new Map(graph.nodes.map(n=>[n.id,n]));
if(nodes.some(n=>ids.has(n.id)))throw Error("F83: idea duplicada");
for(const n of nodes)ids.set(n.id,n);
if(edges.some(e=>!ids.has(e.from)||!ids.has(e.to))||enrich.some(e=>!ids.has(e.id)))throw Error("F83: extremo inexistente");
for(const entry of enrich)ids.get(entry.id).evidence.push(entry.evidence);
graph.nodes.push(...nodes);graph.edges.push(...edges);
progress.batches.push(...[
  {
    "start": 395230,
    "end": 417281,
    "sha256": "2a51cf6dadb5e5cb2b7f874622e1de455251bd56333a72913ecfc2a1b0adda70",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 19 · El tercer acceso completo. El conocimiento como patrimonio, incertidumbre sobre la permanencia del tesoro, última enfermedad y muerte de Faria, trato institucional y verificación de la muerte."
  },
  {
    "start": 417281,
    "end": 428173,
    "sha256": "0aca10f057caf7ddbb55417f9dc4a846621bf39b1c7020a7c9bc5f50b0687d91",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 20 · El cementerio del castillo de If completo. Duelo, transformación de la desesperación en voluntad de vivir, decisión arriesgada y evasión de Edmond; expectativas y realidad."
  },
  {
    "start": 428173,
    "end": 454999,
    "sha256": "fc2f86501027151f54139b111b0725015426404d12308e6ee1e1119ea1c2fae7",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 21 · La isla de Tiboulen completo. Supervivencia, naufragio observado, rescate por Jacopo, incorporación a una tripulación, competencia profesional, identidad declarada y datación narrativa del fin del cautiverio."
  },
  {
    "start": 454999,
    "end": 472262,
    "sha256": "c7a3183216a65dd9f662831a568d1c76f059188bbc63d104a689c147e0a65a56",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 22 · Los contrabandistas completo. Identificación de la Jeune-Amélie, transformación de identidad, comercio ilícito, remuneración, amistad de Jacopo, aprendizaje y espera estratégica."
  },
  {
    "start": 472262,
    "end": 490150,
    "sha256": "107e8e053f55514c4219b6738b174bc6ca661e92b62717b619f19b8cd4063865",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 23 · La isla de Monte-Cristo completo. Llegada a Montecristo, liderazgo informal, incertidumbre y expectativas de riqueza, indicios materiales, solidaridad de la tripulación, identificación de Baldi y permanencia de Edmond en la isla."
  }
]);progress.lastRead="2026-12-14";
})();

/* F83 capítulos 24–28: revisión canónica individual. */
(function(){
"use strict";
const graph=window.IDEALAB_IDEAS_GRAPH;
const progress=graph.sourceProgress["libro-conde-montecristo"];
if(!progress||progress.sha256!=="68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731"||progress.batches.at(-1).end!==490150)throw Error("F83: cursor previo no reconciliado");
const nodes=[
  {
    "id": "idea-f83-duda-ante-confirmacion",
    "title": "La proximidad de confirmar una expectativa puede aumentar la duda en vez de eliminarla",
    "statement": "Edmond experimenta mayor angustia al acumular indicios favorables, porque anticipa la pérdida de una esperanza muy valiosa. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 24 · Deslumbramiento",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir actualización racional de creencias y temor a una decepción?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 24 · Deslumbramiento",
        "characterRange": [
          497000,
          505150
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond experimenta mayor angustia al acumular indicios favorables, porque anticipa la pérdida de una esperanza muy valiosa.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-pesimismo-defensivo",
    "title": "Rebajar expectativas antes de conocer un resultado puede funcionar como protección emocional",
    "statement": "Edmond intenta convencerse de que el tesoro no existe para afrontar el resultado; la estrategia no constituye una evaluación probatoria. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 24 · Deslumbramiento",
      "exactQuote": false
    },
    "inquiry": "¿En qué circunstancias una expectativa conservadora ayuda y cuándo distorsiona la evidencia?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 24 · Deslumbramiento",
        "characterRange": [
          497000,
          500500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond intenta convencerse de que el tesoro no existe para afrontar el resultado; la estrategia no constituye una evaluación probatoria.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-conocimiento-aplicado",
    "title": "La utilidad del conocimiento se manifiesta al aplicarlo a problemas concretos",
    "statement": "El protagonista interpreta evidencias utilizando principios aprendidos y el relato del maestro, sin que todas sus inferencias sean correctas. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 24 · Deslumbramiento",
      "exactQuote": false
    },
    "inquiry": "¿Qué distingue una capacidad aplicable de la simple acumulación de información?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 24 · Deslumbramiento",
        "characterRange": [
          493150,
          505150
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El protagonista interpreta evidencias utilizando principios aprendidos y el relato del maestro, sin que todas sus inferencias sean correctas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-verificacion-material-hipotesis",
    "title": "Una hipótesis se fortalece cuando predice evidencia material específica",
    "statement": "La coincidencia del arcón y la heráldica con el relato de Faria precede a la observación directa de la fortuna; es confirmación interna a la novela. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 24 · Deslumbramiento",
      "exactQuote": false
    },
    "inquiry": "¿Qué observaciones independientes y específicas diferencian corroboración de coincidencia?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 24 · Deslumbramiento",
        "characterRange": [
          505000,
          511185
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La coincidencia del arcón y la heráldica con el relato de Faria precede a la observación directa de la fortuna; es confirmación interna a la novela.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-hipotesis-compatibles-evidencia",
    "title": "Una misma evidencia parcial puede ser compatible con explicaciones alternativas",
    "statement": "Edmond considera que otro pudo haber encontrado el tesoro antes y que parte del relato pudo ser falsa, sin tener aún confirmación. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 24 · Deslumbramiento",
      "exactQuote": false
    },
    "inquiry": "¿Qué hechos excluirían cada hipótesis alternativa?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 24 · Deslumbramiento",
        "characterRange": [
          498000,
          505150
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond considera que otro pudo haber encontrado el tesoro antes y que parte del relato pudo ser falsa, sin tener aún confirmación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-valor-artistico-intrinseco",
    "title": "El valor de un objeto puede incorporar características artísticas además de sus materiales",
    "statement": "El narrador distingue el contenido material de las joyas y el valor de su trabajo artesanal. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 24 · Deslumbramiento",
      "exactQuote": false
    },
    "inquiry": "¿Qué componentes de valor pueden estimarse separadamente en un activo singular?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 24 · Deslumbramiento",
        "characterRange": [
          508000,
          511185
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador distingue el contenido material de las joyas y el valor de su trabajo artesanal.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-incertidumbre-valor-realizado",
    "title": "La existencia de activos no equivale a riqueza líquida realizada",
    "statement": "Edmond encuentra bienes de gran valor estimado, pero todavía no ha transformado la fortuna en capacidad de pago. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 24 · Deslumbramiento",
      "exactQuote": false
    },
    "inquiry": "¿Qué restricciones separan valoración, propiedad, realización y disponibilidad de recursos?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 24 · Deslumbramiento",
        "characterRange": [
          505000,
          511185
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond encuentra bienes de gran valor estimado, pero todavía no ha transformado la fortuna en capacidad de pago.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-emocion-resultado-extremo",
    "title": "Una noticia extraordinariamente favorable también puede desbordar la regulación emocional",
    "statement": "La narración presenta a Edmond abrumado y dudando de la realidad de su hallazgo; no se diagnostica al personaje. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 24 · Deslumbramiento",
      "exactQuote": false
    },
    "inquiry": "¿Cómo influyen magnitud, sorpresa e incertidumbre en la respuesta a una ganancia?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 24 · Deslumbramiento",
        "characterRange": [
          508000,
          511185
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La narración presenta a Edmond abrumado y dudando de la realidad de su hallazgo; no se diagnostica al personaje.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-riqueza-capacidad-accion",
    "title": "La riqueza se convierte en poder cuando permite actuar y obtener recursos",
    "statement": "Edmond entiende que su fortuna adquiere utilidad al regresar a la sociedad, financiar adquisiciones y ampliar su capacidad de actuación. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 25 · El desconocido",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir riqueza nominal, acceso a recursos y poder de decisión?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 25 · El desconocido",
        "characterRange": [
          511185,
          517500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond entiende que su fortuna adquiere utilidad al regresar a la sociedad, financiar adquisiciones y ampliar su capacidad de actuación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-prima-urgencia",
    "title": "La urgencia de una compra puede justificar para el comprador pagar una prima",
    "statement": "La narración contrapone el precio inicialmente acordado por el yate y la oferta superior por disponibilidad inmediata. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 25 · El desconocido",
      "exactQuote": false
    },
    "inquiry": "¿Qué factores permiten calcular el valor económico de disponer de un activo antes?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 25 · El desconocido",
        "characterRange": [
          515500,
          517500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La narración contrapone el precio inicialmente acordado por el yate y la oferta superior por disponibilidad inmediata.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-valor-afectivo-disposicion-pago",
    "title": "El valor afectivo puede elevar la disposición a pagar por encima de una estimación de mercado",
    "statement": "Edmond compra la casa de su padre por un precio superior al valor estimado por el narrador, debido a su relación con el inmueble. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 25 · El desconocido",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir precio, valor de mercado y utilidad personal no monetaria?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 25 · El desconocido",
        "characterRange": [
          521000,
          525183
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond compra la casa de su padre por un precio superior al valor estimado por el narrador, debido a su relación con el inmueble.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-reciprocidad-capacidades",
    "title": "La gratitud puede expresarse proporcionando medios para la autonomía de otra persona",
    "statement": "Edmond recompensa a Jacopo entregándole una embarcación que puede utilizar para desarrollar una actividad propia. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 25 · El desconocido",
      "exactQuote": false
    },
    "inquiry": "¿Qué diferencia existe entre compensación puntual y ayuda que amplía capacidades?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 25 · El desconocido",
        "characterRange": [
          514000,
          520000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Edmond recompensa a Jacopo entregándole una embarcación que puede utilizar para desarrollar una actividad propia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-delegacion-limites-informacion",
    "title": "Delegar una investigación puede aportar datos, pero no sustituye el conocimiento directo cuando el acceso es limitado",
    "statement": "Jacopo comunica noticias parciales; Edmond considera necesario investigar por sí mismo aspectos que no pueden resolverse con el informe recibido. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Información e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 25 · El desconocido",
      "exactQuote": false
    },
    "inquiry": "¿Qué tareas requieren observación directa, acceso específico o corroboración?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 25 · El desconocido",
        "characterRange": [
          514000,
          520500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Jacopo comunica noticias parciales; Edmond considera necesario investigar por sí mismo aspectos que no pueden resolverse con el informe recibido.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-memoria-espacial-duelo",
    "title": "Los lugares asociados a vínculos personales pueden reactivar recuerdos y duelo",
    "statement": "El regreso a la casa y a las calles de Marsella reactiva la memoria y tristeza de Edmond. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 25 · El desconocido",
      "exactQuote": false
    },
    "inquiry": "¿Cómo influyen los contextos familiares en la evocación de recuerdos autobiográficos?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 25 · El desconocido",
        "characterRange": [
          520500,
          524500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El regreso a la casa y a las calles de Marsella reactiva la memoria y tristeza de Edmond.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-honestidad-sin-recompensa-previa",
    "title": "Una conducta honesta conserva valor aunque no exista una recompensa pactada",
    "statement": "El antiguo marinero advierte a Edmond de una aparente equivocación monetaria antes de que este decida recompensarlo. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 25 · El desconocido",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir honestidad espontánea, reciprocidad posterior y conducta incentivada?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 25 · El desconocido",
        "characterRange": [
          519500,
          521300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El antiguo marinero advierte a Edmond de una aparente equivocación monetaria antes de que este decida recompensarlo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-duelo-privacidad-empatia",
    "title": "Respetar la privacidad del duelo puede constituir una forma de empatía",
    "statement": "La pareja de inquilinos permite al desconocido llorar sin pedir explicaciones. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 25 · El desconocido",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo el apoyo requiere intervención y cuándo basta con ofrecer espacio y disponibilidad?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 25 · El desconocido",
        "characterRange": [
          521000,
          524500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La pareja de inquilinos permite al desconocido llorar sin pedir explicaciones.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-precio-interes-procedencia",
    "title": "Un beneficio comercial esperado puede reducir el interés por examinar la procedencia de un bien",
    "statement": "El narrador atribuye al comprador de diamantes una omisión de comprobaciones por su margen esperado; es una caracterización individual de ficción, no de un grupo religioso. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 25 · El desconocido",
      "exactQuote": false
    },
    "inquiry": "¿Qué controles de diligencia debida separan rentabilidad y legitimidad de una operación?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 25 · El desconocido",
        "characterRange": [
          513000,
          515000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador atribuye al comprador de diamantes una omisión de comprobaciones por su margen esperado; es una caracterización individual de ficción, no de un grupo religioso.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-disrupcion-infraestructura",
    "title": "Una infraestructura nueva puede desplazar demanda y perjudicar negocios antes viables",
    "statement": "El narrador atribuye la pérdida de clientela de la posada al cambio de transporte propiciado por un canal. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 26 · La posada del Pont du Gard",
      "exactQuote": false
    },
    "inquiry": "¿Cómo medir el impacto de una innovación de infraestructura sobre actividades complementarias y desplazadas?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          525183,
          531000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador atribuye la pérdida de clientela de la posada al cambio de transporte propiciado por un canal.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-pobreza-estatus-apariencias",
    "title": "La pérdida de recursos puede afectar a la participación social mediante el coste de mantener una imagen",
    "statement": "Caderousse renuncia a fiestas y apariencias que antes disfrutaba al no poder sostener su antiguo nivel de gasto. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Sociedad",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 26 · La posada del Pont du Gard",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se relacionan posición social percibida, restricciones presupuestarias y aislamiento?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          528000,
          532500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse renuncia a fiestas y apariencias que antes disfrutaba al no poder sostener su antiguo nivel de gasto.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-atribucion-providencial-adversidad",
    "title": "Atribuir adversidades al destino o a la providencia puede competir con explicaciones causales observables",
    "statement": "Caderousse invoca la voluntad divina mientras el narrador describe factores económicos y personales. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 26 · La posada del Pont du Gard",
      "exactQuote": false
    },
    "inquiry": "¿Qué distingue una interpretación moral o religiosa de una explicación empírica de la adversidad?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          528000,
          532500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse invoca la voluntad divina mientras el narrador describe factores económicos y personales.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-justicia-moral-resultado",
    "title": "La prosperidad material no demuestra virtud y la desgracia no demuestra culpabilidad",
    "statement": "El posadero cuestiona que los resultados económicos correspondan automáticamente a la rectitud, mientras el visitante sostiene una tesis sobre recompensa moral. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 26 · La posada del Pont du Gard",
      "exactQuote": false
    },
    "inquiry": "¿Cómo evitar deducir mérito moral a partir del éxito o del fracaso?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          536000,
          540183
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El posadero cuestiona que los resultados económicos correspondan automáticamente a la rectitud, mientras el visitante sostiene una tesis sobre recompensa moral.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-testimonio-incentivo-patrimonial",
    "title": "La expectativa de un beneficio económico puede afectar la independencia de un testimonio",
    "statement": "Caderousse evalúa revelar información a medida que percibe que la distribución de una joya puede depender de sus afirmaciones. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 26 · La posada del Pont du Gard",
      "exactQuote": false
    },
    "inquiry": "¿Qué salvaguardas permiten distinguir información fiable de un relato condicionado por una recompensa?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          540000,
          552938
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse evalúa revelar información a medida que percibe que la distribución de una joya puede depender de sus afirmaciones.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-silencio-riesgo-terceros",
    "title": "El temor a represalias puede inhibir la declaración de un testigo",
    "statement": "Madeleine advierte que hablar puede acarrear consecuencias de personas poderosas; Caderousse vacila. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 26 · La posada del Pont du Gard",
      "exactQuote": false
    },
    "inquiry": "¿Qué mecanismos de protección y verificación permiten obtener información sin exponer indebidamente al testigo?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          545000,
          552938
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Madeleine advierte que hablar puede acarrear consecuencias de personas poderosas; Caderousse vacila.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-autoridad-moral-confianza",
    "title": "La autoridad simbólica de un rol puede generar confianza sin acreditar las afirmaciones de quien lo representa",
    "statement": "Caderousse considera que un eclesiástico no lo engañaría; su confianza depende del rol percibido y no de una verificación independiente. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 26 · La posada del Pont du Gard",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir confianza institucional, reputación y prueba de una identidad o afirmación?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          533000,
          552938
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse considera que un eclesiástico no lo engañaría; su confianza depende del rol percibido y no de una verificación independiente.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-recompensa-criterio-moral",
    "title": "Distribuir un beneficio por mérito requiere comprobar los criterios de elegibilidad",
    "statement": "Los interlocutores discuten si personas acusadas de deslealtad deben recibir una recompensa atribuida a la amistad. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 26 · La posada del Pont du Gard",
      "exactQuote": false
    },
    "inquiry": "¿Cómo definir criterios de distribución que no dependan exclusivamente de declaraciones interesadas?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          546000,
          552938
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Los interlocutores discuten si personas acusadas de deslealtad deben recibir una recompensa atribuida a la amistad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-causalidad-muerte-testimonio",
    "title": "Un testimonio sobre las causas de una muerte debe distinguir observación, diagnóstico y atribución",
    "statement": "Caderousse contrapone el diagnóstico atribuido a médicos con su interpretación de la muerte del anciano; el capítulo 13 ofrece una descripción temporal diferente. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 26 · La posada del Pont du Gard",
      "exactQuote": false
    },
    "inquiry": "¿Qué documentos y testimonios permitirían conciliar las versiones?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          543000,
          549000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse contrapone el diagnóstico atribuido a médicos con su interpretación de la muerte del anciano; el capítulo 13 ofrece una descripción temporal diferente.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-comunicacion-omision-responsabilidad",
    "title": "Declarar que no se participa en una decisión no demuestra ausencia de influencia",
    "statement": "Madeleine afirma que no quiere intervenir después de expresar opiniones sobre el valor de la joya y las consecuencias de hablar. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 26 · La posada del Pont du Gard",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir influencia, consentimiento, responsabilidad y decisión formal?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          549000,
          552938
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Madeleine afirma que no quiere intervenir después de expresar opiniones sobre el valor de la joya y las consecuencias de hablar.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-corroboracion-independencia",
    "title": "La coincidencia de relatos aporta distinto valor según su grado de independencia",
    "statement": "Caderousse confirma partes del complot que Faria había inferido, pero Edmond ya conoce información del episodio y el testigo tiene incentivos propios. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 27 · El relato",
      "exactQuote": false
    },
    "inquiry": "¿Qué dependencias entre informantes deben controlarse antes de considerar dos relatos corroboración independiente?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          552938,
          564538
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse confirma partes del complot que Faria había inferido, pero Edmond ya conoce información del episodio y el testigo tiene incentivos propios.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-autodefensa-omision",
    "title": "La explicación de una omisión puede combinar justificación contextual y minimización de responsabilidad",
    "statement": "Caderousse admite haber callado y califica su conducta de cobardía pero no de crimen; esa distinción expresa su autodefensa, no una resolución jurídica. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 27 · El relato",
      "exactQuote": false
    },
    "inquiry": "¿Qué criterios permiten evaluar deber de actuar, conocimiento, libertad de decisión y consecuencias?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          561000,
          564538
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse admite haber callado y califica su conducta de cobardía pero no de crimen; esa distinción expresa su autodefensa, no una resolución jurídica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-remordimiento-expiacion",
    "title": "Una persona puede interpretar adversidades posteriores como expiación de una falta pasada",
    "statement": "Caderousse atribuye su infortunio a su conducta contra Edmond; no se demuestra una relación causal entre ambos. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 27 · El relato",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir responsabilidad moral de atribuciones retrospectivas sobre la suerte?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          561000,
          564538
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse atribuye su infortunio a su conducta contra Edmond; no se demuestra una relación causal entre ambos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-vulnerabilidad-pobreza-autonomia",
    "title": "La pérdida de ingresos y el aislamiento pueden combinarse para aumentar la vulnerabilidad",
    "statement": "El testimonio describe el deterioro de recursos de Louis, su rechazo de ayuda y su progresivo aislamiento. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Sociedad",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 27 · El relato",
      "exactQuote": false
    },
    "inquiry": "¿Qué factores económicos, sociales y personales afectan la capacidad de recibir ayuda?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          554000,
          561638
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El testimonio describe el deterioro de recursos de Louis, su rechazo de ayuda y su progresivo aislamiento.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-riesgo-concentracion-empresa",
    "title": "La dependencia de un único resultado puede concentrar el riesgo de una empresa",
    "statement": "Según Caderousse, tras sucesivas pérdidas Morrel depende de que regrese un barco para evitar su ruina. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 27 · El relato",
      "exactQuote": false
    },
    "inquiry": "¿Qué estructura de liquidez, exposición a contrapartes y diversificación reduciría esa dependencia?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          565000,
          567438
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Según Caderousse, tras sucesivas pérdidas Morrel depende de que regrese un barco para evitar su ruina.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-coste-estigma-quiebra",
    "title": "La insolvencia puede generar costes sociales además de pérdidas financieras",
    "statement": "Caderousse describe el miedo al deshonor y la oposición familiar al matrimonio de la hija de Morrel. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Sociedad",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 27 · El relato",
      "exactQuote": false
    },
    "inquiry": "¿Qué costes reputacionales y relacionales acompañan a la insolvencia y cómo se distinguen de la responsabilidad moral?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          565000,
          567438
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse describe el miedo al deshonor y la oposición familiar al matrimonio de la hija de Morrel.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-riqueza-bienestar-no-equivalentes",
    "title": "La riqueza y la posición social no permiten deducir directamente la felicidad",
    "statement": "El diálogo cuestiona si Danglars o Mercédès son felices pese a la prosperidad que les atribuye el testigo. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 27 · El relato",
      "exactQuote": false
    },
    "inquiry": "¿Qué indicadores de bienestar no se captan con patrimonio o estatus?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          567438,
          581000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El diálogo cuestiona si Danglars o Mercédès son felices pese a la prosperidad que les atribuye el testigo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-oportunidad-politica-enriquecimiento",
    "title": "Los cambios políticos pueden crear oportunidades desiguales de enriquecimiento y ascenso",
    "statement": "Caderousse atribuye a Danglars y Fernand trayectorias favorecidas por cambios de poder, patronazgo y actividad económica de guerra. Es una reconstrucción narrativa. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 27 · El relato",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir mérito, oportunidad, relaciones de poder y aprovechamiento de circunstancias?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          567438,
          573238
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse atribuye a Danglars y Fernand trayectorias favorecidas por cambios de poder, patronazgo y actividad económica de guerra. Es una reconstrucción narrativa.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-testigo-hechos-juicios",
    "title": "Un testimonio debe separar lo visto de las opiniones sobre estados internos de terceros",
    "statement": "Caderousse alterna observaciones directas, rumores, atribuciones de motivos y juicios sobre la felicidad de otros personajes. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 27 · El relato",
      "exactQuote": false
    },
    "inquiry": "¿Cómo etiquetar por separado observación, fuente indirecta, inferencia y opinión?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          552938,
          581000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse alterna observaciones directas, rumores, atribuciones de motivos y juicios sobre la felicidad de otros personajes.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-dependencia-afectiva-ausencia",
    "title": "La ausencia prolongada de una persona puede modificar las opciones afectivas percibidas por otra",
    "statement": "Caderousse relata el aislamiento de Mercédès y su matrimonio posterior con Fernand, sin acceso directo a todas sus motivaciones. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Psicología y cultura",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 27 · El relato",
      "exactQuote": false
    },
    "inquiry": "¿Qué diferencia existe entre elección autónoma, presión contextual y conjeturas sobre sentimientos ajenos?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          573000,
          579100
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse relata el aislamiento de Mercédès y su matrimonio posterior con Fernand, sin acceso directo a todas sus motivaciones.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-educacion-movilidad-identidad",
    "title": "El aprendizaje puede ampliar capacidades y modificar el papel social de una persona",
    "statement": "El testigo afirma que Mercédès adquiere conocimientos y habilidades conforme cambia su situación social. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Sociedad",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 27 · El relato",
      "exactQuote": false
    },
    "inquiry": "¿Qué relación existe entre acceso a educación, agencia personal y movilidad social?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          577000,
          579100
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El testigo afirma que Mercédès adquiere conocimientos y habilidades conforme cambia su situación social.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-generosidad-discreta",
    "title": "La ayuda discreta puede coexistir con la ausencia de reconocimiento público",
    "statement": "Caderousse atribuye a Mercédès una ayuda monetaria realizada sin conversación pública con él. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 27 · El relato",
      "exactQuote": false
    },
    "inquiry": "¿Qué distingue ayuda desinteresada, anonimato y deseo de reconocimiento?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          579000,
          581000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse atribuye a Mercédès una ayuda monetaria realizada sin conversación pública con él.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-juramento-no-verificacion",
    "title": "Un juramento expresa compromiso declarado, pero no reemplaza la comprobación de un testimonio",
    "statement": "Caderousse ofrece jurar que su relato es cierto; su convicción expresada no garantiza la exactitud de todos los detalles. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 27 · El relato",
      "exactQuote": false
    },
    "inquiry": "¿Qué valor asignar a una garantía verbal frente a evidencia documental independiente?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          581938,
          584493
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Caderousse ofrece jurar que su relato es cierto; su convicción expresada no garantiza la exactitud de todos los detalles.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-autenticidad-valor-objeto",
    "title": "Una valoración declarada de un bien no equivale a autenticidad ni precio comprobados",
    "statement": "Madeleine pone en duda la autenticidad de la joya recibida y Caderousse decide buscar una comprobación. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 27 · El relato",
      "exactQuote": false
    },
    "inquiry": "¿Qué condiciones necesita una tasación independiente y qué incertidumbre subsiste hasta realizarla?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          582000,
          584493
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Madeleine pone en duda la autenticidad de la joya recibida y Caderousse decide buscar una comprobación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-valor-simbolico-objeto",
    "title": "Un objeto puede tener valor relacional e histórico para su propietario aunque su valor de mercado sea escaso",
    "statement": "El visitante solicita el monedero de Morrel a cambio del diamante; el interés del objeto se relaciona con la ayuda prestada al padre de Edmond. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Filosofía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 27 · El relato",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguir valor simbólico, procedencia y valor económico?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          580500,
          582200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El visitante solicita el monedero de Morrel a cambio del diamante; el interés del objeto se relaciona con la ayuda prestada al padre de Edmond.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-riesgo-liquidez-vencimientos",
    "title": "La falta de liquidez en una fecha de vencimiento puede producir impago aunque existan activos o ingresos esperados",
    "statement": "Boville afirma que Morrel depende de la llegada del Pharaon para reembolsar el próximo vencimiento. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 28 · Los registros de las prisiones",
      "exactQuote": false
    },
    "inquiry": "¿Cómo diferenciar insolvencia patrimonial, déficit temporal de liquidez y riesgo de refinanciación?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          586000,
          589500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Boville afirma que Morrel depende de la llegada del Pharaon para reembolsar el próximo vencimiento.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-nominal-valor-credito",
    "title": "El valor nominal de un crédito no equivale a su valor económico cuando existe riesgo de impago",
    "statement": "Boville considera su crédito perdido; el comprador ofrece el nominal pese a la expectativa de baja recuperación. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 28 · Los registros de las prisiones",
      "exactQuote": false
    },
    "inquiry": "¿Cómo valorar una obligación a partir de probabilidad de impago, recuperación y vencimiento?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          587000,
          590293
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Boville considera su crédito perdido; el comprador ofrece el nominal pese a la expectativa de baja recuperación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-cesion-cambio-acreedor",
    "title": "La cesión de un crédito cambia al acreedor sin extinguir necesariamente la obligación del deudor",
    "statement": "El relato describe el pago al cedente y la formalización del endoso; no demuestra que la deuda de Morrel haya quedado condonada. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 28 · Los registros de las prisiones",
      "exactQuote": false
    },
    "inquiry": "¿Qué derechos, notificación y obligaciones subsisten tras una cesión válida?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          587000,
          597791
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El relato describe el pago al cedente y la formalización del endoso; no demuestra que la deuda de Morrel haya quedado condonada.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-contraprestacion-no-monetaria",
    "title": "Una operación aparentemente financiera puede incorporar una contraprestación no monetaria",
    "statement": "El comisionista propone pagar a la par y solicita acceso a información como contraprestación distinta de una comisión monetaria; se analiza el conflicto, no una táctica. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Economía",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 28 · Los registros de las prisiones",
      "exactQuote": false
    },
    "inquiry": "¿Qué intereses y restricciones legales deben identificarse al evaluar una operación vinculada a un beneficio no monetario?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          587000,
          590293
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El comisionista propone pagar a la par y solicita acceso a información como contraprestación distinta de una comisión monetaria; se analiza el conflicto, no una táctica.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-conflicto-acceso-informacion",
    "title": "El interés económico personal de un custodio puede comprometer su imparcialidad al gestionar información",
    "statement": "El narrador contrapone la preocupación de Boville por recuperar su crédito con la limitada atención que presta al uso de los registros. Interpretación de ficción, no evidencia empírica.",
    "kind": "mecanismo",
    "domain": "Información e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 28 · Los registros de las prisiones",
      "exactQuote": false
    },
    "inquiry": "¿Qué separación de funciones, autorización y controles de acceso protegen documentos sensibles?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          588000,
          597791
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El narrador contrapone la preocupación de Boville por recuperar su crédito con la limitada atención que presta al uso de los registros.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-registro-oficial-error",
    "title": "Una declaración oficial puede ser formalmente consistente y materialmente errónea",
    "statement": "Boville cree muerto a Edmond y afirma que existe un acta de defunción, aunque el lector sabe que sobrevivió. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 28 · Los registros de las prisiones",
      "exactQuote": false
    },
    "inquiry": "¿Cómo conciliar registros administrativos, evidencia independiente y procedimientos de rectificación?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          593000,
          594500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Boville cree muerto a Edmond y afirma que existe un acta de defunción, aunque el lector sabe que sobrevivió.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-evidencia-documental-triangulacion",
    "title": "Contrastar documentos distintos permite reconstruir la evolución de una decisión",
    "statement": "La denuncia, el acta de interrogatorio, la solicitud y el informe permiten comparar momentos y versiones de la detención ficticia. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 28 · Los registros de las prisiones",
      "exactQuote": false
    },
    "inquiry": "¿Cómo reconstruir una secuencia probatoria sin confundir concordancia textual y autenticidad?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          594000,
          597791
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La denuncia, el acta de interrogatorio, la solicitud y el informe permiten comparar momentos y versiones de la detención ficticia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-omision-documental-significativa",
    "title": "Una ausencia en un documento puede ser relevante cuando contradice evidencia conocida del mismo acontecimiento",
    "statement": "El visitante advierte que el interrogatorio no menciona al destinatario de la carta, pese a conocer su importancia. Interpretación de ficción, no evidencia empírica.",
    "kind": "metodo",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 28 · Los registros de las prisiones",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo una omisión es una limitación ordinaria de registro y cuándo puede indicar una alteración sustantiva?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          594000,
          596500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El visitante advierte que el interrogatorio no menciona al destinatario de la carta, pese a conocer su importancia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-reutilizacion-politica-documento",
    "title": "Un documento elaborado con una finalidad favorable puede reutilizarse en perjuicio de su beneficiario al cambiar el contexto político",
    "statement": "La petición redactada para liberar a Dantès durante los Cien Días se conserva y adquiere sentido incriminatorio tras la Restauración. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Derecho e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 28 · Los registros de las prisiones",
      "exactQuote": false
    },
    "inquiry": "¿Qué riesgos surgen cuando una declaración se interpreta fuera de su propósito y contexto originales?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          594000,
          597791
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La petición redactada para liberar a Dantès durante los Cien Días se conserva y adquiere sentido incriminatorio tras la Restauración.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-archivo-orden-integridad",
    "title": "El orden formal de un archivo no garantiza integridad, veracidad ni imparcialidad de sus documentos",
    "statement": "El visitante encuentra un archivo organizado que contiene omisiones y una anotación incriminatoria de procedencia interesada. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Información e instituciones",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 28 · Los registros de las prisiones",
      "exactQuote": false
    },
    "inquiry": "¿Qué diferencia existe entre orden documental, control de cambios, autenticidad y validez del contenido?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          594000,
          597791
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El visitante encuentra un archivo organizado que contiene omisiones y una anotación incriminatoria de procedencia interesada.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  },
  {
    "id": "idea-f83-sesgo-confirmacion-institucional",
    "title": "Una clasificación previa puede mantenerse a pesar de que la interpretación oficial del resultado sea errónea",
    "statement": "Boville sigue describiendo a Edmond como peligroso y a Faria como loco, al tiempo que da por segura una muerte que no ocurrió en la trama. Interpretación de ficción, no evidencia empírica.",
    "kind": "concepto",
    "domain": "Epistemología",
    "status": "marco_analitico",
    "origin": "desglose_editorial",
    "source": {
      "sourceId": "libro-conde-montecristo",
      "title": "El conde de Montecristo",
      "author": "Alejandro Dumas",
      "location": "Capítulo 28 · Los registros de las prisiones",
      "exactQuote": false
    },
    "inquiry": "¿Qué procedimientos permiten reexaminar categorías institucionales cuando aparecen nuevos datos?",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          590000,
          594500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Boville sigue describiendo a Edmond como peligroso y a Faria como loco, al tiempo que da por segura una muerte que no ocurrió en la trama.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ],
    "ontology": "literary_interpretation"
  }
];
const edges=[
  {
    "id": "r-f83-c24-001",
    "from": "idea-f83-duda-ante-confirmacion",
    "to": "idea-f83-ansiedad-anticipatoria",
    "kind": "ejemplifica",
    "note": "Una expectativa cercana a su resolución intensifica el temor al desenlace.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 24 · Deslumbramiento",
        "characterRange": [
          497000,
          505150
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Una expectativa cercana a su resolución intensifica el temor al desenlace.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c24-002",
    "from": "idea-f83-pesimismo-defensivo",
    "to": "idea-f83-duda-ante-confirmacion",
    "kind": "relaciona",
    "note": "La revisión de expectativas puede responder a protección emocional.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 24 · Deslumbramiento",
        "characterRange": [
          497000,
          500500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La revisión de expectativas puede responder a protección emocional.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c24-003",
    "from": "idea-f83-conocimiento-aplicado",
    "to": "idea-f83-memoria-comprension",
    "kind": "ejemplifica",
    "note": "El aprendizaje previo orienta la resolución de un problema.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 24 · Deslumbramiento",
        "characterRange": [
          493150,
          505150
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El aprendizaje previo orienta la resolución de un problema.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c24-004",
    "from": "idea-f83-verificacion-material-hipotesis",
    "to": "idea-f83-convergencia-evidencia",
    "kind": "ejemplifica",
    "note": "El hallazgo coincide con referencias documentales previas en la ficción.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 24 · Deslumbramiento",
        "characterRange": [
          505000,
          511185
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El hallazgo coincide con referencias documentales previas en la ficción.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c24-005",
    "from": "idea-f83-hipotesis-compatibles-evidencia",
    "to": "idea-f83-hipotesis-discriminantes",
    "kind": "relaciona",
    "note": "La evidencia parcial no discrimina por sí sola todas las alternativas.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 24 · Deslumbramiento",
        "characterRange": [
          498000,
          505150
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La evidencia parcial no discrimina por sí sola todas las alternativas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c24-006",
    "from": "idea-f83-valor-artistico-intrinseco",
    "to": "idea-f83-incertidumbre-valor-realizado",
    "kind": "relaciona",
    "note": "La composición del valor no determina el precio realizable.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 24 · Deslumbramiento",
        "characterRange": [
          508000,
          511185
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La composición del valor no determina el precio realizable.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c24-007",
    "from": "idea-f83-incertidumbre-valor-realizado",
    "to": "idea-f83-patrimonio-liquidez",
    "kind": "ejemplifica",
    "note": "El activo encontrado aún debe transformarse en liquidez.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 24 · Deslumbramiento",
        "characterRange": [
          508000,
          511185
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El activo encontrado aún debe transformarse en liquidez.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c24-008",
    "from": "idea-f83-emocion-resultado-extremo",
    "to": "idea-f83-fragilidad-bienestar",
    "kind": "relaciona",
    "note": "Un resultado favorable inesperado puede generar inquietud y temor a perderlo.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 24 · Deslumbramiento",
        "characterRange": [
          508000,
          511185
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Un resultado favorable inesperado puede generar inquietud y temor a perderlo.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c25-001",
    "from": "idea-f83-riqueza-capacidad-accion",
    "to": "idea-f83-riqueza-medios-fines",
    "kind": "relaciona",
    "note": "La riqueza habilita acciones sin determinar por sí sola sus fines.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 25 · El desconocido",
        "characterRange": [
          511185,
          517500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La riqueza habilita acciones sin determinar por sí sola sus fines.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c25-002",
    "from": "idea-f83-prima-urgencia",
    "to": "idea-f83-valor-afectivo-disposicion-pago",
    "kind": "relaciona",
    "note": "La disponibilidad temporal y la utilidad subjetiva pueden afectar a la disposición a pagar.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 25 · El desconocido",
        "characterRange": [
          515500,
          525183
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La disponibilidad temporal y la utilidad subjetiva pueden afectar a la disposición a pagar.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c25-003",
    "from": "idea-f83-reciprocidad-capacidades",
    "to": "idea-f83-mentoria-cadena",
    "kind": "relaciona",
    "note": "La ayuda puede crear capacidades duraderas además de recompensar.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 25 · El desconocido",
        "characterRange": [
          514000,
          520000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La ayuda puede crear capacidades duraderas además de recompensar.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c25-004",
    "from": "idea-f83-delegacion-limites-informacion",
    "to": "idea-f83-observacion-inferencia",
    "kind": "relaciona",
    "note": "El informe parcial no establece por sí solo todos los hechos que se buscan.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 25 · El desconocido",
        "characterRange": [
          514000,
          520500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El informe parcial no establece por sí solo todos los hechos que se buscan.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c25-005",
    "from": "idea-f83-memoria-espacial-duelo",
    "to": "idea-f83-recuerdo-contextual",
    "kind": "ejemplifica",
    "note": "Los lugares familiares reactivan recuerdos.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 25 · El desconocido",
        "characterRange": [
          520500,
          524500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Los lugares familiares reactivan recuerdos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c25-006",
    "from": "idea-f83-honestidad-sin-recompensa-previa",
    "to": "idea-f83-ayuda-no-transaccion",
    "kind": "relaciona",
    "note": "Una acción valiosa puede preceder a cualquier compensación.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 25 · El desconocido",
        "characterRange": [
          519500,
          521300
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Una acción valiosa puede preceder a cualquier compensación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c25-007",
    "from": "idea-f83-duelo-privacidad-empatia",
    "to": "idea-f83-empatia-proximidad",
    "kind": "matiza",
    "note": "El respeto puede extenderse incluso a personas desconocidas.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 25 · El desconocido",
        "characterRange": [
          521000,
          524500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El respeto puede extenderse incluso a personas desconocidas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c25-008",
    "from": "idea-f83-precio-interes-procedencia",
    "to": "idea-f83-ignorancia-deliberada",
    "kind": "ejemplifica",
    "note": "El margen esperado puede entrar en tensión con el deber de indagación.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 25 · El desconocido",
        "characterRange": [
          513000,
          515000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El margen esperado puede entrar en tensión con el deber de indagación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c25-009",
    "from": "idea-f83-valor-afectivo-disposicion-pago",
    "to": "idea-f83-expectativa-referencia-riqueza",
    "kind": "matiza",
    "note": "La percepción del valor depende también de preferencias afectivas.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 25 · El desconocido",
        "characterRange": [
          521000,
          525183
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La percepción del valor depende también de preferencias afectivas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c26-001",
    "from": "idea-f83-disrupcion-infraestructura",
    "to": "idea-f83-cambio-valor-relativo",
    "kind": "relaciona",
    "note": "Un cambio en las alternativas de transporte altera la demanda del negocio.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          525183,
          531000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Un cambio en las alternativas de transporte altera la demanda del negocio.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c26-002",
    "from": "idea-f83-pobreza-estatus-apariencias",
    "to": "idea-f83-reputacion-inercia",
    "kind": "relaciona",
    "note": "Las expectativas de estatus pueden sobrevivir al patrimonio.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          528000,
          532500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Las expectativas de estatus pueden sobrevivir al patrimonio.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c26-003",
    "from": "idea-f83-atribucion-providencial-adversidad",
    "to": "idea-f83-resultado-azar",
    "kind": "relaciona",
    "note": "La atribución moral del desenlace debe distinguirse de factores observables.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          528000,
          532500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La atribución moral del desenlace debe distinguirse de factores observables.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c26-004",
    "from": "idea-f83-justicia-moral-resultado",
    "to": "idea-f83-resultado-azar",
    "kind": "matiza",
    "note": "El éxito o fracaso no permite por sí solo inferir mérito.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          536000,
          540183
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El éxito o fracaso no permite por sí solo inferir mérito.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c26-005",
    "from": "idea-f83-testimonio-incentivo-patrimonial",
    "to": "idea-f83-testimonio-interesado",
    "kind": "ejemplifica",
    "note": "El incentivo económico introduce un posible sesgo en la declaración.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          540000,
          552938
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El incentivo económico introduce un posible sesgo en la declaración.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c26-006",
    "from": "idea-f83-silencio-riesgo-terceros",
    "to": "idea-f83-miedo-asociacion",
    "kind": "ejemplifica",
    "note": "El temor a consecuencias personales puede limitar la cooperación.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          545000,
          552938
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El temor a consecuencias personales puede limitar la cooperación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c26-007",
    "from": "idea-f83-autoridad-moral-confianza",
    "to": "idea-f83-identidad-declarada-verificada",
    "kind": "relaciona",
    "note": "La autoridad percibida no verifica la identidad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          533000,
          552938
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La autoridad percibida no verifica la identidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c26-008",
    "from": "idea-f83-recompensa-criterio-moral",
    "to": "idea-f83-testimonio-incentivo-patrimonial",
    "kind": "relaciona",
    "note": "Condicionar una recompensa a declaraciones puede comprometer su independencia.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          546000,
          552938
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Condicionar una recompensa a declaraciones puede comprometer su independencia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c26-009",
    "from": "idea-f83-causalidad-muerte-testimonio",
    "to": "idea-f83-hipotesis-muerte",
    "kind": "ejemplifica",
    "note": "Las versiones sobre una muerte deben contrastarse sin asumir su causa.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          543000,
          549000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Las versiones sobre una muerte deben contrastarse sin asumir su causa.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c26-010",
    "from": "idea-f83-comunicacion-omision-responsabilidad",
    "to": "idea-f83-responsabilidad-delegada",
    "kind": "matiza",
    "note": "La posición verbal de no participar no elimina necesariamente una contribución.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 26 · La posada del Pont du Gard",
        "characterRange": [
          549000,
          552938
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La posición verbal de no participar no elimina necesariamente una contribución.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c27-001",
    "from": "idea-f83-corroboracion-independencia",
    "to": "idea-f83-convergencia-evidencia",
    "kind": "matiza",
    "note": "La coincidencia de versiones debe evaluarse junto a sus dependencias e incentivos.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          552938,
          564538
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La coincidencia de versiones debe evaluarse junto a sus dependencias e incentivos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c27-002",
    "from": "idea-f83-autodefensa-omision",
    "to": "idea-f83-complicidad-omision",
    "kind": "ejemplifica",
    "note": "El reconocimiento del silencio se acompaña de una minimización de responsabilidad.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          561000,
          564538
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El reconocimiento del silencio se acompaña de una minimización de responsabilidad.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c27-003",
    "from": "idea-f83-remordimiento-expiacion",
    "to": "idea-f83-remordimiento-reparacion",
    "kind": "matiza",
    "note": "Interpretar el sufrimiento como expiación no acredita reparación.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          561000,
          564538
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Interpretar el sufrimiento como expiación no acredita reparación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c27-004",
    "from": "idea-f83-vulnerabilidad-pobreza-autonomia",
    "to": "idea-f83-compania-necesidad",
    "kind": "relaciona",
    "note": "La privación económica y la soledad pueden reforzarse.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          554000,
          561638
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La privación económica y la soledad pueden reforzarse.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c27-005",
    "from": "idea-f83-riesgo-concentracion-empresa",
    "to": "idea-f83-patrimonio-liquidez",
    "kind": "relaciona",
    "note": "El riesgo de pérdida concentrada puede transformarse en falta de liquidez.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          565000,
          567438
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El riesgo de pérdida concentrada puede transformarse en falta de liquidez.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c27-006",
    "from": "idea-f83-coste-estigma-quiebra",
    "to": "idea-f83-pobreza-estatus-apariencias",
    "kind": "relaciona",
    "note": "Las dificultades financieras pueden afectar también las relaciones sociales.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          565000,
          567438
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Las dificultades financieras pueden afectar también las relaciones sociales.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c27-007",
    "from": "idea-f83-riqueza-bienestar-no-equivalentes",
    "to": "idea-f83-expectativa-referencia-riqueza",
    "kind": "matiza",
    "note": "El valor de la riqueza no establece automáticamente bienestar.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          567438,
          581000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El valor de la riqueza no establece automáticamente bienestar.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c27-008",
    "from": "idea-f83-oportunidad-politica-enriquecimiento",
    "to": "idea-f83-cambio-identidad-poder",
    "kind": "relaciona",
    "note": "La alternancia de poder puede modificar los incentivos de carrera.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          567438,
          573238
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La alternancia de poder puede modificar los incentivos de carrera.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c27-009",
    "from": "idea-f83-testigo-hechos-juicios",
    "to": "idea-f83-testimonio-interesado",
    "kind": "matiza",
    "note": "Cada clase de afirmación requiere evidencia distinta.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          552938,
          581000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Cada clase de afirmación requiere evidencia distinta.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c27-010",
    "from": "idea-f83-dependencia-afectiva-ausencia",
    "to": "idea-f83-autonomia-afectiva",
    "kind": "matiza",
    "note": "La presión del contexto no autoriza a atribuir sentimientos o negar agencia.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          573000,
          579100
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La presión del contexto no autoriza a atribuir sentimientos o negar agencia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c27-011",
    "from": "idea-f83-educacion-movilidad-identidad",
    "to": "idea-f83-mentoria-transformacion",
    "kind": "relaciona",
    "note": "La educación puede modificar competencias y posibilidades vitales.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          577000,
          579100
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La educación puede modificar competencias y posibilidades vitales.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c27-012",
    "from": "idea-f83-generosidad-discreta",
    "to": "idea-f83-ayuda-no-transaccion",
    "kind": "ejemplifica",
    "note": "La ayuda no exige necesariamente reconocimiento.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          579000,
          581000
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La ayuda no exige necesariamente reconocimiento.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c27-013",
    "from": "idea-f83-juramento-no-verificacion",
    "to": "idea-f83-autoridad-moral-confianza",
    "kind": "matiza",
    "note": "El compromiso moral declarado no equivale a corroboración.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          581938,
          584493
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El compromiso moral declarado no equivale a corroboración.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c27-014",
    "from": "idea-f83-autenticidad-valor-objeto",
    "to": "idea-f83-verificacion-material-hipotesis",
    "kind": "relaciona",
    "note": "Una comprobación material puede evaluar la afirmación de valor.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          582000,
          584493
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Una comprobación material puede evaluar la afirmación de valor.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c27-015",
    "from": "idea-f83-valor-simbolico-objeto",
    "to": "idea-f83-valor-afectivo-disposicion-pago",
    "kind": "relaciona",
    "note": "La utilidad afectiva puede diferir del precio del objeto.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 27 · El relato",
        "characterRange": [
          580500,
          582200
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La utilidad afectiva puede diferir del precio del objeto.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c28-001",
    "from": "idea-f83-riesgo-liquidez-vencimientos",
    "to": "idea-f83-riesgo-concentracion-empresa",
    "kind": "ejemplifica",
    "note": "La exposición a un retorno incierto condiciona el pago en fechas concretas.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          586000,
          589500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La exposición a un retorno incierto condiciona el pago en fechas concretas.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c28-002",
    "from": "idea-f83-nominal-valor-credito",
    "to": "idea-f83-riesgo-liquidez-vencimientos",
    "kind": "relaciona",
    "note": "El riesgo de cobro puede separar nominal y valor económico.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          587000,
          590293
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El riesgo de cobro puede separar nominal y valor económico.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c28-003",
    "from": "idea-f83-cesion-cambio-acreedor",
    "to": "idea-f83-nominal-valor-credito",
    "kind": "relaciona",
    "note": "La adquisición de la obligación no determina automáticamente su recuperación.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          587000,
          597791
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La adquisición de la obligación no determina automáticamente su recuperación.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c28-004",
    "from": "idea-f83-contraprestacion-no-monetaria",
    "to": "idea-f83-conflicto-acceso-informacion",
    "kind": "relaciona",
    "note": "Un beneficio distinto del precio puede crear conflictos de interés.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          588000,
          597791
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Un beneficio distinto del precio puede crear conflictos de interés.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c28-005",
    "from": "idea-f83-conflicto-acceso-informacion",
    "to": "idea-f83-conflicto-imparcialidad",
    "kind": "ejemplifica",
    "note": "El interés económico personal puede afectar una función institucional.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          588000,
          597791
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "El interés económico personal puede afectar una función institucional.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c28-006",
    "from": "idea-f83-registro-oficial-error",
    "to": "idea-f83-sesgo-autoridad-registro",
    "kind": "ejemplifica",
    "note": "La forma documental no garantiza la verdad del dato.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          593000,
          594500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La forma documental no garantiza la verdad del dato.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c28-007",
    "from": "idea-f83-evidencia-documental-triangulacion",
    "to": "idea-f83-corroboracion-independencia",
    "kind": "relaciona",
    "note": "Varias fuentes pueden aportar contraste, sujeto a procedencia e independencia.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          594000,
          597791
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Varias fuentes pueden aportar contraste, sujeto a procedencia e independencia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c28-008",
    "from": "idea-f83-omision-documental-significativa",
    "to": "idea-f83-omision-version",
    "kind": "ejemplifica",
    "note": "La ausencia de un dato decisivo puede cambiar el significado de una versión.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          594000,
          596500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La ausencia de un dato decisivo puede cambiar el significado de una versión.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c28-009",
    "from": "idea-f83-reutilizacion-politica-documento",
    "to": "idea-f83-legalidad-regimen",
    "kind": "ejemplifica",
    "note": "La alternancia de régimen modifica el significado atribuido a una misma declaración.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          594000,
          597791
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La alternancia de régimen modifica el significado atribuido a una misma declaración.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c28-010",
    "from": "idea-f83-archivo-orden-integridad",
    "to": "idea-f83-sesgo-autoridad-registro",
    "kind": "matiza",
    "note": "La organización del soporte no acredita la fiabilidad de sus datos.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          594000,
          597791
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "La organización del soporte no acredita la fiabilidad de sus datos.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  },
  {
    "id": "r-f83-c28-011",
    "from": "idea-f83-sesgo-confirmacion-institucional",
    "to": "idea-f83-credibilidad-circular",
    "kind": "ejemplifica",
    "note": "Las categorías previas se perpetúan sin reconsiderar la evidencia.",
    "evidence": [
      {
        "sourceId": "libro-conde-montecristo",
        "anchor": "Capítulo 28 · Los registros de las prisiones",
        "characterRange": [
          590000,
          594500
        ],
        "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
        "readAt": "2026-12-14",
        "role": "interpretacion_literaria",
        "description": "Las categorías previas se perpetúan sin reconsiderar la evidencia.",
        "verifiedFromCanonical": true,
        "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
      }
    ]
  }
];
const enrich=[
  {
    "id": "idea-f83-convergencia-evidencia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 24 · Deslumbramiento",
      "characterRange": [
        505000,
        511185
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El hallazgo material corrobora dentro de la obra parte de las inferencias de Faria.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-persistencia-evidencia-tiempo",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 24 · Deslumbramiento",
      "characterRange": [
        505000,
        511185
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El tesoro sobrevive al paso del tiempo en el desenlace de este capítulo.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-indicios-atribucion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 24 · Deslumbramiento",
      "characterRange": [
        493150,
        508100
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La heráldica y la presencia del arcón ofrecen evidencia adicional, pero la interpretación de marcas anteriores sigue siendo inferencial.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-ansiedad-anticipatoria",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 24 · Deslumbramiento",
      "characterRange": [
        497000,
        505150
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Las pruebas favorables aumentan la ansiedad de Edmond ante la inminencia del resultado.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-hipotesis-preferida-infalibilidad",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 24 · Deslumbramiento",
      "characterRange": [
        498000,
        511185
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La posibilidad de verificar directamente el tesoro permite sustituir la confianza personal por evidencia en el relato.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-patrimonio-liquidez",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 24 · Deslumbramiento",
      "characterRange": [
        508000,
        511185
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El inventario contabiliza objetos valiosos, no efectivo disponible ni una tasación independiente.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-identidad-declarada-verificada",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 25 · El desconocido",
      "characterRange": [
        519000,
        525183
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Lord Wilmore es un nombre empleado por Edmond; el uso del documento no acredita la existencia de una persona distinta.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-patrimonio-liquidez",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 25 · El desconocido",
      "characterRange": [
        513000,
        517500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La venta inicial permite a Edmond disponer de efectivo para realizar adquisiciones.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-gratitud-deuda",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 25 · El desconocido",
      "characterRange": [
        514000,
        515500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La recompensa a Jacopo responde a una relación anterior de ayuda.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-recuerdo-contextual",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 25 · El desconocido",
      "characterRange": [
        520500,
        524500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La antigua casa reactiva recuerdos precisos del padre.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-apariencia-conducta-privada",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 25 · El desconocido",
      "characterRange": [
        519500,
        521300
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El antiguo marinero no reconoce a Edmond pese a haber trabajado con él.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-solidaridad-afinidad",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 25 · El desconocido",
      "characterRange": [
        521000,
        524500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Los inquilinos muestran compasión por un desconocido.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-testimonio-interesado",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 26 · La posada del Pont du Gard",
      "characterRange": [
        540000,
        552938
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La expectativa del diamante y la necesidad económica son circunstancias que pueden influir en el relato de Caderousse.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-interes-utilidad-confianza",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 26 · La posada del Pont du Gard",
      "characterRange": [
        540000,
        552938
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El beneficio percibido modifica la disposición a cooperar.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-identidad-declarada-verificada",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 26 · La posada del Pont du Gard",
      "characterRange": [
        533000,
        540183
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El visitante se presenta como sacerdote sin que Caderousse disponga de confirmación independiente.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-reputacion-inercia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 26 · La posada del Pont du Gard",
      "characterRange": [
        528000,
        532500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La aspiración a conservar apariencias persiste tras el deterioro económico.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-miedo-asociacion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 26 · La posada del Pont du Gard",
      "characterRange": [
        545000,
        552938
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La esposa advierte sobre posibles perjuicios por hablar de otras personas.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-anacronismo-interno",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 26 · La posada del Pont du Gard",
      "characterRange": [
        543000,
        545500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La cronología de la muerte del padre que ofrece Caderousse no coincide exactamente con la narración previa.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-complicidad-omision",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 27 · El relato",
      "characterRange": [
        561000,
        564538
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Caderousse reconoce su silencio cuando la acusación tuvo consecuencias.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-remordimiento-reparacion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 27 · El relato",
      "characterRange": [
        561000,
        564538
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Expresa arrepentimiento sin que ello establezca por sí mismo la reparación del daño.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-causalidad-muerte-testimonio",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 27 · El relato",
      "characterRange": [
        554000,
        561638
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El testigo añade observaciones y una explicación de la muerte del padre, discrepante respecto a otras formulaciones.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-cui-bono",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 27 · El relato",
      "characterRange": [
        561000,
        564538
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Caderousse atribuye motivaciones afectivas y profesionales diferenciadas a Fernand y Danglars.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-miedo-asociacion",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 27 · El relato",
      "characterRange": [
        561000,
        564538
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Afirma que temió ser considerado cómplice de la presunta actividad política de Edmond.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-patronazgo-matrimonial",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 27 · El relato",
      "characterRange": [
        567438,
        579100
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Los matrimonios de Danglars y Fernand se vinculan en el relato a cambios sociales y económicos.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-solidaridad-riesgo",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 27 · El relato",
      "characterRange": [
        558500,
        567438
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "Morrel y Mercédès aparecen como personas que trataron de ayudar al anciano pese a circunstancias adversas.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-testimonio-incentivo-patrimonial",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 27 · El relato",
      "characterRange": [
        552938,
        584493
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El testimonio se produce bajo expectativa de una recompensa y con temor a represalias.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-legalidad-regimen",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 27 · El relato",
      "characterRange": [
        569000,
        573000
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El testigo relata cómo una conducta militar adquiere una valoración política distinta tras un cambio de régimen.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-anacronismo-interno",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 27 · El relato",
      "characterRange": [
        570000,
        576138
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La secuencia atribuida a Fernand entra en tensión con la fecha de muerte de Alí Pachá consignada en la nota 84.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-riesgo-concentracion-empresa",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 28 · Los registros de las prisiones",
      "characterRange": [
        586000,
        589500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El testimonio de Boville proporciona vencimientos y dependencia del regreso del barco.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-conflicto-imparcialidad",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 28 · Los registros de las prisiones",
      "characterRange": [
        588000,
        597791
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El interés crediticio de un funcionario aparece entrelazado con su gestión de documentación.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-sesgo-autoridad-registro",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 28 · Los registros de las prisiones",
      "characterRange": [
        593000,
        597791
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El expediente contiene una nota incriminatoria y el funcionario sostiene erróneamente que Edmond está muerto.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-opacidad-registro",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 28 · Los registros de las prisiones",
      "characterRange": [
        594000,
        597791
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La consulta muestra documentos y una omisión relevante que no se habían comunicado al preso.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-caligrafia-no-identidad",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 28 · Los registros de las prisiones",
      "characterRange": [
        594000,
        596500
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La comparación de escritura se presenta como prueba para Edmond en la ficción; no es una validación pericial independiente.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-corroboracion-independencia",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 28 · Los registros de las prisiones",
      "characterRange": [
        594000,
        597791
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El expediente aporta una fuente documental adicional a las declaraciones de Caderousse.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-reconstruccion-documental",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 28 · Los registros de las prisiones",
      "characterRange": [
        594000,
        597791
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El visitante compara documentos conservados y ausencias para reconstruir el caso.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-legalidad-regimen",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 28 · Los registros de las prisiones",
      "characterRange": [
        594000,
        597791
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "La misma petición adquiere otro significado tras el cambio político.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  },
  {
    "id": "idea-f83-anacronismo-interno",
    "evidence": {
      "sourceId": "libro-conde-montecristo",
      "anchor": "Capítulo 28 · Los registros de las prisiones",
      "characterRange": [
        584493,
        587393
      ],
      "archiveSha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readAt": "2026-12-14",
      "role": "interpretacion_literaria",
      "description": "El narrador describe al visitante con treinta y dos años, frente a los treinta y tres atribuidos a Edmond tras su evasión.",
      "verifiedFromCanonical": true,
      "speaker": "Narrador y personajes de la novela de Alejandro Dumas"
    }
  }
];
const ids=new Map(graph.nodes.map(n=>[n.id,n]));
if(nodes.some(n=>ids.has(n.id)))throw Error("F83: idea duplicada");
for(const n of nodes)ids.set(n.id,n);
if(edges.some(e=>!ids.has(e.from)||!ids.has(e.to))||enrich.some(e=>!ids.has(e.id)))throw Error("F83: extremo inexistente");
for(const entry of enrich)ids.get(entry.id).evidence.push(entry.evidence);
graph.nodes.push(...nodes);graph.edges.push(...edges);
progress.batches.push(...[
  {
    "start": 490150,
    "end": 511185,
    "sha256": "ad72f99cff98c41620c2f1681e22e087e7e5af7fe4975475d6e960f86548bfa8",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 24 · Deslumbramiento completo. Hallazgo del tesoro, reconocimiento de la heráldica de Spada, inventario narrativo de activos, contraste de hipótesis y gestión emocional ante la incertidumbre."
  },
  {
    "start": 511185,
    "end": 525183,
    "sha256": "38eeb562cf2c627e7d48a674c52f5e466c75b48c7d42ecddc92928518bf6330e",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 25 · El desconocido completo. Conversión parcial del tesoro en liquidez, ayuda a Jacopo, adquisición del yate, regreso a Marsella bajo el nombre de lord Wilmore, duelo y búsqueda de noticias de Mercédès."
  },
  {
    "start": 525183,
    "end": 552938,
    "sha256": "5f61e112e1961f7472a063a32441da7722f360b6ffeaafe03ad03f1b97e9ab9c",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 26 · La posada del Pont du Gard completo. Identificación nominal de Gaspard Caderousse y Madeleine Radelle, decadencia económica de la posada, identidad sacerdotal del visitante, oferta del diamante y condiciones que influyen en un testimonio."
  },
  {
    "start": 552938,
    "end": 584493,
    "sha256": "480cf04f2a9b36a9c46d97823c345ca6cf87e350db16c53926abea566bdb0588",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 27 · El relato completo. Relato retrospectivo de Caderousse sobre el padre de Edmond, denuncia, omisión, intercesión de Morrel, carreras de Danglars y Fernand, matrimonio y maternidad de Mercédès, entrega del diamante y recuperación del monedero."
  },
  {
    "start": 584493,
    "end": 597791,
    "sha256": "d65ced16a9c80bd51971b4fb2da1fba40b7ae4d5a7309b85d42beef3ba8feabd",
    "readAt": "2026-12-14",
    "method": "Lectura directa del TXT canónico institucional; SHA-256 íntegro y lote verificados, índices UTF-16, sin minutaje.",
    "findings": "Capítulo 28 · Los registros de las prisiones completo. Exposición crediticia de Morrel, cesión del crédito de Boville a la par, acceso al expediente penitenciario, declaración de muerte equivocada y contraste documental de denuncia, interrogatorio, petición e informe."
  }
]);progress.lastRead="2026-12-14";
})();
