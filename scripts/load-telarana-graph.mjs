import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

export function loadTelaranaGraph(root = ".") {
 const base = path.join(root, "la-telarana");
 const read = name => fs.readFileSync(path.join(base, name), "utf8");
 const html = read("index.html");
 const context = vm.createContext({
  window: {}, data: {nodes: [], edges: []}, demo: false, seedError: false, URL,
  photoLookup: new Map(), document: {getElementById: () => null},
  safePhoto: value => typeof value === "string" && /^(?:https?:\/\/|data:image\/(?:jpeg|png|webp);base64,)/i.test(value) ? value : ""
 });
 const run = (source, filename) => vm.runInContext(source, context, {filename, timeout: 20000});
 const excluded = new Set(["photo-catalog.js", "person-biographies.js", "layout-seed-v2.js"]);
 const scripts = [...html.matchAll(/<script\s+src="\.\/([^"?]+\.js)(?:\?[^"]*)?"/g)].map(match => match[1]);
 for (const script of scripts) {
  if (!excluded.has(script)) run(read(script), script);
 }
 const inner = html.slice(html.lastIndexOf("<script>") + 8, html.lastIndexOf("</script>"));
 function segment(start, end) {
  const a = inner.indexOf(start), b = inner.indexOf(end, a);
  assert(a >= 0 && b > a, "No se pudo reconstruir la carga publicada");
  return inner.slice(a, b);
 }
 run(segment("function sanitizePodcastNotes(value){", "function mergeStudy(v){"), "fusion");
 run(segment("var loadAudit=[]", "function safePhoto("), "carga");
 context.sourceTracker = context.window.IdeaLabSourceFilters.createTracker(
  context.window.IDEA_TELARANA_PUBLIC_SOURCES, context.window.IdeaLabBibliography
 );
 const modules = [];
 const audit = context.auditLoadStep;
 context.auditLoadStep = (label, callback, present, key, raw) => {
  audit(label, callback, present, key, raw);
  if (present && raw) modules.push({label, key, raw});
 };
 run("load()", "load()");
 const tracker = context.sourceTracker, {nodes, edges} = context.data;
 const entries = tracker.entries(nodes, edges);
 const aliases = run("Object.fromEntries(canonicalEpisodeIds)", "aliases");
 const filters = context.window.IdeaLabSourceFilters;
 return {nodes, edges, entries, aliases, modules, tracker, filters, window: context.window, context, run, html};
}
