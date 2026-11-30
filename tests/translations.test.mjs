import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const source=readFileSync(new URL('../lib/translations.ts',import.meta.url),'utf8')
test('English and French navigation have six translated labels',()=>{
 const en=source.match(/nav: \[([^\]]+)\]/g)
 assert.equal(en?.length,2)
 for(const entry of en ?? [])assert.equal((entry.match(/'/g)??[]).length,12)
})
test('Translations include the key hero calls to action',()=>{
 for(const key of ['work','resume','connect','subtitle','projects','experience']) {
  assert.equal((source.match(new RegExp('\\b'+key+':','g'))??[]).length,2)
 }
})
