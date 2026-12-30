// Validar lo que usa el inspector tras resolver alias y combinar las fuentes.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {execFileSync} from "node:child_process";
import fs from "node:fs";
import {loadTelaranaGraph} from "./load-telarana-graph.mjs";

const root = "la-telarana/";
const historicalFile = "scripts/telarana-profile-legacy.json";
const pendingFile = "scripts/telarana-profile-review.json";
const get = file => JSON.parse(fs.readFileSync(file, "utf8"));
const sha = value => createHash("sha256").update(value).digest("hex");
const fingerprint = (n, field) => sha(JSON.stringify([n.id, n.name, field]));
const short = (s, min) => typeof s !== "string" || s.trim().length < min;
const missing = /perfil profesional registrado|^identidad sin confirmar|^persona mencionada en (el|la) (episodio|entrevista)|biograf[ií]a (?:externa )?pendiente|por verificar|pendiente de identificar|^perfil citado|^sin (?:biograf[ií]a|datos)/i;
const reasons = {
 bio: ["identidad", "transcripcion", "privacidad", "fuente_insuficiente", "clasificacion"],
 image: ["identidad", "privacidad", "sin_retrato", "licencia", "documento", "clasificacion"]
};

function publicUrl(value, primary = false) {
 assert.equal(typeof value, "string", "Falta el enlace público");
 const u = new URL(value);
 assert(u.protocol === "https:" && !u.username && !u.password && u.hostname.includes("."),
        "Se requiere un enlace HTTPS público");
 assert(!/(^|\.)(drive\.google\.com|docs\.google\.com|localhost|example\.(org|com|net))$/i.test(u.hostname),
        "No se admiten fuentes privadas ni de prueba");
 if (primary) assert(!/(^|\.)(youtube\.com|youtu\.be|youtube-nocookie\.com|idealab2026\.github\.io|metacast\.app)$/i.test(u.hostname),
                     "La referencia principal debe documentar la identidad fuera del episodio");
}

function validateBio(n, entry) {
 assert(!short(entry.text, 90) && !missing.test(entry.text) &&
        ![n.name, n.subtitle, n.note].includes(entry.text.trim()),
        "Hace falta una reseña propia y distinta de la mención");
 assert(entry.links?.length, "Falta una referencia biográfica");
 for (const [i, link] of entry.links.entries()) {
  assert(!short(link?.title, 4) && !missing.test(link.title) &&
         !/^(?:Fuente biográfica independiente|Contraste adicional)$/i.test(link.title.trim()),
         "Falta el título de la fuente");
  publicUrl(link.url, i === 0);
 }
}

function validateMedia(m) {
 assert(["portrait", "representation", "document"].includes(m.kind), "Clasificar la imagen");
 assert(!short(m.caption, 12) && !short(m.author, 2) && !short(m.license, 3),
        "Imagen sin pie, autor o licencia");
 publicUrl(m.source);
 const hash = /^\.\/entity-media\/perfil-([a-f0-9]{16})\.webp$/.exec(m.image);
 assert(hash, "El recurso nuevo requiere una copia WebP local con huella");
 const bytes = fs.readFileSync(root + m.image);
 assert(bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP" &&
        sha(bytes).startsWith(hash[1]), "Cambió la imagen o el formato");
 // La lista de licencias admitidas y los proveedores se comprueban en audit_telarana_all_entities.
}

function review(n, record, needsBio, needsImage, document) {
 if (!needsBio && !needsImage) {
  assert(!record, "La ficha resuelta aún figura en pendientes");
  return;
 }
 assert(record && record.name === n.name, "Falta una decisión para esta identidad");
 assert(/^\d{4}-\d\d-\d\d$/.test(record.date) &&
        new Date(record.date).toISOString().slice(0, 10) === record.date &&
        record.date <= new Date().toISOString().slice(0, 10), "Fecha de revisión inválida");
 for (const [field, needed] of [["bio", needsBio], ["image", needsImage]]) {
  if (!needed) assert(!Object.hasOwn(record,field), "Retirar la incidencia resuelta de " + field);
  else assert(reasons[field].includes(record[field]), "Falta justificar el campo " + field);
 }
 assert.equal(record.image === "documento", document, "Un documento no sustituye al retrato");
 assert(!short(record.reason, 32) && !/^(?:pendiente|por hacer|por revisar)\b/i.test(record.reason),
        "Justificar la decisión y el dato que falta");
 if (!["privacidad","clasificacion","transcripcion","identidad"].includes(record.bio)) {
  assert(Array.isArray(record.checked) && record.checked.every(s => !short(s, 4)) &&
         new Set(record.checked.map(s=>s.trim().toLowerCase())).size >= 2 &&
         record.checked.some(s => !/wiki(?:media|pedia|data)|commons/i.test(s)),
         "Registrar la búsqueda en un catálogo y otra fuente");
 }
 if (record.bio && record.bio !== "fuente_insuficiente")
  assert(["identidad","privacidad","clasificacion"].includes(record.image), "No atribuir una imagen a una persona sin identificar");
}

function readProfiles() {
 const {nodes, context, run, html} = loadTelaranaGraph();
 for (const script of ["person-biographies.js","photo-catalog.js"]) {
  assert(html.includes('src="./' + script), "Falta el catálogo en el lector");
  run(fs.readFileSync(root+script,"utf8"),script);
 }
 const w = context.window, profiles = w.IDEA_TELARANA_BIOGRAPHIES;
 const media = w.IDEA_TELARANA_ENTITY_MEDIA;
 const art = w.IDEA_TELARANA_CONTEXT;
 const portraits = new Map(nodes.filter(n=>n.kind==="Persona").map(n=>[n.id,n]));
 const files = new Set(), captions = new Set();
 for(const [id,m] of Object.entries(art)){
  const n=portraits.get(id);
  assert(n && !n.photo && (!media[id] || media[id].kind === "document"),id+" · No tapar un retrato con una ilustración");
  validateMedia(m);
  assert(m.kind==="document" && m.author==="IDEA LAB" && m.license==="Obra propia",id);
  const reference=context.personReport(n)?.biographySources?.[0]?.url ||
   profiles.curated[id]?.source || context.sanitizeIndependentBiography(n.verifiedBiography)?.source ||
   profiles.mentions?.[id]?.source;
  assert(reference && m.source===new URL(reference,"https://idealab2026.github.io/la-telarana/").href,id+" · Referencia de contexto");
  assert(!files.has(m.image) && !captions.has(m.caption),id+" · Imagen de contexto repetida");
  files.add(m.image);captions.add(m.caption);
 }
 return nodes.filter(n => n.kind === "Persona").map(n => {
  const report = context.personReport(n), id = n.id;
  const local = profiles.curated[id] || context.sanitizeIndependentBiography(n.verifiedBiography);
  const wiki = profiles.wikiPages[id] || w.IDEA_TELARANA_WIKIPEDIA_PORTRAITS[id];
  // Mismo orden que showPersonBiography. Un título para consulta remota no es una reseña nueva.
  let bio;
  if (report?.who) bio = {text:report.who, links:report.biographySources, page:report.portrait};
  else if (local) {
   bio = {text:local.text, links:[{url:local.source, title:local.sourceTitle}]};
   if (local.also || local.alsoTitle) bio.links.push({url:local.also,title:local.alsoTitle});
  } else if (wiki) bio = {page:wiki};
  const image = media[id] || (n.photo ? {photo:n.photo} : undefined);
  return {n,bio,image,contextImage:art[id]?.image};
 });
}

function check({n,bio,image}, decision, legacy) {
 const sameBio = bio && legacy?.bio === fingerprint(n, bio);
 const sameImage = image && legacy?.image === fingerprint(n, image);
 if (bio && !sameBio) validateBio(n,bio);
 if (image && !sameImage) validateMedia(image);
 const isDoc = image?.kind === "document";
 review(n,decision,!bio,!image || isDoc,isDoc);
 return {
  id:n.id, name:n.name,
  biography:!bio ? "pendiente" : !bio.text ? "consulta_wikipedia_anterior" : "local",
  image:!image ? "pendiente" : image.kind || "anterior_sin_clasificar",
  pending:decision || null
 };
}

const sample = {id:"test",name:"Ejemplo"};
const valid = {text:"Una reseña de prueba de extensión suficiente que distingue la trayectoria de la persona de lo dicho sobre ella.",links:[{title:"Archivo municipal",url:"https://www.bne.es/"}]};
const absent = {name:sample.name,date:"2026-01-01",bio:"identidad",image:"identidad",reason:"Solo se conoce el apellido y hay dos homónimos en el archivo."};
assert.throws(()=>check({n:sample}),/decisión/);
assert.throws(()=>review(sample,{...absent,bio:"fuente_insuficiente",checked:["Wikipedia","Wikidata"]},true,true,false),/catálogo/);
assert.throws(()=>review(sample,{...absent,bio:"fuente_insuficiente",checked:["Archivo","archivo "]},true,true,false),/catálogo/);
assert.throws(()=>validateBio(sample,{...valid,links:[{...valid.links[0],title:"Fuente biográfica independiente"}]}),/título/);
assert.throws(()=>validateBio(sample,{...valid,links:[{...valid.links[0],url:"https://drive.google.com/file/d/test"}]}),/privadas/);
assert.throws(()=>validateBio(sample,{...valid,text:"Perfil profesional registrado. "+valid.text}),/reseña/);
assert.throws(()=>validateMedia({image:"https://example.com/image.jpg",...valid}),/Clasificar/);
assert.throws(()=>check({n:sample,bio:valid}),/decisión/);
assert.throws(()=>check({n:sample,bio:{page:"Ejemplo"}},absent),/reseña/);
assert.throws(()=>validateBio(sample,{...valid,links:[]}),/referencia/);
assert.throws(()=>validateBio(sample,{...valid,links:[{...valid.links[0],url:"https://youtu.be/abcd"}]}),/episodio/);
assert.throws(()=>validateMedia({kind:"portrait",caption:"Un retrato acreditado"}),/licencia/);
assert.throws(()=>check({n:{...sample,name:"Homónimo"}},absent),/identidad/);
assert.throws(()=>review(sample,absent,true,true,true),/documento/);
assert.throws(()=>review(sample,absent,false,false,false),/resuelta/);
check({n:sample},absent);

const base = process.argv.slice(2).find(arg=>!arg.startsWith("--")) || "";
assert(!base || /^[0-9a-f]{40}$/i.test(base), "La revisión de origen debe ser una huella de Git");
if (/^[0-9a-f]{40}$/i.test(base) && !/^0+$/.test(base)) {
 const git = (...args) => execFileSync("git",args,{encoding:"utf8",maxBuffer:4*1024*1024});
 if (git("ls-tree","--name-only",base,historicalFile).trim())
  assert(git("show",base+":"+historicalFile) === fs.readFileSync(historicalFile,"utf8"),
         "Las excepciones históricas están cerradas. Usar la revisión de pendientes para nuevas fichas.");
}
const legacy = get(historicalFile);
const entries = get(pendingFile);
const decisions = new Map(entries.map(r=>[r.id,r]));
assert.equal(entries.length, decisions.size, "Hay decisiones duplicadas");
const rows = [];
for (const profile of readProfiles()) {
 const {id,name} = profile.n;
 try { rows.push({...check(profile,decisions.get(id),legacy[id]),contextImage:profile.contextImage}); }
 catch(e) { throw new Error(id+" ("+name+") · "+e.message); }
 decisions.delete(id);
}
assert.equal(decisions.size,0,"Decisiones sin persona en el grafo: "+[...decisions.keys()].join(", "));
const count = test => rows.filter(test).length;
const totals = {personas:rows.length, sinResena:count(x=>x.pending?.bio),
 conIlustracion:count(x=>x.contextImage), sinRecurso:count(x=>x.pending?.image && !x.contextImage && x.image==="pendiente"),
 sinRetrato:count(x=>x.pending?.image), conDocumento:count(x=>x.image==="document"),
 imagenAnteriorSinClasificar:count(x=>x.image==="anterior_sin_clasificar")};
assert.equal(totals.conIlustracion,totals.sinRetrato,
 "Cada ficha sin retrato verificado requiere una ilustración de contexto propia");
console.log("OK: control de perfiles",JSON.stringify(totals));
if (process.argv.includes("--report")) {
 fs.mkdirSync("audit-results",{recursive:true});
 fs.writeFileSync("audit-results/telarana-profiles.json",JSON.stringify({totals,profiles:rows},null,2)+"\n");
}
