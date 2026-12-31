'use strict'
// Scalar and polynomial checks for sixX.md.
const assert=require("node:assert/strict")
const mul=(a,b)=>{let c=0;while(b){if(b&1)c^=a;b>>>=1;a<<=1}return c}
const pow=(a,b)=>{let c=1;for(let i=0;i<b;i++)c=mul(c,a);return c}
const F=127,R=3
assert.equal(mul(F,R),129)
// 129^6 goes beyond machine word, but only low 12 bits needed.
assert.equal(pow(129,6)&4095,1)
assert.equal(pow(129,3)&4095,129)
assert.equal(1^pow(2,12),mul(pow(3,4),pow(7,4)))
function rem(a,b){
 while(a&&Math.clz32(a)<=Math.clz32(b))a^=b<<(Math.clz32(b)-Math.clz32(a))
 return a
}
function gcd(a,b){while(b){let r=rem(a,b);a=b;b=r}return a}
assert.equal(gcd(F,4097),1)
assert.equal(gcd(F,3),1)
assert.equal(rem(F^pow(7,4),3),0)
assert.notEqual(rem(F^pow(7,4),pow(3,2)),0)
// e is the multiplicity in F7(Y0), W=Y0^s. Check a period
// for the excess floor(se/20) <= s(e-1)/16, s=4,8.
for(const s of [4,8]){
 for(let e=1;e<=20;e++)assert(16*Math.floor(s*e/20)<=s*(e-1))
 assert(16*s<=20*s)
}

const lt=([a,b],[c,d])=>assert(BigInt(a)*BigInt(d)<BigInt(b)*BigInt(c))
// At a root of F7(Y), m <= 2se/3 in sixX (2), second case.
for(let e=1;e<=12;e++){
  assert(2*Math.floor(4*e/3)<=3*e-1)
  assert(Math.floor(8*e/3)<=3*e-1)
}
for(const e of [1,2,3]) {
  assert(2*Math.floor(4*(e+3)/3)-2*Math.floor(4*e/3)===8)
  assert(Math.floor(8*(e+3)/3)-Math.floor(8*e/3)===8)
}
assert.deepEqual(Array.from({length:6},(_,i)=>i).filter(m=>m%2),[1,3,5])
lt([13,4],[41,12])
lt([28,3],[47,5])
lt([11,4],[41,12])
lt([18,5],[11,3])
// H12: t <= (13/6) z, t+1.5z <= 11/2. H13 with V: t <= 2z and t+1.5z <= 6.
lt([13,4],[7,2])
lt([24,7],[7,2])
// QV mixed 21: t <= (29/12)z and t+2z <= 11/2
lt([29*11,53*2],[41,12])
lt([48,11],[14,3])
lt([3*11,6],[41,6])
lt([6*12-41,12],[3,1])
lt([13*17,6*15],[5,2])
// L=F7(Y)^3 E / D mod Y^6, and the improved congruence mod (1+Y)^4
assert.equal(pow(127,3)&63,mul(3,17))
assert.equal(rem(4097,pow(3,4)),0)
assert.equal(rem(mul(129,pow(3,3)),pow(3,4)),0)
lt([4*24-82+3,24],[1,1])
lt([15*24-41*8+6,48],[1,1])
lt([5*16+4,64],[3,2])
lt([9*24-41*4+3,48],[3,2])
// In (21) with W,Z both large, k >= 3m/11 and l+7k/2>m.
lt([1,1],[11+42,44])
console.log("sixX: residue, multiplicity, and scalar checks passed")
