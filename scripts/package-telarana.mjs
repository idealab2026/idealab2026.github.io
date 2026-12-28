// Publicar la misma lista blanca en el mismo orden, con integridad de extremo a extremo.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import {verifyDriveBindings} from "./telarana-drive-png.mjs";
import {packageInfographics} from "./telarana-manual-infographics.mjs";
import {buildSources} from "./build-telarana-sources.mjs";
import {loadTelaranaGraph} from "./load-telarana-graph.mjs";

// Esta función viaja dentro del HTML. Los navegadores aplican SRI antes de
// ejecutar cada bloque, incluso si un intermediario responde 200 sin contenido.
async function loadPackages(packages, document, delay) {
 for (const [file, integrity] of packages) {
  let loaded = false;
  for (let attempt = 0; attempt < 4; attempt++) {
   if (attempt) await delay(400 * 2 ** (attempt - 1));
   const script = document.createElement("script");
   script.integrity = integrity;
   script.src = file + (attempt ? "?retry=" + Date.now() : "");
   const result = await new Promise(resolve => {
    script.onerror = () => resolve(false);
    script.onload = () => resolve(true);
    document.head.append(script);
   });
   if (result) {
    // Un error durante la ejecución puede dejar efectos parciales. No repetirlos.
    if (script.dataset.complete !== "yes") throw Error("Error de ejecución en " + file);
    loaded = true;
    break;
   }
   script.remove();
  }
  if (!loaded) throw Error("No se pudo verificar " + file);
 }
}

const dest = process.argv[2];
assert(dest === "--check" || dest === "dist", "Usar --check o dist");
const root = dest === "--check" ? "." : dest;
const base = path.join(root, "la-telarana");
const read = file => fs.readFileSync(path.join(base, file), "utf8");
const packaged = packageInfographics(base,{publish:dest === "dist"});
const graph = loadTelaranaGraph(root);
const {html, nodes, edges, context} = graph;
verifyDriveBindings(context.window, {packaged});
const directory = buildSources(base,graph,dest==="dist"?base:null);
if (dest==="dist") fs.writeFileSync(path.join(base,"fuentes/index.html"),directory);
assert(context.loadAudit.every(row=>row.available), "Faltan módulos en el inventario");
const tags = [...html.matchAll(/<script src="\.\/([\w.-]+\.js)(?:\?[^"]*)?"><\/script>/g)];
assert(tags.length > 90 && tags.length === (html.match(/<script\b[^>]*\bsrc=/gi)||[]).length);
const block = tags.map(m=>m[0]).join("\n");
assert(html.includes(block + "\n<script>\n(function(){"), "Se alteró el orden de arranque");
const packages = [];
const runtime = vm.createContext({window:{}, URL, document:{currentScript:{dataset:{}}}});
let part = "";
function finish() {
 const source = part + '\ndocument.currentScript.dataset.complete="yes";\n';
 const hash = createHash("sha384").update(source).digest();
 const name = "entidades-" + hash.toString("hex").slice(0,20) + ".js";
 packages.push(["./"+name,"sha384-"+hash.toString("base64")]);
 runtime.document.currentScript.dataset = {};
 vm.runInContext(source,runtime,{filename:name,timeout:15000});
 assert.equal(runtime.document.currentScript.dataset.complete,"yes");
 if (dest==="dist") fs.writeFileSync(path.join(base,name),source);
 part = "";
}
for(const [,file] of tags) {
 const text = read(file);
 assert(text.trim(), "Módulo vacío " + file);
 if(part && Buffer.byteLength(part)+Buffer.byteLength(text)>3500000) finish();
 part += "\n;\n" + text + "\n";
}
finish();
for(const [key,value] of Object.entries(context.window)) {
 if(!key.startsWith("IDEA_TELARANA_") && key!=="IdeaLabBibliography") continue;
 assert.equal(JSON.stringify(runtime.window[key]), JSON.stringify(value), "Datos alterados al empaquetar " + key);
}
const start = '<script>\n'+loadPackages.toString()+'\nloadPackages('+JSON.stringify(packages)+
 ',document,ms=>new Promise(resolve=>setTimeout(resolve,ms))).then(function(){';
const end = '\n}).catch(function(error){ console.error(error); const status=document.getElementById("load-status"); status.hidden=false; status.dataset.state="error"; });\n</script></body></html>';
let page = html.replace(block + "\n<script>", ()=>start)
 .replace('</script></body></html>', ()=>end)
 .replace('id="load-status"', 'id="load-status" data-nodes="'+nodes.length+'" data-edges="'+edges.length+'"');
for (const name of ["icon.svg","logo-idea-lab-dark.svg"]) {
 const svg = read(name);
 assert(svg.includes("<svg") && !/<script\b/i.test(svg));
 page = page.replaceAll('src="./'+name+'"','src="data:image/svg+xml;base64,'+Buffer.from(svg).toString("base64")+'"');
}
assert(!page.includes('<script src=') && page.includes(start) && page.includes(end));
new vm.Script(page.slice(page.indexOf(start)+8,page.lastIndexOf("</script>")));

// Simular error de red, respuesta vacía, fallo de ejecución y éxito en orden.
async function exercise(failure) {
 const loaded = [], calls = [];
 const fake = {createElement:()=>({dataset:{},remove(){}}),head:{append(s){
  const [file,hash] = packages[loaded.length];
  assert.equal(s.src.split("?")[0],file);
  assert.equal(s.integrity,hash);
  calls.push(s.src);
  if(failure==="permanent" || (failure==="once" && calls.length===1)) return s.onerror();
  if(failure!=="runtime") s.dataset.complete="yes";
  loaded.push(file);
  s.onload();
 }}};
 const promise = loadPackages(packages,fake,async()=>{});
 if (failure==="permanent" || failure==="runtime") {
  await assert.rejects(promise,/No se pudo verificar|Error de ejecución/);
  assert.equal(calls.length,failure==="permanent"?4:1);
 } else {
  await promise;
  assert.deepEqual(loaded,packages.map(x=>x[0]));
  if(failure==="once") assert(calls[1].includes("?retry="));
 }
}
for(const test of ["none","once","permanent","runtime"]) await exercise(test);
if (dest==="dist") fs.writeFileSync(path.join(base,"index.html"),page);
console.log(tags.length,"scripts validados en",packages.length,"bloques con SHA-384.",nodes.length,"entidades,",edges.length,"enlaces.");
