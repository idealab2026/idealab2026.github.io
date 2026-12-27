// La copia editorial queda intacta. Solo se permite sustituir PNG registrados
// y la única entrada a Pages es una imagen normalizada, sin metadatos de origen.
import {checkBackground} from "./telarana-watermark.mjs";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {execFileSync} from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import vm from "node:vm";
import {inflateSync, crc32} from "node:zlib";

const source = path.resolve(fileURLToPath(new URL("../la-telarana/", import.meta.url)));
const folder = "ediciones-manuales";
const magic = Buffer.from("89504e470d0a1a0a","hex");
const maxFile = 24 * 1024 * 1024;
const hash = data => createHash("sha256").update(data).digest("hex");
const read = (root, file) => fs.readFileSync(path.join(root,file),"utf8");

function chunk(name, data) {
    const out = Buffer.alloc(data.length + 12);
    out.writeUInt32BE(data.length);
    out.write(name,4,4,"ascii");
    data.copy(out,8);
    out.writeUInt32BE(crc32(out.subarray(4,-4)),out.length-4);
    return out;
}

export function cleanImage(data) {
    assert(data.length <= maxFile && magic.equals(data.subarray(0,8)), "Se requiere un PNG de hasta 24 MiB");
    let header, width, height, stride, finished = false, closed = false, count = 0;
    const blocks = [];
    for (let i=8; i < data.length;) {
        const end = i + 12 + data.readUInt32BE(i);
        assert(++count <= 8192 && end <= data.length, "Estructura PNG inválida");
        const type = data.toString("latin1",i+4,i+8), value = data.subarray(i+8,end-4);
        assert(/^[a-zA-Z]{4}$/.test(type) && crc32(data.subarray(i+4,end-4)) === data.readUInt32BE(end-4), "PNG dañado");
        if (type === "IHDR") {
            assert(i === 8 && value.length === 13, "Cabecera repetida o inválida");
            header = value;
            width = value.readUInt32BE(); height = value.readUInt32BE(4);
            assert(Math.min(width,height) >= 1440 && Math.max(width,height) >= 2016 &&
                width*height <= 40000000 && Math.max(width,height) <= 24000, "Resolución fuera del intervalo editorial");
            assert(value[8] === 8 && [2,6].includes(value[9]) && !value[10] && !value[11] && !value[12],
                "Exportar en RGB o RGBA de 8 bits sin entrelazar");
            stride = (value[9] === 2 ? 3 : 4) * width + 1;
        } else {
            assert(header,"Falta cabecera");
            if (type === "IDAT") {
                assert(!closed,"Datos de imagen no consecutivos");
                blocks.push(value);
            } else if (type === "IEND") {
                assert(blocks.length && !value.length && end === data.length,"Final del PNG inválido");
                finished = true;
            } else {
                assert(/^[a-z]/.test(type) && !["acTL","fcTL","fdAT","tRNS"].includes(type),
                    "Exportar como PNG estático sin paleta ni transparencia indexada");
                if (blocks.length) closed = true;
            }
        }
        i = end;
    }
    assert(finished, "PNG incompleto");
    const compressed = Buffer.concat(blocks);
    const decoded = inflateSync(compressed,{maxOutputLength:stride*height,info:true});
    assert(decoded.buffer.length === stride*height && decoded.engine.bytesWritten === compressed.length, "Tamaño de imagen inconsistente");
    for (let i=0; i<decoded.buffer.length; i+=stride) assert(decoded.buffer[i] <= 4,"Filtro de imagen inválido");
    checkBackground(decoded.buffer, width, height, header[9] === 2 ? 3 : 4, "Edición manual");
    return Buffer.concat([magic,chunk("IHDR",header),chunk("tEXt",Buffer.from("Author\0@IdeaLabES")),
        chunk("IDAT",compressed),chunk("IEND",Buffer.alloc(0))]);
}

function registry(base) {
    const window = {};
    vm.runInNewContext(read(base,"source-infographics.js"),{window},{timeout:1000});
    return window.IDEA_TELARANA_SOURCE_INFOGRAPHICS;
}

function checkSource(code, urls) {
    assert(/^\d{2,3}$/.test(code) && code !== "108" && Object.hasOwn(urls,code), "La fuente no tiene infografía activa");
    const prefix = "/la-telarana/infografias/f"+code+"-";
    assert(urls[code].startsWith(prefix) && /^[a-z0-9-]+\.png$/.test(urls[code].slice(prefix.length)), "Ruta de origen no válida");
}

function readImage(file) {
    const stat = fs.lstatSync(file);
    assert(stat.isFile() && stat.size <= maxFile, "Solo archivos PNG regulares de hasta 24 MiB");
    return fs.readFileSync(file);
}

function manualFiles(base) {
    const dir = path.join(base,folder);
    if (!fs.existsSync(dir)) return [];
    assert(fs.lstatSync(dir).isDirectory());
    return fs.readdirSync(dir).map(name=>{
        assert(/^f\d{2,3}\.png$/.test(name),"En ediciones manuales solo se admite fNN.png");
        return name;
    });
}

export function protectManuals(ref) {
    if (!ref || /^0+$/.test(ref)) return;
    assert(/^(?:[0-9a-f]{40}|origin\/main)$/.test(ref));
    const prior = execFileSync("git",["ls-tree","--name-only",ref,"--","la-telarana/"+folder+"/"],
        {cwd:path.dirname(source),encoding:"utf8"}).trim().split("\n").filter(Boolean);
    const current = new Set(manualFiles(source));
    for (const file of prior) assert(current.has(path.basename(file)),"Se ha retirado una edición manual protegida");
}

// Los enlaces del listado y del análisis usan el mismo PNG y la misma versión.
// Se conserva la URL canónica incluso para quien la guardó antes del cambio.
export function packageInfographics(base, {originals=source, publish=false}={}) {
    const urls = registry(base);
    const manual = new Set(manualFiles(originals));
    for (const name of manual) checkSource(name.slice(1,-4), urls);
    let catalogue = read(base,"source-infographics.js");
    const view = "analisis-fuente/visual-data.js";
    let visuals = read(base,view);
    const result = {};
    if (publish) assert(path.resolve(base) !== path.resolve(originals), "No sobrescribir las ediciones originales");
    for (const [code,url] of Object.entries(urls)) {
        const name = "f"+code+".png", custom = manual.has(name);
        assert(/^\/la-telarana\/infografias\/f\d{2,3}-[a-z0-9-]+\.png$/.test(url));
        const target = path.join(base,"infografias",path.basename(url));
        const data = custom ? readImage(path.join(originals,folder,name)) : fs.readFileSync(target);
        if (custom) {
            assert(cleanImage(data).equals(data), "F"+code+" · Limpiar la edición manual antes de registrarla");
            if (publish) {
                for (const alias of fs.readdirSync(path.dirname(target))) {
                    if (alias !== "f94-obama-ia-confianza-democratica.png" && alias.startsWith("f"+code+"-") && alias.endsWith(".png")) {
                        fs.writeFileSync(path.join(path.dirname(target),alias),data);
                    }
                }
            }
        }
        const digest = hash(data), href = url+"?v="+digest.slice(0,16);
        result[code] = {href, digest, custom};
        catalogue = catalogue.replaceAll(url,href);
        visuals = visuals.replaceAll(url,href);
        if (publish) assert(hash(fs.readFileSync(target)) === digest, "La imagen de destino no coincide");
    }
    const window = {};
    vm.runInNewContext(catalogue,{window},{timeout:1000});
    vm.runInNewContext(visuals,{window},{timeout:1000});
    for (const [code,row] of Object.entries(window.IDEA_TELARANA_SOURCE_VISUALS)) {
        assert.equal(row.infographic, result[code]?.href, "La vista no coincide con la fuente F"+code);
    }
    for (const [code,row] of Object.entries(result)) assert.equal(window.IDEA_TELARANA_SOURCE_INFOGRAPHICS[code],row.href);
    if (publish) {
        fs.writeFileSync(path.join(base,"source-infographics.js"),catalogue);
        fs.writeFileSync(path.join(base,view),visuals);
        for (const [html, file, content] of [
            ["analisis-fuente/index.html","visual-data.js",visuals],
            ["ideas/index.html","source-infographics.js",catalogue]
        ]) {
            const src = read(base,html), stamp = file+"?v="+hash(content).slice(0,16);
            const updated = src.replace(/(?:visual-data|source-infographics)\.js\?v=[^"]+/, stamp);
            assert(updated.includes(stamp));
            fs.writeFileSync(path.join(base,html),updated);
        }
    }
    return result;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const [, , id, file, expected] = process.argv;
    assert(/^F\d{2,3}$/.test(id) && /^[a-f0-9]{64}$/.test(expected), "Uso: FNN archivo.png sha256");
    const code = id.slice(1);
    checkSource(code,registry(source));
    const raw = readImage(file);
    assert.equal(hash(raw),expected,"La huella de entrada ha cambiado");
    const png = cleanImage(raw);
    const dir = path.join(source,folder), dest = path.join(dir,"f"+code+".png");
    fs.mkdirSync(dir,{recursive:true});
    assert(fs.lstatSync(dir).isDirectory());
    const changed = !fs.existsSync(dest) || !readImage(dest).equals(png);
    if (changed) {
        const tmp = dest+"."+process.pid+".tmp";
        fs.writeFileSync(tmp,png,{flag:"wx"});
        fs.renameSync(tmp,dest);
    }
    console.log(JSON.stringify({id,changed,sha256:hash(png)}));
}
