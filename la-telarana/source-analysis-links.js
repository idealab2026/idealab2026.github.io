/* Vistas públicas de podcasts y enlace privado del libro protegido. */
(function(global){
"use strict";
// La dirección solo identifica el capítulo. La lectura se resuelve en el equipo del propietario.
var privateViews={91:"/la-telarana/lectura/f91-03/"};
var previousReports={
  91:"https://drive.google.com/file/d/1d4-iBn64IwZZFbLKKEFvo30D2oDgp1YG/view"
};
var publicViews={
  94:"/la-telarana/analisis-fuente/?f=94&v=lectura-f94",
  93:"/la-telarana/analisis-fuente/?f=93&v=lectura-f93",
  92:"/la-telarana/analisis-fuente/?f=92&v=lectura-f92",
  82:"/la-telarana/analisis-fuente/?f=82&v=lectura-f82",
  81:"/la-telarana/analisis-fuente/?f=81&v=lectura-f81",
  80:"/la-telarana/analisis-fuente/?f=80&v=lectura-f80",
  79:"/la-telarana/analisis-fuente/?f=79&v=lectura-f79",
  78:"/la-telarana/analisis-fuente/?f=78&v=lectura-f78",
  77:"/la-telarana/analisis-fuente/?f=77&v=lectura-f77",
  76:"/la-telarana/analisis-fuente/?f=76&v=lectura-f76",
  75:"/la-telarana/analisis-fuente/?f=75&v=lectura-f75",
  74:"/la-telarana/analisis-fuente/?f=74&v=lectura-f74",
  73:"/la-telarana/analisis-fuente/?f=73&v=lectura-f73",
  72:"/la-telarana/analisis-fuente/?f=72&v=lectura-f72",
  71:"/la-telarana/analisis-fuente/?f=71&v=lectura-f71",
  70:"/la-telarana/analisis-fuente/?f=70&v=lectura-f70",
  69:"/la-telarana/analisis-fuente/?f=69&v=lectura-f69",
  68:"/la-telarana/analisis-fuente/?f=68&v=lectura-f68",
  67:"/la-telarana/analisis-fuente/?f=67&v=lectura-f67",
  66:"/la-telarana/analisis-fuente/?f=66&v=lectura-f66",
  64:"/la-telarana/analisis-fuente/?f=64&v=lectura-f64",
  63:"/la-telarana/analisis-fuente/?f=63&v=lectura-f63",
  62:"/la-telarana/analisis-fuente/?f=62&v=lectura-f62",
  61:"/la-telarana/analisis-fuente/?f=61&v=lectura-f61",
  60:"/la-telarana/analisis-fuente/?f=60&v=lectura-f60",
  59:"/la-telarana/analisis-fuente/?f=59&v=lectura-f59",
  58:"/la-telarana/analisis-fuente/?f=58&v=lectura-f58",
  57:"/la-telarana/analisis-fuente/?f=57&v=lectura-f57",
  56:"/la-telarana/analisis-fuente/?f=56&v=lectura-f56",
  55:"/la-telarana/analisis-fuente/?f=55&v=lectura-f55",
  54:"/la-telarana/analisis-fuente/?f=54&v=lectura-f54",
  53:"/la-telarana/analisis-fuente/?f=53&v=lectura-f53",
  52:"/la-telarana/analisis-fuente/?f=52&v=lectura-f52",
  51:"/la-telarana/analisis-fuente/?f=51&v=lectura-f51",
  50:"/la-telarana/analisis-fuente/?f=50&v=lectura-f50",
  49:"/la-telarana/analisis-fuente/?f=49&v=lectura-f49",
  47:"/la-telarana/analisis-fuente/?f=47&v=lectura-f47",
  45:"/la-telarana/analisis-fuente/?f=45&v=lectura-f45",
  44:"/la-telarana/analisis-fuente/?f=44&v=lectura-f44",
  42:"/la-telarana/analisis-fuente/?f=42&v=lectura-f42",
  43:"/la-telarana/analisis-fuente/?f=43&v=lectura-f43",
  41:"/la-telarana/analisis-fuente/?f=41&v=lectura-f41",
  40:"/la-telarana/analisis-fuente/?f=40&v=lectura-f40",
  39:"/la-telarana/analisis-fuente/?f=39&v=lectura-f39",
  38:"/la-telarana/analisis-fuente/?f=38&v=lectura-f38",
  37:"/la-telarana/analisis-fuente/?f=37&v=lectura-f37",
  35:"/la-telarana/analisis-fuente/?f=35&v=lectura-f35",
  34:"/la-telarana/analisis-fuente/?f=34&v=lectura-f34",
  33:"/la-telarana/analisis-fuente/?f=33&v=lectura-f33",
  32:"/la-telarana/analisis-fuente/?f=32&v=lectura-f32",
  31:"/la-telarana/analisis-fuente/?f=31&v=lectura-f31",
  30:"/la-telarana/analisis-fuente/?f=30&v=lectura-f30",
  29:"/la-telarana/analisis-fuente/?f=29&v=lectura-f29",
  28:"/la-telarana/analisis-fuente/?f=28&v=lectura-f28",
  27:"/la-telarana/analisis-fuente/?f=27&v=lectura-f27",
  26:"/la-telarana/analisis-fuente/?f=26&v=lectura-f26",
  25:"/la-telarana/analisis-fuente/?f=25&v=lectura-f25",
  24:"/la-telarana/analisis-fuente/?f=24&v=lectura-f24",
  23:"/la-telarana/analisis-fuente/?f=23&v=lectura-f23",
  22:"/la-telarana/analisis-fuente/?f=22&v=lectura-f22",
  21:"/la-telarana/analisis-fuente/?f=21&v=lectura-f21",
  20:"/la-telarana/analisis-fuente/?f=20&v=lectura-f20",
  19:"/la-telarana/analisis-fuente/?f=19&v=lectura-f19",
  18:"/la-telarana/analisis-fuente/?f=18&v=lectura-f18",
  17:"/la-telarana/analisis-fuente/?f=17&v=lectura-f17",
  16:"/la-telarana/analisis-fuente/?f=16&v=lectura-f16",
  15:"/la-telarana/analisis-fuente/?f=15&v=lectura-f15",
  14:"/la-telarana/analisis-fuente/?f=14&v=lectura-f14",
  13:"/la-telarana/analisis-fuente/?f=13&v=lectura-f13",
  12:"/la-telarana/analisis-fuente/?f=12&v=lectura-f12",
  11:"/la-telarana/analisis-fuente/?f=11&v=bloques-f11",
  104:"/la-telarana/analisis-fuente/?f=104&v=lectura-f104",
  108:"/la-telarana/analisis-fuente/?f=108&v=teilhard-108",
  103:"/la-telarana/analisis-fuente/?f=103&v=lectura-f103",
  102:"/la-telarana/analisis-fuente/?f=102&v=lectura-f102",
  101:"/la-telarana/analisis-fuente/?f=101&v=lectura-f101",
  100:"/la-telarana/analisis-fuente/?f=100&v=lectura-f100",
  99:"/la-telarana/analisis-fuente/?f=99&v=lectura-f99",
  107:"/la-telarana/analisis-fuente/?f=107&v=lectura-f107",
  106:"/la-telarana/analisis-fuente/?f=106&v=lectura-f106",
  98:"/la-telarana/analisis-fuente/?f=98&v=lectura-f98",
  105:"/la-telarana/analisis-fuente/?f=105&v=lectura-f105",
  1:"/la-telarana/analisis-fuente/?f=01&v=pasajes-01167",
  2:"/la-telarana/analisis-fuente/?f=02&v=pasajes-f02",
  3:"/la-telarana/analisis-fuente/?f=03&v=pasajes-f03",
  4:"/la-telarana/analisis-fuente/?f=04&v=pasajes-f04",
  5:"/la-telarana/analisis-fuente/?f=05&v=pasajes-f05",
  6:"/la-telarana/analisis-fuente/?f=06&v=pasajes-f06",
  7:"/la-telarana/analisis-fuente/?f=07&v=pasajes-f07",
  8:"/la-telarana/analisis-fuente/?f=08&v=pasajes-f08",
  9:"/la-telarana/analisis-fuente/?f=09&v=pasajes-f09",
  10:"/la-telarana/analisis-fuente/?f=10&v=pasajes-f10",
  95:"/la-telarana/analisis-fuente/?f=95&v=publica-20261215",
  96:"/la-telarana/analisis-fuente/?f=96&v=publica-20261215",
  97:"/la-telarana/analisis-fuente/?f=97&v=publica-20261215"
};
function cell(source){
 var td=document.createElement("td"),url=privateViews[source.order]||publicViews[source.order];
 var locatorsOnly=source.order>=6&&source.order<=10;
 td.className="sources-analysis";
 if(url){
  var a=document.createElement("a");
  a.className="sources-open-link";
  a.href=url;
  a.target="_blank";
  a.rel="noopener noreferrer";
  a.textContent=privateViews[source.order]?"Análisis privado · 3 ↗":"Ver análisis visual ↗";
  var label="F"+String(source.order).padStart(2,"0");
  a.setAttribute("aria-label",privateViews[source.order]?"Abrir el análisis visual privado de "+label+" · capítulo 3 en otra pestaña":source.order===15?"Abrir el análisis y el texto por páginas de F15":source.order===5?"Abrir el análisis y las referencias documentales de "+label:locatorsOnly?"Abrir las extracciones y localizadores de "+label:"Abrir la vista pública de "+label+" con transcripción íntegra");
  td.appendChild(a);
 }
 if(source.book && source.readings?.length){
  const first=document.createElement("a");
  first.href=source.readings[0].url;
  first.target="_blank";first.rel="noopener noreferrer";
  first.className="sources-open-link";
  first.textContent="Análisis por capítulos ↗";
  first.setAttribute("aria-label","Ver referencias por capítulos de "+source.title);
  td.appendChild(first);
 }
 var note=document.createElement("small");
 note.className="sources-analysis-note";
 note.textContent=source.book?"Texto no público por derechos de autor; acceso solo del propietario.":source.order===15?"Documento íntegro con referencias por página.":source.order===5?"Análisis documental público. La copia literal se conserva en privado.":locatorsOnly?"Localizadores públicos. La transcripción íntegra está en Drive institucional.":url?"Transcripción íntegra pública con extracciones señaladas.":"Vista de análisis en preparación.";
 if(previousReports[source.order]){
  note.textContent="Capítulo 3 · Copia privada del propietario. ";
  var previous=document.createElement("a");
  previous.href=previousReports[source.order];
  previous.target="_blank";previous.rel="noopener noreferrer";
  previous.className="sources-open-link";
  previous.textContent="PDF anterior ↗";
  previous.setAttribute("aria-label","Abrir el PDF privado anterior de F91 en Drive");
  note.appendChild(previous);
 }
 td.appendChild(note);
 if(source.order===91){
  for(const n of [4,5,6]){
   const chapter=document.createElement("a");
   chapter.href="/la-telarana/lectura/f91-0"+n+"/";
   chapter.className="sources-open-link";
   chapter.textContent="Análisis privado · "+n+" ↗";
   chapter.target="_blank";chapter.rel="noopener noreferrer";
   chapter.setAttribute("aria-label","Abrir el análisis visual privado de F91 · capítulo "+n+" en otra pestaña");
   td.appendChild(chapter);
  }
 }
 return td;
}
function publicEvidence(order,id){
 var url=publicViews[order];
 return url&&id?url+"#evidence-"+encodeURIComponent(id):null;
}
global.IdeaLabSourceAnalysis={cell:cell,publicEvidence:publicEvidence};
})(window);
