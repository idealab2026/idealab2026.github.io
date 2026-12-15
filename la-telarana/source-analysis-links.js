/* Enlaces a vistas de análisis. El material protegido permanece en Drive privado. */
(function(global){
"use strict";
var privateViews={
  91:"https://drive.google.com/file/d/1d4-iBn64IwZZFbLKKEFvo30D2oDgp1YG/view"
};
var publicViews={
  95:"/la-telarana/analisis-fuente/?f=95&v=compacta-20261215",
  96:"/la-telarana/analisis-fuente/?f=96",
  97:"/la-telarana/analisis-fuente/?f=97"
};
function cell(source){
 var td=document.createElement("td"),url=privateViews[source.order]||publicViews[source.order];
 td.className="sources-analysis";
 if(url){
  var a=document.createElement("a");
  a.className="sources-open-link";
  a.href=url;a.target="_blank";a.rel="noopener noreferrer";
  a.textContent=privateViews[source.order]?"Ver análisis privado ↗":"Ver análisis visual ↗";
  a.setAttribute("aria-label",privateViews[source.order]?"Abrir el análisis visual privado de F"+String(source.order).padStart(2,"0")+" en Drive":source.order===95?"Abrir la vista de F95 con transcripción íntegra privada":"Abrir el análisis visual público de F"+String(source.order).padStart(2,"0"));
  td.appendChild(a);
 }
 var note=document.createElement("small");
 note.className="sources-analysis-note";
 note.textContent=source.book?"Texto no público por derechos de autor; acceso solo del propietario.":source.order===95?"Transcripción íntegra en Drive privado; acceso del propietario.":url?"Pasajes resumidos y vídeo original; no se reproduce la transcripción íntegra.":"Vista de análisis en preparación.";
 td.appendChild(note);
 return td;
}
global.IdeaLabSourceAnalysis={cell:cell};
})(window);
