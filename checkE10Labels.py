"""Check the published allocation inventory, not the mathematical screens.

Usage: python3 checkE10Labels.py [path to e10-labels.csv]
No dependencies beyond the standard library.
"""
import csv
import sys
from collections import Counter
from pathlib import Path

def check(path):
    with path.open(encoding='utf-8-sig',newline='') as f:
        reader = csv.DictReader(f)
        assert reader.fieldnames == 'id lambda h c K k i U source status'.split()
        table = list(reader)
    assert len(table)==139 and len({row["id"] for row in table})==139
    assert Counter(x["status"] for x in table)=={"screen-1":98,"screen-2":18,"open":23}
    actual = set()
    for row in table:
        name = row['id']
        src = row['source']
        L,h,c,K,k,i,U = (int(row[key]) for key in 'lambda h c K k i U'.split())
        assert name==f"0:{L}:{h}:{c}:{K}:{k}:{i}-{src}", name
        assert i==0 and U==10-L-h-K-k, name
        assert min(L,h,c,K,k,U)>=0 and c<=h, name
        assert (row['status']=='open')==(L+h==0), name
        if row['status']=='open':
            actual.add((src,K,k))
    expected={('QQ',K,0) for K in range(1,5)}
    for K,limit in enumerate((4,4,3,2,1)):
        expected.update(('QE',K,k) for k in range(limit+1))
    assert actual == expected, actual.symmetric_difference(expected)
    groups=Counter((s,k>0) for s,K,k in actual)
    assert groups=={('QQ',False):4,('QE',False):5,('QE',True):14}
    print('139 distinct IDs. Status counts: 98 / 18 / 23.')
    print('Open: QQ k=0 (4), QE k=0 (5), QE k>0 (14).')
    print('This checks the table only. It does not run the source screens.')

if __name__=='__main__':
    if not __debug__:
        raise RuntimeError('Run without -O')
    check(Path(sys.argv[1] if len(sys.argv)>1 else 'e10-labels.csv'))
