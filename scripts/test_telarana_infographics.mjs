import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {createHash} from "node:crypto";
import {inflateSync} from "node:zlib";
import {execFileSync} from "node:child_process";

const root = new URL("../", import.meta.url);
const read = file => fs.readFileSync(new URL(file, root));
const window = {};
for (const file of ["la-telarana/source-infographics.js", "la-telarana/analisis-fuente/visual-data.js"]) {
    vm.runInNewContext(read(file).toString("utf8"), {window}, {filename: file, timeout: 1000});
}
const registry = window.IDEA_TELARANA_SOURCE_INFOGRAPHICS;
const posters = JSON.parse(read("scripts/telarana_source_infographic_editorial.json"));
// En la revisión de cada fuente, comprobar también su redacción aunque conserve el diseño anterior.
const base = process.argv[2];
const previous = new Map();
if (base && !/^0+$/.test(base)) {
    assert(/^(?:[0-9a-f]{40}|origin\/main)$/.test(base), "Referencia editorial no válida");
    const raw = execFileSync("git", ["show", base + ":scripts/telarana_source_infographic_editorial.json"], {cwd: root});
    for (const poster of JSON.parse(raw)) previous.set(poster.code, poster);
}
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

function verifyOutline(poster) {
    const {code, outline} = poster;
    assert(Array.isArray(outline) && outline.length > 0, `F${code}: falta el resumen por bloques`);
    const {captions, source} = JSON.parse(read(`la-telarana/analisis-fuente/f${code}-transcript.json`));
    assert.equal(source, "F"+code);
    const seconds = stamp => {
        assert.match(stamp, /^(?:\d+:)?[0-5]?\d:[0-5]\d$/, `F${code}: minutaje inválido`);
        return stamp.split(":").reduce((n, part) => n*60 + Number(part), 0);
    };
    const marks = new Set(captions.map(c => seconds(c.time)));
    const titles = new Set();
    let next = seconds(captions[0].time);
    const copy = [poster.title, poster.thesis];
    for (const {heading, icon, blocks} of outline) {
        assert(hasText(heading) && hasText(icon) && Array.isArray(blocks) && blocks.length,
            `F${code}: apartado sin título, símbolo o bloques`);
        copy.push(heading);
        for (const block of blocks) {
            assert([block.start, block.end, block.title, block.body, block.icon].every(hasText),
                `F${code}: faltan tiempos o contenido en ${heading}`);
            assert(!titles.has(block.title), `F${code}: bloque repetido ${block.title}`);
            titles.add(block.title);
            assert.equal(seconds(block.start), next, `F${code}: salto o solapamiento en ${block.title}`);
            const end = seconds(block.end);
            assert(end > next && marks.has(end), `F${code}: fin sin pasaje en ${block.title}`);
            next = end;
            copy.push(block.title, block.body);
        }
    }
    assert.equal(next, seconds(captions.at(-1).time), `F${code}: falta el final de la transcripción`);
    return copy;
}

const hasText = value => typeof value === "string" && value.trim().length > 0;
function verifySummary(copy, code) {
    const presentation = /\b(?:(?:la entrevista|el episodio|el p[oó]dcast|la conversaci[oó]n|el libro|el documental)\s+(?:trata|habla|aborda|explora|repasa|recorre|re[uú]ne|presenta|evoca|gira|permite|ofrece|analiza)|(?:en la entrevista|en el episodio|en el p[oó]dcast)\s+se\s+(?:habla|trata|aborda|repasa)|claves (?:de la entrevista|para (?:leer|seguir))|qu[eé] permiten comprobar los archivos|sirve para explorar)\b/iu;
    for (const line of copy) assert.doesNotMatch(line, presentation, `F${code}: contar el contenido directamente. Revisar «${line}»`);
}

for (const poster of posters) {
    const {code, file, tags, title, credit, accent, tint, thesis, section, keys, topics, reading, notes, footer} = poster;
    assert.equal(registry[code], "/la-telarana/infografias/" + file, `F${code}: el PNG del guion debe coincidir con el catálogo`);
    assert([tags, title, credit, thesis].every(hasText), `F${code}: falta la cabecera o la síntesis`);
    assert(tags.endsWith("F" + code), `F${code}: el rótulo identifica otra fuente`);
    assert([accent, tint].every(color => /^[0-9a-f]{6}$/i.test(color)), `F${code}: color editorial inválido`);
    const changed = previous.size && JSON.stringify(previous.get(code)) !== JSON.stringify(poster);
    if (poster.outline || code === "105" || (changed && Number(code) >= 98)) {
        verifySummary(verifyOutline(poster), code);
        continue;
    }
    assert([section, reading, footer].every(hasText), `F${code}: falta un bloque editorial`);
    const timeline = keys.some(tile => tile.period !== undefined);
    if (timeline) assert(keys.every(tile => hasText(tile.period)), `F${code}: falta una fecha en la cronología`);
    if (poster.quoteCredit !== undefined) {
        assert(hasText(poster.quoteCredit) && /^«.+»$/u.test(footer), `F${code}: comprobar cita y atribución`);
    }
    for (const [tiles, count, textRequired] of [[keys, 6, true], [topics, timeline ? 0 : 8, false], [notes, 2, true]]) {
        assert(Array.isArray(tiles) && tiles.length === count, `F${code}: número incorrecto de bloques`);
        assert(tiles.every(tile => hasText(tile.title) && hasText(tile.icon) && (!textRequired || hasText(tile.body))),
            `F${code}: bloque editorial vacío`);
        assert.equal(new Set(tiles.map(tile => tile.title.trim())).size, count, `F${code}: bloque editorial repetido`);
    }
    if (code === "04" || timeline || changed) {
        const copy = [title, thesis, section, reading, footer, ...[...keys,...topics,...notes].flatMap(t => [t.title, t.body])];
                verifySummary(copy, code);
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
