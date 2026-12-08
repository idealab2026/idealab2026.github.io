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
