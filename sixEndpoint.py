"""Exact necessary-condition check for the R=17/15 endpoint.

Python 3.9+, standard library. Read sixEndpoint.md for the hypotheses.
All row heights are variables in units of 1/5040. They need NOT be integers.
Each inequality is (coefficient tuple, constant, strict) for <= or <.
"""
from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement, product
from math import gcd

R = F(17, 15)
G = F(109, 90)
SCALE = 5040
TYPES = ((0,1),(0,2),(1,0),(1,1),(1,2),(1,3),(2,0),(2,1),(2,2),(3,1))
SOURCES = ("QQ", "QJ", "Qe", "JJ", "Je", "ee")

def number(x):
    y = F(x)*SCALE
    assert y.denominator == 1
    return y.numerator

def feasible(system):
    """Fourier-Motzkin elimination over Q, including open half spaces."""
    while system:
        # Remove tautologies. For parallel constraints retain the tighter one.
        unique = {}
        for a, b, strict in system:
            if not any(a):
                if b < 0 or (not b and strict):
                    return False
                continue
            g = gcd(*a, b)
            a = tuple(t//g for t in a)
            b //= g
            if a not in unique or (b, not strict) < unique[a]:
                unique[a] = (b, not strict)
        if not unique:
            return True
        rows = [(a,b,not weak) for a,(b,weak) in unique.items()]
        def cost(i):
            return sum(a[i]>0 for a in unique)*sum(a[i]<0 for a in unique)
        pivot = min(range(len(rows[0][0])), key=cost)
        upper, lower, system = [], [], []
        for a,b,t in rows:
            m = a[pivot]
            c = a[:pivot]+a[pivot+1:]
            if m:
                (upper if m>0 else lower).append((c,b,t,m))
            else:
                system.append((c,b,t))
        for a,b,t,m in upper:
            for c,d,s,n in lower:
                system.append((tuple(m*v-n*u for u,v in zip(a,c)),
                               m*d-n*b, t or s))
    return True

def possible(core, clauses):
    if not feasible(core):
        return False
    if not clauses:
        return True
    return any(possible(core+[opt], clauses[1:]) for opt in clauses[0])

def patterns():
    for k,kz in ((0,0),(0,1),(1,0)):
        for length in range(1,5):
            for rows in combinations_with_replacement(TYPES,length):
                if sum(i for i,b in rows)!=3-kz or sum(b for i,b in rows)!=3-k:
                    continue
                if rows.count((1,1))>2:
                    continue
                if any(sum(not row[col] for row in rows)>2 for col in (0,1)):
                    continue
                if (0,1) in rows and (0,2) in rows:
                    continue
                if (1,0) in rows and (2,0) in rows:
                    continue
                yield k,kz,rows

def evaluate(k,kz,rows,strong,extra_strict):
    ids = range(len(rows))
    def unit(i,c=1):
        return tuple(c if h==i else 0 for h in ids)
    def lo(i,v):
        return unit(i,-1),-number(v),False
    def hi(i,v,t=False):
        return unit(i),number(v),t
    core, clauses = [], []
    span = [R*i+b for i,b in rows]
    for j,(i,b) in enumerate(rows):
        core.append(lo(j,span[j]/2))
        if extra_strict and (i,b)==(2,0):
            core.append((unit(j,-1), -number(R), True))
        for m,(i2,b2) in enumerate(rows):
            if b==1 and b2>=2:
                clauses.append([lo(j,F(2,3)),lo(m,2)])
            if j<m and (i,b)==(i2,b2) and i*b==0:
                clauses.append([lo(j,R if i else 1),lo(m,R if i else 1)])
    for tri in combinations(ids,3):
        clauses.append([hi(j,G/2) for j in tri])
        # min x <= sum(2*x_i - i*R - b) over this triple
        total = -number(sum(span[j] for j in tri))
        clauses.append([(tuple(int(h==j)-2*int(h in tri) for h in ids),
                         total, False) for j in tri])
    if rows==((0,1),(1,1),(2,0)):
        # 2*x_01 <= c_20 + 2*c_11 + 2*c_01
        core.append(((-2,-4,-2),-number(4*R+4),False))
    clauses.sort(key=len)
    if not possible(core,clauses):
        return None
    def tags(i,b):
        for t in SOURCES:
            if 'J' in t and (i>=2 or i*b or (i and t=='JJ')):
                continue
            if i*b and i+b>=3 and t=='QQ':
                continue
            yield t
    found = []
    for source in product(*(tags(i,b) for i,b in rows)):
        if (rows==((0,1),(1,1),(2,1)) and source[1:]==('QQ','Qe')):
            continue
        system = list(core)
        for group,bound in [('Q',F(403,90)),('J',F(9,10)),
                            ('e',2*G-F(7,80)-k-kz*R)]:
            system.append((tuple(t.count(group) for t in source),number(bound),False))
        for j,(row,t) in enumerate(zip(rows,source)):
            if 'J' in t and row==(1,0):
                system.append(lo(j,4*R/7))
            if 'e' in t:
                system.append(hi(j,3*G/2))
                if k:
                    system.append(hi(j,R,strong))
                if kz:
                    system.append(hi(j,1,True))
        if possible(system,clauses):
            found.append((k,kz,tuple(reversed(rows)),tuple(reversed(source))))
    return found

def run(strong,extra_strict):
    count = 0
    found = []
    for k,kz,rows in patterns():
        result = evaluate(k,kz,rows,strong,extra_strict)
        if result is not None:
            count += 1
            found.extend(result)
    print("strict cost:",strong, "strict 20:",extra_strict,
          "patterns after size check:",count, "surviving assignments:",len(found))
    for s in found[:8]:
        print(s)
    return found

def endpoint_arithmetic():
    """Sign checks for the changes of range. No floating point."""
    a = F(19,17)
    assert 8-6*a == F(22,17) < min((a+3)/3, (a+3)/4+F(7,20))
    assert 3*R-F(5,2)==F(9,10) < (a+3)/2
    assert F(7,2)-2*a < (a+3)/2
    assert 13-8*R == F(59,15) < (7+R)/2 == F(61,15)
    hi,lo = F(52,9)+3*R/2, 2*R+5
    assert hi==F(673,90) > F(82,11)
    assert (22*R+14)/5 > F(70,9)
    assert hi-lo==F(19,90)
    assert 4-2*R==F(26,15)==(2+R)/2+F(1,6)
    assert (2+R)/2+F(7,40)>F(26,15)
    assert 5*(R+2)/8>F(26,15)
    assert F(5,4)+F(1,2)>F(26,15)
    assert F(6,7)+F(7,6)==F(85,42)<F(61,30)
    assert 2*F(85,42)-3 == F(22,21)
    assert 14-11*R-(1+R)/4 == 1
    assert 14-11*R-F(1,2)==F(31,30)<F(22,21)
    assert (4-2*R)/2-(1+R)/4==F(1,3)
    assert 4-2*R-(1+R)/2-F(3,5)==F(1,15)<F(7,80)
    assert hi-2*R-4==G
    assert min(F(5,4),(1+R)/2+F(1,6),(1+R)/2+F(7,20))>G
    rho = G-(1+R)/2
    assert rho==F(13,90)<min(F(5,32),F(29,200))
    assert F(1,16)+F(17,240)+F(119,9600)-rho==F(37,28800)
    assert 2*rho/F(27,10)<F(1,8)
    assert 4*rho/3<F(1,4) and 6*rho/5<F(3,16)
    assert F(17,60)+14*rho/3==F(517,540)<1
    assert G/2-F(1,4)+7*rho/10==F(137,300)<F(1,2)
    assert lo-F(2,3)*R-F(651,100)==F(1,900)
    assert F(651,100)>max(F(11,12)*F(71,10),3+F(5,6)*F(25,6),F(32,5))
    assert G/2 < min(F(2,3),2*R/3,R-F(1,2))
    assert hi-3==F(403,90) and 4*R-lo/2==F(9,10)
    assert 2*G-F(7,80)==F(1681,720)

if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Use Python without -O")
    endpoint_arithmetic()
    assert run(False,False)==[(1,0,((2,0),(1,1),(0,1)),('Qe','QQ','QJ'))]
    assert run(True,False)==[]
    assert run(False,True)==[]
    print("OK: at R=17/15, either strengthening excludes all assignments.")
