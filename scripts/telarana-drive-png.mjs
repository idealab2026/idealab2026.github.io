import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import fs from "node:fs";
import {fileURLToPath} from "node:url";
import {packageInfographics} from "./telarana-manual-infographics.mjs";

const read = file => fs.readFileSync(new URL(file, import.meta.url));

// La huella se registra tras verificar el expediente en Drive. Solo identifica
// la edición editorial comprobada. El titular puede versionar el PNG en Drive.
export function verifyDriveBindings(view, {
    packaged = packageInfographics(fileURLToPath(new URL("../la-telarana/", import.meta.url))),
    approvals = JSON.parse(read("./telarana-drive-png.json")),
    entries = JSON.parse(read("../la-telarana/progreso-fuentes.json")).sourceCatalog.entries
} = {}) {
    const local = view.IDEA_TELARANA_SOURCE_INFOGRAPHICS;
    const links = view.IDEA_TELARANA_PUBLIC_PNG;
    assert(local && Object.keys(local).length && links, "Falta el registro de infografías de Drive");
    const seen = new Set();
    for (const code of new Set([...Object.keys(local), ...Object.keys(links), ...Object.keys(approvals)])) {
        const label = "F" + code;
        assert(/^(?:0[1-9]|[1-9]\d{1,2})$/.test(code), "Código de fuente inválido");
        assert(Object.hasOwn(local, code), label + " · Enlace o verificación sin infografía");
        assert(Object.hasOwn(links, code), label + " · Falta el PNG público de Drive");
        assert(Object.hasOwn(approvals, code), label + " · Falta verificar el expediente de Drive");
        const href = links[code];
        const id = /^https:\/\/drive\.google\.com\/file\/d\/([\w-]+)\/view(?:\?usp=drivesdk)?$/.exec(href)?.[1];
        assert(id, label + " · Se requiere el enlace directo al archivo de Drive");
        assert(!seen.has(id), label + " · El archivo de Drive ya pertenece a otra fuente");
        seen.add(id);
        assert(view.ideaLabPublicInfographic(code) === href, label + " · El enlace publicado no coincide");

        const sources = entries.filter(row => row.order === Number(code));
        const identity = sources[0]?.videoId || sources[0]?.title;
        assert(sources.length === 1 && identity, label + " · Fuente ausente o ambigua");
        const path = local[code];
        assert(path.startsWith("/la-telarana/infografias/f" + code + "-") &&
            /^\/la-telarana\/infografias\/f\d+-[a-z0-9-]+\.png(?:\?v=[a-f0-9]{16})?$/.test(path),
            label + " · Respaldo inválido");
        const sha = packaged[code]?.digest;
        assert(/^[a-f0-9]{64}$/.test(sha), label + " · Falta el PNG en el paquete");
        const payload = JSON.stringify(["drive-png-v1", code, identity, href, sha]);
        assert(createHash("sha256").update(payload).digest("hex") === approvals[code],
            label + " · Cambió la fuente, el enlace o el PNG. Volver a cotejar la copia en Drive");
    }
    return Object.entries(links);
}
