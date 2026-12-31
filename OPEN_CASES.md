# Remaining cases for $3\nmid N$ · 未决分支与协作范围

[Overview · 总览](README.md) · [Issue #3 · 认领任务](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/issues/3) · [Definitions · 前置引理](PREREQUISITES.md) · [Ten · 十次表](cases/README.md) · [Finite cases · 逐例](FINITE.md)

**Working convention.** For this call use the two conclusions below as inputs. We credit the arguments to [gfhdhytghd/math](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/README.md) at revision [9b6f9f1](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/research/README.md). The author presents candidate proofs. We checked the scope and the list of labels. Independent verification of the proofs is a separate question. Please build on these conclusions without repeating them.

**协作约定。** 按上述固定版本接受下列两项结论，直接引用即可。原作者将其列为候选证明，本次比对了范围与编号。协作结案不表示完成了独立审稿。若发现影响下一步的具体问题，请给出所用引理和失效的假设。

| Retired task · 原题 | Result to use · 可直接采用的结论 | Source · 出处 |
|---|---|---|
| [#1](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/issues/1) | $e=6,\ (\nu,g,h)=(1,0,3)$ excluded for the whole interval, including $R=1$ and both pole types · 全区间排除 | [Upper · 上段](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/research/e6.md) · [Lower · 下段](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/research/e6-small-cost.md) · [Single · 单极点](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/research/e6-single-high.md) · [Path lemma · 路径](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/research/e6-paths.md) · [Two poles · 双极点](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/research/e6-ancestors.md) |
| [#2](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/issues/2) | $e=10,\ 5R>11,\ g=2,\ K_Z=\lambda=h=0$, one $H^2$ gives both shares of $Z$. All 23 labels, including $k=0$ · 单行双份的 23 项全部排除 | [4 QQ](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/research/e10-qq.md) · [19 QE](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/research/e10-reduction.md) · [23 IDs · 编号对照](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/label-index.csv) |

For the double-pole argument we use [OpenAI, Theorem A](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L223-L269) on each fixed admissible model with point-degree bound one. No upper bound on the fixed dimension is imposed. See the [hypotheses](PREREQUISITES.md). This convention covers the dimension requirement. It does not supply uniform constants over varying models.

六次双极点补充稿所需的任意固定维数有理点情形，按前置手册引用截断 Vojta 定理 A。固定模型后取点次数上限一。改变模型时须重新处理常数和例外集。

## Common inputs · 共同入口

For sections Six and Ten take a hypothetical infinite subsequence of odd perfect numbers satisfying $3\nmid N$ and $\operatorname{rad}(N)^2\ge N$. Assume the project's upstream reductions explicitly when using them. In this part the two contributing prime powers are $Z^4,W^e$ and they each supply $p$ once. Use [the notation in the README](README.md) and $f=F_3$. The source equations are

$$
F_5(Z)=pJ,\quad F_{e+1}(W)=pJ_2,\quad f(p)=Aq,\quad G=A(q+1).
$$

Let $K_Z,K$ be the total contributions to $Z,W$ from rows of exponent at least four other than $Z,W$. Let $m_Z,m_W$ count contributions from the square rows other than $p^2$. Then

$$
 m_Z=4-\nu-g-K_Z,\qquad m_W=e-\lambda-h-K .
$$

With $\omega=[A]$ and $\gamma$ the relative log of the product of $x^{a_x-2}$ over external prime powers $x^{a_x}$ of exponent $a_x\ge4$, the following necessary bounds may be used as reduction inputs.

$$
 0<\gamma,\qquad 2R+e-2+\gamma+\omega\le2P,\qquad
 P+\lambda\le4R,\qquad Q=2P-\omega,\qquad
 2P+\lambda+\nu R\le\max(6R+1,R+e+2).
$$

这里 $m_Z,m_W$ 只计 $p$ 以外平方行的总份数。$K_Z,K$ 只计 $Z,W$ 以外的高次行。外部代价 $\gamma$ 先对全部外部高次行取乘积，再取相对对数极限。上述归约及以下已排除区域均可作为本轮输入。使用时说明依赖，切勿把对数极限直接代入逐例问题。

At this level the earlier reductions handle $e=12,16$ and reduce the remaining work to $e=6,10$. They are project inputs, not proofs supplied by the two linked articles. Related public tools include [curve extension](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/research/curve.md), [the 2-adic disk](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/research/two.md) and [3-adic separation](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/research/three.md).

本层沿用项目主指数归约及十二次、十六次的无穷子列排除。它们属于本项目已有输入。下表给出保守分组，组内可能还有更细的排除。能证明一整组者无需沿标签逐项推理。

## Six · 六次

Take $e=6$, $0\le g\le2$, $0\le h\le4$, $R<3$, $\lambda\le3$, $\lambda\nu=0$, $\nu\le1$, $m_W>0$. The earlier reductions already exclude $\nu\ge2$, all two-way supply and $R\ge3$. For $\nu=1$ also use $\lambda=0$, $4/5<R\le7/4$, $\gcd(A,ZW)=1$ and $h\le3$.

| ID | Conditions · 条件 | Task · 任务 |
|---|---|---|
| S1a | $\nu=1,\ (g,h)=(0,0),(1,0)$ | Use $\gamma\ge1$ and track the six incoming shares of $W$ · 分开两种 $g$，追踪 $W$ 的六份来源 |
| S1b | $\nu=1,\ (g,h)=(0,1)$ | Only $\gamma\ge1$ remains · 小代价已排除，覆盖等号 |
| S1c | $\nu=1,\ (g,h)=(0,2)$ | Exploit $W^2\mid q+1$ with three remaining shares of $Z$ · 处理 $Z$ 的三份，包括外部份额 |
| S0a | $\nu=0,\ \lambda=0$ | Split by $g,h,K_Z,K$ and partitions of $m_Z,m_W$ · 两个方向皆无交叉，按实际份数分配 |
| S0b | $\nu=0,\ \lambda\in\{1,2,3\}$ | Separate the three exponents and account for shared suppliers · 单向交叉按三档分组，保留同源支付 |

For $\nu=1$ the excluded cells are all $g=2$, all $g=1,h\ge1$, and $g=0,h=3$ from Issue 1, in addition to $h\ge4$. For $\nu=0,\lambda=1,g=0$ the case of four distinct external rows each giving one share of $W$ has already been treated. This does not dispose of all distributions with the same total.

$\nu=1$ 时，$g=2$ 全部、$g=1$ 且 $h\ge1$、$g=0$ 且 $h=3$ 和所有 $h\ge4$ 都无需重做。$\nu=0,\lambda=1,g=0$ 时，四条不同外部行各给 $W$ 一份的分配也已处理。注意 $R=1$ 仍可能属于其他题目。原题的 $Q\ge2R+5$ 不自动迁移。

## Ten · 十次

Take $e=10,\ 5R>11,\ \nu=0$, with $m_W>0$. The entire $5R\le11$ region, $(g,K_Z)=(1,2),(2,1)$ and the single-row $(2,0)$ case are retired at the infinite-subsequence level. The two-row $(2,0)$ case also has no remaining positive $\lambda$.

十次下段、上段 $(1,2)$ 和 $(2,1)$ 已处理，包含旧的最后 14 项。上段 $(2,0)$ 的单行双份已经接入合作者结果，两条行各一份时仅余 $\lambda=0$。

| ID | $(g,K_Z)$ | $m_Z$ | Task · 任务 |
|---|---|---:|---|
| [T20](cases/T20.csv) | $(2,0)$ | 2 | $H,L$ give one each, $\lambda=0$ · 两行各一份，先攻 $h=0$ 的 667 项，再覆盖 $h>0$ |
| [T11](cases/T11.csv) | $(1,1)$ | 2 | One or two square rows. The external payer of $Z$ can pay other columns · 单行双份或双行各一份，保留外部行真实来源 |
| T10 | $(1,0)$ | 3 | Partitions $3,\ 2+1,\ 1+1+1$ · 分别判空或给出覆盖 |
| T01 | $(0,1)$ | 3 | Same partitions plus the external payer · 同样三种分拆，另有一条外部行给 $Z$ |
| T00 | $(0,0)$ | 4 | $4,\ 3+1,\ 2+2,\ 2+1+1,\ 1+1+1+1$ · 包括纯行与混合行 |

The digits in T refer to $g,K_Z$ in that order. The [two inventories and selector](cases/README.md) distinguish priority labels from provisional cuts. Cover both for a complete argument. In T01, an initial investigation of the external exponent $n$ suggests concentrating on $4,6,10$, with six relaxed patterns at $n=10$. Keep $n=8$, $n\ge12$ and unbounded exponents in the coverage proof until the exclusions are justified.

T 后两位依次为 $g,K_Z$。表中分拆是需交代的入口，不保证每种可行。两张清单都须覆盖优先项和待证项。T01 的外部供给者指数可先看四、六、十次，十次试算保留六种放宽分配。八次、至少十二次和无界指数的筛除尚须接入严证。

## Beyond subsequences · 逐例与合并

The [finite-case guide](FINITE.md) covers effective bounds, one supplier giving $p$ twice, two different suppliers and final assembly. The infinite tables do not suffice for these tasks. Include any overlooked configuration as a separate item in the tracker.

[逐例入口](FINITE.md)列出有效界、同一行给两份、两条不同行各给一份和全局合并任务。若发现表外配置，请在总 Issue 直接补列并说明它绕过了哪一步归约。
