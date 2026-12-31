'use strict'
// Conditional inputs for e = 10, g = 2, K_Z = 0, one row H supplies Z twice.
// A row means >= 0. Each group of cuts means at least one member is >= 0.
// beta = [J_2], O = [A], v = [C_H], B = the product correction B_*.
// D2 = D + 2 and aux = D2 - gamma are nonnegative shifted coordinates.
// i and u are pinned to zero. F2 denotes F in the notes.
const {unit,f}=require('./linear.cjs')
const [one,R,D2,O,beta,mu,h,c,aux,E,i,F2,u,v,B,k,K]=unit
const D=f(D2,-2), P=f(2,R,D), e=f(P,beta)
const lam=f(2,R,-2,D,-1,mu,1), r=f(.5,D2,-.5,aux,-.5,E)
const gam=f(2,r,E), s=f(R,.5,k,.5,v), j=f(4,R,-1,P)
const a0=f(2,beta,2,O,-1,R,-1,h,4)
const U=f(e,-1,lam,-1,h,-1,k,-1,K), X=f(O,-1,c), S=f(4,r,E,-1,K)
const rest=f(4,r,E,-1,v)
const rr=[
  f(10,-1,e), f(e,-10), lam, f(R,-1,lam,1), X, f(2,beta,-1,c),
  f(beta,-1,c,2), f(h,-1,c), f(2,beta,O,-1,h,1),
  f(beta,2,O,-1,h,2), f(3,beta,O,-1,h), f(aux,-1,O,-1,beta),
  f(2,R,-2,D,1), r, f(gam,-7/9), f(22/5,-1,gam), f(R,-1,r,-1),
  f(rest,F2,-1,U,-1,X), f(2,r,-1,F2,2), f(gam,-1,K,1), S,
  f(v,-1,k,2), f(2,r,-1,v,-1,k,2), f(rest,-1,X), U,
  f(177,R,-50,gam,-375),
  a0, f(8,-2,R,-3,D,3,beta,5,r,E,-1,lam,-1,h,-1,K,-1,B,4,O),
  f(rest,B,F2,-1,U,-1,r), f(r,B,-1,X), f(rest,B,-1,r),
  f(8,R,-8,D,4,O,-1,j), f(-1,i), f(-1,u)
]
const u0=f(R,-1,D,1), m0=f(mu,lam), q0=f(m0,O), dl=f(e,-3,R,1)
const ZT=f(.25,s,-.25,E), ny=f(r,-1,ZT)
const cuts=[
  [f(2,mu,-1,R,1),f(mu,2,beta,-1,R,-1,lam,4)],
  [f(r,-1),f(2,-1,F2)], [f(r,-2),f(7/2,-1,F2)],
  [f(1,-1,K),f(3,E,-1),f(gam,-167/80)],
  [f(19,beta,10,O,-10,h,10)],
  [f(19,beta,10,O,-10,h),f(9,beta,-10)],
  [f(r,-1),f(3,-1,U)], [f(3,r,-2),f(2,-1,U)],
  [f(4,r,-3),f(2,-1,U),f(5,-3,F2)],
  [f(50,O,-77,D,54,R), f(50,O,-50,D,27,R)],
  [f(4,-1,gam), f(3,R,-1,gam,-7)],
  [f(2,u0,-1,R),f(u0,q0,-1,R),f(u0,q0,dl,-2,R),f(m0,dl,-2,R,1)],
  [f(1,-1,lam),...[f(q0,-1,R),f(q0,dl,-1,R),f(u0,-1,R)].map(x=>f(x,-1,lam,2))],
  [f(3,-1,K),f(3,E,-1),f(gam,-327/80)]
]
const hs=f(a0,-1,s), rem=f(S,-1,s), ext=f(gam,-.5,s,-7/20)
const hx=f(hs,r,-1,X), gap=f(q0,-1,R), d=f(2,R,-3,P,25)
cuts.push(
  [rem,hs], [rem,hx], [ext,hs], [ext,hx],
  [hs,f(2,ny,-1),f(2,r,-3),f(5,-1,U)],
  [hs,f(2,ny,-1),f(4,r,-5),f(4,-1,U)],
  [hs,f(2,ny,-1),f(2,r,-1,ZT,-2),f(4,ny,-1),f(2,r,-3),f(4,-1,U)],
  [f(-1,lam),f(gap,-1),f(gap,dl,-1),f(u0,-1,R,-1)],
  [f(d,-1,lam),f(7,R,-3,P,-1,lam,3)],
  [f(5,R,-22),...[f(2,m0,2),f(d,1),f(d,q0),f(d,q0,dl)].map(x=>f(x,-1,R,-1,lam))]
)
for(const [a,b] of [[260,80],[263,100],[265,140],[270,185],[275,200],
                    [280,220],[285,250],[290,280],[295,310]]) {
  const group=[f(a,R,-100,P),f(1000,O,-b,R)]
  if(b>250)group.push(f(P,-3,R))
  cuts.push(group)
}
const forms={R,O,V:beta,H:h,C:c,E,v,u,U,lam,X,r,k,K,i,B,P,s,z:f(0),j,a0,S,M:mu,gam,F2}
module.exports={rr,cuts,forms}
