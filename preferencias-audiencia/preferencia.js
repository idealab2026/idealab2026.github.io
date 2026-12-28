// Preferencia voluntaria. El fragmento se retira de la barra y no se guarda.
(async () => {
  "use strict";
  const key = "idealab.audiencia.propia";
  const title = document.getElementById("titulo"), text = document.getElementById("estado");
  const button = document.getElementById("accion"), notice = document.getElementById("aviso");
  const fragment = location.hash.slice(1);
  let canEnable = false;
  function blocked() {
    button.hidden = true;
    title.textContent = "No se pudo guardar la preferencia";
    text.textContent = "Comprueba que tu navegador permite guardar datos de este sitio y abre de nuevo el enlace del panel.";
  }
  function show() {
    const marked = localStorage.getItem(key) === "1";
    title.textContent = marked ? "Navegador marcado" : "Identifica tus visitas";
    text.textContent = marked
      ? "Las próximas visitas desde este navegador aparecerán en «Mías» y seguirán incluidas en el total de las diez webs. Recarga las pestañas abiertas antes de seguir navegando."
      : canEnable
        ? "Tus visitas desde este navegador aparecerán en «Mías» en las diez webs de IDEA LAB. Seguirán sumando al total. Actívalo solo si este perfil es de uso personal."
        : "Este navegador está sin marcar. Para identificar tus visitas, utiliza el enlace de configuración del panel privado.";
    button.hidden = !(canEnable || marked);
    button.className = marked ? "secondary" : "";
    button.textContent = marked ? "Desmarcar este navegador" : "Marcar este navegador como mío";
    button.onclick = () => {
      try {
        if (marked) localStorage.removeItem(key);
        else if (canEnable) localStorage.setItem(key,"1");
        if ((localStorage.getItem(key) === "1") === marked) throw new Error();
        show();
      } catch { blocked(); }
    };
  }
  if (location.origin !== "https://idealab2026.github.io" || window.top !== window) {
    title.textContent = "Abre el enlace directamente";
    text.textContent = "Usa el navegador que quieres marcar.";
    return;
  }
  try {
    if (location.hash || location.search) history.replaceState(null,"",location.pathname);
    if (/^[A-Za-z0-9_-]{36}$/.test(fragment)) {
      const digest = await crypto.subtle.digest("SHA-256",new TextEncoder().encode(fragment));
      const hex = Array.from(new Uint8Array(digest), b=>b.toString(16).padStart(2,"0")).join("");
      canEnable = hex === "687627be87379385e9a54b988f32d86e3cde63ea42b7a9bf2188fd34595c06fd";
    }
    if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true) {
      notice.hidden = false;
      notice.textContent = "Tu navegador solicita no ser medido. El contador respeta esa señal aunque marques el navegador.";
    }
    show();
    window.addEventListener("storage", () => { try {show();} catch {blocked();} });
  } catch { blocked(); }
})();
