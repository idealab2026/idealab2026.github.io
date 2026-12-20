/* Vistas públicas de podcasts y enlace privado del libro protegido. */
(function(global){
"use strict";
var privateViews={
  91:"https://drive.google.com/file/d/1d4-iBn64IwZZFbLKKEFvo30D2oDgp1YG/view"
};
var publicViews={
  1:"/la-telarana/analisis-fuente/?f=01&v=inventario-completo",
  95:"/la-telarana/analisis-fuente/?f=95&v=publica-20261215",
  96:"/la-telarana/analisis-fuente/?f=96&v=publica-20261215",
  97:"/la-telarana/analisis-fuente/?f=97&v=publica-20261215"
};
function cell(source){
 var td=document.createElement("td"),url=privateViews[source.order]||publicViews[source.order];
 td.className="sources-analysis";
 if(url){
  var a=document.createElement("a");
  a.className="sources-open-link";
  a.href=url;a.target="_blank";a.rel="noopener noreferrer";
  a.textContent=privateViews[source.order]?"Ver análisis privado ↗":"Ver análisis visual ↗";
  a.setAttribute("aria-label",privateViews[source.order]?"Abrir el análisis visual privado de F"+String(source.order).padStart(2,"0")+" en Drive":"Abrir la vista pública de F"+String(source.order).padStart(2,"0")+" con transcripción íntegra");
  td.appendChild(a);
 }
 var note=document.createElement("small");
 note.className="sources-analysis-note";
 note.textContent=source.book?"Texto no público por derechos de autor; acceso solo del propietario.":url?"Transcripción íntegra pública con extracciones señaladas.":"Vista de análisis en preparación.";
 td.appendChild(note);
 return td;
}
global.IdeaLabSourceAnalysis={cell:cell};
})(window);
