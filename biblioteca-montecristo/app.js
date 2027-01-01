(function () {
'use strict';
const $ = id => document.getElementById(id);
const el = (tag, cls, txt) => {const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
const norm = s => String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const keys = {
  'conde-montecristo':['Injusticia','El castillo de If','Transformación','Identidades','Venganza','Justicia y perdón'],
  'sapiens':['Revolución cognitiva','Revolución agrícola','Sociedades e imperios','Mitos compartidos','Revolución científica','El futuro humano'],
  'esto-no-existe':['Identidad','Conflicto social','Debate público','Cultura','Reacciones','Comportamiento colectivo'],
  'libertad-igualdad':['Libertad económica','Igualdad','Estado y mercado','Prosperidad','Políticas públicas','Incentivos'],
  'utopia':['Organización social','Trabajo y propiedad','Ciudades','Gobierno','Justicia','Instituciones'],
  'la-ola-que-viene':['Inteligencia artificial','Biología sintética','Proliferación','Concentración de poder','Contención','Gobernanza'],
  'psicologia-dinero':['Suerte y riesgo','Interés compuesto','Enriquecer y conservar','Ahorro','Comportamiento','Independencia financiera'],
  '1984':['Vigilancia','Propaganda','Neolengua','Control social','Verdad y memoria','Poder'],
  'espana-solucion':['Diagnóstico','Instituciones','Libertad económica','Prosperidad','Reformas','Perspectiva de futuro']
};
const stop=new Set(('sobre entre para desde hasta donde como cuando este esta estos estas está estan tiene tienen mismo misma otros otras puede pueden mas menos pero porque tambien ademas cada todo toda todos todas cual cuales luego tras hace hacia bajo ante muy solo estos estas esos esas aqui alli libro capitulo parte texto capítulo explica analiza muestra senala señala describe autor protagonista historia cuenta presenta destaca relacion relaciona durante mediante alrededor incluso acerca afirma que con del las los una uno unos unas por en de al el la lo un y o se es son su sus ha han fue ser era fueron como sin ya si no más así pero algo del tan qué quien quienes nosotros ellas ellos éste aquel misma misma vez ello dicho gran frente dentro tales mas sus por tanto otras otro la obra obra capítulo libro'.split(' ')));
const editorialBookGraphics = new Set([
  'conde-montecristo', 'sapiens', 'esto-no-existe', 'libertad-igualdad', 'utopia',
  'la-ola-que-viene', 'psicologia-dinero', '1984', 'espana-solucion'
]);
const editorialEpisodeGraphics = new Set([
  '7KBlGWlGQrY',
  'RWUw8_EesLI',
  'JlTwwRoI2jc',
  'IvHKCY7hbhU', 'q3UfI9HIEQo',
  'MiTqjuWl_K4', 'zuldEQ8KKxE', 'M2N-pgtVofM', 'GYt4BSQxYh4', 'KQ4cw1KRLF4',
  'RefniDIVtZw', 'eR5drhReYZs', '3726DLFO6z8', 'nU_ixUGSXiI', 'fSkFp5BAbys', '1rtRtCvkmvQ',
  '8uJ1eGzivms', 'yOTYo-UyVVg', 'xtYHRWef2ew', 'B438XI8gPc0', 'PDeiGR1YPHs',
  'sKdoht5PT1M', '8ubSGj-se0I',
  'IP7VOfqQMjI', 'U29Vm8qqw5w', 'U0gIuQnmcDk', 'wF_AKG-Y_l0',
  'EfKQsTUvq-A', 'LNyd5Z7qEY4', 'FXKYupoTZj8', 'kRteUiI4PPE',
  '5ymJv5y77jE', 'u-oAjqzugZU', '3I_S1krb95A', 'NSfdJlabFRg',
  'HuR4qqn-3xs', 'SG6yNM53Nu8', 'YXI1Rl4A-5Q', '9_Mg3E420Vw',
  'fmxZaCzcyL8', 'rwnG_ITlvtc', 'rix-sH2byxE',
  'q5bQrqF08Ro', 'HCQadmsJltc', 'V2dHYG3YhDA', 'rhNsuZzm_Fg', 'jExmFz65flQ',
  'nFPjCk-8FLc', 'HUmkbmHaPp8', 'CX08-Tnla0E', 'QiP44TaS2r8', 'sKnSvy5UwqQ',
  'ktCMNMZBZmI', '6xBfC2iPXmw', 'jdLgGCYRwT8', 'd_c3SSgwMNo', 'FTyjg3qwXeM', 'jn7EXIk6l8w',
  '2q6jw6dmhMM', 'u7xxgc6ZdRE', 'mDPLdefj4mE', 'xYkBGj7UqbE', 'GlTinKILoac',
  'X0rNjGFpcoY', '11vEBrk24Do', '1I7k-ceaW1E', 'Ke0IJC42o_Q', 'LgoIEEDzJ44',
  'dM5lCZoqDhU', '8RbQvoPkoAs', 'm7e8w1wkh9w',
  'Mcx1aX_xZ8s', 'qqJgP3bsBzo', 'MTZNjShrrfk', 'AA-oFBdweKA', '-TKfZ_6izeE',
  'OlGWnalF1dk', 'G6EuuX3NPD4', 'InZ1s9rGzvc', 'XhBNnugYrJs', '4XnmPgEvQf4',
  'Rghd1Jcmaxo', 'hMzBJCm6y6U', 'Or20NY846m4', '23T7OIwjAcE', 'jxyLtYfYGpc',
  'eYDJs5AEsyw', 'F13bdJQU_wY', 'VeNxlxUbWw8', 'TY4jX9Mm2gM', '049puh0OU-s',
  'IN20-dpMlHM', 'i47Rk-HSmJA', 'H-UsLEHgzOU', 'T2QcHXCWIcY', 'twUGI6G4Pk8',
  '-924WXL0a0g', 'w884RpCNgEY', '1m37kO6NQjE', 'InkGu4xPxRw', 'nJbZdyJN5Pw',
  'aM-M0psJXHI', '6TGKgjFSl-0', 'RV3CUavdSac', 'yQGw-zlT-zk', 'WCO4X1q1WsM',
  'jxB9htjWne4', '7B8MJv7M-ng', 'V5xX485pGYM', '6d-8GIX4dns', 'bX9nITnXfYY',
  'C0v5yRLdFHo',
  'pqwVmf6Kx68', 'iUV8XKk0tw4', 'Scp8d5ShN-I', 'QuFEpPV0Zi4', 'hK6hve_17QU',
  'rnyFO2kvNbc', 'ESsq6T-ZG-U', 'jBCXbLTEdJg', 'mz4NffU6YUA', '5HjCg8p-GY8',
  '-I01e4_8RMY', 'JQUETH_KRIE', 'jiU_jmMqg_k', 'hrYb5_MKAog', 'CCr7m32p3nU',
  'zawirbJ8HNg', 'm4kh-dbLIH0', 'kxCoBODo-0E', 'iBE-TXhbAeg', 'EagnwR5EbgU',
  'tnYPdgXAeUY'
]);
let books=[],book=null,episode=null,visuals={version:1,books:{}};
function amazonUrl(b){const u=String(b.amazonUrl||'');return /^https:\/\/www\.amazon\.es\/s\?/i.test(u)?u:'https://www.amazon.es/s?i=stripbooks&k='+encodeURIComponent([b.title,b.author].filter(Boolean).join(' '))}
function graphicPath(b,ch){
  const entry=visuals.books&&visuals.books[b.slug];
  if(!entry) return null;
  const name=ch?ch.id:'libro';
  const base='./infografias/'+b.slug+'/'+name;
  const path=ch?entry.chapters&&entry.chapters[name]:entry.book;
  const revision=entry.revisions&&entry.revisions[name];
  if(typeof revision==='string' && revision.startsWith(base+'-') &&
     /^[a-f0-9]{12}\.png$/.test(revision.slice(base.length+1))) return revision;
  return path===base+'.png'?path:null;
}
function chapterSupplements(slug,id){
  const entry=visuals.books?.[slug];
  const images=entry?.chapterPages?.[id]?.supplements;
  if(!entry?.chapters?.[id] || !Array.isArray(images))return [];
  const prefix='./infografias/'+slug+'/'+id+'-';
  return images.filter(item=>item && /^[a-z0-9-]+$/.test(item.id) &&
    typeof item.title==='string' && typeof item.image==='string' &&
    item.image.startsWith(prefix+item.id+'-') &&
    /^[a-f0-9]{12}\.png$/.test(item.image.slice(prefix.length+item.id.length+1)));
}
function formatGraphicPosition(page,total){
  return 'Infografía '+(page+1)+' de '+total;
}
function bindGraphicArrows(gallery,previous,next,page,total,select){
  const multiple=total>1;
  gallery.classList.toggle('is-paged',multiple);
  const move=step=>{
    const target=page+step;
    if(target>=0&&target<total)select(target);
  };
  for(const [button,step] of [[previous,-1],[next,1]]){
    button.classList.toggle('hidden',!multiple);
    button.setAttribute('aria-disabled',String(page+step<0||page+step>=total));
    button.onclick=()=>move(step);
  }
  gallery.onkeydown=multiple?event=>{
    if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
    event.preventDefault();
    move(event.key==='ArrowLeft'?-1:1);
  }:null;
}
function bindGraphicPicker(picker,items,page,select){
  const multiple=items.length>1;
  picker.classList.toggle('hidden',!multiple);
  if(!multiple)return;
  if(picker.children.length!==items.length){
    picker.replaceChildren(...items.map(()=>{
      const button=el('button','graphic-choice');
      button.type='button';
      button.append(el('span','graphic-choice-number'),el('span'));
      return button;
    }));
  }
  items.forEach((item,index)=>{
    const button=picker.children[index];
    button.firstElementChild.textContent=index+1;
    button.lastElementChild.textContent=item.label||item.title;
    button.setAttribute('aria-current',String(index===page));
    button.onclick=()=>select(index);
  });
}
function openInfographic(items,firstPage=0,onPageChange){
  const dialog=el('dialog','image-lightbox');
  const close=el('button','button','Cerrar ✕');
  const image=el('img');
  const multiple=items.length>1;
  const title=el('p','graphic-position');
  const head=el('div','graphic-lightbox-head');
  const picker=el('nav','graphic-picker');
  picker.setAttribute('aria-label','Elegir infografía ampliada');
  const gallery=el('div','graphic-gallery');
  const previous=el('button','graphic-arrow','‹');
  const next=el('button','graphic-arrow','›');
  previous.type=next.type=close.type='button';
  previous.setAttribute('aria-label','Infografía anterior');
  next.setAttribute('aria-label','Infografía siguiente');
  title.setAttribute('role','status');
  title.classList.toggle('hidden',!multiple);
  head.append(title,close);
  gallery.append(previous,image,next);
  let page=firstPage;
  const show=target=>{
    page=target;
    const active=items[page];
    image.src=active.path;
    image.alt=active.alt;
    dialog.setAttribute('aria-label',active.title||'Infografía ampliada');
    if(multiple)title.textContent=formatGraphicPosition(page,items.length);
    bindGraphicArrows(gallery,previous,next,page,items.length,show);
    bindGraphicPicker(picker,items,page,show);
    dialog.scrollTop=0;
  };
  dialog.classList.toggle('is-paged',multiple);
  dialog.append(head,picker,gallery);
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{
    dialog.remove();
    if(page!==firstPage)onPageChange?.(page);
  });
  document.body.append(dialog);
  show(firstPage);
  dialog.showModal();
  close.focus();
}
function bookEvidenceGraphics(slug,evidence){
  if(slug!=='esto-no-existe')return [];
  const pages=Array.isArray(evidence)?evidence:[{
    id:'principales',image:evidence,label:'Cifras y casos',title:'Los datos detrás de la tesis'
  }];
  const prefix='./infografias/'+slug+'/datos-';
  return pages.filter(page=>page && typeof page.id==='string' && /^[a-z0-9-]+$/.test(page.id) &&
    typeof page.title==='string' && typeof page.label==='string' &&
    typeof page.image==='string' && page.image.startsWith(prefix+page.id+'-') &&
    /^[a-f0-9]{12}\.png$/.test(page.image.slice(prefix.length+page.id.length+1))
  ).map(page=>({
    path:page.image,title:page.title,label:page.label,
    alt:page.title+' · Esto no existe, de Juan Soto Ivars',
    filename:page.id==='principales'?'esto-no-existe-datos.png':'esto-no-existe-'+page.id+'.png'
  }));
}
function bookGraphics(b){
  const entry=visuals.books[b.slug];
  const prefix='./infografias/'+b.slug+'/';
  const volumes=Array.isArray(entry?.volumes)
    ? entry.volumes.filter(v=>v && /^tomo-[a-z0-9-]+$/.test(v.id) &&
      typeof v.image==='string' && v.image.startsWith(prefix) &&
      /^[a-zA-Z0-9_-]+[.]png$/.test(v.image.slice(prefix.length)))
    : [];
  const path=graphicPath(b,null);
  const editorial=editorialBookGraphics.has(b.slug);
  const overview=path?[{
    path,title:'El libro de un vistazo',label:'Panorama',
    alt:'Infografía de '+(editorial?'IDEA LAB':'NotebookLM')+': '+b.title,
    filename:editorial?'libro-infografia.png':'libro-notebooklm.png',
    credit:editorial?'Panorama editorial de IDEA LAB, revisado antes de su publicación.':'Infografía de NotebookLM generada a partir de las fuentes del libro, revisada antes de su publicación.'
  }]:[];
  const items=volumes.length?volumes.map(v=>({
    path:v.image,title:v.label||v.id,alt:'Infografía de '+b.title+' · '+(v.label||v.id),
    filename:v.id+'-notebooklm.png',credit:'Infografía de NotebookLM generada a partir de las fuentes del libro.'
  })):overview;
  items.push(...bookEvidenceGraphics(b.slug,entry?.evidence));
  return items;
}
function downloadGraphic(path,filename){
  const link=el('a');
  link.href=path;
  link.download=filename;
  document.body.append(link);
  link.click();
  link.remove();
}
function renderEpisodeGraphic(container,b,ch,download){
  const path=graphicPath(b,ch);
  if(path){
    const editorial=editorialEpisodeGraphics.has(ch.id);
    const img=el('img','notebooklm-image');
    img.src=path;
    img.alt='Infografía de '+(editorial?'IDEA LAB':'NotebookLM')+': '+ch.title;
    img.loading='lazy';
    img.addEventListener('click',()=>openInfographic([{path,alt:img.alt,title:ch.title}]));
    container.replaceChildren(img);
    download.textContent='↓ Descargar PNG';
    download.onclick=()=>downloadGraphic(path,ch.id+(editorial?'-infografia.png':'-notebooklm.png'));
    return true;
  }
  const svg=episodeGraphic(b,ch);
  container.replaceChildren(svg);
  download.textContent='↓ Esquema SVG';
  download.onclick=()=>downloadSvg(svg,'esquema-provisional-'+b.slug+'-'+ch.id+'.svg');
  return false;
}

const svgNS='http://www.w3.org/2000/svg';
function node(tag,attrs,par){let n=document.createElementNS(svgNS,tag);Object.entries(attrs||{}).forEach(([k,v])=>n.setAttribute(k,v));if(par)par.appendChild(n);return n}
function wrapWords(s,maxChars,maxLines){const words=String(s||'').replace(/\s+/g,' ').trim().split(' ');let out=[],line='';for(let word of words){if((line+' '+word).trim().length>maxChars&&line){out.push(line);line=word;}else line=(line+' '+word).trim()}if(line)out.push(line);if(out.length>maxLines){out=out.slice(0,maxLines);out[maxLines-1]=out[maxLines-1].replace(/[ .,;:]+$/,'')+'…'}return out}
function svgt(svg,s,x,y,opts={}){const a=node('text',{x,y,fill:opts.color||'#20384b','font-size':opts.size||17,'font-family':opts.serif?'Georgia,serif':'Arial,sans-serif','font-weight':opts.bold?'700':'400','text-anchor':opts.anchor||'start'},svg);const lines=wrapWords(s,opts.width||46,opts.lines||2);lines.forEach((line,i)=>{const t=node('tspan',{x,dy:i?((opts.size||17)*1.25):0},a);t.textContent=line});return a}
function svgInit(label){const svg=node('svg',{xmlns:svgNS,viewBox:'0 0 920 475',role:'img','aria-label':label},null);node('rect',{x:0,y:0,width:920,height:475,fill:'#fffefa'},svg);node('title',{},svg).textContent=label;return svg}
function shortTitle(s,max=72){s=String(s||'').trim();return s.length>max?s.slice(0,max-1)+'…':s}
function makeBookGraphic(b){const svg=svgInit('Infografía del libro '+b.title);const themes=keys[b.slug]||keywords(b.chapters.map(c=>c.description).join(' '),6);const points=[[32,147],[337,147],[642,147],[32,291],[337,291],[642,291]];
node('rect',{x:322,y:26,width:276,height:86,rx:14,fill:'#20384b'},svg);
svgt(svg,'MAPA DE IDEAS',460,48,{size:12,bold:true,color:'#efd0a3',anchor:'middle',width:30});
svgt(svg,b.title,460,78,{size:21,serif:true,color:'white',anchor:'middle',width:24,lines:2});
points.forEach((p,i)=>{let x=p[0],y=p[1],theme=themes[i]||'Concepto '+(i+1);
node('path',{d:'M 460 112 L '+(x+122)+' '+y,stroke:'#ccb58c','stroke-width':1.6,fill:'none'},svg);
node('rect',{x,y,width:246,height:107,rx:13,fill:i%2===0?'#f4eee4':'#e9eff0',stroke:'#d9d8d2'},svg);
node('circle',{cx:x+26,cy:y+27,r:13,fill:'#a4733e'},svg);
svgt(svg,String(i+1),x+26,y+32,{size:13,bold:true,color:'white',anchor:'middle',width:3});
svgt(svg,theme,x+18,y+63,{size:18,serif:true,width:22,lines:2});
});
node('line',{x1:30,y1:426,x2:890,y2:426,stroke:'#d9d8d2'},svg);
svgt(svg,b.author||'',32,451,{size:14,color:'#687681',width:51,lines:1});
svgt(svg,(b.chapters||[]).length+' episodios documentados',890,451,{size:14,color:'#a4733e',anchor:'end',width:40,lines:1});
return svg}
function sentences(s){return String(s||'').replace(/\s+/g,' ').split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ0-9])/).map(x=>x.trim()).filter(x=>x.length>23)}
function keywords(s,n){let words=norm(s).match(/[a-zñ]{5,}/g)||[];let counts=new Map();words.forEach(w=>{if(!stop.has(w)&&!/^capitulo/.test(w))counts.set(w,(counts.get(w)||0)+1)});return [...counts].sort((a,b)=>b[1]-a[1]).slice(0,n).map(x=>x[0])}
function episodeGraphic(b,ch){const svg=svgInit('Infografía del episodio '+ch.title);const desc=sentences(ch.description);const items=[desc[0]||ch.title,desc[1]||'Ideas y contexto presentados en el episodio.',desc[2]||desc[0]||ch.title];const labels=['01 · PUNTO DE PARTIDA','02 · DESARROLLO','03 · IDEA DESTACADA'];
svgt(svg,'MAPA DE LECTURA',30,38,{size:13,bold:true,color:'#a4733e'});
svgt(svg,shortTitle(ch.title,95),30,71,{size:21,serif:true,width:75,lines:2});
[30,334,638].forEach((x,i)=>{
 node('rect',{x,y:122,width:250,height:205,rx:14,fill:i===1?'#20384b':'#f2eee6'},svg);
 svgt(svg,labels[i],x+18,153,{size:12,bold:true,color:i===1?'#edd0a5':'#8d683c',width:27,lines:1});
 svgt(svg,items[i],x+18,192,{size:17,color:i===1?'#ffffff':'#20384b',width:26,lines:6});
 if(i<2){node('line',{x1:x+252,y1:226,x2:x+300,y2:226,stroke:'#a4733e','stroke-width':2.5},svg);node('path',{d:'M '+(x+294)+' 220 l 8 6 -8 6',fill:'none',stroke:'#a4733e','stroke-width':2.5},svg)}
});
const words=keywords(ch.title+' '+ch.description,4);
svgt(svg,'CONCEPTOS CLAVE',30,370,{size:12,bold:true,color:'#a4733e',width:30});
words.forEach((w,i)=>{let x=30+i*219;node('rect',{x,y:387,width:203,height:45,rx:22,fill:'#e8e2d6',stroke:'#d4c7b5'},svg);svgt(svg,w[0].toUpperCase()+w.slice(1),x+101,415,{size:16,anchor:'middle',width:20,lines:1})});
svgt(svg,'Síntesis visual automatizada desde la descripción del vídeo',30,460,{size:12,color:'#687681',width:70,lines:1});
return svg}
function downloadSvg(svg,file){if(!svg)return;const source=new XMLSerializer().serializeToString(svg);const url=URL.createObjectURL(new Blob([source],{type:'image/svg+xml;charset=utf-8'}));const a=el('a');a.href=url;a.download=file.replace(/[^a-z0-9-_.]/gi,'-');document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500)}
const romanNumbers={i:1,ii:2,iii:3,iv:4,v:5,vi:6,vii:7,viii:8,ix:9,x:10,xi:11,xii:12};
function chapterNumber(value){return romanNumbers[value]||Number(value)||null}
function chapterReference(b,ch){
  const suffix=ch.title.startsWith(b.title+' — ')?ch.title.slice(b.title.length+3):ch.title;
  const text=norm(suffix);
  const marker=b.slug==='1984'?'parte':b.slug==='utopia'?'libro':null;
  const section=marker&&text.match(new RegExp('\\b'+marker+' (primero|segundo|[ivx]+|[0-9]+)\\b'));
  const part=section?({primero:1,segundo:2}[section[1]]||chapterNumber(section[1])||0):0;
  const content=section?text.slice(section.index+section[0].length):text;
  const match=content.match(/\bcap(?:itulo(?:s)?)?\b[. :–-]*([ivx]+|[0-9]+)\b(?:\s*(?:a|al|[–-])\s*([0-9]+)\b)?/);
  const sapiens=b.slug==='sapiens'&&text.match(/sapiens[ .:\-]+([0-9]+)\b/);
  const number=chapterNumber(match?.[1]||sapiens?.[1])||ch.number||null;
  const end=chapterNumber(match?.[2])||number;
  return {number,end,order:number?part*1000+number:part?part*1000:/\b(?:introduccion|prologo)\b/.test(text)?0:Infinity};
}
function chapterLabel(b,ch){
  const {number,end}=chapterReference(b,ch);
  return number?(end!==number?number+'–'+end:String(number)):'';
}
function montecristoCatalogAudit(b){
  if(b.slug!=='conde-montecristo')return '';
  const found=new Map();let max=0;
  for(const ch of b.chapters){
    const {number,end}=chapterReference(b,ch);
    if(!number||end<number||end-number>20)continue;
    for(let k=number;k<=end;k++)found.set(k,(found.get(k)||0)+1);
    max=Math.max(max,end);
  }
  const missing=[],repeated=[];
  for(let k=1;k<=max;k++){
    const n=found.get(k);
    if(!n)missing.push(k);
    else if(n>1)repeated.push(k);
  }
  const notes=[];
  if(missing.length)notes.push('Sin vídeo identificado para los capítulos '+missing.join(', ')+'.');
  if(repeated.length)notes.push('Hay más de un vídeo para el capítulo '+repeated.join(', ')+'.');
  return notes.join(' ');
}
function sortChapters(b){
  return [...b.chapters].sort((a,d)=>chapterReference(b,a).order-chapterReference(b,d).order||
    (a.date||'').localeCompare(d.date||'')||a.title.localeCompare(d.title,'es'));
}
function showLanding(){book=null;episode=null;$('reader').classList.remove('active');$('landing').classList.remove('hidden');window.scrollTo({top:0,behavior:'smooth'})}
function searchResults(){let q=norm($('search').value.trim()),t=$('topic-filter').value;return books.filter(b=>(!t||b.topic===t)&&(!q||norm([b.title,b.author,b.topic,...b.chapters.map(c=>c.title+' '+c.description)].join(' ')).includes(q)))}
function renderCards(){let arr=searchResults();$('results').textContent=arr.length+' obras · '+arr.reduce((n,b)=>n+b.chapters.length,0)+' vídeos';const grid=$('books');grid.replaceChildren();arr.forEach((b)=>{const card=el('div','book'),bt=el('button','book-open');bt.type='button';const c=el('div','cover');c.append(el('span','series','BIBLIOTECA DE MONTECRISTO'),el('div','cover-title',b.title),el('span','cover-author',b.author||'Autor no indicado'));const info=el('div','book-info');info.append(el('strong','',b.title),el('span','meta',b.author||''),el('span','pill',b.chapters.length+' VÍDEOS · '+b.topic));bt.append(c,info);bt.addEventListener('click',()=>showBook(b));const shop=el('a','amazon-card-link','Ver ediciones en Amazon ↗');shop.href=amazonUrl(b);shop.target='_blank';shop.rel='noopener noreferrer';shop.setAttribute('aria-label','Ver ediciones de '+b.title+' en Amazon España');card.append(bt,shop);grid.append(card)});$('status').classList.toggle('hidden',!!arr.length);if(!arr.length)$('status').textContent='No hay libros que coincidan con la búsqueda.'}
function videoThumb(ch){const id=ch.id;return 'https://i.ytimg.com/vi/'+encodeURIComponent(id)+'/hqdefault.jpg'}
let bookGraphicPage=0;
function renderBookInfographic(b,page=0,items=bookGraphics(b)){
  bookGraphicPage=page;
  const active=items[page];
  const multiple=items.length>1;
  const wrap=$('book-graphic');
  const caption=$('book-graphic-caption');
  const download=$('download-book');
  const position=$('book-graphic-position');
  const gallery=$('book-graphic-gallery');
  $('book-graphic-title').textContent=active?.title||'El libro de un vistazo';
  $('book-graphic-catalogue').classList.toggle('hidden',!multiple);
  $('book-graphic-total').textContent=multiple?items.length+' infografías':'';
  position.textContent=multiple?formatGraphicPosition(page,items.length):'';
  caption.classList.toggle('hidden',!!active&&!active.credit);

  const select=next=>{
    const section=$('book-visuals');
    renderBookInfographic(b,next,items);
    if(section.getBoundingClientRect().top<0)section.scrollIntoView({block:'start'});
  };
  bindGraphicArrows(gallery,$('book-graphic-prev'),$('book-graphic-next'),page,items.length,select);
  bindGraphicPicker($('book-graphic-picker'),items,page,select);

  if(!active){
    const svg=makeBookGraphic(b);
    wrap.replaceChildren(svg);
    caption.textContent='Esquema provisional creado a partir de las descripciones del canal.';
    download.textContent='↓ Esquema SVG';
    download.onclick=()=>downloadSvg(svg,'esquema-provisional-'+b.slug+'-libro.svg');
    return;
  }
  const open=el('button','book-graphic-open');
  open.type='button';
  open.setAttribute('aria-label','Ampliar la infografía: '+active.title);
  const img=el('img','notebooklm-image');
  img.src=active.path;
  img.alt=active.alt;
  img.loading='lazy';
  open.append(img);
  open.onclick=()=>openInfographic(items,page,next=>{
    select(next);
    wrap.querySelector('button').focus({preventScroll:true});
  });
  wrap.replaceChildren(open);
  caption.textContent=active.credit?active.credit+' Haz clic para ampliar.':'';
  download.textContent='↓ Descargar PNG';
  download.onclick=()=>downloadGraphic(active.path,active.filename);
}
function showBook(b,videoId=null){book=b;episode=null;$('landing').classList.add('hidden');$('reader').classList.add('active');$('book-title').textContent=b.title;$('book-topic').textContent=b.topic;$('book-subtitle').textContent=(b.author||'')+' · '+b.chapters.length+' vídeos documentados';const p=$('playlist-link');p.classList.toggle('hidden',!b.playlist);if(b.playlist)p.href=b.playlist;const amazon=$('amazon-book-link');amazon.href=amazonUrl(b);renderBookInfographic(b);
const nav=$('chapter-list');nav.replaceChildren(el('h2','', 'Vídeos del canal · '+b.chapters.length));if(b.slug==='conde-montecristo'){nav.append(el('p','meta','La numeración corresponde a los capítulos del libro, no a la posición en YouTube.'));const audit=montecristoCatalogAudit(b);if(audit)nav.append(el('p','meta',audit))}let chs=sortChapters(b);chs.forEach(ch=>{let btn=el('button','episode-row'),num=el('span','episode-n',chapterLabel(b,ch)),col=el('span');num.setAttribute('aria-hidden','true');col.append(el('strong','',shortTitle(ch.title,105)));col.append(el('small','',ch.date?new Date(ch.date).toLocaleDateString('es-ES',{day:'2-digit',month:'short',year:'numeric'}):'Ver capítulo'));btn.append(num,col);btn.addEventListener('click',()=>showEpisode(ch));btn.dataset.episode=ch.id;nav.append(btn)});const selected=chs.find(ch=>ch.id===videoId);
if(selected){
  showEpisode(selected);
  const current=nav.querySelector('[aria-current="true"]');
  if(current)nav.scrollTop+=current.getBoundingClientRect().top-nav.getBoundingClientRect().top-(nav.clientHeight-current.clientHeight)/2;
  $('episode').scrollIntoView({block:'start'});
  if(location.hash==='#infografia-capitulo' && graphicPath(b,selected)){
    const image=$('episode').querySelector('.chapter-visual .notebooklm-image');
    image?.click();
  }
}else{
  if(chs.length)showEpisode(chs[0]);
  window.scrollTo({top:0,behavior:'smooth'});
}
}
function showEpisode(ch){episode=ch;document.querySelectorAll('.episode-row').forEach(b=>{let active=b.dataset.episode===ch.id;b.classList.toggle('active',active);b.setAttribute('aria-current',active?'true':'false')});const area=$('episode');area.replaceChildren();area.append(el('span','eyebrow','VÍDEO ORIGINAL DEL CANAL'),el('h2','',ch.title));const video=el('div','video-box'),thumbnail=el('img');thumbnail.src=videoThumb(ch);thumbnail.alt='Miniatura del vídeo';thumbnail.loading='lazy';const play=el('button','play');play.type='button';play.setAttribute('aria-label','Reproducir el vídeo de YouTube');play.append(el('span','','▶'));play.addEventListener('click',()=>{const fr=el('iframe');fr.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(ch.id)+'?autoplay=1';fr.title=ch.title;fr.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';fr.allowFullscreen=true;fr.referrerPolicy='strict-origin-when-cross-origin';video.replaceChildren(fr)});video.append(thumbnail,play);area.append(video);
const bar=el('div','episode-toolbar');const meta=el('span','meta',ch.date?new Date(ch.date).toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'}):'Vídeo del canal');const link=el('a','button small','Abrir en YouTube ↗');link.href=ch.url;link.target='_blank';link.rel='noopener noreferrer';bar.append(meta,link);area.append(bar);
area.append(el('span','eyebrow','DESCRIPCIÓN ORIGINAL'));const desc=el('div','description',ch.description||'Este vídeo no tiene descripción publicada en los metadatos consultados.');area.append(desc);if((ch.description||'').length>520){const more=el('button','text-expand','Leer descripción completa');more.addEventListener('click',()=>{desc.classList.toggle('expanded');more.textContent=desc.classList.contains('expanded')?'Mostrar menos':'Leer descripción completa'});area.append(more)}
const visual=el('div','chapter-visual');
area.append(visual);
renderEpisodeInfographic(visual,ch);
if(!graphicPath(book,ch)) void refreshInfographics();
}
const expandedNotebookGraphics = new Set([
  'KRle8cwdesE', 'JDBc-CWyqYY', '5xfWXkQMgzI', 'wiDqdxhIaDo', 'kR4NFU3o0BI', '1JSxcCbVXTM',
  'cGDxQh68e_k', 'oVMG6QzBK64', 'NGOviNtX1WU', '0tBaF1xSn_k', '0kIC9eByrOs'
]);
function renderEpisodeInfographic(visual,ch){
const supplements=chapterSupplements(book.slug,ch.id);
if(supplements.length && graphicPath(book,ch)){
  renderEpisodeGallery(visual,book,ch,supplements);
  return;
}
visual.replaceChildren();const line=el('div','section-head');line.style.marginTop='24px';line.append(el('h3','','Infografía del capítulo'));const dl=el('button','button small','↓ Descargar infografía');dl.type='button';line.append(dl);const shell=el('div','graphic-shell');const published=renderEpisodeGraphic(shell,book,ch,dl);
let credit='Infografía elaborada con las fuentes de NotebookLM y revisada antes de publicarse.';
if(editorialEpisodeGraphics.has(ch.id)) credit='Infografía editorial de IDEA LAB, revisada para este episodio.';
if(expandedNotebookGraphics.has(ch.id)) credit='Ilustración de NotebookLM con lectura ampliada de IDEA LAB.';
visual.append(line,el('p','sub',published?credit+' Haz clic para ampliar.':'Esquema provisional derivado de la descripción del vídeo; pendiente de infografía basada en las fuentes del capítulo.'),shell);
}
function renderEpisodeGallery(visual,b,ch,supplements){
  const primary=visuals.books[b.slug].chapterPages[ch.id];
  const items=[{path:graphicPath(b,ch),title:primary.title||ch.title,filename:ch.id+'-infografia.png'},
    ...supplements.map(item=>({path:item.image,title:item.title,filename:ch.id+'-'+item.id+'.png'}))
  ].map(item=>({...item,alt:item.title+' · '+ch.title}));

  const catalogue=el('div','graphic-catalogue');
  const catalogueHead=el('div','graphic-catalogue-head');
  const position=el('p','graphic-position');
  position.setAttribute('role','status');
  catalogueHead.append(el('strong','',items.length+' infografías del capítulo'),position);
  const picker=el('nav','graphic-picker');
  picker.setAttribute('aria-label','Elegir infografía del capítulo');
  catalogue.append(catalogueHead,picker);

  const line=el('div','section-head');
  const heading=el('h3');
  const download=el('button','button small','↓ Descargar PNG');
  download.type='button';
  line.append(heading,download);
  const gallery=el('div','graphic-gallery chapter-gallery');
  const previous=el('button','graphic-arrow','‹');
  const next=el('button','graphic-arrow','›');
  previous.type=next.type='button';
  previous.setAttribute('aria-label','Infografía anterior');
  next.setAttribute('aria-label','Infografía siguiente');
  const shell=el('div','graphic-shell');
  const open=el('button','book-graphic-open');
  open.type='button';
  const image=el('img','notebooklm-image');
  image.loading='lazy';
  open.append(image);
  shell.append(open);
  gallery.append(previous,shell,next);

  function show(page){
    const active=items[page];
    heading.textContent=active.title;
    position.textContent=formatGraphicPosition(page,items.length);
    image.src=active.path;
    image.alt=active.alt;
    open.setAttribute('aria-label','Ampliar la infografía: '+active.title);
    open.onclick=()=>openInfographic(items,page,show);
    download.onclick=()=>downloadGraphic(active.path,active.filename);
    bindGraphicArrows(gallery,previous,next,page,items.length,show);
    bindGraphicPicker(picker,items,page,show);
  }
  visual.replaceChildren(catalogue,line,gallery);
  show(0);
}
let infographicsRefresh;
let lastInfographicsCheck=0;
function refreshInfographics(verifyCentral=false){
  if(infographicsRefresh) return infographicsRefresh;
  if(!verifyCentral && Date.now()-lastInfographicsCheck<15000) return Promise.resolve();
  infographicsRefresh=(async()=>{
    try{
      let index,origin='producer_fallback';
      if(verifyCentral && window.IdeaLabInfographics){
        const selected=await window.IdeaLabInfographics.select(fetch.bind(window),window.crypto&&window.crypto.subtle);
        ({index,origin}=selected);
      }else{
        const response=await fetch('./infografias/index.json',{cache:'no-store'});
        if(!response.ok) throw Error('HTTP '+response.status);
        index=await response.json();
        if(JSON.stringify(index)===JSON.stringify(visuals)){
          origin=document.documentElement.dataset.infographicsOrigin || origin;
        }
      }
      if(!index || index.version!==1 || !index.books || typeof index.books!=='object' || Array.isArray(index.books)){
        throw Error('Índice de infografías no válido');
      }
      lastInfographicsCheck=Date.now();
      document.documentElement.dataset.infographicsOrigin=origin;
      const previousBookItems=book && bookGraphics(book);
      const previousEpisodeGraphics=episode && [graphicPath(book,episode),chapterSupplements(book.slug,episode.id)];
      visuals=index;
      const imageCount=Object.entries(visuals.books||{}).reduce((sum,[slug,block])=>{
        const supplements=Object.keys(block.chapterPages||{}).reduce((count,id)=>count+chapterSupplements(slug,id).length,0);
        return sum+(typeof block.book==='string'?1:0)+Object.keys(block.chapters||{}).length+
          supplements+bookEvidenceGraphics(slug,block.evidence).length+(Array.isArray(block.volumes)?block.volumes.length:0);
      },0);
      $('infographic-count').textContent=imageCount;
      if(book){
        const items=bookGraphics(book);
        if(JSON.stringify(previousBookItems)!==JSON.stringify(items)){
          renderBookInfographic(book,Math.min(bookGraphicPage,Math.max(0,items.length-1)),items);
        }
      }
      if(episode && JSON.stringify(previousEpisodeGraphics)!==JSON.stringify([graphicPath(book,episode),chapterSupplements(book.slug,episode.id)])){
        renderEpisodeInfographic(document.querySelector('#episode .chapter-visual'),episode);
      }
    }catch(error){
      console.warn('Infografías publicadas no disponibles:',error);
    }
  })().finally(()=>{infographicsRefresh=undefined});
  return infographicsRefresh;
}
async function start(){try{const res=await fetch('./catalogo.json',{cache:'no-store'});if(!res.ok)throw Error('HTTP '+res.status);let data=await res.json();if(window.IdeaLabLibraryMetadata){const chosen=await window.IdeaLabLibraryMetadata.select(data,fetch.bind(window),window.crypto&&window.crypto.subtle);data=chosen.catalog;document.documentElement.dataset.libraryMetadataOrigin=chosen.origin}else{document.documentElement.dataset.libraryMetadataOrigin='producer_fallback'}if(!Array.isArray(data.books))throw Error('Formato del catálogo no válido');books=data.books.filter(b=>b&&b.title&&Array.isArray(b.chapters)).map(b=>({...b,chapters:b.chapters.filter(c=>c&&c.id&&c.title)}));await refreshInfographics(true);$('book-count').textContent=books.length;$('video-count').textContent=books.reduce((n,b)=>n+b.chapters.length,0);let topics=[...new Set(books.map(b=>b.topic))].sort((a,b)=>a.localeCompare(b,'es'));topics.forEach(t=>{let op=el('option','',t);op.value=t;$('topic-filter').append(op)});renderCards();const params=new URLSearchParams(location.search);const slug=params.get('libro');if(slug){const match=books.find(b=>b.slug===slug);if(match)showBook(match,params.get('video'))}}catch(err){$('status').textContent='No se pudo cargar el catálogo público. Vuelve a intentar abrir la página en unos instantes.';$('status').classList.remove('hidden');$('results').textContent='Catálogo no disponible';console.error('Biblioteca:',err)}}
$('search').addEventListener('input',renderCards);$('topic-filter').addEventListener('change',renderCards);$('back-to-grid').addEventListener('click',showLanding);
document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState==='visible' && books.length) void refreshInfographics();
});
window.addEventListener('pageshow',event=>{
  if(event.persisted && books.length) void refreshInfographics();
});
start();
})();
