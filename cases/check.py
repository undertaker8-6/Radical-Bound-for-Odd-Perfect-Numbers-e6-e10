"""Check the two public task lists and optionally select labels. Python 3.9+."""
from pathlib import Path
from collections import Counter
import argparse
import csv
import hashlib
import sys

ROOT = Path(__file__).resolve().parent
COLUMNS = "id b lambda h c K k i U H_inputs L_inputs status".split()
HASH = {
    "T20": "086859627d150bc447b71171fdbd39f391cf89bff92d88fb61793d1424040ef1",
    "T11": "1a8c9c574bf14a0a22ca14d3b8c08ba3590818d4b59ff475ac63eed1ce34e345",
}
# T20 grouped by h=0 vs h>0. T11 grouped by b=1 vs b=2.
EXPECTED = {
    "T20": {(0, "priority"): 667, (1, "priority"): 345, (1, "provisional"): 988},
    "T11": {(1, "priority"): 5249, (2, "priority"): 307,
            (1, "provisional"): 1038, (2, "provisional"): 113},
}
TAGS = set("QQ QV QJ QE VV VJ VE JE EE".split())


def require(test, key):
    if not test:
        raise SystemExit("Inconsistent inventory at " + key)


def table(group):
    path = ROOT / (group + ".csv")
    raw = path.read_bytes().replace(b"\r\n", b"\n")
    require(hashlib.sha256(raw).hexdigest() == HASH[group], path.name)
    rows = csv.reader(raw.decode("ascii").splitlines(), strict=True)
    require(next(rows, []) == COLUMNS, group)
    seen, counts = set(), Counter()
    for n, row in enumerate(rows, 1):
        key = f"{group}-{n:04}"
        require(len(row) == len(COLUMNS) and row[0] == key, key)
        require(all(t.isdigit() for t in row[1:9]), key)
        b, lam, h, c, K, k, i, U = map(int, row[1:9])
        H, L, status = row[9:]
        require(1 <= b <= 2 and c <= min(1, h), key)
        require(lam + h + K + k + i + U == 10, key)
        require(H in TAGS and (L in TAGS if b == 1 else L == "NA" and i == 0), key)
        if group == "T20":
            require(b == 1 and lam == 0, key)
        core = (b, lam, h, c, K, k, i, H, L)
        require(core not in seen, key)
        seen.add(core)
        counts[min(1, h) if group == "T20" else b, status] += 1
        yield row
    require(counts == EXPECTED[group], group)


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("group", nargs="?", choices=tuple(HASH))
    ap.add_argument("--status", choices=("priority", "provisional"))
    ap.add_argument("--id")
    for key in COLUMNS[1:9]:
        ap.add_argument("--" + key, type=int)
    for key in ("H_inputs", "L_inputs"):
        ap.add_argument("--" + key, choices=sorted(TAGS | {"NA"}))
    ap.add_argument("--csv", action="store_true", help="write matching rows to stdout")
    args = ap.parse_args()
    fields = {j: str(getattr(args, name)) for j, name in enumerate(COLUMNS)
              if getattr(args, name) is not None}
    selected = []
    for group in HASH:
        rows = list(table(group))
        if args.group and group != args.group:
            continue
        group_rows = [row for row in rows if all(row[j] == v for j, v in fields.items())]
        selected.extend(group_rows)
        stats = Counter(row[-1] for row in group_rows)
        print(group, "matched", len(group_rows), "priority", stats["priority"],
              "provisional", stats["provisional"], file=sys.stderr)
    if args.csv:
        out = csv.writer(sys.stdout, lineterminator="\n")
        out.writerow(COLUMNS)
        out.writerows(selected)
    print("Both inventories verified. This checks data, not mathematical exclusion.", file=sys.stderr)
    if (args.group or fields) and not selected:
        sys.exit("No matching label")


if __name__ == "__main__":
    main()
