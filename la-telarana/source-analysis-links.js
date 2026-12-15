/* Enlaces a vistas de análisis. El material protegido permanece en Drive privado. */
(function(global){
"use strict";
var privateViews={
  91:"https://drive.google.com/file/d/1d4-iBn64IwZZFbLKKEFvo30D2oDgp1YG/view"
};
function cell(source){
 var td=document.createElement("td"),url=privateViews[source.order];
 td.className="sources-analysis";
 if(url){
  var a=document.createElement("a");
  a.className="sources-open-link";
  a.href=url;a.target="_blank";a.rel="noopener noreferrer";
  a.textContent="Ver análisis privado ↗";
  a.setAttribute("aria-label","Abrir el análisis visual privado de F"+String(source.order).padStart(2,"0")+" en Drive");
  td.appendChild(a);
 }
 var note=document.createElement("small");
 note.className="sources-analysis-note";
 note.textContent=source.book?"Texto no público por derechos de autor; acceso solo del propietario.":"Vista de análisis en preparación.";
 td.appendChild(note);
 return td;
}
global.IdeaLabSourceAnalysis={cell:cell};
})(window);
