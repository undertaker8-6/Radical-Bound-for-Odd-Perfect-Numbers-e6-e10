# Effective bounds and finite exceptions · 有效界与逐例排除

[Current tasks · 任务表](OPEN_CASES.md) · [Theorems · 定理](PREREQUISITES.md) · [Issue #3 · 认领任务](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/issues/3)

Here $N$ is one odd integer with $\sigma(N)=2N$, $3\nmid N$ and $\operatorname{rad}(N)^2\ge N$. Write $F_n(x)=1+x+\cdots+x^{n-1}$ and $f=F_3$. A row $x^a\parallel N$ supplies $v_y(F_{a+1}(x))$ copies of $y$. Its length is $a+1$. At odd primes the incoming total equals the exponent in $N$.

这里处理实际整数。以下分配沿用项目的逐例归约。可引用列出的阶段结论并注明依赖。无穷子列上的上界、严格号和固定曲线都须另证逐例版本，不能直接套用。以下给出任务范围与可用输入，尚无穷尽所有整数的总表。

## E · Obtain an effective range · 建立可计算的范围

Bound all candidates in a branch by an explicit computable expression, or give a direct contradiction for every integer in it. Track constants, threshold cases, exceptions from prior reductions, and the dependence on exponents that may vary. A bound for one fixed exponent does not by itself bound the union.

逐支给出可计算的界，或直接对全部整数推出矛盾。写清界控制哪个变量、如何推出其余变量有界、如何覆盖变化的指数和归约中的例外。调用定理 A 时应处理例外闭集及其上可能的点。若使用大数阈值，须明确阈值以下留给哪一项。

## F5 and F7 · One supplier twice · 同一高次行给两份

In the square-row reduction $p^2$ supplies the Euler prime $q$. For the repeated supplier write

$$
 z^{n-1}\parallel N,\qquad F_n(z)=Lp^2,\qquad f(p)=Aq,\qquad t=v_z(A(q+1)).
$$

The outstanding lengths in this reduction are $n=5,7$ with $t=0,1$ and $z\nmid A$. For a square row $x_i^2$ paying into $z$, write $f(x_i)=C_i z^{b_i}$ with $z\nmid C_i$. If external high-exponent rows supply $j$ copies of $z$ and $s_i$ copies of each $x_i$, record

$$
 t+j+\sum_i b_i=n-1,\qquad D_0=z^j\prod_i x_i^{s_i}.
$$

For each $x_i$, also record the shares from $L$ and $q+1$. Check the reduced denominator of the core product of $\sigma(x^a)/x^a$ over $p^2,q,z^{n-1}$ and the selected square rows. Track who pays each remaining factor. Cover both lengths, all surviving denominators and the possibilities for a common supplier.

F5 认领行长五，F7 认领行长七。上述 $D_0$ 记录外部行补入核心的份额。每一条平方行还要核对来自 $L$ 和 $q+1$ 的份数。特别避免把相同的份数合计误当成相同的供给关系。下面的 F7a 只处理 F7 的一部分，F7b 包括所有其余分配。

### F7a · A specific remaining family · 一组可直接接手的整数条件

Take $t=1,D_0=z^2$. In the two positions with square outputs of multiplicities one and two, use the earlier reduction to **two distinct** external suppliers $R^4,S^6$. The alternative with a tenth-power supplier in these positions has already been excluded. In this section only, $R,S$ are prime bases, $B,J$ are cofactors and $h$ is a valuation at $S$.

$$
 \begin{gathered}
 F_7(z)=Lp^2,\quad f(p)=Aq,\quad q+1=dzu^2v^2,\quad
 f(u)=Bz,\quad f(v)=Jz^2,\\
 F_5(R)=bz,\qquad F_7(S)=cz,\qquad
 B=R^i S^a B_0,\qquad J=R^j S^{d'} J_0 .
 \end{gathered}
$$

Here use $d'$ for the exponent of $S$ in $J$, so $d$ in $q+1$ is a separate integer. In this subsection $j=v_R(J)$ replaces the earlier denominator index. Put $\gcd(B_0J_0,RS)=1$, $I=i+j$, $h=a+d'$, $r=\log_z R$, $s=\log_z S$ and $D=\log_z(BJ)$.

局部记号中 $R,S$ 是素数，$B,J$ 是余因子，$j$ 改指 $v_R(J)$，$D$ 是普通对数比。保留 $v<z^2$，对 $u<z$ 和 $u\ge z$ 都须交代。以下各项仅在本小节假设内使用。这里 $d'$ 是 $S$ 在 $J$ 中的指数。

| $I$ | Range to cover · 需覆盖的范围 | Additional inputs · 附加条件 |
|---|---|---|
| 1 | $2\le h\le5$ | $h=5$ forces $(i,j)=(1,0)$, $a\ge1$ and either $d'=0$ or opposite signs at $S$ · 五份时另有符号限制 |
| 2 | $1\le h\le4$ | For $(i,j)=(0,2)$ use $h\le3$. For $(2,0)$ with $h=4$ only $(a,d')=(2,2)$ with opposite signs at $S$ remains · 其余位置另计 |
| 3 | $1\le h\le2$ | $d'=0$, with $(i,j)=(3,0)$ or $(1,2)$, the latter with opposite signs at $R$ · 后一种在 $R$ 处反号 |

Choose the sign of $2v+1$ to agree with $2u+1$ modulo $z$. At a prime dividing both $B$ and $J$, compare these same signed values modulo that prime. Their squares are congruent to $-3$ there. Both the signs and the assignments of $R,S$ matter.

先在 $z$ 处选定符号，使 $2u+1$ 与带符号的 $2v+1$ 同余，再按原符号比较 $R,S$ 处的同号与反号。以下可用的界有意只写在适用的分支中。

- In F7a use $BJ<z^{45/31}$. The split $(a,d')=(3,2)$ is excluded. For $(a,d')=(3,1)$ only $(i,j)=(1,0)$ with opposite signs at $S$ remains.
  全组沿用余因子界，跳过三加二及三加一已排除的符号情形。
- For $h=5$, $D\ge1393/1000$ implies $s<199/1000$. The subcase $(i,j,a,d')=(1,0,4,1)$ with opposite signs at $S$ has $1/4<r<147/500$ and $173/1000\le s<24/125$.
  五份列尚须处理较低区域。四加一反号分配可从这个区间开始。不要把它的附加界移到其他分配。

### F7b · All other positions · 行长七其余分配

Include every surviving value of $t$, partition, denominator and supplier assignment outside F7a. If using a residual list, supply the map from the incoming counts to that list and handle empty sets explicitly.

请按 $t$、平方行分拆、分母和供给者分别列出 F7a 以外的余项。若直接排除整个上位分支，只需写明覆盖范围。

## F2 · Two suppliers once each · 两条不同高次行各给一份

Consider $F_{a+1}(X)=pJ_X$, $F_{b+1}(Y)=pJ_Y$ with distinct high-exponent bases. Cover every surviving pair of exponents and all allocations in the individual-integer reduction. In the $Z^4,W^e$ case use the following local inputs. These examples do not restrict the global task to these values of $e$.

| Domain · 限定范围 | Available bound · 已有界 |
|---|---|
| $Z^4,W^{16}$ | $h=v_W(A(q+1))\le9$, sharpened to $h\le5$ if $Z^2\mid J_2$ |
| $Z^4,W^{n-1}$ with $n\ge17$ and $Z^2\mid J_2$ | $n$ is prime and $n\le73$ · 仅限这支的行长界 |

须分别处理 $Z$ 不足两份、恰为两份或更多份的实际赋值，并核对其余分配和有限阈值。无穷子列阶段已结束的指数也可能留下有限例外。表中的 73 不能当作全局界。

## G · Complete the proof · 全局合并

Supply an exhaustive implication from the original counterexample to the cases covered, including all exceptional and bounded ranges and every equality boundary. Attach exact integer certificates or a proof for each residual range. Identify any upstream input still required and any part that has only been assumed for this collaboration.

从原始反设逐步列出分支与去向，覆盖所有等号端点、例外集合及界内余项。对共同使用的输入给出明确出处与假设。标明哪些结论仍按协作约定使用，完成依赖与量词核对后才能主张全称命题。
