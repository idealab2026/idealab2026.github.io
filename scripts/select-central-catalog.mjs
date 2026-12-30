/* Selección durante la construcción: central solo si coincide con el productor. */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { exportCatalog } from './export-public-sources.mjs';

const BASE = 'https://idealab2026.github.io/idealab-data/v1/telarana/sources/';
const hash = bytes => createHash('sha256').update(bytes).digest('hex');

export async function choose(localSource, fetchResource) {
  // La versión 1073 añadió un suplemento vacío al catálogo. Aceptar únicamente
  // ese sufijo literal durante la transición. Validar todas las filas igual que antes.
  const empty = '\nwindow.IDEA_TELARANA_PUBLIC_SOURCES.push(...[]);\n';
  if (localSource.endsWith(empty)) localSource = localSource.slice(0, -empty.length);
  const localJson = exportCatalog(localSource);
  try {
    const manifest = JSON.parse(await fetchResource(BASE + 'manifest.json'));
    assert(manifest.schema === 'idealab.dataset.snapshot.v1' && manifest.dataset_id === 'telarana.sources.public', 'Identidad central inválida');
    assert(typeof manifest.sha256 === 'string' && /^[a-f0-9]{64}$/.test(manifest.sha256), 'Huella central inválida');
    assert(manifest.snapshot === `snapshots/${manifest.sha256}.json`, 'Ruta central inválida');
    const bytes = await fetchResource(BASE + manifest.snapshot);
    assert(hash(bytes) === manifest.sha256, 'Snapshot central alterado');
    // Solo se usa la distribución si reproduce exactamente la versión local
    // reconciliada. Una divergencia mantiene al productor como autoridad.
    assert(bytes === localJson, 'El productor y la distribución difieren');
    return { source: `/* Distribución central verificada; productor La Telaraña. */\nwindow.IDEA_TELARANA_PUBLIC_SOURCES = ${bytes.trim()};\n`, origin: 'central_verified', sha256: manifest.sha256 };
  } catch {
    return { source: localSource, origin: 'producer_fallback', sha256: hash(localJson) };
  }
}

// El servidor puede contestar HTTP 200 con cero bytes. Reintentar solo fallos
// de transporte, sin saltarse la validación del contenido que recibe choose().
export async function fetchResource(url, request = fetch, wait = ms => new Promise(resolve => setTimeout(resolve, ms))) {
  for (let attempt = 0; attempt < 4; attempt++) {
    if (attempt) await wait(500 * 2 ** (attempt - 1));
    const target = new URL(url);
    if (attempt) target.searchParams.set('retry', String(Date.now()));
    let response, body;
    try {
      response = await request(target.href, {signal: AbortSignal.timeout(10000), redirect: 'error'});
      if (response.ok) body = await response.text();
    } catch (error) {
      if (attempt === 3) throw error;
      continue;
    }
    if (!response.ok) {
      if (response.status >= 500 && attempt < 3) continue;
      throw new Error(`HTTP ${response.status}`);
    }
    if (Buffer.byteLength(body, 'utf8') > 2_000_000) throw new Error('Respuesta demasiado grande');
    if (body.trim()) return body;
  }
  throw new Error('Respuesta vacía tras cuatro intentos');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  assert(process.argv.length === 4, 'Uso: node select-central-catalog.mjs catálogo.js estado.json');
  const path = process.argv[2];
  const selected = await choose(fs.readFileSync(path, 'utf8'), fetchResource);
  fs.writeFileSync(path, selected.source);
  fs.writeFileSync(process.argv[3], JSON.stringify({ schema: 'idealab.consumer.status.v1', origin: selected.origin, sha256: selected.sha256 }, null, 2) + '\n');
  console.log(`Catálogo de La Telaraña: ${selected.origin} (${selected.sha256})`);
}
