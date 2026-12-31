'use strict'
const assert=require('node:assert/strict')
const rows=['01','02','10','11','12','13','20','21','22','31']
function* parts(i,b,start=0,sofar=[]){
 if(i<0 || b<0)return
 if(!i&&!b){yield sofar;return}
 for(let n=start;n<rows.length;n++){
    const a=rows[n]
    if((a[0]==0||a[1]==0)&&sofar.some(t=>a[0]==0&&t[0]==0||a[1]==0&&t[1]==0))continue
    if(a[0]*a[1]>1&&sofar.some(t=>t[0]*t[1]>1))continue
    if(a==='11'&&sofar.filter(t=>t===a).length===2)continue
    yield* parts(i-a[0],b-a[1],n,[...sofar,a])
 }
}
const det=([a,b],[c,d])=>Math.abs(a*d-b*c)
const gcd=(a,b)=>b?gcd(b,a%b):a
const pairs=[],other=new Set()
let longer=0,checks=0
for(const [k,kz] of [[0,0],[1,0],[0,1]]){
 for(const a of parts(3-kz,3-k)){
   if(a.length<=2){pairs.push(k+''+kz+' '+a.join('.'));continue}
   longer++
   for(let h=0;h<8;h++){
     const v=a.slice(0,3).map((t,i)=>[+t[0],(h>>i&1?1:-1)*t[1]])
     const c=v.map((_,i)=>det(v[(i+1)%3],v[(i+2)%3]))
     if(c.includes(0))continue
     checks++
     const g=c.reduce(gcd),r=c.map(x=>x/g)
     if(r.filter(x=>x%2).length===1)continue
     if(['111','112'].includes([...r].sort().join('')))continue
     other.add(a.slice(0,3).join('.')+' '+r.join(''))
   }
 }
}
assert.deepEqual([...other].sort(),['01.11.21 321','10.11.12 321'])
assert.deepEqual(pairs.sort(),[
'00 02.31','00 11.22','00 13.20',
'01 01.22','01 02.21','01 10.13','01 11.12',
'10 01.31','10 10.22','10 11.21','10 12.20'])
console.log({longer,checks,pairs,other:[...other]})
