# LA TELARAÑA DE LAS IDEAS — protocolo editorial (08-12-2026)

## Límites arquitectónicos
- La Telaraña de entidades y la Telaraña de ideas son **dos espacios de primer nivel, con dos grafos independientes**. No añadir las ideas como nuevo tipo de entidad ni como nodos en el orbe de entidades.
- Ruta pública de ideas: /la-telarana/ideas/. Modelo editorial: la-telarana/ideas/data.js; interfaz: la-telarana/ideas/index.html.
- El nexo entre ambas redes es la procedencia común (ID Fxx, pasaje o referencia), nunca la identidad de nodos. Una idea puede mencionar actores o hechos, pero no se convierte en entidad. Los identificadores idea-NNNN y r-NNNN son estables.

## Modelo epistémico
1. Cada nodo representa una **proposición atómica, pregunta contrastable o concepto**, con título, formulación completa, dominio, clase, estado, procedencia y cuestión a comprobar. No comprimir tesis incompatibles en un solo nodo.
2. Una tesis anotada durante una lectura es una *afirmación registrada*, no una verdad. Si libro, autor o página son desconocidos, dejarlos expresamente sin identificar. Nunca inventar citas.
3. Distinguir origen nota_de_lectura, desglose_editorial, contraste_editorial, protocolo_analitico y futuras fuente_primaria/fuente_secundaria. Origen no equivale a validación.
4. Estados: sin_contrastar (hipótesis), marco_analitico (concepto de trabajo), pregunta, criterio; contrastada, refutada o indeterminada solo después de revisión documental con evidencia identificable. No transformar automáticamente muchos testimonios repetidos en prueba de una tesis.
5. Cada relación tiene origen, destino, tipo y **razón explícita**. Distinguir apoyo, objeción, supuesto, derivación, ejemplo y requisito probatorio. Una relación conceptual no se presenta como verificación ni como causalidad.
6. Si una fuente atribuye una afirmación a alguien, registrar *quién la expresa* sin convertirla en postura de IDEA LAB ni en hecho. Incorporar, cuando existan, objeciones relevantes y casos que podrían falsar la tesis.

## Integración con fuentes Fxx
- La lectura canónica y la revisión por lotes se rigen por ../AGENTS.md: abrir el texto original en Drive de IDEA LAB, comprobar procedencia, cobertura, rangos y hashes; **no sustituir por el grafo de entidades, snippets, resúmenes ni la web**.
- En cada nuevo lote de una fuente se pueden proponer ideas para esta red, en una etapa **separada de la extracción de entidades**.
- Antes de declarar una evidencia asociada a un nodo o relación, registrar como mínimo: sourceId "Fxx", anchor (tiempo exacto o rango de caracteres/segmentos auditado), verifiedFromCanonical true, fecha de lectura y explicación del respaldo o contradicción. La validación no presume que una fuente sea cierta: solo acredita que la fuente contiene esa afirmación.
- Los identificadores, URLs y transcripciones privadas de Drive no se publican en data.js. Los datos públicos exponen ID Fxx, descripción editorial y, cuando proceda, URL pública del material original, sin detalles privados.
- No subir el porcentaje de cobertura de una fuente por extraer ideas. No sumar ideas propuestas a contadores de entidades. No generar vínculos por simple similitud semántica sin revisión humana/editorial.
- Evitar duplicados mediante proposición normalizada y ámbito. Las versiones compatibles se unen con procedencias múltiples; los enunciados realmente distintos o contradictorios siguen separados.
- Tras una revisión efectiva, crear o actualizar nodos y relaciones; ejecutar node scripts/test_telarana_ideas.mjs, validar despliegue de Pages y comprobar que el catálogo apunta al recurso correcto.

## Estado inicial
- 7 ideas, 8 relaciones conceptuales. La tesis inicial sobre lenguaje político y atribución a la izquierda es una **hipótesis de lectura sin localización bibliográfica**.
- **0 evidencias Fxx enlazadas** inicialmente. La extracción retrospectiva de ideas de todas las fuentes ya analizadas no se ha ejecutado. No representar el grafo como si ya la hubiera realizado.
- La web es de consulta pública. Los cambios persistentes se hacen en el repositorio de IDEA LAB; no existe un editor web con guardado.

## Análisis secuencial de ideas — desde 08-12-2026
- El catálogo de ideas consume el catálogo público de fuentes común (../source-catalog-public.js). Las entradas duplicadas heredan el avance de su fuente canónica. No mantener dos catálogos divergentes ni copiar el porcentaje de entidades.
- Guardar cobertura conceptual en data.js, campo sourceProgress por ID Fxx, independientemente de progreso-fuentes.json. Usar lectura canónica de Drive, hash SHA-256 del texto UTF-8 y lotes contiguos semiabiertos; calcular el porcentaje como suma de unidades revisadas / total de unidades. En TXT minutado, el hash de lote se calcula con las líneas de segmentos unidas con LF sin LF final.
- Completar F01 antes de empezar F02, y así sucesivamente por orden canónico. Al continuar, retomar el último índice end auditado, verificar el hash y el total del original; no repetir lotes ni avanzar sin lectura efectiva. Si cambia el original, reconciliar antes de proseguir. El cierre del texto no equivale a contraste audiovisual o factual.
- Las referencias de ideas y relaciones incluyen sourceId, anchor, segmentRange o characterRange, readAt, role, description, verifiedFromCanonical y, si está identificado, speaker. La atribución textual no valida la tesis; los ejemplos discursivos tampoco acreditan intención. No publicar la transcripción ni los identificadores privados.
- Primer lote auditado: F01 [0,302) de 4146 segmentos, 7,28 % (hasta 00:10:46), 8 ideas nuevas y 14 relaciones conceptuales. Siguiente índice: 302. El grafo de entidades y su progreso no se modifican.

## Módulo de correcciones F84 (13-12-2026)
- `data.js` sigue siendo el modelo base. `data-f84-review.js` añade los nodos y enlaces de la auditoría retrospectiva de Sapiens al mismo grafo, después de cargar el base. Sus IDs estables usan el prefijo `idea-f84-qa-` / `r-f84-qa-` para evitar colisiones con la secuencia numérica. El módulo se incluye en la web y en las mismas pruebas de integridad; no crea una tercera red ni modifica cobertura. Revisar ambos archivos al deduplicar ideas o consolidar datos.
- Distinguir cobertura textual de QA de extracción: la primera puede ser 100 % mientras la segunda permanece abierta. No certificar exhaustividad por el número de nodos.

## Ficción literaria — F83 (14-12-2026)
- Una escena puede motivar una idea filosófica, psicológica, ética, social o narrativa, no demostrarla. Usar `marco_analitico` para análisis y `interpretacion_literaria` para referencia; distinguir narración, personaje e interpretación. Las generalizaciones requieren contraste independiente. Los vínculos con otras fuentes son ejemplos o analogías, no validación.
- El encargo específico de F83 permite revisar esta obra por capítulos independientemente de las demás fuentes. Usar `data-f83-review.js` después del grafo base y de otros módulos, IDs `idea-f83-*` y `r-f83-*`.

## Ritmo de análisis de F83 (14-12-2026)
- Lotes ordinarios de cinco capítulos, cada uno con anclas y hash individuales, deduplicación y ampliación de ideas previas, y un único commit conjunto. No certificar capítulos no leídos.

## Edición desde la hoja de La Telaraña

Aplicar el protocolo «Altas y análisis visuales desde la hoja editorial» del directorio superior. Buscar primero en Índice de ideas e Ideas. Mantener una fila por proposición en Ideas, una por conexión conceptual en Vínculos y una por cada pasaje, con ID estable y atribución. Usar la misma referencia si la idea reaparece en otra fuente y añadir un pasaje independiente. No duplicar el concepto en los módulos históricos. Comprobar ambas ideas de cada conexión, el filtro por fuente y el enlace al tramo publicado. La publicación añade los datos al grafo en la distribución estática. La cobertura de lectura se audita por separado.
