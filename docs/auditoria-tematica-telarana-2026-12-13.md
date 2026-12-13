# Auditoría temática de la Telaraña de Entidades

13 de diciembre de 2026. La referencia anterior es el commit `a9cef509fdc4e588997c5b57446127731e801b21`. Se reconstruyó la carga de producción y se evaluó el tema principal de cada ficha canónica, incluidas las incorporaciones F01 a F92 y las capas documentales. El inventario contiene 3.255 entidades, 5.291 enlaces y 104 entradas de procedencia. Hay 536 identificadores alternativos resueltos por la carga. Los 92 números públicos incluyen nueve libros. F92 figura en el catálogo sin entidades incorporadas en este corte. F36, F46 y F65 remiten a F04, F45 y F42.

[Inventario de todas las entidades y sus decisiones](./auditoria-tematica-telarana-2026-12-13.tsv). Se puede filtrar la columna «Reclasificada» para consultar los 1.325 cambios. Cada fila incluye ID, tipo documental original, fuentes, tema anterior, tema resultante y criterio. La decisión temática considera identidad, función y época, y usa el alcance del expediente para clasificar la fuente y sus documentos. Los casos con varias adscripciones se resuelven según la función relevante en la ficha. Las notas y alegaciones de las entrevistas quedan fuera de las reglas automáticas.

## Distribución

| Tema | Antes | Después | Variación |
| --- | ---: | ---: | ---: |
| Inteligencia | 122 | 153 | +31 |
| Oriente Medio | 195 | 199 | +4 |
| España | 240 | 630 | +390 |
| Historia | 1.238 | 1.283 | +45 |
| Iglesia y Vaticano | 140 | 139 | -1 |
| Tecnología | 33 | 108 | +75 |
| Finanzas y poder | 76 | 176 | +100 |
| Política internacional | 1.211 | 170 | -1.041 |
| Ciencia y salud | 0 | 58 | +58 |
| Cultura y medios | 0 | 141 | +141 |
| Sociedad e instituciones | 0 | 198 | +198 |
| Tema por revisar | 0 | 0 | 0 |
| **Total** | **3.255** | **3.255** | **0** |

Política internacional pasa de **1.211 a 170** entidades, del 37,2 % al 5,2 %. 1.061 fichas salen de esa comunidad y 20 entran. Otras 1.930 fichas mantienen su tema original. El tema principal es único, por lo que un personaje histórico o un periodista que aparezca en una entrevista internacional puede pertenecer a Historia o Cultura y medios.

## Segunda revisión del 13 de diciembre

El [primer corte](https://github.com/idealab2026/idealab2026.github.io/blob/6bb6d3934d95c2ce4d7b2e2da3dd3d9a6beaecab/docs/auditoria-tematica-telarana-2026-12-13.tsv) dio 138 entidades en Política internacional, distribuidas en 40 fuentes, y cinco temas pendientes. El segundo examen modifica 45 decisiones, entre ellas las cinco pendientes. **32 fichas pasan a Política internacional**, ahora presente en 45 fuentes numeradas. Se cuentan fichas distintas, aunque una misma ficha pueda pertenecer a varias fuentes. Permanecen 3.255 entidades y 5.291 enlaces. La asignación de tema de la mención a «Robert Zasler» se apoya únicamente en el contexto. La identidad sigue abierta.

Se revisaron las representaciones con nombres distintos de la misma institución, persona o acontecimiento. Por ejemplo, las dos fichas sobre la invasión de Ucrania de 2022, las de Mohamed VI y las del OIEA se clasifican ahora igual. También se recuperaron responsables de Exteriores, la negociación del islote de Perejil y la integración europea de [Jean Monnet](https://european-union.europa.eu/principles-countries-history/eu-pioneers/jean-monnet_en). Se distinguió el mandato de los organismos multilaterales de los asuntos regionales tratados en sus documentos. El inventario indica el motivo de cada cambio.

### Qué ocurrió con los recuentos en pantalla

La captura mostraba 2.197 entidades, 3.456 enlaces, 535 temas por revisar y cinco fichas en Política internacional con todos los filtros abiertos. Una carga pública independiente con la auditoría activada mostró 2.616 entidades y avisó de que faltaban 26 módulos. En otra comprobación, 49 de 129 recursos llegaron con cero bytes. El navegador aceptaba módulos vacíos y el mapa sumaba las fuentes disponibles. Sin el registro de temas, el clasificador provisional sustituía las decisiones revisadas. No se dispone del registro de red de la sesión de la captura para identificar sus descargas concretas.

La publicación agrupa los 126 scripts autorizados en cuatro bloques con verificación SHA-384. El navegador vuelve a solicitar los bloques fallidos y comprueba los módulos, el registro temático y los totales reconstruidos al publicar antes de habilitar la vista. Los números esperados se calculan para cada versión. Una carga incompleta persistente muestra un aviso y permite reintentar. Las pruebas en navegador cubrieron respuesta vacía, contenido alterado, fallo persistente y recuperación manual. El contenido alterado no se ejecutó.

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
| Juan Ramón Serrat Cuenca-Romero · F69 | Política internacional. La [ficha de La Moncloa](https://www.lamoncloa.gob.es/consejodeministros/referencias/paginas/2010/refc20100820.aspx) y [El País en 1991](https://elpais.com/diario/1991/01/15/espana/663894008_850215.html) permiten identificar al cónsul de Jerusalén. La intervención relatada sigue sin corroborar. |
| Manuel Llamas Fernández · F69 | España. El [nombramiento publicado en el BOE](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-25781) coincide en nombre, graduación y función. La alegación sobre Ceuta sigue sin prueba independiente. |
| Christian Poulin · F03 | España. El caso de Níjar identifica al empresario belga. Se conserva la grafía de [Servimedia](https://www.servimedia.es/noticias/empresario-belga-muere-disparo-almeria/1410796551) y [El País](https://elpais.com/diario/1992/11/14/espana/721695612_850215.html) frente a «Paulin» en la transcripción. |
| Elizabeth Lane · F29 | Cultura y medios. La presentación del fragmento coincide con el [programa original](https://tuckercarlson.com/tucker-show-elizabeth-lane-073126). Se reconoce el nombre público sin inferir identidad legal ni afiliaciones. |
| «Robert Zasler» · F69 | Oriente Medio por el relato sobre acreditaciones en Israel. [JTA](https://www.jta.org/archive/avi-pazner-named-envoy-t-oitaly) identifica al portavoz de Shamir en 1991 y el [archivo del International Relations Council](https://files.shsmo.org/manuscripts/kansas-city/K0095.pdf#page=29) recoge al director de la oficina de prensa en 1990. Ninguno permite resolver la grafía. Se conserva la mención sin equipararla a otra persona. |

Se releyeron las tres transcripciones institucionales. F03 sitúa la variante en 01:16:06–01:16:14 y F29 contiene las dos formas en 00:06:53–00:07:00 y 00:22:11–00:22:14. Son marcas de subtítulos automáticos. F69 carece de minutaje y conserva los localizadores de texto 30395, 36258 y 91454. La revisión no modifica porcentajes, fechas de la cronología ni niveles de evidencia.

## Validaciones

- Se comparó la reconstrucción íntegra del grafo anterior y el posterior. Ambas conservan las 3.255 identidades, 5.291 enlaces, sus notas, fuentes, biografías y evidencias. Se conserva la procedencia de las notas y el grado de evidencia de los enlaces. Las cinco fichas incluyen ahora el contraste de identidad. En F29 se precisó la descripción del vínculo editorial con el programa.
- El control permanente reconstruye la carga real. Exige una decisión válida para cada ID, detecta revisiones huérfanas y conflicto entre alias, comprueba los filtros y detecta concentraciones de Política internacional sin justificación individual. Las altas o cambios futuros a esa categoría exigen una justificación específica. Se ejecuta en las solicitudes de cambio y antes de publicar en Pages.
- Se ejecutaron las pruebas de las seis geometrías 3D, densidad y resoluciones, la vista 2D, filtros, búsqueda, listado desplazable, independencia del grafo de ideas, auditoría de carga y privacidad. Se ajustó la separación de marcadores de Galaxia en pantallas estrechas para conservar su legibilidad con el inventario actual. Se reprodujeron las mismas 17 discrepancias editoriales de F70–F74 que presenta el commit base. Quedan registradas en el paso de seguimiento existente. La comprobación de publicación se realiza en las vistas de Pages y con sus archivos servidos.

## Desglose por fuente

Las columnas cuentan la pertenencia de las entidades canónicas a cada fuente. Una entidad puede estar en varias filas. En las fuentes duplicadas se usa la pertenencia de la fuente de origen.

| Entrada | Procedencia heredada | Entidades | Política internacional antes | Política internacional después | Reclasificadas |
| --- | --- | ---: | ---: | ---: | ---: |
| F01 | — | 116 | 6 | 5 | 40 |
| F02 | — | 68 | 44 | 6 | 47 |
| F03 | — | 99 | 67 | 7 | 69 |
| F04 | — | 73 | 8 | 0 | 13 |
| F05 | — | 225 | 209 | 0 | 221 |
| F06 | — | 53 | 41 | 0 | 46 |
| F07 | — | 25 | 10 | 1 | 19 |
| F08 | — | 10 | 4 | 1 | 5 |
| F09 | — | 36 | 14 | 2 | 15 |
| F10 | — | 18 | 7 | 4 | 4 |
| F11 | — | 31 | 18 | 0 | 20 |
| F12 | — | 10 | 1 | 0 | 4 |
| F13 | — | 23 | 13 | 0 | 13 |
| F14 | — | 22 | 17 | 7 | 11 |
| F15 | — | 8 | 8 | 8 | 0 |
| F16 | — | 28 | 18 | 14 | 10 |
| F17 | — | 22 | 15 | 15 | 6 |
| F18 | — | 46 | 27 | 15 | 16 |
| F19 | — | 29 | 19 | 15 | 10 |
| F20 | — | 33 | 13 | 8 | 9 |
| F21 | — | 53 | 34 | 25 | 16 |
| F22 | — | 19 | 10 | 7 | 8 |
| F23 | — | 41 | 27 | 20 | 11 |
| F24 | — | 32 | 20 | 12 | 11 |
| F25 | — | 20 | 14 | 5 | 10 |
| F26 | — | 11 | 7 | 1 | 7 |
| F27 | — | 8 | 5 | 1 | 5 |
| F28 | — | 13 | 10 | 4 | 8 |
| F29 | — | 16 | 13 | 1 | 13 |
| F30 | — | 16 | 13 | 12 | 2 |
| F31 | — | 7 | 6 | 5 | 1 |
| F32 | — | 18 | 17 | 10 | 7 |
| F33 | — | 18 | 0 | 0 | 2 |
| F34 | — | 19 | 0 | 0 | 0 |
| F35 | — | 14 | 13 | 3 | 10 |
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
| F61 | — | 58 | 33 | 1 | 53 |
| F62 | — | 33 | 0 | 2 | 3 |
| F63 | — | 38 | 0 | 0 | 2 |
| F64 | — | 45 | 0 | 0 | 0 |
| F65 | F42 | 39 | 0 | 0 | 2 |
| F66 | — | 41 | 0 | 0 | 3 |
| F67 | — | 160 | 0 | 0 | 8 |
| F68 | — | 105 | 0 | 0 | 1 |
| F69 | — | 116 | 23 | 6 | 36 |
| F70 | — | 105 | 0 | 0 | 3 |
| F71 | — | 28 | 0 | 0 | 1 |
| F72 | — | 30 | 0 | 2 | 15 |
| F73 | — | 130 | 1 | 7 | 45 |
| F74 | — | 28 | 0 | 1 | 2 |
| F75 | — | 124 | 86 | 28 | 67 |
| F76 | — | 195 | 33 | 10 | 41 |
| F77 | — | 97 | 28 | 17 | 32 |
| F78 | — | 109 | 27 | 0 | 44 |
| F79 | — | 73 | 16 | 3 | 24 |
| F80 | — | 30 | 8 | 4 | 8 |
| F81 | — | 36 | 7 | 2 | 11 |
| F82 | — | 36 | 5 | 2 | 7 |
| F83 | — | 4 | 4 | 0 | 4 |
| F84 | — | 115 | 107 | 1 | 106 |
| F85 | — | 58 | 53 | 1 | 54 |
| F86 | — | 88 | 79 | 10 | 69 |
| F87 | — | 37 | 35 | 0 | 35 |
| F88 | — | 100 | 95 | 8 | 88 |
| F89 | — | 3 | 3 | 0 | 3 |
| F90 | — | 4 | 4 | 0 | 4 |
| F91 | — | 3 | 2 | 0 | 2 |
| F92 | — | 0 | 0 | 0 | 0 |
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
