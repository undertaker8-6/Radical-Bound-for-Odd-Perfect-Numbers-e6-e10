# A radical bound for odd perfect numbers | 奇完全数的根基上界

**Research question · 研究问题**

$$
N\text{ odd},\quad \sigma(N)=2N,\quad 3\nmid N
\quad\stackrel{?}{\Longrightarrow}\quad
\operatorname{rad}(N)<\sqrt N,\qquad
\operatorname{rad}(N)=\prod_{\ell\mid N,\ \ell\ \mathrm{prime}}\ell.
$$

We are looking for collaborators on two specific cases of this **radical inequality**, not claiming to settle the existence of odd perfect numbers. See the [open issues](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/issues) to pick a subproblem. We welcome new lemmas, sharper bounds and proofs excluding even a single open family.

本仓库招募合作者研究上面的**根基不等式**。这里的两个指数来自一条特定的反证路线，不是奇完全数存在性问题的全部情形。欢迎在 [Issues](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/issues) 里认领一个子问题，提出新引理、改进现有界，或排除一族尚未解决的分配。

## What is fixed? | 固定的是什么？

Write $F_j(X)=1+X+\cdots+X^{j-1}$. In the cases studied here a hypothetical counterexample has exact prime powers $p^2,Z^4,W^e,q$ with $q$ the Euler prime. The list need not exhaust the prime factors. In particular,

$$
F_5(Z)=pJ,\qquad F_{e+1}(W)=pJ_2,\qquad F_3(p)=Aq,\qquad
G=A(q+1)=p^2+p+A+1.
$$

The label $e$ is the exponent of **one** prime $W$, not the number of prime divisors of $N$. Because $\sigma$ is multiplicative, all the divisor sums together must supply exactly $e$ factors of $W$. A square row $x^2$ contributes $v_W(x^2+x+1)$ of them.

在这里研究的反例分支中，$p^2,Z^4,W^e,q$ 是四个精确素数幂，$q$ 为欧拉素数，仍允许其他素因子。$e$ 只表示 $W$ 在 $N$ 中的指数。由约数和的乘法性，各行要合计给出恰好 $e$ 份 $W$；例如平方行 $x^2$ 给出的份数为 $v_W(x^2+x+1)$。

### Notation | 记号

Along the proposed infinite subsequence, write $[x]=\lim \log(x)/\log(W)$ when defined. Set $R=[Z]$, $P=[p]$, $Q=[q]$, $\nu=v_Z(J_2)$, $\lambda=v_W(J)$, $g=v_Z(G)$ and $h=v_W(G)$. Here $K_Z$ counts contributions to $Z$ from prime powers of exponent at least four other than $Z^4,W^e$.

以上方括号表示沿所取子列的相对对数大小。$K_Z$ 是除两条主高次行外，其余指数至少为四的行给 $Z$ 的总份数。各稿中局部记号以所在小节为准。

## Where to start | 从哪里入手

| Exponent | First problem | 首个任务 |
|:--|:--|:--|
| [**e = 6**](e6.md) | Try to exclude the endpoint $R=17/15$ when $(\nu,g,h)=(1,0,3)$. | 尝试排除等号情形或改进现有上界。 |
| [**e = 10**](e10.md) | Find a new argument for the QQ or QE families at $\lambda=h=0$ in the single-row distribution. | 用新论证排除单行双份分配中的 QQ 或 QE 余项。 |

The links above open bilingual guides with selected Chinese proof notes. The [allocation table](e10-labels.csv) gives every input label for the proposed 139-to-23 reduction. The two standalone checks for the sextic case are [sixSHigh.cjs](sixSHigh.cjs) and [sixX.cjs](sixX.cjs). This is a focused selection. Earlier lemmas invoked by the notes are inputs where their proofs are not included.

点击指数可查看双语导读和中文分稿选编。[十次入口表](e10-labels.csv)列出这次筛选的全部 139 项。六次分支附两项可独立运行的局部核验。未收录证明的前置引理按输入处理。

**Scope.** These are working notes, conditional on the integer abc and truncated Vojta inputs used in the project and on the preceding reductions. The immediate target is to exclude an **infinite subsequence** with the specified pattern. That would neither give an effective bound nor eliminate individual finite exceptions. Labels are possible allocations, not actual odd perfect numbers. Computational checks do not certify the mathematical reductions.

**范围。** 研究稿以所用的整数 abc、截断 Vojta 及前置归约为条件。这里要排除的是满足指定分配的**无穷反例子列**，不是给出有效界或排除所有有限例外。标签表示分配方式，不是已经找到的反例。计算核验不能代替数学证明。

Please state the exact hypotheses, say which cases remain and distinguish strict inequalities from weak ones. Contributions in either Chinese or English are welcome.

请写清假设、覆盖范围和仍未排除的情形，尤其注意严格不等式与非严格不等式的区别。中英文均可。
