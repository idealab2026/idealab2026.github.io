/* Usa fechas centrales solo si reproducen el archivo histórico del productor. */
(function (root) {
  'use strict';
  const BASE='https://idealab2026.github.io/idealab-data/v1/history/timeline-dates/';
  async function select(documentData, fetcher, subtle, timeoutMs=4000) {
    const fallback={data:documentData,origin:'producer_fallback'};
    if (!documentData || !Array.isArray(documentData.items) || !subtle || typeof AbortController === 'undefined') return fallback;
    const controller=new AbortController(); let timer;
    async function verify() {
      try {
        const response=await fetcher(BASE+'manifest.json',{cache:'no-store',signal:controller.signal});
        if (!response.ok) return fallback;
        const m=await response.json();
        if (m.schema!=='idealab.dataset.snapshot.v1' || m.dataset_id!=='history.timeline.dates' ||
            m.owner_project!=='Línea de la Historia' || m.license!==null ||
            m.canonical_source!=='https://idealab2026.github.io/linea-historia/date-index.json' ||
            m.quality!=='imported_not_generally_verified' || typeof m.sha256!=='string' ||
            !/^[a-f0-9]{64}$/.test(m.sha256) || m.snapshot!=='snapshots/'+m.sha256+'.json') return fallback;
        const snapshotResponse=await fetcher(BASE+m.snapshot,{cache:'no-store',signal:controller.signal});
        if (!snapshotResponse.ok) return fallback;
        const bytes=new Uint8Array(await snapshotResponse.arrayBuffer());
        if (bytes.length>2_000_000) return fallback;
        const digest=Array.from(new Uint8Array(await subtle.digest('SHA-256',bytes)))
          .map(n=>n.toString(16).padStart(2,'0')).join('');
        if (digest!==m.sha256) return fallback;
        const index=JSON.parse(new TextDecoder().decode(bytes));
        if (index.schema!=='idealab.timeline.dates.v1' || index.quality!=='imported_not_generally_verified' ||
            !Array.isArray(index.items) || index.items.length!==documentData.items.length || m.records!==index.items.length) return fallback;
        for (let i=0;i<index.items.length;i++) {
          const source=documentData.items[i], row=index.items[i];
          if (!source || !row || row.id!==source.id || row.y!==source.y ||
              Object.hasOwn(row,'e')!==Object.hasOwn(source,'e') || (Object.hasOwn(row,'e') && row.e!==source.e)) return fallback;
        }
        const items=documentData.items.map((source,i)=>{
          const result={...source,y:index.items[i].y};
          if (Object.hasOwn(source,'e')) result.e=index.items[i].e;
          return result;
        });
        return {data:{...documentData,items},origin:'central_verified'};
      } catch (_) { return fallback; }
    }
    try {
      return await Promise.race([verify(),new Promise(resolve=>{
        timer=setTimeout(()=>{controller.abort();resolve(fallback)},timeoutMs);
      })]);
    } finally {clearTimeout(timer)}
  }
  const api={select};
  if(typeof module!=='undefined' && module.exports)module.exports=api;
  else root.IdeaLabTimelineDates=api;
})(typeof window!=='undefined'?window:globalThis);
