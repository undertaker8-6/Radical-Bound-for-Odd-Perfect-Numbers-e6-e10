# Decic allocations · 十次分配清单

[Issue #3 · 认领任务](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/issues/3) · [Scope and inputs · 适用范围与前提](../OPEN_CASES.md) · [T20](T20.csv) · [T11](T11.csv) · [Checker · 核对与筛选](check.py)

Take $e=10$, $5R>11$ and $\nu=0$. In both tables, square rows supply a total of two copies of $Z$. **The distribution is different from the 23 labels in [Issue 2](https://github.com/undertaker8-6/Radical-Bound-for-Odd-Perfect-Numbers-e6-e10/issues/2).** That task had $g=2$, $K_Z=0$ and a single square row giving both copies.

两表都在十次上段，平方行合计给 $Z$ 两份。旧题由同一行给两份，且 $g=2,K_Z=0$，已按协作约定处理完毕。新题的 T20 必须是两条不同行，T11 则有一份外部供给进入 $Z$。

| Table · 表 | Class · 分支 | Baseline · 保留 | Priority · 优先 | Provisional · 待证 |
|---|---|---:|---:|---:|
| T20 | $g=2,K_Z=0,\lambda=0$, two rows · 两行，$h=0$ | 667 | 667 | 0 |
| T20 | same · 同上，$h>0$ | 1,333 | 345 | 988 |
| T11 | $g=1,K_Z=1$, single · 单行，$b=2$ | 420 | 307 | 113 |
| T11 | same · 同上，two rows · 两行，$b=1$ | 6,287 | 5,249 | 1,038 |

**Priority** means that the later trial screen left the label. **Provisional** means the trial suggested an exclusion whose hypotheses or derivation still need justification. Both groups count toward full coverage. A single proof applying to both is welcome. Each ID names a set of necessary conditions. Different labels can overlap. A retained ID need not be realizable.

优先项在试筛后仍保留。待证项只得到候选排除，完整证明必须覆盖它们。可直接证明适用于整族的引理，无需重做旧筛。不同标签可能重叠，表是协作入口，不推断存在相应整数。两表的范围与前序筛除作为归约输入。若结论只在表内成立，请注明这一前提。

## Read a row · 读表

Write $f(x)=x^2+x+1$. Order the two square bases by size with $[H]\ge[L]$, keeping the input pairs attached to their actual rows. In T20 take $b=1$. In T11 use $b=2$ for a single row or $b=1$ for two. For each row the residual cofactor is coprime to $ZW$.

$$
 f(H)=Z^b W^k C_H,\qquad f(L)=ZW^i C_L\quad (b=1).
$$

| Column · 字段 | Meaning · 含义 |
|---|---|
| id | Stable reference for this edition · 本版固定编号，保留前导零 |
| b | $v_Z(f(H))$. For $b=2$ there is no $L$ and $i=0$ · 单行时第二组来源记 NA |
| lambda, h, c | $v_W(J),v_W(G),v_W(A)$, so $v_W(q+1)=h-c$ · 注意 $h$ 包含 $c$ |
| K | Contributions to $W$ from all other rows of exponent at least four, excluding $Z,W$ · 外部高次行合计 |
| k, i | $v_W(f(H)),v_W(f(L))$ · 两条指定行各给 $W$ 的份数 |
| U | $10-\lambda-h-K-k-i$ · Remaining contributions to $W$ from ordinary square rows · 其余普通平方行给 $W$ 的份数 |
| H_inputs, L_inputs | Two inputs per square base, in the alphabet below · 每个平方底数的两份实际来源 |
| status | priority or provisional · 均需覆盖 |

Each source letter represents one prime factor of the recipient supplied by the indicated output.

| Letter | Source · 来源 |
|---|---|
| Q | $q+1$ |
| V | $J_2=F_{11}(W)/p$ |
| J | $J=F_5(Z)/p$ |
| E | An external high-exponent row · 一条外部高次行 |

这里 V 对应旧编号 0 表的来源字母 B。E 是来源类别。两处 E 可能来自同一行或两条不同行。须分别记账，不能把全部 $K$ 份都扣给某一条行。Q 在来源对中表示 $q+1$，单独作为大小时 $Q=[q]$。

Two E occurrences may share a supplier or have distinct suppliers. Keep track of the actual payments. The total $K$ does not identify the payer. V corresponds to source B in the historical type-0 table.

## Two starting points · 两个样例

- **T20-0001.** $h=c=K=k=i=\lambda=0$. Both input pairs are QE, so $Z^2HL\mid q+1$ and $U=10$. The two external payments must be accounted for. None of $J,G,f(H),f(L)$ supplies $W$. Establish root coverage independently or avoid using it.
  两行均单收 Q，普通行要给足十份。可先分同一外部行与两条外部行，再检查重根损失。不能直接假设 $W$ 的根已经覆盖。
- **T11-6288.** $b=2$ and $h=c=K=k=i=\lambda=0$. The square base $H$ receives QE. One external share goes to $Z$ and one to $H$. Determine whether a single payer could supply both.
  此例只有一条给 $Z$ 的平方行。外部给 $Z$、给 $H$ 各一份，第一步可分同源与异源。它与旧题的区别是 $K_Z=1$。

For related tools see the [two-column angle argument](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/research/e10-angles.md) and [bounds on actual suppliers](https://github.com/gfhdhytghd/math/blob/9b6f9f1760682ec439fa1ae091688c224922434c/odd-perfect-e6-e10/research/e10-supplier.md). State which hypotheses survive a change of distribution. The proof for $Z^2\mid f(H)$ does not directly apply to $Z\mid f(H), Z\mid f(L)$.

可借鉴两列辐角和实际供给者限制。迁移结论时须核对整除重数、来源和极点条件。

## Select labels · 筛选编号

Run from the repository root with Python 3.9+ and its standard library. Windows users may use python in place of python3. Counts go to standard error. With the CSV option, matching rows go to standard output.

~~~sh
python3 cases/check.py
python3 cases/check.py T20 --h 0 --status priority
python3 cases/check.py T11 --b 2 --status priority
python3 cases/check.py T20 --H_inputs QE --L_inputs QE --h 0 --csv
python3 cases/check.py --id T11-6288 --csv
~~~

The first command checks the two published snapshots, their digests, unique labels, share totals and partitions by status. The next two select 667 and 307 rows. The checker does not reconstruct the upstream sieves or prove any exclusion.

首条命令核对快照、摘要、唯一性、份数守恒和各组数量。接下来的两条应分别返回 667 和 307。脚本不重建上游筛法，也不验证数学排除。认领时请给出编号或筛选参数，明确是否同时覆盖待证项。
