# Auditoría temática de la Telaraña de Entidades

13 de diciembre de 2026. La referencia anterior es el commit `a9cef509fdc4e588997c5b57446127731e801b21`. Se reconstruyó la carga de producción y se evaluó el tema principal de cada ficha canónica, incluidas las incorporaciones F01 a F91 y las capas documentales. El inventario contiene 3.255 entidades, 5.291 enlaces y 103 entradas de procedencia. Hay 536 identificadores alternativos resueltos por la carga. Los 91 números públicos incluyen nueve libros. F36, F46 y F65 remiten a F04, F45 y F42.

[Inventario de todas las entidades y sus decisiones](./auditoria-tematica-telarana-2026-12-13.tsv). Se puede filtrar la columna «Reclasificada» para consultar los 1.331 cambios. Cada fila incluye ID, tipo documental original, fuentes, tema anterior, tema resultante y criterio. La decisión temática considera identidad, función y época, y usa el alcance del expediente para clasificar la fuente y sus documentos. Los casos con varias adscripciones se resuelven según la función relevante en la ficha. Las notas y alegaciones de las entrevistas quedan fuera de las reglas automáticas.

## Distribución

| Tema | Antes | Después | Variación |
| --- | ---: | ---: | ---: |
| Inteligencia | 122 | 156 | +34 |
| Oriente Medio | 195 | 207 | +12 |
| España | 240 | 633 | +393 |
| Historia | 1.238 | 1.283 | +45 |
| Iglesia y Vaticano | 140 | 139 | -1 |
| Tecnología | 33 | 108 | +75 |
| Finanzas y poder | 76 | 184 | +108 |
| Política internacional | 1.211 | 138 | -1.073 |
| Ciencia y salud | 0 | 61 | +61 |
| Cultura y medios | 0 | 144 | +144 |
| Sociedad e instituciones | 0 | 197 | +197 |
| Tema por revisar | 0 | 5 | +5 |
| **Total** | **3.255** | **3.255** | **0** |

Política internacional pasa de **1.211 a 138** entidades, del 37,2 % al 4,2 %. 1.077 fichas salen de esa comunidad y 4 entran en ella por su función internacional. Las 1.924 fichas restantes conservan su tema anterior. Ciencia y salud, Cultura y medios y Sociedad e instituciones permiten clasificar materias que quedaban mezcladas en los grupos existentes. Tema por revisar identifica los casos de incertidumbre. Se conserva la taxonomía de tipos documentales.

## Causas y correcciones

- La carga de determinados perfiles asignaba `topic3d: "global"` de origen. Además, el clasificador terminaba en ese mismo valor para cualquier ficha sin coincidencia. El registro explícito por ID canónico prevalece ahora sobre la clasificación automática. Un `global` legado necesita evidencia temática positiva en el nombre, subtítulo o tipo para servir como inferencia provisional. Cuando falta contexto el resultado provisional es Tema por revisar.
- Al fusionar apariciones, la primera ficha podía conservar una etiqueta heredada. Hay 149 identidades con etiquetas temáticas previas discrepantes en los módulos fuente. La resolución parte de la identidad canónica, admite una decisión explícita coincidente de un alias y detecta decisiones incompatibles. En producción, el ID canónico resuelve la prioridad. Un alias con decisiones incompatibles y sin decisión canónica queda por revisar. La prueba permanente señala todas las incompatibilidades.
- X (Twitter) tiene dos IDs históricos con nombres normalizados equivalentes. Ambos quedan en Tecnología. Las fichas se conservan y este caso forma parte de la prueba de regresión.
- El selector, el mapa 3D, la vista 2D y el listado de entidades usan la misma clasificación. Se combina con los filtros de fuente y tipo. La Telaraña de Ideas conserva su conjunto de datos y su clasificación conceptual.

## Casos con más de una lectura

| Ficha | Decisión y motivo |
| --- | --- |
| Al-Mutamán de Zaragoza, F76 | Historia. Su papel en la taifa medieval es el contexto de la ficha. Su faceta matemática está documentada. [Ayuntamiento de Zaragoza](https://zaragoza.es/sede/servicio/arte-publico/156) |
| José Manuel Albares y Rafael Dezcallar, F77 | Política internacional. En esas fichas el contexto principal es la función diplomática española. [Ministerio de Asuntos Exteriores](https://exteriores.gob.es/es/Ministerio/Ministro/Paginas/index.aspx) · [Portal de Transparencia](https://transparencia.gob.es/servicios-buscador/contenido/curriculums.htm?fcAct=Mon+Sep+27+10%3A16%3A27+CEST+2021&id=CV_6491&lang=eu) |
| Resolución 181 de la ONU, F56 | Oriente Medio. El documento se incorpora por la partición de Palestina y su contexto regional. |
| Gordon Moore y Bell Labs, F88 | Tecnología. Las fichas se incorporaron por el desarrollo de los semiconductores y la electrónica. |
| Homo sapiens, F84 | Ciencia y salud. Su tipo y contexto son biológicos. |
| Robert Zasler, Juan Serrat, Manuel Llamas, Christian Poulin y Elizabeth Lane | Tema por revisar. Las fichas contienen grafías o identificaciones cuya incertidumbre impide fijar un tema principal. Se conservaron todos sus documentos y vínculos. |

## Validaciones

- Se comparó la reconstrucción íntegra del grafo anterior y el posterior. Ambas conservan las 3.255 identidades, 5.291 enlaces, sus notas, fuentes, biografías y evidencias. La única diferencia de datos reconstruidos fuera del registro editorial es la retirada del `global` automático de los perfiles.
- El control permanente reconstruye la carga real. Exige una decisión válida para cada ID, detecta revisiones huérfanas y conflicto entre alias, comprueba los filtros y detecta concentraciones de Política internacional sin justificación individual. Las altas o cambios futuros a esa categoría exigen una justificación específica. Se ejecuta en las solicitudes de cambio y antes de publicar en Pages.
- Se ejecutaron las pruebas de las seis geometrías 3D, densidad y resoluciones, la vista 2D, filtros, búsqueda, listado desplazable, independencia del grafo de ideas, auditoría de carga y privacidad. Se ajustó la separación de marcadores de Galaxia en pantallas estrechas para conservar su legibilidad con el inventario actual. Se reprodujeron las mismas 17 discrepancias editoriales de F70–F74 que presenta el commit base. Quedan registradas en el paso de seguimiento existente. La comprobación de publicación se realiza en las vistas de Pages y con sus archivos servidos.

## Desglose por fuente

Las columnas cuentan la pertenencia de las entidades canónicas a cada fuente. Una entidad puede estar en varias filas. En las fuentes duplicadas se usa la pertenencia de la fuente de origen.

| Entrada | Procedencia heredada | Entidades | Política internacional antes | Política internacional después | Reclasificadas |
| --- | --- | ---: | ---: | ---: | ---: |
| F01 | — | 116 | 6 | 5 | 40 |
| F02 | — | 68 | 44 | 4 | 47 |
| F03 | — | 99 | 67 | 3 | 69 |
| F04 | — | 73 | 8 | 0 | 13 |
| F05 | — | 225 | 209 | 0 | 221 |
| F06 | — | 53 | 41 | 0 | 46 |
| F07 | — | 25 | 10 | 1 | 19 |
| F08 | — | 10 | 4 | 1 | 5 |
| F09 | — | 36 | 14 | 1 | 14 |
| F10 | — | 18 | 7 | 4 | 4 |
| F11 | — | 31 | 18 | 0 | 20 |
| F12 | — | 10 | 1 | 0 | 4 |
| F13 | — | 23 | 13 | 0 | 13 |
| F14 | — | 22 | 17 | 7 | 11 |
| F15 | — | 8 | 8 | 8 | 0 |
| F16 | — | 28 | 18 | 12 | 8 |
| F17 | — | 22 | 15 | 13 | 4 |
| F18 | — | 46 | 27 | 14 | 15 |
| F19 | — | 29 | 19 | 14 | 11 |
| F20 | — | 33 | 13 | 8 | 9 |
| F21 | — | 53 | 34 | 24 | 16 |
| F22 | — | 19 | 10 | 6 | 7 |
| F23 | — | 41 | 27 | 19 | 11 |
| F24 | — | 32 | 20 | 12 | 11 |
| F25 | — | 20 | 14 | 3 | 12 |
| F26 | — | 11 | 7 | 1 | 7 |
| F27 | — | 8 | 5 | 1 | 5 |
| F28 | — | 13 | 10 | 4 | 8 |
| F29 | — | 16 | 13 | 1 | 13 |
| F30 | — | 16 | 13 | 12 | 2 |
| F31 | — | 7 | 6 | 5 | 1 |
| F32 | — | 18 | 17 | 10 | 7 |
| F33 | — | 18 | 0 | 0 | 2 |
| F34 | — | 19 | 0 | 0 | 0 |
| F35 | — | 14 | 13 | 0 | 13 |
| F36 | F04 | 73 | 8 | 0 | 13 |
| F37 | — | 30 | 0 | 0 | 0 |
| F38 | — | 45 | 1 | 0 | 2 |
| F39 | — | 29 | 0 | 0 | 2 |
| F40 | — | 18 | 0 | 0 | 0 |
| F41 | — | 15 | 0 | 0 | 0 |
| F42 | — | 39 | 0 | 0 | 2 |
| F43 | — | 13 | 0 | 0 | 0 |
| F44 | — | 34 | 0 | 0 | 0 |
| F45 | — | 41 | 0 | 0 | 1 |
| F46 | F45 | 41 | 0 | 0 | 1 |
| F47 | — | 31 | 0 | 0 | 1 |
| F48 | — | 33 | 0 | 0 | 0 |
| F49 | — | 12 | 0 | 0 | 0 |
| F50 | — | 109 | 1 | 0 | 1 |
| F51 | — | 24 | 1 | 0 | 1 |
| F52 | — | 118 | 1 | 0 | 1 |
| F53 | — | 24 | 0 | 0 | 1 |
| F54 | — | 15 | 0 | 0 | 1 |
| F55 | — | 26 | 0 | 0 | 1 |
| F56 | — | 16 | 1 | 1 | 1 |
| F57 | — | 17 | 0 | 0 | 4 |
| F58 | — | 25 | 0 | 0 | 0 |
| F59 | — | 27 | 1 | 0 | 1 |
| F60 | — | 29 | 0 | 0 | 2 |
| F61 | — | 58 | 33 | 0 | 53 |
| F62 | — | 33 | 0 | 0 | 1 |
| F63 | — | 38 | 0 | 0 | 2 |
| F64 | — | 45 | 0 | 0 | 0 |
| F65 | F42 | 39 | 0 | 0 | 2 |
| F66 | — | 41 | 0 | 0 | 3 |
| F67 | — | 160 | 0 | 0 | 8 |
| F68 | — | 105 | 0 | 0 | 1 |
| F69 | — | 116 | 23 | 5 | 37 |
| F70 | — | 105 | 0 | 0 | 3 |
| F71 | — | 28 | 0 | 0 | 1 |
| F72 | — | 30 | 0 | 0 | 14 |
| F73 | — | 130 | 1 | 1 | 39 |
| F74 | — | 28 | 0 | 0 | 1 |
| F75 | — | 124 | 86 | 26 | 69 |
| F76 | — | 195 | 33 | 4 | 39 |
| F77 | — | 97 | 28 | 13 | 30 |
| F78 | — | 109 | 27 | 0 | 44 |
| F79 | — | 73 | 16 | 2 | 24 |
| F80 | — | 30 | 8 | 3 | 7 |
| F81 | — | 36 | 7 | 1 | 10 |
| F82 | — | 36 | 5 | 1 | 6 |
| F83 | — | 4 | 4 | 0 | 4 |
| F84 | — | 115 | 107 | 1 | 106 |
| F85 | — | 58 | 53 | 1 | 54 |
| F86 | — | 88 | 79 | 8 | 71 |
| F87 | — | 37 | 35 | 0 | 35 |
| F88 | — | 100 | 95 | 7 | 89 |
| F89 | — | 3 | 3 | 0 | 3 |
| F90 | — | 4 | 4 | 0 | 4 |
| F91 | — | 3 | 2 | 0 | 2 |
| extra:f49-candidate | — | 19 | 0 | 0 | 3 |
| archive:onenote | — | 32 | 8 | 6 | 5 |
| extra:archivos-medicos-f7174 | — | 7 | 0 | 0 | 0 |
| extra:mashal-context | — | 6 | 0 | 0 | 0 |
| extra:f48-external | — | 24 | 0 | 0 | 0 |
| extra:dorado-contexto | — | 20 | 4 | 0 | 7 |
| extra:redes-politicas-verificadas | — | 14 | 7 | 1 | 7 |
| extra:hunter-contrastado | — | 3 | 3 | 1 | 2 |
| extra:usaid-programas | — | 36 | 35 | 9 | 26 |
| extra:usaid-doc | — | 12 | 11 | 8 | 3 |
| extra:usaid-rockefeller | — | 12 | 11 | 8 | 4 |
| extra:usaid-rockefeller-ii | — | 11 | 11 | 6 | 5 |
