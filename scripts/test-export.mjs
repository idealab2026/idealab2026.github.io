import assert from 'node:assert/strict';
import fs from 'node:fs';
import { exportCatalog } from './export-public-sources.mjs';

const path = process.argv[2];
assert(path, 'Indicar catálogo público reconciliado');
const source = fs.readFileSync(path, 'utf8');
const prefix = 'window.IDEA_TELARANA_PUBLIC_SOURCES = ';
const original = JSON.parse(source.slice(source.indexOf(prefix) + prefix.length).trim().replace(/;\s*$/, ''));
assert.deepEqual(JSON.parse(exportCatalog(source)), original, 'La exportación debe conservar todos los campos');
assert.equal(original.length, 82);
assert.throws(() => exportCatalog(source.replace('https://www.youtube.com/', 'https://drive.google.com/')), /no admitido/);
assert.throws(() => exportCatalog(source.replace('"order": 2,', '"order": 1,')), /Identificador/);
assert.throws(() => exportCatalog(source.replace('"order": 1,', '"campoInterno": "privado", "order": 1,')), /contrato/);
console.log('Catálogo público: paridad de 82 registros y rechazo de URL, identidad y campo no admitidos.');
