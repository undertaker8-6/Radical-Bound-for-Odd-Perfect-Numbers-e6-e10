# Open cases · 未决分支表

[Overview · 总览](README.md) · [Prerequisites · 前置引理](PREREQUISITES.md) · [Six · 六次](e6.md) · [Ten · 十次](e10.md)

This table tracks the two public calls. An open allocation is a set of necessary conditions, not an integer solution. A row outside the selection has no completion claim here. The counts below use different units and cannot be added across tables.

本表供认领公开子题使用。保留项只满足一组必要条件。选编以外只列范围，不据此判断个别分配的可行性或完成度。不同表格的计数不可相加。

## Six · 六次

Fix $(\nu,g,h)=(1,0,3)$ and $R=[Z]$. An endpoint review and a proof for an interval are separate tasks.

| Area · 范围 | Status · 状态 | A useful contribution · 可交付的结果 |
|---|---|---|
| $R=17/15$ | [Conditional exclusion for review · 条件补证待复核](sixEndpoint.md) | Check the strict two-target cost, the $1/900$ margin and the last row · 核对两目标严格界、选盘余量与末项 |
| $1<R<17/15$ | Open · 未决 | With $Q\ge2R+5$ and a single pole, exclude a family or give a uniform smaller upper bound · 利用单极点和新下界排去一族或得到统一新上界 |
| $4/5<R\le1$ | Open · 未决 | Prove a bound that applies here, specifying the pole cases and treating $R=1$ explicitly · 单列等号并说明适用的极点类型 |

The endpoint argument also gives $v<R$ for a row of type $13$ when $19/17<R\le17/15$. It does not rule out all such rows. For a row $ib$, the digits are the shares of $Z,W$ in $f(x)$.

端点稿对 $19/17<R\le17/15$ 内出现的 $13$ 行还给出 $v<R$。该结论单独使用时并未排除此区间内的所有分配。行型 $ib$ 的两位是 $f(x)$ 给 $Z,W$ 的份数。

[Claim an interval or review the endpoint · 认领区间或复核端点](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/issues/1)

## Ten · 十次

Fix $5R>11,\ g=2,\ K_Z=0$, type 0. There is a single square row $H^2$ supplying two factors of $Z$. All 23 open IDs have $\lambda=h=c=i=0$ and $U=10-K-k$. The [inventory](e10-labels.csv) and [replay](e10/README.md) provide the individual keys.

| Source · 来源 | $k$ | $K$ | Count · 数目 | First dependency · 首要条件 |
|---|---:|---|---:|---|
| QE | 1 | 0, 1, 2, 3, 4 | 5 | $W\mid f(H)$ |
| QE | 2 | 0, 1, 2, 3 | 4 | $W^2\mid f(H)$ |
| QE | 3 | 0, 1, 2 | 3 | $W^3\mid f(H)$ |
| QE | 4 | 0, 1 | 2 | $W^4\mid f(H)$ |
| QE | 0 | 0, 1, 2, 3, 4 | 5 | One Q input, coverage needed · 单收 Q，需补覆盖 |
| QQ | 0 | 1, 2, 3, 4 | 4 | $Z^2H^2\mid q+1$, coverage needed · 双收 Q，需补覆盖 |

For the 14 positive-$k$ QE labels, use $H\mid q+1$ and $Z^2\mid f(H)$ to cover the roots of $H$ and its output, then use $W\mid f(H)$. Track all payments by the actual external supplier. For the nine zero-$k$ labels, prove coverage or bypass it. In particular $K$ counts all external payments to $W$. It does not say how much the supplier of $H$ pays to $W$.

十四个正 $k$ 的 QE 标签可沿 $H$ 的输出覆盖 $W$，应追踪供给 $H$ 的实际外部行还能承担哪些份额。九个零 $k$ 标签需另证覆盖或绕开这一步。$K$ 是全部外部行给 $W$ 的份数，不能全部扣到给 $H$ 的那一行。

[Claim a family or an ID · 认领一族或单个编号](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/issues/2)

## Other work needed for the full statement · 从子题到全命题

| Level · 层次 | What still needs a separate argument · 需要另证的部分 |
|---|---|
| Infinite subsequences · 无穷子列 | Complete the covered intervals and IDs, then account for other parameter choices and distributions, including two distinct square rows paying into $Z$. 处理其余参数及两行分付等配置，并核对上游分支覆盖。 |
| Effective range · 有效范围 | Supply a computable bound that covers all residual candidates. 给出覆盖全部剩余候选的有效界。 |
| Finite cases · 逐例 | Supply proofs or complete exact checks for the remaining integers. 对界内剩余整数作严格排除。 |
| Full statement · 全命题 | Justify the reductions and combine disjoint cases without losing boundary cases. 证明归约与分支穷尽性，包含所有等号边界。 |

## Scope of a conclusion · 结论范围

- **Other allocations.** The sextic call fixes one triple only. The decic call excludes the two-row distribution from its scope and does not supply an inventory at other values of $g,K_Z$.
  **其他分配。** 六次其余参数、十次两行各给一份以及其他主列配置不计入本表。
- **Quantifiers.** Ruling out an infinite subsequence of a specified type is the target here. Obtaining an effective height bound, eliminating individual finite exceptions and proving the full inequality each require further arguments.
  **量词。** 这里只研究指定类型的无穷反例子列。有效高度界、有限例外逐一排除及全命题整合各需另证。

For a proposed exclusion, give the exact hypotheses, branch or IDs covered, the proof and any replay command, and the cases left over. A counterexample to a lemma should specify which hypotheses it satisfies.

提交时请列出假设、覆盖区间或编号、证明与复算命令、仍保留的情形。若反驳某条引理，请注明反例满足哪些前提。
