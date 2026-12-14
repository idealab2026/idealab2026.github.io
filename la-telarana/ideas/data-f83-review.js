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
