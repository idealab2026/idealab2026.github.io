import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const script = readFileSync(new URL("../audiencia-v1.js",import.meta.url),"utf8");
const root = "https://idealab2026.github.io";
function run(path,options={}) {
  const events=[],listeners={}, record=(k,f)=>listeners[k]=f;
  const document={visibilityState:"visible",referrer:options.from||"",addEventListener:record};
  const window={navigation:{addEventListener:record}};
  window.top=options.child?{}:window;
  const location=new URL(path,root);
  const c=vm.createContext({window,location,URL,URLSearchParams,document,
    navigator:{userAgent:"Mobile",...options.agent},
    performance:{getEntriesByType:()=>[{type:options.type||"navigate"}]},
    fetch:async(url,params)=>{events.push({url,...params})}});
  vm.runInContext(script,c); vm.runInContext(script,c);
  listeners.visibilitychange?.();
  return {events,change(search){location.search=search;listeners.currententrychange()}};
}
test("Una carga, un código. Nunca envía URLs, búsqueda ni datos personales",()=>{
  const {events}=run("/la-telarana/?buscar=privado#cuenta",{from:"https://t.co/privado"});
  assert.equal(events.length,1);
  const e=events[0];
  assert.equal(e.body,"IL1.1.0.3.1"); assert.equal(e.method,"POST");
  assert.match(e.url,/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/);
  assert.equal(e.credentials,"omit");assert.equal(e.referrerPolicy,"no-referrer");
  assert.ok(!JSON.stringify(e).includes("privado"));
  assert.doesNotMatch(script,/document\.cookie|localStorage|sessionStorage|indexedDB|sendBeacon/);
});
test("Cobertura de las webs y procedencias",()=>{
  for(const [path,key] of Object.entries({"/":"0.0","/la-telarana/fuentes/":"1.1","/la-telarana/ideas/":"2.0",
    "/biblioteca-montecristo/?libro=libro":"3.1","/linea-historia/":"4.0","/dashboard-gobierno/":"5.0",
    "/dashboard-gobierno/finanzas-publicas.html":"5.1","/dashboard-gobierno/nueva.html":"5.10",
    "/laboratorio-cuantitativo/reports/META/index.html":"6.2","/laboratorio-cuantitativo/midas-ai/":"6.7",
    "/psicohistoria/?view=futures":"7.1","/arquitectura/":"8.0","/icsa/":"9.0"})) {
    assert.equal(run(path,{from:root+"/"}).events[0].body,"IL1."+key+".0.1");
  }
  assert.equal(run("/",{type:"reload"}).events[0].body,"IL1.0.0.0.1");
  assert.equal(run("/?il_prueba=1",{agent:{webdriver:true}}).events[0].body,"ILQ.0.0.1.1");
});
test("Solo vistas públicas, sin automatismos, iframes ni señales de exclusión",()=>{
  for(const p of ["/la-telarana/lectura/f91-03/","/laboratorio-cuantitativo/private-paper.html",
    "/laboratorio-cuantitativo/private-theses.html","/psicohistoria/trabajo.html","/otra/","/?token=privado","https://example.net/"])
    assert.equal(run(p).events.length,0);
  for(const op of [{child:true},{agent:{webdriver:true}},{agent:{doNotTrack:"1"}},{agent:{globalPrivacyControl:true}}])
    assert.equal(run("/",op).events.length,0);
});
test("Las pestañas cambian de sección sin duplicar la entrada",()=>{
  const page=run("/laboratorio-cuantitativo/");
  page.change("?view=theses");page.change("?view=theses&list=all");page.change("?view=competition");
  assert.deepEqual(page.events.map(e=>e.body),["IL1.6.0.1.1","IL1.6.1.0.1","IL1.6.3.0.1"]);
});
