# IDEA LAB · Medición de las webs públicas

GitHub Pages sirve un script institucional con integridad SHA-384. Se añade al empaquetar el HTML de la portada, La Telaraña y sus secciones públicas, la Biblioteca, la cronología, ICSA y el explorador. Los demás proyectos del mismo dominio fijan la misma versión. Los lectores protegidos, editores, páginas privadas, iframes y ficheros de datos quedan excluidos.

## Qué se cuenta

Una vista corresponde a la apertura visible de una página pública o al cambio de sección reconocida de una aplicación. Una entrada corresponde a una vista desde fuera del dominio o sin referencia, excluidas recargas y navegación histórica detectables. Las visitas directas pueden incluir navegaciones con la referencia oculta. La navegación interna suma vistas. Ninguna de estas medidas identifica a personas únicas.

El cliente clasifica la procedencia y el dispositivo en categorías amplias. No transmite la URL, el título, identificadores, enlaces de origen, consultas, filtros ni texto. Los navegadores de uso interno pueden guardar voluntariamente una marca local para distinguir sus visitas dentro del total. Se envía solo la categoría, sin identificar el navegador. El contador únicamente consulta esa marca y no usa cookies. Si el almacenamiento está bloqueado, los datos quedan sin clasificar. Las visitas anteriores también se conservan sin atribución. La categoría se refiere al navegador y puede diferir de quién lo usa. Se omite la medición con Global Privacy Control, Do Not Track o automatización detectada. Los bloqueadores, las cuotas del servicio y el tráfico automatizado pueden afectar a la cobertura. La declaración pública de medición está en el pie de la portada.

## Límites de publicación

El destino de escritura de Google Apps Script es público. Solo acepta códigos de categorías. El acceso a las estadísticas y el proyecto de recuentos pertenecen exclusivamente a la cuenta institucional. Ningún artefacto de Pages debe contener informes de audiencia, direcciones privadas, claves de lectura ni datos de visitantes. La comprobación de extremo a extremo usa el parámetro `il_prueba=1` y una señal independiente que no incrementa los recuentos.

La página de preferencias carece de contador. La marca es una preferencia de clasificación, sin acceso a los datos. Como ocurre con cualquier contador anónimo, una señal artificial puede falsear la clasificación.

Para publicar otra versión se conserva el activo anterior hasta migrar todos los consumidores. Actualizar la integridad del script en cada sitio y comprobar el acceso de escritura, los lectores aislados y la denegación de lectura anónima.

## Validación

```sh
node --test scripts/test_stats_ui.mjs
python3 -m unittest discover -s scripts -p 'test_traffic.py' -v
python3 scripts/validate_public.py
```
