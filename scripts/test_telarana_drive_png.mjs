import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {verifyDriveBindings} from "./telarana-drive-png.mjs";

function fixture() {
    const local = {}, links = {}, approvals = {}, entries = [], packaged = {};
    for (const code of ["01", "02"]) {
        const videoId = "video-" + code;
        local[code] = "/la-telarana/infografias/f" + code + "-resumen.png";
        links[code] = "https://drive.google.com/file/d/ejemplo-" + code + "/view?usp=drivesdk";
        entries.push({order:Number(code), videoId});
        const digest = code.repeat(32);
        packaged[code] = {digest};
        const payload = JSON.stringify(["drive-png-v1", code, videoId, links[code], digest]);
        approvals[code] = createHash("sha256").update(payload).digest("hex");
    }
    const view = {IDEA_TELARANA_SOURCE_INFOGRAPHICS:local, IDEA_TELARANA_PUBLIC_PNG:links,
        ideaLabPublicInfographic:code=>links[code]};
    return {view, local, links, approvals, entries, packaged};
}
const check = f => verifyDriveBindings(f.view, f);
assert.equal(check(fixture()).length, 2);
for (const [change, message] of [
    [f=>delete f.links["01"], /F01 · Falta el PNG público/],
    [f=>delete f.local["01"], /sin infografía/],
    [f=>delete f.approvals["01"], /Falta verificar/],
    [f=>f.links["02"]=f.links["01"].split("?")[0], /ya pertenece/],
    [f=>f.links["02"]="https://drive.google.com/drive/folders/ejemplo", /enlace directo/],
    [f=>f.links["01"]+="&otro=archivo", /enlace directo/],
    [f=>[f.links["01"],f.links["02"]]=[f.links["02"],f.links["01"]], /Volver a cotejar/],
    [f=>f.packaged["02"].digest="a".repeat(64), /Volver a cotejar/],
    [f=>f.entries[0].videoId="otro", /Volver a cotejar/],
    [f=>f.view.ideaLabPublicInfographic=code=>f.local[code], /enlace publicado/]
]) {
    const f = fixture();
    change(f);
    assert.throws(()=>check(f), message);
}
console.log("OK: por cada infografía una copia de Drive verificada y exclusiva de su fuente");
