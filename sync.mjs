import {products} from './netlify/functions/products.mjs'
import {writeFile} from 'node:fs/promises'
const rows=await products()
if(new Set(rows.map(r=>r[0])).size!==rows.length)throw Error('重複品號，暫停發布')
await writeFile('public/products.json',JSON.stringify(rows))
console.log(rows.length,'筆商品')
