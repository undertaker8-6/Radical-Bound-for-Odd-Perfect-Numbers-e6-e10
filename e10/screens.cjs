'use strict'
// Only inputs left by preliminary.cjs reach the last two screens.
const assert=require('node:assert/strict')
const {shape,pay,strict,f,gt,card}=require('./allocations.cjs')

// tenWzeroZ
function prec(q){
 const {D,vv,jj,ee,bb,x,a}=q
 const multi=f(...x.filter((_,i)=>a[i]>=2))
 const C=f(vv,.5,bb,-1,D),B=f(vv,jj,ee,-2,D)
 const heavy=!strict(q,[f(q.bb,-2,multi)])
 return {C,B,multi,heavy}
}
function weighted(q,t){
 const {h,k,c,lam:L,Q,s,forms:{R}}=q
 const z=f(1,t,s,-t/8,Q),g=f(1,t,s,-t,R),e=1+k*t/2
 const hh=L?h:Math.max(0,h-1)
 const bad=[
 f(15,z,-e,Q),
 f(h?15:15.4,g,-e,Q),
 f(440-11*(hh+k/2),g,-22*e,Q,-25*e,R),
 f(440-11*hh,f(1,t,s,-2*t,R),-22,Q,-14,R)
 ]
 if(!h&&!k)bad.push(f(8.25,g,-1,q.forms.P))
 return bad
}
function ww(q){
 const weights=[0,.005,.01,.015,.02,.025,.03,.04,.05,.06,.07,.08,.1]
 for(const t of weights){
  const bad=weighted(q,t)
  if(bad.some((b,i)=>i!==3&&strict(q,[b])))return false
  q=strict(q,[bad[3]])
  if(!q)return true
 }
 return false
}


function* split(q,tag,x,i){
 const {forms:{r,X,gam},D,U,rest}=q
 const [u,v,j,e]=[...'QBJE'].map(c=>card(tag,c))
 const qq=f(q.qq,-u,x),vv=f(q.vv,-v,x),jj=f(q.jj,-j,x),ee=f(q.ee,-e,x),aa=f(q.aa,-+(u+v===2),x),bb=f(q.bb,-2*+(u+v===0),x)
 const d=f(q.rem,-1,x)
 const rs=[aa,bb,qq,vv,jj,ee,f(aa,r,-1,X),f(bb,r,-1,X),f(rest,-2,D,U,-1,r,bb),f(aa,jj,ee,-1,d),f(qq,vv,.5,bb,-1,d),f(qq,vv,jj,ee,-2,d)]
 if(e>=2)rs.push(f(gam,-1.25,x))
 const o=strict(q,rs)
 if(o)yield {...o,aa,bb,qq,vv,jj,ee,rem:d,ts:q.ts.concat(tag)}
}
function* noJ(q,i=0){
 if(i===q.x.length){yield q;return}
 const x=q.x[i]
 for(let tag of q.a[i]===1?['QQ','QE','BB','BE','BJ','EE','JJ','JE']:['JJ','JE','EE']){
    for(let v of split(q,tag,x,i))yield* noJ(v,i+1)
 }
}

function guard(q){
 const {h,c,k,lam:L,x,a,D,vv,jj,ee,bb,forms:{r},Q}=q
 if(!L&&!h)return 'other'
 const {B,C,multi,heavy}=prec(q)
 const req=Math.max(4-(+!!L)-2*h-k,h===c?(k?1:2):0)
 const cap=(w,i)=>strict(w,[f(B,i,i,r),f(C,i,i,r)])
 if(req<=0)return
 if(h===c&&!k&&cap(q,1))return 'pair'
 if(heavy)return
 let w=strict(q,[f(bb,-2,multi)])
 if(cap(w,req-1)){
   if(q.skip||req>3)return 'n'+req
   const single=q.x.filter((x,i)=>q.a[i]===1)
   const price=single.length?f(req-1,single.at(-1)):f(0)
   if(strict(w,[f(B,price),f(C,price)]))return 'n'+req
 }
 if(h!==c||k)return
 if(strict(w,[f(4,B,Q)]))return 'omega'
 if(strict(w,[f(B,2,q.aa,ee)])){
   if(noJ({...w,rem:q.D,ts:[]}).next().value)return 'tag'
 }
}
function select(q){
 const {h,c,k,lam:L,Q,s,forms:{R,P,O}}=q
 if(c){
  if(strict(q,[f(2,O,-1,P)]))return 'P'
  if(strict(q,[f(s,-2,R)]))return 's'
  if(strict(q,[f(22,O,-25,R,-11*Math.max(h-1,0))]))return 'C'
 }else if(ww(q)!==true)return 'weight'
}

// tenWzeroZPlus
function* planes(q){
 const {s,forms:{gam},x,a}=q
 let z=f(.5,gam,-.25,s),rr=a.flatMap((j,i)=>j>=2?[gt(x[i],1-j)]:[])
 let open=strict(q,rr.concat([f(z,-1)]))
 if(open)yield {...open,tag:'y'}
 if(x.length>4)return
 if(x.length<=3){
   let p=strict(q,rr)
   if(p)yield {...p,tag:'short'}
   return
 }
 for(let i=0;i<x.length;i++)if(a[i]===1){
   let js=a.map((_,j)=>j).filter(j=>j!==i)
   if(js.reduce((m,j)=>m+a[j],0)%2)continue
   for(let j of js){
    let [b,c]=js.filter(k=>k!==j),A=x[j],B=x[b],C=x[c]
    let p=strict(q,rr.concat([f(z,-1,x[i]),f(A,-1,B,-1),f(2,B,-1,A,-.5),f(B,-1,C),f(C,-1,B)]))
    if(p)yield {...p,tag:''+i+j}
   }
 }
}

function Mbound(q){
 for (const t of [0,.01,.02,.03,.04,.05,.06,.07,.08,.09,.1]){
   const {Q,s,k,forms:{R}}=q, g=f(1,t,s,-t,R),b=1+t/2
   const r=weighted(q,t)
   r[2]=f(418-5.225,g,-22*b,Q,-25*b,R)
   r[3]=f(418,f(1,t,s,-2*t,R),-22,Q,-14,R)
   if(!r.some(x=>strict(q,[x])))return true
 }
}
function QB(q){
 const {Q,h,forms:{R}}=q
 assert(q.src[0]==='QB'&&q.lam===2&&q.h===5&&q.k===0&&q.sh==='2')
 assert(!strict(q,[f(13.5,-1,Q)]))
 assert(!strict(q,[f(440-11*h,-22,Q,-14,R,-(44-1.1*h),R)]))
 for(let p of pay(q))assert.deepEqual(p.ts,['QJ'])
}

// If the first test stalls on a shape, run the corresponding second test.
// Failure to justify any required step aborts the whole replay.
function classify(p) {
  if(!p.h&&!p.lam) {
    return {status:'open',reason:p.k?'k-positive':'k-zero'}
  }
  const trace=[]
  let second=false
  for (const q of shape(p)) {
    const {multi,B}=prec(q)
    const g=guard(q), m=select(q)
    const step={shape:q.sh,tail:q.skip,guard:g||'pass',weight:m||'pass'}
    trace.push(step)
    if (g==='tag') {
      const w=strict(q,[f(q.bb,-2,multi),f(B,2,q.aa,q.ee)])
      assert(w&&!planes(w).next().value,q.id+' '+q.sh)
      step.tag='no plane'
      second=true
    } else assert(!g,q.id+' '+q.sh+' '+g)
    if (!m) continue
    assert.equal(m,'weight')
    second=true
    if (q.src[0]==='QB') {
      QB(q)
      step.QB='checked'
      continue
    }
    step.planes=0; step.payments=0
    for (const w of planes(q)) {
      step.planes++
      if (ww(w)===true) continue
      assert(!w.skip,'cannot discard a truncated payment')
      for (const b of pay(w)) {
        step.payments++
        if (ww(b)===true) continue
        assert(b.lam===2&&!b.h&&b.k===1&&b.ts.includes('QB'))
        assert(Mbound(b),q.id+' '+q.sh)
        step.special=b.ts
      }
    }
  }
  return {status:second?'screen-2':'screen-1',trace}
}

module.exports={classify}
