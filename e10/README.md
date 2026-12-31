# Replaying the 139 decic labels · 十次 139 个标签的独立复算

[Notes · 数学分稿](../e10.md) · [Inputs · 前置引理](../PREREQUISITES.md) · [Table · 入口表](../e10-labels.csv) · [Open cases · 未决分支](../OPEN_CASES.md)

> **Archive · 旧版复算。** The 23 labels marked open are covered for this call by [gfhdhytghd's index](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/label-index.csv). Use [the new tables](../cases/README.md) for current work. 请直接接续新表，原程序保留当时的 open 输出。

**Run from the repository root.** Use Node.js 18 or newer. Tested with Node.js 24.21.0. No npm installation, Python, network access or credentials are required for the decic replay. The Python table check is optional.

**从仓库根目录运行。** 十次主程序只用 Node.js 内置模块，建议使用 18 或更新版本。无需安装依赖、联网或提供账号凭据。另有一个可选的 Python 表格检查器。

~~~sh
node e10/replay.cjs
~~~

| Step · 步骤 | Count · 项数 | What is checked · 核验内容 |
|---|---:|---|
| Type 0 · 编号 0 | 630 | 316 QQ and 314 single-Q candidates · 双收 316，单收 314 |
| Before the CSV · 前置筛 | 312 + 173 + 6 | Double-Q, single-Q and supplementary criteria · 双收、单收、补充判据 |
| Input · 入口表 | 139 | Unique keys with all fields regenerated · 重建所有字段并逐键比对 |
| screen-1 | 98 | First test covers all required partitions · 第一轮覆盖全部所需分拆 |
| screen-2 | 18 | Supplementary tests needed · 还需补充判据 |
| open | 23 | 4 QQ and 19 QE before the follow-up · 后续稿之前的 4 项 QQ 与 19 项 QE |

The reference run recorded 87,319 negative certificates and 3,293 zero-slack certificates. These count search leaves, not labels. Earlier per-section logs may count shared steps more than once. The status and all label fields, rather than a particular simplex pivot sequence, are compared with the supplied CSV.

一次完整重放记录为 87319 个严格负界证书和 3293 个零余量证书。叶数随遍历和共用步骤的处理而变。程序核对的是全表每个字段和筛选状态。没有把未排除的线性系统判为实际存在的整数。

## Examples · 单条追踪

~~~sh
node e10/replay.cjs --id 0:2:5:0:1:0:0-QB
node e10/replay.cjs --id 0:0:0:0:1:0:0-QQ
node e10/replay.cjs --id 0:0:0:0:2:2:0-QE
~~~

* The first reaches screen-2. Its only shape is $2$. The extra QB check uses the B share in [the second screen](../e10.md#tenwzerozplus).
* The second has $U=9$. Its shape test retains $321111$, meaning $3+2+1+1+1+1=9$. With $k=0$ the simple route to covering $W$ by the output of $H$ is unavailable.
* The third has $U=6$ and $k=2$. Here $W^2\mid f(H)$. Look for a bound on the other payments by the external supplier.

第一例需要对 QB 份额补判。第二例的普通给付余九份，形状筛只留下 321111。第三例有 $W^2\mid f(H)$，可直接从外部供给者的实际付款入手。开放项输出的是形状筛允许的分拆，还没有对每一条给付行分派全部来源。

The trace displays the initial guard and weight diagnostics before any supplementary check. A non-pass diagnostic at that stage asks for a second test. A true tail flag means that only the first six sizes were assigned coordinates. Later one-share rows enter the stated size lower bound. Where the proof needs individual sources the program requires an untruncated partition or a separate aggregate exclusion.

追踪中的 guard 和 weight 是初检结果。初检未通过时继续使用补充判据。tail 为 true 时只给前六条行分配变量，其余单份行仅计大小下界。需要逐行来源的步骤要求无截尾，或先由单独的总量判据排除。

## Regeneration · 不读取参考表的重建

~~~sh
node e10/replay.cjs --emit > regenerated.csv
python3 checkE10Labels.py regenerated.csv
~~~

The first command generates the 139 rows from the constraints alone. Write to a **new** file. The optional second command checks inventory consistency, the share equation and the open families only. On systems with a different Python launcher, use Python 3.9+.

第一条命令不读取参考 CSV。请输出到新文件。第二条只检查编号、份数和开放项分布，不运行原筛。使用 Python 3.9 或以上版本。

## Audit path · 核验路径

1. [region.cjs](region.cjs) specifies the type-0 entry polyhedron with 34 weak inequalities and 33 groups of alternatives. A row means $\ge0$. Each group requires at least one nonnegative member. The 16 base coordinates are $R,D+2,\omega,\beta,\mu,h,c,D+2-\gamma,E,i,F,u,v,\mathcal B_*,k,K$. Here $D=P-2R$, $\mu=6R+1-2P-\lambda$, $i=u=0$. The next six slots are row sizes, followed by a shared strict slack. The interpolation and valuation constraints are inputs. No other distribution is generated.
2. [allocations.cjs](allocations.cjs) enumerates the integer choices and sources of $H$, partitions $U=10-\lambda-h-K-k$, then assigns ordinary inputs when needed. See [the type-0 model](../e10.md#tenuzeroz).
3. [preliminary.cjs](preliminary.cjs) applies the initial double and single criteria, including [the three-share supplement](../e10.md#tenuzerozthree). [screens.cjs](screens.cjs) applies [the first](../e10.md#tenwzeroz) and [second](../e10.md#tenwzerozplus) screens. They are interleaved by label. The original zero-crossing status is preserved for comparison.
4. [replay.cjs](replay.cjs) compares the result with the CSV **after** classification. A missing or duplicated key, a mismatched field or an unverified required step raises an error.

程序按编号 0 的条件重建。入口有 34 条弱不等式和 33 组析取，每组至少一项非负。接着按整数份数、主行来源、给付分拆和必要的普通行来源逐层筛选。两轮按标签交错运行。只有完成分类后才读取参考表。编号缺失、重复、字段不符或所需判据未证都会报错。

## Arithmetic · 算术约定

[linear.cjs](linear.cjs) uses affine forms with the constant at slot zero. In the helper `f`, a number immediately before a vector multiplies it. For example, `f(2,R,-1)` is $2R-1$ and `f(R,1)` is $R+1$. `gt` subtracts the common slack. The input bounds put the 23 variables in $[0,16]$. The common slack can be made arbitrarily small.

The floating-point simplex proposes a combination or a disjunction to split. To reject a branch, the verifier lifts the coefficients to the common denominator $25\,200\,000$ and checks one of two integer conditions.

* A nonnegative combination $a_0+\sum a_i x_i$ of the required nonnegative forms has $a_0+16\sum\max(a_i,0)<0$.
* A nonnegative combination of constraints and variable lower bounds plus a **positive** multiple of the common slack is a constant $\le0$. A strictly positive slack is therefore impossible.

The solver can retain a relaxed case. It throws on an invalid certificate or numerical failure. These arithmetic checks do not prove the disk and multiplicity lemmas in the notes.

仿射式第零位为常数。数值直接写在向量前表示乘法，常数建议放在末尾。严格条件统一减去一个可任意缩小的正余量。浮点单纯形只提供候选，判空时把系数还原至共同分母，用整数核对非负线性组合的盒内严格负上界，或核对迫使公共余量至多为零的组合。未能排除的放宽情形可保留。证书不成立或数值过程失败时程序报错。分盘和重根引理仍须另证。
