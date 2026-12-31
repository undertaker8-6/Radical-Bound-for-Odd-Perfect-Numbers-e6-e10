# Excluding the sextic endpoint · 六次单交叉的端点补证

[Overview · 总览](README.md) · [Inputs · 前置引理](PREREQUISITES.md) · [Earlier notes · 前稿](e6.md) · [Original issue · 原题](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/issues/1)

> [Follow-up by gfhdhytghd](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/research/e6-ancestors.md) · [Current tasks](OPEN_CASES.md). 本页记录端点推导，本轮已采用合作者对该分配的全区间结论。

**Original endpoint result.** With $e=6$ and $(\nu,g,h)=(1,0,3)$, the earlier closed bound and the argument below give

$$
                      \frac45 < R < \frac{17}{15}.
$$

This concerns a proposed infinite subsequence. It gives no fixed positive distance from the upper endpoint. The Chinese proof below cites the original line numbers at a pinned public revision. For an independent check of the last step, run `python3 sixEndpoint.py` with Python 3.9 or newer.

## Proof guide

1. **Order of dependence.** First use [sixWLower](e6.md#sixwlower) only for the closed bound. Within that range, [sixX](e6.md#sixx) gives $Q\ge2R+5$ and a single pole when $R>1$. At the endpoint this is $Q\ge109/15$. The proof of this later inequality works on the closed range.
2. **Row 13.** If $v=6-P-R\ge R$ then $P\le6-2R$. The size and cost bounds force both inputs of row 13 to come from $q+1$. The characteristic-zero derivative bound gives $(7+R)/2\le P+\omega=3P-Q\le13-8R$. At $R=17/15$ this would say $61/15\le59/15$. This comparison alone addresses just one row.
3. **Other rows.** The high-$Q$ argument still gives $Q\le673/90$ because the strict inequality $\gamma<26/15$ survives the limiting comparison. In the resulting range, $\gamma\le109/90$ and the residual cost is at most $13/90$. Section 3 checks the equalities needed to retain the strict two-target bound. Section 4 lists the exact assumptions passed to the enumeration.
4. **Reproduction.** The verifier enumerates 32 size-feasible row patterns and eliminates real affine inequalities by exact integer Fourier–Motzkin steps. With a deliberately weakened cost test it retains one assignment, $20.11.01$ with inputs Qe, QQ and QJ. Restoring strictness eliminates it. A separate test using the derivative of row 20 also gives zero. The script verifies the comparisons and finite enumeration. The underlying cost, curve and disk results remain mathematical inputs.

## 中文证明

本文针对[公开问题 1](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/issues/1)，以公开选编 [e6.md 的 5d6a418 版本](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/blob/5d6a418b321eae0690c1b947f3ef89780df9434c/e6.md) 为准。同目录的 [sixEndpoint.py](sixEndpoint.py) 只用 Python 标准库。本文是一份供核对的条件证明，所有新计算均可独立运行。

**范围与结论。** 沿用选编中整数 abc、截断 Vojta、无穷子列、固定曲线、有限核心、角关系、特征二分盘和来源限制的各项输入。在 $e=6,\nu=1,g=0,h=3$ 这一支，已有 $4/5<R\le17/15$。下文排除等号，得到 $4/5<R<17/15$。仅凭这一严格界不能推出与端点相隔一个固定正数。其余区间、其它分支和个别整数均不在本结论内。

## 1　先把 13 行的旧上界换掉

$[X]$ 表示相对于 $W$ 的对数大小。记 $R=[Z],P=[p],Q=[q],\omega=[A],j=[J],v=[V]$，$\gamma$ 为外部高次行的超二次总代价，$r$ 为其底数大小和。由 [sixS 第 2 节](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/blob/5d6a418b321eae0690c1b947f3ef89780df9434c/e6.md#L155-L165) 及 [sixX](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/blob/5d6a418b321eae0690c1b947f3ef89780df9434c/e6.md#L2129-L2138)，
$$
  Q=2P-\omega\ge 2R+4+\gamma,\qquad
  j=4R-P,\quad v=6-P-R,\qquad W^3\mid q+1 .
$$
在已得闭区间内，$R>1$ 时另有 $Q\ge2R+5$ 且仅余单极点。这里可以用后稿。旧稿的严格比较只用于 $R>17/15$；先得闭上界，再由 sixX 处理闭区间中 $R>1$ 的部分，不要求端点已经排除。

事实上若有 $13$ 行 $H$，在 $19/17<R\le17/15$ 就有 $v<R$。设 $v\ge R$，则
$$
 P\le6-2R,\qquad\gamma\le8-6R<22/17,\qquad
 y=[H]\ge(R+3)/2>35/17 .
$$
由 $2P\ge2R+5$ 知 $j\le3R-5/2\le9/10,\ v\le7/2-2R<43/34$，两项都给不了 $H$。若外部给一份，按 [sixSMid 的实际费用](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/blob/5d6a418b321eae0690c1b947f3ef89780df9434c/e6.md#L392-L402)，代价至少为 $2y/3$ 或 $y/2+7/20$，均超过 $22/17$。因此 $H$ 双收 Q，这一步没有把反设 $\gamma<1$ 时的分配直接搬到端点。

由 $W^3H^2\mid q+1$ 及[特征零微分](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/blob/5d6a418b321eae0690c1b947f3ef89780df9434c/e6.md#L928-L936)，$2+y\le P+\omega$。简言之，$B=A+1$ 时微分式
$$
 (4B-1)(2p+1)'-2B'(2p+1)
$$
非零，因为 $2P>\omega$。在 $G=p^2+p+B$ 的每个重数 $m$ 的根至少保留 $m-1$ 阶，故被 $W^2H$ 整除。于是
$$
       \frac{7+R}{2}\le 2+y\le P+\omega=3P-Q
       \le 13-8R < \frac{7+R}{2}.
$$
末步等价于 $17R>19$。在 $R=17/15$，这就是 $61/15\le59/15$ 的矛盾。此处解决了招募帖的 $v\ge R$ 子情形。排除整个端点还需要以下步骤。

## 2　高 Q 的端点检查

以下固定 $R=17/15$。在 [sixWLower 第 1 至 3 节](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/blob/5d6a418b321eae0690c1b947f3ef89780df9434c/e6.md#L2051-L2083) 中，端点仍有
$$
                         Q\le52/9+3R/2=673/90 .
$$
为明确严格号的来源，反设超过此值。沿用 [sixWJoint 第 1 节](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/blob/5d6a418b321eae0690c1b947f3ef89780df9434c/e6.md#L1918-L1952) 的严格输入 $2P<8$、联合扣除和 [sixVPure](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/blob/5d6a418b321eae0690c1b947f3ef89780df9434c/e6.md#sixvpure) 的选盘排除。此时 $Q>82/11$，且
$$
 \gamma<4-2R=26/15,\quad r<13/15,\quad c_*<14-11R=23/15 .
$$
$c_*$ 是普通给付行剥掉两主列之后的总输出大小。$c_*\ge1$ 时 $Q\ge584/75>70/9$，故仍可用联合扣除。逐项变化如下。

1. 三份大小至少一、合计至少 $2+R$ 的外部输入中，出现至少六次或指数无界的供给者将要求 $\gamma\ge(2+R)/2+1/6=26/15$，违反已有严格上界。只有一或两条四次供给者时另付 $7/40>1/6$。三位给重复目标时费用至少 $3/2+1/2$。故原来的三份分类成立。混合行双取外部且至少给三份也要求 $5(R+2)/8>26/15$。$11$ 双收外部后无法再标记主列或第二条混合行，余下精确角排除沿用 [sixV](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/blob/5d6a418b321eae0690c1b947f3ef89780df9434c/e6.md#sixv)。若仅给 $W$ 三份，需单独注意这三份合计小于 $2+R$。同一位给两份代价至少二，三位不同则同列任两份加另一份至少 $5/4+1/2>26/15$。

2. 因 $r<13/15<7/8$，在纯行一、二份配对的第二种大小范围用 $6/7+7/6=85/42$，在第一种用 $61/30>85/42$。余项至少为列大小的 $22/21$。两列无法同时配对。发生一份 $W$ 与一份 $Z$ 联扣时，严格界给
$$
         c_*<14-11R-(1+R)/4=1.
$$
两份按一计时得 $c_*<31/30<22/21$。故原文对两条纯行共存的排除保留，包括 $X$ 向 $W$ 给两份却双收外部时对同一位实际供给者的合并扣除。双收 Q 的排除用 sixVPure 第 2 至 4 节。各列至少一条纯行，同列三份单靠外部已不可能。
3. 遂只余各一条纯行、$K=K_Z=1$，分别给 $W,Z,X$ 的三条四次供给者不同。给 $X$ 者的大小 $d<1/3$，严格性来自 $\gamma<26/15$。原文的四次重根界仍给 $d\ge3/10$。于是三条全纳入后的代价严格小于
$$
                   4-2R-(1+R)/2-3/5=1/15<7/80 ,
$$
与有限核心矛盾。这里保留的上游输入包括选编中以文字引用的四次供给重根界，附带程序未重证该界。

## 3　低 Q 下两目标的严格界

现在
$$
  109/15\le Q\le673/90,\qquad
  \gamma\le109/90,\qquad r\le109/180 .
$$
第一项下界取自 sixX。此处不再调用 [sixWLower 第 4 节](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/blob/5d6a418b321eae0690c1b947f3ef89780df9434c/e6.md#L2085-L2114) 第一段的旧严格比较。

按该节第二段，不能从外部同时给两个不同目标各一份，其中一者至少为一、另一者至少为 $17/15$，**包括两个等号**。保留所有可能等号来核对。若至少一位为六次及以上或无界，费用至少 $16/15+1/6>109/90$。同一四次行时额外 $7/20$ 也足够。不同四次行时令大小分别 $u\ge1/4,\ t\ge17/60$。剩余代价
$$
             \rho=\gamma-2u-2t\le 13/90 .
$$

同列两份至少 $5/32$，两不同列的两个底数至少 $1/8$，其中一个至少 $17/120$，因为小于这个数的只能是给第一条四次底数的那条小平方行。沿原文计算，费用下界减去 $13/90$ 为
$$
 \frac1{16}+\frac{17}{240}+\frac{119}{9600}-\frac{13}{90}
       =\frac{37}{28800}>0 .
$$
故新分母恰为一份。沿用 [sixTSecond](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/blob/5d6a418b321eae0690c1b947f3ef89780df9434c/e6.md#sixtsecond) 的单份分母和两次取余，按实际列序记 $u_1,t_1$，最小底数和单份分母大小为 $s,l$。仍有 $2\rho/2.7<1/8$，$l\le4\rho/3<1/4$，$s>\rho$ 时还有 $l\le6\rho/5<3/16$。若 $s=l$，无论 $s\le\rho$ 与否都给 $4s<3/4$，第三行的排除不变。于是
$$
           2s\le t_1,\qquad 4u_1\le t_1+2s+2l.
$$
当 $s\le\rho$，右侧至多 $17/60+(14/3)(13/90)=517/540<1$，第一步用 $\max(t,u)+(14/3)(\gamma-2u-2t)$ 对两个变量都递减。当 $s>\rho$，
$$
          t_1+l\le109/180-1/4+(7/10)(13/90)=137/300<1/2 ,
$$
再用 $2s\le t_1$。两路都违反 $4u_1\ge1$。因此 $K+K_Z\le1$（同列两份另用 $5/4$ 界）。若 $K=1$ 则每个从外部收份的普通行大小严格小于 $17/15$。若 $K_Z=1$ 则严格小于一。

## 4　行型和可重放的最后一步

$sixWLower$ 第 5 节的选盘保留严格余量，
$$
             Q-2R/3\ge293/45=651/100+1/900.
$$
故仍可取 $651/100<C<Q-2R/3$。下界超过 $781/120=(11/12)(71/10)$ 和 $3+(5/6)(25/6)$，于是按 [sixWPay 第 3 节](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/blob/5d6a418b321eae0690c1b947f3ef89780df9434c/e6.md#sixwpay)，仅 $W$ 范数大，$t-4z/3>251/100$，$z<3/2$。沿用其余盘上限制。这里的 $t,z$ 只在本段表示局部次数。

下面列出独立核验程序使用的全部线性条件。Q、J、e 分别指 $q+1,J$ 和外部高次行的输入。$ib$ 表示普通行向 $Z,W$ 各给 $i,b$ 份。写 $x$ 为行大小，$c_x=2x-iR-b$。

* [行型和角关系](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/blob/5d6a418b321eae0690c1b947f3ef89780df9434c/e6.md#L1801-L1806)。两列合计 $(3-K_Z,3-K)$。行型取 $01,02,10,11,12,13,20,21,22,31$，$11$ 至多两条，$c_x\ge0$。每种纯行至多两条，成对只能各一份且较大者至少为该列大小。任三条中至少一条不超过 $109/180$，且至少一条不超过这三条的 $c_x$ 之和，两条可以不同。这里 $r<2/3,\ r<2R/3,\ R+1/2>1+r,\ 2\gamma<3$，故原角关系排除仍适用。至多两条大于 $r$，至多两条不超过 $r$，总行数至多四。
* [移位与剩余范数](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/blob/5d6a418b321eae0690c1b947f3ef89780df9434c/e6.md#L559-L564)。给 $W$ 一份的行与给至少两份的行同在，前者大小至少 $2/3$ 或后者至少二。在 $20.11.01$ 型中还用 $2x_{01}\le c_{20}+2c_{11}+2c_{01}$。
* 各行从 Q、J、e 取两份。按选盘结论，不收 V，混合行不取 J，给至少三份的混合行不双取 Q，且 [21.11.01 的 21 和 11 不能分别取 Qe 和 QQ](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/blob/5d6a418b321eae0690c1b947f3ef89780df9434c/e6.md#L1460-L1464)。[互供条件](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/blob/5d6a418b321eae0690c1b947f3ef89780df9434c/e6.md#L392-L402)给 $i\ge2$ 时不取 J，$i>0$ 时不取 JJ。$10$ 行收 J 则 $7x\ge4R$，见 [sixTBalance](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/blob/5d6a418b321eae0690c1b947f3ef89780df9434c/e6.md#L825-L826)。这些限制在 $J$ 约化为常数时只作放宽。
* Q 给普通行的合计大小至多 $673/90-3=403/90$，J 至多 $4R-109/30=9/10$。若一行收 e，费用至少为 $2x/3$ 或 $x/2+(7/10)\min(x/4,1/2)$。由 $\gamma\le109/90$ 先得 $x<2$，而 $27x/40\ge2x/3$，故 $x\le109/60$。另加第 3 节 $K,K_Z$ 的不同目标界。
* e 给普通行合计大小加 $K+K_ZR$ 至多 $2(109/90)-7/80=1681/720$。确实标记目标大小均至少 $1/2$。如有六次及以上或无界指数给出标记，则在两倍代价中至少多付标记大小的 $1/3$。若全是四次，纳入所有实际供给者后，最小底数大小及次小之半均至少 $1/16$，尚须支付 $7/160$，两倍即 $7/80$。同一供给者纳入一次，标记按份数计。没有标记时上界显然成立。

运行

~~~sh
python3 sixEndpoint.py
~~~

程序按无序行型和每行的无序来源对穷尽，变量取有理数，统一以 $1/5040$ 作单位而不要求落在网格上。逐个枚举析取，在线性系统上以正整数倍消去一上界和一下界，任一边严格就保留严格号。若缺少一侧，变量可向无界方向选取。由 Fourier–Motzkin 消元的充要性，这种检查对实数可行性也精确。程序不调用浮点求解器。

|检查|大小筛后的行型数|保留来源数|
|---|---:|---:|
|只把 $K=1$ 的标记界放宽至 $x\le17/15$|32|1|
|保留第 3 节的严格号|32|0|
|保留弱标记界，另对 $20$ 要求 $x>R$|32|0|

第一行只余 $(K,K_Z)=(1,0)$、$20.11.01$，依次取 Qe、QQ、QJ。它要求 $x_{20}\ge R$，而它自身又收外部一份，故第 3 节已直接排除。第三行提供一个交叉核对。任何 $20$ 行都不收 J、V，双收 e 又需 $\gamma\ge5x_{20}/4\ge17/12>109/90$，故必收 Q。若 $x_{20}=R$，这条行因收 Q 可以加入固定曲线。特征零单极点参数下 $Z^2\mid f(X)$ 且 $f$ 可分，故 $Z\mid X'$，但 $\deg X=\deg Z$，矛盾。

因此在列明的输入下端点不可能。这里的脚本只检验新常数和最后的分配，未验证上游定理、曲线扩充或选盘引理本身。特别地，原帖的 13 行问题和全部端点是两个层次，前者只需第 1 节，后者还需要第 2 至 4 节。
