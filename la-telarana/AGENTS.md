# LA TELARAÑA — norma obligatoria de procedencia (05-12-2026)

- Alta de nuevas fuentes: primero extraer o recibir la transcripción, guardarla junto a las demás en la carpeta canónica de Drive y verificar su contenido por lectura de vuelta. Solo después iniciar su análisis e incorporación a La Telaraña y la línea del tiempo. Un documento vacío no acredita que la transcripción esté disponible.
- Fuente canónica: transcripciones originales de la cuenta institucional IDEA LAB en Google Drive, carpeta de la fuente y TXT minutado si existe. El archivo de Drive se debe abrir y leer DIRECTAMENTE en cada lote. El texto sin minutaje solo sirve si es el original disponible; registrar esa limitación y no inventar tiempos. No sustituir por HappyScribe, web, memoria, resúmenes ni el grafo.
- Fuentes externas: exclusivamente contraste independiente o localización auxiliar. Distinguir declaraciones, documentos, hechos, resoluciones, hipótesis y ausencia de corroboración.
- Antes de incrementar cobertura, verificar identidad, hash SHA-256 del texto UTF-8 devuelto por Drive, unidad y extensión total; registrar rangos de índices cero-based, semiabiertos, contiguos, hash de cada lote y fecha de lectura. El hash del lote TXT se calcula sobre líneas de segmentos unidas con LF, sin LF final; para texto sin tiempos, sobre la subcadena de caracteres UTF-16 indicada. Extraer entidades, relaciones, declaraciones e hitos y dejar pendientes expresamente.
- Registrar en sourceCatalog.entries[N].canonicalDriveReview: version=1, source=IDEA_LAB_DRIVE_CANONICAL, sha256, hashBasis=texto_UTF8_devuelto_por_Drive, unit=caption_segments o characters, totalUnits, readbackVerified=true, batches con start/end/sha256/readAt/method/findings. Para TXT minutado usar además strictAudit y timecodedTranscriptSha256; para texto no minutado usar textAudit. El registro público contiene solo huellas y contadores: NUNCA URLs, IDs privados ni transcripciones completas.
- No incrementar cobertura por número de entidades, tiempo de vídeo, mera descarga, coincidencias léxicas o estimaciones. El indicador publicado debe ser la cobertura de segmentos o caracteres efectivamente revisados. La QA audiovisual y editorial integral son dimensiones distintas.
- Los registros previos se conservan como trabajo histórico no certificado cuando no tienen prueba canónica. Reconciliar desde el primer rango no auditado; no avanzar el cursor histórico hasta cubrirlo. No borrar contrastes válidos. El 100 % textual no significa que todas las afirmaciones sean verdaderas ni que el audio haya sido verificado.
- Antes de publicar: sincronizar grafo, cronología y progreso, ejecutar validaciones, comprobar despliegue. Si Drive no se puede leer, declarar bloqueo y mantener porcentaje.

Esta norma se aplica a todas las fuentes y agentes, incluidas las automatizaciones. La validación CI verifica consistencia y exige el registro de procedencia; no puede comprobar por sí sola que una lectura humana o de agente haya ocurrido ni acceder al Drive privado.

## Taxonomía de entidades (08-12-2026)
- Los tipos generales del grafo y del esquema local son una taxonomía cerrada de 15 categorías como máximo, definida en `source-filter.js` (`entityTypes` y `entityType`). No generar nuevos tipos generales por fuente.
- Conservar `node.kind` como subtipo documental original; no modificar identificadores, relaciones, evidencia, ni procedencia para agrupar entidades. Los subtipos nuevos se asignan a una categoría existente; los no reconocidos quedan en `Otro` hasta su revisión. La categoría no determina el nivel de evidencia ni implica que una hipótesis o alegación sea un hecho.


## Tema principal de las entidades

- Cada entidad publicada requiere una entrada de tema y criterio en `entity-theme-review.js`. Usar el ID canónico después de la carga real. Si la fuente añade un alias, conservar la decisión de la identidad canónica y resolver explícitamente cualquier discrepancia.
- Clasificar por identidad, función y contexto. España se refiere aquí a instituciones, política y asuntos públicos españoles. Política internacional corresponde a relaciones exteriores, diplomacia y cooperación o seguridad internacional. Una mención en una fuente geopolítica por sí sola no determina el tema de una persona.
- Para un alta o cambio a Política internacional, añadir una justificación específica al criterio después de «: ». Los casos cuya identidad o contexto no permiten una decisión se marcan como `pendiente` con el criterio de la incertidumbre.
- Ejecutar `node scripts/test_telarana_themes.mjs` antes de publicar fuentes nuevas. El control verifica cobertura, coherencia tras fusionar alias y concentraciones anómalas. El informe de 13/12/2026 explica la distribución y los criterios usados.

## Fuentes de ficción — F83 (14-12-2026)
- Personajes y objetos ficticios con subtipo explícito e identidad delimitada por la obra; no fusionarlos por nombre con referentes reales o de otra obra. Mantener taxonomía general.
- Distinguir referentes históricos/geográficos, acontecimientos narrativos y declaraciones de personajes. Usar `relacion_narrativa` o `declaracion_en_ficcion` con etiqueta Ficción; jamás `hecho_verificado_independiente` por la sola novela. No incorporar sucesos narrativos fechados a la línea histórica. Identificar notas editoriales y exigir contraste externo independiente para hechos históricos.
- Procesar capítulos en orden; el TXT F83 termina en el capítulo 100 y no acredita la integridad de la novela.

## Ritmo de análisis literario (14-12-2026)
- Por decisión del usuario, F83 se procesa en lotes de cinco capítulos consecutivos, con lectura, extracción, rangos y SHA-256 individuales y un commit de conjunto. Reducir lote sólo si la extensión o complejidad impide la revisión efectiva. No inferir el progreso por la cantidad de nodos.

## Método para las vistas de análisis de fuentes

- Aplicar el modelo de F01 «Llaves individuales» a cada nueva vista. Mostrar la transcripción literal en la columna izquierda, respetando sus líneas y minutajes cuando existan. Colocar las fichas del análisis a la derecha. Los resaltados y conectores aparecen al cargar, con las fichas cerradas. Mantener el acceso autorizado al texto de cada fuente, incluidas las vistas privadas de libros protegidos.
- Cada ficha con evidencia delimitada recibe su propio conector. Una flecha corresponde a una sola línea. Una llave abarca todas las líneas necesarias del pasaje. Los pasajes independientes conservan sus propios conectores y los solapamientos usan carriles separados y referencias numeradas. Señalar las palabras literales cuando estén localizadas y marcar el tramo completo cuando la evidencia abarque varias líneas.
- Usar siempre turquesa `#91dedc` para entidades, violeta `#cbb6f2` para ideas y ámbar `#f4bd7d` para relaciones. Aplicar el mismo color al conector, al resaltado y a la ficha de cada referencia. El carril se elige por el solapamiento y el número identifica la ficha. Reutilizar la paleta `--analysis-color-*` de `analisis-fuente/private-view.css`.
- Delimitar el pasaje que sustenta la extracción y explicar en la ficha qué aporta. Si parte de la identificación depende de la ficha del episodio, indicarlo junto a la extracción y explicar el dato que aporta. Distinguir las referencias externas y el contexto editorial. Conservar los minutajes sin pasaje en su apartado de consulta, sin asignarles un conector a la transcripción.
- Mantener en la vista todos los elementos del análisis publicado y comprobar que coincidan sus recuentos. Antes de dar por publicada una vista, verificar desde su enlace normal que el texto señalado y los conectores aparecen sin abrir fichas. Comprobar un pasaje de una línea, uno de varias y un solapamiento cuando la fuente los tenga.
