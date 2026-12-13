/* Referencias públicas de la Biblioteca de Montecristo. Los textos quedan en Drive privado. */
(function (global) {
 "use strict";
 const records = [
  {
    "slug": "conde-montecristo",
    "title": "El conde de Montecristo",
    "author": "Alejandro Dumas",
    "publication": {
      "date": "1844-08-28",
      "precision": "dia",
      "label": "Bibliothèque nationale de France",
      "url": "https://data.bnf.fr/en/ark:/12148/cb119526826",
      "countries": [
        "FRA"
      ],
      "description": "La novela de Alexandre Dumas comenzó a publicarse por entregas en el Journal des débats el 28 de agosto de 1844. El folletín concluyó en enero de 1846."
    },
    "entities": [
      {
        "id": "castillo-if",
        "name": "Castillo de If",
        "kind": "Fortificación",
        "note": "La novela sitúa el paso del práctico junto a la fortificación al comienzo del relato."
      },
      {
        "id": "morrel",
        "name": "Señor Morrel",
        "kind": "Personaje ficticio",
        "note": "El naviero se acerca al bergantín y pregunta a Edmond por el aspecto de la tripulación y por la carga."
      }
    ],
    "canonicalDriveReview": {
      "version": 1,
      "source": "IDEA_LAB_DRIVE_CANONICAL",
      "hashBasis": "texto_UTF8_devuelto_por_Drive",
      "unit": "characters",
      "totalUnits": 2383487,
      "sha256": "68cd6de03555314479f9fdc66befb3a58220043600365db519e989a172da4731",
      "readbackVerified": true,
      "batches": [
        {
          "start": 0,
          "end": 3400,
          "sha256": "621355771ca6f36d4e2c2c63ef57d3493efce88105085301a7ea541e27998692",
          "readAt": "2026-12-13",
          "method": "Lectura directa del TXT descargado de Drive institucional y comprobado byte a byte; sin minutaje.",
          "findings": "Primera extracción de entidades y atribuciones del pasaje: Capítulo I, «Marsella. La llegada»."
        }
      ]
    }
  },
  {
    "slug": "sapiens",
    "title": "Sapiens. De animales a dioses",
    "author": "Yuval Noah Harari",
    "publication": {
      "date": "2011",
      "precision": "año",
      "label": "Wellcome Collection",
      "url": "https://wellcomecollection.org/works/wsrhtpk5",
      "countries": [
        "ISR"
      ],
      "description": "La primera edición del libro de Yuval Noah Harari apareció en hebreo en Israel en 2011."
    },
    "entities": [
      {
        "id": "homo-sapiens",
        "name": "Homo sapiens",
        "kind": "Especie",
        "note": "Harari presenta la formación de culturas como parte de su relato sobre la especie."
      },
      {
        "id": "genero-homo",
        "name": "Género Homo",
        "kind": "Género biológico",
        "note": "Capítulo 1 · Un animal sin importancia. Agrupa las especies humanas que Harari distingue de la especie Homo sapiens.",
        "characterRange": [
          10601,
          10684
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "australopithecus",
        "name": "Australopithecus",
        "kind": "Género biológico",
        "note": "Capítulo 1 · Un animal sin importancia. El autor lo sitúa antes de la emergencia de Homo, sin identificar un ancestro individual de todas las ramas.",
        "characterRange": [
          6833,
          7624
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "neandertales",
        "name": "Homo neanderthalensis",
        "kind": "Especie",
        "note": "Capítulo 1 · Un animal sin importancia. Harari presenta a los neandertales como una población humana arcaica de Eurasia occidental.",
        "characterRange": [
          7601,
          7719
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "erectus",
        "name": "Homo erectus",
        "kind": "Especie",
        "note": "Capítulo 1 · Un animal sin importancia. El capítulo lo presenta como un ejemplo de expansión y persistencia de una rama humana en Asia.",
        "characterRange": [
          7849,
          8369
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "floresiensis",
        "name": "Homo floresiensis",
        "kind": "Especie",
        "note": "Capítulo 1 · Un animal sin importancia. El capítulo describe su pequeño tamaño corporal. La fecha de desaparición que usa requiere revisión a la luz de la nueva estratigrafía.",
        "characterRange": [
          9136,
          9582
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "flores",
        "name": "Isla de Flores",
        "kind": "Isla",
        "note": "Capítulo 1 · Un animal sin importancia. Harari usa el caso de Flores para ilustrar la evolución en ambientes insulares.",
        "characterRange": [
          8438,
          9582
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "denisovanos",
        "name": "Denisovanos",
        "kind": "Población humana arcaica",
        "note": "Capítulo 1 · Un animal sin importancia. Harari recoge la identificación genética de esta población y la evidencia de ascendencia denisovana en poblaciones modernas.",
        "characterRange": [
          31751,
          32052
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "denisova",
        "name": "Cueva de Denisova",
        "kind": "Yacimiento arqueológico",
        "note": "Capítulo 1 · Un animal sin importancia. El capítulo menciona la procedencia de la falange usada para identificar el linaje denisovano.",
        "characterRange": [
          9584,
          10029
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "uso-del-fuego",
        "name": "Uso controlado del fuego",
        "kind": "Técnica",
        "note": "Capítulo 1 · Un animal sin importancia. Harari distingue el uso ocasional del uso habitual y propone la cocción como una de sus consecuencias.",
        "characterRange": [
          21978,
          22956
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "hombre-leon",
        "name": "Hombre león de Stadel",
        "kind": "Artefacto",
        "note": "Capítulo 2 · El árbol del saber. Escultura de marfil con rasgos humanos y felinos. La interpretación del objeto como religioso se formula como posibilidad.",
        "characterRange": [
          41869,
          42241
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "stadel",
        "name": "Cueva de Stadel",
        "kind": "Yacimiento arqueológico",
        "note": "Capítulo 2 · El árbol del saber. Harari sitúa en esta cueva el hallazgo de la escultura de marfil.",
        "characterRange": [
          41957,
          42241
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "armand-peugeot",
        "name": "Armand Peugeot",
        "kind": "Persona",
        "note": "Capítulo 2 · El árbol del saber. Su papel en la constitución de la automovilística sirve de ejemplo para la personalidad jurídica.",
        "characterRange": [
          67460,
          67917
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "peugeot",
        "name": "Peugeot",
        "kind": "Empresa",
        "note": "Capítulo 2 · El árbol del saber. La empresa sirve de ejemplo de una persona jurídica que se distingue de sus empleados y de su patrimonio físico.",
        "characterRange": [
          60515,
          60606
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "nueva-irlanda",
        "name": "Nueva Irlanda",
        "kind": "Isla",
        "note": "Capítulo 2 · El árbol del saber. El autor menciona el uso de obsidiana en la isla para discutir el transporte interinsular.",
        "characterRange": [
          77730,
          78308
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "nueva-bretana",
        "name": "Nueva Bretaña",
        "kind": "Isla",
        "note": "Capítulo 2 · El árbol del saber. El capítulo presenta yacimientos de esta isla como procedencia de obsidiana hallada en Nueva Irlanda.",
        "characterRange": [
          78085,
          78308
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "obsidiana",
        "name": "Obsidiana",
        "kind": "Material",
        "note": "Capítulo 2 · El árbol del saber. Harari distingue de forma implícita el origen geológico del material de la interpretación del traslado como comercio.",
        "characterRange": [
          77800,
          78308
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "bari",
        "name": "Pueblo barí",
        "kind": "Colectivo",
        "note": "Capítulo 3 · Un día en la vida de Adán y Eva. El capítulo recurre a la paternidad compartida descrita etnográficamente entre los barí.",
        "characterRange": [
          92115,
          92130
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "ache",
        "name": "Pueblo aché",
        "kind": "Colectivo",
        "note": "Capítulo 3 · Un día en la vida de Adán y Eva. Harari usa testimonios sobre los aché de Paraguay y advierte que la persecución que sufrieron condiciona su interpretación.",
        "characterRange": [
          120855,
          120887
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "kalahari",
        "name": "Desierto del Kalahari",
        "kind": "Lugar",
        "note": "Capítulo 3 · Un día en la vida de Adán y Eva. La ecología del Kalahari sirve para ilustrar el problema de extrapolar a entornos con recursos y densidades diferentes.",
        "characterRange": [
          99424,
          99447
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "perro",
        "name": "Perro doméstico",
        "kind": "Especie",
        "note": "Capítulo 3 · Un día en la vida de Adán y Eva. El libro sitúa su domesticación antes de la agricultura y distingue el hallazgo de la fecha exacta de origen.",
        "characterRange": [
          103701,
          103730
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "lascaux",
        "name": "Cueva de Lascaux",
        "kind": "Yacimiento arqueológico",
        "note": "Capítulo 3 · Un día en la vida de Adán y Eva. La escena del Pozo ilustra las dificultades para inferir creencias a partir del arte parietal.",
        "characterRange": [
          129436,
          129470
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "cueva-manos",
        "name": "Cueva de las Manos",
        "kind": "Yacimiento arqueológico",
        "note": "Capítulo 3 · Un día en la vida de Adán y Eva. Las impresiones de manos del Río Pinturas se usan para separar la evidencia material de su significado.",
        "characterRange": [
          130254,
          130292
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "sungir",
        "name": "Sungir",
        "kind": "Yacimiento arqueológico",
        "note": "Capítulo 3 · Un día en la vida de Adán y Eva. Sus entierros con ajuares desiguales motivan hipótesis sobre el tratamiento funerario y la posición social.",
        "characterRange": [
          131753,
          131787
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "mamut",
        "name": "Mamut",
        "kind": "Género biológico",
        "note": "Capítulo 3 · Un día en la vida de Adán y Eva. El libro describe adornos de marfil de mamut en los enterramientos de Sungir.",
        "characterRange": [
          131991,
          132017
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "jebel-sahaba",
        "name": "Jebel Sahaba",
        "kind": "Yacimiento arqueológico",
        "note": "Capítulo 3 · Un día en la vida de Adán y Eva. Harari cita el cementerio para considerar la variación de la violencia prehistórica. Una revisión posterior detectó episodios repetidos.",
        "characterRange": [
          139419,
          139448
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "ofnet",
        "name": "Cueva de Ofnet",
        "kind": "Yacimiento arqueológico",
        "note": "Capítulo 3 · Un día en la vida de Adán y Eva. El texto menciona un conjunto funerario de Baviera al comparar indicios de violencia de distintos yacimientos.",
        "characterRange": [
          139716,
          139749
        ],
        "archiveSha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede"
      },
      {
        "id": "australia",
        "name": "Australia",
        "kind": "Lugar",
        "note": "Capítulo 4 · EL DILUVIO. La expansión australiana permite examinar barreras marítimas y transformaciones ecológicas.",
        "characterRange": [
          143658,
          143706
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "diprotodonte",
        "name": "Diprotodonte",
        "kind": "Género biológico",
        "note": "Capítulo 4 · EL DILUVIO. Marsupial extinto que Harari usa para discutir los riesgos de mortalidad adicional en fauna de baja fecundidad.",
        "characterRange": [
          148213,
          148239
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "wrangel",
        "name": "Isla de Wrangel",
        "kind": "Isla",
        "note": "Capítulo 4 · EL DILUVIO. El libro usa la persistencia insular tardía del mamut como contraste con su desaparición continental.",
        "characterRange": [
          152600,
          152618
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "nueva-zelanda",
        "name": "Nueva Zelanda",
        "kind": "Lugar",
        "note": "Capítulo 4 · EL DILUVIO. El caso se compara con Australia para discutir el efecto de la llegada humana.",
        "characterRange": [
          152054,
          152083
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "maories",
        "name": "Pueblo maorí",
        "kind": "Colectivo",
        "note": "Capítulo 4 · EL DILUVIO. El capítulo enmarca la llegada polinesia a Nueva Zelanda en las expansiones insulares.",
        "characterRange": [
          152292,
          152318
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "trigo",
        "name": "Trigo",
        "kind": "Género biológico",
        "note": "Capítulo 5 · EL MAYOR FRAUDE DE LA HISTORIA. El cultivo ejemplifica cómo los cambios agrarios aumentan la capacidad de sustento y la dependencia del trabajo humano.",
        "characterRange": [
          178701,
          178784
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "natufios",
        "name": "Cultura natufia",
        "kind": "Colectivo",
        "note": "Capítulo 5 · EL MAYOR FRAUDE DE LA HISTORIA. El capítulo presenta comunidades levantinas que combinaban asentamientos y explotación de alimentos silvestres.",
        "characterRange": [
          191365,
          191392
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "jerico",
        "name": "Jericó",
        "kind": "Yacimiento arqueológico",
        "note": "Capítulo 5 · EL MAYOR FRAUDE DE LA HISTORIA. Harari usa el oasis para comparar densidad de población y condiciones de subsistencia.",
        "characterRange": [
          186374,
          186389
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "gobekli-tepe",
        "name": "Göbekli Tepe",
        "kind": "Yacimiento arqueológico",
        "note": "Capítulo 5 · EL MAYOR FRAUDE DE LA HISTORIA. El complejo monumental sirve para discutir el papel de la organización ritual en las transiciones agrícolas.",
        "characterRange": [
          202750,
          202770
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "hammurabi",
        "name": "Hammurabi",
        "kind": "Persona",
        "note": "Capítulo 6 · CONSTRUYENDO PIRÁMIDES. El rey de Babilonia aparece al comparar dos formulaciones históricas de justicia.",
        "characterRange": [
          236280,
          236321
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "codigo-hammurabi",
        "name": "Código de Hammurabi",
        "kind": "Documento",
        "note": "Capítulo 6 · CONSTRUYENDO PIRÁMIDES. La estela reúne sentencias organizadas por asuntos y es la base documental del ejemplo.",
        "characterRange": [
          236420,
          236466
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "babilonia",
        "name": "Babilonia",
        "kind": "Ciudad",
        "note": "Capítulo 6 · CONSTRUYENDO PIRÁMIDES. La ciudad introduce el contexto del código en el capítulo. La estimación comparativa de tamaño se atribuye al autor.",
        "characterRange": [
          236008,
          236053
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "declaracion-eeuu",
        "name": "Declaración de Independencia de Estados Unidos",
        "kind": "Documento",
        "note": "Capítulo 6 · CONSTRUYENDO PIRÁMIDES. El documento es el contrapunto de Harari a la jerarquía jurídica babilónica.",
        "characterRange": [
          240591,
          240637
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "sumerios",
        "name": "Sumerios",
        "kind": "Colectivo",
        "note": "Capítulo 7 · SOBRECARGA DE MEMORIA. El capítulo los presenta como creadores de sistemas que almacenaban información fuera de la memoria personal.",
        "characterRange": [
          275306,
          275327
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "uruk",
        "name": "Uruk",
        "kind": "Yacimiento arqueológico",
        "note": "Capítulo 7 · SOBRECARGA DE MEMORIA. La tablilla citada ejemplifica los primeros usos administrativos de la escritura en el relato.",
        "characterRange": [
          278105,
          278141
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "quipu",
        "name": "Quipu",
        "kind": "Artefacto",
        "note": "Capítulo 7 · SOBRECARGA DE MEMORIA. El libro lo describe como soporte andino de registro mediante cuerdas y nudos.",
        "characterRange": [
          281541,
          281576
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "inca",
        "name": "Imperio inca",
        "kind": "Imperio",
        "note": "Capítulo 7 · SOBRECARGA DE MEMORIA. Harari menciona el uso administrativo de quipus en el imperio andino.",
        "characterRange": [
          282185,
          282208
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "aristoteles",
        "name": "Aristóteles",
        "kind": "Persona",
        "note": "Capítulo 8 · NO HAY JUSTICIA EN LA HISTORIA. El capítulo atribuye a Aristóteles una justificación de la esclavitud como condición natural.",
        "characterRange": [
          362950,
          362971
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "decimocuarta-enmienda",
        "name": "Decimocuarta Enmienda de Estados Unidos",
        "kind": "Documento",
        "note": "Capítulo 8 · NO HAY JUSTICIA EN LA HISTORIA. La reforma ilustra la diferencia entre reconocer igualdad jurídica y transformar relaciones sociales.",
        "characterRange": [
          379439,
          379473
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "decimonovena-enmienda",
        "name": "Decimonovena Enmienda de Estados Unidos",
        "kind": "Documento",
        "note": "Capítulo 8 · NO HAY JUSTICIA EN LA HISTORIA. El pasaje contrapone dos momentos del sufragio. La reforma de 1920 se incorpora como contraste documental.",
        "characterRange": [
          421326,
          421385
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "castas-india",
        "name": "Sistema de castas en India",
        "kind": "Institución",
        "note": "Capítulo 8 · NO HAY JUSTICIA EN LA HISTORIA. Harari discute su reproducción en el tiempo. La narración sobre su origen se presenta como hipótesis.",
        "characterRange": [
          371143,
          371180
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "clennon-king",
        "name": "Clennon King",
        "kind": "Persona",
        "note": "Capítulo 8 · NO HAY JUSTICIA EN LA HISTORIA. El capítulo presenta su intento de matriculación como ejemplo de segregación.",
        "characterRange": [
          384076,
          384109
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "adrianopolis",
        "name": "Adrianópolis",
        "kind": "Ciudad",
        "note": "Capítulo 9 · LA FLECHA DE LA HISTORIA. La batalla se usa como ejemplo de acontecimientos simultáneos en sociedades sin relación directa. El contraste documental sitúa el episodio en 378 d. C.",
        "characterRange": [
          433344,
          433373
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "tikal",
        "name": "Tikal",
        "kind": "Yacimiento arqueológico",
        "note": "Capítulo 9 · LA FLECHA DE LA HISTORIA. El capítulo contrapone un acontecimiento de Tikal en el año 378 a otro romano.",
        "characterRange": [
          433478,
          433521
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "teotihuacan",
        "name": "Teotihuacán",
        "kind": "Yacimiento arqueológico",
        "note": "Capítulo 9 · LA FLECHA DE LA HISTORIA. La conexión entre élites de Teotihuacán y Tikal figura en el ejemplo. La investigación distingue la llegada documentada de su mecanismo político.",
        "characterRange": [
          433536,
          433578
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "ibn-battuta",
        "name": "Ibn Battuta",
        "kind": "Persona",
        "note": "Capítulo 9 · LA FLECHA DE LA HISTORIA. El itinerario ilustra para Harari la conectividad afroasiática anterior a la expansión oceánica europea.",
        "characterRange": [
          434779,
          434823
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "tasmania",
        "name": "Tasmania",
        "kind": "Isla",
        "note": "Capítulo 9 · LA FLECHA DE LA HISTORIA. El capítulo compara el aislamiento insular histórico y la incorporación colonial posterior.",
        "characterRange": [
          432335,
          432366
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "cortes",
        "name": "Hernán Cortés",
        "kind": "Persona",
        "note": "Capítulo 10 · EL OLOR DEL DINERO. El contraste entre oro y otros medios de intercambio se presenta a partir del encuentro colonial.",
        "characterRange": [
          444789,
          444823
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "lidia",
        "name": "Lidia",
        "kind": "Reino",
        "note": "Capítulo 10 · EL OLOR DEL DINERO. Es una región fundamental de la acuñación temprana en el relato.",
        "characterRange": [
          467392,
          467412
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "aliates",
        "name": "Aliates de Lidia",
        "kind": "Persona",
        "note": "Capítulo 10 · EL OLOR DEL DINERO. El capítulo le atribuye las primeras emisiones lidias. Su datación exacta continúa discutida.",
        "characterRange": [
          467392,
          467425
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "cauris",
        "name": "Conchas cauri como dinero",
        "kind": "Artefacto",
        "note": "Capítulo 10 · EL OLOR DEL DINERO. El ejemplo permite distinguir la función monetaria del soporte metálico.",
        "characterRange": [
          455636,
          455664
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "siclo-plata",
        "name": "Siclo de plata mesopotámico",
        "kind": "Unidad de medida",
        "note": "Capítulo 10 · EL OLOR DEL DINERO. El capítulo distingue el metal valorado por peso de la pieza acuñada.",
        "characterRange": [
          466096,
          466131
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      },
      {
        "id": "denario",
        "name": "Denario romano",
        "kind": "Artefacto",
        "note": "Capítulo 10 · EL OLOR DEL DINERO. El libro usa la moneda romana al explicar la aceptación vinculada con una autoridad emisora.",
        "characterRange": [
          469492,
          469509
        ],
        "archiveSha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed"
      }
    ],
    "canonicalDriveReview": {
      "version": 1,
      "source": "IDEA_LAB_DRIVE_CANONICAL",
      "hashBasis": "texto_UTF8_devuelto_por_Drive",
      "unit": "characters",
      "totalUnits": 1015975,
      "sha256": "ee3e719a98ee19317f9978a5a1cfd083e4284ed3d35e61ebae1d115c6c713bed",
      "readbackVerified": true,
      "batches": [
        {
          "start": 0,
          "end": 38540,
          "sha256": "656cdc3063032018ac56d76d9bbb1fc446726ade8284c86e089936e2195940bb",
          "readAt": "2026-12-13",
          "method": "Lectura y revisión de la edición cotejada con PDF, recuperada desde el Drive institucional. Reconciliación de lo ya leído con los pasajes recuperados.",
          "findings": "Taxonomía y coexistencia: cotejo de las líneas recuperadas con los registros previos."
        },
        {
          "start": 38540,
          "end": 86534,
          "sha256": "6900c4902429950df6e9fb896988693d62fae5fbe7fe0a070f624895395a5613",
          "readAt": "2026-12-13",
          "method": "Lectura y revisión de la edición cotejada con PDF, recuperada desde el Drive institucional. Reconciliación de lo ya leído con los pasajes recuperados.",
          "findings": "Arqueología y Peugeot: cotejo de la edición y conservación de las relaciones documentadas."
        },
        {
          "start": 86534,
          "end": 142338,
          "sha256": "dd1ffe62d26d0e76d7d4888e895ba99973c4405b85ef210b28b6741d427a6879",
          "readAt": "2026-12-13",
          "method": "Lectura y revisión de la edición cotejada con PDF, recuperada desde el Drive institucional. Reconciliación de lo ya leído con los pasajes recuperados.",
          "findings": "Grupos, yacimientos y domesticación: cotejo de las omisiones de la primera extracción."
        },
        {
          "start": 142338,
          "end": 171922,
          "sha256": "172574c986bda200ffaa6654c6b88fcdf8be739148cc44152ff34c2554c802b4",
          "readAt": "2026-12-13",
          "method": "Lectura y revisión de la edición cotejada con PDF, recuperada desde el Drive institucional. Lectura secuencial del capítulo.",
          "findings": "Australia, islas de Oceanía y Ártico, megafauna y evidencias de población."
        },
        {
          "start": 171922,
          "end": 218802,
          "sha256": "15b97a7e2f1f9135ccb44956aa99c4db79ca13a5a8a9dfccab723525974212af",
          "readAt": "2026-12-13",
          "method": "Lectura y revisión de la edición cotejada con PDF, recuperada desde el Drive institucional. Lectura secuencial del capítulo.",
          "findings": "Cultivos, cultura natufia y yacimientos del Neolítico temprano."
        },
        {
          "start": 218802,
          "end": 267013,
          "sha256": "26f992edb531488757303a79c25f47e09c3a394542a7e4063b86b4e37a71b45e",
          "readAt": "2026-12-13",
          "method": "Lectura y revisión de la edición cotejada con PDF, recuperada desde el Drive institucional. Lectura secuencial del capítulo.",
          "findings": "Códigos, declaraciones, Babilonia y gobernantes citados."
        },
        {
          "start": 267013,
          "end": 296525,
          "sha256": "1ca1e80a5b043516147b5c715f6680103e55f16fba26f7190936be11a4b79d63",
          "readAt": "2026-12-13",
          "method": "Lectura y revisión de la edición cotejada con PDF, recuperada desde el Drive institucional. Lectura secuencial del capítulo.",
          "findings": "Uruk, cultura sumeria, quipu e Imperio inca."
        },
        {
          "start": 296525,
          "end": 422118,
          "sha256": "5da7ce75f44f5093bcfa16b653172f5c35d0fe197fc140e087b35951ae2f5afa",
          "readAt": "2026-12-13",
          "method": "Lectura y revisión de la edición cotejada con PDF, recuperada desde el Drive institucional. Lectura secuencial del capítulo.",
          "findings": "Aristóteles, enmiendas estadounidenses, castas y casos comparativos. Copia idéntica adyacente del capítulo 8; se cuenta una sola vez en la ficha."
        },
        {
          "start": 422118,
          "end": 444724,
          "sha256": "907f3ee1a27622675860507cf4c52c08d57fae84b710901d3627af230f9c03b4",
          "readAt": "2026-12-13",
          "method": "Lectura y revisión de la edición cotejada con PDF, recuperada desde el Drive institucional. Lectura secuencial del capítulo.",
          "findings": "Adrianópolis, Tikal, Teotihuacán, Ibn Battuta y Tasmania."
        },
        {
          "start": 444724,
          "end": 480301,
          "sha256": "4ea71df9692422ae7feb9f4da0cac6e613f4af2b1dfe73456f88a3708a56e149",
          "readAt": "2026-12-13",
          "method": "Lectura y revisión de la edición cotejada con PDF, recuperada desde el Drive institucional. Lectura secuencial del capítulo.",
          "findings": "Lidia, Aliates, conchas cauri, siclo y denario."
        }
      ],
      "previousReviews": {
        "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede": {
          "version": 1,
          "source": "IDEA_LAB_DRIVE_CANONICAL",
          "hashBasis": "texto_UTF8_devuelto_por_Drive",
          "unit": "characters",
          "totalUnits": 1031680,
          "sha256": "151aeb0cf70a7f513cca68edec291e1e3de6498e5cfcb5fca6855f7157515ede",
          "readbackVerified": true,
          "batches": [
            {
              "start": 0,
              "end": 2050,
              "sha256": "36abf839e503db3e344565c07be91c5468aeb36a372fd98df77426bedc62a630",
              "readAt": "2026-12-13",
              "method": "Lectura directa del TXT descargado de Drive institucional y comprobado byte a byte; sin minutaje.",
              "findings": "Primera extracción de entidades y atribuciones del pasaje: Capítulo 1, «Un animal sin importancia»."
            },
            {
              "start": 2050,
              "end": 39070,
              "sha256": "3a02382ed8d6771857c48cb1be51897b3ae9b60be0df68b131ade364dd86228d",
              "readAt": "2026-12-13",
              "method": "Lectura directa del TXT de Drive institucional, bytes verificados y revisión editorial del capítulo; sin minutaje.",
              "findings": "Taxonomía y coexistencia de especies, yacimientos, contraste de fechas y procedencia paleogenómica."
            },
            {
              "start": 39070,
              "end": 87703,
              "sha256": "1e60ae53550bf7db2c7974ff49d369852fbd93398d01441427b68b85e1fe114d",
              "readAt": "2026-12-13",
              "method": "Lectura directa del TXT de Drive institucional, bytes verificados y revisión editorial del capítulo; sin minutaje.",
              "findings": "Entidades arqueológicas y empresariales, menciones y relaciones verificadas."
            },
            {
              "start": 87703,
              "end": 144313,
              "sha256": "40d2bd928f38e06378672f709a1aba74f689d553bdd73c036de220b7131bb834",
              "readAt": "2026-12-13",
              "method": "Lectura del texto disponible, devuelto por el Drive institucional con hash verificado.",
              "findings": "Colectivos, domesticación y yacimientos. Se registran saltos de continuidad del TXT para cotejo de edición."
            }
          ]
        }
      }
    },
    "relationships": [
      {
        "a": "neandertales",
        "b": "homo-sapiens",
        "type": "Flujo genético",
        "source": "https://pubmed.ncbi.nlm.nih.gov/20448178/",
        "note": "El borrador genómico publicado en 2010 aportó evidencia de intercambio genético entre neandertales y ancestros de poblaciones humanas modernas. Los porcentajes dependen de la muestra y del método."
      },
      {
        "a": "denisovanos",
        "b": "homo-sapiens",
        "type": "Flujo genético",
        "source": "https://www.nature.com/articles/nature09710",
        "note": "La comparación paleogenómica encontró ascendencia denisovana en las muestras modernas de Melanesia examinadas. El resultado documenta intercambio genético con antepasados de esas poblaciones."
      },
      {
        "a": "denisovanos",
        "b": "denisova",
        "type": "Procedencia del hallazgo",
        "source": "https://www.nature.com/articles/nature09710",
        "note": "La identificación del linaje se basó en una falange procedente de la Cueva de Denisova."
      },
      {
        "a": "floresiensis",
        "b": "flores",
        "type": "Restos fósiles documentados",
        "source": "https://www.nature.com/articles/nature17179",
        "note": "La revisión de Liang Bua situó los restos esqueléticos de Homo floresiensis entre hace aproximadamente 100.000 y 60.000 años. Los útiles atribuidos llegan aproximadamente a 50.000 años y no fijan por sí solos el momento de extinción."
      },
      {
        "a": "hombre-leon",
        "b": "stadel",
        "type": "Lugar del hallazgo",
        "source": "https://www.urmu.de/welterbe/fundstellen/hohlenstein",
        "note": "El museo de prehistoria de Blaubeuren documenta el hallazgo de la escultura en Stadel y sitúa su talla hace unos 40.000 años. Su función o interpretación ritual sigue abierta."
      },
      {
        "a": "armand-peugeot",
        "b": "peugeot",
        "type": "Constitución empresarial",
        "source": "https://www.peugeot.fr/marque/aventure-familiale.html",
        "note": "La historia oficial de la marca sitúa en 1896 la creación de la Société Anonyme des Automobiles et Cycles Peugeot con participación de Armand Peugeot."
      },
      {
        "a": "sungir",
        "b": "mamut",
        "type": "Material del ajuar",
        "source": "https://www.cambridge.org/core/journals/antiquity/article/diversity-and-differential-disposal-of-the-dead-at-sunghir/B7672FB594E94A505A35E10C869F3808",
        "note": "La documentación de Sungir identifica marfil de mamut entre los materiales de las cuentas y de otros objetos funerarios."
      },
      {
        "a": "homo-sapiens",
        "b": "perro",
        "type": "Domesticación documentada",
        "source": "https://www.nature.com/articles/s41586-026-10170-x",
        "note": "El estudio paleogenómico identifica perros en contextos humanos paleolíticos de Eurasia occidental. El lugar y el momento inicial de domesticación siguen abiertos."
      },
      {
        "a": "maories",
        "b": "nueva-zelanda",
        "type": "Poblamiento documentado",
        "source": "https://www.nature.com/articles/ncomms6436",
        "note": "El estudio coteja fechas independientes del poblamiento polinesio y de explotación y desaparición de las moas en Nueva Zelanda."
      },
      {
        "a": "hammurabi",
        "b": "codigo-hammurabi",
        "type": "Atribución documental",
        "source": "https://www.louvre.fr/en/the-code-of-hammurabi",
        "note": "El Louvre atribuye al reinado de Hammurabi las sentencias inscritas en la estela."
      },
      {
        "a": "inca",
        "b": "quipu",
        "type": "Registro administrativo",
        "source": "https://americanindian.si.edu/nk360/inka/pdf/inka-teachers-guide.pdf",
        "note": "El Smithsonian documenta el empleo de cuerdas anudadas para registrar cantidades de cosechas, hogares y recursos en el ámbito inca."
      }
    ]
  },
  {
    "slug": "esto-no-existe",
    "title": "Esto no existe",
    "author": "Juan Soto Ivars",
    "publication": {
      "date": "2025",
      "precision": "año",
      "label": "Casa del Libro · ficha de la edición Debate",
      "url": "https://www.casadellibro.com/libro-esto-no-existe/9791387600099/17217835",
      "countries": [
        "ESP"
      ],
      "description": "El sello Debate publicó en 2025 el ensayo de Juan Soto Ivars."
    },
    "entities": [
      {
        "id": "naomi-klein",
        "name": "Naomi Klein",
        "kind": "Persona",
        "note": "El autor invoca la doctrina del shock de Naomi Klein para formular su propia interpretación del miedo social."
      }
    ],
    "canonicalDriveReview": {
      "version": 1,
      "source": "IDEA_LAB_DRIVE_CANONICAL",
      "hashBasis": "texto_UTF8_devuelto_por_Drive",
      "unit": "characters",
      "totalUnits": 629729,
      "sha256": "26415d2eb98bf84881b0afaddfceaf21af8d4da7f6007f52133e3682edcb1deb",
      "readbackVerified": true,
      "batches": [
        {
          "start": 0,
          "end": 2050,
          "sha256": "7ad461cd9b3e018e225dcd2906cb5563bad306938d339b6a5c02713b3d6b726d",
          "readAt": "2026-12-13",
          "method": "Lectura directa del TXT descargado de Drive institucional y comprobado byte a byte; sin minutaje.",
          "findings": "Primera extracción de entidades y atribuciones del pasaje: Capítulo I, parte II, «La doctrina del shock»."
        }
      ]
    },
    "supplementalSections": 2
  },
  {
    "slug": "libertad-igualdad",
    "title": "Libertad o igualdad",
    "author": "Daniel Lacalle",
    "publication": {
      "date": "2020-05-19",
      "precision": "dia",
      "label": "Deusto · ficha de prensa",
      "url": "https://proapi.planetadelibros.com/descargas/sala-prensa-libro/sinopsis-y-biografia/312214/libertad-o-igualdad.pdf?_locale=es",
      "countries": [
        "ESP"
      ],
      "description": "Deusto fechó la publicación de Libertad o igualdad, de Daniel Lacalle, el 19 de mayo de 2020."
    },
    "entities": [
      {
        "id": "friedrich-hayek",
        "name": "Friedrich Hayek",
        "kind": "Persona",
        "note": "El capítulo comienza con una cita atribuida a Hayek que distingue igualdad de trato e igualdad impuesta."
      }
    ],
    "canonicalDriveReview": {
      "version": 1,
      "source": "IDEA_LAB_DRIVE_CANONICAL",
      "hashBasis": "texto_UTF8_devuelto_por_Drive",
      "unit": "characters",
      "totalUnits": 467322,
      "sha256": "9ccb4e0b1072e762a02b741e7b5aa632987b0dbf07efc36db946c7db6326b90d",
      "readbackVerified": true,
      "batches": [
        {
          "start": 0,
          "end": 2050,
          "sha256": "86e3c17fa03eea51530680757e79ddd9d8a8c7d1c1b0aeef813246fbeff0e592",
          "readAt": "2026-12-13",
          "method": "Lectura directa del TXT descargado de Drive institucional y comprobado byte a byte; sin minutaje.",
          "findings": "Primera extracción de entidades y atribuciones del pasaje: Capítulo 1, «Cómo hemos llegado hasta aquí»."
        }
      ]
    },
    "supplementalSections": 1
  },
  {
    "slug": "utopia",
    "title": "Utopía",
    "author": "Tomás Moro",
    "publication": {
      "date": "1516-12",
      "precision": "mes",
      "canonicalEventId": "l-39",
      "duplicateEventIds": [
        "h-QA26"
      ],
      "label": "KU Leuven Bibliotheken",
      "url": "https://bib.kuleuven.be/bijzondere-collecties/tentoonstellingen/utopia-more",
      "countries": [
        "BEL"
      ],
      "description": "La primera edición en latín de Utopía, de Tomás Moro, se imprimió en Lovaina en diciembre de 1516."
    },
    "entities": [
      {
        "id": "rafael-hitlodeo",
        "name": "Rafael Hitlodeo",
        "kind": "Personaje ficticio",
        "note": "El viajero ficticio es presentado por Pedro Gilles y encuadra el diálogo político."
      },
      {
        "id": "pedro-gilles",
        "name": "Pedro Gilles",
        "kind": "Persona",
        "note": "Figura histórica que aparece como interlocutor en el marco literario de la obra."
      }
    ],
    "canonicalDriveReview": {
      "version": 1,
      "source": "IDEA_LAB_DRIVE_CANONICAL",
      "hashBasis": "texto_UTF8_devuelto_por_Drive",
      "unit": "characters",
      "totalUnits": 228992,
      "sha256": "ac29be3d959da18092eb44b3fd3f3fbd38842f7a6e094c367d48d890a3017802",
      "readbackVerified": true,
      "batches": [
        {
          "start": 0,
          "end": 4100,
          "sha256": "4ecf91e8548c626ad421e56d18f98e9c65232cf48ae30289c7acc024d51395d8",
          "readAt": "2026-12-13",
          "method": "Lectura directa del TXT descargado de Drive institucional y comprobado byte a byte; sin minutaje.",
          "findings": "Primera extracción de entidades y atribuciones del pasaje: Libro primero, encuentro con Rafael Hitlodeo."
        }
      ]
    }
  },
  {
    "slug": "la-ola-que-viene",
    "title": "La ola que viene",
    "author": "Mustafa Suleyman",
    "publication": {
      "date": "2023-09-05",
      "precision": "dia",
      "label": "Crown · Penguin Random House",
      "url": "https://www.penguinrandomhouse.com/books/722674/the-coming-wave-by-mustafa-suleyman-with-michael-bhaskar/9780593593967/",
      "countries": [
        "USA"
      ],
      "description": "Crown publicó el 5 de septiembre de 2023 la edición estadounidense del original inglés, The Coming Wave, de Mustafa Suleyman con Michael Bhaskar."
    },
    "entities": [
      {
        "id": "atlantida",
        "name": "Atlántida",
        "kind": "Lugar mítico",
        "note": "Suleyman alude al relato platónico como una de las imágenes de oleadas destructoras que abren el capítulo."
      }
    ],
    "canonicalDriveReview": {
      "version": 1,
      "source": "IDEA_LAB_DRIVE_CANONICAL",
      "hashBasis": "texto_UTF8_devuelto_por_Drive",
      "unit": "characters",
      "totalUnits": 701008,
      "sha256": "ad5ae1cc2febbe6c8172e5d79f0fd7798705690c0c5dc4ec041153aae2d6d8a0",
      "readbackVerified": true,
      "batches": [
        {
          "start": 0,
          "end": 4700,
          "sha256": "6c19bdfa6ebcafc9d764778e290ff9faa27d29d8f588dce58cee7595ab8aa04e",
          "readAt": "2026-12-13",
          "method": "Lectura directa del TXT descargado de Drive institucional y comprobado byte a byte; sin minutaje.",
          "findings": "Primera extracción de entidades y atribuciones del pasaje: Capítulo 1, «La contención no es viable»."
        }
      ]
    }
  },
  {
    "slug": "psicologia-dinero",
    "title": "La psicología del dinero",
    "author": "Morgan Housel",
    "publication": {
      "date": "2020-09-08",
      "precision": "dia",
      "label": "Harriman House · Pan Macmillan",
      "url": "https://www.panmacmillan.com/authors/morgan-housel/the-psychology-of-money/9780857197689",
      "countries": [
        "GBR"
      ],
      "description": "Harriman House publicó el 8 de septiembre de 2020 la edición original en inglés, The Psychology of Money, de Morgan Housel."
    },
    "entities": [
      {
        "id": "gran-depresion",
        "name": "Gran Depresión",
        "kind": "Crisis",
        "note": "Housel usa la experiencia de un corredor que lo perdió todo durante la Gran Depresión como ejemplo de aprendizaje financiero situado."
      }
    ],
    "canonicalDriveReview": {
      "version": 1,
      "source": "IDEA_LAB_DRIVE_CANONICAL",
      "hashBasis": "texto_UTF8_devuelto_por_Drive",
      "unit": "characters",
      "totalUnits": 728088,
      "sha256": "536343c42199a53b24f8d244f12275d2c51a44e979424dc1bccb70f5e8ec2663",
      "readbackVerified": true,
      "batches": [
        {
          "start": 0,
          "end": 2050,
          "sha256": "8879e9ee635a0249b64c5003347480edc3f721df1ac1cde06164b9ac7e9db79f",
          "readAt": "2026-12-13",
          "method": "Lectura directa del TXT descargado de Drive institucional y comprobado byte a byte; sin minutaje.",
          "findings": "Primera extracción de entidades y atribuciones del pasaje: Capítulo 1, «Nadie está loco»."
        }
      ]
    }
  },
  {
    "slug": "1984",
    "title": "1984",
    "author": "George Orwell",
    "publication": {
      "date": "1949",
      "precision": "año",
      "label": "The Orwell Foundation",
      "url": "https://www.orwellfoundation.com/the-orwell-foundation/orwell/books-by-orwell/nineteen-eighty-four/",
      "countries": [
        "GBR"
      ],
      "description": "La novela de George Orwell Nineteen Eighty-Four se publicó en 1949. El número del título identifica la ficción y la fecha de esta ficha corresponde a la publicación."
    },
    "entities": [
      {
        "id": "winston-smith",
        "name": "Winston Smith",
        "kind": "Personaje ficticio",
        "note": "La apertura de la novela sigue a Winston al llegar a su edificio y encontrar los carteles y la telepantalla."
      },
      {
        "id": "hermano-mayor",
        "name": "Hermano Mayor",
        "kind": "Personaje ficticio",
        "note": "La imagen del líder ficticio domina los carteles de las Casas de la Victoria."
      }
    ],
    "canonicalDriveReview": {
      "version": 1,
      "source": "IDEA_LAB_DRIVE_CANONICAL",
      "hashBasis": "texto_UTF8_devuelto_por_Drive",
      "unit": "characters",
      "totalUnits": 718909,
      "sha256": "ec796b333eae6aa2e3559f0b2f8b5f43d5a4981932b598cec400c67110c2f2a7",
      "readbackVerified": true,
      "batches": [
        {
          "start": 0,
          "end": 2050,
          "sha256": "80ab237d3cb4a341f30cab9c549578b79e3a327e117121718975ebc0886ef3f3",
          "readAt": "2026-12-13",
          "method": "Lectura directa del TXT descargado de Drive institucional y comprobado byte a byte; sin minutaje.",
          "findings": "Primera extracción de entidades y atribuciones del pasaje: Primera parte, capítulo 1."
        }
      ]
    }
  },
  {
    "slug": "espana-solucion",
    "title": "España tiene solución",
    "author": "Iván Espinosa de los Monteros",
    "publication": {
      "date": "2025-05",
      "precision": "mes",
      "label": "Almuzara · presentación de la edición",
      "url": "https://almuzaralibros.com/agevento.php?edi=7&eve=2618",
      "countries": [
        "ESP"
      ],
      "description": "Almuzara publicó en mayo de 2025 el ensayo de Iván Espinosa de los Monteros. La editorial registra una presentación en Madrid el 14 de mayo."
    },
    "entities": [
      {
        "id": "milton-friedman",
        "name": "Milton Friedman",
        "kind": "Persona",
        "note": "Espinosa de los Monteros cita el ejemplo del lápiz que usa Friedman para explicar la coordinación a través del mercado."
      }
    ],
    "canonicalDriveReview": {
      "version": 1,
      "source": "IDEA_LAB_DRIVE_CANONICAL",
      "hashBasis": "texto_UTF8_devuelto_por_Drive",
      "unit": "characters",
      "totalUnits": 153219,
      "sha256": "2aba7b05685eed2c27cc9202c9569f6f6248ea1c824084612489cda524475eb9",
      "readbackVerified": true,
      "batches": [
        {
          "start": 0,
          "end": 3550,
          "sha256": "c2632775f45ea7b347223c7933da103225063aace62e734184e1d6ea2b034eaf",
          "readAt": "2026-12-13",
          "method": "Lectura directa del TXT descargado de Drive institucional y comprobado byte a byte; sin minutaje.",
          "findings": "Primera extracción de entidades y atribuciones del pasaje: «Introducción y 1984», parábola del lápiz."
        }
      ]
    }
  }
];

 const base = "https://idealab2026.github.io";
 function position(date) {
  const [year, month, day] = date.split("-").map(Number);
  if (!month) return year;
  const start = Date.UTC(year, 0, 1);
  return year + (Date.UTC(year, month - 1, day || 1) - start) / (Date.UTC(year + 1, 0, 1) - start);
 }
 const entries = records.map((book, index) => {
  const {slug, title, author, publication, canonicalDriveReview: review} = book;
  const id = "libro-" + slug;
  const sourceUrl = base + "/biblioteca-montecristo/?libro=" + slug;
  const authorId = "autor-" + slug;
  const reviewedUnits = review.batches.at(-1).end;
  const progress = global.IdeaLabBookChapters?.measure(slug, review) || {
   reviewedUnits, totalUnits: review.totalUnits,
   textCoverage: Math.round(10000 * reviewedUnits / review.totalUnits) / 100,
   supplementalSections: book.supplementalSections||0
  };
  const mentions = book.entities.map((entity) => ({...entity, id: id + "-" + entity.id, source: sourceUrl}));
  return {
   ...book, book: true, id, order: 1000 + index, type: "Libro", creator: author, participants: [], sourceUrl, progress,
   entityGraph: {
    metadata: {id, title},
    nodes: [
     {id, name: title, kind: "Obra", subtitle: author, note: publication.description, source: sourceUrl},
     {id: authorId, name: author, kind: "Persona", subtitle: "Autoría", source: publication.url},
     ...mentions
    ],
    edges: [{
     id: id + "-autoria", a: authorId, b: id, type: "Autoría", confidence: "documentado",
     note: author + " figura en la publicación de la obra.", source: publication.url
    }, ...mentions.map((entity) => ({
     id: entity.id + "-mencion", a: id, b: entity.id, type: "Mención en la obra", confidence: "documentado",
     note: entity.note, source: sourceUrl, claimStatus: "mencion_en_obra"
    })), ...(book.relationships||[]).map((relation) => ({
     ...relation, id: id + "-" + relation.a + "-" + relation.b, a: id + "-" + relation.a, b: id + "-" + relation.b,
     confidence: "documentado", claimStatus: "hecho_verificado_independiente"
    }))]
   },
   timeline: {
    id: "study-" + id, t: "Publicación de «" + title + "»", c: "Literatura", y: position(publication.date),
    d: publication.description, p: publication.countries,
    canonicalEventId: publication.canonicalEventId, duplicateEventIds: publication.duplicateEventIds,
    investigation: {
     status: "hecho_documentado", date: publication.date, datePrecision: publication.precision,
     sourceUrl, confirmedBy: {label: publication.label, url: publication.url}, relatedTelarana: [id], bookSourceId: id
    }
   }
  };
 });
 global.IdeaLabBibliography = entries;
})(window);
