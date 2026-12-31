# Prerequisite lemmas · 前置引理手册

[Issue #3 · 认领任务](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/issues/3) · [Overview · 总览](README.md) · [Branch table · 分支表](OPEN_CASES.md) · [Six · 六次](e6.md) · [Ten · 十次](e10.md)

The [current table](OPEN_CASES.md) states the scope for each active case. Sections 1–3 below give shared inputs. Later local and entry lemmas apply only under their own hypotheses. **External input** means a result used in the form cited. **Reduction input** means a step of the proposed reduction that contributors may assume explicitly. **Local argument** means the proof or calculation is supplied here or in the linked note. A contribution may replace any input by a proof or identify a missing hypothesis.

新分配先看[适用范围](OPEN_CASES.md)。第 1 至 3 节提供共同入口，后文涉及旧两题的局部引理按原假设使用。**外部输入**按链接中的版本引用。**归约输入**是本研究路线的前提，引用时请列明条件。**局部论证**在本页或所链接分稿中给出。欢迎指出缺失假设，或用独立证明替换输入。

## 1. External inputs · 外部输入

**A. Integer abc.** [Theorem A, Effective abc](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L119-L138). For pairwise coprime positive integers $a+b=c$ and real $\epsilon>0$, put $m=1+\lceil1/\epsilon\rceil$, $T_0(x)=x$, $T_{j+1}(x)=2^{T_j(x)}$. The version cited gives

$$
 c\le\max\{T_6(10^{15}m),\ \operatorname{rad}(abc)^{1+\epsilon}\}.
$$

Use a fixed $\epsilon$ when passing to the subsequence. In a limiting inequality one can then let $\epsilon$ decrease to zero.
整数 abc 的输入要求互素正整数。先固定误差并取子列极限，再令误差趋零。极限不等式未必保留严格号。

**B. Truncated Vojta.** [Definitions and Theorem A](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L223-L269). For a smooth proper integral variety $X$ over a number field $K$, a reduced geometric normal-crossings divisor $D$ and a big line bundle $A$, fix the model, the places and the height data as in the reference. For bounded point degree and positive rational $\epsilon$, outside a proper closed set containing $D$, with $F=K(x)$,

$$
 h_{K_X+D}(x)\le d(F)+N^{(1)}_S(D,x)+\epsilon h_A(x)+C .
$$

Here $d(F)=\log|\operatorname{Disc} F|/[F:\mathbb Q]$. The count uses one contact per eligible finite place, weighted by the logarithm of the residue field size and divided by $[F:\mathbb Q]$. These notes use rational points, principally with $K=\mathbb Q$.

取光滑、固有、整的数域簇，约化几何正规交叉除子和大线丛。模型、除去的有限处、次数上限和高度取法按原文。截断计数在交点处也只计该处一次。这里用有理点的情形。两条外部输入各有精确的适用条件，不能据此直接给出本问题的全局搜索上限。

**Arbitrary fixed dimension · 任意固定维数。** We use the cited Theorem A as a theorem. For rational points take the point-degree bound $r=1$. This parameter bounds $[K(x):K]$, not the dimension of $X$. For each fixed smooth proper integral model over the number field, check the geometric normal crossings, big bundle, places and height presentations required above. Track its exceptional closed subset and constant. No uniformity in a varying family of models is assumed.

本项目将上引定理 A 作为定理使用。点次数上界 $r$ 与簇的维数无关，有理点可取 $r=1$。对每个固定维数的模型分别核对假设，保留各自的例外闭集和常数。这满足[供给路径论证](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/research/e6-paths.md)所需的维数范围。路径、祖先及斜率结论按合作者稿件引用，不能仅凭定理的维数范围直接推出。

## 2. Rows and sizes · 供给与大小

**Reduction input.** On the proposed infinite subsequence, $W\to\infty$. Pass to further subsequences as needed to fix valuations and to define $[x]=\lim\log|x|/\log W$ for the positive-size quantities in use. A valuation $v_\ell$ is an integer. A bracketed size is a real number. Write $F_j(X)=\sum_{a=0}^{j-1}X^a$ and $f=F_3$. For the specified prime powers the starting equations are

$$
 pJ=F_5(Z),\qquad pJ_2=F_{e+1}(W),\qquad f(p)=Aq,\qquad
 G=A(q+1)=p^2+p+B,\quad B=1+A .
$$

**Local accounting.** If $x^a\parallel N$, its output is $F_{a+1}(x)$. For each odd prime $\ell\mid N$, multiplicativity and $\sigma(N)=2N$ give

$$
 \sum_{x^a\parallel N}v_\ell(F_{a+1}(x))=v_\ell(N).
$$

The sum is over prime bases. In particular a square row needs two inputs. When $3\nmid N$, such a base is $2\bmod 3$. A prime divisor other than 3 of $f(x)$ is $1\bmod3$, so a square row cannot supply another square base. For the same reason $A$ cannot supply such a base. The Euler row supplies via $q+1$ in the distributions considered here.

沿假想无穷反例子列固定份数和所需极限。每条平方行需要两份输入；一位供给者出两份时，应扣两倍目标大小。每个奇素数列的总份数由完全性给出。平方底数只能模三余二，而 $f(x)$ 中异于三的素因子模三余一，故平方行之间不能互供。

| Symbol · 符号 | Meaning · 含义 |
|---|---|
| $R,P,Q,\omega$ | $[Z],[p],[q],[A]$ respectively, with $Q=2P-\omega$ |
| $\nu,\lambda$ | $v_Z(J_2),v_W(J)$ |
| $g,h,c$ | $v_Z(G),v_W(G),v_W(A)$ |
| $K_Z,K$ | Inputs to $Z,W$ from other prime powers of exponent at least four · 其他高次行给两主列的份数 |
| $r,\gamma,E$ | Sizes of the products of $t,t^{a_t-2},t^{a_t-4}$ over those other rows · 外部根基、超二次及超四次代价 |
| $\gamma=2r+E$ | Total external output size is $4r+E\le2\gamma$ · 外部总输出上界 |
| Six · 六次 | $J_2=ZV$, $v=[V]=6-P-R$. A row $ib$ pays $i,b$ to $Z,W$. Lowercase e in an input pair denotes an external source · 输入对中的小写 e 指外部行 |
| Ten · 十次 | $V=J_2$, $\beta=10-P$. In type 0, $v=[C_H]$, $f(H)=Z^2W^k C_H$. Source letters Q, B, J, E denote $q+1,J_2,J$ and external supply · 字母 B 与多项式 $1+A$ 分开 |

## 3. Actual payers · 实际供给者

**Reduction inputs.** Take a bounded collection of positive-size high-exponent bases containing $Z,W$. Include $p,q$ and the square bases paying into this collection. If $u_1,u_2$ are the smallest and second smallest sizes among the selected high-exponent bases, the remaining external cost satisfies

$$
       \Gamma\ge\frac7{10}\min(u_1,u_2/2).
$$

In this setting a sole missing input cannot be one copy of the unique strictly smallest core base. Two external inputs to the same column of size $x>0$ cost at least $5x/4$ under the same-column estimate. These are separate hypotheses used in the notes. See [sixSPair](e6.md#sixspair) and [sixWPay](e6.md#sixwpay) for their uses.

有限核心由有界条正大小高次行、$p,q$ 以及向这些高次行付款的平方底数组成，高次行包含 $Z,W$。$u_1,u_2$ 只在所取的高次底数中排序。$\Gamma$ 是未纳入的超二次代价。唯一严格最小的核心底数不能单独构成一份缺口。同列两份的 $5x/4$ 是另用的输入。

**Local consequence.** For a payer $t^a$ supplying a multiset of targets of total size $D$, count every share in $D$ but include the payer only once. With fixed $a$, $a[t]\ge D$. For $a\ge6$, its cost is at least $2D/3$. If $a$ tends to infinity the same lower bound follows from $(a-2)/a\to1$ with the output size estimated before passing to the limit. A single fourth-power payer of a target of size $x$ has $[t]\ge x/4$. With $R>1$, adjoining it to $Z,W$ gives

$$
              \gamma\ge x/2+(7/10)\min(x/4,1/2).
$$

标记的份额按重数计，底数只纳入一次。若 $t^a$ 给 $H$ 一份，又给 $W$ 共 $b$ 份和普通行 $Y_i$ 各 $n_i$ 份，固定指数时有 $a[t]\ge[H]+b+\sum n_i[Y_i]$。若指数无界，应先对实际输出估计，再取极限。不要把这个已付部分重复当成余量。

## 4. Fixed curves · 同曲线与扩充

**Reduction inputs.** The selected coordinates are integral at the points of a fixed genus-zero curve with one or two geometric poles. Write $n=\deg W$ and let $s_0$ count the geometric poles. On this curve the size of a coordinate is its degree divided by $n$. With one pole use polynomials. With two poles use Laurent coordinates after splitting the poles, and the normalized exponent span. Use multiplicative divisibility on a common curve only after the required coordinates have been included and the divisibility transferred.

所用坐标在固定亏格零曲线上取整值。单极点用多项式，双极点分裂后用 Laurent 表示及归一化指数跨度。仅当坐标已在共同曲线上且原整除已转移时，才在同一参数上合并重数。

For adding a new prime coordinate $x$ of positive finite size, take a fixed squarefree polynomial $F$ with integer coefficients and $F(0)\ne0$. For already included **distinct** prime coordinates $X_i$ suppose $\prod X_i^{b_i}\mid F(x)$. Put $L=\sum b_i[X_i]$ and $\delta=(2-s_0)/n$. The extension step used here allows either of the following conditions.

1. $L>[x]+\delta$.
2. $L>\delta$ and $x$ divides the integral value of a fixed nonzero rational function on the old curve, for example an already included row output.

扩充正且有限大小的新素数坐标时，$F$ 固定、无重根且常数项非零，$X_i$ 为已纳入的互异素数坐标。条件一要求已知给付大小超过新底数大小加损失。条件二还使用一份旧曲线上的已知输入，此时已知给付大小只需严格超过损失。每次扩充后重新检查极点数和适用分支。

**Local derivative test.** In characteristic zero, $Z^2\mid f(X)$ implies $Z\mid X'$ since $f$ is separable. For a nonconstant polynomial $X$ this gives $\deg X>\deg Z$. The strict degree drop requires justification in a Laurent or positive-characteristic argument.
特征零单极点时，两份 $Z$ 导致严格次数差。双极点或正特征中须另作论证。

## 5. Finite disks · 有限分盘与取极值

**Local arguments.** Work over $\mathbb C_\ell$ with a finite family of disjoint closed disks of positive radii in the value group. For a nonzero polynomial $X$ let $u_i(X)=\log_\ell\|X\|_i$ and let $n_i(X)$ count its roots in disk $i$ **with multiplicity**. Translate and scale the disk, divide by a scalar of the same Gauss norm, then reduce. The reduction has degree $n_i(X)$ by factorization. Products and divisibilities are preserved up to nonzero scalars. Direct reduction without rescaling uses norm one.

在 $\mathbb C_\ell$ 的有限个互不相交闭盘上，范数对数与计重根数均对乘积可加。归一化约化前先除去同范数标量，所得次数就是盘内计重根数。文中“单位”指范数为一，不指无零点。

**Coverage test.** Suppose all roots of $Y$ are in the union and $F_m(Y)$ has a root in **each** disk. Then each disk contains a root of $Y$ and

$$
              n_i(F_m(Y))=(m-1)n_i(Y).
$$

Indeed the norm is at least one since the roots of $F_m$ are units. On disks with $n_i(Y)>0$ the identity follows by reduction. A remaining disk with an output root would exceed the total degree. This also covers every output root.

覆盖检验有两个前提。$Y$ 的全部根已在盘并中，并且每个盘内都有 $F_m(Y)$ 的根。在已有 $Y$ 根的盘上直接计次数，若其余盘还有输出根就超过总次数。仅由 $Y\mid q+1$ 和 $W\mid f(Y)$ 不能直接断言每个原盘已有 $f(Y)$ 根。

**Extrema.** If the roots of both $X,Y$ are covered, $\deg Y>0$ and $\alpha=\deg X/\deg Y$, then for $u_i(X)-\alpha u_i(Y)$,

| Extremum · 极值 | Bound · 根数界 |
|---|---|
| maximum · 最大 | $n_i(X)\le\alpha n_i(Y)$ |
| minimum · 最小 | $n_i(X)\ge\alpha n_i(Y)$ |

For a proof, assign mass $m_i=n_i(X)-\alpha n_i(Y)$ to each disk. The total is zero. Factorization expresses the potential, up to a constant, as $\sum_j m_j\log_\ell d_{ij}$, where $d_{ii}$ is the radius and $d_{ij}$ is the distance between the disks for $i\ne j$. On the nesting tree of enclosing disks, the slope towards a child is minus the mass below it. Interior slopes sum to zero. At a maximal leaf the final slope is nonnegative, so $m_i\le0$. A minimal leaf gives the reversed inequality.

赋质量 $m_i=n_i(X)-\alpha n_i(Y)$，总质量为零。由因式分解，势函数为盘间对数距离的加权和加常数，对角取半径。包围盘树上向子树的斜率是该子树质量的负值，内点满足斜率平衡。最大叶末边斜率非负，最小叶相反。比较两个盘时只传回共同的全局大小约束。

**Opening powers.** In characteristic $\ell$, factor out the greatest common $\ell$-power justified for the specified polynomials before differentiating. Track whether degrees and counts of distinct roots have been multiplied back. At a common root, add all prescribed orders for a product before subtracting a derivative loss.
先说明哪些多项式可以同开，再使用非零导数。不同根数和次数要采用同一尺度。共同根的指定重数先相加，再计算求导损失。

## 6. Decic entry quantities · 十次入口的辅助量

For the type-0 model let $f(x)=W^{k_x}C_x$ over all ordinary square rows (excluding $p,H$). The input $F$ is the positive part of the limit of $\sum_x (k_x-\log_W C_x)$. After the zero-share rows are omitted this gives the relaxation $F=0$ or $F\le 2U-2D_1$, with $D_1$ the total size of the listed rows. The row sizes of any omitted tail are bounded below as in [the allocation notes](e10.md#tenuzeroz).

编号 0 的普通平方行不含 $p,H$。$F$ 先对全部普通行求和、取极限再取正部。不给 $W$ 的行对原和式贡献非正。只列正份行时应使用上面的放宽条件。

The correction $\mathcal B_*$ in the entry inequalities accounts for sources outside Q and B. For a target prime $z$, let $m_z=v_z(GJ_2)$ and let $d_z$ count the inputs from $G,J_2,J$ and the other high-exponent outputs. The correction uses coefficient $d_z+1-2\mathbf 1_{m_z>0}$ on external high-exponent columns, plus $2[z]$ per square column other than $p$ with $m_z=0$. As with the other budgets, take the relative log of the products before passing to the limit. The program takes the bounds on this correction as inputs.

修正量 $\mathcal B_*$ 对外部高次列按上述系数计大小，另对 $p$ 以外且 $m_z=0$ 的平方列计两倍大小。分配到某行的两份都在 Q、B 之外时，要从这项扣两倍。两份都在 Q、B 内时，另从 $a_*=4+2\beta+2\omega-R-h$ 扣一倍。入口对这两个预算的约束作为输入。

## 7. Original calls · 原两题的适用边界

- **Six.** [sixS](e6.md#sixs) assumes $W^3\mid q+1$, $Q\ge 2R+4+\gamma$ and the earlier one-crossing restrictions. At $R=17/15$ the strict bound $2P<8$ is an input. Apply [sixWLower](e6.md#sixwlower) before [sixX](e6.md#sixx). The [endpoint proof](sixEndpoint.md) lists the remaining angle, residue and source hypotheses. The bounds for $R>1$ cannot simply be extended to $R\le1$.
- **Ten.** In type 0 the reduction gives $Z\nmid A$, $Z^2\mid q+1$ and $s=[H]=R+(k+v)/2<2R$. The double-pole step uses the three-adic separation input $Z^a\mid f(H)\Rightarrow[H]\ge aR$ for $a\ge2$ on the common component. This excludes two poles. The remaining [entry inequalities](e10/region.cjs) and the [source restrictions](e10.md#tenuzeroz) are conditional inputs to the [replay](e10/README.md). When $\lambda=h=k=0$, none of $W\mid J,G,f(H)$ is available from those valuations.

六次端点特别需要 $2P<8$、旧有限核心余量和分盘的选盘结论。十次编号 0 用 $Z\nmid A$ 与三进分离排除双极点，程序从列明的条件开始。$\lambda=h=k=0$ 时不能沿用正交叉的根覆盖。两项任务都没有涉及全部有限例外。
