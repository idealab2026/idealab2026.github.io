import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8'),ctx={window:{}};vm.runInNewContext(read('la-telarana/fuente-52-roma.js'),ctx);vm.runInNewContext(read('la-telarana/person-biographies.js'),ctx);const f=ctx.window.IDEA_TELARANA_F52_REVIEW,ids=new Set(f.nodes.map(n=>n.id));assert.equal(ids.size,f.nodes.length);const edgeIds=new Set(f.edges.map(e=>e.id));assert.equal(edgeIds.size,f.edges.length);for(const id of ["f52-episodio","f52-iban-martin","f30-jordi-wild","f44-imperio-romano","f44-republica-romana","f44-coliseo","f44-gladiadores","f52-caligula","f52-neron","f52-tito","f52-atena-deudas","f44-esclavitud","f52-espectaculos","f52-incendio64","f52-tacito-incendio","f52-suetonio-neron","f52-domus-aurea","f52-domus-transitoria","f52-suetonio-vespasiano"])assert(ids.has(id),'Falta ficha '+id);for(const id of ["f52-mencion-f52-iban-martin","f52-mencion-f30-jordi-wild","f52-mencion-f44-imperio-romano","f52-mencion-f44-republica-romana","f52-mencion-f44-coliseo","f52-mencion-f44-gladiadores","f52-mencion-f52-caligula","f52-mencion-f52-neron","f52-mencion-f52-tito","f52-mencion-f52-atena-deudas","f52-mencion-f44-esclavitud","f52-mencion-f52-espectaculos","f52-tito-coliseo","f52-gladiadores-espectaculos","f52-neron-coliseo","f52-nero-20261127-0","f52-nero-20261127-1","f52-nero-20261127-2","f52-nero-20261127-3","f52-nero-20261127-4","f52-nero-20261127-5","f52-nero-20261127-6","f52-nero-20261127-7"])assert(edgeIds.has(id),'Falta relación '+id);assert(f.edges.every(e=>ids.has(e.a)&&ids.has(e.b)&&e.a!==e.b));assert(!f.metadata.audioVerified&&!f.metadata.reviewComplete);assert(f.nodes.flatMap(n=>n.podcastNotes).length>=11);assert(f.nodes.flatMap(n=>n.podcastNotes).every(n=>n.timeSec===null));assert(f.nodes.find(n=>n.id==='f52-atena-deudas').podcastNotes[0].text.includes('Solón'));assert(ctx.window.IDEA_TELARANA_BIOGRAPHIES.curated['f52-tito']);
const tracker=JSON.parse(read('la-telarana/progreso-fuentes.json')).sourceCatalog.entries.find(e=>e.order===52);assert.equal(tracker.analysisCoverage.signals.entities,f.nodes.length);assert.equal(tracker.analysisCoverage.signals.relations,f.edges.length);assert(tracker.analysisCoverage.signals.independentChecks>=9);assert(f.nodes.find(n=>n.id==='f52-tacito-incendio').note.includes('incertidumbre'));assert(f.nodes.find(n=>n.id==='f52-domus-aurea').note.includes('no acredita'));for(const id of ["f52-lex-vespasiani","f52-lapis-niger","f44-vespasiano"])assert(ids.has(id));
const audit=tracker.analysisCoverage.textAudit;assert.equal(audit.sha256,tracker.tracking.untimedTranscriptSha256);assert.equal(audit.totalCharacters,tracker.tracking.untimedTranscriptCharacters);assert(audit.reviewedRanges.some(([a,b])=>a===7488&&b===9610));
assert(f.nodes.find(n=>n.id==='f52-lapis-niger').note.includes('no nombra'));
assert(audit.reviewedRanges.some(([a,b])=>a===9610&&b===19704));
for(const id of ["f44-romulo","f44-sabinas","f52-tarpeya","f52-tito-tacio","f52-roca-tarpeya","f52-palatino","f52-livio-1","f52-plutarco-romulo","f52-propercio-tarpeya","f52-palatino-sapienza","f52-quirino"])assert(ids.has(id));
assert(f.nodes.find(n=>n.id==='f52-tarpeya').note.includes('variantes literarias'));
assert(audit.reviewedRanges.some(([a,b])=>a===19704&&b===28932));
for(const id of ["f52-necropolis-foro","f52-porsena","f52-tacito-porsena","f52-eneida","f52-omobono","f52-tarquinio-prisco","f52-cloaca","f52-brock-roma","f52-horacios-curiacios","f52-alba-longa","f52-valerio-corvo","f52-dionisio-corvo"])assert(ids.has(id));
assert(f.nodes.find(n=>n.id==='f52-tarquinio-prisco').note.includes('quinto'));
assert(f.nodes.find(n=>n.id==='f52-horacios-curiacios').note.includes('Alba Longa'));
assert(audit.reviewedRanges.some(([a,b])=>a===28932&&b===42091));
for(const id of ["f52-servio-tulio","f52-tabla-lyon","f52-tulia","f52-tarquinio-soberbio","f52-senado-arcaico","f52-numa","f52-lucrecia","f52-colatino","f52-bruto-lucio","f52-secesion-494","f52-tribunado-plebe","f52-consulado","f52-livio-monarquia","f52-livio-plebe"])assert(ids.has(id));
assert(f.nodes.find(n=>n.id==='f52-lucrecia').note.includes('esposa'));
assert(f.nodes.find(n=>n.id==='f52-senado-arcaico').note.includes('cien'));
const h=JSON.parse(read('linea-historia/estudios-telarana.json'));assert.equal(h.items.filter(e=>e.id==='study-f52-inauguracion-coliseo-80').length,1);assert.equal(h.items.find(e=>e.id==='study-f52-inauguracion-coliseo-80').y,80);assert(read('la-telarana/index.html').includes('fuente-52-roma.js'));assert(read('.github/workflows/pages.yml').includes('cp la-telarana/fuente-52-roma.js'));console.log('OK: F52 distingue evidencia, anécdotas y contexto de esclavitud');

// Conciliación epigráfica F52 con la cronología, sin fabricar fechas ni duplicar hitos.
const f52Events=h.items.filter(e=>e.investigation?.sourceOrder===52);
const progress52=JSON.parse(read('la-telarana/progreso-fuentes.json'));
assert.equal(f52Events.length,tracker.analysisCoverage.signals.verifiedTimelineEvents);
assert.equal(f52Events.length,progress52.inReview.find(e=>e.order===52).timelineVerifiedEventsCommitted);
assert.deepEqual(f52Events.map(e=>e.id).sort(),[...progress52.timeline.eventsBySource['52']].sort());
for(const [id,y,node] of [['study-f52-claudio-discurso-senado-48',48,'f52-tabla-lyon'],['study-f52-vespasiano-investidura-69',69,'f52-lex-vespasiani']]){const event=f52Events.find(e=>e.id===id);assert(event&&event.y===y&&event.investigation.datePrecision==='año'&&event.investigation.relatedTelarana.includes(node));assert(event.investigation.relatedTelarana.every(id=>ids.has(id)));}

assert(audit.reviewedRanges.some(([a,b])=>a===42091&&b===50643));
for(const id of ['f52-regilo','f52-vindicio','f52-dictadura','f52-comicios-centuriados','f52-proletarii','f52-licinio-sextias'])assert(ids.has(id));
assert(f.nodes.find(n=>n.id==='f52-regilo').note.includes('Cumas'));
assert(f.nodes.find(n=>n.id==='f52-dictadura').note.includes('rituales'));
assert(f.nodes.find(n=>n.id==='f52-proletarii').note.includes('privados de voto'));
assert(h.items.some(e=>e.id==='study-f52-leyes-licinio-sextias-367ac'&&e.y===-367&&e.investigation.datePrecision==='año_ac'&&e.investigation.methodologicalLimits.includes('no cita literal')));
assert.equal(tracker.analysisCoverage.signals.statements,f.nodes.flatMap(n=>n.podcastNotes).length);

assert(audit.reviewedRanges.some(([a,b])=>a===50643&&b===61972));
for(const id of ['f52-veyes','f52-conquista-veyes','f52-saqueo-galo','f52-polibio-saqueo','f52-plinio-porsena','f52-nombre-secreto-roma'])assert(ids.has(id));
assert(f.nodes.find(n=>n.id==='f52-polibio-saqueo').note.includes('no narra'));
assert(f.nodes.find(n=>n.id==='f52-nombre-secreto-roma').note.includes('no revela'));
for(const [id,y] of [['study-f52-conquista-veyes-396ac',-396],['study-f52-saqueo-galo-roma-390ac',-390]]){const ev=h.items.find(x=>x.id===id);assert(ev&&ev.y===y&&ev.investigation.datePrecision==='año_ac'&&ev.investigation.relatedTelarana.every(id=>ids.has(id)));}

assert(audit.reviewedRanges.some(([a,b])=>a===61972&&b===72988));
for(const id of ['f52-lectisternio','f52-nexum','f52-motin-sucro','f52-vestales','f52-fenstanton','f52-crucifixion-medicina'])assert(ids.has(id));
assert(f.nodes.find(n=>n.id==='f52-crucifixion-romana').note.includes('no fue absoluta'));
assert(f.nodes.find(n=>n.id==='f52-crucifixion-medicina').note.includes('No queda demostrada'));
for(const [id,y] of [["study-f52-lectisternio-399ac",-399],["study-f52-motin-sucro-206ac",-206],["study-f52-fenstanton-divulgacion-2021",2021]]){const ev=h.items.find(x=>x.id===id);assert(ev&&ev.y===y&&ev.investigation.relatedTelarana.every(id=>ids.has(id)));}

assert(audit.reviewedRanges.some(([a,b])=>a===72988&&b===83870));
for(const id of ['f52-cartago','f52-amilcar','f52-asdrubal-bello','f52-anibal','f52-sagunto','f52-empuries','f52-cannas'])assert(ids.has(id));
assert(f.nodes.find(n=>n.id==='f52-sagunto').note.includes('219 a. C.'));
assert(f.nodes.find(n=>n.id==='f52-cartago').note.includes('Túnez'));
for(const [id,y] of [["study-f52-paz-lutacio-241ac",-241],["study-f52-asedio-sagunto-219ac",-219],["study-f52-desembarco-empuries-218ac",-218],["study-f52-cannas-216ac",-216]]){const ev=h.items.find(x=>x.id===id);assert(ev&&ev.y===y&&ev.investigation.relatedTelarana.every(id=>ids.has(id)));}
