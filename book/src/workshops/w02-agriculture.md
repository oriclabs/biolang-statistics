# Workshop 2: choosing among agricultural treatments

<div class="plainly">

**Problem.** Three groups of plants received a control or one of two
treatments. Is there an overall treatment signal, and which differences remain
credible after looking at several pairs?

</div>

**Read first:** [chapter 11](../ch11-confidence-intervals.md) for intervals and
[chapter 13](../ch13-comparing-groups.md) for ANOVA and many comparisons.

## 1. Briefing

The outcome is dried plant weight. A grower needs the size and direction of
the differences, not merely a declaration that “something is significant.”

## 2. Units and design

One plant is one unit, with ten plants per group. A randomised assignment would
support a treatment interpretation; without assignment information, the same
calculation is only a group comparison.

## 3. Look first

<figure class="bl-figure">

{{#include ../../../figures/out/ch13-plant-groups.svg}}

<figcaption>The groups overlap. Treatment 2 is shifted upward, but no treatment
produces uniformly heavier plants.</figcaption>
</figure>

## 4. Analyse

```bio
import "statdata" as data

let pg = data.load("PlantGrowth")
let weight = col(pg, "weight")
let group = col(pg, "group")
fn plants(g) { map(filter(zip(weight, group), |r| r[1] == g), |r| r[0]) }

for g in ["ctrl", "trt1", "trt2"] {
    println(g + " mean " + str(round(mean(plants(g)), 3)))
}
let overall = anova([plants("ctrl"), plants("trt1"), plants("trt2")])
let raw = [ttest(plants("ctrl"), plants("trt1")).p_value,
           ttest(plants("ctrl"), plants("trt2")).p_value,
           ttest(plants("trt1"), plants("trt2")).p_value]
println("ANOVA p " + str(round(overall.p_value, 5)) +
        ", eta2 " + str(round(overall.eta_squared, 4)))
println("BH-adjusted pairwise p " + str(map(p_adjust(raw, "bh"), |p| round(p, 5))))
```

```text
ctrl mean 5.032
trt1 mean 4.661
trt2 mean 5.526
ANOVA p 0.01591, eta2 0.2641
BH-adjusted pairwise p [0.24902, 0.07028, 0.02256]
```

## 5. Decision

There is an overall difference, and group membership accounts for about 26%
of observed weight variation. Treatment 2 plants were 0.49 heavier than control
and 0.87 heavier than treatment 1; treatment 1 plants were 0.37 lighter than
control. After correcting the three pairwise comparisons, only treatment 1 and
treatment 2 differ; control versus treatment 2 does not cross the conventional
0.05 threshold.

For the grower: neither treatment is shown to beat the control, so on this
evidence there is no reason to pay for either. Treatment 2 is the only candidate
worth a larger trial.

## 6. Challenge the conclusion

- Were plants randomised and grown under comparable light, soil and position?
- Does dried weight capture the outcome the grower values?
- Are independent plants the real units, or were several plants sharing one pot?
- Does a statistically detectable weight difference justify treatment cost?

The [`InsectSprays` dataset](../data/InsectSprays.md) is an important extension:
its outcome is a count whose spread grows with its mean. A count model or
rank/permutation analysis may describe that process better than automatically
reusing a normal-error ANOVA.

## 7. Report

> Mean dried weights were 5.032, 4.661 and 5.526 for control, treatment 1 and
> treatment 2. The overall ANOVA was p = 0.0159 (η² = 0.264). Of three planned
> pairwise comparisons, only treatment 1 versus treatment 2 remained below 0.05
> after BH adjustment (adjusted p = 0.0226).

For factorial treatment and dose questions, continue with the documented
[`ToothGrowth` data](../data/ToothGrowth.md) and [study-design route](../advanced/designs-and-causality.md).
