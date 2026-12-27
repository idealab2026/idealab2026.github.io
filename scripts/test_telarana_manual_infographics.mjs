import {checkA4,checkBackground} from "./telarana-watermark.mjs";
import {inflateSync} from "node:zlib";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {cleanImage,packageInfographics} from "./telarana-manual-infographics.mjs";

const root = fileURLToPath(new URL("../la-telarana/", import.meta.url));
const dir = fs.mkdtempSync(path.join(os.tmpdir(),"telarana-png-"));
try {
    const src = path.join(dir,"base");
    const dst = path.join(dir,"web");
    for (const folder of ["ediciones-manuales","infografias","analisis-fuente","ideas"]) {
        fs.mkdirSync(path.join(src,folder),{recursive:true});
    }
    const original = JSON.parse(fs.readFileSync(new URL("./telarana_source_infographic_editorial.json",import.meta.url)))
        .find(s=>s.code==="105").file;
    const raw = fs.readFileSync(path.join(root,"infografias",original));
    const safe = cleanImage(raw);
    assert.deepEqual(cleanImage(safe),safe);
    assert.throws(()=>checkA4(1440,2016,"Formato anterior"),/A4/);
    checkA4(2970,2100,"Apaisada");
    checkA4(2100,2970,"Vertical");
    // Una firma arriba y los metadatos correctos no cubren la parte inferior.
    const idat = safe.indexOf("IDAT"), width=safe.readUInt32BE(16), height=safe.readUInt32BE(20);
    const channels=safe[25]===2 ? 3 : 4;
    const image=inflateSync(safe.subarray(idat+4,idat+4+safe.readUInt32BE(idat-4)));
    image.fill(0, Math.floor(height*2/3)*(width*channels+1));
    assert.throws(()=>checkBackground(image,width,height,channels,"Recorte"),/trama.*sector [789]/);
    image.fill(0);
    assert.throws(()=>checkBackground(image,width,height,channels,"Sin marca"),/trama/);
    assert(!safe.includes(Buffer.from("iTXt")));
    assert.throws(()=>cleanImage(Buffer.from("<svg/>")));
    assert.throws(()=>cleanImage(Buffer.concat([raw,Buffer.from("extra")])));
    assert.throws(()=>cleanImage(raw.subarray(0,-1)));
    const broken = Buffer.from(raw);
    broken[100]^=1;
    assert.throws(()=>cleanImage(broken));

    const href = "/la-telarana/infografias/f105-resumen.png";
    fs.writeFileSync(path.join(src,"source-infographics.js"),
        "window.IDEA_TELARANA_SOURCE_INFOGRAPHICS="+JSON.stringify({"105":href,"108":href.replace("105","108")}));
    fs.writeFileSync(path.join(src,"analisis-fuente/visual-data.js"),
        "window.IDEA_TELARANA_SOURCE_VISUALS="+JSON.stringify({"105":{infographic:href}}));
    fs.writeFileSync(path.join(src,"analisis-fuente/index.html"),'<script src="./visual-data.js?v=prueba"></script>');
    fs.writeFileSync(path.join(src,"ideas/index.html"),'<script src="../source-infographics.js?v=prueba"></script>');
    fs.writeFileSync(path.join(src,"infografias/f105-resumen.png"),raw);
    fs.writeFileSync(path.join(src,"infografias/f108-resumen.png"),raw);
    const apply = () => {
        for (const name of ["infografias","analisis-fuente","source-infographics.js","ideas"]) {
            fs.cpSync(path.join(src,name),path.join(dst,name),{recursive:true});
        }
        return packageInfographics(dst,{originals:src,publish:true})["105"];
    };
    fs.mkdirSync(dst);
    assert.equal(apply().custom,false);
    assert.throws(()=>packageInfographics(src,{originals:src,publish:true}));
    for (const name of ["f999.png","f108.png","f105.jpg"]) {
        const bad = path.join(src,"ediciones-manuales",name);
        fs.writeFileSync(bad,safe);
        assert.throws(apply);
        fs.unlinkSync(bad);
    }
    const manual = path.join(src,"ediciones-manuales/f105.png");
    fs.writeFileSync(manual,broken);
    assert.throws(apply);
    fs.writeFileSync(manual,safe);
    const active = apply();
    assert.equal(active.custom,true);
    assert.equal(active.href, href+"?v="+createHash("sha256").update(safe).digest("hex").slice(0,16));
    assert.deepEqual(fs.readFileSync(path.join(dst,"infografias/f105-resumen.png")),safe);
    assert.deepEqual(fs.readFileSync(path.join(src,"infografias/f105-resumen.png")),raw);
    assert(!fs.existsSync(path.join(dst,"ediciones-manuales")));
    for (const name of ["source-infographics.js","analisis-fuente/visual-data.js"]) {
        assert(fs.readFileSync(path.join(dst,name),"utf8").includes(active.href));
    }
    fs.writeFileSync(path.join(src,"infografias/f105-resumen.png"),Buffer.from("otra edición"));
    assert.deepEqual(apply(),active,"La regeneración automática ha desplazado la edición manual");
} finally {
    fs.rmSync(dir,{recursive:true,force:true});
}
console.log("OK: PNG, versiones y prioridad de las infografías manuales");
