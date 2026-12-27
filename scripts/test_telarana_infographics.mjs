import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {createHash} from "node:crypto";
import {inflateSync} from "node:zlib";
import "./test_telarana_manual_infographics.mjs";
import {protectManuals} from "./telarana-manual-infographics.mjs";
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
const referenceCode = "94";
const referenceHash = "8437715fef12ef89cee4306da4543fab45e09d03240b4a5f54c0ad5b8af7a632";
const posterCodes = posters.map(poster => poster.code);
const formatCodes = Object.keys(registry).filter(code => code !== referenceCode);
assert.deepEqual(posterCodes.sort(), formatCodes.sort(), "Cada infografía de la serie debe tener un guion editable único");

// Solo los guiones y PNG históricos intactos pueden conservar el formato anterior.
// Retirar la huella al revisar la pieza. No añadir nuevas excepciones.
const archived = {
    "01": "726d7ebd23d1b00efa4241fb90ce79bbcf41f51ffd1fedf7a52322ee1a5083e1",
    "02": "dbdbbd46fbec98f942f6b41ab76116ff058e28aa67eef7b4a92b65a594d2fc62",
    "03": "6722792db39af755b655b9c193f2dc155574096436e1385be42f7d3205a8c746",
    "04": "d8b30759e581b70b3fb7bf8b4638d2c60a3dbc0b17907092232a502b29813e33",
    "05": "e3aa88e9f58ee3a7fe69e23ceac90baa9dca7198a67386c8cc730972e5b83eff",
    "06": "1cfc00d3f1fd9a407dca0a43904c3ef48641ae95ab58b45e6b9c16f19c72198a",
    "07": "fe931f83fccb479c67b3df40442670349a78f7dc92e993a3e761d3cbb71a661c",
    "08": "c8ca225ec70085adcf3e745024dfa2034d81afefec5bdd323af17ff9be5788c7",
    "09": "daa0daf07d3d0c1dc0f57a4a86598ac676a06a73d0fe1644aeac7f812f1d07a5",
    "10": "8ca0d800d886d3cd7d34b543f640b802fdb0d0b44846c6535e74f7fefb529c5e",
    "95": "ec5f789b28b2808efe44882aea70e785a373c725280d3883eacb0e261fa087f0",
    "96": "933a6f981436a81b107ab3ec6d993b62d5adffb28a4787e3c6065e8a795c1801",
    "97": "fd7bc56e34e23f80ac61aa56ca50215e13921c58c34a340d69532f8e5e6a88a2",
};
const signature = "@IdeaLabES";
assert(read("index.html").toString().includes(`name="twitter:site" content="${signature}"`));

function validatePng(data, code, poster, original) {
    const label = `F${code}`;
    assert.equal(data.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", `${label}: firma PNG inválida`);
    assert.equal(data.readUInt32BE(8), 13, `${label}: cabecera PNG inválida`);
    assert.equal(data.toString("ascii", 12, 16), "IHDR", `${label}: falta IHDR`);
    const width = data.readUInt32BE(16);
    const height = data.readUInt32BE(20);
    const channels = new Map([[2, 3], [6, 4]]).get(data[25]);
    assert(data[24] === 8 && channels && data[28] === 0, `${label}: exporta PNG RGB o RGBA de 8 bits sin entrelazado`);
    if (code !== referenceCode) {
        const orientation = poster.orientation ?? "vertical";
        // También se controla el cambio de composición que no modifica el guion.
        // Mantener las dimensiones de las antiguas hasta su próxima edición.
        if (code === "105" || revisedImages.has(registry[code]) || (previous.size && !previous.has(code))) {
            const short = Math.min(width, height), long = Math.max(width, height);
            assert(Math.abs(long - short * 297 / 210) <= 1,
                `${label}: se necesita proporción A4 (210 × 297) en cualquier orientación. Se recibió ${width} × ${height}`);
        }
        assert(["vertical", "horizontal"].includes(orientation), `${label}: orientación desconocida`);
        assert(Math.min(width, height) >= 1440 && Math.max(width, height) >= 2016 &&
            (orientation === "horizontal" ? width > height : height > width),
            `${label}: el PNG debe ser ${orientation} con lados de al menos 1440 y 2016 píxeles`);
    }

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
            assert(original || signed, `${label}: falta la firma del generador con marca de agua ${signature}`);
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
        if (window.IDEA_TELARANA_SOURCE_VISUALS[code].publicDocument) {
            const pages = [...new Set(captions.map(c => c.time))];
            assert.equal(pages.length, captions.at(-1).page);
            assert(pages.every((name,i) => name === "Pág. "+(i+1)));
            assert.equal(locatorLabel, "Páginas del PDF");
            assert.deepEqual(locators, [...pages, "Fin p. "+pages.length]);
            return {marks: locators.map((_,i) => i), position: value => locators.indexOf(value)};
        }
        assert(!locators && !locatorLabel, `F${code}: usar el minutaje público de esta fuente`);
        return {marks: captions.map(c => seconds(c.time)), position: seconds};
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
    const {code, valid, position, start, end, last, required} = context;
    const label = `F${code} · ${block.title}`;
    const {body, evidence} = block;
    assert.doesNotMatch(body, /^(?:el invitado|la invitada|el autor|la autora|el entrevistado|el ponente) (?:resta importancia a|hace un repaso de|aborda el tema de|habla de|reflexiona sobre|expone su visi[oó]n de)|^(?:este bloque|el bloque|este tramo|el pasaje) (?:aborda|describe|muestra|explica|recoge|re[uú]ne|trata)/iu,
        `${label}: escribir la postura o el hecho concreto y su fundamento`);
    if (!required && evidence === undefined) return;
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

function verifyOutline(poster, changed) {
    const {code, outline} = poster;
    assert(Array.isArray(outline) && outline.length > 0, `F${code}: falta el resumen por bloques`);
    for (const key of ["section", "reading", "keys", "topics", "notes", "footer", "quoteCredit"]) {
        assert(!(key in poster), `F${code}: integrar ${key} en los bloques con su referencia`);
    }
    const {marks, position} = locators(poster);
    const valid = new Set(marks);
    const titles = new Set(), bodies = new Set();
    const reviewed = code === "105" || changed || previous.get(code)?.outline?.some(g => g.blocks.some(b => b.evidence));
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
            verifyArgument(block, {code, valid, position, start: next, end, last: marks.at(-1), required: reviewed});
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
    const {code, file, tags, title, credit, accent, tint, thesis, section, keys, topics, reading, notes, footer} = poster;
    assert.equal(registry[code], "/la-telarana/infografias/" + file, `F${code}: el PNG del guion debe coincidir con el catálogo`);
    assert([tags, title, credit, thesis].every(hasText), `F${code}: falta la cabecera o la síntesis`);
    assert(tags.endsWith("F" + code), `F${code}: el rótulo identifica otra fuente`);
    assert([accent, tint].every(color => /^[0-9a-f]{6}$/i.test(color)), `F${code}: color editorial inválido`);
    const changed = previous.size && JSON.stringify(previous.get(code)) !== JSON.stringify(poster);
    if (changed && previous.get(code)?.file === file) {
        assert(revisedImages.has(registry[code]), `F${code}: falta regenerar la imagen tras cambiar el guion`);
    }
    if (poster.outline || !archived[code] || changed) {
        verifySummary(verifyOutline(poster, changed), code);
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
    const poster = posters.find(p => p.code === code);
    const original = code === referenceCode || (archived[code] &&
        createHash("sha256").update(JSON.stringify(poster)).update(png).digest("hex") === archived[code]);
    if (!original) assert(poster.outline, `F${code}: una imagen nueva o revisada requiere bloques localizados`);
    validatePng(png, code, poster, original);
    const hash = createHash("sha256").update(png).digest("hex");
    assert(!hashes.has(hash), `F${code}: la imagen se reutiliza en otra fuente`);
    hashes.add(hash);
    if (code === referenceCode) assert.equal(hash, referenceHash, "La F94 original es la referencia aprobada");
}
for (const [code, source] of Object.entries(window.IDEA_TELARANA_SOURCE_VISUALS)) {
    assert.equal(source.infographic, registry[code], `F${code}: la vista y el catálogo enlazan distintas infografías`);
}
console.log(`OK: guiones, referencias y PNG de ${hashes.size} infografías editoriales`);
