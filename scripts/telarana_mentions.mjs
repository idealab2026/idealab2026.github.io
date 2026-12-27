// Buscar en el texto antes de consultar el inventario de la fuente.
// Una coincidencia es una pregunta editorial, nunca una atribución automática.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {labelForms, reviewedAliases} from "./telarana_literal_evidence.mjs";

const fold = s => s.toLowerCase().normalize("NFD").replace(/n\u0303/g, "ñ").replace(/\p{M}/gu, "");
const tokens = s => [...s.matchAll(/[\p{L}\p{M}\p{N}]+/gu)];
// La puntuación y los artículos no deben unir nombres de frases distintas.
const stops = new Set("que los las el la en por una un unos unas para sin con de del al eso esto esta estos este esa ese luego no si bueno claro eh como era fue vamos gracias yo hoy hay tu su es pues muy o pero tambien segun cuando aqui me mira se lo ha he y entonces cuando bien ahora porque a todo son ya tiene te le donde nos asi ahi bienvenido bienvenidos".split(" "));
const proper = w => w && !stops.has(w.key) && /^\p{Lu}[\p{Ll}\p{M}]+/u.test(w.text);
const titles = new Set("autor autora historiador historiadora emperador emperatriz rey reina profeta filósofo filósofa escritor escritora general presidente presidenta príncipe princesa senador senadora".split(" ").map(fold));
const introductions = new Set(["a", "segun", "llama", "llamado", "llamada", "cita", "menciona", "escribe", "autor", "firmo", "afirma", "recuerda"]);
const links = new Set(["de", "del", "la", "las", "los", "da", "von", "van"]);
const identity = (aliases, id) => Object.hasOwn(aliases, id) ? aliases[id] : id;

export function nameIndex(graph, forms={}) {
 const aliases = graph.aliases || {};
 const lexicon = new Map(), people = new Set();
 const add = (name, id) => {
  const keys = tokens(name).map(t => fold(t[0]));
  if (!keys.length || !/\p{L}/u.test(name)) return;
  if (!lexicon.has(keys[0])) lexicon.set(keys[0], new Map());
  const group = lexicon.get(keys[0]), key = keys.join(" ");
  if (!group.has(key)) group.set(key, {keys, ids:new Set()});
  group.get(key).ids.add(identity(aliases, id));
 };
 for (const n of graph.nodes) {
  const person = graph.filters?.entityType(n) === "Persona" || /^Persona(je)?(?: |$)/u.test(n.kind);
  if (!person && !/^(?:Obra|Libro|Serie|Película)(?: |$)/u.test(n.kind)) continue;
  if (person) people.add(identity(aliases, n.id));
  for (const form of [...labelForms(n.name), ...reviewedAliases(n.id)]) add(form, n.id);
 }
 for (const [from,to] of Object.entries(aliases)) {
  if (from !== to && people.has(to)) for (const form of reviewedAliases(from)) add(form,to);
 }
 const valid = new Set(graph.nodes.map(n=>identity(aliases,n.id)));
 for (const [id,labels] of Object.entries(forms)) {
  assert(valid.has(identity(aliases,id)), "Identidad desconocida "+id);
  assert(Array.isArray(labels) && labels.every(s=>typeof s==="string" && s.trim()),"Variantes inválidas "+id);
  for (const form of labels) add(form,id);
 }
 return {lexicon, aliases, people, valid};
}

function indexEvidence(entries,{aliases,valid},captions) {
 const byRow = new Map();
 for (const e of entries) {
  if (e.type !== "entidad" || !valid.has(identity(aliases,e.id)) || !e.range || !e.spans?.length ||
      ["externo","ficha","documental"].includes(e.mode)) continue;
  const [a,b] = e.range;
  if (!Number.isInteger(a) || !Number.isInteger(b) || a !== e.index || a < 0 || a >= b || b > captions.length) continue;
  const rows = new Set();
  for (const span of e.spans) {
   if (![span.index,span.start,span.end].every(Number.isInteger) || span.index < a || span.index >= b || span.start < 0 ||
       span.end > captions[span.index].text.length || span.end <= span.start) continue;
   rows.add(span.index);
  }
  for (const i of rows) {
   if (!byRow.has(i)) byRow.set(i,[]);
   byRow.get(i).push({id:identity(aliases,e.id),entry:e});
  }
 }
 return byRow;
}

function covers(e, words) {
 // Un nombre partido necesita UNA referencia que abarque todos sus fragmentos.
 return words.every(w => e.spans.some(s => s.index === w.row && s.start <= w.start && s.end >= w.end));
}

function capitalizedName(words, start) {
 if (!proper(words[start])) return 0;
 let i = start + 1;
 while (i < words.length && i < start+6) {
  let j = i;
  while (j < i+2 && links.has(words[j]?.key)) j++;
  if (!proper(words[j]) || words.slice(i,j+1).some(w=>w.boundary)) break;
  i = j+1;
 }
 const previous = words[start-1]?.key;
 const named = titles.has(previous) || introductions.has(previous);
 return i > start+1 || named ? i-start : 0;
}

// La clave incluye la posición y el texto de las líneas afectadas. Una decisión
// no puede descartar todas las apariciones del nombre o sobrevivir a otro contexto.
function keyFor(code, captions, group) {
 const first=group[0], last=group.at(-1);
 const context=captions.slice(first.row,last.row+1).map(c=>[c.time,c.text]);
 const hash=createHash("sha256").update(JSON.stringify(context)).digest("hex").slice(0,16);
 return [code,first.row,first.start,last.row,last.end,hash].join("/");
}

export function inspectNames(index, transcript, map, decisions=[]) {
 const {lexicon,aliases,people}=index;
 const {source,captions}=transcript;
 assert.equal(source,map.source);
 const words=captions.flatMap((c,row)=>tokens(c.text).map(m=>({
  key:fold(m[0]), text:m[0], row, start:m.index, end:m.index+m[0].length
 })));
 for (const [i,w] of words.entries()) {
  const prev = words[i-1];
  if (!prev) continue;
  const gap = prev.row===w.row ? captions[w.row].text.slice(prev.end,w.start)
    : captions[prev.row].text.slice(prev.end)+captions[w.row].text.slice(0,w.start);
  w.boundary = w.row-prev.row>1 || /[.,;:!?¿¡()«»]/.test(gap);
 }
 const byRow=indexEvidence(map.entries,index,captions);
 const resolved=new Map(), pending=[], matched=[];
 for (const d of decisions) {
  assert(!resolved.has(d.key) && typeof d.reason==="string" && d.reason.trim().length &&
   (d.discard===true ? !d.entity : typeof d.entity==="string" && d.entity.length),
   source+" · decisión repetida o sin justificación e identidad");
  resolved.set(d.key,d);
 }
 function check(group,ids) {
  const first=group[0], last=group.at(-1);
  const hits=(byRow.get(first.row)||[]).filter(r=>covers(r.entry,group));
  const key=keyFor(source,captions,group);
  const text=group.map(w=>w.text).join(" ");
  const item={key,text,time:captions[first.row].time,row:first.row,ids:[...ids]};
  const decision=resolved.get(key);
  if (decision) {
   assert.equal(decision.text,text,key+" · texto distinto");
   if (decision.entity) {
    const chosen=identity(aliases,decision.entity);
    assert(hits.some(h=>h.id===chosen),key+" · el homónimo elegido carece de pasaje propio");
   } else {
    assert(!hits.some(h=>ids.has(h.id)),key+" · descarte incompatible con la ficha");
   }
   resolved.delete(key);
   return;
  }
  const exact=hits.filter(h=>!ids.size || ids.has(h.id));
  if (exact.length && (ids.size<=1 || new Set(exact.map(h=>h.id)).size===1)) {
   matched.push({...item,entity:exact[0].id});
   return;
  }
  pending.push({...item,through:captions[last.row].time,marked:[...new Set(hits.map(h=>h.id))]});
 }
 // Las palabras conservan posiciones UTF-16, incluidas las repeticiones en una fila.
 const hits=[];
 for (let i=0;i<words.length;i++) {
  for (const {keys,ids} of lexicon.get(words[i].key)?.values()||[]) {
   if (keys.every((k,j)=>words[i+j]?.key===k)) hits.push({i,end:i+keys.length,ids});
  }
 }
 const longer=new Set(),known=new Set();
 for (const h of hits) {
  const group=words.slice(h.i,h.end);
  for (let j=h.i;j<h.end;j++) known.add(j);
  // «Tito Vivas» o «Apio Claudio» con identidad propia explican el nombre
  // contenido. Un título bibliográfico nunca sustituye a su autor.
  if (group.length>1 && byRow.get(group[0].row)?.some(r=>
   people.has(r.id) && h.ids.has(r.id) && covers(r.entry,group))) {
   for (let j=h.i;j<h.end;j++) longer.add(j);
  }
 }
 for (const {i,end,ids} of hits) {
  if (end===i+1 && longer.has(i)) continue;
  check(words.slice(i,end),ids);
 }
 // Segunda pasada para candidatos que aún no figuran en el grafo.
 for (let i=0;i<words.length;i++) {
  const size=capitalizedName(words,i);
  if (!size) continue;
  const group=words.slice(i,i+size);
  if (!group.every((w,j)=>known.has(i+j))) check(group,new Set());
  i+=size-1;
 }
 assert.equal(resolved.size,0,source+" · decisiones obsoletas "+[...resolved.keys()].join(", "));
 return {pending,matched};
}
