/* La Telaraña · revisión documental rigurosa de entrevista completa (02:27:28).
   NO es una fuente de verdad: separa relato del invitado, hechos contrastados
   y cuestiones sin probar. Aporta contexto por entidad y por vínculo.
   Se aplica a la base publicada antes de fusionarla con OneNote y otras fuentes. */
(function(){
"use strict";
var d=window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;
if(!d||d.metadata.revision==="v2-exhaustiva-20261109")return;
var base="https://www.youtube.com/watch?v=cmQVMU80ggk";
var blocks={
"kitchen": "Tramo principal: 02:53–15:05 y 2:04:09–2:10:47. Villarejo interviene después de prestar la última palabra en el juicio Kitchen. Sostiene que la operación tuvo una finalidad inicial de inteligencia relacionada con fondos y documentos de Luis Bárcenas, pero que dirigentes del PP habrían intentado aprovecharla para obtener material comprometedor. Aporta su hipótesis sobre las supuestas grabaciones que Bárcenas decía poseer; afirma que no las escuchó ni llegó a verlas. La Fiscalía, por el contrario, describe un operativo parapolicial orientado a sustraer documentos y obstruir la causa de financiación irregular. Las acusaciones y defensas procesales son posiciones enfrentadas, no sentencias firmes. Distinguir los hechos de la investigación, las imputaciones y las explicaciones interesadas del entrevistado.",
"tandem": "Tramo principal: 03:58–16:53 y 55:18–1:11:34. El entrevistado cuestiona la cadena de custodia de sus archivos intervenidos tras su detención de noviembre de 2017; cita alrededor de 14 terabytes, múltiples soportes, peritos, trabajo de descifrado, filtraciones y piezas separadas. Sostiene que no recibió acceso suficiente a materiales defensivos y que terceros accedieron a audios. El alegato es la versión procesal de una parte implicada. Una crónica de las declaraciones periciales de mayo de 2026 indicaba que seguía cifrado aproximadamente el 40% del material, sin acreditar que se hubiera detenido el análisis para ocultar pruebas; ese porcentaje difiere del relato de Villarejo en el podcast. No deducir manipulación de pruebas de una mera discrepancia sobre descifrado.",
"cataluna": "Tramo principal: 20:41–21:33, 29:05–31:17 y 1:04:39–1:11:34. Villarejo relata sus investigaciones sobre el independentismo catalán y la familia Pujol: contactos en Europa, seguimiento de estructuras patrimoniales en México y Argentina, presuntas mediaciones internacionales y fuentes de información privadas. También cita a Javier de la Rosa y la llamada Operación Cataluña. La conversación mezcla actividades policiales que pueden documentarse, recuerdos autobiográficos y acusaciones económicas sobre terceras personas. El material del vídeo no permite validar las supuestas cuentas, sobornos o investigaciones individuales mencionadas.",
"pujol": "Tramo principal: 20:57–21:33 y 30:59–32:53; ampliación en 1:04:39–1:11:34. El invitado vincula el expediente patrimonial de la familia Pujol a un supuesto préstamo de unos 2.000 millones, al Banco Santander y a adquisiciones empresariales, incluidos activos de PRISA. Explica que habría elaborado notas de inteligencia tras viajes a varios países y que parte de la investigación se cerró. No exhibe contratos, documentación bancaria ni resolución judicial que avale la cifra concreta o la tesis de blanqueo expresada. Debe preservarse el carácter de acusación atribuida y no trasladarlo a la ficha bancaria como hecho acreditado.",
"saunas": "Tramo principal: 33:26–47:10 y 1:42:19–1:46:56. Villarejo sostiene que, décadas atrás, ciertos establecimientos se utilizaron como lugares de captación de información por servicios policiales y de inteligencia. Afirma que conoció a un familiar político del presidente como fuente y que hubo dispositivos de grabación; añade sospechas sobre copias y posibles usos de ese material. Relaciona el asunto con una nota que dice haber escrito en 2014 y con un libro elaborado con Joaquín Abad. Son alegaciones sensibles de las que el vídeo no muestra grabaciones, órdenes judiciales ni informes originales. No inferir chantajes ni conductas íntimas de personas identificables sin corroboración independiente.",
"ferraz": "Tramo principal: 03:42–06:41 y 33:26–34:00. El invitado menciona una reunión política en Ferraz y sostiene que sus archivos circularon entre terceros antes de ser presentados o publicados. Su explicación se refiere tanto a grabaciones como a una nota de inteligencia sobre Pedro Sánchez; no documenta íntegramente qué material recibió cada asistente ni su autenticidad. Algunos nombres de asistentes proceden de artículos periodísticos incorporados por separado en el catálogo, y no de identificaciones inequívocas del audio. Distinguir la existencia de una reunión, la entrega de material, sus contenidos y cualquier supuesto delito: son extremos probatorios distintos.",
"primarias": "Tramo principal: 45:49–49:52. Villarejo critica el ascenso de Pedro Sánchez dentro del PSOE y describe, sin presentar contabilidad, una supuesta operativa de financiación de primarias mediante donativos fraccionados y recursos externos. Atribuye a fuentes socialistas informes sobre el carácter y las relaciones del dirigente. La insinuación de que existieran grabaciones utilizadas para presionar a políticos es una hipótesis del entrevistado; la entrevista no prueba la procedencia irregular de fondos ni demuestra acciones de chantaje. No representar una financiación ilícita como vínculo confirmado.",
"escuchas": "Tramo principal: 2:11:21–2:14:24. Villarejo recuerda las denuncias de escuchas de 1994–1995, las investigaciones sobre el CESID y su enfrentamiento con Emilio Alonso Manglano. Ofrece una explicación retrospectiva de determinadas escuchas como protección a Juan Carlos I y describe supuestas conversaciones con responsables de inteligencia. El escándalo de escuchas y sus consecuencias políticas son contexto histórico diferenciable de la interpretación personal del entrevistado sobre objetivos, encargos y motivaciones; éstas no se acreditan mediante la mera entrevista.",
"jano": "Tramo principal: 1:12:39–1:15:06. Villarejo describe el llamado Archivo Jano como fichero de inteligencia heredero de sistemas de información militares, que según él acumuló fichas de personas relevantes. Menciona una supuesta sección denominada «control de togas» y especula acerca de su posible utilización. No exhibe inventarios, documentos desclasificados ni órdenes que permitan comprobar contenido y finalidad de esa carpeta; el registro debe distinguir la existencia histórica de archivos de inteligencia del supuesto uso para controlar a jueces o fiscales.",
"once-m": "Tramo principal: 1:27:11–1:35:28 y 1:47:46–1:48:20. A preguntas de Baños, Villarejo sostiene que servicios franceses y marroquíes habrían diseñado o intervenido en los atentados del 11 de marzo de 2004 y describe una supuesta entrega controlada de explosivos vinculada a agentes españoles. La atribución alternativa no se acredita en el episodio, y contradice el marco de autoría yihadista establecido por la sentencia de la Audiencia Nacional de 2007. La entrevista tampoco contiene pruebas independientes de las cadenas causales que menciona ni identifica un fallo judicial que respalde esa tesis. Mantener como hipótesis controvertida atribuida, nunca como participación criminal demostrada.",
"carrero-trama": "Tramo principal: 1:16:27–1:21:58. Villarejo afirma estar convencido de una participación de la CIA en el asesinato de Carrero Blanco. Basa su sospecha en la visita previa de Henry Kissinger, la proximidad a una instalación diplomática estadounidense y consideraciones sobre vigilancia técnica. El atentado fue reivindicado por ETA; el salto desde circunstancias diplomáticas a una operación estadounidense no queda probado en el vídeo. Documentar separadamente el hecho histórico del atentado y la conjetura del invitado sobre una hipotética participación exterior.",
"veintitres": "Tramo principal: 1:21:58–1:27:11. El invitado recuerda su situación como policía en Madrid durante el golpe fallido del 23-F y describe archivos, informes, supuestas depuraciones de personal y destrucciones documentales en el entorno del CESID. Menciona a Javier Calderón y Alberto Saiz, y alude a distintos niveles de acceso a información clasificada. Se trata de una combinación de vivencias declaradas, interpretaciones históricas y acusaciones de ocultación; el vídeo no aporta el inventario documental, actas de destrucción ni resoluciones que permitan acreditar tales imputaciones.",
"pegasus": "Tramo principal: 1:35:28–1:36:16 y 1:40:38–1:47:14. Pedro Baños cita al periodista Ignacio Cembrero y plantea el ciberespionaje contra autoridades españolas. Villarejo atribuye a Marruecos capacidades y presiones potenciales, y propone una explicación técnica del acceso a teléfonos que no demuestra con pericias. Sí existe constatación oficial de intrusiones Pegasus en los dispositivos de Sánchez y Robles, comunicada en mayo de 2022 sobre informes del Centro Criptológico Nacional. El hecho de la infección no identifica automáticamente al operador ni valida hipótesis sobre la vía concreta de ataque.",
"sacyr-bbva": "Tramo principal: 1:48:20–1:49:57. Villarejo vincula la operación accionarial de Sacyr sobre BBVA de 2004–2005 con Société Générale y el papel de Miguel Sebastián. El intento de entrar en el capital de BBVA, la participación de intermediarios financieros y la posterior contratación de servicios de inteligencia al entorno de Villarejo cuentan con información externa. El invitado añade que existiría un plan para transferir el control de BBVA a intereses franceses: esa intencionalidad final no se deduce automáticamente de las operaciones con opciones ni queda probada en este vídeo.",
"yak": "Tramo principal: 1:27:45–1:29:57. En la sección sobre los primeros gobiernos de Zapatero y José Bono, Villarejo afirma que recibió un encargo para revisar los contratos relativos al accidente del Yak-42. Cuenta que detectó diferencias entre lo pagado por un vuelo y el importe finalmente recibido por el operador, y sugiere sociedades interpuestas. No aporta las facturas ni identifica inequívocamente la cadena contractual en pantalla; no debe concluirse un desvío delictivo individualizado basándose solo en su versión.",
"castor": "Tramo principal: 51:00–52:22. El invitado presenta Castor como ejemplo de decisiones públicas tomadas pese a advertencias técnicas sobre sismicidad y cuestiona la compensación al promotor. Cita aproximadamente 2.000 millones de euros, pero la compensación recogida en el Real Decreto-ley 13/2014 fue 1.350,729 millones. La sentencia constitucional 152/2017 anuló los preceptos relativos a la indemnización por defectos del instrumento normativo utilizado. La cifra y la consecuencia jurídica deben diferenciarse de la valoración política que realiza el entrevistado.",
"plus-caso": "Tramo principal: 11:21–12:56, 51:49–52:22 y 1:55:52–1:57:01. Villarejo menciona procedimientos y personas relacionadas con Plus Ultra, insinúa mediaciones y pone el asunto en relación con sus críticas al funcionamiento de la justicia y a las redes políticas. No identifica en el audio una resolución final que acredite que las personas mencionadas cometieran delitos. El rescate y la existencia de diligencias pueden contrastarse por separado; atribuir un beneficio ilegal concreto exige documentación adicional.",
"carvajal-venezuela": "Tramo principal: 1:36:16–1:40:38 y 1:52:54–1:57:33. Villarejo afirma haber convivido con Hugo Carvajal en prisión y conversado sobre documentación de inteligencia de Venezuela, vínculos con políticos españoles y empresas con actividad allí. También describe supuestos contactos con agencias estadounidenses y pronósticos sobre Maduro y Zapatero. No se exhiben los informes ni se acredita que las personas señaladas recibieran financiación ilícita; las afirmaciones sobre presiones, blanqueo o arrestos futuros son rumores o predicciones del invitado, no hechos probados.",
"audios-medios": "Tramo principal: 05:20–15:04, 1:00:48–1:04:39 y 2:02:12–2:03:53. Villarejo habla de la circulación de sus grabaciones en medios de comunicación y de denuncias relativas a la procedencia, autenticidad y posible comercialización de archivos. Cita a directores de prensa y una actuación relacionada con Florentino Pérez, pero narra los hechos desde su propia situación procesal y no aporta todos los autos. Debe diferenciarse publicar una información, recibir archivos y haber participado en un ilícito: son conductas distintas que la entrevista no permite equiparar.",
"golpe-23f": "Tramo principal: 1:21:58–1:27:11. El 23-F es un hecho histórico documentado; el podcast lo utiliza para enmarcar recuerdos de un inspector policial y su visión de la gestión posterior de archivos de inteligencia. Las referencias a encuentros, órdenes de servicio o documentación destruida son declaraciones individuales y no constituyen por sí mismas pruebas sobre toda la trama histórica.",
"11m-atentado": "Tramo principal: 1:27:11–1:35:28. El hecho histórico son los atentados de Madrid del 11 de marzo de 2004. Villarejo propone una explicación causal alternativa a la judicial, que atribuye responsabilidades exteriores a Francia y Marruecos. La autoría yihadista fue establecida en el proceso penal; esta ficha no debe presentar la tesis de Villarejo como conclusión judicial.",
"carrero-atentado": "Tramo principal: 1:16:27–1:21:58. La muerte de Carrero Blanco por atentado de ETA en diciembre de 1973 es un acontecimiento documentado. Villarejo discute la posible influencia del contexto diplomático estadounidense y sugiere una intervención clandestina de la CIA sin demostrarla. La ficha separa explícitamente autoría histórica y especulación sobre terceros."
};
var persons={
"pedro-banos":"Como presentador, introduce al excomisario y orienta la conversación hacia hechos de inteligencia española, actuación del CNI, monarquía, atentados, Marruecos y política contemporánea. Sus preguntas dan paso a hipótesis del invitado, pero preguntar por una teoría no equivale a validarla. En varios tramos señala la necesidad de que el público formule sus propias conclusiones; la entrevista no presenta una investigación pericial independiente.",
"villarejo":"El invitado reconstruye autobiográficamente su carrera policial desde los años setenta y sus colaboraciones declaradas con servicios de inteligencia, su detención en 2017 y la macrocausa Tándem. Es parte directamente interesada en procesos que comenta, especialmente Kitchen y la custodia de archivos. Mezcla hechos procedimentales documentables, recuerdos personales, críticas políticas e imputaciones a terceros. Sus afirmaciones deben cotejarse con pruebas o resoluciones independientes, no elevarse automáticamente a hechos.",
"sanz-roldan":"Villarejo presenta al antiguo director del CNI como responsable personal de decisiones hostiles en su contra, especialmente sobre documentos incautados y el tratamiento de informes que podían afectar a la Corona. La acusación descansa en su testimonio y su interpretación de encuentros y movimientos judiciales. El hecho institucional de que Sanz Roldán dirigiera el servicio es distinto de acreditar una orden concreta de destruir, ocultar o seleccionar pruebas.",
"rey-emerito":"La figura de Juan Carlos I aparece en tres planos: la protección reputacional atribuida a los servicios de inteligencia, la supuesta coincidencia de intermediarios económicos con el entorno Pujol y las interpretaciones de Villarejo sobre el papel del monarca tras el 23-F. El invitado sostiene que determinados mandos habrían dado prioridad a proteger asuntos personales. Son valoraciones y acusaciones que no vienen respaldadas en la grabación por documentos concluyentes.",
"jordi-pujol":"Se le cita como eje del seguimiento patrimonial y político que Villarejo dice haber realizado durante la denominada Operación Cataluña. El entrevistado habla de redes empresariales y movimientos internacionales y acusa a miembros del entorno Pujol de blanqueo. La entrevista no muestra los expedientes bancarios o las pruebas que permitirían corroborar las cuantías concretas; el registro no atribuye delitos acreditados por el solo hecho de ser mencionado.",
"emilio-botin":"Villarejo menciona al antiguo presidente del Banco Santander cuando describe una supuesta financiación multimillonaria relacionada con empresas del entorno de la familia Pujol. Intenta fundamentar una sospecha por el tamaño de la operación y el bajo capital de la sociedad receptora que afirma recordar. El audio no aporta el contrato, las garantías, el titular beneficiario ni resolución penal que soporte sus conclusiones.",
"javier-rosa":"El antiguo empresario aparece como una de las personas a las que Villarejo atribuye información útil para sus pesquisas sobre los Pujol. El excomisario sostiene que habría colaborado en la Operación Cataluña y hace referencia a recursos públicos reservados, pero no presenta recibos, informes íntegros ni declaraciones verificables en el episodio. La relación aquí consignada es testimonio del entrevistado.",
"corcuera":"Villarejo sitúa en 1993 su retorno al trabajo de inteligencia y cuenta que lo negoció con el entonces ministro del Interior, José Luis Corcuera. Según él, se acordó un rol operativo peculiar que incluía el uso de medios propios. Es su explicación retrospectiva de la condición laboral; conviene contrastarla con expedientes administrativos antes de deducir excepciones legales o autorizaciones ilimitadas.",
"bono":"El antiguo ministro de Defensa aparece durante el relato de los nombramientos del CNI y la etapa de los primeros gobiernos de Zapatero. Villarejo le atribuye acceso a documentación interna y vínculos con mandos de inteligencia, e introduce el accidente del Yak-42. Las competencias ministeriales son verificables; la presunta apropiación de archivos o control de documentación son imputaciones que requieren pruebas específicas.",
"rajoy":"Villarejo presenta a Mariano Rajoy como actor político interesado en conocer la documentación que podía conservar Luis Bárcenas y vincula ese interés con la operación Kitchen. También critica sus decisiones sobre la continuidad de directores de inteligencia. La entrevista no demuestra una orden presidencial concreta ni verifica por sí misma los móviles que atribuye; las acusaciones fiscales deben consultarse separadamente.",
"cospedal":"Aparece en el tramo final dedicado a Kitchen y al extesorero del PP. Villarejo relata contactos y atribuye a Cospedal labores de intermediación política respecto a Bárcenas. Existen audios y diligencias judiciales externos al podcast que permiten contrastar algunos contactos; el alcance penal de cada conversación no se establece simplemente por el relato del excomisario.",
"barcenas":"Como extesorero del PP, Bárcenas es la figura alrededor de la que Villarejo estructura su versión de Kitchen. Afirma que había dinero presuntamente oculto y que el extesorero habría insinuado tener grabaciones comprometedoras. El entrevistado, sin embargo, sostiene que nunca llegó a escuchar tales grabaciones. La Fiscalía ha expuesto una finalidad diferente del operativo, relacionada con sustraer pruebas de financiación irregular.",
"francisco-martinez":"Se menciona al antiguo secretario de Estado de Seguridad al evocar conversaciones del excomisario con responsables de Interior y los procedimientos judiciales vinculados con Kitchen. La posición institucional de Martínez es pública; el contenido exacto y la interpretación de audios y mensajes han sido objeto de controversia procesal. No se equipara aparición en notas con responsabilidad penal.",
"dolset":"Villarejo acusa al empresario Javier Pérez Dolset de haber tenido acceso o haber adquirido parte de sus grabaciones y reprocha la supuesta utilización procesal de audios sin una cadena de custodia clara. El entrevistado relaciona esas afirmaciones con denuncias, medios y una reunión política. La imputación a una persona concreta se mantiene atribuida y no se da por acreditada sin expediente y sentencia.",
"joaquin-abad":"Villarejo cita al periodista y escritor como colaborador editorial en un libro sobre su interpretación de antiguas actividades de vigilancia en determinados establecimientos. Afirma que Abad recuperó una nota de inteligencia de 2014. La autoría de un libro y la existencia pública de una nota son materias comprobables; el contenido fáctico del texto no queda validado por su publicación.",
"sabiniano-gomez":"En el apartado sobre supuestas fuentes policiales en establecimientos de ocio, Villarejo alude al suegro de Pedro Sánchez como persona con la que dice haber tenido contacto profesional. Sostiene que habría facilitado información y que existían equipos de grabación. El relato no aporta identificación comprobable de los registros ni pruebas independientes de uso coercitivo; por ello no se infieren hechos de intimidad ni delitos.",
"pedro-sanchez":"Se presenta como objeto de una nota que Villarejo afirma haber redactado en 2014, cuando todavía no era presidente del Gobierno. El entrevistado formula valoraciones muy negativas sobre su personalidad, su entorno familiar y el ascenso dentro del PSOE, y añade especulaciones sobre supuestas donaciones fraccionadas y la influencia de grabaciones. No aporta pruebas verificables que conviertan esas imputaciones en hechos.",
"begona-gomez":"Villarejo la menciona al conectar la familia del presidente con los antiguos negocios del padre de ella. Expone recuerdos y sospechas sobre actividades administrativas de empresas vinculadas al entorno familiar, así como hipótesis sobre presuntas grabaciones. No presenta documentación societaria en la entrevista, ni cabe inferir participación en un delito a partir de parentesco o relación matrimonial.",
"florentino":"Se alude a Florentino Pérez en dos bloques distintos: el proyecto gasístico Castor y una denuncia que Villarejo relata sobre presiones a raíz de grabaciones periodísticas. La conversación contiene críticas del entrevistado a decisiones públicas y aseveraciones sobre actuaciones judiciales que no documenta íntegramente. Su papel empresarial concreto debe contrastarse por registros y expedientes ajenos al podcast.",
"jose-blanco":"Villarejo cita a José Blanco al expresar su crítica a decisiones políticas del proyecto Castor y a la supuesta desatención de informes técnicos sobre riesgo sísmico. La participación del Gobierno y la cronología regulatoria tienen soporte documental; la responsabilidad individual que insinúa requiere examinar actos administrativos concretos, no solo esta conversación.",
"aznar":"El antiguo presidente es mencionado en la interpretación que propone Villarejo del contexto geopolítico anterior a los atentados de Madrid. Se discuten la cercanía del Gobierno de Aznar a la administración Bush, la crisis de Perejil y rivalidades mediterráneas. El invitado construye desde estos antecedentes una teoría causal sobre el 11-M, pero esa secuencia política no acredita autoría terrorista extranjera.",
"carrero":"Carrero Blanco aparece como víctima del atentado de ETA de diciembre de 1973 y como protagonista de la hipótesis alternativa del entrevistado. Villarejo lo describe como impulsor de estructuras de inteligencia capaces de limitar influencias extranjeras y alude al Proyecto Islero y a la guerra de Yom Kipur. La intervención adicional de la CIA queda en el plano de especulación, no en el de hecho probado.",
"kissinger":"Villarejo remite a la visita de Henry Kissinger a Madrid en la víspera del atentado contra Carrero Blanco. A partir de esa coincidencia temporal y de consideraciones de vigilancia exterior plantea una implicación estadounidense. La agenda diplomática es un antecedente investigable; el supuesto valor de la visita como señal operativa es una inferencia del invitado no respaldada por documentación mostrada.",
"carvajal":"El exresponsable de inteligencia venezolano aparece cuando Villarejo recuerda una convivencia penitenciaria en Extremera y afirma que Carvajal disponía de información política sensible sobre Venezuela, España y compañías privadas. El entrevistado atribuye conversaciones a esa relación y especula sobre efectos para Zapatero o Podemos. El audio no ofrece acceso a esas carpetas ni prueba que su contenido fuera verdadero.",
"sebastian":"Miguel Sebastián es mencionado por su paso profesional por BBVA y por sus responsabilidades políticas en el entorno de Rodríguez Zapatero. Villarejo lo introduce en una interpretación de la pugna entre BBVA y Sacyr y de posibles intereses franceses. La trayectoria profesional es verificable; las motivaciones y finalidades clandestinas atribuidas por Villarejo son hipótesis sin demostración en este vídeo.",
"manglano":"El exdirector del CESID es figura central de los recuerdos del entrevistado sobre escuchas en los años noventa. Villarejo dice haber presentado informes que provocaron enfrentamientos y cuenta una reunión con Manglano. Su relato añade que algunas intervenciones podían perseguir la protección de la Corona; esa explicación requiere fuentes independientes para distinguir motivos oficiales de conjeturas retrospectivas.",
"calderon":"Villarejo cita al antiguo responsable de inteligencia al revisar el 23-F y el destino posterior de archivos o informes sensibles. Le atribuye actuaciones respecto al personal y accesos reservados a documentación. No aporta orden escrita, expediente de personal o inventario documental que acredite esa imputación concreta; la ficha conserva la atribución a quien habla.",
"saiz":"El exdirector del CNI aparece asociado a una controversia sobre la conservación o destrucción de documentación histórica del 23-F. Villarejo interpreta declaraciones públicas atribuidas a Saiz y las conecta con decisiones de secreto de Estado. Para dar por cierta una destrucción específica harían falta las declaraciones íntegras y registros oficiales, ausentes en el episodio.",
"zapatero":"El antiguo presidente se aborda tanto por su Gobierno y la política exterior posterior al 11-M como por sus vínculos públicos con Venezuela. Villarejo va más allá y conjetura sobre posibles documentos de Hugo Carvajal y presiones de agencias estadounidenses. El podcast no prueba pagos ilegales, blanqueo ni responsabilidad penal; también contiene predicciones de futuro que no deben presentarse como hechos.",
"pablo-iglesias":"Se le menciona en el bloque sobre Venezuela y la supuesta información que Hugo Carvajal podría haber tenido sobre dirigentes españoles. Villarejo asocia esa conjetura a Podemos y a la política de coalición. No muestra documentación de financiación ni acredita una conducta ilícita de Iglesias; la relación se registra como alegación sobre el contenido de supuestos informes.",
"maduro":"La figura de Nicolás Maduro aparece al hablar de la inteligencia venezolana, relaciones internacionales y pronósticos de Villarejo sobre cambios políticos. El invitado afirma que había anticipado acontecimientos mediante contactos con agencias de Estados Unidos. La supuesta información privilegiada y el mecanismo operativo no quedan confirmados en la entrevista.",
"cembrero":"Ignacio Cembrero aparece porque Pedro Baños cita sus investigaciones periodísticas sobre operaciones de espionaje vinculadas con Marruecos. El podcast no reproduce ni analiza todas sus pruebas; utiliza esa referencia como punto de partida para debatir Pegasus y seguridad estatal. La inclusión del periodista no implica que respalde cada inferencia formulada después por Villarejo.",
"marlaska":"Fernando Grande-Marlaska es mencionado en el debate sobre Pegasus y responsables gubernamentales sujetos a riesgos de inteligencia. Las afirmaciones de carácter privado realizadas en el episodio no se incorporan como datos. La cuestión documentable es el contexto de las intrusiones y de las investigaciones sobre teléfonos oficiales, no inferencias sobre vida íntima.",
"robles":"Margarita Robles figura por su responsabilidad ministerial en Defensa y su vinculación institucional con el CNI, además de los hechos públicamente comunicados sobre una intrusión Pegasus en su teléfono. El programa contiene comentarios personales no verificables que no deben difundirse como información probada. Su ficha separa cargo, espionaje confirmado y especulaciones.",
"ferreras":"Antonio García Ferreras aparece en una narración de Villarejo sobre difusión de audios, conversaciones con periodistas y denuncias mediáticas. El invitado lo menciona como supuesto intermediario de comentarios sobre una reclamación de Florentino Pérez. No se muestra la versión directa del periodista ni acta que permita atribuirle participación ilícita.",
"de-egea":"El juez Diego de Egea aparece en el relato de la fase inicial de procedimientos contra Villarejo y el destino de los archivos intervenidos. Villarejo expresa opiniones sobre presiones y discrepancias con la instrucción. Los cambios de instructor, autos y competencia del órgano judicial son contrastables; las motivaciones ocultas que alega el entrevistado no están probadas.",
"fraga":"Villarejo sitúa a Manuel Fraga en el origen de Alianza Popular y evoca a Félix Pastor Ridruejo como figura de confianza e impulso político. El pasaje es una digresión histórica y personal, no una imputación penal. El vínculo se limita a colaboración y trayectoria partidaria.",
"pastor-ridruejo":"El notario Félix Pastor Ridruejo es presentado por Villarejo como impulsor político y persona de influencia en la primera etapa de Alianza Popular y el ascenso de José María Aznar. El excomisario narra reuniones y consejos sobre política francesa e Irak. Es memoria personal, con valor testimonial pero no necesariamente prueba de todas las conversaciones atribuidas.",
"carrillo":"Santiago Carrillo aparece en recuerdos del entrevistado sobre el clima del 23-F y una movilización sindical en la Policía durante la Transición. Villarejo le atribuye apoyo político a sus demandas y señala la intervención de Enrique Curiel. Es una narración de experiencia propia; la relación se entiende en el contexto político y sindical, no conspirativo."
};
var orgs={
"cni":"El Centro Nacional de Inteligencia es institución clave en el discurso: custodia de materiales intervenidos, colaboración con agentes policiales, disputas sobre secreto y presunta vigilancia política. Villarejo distingue expresamente su respeto al servicio y a muchos de sus profesionales de sus críticas a mandos concretos. El programa no prueba que la institución como tal actuase ilegalmente en cada episodio mencionado.",
"cesid":"El antiguo CESID aparece al explicar la evolución de la inteligencia española desde la Transición, el escándalo de escuchas de 1995, su relación con el 23-F y la sustitución por el CNI. Villarejo mezcla datos históricos conocidos con interpretaciones sobre archivos reservados y protección de la Corona. No trasladar atribuciones sobre cargos individuales a todos sus integrantes.",
"ccn":"El CCN es mencionado como organismo técnico al hablar de archivos digitales intervenidos y procesos de descifrado. Villarejo asegura que existió una orden de detener trabajos que considera relevante para su defensa. En el juicio se han descrito dificultades de descifrado y distinto porcentaje del material recuperado: la acusación de ocultación deliberada necesita prueba propia.",
"cia":"La CIA aparece en varias partes: relaciones de inteligencia con España, el atentado de Carrero Blanco, la situación geopolítica previa al 11-M y las hipótesis sobre Venezuela. Villarejo introduce teorías de influencia u operación secreta sin presentar documentación específica que demuestre coautoría de atentados. La existencia y actividad general de la agencia no valida esas imputaciones concretas.",
"mi6":"La inteligencia británica aparece en las digresiones históricas sobre el entorno franquista y supuestas acciones extranjeras sobre élites españolas. Villarejo expone una interpretación amplia de influencia de servicios occidentales en España; el vídeo no identifica una actuación del MI6 respaldada por documentos de operación. La relación se registra como contexto citado, no autoría probada.",
"dgse":"Se menciona a servicios franceses al formular la atribución alternativa de Villarejo sobre el 11-M. No hay en el episodio una prueba independiente de participación francesa en los atentados de Madrid. La denominación DGSE se usa como referencia institucional, sin implicar responsabilidad acreditada del organismo.",
"guardia-civil":"La Guardia Civil aparece por sus funciones de seguridad e investigación y por la hipótesis de Villarejo sobre una supuesta entrega controlada de explosivos anterior al 11-M. Esa narración no corresponde a la conclusión judicial de autoría y no permite atribuir implicación criminal al cuerpo. Separar referencias a una unidad o actuación alegada de la reputación institucional del conjunto.",
"uco":"Villarejo afirma que una unidad de la Guardia Civil habría intervenido en una supuesta entrega controlada de explosivos a personas posteriormente relacionadas con Madrid. La entrevista no muestra órdenes del operativo, actas de entrega o cadena de custodia que lo demuestren. El vínculo con la teoría del 11-M es una acusación atribuida, no hecho judicial establecido.",
"udef":"El entrevistado atribuye a la unidad de investigación económica la recepción de supuestos materiales o avisos de servicios estadounidenses sobre figuras españolas relacionadas con Venezuela. No se presentan diligencias concretas ni informe validado. El vínculo refleja únicamente la descripción verbal de un canal informativo alegado.",
"dea":"La agencia antidroga estadounidense aparece cuando Villarejo especula acerca de operaciones exteriores y riesgos judiciales de políticos ligados a Venezuela. El relato combina predicciones, rumores y referencias a actuaciones estadounidenses sin documentación que pruebe encargos particulares. No atribuir delitos o persecuciones a personas por asociación.",
"hsi":"La transcripción automática contiene una sigla ambigua que se ha interpretado tentativamente como HSI, la agencia estadounidense Homeland Security Investigations. No hay confirmación inequívoca de identidad ni mandato institucional de la oficina aludida. La ficha debe exhibir esa incertidumbre y no asignarle acciones comprobadas.",
"interior":"El Ministerio del Interior es el ámbito institucional de la carrera y operaciones relatadas por Villarejo. Se menciona la inteligencia policial de los noventa, la seguridad del Estado, el caso Kitchen y las relaciones con secretarios de Estado. Las competencias del departamento no implican que cada actuación informal referida por el entrevistado estuviera autorizada.",
"fiscalia":"La Fiscalía Anticorrupción aparece por sus acusaciones en las causas de Villarejo y la controversia sobre legitimidad de audios. El entrevistado critica la conducta de determinados fiscales; esas opiniones no prueban delitos de funcionarios. La posición fiscal y la de la defensa son adversariales y deben consignarse como tales.",
"audiencia":"La Audiencia Nacional es el escenario procesal de Kitchen, Tándem y otras piezas citadas. Villarejo se refiere a autos, registros, actuaciones periciales y sus solicitudes de defensa. Es necesario referenciar cada decisión a su causa y fecha: la mera mención de un juez o fiscal no autoriza a inferir una irregularidad.",
"psoe":"El PSOE aparece en el bloque de reunión en Ferraz, en las primarias internas y en la trayectoria política de Sánchez, González, Rubalcaba y Zapatero. Villarejo afirma que ciertos responsables conocieron informes suyos y cuestiona la financiación de algunas primarias. No hay prueba en el audio que permita imputar al conjunto del partido operaciones ilegales.",
"pp":"El PP es parte del contexto político de Kitchen y la gestión de archivos de Bárcenas, además de los debates sobre el CNI en los gobiernos de Rajoy. La entrevista incluye alegaciones sobre motivaciones de dirigentes que se enfrentan a la tesis fiscal y a su versión de defensa. Cada imputación debe individualizarse, sin extenderse automáticamente a todos los miembros.",
"ciu":"CiU figura como organización del entorno político catalán al que Villarejo atribuye una red de contactos internacionales durante la Operación Cataluña. Cita actividades diplomáticas o de representación, así como supuestos pagos a terceros sin exhibir documentación. La referencia no convierte una actividad política en corrupción probada.",
"eta":"ETA se menciona tanto por los recuerdos profesionales del invitado en el contraterrorismo como por el asesinato de Carrero Blanco. El hecho de la reivindicación del atentado está documentado, mientras la atribución por Villarejo de una colaboración de la CIA es otra afirmación diferente que no demuestra la entrevista.",
"santander":"Banco Santander aparece en el relato de una operación crediticia que Villarejo atribuye al entorno Pujol. El invitado menciona cifras elevadas y al antiguo presidente Emilio Botín, pero el podcast no proporciona contrato, garantías o beneficiario final para sostener la acusación de blanqueo. La ficha evita imputar delito a la entidad sin pruebas.",
"bbva":"BBVA aparece en el tramo 1:48:20–1:49:57 como banco afectado por la operación accionarial de Sacyr de 2004–2005. Fuentes independientes describen la contratación por BBVA de servicios al entorno de Villarejo y un proyecto de inteligencia relacionado con Sacyr. La especulación sobre un control final francés no debe confundirse con esos hechos empresariales.",
"sacyr":"Sacyr es la compañía que, bajo Luis del Rivero, emprendió en 2004 una estrategia de entrada relevante en el accionariado de BBVA. Villarejo plantea que determinados instrumentos financieros habrían permitido aparentar una capacidad de control mayor, y sugiere coordinación con banca francesa. El objetivo atribuido requiere pruebas adicionales sobre acuerdos y finalidad.",
"societe":"Société Générale es mencionado por la intervención de intermediarios financieros franceses en el episodio Sacyr–BBVA. Investigaciones periodísticas han documentado su papel técnico en instrumentos sobre acciones. La tesis de Villarejo sobre un plan político de traspaso de control del banco no se deduce necesariamente de esas operaciones financieras.",
"prisa":"PRISA aparece tangencialmente en una afirmación de Villarejo sobre inversiones y activos que, según él, se relacionaban con movimientos patrimoniales del entorno Pujol. No se presenta documentación societaria que permita validar beneficiarios finales, importes o una operación de blanqueo. Se conserva como mención controvertida, no como hecho verificado.",
"plus-ultra":"La aerolínea es mencionada por Villarejo al hablar de denuncias, controversias judiciales y antiguos contactos de la judicatura. La conversación no presenta pruebas de una intervención ilegal individualizada. La existencia pública de un rescate o diligencias no demuestra que todos los señalados por el entrevistado hayan delinquido.",
"moncloa":"Moncloa.com aparece en una narración de Villarejo sobre publicación de audios y actuaciones judiciales derivadas de su archivo. El invitado atribuye al medio o su dirección un papel en la difusión, pero no exhibe la totalidad del expediente ni acredita un delito. Publicar grabaciones o recibir material es una cuestión distinta de haberlo obtenido ilícitamente.",
"confidencial":"El Confidencial se menciona en el mismo bloque de las controversias sobre archivos y grabaciones. Villarejo atribuye actuaciones a responsables de medios; la grabación es unilateral y no incluye sus respuestas ni una resolución probatoria final. Mantener diferenciadas la labor informativa y las imputaciones del invitado.",
"pce":"El PCE aparece en un episodio histórico narrado por Villarejo sobre una movilización de sindicatos de Policía durante la Transición. Atribuye a Santiago Carrillo y Enrique Curiel un apoyo político expresado públicamente. No es una conexión criminal sino una relación de interlocución política relatada en primera persona."
};
var checks=[
{ids:["once-m","11m-atentado","dgse","uco","aznar"],url:"https://www.lamoncloa.gob.es/serviciosdeprensa/boln/documents/2007/boln20071101.pdf",title:"Contraste documental: sentencia del 11-M (2007)",text:"La cobertura institucional de la sentencia de la Audiencia Nacional recoge autoría de células terroristas yihadistas. No acredita la tesis expuesta aquí sobre una operación francesa y marroquí. Separar hecho judicial, atribución alternativa y especulaciones de la entrevista.",status:"contradiccion"},
{ids:["castor","florentino","jose-blanco"],url:"https://hj.tribunalconstitucional.es/es/Resolucion/Show/25551",title:"Contraste jurídico: STC 152/2017 sobre Castor",text:"La resolución recoge una compensación regulada de 1.350,729 millones de euros y la nulidad de los preceptos relacionados con su pago por falta de presupuesto habilitante del decreto-ley. No debe repetirse como cifra normativa el dato aproximado de 2.000 millones ofrecido en la entrevista.",status:"contradiccion"},
{ids:["pegasus","pedro-sanchez","robles","cni","ccn"],url:"https://www.rtve.es/noticias/20220502/gobierno-anuncia-sanchez-robles-espiados-pegasus/2345960.shtml",title:"Comprobación técnica externa: espionaje Pegasus (02/05/2022)",text:"El Gobierno comunicó intrusiones identificadas mediante informes del CCN en teléfonos de Sánchez y Robles. Ese dato permite comprobar el incidente de ciberespionaje, pero no prueba la identidad de su operador ni el mecanismo técnico concreto que atribuye Villarejo a Marruecos.",status:"verificacion-externa"},
{ids:["kitchen","barcenas","rajoy","cospedal","fernandez-diaz","francisco-martinez","martin-blas"],url:"https://www.rtve.es/noticias/20260727/claves-juicio-caso-kitchen-visto-para-sentencia-trece-anos-despues/17139186.shtml",title:"Contraste procesal: posiciones de acusación y defensa en Kitchen (07/2026)",text:"La Fiscalía investigó un presunto operativo parapolicial para obtener información sensible sobre Bárcenas y dificultar pesquisas sobre financiación irregular. Los acusados ofrecieron versiones distintas. En el momento reflejado por esta fuente, el juicio estaba visto para sentencia: las imputaciones fiscales no equivalen a condenas.",status:"verificacion-externa"},
{ids:["sacyr-bbva","bbva","sacyr","societe","sebastian"],url:"https://www.rtve.es/noticias/20200210/facturas-villarejo-bbva-investigacion-morosos-seguridad-ante-amenaza-yihadista/2000297.shtml",title:"Contraste empresarial: Proyecto Trampa / BBVA y Sacyr (2004–2005)",text:"RTVE documenta contrataciones de servicios de análisis de información a Villarejo en la pugna por BBVA de 2004–2005. La existencia de la operación no prueba la hipótesis de una estrategia oculta de entregar el control del banco a Société Générale.",status:"verificacion-externa"},
{ids:["tandem","ccn","cni","sanz-roldan"],url:"https://elpais.com/espana/2026-05-12/llega-el-turno-de-los-peritos-en-el-juicio-de-kitchen.html",title:"Contraste pericial: grado de descifrado de archivos (05/2026)",text:"Según una crónica sobre declaraciones periciales, aproximadamente el 40% de los archivos seguía cifrado, pese a trabajos policiales y del CCN. La afirmación del entrevistado acerca de una paralización al alcanzar el 40% descifrado no coincide con ese resultado y no prueba ocultación deliberada.",status:"contradiccion"},
{ids:["carrero-trama","carrero-atentado","carrero","eta","cia"],url:"https://www.cervantesvirtual.com/obra-visor/volumen-22-n-1-15-de-enero-de-1974/html/dcdae986-2dc6-11e2-b417-000475f5bda5_2.html",title:"Fuente histórica: reivindicación de ETA (1973–1974)",text:"La documentación histórica reproduce la reivindicación de ETA tras el asesinato de Carrero Blanco. La teoría sobre intervención de la CIA que ofrece Villarejo no queda acreditada por el hecho de que Kissinger estuviera de visita diplomática.",status:"verificacion-externa"}
];
function get(slug){return d.nodes.find(function(n){return n.id==="cv26-"+slug})}
var direct=0,contextual=0;
d.nodes.forEach(function(n){
 var key=n.id.replace(/^cv26-/,""),note=n.podcastNotes&&n.podcastNotes[0];
 if(!note)return;
 if(note.status==="fuente-externa"){
  note.text="Esta referencia se conserva exclusivamente como contexto periodístico sobre una reunión política. "+
  note.text+" La identidad del asistente procede del artículo enlazado, NO de una mención inequívoca en la transcripción de Villarejo. "+
  "No inferir delito, autorización de acciones, recepción concreta de materiales ni conocimiento de su contenido por el mero hecho de aparecer en la relación periodística. "+
  "Para completar el expediente habría que contrastar artículos, declaraciones y documentación judicial originales.";
  n.review={kind:"contexto externo",source:note.source,reviewDate:"2026-11-09",scope:"no atribuible directamente a entrevista"};
  return;
 }
 var authored=blocks[key]||persons[key]||orgs[key];
 if(authored){direct++;} else {
  var rel=d.edges.filter(function(e){return e.a===n.id||e.b===n.id});
  var focal=rel.map(function(e){return e.a===n.id?e.b:e.a}).map(function(i){return i.replace(/^cv26-/,"")}).find(function(k){return blocks[k]});
  var part=focal?blocks[focal].split(". ").slice(0,3).join(". ")+".":"Se trata de una mención secundaria del episodio, sin que la transcripción recogida aporte por sí misma un expediente o una demostración independiente sobre esta entidad.";
  authored="En el episodio se dice: "+note.text+" Contexto de la mención: "+part+" El registro de esta entidad describe lo que se atribuye en la conversación, no establece una responsabilidad personal o institucional. En ausencia de documentación aportada en pantalla, las afirmaciones controvertidas quedan pendientes de cotejo.";
  contextual++;
 }
 note.text=authored;
 n.review={kind:blocks[key]?"trama":n.kind==="Persona"?"persona":"institucion",source:base,scope:note.status==="alegacion"?"testimonio controvertido":"cita contextual",reviewDate:"2026-11-09"};
 if(blocks[key])n.note=authored;
});
var relationDetails={
"kitchen|rajoy":"Villarejo sostiene que Rajoy habría querido acceder a documentos supuestamente amenazadores del extesorero, pero asegura que las grabaciones de las que se hablaba nunca le fueron mostradas. La Fiscalía defiende otra interpretación del móvil y la finalidad del operativo; el podcast no resuelve esa contradicción.",
"kitchen|cospedal":"Villarejo presenta a Cospedal como interlocutora con preocupaciones políticas sobre Bárcenas. Es posible contrastar algunos encuentros y grabaciones mediante diligencias públicas, pero la entrevista por sí sola no acredita quién impartió instrucciones ilegales ni la extensión de sus responsabilidades.",
"kitchen|barcenas":"La conexión deriva del objetivo declarado de localizar documentos o información presuntamente conservada por el antiguo tesorero del PP. El acusado sostiene una finalidad económica y la Fiscalía una presunta obstrucción de investigaciones sobre financiación del partido.",
"saunas|sabiniano-gomez":"Según el entrevistado, un familiar político del presidente habría sido una fuente en lugares que las autoridades vigilaban. Es una afirmación autobiográfica sin corroboración documental en el audio; no supone prueba de participación de esta persona en chantajes.",
"saunas|primarias":"Villarejo trata de enlazar un supuesto archivo de grabaciones históricas con el ascenso de Pedro Sánchez. No identifica registros, beneficiarios o una cadena documental que sustente esa causalidad; debe mantenerse como hipótesis sin verificar.",
"primarias|pedro-sanchez":"El invitado afirma que en ciertas primarias habrían existido donaciones fraccionadas, pero no presenta movimientos bancarios, datos de aportantes ni una investigación concluyente. Este vínculo refleja una acusación, no una irregularidad acreditada.",
"carrero-trama|cia":"La inferencia del invitado parte de la cercanía de la embajada de EE. UU. y de capacidades de vigilancia. Ninguna de esas circunstancias constituye prueba de ejecución, apoyo o planificación del atentado por la CIA.",
"carrero-trama|kissinger":"La presencia diplomática de Kissinger la víspera del atentado sirve como elemento de una conjetura sobre señales operativas. La entrevista no muestra mensajes, instrucciones o documentos que den soporte a esa lectura.",
"once-m|dgse":"El invitado imputa directamente al servicio francés un papel organizador sin presentar material probatorio. La causa judicial del 11-M atribuyó la autoría a terroristas yihadistas; esta acusación no debe aparecer como vínculo criminal verificado.",
"once-m|uco":"Villarejo describe una hipotética entrega vigilada de explosivos y errores de seguimiento. No aporta acta de entrega, informe policial o pericia concluyente; la atribución a agentes españoles no está demostrada en la entrevista.",
"tandem|ccn":"El tema es el porcentaje de material informático descifrado y las razones por las que no se completaron determinadas pericias. El testimonio del investigado discrepa de referencias públicas sobre peritos y no demuestra por sí mismo una selección intencionada de pruebas.",
"pegasus|pedro-sanchez":"Se refiere a intrusiones de Pegasus comunicadas en 2022 mediante informes técnicos oficiales. La noticia confirma el hecho del espionaje, pero no valida la identidad del autor ni la vía de infección que atribuye el invitado.",
"sacyr-bbva|societe":"Villarejo interpreta la intervención de la entidad francesa en instrumentos financieros como parte de una estrategia de control del BBVA. Los servicios de intermediación pueden estar documentados sin que quede probado el supuesto designio final.",
"pujol|santander":"La relación surge exclusivamente de la descripción por Villarejo de una financiación multimillonaria atribuida a sociedades del entorno Pujol. Sin contrato ni beneficiario probado, no se puede inferir que Banco Santander blanqueara fondos.",
"carvajal-venezuela|zapatero":"Villarejo afirma que Carvajal disponía de material sensible sobre el expresidente y predice consecuencias penales. No ofrece los documentos ni resolución que justifique esas predicciones; tampoco debe transformarse una supuesta mención en prueba de delito.",
"carvajal-venezuela|pablo-iglesias":"Se especula sobre informes y vínculos del Gobierno venezolano con Podemos y algunos dirigentes. La entrevista no exhibe financiación, recibos o informes originales; la arista es una alegación de segunda mano.",
"castor|florentino":"Villarejo reprocha el diseño público de un mecanismo de indemnización del proyecto de almacenamiento. La cuantía oficial fue 1.350,729 millones y la impugnación constitucional tuvo fundamentos jurídicos concretos; no equivale a una condena penal del empresario.",
"ferraz|dolset":"Se menciona la circulación y entrega de material audiovisual, pero el testimonio de Villarejo no acredita la autenticidad ni finalidad de cada archivo. La presencia en reuniones y la supuesta adquisición irregular son afirmaciones diferentes.",
"escuchas|manglano":"El entrevistado recuerda su discrepancia con Manglano y un informe sobre escuchas. La explicación de que ciertas intervenciones protegían a la Corona es una interpretación retrospectiva, no un objetivo probado de cada escucha."
};
function secs(n){var s=Math.max(0,Number(n)||0);return Math.floor(s/3600)+":"+String(Math.floor(s%3600/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")}
d.edges.forEach(function(e){
 if(e.podcastNotes&&e.podcastNotes[0]&&e.podcastNotes[0].status==="fuente-externa"){
  e.note="VÍNCULO EXTRAÍDO DE PRENSA, NO DEL AUDIO: "+e.note+
   " La información disponible sobre la reunión en Ferraz es una referencia externa al podcast. "+
   "El registro NO supone que esta persona haya cometido ilícitos ni que conozcamos qué documentación recibió o revisó. "+
   "La cita procede del artículo periodístico enlazado y debe contrastarse con sus fuentes primarias.";
  e.podcastNotes[0].text=e.note;
  e.review={source:e.podcastNotes[0].source,reviewDate:"2026-11-09",evidence:"fuente periodistica externa"};
  return;
 }
 var a=e.a.replace(/^cv26-/,""),b=e.b.replace(/^cv26-/,""),key=[a,b].join("|"),reverse=[b,a].join("|");
 var linked=blocks[a]||blocks[b];
 var focus=relationDetails[key]||relationDetails[reverse];
 if(!linked){
  // NO seleccionar una trama por vecindad del grafo: introduce falsos contextos.
  // Para vínculos secundarios recurrir únicamente a las explicaciones de sus extremos.
  var pa=(persons[a]||orgs[a]||"").split(". ").slice(0,2).join(". ");
  var pb=(persons[b]||orgs[b]||"").split(". ").slice(0,2).join(". ");
  linked="Alcance del primer elemento: "+(pa||"Mención secundaria de la entrevista")+
   ". Alcance del segundo elemento: "+(pb||"Mención secundaria en la conversación")+
   ". Esta relación está apoyada en el pasaje concreto que consta al principio de su ficha.";
 }
 var contextual=(blocks[a]||blocks[b])?linked.split(". ").slice(0,3).join(". "):linked;
 var evidence=e.confidence==="documentado"?
   "La vinculación descrita es institucional, biográfica o un hecho histórico susceptible de cotejo; esa conexión no convalida acusaciones adicionales.":
   e.confidence==="indicio"?
   "El enlace representa un relato o una referencia contextual de la entrevista. No permite por sí solo concluir responsabilidad penal o actuación clandestina.":
   "El enlace es una hipótesis o una acusación no demostrada en el vídeo. No se interpreta como conducta delictiva acreditada.";
 var paragraph="Qué vincula la fuente ("+secs(e.podcastNotes&&e.podcastNotes[0]&&e.podcastNotes[0].timeSec)+"): "+e.note+" Contexto relevante: "+contextual+". "+(focus||evidence);
 // Evitar duplicar el contexto si las relaciones reciben detalles extensos propios
 if(paragraph.length<260)paragraph+=" Alcance de evidencia: "+evidence;
 e.note=paragraph.slice(0,2900);
 if(Array.isArray(e.podcastNotes)&&e.podcastNotes.length&&e.podcastNotes[0].status!=="fuente-externa"){
  e.podcastNotes[0].text=e.note;
 }
 e.review={source:base,reviewDate:"2026-11-09",evidence:e.confidence==="documentado"?"relacion susceptible de verificacion":"alegacion o contexto de entrevista"};
});
for(var c of checks){
 for(var k of c.ids){
  var n=get(k);if(!n)continue;
  n.podcastNotes.push({episodeId:"contraste-exterior-"+k,title:c.title,publishedAt:"",timeSec:0,source:c.url,status:c.status,text:c.text});
 }
 for(var e of d.edges){
  var a=e.a.replace(/^cv26-/,""),b=e.b.replace(/^cv26-/,"");
  if(c.ids.includes(a)&&c.ids.includes(b)){
   e.podcastNotes.push({episodeId:"contraste-exterior-"+c.ids[0],title:c.title,publishedAt:"",timeSec:0,source:c.url,status:c.status,text:c.text});
  }
 }
}
d.metadata.revision="v2-exhaustiva-20261109";
d.metadata.reviewedAt="2026-11-09";
d.metadata.method="Revisión por bloques de la transcripción previamente extraída y de los registros de minuto existentes. Contrastes externos diferenciados de testimonio. Sin acceso a reproducción audiovisual en esta sesión.";
d.metadata.quality={entities:d.nodes.length,relations:d.edges.length,directDescriptions:direct,contextualDescriptions:contextual,externalChecks:checks.length,allEntitiesHaveSource:d.nodes.every(function(n){return !!n.podcastNotes&&n.podcastNotes.some(function(x){return x.source})}),allEdgesHaveSource:d.edges.every(function(e){return !!e.podcastNotes&&e.podcastNotes.some(function(x){return x.source})})};
})();
/* F01: auditoría secuencial verificable, posterior al overlay histórico. */
(function(){var d=window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;if(!d||d.metadata.strictAudit)return;var additions=[
  {
    "id": "cv26-pedro-sanchez",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos",
      "timeSec": 2,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Montaje introductorio: contiene valoración política y alegaciones personales sin documentación aportada en el tramo. No se convierte en hecho ni se amplifica como vínculo probado.",
      "transcriptSearch": "Pedro Sánchez.",
      "captionSegment": 2,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion_y_alegacion_no_verificada",
      "captionStartSec": 2,
      "captionEndSec": 8,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-saunas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos",
      "timeSec": 24,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=24s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Montaje inicial: alusión a supuestas grabaciones. No se aporta evidencia independiente en el pasaje; no se atribuyen actividades ilícitas a terceros como hechos.",
      "transcriptSearch": "micrófonos dentro de",
      "captionSegment": 13,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 25,
      "captionEndSec": 28,
      "playbackLeadSec": 1
    }
  },
  {
    "id": "cv26-carrero-trama",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos",
      "timeSec": 42,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=42s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Montaje introductorio: atribución categórica sin aportar evidencia en el fragmento; remitir al desarrollo posterior del episodio, sin establecer una responsabilidad.",
      "transcriptSearch": "La CIA.",
      "captionSegment": 26,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hipotesis_no_verificada",
      "captionStartSec": 43,
      "captionEndSec": 45,
      "playbackLeadSec": 1
    }
  },
  {
    "id": "cv26-once-m",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos",
      "timeSec": 50,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=50s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Pregunta en el montaje, no declaración de responsabilidad; el fragmento no documenta intervención alguna.",
      "transcriptSearch": "¿Francia y Marruecos estaban detrás?",
      "captionSegment": 32,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "pregunta_no_prueba",
      "captionStartSec": 52,
      "captionEndSec": 57,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-veintitres",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos",
      "timeSec": 57,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=57s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Valoración retrospectiva sobre la monarquía; no acredita inferencias causales.",
      "transcriptSearch": "del 23F y tal",
      "captionSegment": 35,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 59,
      "captionEndSec": 64,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-pedro-banos",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos",
      "timeSec": 80,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=80s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Presentación del espacio y del entrevistado. La atribución de voz se infiere del diálogo y no se ha cotejado con el audio.",
      "transcriptSearch": "al canal del Coronel.",
      "captionSegment": 45,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "contexto_de_entrevista",
      "captionStartSec": 82,
      "captionEndSec": 86,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos",
      "timeSec": 138,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=138s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Autodescripción del entrevistado y metáfora sobre su papel; no constituye prueba de una estructura de mando.",
      "transcriptSearch": "sherpa que un alpinista",
      "captionSegment": 73,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_autobiografico",
      "captionStartSec": 140,
      "captionEndSec": 144,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-kitchen",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos",
      "timeSec": 174,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=174s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El entrevistado indica que viene de ejercer la última palabra en Kitchen. RTVE confirma la intervención y el cierre de la vista el 28-07-2026; no se prueba la fecha exacta de grabación.",
      "transcriptSearch": "la última palabra en en Kichen",
      "captionSegment": 89,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_con_contexto_externo",
      "captionStartSec": 177,
      "captionEndSec": 179,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-ferraz",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos",
      "timeSec": 238,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=238s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Relato sobre una presunta compraventa de archivos y una reunión. No se aporta contrato ni resolución acreditativa en el tramo.",
      "transcriptSearch": "mis archivos,",
      "captionSegment": 118,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 240,
      "captionEndSec": 245,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos",
      "timeSec": 269,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=269s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El entrevistado cifra en 14 TB el material incautado y denuncia falta de acceso. La detención de noviembre de 2017 está documentada; volumen, alcance y acceso concreto no acreditados por el pasaje.",
      "transcriptSearch": "14 teras que se",
      "captionSegment": 132,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 272,
      "captionEndSec": 276,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos",
      "timeSec": 295,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=295s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Alusión al derecho de defensa. El art. 118 LECrim reconoce el examen de actuaciones con antelación; ello no acredita por sí solo vulneración procesal en el caso concreto.",
      "transcriptSearch": "ley de enjuiciamiento",
      "captionSegment": 145,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "contexto_juridico",
      "captionStartSec": 297,
      "captionEndSec": 303,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-risto-mejide",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos",
      "timeSec": 341,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=341s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Relato del invitado sobre condiciones de una entrevista televisiva; no corroborado en esta revisión.",
      "transcriptSearch": "para una entrevista y",
      "captionSegment": 163,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 342,
      "captionEndSec": 347,
      "playbackLeadSec": 1
    }
  },
  {
    "id": "cv26-dolset",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos",
      "timeSec": 394,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=394s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Se alude a una cantidad económica supuestamente destinada a adquirir archivos. No se aporta evidencia de la transacción ni se da por probada responsabilidad de persona alguna.",
      "transcriptSearch": "millones de euros en comprar",
      "captionSegment": 190,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 396,
      "captionEndSec": 401,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-ccn",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos",
      "timeSec": 421,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=421s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Identificación institucional en la conversación; las funciones oficiales del CCN son comprobables, sin inferir por ello la veracidad de las acusaciones sobre actuaciones concretas.",
      "transcriptSearch": "Centro Criptológico Nacional.",
      "captionSegment": 201,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "contexto_institucional",
      "captionStartSec": 422,
      "captionEndSec": 426,
      "playbackLeadSec": 1
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos",
      "timeSec": 431,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=431s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Discrepancia: el texto habla del 40% descifrado y de una orden de parar. RTVE recogió el 12-05-2026 un testimonio pericial de algo más del 60% descifrado; SER informó de cerca del 40% sin descifrar. Denominadores posiblemente distintos; no acredita una orden irregular.",
      "transcriptSearch": "40% de esos teras desencriptados",
      "captionSegment": 207,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "discrepancia_documental",
      "captionStartSec": 435,
      "captionEndSec": 441,
      "playbackLeadSec": 4
    }
  },
  {
    "id": "cv26-kitchen",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · cierre de la vista de Kitchen, 28-07-2026",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20260728/juicio-kitchen-visto-para-sentencia-tras-informe-defensor-exchofer-barcenas/17171234.shtml",
      "status": "fuente-externa",
      "text": "Consta el ejercicio de la última palabra y que la vista quedó pendiente de sentencia en esa fecha. No acredita la culpabilidad de los encausados.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · artículo 118 LECrim",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1882-6036&lang=es&p=20260410&tn=1",
      "status": "fuente-externa",
      "text": "Reconoce el derecho a examinar las actuaciones con antelación suficiente; no determina si se vulneró en Tándem.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · cronología Tándem",
      "timeSec": null,
      "source": "https://elpais.com/espana/2023-07-25/la-audiencia-encaja-la-primera-pieza-del-puzle-sobre-el-presunto-grupo-criminal-de-villarejo.html",
      "status": "fuente-externa",
      "text": "Fecha de inicio público de la operación: 3 de noviembre de 2017; no corrobora los 14 TB ni el acceso alegado.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-ccn",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Centro Criptológico Nacional · funciones",
      "timeSec": null,
      "source": "https://www.ccn.cni.es/es/menu-ccn-es/funciones-del-ccn",
      "status": "fuente-externa",
      "text": "Fuente institucional para las funciones del CCN; no prueba decisiones individuales en el procedimiento.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · declaración pericial de 12-05-2026",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20260512/investigadores-del-caso-kitchen-solo-lograron-desencriptar-60-archivos-incautados-a-villarejo/17065453.shtml",
      "status": "fuente-externa",
      "text": "La noticia recoge un testimonio que cifra el descifrado por encima del 60% del material cifrado. No es acceso al acta completa ni prueba de ocultación.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Cadena SER · periciales de Kitchen",
      "timeSec": null,
      "source": "https://cadenaser.com/nacional/2026/05/12/los-peritos-revelan-en-el-juicio-de-la-kitchen-que-el-40-de-los-archivos-de-villarejo-quedaron-sin-descifrar-cadena-ser/",
      "status": "fuente-externa",
      "text": "La crónica señala cerca del 40% sin descifrar y menciona un volumen distinto de datos; no permite identificar sin más el mismo denominador.",
      "audioVerified": false
    }
  }
];additions.forEach(function(a){var n=d.nodes.find(function(n){return n.id===a.id});if(n){n.podcastNotes=n.podcastNotes||[];n.podcastNotes.push(a.note)}});d.metadata.strictAudit={"version":1,"method":"auditoria_secuencial_segmentos_extraccion_y_contraste","sha256":"1f0de3606d110194f55d17d86ed4bdc06d0078272f76969f3c2c63b4d3543014","hashBasis":"texto_UTF8_devuelto_por_Drive","totalSegments":4146,"reviewedRanges":[[0,221]],"reviewedSegments":221,"textCoverage":5.3,"lastReviewed":"2026-11-29","segmentIndex":"zero_based_half_open","nextSegment":221,"audioVerified":false,"fullEditorialQA":false,"strictComplete":false,"legacyEditorialClosure":true,"legacyEditorialPercent":85,"reviewedClaims":15,"documentaryChecks":6,"unresolved":"Pendientes audio, actas periciales, documentación procesal individual y comprobación de alegaciones; no se dan por hechos probados."};})();

/* F01: tramo 2, segmentos [221,426), sin atribución audiovisual. */
(function(){var d=window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;if(!d||!d.metadata.strictAudit||d.metadata.strictAudit.nextSegment!==221)return;var additions=[
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 2",
      "timeSec": 465,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=465s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Se atribuye a una persona nombrada de forma no inequívoca en los subtítulos capacidad de seleccionar información para el instructor. No se resuelve su identidad ni se confirma la actuación alegada.",
      "transcriptSearch": "señor San Román",
      "captionSegment": 222,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 467,
      "captionEndSec": 472,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 2",
      "timeSec": 485,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=485s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El texto alude a material no descifrado potencialmente útil para la defensa. No se ha inspeccionado el archivo ni acreditado su contenido; el denominador del porcentaje tampoco está verificado.",
      "transcriptSearch": "ese 60%",
      "captionSegment": 230,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 488,
      "captionEndSec": 493,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-dolset",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 2",
      "timeSec": 512,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=512s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El contexto posterior y las crónicas apuntan a Pérez Dolset, pero la transcripción automática ofrece variantes. Se documenta su condición de testigo y aportación de audios, no una instrucción paralela ni eliminación de piezas.",
      "transcriptSearch": "este señor, Torcel",
      "captionSegment": 242,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 514,
      "captionEndSec": 518,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 2",
      "timeSec": 540,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=540s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El entrevistado afirma haber presentado una denuncia en 2025. No se ha localizado el escrito ni resolución concreta; se deja pendiente su comprobación.",
      "transcriptSearch": "en el 2025",
      "captionSegment": 254,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 542,
      "captionEndSec": 546,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 2",
      "timeSec": 555,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=555s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Las cantidades de piezas y juicios son declaraciones del invitado sin inventario procesal comprobado. No se equiparan piezas, procedimientos y vistas pendientes.",
      "transcriptSearch": "35 juicios",
      "captionSegment": 260,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "cifra_no_verificada",
      "captionStartSec": 557,
      "captionEndSec": 560,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-fiscalia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 2",
      "timeSec": 578,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=578s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El diálogo distingue críticas individuales de la institución. Las acusaciones personales posteriores no se presentan como condenas ni hechos probados.",
      "transcriptSearch": "no se habla de instituciones",
      "captionSegment": 271,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 580,
      "captionEndSec": 584,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-fiscalia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 2",
      "timeSec": 605,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=605s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Anécdota atribuida a una conversación con un fiscal no identificado con seguridad en el tramo. No consta prueba independiente.",
      "transcriptSearch": "hasta el 2050",
      "captionSegment": 286,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 607,
      "captionEndSec": 612,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-dolset",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 2",
      "timeSec": 671,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=671s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La petición de la defensa de Villarejo y su admisión el 7 de abril se confirman mediante Europa Press y RTVE; su declaración tuvo lugar el 4 de mayo. Esto no confirma las alegaciones sobre la compra u origen ilícito de archivos.",
      "transcriptSearch": "declare como testigo",
      "captionSegment": 315,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_procesal_contrastado",
      "captionStartSec": 674,
      "captionEndSec": 678,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-kitchen",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 2",
      "timeSec": 684,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=684s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Referencia al cierre de la vista, ya registrado en el primer tramo; no duplicar el hito ni inferir el fallo posterior.",
      "transcriptSearch": "visto para sentencia",
      "captionSegment": 322,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_procesal_contrastado",
      "captionStartSec": 685,
      "captionEndSec": 690,
      "playbackLeadSec": 1
    }
  },
  {
    "id": "cv26-plus-ultra",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 2",
      "timeSec": 717,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=717s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Alegación sobre mediación de un juez, formulada de modo indirecto. No se aporta documento ni se corrobora; no se crea vínculo de actuación ilícita.",
      "transcriptSearch": "ha mediado con Plus Ultra",
      "captionSegment": 335,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 719,
      "captionEndSec": 724,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-audiencia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 2",
      "timeSec": 751,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=751s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El entrevistado describe sus objeciones sobre custodia y presentación de denuncia. La atribución de responsabilidades concretas y el itinerario procesal referido requieren resolución o escrito.",
      "transcriptSearch": "juzgado central número 6",
      "captionSegment": 351,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 754,
      "captionEndSec": 758,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-audios-medios",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 2",
      "timeSec": 838,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=838s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El discurso cuestiona autenticidad y procedencia de las grabaciones. El art. 11.1 LOPJ excluye pruebas obtenidas vulnerando derechos fundamentales; no basta el cuestionamiento de una parte para demostrar que concurre esa causa.",
      "transcriptSearch": "la cadena de custodia",
      "captionSegment": 393,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "contexto_juridico",
      "captionStartSec": 839,
      "captionEndSec": 845,
      "playbackLeadSec": 1
    }
  },
  {
    "id": "cv26-fiscalia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 2",
      "timeSec": 871,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=871s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Se alegan posiciones fiscales incompatibles en procedimientos distintos. La admisión de una testifical y la aportación de grabaciones no prueban una actuación ilícita de la Fiscalía ni determinan por sí solas su valor probatorio.",
      "transcriptSearch": "ha admitido este fiscal",
      "captionSegment": 409,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 875,
      "captionEndSec": 879,
      "playbackLeadSec": 4
    }
  },
  {
    "id": "cv26-dolset",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Europa Press · admisión de testifical, 07-04-2026",
      "timeSec": null,
      "source": "https://www.europapress.es/nacional/noticia-tribunal-juicio-kitchen-acepta-declaracion-testigo-perez-dolset-imputado-caso-leire-diez-20260407162624.html",
      "status": "fuente-externa",
      "text": "El tribunal aceptó la testifical solicitada por la defensa; la noticia identifica tres audios aportados al procedimiento.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-dolset",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · declaración en Kitchen, 04-05-2026",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20260504/directo-exdirector-del-cni-sanz-roldan-exdao-perez-dolset-protagonizan-quinta-semana-del-juicio-del-caso-kitchen/17051967.shtml",
      "status": "fuente-externa",
      "text": "La crónica confirma su declaración y recoge su versión sobre recepción de archivos. Es testimonio atribuido, no verificación técnica del origen ni de una compra.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-kitchen",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · cuestiones previas, 07-04-2026",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20260407/juicio-kitchen-a-cupula-interior-rajoy-prosigue-con-mas-cuestiones-previas/17011857.shtml",
      "status": "fuente-externa",
      "text": "El tribunal aceptó la declaración de Pérez Dolset y adoptó decisiones sobre otros audios. Son decisiones procesales concretas, no una validación general de toda grabación.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-audios-medios",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · Ley Orgánica del Poder Judicial, art. 11.1",
      "timeSec": null,
      "source": "https://boe.es/buscar/act.php?id=BOE-A-1985-12666",
      "status": "fuente-externa",
      "text": "La norma dispone la ineficacia de pruebas obtenidas vulnerando derechos fundamentales. No permite concluir, sin examen judicial, que las grabaciones del caso estén afectadas.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Cadena SER · periciales de Kitchen, 12-05-2026",
      "timeSec": null,
      "source": "https://cadenaser.com/nacional/2026/05/12/los-peritos-revelan-en-el-juicio-de-la-kitchen-que-el-40-de-los-archivos-de-villarejo-quedaron-sin-descifrar-cadena-ser/",
      "status": "fuente-externa",
      "text": "La crónica de las periciales señala cerca del 40% sin descifrar; se conserva el contraste previo sin incrementar otra vez el contador por esta URL ya registrada.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-fiscalia",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · declaración de Villarejo, 09-06-2026",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20260609/villarejo-vuelve-a-declarar-juicio-del-caso-kitchen-tras-conocerse-encuentros-con-leire-diez/17106807.shtml",
      "status": "fuente-externa",
      "text": "La crónica documenta que el acusado formuló alegaciones sobre la procedencia de audios. No confirma el contenido de esas acusaciones.",
      "audioVerified": false
    }
  }
];additions.forEach(function(a){var n=d.nodes.find(function(n){return n.id===a.id});if(n){n.podcastNotes=n.podcastNotes||[];n.podcastNotes.push(a.note)}});d.metadata.strictAudit={"version":1,"method":"auditoria_secuencial_segmentos_extraccion_y_contraste","sha256":"1f0de3606d110194f55d17d86ed4bdc06d0078272f76969f3c2c63b4d3543014","hashBasis":"texto_UTF8_devuelto_por_Drive","totalSegments":4146,"reviewedRanges":[[0,221],[221,426]],"reviewedSegments":426,"textCoverage":10.3,"lastReviewed":"2026-11-29","segmentIndex":"zero_based_half_open","nextSegment":426,"audioVerified":false,"fullEditorialQA":false,"strictComplete":false,"legacyEditorialClosure":true,"legacyEditorialPercent":85,"reviewedClaims":28,"documentaryChecks":11,"unresolved":"Pendientes audio, actas periciales, documentación procesal individual y comprobación de alegaciones; no se dan por hechos probados. Tramo 2: identidad de San Román, denuncia de 2025, inventario de piezas/juicios, origen técnico de audios y alegaciones de mediación o irregularidad sin acreditación."};})();

/* F01: tramo 3, segmentos [426,676), sin atribución audiovisual. */
(function(){var d=window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;if(!d||!d.metadata.strictAudit||d.metadata.strictAudit.nextSegment!==426)return;var additions=[
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 3",
      "timeSec": 917,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=917s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Valoración favorable de los profesionales del CNI; distingue institución y personas. No acredita actuaciones particulares.",
      "transcriptSearch": "hablamos del CNI",
      "captionSegment": 430,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 919,
      "captionEndSec": 922,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 3",
      "timeSec": 928,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=928s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Alegación de interferencia judicial no acreditada. La ley establece sujeción al ordenamiento y control judicial previo para determinadas medidas; no prueba qué ocurrió en el caso concreto.",
      "transcriptSearch": "decidía por encima de los magistrados",
      "captionSegment": 437,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 930,
      "captionEndSec": 933,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-cesid",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 3",
      "timeSec": 968,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=968s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Afirma colaboración con CESID desde los ochenta. La sucesión CESID-CNI consta en la historia institucional; no se ha verificado su colaboración individual.",
      "transcriptSearch": "el CESID entonces",
      "captionSegment": 459,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 971,
      "captionEndSec": 974,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 3",
      "timeSec": 991,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=991s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Afirma haber recibido correos para su defensa de antiguos contactos. No se han inspeccionado los correos, metadatos ni prueba aportada al juicio.",
      "transcriptSearch": "los correos que yo mantuve",
      "captionSegment": 470,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 993,
      "captionEndSec": 997,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 3",
      "timeSec": 999,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=999s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Autodescripción del papel defensivo y relato de un receso judicial. Pendiente cotejar acta y contexto; no se deduce irregularidad.",
      "transcriptSearch": "soy abogado, soy codefensor",
      "captionSegment": 475,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 1001,
      "captionEndSec": 1006,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 3",
      "timeSec": 1023,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1023s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Posible error ASR del apellido Villarejo. Se relata una supuesta aceptación por el fiscal de actividades de inteligencia; sin acta no se atribuye la cita al fiscal ni se confirma su contenido.",
      "transcriptSearch": "Aceptamos que Viaje Hoy",
      "captionSegment": 486,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "asr_y_relato_no_verificado",
      "captionStartSec": 1026,
      "captionEndSec": 1030,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-sanz-roldan",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 3",
      "timeSec": 1041,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1041s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El diálogo atribuye motivaciones personales al exdirector. Se diferencia su mandato documentado de motivaciones no demostradas. La absolución de Villarejo en enero de 2021 en otro procedimiento no prueba las alegaciones actuales.",
      "transcriptSearch": "señor San Roldán",
      "captionSegment": 494,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 1043,
      "captionEndSec": 1048,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 3",
      "timeSec": 1085,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1085s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La detención del 3 de noviembre de 2017 coincide con el hito ya registrado; los viajes e interpretación no se han contrastado.",
      "transcriptSearch": "noviembre de del 2017",
      "captionSegment": 518,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 1089,
      "captionEndSec": 1094,
      "playbackLeadSec": 4
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 3",
      "timeSec": 1111,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1111s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Afirmación general sobre actividades ilícitas de servicios secretos sin identificación inequívoca ni evidencia. No se crea entidad operativa ni se presenta la alegación como hecho.",
      "transcriptSearch": "hay una sección que",
      "captionSegment": 531,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 1114,
      "captionEndSec": 1117,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 3",
      "timeSec": 1158,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1158s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Menciones incompletas de posibles contactos; no se reconstruyen identidades privadas ni se corroboran supuestas filtraciones.",
      "transcriptSearch": "la propia Esperanza",
      "captionSegment": 555,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "identidad_y_relato_no_verificados",
      "captionStartSec": 1160,
      "captionEndSec": 1165,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 3",
      "timeSec": 1187,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1187s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Afirmación sobre personación de un partido: fecha concreta y modalidad procesal pendientes de documentación judicial.",
      "transcriptSearch": "se personó Podemos",
      "captionSegment": 568,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 1190,
      "captionEndSec": 1195,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-rey-emerito",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 3",
      "timeSec": 1242,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1242s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Opinión sobre protección de la institución y crítica a supuestos encubrimientos. No equivale a evidencia de conductas personales.",
      "transcriptSearch": "monarquía, porque",
      "captionSegment": 594,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 1243,
      "captionEndSec": 1248,
      "playbackLeadSec": 1
    }
  },
  {
    "id": "cv26-pujol",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 3",
      "timeSec": 1270,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1270s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Alegación de coincidencia de cuentas, intermediarios y entidades bancarias del entorno Pujol y Juan Carlos I. No se han localizado documentos que acrediten dicha conexión; archivo de diligencias del rey emérito es contexto procesal separado.",
      "transcriptSearch": "los mismos testaferros",
      "captionSegment": 606,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 1271,
      "captionEndSec": 1276,
      "playbackLeadSec": 1
    }
  },
  {
    "id": "cv26-cataluna",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 3",
      "timeSec": 1304,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1304s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Relato acerca de una intervención televisiva y posterior cierre de un programa no identificado inequívocamente; no se demuestra relación causal.",
      "transcriptSearch": "cerraron ese programa",
      "captionSegment": 622,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 1306,
      "captionEndSec": 1308,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 3",
      "timeSec": 1341,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1341s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Discute una denominación política y expresa su concepción del patriotismo policial. No acredita posición orgánica en unidad concreta.",
      "transcriptSearch": "brigada patriota",
      "captionSegment": 644,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 1344,
      "captionEndSec": 1348,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-sanz-roldan",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 3",
      "timeSec": 1359,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1359s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Comparación retórica con una frase atribuida a Séneca; formulación exacta pendiente de fuente clásica. No se genera vínculo histórico literal.",
      "transcriptSearch": "Séneca a Nerón",
      "captionSegment": 653,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "atribucion_textual_pendiente",
      "captionStartSec": 1362,
      "captionEndSec": 1365,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · Ley 11/2002 reguladora del CNI",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2002-8628&p=20200318&tn=0",
      "status": "fuente-externa",
      "text": "La ley regula funciones, organización y controles del CNI; no acredita cumplimiento o incumplimiento concreto alegado.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · Ley Orgánica 2/2002 de control judicial previo",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2002-8627",
      "status": "fuente-externa",
      "text": "Exige autorización del magistrado competente del Supremo para medidas que afecten a inviolabilidad del domicilio y secreto de las comunicaciones.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cesid",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "CNI · historia institucional",
      "timeSec": null,
      "source": "https://www.cni.es/sobre-el-cni/nuestra-historia",
      "status": "fuente-externa",
      "text": "La historia oficial fecha en mayo de 2002 la sucesión del CESID por el CNI. No documenta colaboración individual alegada.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-sanz-roldan",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · Real Decreto 1091/2009",
      "timeSec": null,
      "source": "https://boe.es/buscar/doc.php?id=BOE-A-2009-11129",
      "status": "fuente-externa",
      "text": "Nombramiento de Félix Sanz Roldán como director del CNI por real decreto de 3 de julio de 2009.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-sanz-roldan",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · Real Decreto 422/2019",
      "timeSec": null,
      "source": "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2019-10030",
      "status": "fuente-externa",
      "text": "Cese de Félix Sanz Roldán como director del CNI por real decreto de 5 de julio de 2019.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · absolución comunicada el 25-01-2021",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20210125/villarejo-absuelto-su-primer-juicio-por-injurias-exjefe-del-cni/2069252.shtml",
      "status": "fuente-externa",
      "text": "Absolución en primera instancia en procedimiento de injurias y denuncia falsa vinculado al exdirector del CNI. No prueba las acusaciones de la entrevista.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-rey-emerito",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Fiscalía General del Estado · memoria 2023, delitos económicos",
      "timeSec": null,
      "source": "https://www.fiscal.es/memorias/memoria2023/FISCALIA_SITE/capitulo_III/cap_III_12_7.html",
      "status": "fuente-externa",
      "text": "Contexto de diligencias y motivos de archivo sobre Juan Carlos I. No acredita la conexión con cuentas del entorno Pujol alegada.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-rey-emerito",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · archivo de diligencias, 02-03-2022",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20220302/fiscalia-archiva-investigacion-rey-juan-carlos/2300821.shtml",
      "status": "fuente-externa",
      "text": "Confirma fecha de comunicación de decretos de archivo; distinguir archivo procesal de verificación de todas las afirmaciones patrimoniales.",
      "audioVerified": false
    }
  }
];additions.forEach(function(a){var n=d.nodes.find(function(n){return n.id===a.id});if(n){n.podcastNotes=n.podcastNotes||[];n.podcastNotes.push(a.note)}});d.metadata.strictAudit={"version":1,"method":"auditoria_secuencial_segmentos_extraccion_y_contraste","sha256":"1f0de3606d110194f55d17d86ed4bdc06d0078272f76969f3c2c63b4d3543014","hashBasis":"texto_UTF8_devuelto_por_Drive","totalSegments":4146,"reviewedRanges":[[0,221],[221,426],[426,676]],"reviewedSegments":676,"textCoverage":16.3,"lastReviewed":"2026-11-29","segmentIndex":"zero_based_half_open","nextSegment":676,"audioVerified":false,"fullEditorialQA":false,"strictComplete":false,"legacyEditorialClosure":true,"legacyEditorialPercent":85,"reviewedClaims":44,"documentaryChecks":19,"unresolved":"Pendientes audio, actas periciales, documentación procesal individual y comprobación de alegaciones; no se dan por hechos probados. Tramo 2: identidad de San Román, denuncia de 2025, inventario de piezas/juicios, origen técnico de audios y alegaciones de mediación o irregularidad sin acreditación. Tramo 3: colaboración individual con CESID, correos y actas, motivaciones atribuidas a Sanz Roldán, personación de Podemos, supuesta coincidencia patrimonial Pujol/monarquía, identidad de contactos y programa televisivo, cita de Séneca. No corroborados."};})();

/* F01: tramo 4, segmentos [676,950), sin atribución audiovisual. */
(function(){var d=window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;if(!d||!d.metadata.strictAudit||d.metadata.strictAudit.nextSegment!==676)return;var additions=[
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1411,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1411s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Fecha de ingreso y relato autobiográfico: no se acredita el expediente profesional individual en este tramo.",
      "transcriptSearch": "desde que ingresé en 1972",
      "captionSegment": 677,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 1414,
      "captionEndSec": 1419,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1426,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1426s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Afirma una excedencia de diez años tras la llegada del PSOE. El retorno transcrito como 1983 en el segmento 760 exige aclaración cronológica y comprobación del audio.",
      "transcriptSearch": "pedí la excedencia",
      "captionSegment": 683,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "inconsistencia_cronologica_pendiente",
      "captionStartSec": 1428,
      "captionEndSec": 1433,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-interior",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1433,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1433s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Afirma colaboración con Interior e inteligencia mientras estaba excedente. No aporta nombramientos, órdenes o documentación que permitan confirmarla.",
      "transcriptSearch": "colaborando con el Ministerio del",
      "captionSegment": 686,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 1434,
      "captionEndSec": 1440,
      "playbackLeadSec": 1
    }
  },
  {
    "id": "cv26-eta",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1445,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1445s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Atribuye a su actividad resultados antiterroristas en varios países sudamericanos; no se ha verificado esa atribución causal ni el alcance de su intervención.",
      "transcriptSearch": "estructura que tenían en Brasil",
      "captionSegment": 692,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 1447,
      "captionEndSec": 1451,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1460,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1460s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Relato personal de una lesión durante su servicio; sin documentación clínica o profesional aportada. La expresión automática es incierta.",
      "transcriptSearch": "tengo un tiro en el sedal",
      "captionSegment": 700,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 1462,
      "captionEndSec": 1466,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1526,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1526s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Explica sus actividades empresariales y regreso a la policía como defensa de su actuación; no es prueba de autorización oficial.",
      "transcriptSearch": "independencia económica",
      "captionSegment": 731,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 1528,
      "captionEndSec": 1531,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1550,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1550s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La Sala de Apelación de la Audiencia Nacional redujo en septiembre de 2025 la condena por Iron, Land y Pintor de 19 a 13 años, absolviendo de falsedad documental y manteniendo delitos de descubrimiento y revelación de secretos. No se extrapola a todas las piezas ni se verifica firmeza posterior.",
      "transcriptSearch": "condenas, que no son firmes",
      "captionSegment": 743,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_procesal_parcialmente_contrastado",
      "captionStartSec": 1552,
      "captionEndSec": 1556,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1556,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1556s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Manifestación defensiva del entrevistado. La absolución de determinados delitos no permite inferir una exoneración general de toda actividad privada.",
      "transcriptSearch": "nunca, jamás utilicé mi condición",
      "captionSegment": 746,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 1558,
      "captionEndSec": 1562,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-corcuera",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1590,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1590s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El retorno se transcribe como 1983, pero Corcuera fue ministro entre 1988 y 1993. No se acredita el pacto referido; puede tratarse de lapsus, error ASR o acuerdo posterior.",
      "transcriptSearch": "señor Corcuera, ministro del",
      "captionSegment": 764,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "inconsistencia_cronologica_pendiente",
      "captionStartSec": 1591,
      "captionEndSec": 1598,
      "playbackLeadSec": 1
    }
  },
  {
    "id": "cv26-cesid",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1622,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1622s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Caracteriza el sistema español como monopolístico; es una valoración institucional, no una descripción exhaustiva de todas las competencias de inteligencia.",
      "transcriptSearch": "el CESID o el CNI",
      "captionSegment": 779,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 1624,
      "captionEndSec": 1626,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1634,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1634s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Afirmación sobre posibles reorganizaciones de inteligencia militar sin documento normativo concreto. No se registra como hecho consumado.",
      "transcriptSearch": "quieren absorber",
      "captionSegment": 785,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 1635,
      "captionEndSec": 1638,
      "playbackLeadSec": 1
    }
  },
  {
    "id": "cv26-rajoy",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1657,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1657s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El Real Decreto 1823/2011 adscribió el CNI al Ministerio de la Presidencia. Se confirma el cambio institucional, no la motivación personal que le atribuye el entrevistado.",
      "transcriptSearch": "pasó además el CNI a",
      "captionSegment": 795,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 1659,
      "captionEndSec": 1662,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-robles",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1684,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1684s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El Real Decreto 355/2018 adscribió de nuevo el CNI al Ministerio de Defensa. No acredita por sí solo motivos particulares ni actuaciones individuales.",
      "transcriptSearch": "A defensa.",
      "captionSegment": 808,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 1684,
      "captionEndSec": 1689,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-rey-emerito",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1695,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1695s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Afirma que Juan Carlos I decidía nombramientos de Defensa y del CNI. No aporta documentación que acredite una intervención informal decisiva; no confundir con las atribuciones legales.",
      "transcriptSearch": "abdicó, hm el rey emérito",
      "captionSegment": 813,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 1697,
      "captionEndSec": 1702,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-cataluna",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1779,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1779s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Alega pagos a ministros extranjeros para declaraciones sobre Cataluña. El pasaje no aporta transferencias, contratos ni informes verificables. No se crea relación de soborno.",
      "transcriptSearch": "Lituania y tal",
      "captionSegment": 852,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 1780,
      "captionEndSec": 1785,
      "playbackLeadSec": 1
    }
  },
  {
    "id": "cv26-cataluna",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1804,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1804s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El entrevistado duda entre ambos países. En septiembre de 2013 el primer ministro letón Valdis Dombrovskis expresó apertura condicionada al reconocimiento de una Cataluña independiente, lo que provocó protesta diplomática española. No demuestra pagos ni que fuera el único país.",
      "transcriptSearch": "Letonia o Lituania",
      "captionSegment": 866,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 1806,
      "captionEndSec": 1813,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-ciu",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1847,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1847s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Atribuye intermediación a una persona no identificada inequívocamente. No se infiere identidad, relación privada ni conducta ilícita de los detalles indirectos.",
      "transcriptSearch": "de CiU, Convergencia y Unión",
      "captionSegment": 883,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 1850,
      "captionEndSec": 1855,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-pujol",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1862,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1862s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Relata investigaciones patrimoniales y viajes. La causa judicial pública es contexto separado; no confirma la participación individual que relata ni los resultados de sus investigaciones.",
      "transcriptSearch": "tema de los Pujol",
      "captionSegment": 890,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 1865,
      "captionEndSec": 1869,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-pujol",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1886,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1886s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La cifra y el préstamo alegados no se acreditan con contratos, registros bancarios o resolución judicial. Se distingue del juicio patrimonial de la familia, visto para sentencia el 14 de mayo de 2026.",
      "transcriptSearch": "los Pujol habían blanqueado 2000",
      "captionSegment": 901,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 1889,
      "captionEndSec": 1892,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-santander",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1895,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1895s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha verificado el supuesto préstamo de 2.000 millones ni su uso. No se transforma la acusación sobre la entidad en relación probada.",
      "transcriptSearch": "del Banco Santander",
      "captionSegment": 905,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 1897,
      "captionEndSec": 1900,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-prisa",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1937,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1937s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se han acreditado las supuestas adquisiciones de locales ni su financiación con el préstamo alegado.",
      "transcriptSearch": "del grupo Prisa",
      "captionSegment": 921,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 1940,
      "captionEndSec": 1944,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-emilio-botin",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1960,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1960s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La causa fiscal de la familia Botín fue archivada el 22 de mayo de 2012 tras regularización. Las crónicas recogen unos 200 millones abonados, incluidos recargos según fuentes familiares; no acreditan el patrimonio exacto ni una multa del 10%.",
      "transcriptSearch": "2.000 millones que encontraron",
      "captionSegment": 934,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 1963,
      "captionEndSec": 1967,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-emilio-botin",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 4",
      "timeSec": 1969,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=1969s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Distinguir regularización tributaria y multa: el pago citado por las fuentes se atribuye a impuestos y recargos, no a una sanción del 10% acreditada.",
      "transcriptSearch": "multa del 10%",
      "captionSegment": 938,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "discrepancia_documental",
      "captionStartSec": 1971,
      "captionEndSec": 1975,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-corcuera",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · STC 126/2011, antecedente biográfico",
      "timeSec": null,
      "source": "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2011-13947",
      "status": "fuente-externa",
      "text": "Sitúa el mandato ministerial de Corcuera entre julio de 1988 y noviembre de 1993; no respalda un pacto ministerial en 1983.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · RD 1823/2011, 21 de diciembre",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/doc.php?id=BOE-A-2011-19939",
      "status": "fuente-externa",
      "text": "Adscripción del CNI al Ministerio de la Presidencia.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · RD 355/2018, 6 de junio",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2018-7575",
      "status": "fuente-externa",
      "text": "Adscripción del CNI al Ministerio de Defensa.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "EFE · apelación, 17-09-2025",
      "timeSec": null,
      "source": "https://efe.com/espana/2025-09-17/villarejo-excomisario-rebaja-pena-carcel/",
      "status": "fuente-externa",
      "text": "Reducción de 19 a 13 años en tres piezas, absolución de falsedad y mantenimiento de los delitos de revelación de secretos; fecha de comunicación de la resolución.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cataluna",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · protesta diplomática, 13-09-2013",
      "timeSec": null,
      "source": "https://amp.rtve.es/noticias/20130913/margallo-cita-embajador-letonia-por-unas-declaraciones-a-favor-independencia-cataluna/746429.shtml",
      "status": "fuente-externa",
      "text": "Convocatoria del embajador letón tras declaraciones de su primer ministro; no acredita financiación ilícita.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cataluna",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "La Vanguardia · entrevista a Dombrovskis, 13-09-2013",
      "timeSec": null,
      "source": "https://www.lavanguardia.com/politica/20130913/54382402803/letonia-abre-puerta-reconocer-catalunya-independiente.html",
      "status": "fuente-externa",
      "text": "Declaraciones condicionadas sobre una hipotética independencia y reconocimiento. No constituyen reconocimiento efectivo.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-emilio-botin",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · archivo de causa fiscal, 22-05-2012",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20120522/audiencia-nacional-archiva-causa-contra-familia-botin-por-fraude-fiscal/530679.shtml",
      "status": "fuente-externa",
      "text": "Archivo de la causa tras regularización fiscal de la familia, no imposición judicial de una multa del 10%.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-emilio-botin",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Europa Press · regularización fiscal, 22-05-2012",
      "timeSec": null,
      "source": "https://www.europapress.es/nacional/noticia-economia-legal-audiencia-nacional-archiva-causa-abierta-contra-familia-botin-cuentas-hsbc-20120522130631.html",
      "status": "fuente-externa",
      "text": "Refiere aproximadamente 200 millones abonados y declaraciones complementarias. Distinguir datos del auto y cifras de fuentes de la entidad.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-pujol",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · juicio visto para sentencia, 14-05-2026",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20260514/juicio-pujol-visto-sentencia/17069650.shtml",
      "status": "fuente-externa",
      "text": "Estado procesal comunicado en esa fecha. No acredita la acusación de préstamo y blanqueo de 2.000 millones.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-jordi-pujol",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Europa Press · archivo individual, 11-05-2026",
      "timeSec": null,
      "source": "https://www.europapress.es/nacional/noticia-audiencia-nacional-confirma-archivo-pujol-fiscalia-mantiene-peticion-penas-hijos-20260511150147.html",
      "status": "fuente-externa",
      "text": "Archivo para Jordi Pujol i Soley por falta de capacidad para defenderse; las peticiones fiscales contra sus hijos se mantuvieron en aquella sesión. No es pronunciamiento de fondo sobre las alegaciones del tramo.",
      "audioVerified": false
    }
  }
];additions.forEach(function(a){var n=d.nodes.find(function(n){return n.id===a.id});if(n){n.podcastNotes=n.podcastNotes||[];n.podcastNotes.push(a.note)}});d.metadata.strictAudit={"version":1,"method":"auditoria_secuencial_segmentos_extraccion_y_contraste","sha256":"1f0de3606d110194f55d17d86ed4bdc06d0078272f76969f3c2c63b4d3543014","hashBasis":"texto_UTF8_devuelto_por_Drive","totalSegments":4146,"reviewedRanges":[[0,221],[221,426],[426,676],[676,950]],"reviewedSegments":950,"textCoverage":22.9,"lastReviewed":"2026-11-29","segmentIndex":"zero_based_half_open","nextSegment":950,"audioVerified":false,"fullEditorialQA":false,"strictComplete":false,"legacyEditorialClosure":true,"legacyEditorialPercent":85,"reviewedClaims":67,"documentaryChecks":29,"unresolved":"Pendientes audio, actas periciales, documentación procesal individual y comprobación de alegaciones; no se dan por hechos probados. Tramo 2: identidad de San Román, denuncia de 2025, inventario de piezas/juicios, origen técnico de audios y alegaciones de mediación o irregularidad sin acreditación. Tramo 3: colaboración individual con CESID, correos y actas, motivaciones atribuidas a Sanz Roldán, personación de Podemos, supuesta coincidencia patrimonial Pujol/monarquía, identidad de contactos y programa televisivo, cita de Séneca. No corroborados. Tramo 4: expediente profesional y excedencia, cronología del retorno y pacto con Corcuera, colaboraciones de inteligencia, motivaciones de adscripción, presuntos pagos en Letonia/Lituania y supuesto préstamo Pujol-Santander/PRISA. No corroborados."};})();

/* F01: tramo 5, segmentos [950,1224), sin atribución audiovisual. */
(function(){var d=window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;if(!d||!d.metadata.strictAudit||d.metadata.strictAudit.nextSegment!==950)return;var additions=[
  {
    "id": "cv26-pedro-sanchez",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2011,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2011s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Alusión a la carta a la ciudadanía del 24-04-2024. El texto público documenta la reflexión anunciada sobre su continuidad, no una reunión privada ni sus supuestas causas ocultas.",
      "transcriptSearch": "carta de de amor",
      "captionSegment": 954,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 2014,
      "captionEndSec": 2020,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-ferraz",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2016,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2016s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Relato de una reunión y entrega de grabaciones. No se han localizado actas ni evidencia independiente suficiente sobre la reunión concreta y su contenido.",
      "transcriptSearch": "en en en Ferraz",
      "captionSegment": 956,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 2020,
      "captionEndSec": 2023,
      "playbackLeadSec": 4
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2026,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2026s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Afirma haber redactado una nota de inteligencia en 2014. La conversación de agosto de 2014 que aparece en crónicas judiciales no demuestra la autenticidad o integridad de una nota distinta.",
      "transcriptSearch": "había hecho en el 2014",
      "captionSegment": 961,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 2030,
      "captionEndSec": 2036,
      "playbackLeadSec": 4
    }
  },
  {
    "id": "cv26-saunas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2047,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2047s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Alegación sobre grabaciones y captación de información. No se han inspeccionado dispositivos, archivos originales ni autorizaciones; no se atribuyen actividades ilícitas a particulares como hechos.",
      "transcriptSearch": "micrófonos dentro de",
      "captionSegment": 971,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 2049,
      "captionEndSec": 2052,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-joaquin-abad",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2068,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2068s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La autoría compartida del libro mencionado está respaldada por dos catálogos bibliográficos comerciales, ISBN 9798275864502, edición 2026. No se ha leído el libro íntegro ni autenticado sus documentos.",
      "transcriptSearch": "Joaquín Abad",
      "captionSegment": 982,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_bibliografico_contrastado",
      "captionStartSec": 2070,
      "captionEndSec": 2075,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2075,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2075s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Afirma que la nota se reproduce completa en el libro. No se ha obtenido la obra ni el documento original, de modo que no se confirma su contenido o procedencia.",
      "transcriptSearch": "recuperar esa nota de inteligencia",
      "captionSegment": 985,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 2078,
      "captionEndSec": 2081,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-franco",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2096,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2096s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Referencia general a la transición política y cultural. Se distingue de una fecha única de finalización de la represión jurídica.",
      "transcriptSearch": "se muere Franco",
      "captionSegment": 996,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "contexto_historico",
      "captionStartSec": 2099,
      "captionEndSec": 2105,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2136,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2136s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El Ministerio de Igualdad fecha la reforma a finales de 1978 y su aplicación en enero de 1979. No debe identificarse el final del franquismo con el fin inmediato de la persecución legal.",
      "transcriptSearch": "se perseguía la homosexualidad",
      "captionSegment": 1014,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 2138,
      "captionEndSec": 2144,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2146,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2146s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Relato autobiográfico acerca de un expediente disciplinario. No consta expediente ni registro de servicio contrastado.",
      "transcriptSearch": "me negué a hacer redadas",
      "captionSegment": 1019,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 2150,
      "captionEndSec": 2153,
      "playbackLeadSec": 4
    }
  },
  {
    "id": "cv26-saunas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2238,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2238s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Interpretación del entrevistado sobre un contexto comercial y social; no demuestra intención de terceros ni vinculación ilícita. Se evita registrar datos íntimos identificativos.",
      "transcriptSearch": "sigue manteniendo artificialmente",
      "captionSegment": 1057,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion_y_alegacion_no_verificada",
      "captionStartSec": 2241,
      "captionEndSec": 2247,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-interior",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2265,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2265s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Afirma una finalidad policial de captación de información; no aporta órdenes ni expedientes que la acrediten.",
      "transcriptSearch": "nosotros me refiero a interior",
      "captionSegment": 1067,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 2267,
      "captionEndSec": 2271,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-saunas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2305,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2305s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El pasaje contiene acusaciones graves no respaldadas por documentación en el tramo. No se infieren identidades ni se generan relaciones individuales de conducta delictiva.",
      "transcriptSearch": "¿Con menores de edad?",
      "captionSegment": 1085,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_grave_no_verificada",
      "captionStartSec": 2306,
      "captionEndSec": 2311,
      "playbackLeadSec": 1
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2329,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2329s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Alegación sobre una actuación de inteligencia no corroborada. No se presenta como operación documentada.",
      "transcriptSearch": "intentó montar una sauna",
      "captionSegment": 1095,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 2331,
      "captionEndSec": 2333,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-interior",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2355,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2355s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Relato sobre participación institucional en supuestas grabaciones. No se han localizado expedientes, autorizaciones o inventarios que confirmen la afirmación.",
      "transcriptSearch": "el Ministerio del Interior ya",
      "captionSegment": 1109,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 2358,
      "captionEndSec": 2364,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-saunas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2372,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2372s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Afirmación sobre grabaciones generalizadas sin acceso a registros originales ni corroboración independiente. No se generan perfiles de supuestos asistentes.",
      "transcriptSearch": "estaban grabando 24 horas",
      "captionSegment": 1115,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 2375,
      "captionEndSec": 2380,
      "playbackLeadSec": 3
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2422,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2422s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El entrevistado fecha una supuesta organización de actividades entre 2004 y 2005. No se confirma esa cronología; el encuentro documentado en prensa es de 2014 y no acredita una red anterior.",
      "transcriptSearch": "es en el 2004, 2005",
      "captionSegment": 1138,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 2426,
      "captionEndSec": 2432,
      "playbackLeadSec": 4
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2463,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2463s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Menciona una brigada antigolpe sin identificar norma de creación, estructura o expediente de actuación. Pendiente corroborar; no se añade institución hipotética.",
      "transcriptSearch": "se creó una brigada",
      "captionSegment": 1154,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 2464,
      "captionEndSec": 2468,
      "playbackLeadSec": 1
    }
  },
  {
    "id": "cv26-saunas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2519,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2519s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Afirmación personal sobre gestión empresarial no contrastada con documentación mercantil pertinente. No se deduce participación delictiva ni se amplían vínculos familiares no verificados.",
      "transcriptSearch": "le llevaba las cuentas al padre",
      "captionSegment": 1184,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 2521,
      "captionEndSec": 2522,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-saunas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2556,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2556s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Reconoce incertidumbre sobre existencia de copias; no permite afirmar que existiera un archivo en poder de terceros.",
      "transcriptSearch": "no hicieran copias ellos",
      "captionSegment": 1206,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hipotesis_no_verificada",
      "captionStartSec": 2560,
      "captionEndSec": 2564,
      "playbackLeadSec": 4
    }
  },
  {
    "id": "cv26-francisco-martinez",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 5",
      "timeSec": 2588,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2588s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La conversación de Villarejo con Francisco Martínez el 22-08-2014 está descrita en crónicas que citan resoluciones judiciales. La Sala rechazó el recurso del PSOE en junio de 2024 por falta de indicios penales respecto de ese encuentro, pese a criticar el uso partidista de la información.",
      "transcriptSearch": "de Estado de Interior",
      "captionSegment": 1220,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_procesal_contrastado",
      "captionStartSec": 2590,
      "captionEndSec": 2594,
      "playbackLeadSec": 2
    }
  },
  {
    "id": "cv26-pedro-sanchez",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · carta de 24-04-2024",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20240424/carta-completa-pedro-sanchez-continuidad-como-presidente/16075288.shtml",
      "status": "fuente-externa",
      "text": "Reproduce la carta pública y el anuncio de reflexión sobre la continuidad en el cargo; no documenta una reunión en Ferraz.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-joaquin-abad",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Casa del Libro · ficha bibliográfica",
      "timeSec": null,
      "source": "https://www.casadellibro.com/libro-las-saunas-la-filmoteca-secreta-en-poder-de-pedro-sanchez/9798275864502/17893728",
      "status": "fuente-externa",
      "text": "Edición de 2026, ISBN 9798275864502, autoría conjunta de Villarejo y Joaquín Abad. La ficha no verifica las alegaciones de la obra.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-joaquin-abad",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Elkar · ficha bibliográfica",
      "timeSec": null,
      "source": "https://www.elkar.eus/es/liburu_fitxa/las-saunas-la-filmoteca-secreta-en-poder-de-pedro-sanchez/villarejo-jose-manuel/abad-joaquin/9798275864502",
      "status": "fuente-externa",
      "text": "Confirma el ISBN y autoría; es otra ficha comercial, no una investigación independiente de los contenidos.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-franco",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · Ley 77/1978",
      "timeSec": null,
      "source": "https://boe.es/buscar/doc.php?id=BOE-A-1979-700&lang=es",
      "status": "fuente-externa",
      "text": "Registro oficial de la reforma de 26 de diciembre de 1978, publicada el 11 de enero de 1979. No se ha recuperado el texto completo del BOE en esta consulta.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Ministerio de Igualdad · historia de la despenalización",
      "timeSec": null,
      "source": "https://www.igualdad.gob.es/ministerio/dglgtbi/matrimonio-igualitario/liberacion-homosexual/",
      "status": "fuente-externa",
      "text": "Distingue aprobación a finales de 1978 y aplicación en enero de 1979. No acredita actuaciones policiales individuales.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-saunas",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Newtral · contraste de autos y contexto, 15-07-2025",
      "timeSec": null,
      "source": "https://www.newtral.es/saunas-suegro-sanchez/20250715/",
      "status": "fuente-externa",
      "text": "Informa de los autos del 16 de mayo y 28 de junio de 2024: no apreciaron indicios de delito por la conversación examinada y describieron los negocios como actividades lícitas. No se han leído directamente los autos originales.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-francisco-martinez",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · resolución de la Sala de lo Penal de 28-06-2024",
      "timeSec": null,
      "source": "https://elpais.com/espana/2024-07-17/la-audiencia-nacional-reprocha-la-deplorable-utilizacion-partidista-de-informacion-que-hizo-la-policia-de-rajoy.html",
      "status": "fuente-externa",
      "text": "La crónica recoge la crítica del tribunal a la utilización partidista de información privada y la ausencia de indicios de una investigación oficial irregular en ese encuentro. No equivale a una sentencia general sobre otras diligencias.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-psoe",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "EFE · escrito del PSOE, 30-04-2024",
      "timeSec": null,
      "source": "https://efe.com/espana/2024-04-30/policia-patriotica-familia-sanchez/",
      "status": "fuente-externa",
      "text": "Documenta la solicitud de investigación de la conversación de 2014. Distingue las alegaciones del partido de las posteriores decisiones judiciales.",
      "audioVerified": false
    }
  }
];additions.forEach(function(a){var n=d.nodes.find(function(n){return n.id===a.id});if(n){n.podcastNotes=n.podcastNotes||[];n.podcastNotes.push(a.note)}});d.metadata.strictAudit={"version":1,"method":"auditoria_secuencial_segmentos_extraccion_y_contraste","sha256":"1f0de3606d110194f55d17d86ed4bdc06d0078272f76969f3c2c63b4d3543014","hashBasis":"texto_UTF8_devuelto_por_Drive","totalSegments":4146,"reviewedRanges":[[0,221],[221,426],[426,676],[676,950],[950,1224]],"reviewedSegments":1224,"textCoverage":29.5,"lastReviewed":"2026-11-29","segmentIndex":"zero_based_half_open","nextSegment":1224,"audioVerified":false,"fullEditorialQA":false,"strictComplete":false,"legacyEditorialClosure":true,"legacyEditorialPercent":85,"reviewedClaims":87,"documentaryChecks":37,"unresolved":"Pendientes audio, actas periciales, documentación procesal individual y comprobación de alegaciones; no se dan por hechos probados. Tramo 2: identidad de San Román, denuncia de 2025, inventario de piezas/juicios, origen técnico de audios y alegaciones de mediación o irregularidad sin acreditación. Tramo 3: colaboración individual con CESID, correos y actas, motivaciones atribuidas a Sanz Roldán, personación de Podemos, supuesta coincidencia patrimonial Pujol/monarquía, identidad de contactos y programa televisivo, cita de Séneca. No corroborados. Tramo 4: expediente profesional y excedencia, cronología del retorno y pacto con Corcuera, colaboraciones de inteligencia, motivaciones de adscripción, presuntos pagos en Letonia/Lituania y supuesto préstamo Pujol-Santander/PRISA. No corroborados. Tramo 5: nota original de 2014, libro íntegro, supuesta reunión de Ferraz, expedientes y autorizaciones de las grabaciones, acusaciones graves no corroboradas, autos completos de mayo y junio de 2024. Se omiten detalles íntimos e identificaciones especulativas."};})();

/* F01: tramo 6, segmentos [1224,1498), sin cotejo audiovisual. */
(function(){var d=window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;if(!d||!d.metadata.strictAudit||d.metadata.strictAudit.nextSegment!==1224)return;var additions=[
  {
    "id": "cv26-psoe",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 2599,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2599s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Reitera la denuncia por la conversación de 2014; contexto judicial ya registrado en tramo 5. No extender el archivo a otras actuaciones.",
      "transcriptSearch": "a mí ya me había denunciado Pedro",
      "captionSegment": 1224,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 2599,
      "captionEndSec": 2604,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-interior",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 2613,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2613s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La actuación policial preliminar no exige siempre autorización judicial, pero queda sujeta a competencia y garantías; la afectación de derechos exige las autorizaciones legales.",
      "transcriptSearch": "una investigación que en este caso",
      "captionSegment": 1230,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "contexto_juridico",
      "captionStartSec": 2613,
      "captionEndSec": 2617,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 2622,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2622s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Porcentaje sin estadística ni denominador identificados.",
      "transcriptSearch": "El 90% de las actuaciones policiales",
      "captionSegment": 1235,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "cifra_no_verificada",
      "captionStartSec": 2622,
      "captionEndSec": 2628,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-kitchen",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 2639,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2639s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Presenta la operación como inteligencia legítima. La Fiscalía sostiene una finalidad distinta; la vista finalizó en julio de 2026. No equivale a fallo judicial ni se resuelve por la etiqueta inteligencia.",
      "transcriptSearch": "Kitchen, que es una operación",
      "captionSegment": 1243,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_contestado",
      "captionStartSec": 2639,
      "captionEndSec": 2642,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-barcenas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 2661,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2661s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La acusación particular familiar solicitó 1,2 millones según la crónica de abril de 2026, no una indemnización concedida.",
      "transcriptSearch": "medio de indemnización",
      "captionSegment": 1254,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "cifra_parcialmente_contrastada",
      "captionStartSec": 2661,
      "captionEndSec": 2666,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-barcenas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 2666,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2666s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "RTVE documentó un máximo de 48 millones en cuentas suizas; no verifica la resta de 30 millones ni su destino.",
      "transcriptSearch": "se llevó 50 y tantos millones",
      "captionSegment": 1256,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "cifra_parcialmente_contrastada",
      "captionStartSec": 2666,
      "captionEndSec": 2670,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-barcenas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 2681,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2681s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Relato sobre nivel de vida y efectivo; no se ha cotejado declaración íntegra ni movimientos financieros.",
      "transcriptSearch": "el tren",
      "captionSegment": 1263,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 2681,
      "captionEndSec": 2685,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-udef",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 2714,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2714s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El año de este pasaje resulta ambiguo respecto de 2024; no se corrige automáticamente ni se autentica el informe mencionado.",
      "transcriptSearch": "Entonces en el 2015 vienen la UDEF",
      "captionSegment": 1276,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "transcripcion_ambigua",
      "captionStartSec": 2714,
      "captionEndSec": 2719,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 2735,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2735s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha identificado con certeza el periodista ni el informe original; no se crea vínculo personal especulativo.",
      "transcriptSearch": "lo aportan y se lo enseñan",
      "captionSegment": 1285,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 2735,
      "captionEndSec": 2741,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pedro-sanchez",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 2782,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2782s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Juicios de valor y acusaciones personales no acreditadas; se excluyen detalles íntimos y no se convierten en hechos ni relaciones ilícitas.",
      "transcriptSearch": "hablo de que es un sujeto",
      "captionSegment": 1306,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion_y_alegacion_no_verificada",
      "captionStartSec": 2782,
      "captionEndSec": 2785,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-psoe",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 2825,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2825s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Bancal de Rosas recaudó fondos para la candidatura en 2017; hubo controversia y comparecencias. No acredita donaciones simuladas ni el origen ilícito alegado.",
      "transcriptSearch": "las primarias estas que hace",
      "captionSegment": 1326,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 2825,
      "captionEndSec": 2833,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-psoe",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 2853,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2853s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se han inspeccionado extractos, listas de donantes ni documentación que demuestre destrucción de cuentas.",
      "transcriptSearch": "cuando termina",
      "captionSegment": 1335,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 2853,
      "captionEndSec": 2858,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-rajoy",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 2880,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2880s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha verificado la entrega específica del informe ni la reacción atribuida a Rajoy.",
      "transcriptSearch": "llegó al Partido Popular",
      "captionSegment": 1346,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 2880,
      "captionEndSec": 2885,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-rubalcaba",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 2895,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2895s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Relata contactos y valoración personal; no se acreditan encargos específicos.",
      "transcriptSearch": "Que me dijo",
      "captionSegment": 1353,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 2895,
      "captionEndSec": 2898,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-rubalcaba",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 2916,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2916s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acredita una orden de frenar Gürtel; hubo resoluciones judiciales posteriores, sin que ello descarte por sí solo interferencias concretas.",
      "transcriptSearch": "demostró cuando el tema Gürtel",
      "captionSegment": 1364,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 2916,
      "captionEndSec": 2921,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 2980,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=2980s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Distingue análisis de inteligencia e investigación judicial; esa distinción funcional no determina por sí sola la legalidad de actos concretos.",
      "transcriptSearch": "yo no he investigado",
      "captionSegment": 1390,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "contexto_juridico",
      "captionStartSec": 2980,
      "captionEndSec": 2984,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 3009,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3009s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La fecha difiere de 1983 citada en tramo anterior; expediente profesional y audio pendientes.",
      "transcriptSearch": "desde que volví en el 1993",
      "captionSegment": 1403,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "inconsistencia_cronologica_pendiente",
      "captionStartSec": 3009,
      "captionEndSec": 3016,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-sanz-roldan",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 3041,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3041s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Atribución de motivos personales sin documentación independiente.",
      "transcriptSearch": "la decisión del señor Sanroldán",
      "captionSegment": 1416,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 3041,
      "captionEndSec": 3047,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-castor",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 3083,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3083s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El proyecto y la compensación están documentados; no consta en esta revisión que todos los informes previos advirtieran del riesgo en los términos alegados.",
      "transcriptSearch": "Castor, este famoso",
      "captionSegment": 1437,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 3083,
      "captionEndSec": 3089,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-jose-blanco",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 3099,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3099s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha acreditado la omisión deliberada de informes ni su autoría; la concesión consta en decreto de 2008 y su extinción en 2014.",
      "transcriptSearch": "el señor Pepillo Blanco",
      "captionSegment": 1443,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 3099,
      "captionEndSec": 3104,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-florentino",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 3114,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3114s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La compensación legal fue 1.350,729 millones a Escal UGS, no un pago personal de 2.000 millones; costes financieros posteriores se distinguen.",
      "transcriptSearch": "Florentino con 2.000 millones",
      "captionSegment": 1449,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "cifra_corregida",
      "captionStartSec": 3114,
      "captionEndSec": 3119,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-plus-caso",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 3124,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3124s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Analogía con otro expediente sin aportación de hechos concretos en este pasaje.",
      "transcriptSearch": "Pasaba con lo de Plus",
      "captionSegment": 1454,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "mencion_sin_contraste_especifico",
      "captionStartSec": 3124,
      "captionEndSec": 3129,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-carmen-calvo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 3134,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3134s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Comentario político y relato personal no comprobado; no se establece relación causal sobre méritos o carrera.",
      "transcriptSearch": "paisana Carmen Calvo",
      "captionSegment": 1458,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion_y_relato_no_verificado",
      "captionStartSec": 3134,
      "captionEndSec": 3137,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pedro-sanchez",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 3156,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3156s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Pregunta especulativa y caracterizaciones personales; no identifican una estructura de control demostrada ni constituyen diagnóstico.",
      "transcriptSearch": "quién está detrás de",
      "captionSegment": 1468,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion_no_verificada",
      "captionStartSec": 3156,
      "captionEndSec": 3160,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 6",
      "timeSec": 3203,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3203s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha encontrado fuente primaria que acredite la atribución de la máxima al KGB/FSB; se registra como recurso retórico.",
      "transcriptSearch": "la máxima del KGB",
      "captionSegment": 1491,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "atribucion_no_verificada",
      "captionStartSec": 3203,
      "captionEndSec": 3207,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-interior",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · Ley de Enjuiciamiento Criminal, arts. 282 y 282 bis",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1882-6036",
      "status": "fuente-externa",
      "text": "Funciones y límites de la policía judicial; no acredita legitimidad de Kitchen.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-barcenas",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · cuentas de Bárcenas, 28-10-2013",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20131028/ruz-encuentra-nueva-cuenta-barcenas-eeuu-con-pagaba-estudios-su-hijo/779087.shtml",
      "status": "fuente-externa",
      "text": "Recoge máximo de 48 millones en Suiza.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-barcenas",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · reclamaciones Kitchen, 07-04-2026",
      "timeSec": null,
      "source": "https://elpais.com/espana/2026-04-07/el-estado-maniobra-para-no-pagar-posibles-indemnizaciones-por-el-caso-kitchen.html",
      "status": "fuente-externa",
      "text": "Solicitud familiar de 1,2 millones; no adjudicación.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-kitchen",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · juicio Kitchen visto para sentencia",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20260727/claves-juicio-caso-kitchen-visto-para-sentencia-trece-anos-despues/17139186.shtml",
      "status": "fuente-externa",
      "text": "Expone tesis de acusación y defensa; no resuelve culpabilidad.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-psoe",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Servimedia · cierre del crowdfunding, 31-03-2017",
      "timeSec": null,
      "source": "https://www.servimedia.es/noticias/689342",
      "status": "fuente-externa",
      "text": "Recaudación cercana a 100.000 euros y cierre del canal previo.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-psoe",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · criterio de financiación de primarias, 28-03-2017",
      "timeSec": null,
      "source": "https://elpais.com/politica/2017/03/28/actualidad/1490686282_840601.html",
      "status": "fuente-externa",
      "text": "Controversia sobre aplicación de ley de financiación; no prueba de donaciones simuladas.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-psoe",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Senado · Comisión de Investigación, sesión 18, 09-03-2018",
      "timeSec": null,
      "source": "https://www.senado.es/web/composicionorganizacion/senadores/composicionsenado/fichasenador/intervencionessenador/index.html?id1=10089&lang=va_ES&legis=12&tipo=715",
      "status": "fuente-externa",
      "text": "Registro de comparecencias del presidente y tesorero de Bancal de Rosas; no conclusión penal.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-rubalcaba",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · sentencia del Supremo Gürtel, 14-10-2020",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20201014/tribunal-supremo-confirma-del-caso-guertel-ratifica-condena-pp-por-beneficiarse-trama/2045060.shtml",
      "status": "fuente-externa",
      "text": "Continuidad judicial; no permite verificar motivaciones atribuidas a Rubalcaba.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-castor",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · Real Decreto 855/2008",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-9760",
      "status": "fuente-externa",
      "text": "Concesión a Escal UGS.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-castor",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · Real Decreto-ley 13/2014",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2014-10059",
      "status": "fuente-externa",
      "text": "Extinción de concesión, compensación empresarial de 1.350,729 millones.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-castor",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · STC 152/2017",
      "timeSec": null,
      "source": "https://boe.es/buscar/doc.php?id=BOE-A-2018-614",
      "status": "fuente-externa",
      "text": "Nulidad de varios preceptos económicos por límites del decreto-ley.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-castor",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · Real Decreto-ley 39/2020",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/doc.php?id=BOE-A-2020-17267",
      "status": "fuente-externa",
      "text": "Reconoce que el Supremo ordenó indemnizar a las entidades financiadoras por 1.350,729 millones; no sumar como segundo pago al concesionario.",
      "audioVerified": false
    }
  }
];additions.forEach(function(a){var n=d.nodes.find(function(n){return n.id===a.id});if(n){n.podcastNotes=n.podcastNotes||[];n.podcastNotes.push(a.note)}});d.metadata.strictAudit={"version":1,"method":"auditoria_secuencial_segmentos_extraccion_y_contraste","sha256":"1f0de3606d110194f55d17d86ed4bdc06d0078272f76969f3c2c63b4d3543014","hashBasis":"texto_UTF8_devuelto_por_Drive","totalSegments":4146,"reviewedRanges":[[0,221],[221,426],[426,676],[676,950],[950,1224],[1224,1498]],"reviewedSegments":1498,"textCoverage":36.1,"lastReviewed":"2026-11-29","segmentIndex":"zero_based_half_open","nextSegment":1498,"audioVerified":false,"fullEditorialQA":false,"strictComplete":false,"legacyEditorialClosure":true,"legacyEditorialPercent":85,"reviewedClaims":112,"documentaryChecks":49,"unresolved":"Pendientes audio, actas periciales, documentación procesal individual y comprobación de alegaciones; no se dan por hechos probados. Tramo 2: identidad de San Román, denuncia de 2025, inventario de piezas/juicios, origen técnico de audios y alegaciones de mediación o irregularidad sin acreditación. Tramo 3: colaboración individual con CESID, correos y actas, motivaciones atribuidas a Sanz Roldán, personación de Podemos, supuesta coincidencia patrimonial Pujol/monarquía, identidad de contactos y programa televisivo, cita de Séneca. No corroborados. Tramo 4: expediente profesional y excedencia, cronología del retorno y pacto con Corcuera, colaboraciones de inteligencia, motivaciones de adscripción, presuntos pagos en Letonia/Lituania y supuesto préstamo Pujol-Santander/PRISA. No corroborados. Tramo 5: nota original de 2014, libro íntegro, supuesta reunión de Ferraz, expedientes y autorizaciones de las grabaciones, acusaciones graves no corroboradas, autos completos de mayo y junio de 2024. Se omiten detalles íntimos e identificaciones especulativas. Tramo 6: estadística policial, expediente profesional (1983/1993), informe UDEF y su fecha, financiación y donantes de primarias, supuesta intervención de Rajoy/Rubalcaba, informes técnicos Castor, atribución KGB y alegaciones personales no corroboradas. No se infieren vínculos ilícitos."};})();

/* F01: tramo 7, segmentos [1498,1772), sin cotejo audiovisual. */
(function(){var d=window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;if(!d||!d.metadata.strictAudit||d.metadata.strictAudit.nextSegment!==1498)return;var additions=[
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3218,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3218s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Comparación de sociedad civil estadounidense y española sin indicadores comparables.",
      "transcriptSearch": "criticamos, yo soy el primero, a países",
      "captionSegment": 1499,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 3218,
      "captionEndSec": 3223,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-ferraz",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3234,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3234s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Referencia de subtítulos ambigua; no se identifica convocatoria concreta.",
      "transcriptSearch": "ridiculiza. Mira, la calle Ferragut,",
      "captionSegment": 1506,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "transcripcion_ambigua",
      "captionStartSec": 3234,
      "captionEndSec": 3237,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3252,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3252s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Metáfora política sobre los tercios, no proposición genética o histórica acreditada.",
      "transcriptSearch": "la herencia cromosómica de los tercios",
      "captionSegment": 1513,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 3252,
      "captionEndSec": 3257,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3274,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3274s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Cita atribuida a Proudhon y Bakunin sin obra identificada.",
      "transcriptSearch": "Proudhon y Bakunin decían que no hay",
      "captionSegment": 1522,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "atribucion_no_verificada",
      "captionStartSec": 3274,
      "captionEndSec": 3278,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3297,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3297s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Interpretación autobiográfica de sus procedimientos como represalia; no prueba de finalidad coordinada.",
      "transcriptSearch": "algún tipo tal, un tal Villarejo, no sé",
      "captionSegment": 1534,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 3297,
      "captionEndSec": 3302,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3309,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3309s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Cita atribuida a Guerra sin fuente primaria aportada.",
      "transcriptSearch": "como decía Guerra, el que se mueva no",
      "captionSegment": 1540,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "atribucion_no_verificada",
      "captionStartSec": 3309,
      "captionEndSec": 3312,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3318,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3318s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Prisión provisional desde noviembre de 2017 y libertad 03-03-2021: unos tres años y cuatro meses.",
      "transcriptSearch": "prisión, he estado cuatro casi cuatro",
      "captionSegment": 1546,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_parcialmente_contrastado",
      "captionStartSec": 3318,
      "captionEndSec": 3325,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3330,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3330s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Artículo 504 LECrim: cuatro años es máximo en determinados supuestos con prórroga, no plazo universal.",
      "transcriptSearch": "sabe, son cuatro años. El ha ha habido",
      "captionSegment": 1551,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "contexto_juridico",
      "captionStartSec": 3330,
      "captionEndSec": 3334,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3343,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3343s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acredita intento deliberado de matarle; se distingue hospitalización comunicada en prensa.",
      "transcriptSearch": "que pasé en prisión, donde intentaron",
      "captionSegment": 1558,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_grave_no_verificada",
      "captionStartSec": 3343,
      "captionEndSec": 3349,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3365,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3365s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Detención 03-11-2017 confirmada; acontecimiento ya registrado.",
      "transcriptSearch": "me detienen el 3 de noviembre del 2017",
      "captionSegment": 1569,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado",
      "captionStartSec": 3365,
      "captionEndSec": 3370,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-de-egea",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3370,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3370s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha obtenido carta atribuida al 20-11-2017 ni su recepción.",
      "transcriptSearch": "15, el 20 de noviembre yo hago un,",
      "captionSegment": 1571,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 3370,
      "captionEndSec": 3375,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-de-egea",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3380,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3380s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Magistrado de refuerzo del JCI 6 por comisión de servicio; no se acredita nombramiento impuesto por CNI.",
      "transcriptSearch": "eh, un tal de Egea",
      "captionSegment": 1576,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 3380,
      "captionEndSec": 3384,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3398,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3398s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Consta denuncia inicial y posteriores pesquisas según testimonios; no se acredita autoría de un agente del CNI ni montaje.",
      "transcriptSearch": "porque ha sido un montaje que me ha",
      "captionSegment": 1585,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_contestada",
      "captionStartSec": 3398,
      "captionEndSec": 3401,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3411,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3411s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Solicitud de custodia descrita sin carta original ni resolución consultada.",
      "transcriptSearch": "tanto, yo quiero que toda mi",
      "captionSegment": 1592,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 3411,
      "captionEndSec": 3415,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-sanz-roldan",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3425,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3425s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha obtenido correspondencia oficial ni se acredita respuesta concreta.",
      "transcriptSearch": "se dirigió al señor San Roldán y dijo",
      "captionSegment": 1599,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 3425,
      "captionEndSec": 3429,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-fiscalia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3450,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3450s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se han inspeccionado resoluciones de entrega de archivos ni pruebas de las presiones alegadas.",
      "transcriptSearch": "mayo, eh, las presiones de los fiscales,",
      "captionSegment": 1611,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 3450,
      "captionEndSec": 3454,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3460,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3460s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Prensa de mayo de 2018 documenta hospitalización urgente; no se ha consultado expediente clínico y existen diferencias de detalle.",
      "transcriptSearch": "amanezco de madrugada, un shock",
      "captionSegment": 1616,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 3460,
      "captionEndSec": 3464,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3500,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3500s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se han obtenido solicitudes o informes forenses que acrediten su relato sobre actuaciones médicas.",
      "transcriptSearch": "pedido, y yo también, oiga, quiero un",
      "captionSegment": 1634,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 3500,
      "captionEndSec": 3504,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-fiscalia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3552,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3552s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Se documentan desacuerdos con Anticorrupción y una renuncia, no amenazas, coacciones ni delitos de fiscales.",
      "transcriptSearch": "que amenazaron y chantajearon al juez y",
      "captionSegment": 1661,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_grave_no_verificada",
      "captionStartSec": 3552,
      "captionEndSec": 3557,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-de-egea",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3568,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3568s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Libro y autor no identificados con suficiente certeza; no se infieren identidades.",
      "transcriptSearch": "periodista, un tal Kaiser y tal, un",
      "captionSegment": 1668,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "atribucion_no_verificada",
      "captionStartSec": 3568,
      "captionEndSec": 3571,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3592,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3592s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Artículo 24.2 CE reconoce juez ordinario predeterminado por ley; el cambio de magistrado no demuestra por sí solo vulneración.",
      "transcriptSearch": "eh no haga nada de que el juez natural,",
      "captionSegment": 1682,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "contexto_juridico",
      "captionStartSec": 3592,
      "captionEndSec": 3599,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-de-egea",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3607,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3607s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha localizado auto de sobreseimiento total con alcance descrito ni expulsión motivada por él.",
      "transcriptSearch": "porque él hizo un auto diciendo, oiga,",
      "captionSegment": 1688,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 3607,
      "captionEndSec": 3610,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3637,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3637s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Crónicas del archivo identifican pieza 19, no 20. Cifra de juicios pendientes sin inventario actualizado.",
      "transcriptSearch": "creo que es la pieza 20, 20, la verdad",
      "captionSegment": 1701,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "inconsistencia_documental",
      "captionStartSec": 3637,
      "captionEndSec": 3642,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-florentino",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3653,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3653s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Consta declaración de Pérez y pesquisa por presunta extorsión; el juez consideró insuficiente la corroboración y archivó, con recurso fiscal posterior.",
      "transcriptSearch": "el señor Florentino Pérez",
      "captionSegment": 1707,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 3653,
      "captionEndSec": 3657,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-moncloa",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3684,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3684s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acredita creación o dirección del medio por CNI; no se genera arista de control.",
      "transcriptSearch": "vamos, no tengo duda que fue el CNI eh",
      "captionSegment": 1721,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 3684,
      "captionEndSec": 3690,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-ferreras",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3721,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3721s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La crónica judicial señala que Pérez no identificó a quienes le trasladaron sospechas; identificación del periodista no corroborada.",
      "transcriptSearch": "refiriéndose a a Antonio",
      "captionSegment": 1735,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 3721,
      "captionEndSec": 3728,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-confidencial",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3748,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3748s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Investigación de responsables de ambos medios y sobreseimiento inicial 30-01-2020, recurrido por Fiscalía según noticia 07-02-2020.",
      "transcriptSearch": "imputan al al de Moncloa.com, imputan al",
      "captionSegment": 1746,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 3748,
      "captionEndSec": 3754,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3773,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3773s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El archivo de pieza 19 no prueba que Pérez retirara personalmente las acusaciones ni las restricciones procesales descritas.",
      "transcriptSearch": "y la pieza se cierra, se abre y se",
      "captionSegment": 1758,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 3773,
      "captionEndSec": 3777,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 7",
      "timeSec": 3792,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3792s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se han obtenido registros penitenciarios de intervención de comunicaciones ni se ha determinado origen de filtraciones.",
      "transcriptSearch": "presionar, claro yo que tenía las 24",
      "captionSegment": 1768,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 3792,
      "captionEndSec": 3796,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · libertad provisional 03-03-2021",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20210303/anticorrupcion-pide-libertad-comisario-villarejo-caso-tandem/2080231.shtml",
      "status": "fuente-externa",
      "text": "Prisión desde noviembre de 2017 y libertad 03-03-2021.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · LECrim art. 504",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1882-6036&lang=es&p=20231220&tn=1",
      "status": "fuente-externa",
      "text": "Duración de prisión provisional y prórrogas según supuestos.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El Independiente · hospitalización 16-05-2018",
      "timeSec": null,
      "source": "https://www.elindependiente.com/politica/2018/05/16/villarejo-borde-muerte-supuesta-reaccion-alergica-farmaco/amp/",
      "status": "fuente-externa",
      "text": "Crónica de traslado hospitalario; no expediente clínico ni prueba de agresión.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-de-egea",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · mantenimiento de prisión 13-08-2018",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20180813/juez-mantiene-prision-comisario-villarejo-pone-fianza-1-millon-a-su-socio-rafael-redondo/1778400.shtml",
      "status": "fuente-externa",
      "text": "Decisión de mantener medida cautelar.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-de-egea",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Europa Press · recomendación de renovación 11-12-2018",
      "timeSec": null,
      "source": "https://www.europapress.es/nacional/noticia-audiencia-nacional-recomienda-renovar-juez-caso-villarejo-cgpj-decidira-antes-dia-20-20181211121734.html",
      "status": "fuente-externa",
      "text": "Sala de Gobierno recomendó renovar comisión de servicio.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-de-egea",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · renuncia 12-12-2018",
      "timeSec": null,
      "source": "https://elpais.com/politica/2018/12/11/actualidad/1544557499_366112.html",
      "status": "fuente-externa",
      "text": "Renuncia comunicada por motivos personales.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-fiscalia",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Cadena SER · renuncia 11-12-2018",
      "timeSec": null,
      "source": "https://cadenaser.com/ser/2018/12/11/tribunales/1544554957_451125.html",
      "status": "fuente-externa",
      "text": "Desencuentros con Anticorrupción; no prueba chantaje.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Europa Press · testimonio de investigador 06-02-2022",
      "timeSec": null,
      "source": "https://www.europapress.es/nacional/noticia-juicio-villarejo-retoma-lunes-testimonio-policia-comenzo-investigar-tandem-20220206111953.html",
      "status": "fuente-externa",
      "text": "Denuncia y pesquisas de Asuntos Internos; distingue tesis de defensa.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · Constitución art. 24.2",
      "timeSec": null,
      "source": "https://www.boe.es/legislacion/derechos_fundamentales.php?id_articulo=24.2",
      "status": "fuente-externa",
      "text": "Garantías procesales y juez ordinario predeterminado por ley.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-moncloa",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Europa Press · archivo pieza 19 30-01-2020",
      "timeSec": null,
      "source": "https://www.europapress.es/nacional/noticia-juez-archiva-investigacion-contra-moncloacom-confidencial-extorsion-caso-villarejo-20200130190656.html",
      "status": "fuente-externa",
      "text": "Archivo y levantamiento prohibición de publicación; falta de corroboración.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-confidencial",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · archivo 30-01-2020",
      "timeSec": null,
      "source": "https://elpais.com/politica/2020/01/30/actualidad/1580413480_608142.html",
      "status": "fuente-externa",
      "text": "Corrobora sobreseimiento inicial.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-florentino",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Público · crónica declaración 14-11-2019",
      "timeSec": null,
      "source": "https://www.publico.es/politica/cloacas-interior-florentino-perez-director-cni-me-dijo-hiciera-caso-dosieres-villarejo-inventaba.html",
      "status": "fuente-externa",
      "text": "Fecha de declaración y prohibición cautelar; sospechas no demostradas.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-fiscalia",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Europa Press · recurso de Anticorrupción 07-02-2020",
      "timeSec": null,
      "source": "https://www.europapress.es/nacional/noticia-anticorrupcion-recurre-archivo-investigacion-moncloacom-extorsion-caso-villarejo-20200207130939.html",
      "status": "fuente-externa",
      "text": "Recurso de apelación; resolución final no localizada.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El Español · archivo pieza 19 30-01-2020",
      "timeSec": null,
      "source": "https://www.elespanol.com/espana/tribunales/20200130/criterio-anticorrupcion-archiva-pieza-publicacion-grabaciones-villarejo/463704918_0.html",
      "status": "fuente-externa",
      "text": "Pieza 19; ausencia de vínculo acreditado y origen indeterminado de grabaciones.",
      "audioVerified": false
    }
  }
];additions.forEach(function(a){var n=d.nodes.find(function(n){return n.id===a.id});if(n){n.podcastNotes=n.podcastNotes||[];n.podcastNotes.push(a.note)}});d.metadata.strictAudit={"version":1,"method":"auditoria_secuencial_segmentos_extraccion_y_contraste","sha256":"1f0de3606d110194f55d17d86ed4bdc06d0078272f76969f3c2c63b4d3543014","hashBasis":"texto_UTF8_devuelto_por_Drive","totalSegments":4146,"reviewedRanges":[[0,221],[221,426],[426,676],[676,950],[950,1224],[1224,1498],[1498,1772]],"reviewedSegments":1772,"textCoverage":42.7,"lastReviewed":"2026-11-29","segmentIndex":"zero_based_half_open","nextSegment":1772,"audioVerified":false,"fullEditorialQA":false,"strictComplete":false,"legacyEditorialClosure":true,"legacyEditorialPercent":85,"reviewedClaims":141,"documentaryChecks":63,"unresolved":"Pendientes audio, actas periciales, documentación procesal individual y comprobación de alegaciones; no se dan por hechos probados. Tramo 2: identidad de San Román, denuncia de 2025, inventario de piezas/juicios, origen técnico de audios y alegaciones de mediación o irregularidad sin acreditación. Tramo 3: colaboración individual con CESID, correos y actas, motivaciones atribuidas a Sanz Roldán, personación de Podemos, supuesta coincidencia patrimonial Pujol/monarquía, identidad de contactos y programa televisivo, cita de Séneca. No corroborados. Tramo 4: expediente profesional y excedencia, cronología del retorno y pacto con Corcuera, colaboraciones de inteligencia, motivaciones de adscripción, presuntos pagos en Letonia/Lituania y supuesto préstamo Pujol-Santander/PRISA. No corroborados. Tramo 5: nota original de 2014, libro íntegro, supuesta reunión de Ferraz, expedientes y autorizaciones de las grabaciones, acusaciones graves no corroboradas, autos completos de mayo y junio de 2024. Se omiten detalles íntimos e identificaciones especulativas. Tramo 6: estadística policial, expediente profesional (1983/1993), informe UDEF y su fecha, financiación y donantes de primarias, supuesta intervención de Rajoy/Rubalcaba, informes técnicos Castor, atribución KGB y alegaciones personales no corroboradas. No se infieren vínculos ilícitos. Tramo 7: citas atribuidas a Proudhon, Bakunin y Guerra; carta de noviembre de 2017; autoría y motivación de denuncia inicial; expedientes de custodia, hospitalización y comunicaciones; supuesto chantaje a De Egea, libro no identificado, origen de filtraciones y resolución final del recurso pieza 19. Sin cotejo audiovisual ni prueba de acusaciones graves."};})();

/* F01: tramo 8, segmentos [1772,2046), sin cotejo audiovisual. */
(function(){var d=window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;if(!d||!d.metadata.strictAudit||d.metadata.strictAudit.nextSegment!==1772)return;var additions=[
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 3803,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3803s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Afirma intervención continua de comunicaciones penitenciarias; no se han obtenido resoluciones, órdenes ni registro penitenciario. No se publican detalles íntimos.",
      "transcriptSearch": "mis intervenciones, mis comunicaciones",
      "captionSegment": 1773,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 3803,
      "captionEndSec": 3807,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 3818,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3818s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Atribuye a consulta de expediente por su defensa el conocimiento de anotaciones; no se ha consultado expediente original.",
      "transcriptSearch": "y y eso lo sé porque eh mi abogado",
      "captionSegment": 1780,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 3818,
      "captionEndSec": 3823,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-florentino",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 3853,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3853s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Juicio de valor sobre influencia económica y política. No se deduce control de órganos judiciales.",
      "transcriptSearch": "que uno de los hombres más poderosos,",
      "captionSegment": 1798,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 3853,
      "captionEndSec": 3855,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 3862,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3862s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Interpreta el archivo de la pieza anterior como prueba de influencia; no se acredita causalidad.",
      "transcriptSearch": "Nadie presenta una denuncia, imputa y",
      "captionSegment": 1803,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 3862,
      "captionEndSec": 3866,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 3877,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3877s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La pieza 28 de Tándem se refiere a presunta comercialización de información durante prisión provisional, según crónicas judiciales de 2021 y 2022.",
      "transcriptSearch": "número 28.",
      "captionSegment": 1811,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 3877,
      "captionEndSec": 3881,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pujol",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 3885,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3885s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acredita en este tramo una investigación patrimonial de 2.000 millones ni su relación causal con la pieza 28.",
      "transcriptSearch": "investigación de los 2.000 millones",
      "captionSegment": 1815,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "cifra_no_verificada",
      "captionStartSec": 3885,
      "captionEndSec": 3892,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-javier-rosa",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 3893,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3893s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Comparecencia parlamentaria de 19-11-2024 recoge preguntas sobre pagos y grabaciones; el compareciente no ratificó pagos directos y señaló investigación inconclusa. No consta justificante de pago.",
      "transcriptSearch": "eh una de mis fuentes era Javier de la",
      "captionSegment": 1818,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 3893,
      "captionEndSec": 3898,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cataluna",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 3903,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3903s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La Operación Cataluña fue objeto de comisión parlamentaria; el fin alegado por Villarejo es su interpretación, no una conclusión probatoria.",
      "transcriptSearch": "ha llamado esta Operación Cataluña, que",
      "captionSegment": 1822,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 3903,
      "captionEndSec": 3907,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pujol",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 3919,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3919s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha acreditado la cadena de contratación de abogado y detective que describe. No se añaden aristas de encargo ilícito.",
      "transcriptSearch": "el señor Pujol contrata a un tal Martel,",
      "captionSegment": 1829,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 3919,
      "captionEndSec": 3923,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 3925,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3925s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Europa Press documentó un escrito de defensa de septiembre de 2021 que cuestionaba la denuncia de un detective. Se acredita la presentación del escrito, no su contenido.",
      "transcriptSearch": "y el detective presenta una denuncia",
      "captionSegment": 1832,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 3925,
      "captionEndSec": 3929,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-interior",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 3942,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3942s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Ley 5/2014 arts. 10.2, 37.4 y 48.1.c: prohíbe investigar delitos perseguibles de oficio y exige denunciarlos; permite averiguaciones sobre delitos solo perseguibles a instancia de parte por encargo legitimado. La afirmación absoluta requiere matiz.",
      "transcriptSearch": "claro, la ley de seguridad privada del",
      "captionSegment": 1841,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "contexto_juridico",
      "captionStartSec": 3942,
      "captionEndSec": 3948,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 3959,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3959s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha consultado auto original de incoación de pieza 28 ni informe inicial del detective; no se califica su legalidad.",
      "transcriptSearch": "apertura de la de la pieza 28 que en su",
      "captionSegment": 1849,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 3959,
      "captionEndSec": 3964,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 3970,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=3970s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se corroboran encuentros ni venta de información que relata. No se identifica a un tercero a partir de alusiones.",
      "transcriptSearch": "Pues él dice, me he visto con un preso",
      "captionSegment": 1854,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 3970,
      "captionEndSec": 3975,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-interior",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 4002,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4002s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El RD 419/2011 modificó el artículo 6 del Reglamento Penitenciario permitiendo ficheros de internos por seguridad e integridad. No acredita clasificación concreta ni todas las restricciones descritas.",
      "transcriptSearch": "de respeto, el módulo especial de FIES",
      "captionSegment": 1874,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "contexto_juridico",
      "captionStartSec": 4002,
      "captionEndSec": 4007,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 4038,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4038s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Percepción de campaña mediática; no se aporta medición de cobertura ni evidencia de coordinación.",
      "transcriptSearch": "yo creo no creo que haya habido una",
      "captionSegment": 1894,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 4038,
      "captionEndSec": 4042,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 4069,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4069s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Relato de actividad personal en prisión sin documentos independientes.",
      "transcriptSearch": "comillas, es que como abogado de me",
      "captionSegment": 1913,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 4069,
      "captionEndSec": 4072,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pujol",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 4093,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4093s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No consta carta original, identidad del remitente o prueba de su utilización por terceros.",
      "transcriptSearch": "odisea, de que uno de los hijos de Pujol",
      "captionSegment": 1925,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 4093,
      "captionEndSec": 4097,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 4114,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4114s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se han obtenido contrato, comunicaciones ni documentación que permita acreditar el encargo atribuido al despacho o suplantación.",
      "transcriptSearch": "nuestro abogado. El abogado trata al",
      "captionSegment": 1936,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 4114,
      "captionEndSec": 4118,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 4126,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4126s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La defensa situó denuncias del detective en junio de 2020; no verifica el relato de contactos de 2018 ni la motivación atribuida a terceros.",
      "transcriptSearch": "hablando de que eso es en el 2018. En el",
      "captionSegment": 1941,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 4126,
      "captionEndSec": 4128,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 4137,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4137s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha obtenido audio original, cadena de custodia ni peritaje. No puede determinarse audibilidad o autenticidad.",
      "transcriptSearch": "se presenta con una supuesta grabación",
      "captionSegment": 1948,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 4137,
      "captionEndSec": 4142,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-fiscalia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 4175,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4175s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se han consultado autos de intervención o prórrogas concretas; se evita publicar datos de comunicaciones privadas.",
      "transcriptSearch": "donde intervienen durante tres meses las",
      "captionSegment": 1965,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 4175,
      "captionEndSec": 4179,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 4192,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4192s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "LECrim art. 588 bis a y h y art. 588 ter g y h: requisitos de motivación, necesidad, proporcionalidad, control y prórroga de las medidas; sin autos no se determina su cumplimiento concreto.",
      "transcriptSearch": "renovó usted? La ley de enjuiciamiento",
      "captionSegment": 1975,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "contexto_juridico",
      "captionStartSec": 4192,
      "captionEndSec": 4196,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 4210,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4210s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se han localizado actas de incidencias técnicas ni constancia independiente de pérdida de declaraciones.",
      "transcriptSearch": "y y y y se estropean todas las todas las",
      "captionSegment": 1984,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 4210,
      "captionEndSec": 4214,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 4233,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4233s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Auto de 01-06-2021 de pieza 7 documenta registro de 20-10-2020, trece agendas y ampliación del auto habilitante para intervenirlas; no acredita el resto del relato.",
      "transcriptSearch": "hacen un registro y se llevan mis",
      "captionSegment": 1998,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 4233,
      "captionEndSec": 4236,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-kitchen",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 4236,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4236s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Auto de 01-06-2021 documenta incorporación de oficio sobre agendas procedentes de pieza 28 a Kitchen, y advierte que las anotaciones requieren comprobación.",
      "transcriptSearch": "Que es lo que luego han utilizado para",
      "captionSegment": 2000,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 4236,
      "captionEndSec": 4240,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 4258,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4258s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha consultado declaración del tercero que supuestamente rectificó, ni resolución que valore su credibilidad.",
      "transcriptSearch": "dicho, \"Ya mire, me lo inventé todo.",
      "captionSegment": 2009,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 4258,
      "captionEndSec": 4262,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 4281,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4281s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "En marzo de 2022 se publicó que la Sección Tercera estimó recurso de entrega de copia de agendas. No acredita una orden distinta de motivar apertura de pieza 28, ni situación procesal actual.",
      "transcriptSearch": "bueno, la yo recurro eh porque que el",
      "captionSegment": 2020,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 4281,
      "captionEndSec": 4287,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 4296,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4296s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acredita que los diarios estén en un limbo judicial ni que su uso sea ilegal; el auto de 2021 documenta su traslado entre piezas.",
      "transcriptSearch": "mismo todo el contenido de la pieza, los",
      "captionSegment": 2026,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 4296,
      "captionEndSec": 4300,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 8",
      "timeSec": 4314,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4314s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Valoraciones y alusiones sin identificación fiable de la magistrada ni prueba de actuaciones que se le atribuyen; no se crean conexiones.",
      "transcriptSearch": "honorable, claro, la conozco hace 1000",
      "captionSegment": 2035,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion_y_relato_no_verificado",
      "captionStartSec": 4314,
      "captionEndSec": 4318,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-interior",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · RD 419/2011, de 25 de marzo",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/doc.php?id=BOE-A-2011-5463",
      "status": "fuente-externa",
      "text": "Regula ficheros penitenciarios; no establece por sí solo medidas individuales.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-interior",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · Ley 5/2014 de Seguridad Privada, arts. 10, 37 y 48",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2014-3649",
      "status": "fuente-externa",
      "text": "Distingue prohibición de investigar delitos perseguibles de oficio y supuestos de investigación a instancia de parte.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · LO 13/2015",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/doc.php?id=BOE-A-2015-10725",
      "status": "fuente-externa",
      "text": "Regulación de diligencias de investigación tecnológica y garantías.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · LECrim, arts. 588 bis y ter",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1882-6036",
      "status": "fuente-externa",
      "text": "Motivación, necesidad y prórroga; no verifica autos individuales.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Europa Press · petición de nulidad, 15-09-2021",
      "timeSec": null,
      "source": "https://www.europapress.es/nacional/noticia-villarejo-pide-anular-pieza-mercadeo-informacion-advierte-podria-contaminar-todo-tandem-20210915130648.html",
      "status": "fuente-externa",
      "text": "Recoge escrito de defensa de 106 páginas y objeto de pieza 28; las alegaciones no son hechos probados.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-kitchen",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Auto JCI 6, pieza 7, 01-06-2021 · copia publicada por El País",
      "timeSec": null,
      "source": "https://ep00.epimg.net/descargables/2021/06/02/6accbb1893ddcddf7c605d7f66b4bb61.pdf",
      "status": "fuente-externa",
      "text": "Texto recuperado de pp. 1 y 3: registro de 20-10-2020, trece agendas, oficio 8-04-2021 y necesidad de contrastar apuntes. No se verificó CSV; captura de página no disponible.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · orden de entregar copia de agendas, 18-03-2022",
      "timeSec": null,
      "source": "https://elpais.com/espana/2022-03-18/la-audiencia-nacional-ordena-que-villarejo-reciba-una-copia-de-sus-agendas.html",
      "status": "fuente-externa",
      "text": "Crónica de decisión de Sección Tercera; no acredita nulidad del registro.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Servimedia · estimación del recurso sobre agendas",
      "timeSec": null,
      "source": "https://www.servimedia.es/noticias/sala-penal-an-estima-recurso-villarejo-ordena-entregarle-una-copia-agendas/3114877",
      "status": "fuente-externa",
      "text": "Corrobora recurso estimado en piezas 7 y 28; no versa sobre incoación de pieza 28.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-javier-rosa",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Congreso · Diario de Sesiones CI 16, 19-11-2024",
      "timeSec": null,
      "source": "https://www.congreso.es/es/publicaciones-organo?_publicaciones_id_texto=DSCD-15-CI-16.CODI.&_publicaciones_legislatura=XV&_publicaciones_mode=mostrarTextoIntegro&_publicaciones_texto=&p_p_id=publicaciones&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal",
      "status": "fuente-externa",
      "text": "Pregunta parlamentaria sobre cantidades y respuesta de Martín-Blas que señala grabaciones e investigación inconclusa; no ratifica pagos a De la Rosa. No equivale a auditoría de fondos.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Europa Press · archivo provisional de pieza 27, 19-10-2022",
      "timeSec": null,
      "source": "https://www.europapress.es/nacional/noticia-juez-archiva-investigacion-relativa-agencia-detectives-metodo-no-encontrar-encargo-alguno-villarejo-20221019111652.html",
      "status": "fuente-externa",
      "text": "Se refiere a pieza 27 (Método 3), no a pieza 28. No trasladar el archivo de una a otra.",
      "audioVerified": false
    }
  }
];additions.forEach(function(a){var n=d.nodes.find(function(n){return n.id===a.id});if(n){n.podcastNotes=n.podcastNotes||[];n.podcastNotes.push(a.note)}});d.metadata.strictAudit={"version":1,"method":"auditoria_secuencial_segmentos_extraccion_y_contraste","sha256":"1f0de3606d110194f55d17d86ed4bdc06d0078272f76969f3c2c63b4d3543014","hashBasis":"texto_UTF8_devuelto_por_Drive","totalSegments":4146,"reviewedRanges":[[0,221],[221,426],[426,676],[676,950],[950,1224],[1224,1498],[1498,1772],[1772,2046]],"reviewedSegments":2046,"textCoverage":49.3,"lastReviewed":"2026-12-01","segmentIndex":"zero_based_half_open","nextSegment":2046,"audioVerified":false,"fullEditorialQA":false,"strictComplete":false,"legacyEditorialClosure":true,"legacyEditorialPercent":85,"reviewedClaims":170,"documentaryChecks":73,"unresolved":"Pendientes audio, actas periciales, documentación procesal individual y comprobación de alegaciones; no se dan por hechos probados. Tramo 2: identidad de San Román, denuncia de 2025, inventario de piezas/juicios, origen técnico de audios y alegaciones de mediación o irregularidad sin acreditación. Tramo 3: colaboración individual con CESID, correos y actas, motivaciones atribuidas a Sanz Roldán, personación de Podemos, supuesta coincidencia patrimonial Pujol/monarquía, identidad de contactos y programa televisivo, cita de Séneca. No corroborados. Tramo 4: expediente profesional y excedencia, cronología del retorno y pacto con Corcuera, colaboraciones de inteligencia, motivaciones de adscripción, presuntos pagos en Letonia/Lituania y supuesto préstamo Pujol-Santander/PRISA. No corroborados. Tramo 5: nota original de 2014, libro íntegro, supuesta reunión de Ferraz, expedientes y autorizaciones de las grabaciones, acusaciones graves no corroboradas, autos completos de mayo y junio de 2024. Se omiten detalles íntimos e identificaciones especulativas. Tramo 6: estadística policial, expediente profesional (1983/1993), informe UDEF y su fecha, financiación y donantes de primarias, supuesta intervención de Rajoy/Rubalcaba, informes técnicos Castor, atribución KGB y alegaciones personales no corroboradas. No se infieren vínculos ilícitos. Tramo 7: citas atribuidas a Proudhon, Bakunin y Guerra; carta de noviembre de 2017; autoría y motivación de denuncia inicial; expedientes de custodia, hospitalización y comunicaciones; supuesto chantaje a De Egea, libro no identificado, origen de filtraciones y resolución final del recurso pieza 19. Sin cotejo audiovisual ni prueba de acusaciones graves. Tramo 8: medidas penitenciarias y autos de intervención, expediente original de pieza 28, contrato del detective, carta y supuesta rectificación del tercero, justificantes de fondos reservados, grabaciones y su cadena de custodia; resolución sobre motivación de incoación no localizada. Texto del auto de Kitchen recuperado, CSV y captura pendientes."};})();

/* F01: tramo 9, segmentos [2046,2320), sin cotejo audiovisual. */
(function(){var d=window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;if(!d||!d.metadata.strictAudit||d.metadata.strictAudit.nextSegment!==2046)return;var additions=[
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4344,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4344s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Valoración sobre el Estado de derecho; no acredita corrupción generalizada.",
      "transcriptSearch": "estado de derecho es algo más que",
      "captionSegment": 2051,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 4344,
      "captionEndSec": 4350,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-jano",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4366,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4366s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La existencia del archivo Jano se afirma también en las comparecencias de 2021 del mismo entrevistado. No se ha obtenido inventario ni documento del archivo; reiteración no es corroboración independiente.",
      "transcriptSearch": "A los secretos. Nadie sabe, el Archivo",
      "captionSegment": 2062,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_reiterada_no_verificada",
      "captionStartSec": 4366,
      "captionEndSec": 4372,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-jano",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4383,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4383s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se identifica con certeza al general ni los libros atribuidos; no se asigna autoría.",
      "transcriptSearch": "digamos, estructuró el Archivo Jano.",
      "captionSegment": 2067,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 4383,
      "captionEndSec": 4388,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4401,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4401s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Historia institucional de la inteligencia española documentada por el CNI; no acredita continuidad orgánica del supuesto archivo Jano.",
      "transcriptSearch": "que después de la guerra el Servicio de",
      "captionSegment": 2074,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 4401,
      "captionEndSec": 4406,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-defensa",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4409,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4409s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La cooperación alemana en criptografía está documentada, pero no se ha acreditado la intervención personal de Canaris en la organización posterior a la guerra en los términos alegados.",
      "transcriptSearch": "de Canaris, eh, que Canaris prestó una",
      "captionSegment": 2077,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 4409,
      "captionEndSec": 4413,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-defensa",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4417,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4417s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Defensa y CNI documentan ejemplares Enigma utilizados en España y conservados en sus colecciones; no valida todas las afirmaciones sobre adquisición y custodia.",
      "transcriptSearch": "compraron varias Enigmas, como sabe, el",
      "captionSegment": 2081,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 4417,
      "captionEndSec": 4420,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-jano",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4453,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4453s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acredita cifra de 100.000–150.000 fichas ni inventario de personas.",
      "transcriptSearch": "cerrando en unas 100, 150.000 fichas,",
      "captionSegment": 2100,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "cifra_no_verificada",
      "captionStartSec": 4453,
      "captionEndSec": 4458,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-jano",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4467,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4467s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Control de Togas se menciona en el Diario de Sesiones de mayo y octubre de 2021 por el propio Villarejo; no prueba su existencia material ni actividad ilícita.",
      "transcriptSearch": "Control de Togas,",
      "captionSegment": 2106,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_reiterada_no_verificada",
      "captionStartSec": 4467,
      "captionEndSec": 4472,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-audiencia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4483,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4483s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Valoración personal de jueces y fiscales; no equivale a evaluación estadística.",
      "transcriptSearch": "es que la inmensa mayoría de los jueces",
      "captionSegment": 2115,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 4483,
      "captionEndSec": 4487,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-audiencia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4513,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4513s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Referencia imprecisa al regreso de un juez desde Roma; no se identifica inequívocamente ni se atribuye motivación de nombramiento sin resolución.",
      "transcriptSearch": "traen a un juez que estaba en Roma,",
      "captionSegment": 2128,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 4513,
      "captionEndSec": 4518,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4529,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4529s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acredita estrategia de filtración de reuniones con magistrados ni su finalidad.",
      "transcriptSearch": "que cuando he tenido algún juicio han",
      "captionSegment": 2135,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 4529,
      "captionEndSec": 4535,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4545,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4545s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha obtenido encargo ni autorización de seguimiento que corrobore su relato a partir de 2000.",
      "transcriptSearch": "Si a mí en el 2000 el servicio secreto",
      "captionSegment": 2142,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 4545,
      "captionEndSec": 4550,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4576,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4576s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El País informó el 08-08-2019 de 32 TB incautados a Villarejo y su socio conjuntamente. No verifica los 14 TB personales ni el inventario exacto que describe.",
      "transcriptSearch": "fuerte 14 teras de",
      "captionSegment": 2157,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "cifra_parcialmente_contrastada",
      "captionStartSec": 4576,
      "captionEndSec": 4580,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4585,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4585s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Alude a su libro y experiencia personal; no se ha cotejado el libro íntegro ni expediente profesional.",
      "transcriptSearch": "en mi primer libro le estaba dando a mí,",
      "captionSegment": 2161,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 4585,
      "captionEndSec": 4591,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-carrero",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4595,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4595s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Relato autobiográfico de participación policial en investigaciones históricas; no se ha localizado documento que acredite su intervención individual. Se omiten detalles operativos.",
      "captionSegment": 2165,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 4595,
      "captionEndSec": 4601,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-carrero",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4627,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4627s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Atribuye a la CIA la muerte de Carrero Blanco. La documentación histórica atribuye la autoría a ETA; los documentos estadounidenses consultados no acreditan participación de la CIA. No crear arista causal.",
      "captionSegment": 2178,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 4627,
      "captionEndSec": 4630,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4640,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4640s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Crítica a sesgos de confirmación en análisis de inteligencia; no constituye prueba de una práctica universal.",
      "transcriptSearch": "como cualquier servicio de inteligencia",
      "captionSegment": 2186,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 4640,
      "captionEndSec": 4647,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4658,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4658s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El porcentaje del 90 % de información inventada no viene acompañado de metodología ni universo estadístico.",
      "transcriptSearch": "el 90% se inventan las cosas",
      "captionSegment": 2195,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "cifra_no_verificada",
      "captionStartSec": 4658,
      "captionEndSec": 4663,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4678,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4678s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La editorial confirma Legacy of Ashes: The History of the CIA, de Tim Weiner. No se ha comprobado el pasaje ni el porcentaje atribuido.",
      "transcriptSearch": "muchos años que se llama Legado de",
      "captionSegment": 2204,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 4678,
      "captionEndSec": 4680,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4700,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4700s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Atribuye prácticas de informadores ficticios a España sin aportar expedientes comprobables.",
      "transcriptSearch": "Eso ocurre también aquí, en España, eh.",
      "captionSegment": 2215,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 4700,
      "captionEndSec": 4706,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-nsa",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4708,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4708s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acredita el volumen ni origen predominante de inteligencia antiterrorista compartida entre servicios.",
      "transcriptSearch": "tema del yihadismo casi todo lo daba el",
      "captionSegment": 2218,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "cifra_no_verificada",
      "captionStartSec": 4708,
      "captionEndSec": 4713,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-franco",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4731,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4731s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Generalización sobre corrupción del entorno militar de Franco; no se acredita el alcance ni una estructura coordinada por servicios extranjeros.",
      "transcriptSearch": "todo el establishment militar",
      "captionSegment": 2228,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 4731,
      "captionEndSec": 4736,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-mi6",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4740,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4740s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acredita la atribución general de sobornos a MI6 o servicios estadounidenses.",
      "transcriptSearch": "Por los servicios secretos ingleses y",
      "captionSegment": 2233,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 4740,
      "captionEndSec": 4743,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cesid",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4751,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4751s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Carrero Blanco impulsó SECED (1972), no CESID, creado por RD 1558/1977. José Ignacio San Martín dirigió el SECED.",
      "transcriptSearch": "el el CESID",
      "captionSegment": 2238,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "inconsistencia_cronologica",
      "captionStartSec": 4751,
      "captionEndSec": 4754,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-defensa",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4761,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4761s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Documento desclasificado FRUS 198 distingue oposición española en 1973 y contribución logística estadounidense desde España; no acredita sobornos.",
      "transcriptSearch": "porque además a raíz de la de la guerra",
      "captionSegment": 2243,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 4761,
      "captionEndSec": 4766,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-carrero",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4767,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4767s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "España e Israel establecieron relaciones diplomáticas plenas el 17-01-1986; en 1973 todavía no existían esas relaciones plenas.",
      "transcriptSearch": "hm hm hm todavía no habíamos reconocido",
      "captionSegment": 2246,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 4767,
      "captionEndSec": 4773,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-defensa",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4786,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4786s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "UNED identifica Proyecto Islero (1963) e impulso de Muñoz Grandes y Carrero Blanco; no demuestra relación causal con su muerte. Transcripción automática escribe Hilero.",
      "transcriptSearch": "atómica y tal, de el proyecto Hilero,",
      "captionSegment": 2254,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 4786,
      "captionEndSec": 4791,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-kissinger",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4796,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4796s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Archivo histórico estadounidense registra la visita oficial y reunión diplomática en diciembre de 1973. No se acredita que el secretario dirigiera una operación criminal ni un supuesto código de autorización.",
      "transcriptSearch": "Kissinger, que era el que manejaba en",
      "captionSegment": 2258,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 4796,
      "captionEndSec": 4799,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4814,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4814s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Inferencia a partir de la supuesta incapacidad de ETA; no aporta pruebas de participación extranjera. Se omiten detalles operativos y de seguridad del atentado.",
      "captionSegment": 2266,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 4814,
      "captionEndSec": 4819,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4845,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4845s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Alegaciones sobre conocimiento previo y sistemas de vigilancia sin documentación independiente. Se omiten detalles técnicos y operativos.",
      "captionSegment": 2281,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 4845,
      "captionEndSec": 4852,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-golpe-23f",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 9",
      "timeSec": 4921,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4921s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Afirma intervención policial personal en el 23-F; pendiente de expediente, documentación contemporánea y continuación del relato.",
      "transcriptSearch": "me pasó eh con el 23-F, que era el",
      "captionSegment": 2312,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 4921,
      "captionEndSec": 4926,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "CNI · Nuestra historia",
      "timeSec": null,
      "source": "https://www.cni.es/sobre-el-cni/nuestra-historia",
      "status": "fuente-externa",
      "text": "SECED en 1972; CESID en 1977; CNI en 2002. No acredita archivo Jano.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cesid",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · orden de estructura SECED de marzo de 1972",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/doc.php?id=BOE-A-1972-410",
      "status": "fuente-externa",
      "text": "Identifica el Decreto 511/1972 de 3 de marzo como creación del SECED.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cesid",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · RD 1558/1977 de 4 de julio",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/doc.php?id=BOE-A-1977-15200",
      "status": "fuente-externa",
      "text": "Creación del CESID; posterior al fallecimiento de Carrero Blanco.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cesid",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Biblioteca Virtual de Defensa · historia CESID",
      "timeSec": null,
      "source": "https://bibliotecavirtual.defensa.gob.es/BVMDefensa/es/consulta_aut/registro.do?id=490103",
      "status": "fuente-externa",
      "text": "CESID sustituye al SECED y reúne funciones de inteligencia militar.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-defensa",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Ministerio de Defensa · Enigmas",
      "timeSec": null,
      "source": "https://www.defensa.gob.es/portaldecultura/-/-enigmas-",
      "status": "fuente-externa",
      "text": "Colecciones históricas de máquinas de cifrado en España.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-defensa",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "CNI · Museo de Inteligencia",
      "timeSec": null,
      "source": "https://www.cni.es/mundo-cni/museo-de-inteligencia",
      "status": "fuente-externa",
      "text": "Expone máquinas Enigma y otros instrumentos de cifrado.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-jano",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Congreso · comparecencia Villarejo 27-05-2021",
      "timeSec": null,
      "source": "https://www.congreso.es/es/publicaciones-organo?_publicaciones_id_texto=DSCD-14-CI-14.CODI.&_publicaciones_legislatura=XIV&_publicaciones_mode=mostrarTextoIntegro&_publicaciones_texto=&p_p_id=publicaciones&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal",
      "status": "fuente-externa",
      "text": "Testimonio del mismo entrevistado sobre Jano y Control de Togas; no es prueba independiente de existencia.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-jano",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Congreso · comparecencia Villarejo 20-10-2021",
      "timeSec": null,
      "source": "https://www.congreso.es/es/publicaciones-organo?_publicaciones_id_texto=DSCD-14-CI-18.CODI.&_publicaciones_legislatura=XIV&_publicaciones_mode=mostrarTextoIntegro&_publicaciones_texto=&p_p_id=publicaciones&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal",
      "status": "fuente-externa",
      "text": "Reitera alegación de archivo y apartado judicial. Se acredita la declaración, no su contenido.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · archivos desbloqueados 08-08-2019",
      "timeSec": null,
      "source": "https://elpais.com/politica/2019/08/08/actualidad/1565276285_180743.html",
      "status": "fuente-externa",
      "text": "Crónica informa 32 TB del conjunto incautado a Villarejo y su socio; no confirma volumen individual.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-carrero",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Archivo General de la Administración · magnicidios del siglo XX",
      "timeSec": null,
      "source": "https://www.cultura.gob.es/cultura/areas/archivos/mc/archivos/aga/actividades-y-exposiciones/destacados/magnicidios.html",
      "status": "fuente-externa",
      "text": "Contexto documental de la autoría de ETA y aparición de hipótesis de implicación estadounidense; no prueba estas últimas.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cia",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · revisión historiográfica 17-12-2023",
      "timeSec": null,
      "source": "https://elpais.com/espana/2023-12-17/el-asesinato-de-carrero-ni-lleno-de-enigmas-ni-tan-trascendental.html?outputType=amp",
      "status": "fuente-externa",
      "text": "Historiadores consultados no encuentran respaldo documental a hipótesis CIA; no implica certeza absoluta de inexistencia.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-kissinger",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Departamento de Estado · viajes oficiales de Kissinger",
      "timeSec": null,
      "source": "https://history.state.gov/departmenthistory/travels/secretary/kissinger-henry-a",
      "status": "fuente-externa",
      "text": "Registra visita oficial a España en diciembre de 1973; no prueba cambio de agenda ni intención delictiva.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-kissinger",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "FRUS · documento 195, informe diplomático 22-12-1973",
      "timeSec": null,
      "source": "https://history.state.gov/historicaldocuments/frus1969-76ve15p2/d195",
      "status": "fuente-externa",
      "text": "Recoge conversación diplomática sobre Oriente Medio y seguridad mediterránea; no acredita participación en atentado.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-kissinger",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "FRUS · documento 196, memorando a Nixon 21-12-1973",
      "timeSec": null,
      "source": "https://history.state.gov/historicaldocuments/frus1969-76ve15p2Ed2/d196",
      "status": "fuente-externa",
      "text": "Informa de la reivindicación de ETA y analiza repercusiones políticas. No demuestra conocimiento previo.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-defensa",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "FRUS · documento 198, estudio del NSC sobre España",
      "timeSec": null,
      "source": "https://history.state.gov/historicaldocuments/frus1969-76ve15p2/d198",
      "status": "fuente-externa",
      "text": "Reconoce contribución logística desde España en 1973 pese a oposición española. No aporta pruebas de sobornos.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-carrero",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "UNED · Proyecto Islero",
      "timeSec": null,
      "source": "https://canal.uned.es/video/68c91827450ebf3ef10f7596",
      "status": "fuente-externa",
      "text": "Proyecto iniciado en 1963, impulso de Muñoz Grandes y Carrero Blanco. No acredita relación causal con su muerte.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cia",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Penguin Random House · Legacy of Ashes",
      "timeSec": null,
      "source": "https://www.penguinrandomhouse.com/books/188076/legacy-of-ashes-national-book-award-winner-by-tim-weiner/9780307389008/",
      "status": "fuente-externa",
      "text": "Confirma obra y autor Tim Weiner; no valida porcentaje referido por entrevistado.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-carrero",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · hemeroteca relaciones diplomáticas España-Israel 17-01-1986",
      "timeSec": null,
      "source": "https://elpais.com/diario/1986/01/17/portada/506300402_850215.html",
      "status": "fuente-externa",
      "text": "Anuncio contemporáneo del establecimiento de relaciones diplomáticas plenas.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-defensa",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Ejército de Tierra · Enigma en la Academia de Artillería",
      "timeSec": null,
      "source": "https://ejercito.defensa.gob.es/unidades/Segovia/acart/Noticias/2018/076.html",
      "status": "fuente-externa",
      "text": "Documenta ejemplares llegados a España durante la Guerra Civil; no acredita toda la cadena de colaboración alegada.",
      "audioVerified": false
    }
  }
];additions.forEach(function(a){var n=d.nodes.find(function(n){return n.id===a.id});if(n){n.podcastNotes=n.podcastNotes||[];n.podcastNotes.push(a.note)}});d.metadata.strictAudit={"version":1,"method":"auditoria_secuencial_segmentos_extraccion_y_contraste","sha256":"1f0de3606d110194f55d17d86ed4bdc06d0078272f76969f3c2c63b4d3543014","hashBasis":"texto_UTF8_devuelto_por_Drive","totalSegments":4146,"reviewedRanges":[[0,221],[221,426],[426,676],[676,950],[950,1224],[1224,1498],[1498,1772],[1772,2046],[2046,2320]],"reviewedSegments":2320,"textCoverage":56,"lastReviewed":"2026-12-01","segmentIndex":"zero_based_half_open","nextSegment":2320,"audioVerified":false,"fullEditorialQA":false,"strictComplete":false,"legacyEditorialClosure":true,"legacyEditorialPercent":85,"reviewedClaims":201,"documentaryChecks":92,"unresolved":"Pendientes audio, actas periciales, documentación procesal individual y comprobación de alegaciones; no se dan por hechos probados. Tramo 2: identidad de San Román, denuncia de 2025, inventario de piezas/juicios, origen técnico de audios y alegaciones de mediación o irregularidad sin acreditación. Tramo 3: colaboración individual con CESID, correos y actas, motivaciones atribuidas a Sanz Roldán, personación de Podemos, supuesta coincidencia patrimonial Pujol/monarquía, identidad de contactos y programa televisivo, cita de Séneca. No corroborados. Tramo 4: expediente profesional y excedencia, cronología del retorno y pacto con Corcuera, colaboraciones de inteligencia, motivaciones de adscripción, presuntos pagos en Letonia/Lituania y supuesto préstamo Pujol-Santander/PRISA. No corroborados. Tramo 5: nota original de 2014, libro íntegro, supuesta reunión de Ferraz, expedientes y autorizaciones de las grabaciones, acusaciones graves no corroboradas, autos completos de mayo y junio de 2024. Se omiten detalles íntimos e identificaciones especulativas. Tramo 6: estadística policial, expediente profesional (1983/1993), informe UDEF y su fecha, financiación y donantes de primarias, supuesta intervención de Rajoy/Rubalcaba, informes técnicos Castor, atribución KGB y alegaciones personales no corroboradas. No se infieren vínculos ilícitos. Tramo 7: citas atribuidas a Proudhon, Bakunin y Guerra; carta de noviembre de 2017; autoría y motivación de denuncia inicial; expedientes de custodia, hospitalización y comunicaciones; supuesto chantaje a De Egea, libro no identificado, origen de filtraciones y resolución final del recurso pieza 19. Sin cotejo audiovisual ni prueba de acusaciones graves. Tramo 8: medidas penitenciarias y autos de intervención, expediente original de pieza 28, contrato del detective, carta y supuesta rectificación del tercero, justificantes de fondos reservados, grabaciones y su cadena de custodia; resolución sobre motivación de incoación no localizada. Texto del auto de Kitchen recuperado, CSV y captura pendientes. Tramo 9: inventario y origen de Jano/Control de Togas, autoría y libros atribuidos, expediente profesional, medidas de seguimiento desde 2000, volumen individual de archivos, porcentajes atribuidos a Weiner, supuestos sobornos, hipótesis CIA y relato personal sobre 23-F. No se convierten en hechos ni relaciones de control; se excluyen detalles operativos de violencia."};})();

/* F01: tramo 10, segmentos [2320,2594), sin cotejo audiovisual. */
(function(){var d=window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;if(!d||!d.metadata.strictAudit||d.metadata.strictAudit.nextSegment!==2320)return;var additions=[
  {
    "id": "cv26-carrillo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 4941,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4941s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acredita el encuentro personal con Carrillo ni su fecha mediante agenda o fuente independiente.",
      "captionSegment": 2321,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 4941,
      "captionEndSec": 4945,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-golpe-23f",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 4952,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4952s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Pronóstico sobre imposibilidad de conocer el 23-F. La desclasificación de febrero de 2026 permite consultar documentación, sin garantía de exhaustividad.",
      "captionSegment": 2326,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 4952,
      "captionEndSec": 4955,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-saiz",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 4958,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4958s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Nombrado director CNI en abril de 2004 y cesado en julio de 2009. No se prueba una relación de dependencia personal ilícita respecto de Bono.",
      "captionSegment": 2329,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 4958,
      "captionEndSec": 4963,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-saiz",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 4971,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4971s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha acreditado la supuesta organización de actividades privadas del rey emérito; no se infieren vínculos ilícitos.",
      "captionSegment": 2337,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 4971,
      "captionEndSec": 4975,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-saiz",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 4985,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=4985s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Saiz declaró en televisión en febrero de 2026 que archivos del 23-F estaban empobrecidos por eliminación de documentos. No acredita destrucción de casi todo ni responsabilidad individual.",
      "captionSegment": 2342,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 4985,
      "captionEndSec": 4991,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5008,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5008s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Alude a su libro; no se ha cotejado íntegro con el relato.",
      "captionSegment": 2352,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 5008,
      "captionEndSec": 5014,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-calderon",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5039,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5039s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha acreditado el motivo atribuido a su salida anterior ni responsabilidad penal personal. No se reproducen detalles operativos del golpe.",
      "captionSegment": 2369,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 5039,
      "captionEndSec": 5042,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-calderon",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5057,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5057s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "RD 1202/1996 acredita nombramiento como director CESID el 24-05-1996; no acredita finalidad de encubrimiento.",
      "captionSegment": 2376,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_parcialmente_contrastado",
      "captionStartSec": 5057,
      "captionEndSec": 5062,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cesid",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5064,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5064s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha comprobado el informe concreto citado ni la supuesta destitución de todos sus autores. Índice desclasificado consultado, sin identificación inequívoca del informe por la denominación transcrita.",
      "captionSegment": 2379,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 5064,
      "captionEndSec": 5069,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5082,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5082s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha acreditado actuación policial personal durante el 23-F. Se omiten detalles operativos.",
      "captionSegment": 2387,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 5082,
      "captionEndSec": 5087,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-calderon",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5110,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5110s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acreditan represalias ni nombramientos familiares mediante resoluciones administrativas o expediente.",
      "captionSegment": 2400,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 5110,
      "captionEndSec": 5113,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5128,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5128s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se verifica la estructura interna de archivos descrita; se omiten detalles de seguridad.",
      "captionSegment": 2408,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 5128,
      "captionEndSec": 5134,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-bono",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5167,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5167s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha acreditado posesión irregular de documentos clasificados por Bono; no se crea arista de apropiación.",
      "captionSegment": 2423,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 5167,
      "captionEndSec": 5172,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5191,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5191s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Alega carácter privado de sus notas; no se han inspeccionado inventario, resoluciones de clasificación ni obligaciones aplicables al material concreto.",
      "captionSegment": 2434,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 5191,
      "captionEndSec": 5194,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5207,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5207s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Ley 9/1968 regula clasificación expresa; el carácter personal de unas notas no permite por sí solo descartar otras obligaciones legales de secreto o custodia.",
      "captionSegment": 2444,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "contexto_juridico",
      "captionStartSec": 5207,
      "captionEndSec": 5211,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5250,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5250s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha cotejado el libro completo ni se acredita la relación autobiográfica con servicios extranjeros.",
      "captionSegment": 2465,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 5250,
      "captionEndSec": 5254,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5276,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5276s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Atribuye continuidad de encargos a gobiernos sucesivos; no se han localizado nombramientos o encargos concretos.",
      "captionSegment": 2475,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 5276,
      "captionEndSec": 5280,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-yak",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5299,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5299s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No identifica al supuesto ministro que le encargó investigación. BOE 17-04-2004 distingue Justicia (López Aguilar) e Interior (Alonso); no se resuelve identidad por inferencia.",
      "captionSegment": 2486,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "transcripcion_ambigua",
      "captionStartSec": 5299,
      "captionEndSec": 5305,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-yak",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5333,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5333s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Bono declaró ante el Senado en 2005 cifras de 149.000 y 38.500 euros. En 2017 Defensa matizó la cuestión de importes efectivamente abonados. No se acredita un desvío personal de 100.000 euros.",
      "captionSegment": 2501,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "cifra_parcialmente_contrastada",
      "captionStartSec": 5333,
      "captionEndSec": 5338,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-yak",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5345,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5345s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Comparecencia de 2005 documenta propietario libanés arrendador; no prueba destino ilícito de fondos a sociedades libanesas.",
      "captionSegment": 2507,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 5345,
      "captionEndSec": 5351,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5357,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5357s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha localizado informe de avance ni orden de detener investigación atribuida al ministro.",
      "captionSegment": 2512,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 5357,
      "captionEndSec": 5360,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-sanz-roldan",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5376,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5376s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Nombramiento como JEMAD el 25-06-2004 confirmado por RD 1559/2004; no prueba posesión irregular de facturas ni conductas patrimoniales.",
      "captionSegment": 2523,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_parcialmente_contrastado",
      "captionStartSec": 5376,
      "captionEndSec": 5380,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-bono",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5380,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5380s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha cotejado pasaje del libro citado ni obtención concreta de documentación.",
      "captionSegment": 2525,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 5380,
      "captionEndSec": 5385,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-11m-atentado",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5413,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5413s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Atribución a servicios franceses y marroquíes sin respaldo probatorio en documentación consultada. La autoría yihadista fue confirmada judicialmente. No se crean aristas causales ni se reproducen detalles operativos.",
      "captionSegment": 2542,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 5413,
      "captionEndSec": 5417,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-aznar",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5446,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5446s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Interpretación geopolítica de política exterior española; no acredita causalidad respecto de atentados.",
      "captionSegment": 2556,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 5446,
      "captionEndSec": 5451,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-bush",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5459,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5459s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Crisis de Perejil: mediación de Colin Powell y acuerdo de 20-07-2002, formalizado el 22. No acredita que Francia dirigiera acciones criminales.",
      "captionSegment": 2562,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 5459,
      "captionEndSec": 5462,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-aznar",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5481,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5481s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Valoración del acercamiento de Aznar a Bush. No prueba motivaciones secretas ni nexos causales con terrorismo.",
      "captionSegment": 2574,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 5481,
      "captionEndSec": 5485,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-11m-atentado",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5500,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5500s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Reitera hipótesis geopolítica sin evidencia suficiente; no se reemplaza la resolución judicial por testimonio no corroborado.",
      "captionSegment": 2583,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 5500,
      "captionEndSec": 5504,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-11m-atentado",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 10",
      "timeSec": 5514,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5514s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Acusación sobre responsabilidad policial no corroborada; se excluyen detalles operativos y no se añade conexión causal.",
      "captionSegment": 2590,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 5514,
      "captionEndSec": 5518,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-golpe-23f",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Moncloa · Consejo de Ministros 24-02-2026",
      "timeSec": null,
      "source": "https://www.lamoncloa.gob.es/consejodeministros/resumenes/Paginas/2026/240226-rueda-prensa-ministros.aspx",
      "status": "fuente-externa",
      "text": "Acuerdo de desclasificación de documentación del 23-F.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-golpe-23f",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Moncloa · índice de documentos desclasificados 25-02-2026",
      "timeSec": null,
      "source": "https://www.lamoncloa.gob.es/consejodeministros/paginas/desclasificacion-documentos-23f.aspx",
      "status": "fuente-externa",
      "text": "Índice público de documentos; no acredita que el fondo sea exhaustivo ni se han leído todos los expedientes.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-saiz",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "La Sexta · entrevista a Alberto Saiz 25-02-2026",
      "timeSec": null,
      "source": "https://www.lasexta.com/programas/mas-vale-tarde/alberto-saiz-exjefe-cni-desclasificacion-23f-estoy-sabiendo-mas-cosas-ahora-que-sabia-entonces_20260225699f42e62f00a0468827f901.html",
      "status": "fuente-externa",
      "text": "Testimonio del exdirector sobre archivos empobrecidos; no inventario de destrucciones.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-saiz",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Antena 3 · entrevista a Alberto Saiz 26-02-2026",
      "timeSec": null,
      "source": "https://www.antena3.com/programas/espejo-publico/noticias/alberto-saiz-revela-que-desaparecido-documentacion-que-acredita-participacion-cni-23f-intervencion-fue-decisiva_2026022669a019419243cc133c6484b9.html",
      "status": "fuente-externa",
      "text": "Declaraciones del mismo testigo sobre documentación desaparecida; no corroboración independiente de alcance.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-saiz",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · RD 607/2004",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/doc.php?id=BOE-A-2004-7004",
      "status": "fuente-externa",
      "text": "Nombramiento 19-04-2004.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-saiz",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · RD 1090/2009",
      "timeSec": null,
      "source": "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2009-11128",
      "status": "fuente-externa",
      "text": "Cese 03-07-2009.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-calderon",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · RD 1202/1996",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/doc.php?id=BOE-A-1996-11892",
      "status": "fuente-externa",
      "text": "Nombramiento 24-05-1996; no acredita motivos ocultos.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-calderon",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · RD 754/2001",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/doc.php?id=BOE-A-2001-12636",
      "status": "fuente-externa",
      "text": "Cese 29-06-2001.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · Ley 9/1968 de secretos oficiales",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1968-444",
      "status": "fuente-externa",
      "text": "Contexto normativo histórico de clasificación expresa; no califica archivos individuales.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-yak",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Senado · Comisión de Defensa 21-12-2005",
      "timeSec": null,
      "source": "https://www.congreso.es/es/publicaciones-organo?_publicaciones_id_texto=SEC200512210260.CODI.&_publicaciones_legislatura=VIII&_publicaciones_mode=mostrarTextoIntegro&_publicaciones_texto=&p_p_id=publicaciones&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal",
      "status": "fuente-externa",
      "text": "Comparecencia de Bono sobre precios y sucesivas subcontrataciones; no prueba desvíos ilícitos.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-yak",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Congreso · Comisión de Defensa 16-01-2017",
      "timeSec": null,
      "source": "https://www.congreso.es/ca/publicaciones-organo?_publicaciones_id_texto=DSCD-12-CO-94.CODI.&_publicaciones_legislatura=XII&_publicaciones_mode=mostrarTextoIntegro&p_p_id=publicaciones&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal",
      "status": "fuente-externa",
      "text": "Comparecencia posterior distingue importes de subcontratación y cantidades efectivamente pagadas; consulta de extracto indexado, apertura íntegra no disponible.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-yak",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Consejo de Estado · dictamen 481/2016",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/doc.php?id=CE-D-2016-481",
      "status": "fuente-externa",
      "text": "Fecha 20-10-2016; aprecia responsabilidad patrimonial y deficiencias de supervisión, distingue ámbito penal.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-sanz-roldan",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · RD 1559/2004",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/doc.php?id=BOE-A-2004-12021",
      "status": "fuente-externa",
      "text": "Nombramiento JEMAD el 25-06-2004.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-interior",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · RD 558/2004",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/doc.php?id=BOE-A-2004-6893",
      "status": "fuente-externa",
      "text": "Nombramientos ministeriales 17-04-2004.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-bush",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · acuerdo Perejil 20-07-2002",
      "timeSec": null,
      "source": "https://elpais.com/elpais/2002/07/20/actualidad/1027153017_850215.html",
      "status": "fuente-externa",
      "text": "Acuerdo y gestiones de Powell; no implica causalidad con hechos posteriores.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-bush",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · formalización 22-07-2002",
      "timeSec": null,
      "source": "https://elpais.com/elpais/2002/07/22/actualidad/1027325818_850215.html",
      "status": "fuente-externa",
      "text": "Formalización del acuerdo bilateral.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-11m-atentado",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · resolución del Supremo 17-07-2008",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20080717/el-tribunal-supremo-ratifica-la-absolucion-del-el-egipcio-y-exculpa-a-cuatro-condenados/116470.shtml",
      "status": "fuente-externa",
      "text": "Crónica contemporánea de la resolución de casación; no se ha consultado aquí la sentencia íntegra.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-11m-atentado",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · revisión judicial del 11-M",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/aniversario-11-m/condenados/",
      "status": "fuente-externa",
      "text": "Recoge hechos probados relativos a autoría yihadista. No respalda atribución a servicios extranjeros.",
      "audioVerified": false
    }
  }
];additions.forEach(function(a){var n=d.nodes.find(function(n){return n.id===a.id});if(n){n.podcastNotes=n.podcastNotes||[];n.podcastNotes.push(a.note)}});d.metadata.strictAudit={"version":1,"method":"auditoria_secuencial_segmentos_extraccion_y_contraste","sha256":"1f0de3606d110194f55d17d86ed4bdc06d0078272f76969f3c2c63b4d3543014","hashBasis":"texto_UTF8_devuelto_por_Drive","totalSegments":4146,"reviewedRanges":[[0,221],[221,426],[426,676],[676,950],[950,1224],[1224,1498],[1498,1772],[1772,2046],[2046,2320],[2320,2594]],"reviewedSegments":2594,"textCoverage":62.6,"lastReviewed":"2026-12-01","segmentIndex":"zero_based_half_open","nextSegment":2594,"audioVerified":false,"fullEditorialQA":false,"strictComplete":false,"legacyEditorialClosure":true,"legacyEditorialPercent":85,"reviewedClaims":230,"documentaryChecks":110,"unresolved":"Pendientes audio, actas periciales, documentación procesal individual y comprobación de alegaciones; no se dan por hechos probados. Tramo 2: identidad de San Román, denuncia de 2025, inventario de piezas/juicios, origen técnico de audios y alegaciones de mediación o irregularidad sin acreditación. Tramo 3: colaboración individual con CESID, correos y actas, motivaciones atribuidas a Sanz Roldán, personación de Podemos, supuesta coincidencia patrimonial Pujol/monarquía, identidad de contactos y programa televisivo, cita de Séneca. No corroborados. Tramo 4: expediente profesional y excedencia, cronología del retorno y pacto con Corcuera, colaboraciones de inteligencia, motivaciones de adscripción, presuntos pagos en Letonia/Lituania y supuesto préstamo Pujol-Santander/PRISA. No corroborados. Tramo 5: nota original de 2014, libro íntegro, supuesta reunión de Ferraz, expedientes y autorizaciones de las grabaciones, acusaciones graves no corroboradas, autos completos de mayo y junio de 2024. Se omiten detalles íntimos e identificaciones especulativas. Tramo 6: estadística policial, expediente profesional (1983/1993), informe UDEF y su fecha, financiación y donantes de primarias, supuesta intervención de Rajoy/Rubalcaba, informes técnicos Castor, atribución KGB y alegaciones personales no corroboradas. No se infieren vínculos ilícitos. Tramo 7: citas atribuidas a Proudhon, Bakunin y Guerra; carta de noviembre de 2017; autoría y motivación de denuncia inicial; expedientes de custodia, hospitalización y comunicaciones; supuesto chantaje a De Egea, libro no identificado, origen de filtraciones y resolución final del recurso pieza 19. Sin cotejo audiovisual ni prueba de acusaciones graves. Tramo 8: medidas penitenciarias y autos de intervención, expediente original de pieza 28, contrato del detective, carta y supuesta rectificación del tercero, justificantes de fondos reservados, grabaciones y su cadena de custodia; resolución sobre motivación de incoación no localizada. Texto del auto de Kitchen recuperado, CSV y captura pendientes. Tramo 9: inventario y origen de Jano/Control de Togas, autoría y libros atribuidos, expediente profesional, medidas de seguimiento desde 2000, volumen individual de archivos, porcentajes atribuidos a Weiner, supuestos sobornos, hipótesis CIA y relato personal sobre 23-F. No se convierten en hechos ni relaciones de control; se excluyen detalles operativos de violencia. Tramo 10: encuentro con Carrillo, inventario de documentos destruidos del 23-F, informe mencionado y expediente profesional, supuestas represalias, clasificación de notas, informes Yak-42 y facturas, libro citado y acusaciones de implicación extranjera en 11-M. No se dan por hechos probados ni se incluyen detalles operativos."};})();

/* F01: tramo 11, segmentos [2594,2868), sin cotejo audiovisual. */
(function(){var d=window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;if(!d||!d.metadata.strictAudit||d.metadata.strictAudit.nextSegment!==2594)return;var additions=[
  {
    "id": "cv26-11m-atentado",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5526,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5526s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Atribución de responsabilidad policial y extranjera sin pruebas independientes aportadas. No sustituye hechos probados de las resoluciones judiciales; se omiten detalles operativos.",
      "captionSegment": 2595,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 5526,
      "captionEndSec": 5529,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-11m-atentado",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5563,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5563s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Relato sobre supuestas deficiencias policiales sin expediente independiente consultado. Se omiten detalles operativos.",
      "captionSegment": 2611,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 5563,
      "captionEndSec": 5570,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-11m-atentado",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5598,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5598s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El entrevistado descarta colaboración deliberada del Gobierno español; su valoración no acredita las restantes acusaciones.",
      "captionSegment": 2626,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 5598,
      "captionEndSec": 5603,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-11m-atentado",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5613,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5613s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Generalización sobre ocultación de errores por funcionarios; no acredita encubrimiento concreto.",
      "captionSegment": 2632,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion_y_alegacion",
      "captionStartSec": 5613,
      "captionEndSec": 5617,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-11m-atentado",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5623,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5623s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Crítica a la investigación pericial sin peritaje original contrastado en este tramo. No se incluyen detalles de materiales ni procedimientos.",
      "captionSegment": 2638,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 5623,
      "captionEndSec": 5628,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-11m-atentado",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5672,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5672s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Afirmación general de destrucción de pruebas no acreditada en los términos absolutos expuestos; pendiente de consulta de inventarios y resoluciones.",
      "captionSegment": 2660,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 5672,
      "captionEndSec": 5676,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-policia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5680,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5680s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Acusaciones sobre actuaciones de responsables policiales; no se ha comprobado orden o resolución concreta. No se atribuye delito.",
      "captionSegment": 2664,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 5680,
      "captionEndSec": 5686,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5700,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5700s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El tramo 3 documentó condena y modificación posterior en apelación; la firmeza actual de cada pieza exige resolución individual, no se presume.",
      "captionSegment": 2673,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 5700,
      "captionEndSec": 5703,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-fiscalia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5706,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5706s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Condena de Álvaro García Ortiz por revelación de datos reservados, sentencia publicada el 09-12-2025; incidente de nulidad rechazado el 26-02-2026. Existió voto particular discrepante.",
      "captionSegment": 2677,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado",
      "captionStartSec": 5706,
      "captionEndSec": 5710,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5711,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5711s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La duración de su primer juicio requiere distinguir apertura, sesiones y resolución; no se ha contrastado la cifra de un año.",
      "captionSegment": 2680,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "cifra_no_verificada",
      "captionStartSec": 5711,
      "captionEndSec": 5714,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-11m-atentado",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5714,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5714s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Vista oral del 15-02-2007 al 02-07-2007, 57 sesiones. No tres meses.",
      "captionSegment": 2682,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "inconsistencia_cronologica",
      "captionStartSec": 5714,
      "captionEndSec": 5717,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-11m-atentado",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5725,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5725s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La duración de un juicio por sí sola no prueba insuficiencia investigadora ni encubrimiento.",
      "captionSegment": 2689,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 5725,
      "captionEndSec": 5729,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pegasus",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5748,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5748s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Infecciones de dispositivos gubernamentales documentadas; segundo archivo provisional el 22-01-2026 por falta de cooperación judicial israelí. No se determinó autoría.",
      "captionSegment": 2701,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 5748,
      "captionEndSec": 5753,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cembrero",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5747,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5747s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se identifica el artículo concreto citado ni se cuantifica la escala alegada.",
      "captionSegment": 2700,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 5747,
      "captionEndSec": 5751,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5761,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5761s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Fecha de jubilación y contactos posteriores requieren expediente o fuentes independientes.",
      "captionSegment": 2706,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 5761,
      "captionEndSec": 5764,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5770,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5770s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Relato autobiográfico de contactos con antiguos integrantes de servicios; no acredita cooperación institucional.",
      "captionSegment": 2711,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 5770,
      "captionEndSec": 5774,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-maduro",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5782,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5782s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Episodio 121 de Génesis 2:24 publicado el 28-08-2025; título y descripción documentan pronóstico anterior a captura de Maduro. No cotejado el episodio completo.",
      "captionSegment": 2717,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 5782,
      "captionEndSec": 5786,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5817,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5817s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Pronóstico de detención posterior a caída de Maduro; el 19-05-2026 se comunicó imputación, no detención. No hay prueba de nexo causal.",
      "captionSegment": 2733,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "prediccion_parcial",
      "captionStartSec": 5817,
      "captionEndSec": 5820,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-hsi",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5828,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5828s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La denominación SHI de subtítulos podría corresponder a HSI por contexto; no se certifica sin audio.",
      "captionSegment": 2741,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "transcripcion_ambigua",
      "captionStartSec": 5828,
      "captionEndSec": 5836,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-hsi",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5838,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5838s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Informe CRS R44269 identifica HSI como directorado creado en reorganización de ICE en 2010. No se confunde con Patriot Act ni se atribuye su creación inmediata a esa ley.",
      "captionSegment": 2744,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "contexto_institucional",
      "captionStartSec": 5838,
      "captionEndSec": 5843,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-hsi",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5851,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5851s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha verificado plantilla a fecha de entrevista ni composición étnica; no se infieren proporciones.",
      "captionSegment": 2750,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "cifra_no_verificada",
      "captionStartSec": 5851,
      "captionEndSec": 5854,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-hsi",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5861,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5861s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acredita que Miami sea sede central ni centro de una supuesta coordinación de actuaciones contra Maduro y Zapatero.",
      "captionSegment": 2756,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 5861,
      "captionEndSec": 5864,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-udef",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5869,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5869s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No consta documento oficial que acredite la entrega específica de información por HSI a UDEF con la finalidad alegada.",
      "captionSegment": 2760,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 5869,
      "captionEndSec": 5876,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-trump",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5898,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5898s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Atribución de motivación política no corroborada por órdenes o comunicaciones auténticas.",
      "captionSegment": 2773,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 5898,
      "captionEndSec": 5903,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-maduro",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5922,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5922s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "ONU documenta intervención estadounidense de 03-01-2026 que condujo a captura de Maduro. No se infiere de ella un plan contra autoridades españolas.",
      "captionSegment": 2783,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 5922,
      "captionEndSec": 5926,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5935,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5935s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Imputación comunicada el 19-05-2026 por organización criminal, tráfico de influencias y falsedad documental; la defensa negó intervención en rescate el 17-06-2026. No consta prueba de coincidencia intencionada con viaje.",
      "captionSegment": 2788,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 5935,
      "captionEndSec": 5941,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-dea",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5947,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5947s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acreditan encargos personales ni afirmaciones sobre autonomía operativa en República Dominicana.",
      "captionSegment": 2793,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 5947,
      "captionEndSec": 5951,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5966,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5966s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Alusiones a terceros y colaboración con servicios sin respaldo documental; se evita crear conexiones personales especulativas.",
      "captionSegment": 2802,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 5966,
      "captionEndSec": 5970,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 5994,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=5994s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Supuesto plan de detención internacional y filtraciones diplomáticas no corroborados; la imputación conocida no acredita el relato.",
      "captionSegment": 2815,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 5994,
      "captionEndSec": 5998,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 6027,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6027s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se han obtenido comunicaciones ni documentación sobre cancelación del viaje por el motivo descrito.",
      "captionSegment": 2832,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 6027,
      "captionEndSec": 6031,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 6039,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6039s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Valoración hipotética de repercusiones políticas, no un acontecimiento consumado.",
      "captionSegment": 2839,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 6039,
      "captionEndSec": 6043,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 6057,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6057s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Caracterización de Francia y Marruecos como enemigos permanentes; juicio geopolítico, no hecho histórico universal.",
      "captionSegment": 2851,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 6057,
      "captionEndSec": 6062,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 6065,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6065s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Afirmación de victorias españolas universales antes de los Borbones sin respaldo documental; no se valida la generalización.",
      "captionSegment": 2855,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "generalizacion_no_acreditada",
      "captionStartSec": 6065,
      "captionEndSec": 6071,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 11",
      "timeSec": 6087,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6087s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El protectorado y la delimitación de zonas se formalizaron en acuerdos de 1912; no se acredita subordinación permanente de Marruecos. Se reserva el contraste histórico ampliado para el siguiente tramo.",
      "captionSegment": 2864,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 6087,
      "captionEndSec": 6091,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-11m-atentado",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · Veinte años del 11M",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20240229/veinte-anos-del-11m/15991956.shtml",
      "status": "fuente-externa",
      "text": "Fechas de apertura y conclusión de vista oral.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-11m-atentado",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · juicio visto para sentencia 02-07-2007",
      "timeSec": null,
      "source": "https://elpais.com/elpais/2007/07/02/actualidad/1183364218_850215.html",
      "status": "fuente-externa",
      "text": "57 sesiones desde 15-02-2007.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-fiscalia",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "EFE · sentencia García Ortiz 09-12-2025",
      "timeSec": null,
      "source": "https://efe.com/espana/2025-12-09/sentencia-fiscal-general-tribunal-supremo/",
      "status": "fuente-externa",
      "text": "Condena y voto particular; distingue filtración y nota informativa.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-fiscalia",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · rechazo de nulidad 26-02-2026",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20260226/supremo-rechaza-anular-condena-exfiscal-general-estado-revelacion-secretos/16955912.shtml",
      "status": "fuente-externa",
      "text": "Rechazo de incidente de nulidad; no se ha comprobado eventual vía constitucional.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-fiscalia",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · anuncio del fallo 20-11-2025",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20251120/supremo-condena-fiscal-general-revelacion-datos-inhabilitacion-dos-anos-multa/16824031.shtml",
      "status": "fuente-externa",
      "text": "Comunicación del fallo condenatorio firme.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-pegasus",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · segundo archivo 22-01-2026",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20260122/juez-archiva-caso-pegasus-falta-colaboracion-israel/16905344.shtml",
      "status": "fuente-externa",
      "text": "Archivo por falta de cooperación; autoría no determinada.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-pegasus",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "EFE · archivo 22-01-2026",
      "timeSec": null,
      "source": "https://efe.com/espana/2026-01-22/pegasus-archivado-espionaje-politicos-israel/",
      "status": "fuente-externa",
      "text": "Corrobora decisión procesal; no atribuye responsabilidad.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-maduro",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Podcast Rex · listado de episodios agosto 2025",
      "timeSec": null,
      "source": "https://podcastrex.com/shows/genesis-224-podcast/episodes?page=3",
      "status": "fuente-externa",
      "text": "Fecha 28-08-2025 y título episodio 121.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Génesis 2:24 · episodio 121",
      "timeSec": null,
      "source": "https://www.youtube.com/watch?v=69KwZkDkBG4",
      "status": "fuente-externa",
      "text": "Título del episodio pronostica detención; audio no cotejado.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-hsi",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Congressional Research Service · R44269",
      "timeSec": null,
      "source": "https://www.everycrsreport.com/reports/R44269.html",
      "status": "fuente-externa",
      "text": "Creación de HSI por reorganización de ICE en 2010.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-maduro",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "ONU · declaraciones del Secretario General 05-01-2026",
      "timeSec": null,
      "source": "https://venezuela.un.org/es/307995-declaraciones-del-secretario-general-ante-el-consejo-de-seguridad-sobre-venezuela",
      "status": "fuente-externa",
      "text": "Contexto de intervención estadounidense del 03-01-2026.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-maduro",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "ONU · Consejo de Derechos Humanos, sesión 63",
      "timeSec": null,
      "source": "https://transcripts.un.org/en/hrc/63/18",
      "status": "fuente-externa",
      "text": "Informe oral identifica captura de Maduro tras intervención del 03-01-2026.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · imputación 19-05-2026",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20260519/zapatero-imputado-caso-plus-ultra-audiencia-nacional/17075012.shtml",
      "status": "fuente-externa",
      "text": "Comunicación de investigación por tres delitos; no sentencia.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "EFE · imputación 19-05-2026",
      "timeSec": null,
      "source": "https://efe.com/espana/2026-05-19/zapatero-imputacion-blanqueo-capitales-plus-ultra/",
      "status": "fuente-externa",
      "text": "Corrobora citación judicial.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · declaración 17-06-2026",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20260617/declaracion-zapatero-imputado-audiencia-nacional-caso-plus-ultra-joyas/17118930.shtml",
      "status": "fuente-externa",
      "text": "Recoge negativa del investigado a haber influido en rescate.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · rechazo de nulidad 04-09-2026",
      "timeSec": null,
      "source": "https://elpais.com/espana/2026-09-04/el-juez-rechaza-la-peticion-de-zapatero-de-declarar-la-nulidad-general-del-caso-plus-ultra.html?outputType=amp",
      "status": "fuente-externa",
      "text": "Decisión procesal posterior al episodio, no fallo de culpabilidad.",
      "audioVerified": false
    }
  }
];additions.forEach(function(a){var n=d.nodes.find(function(n){return n.id===a.id});if(n){n.podcastNotes=n.podcastNotes||[];n.podcastNotes.push(a.note)}});d.metadata.strictAudit={"version":1,"method":"auditoria_secuencial_segmentos_extraccion_y_contraste","sha256":"1f0de3606d110194f55d17d86ed4bdc06d0078272f76969f3c2c63b4d3543014","hashBasis":"texto_UTF8_devuelto_por_Drive","totalSegments":4146,"reviewedRanges":[[0,221],[221,426],[426,676],[676,950],[950,1224],[1224,1498],[1498,1772],[1772,2046],[2046,2320],[2320,2594],[2594,2868]],"reviewedSegments":2868,"textCoverage":69.2,"lastReviewed":"2026-12-01","segmentIndex":"zero_based_half_open","nextSegment":2868,"audioVerified":false,"fullEditorialQA":false,"strictComplete":false,"legacyEditorialClosure":true,"legacyEditorialPercent":85,"reviewedClaims":264,"documentaryChecks":126,"unresolved":"Pendientes audio, actas periciales, documentación procesal individual y comprobación de alegaciones; no se dan por hechos probados. Tramo 2: identidad de San Román, denuncia de 2025, inventario de piezas/juicios, origen técnico de audios y alegaciones de mediación o irregularidad sin acreditación. Tramo 3: colaboración individual con CESID, correos y actas, motivaciones atribuidas a Sanz Roldán, personación de Podemos, supuesta coincidencia patrimonial Pujol/monarquía, identidad de contactos y programa televisivo, cita de Séneca. No corroborados. Tramo 4: expediente profesional y excedencia, cronología del retorno y pacto con Corcuera, colaboraciones de inteligencia, motivaciones de adscripción, presuntos pagos en Letonia/Lituania y supuesto préstamo Pujol-Santander/PRISA. No corroborados. Tramo 5: nota original de 2014, libro íntegro, supuesta reunión de Ferraz, expedientes y autorizaciones de las grabaciones, acusaciones graves no corroboradas, autos completos de mayo y junio de 2024. Se omiten detalles íntimos e identificaciones especulativas. Tramo 6: estadística policial, expediente profesional (1983/1993), informe UDEF y su fecha, financiación y donantes de primarias, supuesta intervención de Rajoy/Rubalcaba, informes técnicos Castor, atribución KGB y alegaciones personales no corroboradas. No se infieren vínculos ilícitos. Tramo 7: citas atribuidas a Proudhon, Bakunin y Guerra; carta de noviembre de 2017; autoría y motivación de denuncia inicial; expedientes de custodia, hospitalización y comunicaciones; supuesto chantaje a De Egea, libro no identificado, origen de filtraciones y resolución final del recurso pieza 19. Sin cotejo audiovisual ni prueba de acusaciones graves. Tramo 8: medidas penitenciarias y autos de intervención, expediente original de pieza 28, contrato del detective, carta y supuesta rectificación del tercero, justificantes de fondos reservados, grabaciones y su cadena de custodia; resolución sobre motivación de incoación no localizada. Texto del auto de Kitchen recuperado, CSV y captura pendientes. Tramo 9: inventario y origen de Jano/Control de Togas, autoría y libros atribuidos, expediente profesional, medidas de seguimiento desde 2000, volumen individual de archivos, porcentajes atribuidos a Weiner, supuestos sobornos, hipótesis CIA y relato personal sobre 23-F. No se convierten en hechos ni relaciones de control; se excluyen detalles operativos de violencia. Tramo 10: encuentro con Carrillo, inventario de documentos destruidos del 23-F, informe mencionado y expediente profesional, supuestas represalias, clasificación de notas, informes Yak-42 y facturas, libro citado y acusaciones de implicación extranjera en 11-M. No se dan por hechos probados ni se incluyen detalles operativos. Tramo 11: acusaciones 11-M sin respaldo documental, inventarios y peritajes, duración y firmeza de procesos individuales, artículo Cembrero no identificado, audio del episodio 121, datos de HSI y supuestas entregas de información y plan de detención; comparación histórica Francia/Marruecos pendiente. Sin inferencias causales ni detalles operativos."};})();

/* F01: tramo 12, segmentos [2868,3142), sin cotejo audiovisual. */
(function(){var d=window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;if(!d||!d.metadata.strictAudit||d.metadata.strictAudit.nextSegment!==2868)return;var additions=[
  {
    "id": "cv26-kissinger",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6103,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6103s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "FRUS documenta gestiones diplomáticas de EEUU en octubre y noviembre de 1975, no que Washington organizara la Marcha Verde. Las declaraciones diplomáticas no excluyen por sí solas contactos desconocidos.",
      "captionSegment": 2871,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 6103,
      "captionEndSec": 6107,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6115,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6115s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No aporta indicadores de influencia en el Magreb ni evidencia de causalidad con el 11-M.",
      "captionSegment": 2876,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 6115,
      "captionEndSec": 6119,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6121,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6121s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se han localizado documentos de cierre de oficinas o cambios de despliegue. No se publican detalles de infraestructura operativa.",
      "captionSegment": 2879,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 6121,
      "captionEndSec": 6126,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6131,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6131s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Tánger Med movió 11.106.164 TEU en 2025 y Algeciras alrededor de 4,7 millones. La comparación no acredita intención de anular a Algeciras ni causalidad política.",
      "captionSegment": 2883,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 6131,
      "captionEndSec": 6135,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-saunas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6143,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6143s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Acusaciones de infiltración, captación y chantaje sin evidencia independiente. Se omiten detalles íntimos y no se identifican personas por iniciales.",
      "captionSegment": 2888,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_grave_no_verificada",
      "captionStartSec": 6143,
      "captionEndSec": 6148,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-joaquin-abad",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6196,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6196s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Remite al libro de Abad, ya registrado; no se ha cotejado íntegro ni constituye corroboración independiente.",
      "captionSegment": 2911,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 6196,
      "captionEndSec": 6200,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pedro-sanchez",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6210,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6210s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acredita que una red de chantaje determinara el apoyo político al dirigente; no se generan aristas de control.",
      "captionSegment": 2917,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 6210,
      "captionEndSec": 6215,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pedro-sanchez",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6227,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6227s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Fue miembro de la Asamblea General de Caja Madrid, no de su Consejo de Administración. No se acredita la motivación personal ni la maniobra atribuida.",
      "captionSegment": 2924,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 6227,
      "captionEndSec": 6231,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pedro-sanchez",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6234,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6234s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acredita la reunión concreta ni se ha consultado informe de diligencias al que remite.",
      "captionSegment": 2927,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 6234,
      "captionEndSec": 6237,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pegasus",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6244,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6244s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Valoración sobre responsabilidad de seguridad; no establece fallo individual concreto sin auditoría técnica.",
      "captionSegment": 2935,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 6244,
      "captionEndSec": 6249,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6258,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6258s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La resolución del Parlamento Europeo de 10-06-2021 rechazó el uso político de la presión fronteriza por autoridades marroquíes. No se deduce identidad de los hechos de 2021 y 2026.",
      "captionSegment": 2941,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 6258,
      "captionEndSec": 6264,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6268,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6268s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Las sentencias 86/2024 y 87/2024 del Supremo examinan devoluciones de menores desde Ceuta en 2021 y la ausencia de procedimiento legal. No establecen prohibición universal de retorno por vía acuática.",
      "captionSegment": 2945,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "contexto_juridico",
      "captionStartSec": 6268,
      "captionEndSec": 6272,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pegasus",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6278,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6278s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acredita el nexo entre desplazamiento presidencial y la infección del dispositivo, ni el supuesto vector de infección.",
      "captionSegment": 2950,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 6278,
      "captionEndSec": 6284,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-marlaska",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6303,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6303s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Las crónicas del auto judicial documentan indicios de infección de su teléfono, no información comprometedora ni chantaje.",
      "captionSegment": 2959,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 6303,
      "captionEndSec": 6308,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-robles",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6314,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6314s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La infección de su dispositivo se documentó; no acredita el contenido ni las acusaciones personales que siguen. Se excluyen detalles íntimos y datos de terceros.",
      "captionSegment": 2965,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 6314,
      "captionEndSec": 6316,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6365,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6365s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Generalización sobre el efecto del chantaje; no se acredita un caso individual de coacción.",
      "captionSegment": 2989,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 6365,
      "captionEndSec": 6372,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6382,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6382s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se corrobora la atribución de la denominación de un departamento a Stasi, KGB y FSB en los términos transcritos.",
      "captionSegment": 2995,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "atribucion_no_verificada",
      "captionStartSec": 6382,
      "captionEndSec": 6389,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6409,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6409s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Afirmación universal de eficacia de métodos de captación sin evidencia estadística.",
      "captionSegment": 3006,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 6409,
      "captionEndSec": 6413,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6442,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6442s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Alude a un mando militar y una relación personal; no se identifica inequívocamente ni se atribuyen declaraciones sin fuente primaria.",
      "captionSegment": 3021,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 6442,
      "captionEndSec": 6447,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-11m-atentado",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6473,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6473s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Conversación privada no comprobada; no aporta prueba independiente de implicación de gobiernos extranjeros en los atentados.",
      "captionSegment": 3035,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 6473,
      "captionEndSec": 6479,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6492,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6492s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Hipótesis de conflicto militar, no predicción sustentada en análisis de capacidades ni prueba de intervención extranjera.",
      "captionSegment": 3046,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 6492,
      "captionEndSec": 6496,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-bbva",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6513,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6513s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La Audiencia Nacional abrió juicio oral en pieza 9 de Tándem el 09-07-2026 por presuntos encargos ilícitos. No equivale a condena.",
      "captionSegment": 3057,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 6513,
      "captionEndSec": 6519,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-sacyr-bbva",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6519,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6519s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La operación de adquisición de participación por Sacyr consta en CNMV; no se acredita propósito de transferir el banco a intereses franceses.",
      "captionSegment": 3059,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 6519,
      "captionEndSec": 6524,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-sacyr",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6531,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6531s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La comunicación de CNMV identifica proyecto de participación de aproximadamente 3,1 % y acceso al consejo; no se acredita una OPA formal en el sentido que sugiere el entrevistado.",
      "captionSegment": 3063,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "inconsistencia_documental",
      "captionStartSec": 6531,
      "captionEndSec": 6535,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-sacyr-bbva",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6541,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6541s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El hecho relevante de 15-02-2005 confirma instrumentos de cobertura y acciones representativas del 0,4718 %; no acredita el supuesto plan ilícito o beneficiarios ocultos.",
      "captionSegment": 3068,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 6541,
      "captionEndSec": 6545,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-sebastian",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6556,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6556s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Moncloa confirma que Miguel Sebastián dirigió el Servicio de Estudios del BBV y BBVA y después ocupó cargos públicos. No acredita implicación ilícita en la operación.",
      "captionSegment": 3075,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 6556,
      "captionEndSec": 6560,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-sebastian",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6575,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6575s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se han encontrado pruebas independientes de las motivaciones personales alegadas sobre su salida. Se omiten detalles íntimos.",
      "captionSegment": 3082,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_personal_no_verificada",
      "captionStartSec": 6575,
      "captionEndSec": 6581,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6616,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6616s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "ODNI describe 18 organizaciones de inteligencia, incluida la propia ODNI; no 16 en la fecha del episodio.",
      "captionSegment": 3101,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "cifra_corregida",
      "captionStartSec": 6616,
      "captionEndSec": 6619,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6628,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6628s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha acreditado seguimiento individual ni colaboración con CIA en los términos alegados.",
      "captionSegment": 3108,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 6628,
      "captionEndSec": 6630,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-trump",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6647,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6647s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Caracterizaciones personales y especulación política, no hechos comprobados ni valoración clínica.",
      "captionSegment": 3121,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 6647,
      "captionEndSec": 6652,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pedro-sanchez",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 12",
      "timeSec": 6675,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6675s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Interpretación sobre relaciones políticas con Trump; no demuestra la motivación de actuaciones judiciales.",
      "captionSegment": 3134,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion_y_alegacion",
      "captionStartSec": 6675,
      "captionEndSec": 6679,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-kissinger",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "FRUS · documento 102, 31-10-1975",
      "timeSec": null,
      "source": "https://history.state.gov/historicaldocuments/frus1969-76ve09p1/d102",
      "status": "fuente-externa",
      "text": "Mensaje diplomático de Kissinger a Boumediene; niega conocimiento previo y afirma influencia limitada. Declaración oficial, no prueba exhaustiva de operaciones encubiertas.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-kissinger",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "FRUS · documento 104, 02-11-1975",
      "timeSec": null,
      "source": "https://history.state.gov/historicaldocuments/frus1969-76ve09p1/d104",
      "status": "fuente-externa",
      "text": "Mensaje a Hassan II que transmite preocupación española y apoyo a solución negociada.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "ONU · resolución 380 (1975)",
      "timeSec": null,
      "source": "https://digitallibrary.un.org/record/93734",
      "status": "fuente-externa",
      "text": "Resolución de 06-11-1975 sobre retirada de la marcha del Sáhara Occidental; acontecimiento de la Marcha Verde ya registrado en F22.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Tanger Med Port Authority · balance 2025",
      "timeSec": null,
      "source": "https://www.tangermedport.com/en/tanger-med-port-complex-exceeds-the-11-million-container-mark/",
      "status": "fuente-externa",
      "text": "11.106.164 TEU y aumento del 8,4 % respecto de 2024.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Puertos del Estado · estadísticas anuales",
      "timeSec": null,
      "source": "https://www.puertos.es/datos/estadisticas/anuales",
      "status": "fuente-externa",
      "text": "Anuario 2025 y acceso a estadísticas de autoridades portuarias.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Europa Sur · balance Algeciras 2025",
      "timeSec": null,
      "source": "https://www.europasur.es/maritimas/puerto-algeciras-millones-2025-pasajeros-ope-tti-fondeadero-ets_0_2005639984.amp.html",
      "status": "fuente-externa",
      "text": "Aproximadamente 4,7 millones TEU y leve crecimiento interanual.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-pedro-sanchez",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Maldita · Asamblea General de Caja Madrid",
      "timeSec": null,
      "source": "https://maldita.es/malditateexplica/20230714/pedro-sanchez-consejero-caja-madrid/",
      "status": "fuente-externa",
      "text": "Distingue Asamblea General de Consejo de Administración y remite al acta municipal de 29-06-2004.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Parlamento Europeo · resolución Ceuta 10-06-2021",
      "timeSec": null,
      "source": "https://www.europarl.europa.eu/news/es/press-room/20210604IPR05533/ceuta-el-pe-rechaza-el-uso-de-menores-para-presionar-a-espana",
      "status": "fuente-externa",
      "text": "Rechazo de instrumentalización migratoria; contexto institucional de 2021.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · sentencia sobre devolución de menores 22-01-2024",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20240122/supremo-confirma-devolucion-menores-no-acompanados-ceuta-a-marruecos-2021-fue-ilegal/15927169.shtml",
      "status": "fuente-externa",
      "text": "Confirma ilegalidad de devoluciones por incumplimiento del procedimiento; no regla universal según modo de entrada.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-pegasus",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Europa Press · archivo 22-01-2026",
      "timeSec": null,
      "source": "https://www.europapress.es/nacional/noticia-an-archiva-nuevamente-causa-espionaje-sanchez-pegasus-falta-colaboracion-israel-20260122125236.html",
      "status": "fuente-externa",
      "text": "Auto indica imposibilidad de atribuir autoría concreta por falta de cooperación; recoge infecciones de Robles y Marlaska.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-pegasus",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · investigación periodística 05-10-2026",
      "timeSec": null,
      "source": "https://elpais.com/internacional/2026-10-05/amnistia-internacional-proyecta-sobre-marruecos-la-sombra-de-las-escuchas-de-espionaje.html?comments_container=true",
      "status": "fuente-externa",
      "text": "Recoge investigación posterior al episodio y alegaciones de exagente; Marruecos las niega. No equivale a atribución judicial.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-sacyr",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "CNMV · hechos relevantes Sacyr 2004–2005",
      "timeSec": null,
      "source": "https://www.cnmv.es/portal/hr/resultadobusquedahr?desde=01%2F07%2F1988&division=1&hasta=19%2F05%2F2010&ihr=2&lang=es&nif=A-28013811&page=22",
      "status": "fuente-externa",
      "text": "Comunica escrito al Banco de España de 26-11-2004, proyecto 3,1 % y acceso al consejo.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-sacyr-bbva",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "CNMV · hecho relevante de 15-02-2005",
      "timeSec": null,
      "source": "https://www.cnmv.es/webservices/verdocumento/ver?e=4cCY%2FtSBWPdhBwgcPLmnx3oVWDfesgkpo6eZDnmbdpma3phc%2FKDdGHMm7I9fO0VE",
      "status": "fuente-externa",
      "text": "Texto del comunicado de cancelación de cobertura y liquidación de acciones. Recuperado texto; captura visual no disponible.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-sacyr-bbva",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · desistimiento Sacyr 16-02-2005",
      "timeSec": null,
      "source": "https://elpais.com/diario/2005/02/16/economia/1108508403_850215.html",
      "status": "fuente-externa",
      "text": "Corrobora decisión del día anterior y participaciones; no prueba conspiración.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-bbva",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · procesamiento confirmado 20-02-2026",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20260220/audiencia-nacional-confirma-procesamiento-bbva-expresidente-francisco-gonzalez-caso-villarejo/16947190.shtml",
      "status": "fuente-externa",
      "text": "Confirmación de procesamiento; presunción de inocencia.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-bbva",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · apertura de juicio oral 09-07-2026",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20260709/audiencia-nacional-abre-juicio-oral-a-bbva-su-expresidente-francisco-gonzalez-a-otras-14-personas/17150195.shtml",
      "status": "fuente-externa",
      "text": "Pieza 9, encargos presuntamente ilegales entre 2004 y 2016.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-bbva",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "EFE · apertura de juicio oral 09-07-2026",
      "timeSec": null,
      "source": "https://efe.com/economia/2026-07-09/audiencia-nacional-abre-juicio-bbva-gonzalez-otras-14-personas-caso-villarejo/",
      "status": "fuente-externa",
      "text": "Corrobora apertura; no fallo condenatorio.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-sebastian",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Moncloa · referencia Consejo de Ministros 19-04-2004",
      "timeSec": null,
      "source": "https://www.lamoncloa.gob.es/consejodeministros/referencias/paginas/2004/c1904040.aspx",
      "status": "fuente-externa",
      "text": "Biografía oficial y nombramientos.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-sebastian",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Moncloa · nuevo Ejecutivo 12-04-2008",
      "timeSec": null,
      "source": "https://www.lamoncloa.gob.es/presidente/actividades/paginas/2008/NuevoGobierno.aspx",
      "status": "fuente-externa",
      "text": "Confirma Servicio de Estudios BBV y BBVA.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cia",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "ODNI · Members of the IC",
      "timeSec": null,
      "source": "https://archive.dni.gov/index.php/what-we-do/members-of-the-ic",
      "status": "fuente-externa",
      "text": "Lista oficial de 18 organizaciones.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cia",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "ODNI · estrategia de datos 2023–2025",
      "timeSec": null,
      "source": "https://archive.dni.gov/index.php/newsroom/news-articles/news-articles-2023/3709-odni-releases-intelligence-community-data-strategy-for-2023-2025",
      "status": "fuente-externa",
      "text": "Corrobora 18 elementos antes de la fecha del episodio.",
      "audioVerified": false
    }
  }
];additions.forEach(function(a){var n=d.nodes.find(function(n){return n.id===a.id});if(n){n.podcastNotes=n.podcastNotes||[];n.podcastNotes.push(a.note)}});d.metadata.strictAudit={"version":1,"method":"auditoria_secuencial_segmentos_extraccion_y_contraste","sha256":"1f0de3606d110194f55d17d86ed4bdc06d0078272f76969f3c2c63b4d3543014","hashBasis":"texto_UTF8_devuelto_por_Drive","totalSegments":4146,"reviewedRanges":[[0,221],[221,426],[426,676],[676,950],[950,1224],[1224,1498],[1498,1772],[1772,2046],[2046,2320],[2320,2594],[2594,2868],[2868,3142]],"reviewedSegments":3142,"textCoverage":75.8,"lastReviewed":"2026-12-01","segmentIndex":"zero_based_half_open","nextSegment":3142,"audioVerified":false,"fullEditorialQA":false,"strictComplete":false,"legacyEditorialClosure":true,"legacyEditorialPercent":85,"reviewedClaims":295,"documentaryChecks":147,"unresolved":"Pendientes audio, actas periciales, documentación procesal individual y comprobación de alegaciones; no se dan por hechos probados. Tramo 2: identidad de San Román, denuncia de 2025, inventario de piezas/juicios, origen técnico de audios y alegaciones de mediación o irregularidad sin acreditación. Tramo 3: colaboración individual con CESID, correos y actas, motivaciones atribuidas a Sanz Roldán, personación de Podemos, supuesta coincidencia patrimonial Pujol/monarquía, identidad de contactos y programa televisivo, cita de Séneca. No corroborados. Tramo 4: expediente profesional y excedencia, cronología del retorno y pacto con Corcuera, colaboraciones de inteligencia, motivaciones de adscripción, presuntos pagos en Letonia/Lituania y supuesto préstamo Pujol-Santander/PRISA. No corroborados. Tramo 5: nota original de 2014, libro íntegro, supuesta reunión de Ferraz, expedientes y autorizaciones de las grabaciones, acusaciones graves no corroboradas, autos completos de mayo y junio de 2024. Se omiten detalles íntimos e identificaciones especulativas. Tramo 6: estadística policial, expediente profesional (1983/1993), informe UDEF y su fecha, financiación y donantes de primarias, supuesta intervención de Rajoy/Rubalcaba, informes técnicos Castor, atribución KGB y alegaciones personales no corroboradas. No se infieren vínculos ilícitos. Tramo 7: citas atribuidas a Proudhon, Bakunin y Guerra; carta de noviembre de 2017; autoría y motivación de denuncia inicial; expedientes de custodia, hospitalización y comunicaciones; supuesto chantaje a De Egea, libro no identificado, origen de filtraciones y resolución final del recurso pieza 19. Sin cotejo audiovisual ni prueba de acusaciones graves. Tramo 8: medidas penitenciarias y autos de intervención, expediente original de pieza 28, contrato del detective, carta y supuesta rectificación del tercero, justificantes de fondos reservados, grabaciones y su cadena de custodia; resolución sobre motivación de incoación no localizada. Texto del auto de Kitchen recuperado, CSV y captura pendientes. Tramo 9: inventario y origen de Jano/Control de Togas, autoría y libros atribuidos, expediente profesional, medidas de seguimiento desde 2000, volumen individual de archivos, porcentajes atribuidos a Weiner, supuestos sobornos, hipótesis CIA y relato personal sobre 23-F. No se convierten en hechos ni relaciones de control; se excluyen detalles operativos de violencia. Tramo 10: encuentro con Carrillo, inventario de documentos destruidos del 23-F, informe mencionado y expediente profesional, supuestas represalias, clasificación de notas, informes Yak-42 y facturas, libro citado y acusaciones de implicación extranjera en 11-M. No se dan por hechos probados ni se incluyen detalles operativos. Tramo 11: acusaciones 11-M sin respaldo documental, inventarios y peritajes, duración y firmeza de procesos individuales, artículo Cembrero no identificado, audio del episodio 121, datos de HSI y supuestas entregas de información y plan de detención; comparación histórica Francia/Marruecos pendiente. Sin inferencias causales ni detalles operativos. Tramo 12: supuesto papel organizador de EEUU en Marcha Verde, evolución de influencia y oficinas CNI, acusaciones de chantaje, informe de diligencias, vector y autoría judicial Pegasus, identificación del mando militar, supuestos fines ocultos de Sacyr y motivaciones personales. CNMV: texto del PDF leído, captura fallida. No se infieren conexiones ilícitas."};})();

/* F01: tramo 13, segmentos [3142,3416), sin cotejo audiovisual. */
(function(){var d=window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;if(!d||!d.metadata.strictAudit||d.metadata.strictAudit.nextSegment!==3142)return;var additions=[
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 6695,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6695s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Hemeroteca del 13-10-2003 confirma que permaneció sentado ante la bandera estadounidense el día anterior. No acredita represalia futura ni motivación de servicios extranjeros.",
      "captionSegment": 3144,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 6695,
      "captionEndSec": 6699,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 6719,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6719s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Anunció la orden de retirada el 18-04-2004; Defensa confirma que el repliegue concluyó el 21-05-2004, 33 días después. Distinguir decisión política de ejecución.",
      "captionSegment": 3155,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "inconsistencia_cronologica",
      "captionStartSec": 6719,
      "captionEndSec": 6725,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 6735,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6735s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El CNI confirma fallecimientos de agentes en Irak en octubre y noviembre de 2003. No acredita pérdida de información ni la explicación causal del entrevistado.",
      "captionSegment": 3161,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 6735,
      "captionEndSec": 6739,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 6741,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6741s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se han consultado archivos que acrediten colaboración, compromisos o pérdida de información en los términos alegados. Se omiten detalles operativos.",
      "captionSegment": 3164,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 6741,
      "captionEndSec": 6746,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-carvajal",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 6777,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6777s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Coincidencia penitenciaria documentada por RTVE. Carvajal estuvo detenido desde abril hasta septiembre de 2019; segunda detención el 09-09-2021, posterior a la libertad de Villarejo el 03-03-2021. No se sostiene casi un año de convivencia en esas fechas.",
      "captionSegment": 3178,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "inconsistencia_cronologica",
      "captionStartSec": 6777,
      "captionEndSec": 6782,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-carvajal",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 6817,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6817s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha obtenido registro de conversaciones ni documentación que autentique la información intercambiada.",
      "captionSegment": 3197,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 6817,
      "captionEndSec": 6822,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 6829,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6829s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La entrada con documentación falsa se recoge en prensa; no se acredita que el CNI la facilitara ni que la CIA impusiera la extradición.",
      "captionSegment": 3204,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 6829,
      "captionEndSec": 6834,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-carvajal",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 6849,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6849s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "RTVE informó el 26-11-2021 de que compartieron abogado temporalmente. No se acredita motivo de cambio de defensa ni las presiones descritas.",
      "captionSegment": 3213,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 6849,
      "captionEndSec": 6853,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-carvajal",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 6865,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6865s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acreditan amenazas a familiares o abogados. Se excluyen alusiones privadas y no se generan conexiones especulativas.",
      "captionSegment": 3221,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 6865,
      "captionEndSec": 6869,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pablo-iglesias",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 6886,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6886s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Carvajal formuló acusaciones sobre financiación; la investigación se archivó el 27-06-2022. No se acredita financiación ilícita mediante ese testimonio.",
      "captionSegment": 3230,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 6886,
      "captionEndSec": 6891,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-carvajal",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 6891,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6891s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se han obtenido registros de empresas ni pagos que corroboren la afirmación genérica.",
      "captionSegment": 3232,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 6891,
      "captionEndSec": 6896,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 6924,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6924s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "En noviembre de 2021 afirmó públicamente haber intercambiado información con Carvajal. No se ha consultado registro de entrada de los informes concretos que dice haber presentado.",
      "captionSegment": 3246,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 6924,
      "captionEndSec": 6928,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-carvajal",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 6939,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6939s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La extradición a EEUU tuvo lugar el 19-07-2023 tras procedimiento judicial, oposición de la defensa y recursos. No prueba presiones ilícitas.",
      "captionSegment": 3253,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 6939,
      "captionEndSec": 6943,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-carvajal",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 6949,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6949s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Pronóstico sobre uso de información por EEUU y desplazamiento empresarial español sin prueba de un plan concreto.",
      "captionSegment": 3258,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 6949,
      "captionEndSec": 6952,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 6960,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6960s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha obtenido documentación original que acredite la información atribuida a Carvajal sobre Zapatero.",
      "captionSegment": 3264,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 6960,
      "captionEndSec": 6965,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-carvajal",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 6971,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6971s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acreditan los supuestos pagos de 3 o 10 millones ni su relación con resoluciones judiciales. No se identifica despacho o personas por inferencia.",
      "captionSegment": 3268,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_grave_no_verificada",
      "captionStartSec": 6971,
      "captionEndSec": 6975,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-carvajal",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 6986,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=6986s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La sección tercera denegó extradición y acordó libertad en septiembre de 2019; el pleno revocó la decisión en noviembre. Las resoluciones no acreditan pagos ilícitos.",
      "captionSegment": 3275,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 6986,
      "captionEndSec": 6989,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-plus-caso",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 7004,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7004s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Calificación subjetiva de Plus Ultra y de riesgos internacionales; no acredita procedimiento estadounidense contra Zapatero.",
      "captionSegment": 3284,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion_y_alegacion",
      "captionStartSec": 7004,
      "captionEndSec": 7009,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 7030,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7030s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Relato de contactos personales sin agendas ni comunicaciones verificadas.",
      "captionSegment": 3297,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 7030,
      "captionEndSec": 7034,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 7040,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7040s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La mención a Luis Roldán y una cátedra de química no permite identificar de forma inequívoca al referente. No se corrige automáticamente.",
      "captionSegment": 3302,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "transcripcion_ambigua",
      "captionStartSec": 7040,
      "captionEndSec": 7045,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 7060,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7060s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Valoraciones de personalidad e intuiciones del entrevistado; no son evidencia de delitos.",
      "captionSegment": 3311,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 7060,
      "captionEndSec": 7068,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 7145,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7145s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Atribuye finalidad de presión a actuaciones relativas a familiares. No se acreditan motivaciones ni se difunden detalles privados.",
      "captionSegment": 3348,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 7145,
      "captionEndSec": 7149,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 7157,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7157s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Las crónicas de 28-07-2026 confirman su uso de última palabra en Kitchen. No se ha cotejado íntegra su intervención.",
      "captionSegment": 3355,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 7157,
      "captionEndSec": 7162,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-psoe",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 7196,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7196s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Interpretación sobre erosión institucional; no aporta pruebas de un equipo coordinado para causar los resultados alegados.",
      "captionSegment": 3376,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion_y_alegacion",
      "captionStartSec": 7196,
      "captionEndSec": 7202,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-franco",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 7226,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7226s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Las Cortes aprobaron el proyecto de reforma política el 18-11-1976; referéndum 15-12-1976 y Ley 1/1977. No fue una dimisión individual colectiva ni se acredita que el proceso carezca de precedentes históricos.",
      "captionSegment": 3389,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 7226,
      "captionEndSec": 7232,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-martin-blas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 7259,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7259s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "RTVE documenta declaración de Martín Blas el 09-06-2026 y su negativa a conocer Kitchen antes de ser imputado. La existencia de acusación no acredita culpabilidad.",
      "captionSegment": 3403,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 7259,
      "captionEndSec": 7266,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 13",
      "timeSec": 7272,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7272s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Atribución de frase a Borges sin obra o edición identificada; no se presenta como cita autenticada.",
      "captionSegment": 3408,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "atribucion_no_verificada",
      "captionStartSec": 7272,
      "captionEndSec": 7276,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · declaración sobre desfile 13-10-2003",
      "timeSec": null,
      "source": "https://elpais.com/elpais/2003/10/13/actualidad/1066033020_850215.html",
      "status": "fuente-externa",
      "text": "Hemeroteca contemporánea y explicación del propio dirigente.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · anuncio de retirada 19-04-2004",
      "timeSec": null,
      "source": "https://elpais.com/diario/2004/04/19/espana/1082325601_850215.html",
      "status": "fuente-externa",
      "text": "Orden anunciada el 18 de abril; no retirada inmediata.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-defensa",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Ministerio de Defensa · final de retirada 21-05-2004",
      "timeSec": null,
      "source": "https://www.defensa.gob.es/gabinete/notasPrensa/2004/05/notaPrensa_10064.html",
      "status": "fuente-externa",
      "text": "Confirma final del repliegue.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cni",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "CNI · Nuestros Héroes",
      "timeSec": null,
      "source": "https://www.cni.es/mundo-cni/nuestros-heroes",
      "status": "fuente-externa",
      "text": "Homenaje institucional a agentes fallecidos en Irak; no acredita pérdida de archivos o causalidad.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-carvajal",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · coincidencia y abogado 26-11-2021",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20211126/villarejo-intercambio-informacion-pollo-carvajal-podemos-prision/2234363.shtml",
      "status": "fuente-externa",
      "text": "Coincidencia y abogado compartido; declaraciones del mismo entrevistado no prueban contenido.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-carvajal",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · primera prisión provisional 13-04-2019",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20190413/prision-provisional-para-exjefe-contrainteligencia-chavista-detenido-madrid/1923161.shtml",
      "status": "fuente-externa",
      "text": "Detención el 12 de abril y prisión al día siguiente.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-carvajal",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · libertad provisional 16-09-2019",
      "timeSec": null,
      "source": "https://elpais.com/politica/2019/09/16/actualidad/1568627118_956172.html",
      "status": "fuente-externa",
      "text": "Denegación inicial de extradición y puesta en libertad.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-carvajal",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · autorización de extradición 08-11-2019",
      "timeSec": null,
      "source": "https://elpais.com/politica/2019/11/08/actualidad/1573241719_965246.html",
      "status": "fuente-externa",
      "text": "Revocación por el pleno de la Audiencia Nacional.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-carvajal",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · segunda detención 09-09-2021",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20210909/detienen-madrid-a-hugo-carvajal-exgeneral-venezolano-fugado-reclamado-por-eeuu/2170023.shtml",
      "status": "fuente-externa",
      "text": "Segunda detención, posterior a la libertad de Villarejo.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-pablo-iglesias",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · recurso Fiscalía 02-03-2022",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20220302/audiencia-nacional-rechaza-policia-investigue-supuestos-pagos-a-podemos/2300513.shtml",
      "status": "fuente-externa",
      "text": "Anulación de orden de investigación policial; no acredita pagos.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-carvajal",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · archivo investigación 27-06-2022",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20220627/audiencia-nacional-archiva-investigacion-financiacion-irregular-podemos/2385528.shtml",
      "status": "fuente-externa",
      "text": "Archivo de investigación reabierta por declaraciones Carvajal.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-carvajal",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Departamento de Justicia EEUU · extradición 19-07-2023",
      "timeSec": null,
      "source": "https://www.justice.gov/es/usao-sdny/pr/ex-funcionario-venezolano-hugo-armando-carvajal-barrios-extraditado-estados-unidos",
      "status": "fuente-externa",
      "text": "Comunicado oficial de extradición.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-carvajal",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Departamento de Justicia EEUU · declaración de culpabilidad 25-06-2025",
      "timeSec": null,
      "source": "https://www.justice.gov/usao-sdny/pr/former-venezuelan-general-pleads-guilty-narco-terrorism-weapons-and-drug-trafficking",
      "status": "fuente-externa",
      "text": "Declaración de culpabilidad por cargos federales; hito ya registrado en F08, no duplicar.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-franco",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Congreso · 50 aniversario de la reforma política",
      "timeSec": null,
      "source": "https://www.congreso.es/en/notas-de-prensa?_notasprensa_mvcPath=detalle&_notasprensa_notaId=52234",
      "status": "fuente-externa",
      "text": "Aprobación del proyecto el 18-11-1976, referéndum y firma.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-franco",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · RD 2635/1976",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/doc.php?id=BOE-A-1976-23788",
      "status": "fuente-externa",
      "text": "Convocatoria de referéndum el 15 de diciembre.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-franco",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · Ley 1/1977",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/doc.php?id=BOE-A-1977-165",
      "status": "fuente-externa",
      "text": "Ley firmada el 4 de enero y publicada el 5.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-kitchen",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · conclusión juicio Kitchen 28-07-2026",
      "timeSec": null,
      "source": "https://amp.rtve.es/noticias/20260728/juicio-kitchen-visto-para-sentencia-tras-informe-defensor-exchofer-barcenas/17171234.shtml",
      "status": "fuente-externa",
      "text": "Última palabra de Villarejo; hito ya registrado. Fuentes discrepan sobre qué otros acusados intervinieron.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-martin-blas",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · declaración 09-06-2026",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20260609/villarejo-vuelve-a-declarar-juicio-del-caso-kitchen-tras-conocerse-encuentros-con-leire-diez/17106807.shtml",
      "status": "fuente-externa",
      "text": "Martín Blas negó conocimiento de la operación antes de su imputación.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-kitchen",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Cadena SER · cierre vista 28-07-2026",
      "timeSec": null,
      "source": "https://cadenaser.com/nacional/2026/07/28/el-juicio-del-caso-kitchen-a-la-cupula-del-interior-del-pp-queda-visto-para-sentencia-cadena-ser/?outputType=amp",
      "status": "fuente-externa",
      "text": "Confirma última palabra de Villarejo; discrepa de RTVE sobre Martín Blas, no inferir intervención de este.",
      "audioVerified": false
    }
  }
];additions.forEach(function(a){var n=d.nodes.find(function(n){return n.id===a.id});if(n){n.podcastNotes=n.podcastNotes||[];n.podcastNotes.push(a.note)}});d.metadata.strictAudit={"version":1,"method":"auditoria_secuencial_segmentos_extraccion_y_contraste","sha256":"1f0de3606d110194f55d17d86ed4bdc06d0078272f76969f3c2c63b4d3543014","hashBasis":"texto_UTF8_devuelto_por_Drive","totalSegments":4146,"reviewedRanges":[[0,221],[221,426],[426,676],[676,950],[950,1224],[1224,1498],[1498,1772],[1772,2046],[2046,2320],[2320,2594],[2594,2868],[2868,3142],[3142,3416]],"reviewedSegments":3416,"textCoverage":82.4,"lastReviewed":"2026-12-01","segmentIndex":"zero_based_half_open","nextSegment":3416,"audioVerified":false,"fullEditorialQA":false,"strictComplete":false,"legacyEditorialClosure":true,"legacyEditorialPercent":85,"reviewedClaims":322,"documentaryChecks":166,"unresolved":"Pendientes audio, actas periciales, documentación procesal individual y comprobación de alegaciones; no se dan por hechos probados. Tramo 2: identidad de San Román, denuncia de 2025, inventario de piezas/juicios, origen técnico de audios y alegaciones de mediación o irregularidad sin acreditación. Tramo 3: colaboración individual con CESID, correos y actas, motivaciones atribuidas a Sanz Roldán, personación de Podemos, supuesta coincidencia patrimonial Pujol/monarquía, identidad de contactos y programa televisivo, cita de Séneca. No corroborados. Tramo 4: expediente profesional y excedencia, cronología del retorno y pacto con Corcuera, colaboraciones de inteligencia, motivaciones de adscripción, presuntos pagos en Letonia/Lituania y supuesto préstamo Pujol-Santander/PRISA. No corroborados. Tramo 5: nota original de 2014, libro íntegro, supuesta reunión de Ferraz, expedientes y autorizaciones de las grabaciones, acusaciones graves no corroboradas, autos completos de mayo y junio de 2024. Se omiten detalles íntimos e identificaciones especulativas. Tramo 6: estadística policial, expediente profesional (1983/1993), informe UDEF y su fecha, financiación y donantes de primarias, supuesta intervención de Rajoy/Rubalcaba, informes técnicos Castor, atribución KGB y alegaciones personales no corroboradas. No se infieren vínculos ilícitos. Tramo 7: citas atribuidas a Proudhon, Bakunin y Guerra; carta de noviembre de 2017; autoría y motivación de denuncia inicial; expedientes de custodia, hospitalización y comunicaciones; supuesto chantaje a De Egea, libro no identificado, origen de filtraciones y resolución final del recurso pieza 19. Sin cotejo audiovisual ni prueba de acusaciones graves. Tramo 8: medidas penitenciarias y autos de intervención, expediente original de pieza 28, contrato del detective, carta y supuesta rectificación del tercero, justificantes de fondos reservados, grabaciones y su cadena de custodia; resolución sobre motivación de incoación no localizada. Texto del auto de Kitchen recuperado, CSV y captura pendientes. Tramo 9: inventario y origen de Jano/Control de Togas, autoría y libros atribuidos, expediente profesional, medidas de seguimiento desde 2000, volumen individual de archivos, porcentajes atribuidos a Weiner, supuestos sobornos, hipótesis CIA y relato personal sobre 23-F. No se convierten en hechos ni relaciones de control; se excluyen detalles operativos de violencia. Tramo 10: encuentro con Carrillo, inventario de documentos destruidos del 23-F, informe mencionado y expediente profesional, supuestas represalias, clasificación de notas, informes Yak-42 y facturas, libro citado y acusaciones de implicación extranjera en 11-M. No se dan por hechos probados ni se incluyen detalles operativos. Tramo 11: acusaciones 11-M sin respaldo documental, inventarios y peritajes, duración y firmeza de procesos individuales, artículo Cembrero no identificado, audio del episodio 121, datos de HSI y supuestas entregas de información y plan de detención; comparación histórica Francia/Marruecos pendiente. Sin inferencias causales ni detalles operativos. Tramo 12: supuesto papel organizador de EEUU en Marcha Verde, evolución de influencia y oficinas CNI, acusaciones de chantaje, informe de diligencias, vector y autoría judicial Pegasus, identificación del mando militar, supuestos fines ocultos de Sacyr y motivaciones personales. CNMV: texto del PDF leído, captura fallida. No se infieren conexiones ilícitas. Tramo 13: motivaciones de EEUU, información perdida en Irak, conversaciones Carvajal, origen de documentación y presiones alegadas, informes y pagos a terceros no verificados, referencia ambigua a Roldán, cita Borges y discrepancia de crónicas sobre última palabra de otros acusados. No duplicar archivo Podemos F08, declaración de culpabilidad Carvajal F08 ni cierre Kitchen F01."};})();

/* F01: tramo 14, segmentos [3416,3690), sin cotejo audiovisual. */
(function(){var d=window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;if(!d||!d.metadata.strictAudit||d.metadata.strictAudit.nextSegment!==3416)return;var additions=[
  {
    "id": "cv26-fiscalia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7295,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7295s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se han obtenido solicitudes de reunión con fiscales ni constancia de su recepción o respuesta.",
      "captionSegment": 3417,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 7295,
      "captionEndSec": 7298,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-tandem",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7298,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7298s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La cifra de 35 juicios pendientes exige inventario actualizado de piezas, causas y estado procesal; no se ha verificado.",
      "captionSegment": 3419,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "cifra_no_verificada",
      "captionStartSec": 7298,
      "captionEndSec": 7303,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7320,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7320s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El Diario de Sesiones del Congreso de 24-03-2025 recoge actividad policial de 1993 a 2016; El País (05-03-2019) sitúa reingreso en 1994. Pendiente expediente administrativo. No acredita nombramiento como jefe de inteligencia.",
      "captionSegment": 3429,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 7320,
      "captionEndSec": 7323,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-policia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7322,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7322s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se han consultado registros de asignación de despacho, vehículo, equipo o correo institucional; su ausencia no establecería por sí sola la condición jurídica del funcionario.",
      "captionSegment": 3430,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 7322,
      "captionEndSec": 7325,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7331,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7331s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Crónica de la declaración judicial de 2017 recoge que compatibilizó sociedades y condición policial sin autorización formal de compatibilidad. Exjefes policiales negaron amparo a sus negocios. No se resuelve responsabilidad penal mediante esta entrevista.",
      "captionSegment": 3435,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_contestado",
      "captionStartSec": 7331,
      "captionEndSec": 7338,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7351,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7351s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Percepción de campaña mediática; no se aporta análisis cuantitativo ni prueba de coordinación.",
      "captionSegment": 3443,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 7351,
      "captionEndSec": 7354,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-audios-medios",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7374,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7374s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Afirma contactos con editores y directores; no se acreditan todos los encuentros.",
      "captionSegment": 3454,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 7374,
      "captionEndSec": 7378,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-audios-medios",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7378,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7378s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No aporta expedientes de publicidad institucional ni comunicaciones que prueben intercambios indebidos; no se generan conexiones de corrupción.",
      "captionSegment": 3456,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 7378,
      "captionEndSec": 7383,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7393,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7393s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Relato de cobertura mediática tras libertad provisional; no se cotejan emisiones ni se publican datos familiares.",
      "captionSegment": 3463,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 7393,
      "captionEndSec": 7397,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-audios-medios",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7414,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7414s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Alusiones coloquiales a periodistas sin identificación inequívoca ni corroboración de encuentros; no se asigna identidad por inferencia.",
      "captionSegment": 3473,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "transcripcion_ambigua",
      "captionStartSec": 7414,
      "captionEndSec": 7417,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-rajoy",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7452,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7452s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Atribuye utilización personal por Rajoy; la tesis de la defensa no es una conclusión judicial.",
      "captionSegment": 3494,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion_y_alegacion",
      "captionStartSec": 7452,
      "captionEndSec": 7457,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-kitchen",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7465,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7465s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La defensa sostuvo que la búsqueda patrimonial era legítima y fue desviada; la legalidad concreta de las actuaciones es objeto del juicio, visto para sentencia el 28-07-2026. No se presenta la tesis como hecho probado.",
      "captionSegment": 3500,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "tesis_de_defensa",
      "captionStartSec": 7465,
      "captionEndSec": 7471,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-barcenas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7476,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7476s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La AN ordenó repatriar 50,3 millones de euros correspondientes a varios condenados de Gürtel el 22-02-2021 según RTVE. La orden no prueba la ejecución íntegra ni devolución voluntaria de Bárcenas.",
      "captionSegment": 3504,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 7476,
      "captionEndSec": 7481,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-barcenas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7489,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7489s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acredita identidad común de testaferros ni las acusaciones sobre terceros; no se añaden aristas de actividad ilícita.",
      "captionSegment": 3510,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_grave_no_verificada",
      "captionStartSec": 7489,
      "captionEndSec": 7493,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-rajoy",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7503,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7503s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No consta orden directa ni comunicación original que acredite la finalidad específica atribuida a Rajoy.",
      "captionSegment": 3518,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 7503,
      "captionEndSec": 7507,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-barcenas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7512,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7512s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El entrevistado niega existencia de determinadas grabaciones; no se ha verificado inventario exhaustivo, y no oírlas no demuestra inexistencia.",
      "captionSegment": 3522,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 7512,
      "captionEndSec": 7517,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-kitchen",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7539,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7539s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La defensa de Villarejo sostuvo el 27-07-2026 que Kitchen fue una construcción de Bárcenas y periodistas. Es una tesis litigiosa; no prueba que la operación fuera inventada ni su denominación interna exacta.",
      "captionSegment": 3532,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 7539,
      "captionEndSec": 7542,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-audios-medios",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7546,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7546s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acredita coordinación de periodistas con Bárcenas en los términos alegados. Nombre transcrito no se identifica inequívocamente.",
      "captionSegment": 3535,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_verificada",
      "captionStartSec": 7546,
      "captionEndSec": 7550,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7561,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7561s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "MI5 documenta a Juan Pujol, GARBO, como agente doble y su papel en el engaño estratégico previo y posterior al desembarco de Normandía. La analogía no acredita la tesis sobre Bárcenas.",
      "captionSegment": 3541,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 7561,
      "captionEndSec": 7567,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-barcenas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7585,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7585s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El Supremo consideró acreditada la caja B y la capacidad de control de Bárcenas, así como apropiación de fondos. No acredita cada supuesto pago o relato anecdótico de la entrevista.",
      "captionSegment": 3551,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_parcialmente_contrastado",
      "captionStartSec": 7585,
      "captionEndSec": 7590,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-barcenas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7603,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7603s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La anécdota sobre cantidades anotadas no se ha contrastado con apuntes originales y peritajes.",
      "captionSegment": 3560,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "cifra_no_verificada",
      "captionStartSec": 7603,
      "captionEndSec": 7608,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-barcenas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7615,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7615s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La fortuna en Suiza alcanzó 48,2 millones; la sentencia acredita diversas vías de enriquecimiento ilícito. No se puede equiparar el total con apropiación de 50 millones del PP.",
      "captionSegment": 3565,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "inconsistencia_documental",
      "captionStartSec": 7615,
      "captionEndSec": 7619,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pp",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7629,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7629s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La existencia de caja B está acreditada judicialmente. No se confirma la generalización de sobresueldos a todos ni cada entrega concreta.",
      "captionSegment": 3572,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_parcialmente_contrastado",
      "captionStartSec": 7629,
      "captionEndSec": 7634,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cospedal",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7666,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7666s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La conversación atribuida a Cospedal y una orden personal de Rajoy no están verificadas. EFE comunicó el 23-11-2026 el rechazo a volver a citarla como investigada en Kitchen.",
      "captionSegment": 3588,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 7666,
      "captionEndSec": 7671,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-rajoy",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7691,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7691s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acreditan los motivos personales, reuniones ni ausencia absoluta de audios que alega; se excluyen alusiones privadas.",
      "captionSegment": 3598,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 7691,
      "captionEndSec": 7695,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-maza",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7718,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7718s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Real Decreto 545/2016 de 25 de noviembre nombró a José Manuel Maza fiscal general; tomó posesión el 29 y falleció el 18-11-2017. Esto no acredita una conversación privada.",
      "captionSegment": 3611,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 7718,
      "captionEndSec": 7721,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-maza",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7729,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7729s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se han obtenido actas de Justicia y Opinión ni acreditación de pertenencia común y periodicidad de reuniones.",
      "captionSegment": 3617,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 7729,
      "captionEndSec": 7734,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7748,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7748s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha consultado expediente académico sobre la tesis mencionada; la distinción conceptual no acredita legalidad de actos individuales.",
      "captionSegment": 3626,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 7748,
      "captionEndSec": 7752,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-sanz-roldan",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7761,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7761s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Relata conversación atribuida a Maza sobre el director del CNI; no consta grabación, acta o corroboración independiente.",
      "captionSegment": 3633,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 7761,
      "captionEndSec": 7766,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-maza",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7774,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7774s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acredita titularidad de Escuela Jurídica ni pagos o conversación alegados. No se infiere conflicto de intereses.",
      "captionSegment": 3640,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 7774,
      "captionEndSec": 7779,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-rajoy",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7803,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7803s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Supuesta reunión de autoridades para actuar contra Villarejo atribuida indirectamente a Maza, sin acta, agenda o testimonio independiente. No se crea arista de coordinación ilícita.",
      "captionSegment": 3655,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_grave_no_verificada",
      "captionStartSec": 7803,
      "captionEndSec": 7806,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7822,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7822s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha cotejado íntegramente el apunte concreto sobre entrega de información a autoridad judicial. No prueba naturaleza oficial ni legalidad de todas las actividades.",
      "captionSegment": 3664,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 7822,
      "captionEndSec": 7826,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-sanz-roldan",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 14",
      "timeSec": 7857,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7857s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se acredita plan de destrucción personal o apropiación de archivos por autoridades. Las actuaciones judiciales conocidas no prueban motivación de represalia.",
      "captionSegment": 3680,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 7857,
      "captionEndSec": 7863,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Congreso · Diario de Sesiones CI 32, 24-03-2025",
      "timeSec": null,
      "source": "https://www.congreso.es/es/publicaciones-organo?_publicaciones_id_texto=DSCD-15-CI-32.CODI.&_publicaciones_legislatura=XV&_publicaciones_mode=mostrarTextoIntegro&_publicaciones_texto=&p_p_id=publicaciones&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal",
      "status": "fuente-externa",
      "text": "El testimonio parlamentario sitúa actividad de 1993 a 2016.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · trayectoria policial, 05-03-2019",
      "timeSec": null,
      "source": "https://elpais.com/politica/2019/03/05/actualidad/1551800770_639204.html",
      "status": "fuente-externa",
      "text": "Sitúa el reingreso en 1994, discrepancia respecto de otras fuentes.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · declaración judicial, 05-12-2018",
      "timeSec": null,
      "source": "https://elpais.com/politica/2018/12/05/actualidad/1544031119_134832.html",
      "status": "fuente-externa",
      "text": "Crónica de declaración de 2017: sociedades y actividad policial sin compatibilidad formal; versión del propio interesado.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-policia",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Público · testimonios de exdirectores adjuntos operativos",
      "timeSec": null,
      "source": "https://www.publico.es/politica/exjefes-policia-niegan-hubiera-amparo-policial-negocios-villarejo-linares-diaz-pintado-pino-desmarcan.html",
      "status": "fuente-externa",
      "text": "Declaraciones de exDAO niegan amparo a los negocios.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-kitchen",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · cierre de juicio 28-07-2026",
      "timeSec": null,
      "source": "https://elpais.com/espana/2026-07-28/acaba-el-juicio-de-kitchen-tras-mas-de-tres-meses-de-sesiones.html",
      "status": "fuente-externa",
      "text": "Cierre de vista oral y tesis de defensa sobre origen de Kitchen.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-barcenas",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · resolución Gürtel, 14-10-2020",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20201014/tribunal-supremo-confirma-del-caso-guertel-ratifica-condena-pp-por-beneficiarse-trama/2045060.shtml",
      "status": "fuente-externa",
      "text": "Caja B acreditada, apropiación de fondos y otras vías de enriquecimiento ilícito. Hito ya registrado.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-barcenas",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · datos bancarios suizos, 24-10-2016",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20161024/suiza-rechaza-recurso-barcenas-permite-tribunal-guertel-utilizar-datos-bancarios/1430960.shtml",
      "status": "fuente-externa",
      "text": "Fortuna de 48,2 millones, sin identificar todo el saldo con apropiación de fondos del PP.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-barcenas",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · orden de repatriación 22-02-2021",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20210222/audiencia-nacional-ordena-repatriar-unos-50-millones-euros-barcenas-correa-suiza/2078126.shtml",
      "status": "fuente-externa",
      "text": "Orden de repatriar 50,3 millones de varios condenados; no prueba ejecución íntegra.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "MI5 · Agent GARBO",
      "timeSec": null,
      "source": "https://www.mi5.gov.uk/history/world-war-ii/agent-garbo",
      "status": "fuente-externa",
      "text": "Documenta identidad y papel histórico de Juan Pujol, no analogía con Bárcenas.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-maza",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · RD 545/2016",
      "timeSec": null,
      "source": "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2016-11134",
      "status": "fuente-externa",
      "text": "Nombramiento de Maza el 25-11-2016.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-maza",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Fiscalía · biografía institucional de Maza",
      "timeSec": null,
      "source": "https://www.fiscal.es/w/fge-josemanuel-maza?delta=5&p_l_back_url=%2Fes%2Fbusqueda%3Fdelta%3D20%26start%3D141&p_l_back_url_title=B%C3%BAsqueda&start=188",
      "status": "fuente-externa",
      "text": "Toma de posesión el 29-11-2016 y fallecimiento el 18-11-2017.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cospedal",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "EFE · rechazo de nueva imputación 23-11-2026",
      "timeSec": null,
      "source": "https://efe.com/espana/2026-11-23/dolores-cospedal-imputada-caso-kitchen-audios-villarejo/",
      "status": "fuente-externa",
      "text": "Rechazo a citar como investigada, causa enjuiciada y pendiente de sentencia; noticia posterior al episodio.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cospedal",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · decisión de la Audiencia Nacional 23-11-2026",
      "timeSec": null,
      "source": "https://elpais.com/espana/2026-11-23/la-audiencia-nacional-rechaza-volver-a-imputar-a-cospedal-por-el-caso-kitchen.html",
      "status": "fuente-externa",
      "text": "Corrobora decisión procesal; no prejuzga otros procedimientos.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-kitchen",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Cadena SER · estado procesal 23-11-2026",
      "timeSec": null,
      "source": "https://cadenaser.com/nacional/2026/11/23/el-ritmo-desigual-de-la-justicia-en-campana-electoral-cadena-ser/",
      "status": "fuente-externa",
      "text": "Kitchen pendiente de sentencia según información publicada en esa fecha.",
      "audioVerified": false
    }
  }
];additions.forEach(function(a){var n=d.nodes.find(function(n){return n.id===a.id});if(n){n.podcastNotes=n.podcastNotes||[];n.podcastNotes.push(a.note)}});d.metadata.strictAudit={"version":1,"method":"auditoria_secuencial_segmentos_extraccion_y_contraste","sha256":"1f0de3606d110194f55d17d86ed4bdc06d0078272f76969f3c2c63b4d3543014","hashBasis":"texto_UTF8_devuelto_por_Drive","totalSegments":4146,"reviewedRanges":[[0,221],[221,426],[426,676],[676,950],[950,1224],[1224,1498],[1498,1772],[1772,2046],[2046,2320],[2320,2594],[2594,2868],[2868,3142],[3142,3416],[3416,3690],[3690,3964],[3964,4146]],"reviewedSegments":4146,"textCoverage":100,"lastReviewed":"2026-12-01","segmentIndex":"zero_based_half_open","nextSegment":4146,"audioVerified":false,"fullEditorialQA":false,"strictComplete":false,"legacyEditorialClosure":true,"legacyEditorialPercent":85,"reviewedClaims":396,"documentaryChecks":213,"unresolved":"Pendientes audio, actas periciales, documentación procesal individual y comprobación de alegaciones; no se dan por hechos probados. Tramo 2: identidad de San Román, denuncia de 2025, inventario de piezas/juicios, origen técnico de audios y alegaciones de mediación o irregularidad sin acreditación. Tramo 3: colaboración individual con CESID, correos y actas, motivaciones atribuidas a Sanz Roldán, personación de Podemos, supuesta coincidencia patrimonial Pujol/monarquía, identidad de contactos y programa televisivo, cita de Séneca. No corroborados. Tramo 4: expediente profesional y excedencia, cronología del retorno y pacto con Corcuera, colaboraciones de inteligencia, motivaciones de adscripción, presuntos pagos en Letonia/Lituania y supuesto préstamo Pujol-Santander/PRISA. No corroborados. Tramo 5: nota original de 2014, libro íntegro, supuesta reunión de Ferraz, expedientes y autorizaciones de las grabaciones, acusaciones graves no corroboradas, autos completos de mayo y junio de 2024. Se omiten detalles íntimos e identificaciones especulativas. Tramo 6: estadística policial, expediente profesional (1983/1993), informe UDEF y su fecha, financiación y donantes de primarias, supuesta intervención de Rajoy/Rubalcaba, informes técnicos Castor, atribución KGB y alegaciones personales no corroboradas. No se infieren vínculos ilícitos. Tramo 7: citas atribuidas a Proudhon, Bakunin y Guerra; carta de noviembre de 2017; autoría y motivación de denuncia inicial; expedientes de custodia, hospitalización y comunicaciones; supuesto chantaje a De Egea, libro no identificado, origen de filtraciones y resolución final del recurso pieza 19. Sin cotejo audiovisual ni prueba de acusaciones graves. Tramo 8: medidas penitenciarias y autos de intervención, expediente original de pieza 28, contrato del detective, carta y supuesta rectificación del tercero, justificantes de fondos reservados, grabaciones y su cadena de custodia; resolución sobre motivación de incoación no localizada. Texto del auto de Kitchen recuperado, CSV y captura pendientes. Tramo 9: inventario y origen de Jano/Control de Togas, autoría y libros atribuidos, expediente profesional, medidas de seguimiento desde 2000, volumen individual de archivos, porcentajes atribuidos a Weiner, supuestos sobornos, hipótesis CIA y relato personal sobre 23-F. No se convierten en hechos ni relaciones de control; se excluyen detalles operativos de violencia. Tramo 10: encuentro con Carrillo, inventario de documentos destruidos del 23-F, informe mencionado y expediente profesional, supuestas represalias, clasificación de notas, informes Yak-42 y facturas, libro citado y acusaciones de implicación extranjera en 11-M. No se dan por hechos probados ni se incluyen detalles operativos. Tramo 11: acusaciones 11-M sin respaldo documental, inventarios y peritajes, duración y firmeza de procesos individuales, artículo Cembrero no identificado, audio del episodio 121, datos de HSI y supuestas entregas de información y plan de detención; comparación histórica Francia/Marruecos pendiente. Sin inferencias causales ni detalles operativos. Tramo 12: supuesto papel organizador de EEUU en Marcha Verde, evolución de influencia y oficinas CNI, acusaciones de chantaje, informe de diligencias, vector y autoría judicial Pegasus, identificación del mando militar, supuestos fines ocultos de Sacyr y motivaciones personales. CNMV: texto del PDF leído, captura fallida. No se infieren conexiones ilícitas. Tramo 13: motivaciones de EEUU, información perdida en Irak, conversaciones Carvajal, origen de documentación y presiones alegadas, informes y pagos a terceros no verificados, referencia ambigua a Roldán, cita Borges y discrepancia de crónicas sobre última palabra de otros acusados. No duplicar archivo Podemos F08, declaración de culpabilidad Carvajal F08 ni cierre Kitchen F01. Tramo 14: cifra de juicios pendientes, expediente de reingreso y adscripción, presuntas irregularidades publicitarias, origen de fondos de Bárcenas, inventario de audios, presuntas órdenes y conversaciones privadas atribuidas a Maza y autoridades. Se distingue actualización procesal posterior al episodio. Tramo 15: informe original de 1994, portada de El Mundo, identificación y circunstancias del militar, motivos de escuchas, conversación Manglano, diarios y libro íntegros, imputaciones personales, autoría de difusión de fotos y reuniones sindicales no acreditados. Se corrige pasaporte, se distingue predicción electoral de resultado observado y se reutiliza el hito de convocatoria F02. Tramo 16: faltan expediente policial y orden de busca y captura, declaraciones de Rosón y Curiel, reuniones privadas, documentación patrimonial de Pastor Ridruejo, entrevista original de 2003 y resolución de cese partidario, identificación de incidentes institucionales y prueba de predicciones penales. Texto agotado; permanecen pendientes cotejo audiovisual y QA integral. Tramo 17 (QA estructural): cotejados anclajes con subtítulos, corregidos recuentos y completadas fichas cronológicas con sus límites probatorios. No se ha cotejado audio ni verificado íntegramente cada documento.","structuralQA":{"version":1,"date":"2026-12-01","scope":"integridad estructural y anclaje en subtítulos; no cotejo del audio ni validación integral de documentos","segments":4146,"continuousCoverage":true,"nodes":116,"edges":136,"invalidEndpoints":0,"unresolvedNoteEntityIds":0,"unresolvedTimelineEntityIds":0,"claimNotes":396,"externalNotes":213,"distinctExternalUrls":206,"legacyChecks":7,"exactSubtitleStarts":311,"playbackLeadNotes":85,"maxPlaybackLeadSec":4,"shortTimelineDescriptionsRepaired":49,"documentaryUrlsIndividuallyRecheckedThisPass":8,"audioVerified":false,"fullEditorialQA":false}};})();

(function(){"use strict";var d=window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;if(!d)return;var additions=[
  {
    "id": "cv26-manglano",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 7881,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7881s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El invitado recuerda discrepancias con Manglano; el alcance de su relación personal y conversaciones privadas no queda acreditado.",
      "captionSegment": 3690,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 7881,
      "captionEndSec": 7886,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-escuchas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 7897,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7897s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El País de 25-06-1995 informó de una nota interna de Villarejo fechada el 05-12-1994 y entregada a Fiscalía. No se ha recuperado el informe íntegro ni la portada de El Mundo que recuerda.",
      "captionSegment": 3698,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 7897,
      "captionEndSec": 7903,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cesid",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 7931,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7931s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La crisis de las escuchas de junio de 1995 provocó dimisiones de Serra y García Vargas; el cese formal de Manglano consta en RD 1173/1995 de 07-07-1995. No demuestra una relación causal exclusiva con el informe de Villarejo.",
      "captionSegment": 3713,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 7931,
      "captionEndSec": 7936,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-escuchas",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 7944,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7944s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No consta identificación inequívoca ni documentación independiente del militar aludido y su fallecimiento. No se infiere relación causal con la investigación.",
      "captionSegment": 3718,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 7944,
      "captionEndSec": 7951,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-rey-emerito",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 7964,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7964s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La prensa de 1995 documentó referencias a conversaciones del rey entre el material del CESID; no prueba finalidad de protección ni otras motivaciones atribuidas. El archivo de la investigación en febrero de 1996 debe distinguirse de las acusaciones de 1995.",
      "captionSegment": 3727,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 7964,
      "captionEndSec": 7970,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-manglano",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 7989,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=7989s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La reunión y diálogo atribuidos a Manglano y su ayudante no tienen acta o testimonio independiente recuperado.",
      "captionSegment": 3741,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 7989,
      "captionEndSec": 7994,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 8029,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8029s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Alude a diarios de Manglano y a un libro sobre la Corona; no se ha cotejado íntegramente ninguno ni demostrado la coincidencia concreta.",
      "captionSegment": 3761,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 8029,
      "captionEndSec": 8034,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-rey-emerito",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 8050,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8050s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Las alegaciones de pagos, presiones y conducta personal no se convierten en hechos ni relaciones de chantaje. Se excluyen detalles íntimos.",
      "captionSegment": 3772,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 8050,
      "captionEndSec": 8054,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-rey-emerito",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 8069,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8069s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La interpretación retrospectiva del papel de la Corona y su evolución tras el 23-F es una valoración del entrevistado, no una prueba causal.",
      "captionSegment": 3781,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 8069,
      "captionEndSec": 8074,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-casa-real",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 8140,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8140s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La valoración de pérdida de poder de la Corona es política. No se deduce una modificación jurídica de las atribuciones del rey.",
      "captionSegment": 3814,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 8140,
      "captionEndSec": 8144,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-casa-real",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 8155,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8155s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Los arts. 56, 62, 64, 99 y 115 de la Constitución delimitan las funciones regias y la disolución de las Cortes. La facultad discrecional sugerida no es la regla constitucional vigente.",
      "captionSegment": 3820,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 8155,
      "captionEndSec": 8159,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pedro-sanchez",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 8180,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8180s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La previsión de no convocar hasta garantizar la victoria quedó cuestionada por la convocatoria del 05-10-2026 y la derrota del PSOE el 29-11-2026; no se puede medir la convicción privada de Sánchez.",
      "captionSegment": 3833,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "prediccion",
      "captionStartSec": 8180,
      "captionEndSec": 8184,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pedro-sanchez",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 8203,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8203s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El art. 134.4 CE prevé expresamente la prórroga automática de los presupuestos anteriores; falta de nuevos presupuestos no equivale por sí misma a incumplimiento constitucional.",
      "captionSegment": 3843,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 8203,
      "captionEndSec": 8207,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-begona-gomez",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 8219,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8219s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "RTVE informó de la entrega del pasaporte el 24-06-2026 y EFE de su recuperación el 30-07-2026 tras levantamiento de medidas. El relato de incumplimiento no se sostiene como afirmación general.",
      "captionSegment": 3853,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "afirmacion_contradicha",
      "captionStartSec": 8219,
      "captionEndSec": 8226,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-policia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 8232,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8232s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La dependencia funcional de la Policía Judicial respecto de jueces, tribunales y Fiscalía está establecida en el art. 126 CE, la LO 2/1986 y el RD 769/1987. No se deduce ausencia de medios de ejecución judicial.",
      "captionSegment": 3859,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 8232,
      "captionEndSec": 8237,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-psoe",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 8267,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8267s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Reitera valoraciones y acusaciones personales sobre el ascenso de Sánchez; sin nueva prueba documental. No se duplican relaciones ni se incorporan alusiones íntimas.",
      "captionSegment": 3876,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 8267,
      "captionEndSec": 8272,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-cesid",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 8305,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8305s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Ley 9/1968 sobre secretos oficiales, modificada en 1978. El proyecto de información clasificada remitido en julio de 2025 debe distinguirse de una ley aprobada. No se acredita que toda información gubernamental sea secreta.",
      "captionSegment": 3895,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 8305,
      "captionEndSec": 8309,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pedro-sanchez",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 8333,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8333s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Las insinuaciones sobre manipulación electoral no aportan prueba; la disposición adicional octava de la Ley 20/2022 regula una vía de adquisición de nacionalidad, no un mecanismo probado de fraude.",
      "captionSegment": 3910,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 8333,
      "captionEndSec": 8338,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pp",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 8381,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8381s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La relación personal Feijóo–Marcial Dorado y la renuncia de Feijóo a la sucesión del PP en 2018 están documentadas. La atribución de la difusión de fotos y el motivo exclusivo de su renuncia no se acreditan.",
      "captionSegment": 3931,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 8381,
      "captionEndSec": 8386,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pp",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 8415,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8415s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Las comparaciones de carisma y perfil político de dirigentes constituyen valoraciones personales.",
      "captionSegment": 3947,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 8415,
      "captionEndSec": 8421,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-felipe-gonzalez",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 15",
      "timeSec": 8431,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8431s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El invitado relata encuentros con Felipe González durante su actividad sindical. No se ha obtenido agenda, acta o testimonio independiente para los encuentros concretos.",
      "captionSegment": 3953,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 8431,
      "captionEndSec": 8435,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-escuchas",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · nota interna 05-12-1994, crónica 25-06-1995",
      "timeSec": null,
      "source": "https://elpais.com/diario/1995/06/25/espana/804031205_850215.html",
      "status": "fuente-externa",
      "text": "La crónica documenta entrega de la nota a Fiscalía, no su contenido íntegro.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cesid",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · dimisiones 28-06-1995",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20090223/dimisiones-politicas-historia-democracia-espanola/235849.shtml",
      "status": "fuente-externa",
      "text": "Contexto del escándalo y dimisiones.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-manglano",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · cese 07-07-1995",
      "timeSec": null,
      "source": "https://www.boe.es/diario_boe/txt.php?id=BOE-A-1995-16535",
      "status": "fuente-externa",
      "text": "Cese formal mediante real decreto.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-escuchas",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · archivo judicial 09-02-1996",
      "timeSec": null,
      "source": "https://elpais.com/diario/1996/02/09/espana/823820430_850215.html",
      "status": "fuente-externa",
      "text": "Crónica del archivo del día anterior y motivos del auto; no se ha leído el auto original.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-rey-emerito",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · crisis CESID 14-06-1995",
      "timeSec": null,
      "source": "https://elpais.com/diario/1995/06/14/espana/803080807_850215.html",
      "status": "fuente-externa",
      "text": "Información contemporánea sobre material de escuchas; no determina sus motivos.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-casa-real",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · Constitución Española",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229&p=20260520",
      "status": "fuente-externa",
      "text": "Arts. 56, 62, 64, 99, 115, 126 y 134: atribuciones, policía judicial y presupuestos.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-begona-gomez",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · entrega de pasaporte 24-06-2026",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20260624/begona-gomez-entrega-juez-peinado-pasaporte/17130015.shtml",
      "status": "fuente-externa",
      "text": "Entrega documentada.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-begona-gomez",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "EFE · devolución de pasaporte 30-07-2026",
      "timeSec": null,
      "source": "https://efe.com/espana/2026-07-30/begona-gomez-pasaporte/",
      "status": "fuente-externa",
      "text": "Levantamiento de medidas y devolución.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-policia",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · RD 769/1987",
      "timeSec": null,
      "source": "https://boe.es/buscar/act.php?id=BOE-A-1987-14578&p=20241223&tn=1",
      "status": "fuente-externa",
      "text": "Regulación de la Policía Judicial.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-policia",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · LO 2/1986",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1986-6859",
      "status": "fuente-externa",
      "text": "Dependencia funcional de unidades de Policía Judicial.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cesid",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · Ley 9/1968 consolidada",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1968-444",
      "status": "fuente-externa",
      "text": "Ley de secretos oficiales y reforma de 1978.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-cesid",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Moncloa · proyecto 22-07-2025",
      "timeSec": null,
      "source": "https://www.lamoncloa.gob.es/consejodeministros/referencias/Paginas/2025/20250722-referencia-consejo-de-ministros.aspx",
      "status": "fuente-externa",
      "text": "Remisión de proyecto legislativo, no aprobación definitiva.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-pedro-sanchez",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · Ley 20/2022",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-17099",
      "status": "fuente-externa",
      "text": "Disposición adicional octava, nacionalidad; no evidencia fraude electoral.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-pp",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · renuncia de Feijóo 18-06-2018",
      "timeSec": null,
      "source": "https://elpais.com/politica/2018/06/18/actualidad/1529332784_610700.html",
      "status": "fuente-externa",
      "text": "Renuncia documentada y contexto; no prueba motivación exclusiva.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-pp",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "elDiario.es · relación Feijóo–Dorado",
      "timeSec": null,
      "source": "https://www.eldiario.es/politica/feijoo-marcial-dorado-juventud-narcotrafico_1_1156592.html",
      "status": "fuente-externa",
      "text": "Contexto de relación personal; no prueba autoría de difusión de fotografías.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-pedro-sanchez",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · convocatoria 05-10-2026",
      "timeSec": null,
      "source": "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-20742",
      "status": "fuente-externa",
      "text": "Elecciones convocadas para el 29-11-2026. Hito ya registrado en F02.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-pedro-sanchez",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · resultados 29N",
      "timeSec": null,
      "source": "https://elpais.com/espana/elecciones-generales/2026-11-29/directo-jornada-electoral-29-n-votaciones-participacion-sondeos-recuento-y-resultados.html",
      "status": "fuente-externa",
      "text": "Resultado electoral posterior al episodio.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-pedro-sanchez",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · cese 30-11-2026",
      "timeSec": null,
      "source": "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-25185",
      "status": "fuente-externa",
      "text": "Cese por celebración de elecciones; presidente en funciones.",
      "audioVerified": false
    }
  }
];additions.forEach(function(a){var n=d.nodes.find(function(n){return n.id===a.id});if(n){n.podcastNotes=n.podcastNotes||[];n.podcastNotes.push(a.note)}});})();

(function(){"use strict";var d=window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;if(!d)return;var additions=[
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8454,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8454s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La prensa de octubre de 1980 documenta la huelga de celo y su cargo de secretario de coordinación del SPCSP. No se acredita que paralizara España; la crónica del día 26 recoge su declaración de que pretendían no perjudicar al público.",
      "captionSegment": 3964,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 8454,
      "captionEndSec": 8458,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-roson",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8470,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8470s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Juan José Rosón fue ministro del Interior desde el 2 de mayo de 1980. Las fechas recordadas se precisan con hemeroteca y registro institucional.",
      "captionSegment": 3971,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 8470,
      "captionEndSec": 8477,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-roson",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8491,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8491s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha localizado declaración original en que Rosón equiparase esa protesta con una conspiración golpista. No se deduce coordinación ilícita.",
      "captionSegment": 3980,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 8491,
      "captionEndSec": 8496,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-carrillo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8510,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8510s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El supuesto encuentro y petición de apoyo no se acreditan con agenda, acta o testimonio independiente.",
      "captionSegment": 3987,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 8510,
      "captionEndSec": 8514,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-curiel",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8517,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8517s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "No se ha recuperado la declaración atribuida a Curiel ni el respaldo concreto del PCE a esta huelga.",
      "captionSegment": 3991,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 8517,
      "captionEndSec": 8521,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8532,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8532s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La condición de inspector expedientado está documentada, pero no se ha localizado orden de busca y captura ni prueba de seis meses de huida.",
      "captionSegment": 3997,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 8532,
      "captionEndSec": 8536,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-felipe-gonzalez",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8538,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8538s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La conversación atribuida a Felipe González después de la protesta no está corroborada; no se registra como vínculo de intercambio de favores.",
      "captionSegment": 4000,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 8538,
      "captionEndSec": 8541,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-suarez",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8555,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8555s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La comparación del carisma y agradecimiento de dirigentes políticos es una apreciación subjetiva.",
      "captionSegment": 4010,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 8555,
      "captionEndSec": 8561,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pastor-ridruejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8572,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8572s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Promotor de Reforma Democrática y presidente de AP elegido en enero de 1978, con Fraga como secretario general. Nació en Zaragoza, no en Soria; no consta prueba de que destinara todo su patrimonio a la política.",
      "captionSegment": 4017,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 8572,
      "captionEndSec": 8576,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-aznar",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8594,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8594s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Pastor Ridruejo organizó el congreso de 1990 que inició la presidencia de Aznar. No acredita la conversación de recomendación ni que fuese el único responsable de su ascenso.",
      "captionSegment": 4027,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 8594,
      "captionEndSec": 8599,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pastor-ridruejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8611,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8611s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Doctorado en la Sorbona y oposición pública al apoyo a la guerra de Irak en 2003, documentados. No se acredita su conversación sobre la visita francesa.",
      "captionSegment": 4034,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 8611,
      "captionEndSec": 8617,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pastor-ridruejo",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8646,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8646s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La necrológica acredita sus declaraciones críticas a El Mundo; no prueba mediación de Villarejo, portada exacta ni cese por represalia. No se ha recuperado la entrevista original.",
      "captionSegment": 4050,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 8646,
      "captionEndSec": 8652,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pedro-sanchez",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8684,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8684s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El entrevistado anticipa futuros problemas penales; sin fecha límite ni acreditación judicial específica no puede clasificarse como hecho ni como pronóstico cumplido.",
      "captionSegment": 4070,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "prediccion",
      "captionStartSec": 8684,
      "captionEndSec": 8687,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8698,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8698s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "La investigación española y colaboración DHS están documentadas. No se ha encontrado acreditación de una acusación estadounidense por narcotráfico ni de un futuro pacto o delación. Presunción de inocencia; no se crean vínculos criminales.",
      "captionSegment": 4076,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "alegacion_no_acreditada",
      "captionStartSec": 8698,
      "captionEndSec": 8703,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-policia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8722,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8722s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "El Gobierno dirige la administración civil y militar; la policía judicial está funcionalmente subordinada a jueces, tribunales y Fiscalía. No implica control personal ilimitado sobre causas judiciales.",
      "captionSegment": 4086,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "hecho_documentado_contexto",
      "captionStartSec": 8722,
      "captionEndSec": 8727,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-guardia-civil",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8737,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8737s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Referencia ambigua a un incidente con un mando sin identificación inequívoca en este texto. No se crea ficha acusatoria ni se generaliza a la institución.",
      "captionSegment": 4094,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 8737,
      "captionEndSec": 8742,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-policia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8759,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8759s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Alusión imprecisa a un caso disciplinario o penal; no se infiere identidad ni responsabilidad sin resolución o expediente identificable.",
      "captionSegment": 4106,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "relato_no_verificado",
      "captionStartSec": 8759,
      "captionEndSec": 8764,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-policia",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8769,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8769s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Valoración general sobre impunidad y deterioro institucional; no es una medición de incidencia ni demuestra una trama.",
      "captionSegment": 4111,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "opinion",
      "captionStartSec": 8769,
      "captionEndSec": 8774,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pedro-sanchez",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8791,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8791s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Reiteración de la predicción electoral del tramo 15. No se cuenta como predicción distinta ni se duplica el hito de convocatoria. El desenlace electoral no prueba la convicción privada.",
      "captionSegment": 4121,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "prediccion",
      "captionStartSec": 8791,
      "captionEndSec": 8794,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-pedro-banos",
    "note": {
      "episodeId": "coronel-villarejo-2026-08-03",
      "title": "F01 · auditoría secuencial de subtítulos · tramo 16",
      "timeSec": 8802,
      "source": "https://www.youtube.com/watch?v=cmQVMU80ggk&t=8802s",
      "status": "transcripcion_automatica_sin_cotejo_audio",
      "text": "Despedida y llamada a suscripción hasta el segmento 4146; sin nuevas alegaciones factuales. Se ha revisado el texto hasta 02:27:21.",
      "captionSegment": 4127,
      "captionTimeVerified": true,
      "minuteVerified": false,
      "audioVerified": false,
      "claimClassification": "contexto_editorial",
      "captionStartSec": 8802,
      "captionEndSec": 8806,
      "playbackLeadSec": 0
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · huelga de celo 26-10-1980",
      "timeSec": null,
      "source": "https://elpais.com/diario/1980/10/26/espana/341362802_850215.html",
      "status": "fuente-externa",
      "text": "Crónica contemporánea: Villarejo era secretario de coordinación del sindicato policial y defendía acciones de impacto interno.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · crisis sindical 29-10-1980",
      "timeSec": null,
      "source": "https://elpais.com/diario/1980/10/29/espana/341622011_850215.html",
      "status": "fuente-externa",
      "text": "Documenta su condición de directivo y expedientado en el conflicto; no acredita seis meses de busca y captura.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · expediente sindical 30-10-1980",
      "timeSec": null,
      "source": "https://elpais.com/diario/1980/10/30/espana/341708414_850215.html?outputType=amp",
      "status": "fuente-externa",
      "text": "Declara que eventuales asambleas permanentes podrían provocar primeras paralizaciones.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-roson",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Congreso · biografía institucional de Juan José Rosón",
      "timeSec": null,
      "source": "https://www.congreso.es/es/historico-diputados?_historicodiputados_mvcRenderCommandName=mostrarDetalle&_historicodiputados_nume=66635&p_p_id=historicodiputados&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal",
      "status": "fuente-externa",
      "text": "Ministro del Interior desde 02-05-1980 hasta 02-12-1982, con nombramientos sucesivos.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-roson",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Moncloa · Gobierno I Legislatura",
      "timeSec": null,
      "source": "https://www.lamoncloa.gob.es/gobierno/gobiernosporlegislaturas/paginas/i%20legislatura.aspx",
      "status": "fuente-externa",
      "text": "Remodelación de mayo de 1980, RD 792/1980.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-pastor-ridruejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "RTVE · congresos nacionales AP/PP",
      "timeSec": null,
      "source": "https://www.rtve.es/noticias/20080612/tres-decadas-de-congresos-nacionales-de-alianza-popular-al-partido-popular-de-fraga-a-rajoy/86130.shtml",
      "status": "fuente-externa",
      "text": "II Congreso de enero de 1978: Pastor presidente y Fraga secretario general; transformación de AP en PP y sucesión en 1990.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-pastor-ridruejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · necrológica 09-07-2010",
      "timeSec": null,
      "source": "https://elpais.com/diario/2010/07/09/necrologicas/1278626401_850215.html",
      "status": "fuente-externa",
      "text": "Nació en Zaragoza, doctorado en la Sorbona, promotor de Reforma Democrática, organizador del congreso de 1990 y crítico con Irak en 2003. No acredita conversaciones privadas ni destitución causal.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "EFE · prórroga de investigación 11-11-2026",
      "timeSec": null,
      "source": "https://efe.com/espana/2026-11-11/juez-prorroga-investigacion-zapatero/",
      "status": "fuente-externa",
      "text": "Prórroga de instrucción por presunto tráfico de influencias, sin condena ni prueba de acusación estadounidense por narcotráfico.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "EFE · alcance de investigación 10-11-2026",
      "timeSec": null,
      "source": "https://efe.com/espana/2026-11-10/audiencia-nacional-investigar-zapatero-trafico-influencias-bolivia/",
      "status": "fuente-externa",
      "text": "La Audiencia Nacional avala investigar un pago relacionado con intermediación en Bolivia; no acredita delito.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-zapatero",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · colaboración DHS 20-05-2026",
      "timeSec": null,
      "source": "https://elpais.com/espana/2026-05-20/el-departamento-de-seguridad-nacional-de-estados-unidos-colaboro-en-la-investigacion-sobre-zapatero.html",
      "status": "fuente-externa",
      "text": "Confirma colaboración estadounidense en investigación española, no una imputación penal en Estados Unidos.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-policia",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "BOE · Constitución Española",
      "timeSec": null,
      "source": "https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229&p=20260520",
      "status": "fuente-externa",
      "text": "Arts. 97, 104 y 126: dirección gubernamental y dependencia funcional de policía judicial respecto de autoridades judiciales y fiscales.",
      "audioVerified": false
    }
  }
];additions.forEach(function(a){var n=d.nodes.find(function(n){return n.id===a.id});if(n){n.podcastNotes=n.podcastNotes||[];n.podcastNotes.push(a.note)}});})();

(function(){"use strict";var d=window.IDEA_TELARANA_PODCAST_CORONEL_VILLAREJO;if(!d)return;var additions=[
  {
    "id": "cv26-villarejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · primer día de huelga de celo 24-10-1980",
      "timeSec": null,
      "source": "https://elpais.com/diario/1980/10/24/espana/341190033_850215.html?outputType=amp",
      "status": "fuente-externa",
      "text": "La crónica recoge que el seguimiento inicial de la huelga fue limitado y, según fuentes próximas al Ministerio de Interior, sin alteración de los servicios. No acredita paralización general del país; se atribuye la evaluación a sus fuentes.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-roson",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "El País · declaración parlamentaria de Rosón 24-10-1980",
      "timeSec": null,
      "source": "https://elpais.com/diario/1980/10/24/espana/341190025_850215.html",
      "status": "fuente-externa",
      "text": "El ministro defendió públicamente la libertad de sindicación policial y distinguió el derecho de huelga. La crónica no acredita la comparación con una conspiración golpista que le atribuye Villarejo.",
      "audioVerified": false
    }
  },
  {
    "id": "cv26-pastor-ridruejo",
    "note": {
      "episodeId": "f01-audit-external",
      "title": "Real Academia de la Historia · Félix Pastor Ridruejo",
      "timeSec": null,
      "source": "https://historia-hispanica.rah.es/biografias/35944-felix-pastor-ridruejo",
      "status": "fuente-externa",
      "text": "La biografía institucional permite contextualizar su trayectoria política y familiar; su vinculación con Soria no equivale a haber nacido allí. No acredita conversaciones privadas, sacrificio patrimonial ni represalias.",
      "audioVerified": false
    }
  }
];additions.forEach(function(a){var n=d.nodes.find(function(n){return n.id===a.id});if(n){n.podcastNotes=n.podcastNotes||[];n.podcastNotes.push(a.note)}});})();
