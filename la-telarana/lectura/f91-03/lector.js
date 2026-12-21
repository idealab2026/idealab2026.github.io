/* F91 · Visor local. El catálogo no contiene la copia ni sus claves. */
(() => {
 "use strict";
 const get = id => document.getElementById(id);
 const reader = get("reader");
 const access = get("access");
 const file = get("file");
 const option = mode => access.querySelector('input[value="' + mode + '"]');
 const digest = "7fd1aa00c5f37808dce9d6e1b4a9acc02f9da759873363431d19c2ef816e2c88";
 const encoder = new TextEncoder();
 const id = "F91-03";
 const channel = typeof BroadcastChannel === "function" ? new BroadcastChannel("lectura-" + id) : null;
 let saved = null, current = null, url = null, busy = false;
 function message(text = "") {
  get("message").textContent = text;
  get("message").hidden = !text;
 }
 function show(mode) {
  message();
  const reading = mode === "reading", editing = mode === "editing";
  reader.hidden = !reading;
  get("options").hidden = !reading;
  get("setup").hidden = reading;
  get("status").hidden = true;
  get("importer").hidden = mode !== "import";
  get("unlock").hidden = mode !== "locked";
  access.hidden = mode !== "import" && !editing;
  get("remove").hidden = mode !== "remove";
  get("cancel").hidden = !(editing || mode === "remove" || (mode === "import" && saved));
  get("forget").hidden = !editing || !saved;
  option("once").closest("label").hidden = editing;
  get("save").textContent = editing ? "Guardar y volver a la lectura" : "Abrir capítulo";
  get("save").disabled = !editing && !file.files.length;
  get("password").value = "";
  get("secret").value = "";
  get("repeat").value = "";
  get("stage").scrollTop = 0;
  if (editing || mode === "import") {
   option(editing && saved?.mode === "password" ? "password" : "auto").checked = true;
   refreshOptions();
  }
 }
 function refreshOptions() {
  const wantsPassword = option("password").checked;
  get("credentials").hidden = !wantsPassword;
  get("secret").required = get("repeat").required = wantsPassword;
  get("secret").disabled = get("repeat").disabled = !wantsPassword;
  if (!wantsPassword) get("secret").value = get("repeat").value = "";
 }
 async function checked(bytes) {
  if (!(bytes instanceof ArrayBuffer) || bytes.byteLength !== 359314) return false;
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return Array.from(hash, n => n.toString(16).padStart(2, "0")).join("") === digest;
 }
 function storage(action, record) {
  return new Promise((resolve, reject) => {
   const request = indexedDB.open("telarana-lectura-local", 1);
   request.onupgradeneeded = () => request.result.createObjectStore("chapters");
   request.onerror = request.onblocked = () => reject(new Error("storage"));
   request.onsuccess = () => {
    const db = request.result;
    try {
     const tx = db.transaction("chapters", action === "read" ? "readonly" : "readwrite");
     const store = tx.objectStore("chapters");
     const operation = action === "read" ? store.get(id) :
      action === "remove" ? store.delete(id) : store.put(record, id);
     tx.oncomplete = () => resolve(operation.result);
     tx.onabort = tx.onerror = () => reject(new Error("storage"));
    } catch (e) { reject(e); }
    finally { db.close(); }
   };
  });
 }
 // La contraseña protege únicamente la copia de este navegador. En acceso directo
 // el perfil conserva una CryptoKey no exportable junto a los datos cifrados.
 async function derive(password, salt) {
  const base = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({name:"PBKDF2", salt, iterations:600000, hash:"SHA-256"},
   base, {name:"AES-GCM", length:256}, false, ["encrypt","decrypt"]);
 }
 const params = iv => ({name:"AES-GCM", iv, additionalData:encoder.encode(id)});
 async function seal(bytes, mode, password) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const result = {mode, iv};
  let key;
  if (mode === "password") {
   result.salt = crypto.getRandomValues(new Uint8Array(16));
   key = await derive(password, result.salt);
  } else {
   key = await crypto.subtle.generateKey({name:"AES-GCM", length:256}, false, ["encrypt","decrypt"]);
   result.key = key;
  }
  result.data = await crypto.subtle.encrypt(params(iv), key, bytes);
  return result;
 }
 async function unseal(record, password) {
  const key = record.mode === "password" ? await derive(password, record.salt) : record.key;
  const bytes = await crypto.subtle.decrypt(params(record.iv), key, record.data);
  if (!await checked(bytes)) throw new Error("edition");
  return bytes;
 }
 function discard() {
  reader.removeAttribute("src");
  if (url) URL.revokeObjectURL(url);
  url = current = null;
 }
 function open(bytes) {
  // Se acepta solo la edición verificada. La cabecera exterior contiene el control de acceso.
  // Dentro de un marco aislado los enlaces a fragmentos de una URL blob pueden
  // provocar otra navegación. Abrimos el destino con el mismo controlador del visor.
  const text = new TextDecoder().decode(bytes)
   .replace("</style>", ".native-source .topbar{display:none}</style>")
   .replace(`function openLinkedEvidence(){
  const target=document.getElementById(location.hash.slice(1));`, `document.addEventListener("click", event => {
  const link=event.target.closest('a[href^="#"]');
  if(!link)return;
  event.preventDefault();
  openLinkedEvidence(link.getAttribute("href").slice(1));
 });
 function openLinkedEvidence(fragment){
  const target=document.getElementById(typeof fragment==="string" ? fragment : location.hash.slice(1));`)
   .replace("sha256-4Fz7FzC/NZTQZdJTjsqvyhC5XXgkauFaSS7fp6EPBBk=", "sha256-snazh3w8T7NcHUz4ICqNO9vdqURNuBHlgJBDoMV0tEA=");
  const blob = new Blob([text], {type:"text/html;charset=utf-8"});
  current = bytes;
  url = URL.createObjectURL(blob);
  show("reading");
  reader.src = url;
 }
 async function run(task) {
  if (busy) return;
  busy = true;
  message();
  get("setup").inert = true;
  try { await task(); }
  catch { message("No se pudo guardar la copia. Comprueba el almacenamiento del navegador o elige «Abrir solo esta vez»."); }
  finally { get("setup").inert = false; busy = false; }
 }
 function selectFile() {
  message();
  get("filename").textContent = file.files[0]?.name || "Elegir archivo HTML";
  get("save").disabled = !file.files.length;
 }
 file.addEventListener("change", selectFile);
 access.addEventListener("change", refreshOptions);
 access.addEventListener("submit", event => {
  event.preventDefault();
  run(async () => {
   const mode = access.querySelector("input:checked").value;
   const secret = get("secret").value;
   if (mode === "password" && (secret.length < 12 || secret !== get("repeat").value)) {
    message("Usa al menos 12 caracteres y escribe la misma contraseña en los dos campos.");
    return;
   }
   let bytes = current;
   if (!bytes) {
    const chosen = file.files[0];
    bytes = chosen?.size === 359314 ? await chosen.arrayBuffer() : null;
    if (!await checked(bytes)) {
     message("Este archivo no coincide con el HTML privado actualizado de F91, capítulo 3. Selecciona la copia original de Drive.");
     return;
    }
   }
   if (mode !== "once") {
    const record = await seal(bytes, mode, secret);
    await storage("write", record);
    saved = record;
    channel?.postMessage("changed");
   }
   file.value = "";
   selectFile();
   if (current) show("reading");
   else open(bytes);
  });
 });
 get("unlock").addEventListener("submit", event => {
  event.preventDefault();
  run(async () => {
   try { open(await unseal(saved, get("password").value)); }
   catch { get("password").value = ""; message("No se pudo abrir la copia. Comprueba la contraseña o vuelve a vincular el HTML original."); }
  });
 });
 get("recover").onclick = () => show("import");
 get("options").onclick = () => show("editing");
 get("forget").onclick = () => show("remove");
 get("cancel").onclick = () => {
  file.value = "";
  selectFile();
  show(current ? "reading" : "locked");
 };
 get("confirm").onclick = () => run(async () => {
  await storage("remove");
  discard();
  saved = null;
  channel?.postMessage("changed");
  show("import");
  message("La copia se ha eliminado de este navegador.");
 });
 if (channel) channel.onmessage = () => { discard(); location.reload(); };
 window.addEventListener("pageshow", e => { if (e.persisted) location.reload(); });
 async function init() {
  if (window.self !== window.top || !window.isSecureContext || !window.crypto?.subtle) {
   get("status").textContent = "Abre esta página en una pestaña independiente desde La Telaraña mediante HTTPS.";
   return;
  }
  try {
   saved = await storage("read");
   if (saved?.mode === "password") show("locked");
   else if (saved?.mode === "auto") open(await unseal(saved));
   else show("import");
  } catch {
   saved = null;
   show("import");
   message("No hay una copia local disponible. Puedes abrir el archivo original solo esta vez.");
  }
 }
 init();
})();
