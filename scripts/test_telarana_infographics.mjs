import {verifyDriveBindings} from "./telarana-drive-png.mjs";
import {checkBackground} from "./telarana-watermark.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {createHash} from "node:crypto";
import {inflateSync} from "node:zlib";
import "./test_telarana_manual_infographics.mjs";
import "./test_telarana_drive_png.mjs";
import {cleanImage, protectManuals} from "./telarana-manual-infographics.mjs";
import {execFileSync} from "node:child_process";

const root = new URL("../", import.meta.url);
const read = file => fs.readFileSync(new URL(file, root));
const window = {};
for (const file of ["la-telarana/source-infographics.js", "la-telarana/analisis-fuente/visual-data.js"]) {
    vm.runInNewContext(read(file).toString("utf8"), {window}, {filename: file, timeout: 1000});
}
const registry = window.IDEA_TELARANA_SOURCE_INFOGRAPHICS;
const posters = JSON.parse(read("scripts/telarana_source_infographic_editorial.json"));
// La referencia de Git solo comprueba que al cambiar un guion también se exportó su PNG.
const single = process.argv[2] === "--archivo";
const base = single ? undefined : process.argv[2];
protectManuals(base);
const previous = new Map();
const revisedImages = new Set();
if (base && !/^0+$/.test(base)) {
    assert(/^(?:[0-9a-f]{40}|origin\/main)$/.test(base), "Referencia editorial no válida");
    const files = execFileSync("git", ["diff","--name-only",base,"--","la-telarana/infografias/"], {cwd:root,encoding:"utf8"});
    for (const file of files.split("\n")) if (file) revisedImages.add("/"+file);
    const raw = execFileSync("git", ["show", base + ":scripts/telarana_source_infographic_editorial.json"], {cwd: root});
    for (const poster of JSON.parse(raw)) previous.set(poster.code, poster);
}
const referenceHash = "8437715fef12ef89cee4306da4543fab45e09d03240b4a5f54c0ad5b8af7a632";
const posterCodes = posters.map(poster => poster.code);
const formatCodes = Object.keys(registry);
assert.deepEqual(posterCodes.sort(), formatCodes.sort(), "Cada infografía de la serie debe tener un guion editable único");

const reference = read("la-telarana/infografias/f94-obama-ia-confianza-democratica.png");
assert.equal(createHash("sha256").update(reference).digest("hex"), referenceHash, "Preservar la F94 original");
const signature = "@IdeaLabES";
assert(read("index.html").toString().includes(`name="twitter:site" content="${signature}"`));

function validatePng(data, code, poster) {
    const label = `F${code}`;
    assert.equal(data.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", `${label}: firma PNG inválida`);
    assert.equal(data.readUInt32BE(8), 13, `${label}: cabecera PNG inválida`);
    assert.equal(data.toString("ascii", 12, 16), "IHDR", `${label}: falta IHDR`);
    const width = data.readUInt32BE(16);
    const height = data.readUInt32BE(20);
    const channels = new Map([[2, 3], [6, 4]]).get(data[25]);
    assert(data[24] === 8 && channels && data[28] === 0, `${label}: exporta PNG RGB o RGBA de 8 bits sin entrelazado`);
    const orientation = poster.orientation ?? "vertical";
    assert(["vertical","horizontal"].includes(orientation), label + " · orientación desconocida");
    assert(orientation === "horizontal" ? width > height : height > width, label + " · orientación incorrecta");

    let signed = false;
    const compressed = [];
    let offset = 33;
    while (offset + 12 <= data.length) {
        const length = data.readUInt32BE(offset);
        const kind = data.toString("ascii", offset + 4, offset + 8);
        const end = offset + length + 12;
        assert(end <= data.length, `${label}: PNG truncado`);
        if (kind === "iTXt" || kind === "tEXt") {
            const info = data.toString("utf8", offset + 8, end - 4);
            signed ||= info === "Author\0" + signature ||
                (info.includes("<dc:creator>") && info.includes(`<rdf:li>${signature}</rdf:li>`));
        }
        if (kind === "IDAT") compressed.push(data.subarray(offset + 8, end - 4));
        if (kind === "IEND") {
            assert(length === 0 && end === data.length && compressed.length, `${label}: cierre del PNG inválido`);
            const expected = (width * channels + 1) * height;
            const pixels = inflateSync(Buffer.concat(compressed), {maxOutputLength: expected});
            assert.equal(pixels.length, expected, `${label}: faltan píxeles en el PNG`);
            checkBackground(pixels,width,height,channels,label);
            assert(signed, `${label}: falta la firma del generador con marca de agua ${signature}`);
            return;
        }
        offset = end;
    }
    assert.fail(`${label}: falta el cierre del PNG`);
}

// Las referencias de la transcripción son tiempos reales. Si el original es
// privado, solo se consignan los límites de los pasajes, nunca su texto.
function locators(poster) {
    const {code, locatorLabel, locators} = poster;
    const url = new URL(`la-telarana/analisis-fuente/f${code}-transcript.json`, root);
    const seconds = stamp => {
        assert.match(stamp, /^(?:\d+:)?[0-5]?\d:[0-5]\d$/, `F${code}: minutaje inválido`);
        return stamp.split(":").reduce((n, part) => n*60 + Number(part), 0);
    };
    if (fs.existsSync(url)) {
        const {captions, source} = JSON.parse(fs.readFileSync(url));
        assert.equal(source, "F"+code);
        if (window.IDEA_TELARANA_SOURCE_VISUALS[code].brief) {
            assert.equal(code,"49");
            assert.equal(locatorLabel,"Apartados de la síntesis documental");
            assert.equal(locators,undefined);
            const names=captions.map((line,i)=>{
                assert.equal(line.time,"§ "+(i+1));
                return line.time;
            });
            names.push("Fin § "+captions.length);
            return {marks:names.map((_,i)=>i),position:value=>names.indexOf(value)};
        }
        if (window.IDEA_TELARANA_SOURCE_VISUALS[code].untimed) {
            assert.equal(locatorLabel, "Líneas del texto sin minutaje");
            assert.equal(locators, undefined);
            const names = captions.map((line, i) => {
                assert.equal(line.time, "L. " + (i+1));
                return line.time;
            });
            names.push("Fin L. " + captions.length);
            return {marks: names.map((_, i) => i), position: value => names.indexOf(value)};
        }
        if (window.IDEA_TELARANA_SOURCE_VISUALS[code].publicDocument) {
            const pages = [...new Set(captions.map(c => c.time))];
            assert.equal(pages.length, captions.at(-1).page);
            assert(pages.every((name,i) => name === "Pág. "+(i+1)));
            assert.equal(locatorLabel, "Páginas del PDF");
            assert.deepEqual(locators, [...pages, "Fin p. "+pages.length]);
            return {marks: locators.map((_,i) => i), position: value => locators.indexOf(value)};
        }
        const marks = captions.map(c => seconds(c.time));
        if (code === "94") {
            // La lámina de F94 se publicó antes de la transcripción. Verificar también su índice original.
            assert.equal(locatorLabel, "Tiempos de la transcripción hasta la última marca registrada");
            assert.equal(locators.length, 51);
            const original = locators.map(seconds);
            assert.deepEqual(original, [...new Set(marks.filter(t => original.includes(t)))]);
            assert.equal(original[0], marks[0]);
            assert.equal(original.at(-1), marks.at(-1));
        } else {
            assert(!locators && !locatorLabel, `F${code}: usar el minutaje público de esta fuente`);
        }
        return {marks, position: seconds};
    }
    const catalog = JSON.parse(read("la-telarana/progreso-fuentes.json")).sourceCatalog;
    const review = catalog.entries.find(e => e.order === Number(code))?.canonicalDriveReview;
    assert(hasText(locatorLabel) && Array.isArray(locators) && locators.length >= 3 && locators.every(hasText),
        `F${code}: documentar los límites de los bloques del original`);
    if (review?.unit === "caption_segments") {
        return {marks: locators.map(seconds), position: seconds};
    }
    assert.equal(new Set(locators).size, locators.length, `F${code}: localizador duplicado`);
    return {marks: locators.map((_, i) => i), position: value => locators.indexOf(value)};
}


// El reloj prueba dónde está el pasaje. La revisión de contenido comprueba
// qué se sostiene y qué razonamiento, hecho o ejemplo lo explica.
function verifyArgument(block, context) {
    const {code, valid, position, start, end, last} = context;
    const label = `F${code} · ${block.title}`;
    const {body, evidence} = block;
    assert.doesNotMatch(body, /^(?:el invitado|la invitada|el autor|la autora|el entrevistado|el ponente) (?:resta importancia a|hace un repaso de|aborda el tema de|habla de|reflexiona sobre|expone su visi[oó]n de)|^(?:este bloque|el bloque|este tramo|el pasaje) (?:aborda|describe|muestra|explica|recoge|re[uú]ne|trata)/iu,
        `${label}: escribir la postura o el hecho concreto y su fundamento`);
    const clauses = body.split(/(?:[.!?;:]\s+|\s+(?:porque|por eso|de modo que|por ejemplo|para que|así que|lo que permiti[oó])\s+)/iu);
    assert(clauses.filter(str => (str.match(/[\p{L}\p{N}]+/gu) || []).length >= 3).length >= 2,
        `${label}: desarrollar la idea con una razón, ejemplo o consecuencia del pasaje`);
    assert(hasText(evidence?.idea) && hasText(evidence?.support),
        `${label}: documentar en evidence.idea y evidence.support las dos referencias del bloque`);
    for (const role of ["idea", "support"]) {
        const point = position(evidence[role]);
        assert(valid.has(point) && point >= start && (point < end || (end === last && point === last)),
            `${label}: evidence.${role} debe existir dentro de este bloque`);
    }
}

function verifyOutline(poster) {
    const {code, outline} = poster;
    assert(Array.isArray(outline) && outline.length > 0, `F${code}: falta el resumen por bloques`);
    for (const key of ["section", "reading", "keys", "topics", "notes", "footer", "quoteCredit"]) {
        assert(!(key in poster), `F${code}: integrar ${key} en los bloques con su referencia`);
    }
    const {marks, position} = locators(poster);
    const valid = new Set(marks);
    const titles = new Set(), bodies = new Set();
    let next = marks[0];
    const copy = [poster.title, poster.thesis];
    for (const {heading, icon, blocks} of outline) {
        assert(hasText(heading) && hasText(icon) && Array.isArray(blocks) && blocks.length,
            `F${code}: apartado sin título, símbolo o bloques`);
        copy.push(heading);
        for (const block of blocks) {
            assert([block.start, block.end, block.title, block.body, block.icon].every(hasText),
                `F${code}: faltan límites o contenido en ${heading}`);
            const title = block.title.trim().toLocaleLowerCase("es");
            assert(!titles.has(title), `F${code}: bloque repetido ${block.title}`);
            titles.add(title);
            assert.equal(position(block.start), next, `F${code}: salto o solapamiento en ${block.title}`);
            const end = position(block.end);
            assert(end > next && valid.has(end), `F${code}: fin sin pasaje en ${block.title}`);
            const body = block.body.normalize("NFC").toLocaleLowerCase("es").replace(/\s+/gu, " ").trim();
            assert(!bodies.has(body), `F${code}: texto repetido en ${block.title}`);
            bodies.add(body);
            verifyArgument(block, {code, valid, position, start: next, end, last: marks.at(-1)});
            next = end;
            copy.push(block.title, block.body);
        }
    }
    assert(titles.size >= 2, `F${code}: desglosar los temas en bloques`);
    assert.equal(next, marks.at(-1), `F${code}: falta el final de la fuente`);
    if (code === "105") {
        const text = [...bodies];
        const together = (...terms) => text.some(body => terms.every(re => re.test(body)));
        assert(together(/galileo/, /teolog|biblia/, /reforma|ilustraci[oó]n/), "F105: recuperar la interpretación del conflicto con Galileo");
        assert(together(/kepler/, /jesuitas/, /literal|letra/), "F105: explicar el contraste con Kepler");
        assert(together(/reyes/, /cr[oó]nicas/, /edad/, /doctrina/), "F105: recuperar el ejemplo bíblico y su consecuencia");
        assert(together(/perdon|perdón/, /distancia|alejar|proteger/), "F105: distinguir perdón y exposición al daño");
    }
    return copy;
}

const hasText = value => typeof value === "string" && value.trim().length > 0;
function verifySummary(copy, code) {
    const presentation = /\b(?:(?:la entrevista|el episodio|el p[oó]dcast|la conversaci[oó]n|el libro|el documental)\s+(?:trata|habla|aborda|explora|repasa|recorre|re[uú]ne|presenta|evoca|gira|permite|ofrece|analiza)|(?:en la entrevista|en el episodio|en el p[oó]dcast)\s+se\s+(?:habla|trata|aborda|repasa)|claves (?:de la entrevista|para (?:leer|seguir))|qu[eé] permiten comprobar los archivos|sirve para explorar)\b/iu;
    for (const line of copy) assert.doesNotMatch(line, presentation, `F${code}: contar el contenido directamente. Revisar «${line}»`);
}

for (const poster of posters) {
    const {code, file, tags, title, credit, accent, tint, thesis} = poster;
    assert.equal(registry[code], "/la-telarana/infografias/" + file, `F${code}: el PNG del guion debe coincidir con el catálogo`);
    assert([tags, title, credit, thesis].every(hasText), `F${code}: falta la cabecera o la síntesis`);
    assert(tags.endsWith("F" + code), `F${code}: el rótulo identifica otra fuente`);
    assert([accent, tint].every(color => /^[0-9a-f]{6}$/i.test(color)), `F${code}: color editorial inválido`);
    const changed = previous.size && JSON.stringify(previous.get(code)) !== JSON.stringify(poster);
    if (changed && previous.get(code)?.file === file) {
        assert(revisedImages.has(registry[code]), `F${code}: falta regenerar la imagen tras cambiar el guion`);
    }
    verifySummary(verifyOutline(poster), code);
}

// --archivo permite comprobar la imagen antes de compartirla por primera vez.
if (!single) verifyDriveBindings(window);
const hashes = new Set();
for (const [code, href] of Object.entries(registry)) {
    assert(/^\d{2,3}$/.test(code) && String(Number(code)).padStart(2, "0") === code && Number(code) > 0);
    const prefix = `/la-telarana/infografias/f${code}-`;
    assert(href.startsWith(prefix) && /^[a-z0-9-]+\.png$/.test(href.slice(prefix.length)),
        `F${code}: la ruta debe ser un PNG público con el mismo código`);
    const png = read(href.slice(1));
    const poster = posters.find(p => p.code === code);
    validatePng(png, code, poster);
    const hash = createHash("sha256").update(png).digest("hex");
    assert(!hashes.has(hash), `F${code}: la imagen se reutiliza en otra fuente`);
    hashes.add(hash);
}
for (const [code, source] of Object.entries(window.IDEA_TELARANA_SOURCE_VISUALS)) {
    assert.equal(source.infographic, registry[code], `F${code}: la vista y el catálogo enlazan distintas infografías`);
}
console.log(`OK: guiones, referencias y PNG de ${hashes.size} infografías editoriales`);

// Drive permite reemplazar el contenido sin pasar por el despliegue del sitio.
// Cotejar el PNG antes de subirlo y sin modificar el original.
if (single) {
    const [, , , id, path] = process.argv;
    assert(/^F[0-9]{2,3}$/.test(id) && path && process.argv.length === 5, "Uso: --archivo F01 imagen.png");
    const code = id.slice(1);
    assert(registry[code], "Fuente sin infografía registrada");
    const stat = fs.statSync(path);
    assert(stat.isFile() && stat.size <= 24*1024*1024, "Se requiere un PNG de hasta 24 MiB");
    const png = fs.readFileSync(path);
    const clean = cleanImage(png);
    const backup = read(registry[code].slice(1));
    if (!png.equals(backup)) {
        assert(clean.equals(png), "Exportar la edición manual sin metadatos personales y con la firma institucional");
        for (const [other, href] of Object.entries(registry)) {
            if (other !== code) assert(!png.equals(read(href.slice(1))), "El PNG pertenece a otra fuente");
        }
    }
    console.log(id, png.equals(backup) ? "Respaldo idéntico" : "Edición manual · revisar contenido y fuente", createHash("sha256").update(png).digest("hex"));
}
