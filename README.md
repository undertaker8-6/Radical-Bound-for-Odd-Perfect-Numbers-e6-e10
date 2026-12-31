# A radical bound for odd perfect numbers · 奇完全数的根基上界

For an odd perfect number $N$ with $3\nmid N$, must the product of its distinct prime factors be less than $\sqrt N$?

若 $N$ 是奇完全数且 $3\nmid N$，是否一定有 $\mathrm{rad}(N) \lt \sqrt{N}$ ？

$$
N\text{ odd},\quad \sigma(N)=2N,\quad 3\nmid N
\quad\stackrel{?}{\Longrightarrow}\quad
\mathrm{rad}(N) \lt \sqrt{N},\qquad
\mathrm{rad}(N)=\prod_{\ell\mid N,\ \ell\ \mathrm{prime}}\ell.
$$

**Open problem · 全称命题尚未证明**

[Claim a case · 认领任务](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/issues) · [Full case table · 未决分支表](OPEN_CASES.md) · [Inputs · 前置引理](PREREQUISITES.md) · [Finite cases · 逐例入口](FINITE.md)

## Where to start · 从哪里开始

For this round we take the two results reported by [gfhdhytghd/math](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/README.md) as inputs. The [sextic argument including the two-pole supplement](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/research/e6-ancestors.md) covers $(\nu,g,h)=(1,0,3)$. The [decic index](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/label-index.csv) covers exactly the 23 remaining single-row labels from the original call. **Please skip these two tasks.** Their scope, attribution and assumptions are recorded in [the case table](OPEN_CASES.md).

本轮按协作约定采用 [gfhdhytghd 的研究稿](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/research/README.md)所声明的两项结论。[原题 1](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/issues/1) 的六次指定分配和[原题 2](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/issues/2) 的十次单行 23 项无需再做。两者都针对指定类型的无穷反例子列。原作者将稿件列为候选证明，采用它们开展后续研究不代表全文已经独立审定。

| Choose · 认领 | First goal · 从这里入手 |
|---|---|
| [S1 and S0 · 六次](OPEN_CASES.md) | For $\nu=1$ cover the four remaining $(g,h)$ pairs. For $\nu=0$ split by $\lambda$. · 单份交叉余四组，另处理 $\nu=0$ |
| [T20 · 十次双行](cases/README.md) | Two different square rows pay $Z$ once each. Start with the 667 labels at $h=0$. · 优先处理两行各给一份的零回供 |
| [T11 · 十次外部一份](cases/README.md) | Track the external payer of $Z$ and both possible square-row partitions. · 区分单行与双行，保留同源支付 |
| [T10, T01, T00 · 十次其余上段](OPEN_CASES.md) | Cover the partitions of three or four square-row contributions. · 覆盖三份、四份的全部分拆 |
| [E, F5, F7, F2, G · 有效界、逐例与全局合并](FINITE.md) | Bound or exclude every remaining integer, including exceptions to asymptotic reductions. · 覆盖有效阈值、有限例外和所有等号边界 |

The [two new CSV files](cases/README.md) include both priority cases and provisional cuts. A proof of a whole family can cover both at once. The following commands check the lists, count one family and display a single example. Python 3.9+ suffices.

两张新表分别保留 2,000 和 6,707 个分配标签。试筛建议排除的项仍在表内，完整证明需一并覆盖。可在仓库根目录执行以下命令，Windows 可将 python3 换成 python。

~~~sh
python3 cases/check.py
python3 cases/check.py T20 --h 0 --status priority
python3 cases/check.py --id T11-6288 --csv
~~~

Please claim a group or filter in the issue, including the hypotheses, exact coverage, proof or replay command, and any residual cases. Chinese and English are welcome. If a new argument covers more than one group, give the map once and list all affected IDs.

请在 Issue 留言认领分支、筛选条件或单个编号。提交时写明假设、覆盖范围、证明或复算命令及余项。欢迎中英文。统一引理可一次提交并注明所覆盖的分组。

## Infinite subsequences · 无穷反例子列的设定

Write $F_j(X)=1+X+\cdots+X^{j-1}$. In the two-supplier branch studied here a hypothetical counterexample has exact prime powers $p^2,Z^4,W^e,q$ with $q$ the Euler prime. The list need not exhaust the prime factors. In particular,

$$
F_5(Z)=pJ,\qquad F_{e+1}(W)=pJ_2,\qquad F_3(p)=Aq,\qquad
G=A(q+1)=p^2+p+A+1.
$$

The label $e$ is the exponent of **one** prime $W$, not the number of prime divisors of $N$. Because $\sigma$ is multiplicative, all the divisor sums together must supply exactly $e$ factors of $W$. A square row $x^2$ contributes $v_W(x^2+x+1)$ of them.

在这一双供给者分支中，$p^2,Z^4,W^e,q$ 是四个精确素数幂，$q$ 为欧拉素数，仍允许其他素因子。$e$ 只表示 $W$ 在 $N$ 中的指数。由约数和的乘法性，各行要合计给出恰好 $e$ 份 $W$；例如平方行 $x^2$ 给出的份数为 $v_W(x^2+x+1)$。

### Notation | 记号

Along the proposed infinite subsequence, write $[x]=\lim \log(x)/\log(W)$ when defined. Set $R=[Z]$, $P=[p]$, $Q=[q]$, $\nu=v_Z(J_2)$, $\lambda=v_W(J)$, $g=v_Z(G)$ and $h=v_W(G)$. Here $K_Z$ counts contributions to $Z$ from prime powers of exponent at least four other than $Z^4,W^e$.

以上方括号表示沿所取子列的相对对数大小。$K_Z$ 是除两条主高次行外，其余指数至少为四的行给 $Z$ 的总份数。各稿中局部记号以所在小节为准。

## Scope and original material · 范围与旧版资料

The project uses the cited integer abc theorem and [effective truncated Vojta, Theorem A](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L223-L269) with their stated hypotheses. For the latter, any fixed dimension is allowed. Excluding infinite subsequences, obtaining a computable range, disposing of the individual integers and completing the global proof are separate obligations.

本项目按原文假设引用整数 abc 和任意固定维数的有效截断 Vojta 定理 A。排除无穷子列、建立有效范围、逐例排除和全局合并分别记录。当前仍缺完整证明。

- [Sextic notes · 六次前稿](e6.md) · [Endpoint proof · 端点补证](sixEndpoint.md) · [Historical task list · 原两题](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/blob/1670dbc16183b6b92de48aa6d7151634d17e1b39/OPEN_CASES.md)
- [Decic notes · 十次前稿](e10.md) · [Original replay · 原复算](e10/README.md) · [139 labels · 原表](e10-labels.csv)

The original replay still reports 23 entries as open at that stage. The status is retained for reproducibility. The current work is listed above. 原表的 open 字段只记录两轮旧筛之后的状态，保留以便重放。
