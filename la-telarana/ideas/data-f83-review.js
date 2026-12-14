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
