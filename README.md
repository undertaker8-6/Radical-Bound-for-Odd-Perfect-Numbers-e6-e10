# A radical bound for odd perfect numbers · 奇完全数的根基上界

For an odd perfect number $N$ with $3\nmid N$, must the product of its distinct prime factors be less than $\sqrt N$?

若 $N$ 是奇完全数且 $3\nmid N$，是否一定有

$$
          \operatorname{rad}(N)=\prod_{\ell\mid N,\ \ell\ {\rm prime}}\ell
          \ \lt\ \sqrt N\ ?
$$

$$
N\text{ odd},\quad \sigma(N)=2N,\quad 3\nmid N
\quad\stackrel{?}{\Longrightarrow}\quad
\mathrm{rad}(N) \lt \sqrt{N},\qquad
\mathrm{rad}(N)=\prod_{\ell\mid N,\ \ell\ \mathrm{prime}}\ell.
$$

[Prerequisite lemmas · 前置引理](PREREQUISITES.md) · [Open cases · 未决分支表](OPEN_CASES.md) · [All issues · 讨论](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/issues)

## Two ways to contribute · 两个协作题

### Six · 复核端点并推进更低区间

The new [endpoint argument](sixEndpoint.md) gives $4/5<R<17/15$ under the stated assumptions for $e=6$, $(\nu,g,h)=(1,0,3)$. Please check the passage to equality, or prove a new bound on a smaller interval. In $1<R<17/15$ the earlier work gives $Q\ge2R+5$ and only one pole. The range $4/5<R\le1$ still needs separate treatment.

六次指定分支已有条件补证排除 $R=17/15$。欢迎复核两目标代价中的严格号，或推进更低区间。$1<R<17/15$ 可用单极点与 $Q\ge2R+5$；$4/5<R\le1$ 须另行论证。

[Issue #1 · Review or claim an interval](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/issues/1) · [Earlier notes · 六次前稿](e6.md) · [Endpoint verifier · 端点核验](sixEndpoint.py)

### Ten · 按实际来源排除开放项

The [type-0 replay](e10/README.md) regenerates 139 labels and checks two screens. There are 23 open labels with $\lambda=h=0$. For 14 of them $k>0$ supplies a route to covering the roots of $W$. The other nine need a further argument. A proof for one label is welcome.

十次上段只取 $g=2,K_Z=0$ 且同一条平方行给 $Z$ 两份。139 项经两轮筛选留下 23 项。正 $k$ 的 14 项都是 QE，可先研究外部行的剩余支付；零 $k$ 的 9 项由 5 项 QE 和 4 项 QQ 组成，需另证根覆盖或绕开它。

[Issue #2 · Claim a family or label](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/issues/2) · [Working notes · 十次分稿](e10.md) · [CSV · 入口表](e10-labels.csv)

## Reproduce the checks · 本地复算

Run from the repository root using Node.js 18+ and Python 3.9+. All commands use only standard libraries.
在仓库根目录运行，无需安装第三方依赖。Windows 上如使用 python 启动器，可将 python3 换为 python。

~~~sh
node sixSHigh.cjs
node sixX.cjs
python3 sixEndpoint.py
node e10/replay.cjs
~~~

The endpoint verifier gives one survivor under the weak bound, then zero under each of two separate refinements. The decic run compares every CSV field and gives $139=98+18+23$. For one example, try the following command.

端点程序先用弱界留一项，再用两种加强各得零项。十次程序逐键核对 CSV。下面这条 QQ 记录在分拆筛后留下给付串 321111。

~~~sh
node e10/replay.cjs --id 0:0:0:0:1:0:0-QQ
~~~

For a quick check of [just the table](checkE10Labels.py), run `python3 checkE10Labels.py`. 这条可选命令只核验表格结构与标签分布。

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

## Scope and submissions · 结论和提交范围

The notes work on **infinite subsequences of specified types**, conditional on the [cited integer abc and truncated Vojta statements and the preceding reductions](PREREQUISITES.md). The files cover selected branches. They do not give a global effective bound, eliminate all finite exceptions, or establish the radical inequality in full. A label is a possible allocation. The numerical checks verify particular deductions from the inputs.

公开资料只处理指定分配的无穷反例子列，沿用手册列出的外部定理和归约。未给出全局有效界，未排尽有限例外，根基不等式的全称命题仍未证明。标签是分配方式，计算核验只覆盖明确写出的步骤。

Please include the hypotheses you use, the interval or IDs covered, a proof or reproducible check, and what remains. English and Chinese are both welcome.
请注明所用假设、覆盖区间或编号、证明或复算方法，以及仍未解决的情形。中英文均可。
