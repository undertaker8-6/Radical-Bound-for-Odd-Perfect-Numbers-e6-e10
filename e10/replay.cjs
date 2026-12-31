'use strict'
// Usage from the repository root: node e10/replay.cjs [--emit | --id KEY]
// --emit regenerates the table even if e10-labels.csv has been removed.
const fs=require('node:fs')
const path=require('node:path')
const assert=require('node:assert/strict')
const {entries,entrance}=require('./preliminary.cjs')
const {classify}=require('./screens.cjs')
const {posCount,shape}=require('./allocations.cjs')
const header='id,lambda,h,c,K,k,i,U,source,status'
const args=process.argv.slice(2)
const emit=args[0]==='--emit'
const key=args[0]==='--id'?args[1]:null
if (!(args.length===0 || (emit && args.length===1) || (key && args.length===2)))
  throw Error('usage: node e10/replay.cjs [--emit | --id KEY]')

const seen=new Set(), results=new Map()
const earlier={double:0,single:0,cross:0,input:0}
const counts={'screen-1':0,'screen-2':0,open:0}
let details
for (const p of entries()) {
  if(key && p.id!==key) continue
  assert(!seen.has(p.id),'duplicate '+p.id)
  seen.add(p.id)
  const e=entrance(p)
  earlier[e]++
  if (e!=='input') continue
  const result=classify(p)
  const row=[p.id,p.lam,p.h,p.c,p.K,p.k,p.i,p.U,p.src[0],result.status].join(',')
  counts[result.status]++
  results.set(p.id,row)
  if(key) {
    details={row,...result}
    if(result.status==='open'){
      details.unresolvedShapes=Array.from(shape(p),q=>({shape:q.sh,tail:q.skip}))
    }
    break
  }
}
if(key && !results.has(key))throw Error('not in the 139 type-0 inputs: '+key)
if(!key){
  assert.equal(seen.size,630)
  assert.deepEqual(earlier,{double:312,single:173,cross:6,input:139})
  assert.deepEqual(counts,{'screen-1':98,'screen-2':18,open:23})
}
if(emit) {
  console.log(header)
  for (const row of results.values()) console.log(row)
} else {
  // Open the published inventory only after generating the requested results.
  const file=path.join(__dirname,'..','e10-labels.csv')
  const rows=fs.readFileSync(file,'utf8').trimEnd().split(/\r?\n/)
  assert.equal(rows.shift(),header)
  const ref=new Map(rows.map(r=>[r.split(',')[0],r]))
  assert.equal(rows.length,139)
  assert.equal(ref.size,139,'duplicate published id')
  for (const [id,row] of results) assert.equal(row,ref.get(id),id+' differs from CSV')
  if(key)console.log(JSON.stringify(details,null,2))
  else {
    console.log('Type 0:',seen.size,earlier)
    console.log('Compared all fields for',results.size,'labels:',counts)
  }
  const [negative,zero]=posCount()
  console.log('Certified leaves (negative, zero slack):',negative,zero)
}
