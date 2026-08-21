# 13. Comparing groups

<div class="plainly">

**In one sentence.** Almost every group comparison reduces to the same
question — is the gap between these groups bigger than the wobble within them? —
and the choice of test is mostly about what you are willing to assume.

</div>

[Chapter 12](ch12-tests-and-p-values.md) covered what a p-value means. This
chapter is about actually comparing things: two groups, several groups, and the
traps that live between them.

## The shape of every test in this chapter

Look at a comparison as a ratio:

> signal ÷ noise = (difference between the groups) ÷ (variation within them)

If the groups sit far apart relative to how scattered each one is, the ratio is
large and the difference is hard to explain as luck. If they overlap heavily,
it is small. The t statistic is exactly this ratio; so is the F statistic in
ANOVA. Everything else is bookkeeping about which reference distribution to
compare the ratio against.

## Three groups of plants

Thirty plants were dried and weighed: ten controls and ten under each of two
treatments.

<figure class="bl-figure">

{{#include ../../figures/out/ch13-plant-groups.svg}}

<figcaption><span class="bl-figure-number">Figure 13.1.</span> Dried weight by
group. The groups overlap substantially. Whatever the tests say, this is what
the evidence looks like — which is worth seeing before any number is
computed.</figcaption>
</figure>

## Two groups

```bio
import "statdata" as data

let pg = data.load("PlantGrowth")
let weight = col(pg, "weight")
let group = col(pg, "group")
fn pick(g) { map(filter(zip(weight, group), |r| r[1] == g), |r| r[0]) }

println("ctrl vs trt1 p " + str(round(ttest(pick("ctrl"), pick("trt1")).p_value, 5)))
println("ctrl vs trt2 p " + str(round(ttest(pick("ctrl"), pick("trt2")).p_value, 5)))
println("trt1 vs trt2 p " + str(round(ttest(pick("trt1"), pick("trt2")).p_value, 5)))
```

```text
ctrl vs trt1 p 0.24902
ctrl vs trt2 p 0.04685
trt1 vs trt2 p 0.00752
```

Treatment 2 beats the control at p = 0.047, and beats treatment 1 at p = 0.0075.
Hold on to that 0.047; we come back to it.

The t-test asks whether two means differ by more than their noise. It assumes
the observations are independent, and that the sampling distribution of the
difference is roughly normal — which, by [chapter 10](ch10-sampling.md), is
usually satisfied for moderate samples even when the raw data is not normal.

### Equal variances, and BioLang's t-test

The classic (Student) t-test additionally assumes both groups have the same
variance. Welch's version drops that assumption, and is the better default —
it costs almost nothing when variances *are* equal and protects you when they
are not. It is what R gives you unless you ask otherwise.

Unequal spread is common. Look at three of the insect sprays:

```bio
let sprays = data.load("InsectSprays")
let count = col(sprays, "count")
let spray = col(sprays, "spray")
for s in ["A", "C", "F"] {
    let x = map(filter(zip(count, spray), |r| r[1] == s), |r| r[0])
    println(s + " mean " + str(round(mean(x), 3)) + "  sd " + str(round(stdev(x), 3)))
}
```

```text
A mean 14.5  sd 4.719
C mean 2.083  sd 1.975
F mean 16.667  sd 6.213
```

Spray C has a third of the spread of spray F. This is the usual pattern for
counts: groups with bigger means have bigger variance.

<div class="plainly">

**BioLang's default is Student's; Welch is one option away.** `ttest(a, b)` is
the equal-variance test, and `ttest(a, b, {variance: "welch"})` is Welch's.
R defaults the other way, which is worth knowing when you port code.

</div>

Here is what the choice is worth. Ozone in June against ozone in August:

```bio
let air = data.load("airquality")
let ozone_all = col(air, "Ozone")
let month = col(air, "Month")

let by_month = |m| map(filter(zip(ozone_all, month), |r|
        r[1] == m and r[0] != nil and r[0] != ""), |r| float(r[0]))
let june = by_month(6)
let august = by_month(8)

println("n       " + str(len(june)) + " and " + str(len(august)))
println("sd      " + str(round(stdev(june), 3)) + " and " + str(round(stdev(august), 3)))
println("student p " + str(round(ttest(june, august).p_value, 6)))
println("welch   p " + str(round(ttest(june, august, {variance: "welch"}).p_value, 6)))
```

```text
n       9 and 26
sd      18.208 and 39.681
student p 0.034048
welch   p 0.004269
```

A factor of eight, from the same 35 measurements. The groups differ in *both*
size (9 against 26) and spread (18 against 40), and that combination is what
makes the two tests part company — with equal group sizes they agree closely
even when the variances do not.

Notice the direction: here Student's is the *larger* p. The smaller group is
also the less variable one, and Student's pooled estimate borrows August's
spread to describe June, making June look noisier than it is. Reverse which
group is small and the error reverses with it. Student's is not reliably
conservative or reliably anti-conservative; it is reliably answering a
different question.

<div class="plainly">

Use Welch unless you have a reason not to. It costs almost nothing when the
variances really are equal, and it is the reason R made it the default.

</div>

## Several groups: why not just test every pair?

With three groups there are three pairwise tests. With six there are fifteen.
[Chapter 12](ch12-tests-and-p-values.md) showed what happens when you run a
pile of tests and keep the smallest.

ANOVA asks one question first: *is there any difference among these groups at
all?*

```bio
let a = anova([pick("ctrl"), pick("trt1"), pick("trt2")])
println("F     " + str(round(a.f_statistic, 4)))
println("df    " + str(a.df_between) + ", " + str(a.df_within))
println("p     " + str(round(a.p_value, 5)))
println("eta2  " + str(round(a.eta_squared, 4)))
```

```text
F     4.8461
df    2.0, 27.0
p     0.01591
eta2  0.2641
```

F is that signal-to-noise ratio generalised: variation *between* group means
divided by variation *within* groups. Here it is 4.85, and a ratio that large
across three groups of ten happens about 1.6% of the time when all three groups
are really the same.

η² = 0.264 says group membership accounts for about 26% of the total variation
in weight. **Report it.** F and p tell you the difference is detectable; η²
tells you how much of the story it is.

<div class="not-true">

**Not true.** A significant ANOVA tells you which groups differ.

It tells you that *at least one* group differs from *at least one* other. It
does not say which, or in which direction, or by how much. The follow-up
comparisons are a separate step — and they are exactly the pile of tests that
needs adjusting.

</div>

## Following up honestly

Now return to that 0.047.

```bio
let raw = [ttest(pick("ctrl"), pick("trt1")).p_value,
           ttest(pick("ctrl"), pick("trt2")).p_value,
           ttest(pick("trt1"), pick("trt2")).p_value]
println("raw      " + str(map(raw, |p| round(p, 5))))
println("after bh " + str(map(p_adjust(raw, "bh"), |p| round(p, 5))))
```

```text
raw      [0.24902, 0.04685, 0.00752]
after bh [0.24902, 0.07028, 0.02256]
```

Control versus treatment 2 was p = 0.047 — significant, just. Adjusted for the
three comparisons it becomes p = 0.070, and it is not.

Treatment 1 versus treatment 2 survives at p = 0.023.

Nothing was done wrong to the 0.047; it simply was never a single test. It was
the second-best of three, and reporting it alone would have been reporting the
result of a small search. This is [chapter 12's](ch12-tests-and-p-values.md)
twenty comparisons at a realistic scale — three is enough to matter.

## When you would rather not assume

Rank-based tests replace the values with their ranks. The Mann-Whitney (or
Wilcoxon rank-sum) test asks whether values from one group tend to be larger
than values from the other, without assuming any particular distribution.

They are less powerful than a t-test when its assumptions hold, and more
trustworthy when they do not.

<div class="not-true">

**Not true.** A rank test compares medians.

It compares *tendency* — the probability that a random value from one group
exceeds one from the other. That becomes a statement about medians only if the
two distributions have the same shape. Without that assumption, a rank test can
be significant when the medians are identical.

</div>

<div class="plainly">

**Three answers, and which one you get.** A rank test can be evaluated three
ways, and they do not agree:

```bio
let ctrl = pick("ctrl")
let trt2 = pick("trt2")

println("default     " + str(round(wilcoxon(ctrl, trt2).p_value, 6)))
println("normal      " + str(round(wilcoxon(ctrl, trt2, {continuity: false}).p_value, 6)))
println("with cc     " + str(round(wilcoxon(ctrl, trt2, {continuity: true}).p_value, 6)))
```

```text
default     0.063013
normal      0.058782
with cc     0.064022
```

The **exact** answer enumerates every way the twenty values could have been
split between the groups and counts how many are as lopsided as what happened.
It is the right answer and it is only affordable for small groups.

The **normal approximation** replaces that enumeration with a bell curve, which
is close but not the same. Adding a **continuity correction** compensates for
using a continuous curve to approximate something that only takes whole-number
values.

BioLang picks for you, by the same rule R uses: exact when both groups are
under 50 and no two values are tied, the corrected approximation otherwise. Ties
matter because the exact distribution assumes every value is distinct — average
a tied rank and the enumeration no longer describes the data.

Here nothing is tied and the groups have ten each, so you get 0.063013, which is
what R's `wilcox.test` prints for the same twenty numbers.

</div>

**Permutation tests** avoid the whole question. If the groups are really the
same, the labels are arbitrary — so shuffle them, recompute the difference, and
repeat. The p-value is the fraction of shuffles that beat what you actually saw.

```bio
set_seed(20260821)
let perm = permutation_test(pick("ctrl"), pick("trt2"), "mean_diff")
println("observed difference " + str(round(perm.observed_statistic, 4)))
println("permutations        " + str(perm.n_permutations))
println("p                   " + str(perm.p_value))
```

```text
observed difference -0.494
permutations        10000
p                   0.046
```

p = 0.046, against the t-test's 0.047. They agree, which is the usual outcome
when the t-test's assumptions are reasonable — and when they are not, the
permutation test is the one to believe. It assumes almost nothing beyond
exchangeability under the null.

## Choosing

| Situation | Test |
|---|---|
| Two independent groups, similar spread | t-test |
| Two independent groups, different spread | Welch's t-test (or a permutation test) |
| Same subjects measured twice | Paired t-test — see [chapter 12](ch12-tests-and-p-values.md) |
| Several independent groups | ANOVA, then adjusted follow-ups |
| Small samples, odd shapes, no assumption to spare | Permutation or rank test |
| Ordinal outcomes | Rank test |

The decision is made by **the design**, not by the data. Choosing the test after
looking at which gives the smaller p-value is p-hacking, even when each
individual test is correct.

<div class="not-true">

**Not true.** Run a normality test first; if it fails, switch to a
non-parametric test.

Normality tests detect trivial departures in large samples — where the CLT has
made normality irrelevant — and miss serious ones in small samples, where it
matters most. Nearly the opposite of useful. Decide from the design, look at the
residuals, and pick a robust method on its merits rather than as a punishment.

</div>

## What to remember

- Every test here is the same ratio: between-group difference over within-group
  noise.
- Plot the groups first. Overlap tells you more than a p-value.
- Prefer Welch when spreads differ, and remember BioLang defaults to Student's:
  ask for `{variance: "welch"}`.
- ANOVA says *something* differs, never *what*.
- Report η² or another effect size, not just F and p.
- Adjust the follow-up comparisons. Three is already enough to matter.
- Permutation tests assume least and are easy to run.
- The design picks the test, before you see the answers.

Next: [counts and tables](ch14-counts-and-tables.md) — the same questions when
the outcome is a category rather than a number.
