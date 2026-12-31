'use strict'
// e10.md: tenUzeroZ, tenUzeroZOne and tenUzeroZThree.
const assert=require('node:assert/strict')
const {generate,shape,strict,f,card,demand}=require('./allocations.cjs')
function oneRow(p){
 const {h,k,c,lam,Q,a,x,D,bb,vv,jj,ee,forms:{P,R,O}}=p
 if(!h&&!lam)return 'zero'
 const high=f(...x.filter((_,i)=>a[i]>=2))
 const C=f(vv,.5,bb,-1,D),L=f(vv,jj,ee,-2,D)
 if(h===c){
  if(strict(p,[C,L]))return 'q'
  if(!k){
   if(strict(p,[f(bb,-2,high)]))return 'multi'
   if(p.skip||x.some(xi=>strict(p,[f(C,xi),f(L,xi)])))return 'pair'
  }
 }
 const j0=4-2*h-k-Number(lam>0)
 if(j0>0){
  if(strict(p,[C,L]))return 'j0'
  if(j0===2&&strict(p,[f(bb,-2,high)])){
   const singles=x.filter((_,i)=>a[i]===1)
   if(p.skip)return 'tail'
   for(const t of singles){
     if(strict(p,[f(C,t),f(L,2,t)]))return 'j1'
   }
  }
 }
 const bonus=Math.max(0,Math.min(h-1,.7*h))
 if(c){
  if(strict(p,[f(15,-1,Q)])||strict(p,[f(2,O,-1,P)])||strict(p,[f(22,O,-14,R,-11*Math.max(h-1,0))]))return 'c'
  return
 }
 const den=h?440:462
 const ts=[.5,1,1.5,2,3,4,5,7,9,12,16,20,30,50,100]
 for(const t of ts){
  if(strict(p,[f(den,O,-60*t,Q,2*t*den)]))continue
  for(const M of [19,18.75,18.5,18.25,18,17.75,17.5,17.25,17,16.75,16.5,16,15.5]){
   if(strict(p,[f(M,P,-10-t,Q,M*t)]))continue
   if(!strict(p,[f(440-22*M-11*bonus,-14,R)])){
    return
   }
   break
  }
  break
 }
 return 'size'
}
function proof(p){
 if(!p.h&&!p.lam)return 'zero'
 for(const q of shape(p)){
    const reason=oneRow(q)
    if(reason)return reason
 }
 return true
}
function none(p,n=0){
 if(n===p.x.length)return true
 const {forms:{r,X},x,a}=p,z=x[n]
 for(const tag of ['QQ','QE','BB','BJ','BE','JJ','JE','EE']){
   if(a[n]>=2&&(tag.includes('Q')||tag.includes('B')))continue
   const [u,v,j,w]=[...'QBJE'].map(t=>card(tag,t))
   const qq=f(p.qq,-u,z),vv=f(p.vv,-v,z),jj=f(p.jj,-j,z),ee=f(p.ee,-w,z)
   const aa=f(p.aa,-+(u+v===2),z),bb=f(p.bb,-2*+(u+v===0),z)
   const rows=[aa,bb,qq,vv,jj,ee,f(aa,r,-1,X),f(bb,r,-1,X),f(p.rest,-2,p.D,p.U,-1,r,bb)]
   if(w===2)rows.push(f(p.forms.gam,-1.25,z))
   const d=f(...x.slice(n+1))
   if(n+1<x.length)rows.push(f(aa,jj,ee,-1,d),f(qq,vv,.5,bb,-1,d))
   const q=strict(p,rows)
   if(q&&none({...q,aa,bb,qq,vv,jj,ee},n+1))return true
 }
}
function supplementary(p){
 if(!p.lam||p.h!==p.c||p.k)return
 const out=[]
 for(const q of shape(p)){
  if(!oneRow(q))continue
  const {forms:{P,R,O},Q,s,aa,bb,vv,jj,ee,x,a,D,h,c}=q
  const price=f(2,D,-1,vv,-1,jj,-1,ee)
  if(strict(q,[f(3.2,-1,price)])||strict(q,[f(16.5,-1,Q)]))return
  if(p.lam===1&&!p.h&&strict(q,[f(6.4,-1,price)]))return
  if(c){
   if(strict(q,[f(2,O,-1,P)])||strict(q,[f(22,O,-14,R)]))return
  }else{
   let cert=false
   for(const t of [.5,1,1.5,2,3,4,5,7,9,12,16,20,30,50,100]){
     if(strict(q,[f(33,O,-4*t,Q,66*t)]))continue
     for(const M of [19,18.75,18.5,18.25,18,17.75,17.5,17.25,17,16.75]){
       if(strict(q,[f(M,P,-10-t,Q,M*t)]))continue
       cert=!strict(q,[f(440-22*M,-14,R)])
       break
     }
     break
   }
   if(!cert)return
  }
  const multi=f(...x.filter((_,i)=>a[i]>=2)),o=strict(q,[f(bb,-2,multi)])
  let stage='high'
  if(o){
   if(strict(o,[f(5,-1,price)]))return
   if(strict(o,[f(2,aa,ee,-1,price)])){
     if(q.skip||none(o))return
     stage='split'
   }else stage='cap'
  }
  out.push(q.sh+'-'+stage)
 }
 return out
}

// This function never reads the reference CSV.
function entrance(p) {
  const type=p.src[0]
  if (type==='QQ') {
    if (!p.lam && !p.h && !p.k) return 'input'
    for (const q of shape(p)) {
      const failed=demand(q)
      assert.notEqual(typeof failed,'string',p.id+' '+q.sh+' '+failed)
    }
    return 'double'
  }
  assert(['QE','QB'].includes(type),p.id)
  if (proof(p)===true) return 'single'
  if (supplementary(p)) return 'cross'
  return 'input'
}
function* entries() {
  for (const l of [0,1,2,3]) yield* generate(l)
}
module.exports={entrance,entries}
