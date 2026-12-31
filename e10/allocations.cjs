'use strict'
// One H row, supplying Z twice. Only the six notes in e10.md are implemented.
const {strict,f,gt,posCount}=require('./linear.cjs')
const {forms,rr,cuts}=require('./region.cjs')
const fix=(x,n)=>[f(x,-n),f(-1,x,n)]
const card=(s,c)=>s.split(c).length-1
const tags=['QQ','QB','QJ','QE','BB','BJ','BE','JJ','JE','EE']

function* seed(lambda) {
  const {R,O,V:beta,H:h,C:c,E,v,u,lam,X,r,k,K,i,B:b,P,s,j,a0:a,S,M:mu,F2}=forms
  const Q=f(2,P,-1,O), J=f(j,-1,lam), q=f(Q,-2,R,-1,h,c)
  const root=strict({rr,cuts},[...fix(lam,lambda),gt(O),q,J,f(a,r,-1,X),...(lambda?[gt(mu)]:[])])
  if(!root)return
  const vars=[[h,9],[c,1],[K,5],[k,10],[i,0]]
  function* dive(p,values) {
    if(values.length<vars.length) {
      const [x,limit]=vars[values.length]
      for(let n=0;n<=limit;n++) {
        const w=strict(p,fix(x,n))
        if(w)yield* dive(w,values.concat(n))
      }
      return
    }
    const [d,w,t,g]=values, U=10-lambda-d-t-g
    if(U<0||d<w)return
    const rest=f(4,r,E,-1,v,-1,u), D=f(-.5,F2,U)
    const rows=[f(q,beta,.5,b,-1,D),f(q,beta,J,S,-2,D),
      f(a,J,S,-1,D),f(a,J,S,r,-1,X,-1,D)]
    if(w&&d>=2)rows.push(gt(O,-1))
    if(lambda>=2){
      const Y=f(s,-1,R),eps=+(g>0)
      const alt=f(s,.25,-2,R,-g)
      p=strict(p,rows,[[alt,f(2,v,-1,Y,2+eps-lambda)],[alt,f(2,r,-1,Y,2+eps-lambda)]])
      if(!p)return
    }
    const step=strict(p,rows)
    if(step)yield {...step,forms,Q,lam:lambda,h:d,c:w,K:t,k:g,i:0,U,s,
      aa:a,bb:b,qq:q,vv:beta,jj:J,ee:S,rest,id:[0,lambda,d,w,t,g,0].join(':')}
  }
  yield* dive(root,[])
}

function* generate(lambda) {
  for (const p of seed(lambda)) {
    const {k,s:x,forms:{r,X,gam,F2},U}=p
    for(const tag of tags) {
      const [a,b,j,e]=[...'QBJE'].map(t=>card(tag,t))
      if(j || (b&&k>=2))continue
      const aa=f(p.aa,-+(a+b===2),x), bb=f(p.bb,-2*+(a+b===0),x)
      const qq=f(p.qq,-a,x), vv=f(p.vv,-b,x), jj=p.jj, ee=f(p.ee,-e,x)
      const D=f(-.5,F2,U)
      const rows=[aa,bb,qq,vv,jj,ee,f(aa,r,-1,X),f(bb,r,-1,X),f(qq,vv,.5,bb,-1,D),
        f(qq,vv,jj,ee,-2,D),f(aa,jj,ee,-1,D),f(aa,jj,ee,r,-1,X,-1,D),
        f(p.rest,bb,F2,-1,r,-U)]
      if(e>=2)rows.push(f(gam,-1.25,x))
      if(e)rows.push(f(gam,-.5,x,-.35))
      const w=strict(p,rows)
      if(w)yield {...w,aa,bb,qq,vv,jj,ee,src:[tag],id:p.id+'-'+tag}
    }
  }
}

function* parts(n,k=4){
 if(n===0){yield [];return}
 for(let j=Math.min(n,k);j>=1;j--)for(const b of parts(n-j,j))yield [j,...b]
}
function* shape(p){
 const {U,forms:{r,F2,X,E},aa,bb,qq,vv,jj,ee,rest}=p
 for(let full of parts(U)){
   if(full[1]>=4||full[2]>=3)continue
   const a=full.slice(0,6)
   const x=a.map((_,i)=>r.map((_,j)=>+(j===17+i)))
   const d=full.length-a.length
   const m=full[a.length]
   if(d&&m!==1)throw Error('unexpected multi-share tail')
   const D=f(...x,d),D2=f(...x.filter((_,i)=>a[i]>=2))
   const rows=[f(aa,jj,ee,-1,D),f(aa,jj,ee,r,-1,X,-1,D),f(qq,vv,.5,bb,-1,D),f(qq,vv,jj,ee,-2,D),
    f(qq,.5,bb,-1,D2),f(qq,jj,ee,-2,D2),f(rest,-2,D,U,-1,X),f(rest,-2,D,U,-1,r,bb)]
   const cs=[[f(-1,F2),f(2*U,-2,D,-1,F2)]]
   for(let i=0;i<x.length;i++){
     const u=x[i],b=a[i]
     rows.push(f(1,1,r,-1,u),f(u,-Math.max(b/2,b-1)))
     if(i&&a[i-1]===b)rows.push(f(u,-1,x[i-1]),f(u,-b))
     for(let j=0;j<i;j++){
       const w=x[j],k=a[j]
       cs.push([f(r,-1,u),f(r,-1,w)],[f(w,-b),f(u,-b)])
       if(k>=2&&b===1){
         rows.push(f(w,u,-2))
         for(let j=3;j<=8;j++)cs.push([f(j,u,1-j),f(j-2,w,1-j)])
         if(k>=3)cs.push([f(u,w,-3),f(4,u,-3)])
       }
       if(k>=3&&b===2){
         cs.push([f(4,u,-5),f(2,w,-5)])
         for(let j=3;j<=8;j++)cs.push([f(2*j,u,1-3*j),f(j-2,u,j,w,1-3*j)])
       }
     }
   }
   const o=strict(p,rows,cs)
   if(o)yield {...o,a,x,D,sh:full.join(''),skip:d>0}
 }
}
function* pay(p,n=0,ts=[]){
 if(n===p.x.length){yield {...p,ts};return}
 const {forms:{r,X,E},a,x}=p
 const z=x[n]
 for(const tag of tags){
    let [u,v,j,w]=[...'QBJE'].map(s=>card(tag,s))
    if(v&&a[n]>=2)continue
    const qq=f(p.qq,-u,z),vv=f(p.vv,-v,z),jj=f(p.jj,-j,z),ee=f(p.ee,-w,z)
    const aa=f(p.aa,-+(u+v===2),z),bb=f(p.bb,-2*+(u+v===0),z)
    const rows=[aa,bb,qq,vv,jj,ee,f(aa,r,-1,X),f(bb,r,-1,X),f(p.rest,-2,p.D,p.U,-1,r,bb)]
    if(w===2)rows.push(f(p.forms.gam,-1.25,z))
    const d=f(...x.slice(n+1))
    if(n+1<x.length)rows.push(f(aa,jj,ee,-1,d),f(qq,vv,.5,bb,-1,d))
    const q=strict(p,rows)
    if(q)yield* pay({...q,aa,bb,qq,vv,jj,ee},n+1,ts.concat(tag))
 }
}
function demand(q){
 const {Q,h,k,c,lam,D,bb,jj,vv,ee,forms:{P,O,R}}=q
 const high=k+h+lam>0
 if(!high)return 'inactive'
 if((!k&&h===c)||(!lam&&k+h===1)){
   if(strict(q,[f(vv,.5,bb,-1,D),f(vv,jj,ee,-2,D)]))return 'Y'
 }
 const cut=[f(15,-1,Q),f(440-11*Math.max(0,h-1),-22,Q,-36,R)]
 if(c){
    if(strict(q,[f(2,O,-1,P)]))return 'A'
    if(strict(q,[f(22,O,-36,R,-11*Math.max(0,h-1))]))return 'N'
    return
 }
 if(strict(q,[cut[0]]))return 'Q'
 if(!strict(q,[cut[1]]))return
 if(q.skip)return 'truncated'
 let count=0
 for(const o of pay(q)){count++;if(strict(o,[cut[1]]))return 'low'}
 return count
}
module.exports={generate,shape,pay,demand,strict,f,gt,card,posCount}
