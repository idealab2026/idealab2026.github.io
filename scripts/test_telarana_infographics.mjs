import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {createHash} from "node:crypto";
import {inflateSync} from "node:zlib";

const root = new URL("../", import.meta.url);
const read = file => fs.readFileSync(new URL(file, root));
const window = {};
for (const file of ["la-telarana/source-infographics.js", "la-telarana/analisis-fuente/visual-data.js"]) {
    vm.runInNewContext(read(file).toString("utf8"), {window}, {filename: file, timeout: 1000});
}
const registry = window.IDEA_TELARANA_SOURCE_INFOGRAPHICS;
const posters = JSON.parse(read("scripts/telarana_source_infographic_editorial.json"));
const referenceCode = "94";
const referenceHash = "8437715fef12ef89cee4306da4543fab45e09d03240b4a5f54c0ad5b8af7a632";
const posterCodes = posters.map(poster => poster.code);
const formatCodes = Object.keys(registry).filter(code => code !== referenceCode);
assert.deepEqual(posterCodes.sort(), formatCodes.sort(), "Cada infografía de la serie debe tener un guion editable único");

function validatePng(data, code) {
    const label = `F${code}`;
    assert.equal(data.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", `${label}: firma PNG inválida`);
    assert.equal(data.readUInt32BE(8), 13, `${label}: cabecera PNG inválida`);
    assert.equal(data.toString("ascii", 12, 16), "IHDR", `${label}: falta IHDR`);
    const width = data.readUInt32BE(16);
    const height = data.readUInt32BE(20);
    const channels = new Map([[2, 3], [6, 4]]).get(data[25]);
    assert(data[24] === 8 && channels && data[28] === 0, `${label}: exporta PNG RGB o RGBA de 8 bits sin entrelazado`);
    if (code !== referenceCode) {
        assert(width >= 1440 && height >= 2016 && height > width, `${label}: requiere un cartel vertical de al menos 1440 × 2016`);
    }

    const compressed = [];
    let offset = 33;
    while (offset + 12 <= data.length) {
        const length = data.readUInt32BE(offset);
        const kind = data.toString("ascii", offset + 4, offset + 8);
        const end = offset + length + 12;
        assert(end <= data.length, `${label}: PNG truncado`);
        if (kind === "IDAT") compressed.push(data.subarray(offset + 8, end - 4));
        if (kind === "IEND") {
            assert(length === 0 && end === data.length && compressed.length, `${label}: cierre del PNG inválido`);
            const expected = (width * channels + 1) * height;
            const pixels = inflateSync(Buffer.concat(compressed), {maxOutputLength: expected});
            assert.equal(pixels.length, expected, `${label}: faltan píxeles en el PNG`);
            return;
        }
        offset = end;
    }
    assert.fail(`${label}: falta el cierre del PNG`);
}

const hasText = value => typeof value === "string" && value.trim().length > 0;
for (const poster of posters) {
    const {code, file, tags, title, credit, accent, tint, thesis, section, keys, topics, reading, notes, footer} = poster;
    assert.equal(registry[code], "/la-telarana/infografias/" + file, `F${code}: el PNG del guion debe coincidir con el catálogo`);
    assert([tags, title, credit, thesis, section, reading, footer].every(hasText), `F${code}: falta un bloque editorial`);
    assert(tags.endsWith("F" + code), `F${code}: el rótulo identifica otra fuente`);
    assert([accent, tint].every(color => /^[0-9a-f]{6}$/i.test(color)), `F${code}: color editorial inválido`);
    for (const [tiles, count, textRequired] of [[keys, 6, true], [topics, 8, false], [notes, 2, true]]) {
        assert(Array.isArray(tiles) && tiles.length === count, `F${code}: número incorrecto de bloques`);
        assert(tiles.every(tile => hasText(tile.title) && hasText(tile.icon) && (!textRequired || hasText(tile.body))),
            `F${code}: bloque editorial vacío`);
        assert.equal(new Set(tiles.map(tile => tile.title.trim())).size, count, `F${code}: bloque editorial repetido`);
    }
}

assert.equal(registry[referenceCode], "/la-telarana/infografias/f94-obama-ia-confianza-democratica.png");
const hashes = new Set();
for (const [code, href] of Object.entries(registry)) {
    assert(/^\d{2,3}$/.test(code) && String(Number(code)).padStart(2, "0") === code && Number(code) > 0);
    const prefix = `/la-telarana/infografias/f${code}-`;
    assert(href.startsWith(prefix) && /^[a-z0-9-]+\.png$/.test(href.slice(prefix.length)),
        `F${code}: la ruta debe ser un PNG público con el mismo código`);
    const png = read(href.slice(1));
    validatePng(png, code);
    const hash = createHash("sha256").update(png).digest("hex");
    assert(!hashes.has(hash), `F${code}: la imagen se reutiliza en otra fuente`);
    hashes.add(hash);
    if (code === referenceCode) assert.equal(hash, referenceHash, "La F94 original es la referencia aprobada");
}
for (const [code, source] of Object.entries(window.IDEA_TELARANA_SOURCE_VISUALS)) {
    assert.equal(source.infographic, registry[code], `F${code}: la vista y el catálogo enlazan distintas infografías`);
}
console.log(`OK: guiones, referencias y PNG de ${hashes.size} infografías editoriales`);
