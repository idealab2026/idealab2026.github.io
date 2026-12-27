// La web no publica archivos de trabajo privados. Una vista solo del propietario
// se enlaza por autorización expresa; su permiso se verificó en Drive antes de publicar.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {createHash} from "node:crypto";
import vm from "node:vm";

const dir = "la-telarana";
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const scripts = [...html.matchAll(/<script\b[^>]*\bsrc=["'](\.\/[^"']+)["']/gi)]
  .map(match => match[1].split("?")[0]);
assert(scripts.length > 20, "No se ha encontrado la lista real de módulos");
const forbidden = /https?:\/\/(?:docs\.google\.com\/document\/d\/|drive\.google\.com\/(?:file\/d|drive\/folders)\/)/i;
const approvedPrivateView = "https://drive.google.com/file/d/1d4-iBn64IwZZFbLKKEFvo30D2oDgp1YG/view";
// Solo se admiten las copias PNG revisadas con acceso anónimo de lectura.
// La huella incluye el número de fuente para detectar también los intercambios.
const window = {};
vm.runInNewContext(fs.readFileSync(path.join(dir,"source-infographics.js"),"utf8"),{window},{timeout:1000});
const links = Object.entries(window.IDEA_TELARANA_PUBLIC_PNG).sort(([a],[b])=>a.localeCompare(b));
assert(links.length && new Set(links.map(([,href])=>href)).size===links.length);
assert.equal(createHash("sha256").update(JSON.stringify(links)).digest("hex"),
  "f672a22b7bf35bb5c654223dfca68f1ead251d85693139af8e51ddf0322185ef", "Revisar el acceso de lectura de los PNG públicos y su asignación a cada fuente");
for(const [code, href] of links){
  assert(window.IDEA_TELARANA_SOURCE_INFOGRAPHICS[code]);
  assert.match(href,/^https:\/\/drive\.google\.com\/file\/d\/[a-zA-Z0-9_-]+\/view(?:\?usp=drivesdk)?$/);
  assert.equal(window.ideaLabPublicInfographic(code), href);
}
for (const file of ["index.html", ...scripts]) {
  const content = fs.readFileSync(path.join(dir, file), "utf8");
  const analysisModule = path.basename(file) === "source-analysis-links.js";
  let scrubbed = analysisModule ? content.replace(approvedPrivateView, "APPROVED_OWNER_ONLY_VIEW") : content;
  if (path.basename(file)==="source-infographics.js") {
    for(const [,href] of links) scrubbed=scrubbed.replace(JSON.stringify(href),'"PUBLIC_PNG"');
  }
  assert(!forbidden.test(scrubbed), `Enlace a archivo privado en recurso público: ${file}`);
  if(analysisModule){
    assert.equal(content.split(approvedPrivateView).length-1,1,"Debe haber un solo enlace aprobado a F91");
    assert(content.includes("Texto no público por derechos de autor; acceso solo del propietario."));
  }
}
// El repositorio es público incluso para archivos excluidos de Pages.
const tracker = JSON.parse(fs.readFileSync(path.join(dir, "progreso-fuentes.json"), "utf8"));
assert(!forbidden.test(JSON.stringify(tracker)), "El seguimiento público contiene enlaces privados");
function checkPrivateIds(value) {
  if (!value || typeof value !== "object") return;
  for (const [key, item] of Object.entries(value)) {
    if (["untimedTranscriptDriveId", "auditDriveId"].includes(key)) {
      assert(item === null, `Identificador privado en seguimiento: ${key}`);
    }
    checkPrivateIds(item);
  }
}
checkPrivateIds(tracker);
console.log(`OK: ${scripts.length} módulos, ${links.length} PNG públicos verificados y un enlace privado autorizado`);
