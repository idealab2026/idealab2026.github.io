/* Solo fechas e identificadores del archivo público; sin textos ni documentos. */
const fs = require('node:fs');
const assert = require('node:assert/strict');

function extract(data) {
  assert(data && data.version === 2 && Array.isArray(data.items), 'Origen desconocido');
  const ids = new Set();
  const items = data.items.map(item => {
    const allowed = /^(?:[a-z]-\d+(?:-\d+)?|[hb]-[A-Z]{1,3}\d+|vaticano-267-leon-xiv|geo-(?:paleozoico|mesozoico|cenozoico)-ics2026)$/;
    assert(item && typeof item.id === 'string' && allowed.test(item.id) && !ids.has(item.id), 'ID inválido o repetido');
    ids.add(item.id);
    assert(typeof item.y === 'number' && Number.isFinite(item.y) && Math.abs(item.y) <= 1e9, 'Fecha inválida');
    const result = {id:item.id, y:item.y};
    if (Object.hasOwn(item, 'e')) {
      assert(typeof item.e === 'number' && Number.isFinite(item.e) && item.e >= item.y && Math.abs(item.e) <= 1e9, 'Fin inválido');
      result.e = item.e;
    }
    return result;
  });
  assert(items.length > 0, 'Índice vacío');
  return {schema:'idealab.timeline.dates.v1', quality:'imported_not_generally_verified', items};
}

if (require.main === module) {
  assert.equal(process.argv.length, 4, 'Uso: node extract-index.cjs origen.json destino.json');
  const result = extract(JSON.parse(fs.readFileSync(process.argv[2], 'utf8')));
  fs.writeFileSync(process.argv[3], JSON.stringify(result, null, 2) + '\n');
  console.log('Índice cronológico:', result.items.length, 'referencias sin textos');
}
module.exports = {extract};
