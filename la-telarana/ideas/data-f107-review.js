/* F107 · La Compañía de Jesús, de Loyola a las expulsiones */
(function(graph){
"use strict";
const nodes = [
  {
    "id": "idea-f107-reforma",
    "title": "Los proyectos de reforma católica preceden a Lutero",
    "statement": "Garín remonta la demanda de renovación a la división de la autoridad durante el Cisma de Occidente. Las tesis de Lutero serían un momento de un proceso más largo.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:02:49–00:03:31 · segmentos 20 a 25",
      "exactQuote": false
    },
    "inquiry": "¿Qué continuidad puede establecerse entre las iniciativas del siglo XV y las de 1517?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:02:49–00:03:31 · segmentos 20 a 25",
        "segmentRange": [
          20,
          26
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín remonta la demanda de renovación a la división de la autoridad durante el Cisma de Occidente. Las tesis de Lutero serían un momento de un proceso más largo.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Conmemoración de la Reforma · Las tesis y Wittenberg",
        "url": "https://www.luther2017.de/de/erleben/staedte/lutherstadt-wittenberg/index.html"
      }
    ]
  },
  {
    "id": "idea-f107-corte",
    "title": "Las novelas de caballería alimentan una vocación militar",
    "statement": "El gusto por las armas se desarrolla en la corte de Arévalo. Las novelas dan al joven un modelo de conducta heroica y el hábito de leer persiste cuando cambia de aspiración.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:03:38–00:05:02 · segmentos 26 a 36",
      "exactQuote": false
    },
    "inquiry": "¿Qué testimonios proceden de Ignacio y cuáles son reconstrucciones biográficas?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:03:38–00:05:02 · segmentos 26 a 36",
        "segmentRange": [
          26,
          37
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El gusto por las armas se desarrolla en la corte de Arévalo. Las novelas dan al joven un modelo de conducta heroica y el hábito de leer persiste cuando cambia de aspiración.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-patrono",
    "title": "Un cambio de corte altera una carrera personal",
    "statement": "La pérdida de influencia del contador Velázquez al cambiar el soberano deja a Ignacio en busca de otro protector. Su paso al servicio del virrey de Navarra lo sitúa en una frontera disputada.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:05:02–00:05:42 · segmentos 36 a 41",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se reconstruye el paso de un protector al siguiente?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:05:02–00:05:42 · segmentos 36 a 41",
        "segmentRange": [
          36,
          42
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La pérdida de influencia del contador Velázquez al cambiar el soberano deja a Ignacio en busca de otro protector. Su paso al servicio del virrey de Navarra lo sitúa en una frontera disputada.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-pam",
    "title": "La inestabilidad de Castilla abre un frente en Navarra",
    "statement": "En el relato de Garín, la revuelta de las Comunidades y la ausencia del monarca dan margen a la ofensiva contra Pamplona. Allí una herida interrumpe la carrera militar de Ignacio.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:05:33–00:06:52 · segmentos 40 a 50",
      "exactQuote": false
    },
    "inquiry": "¿Qué papel desempeñaron los partidarios de los Albret en la ofensiva?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:05:33–00:06:52 · segmentos 40 a 50",
        "segmentRange": [
          40,
          51
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En el relato de Garín, la revuelta de las Comunidades y la ausencia del monarca dan margen a la ofensiva contra Pamplona. Allí una herida interrumpe la carrera militar de Ignacio.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Gobierno de Navarra · La campaña de 1521",
        "url": "https://www.educacion.navarra.es/documents/713364/714655/1512c.pdf/6e520389-30ec-4be8-bfa1-bad356d07773#page=35"
      }
    ]
  },
  {
    "id": "idea-f107-lectura",
    "title": "Los santos sustituyen a los caballeros como modelos de acción",
    "statement": "Durante la convalecencia, la lectura de la vida de Cristo y de las vidas de santos desplaza el ideal de gloria militar. Garín relaciona ese cambio con la decisión de peregrinar y desprenderse de sus bienes.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:07:01–00:07:56 · segmentos 51 a 58",
      "exactQuote": false
    },
    "inquiry": "¿Cómo cuenta Ignacio el efecto de sus lecturas?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:07:01–00:07:56 · segmentos 51 a 58",
        "segmentRange": [
          51,
          59
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Durante la convalecencia, la lectura de la vida de Cristo y de las vidas de santos desplaza el ideal de gloria militar. Garín relaciona ese cambio con la decisión de peregrinar y desprenderse de sus bienes.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Año Ignaciano · Las lecturas de convalecencia",
        "url": "https://ignatius500.global/es/2021/12/23/la-navidad-con-ignacio-de-loyola/"
      }
    ]
  },
  {
    "id": "idea-f107-personal",
    "title": "La devoción personal frente al descrédito institucional",
    "statement": "En un tiempo de descrédito de las autoridades, la Imitación de Cristo ofrece una tarea al alcance del lector. Puede empezar por corregir su propia conducta, aun si otros se apartan de ese ideal.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:08:22–00:09:29 · segmentos 61 a 69",
      "exactQuote": false
    },
    "inquiry": "¿Qué lecturas y prácticas permiten identificar esta corriente de devoción?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:08:22–00:09:29 · segmentos 61 a 69",
        "segmentRange": [
          61,
          70
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En un tiempo de descrédito de las autoridades, la Imitación de Cristo ofrece una tarea al alcance del lector. Puede empezar por corregir su propia conducta, aun si otros se apartan de ese ideal.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Juan Pablo II · Espiritualidad de la cuenca del Rin",
        "url": "https://www.vatican.va/content/john-paul-ii/es/audiences/1985/documents/hf_jp-ii_aud_19850529.html"
      }
    ]
  },
  {
    "id": "idea-f107-sospecha",
    "title": "Una lectura personal del Evangelio despierta sospechas de heterodoxia",
    "statement": "Tras la irrupción de Lutero, sostiene Garín, la reflexión individual podía confundirse con un rechazo de la Iglesia. Los exámenes de las prácticas de Ignacio en Alcalá y Salamanca ilustran esa tensión.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:09:39–00:10:43 · segmentos 70 a 78",
      "exactQuote": false
    },
    "inquiry": "¿Qué cargos y resoluciones constan en cada proceso?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:09:39–00:10:43 · segmentos 70 a 78",
        "segmentRange": [
          70,
          79
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Tras la irrupción de Lutero, sostiene Garín, la reflexión individual podía confundirse con un rechazo de la Iglesia. Los exámenes de las prácticas de Ignacio en Alcalá y Salamanca ilustran esa tensión.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:12:19–00:12:58 · segmentos 90 a 95",
        "segmentRange": [
          90,
          96
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Tras la irrupción de Lutero, sostiene Garín, la reflexión individual podía confundirse con un rechazo de la Iglesia. Los exámenes de las prácticas de Ignacio en Alcalá y Salamanca ilustran esa tensión.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-estudio",
    "title": "La peregrinación frustrada da paso al estudio",
    "statement": "Al impedírsele permanecer en Jerusalén, Ignacio vuelve con el deseo de conocer mejor la fe que predica. El dominio del latín abre el camino hacia la formación universitaria.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:11:07–00:12:19 · segmentos 81 a 90",
      "exactQuote": false
    },
    "inquiry": "¿Qué intervalo separa el retorno de Tierra Santa de la matrícula en París?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:11:07–00:12:19 · segmentos 81 a 90",
        "segmentRange": [
          81,
          91
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Al impedírsele permanecer en Jerusalén, Ignacio vuelve con el deseo de conocer mejor la fe que predica. El dominio del latín abre el camino hacia la formación universitaria.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:13:07–00:13:58 · segmentos 96 a 103",
        "segmentRange": [
          96,
          104
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Al impedírsele permanecer en Jerusalén, Ignacio vuelve con el deseo de conocer mejor la fe que predica. El dominio del latín abre el camino hacia la formación universitaria.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Compañía de Jesús · Ignacio en Tierra Santa",
        "url": "https://www.jesuits.global/sj_files/2023/09/2023-09-18_Ignatius-in-the-Holy-Land_ES.pdf#page=27"
      }
    ]
  },
  {
    "id": "idea-f107-companeros",
    "title": "Una red de estudiantes se compromete a un proyecto común",
    "statement": "En París, los vínculos con Javier y Laínez convierten el itinerario individual en un compromiso compartido. Los votos de Montmartre preceden al reconocimiento formal de la orden.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:13:07–00:14:13 · segmentos 96 a 105",
      "exactQuote": false
    },
    "inquiry": "¿Qué se propusieron los compañeros en 1534 y qué cambió en 1540?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:13:07–00:14:13 · segmentos 96 a 105",
        "segmentRange": [
          96,
          106
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En París, los vínculos con Javier y Laínez convierten el itinerario individual en un compromiso compartido. Los votos de Montmartre preceden al reconocimiento formal de la orden.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Compañía de Jesús · Votos de Francisco Javier en Montmartre",
        "url": "https://www.jesuits.global/es/saint-blessed/san-francisco-javier/"
      }
    ]
  },
  {
    "id": "idea-f107-ejercicios",
    "title": "Un mes de lectura para formar criterio propio",
    "statement": "Los ejercicios organizan la contemplación de la vida de Jesús en etapas. Cada participante debe explicar qué enseñanza extrae de lo que acaba de leer.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:14:28–00:15:45 · segmentos 107 a 117",
      "exactQuote": false
    },
    "inquiry": "¿Qué margen de interpretación deja la guía del ejercicio a cada participante?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:14:28–00:15:45 · segmentos 107 a 117",
        "segmentRange": [
          107,
          118
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los ejercicios organizan la contemplación de la vida de Jesús en etapas. Cada participante debe explicar qué enseñanza extrae de lo que acaba de leer.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-autoridad",
    "title": "Libertad de reflexión bajo una autoridad compartida",
    "statement": "Garín presenta una tensión entre ensayar interpretaciones y reconocer la autoridad final de la Iglesia. La desarrolla con los casos de Ellacuría y Sobrino y su interpretación de la disciplina jesuita.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:15:23–00:15:45 · segmentos 114 a 117",
      "exactQuote": false
    },
    "inquiry": "¿Cuándo se convierte una posición discutida en un pronunciamiento oficial?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:15:23–00:15:45 · segmentos 114 a 117",
        "segmentRange": [
          114,
          118
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín presenta una tensión entre ensayar interpretaciones y reconocer la autoridad final de la Iglesia. La desarrolla con los casos de Ellacuría y Sobrino y su interpretación de la disciplina jesuita.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:16:31–00:17:48 · segmentos 123 a 133",
        "segmentRange": [
          123,
          134
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín presenta una tensión entre ensayar interpretaciones y reconocer la autoridad final de la Iglesia. La desarrolla con los casos de Ellacuría y Sobrino y su interpretación de la disciplina jesuita.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:45:57–00:46:13 · segmentos 341 a 343",
        "segmentRange": [
          341,
          344
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín presenta una tensión entre ensayar interpretaciones y reconocer la autoridad final de la Iglesia. La desarrolla con los casos de Ellacuría y Sobrino y su interpretación de la disciplina jesuita.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-obras",
    "title": "La conducta permite poner a prueba lo aprendido",
    "statement": "En la lectura de Garín, la austeridad y el estudio deben conducir a una acción reconocible. En Roma lo ejemplifica con la atención a conversos maltratados y niñas sin apoyo.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:17:56–00:19:17 · segmentos 134 a 144",
      "exactQuote": false
    },
    "inquiry": "¿Qué iniciativas romanas permiten documentar esa práctica?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:17:56–00:19:17 · segmentos 134 a 144",
        "segmentRange": [
          134,
          145
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En la lectura de Garín, la austeridad y el estudio deben conducir a una acción reconocible. En Roma lo ejemplifica con la atención a conversos maltratados y niñas sin apoyo.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:20:38–00:21:26 · segmentos 154 a 160",
        "segmentRange": [
          154,
          161
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En la lectura de Garín, la austeridad y el estudio deben conducir a una acción reconocible. En Roma lo ejemplifica con la atención a conversos maltratados y niñas sin apoyo.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-roma",
    "title": "Un bloqueo de la ruta a Jerusalén cambia el proyecto de los compañeros",
    "statement": "El conflicto veneciano con los otomanos frustra el viaje. La estancia en Roma da lugar a las gestiones para obtener la aprobación pontificia de una orden permanente.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:19:26–00:20:45 · segmentos 145 a 155",
      "exactQuote": false
    },
    "inquiry": "¿Cómo se transformó el compromiso de peregrinar en disponibilidad para otras misiones?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:19:26–00:20:45 · segmentos 145 a 155",
        "segmentRange": [
          145,
          156
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El conflicto veneciano con los otomanos frustra el viaje. La estancia en Roma da lugar a las gestiones para obtener la aprobación pontificia de una orden permanente.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Compañía de Jesús · Bula de aprobación de 1540",
        "url": "https://www.jesuits.global/es/2021/09/26/el-27-de-septiembre-de-1540-la-compania-de-jesus-recibio-la-aprobacion-papal/"
      }
    ]
  },
  {
    "id": "idea-f107-persuasion",
    "title": "La misión como conversación individual",
    "statement": "Garín explica el método misionero como una invitación a realizar los ejercicios y deliberar sobre la propia fe. La unidad que escoge para medir el cambio es cada interlocutor.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:21:57–00:22:56 · segmentos 164 a 172",
      "exactQuote": false
    },
    "inquiry": "¿Qué diferencias hubo entre las prácticas de Europa, Asia y América?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:21:57–00:22:56 · segmentos 164 a 172",
        "segmentRange": [
          164,
          173
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín explica el método misionero como una invitación a realizar los ejercicios y deliberar sobre la propia fe. La unidad que escoge para medir el cambio es cada interlocutor.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-lider",
    "title": "La expectativa de que un dirigente influya en su comunidad",
    "statement": "Según Garín, captar la atención de una persona influyente podía dar acceso al resto del grupo. Ese mismo método de difusión alimentó críticas de elitismo.",
    "kind": "mecanismo",
    "domain": "Historia",
    "status": "marco_analitico",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:22:56–00:23:52 · segmentos 172 a 179",
      "exactQuote": false
    },
    "inquiry": "¿Qué ejemplos permiten comprobar que los demás siguieron al dirigente?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:22:56–00:23:52 · segmentos 172 a 179",
        "segmentRange": [
          172,
          180
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Según Garín, captar la atención de una persona influyente podía dar acceso al resto del grupo. Ese mismo método de difusión alimentó críticas de elitismo.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-aula",
    "title": "Los colegios nacen como extensión de la misión",
    "statement": "Los compañeros de Ignacio descubren que formar a jóvenes y niños permite acompañar el aprendizaje durante años. Garín explica así por qué la enseñanza gana peso en un proyecto concebido para misiones.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:21:26–00:21:57 · segmentos 160 a 164",
      "exactQuote": false
    },
    "inquiry": "¿Qué muestran las fundaciones tempranas sobre los primeros destinatarios de los colegios?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:21:26–00:21:57 · segmentos 160 a 164",
        "segmentRange": [
          160,
          165
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los compañeros de Ignacio descubren que formar a jóvenes y niños permite acompañar el aprendizaje durante años. Garín explica así por qué la enseñanza gana peso en un proyecto concebido para misiones.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:23:37–00:24:29 · segmentos 177 a 184",
        "segmentRange": [
          177,
          185
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los compañeros de Ignacio descubren que formar a jóvenes y niños permite acompañar el aprendizaje durante años. Garín explica así por qué la enseñanza gana peso en un proyecto concebido para misiones.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-trento",
    "title": "Una red en marcha facilita la aplicación de reformas",
    "statement": "Cuando se cierra Trento, los jesuitas ya han desarrollado misiones y colegios. Garín sostiene que esa experiencia facilitó difundir una doctrina que exigía obras además de la fe.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:18:20–00:19:17 · segmentos 137 a 144",
      "exactQuote": false
    },
    "inquiry": "¿Qué decisiones del concilio se tradujeron en cambios concretos en los colegios?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:18:20–00:19:17 · segmentos 137 a 144",
        "segmentRange": [
          137,
          145
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Cuando se cierra Trento, los jesuitas ya han desarrollado misiones y colegios. Garín sostiene que esa experiencia facilitó difundir una doctrina que exigía obras además de la fe.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:24:29–00:24:52 · segmentos 184 a 187",
        "segmentRange": [
          184,
          188
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Cuando se cierra Trento, los jesuitas ya han desarrollado misiones y colegios. Garín sostiene que esa experiencia facilitó difundir una doctrina que exigía obras además de la fe.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-violencia",
    "title": "El efecto de la enseñanza frente a la coerción religiosa",
    "statement": "Garín contrasta las matanzas en Francia y la represión en los Países Bajos con la lenta influencia que atribuye a los colegios en Baviera. El contraste reúne territorios con historias distintas.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:24:52–00:26:31 · segmentos 187 a 199",
      "exactQuote": false
    },
    "inquiry": "¿Qué otras políticas religiosas intervinieron en el caso bávaro?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:24:52–00:26:31 · segmentos 187 a 199",
        "segmentRange": [
          187,
          200
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín contrasta las matanzas en Francia y la represión en los Países Bajos con la lenta influencia que atribuye a los colegios en Baviera. El contraste reúne territorios con historias distintas.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-causa",
    "title": "Una explicación discutible de la hostilidad a los jesuitas",
    "statement": "Garín interpreta parte de la hostilidad como respuesta al éxito de las misiones e imagina una Europa sin la guerra de los Treinta Años. Esa hipótesis no permite saber qué habría ocurrido.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:25:42–00:27:04 · segmentos 193 a 203",
      "exactQuote": false
    },
    "inquiry": "¿Qué pruebas permitirían distinguir rivalidad confesional, intereses dinásticos y competencia educativa?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:25:42–00:27:04 · segmentos 193 a 203",
        "segmentRange": [
          193,
          204
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín interpreta parte de la hostilidad como respuesta al éxito de las misiones e imagina una Europa sin la guerra de los Treinta Años. Esa hipótesis no permite saber qué habría ocurrido.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:33:45–00:34:18 · segmentos 252 a 256",
        "segmentRange": [
          252,
          257
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín interpreta parte de la hostilidad como respuesta al éxito de las misiones e imagina una Europa sin la guerra de los Treinta Años. Esa hipótesis no permite saber qué habría ocurrido.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-escuela",
    "title": "El gobierno de la comunidad entra en el debate escolástico",
    "statement": "Garín describe el relevo de la generación dominica de Vitoria por los jesuitas Suárez y Mariana. Destaca que los tres sitúan las condiciones de la vida común entre los problemas de la filosofía.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:27:04–00:28:02 · segmentos 203 a 210",
      "exactQuote": false
    },
    "inquiry": "¿Qué continúan y qué discuten los autores de la generación posterior?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:27:04–00:28:02 · segmentos 203 a 210",
        "segmentRange": [
          203,
          211
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín describe el relevo de la generación dominica de Vitoria por los jesuitas Suárez y Mariana. Destaca que los tres sitúan las condiciones de la vida común entre los problemas de la filosofía.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Universidad Francisco Marroquín · León Gómez Rivas y la Escuela de Salamanca",
        "url": "https://noticias.ufm.edu/2009/03/leon-gomez-hablo-sobre-la-escuela-de-salamanca/"
      }
    ]
  },
  {
    "id": "idea-f107-pacto",
    "title": "El punto de partida del pacto condiciona la autoridad que se acepta",
    "statement": "Garín resume tres modelos. En Hobbes el miedo al conflicto lleva a buscar un soberano, Locke subraya derechos y Rousseau pregunta qué estropea la bondad original.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:28:09–00:29:40 · segmentos 211 a 222",
      "exactQuote": false
    },
    "inquiry": "¿Qué diferencias se pierden al condensar estas tres teorías del pacto?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:28:09–00:29:40 · segmentos 211 a 222",
        "segmentRange": [
          211,
          223
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín resume tres modelos. En Hobbes el miedo al conflicto lleva a buscar un soberano, Locke subraya derechos y Rousseau pregunta qué estropea la bondad original.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-sociable",
    "title": "La sociabilidad precede al poder del gobernante",
    "statement": "En la lectura de Suárez que hace Garín, las personas viven en relación desde el principio. Para convivir ceden parte de su libertad de acción y retienen la de pensar incluso en prisión.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:29:40–00:31:01 · segmentos 222 a 232",
      "exactQuote": false
    },
    "inquiry": "¿Qué parte de la autoridad puede transferir la comunidad a un gobernante?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:29:40–00:31:01 · segmentos 222 a 232",
        "segmentRange": [
          222,
          233
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En la lectura de Suárez que hace Garín, las personas viven en relación desde el principio. Para convivir ceden parte de su libertad de acción y retienen la de pensar incluso en prisión.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:34:18–00:34:34 · segmentos 256 a 258",
        "segmentRange": [
          256,
          259
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "En la lectura de Suárez que hace Garín, las personas viven en relación desde el principio. Para convivir ceden parte de su libertad de acción y retienen la de pensar incluso en prisión.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Stanford Encyclopedia of Philosophy · Suárez y la comunidad política",
        "url": "https://plato.stanford.edu/entries/suarez/"
      }
    ]
  },
  {
    "id": "idea-f107-ley",
    "title": "Dos sentidos del derecho natural",
    "statement": "Garín dice que Suárez y Mariana admiten una ley natural que necesita una referencia moral divina. Con la misma expresión otros autores buscan legitimar una autoridad política independiente de la Iglesia.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:29:48–00:30:21 · segmentos 223 a 227",
      "exactQuote": false
    },
    "inquiry": "¿Qué relación establecen los escritos de Suárez entre razón, ley y revelación?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:29:48–00:30:21 · segmentos 223 a 227",
        "segmentRange": [
          223,
          228
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín dice que Suárez y Mariana admiten una ley natural que necesita una referencia moral divina. Con la misma expresión otros autores buscan legitimar una autoridad política independiente de la Iglesia.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:37:35–00:37:58 · segmentos 279 a 282",
        "segmentRange": [
          279,
          283
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín dice que Suárez y Mariana admiten una ley natural que necesita una referencia moral divina. Con la misma expresión otros autores buscan legitimar una autoridad política independiente de la Iglesia.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Stanford Encyclopedia of Philosophy · Suárez y la comunidad política",
        "url": "https://plato.stanford.edu/entries/suarez/"
      }
    ]
  },
  {
    "id": "idea-f107-limite",
    "title": "El mal gobierno como límite de la obediencia",
    "statement": "El intercambio distingue el poder de un rey del modo en que lo ejerce. Garín resume el debate sobre la legitimidad de resistir al tirano y vuelve a él al explicar el temor de las monarquías.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:31:08–00:31:49 · segmentos 233 a 238",
      "exactQuote": false
    },
    "inquiry": "¿Qué condiciones y qué autoridad legítima exigía cada autor para oponerse al tirano?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:31:08–00:31:49 · segmentos 233 a 238",
        "segmentRange": [
          233,
          239
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El intercambio distingue el poder de un rey del modo en que lo ejerce. Garín resume el debate sobre la legitimidad de resistir al tirano y vuelve a él al explicar el temor de las monarquías.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:54:08–00:54:23 · segmentos 403 a 405",
        "segmentRange": [
          403,
          406
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El intercambio distingue el poder de un rey del modo en que lo ejerce. Garín resume el debate sobre la legitimidad de resistir al tirano y vuelve a él al explicar el temor de las monarquías.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-moneda",
    "title": "Alterar la moneda puede trasladar un coste a los ciudadanos",
    "statement": "Garín lee en Mariana una crítica al soberano que rebaja el contenido metálico de la moneda. Al final vuelve sobre la relación entre esa decisión, el poder de compra y los precios.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:31:33–00:32:13 · segmentos 236 a 241",
      "exactQuote": false
    },
    "inquiry": "¿Qué otras causas del cambio de precios contempla el tratado de Mariana?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:31:33–00:32:13 · segmentos 236 a 241",
        "segmentRange": [
          236,
          242
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín lee en Mariana una crítica al soberano que rebaja el contenido metálico de la moneda. Al final vuelve sobre la relación entre esa decisión, el poder de compra y los precios.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:52:35–00:53:28 · segmentos 391 a 398",
        "segmentRange": [
          391,
          399
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín lee en Mariana una crítica al soberano que rebaja el contenido metálico de la moneda. Al final vuelve sobre la relación entre esa decisión, el poder de compra y los precios.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-autor",
    "title": "Una atribución póstuma exige reconstruir la transmisión del texto",
    "statement": "Garín duda de la autoría del escrito contra la Compañía por su estilo, el lugar de publicación y la falta de un original que haya podido consultar. Esas dudas dejan abierta la atribución.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:31:49–00:33:11 · segmentos 238 a 248",
      "exactQuote": false
    },
    "inquiry": "¿Qué manuscritos, ediciones tempranas y testimonios permitirían contrastarla?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:31:49–00:33:11 · segmentos 238 a 248",
        "segmentRange": [
          238,
          249
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín duda de la autoría del escrito contra la Compañía por su estilo, el lugar de publicación y la falta de un original que haya podido consultar. Esas dudas dejan abierta la atribución.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:33:28–00:33:45 · segmentos 250 a 252",
        "segmentRange": [
          250,
          253
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín duda de la autoría del escrito contra la Compañía por su estilo, el lugar de publicación y la falta de un original que haya podido consultar. Esas dudas dejan abierta la atribución.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-acusacion",
    "title": "Citar una doctrina no prueba que inspirara un crimen",
    "statement": "La acusación contra Mariana por la muerte de Enrique IV sirve a Garín para distinguir la difusión de un tratado de una lectura efectiva por parte del autor del atentado.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:33:11–00:33:28 · segmentos 248 a 250",
      "exactQuote": false
    },
    "inquiry": "¿Qué documento acredita que el agresor conociese el texto?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:33:11–00:33:28 · segmentos 248 a 250",
        "segmentRange": [
          248,
          251
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La acusación contra Mariana por la muerte de Enrique IV sirve a Garín para distinguir la difusión de un tratado de una lectura efectiva por parte del autor del atentado.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-rival",
    "title": "La competencia entre colegios puede debilitar la solidaridad entre órdenes",
    "statement": "Garín atribuye el escaso apoyo a los jesuitas durante las expulsiones al terreno que habían ganado frente a otras órdenes. Más tarde menciona las medidas contra esas mismas comunidades.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:34:41–00:35:27 · segmentos 259 a 265",
      "exactQuote": false
    },
    "inquiry": "¿Qué respuestas de los demás religiosos se conservan en cada territorio?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:34:41–00:35:27 · segmentos 259 a 265",
        "segmentRange": [
          259,
          266
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín atribuye el escaso apoyo a los jesuitas durante las expulsiones al terreno que habían ganado frente a otras órdenes. Más tarde menciona las medidas contra esas mismas comunidades.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:47:57–00:48:11 · segmentos 356 a 358",
        "segmentRange": [
          356,
          359
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín atribuye el escaso apoyo a los jesuitas durante las expulsiones al terreno que habían ganado frente a otras órdenes. Más tarde menciona las medidas contra esas mismas comunidades.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-legitima",
    "title": "La autoridad del monarca cuando también es cabeza de una Iglesia",
    "statement": "Garín utiliza la monarquía inglesa para preguntar quién puede limitar al rey si este encarna también la autoridad religiosa. Conecta ese problema con la búsqueda de legitimación en la ley natural.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:35:27–00:37:35 · segmentos 265 a 279",
      "exactQuote": false
    },
    "inquiry": "¿Hasta dónde son comparables la reforma inglesa y el absolutismo ilustrado?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:35:27–00:37:35 · segmentos 265 a 279",
        "segmentRange": [
          265,
          280
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín utiliza la monarquía inglesa para preguntar quién puede limitar al rey si este encarna también la autoridad religiosa. Conecta ese problema con la búsqueda de legitimación en la ley natural.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-enciclo",
    "title": "El poder de decidir qué saber merece circular",
    "statement": "Garín lee la Enciclopedia como una selección de lo que sus editores consideraban valioso. Atribuye a los jesuitas la disposición a buscar conocimiento fuera de esa selección.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:38:05–00:38:59 · segmentos 283 a 290",
      "exactQuote": false
    },
    "inquiry": "¿Qué criterios declararon los editores y qué asuntos se quedaron fuera?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:38:05–00:38:59 · segmentos 283 a 290",
        "segmentRange": [
          283,
          291
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín lee la Enciclopedia como una selección de lo que sus editores consideraban valioso. Atribuye a los jesuitas la disposición a buscar conocimiento fuera de esa selección.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-voto",
    "title": "Un vínculo con Roma despierta recelo en las cortes",
    "statement": "El cuarto voto de los profesos atañe a las misiones que les encomiende el papa. Garín explica que algunos soberanos vieron un conflicto de lealtades en quienes educaban a sus súbditos.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:39:07–00:40:19 · segmentos 291 a 300",
      "exactQuote": false
    },
    "inquiry": "¿Cómo distinguían los documentos de la orden el envío a una misión de la obediencia política general?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:39:07–00:40:19 · segmentos 291 a 300",
        "segmentRange": [
          291,
          301
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El cuarto voto de los profesos atañe a las misiones que les encomiende el papa. Garín explica que algunos soberanos vieron un conflicto de lealtades en quienes educaban a sus súbditos.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:43:34–00:44:10 · segmentos 324 a 328",
        "segmentRange": [
          324,
          329
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El cuarto voto de los profesos atañe a las misiones que les encomiende el papa. Garín explica que algunos soberanos vieron un conflicto de lealtades en quienes educaban a sus súbditos.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Constituciones de la Compañía · El cuarto voto y las misiones",
        "url": "https://documenta.jesuits.global/docs/C/5/"
      }
    ]
  },
  {
    "id": "idea-f107-reduccion",
    "title": "Trabajo, música y evangelización en los pueblos guaraníes",
    "statement": "Garín describe una organización agrícola y ganadera que repartía beneficios y enseñaba música. Recurre a La misión para ilustrarla. La película dramatiza decisiones que requieren fuentes propias.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:40:19–00:41:48 · segmentos 300 a 311",
      "exactQuote": false
    },
    "inquiry": "¿Cómo describían los pobladores guaraníes su participación en la organización local?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:40:19–00:41:48 · segmentos 300 a 311",
        "segmentRange": [
          300,
          312
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín describe una organización agrícola y ganadera que repartía beneficios y enseñaba música. Recurre a La misión para ilustrarla. La película dramatiza decisiones que requieren fuentes propias.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Festival de Cannes · La misión, de Roland Joffé",
        "url": "https://www.festival-cannes.com/f/the-mission/"
      }
    ]
  },
  {
    "id": "idea-f107-frontera",
    "title": "Un acuerdo entre coronas obliga a trasladar pueblos",
    "statement": "Al pasar varias misiones a territorio portugués, los residentes se enfrentaban al traslado o al riesgo de incursiones de esclavistas. Garín identifica en ese dilema la raíz de la resistencia.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:41:48–00:42:44 · segmentos 311 a 318",
      "exactQuote": false
    },
    "inquiry": "¿Qué derechos de los habitantes reconoció el tratado y cómo pudieron ejercerlos?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:41:48–00:42:44 · segmentos 311 a 318",
        "segmentRange": [
          311,
          319
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Al pasar varias misiones a territorio portugués, los residentes se enfrentaban al traslado o al riesgo de incursiones de esclavistas. Garín identifica en ese dilema la raíz de la resistencia.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Archivos Estatales · Tratado de límites de Madrid",
        "url": "https://pares.mcu.es/ParesBusquedas20/catalogo/description/6081178/imprimir"
      }
    ]
  },
  {
    "id": "idea-f107-resiste",
    "title": "La oposición guaraní altera la relación entre misioneros y monarquía",
    "statement": "Garín distingue las instrucciones de desmontar las misiones de la decisión de algunos religiosos de apoyar a los guaraníes. Interpreta el conflicto como antecedente de la expulsión portuguesa.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:42:52–00:43:53 · segmentos 319 a 326",
      "exactQuote": false
    },
    "inquiry": "¿Qué peso tuvo la guerra en la decisión de expulsar a la orden en Portugal?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:42:52–00:43:53 · segmentos 319 a 326",
        "segmentRange": [
          319,
          327
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín distingue las instrucciones de desmontar las misiones de la decisión de algunos religiosos de apoyar a los guaraníes. Interpreta el conflicto como antecedente de la expulsión portuguesa.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Arquivo Distrital de Évora · Ley de expulsión de 1759",
        "url": "https://adevr.dglab.gov.pt/2025/09/05/documento-do-mes-de-setembro-de-2025/"
      }
    ]
  },
  {
    "id": "idea-f107-expulsion",
    "title": "Expulsión nacional y supresión pontificia tienen alcances distintos",
    "statement": "Portugal y España apartaron a los jesuitas de sus dominios. La supresión de 1773 alcanzaba a la orden entera. Después de la restauración de 1814 hubo nuevas medidas en países concretos.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:43:34–00:44:52 · segmentos 324 a 333",
      "exactQuote": false
    },
    "inquiry": "¿Qué autoridades podían readmitir a los religiosos y cuáles podían restaurar la orden?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:43:34–00:44:52 · segmentos 324 a 333",
        "segmentRange": [
          324,
          334
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Portugal y España apartaron a los jesuitas de sus dominios. La supresión de 1773 alcanzaba a la orden entera. Después de la restauración de 1814 hubo nuevas medidas en países concretos.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:45:32–00:45:57 · segmentos 338 a 341",
        "segmentRange": [
          338,
          342
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Portugal y España apartaron a los jesuitas de sus dominios. La supresión de 1773 alcanzaba a la orden entera. Después de la restauración de 1814 hubo nuevas medidas en países concretos.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Anuario de la Compañía de Jesús · Supresión y restauración",
        "url": "https://www.jesuits.global/sj_files/2020/05/annuario2014_sp.pdf#page=31"
      }
    ]
  },
  {
    "id": "idea-f107-continuidad",
    "title": "Conservar profesores cuando desaparece su organización",
    "statement": "Garín atribuye a Catalina II un cálculo educativo al acoger jesuitas en Rusia. El caso muestra por qué la aplicación de la supresión debe estudiarse en cada territorio.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:45:01–00:45:48 · segmentos 334 a 340",
      "exactQuote": false
    },
    "inquiry": "¿Qué instituciones funcionaron en Rusia antes del restablecimiento universal?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:45:01–00:45:48 · segmentos 334 a 340",
        "segmentRange": [
          334,
          341
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín atribuye a Catalina II un cálculo educativo al acoger jesuitas en Rusia. El caso muestra por qué la aplicación de la supresión debe estudiarse en cada territorio.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Anuario de la Compañía · Restauración universal de 1814",
        "url": "https://www.jesuits.global/sj_files/2020/05/annuario2014_sp.pdf#page=67"
      }
    ]
  },
  {
    "id": "idea-f107-bienes",
    "title": "El edificio de una escuela no sustituye a sus profesores",
    "statement": "Los gobiernos que se quedaron con los colegios también apartaron a quienes sabían hacerlos funcionar. Garín extiende el argumento a los hospitales y a la posterior llamada a religiosos para atenderlos.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:46:22–00:47:49 · segmentos 344 a 355",
      "exactQuote": false
    },
    "inquiry": "¿Qué inventarios y datos de personal permiten comprobar cuántos centros reabrieron?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:46:22–00:47:49 · segmentos 344 a 355",
        "segmentRange": [
          344,
          356
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los gobiernos que se quedaron con los colegios también apartaron a quienes sabían hacerlos funcionar. Garín extiende el argumento a los hospitales y a la posterior llamada a religiosos para atenderlos.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:48:04–00:49:08 · segmentos 357 a 365",
        "segmentRange": [
          357,
          366
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los gobiernos que se quedaron con los colegios también apartaron a quienes sabían hacerlos funcionar. Garín extiende el argumento a los hospitales y a la posterior llamada a religiosos para atenderlos.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Archivos Estatales · Pragmática de Carlos III",
        "url": "https://pares.cultura.gob.es/ParesBusquedas20/catalogo/autoridad/118376"
      }
    ]
  },
  {
    "id": "idea-f107-docencia",
    "title": "El recuerdo de un buen maestro y los límites de la comparación escolar",
    "statement": "Al defender la enseñanza jesuita, Garín recuerda a don Julián, su maestro en la escuela pública. El recuerdo identifica una influencia personal. Para comparar redes harían falta datos de ambas.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:49:15–00:50:27 · segmentos 366 a 375",
      "exactQuote": false
    },
    "inquiry": "¿Cómo medir el efecto del profesorado al margen de la selección del alumnado?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:49:15–00:50:27 · segmentos 366 a 375",
        "segmentRange": [
          366,
          376
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Al defender la enseñanza jesuita, Garín recuerda a don Julián, su maestro en la escuela pública. El recuerdo identifica una influencia personal. Para comparar redes harían falta datos de ambas.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-liberacion",
    "title": "La teología de la liberación como ejemplo de diversidad interna",
    "statement": "El ponente recurre a Ellacuría y Sobrino al explicar el margen de exploración teológica entre jesuitas. El asesinato de Ellacuría se documenta por separado del juicio sobre sus ideas.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:16:46–00:17:26 · segmentos 125 a 130",
      "exactQuote": false
    },
    "inquiry": "¿En qué puntos coincidieron los dos autores y en cuáles recibieron objeciones eclesiásticas?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:16:46–00:17:26 · segmentos 125 a 130",
        "segmentRange": [
          125,
          131
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El ponente recurre a Ellacuría y Sobrino al explicar el margen de exploración teológica entre jesuitas. El asesinato de Ellacuría se documenta por separado del juicio sobre sus ideas.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:50:27–00:50:50 · segmentos 375 a 378",
        "segmentRange": [
          375,
          379
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El ponente recurre a Ellacuría y Sobrino al explicar el margen de exploración teológica entre jesuitas. El asesinato de Ellacuría se documenta por separado del juicio sobre sus ideas.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Universidad Centroamericana · Asesinatos en el campus de El Salvador",
        "url": "https://noticias.uca.edu.sv/articulos/dias-de-dolor-y-compromiso"
      }
    ]
  },
  {
    "id": "idea-f107-pregunta",
    "title": "Francisco usa una pregunta para devolver la reflexión al interlocutor",
    "statement": "Garín une la respuesta de Francisco en un vuelo con la petición de que recen por él. La transcripción de la Santa Sede incluye matices sobre la búsqueda de Dios que la paráfrasis abrevia.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:50:50–00:52:27 · segmentos 378 a 390",
      "exactQuote": false
    },
    "inquiry": "¿Qué cambia al recuperar la pregunta original y la respuesta completa?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:50:50–00:52:27 · segmentos 378 a 390",
        "segmentRange": [
          378,
          391
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín une la respuesta de Francisco en un vuelo con la petición de que recen por él. La transcripción de la Santa Sede incluye matices sobre la búsqueda de Dios que la paráfrasis abrevia.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ],
    "documentaryReferences": [
      {
        "label": "Santa Sede · Rueda de prensa a la vuelta de Río de Janeiro",
        "url": "https://press.vatican.va/content/francesco/it/speeches/2013/july/documents/papa-francesco_20130728_gmg-conferenza-stampa.html"
      }
    ]
  },
  {
    "id": "idea-f107-debate",
    "title": "Reflexionar, discutir y actuar como hábito de aprendizaje",
    "statement": "La discusión sobre la moneda le sirve a Garín para proponer una secuencia. Formular una idea, someterla a discusión y modificar la conducta según lo que se concluya.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:52:27–00:54:00 · segmentos 390 a 402",
      "exactQuote": false
    },
    "inquiry": "¿Qué hechos harían revisar la interpretación inicial y cómo se comprobaría el resultado?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:52:27–00:54:00 · segmentos 390 a 402",
        "segmentRange": [
          390,
          403
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La discusión sobre la moneda le sirve a Garín para proponer una secuencia. Formular una idea, someterla a discusión y modificar la conducta según lo que se concluya.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "idea-f107-enfoque",
    "title": "Fundación, expulsión y leyendas sobre la orden",
    "statement": "Una oyente pide entender por qué expulsaron a los jesuitas y qué consecuencias tuvo. Garín distingue las biografías del fundador y los relatos sobre la expulsión de las teorías de conspiración.",
    "kind": "tesis",
    "domain": "Historia",
    "status": "sin_contrastar",
    "origin": "extraccion_textual",
    "source": {
      "sourceId": "F107",
      "title": "Breve historia de los jesuitas",
      "author": "Alberto Garín y el presentador de Pedazos de historia",
      "location": "00:00:52–00:01:08 · segmentos 5 a 7",
      "exactQuote": false
    },
    "inquiry": "¿Qué documentos y testimonios permiten reconstruir las decisiones que afectaron a las misiones?",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:00:52–00:01:08 · segmentos 5 a 7",
        "segmentRange": [
          5,
          8
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una oyente pide entender por qué expulsaron a los jesuitas y qué consecuencias tuvo. Garín distingue las biografías del fundador y los relatos sobre la expulsión de las teorías de conspiración.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:01:33–00:02:26 · segmentos 10 a 17",
        "segmentRange": [
          10,
          18
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Una oyente pide entender por qué expulsaron a los jesuitas y qué consecuencias tuvo. Garín distingue las biografías del fundador y los relatos sobre la expulsión de las teorías de conspiración.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  }
];
const edges = [
  {
    "id": "r-f107-enfoque-reforma",
    "from": "idea-f107-enfoque",
    "to": "idea-f107-reforma",
    "kind": "relaciona",
    "note": "La pregunta por el origen de la orden lleva al marco de reformas en que nació Ignacio.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:00:52–00:01:08 · segmentos 5 a 7",
        "segmentRange": [
          5,
          8
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La pregunta por el origen de la orden lleva al marco de reformas en que nació Ignacio.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:02:49–00:03:31 · segmentos 20 a 25",
        "segmentRange": [
          20,
          26
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La pregunta por el origen de la orden lleva al marco de reformas en que nació Ignacio.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-enfoque-expulsion",
    "from": "idea-f107-enfoque",
    "to": "idea-f107-expulsion",
    "kind": "relaciona",
    "note": "El relato de la expulsión reúne actos de distintas autoridades.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:00:52–00:01:08 · segmentos 5 a 7",
        "segmentRange": [
          5,
          8
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El relato de la expulsión reúne actos de distintas autoridades.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:43:34–00:44:52 · segmentos 324 a 333",
        "segmentRange": [
          324,
          334
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El relato de la expulsión reúne actos de distintas autoridades.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-corte-patrono",
    "from": "idea-f107-corte",
    "to": "idea-f107-patrono",
    "kind": "relaciona",
    "note": "La formación en la corte depende del lugar político de la persona que recibe al joven.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:03:38–00:05:02 · segmentos 26 a 36",
        "segmentRange": [
          26,
          37
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La formación en la corte depende del lugar político de la persona que recibe al joven.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:05:02–00:05:42 · segmentos 36 a 41",
        "segmentRange": [
          36,
          42
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La formación en la corte depende del lugar político de la persona que recibe al joven.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-patrono-pam",
    "from": "idea-f107-patrono",
    "to": "idea-f107-pam",
    "kind": "relaciona",
    "note": "El nuevo servicio explica la presencia de Ignacio en la defensa de Pamplona.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:05:02–00:05:42 · segmentos 36 a 41",
        "segmentRange": [
          36,
          42
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El nuevo servicio explica la presencia de Ignacio en la defensa de Pamplona.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:05:33–00:06:52 · segmentos 40 a 50",
        "segmentRange": [
          40,
          51
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El nuevo servicio explica la presencia de Ignacio en la defensa de Pamplona.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-pam-lectura",
    "from": "idea-f107-pam",
    "to": "idea-f107-lectura",
    "kind": "relaciona",
    "note": "La herida abre el tiempo de convalecencia en el que cambian las lecturas.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:05:33–00:06:52 · segmentos 40 a 50",
        "segmentRange": [
          40,
          51
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La herida abre el tiempo de convalecencia en el que cambian las lecturas.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:07:01–00:07:56 · segmentos 51 a 58",
        "segmentRange": [
          51,
          59
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La herida abre el tiempo de convalecencia en el que cambian las lecturas.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-lectura-personal",
    "from": "idea-f107-lectura",
    "to": "idea-f107-personal",
    "kind": "relaciona",
    "note": "La búsqueda de modelos de santidad se concreta en una práctica personal de piedad.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:07:01–00:07:56 · segmentos 51 a 58",
        "segmentRange": [
          51,
          59
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La búsqueda de modelos de santidad se concreta en una práctica personal de piedad.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:08:22–00:09:29 · segmentos 61 a 69",
        "segmentRange": [
          61,
          70
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La búsqueda de modelos de santidad se concreta en una práctica personal de piedad.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-reforma-sospecha",
    "from": "idea-f107-reforma",
    "to": "idea-f107-sospecha",
    "kind": "relaciona",
    "note": "La controversia religiosa cambia la recepción de una práctica de lectura anterior.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:02:49–00:03:31 · segmentos 20 a 25",
        "segmentRange": [
          20,
          26
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La controversia religiosa cambia la recepción de una práctica de lectura anterior.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:09:39–00:10:43 · segmentos 70 a 78",
        "segmentRange": [
          70,
          79
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La controversia religiosa cambia la recepción de una práctica de lectura anterior.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-personal-sospecha",
    "from": "idea-f107-personal",
    "to": "idea-f107-sospecha",
    "kind": "relaciona",
    "note": "La devoción íntima suscita preguntas sobre la obediencia a una autoridad externa.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:08:22–00:09:29 · segmentos 61 a 69",
        "segmentRange": [
          61,
          70
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La devoción íntima suscita preguntas sobre la obediencia a una autoridad externa.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:09:39–00:10:43 · segmentos 70 a 78",
        "segmentRange": [
          70,
          79
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La devoción íntima suscita preguntas sobre la obediencia a una autoridad externa.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-sospecha-estudio",
    "from": "idea-f107-sospecha",
    "to": "idea-f107-estudio",
    "kind": "relaciona",
    "note": "El propósito de formarse convive con el examen de las prácticas de Ignacio.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:09:39–00:10:43 · segmentos 70 a 78",
        "segmentRange": [
          70,
          79
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El propósito de formarse convive con el examen de las prácticas de Ignacio.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:11:07–00:12:19 · segmentos 81 a 90",
        "segmentRange": [
          81,
          91
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El propósito de formarse convive con el examen de las prácticas de Ignacio.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-estudio-companeros",
    "from": "idea-f107-estudio",
    "to": "idea-f107-companeros",
    "kind": "relaciona",
    "note": "El estudio lleva a París y facilita el encuentro con los futuros compañeros.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:11:07–00:12:19 · segmentos 81 a 90",
        "segmentRange": [
          81,
          91
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El estudio lleva a París y facilita el encuentro con los futuros compañeros.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:13:07–00:14:13 · segmentos 96 a 105",
        "segmentRange": [
          96,
          106
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El estudio lleva a París y facilita el encuentro con los futuros compañeros.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-companeros-ejercicios",
    "from": "idea-f107-companeros",
    "to": "idea-f107-ejercicios",
    "kind": "relaciona",
    "note": "Los estudiantes comparten algo más que las aulas al poner en práctica los ejercicios.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:13:07–00:14:13 · segmentos 96 a 105",
        "segmentRange": [
          96,
          106
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los estudiantes comparten algo más que las aulas al poner en práctica los ejercicios.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:14:28–00:15:45 · segmentos 107 a 117",
        "segmentRange": [
          107,
          118
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los estudiantes comparten algo más que las aulas al poner en práctica los ejercicios.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-ejercicios-autoridad",
    "from": "idea-f107-ejercicios",
    "to": "idea-f107-autoridad",
    "kind": "relaciona",
    "note": "Las conclusiones personales de la lectura se confrontan con el criterio de la Iglesia.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:14:28–00:15:45 · segmentos 107 a 117",
        "segmentRange": [
          107,
          118
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las conclusiones personales de la lectura se confrontan con el criterio de la Iglesia.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:15:23–00:15:45 · segmentos 114 a 117",
        "segmentRange": [
          114,
          118
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las conclusiones personales de la lectura se confrontan con el criterio de la Iglesia.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-ejercicios-obras",
    "from": "idea-f107-ejercicios",
    "to": "idea-f107-obras",
    "kind": "relaciona",
    "note": "El aprendizaje se evalúa por sus consecuencias prácticas.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:14:28–00:15:45 · segmentos 107 a 117",
        "segmentRange": [
          107,
          118
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El aprendizaje se evalúa por sus consecuencias prácticas.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:17:56–00:19:17 · segmentos 134 a 144",
        "segmentRange": [
          134,
          145
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El aprendizaje se evalúa por sus consecuencias prácticas.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-companeros-roma",
    "from": "idea-f107-companeros",
    "to": "idea-f107-roma",
    "kind": "relaciona",
    "note": "Al frustrarse el viaje previsto por los compañeros, el proyecto se transforma en Roma.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:13:07–00:14:13 · segmentos 96 a 105",
        "segmentRange": [
          96,
          106
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Al frustrarse el viaje previsto por los compañeros, el proyecto se transforma en Roma.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:19:26–00:20:45 · segmentos 145 a 155",
        "segmentRange": [
          145,
          156
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Al frustrarse el viaje previsto por los compañeros, el proyecto se transforma en Roma.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-obras-roma",
    "from": "idea-f107-obras",
    "to": "idea-f107-roma",
    "kind": "relaciona",
    "note": "Las intervenciones asistenciales permiten ver la dimensión práctica del primer grupo romano.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:17:56–00:19:17 · segmentos 134 a 144",
        "segmentRange": [
          134,
          145
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las intervenciones asistenciales permiten ver la dimensión práctica del primer grupo romano.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:19:26–00:20:45 · segmentos 145 a 155",
        "segmentRange": [
          145,
          156
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las intervenciones asistenciales permiten ver la dimensión práctica del primer grupo romano.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-roma-persuasion",
    "from": "idea-f107-roma",
    "to": "idea-f107-persuasion",
    "kind": "relaciona",
    "note": "La dispersión de los compañeros lleva los ejercicios a las misiones.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:19:26–00:20:45 · segmentos 145 a 155",
        "segmentRange": [
          145,
          156
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La dispersión de los compañeros lleva los ejercicios a las misiones.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:21:57–00:22:56 · segmentos 164 a 172",
        "segmentRange": [
          164,
          173
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La dispersión de los compañeros lleva los ejercicios a las misiones.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-persuasion-lider",
    "from": "idea-f107-persuasion",
    "to": "idea-f107-lider",
    "kind": "relaciona",
    "note": "Buscar interlocutores influyentes multiplica el efecto que se espera de una conversación personal.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:21:57–00:22:56 · segmentos 164 a 172",
        "segmentRange": [
          164,
          173
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Buscar interlocutores influyentes multiplica el efecto que se espera de una conversación personal.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:22:56–00:23:52 · segmentos 172 a 179",
        "segmentRange": [
          172,
          180
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Buscar interlocutores influyentes multiplica el efecto que se espera de una conversación personal.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-lider-aula",
    "from": "idea-f107-lider",
    "to": "idea-f107-aula",
    "kind": "relaciona",
    "note": "La educación temprana permite acompañar a quienes podrían ocupar posiciones de influencia.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:22:56–00:23:52 · segmentos 172 a 179",
        "segmentRange": [
          172,
          180
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La educación temprana permite acompañar a quienes podrían ocupar posiciones de influencia.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:21:26–00:21:57 · segmentos 160 a 164",
        "segmentRange": [
          160,
          165
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La educación temprana permite acompañar a quienes podrían ocupar posiciones de influencia.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-aula-trento",
    "from": "idea-f107-aula",
    "to": "idea-f107-trento",
    "kind": "relaciona",
    "note": "La red escolar facilita enseñar las conclusiones de una reforma.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:21:26–00:21:57 · segmentos 160 a 164",
        "segmentRange": [
          160,
          165
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La red escolar facilita enseñar las conclusiones de una reforma.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:18:20–00:19:17 · segmentos 137 a 144",
        "segmentRange": [
          137,
          145
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La red escolar facilita enseñar las conclusiones de una reforma.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-trento-violencia",
    "from": "idea-f107-trento",
    "to": "idea-f107-violencia",
    "kind": "relaciona",
    "note": "Garín distingue las escuelas y las medidas coercitivas como vías para recuperar influencia confesional.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:18:20–00:19:17 · segmentos 137 a 144",
        "segmentRange": [
          137,
          145
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín distingue las escuelas y las medidas coercitivas como vías para recuperar influencia confesional.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:24:52–00:26:31 · segmentos 187 a 199",
        "segmentRange": [
          187,
          200
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín distingue las escuelas y las medidas coercitivas como vías para recuperar influencia confesional.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-violencia-causa",
    "from": "idea-f107-violencia",
    "to": "idea-f107-causa",
    "kind": "relaciona",
    "note": "El contraste entre territorios desemboca en una hipótesis sobre el origen de la hostilidad.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:24:52–00:26:31 · segmentos 187 a 199",
        "segmentRange": [
          187,
          200
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El contraste entre territorios desemboca en una hipótesis sobre el origen de la hostilidad.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:25:42–00:27:04 · segmentos 193 a 203",
        "segmentRange": [
          193,
          204
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El contraste entre territorios desemboca en una hipótesis sobre el origen de la hostilidad.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-escuela-pacto",
    "from": "idea-f107-escuela",
    "to": "idea-f107-pacto",
    "kind": "relaciona",
    "note": "El debate sobre la convivencia sirve para comparar dos tradiciones de filosofía política.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:27:04–00:28:02 · segmentos 203 a 210",
        "segmentRange": [
          203,
          211
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El debate sobre la convivencia sirve para comparar dos tradiciones de filosofía política.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:28:09–00:29:40 · segmentos 211 a 222",
        "segmentRange": [
          211,
          223
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El debate sobre la convivencia sirve para comparar dos tradiciones de filosofía política.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-pacto-sociable",
    "from": "idea-f107-pacto",
    "to": "idea-f107-sociable",
    "kind": "relaciona",
    "note": "El lugar de la sociabilidad separa las interpretaciones del punto de partida del poder.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:28:09–00:29:40 · segmentos 211 a 222",
        "segmentRange": [
          211,
          223
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El lugar de la sociabilidad separa las interpretaciones del punto de partida del poder.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:29:40–00:31:01 · segmentos 222 a 232",
        "segmentRange": [
          222,
          233
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El lugar de la sociabilidad separa las interpretaciones del punto de partida del poder.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-sociable-ley",
    "from": "idea-f107-sociable",
    "to": "idea-f107-ley",
    "kind": "relaciona",
    "note": "La convivencia plantea la cuestión del fundamento de las obligaciones.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:29:40–00:31:01 · segmentos 222 a 232",
        "segmentRange": [
          222,
          233
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La convivencia plantea la cuestión del fundamento de las obligaciones.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:29:48–00:30:21 · segmentos 223 a 227",
        "segmentRange": [
          223,
          228
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La convivencia plantea la cuestión del fundamento de las obligaciones.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-ley-limite",
    "from": "idea-f107-ley",
    "to": "idea-f107-limite",
    "kind": "relaciona",
    "note": "La existencia de una norma superior permite discutir el ejercicio del poder.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:29:48–00:30:21 · segmentos 223 a 227",
        "segmentRange": [
          223,
          228
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La existencia de una norma superior permite discutir el ejercicio del poder.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:31:08–00:31:49 · segmentos 233 a 238",
        "segmentRange": [
          233,
          239
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La existencia de una norma superior permite discutir el ejercicio del poder.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-limite-moneda",
    "from": "idea-f107-limite",
    "to": "idea-f107-moneda",
    "kind": "relaciona",
    "note": "La alteración del valor de la moneda ejemplifica un posible abuso de poder.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:31:08–00:31:49 · segmentos 233 a 238",
        "segmentRange": [
          233,
          239
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La alteración del valor de la moneda ejemplifica un posible abuso de poder.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:31:33–00:32:13 · segmentos 236 a 241",
        "segmentRange": [
          236,
          242
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La alteración del valor de la moneda ejemplifica un posible abuso de poder.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-moneda-autor",
    "from": "idea-f107-moneda",
    "to": "idea-f107-autor",
    "kind": "relaciona",
    "note": "Garín distingue el tratado monetario de Mariana del escrito cuya atribución cuestiona.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:31:33–00:32:13 · segmentos 236 a 241",
        "segmentRange": [
          236,
          242
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín distingue el tratado monetario de Mariana del escrito cuya atribución cuestiona.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:31:49–00:33:11 · segmentos 238 a 248",
        "segmentRange": [
          238,
          249
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Garín distingue el tratado monetario de Mariana del escrito cuya atribución cuestiona.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-autor-acusacion",
    "from": "idea-f107-autor",
    "to": "idea-f107-acusacion",
    "kind": "relaciona",
    "note": "La pregunta sobre quién escribió un texto se distingue de la pregunta sobre quién lo leyó.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:31:49–00:33:11 · segmentos 238 a 248",
        "segmentRange": [
          238,
          249
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La pregunta sobre quién escribió un texto se distingue de la pregunta sobre quién lo leyó.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:33:11–00:33:28 · segmentos 248 a 250",
        "segmentRange": [
          248,
          251
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La pregunta sobre quién escribió un texto se distingue de la pregunta sobre quién lo leyó.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-aula-rival",
    "from": "idea-f107-aula",
    "to": "idea-f107-rival",
    "kind": "relaciona",
    "note": "El crecimiento de los colegios implica competencia con otras redes de enseñanza.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:21:26–00:21:57 · segmentos 160 a 164",
        "segmentRange": [
          160,
          165
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El crecimiento de los colegios implica competencia con otras redes de enseñanza.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:34:41–00:35:27 · segmentos 259 a 265",
        "segmentRange": [
          259,
          266
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El crecimiento de los colegios implica competencia con otras redes de enseñanza.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-rival-expulsion",
    "from": "idea-f107-rival",
    "to": "idea-f107-expulsion",
    "kind": "relaciona",
    "note": "El historiador ofrece la rivalidad educativa como explicación de la escasa defensa de la orden.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:34:41–00:35:27 · segmentos 259 a 265",
        "segmentRange": [
          259,
          266
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El historiador ofrece la rivalidad educativa como explicación de la escasa defensa de la orden.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:43:34–00:44:52 · segmentos 324 a 333",
        "segmentRange": [
          324,
          334
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El historiador ofrece la rivalidad educativa como explicación de la escasa defensa de la orden.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-legitima-ley",
    "from": "idea-f107-legitima",
    "to": "idea-f107-ley",
    "kind": "relaciona",
    "note": "La fuente del poder es el punto de encuentro de las dos lecturas del derecho natural.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:35:27–00:37:35 · segmentos 265 a 279",
        "segmentRange": [
          265,
          280
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La fuente del poder es el punto de encuentro de las dos lecturas del derecho natural.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:29:48–00:30:21 · segmentos 223 a 227",
        "segmentRange": [
          223,
          228
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La fuente del poder es el punto de encuentro de las dos lecturas del derecho natural.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-legitima-voto",
    "from": "idea-f107-legitima",
    "to": "idea-f107-voto",
    "kind": "relaciona",
    "note": "La tensión política aparece al entrar en juego una autoridad exterior a la monarquía.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:35:27–00:37:35 · segmentos 265 a 279",
        "segmentRange": [
          265,
          280
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La tensión política aparece al entrar en juego una autoridad exterior a la monarquía.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:39:07–00:40:19 · segmentos 291 a 300",
        "segmentRange": [
          291,
          301
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La tensión política aparece al entrar en juego una autoridad exterior a la monarquía.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-enciclo-autoridad",
    "from": "idea-f107-enciclo",
    "to": "idea-f107-autoridad",
    "kind": "relaciona",
    "note": "Ambos ejemplos preguntan quién establece los límites de lo que puede discutirse.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:38:05–00:38:59 · segmentos 283 a 290",
        "segmentRange": [
          283,
          291
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ambos ejemplos preguntan quién establece los límites de lo que puede discutirse.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:15:23–00:15:45 · segmentos 114 a 117",
        "segmentRange": [
          114,
          118
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Ambos ejemplos preguntan quién establece los límites de lo que puede discutirse.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-voto-expulsion",
    "from": "idea-f107-voto",
    "to": "idea-f107-expulsion",
    "kind": "relaciona",
    "note": "El temor a una lealtad dividida entra en la explicación de las expulsiones.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:39:07–00:40:19 · segmentos 291 a 300",
        "segmentRange": [
          291,
          301
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El temor a una lealtad dividida entra en la explicación de las expulsiones.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:43:34–00:44:52 · segmentos 324 a 333",
        "segmentRange": [
          324,
          334
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El temor a una lealtad dividida entra en la explicación de las expulsiones.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-reduccion-frontera",
    "from": "idea-f107-reduccion",
    "to": "idea-f107-frontera",
    "kind": "relaciona",
    "note": "Los pueblos y sus medios de vida quedan sometidos al nuevo trazado de la frontera.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:40:19–00:41:48 · segmentos 300 a 311",
        "segmentRange": [
          300,
          312
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los pueblos y sus medios de vida quedan sometidos al nuevo trazado de la frontera.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:41:48–00:42:44 · segmentos 311 a 318",
        "segmentRange": [
          311,
          319
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los pueblos y sus medios de vida quedan sometidos al nuevo trazado de la frontera.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-frontera-resiste",
    "from": "idea-f107-frontera",
    "to": "idea-f107-resiste",
    "kind": "relaciona",
    "note": "El traslado exigido por las coronas desencadena la oposición de los residentes.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:41:48–00:42:44 · segmentos 311 a 318",
        "segmentRange": [
          311,
          319
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El traslado exigido por las coronas desencadena la oposición de los residentes.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:42:52–00:43:53 · segmentos 319 a 326",
        "segmentRange": [
          319,
          327
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El traslado exigido por las coronas desencadena la oposición de los residentes.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-resiste-expulsion",
    "from": "idea-f107-resiste",
    "to": "idea-f107-expulsion",
    "kind": "relaciona",
    "note": "La guerra figura entre los antecedentes que Garín relaciona con la decisión portuguesa.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:42:52–00:43:53 · segmentos 319 a 326",
        "segmentRange": [
          319,
          327
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La guerra figura entre los antecedentes que Garín relaciona con la decisión portuguesa.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:43:34–00:44:52 · segmentos 324 a 333",
        "segmentRange": [
          324,
          334
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La guerra figura entre los antecedentes que Garín relaciona con la decisión portuguesa.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-expulsion-continuidad",
    "from": "idea-f107-expulsion",
    "to": "idea-f107-continuidad",
    "kind": "relaciona",
    "note": "La supervivencia en Rusia muestra el distinto alcance territorial de los decretos.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:43:34–00:44:52 · segmentos 324 a 333",
        "segmentRange": [
          324,
          334
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La supervivencia en Rusia muestra el distinto alcance territorial de los decretos.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:45:01–00:45:48 · segmentos 334 a 340",
        "segmentRange": [
          334,
          341
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La supervivencia en Rusia muestra el distinto alcance territorial de los decretos.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-expulsion-bienes",
    "from": "idea-f107-expulsion",
    "to": "idea-f107-bienes",
    "kind": "relaciona",
    "note": "Las decisiones de extrañamiento afectan a las personas y al uso de los edificios.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:43:34–00:44:52 · segmentos 324 a 333",
        "segmentRange": [
          324,
          334
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las decisiones de extrañamiento afectan a las personas y al uso de los edificios.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:46:22–00:47:49 · segmentos 344 a 355",
        "segmentRange": [
          344,
          356
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Las decisiones de extrañamiento afectan a las personas y al uso de los edificios.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-continuidad-bienes",
    "from": "idea-f107-continuidad",
    "to": "idea-f107-bienes",
    "kind": "relaciona",
    "note": "El interés por conservar a los docentes contrasta con la apropiación de inmuebles tras su salida.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:45:01–00:45:48 · segmentos 334 a 340",
        "segmentRange": [
          334,
          341
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El interés por conservar a los docentes contrasta con la apropiación de inmuebles tras su salida.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:46:22–00:47:49 · segmentos 344 a 355",
        "segmentRange": [
          344,
          356
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El interés por conservar a los docentes contrasta con la apropiación de inmuebles tras su salida.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-bienes-docencia",
    "from": "idea-f107-bienes",
    "to": "idea-f107-docencia",
    "kind": "relaciona",
    "note": "La calidad del personal vuelve al primer plano en el recuerdo del maestro.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:46:22–00:47:49 · segmentos 344 a 355",
        "segmentRange": [
          344,
          356
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La calidad del personal vuelve al primer plano en el recuerdo del maestro.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:49:15–00:50:27 · segmentos 366 a 375",
        "segmentRange": [
          366,
          376
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La calidad del personal vuelve al primer plano en el recuerdo del maestro.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-autoridad-liberacion",
    "from": "idea-f107-autoridad",
    "to": "idea-f107-liberacion",
    "kind": "relaciona",
    "note": "Dos teólogos del siglo XX ejemplifican el margen de interpretación discutido por Garín.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:15:23–00:15:45 · segmentos 114 a 117",
        "segmentRange": [
          114,
          118
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Dos teólogos del siglo XX ejemplifican el margen de interpretación discutido por Garín.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:16:46–00:17:26 · segmentos 125 a 130",
        "segmentRange": [
          125,
          131
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Dos teólogos del siglo XX ejemplifican el margen de interpretación discutido por Garín.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-liberacion-pregunta",
    "from": "idea-f107-liberacion",
    "to": "idea-f107-pregunta",
    "kind": "relaciona",
    "note": "Los ejemplos contemporáneos distinguen una propuesta teológica de una respuesta pastoral.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:16:46–00:17:26 · segmentos 125 a 130",
        "segmentRange": [
          125,
          131
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los ejemplos contemporáneos distinguen una propuesta teológica de una respuesta pastoral.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:50:50–00:52:27 · segmentos 378 a 390",
        "segmentRange": [
          378,
          391
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "Los ejemplos contemporáneos distinguen una propuesta teológica de una respuesta pastoral.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-pregunta-debate",
    "from": "idea-f107-pregunta",
    "to": "idea-f107-debate",
    "kind": "relaciona",
    "note": "La pregunta abierta invita a revisar una posición antes de actuar.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:50:50–00:52:27 · segmentos 378 a 390",
        "segmentRange": [
          378,
          391
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La pregunta abierta invita a revisar una posición antes de actuar.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:52:27–00:54:00 · segmentos 390 a 402",
        "segmentRange": [
          390,
          403
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La pregunta abierta invita a revisar una posición antes de actuar.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-debate-ejercicios",
    "from": "idea-f107-debate",
    "to": "idea-f107-ejercicios",
    "kind": "relaciona",
    "note": "La enseñanza final vuelve al método de lectura del que había partido el ponente.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:52:27–00:54:00 · segmentos 390 a 402",
        "segmentRange": [
          390,
          403
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La enseñanza final vuelve al método de lectura del que había partido el ponente.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:14:28–00:15:45 · segmentos 107 a 117",
        "segmentRange": [
          107,
          118
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "La enseñanza final vuelve al método de lectura del que había partido el ponente.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  },
  {
    "id": "r-f107-moneda-debate",
    "from": "idea-f107-moneda",
    "to": "idea-f107-debate",
    "kind": "relaciona",
    "note": "El efecto de alterar la moneda proporciona el último ejemplo de contraste de ideas.",
    "evidence": [
      {
        "sourceId": "F107",
        "anchor": "00:31:33–00:32:13 · segmentos 236 a 241",
        "segmentRange": [
          236,
          242
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El efecto de alterar la moneda proporciona el último ejemplo de contraste de ideas.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      },
      {
        "sourceId": "F107",
        "anchor": "00:52:27–00:54:00 · segmentos 390 a 402",
        "segmentRange": [
          390,
          403
        ],
        "archiveSha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
        "readAt": "2026-12-26",
        "role": "atribucion_textual",
        "description": "El efecto de alterar la moneda proporciona el último ejemplo de contraste de ideas.",
        "verifiedFromCanonical": true,
        "speaker": "Alberto Garín y el presentador de Pedazos de historia"
      }
    ]
  }
];
if(nodes.some(n=>graph.nodes.some(o=>n.id===o.id)))throw Error("Identificador de idea repetido en F107");
graph.nodes.push(...nodes);
graph.edges.push(...edges);
graph.sourceProgress=graph.sourceProgress||{};
graph.sourceProgress.F107 = {
  "version": 1,
  "source": "IDEA_LAB_DRIVE_CANONICAL",
  "hashBasis": "texto_UTF8_devuelto_por_Drive",
  "sha256": "c6c76e1cf259955ff9dec8a337bbf57e0d0d1230e84540ae0c4096b06de18e4c",
  "unit": "caption_segments",
  "totalUnits": 419,
  "readbackVerified": true,
  "lastRead": "2026-12-26",
  "batches": [
    {
      "start": 0,
      "end": 84,
      "sha256": "2a0895350fc12a71251309f6a1d4767a13ad2feb9b22d44272c3b0f72f19a532",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Pregunta de la audiencia, conflictos por Navarra, lecturas de Loyola y viaje a Jerusalén. Se reconstruyen las formas de los nombres deteriorados por la transcripción sin alterar el original.",
      "startSec": 0,
      "endSec": 692
    },
    {
      "start": 84,
      "end": 165,
      "sha256": "3589f04f6b65d146d087082bb75e8655de6a3e962c1133486e92ae911aa88947",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Estudios, procesos, compañeros, ejercicios, aprobación y caridad en Roma. La bula identifica a Paulo III, frente al numeral de la transcripción.",
      "startSec": 692,
      "endSec": 1324
    },
    {
      "start": 165,
      "end": 259,
      "sha256": "44e78a751bd3438e03fa7aa6b43d755e8c8feb0031c2e57d93776aaf1dc5f970",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Misiones, pedagogía, conflictos religiosos y filosofía política. La lectura de Garín no prueba que Suárez respondiera al Leviatán ni zanja la autoría del texto atribuido a Mariana.",
      "startSec": 1324,
      "endSec": 2081
    },
    {
      "start": 259,
      "end": 344,
      "sha256": "84a8d5766185445b2154db48da215a93aaff0c71e2b3969696eb49b9e9900e4d",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Tensiones entre órdenes, cuarto voto, misiones guaraníes, tratado, expulsiones, supresión y restablecimiento. Se distinguen las decisiones nacionales de las pontificias.",
      "startSec": 2081,
      "endSec": 2782
    },
    {
      "start": 344,
      "end": 419,
      "sha256": "40d46eb482b0ae5e3a430becff8f1073843675abb3a9ff45ff186881eeb5e405",
      "readAt": "2026-12-26",
      "method": "Lectura directa del original de Drive con minutaje de YouTube. Líneas unidas con LF sin salto final. Audio sin cotejar.",
      "findings": "Destino de los bienes, enseñanza, El Salvador, Francisco y moneda. Se distinguen las generalizaciones del entrevistado, las cifras no documentadas y el contexto de la rueda de prensa. Despedida incluida.",
      "startSec": 2782,
      "endSec": 3360
    }
  ],
  "ingestionCheck": {
    "sha256": "8c2ec4a67dbc513628bf42a8e8edc74c6ee13b14cbd19f06328f4668ff3bb1fd",
    "checkedAt": "2026-12-26",
    "method": "Comparación del texto y los tiempos del documento de Drive con cada segmento del panel de transcripción de YouTube. Huella de las líneas minutadas unidas con LF sin salto final.",
    "result": "419 segmentos verificados, desde 0:00 hasta 56:00. Pendientes el análisis y el cotejo del audio."
  }
};
})(window.IDEALAB_IDEAS_GRAPH);
