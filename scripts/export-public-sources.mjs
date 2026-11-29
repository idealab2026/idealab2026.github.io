/* Exporta exclusivamente el catálogo público ya reconciliado, sin leer el registro interno. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const PREFIX = 'window.IDEA_TELARANA_PUBLIC_SOURCES = ';
const FIELDS = ['order', 'title', 'duplicateOf', 'type', 'sourceUrl', 'percent', 'percentInherited', 'creator', 'participants', 'progressV2'];
const PROGRESS = ['version', 'targetEntities', 'targetStatements', 'targetReferences', 'textCoverage', 'textBasis', 'anchorRecovery', 'closed', 'audioVerified', 'recordedStatements', 'recordedChecks', 'originalUnavailable'];
const ALLOWED_HOSTS = new Set(['www.youtube.com', 'latramapsoe.es', 'www.whitehouse.gov']);
const exactKeys = (object, fields) => object && typeof object === 'object' && !Array.isArray(object) && Object.keys(object).length === fields.length && fields.every(k => Object.hasOwn(object, k));

export function exportCatalog(source) {
  const marker = source.indexOf(PREFIX);
  assert(marker >= 0 && source.indexOf(PREFIX, marker + PREFIX.length) === -1, 'Asignación pública ambigua');
  const expression = source.slice(marker + PREFIX.length).trim();
  assert(expression.endsWith(';'), 'Catálogo público incompleto');
  const rows = JSON.parse(expression.slice(0, -1));
  assert(Array.isArray(rows) && rows.length > 0, 'Catálogo vacío');
  const ids = new Set();
  for (const row of rows) {
    assert(exactKeys(row, FIELDS) && exactKeys(row.progressV2, PROGRESS), 'Cambio de contrato requiere revisión');
    assert(Number.isSafeInteger(row.order) && row.order > 0 && !ids.has(row.order), 'Identificador de fuente inválido');
    ids.add(row.order);
    assert(typeof row.title === 'string' && typeof row.type === 'string' && (row.creator === null || typeof row.creator === 'string'), 'Texto inválido');
    assert(Array.isArray(row.participants) && row.participants.every(p => typeof p === 'string'), 'Participantes inválidos');
    if (row.sourceUrl !== null) {
      const url = new URL(row.sourceUrl);
      assert(url.protocol === 'https:' && ALLOWED_HOSTS.has(url.hostname) && !url.username && !url.password, 'Enlace público no admitido');
    }
  }
  return JSON.stringify(rows, null, 2) + '\n';
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  assert(process.argv.length === 4, 'Uso: node export-public-sources.mjs entrada.js salida.json');
  fs.writeFileSync(process.argv[3], exportCatalog(fs.readFileSync(process.argv[2], 'utf8')));
}
