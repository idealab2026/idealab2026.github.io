/* Selecciona la copia central solo si es idéntica a la publicada por el productor. */
(function (root) {
  'use strict';
  const LOCAL = './infografias/index.json';
  const BASE = 'https://idealab2026.github.io/idealab-data/v1/biblioteca/infographics/';

  async function select(fetcher, subtle, timeoutMs = 4000) {
    const response = await fetcher(LOCAL, {cache: 'no-store'});
    if (!response.ok) throw new Error('Índice del productor no disponible');
    const local = new Uint8Array(await response.arrayBuffer());
    const index = JSON.parse(new TextDecoder().decode(local));
    if (!index || index.version !== 1 || !index.books || typeof index.books !== 'object' || Array.isArray(index.books)) {
      throw new Error('Índice del productor inválido');
    }
    const fallback = {index, origin: 'producer_fallback'};
    if (!subtle || typeof AbortController === 'undefined') return fallback;
    const controller = new AbortController();
    let timer;
    async function verify() {
    try {
      const manifestResponse = await fetcher(BASE + 'manifest.json', {cache: 'no-store', signal:controller.signal});
      if (!manifestResponse.ok) return fallback;
      const m = await manifestResponse.json();
      if (m.schema !== 'idealab.dataset.snapshot.v1' || m.dataset_id !== 'biblioteca.infographics.index' ||
          m.owner_project !== 'Biblioteca de Montecristo' || m.license !== null ||
          m.canonical_source !== 'https://idealab2026.github.io/biblioteca-montecristo/infografias/index.json' ||
          typeof m.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(m.sha256) ||
          m.snapshot !== 'snapshots/' + m.sha256 + '.json') return fallback;
      const centralResponse = await fetcher(BASE + m.snapshot, {cache: 'no-store', signal:controller.signal});
      if (!centralResponse.ok) return fallback;
      const central = new Uint8Array(await centralResponse.arrayBuffer());
      if (central.length > 2_000_000 || central.length !== local.length || central.some((v, i) => v !== local[i])) return fallback;
      const digest = Array.from(new Uint8Array(await subtle.digest('SHA-256', central)))
        .map(x => x.toString(16).padStart(2, '0')).join('');
      if (digest !== m.sha256) return fallback;
      return {index: JSON.parse(new TextDecoder().decode(central)), origin: 'central_verified'};
    } catch (_) { return fallback; }
    }
    try {
      return await Promise.race([verify(), new Promise(resolve => {
        timer = setTimeout(() => { controller.abort(); resolve(fallback); }, timeoutMs);
      })]);
    } finally { clearTimeout(timer); }
  }

  const api = {select};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.IdeaLabInfographics = api;
})(typeof window !== 'undefined' ? window : globalThis);
