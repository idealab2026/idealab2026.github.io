// IDEA LAB. El receptor solo admite categorías numéricas y no devuelve estadísticas.
// Política pública en https://idealab2026.github.io/#audiencia
(() => {
  "use strict";
  if (location.origin !== "https://idealab2026.github.io" || window !== window.top ||
      navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true ||
      window.__ideaLabAudienceV1) return;
  const check = new URLSearchParams(location.search).get("il_prueba") === "1";
  if (!check && (navigator.webdriver || /bot\b|crawler|spider|headless|lighthouse|preview\b/i.test(navigator.userAgent))) return;
  window.__ideaLabAudienceV1 = true;
  const destination = "https://script.google.com/macros/s/AKfycbxmdwgEavKWOxUivpIFEBd3wiuuEb84vyt9Q4KI0cMXkrq_hvTUIOu9GlShCJqMZfy4/exec";
  const fixed = new Map([
    ["/","0.0"],["/la-telarana/","1.0"],["/la-telarana/fuentes/","1.1"],
    ["/la-telarana/analisis-fuente/","1.2"],["/la-telarana/investigaciones/","1.3"],
    ["/la-telarana/palantir/","1.4"],["/la-telarana/ideas/","2.0"],
    ["/linea-historia/","4.0"],["/laboratorio-cuantitativo/research.html","6.6"],
    ["/laboratorio-cuantitativo/midas-ai/","6.7"],["/psicohistoria/privacidad-icsa.html","7.4"],
    ["/arquitectura/","8.0"],["/icsa/","9.0"],["/icsa/privacidad.html","9.1"]
  ]);
  const spain = ["","finanzas-publicas","buscador-partidas","administraciones","visualizaciones",
    "interes-compuesto","metodologia","actualizaciones","quienes-somos","elecciones-29n"];
  function section() {
    const path = location.pathname.replace(/\/index\.html$/, "/");
    const q = new URLSearchParams(location.search);
    if (["access_token","code","token","password","private","privado"].some(k=>q.has(k))) return null;
    if (fixed.has(path)) return fixed.get(path);
    if (path === "/biblioteca-montecristo/") return q.has("libro") || q.has("video") ? "3.1" : "3.0";
    if (/^\/dashboard-gobierno\/(?:[a-z0-9-]+(?:\.html)?)?$/.test(path)) {
      const i = spain.indexOf(path.split("/").pop().replace(/\.html$/, ""));
      return "5." + (i < 0 ? 10 : i);
    }
    const view = q.get("view"), panel = q.get("panel");
    if (path === "/laboratorio-cuantitativo/") {
      if (!view || view === "home") return "6.0";
      if (view === "method" || (view === "theses" && panel === "method")) return "6.4";
      if (view === "theses") return "6.1";
      if (view === "thesis") return "6.2";
      if (view === "monitoring" || (view === "competition" && panel)) return "6.5";
      if (["competition","algorithm","trading","full"].includes(view)) return "6.3";
      return "6.8";
    }
    if (/^\/laboratorio-cuantitativo\/reports\/[A-Z0-9.-]{1,12}\/(?:[a-z0-9_-]+\.html)?$/i.test(path)) return "6.2";
    if (path === "/psicohistoria/") {
      if (!view || view === "brief") return "7.0";
      if (["financial","dec2026","evaluationRegister","registry2027","registry2028","futures","shadow2027"].includes(view)) return "7.1";
      if (["portfolio","ideas","video"].includes(view)) return "7.3";
      return "7.2";
    }
    return null; // No medir lectores protegidos, editores ni otras rutas.
  }
  function entry() {
    try {
      const type = performance.getEntriesByType("navigation")[0]?.type;
      if (type === "reload" || type === "back_forward") return 0;
      const host = document.referrer ? new URL(document.referrer).hostname : "";
      if (host === location.hostname) return 0;
      const campaign = new URLSearchParams(location.search).get("utm_source")?.toLowerCase();
      const known = new Map([["google",2],["x",3],["twitter",3],["instagram",4],["ig",4],["youtube",5],["linkedin",7],["facebook",7]]);
      if (known.has(campaign)) return known.get(campaign);
      if (!host) return 1;
      if (/(^|\.)google\.(com|[a-z]{2}|co\.uk|com\.[a-z]{2})$/.test(host)) return 2;
      if (/(^|\.)(x\.com|twitter\.com|t\.co)$/.test(host)) return 3;
      if (/(^|\.)instagram\.com$/.test(host)) return 4;
      if (/(^|\.)(youtube\.com|youtu\.be)$/.test(host)) return 5;
      if (/(^|\.)(bing\.com|duckduckgo\.com|yahoo\.com|ecosia\.org)$/.test(host)) return 6;
      if (/(^|\.)(linkedin\.com|t\.me|facebook\.com|whatsapp\.com|bsky\.app|threads\.net)$/.test(host)) return 7;
      return 8;
    } catch { return 1; }
  }
  const device = /iPad|Tablet|Android(?!.*Mobile)/i.test(navigator.userAgent) ? 2 :
    /Mobile|iPhone|Android/i.test(navigator.userAgent) ? 1 : 0;
  // La preferencia es voluntaria, local y común a todas las webs. Nunca se envía su valor.
  function group() {
    try {
      const flag = window.localStorage.getItem("idealab.audiencia.propia");
      return flag === "1" ? "M" : flag === null ? "E" : "U";
    } catch { return "U"; }
  }
  let previous;
  function observe() {
    if (document.visibilityState !== "visible" || document.prerendering) return;
    const current = section();
    if (!current || previous === current) return;
    const source = previous === undefined ? entry() : 0;
    previous = current;
    const body = [(check ? "IQ" : "IL") + group(), current, source, device].join(".");
    // Sin reintentos, cookies, URL, texto libre ni lecturas del receptor.
    fetch(destination, {method:"POST", mode:"no-cors", credentials:"omit", body,
      keepalive:true, referrerPolicy:"no-referrer", cache:"no-store"}).catch(()=>{});
  }
  document.addEventListener("visibilitychange", observe);
  document.addEventListener("prerenderingchange", observe);
  if (/^\/(laboratorio-cuantitativo|psicohistoria)\/(index\.html)?$/.test(location.pathname)) {
    if (window.navigation) window.navigation.addEventListener("currententrychange", observe);
    else window.setInterval(observe, 1200);
  }
  observe();
})();
