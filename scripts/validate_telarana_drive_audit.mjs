import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const path='la-telarana/progreso-fuentes.json';
const current=JSON.parse(fs.readFileSync(path,'utf8'));
const base=process.argv[2];
const hex=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
function coverage(row){
 const a=row.analysisCoverage||{};
 return {strict:a.strictAudit?.reviewedSegments||0,timed:(a.timedTextAudit?.reviewedRanges||[]).reduce((n,r)=>n+Math.max(0,r[1]-r[0]),0),text:(a.textAudit?.reviewedRanges||[]).reduce((n,r)=>n+Math.max(0,r[1]-r[0]),0),temporal:row.sequentialReview?.nextStartSec||0};
}
function validate(row){
 const a=row.canonicalDriveReview,s=row.analysisCoverage?.strictAudit,t=row.analysisCoverage?.textAudit;
 assert(a&&a.version===1&&a.source==='IDEA_LAB_DRIVE_CANONICAL'&&a.readbackVerified===true&&hex(a.sha256)&&a.hashBasis==='texto_UTF8_devuelto_por_Drive','F'+row.order+': falta lectura canónica de Drive');
 assert(['caption_segments','characters'].includes(a.unit)&&Number.isSafeInteger(a.totalUnits)&&a.totalUnits>0&&Array.isArray(a.batches),'F'+row.order+': unidad o extensión inválida');
 let end=0;
 for(const b of a.batches){
  assert(Number.isSafeInteger(b.start)&&Number.isSafeInteger(b.end)&&b.start===end&&b.end>b.start&&b.end<=a.totalUnits&&hex(b.sha256)&&/^\d{4}-\d{2}-\d{2}$/.test(b.readAt||'')&&b.method?.length>10&&b.findings?.length>10,'F'+row.order+': lote sin evidencia o rango discontinuo');
  end=b.end;
 }
 if(a.unit==='caption_segments'&&!s&&end===0){
  const check=a.ingestionCheck;
  assert(check&&hex(check.sha256)&&/^\d{4}-\d{2}-\d{2}$/.test(check.checkedAt||'')&&check.method?.length>10&&check.result?.length>10,'F'+row.order+': falta comprobación de ingestión');
  assert(row.tracking?.transcriptContentImported===true&&row.tracking?.timecodedTranscriptSegments===a.totalUnits&&row.tracking?.timecodedTranscriptSha256===a.sha256,'F'+row.order+': transcripción recuperada sin trazabilidad');
  assert(row.analysisCoverage?.percent===0&&!row.analysisCoverage?.timedTextAudit&&!row.analysisCoverage?.textAudit,'F'+row.order+': análisis declarado sin lotes auditados');
  return 0;
 }
 if(a.unit==='caption_segments'){
  assert(s&&s.sha256===a.sha256&&row.tracking?.timecodedTranscriptSha256===a.sha256&&s.totalSegments===a.totalUnits&&row.tracking.timecodedTranscriptSegments===a.totalUnits&&s.reviewedSegments===end&&s.textCoverage===Math.round(10000*end/a.totalUnits)/100,'F'+row.order+': cobertura estricta distinta de lectura canónica');
  assert.deepEqual(s.reviewedRanges,a.batches.map(b=>[b.start,b.end]));
  if(s.strictComplete===true)assert(end===a.totalUnits&&s.audioVerified===true&&s.fullEditorialQA===true);
 }else{
  assert(t&&t.sha256===a.sha256&&t.totalCharacters===a.totalUnits,'F'+row.order+': auditoría de caracteres inválida');
  assert.deepEqual(t.reviewedRanges,a.batches.map(b=>[b.start,b.end]));
 }
 return end;
}
for(const row of current.sourceCatalog.entries)if(row.canonicalDriveReview)validate(row);
if(base&&/^[a-f0-9]{40}$/.test(base)&&!/^0+$/.test(base)){
 const old=JSON.parse(execFileSync('git',['show',base+':'+path],{encoding:'utf8',maxBuffer:20*1024*1024}));
 const prev=new Map(old.sourceCatalog.entries.map(r=>[r.order,r]));
 for(const row of current.sourceCatalog.entries){
  const before=prev.get(row.order)||{},a=coverage(row),b=coverage(before);
  const advanced=Object.keys(a).some(k=>a[k]>b[k]);
  if(before.canonicalDriveReview)assert(row.canonicalDriveReview,'F'+row.order+': borrado de trazabilidad canónica');
  if(advanced){
   const end=validate(row);
   assert(end>0,'F'+row.order+': no hay texto realmente auditado');
   if(a.temporal>b.temporal)assert(row.canonicalDriveReview.batches.at(-1)?.endSec>=a.temporal,'F'+row.order+': avance temporal sin conciliación de Drive');
   if(before.canonicalDriveReview){
    const oldAudit=before.canonicalDriveReview,newAudit=row.canonicalDriveReview;
    if(oldAudit.sha256===newAudit.sha256)assert.deepEqual(newAudit.batches.slice(0,oldAudit.batches.length),oldAudit.batches,'F'+row.order+': se alteraron lotes ya certificados');
    assert(newAudit.batches.length>oldAudit.batches.length||newAudit.sha256!==oldAudit.sha256,'F'+row.order+': progreso sin nuevo lote de Drive');
   }
  }
 }
}
console.log('OK: procedencia canónica, rangos y cobertura coherentes');
