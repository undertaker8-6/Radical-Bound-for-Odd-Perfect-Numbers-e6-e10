'use strict'
// Type 0 only. Coordinates 1..23 are nonnegative and at most 16.
// The first is the constant slot (index 0). The last is a common strict slack.
// Simplex proposes multipliers. A branch can be pruned only by a checked proof.
const WIDTH = 24
const SCALE = 25200000
const unit = Array.from({length: WIDTH}, (_,i) =>
  Array.from({length: WIDTH}, (_,j) => Number(i === j)))
const slack = unit[23]
let negative = 0, flat = 0
const posCount = () => [negative, flat]

// Sum affine forms. A number immediately before a vector multiplies it.
// Write a standalone constant last, or before another number.
function f(...args) {
  const a = new Float64Array(WIDTH)
  for (let i=0; i<args.length; ++i) {
    const number = typeof args[i] === 'number'
    if (number && typeof args[i+1] !== 'object') {
      a[0] += args[i]
      continue
    }
    const m = number ? args[i++] : 1
    const v = args[i]
    if (!v || v.length !== WIDTH) throw Error('bad affine vector')
    for (let j=0; j<WIDTH; ++j) a[j] += m*v[j]
  }
  return a
}
const gt = (...args) => f(...args, -1, slack)
function integral(x) {
  const v = SCALE*x, n = Math.round(v)
  if (!Number.isSafeInteger(n) || Math.abs(v-n)>1e-5)
    throw Error('invalid coefficient on the common rational grid')
  return BigInt(n)
}
function gcd(a,b) {
  while (b) [a,b] = [b, a%b]
  return a<0n ? -a : a
}
function primitive(a) {
  let d=0n
  for (const x of a) d=gcd(d,x)
  return d>1n ? a.map(x=>x/d) : a
}

// A nonnegative combination must be negative everywhere in the size box.
function certifyNegative(rows, prices, nonbasic) {
  const d = Array(WIDTH).fill(0n)
  for (let j=0; j<WIDTH; ++j) {
    const row = nonbasic[j]-(WIDTH-1)
    if (row<0) continue
    const w = BigInt(Math.max(0,Math.round(prices[j]*1e11)))
    if (!w) continue
    for (let i=0; i<WIDTH; i++) {
      if (rows[row][i]) d[i] += w*integral(rows[row][i])
    }
  }
  let bound = d[0]
  for(let j=1; j<WIDTH; j++) if (d[j]>0n) bound += 16n*d[j]
  if (bound>=0n) throw Error('invalid certificate of infeasibility')
  negative++
}

// Check a nonnegative combination of inequalities (including x_i >= 0)
// and a positive multiple of the objective that sums to a constant <= 0.
function certifyZero(rows, prices, nonbasic) {
  const cols = []
  for (let j=0; j<WIDTH; ++j) {
    const id = nonbasic[j]
    if (id<0 || prices[j]<1e-9) continue
    const a = id<WIDTH-1 ? unit[id+1] : rows[id-WIDTH+1]
    cols.push(primitive(Array.from(a,integral)))
  }
  const n = cols.length, basis=[], pivot=[]
  cols.push(Array.from(slack,integral))
  for (let j=0; j<=n; ++j) {
    let v = cols[j].concat(Array.from({length:n+1},(_,i)=> i===j?1n:0n))
    for (let i=0; i<j; ++i) {
      const p=pivot[i], b=basis[i]
      if (v[p]) v=primitive(v.map((x,k)=>b[p]*x-v[p]*b[k]))
    }
    if (j<n) {
      const p=v.findIndex((x,i)=>i>0 && i<WIDTH && x!==0n)
      if (p<0) throw Error('singular dual basis')
      if (v[p]<0n) v=v.map(x=>-x)
      basis.push(v)
      pivot.push(p)
    } else if (v[0]>0n || v.slice(1,WIDTH).some(x=>x!==0n) ||
               v.slice(WIDTH).some(x=>x<0n) || v.at(-1)<=0n) {
      throw Error('invalid zero-slack certificate')
    }
  }
  flat++
}

// Phase I uses one artificial variable. Phase II maximizes the common slack.
// Only the proposed point escapes this function, never the reusable tableau.
const A=Array.from({length:512},()=>new Float64Array(WIDTH+2))
const N=new Int16Array(WIDTH+1), B=new Int16Array(A.length)
function propose(rows) {
  const n=WIDTH-1, m=rows.length, rhs=n+1
  if (!m || m+2>A.length) throw Error('unexpected tableau size')
  A[m].fill(0); A[m+1].fill(0)
  for (let i=0; i<m; ++i) {
    for (let j=0; j<n; ++j) A[i][j]=-rows[i][j+1]
    B[i]=i+n; A[i][n]=-1; A[i][rhs]=rows[i][0]
  }
  for (let j=0; j<n; ++j) {
    N[j]=j
    A[m][j]=-slack[j+1]
  }
  N[n]=-1; A[m+1][n]=1
  function pivot(i,j) {
    const r=A[i], t=1/r[j]
    for (let k=0; k<m+2; ++k) if (k!==i && A[k][j]!==0) {
      const u=A[k], factor=u[j]*t
      for (let z=0; z<n+2; ++z) u[z]-=factor*r[z]
      u[j]=-factor
    }
    for (let z=0; z<n+2; ++z) r[z]*=t
    r[j]=t
    const b=N[j]; N[j]=B[i]; B[i]=b
  }
  function phase(k) {
    for (let iter=0; iter<240; ++iter) {
      let j=-1
      for (let z=0; z<=n; ++z)
        if ((k!==m || N[z]!==-1) && A[k][z]<-1e-8 &&
            (j<0 || A[k][z]<A[k][j])) j=z
      if (j<0) return true
      let i=-1, best=Infinity
      for (let z=0; z<m; ++z) if (A[z][j]>1e-8) {
        const u=A[z][rhs]/A[z][j]
        if (u<best-1e-8 || (u<=best+1e-8 && B[z]<B[i])) {
          i=z; best=u
        }
      }
      if (i<0) return false
      pivot(i,j)
    }
    throw Error('simplex stalled, no conclusion')
  }
  let i=0
  for (let k=1; k<m; ++k) if (A[k][rhs]<A[i][rhs]) i=k
  if (A[i][rhs]<-1e-8) {
    pivot(i,n)
    if (!phase(m+1) || A[m+1][rhs]<-1e-8) {
      certifyNegative(rows,A[m+1],N)
      return null
    }
    i=B.subarray(0,m).indexOf(-1)
    if (i>=0) {
      const j=A[i].findIndex(v=>Math.abs(v)>1e-8)
      if (j>=0 && j<=n) pivot(i,j)
    }
  }
  if (!phase(m)) throw Error('unbounded slack')
  const point=Array(WIDTH).fill(0)
  point[0]=1
  for (let k=0; k<m; ++k)
    if (B[k]>=0 && B[k]<n) point[B[k]+1]=A[k][rhs]
  if (point.at(-1)<1e-8) {
    certifyZero(rows,A[m],N)
    return null
  }
  return point
}

function possible(rows,cuts) {
  const point=propose(rows)
  if (!point) return false
  // A rounded evaluation only selects a disjunction to split.
  // A disjunction fails only after all alternatives fail with certificates.
  for (const group of cuts) {
    if (group.some(v=>+v.reduce((s,x,i)=>s+x*point[i],0).toFixed(5)>=-1e-6)) continue
    return group.some(atom=>possible(rows.concat([atom]),cuts))
  }
  return true
}

function strict(p,add=[],branches=[]) {
  const rr=p.rr.concat(add), cuts=branches.concat(p.cuts)
  if (possible(rr,cuts)) return {...p,rr,cuts}
}
module.exports={unit,f,gt,strict,posCount}
