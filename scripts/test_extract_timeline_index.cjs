const {test} = require('node:test');
const assert = require('node:assert/strict');
const {extract} = require('./extract_timeline_index.cjs');

test('preserva fracciones y solo exporta identificador y fechas',()=>{
  const result = extract({version:2,items:[{id:'h-ABC12',y:-538800000,e:2013.304,t:'texto protegido',d:'descripción'}]});
  assert.deepEqual(result.items,[{id:'h-ABC12',y:-538800000,e:2013.304}]);
  assert.equal(result.quality,'imported_not_generally_verified');
});
test('rechaza duplicados y entradas inválidas',()=>{
  for (const items of [[{id:'p-1',y:2},{id:'p-1',y:3}],[{id:'../x',y:1}],[{id:'p-1',y:2,e:1}],[{id:'p-1',y:NaN}]]) {
    assert.throws(()=>extract({version:2,items}));
  }
});
if (process.env.TIMELINE_DATA) test('cada fecha coincide con el archivo productor completo',()=>{
  const input = JSON.parse(require('node:fs').readFileSync(process.env.TIMELINE_DATA, 'utf8'));
  const rows = extract(input).items;
  assert.equal(rows.length, input.items.length);
  rows.forEach((row, i) => {
    assert.equal(row.id, input.items[i].id);
    assert.equal(row.y, input.items[i].y);
    assert.equal(Object.hasOwn(row,'e'), Object.hasOwn(input.items[i],'e'));
    if (Object.hasOwn(row,'e')) assert.equal(row.e, input.items[i].e);
  });
});
