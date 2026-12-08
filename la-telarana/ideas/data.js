/* LA TELARAÑA DE LAS IDEAS — grafo conceptual independiente del grafo de entidades.
   Ideas en estado de investigación. Ninguna relación conceptual demuestra causalidad
   ni acredita una afirmación sobre un colectivo. Fecha de alta: 2026-12-08. */
window.IDEALAB_IDEAS_GRAPH = {
  schemaVersion: 1,
  updatedAt: "2026-12-08",
  editorialNotice: "El grafo registra hipótesis y preguntas de investigación; no presenta afirmaciones no contrastadas como hechos. Las relaciones son vínculos conceptuales, no pruebas empíricas.",
  nodes: [
    {
      id: "idea-0001",
      title: "Uso político del lenguaje para alterar percepciones",
      statement: "Hipótesis de lectura: determinados actores de izquierda utilizan deliberadamente el lenguaje para modificar la percepción pública y desplazar la atención desde la validez de los argumentos hacia la impresión que producen.",
      kind: "tesis",
      domain: "Lenguaje y poder",
      status: "sin_contrastar",
      origin: "nota_de_lectura",
      source: {label: "Libro mencionado durante una lectura", sourceId: null, title: null, author: null, location: null, exactQuote: false},
      inquiry: "¿Qué casos concretos, agentes, intenciones y resultados sustentan esta atribución? ¿Se observa el mismo mecanismo en otras ideologías?",
      evidence: [],
      editorial: "Atribución ideológica pendiente de prueba. Recogida como tesis a investigar, no como hecho acreditado."
    },
    {
      id: "idea-0002",
      title: "Encuadre lingüístico",
      statement: "Las palabras elegidas para presentar un hecho pueden influir en la interpretación que recibe.",
      kind: "mecanismo",
      domain: "Lenguaje y poder",
      status: "marco_analitico",
      origin: "desglose_editorial",
      source: null,
      inquiry: "Contrastar la literatura sobre framing, tamaño del efecto y condiciones en que desaparece.",
      evidence: [],
      editorial: "Mecanismo candidato, todavía sin referencias documentales incorporadas a este grafo."
    },
    {
      id: "idea-0003",
      title: "Percepción frente a validez",
      statement: "Distinguir la aceptación psicológica de un discurso de la solidez factual o lógica de sus argumentos.",
      kind: "concepto",
      domain: "Epistemología",
      status: "marco_analitico",
      origin: "desglose_editorial",
      source: null,
      inquiry: "Definir criterios de validez empírica y lógica para los casos estudiados.",
      evidence: [],
      editorial: "Distinción conceptual; no es una medición de opinión pública."
    },
    {
      id: "idea-0004",
      title: "Eufemismos, etiquetas y resignificación",
      statement: "Investigar si sustituir denominaciones cambia asociaciones afectivas o juicios sobre un mismo fenómeno.",
      kind: "mecanismo",
      domain: "Lenguaje y poder",
      status: "pregunta",
      origin: "desglose_editorial",
      source: null,
      inquiry: "Necesitamos ejemplos fechados, formulación original y alternativa, contexto y evidencia de recepción.",
      evidence: [],
      editorial: "Pregunta de investigación, no resultado demostrado."
    },
    {
      id: "idea-0005",
      title: "¿Es exclusivo de una ideología?",
      statement: "Examinar si el uso estratégico de términos es específico de la izquierda o si aparece también en la derecha y en actores no partidistas.",
      kind: "objecion",
      domain: "Política",
      status: "pregunta",
      origin: "contraste_editorial",
      source: null,
      inquiry: "Comparar ejemplos equivalentes entre corrientes y periodos, evitando seleccionar solo casos favorables.",
      evidence: [],
      editorial: "Contrapregunta necesaria para no dar por probada una generalización."
    },
    {
      id: "idea-0006",
      title: "Persuasión y manipulación no son sinónimos",
      statement: "Diferenciar comunicación persuasiva, selección legítima de encuadres, falsedad deliberada y manipulación demostrable.",
      kind: "concepto",
      domain: "Epistemología",
      status: "marco_analitico",
      origin: "contraste_editorial",
      source: null,
      inquiry: "Definir operativamente la intención, el engaño y la evidencia requerida para atribuir manipulación.",
      evidence: [],
      editorial: "Criterio para evaluar afirmaciones sin convertir las interpretaciones en hechos."
    },
    {
      id: "idea-0007",
      title: "Casos y evidencia primaria",
      statement: "Recopilar mensajes originales, contexto, autoría, cronología y datos comparables antes de afirmar una estrategia coordinada o sus efectos.",
      kind: "metodo",
      domain: "Método",
      status: "criterio",
      origin: "protocolo_analitico",
      source: null,
      inquiry: "Vincular futuras fuentes Fxx solo después de comprobar pasaje, ubicación y procedencia.",
      evidence: [],
      editorial: "Requisito metodológico, no prueba de una tesis concreta."
    }
  ],
  edges: [
    {id:"r-0001",from:"idea-0001",to:"idea-0002",kind:"presupone",note:"La tesis invoca el encuadre lingüístico como posible mecanismo.",strength:"conceptual",evidence:[]},
    {id:"r-0002",from:"idea-0002",to:"idea-0003",kind:"relaciona",note:"Un encuadre puede modificar la recepción de un argumento sin establecer su verdad.",strength:"conceptual",evidence:[]},
    {id:"r-0003",from:"idea-0004",to:"idea-0002",kind:"ejemplifica",note:"La resignificación es un mecanismo candidato de encuadre.",strength:"conceptual",evidence:[]},
    {id:"r-0004",from:"idea-0005",to:"idea-0001",kind:"cuestiona",note:"La atribución exclusiva a la izquierda requiere comparación.",strength:"conceptual",evidence:[]},
    {id:"r-0005",from:"idea-0006",to:"idea-0001",kind:"matiza",note:"Un cambio de lenguaje no acredita por sí solo manipulación deliberada.",strength:"conceptual",evidence:[]},
    {id:"r-0006",from:"idea-0007",to:"idea-0001",kind:"requiere_prueba",note:"La acusación demanda pruebas primarias de conducta, intención y efectos.",strength:"conceptual",evidence:[]},
    {id:"r-0007",from:"idea-0007",to:"idea-0005",kind:"permite_contrastar",note:"Un estudio comparativo ayuda a evaluar la especificidad ideológica.",strength:"conceptual",evidence:[]},
    {id:"r-0008",from:"idea-0006",to:"idea-0003",kind:"precisa",note:"La distinción entre verdad, persuasión y engaño mejora la evaluación.",strength:"conceptual",evidence:[]}
  ]
};
