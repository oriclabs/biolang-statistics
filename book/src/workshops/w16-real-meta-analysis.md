# Workshop 16: combining vaccine trials

<div class="plainly">

**Problem.** Thirteen trials estimate different effects of BCG vaccination.
What does a pooled result mean when the studies disagree strongly?

</div>

**Read first:** [chapter 11](../ch11-confidence-intervals.md) for standard
errors and intervals, and [chapter 14](../ch14-counts-and-tables.md) for
relative risk, which this page calls the risk ratio.

**New words on this page:** log risk ratio, sampling variance, random-effects
model, forest plot, heterogeneity, Q, I-squared, tau-squared, prediction
interval, moderator, publication bias. Each is explained where it first
appears, and the [glossary](../appendix-glossary.md) collects the definitions.

## 1. Briefing

Each row supplies tuberculosis cases and non-cases in vaccinated and control
groups. We compute each trial’s log risk ratio (the logarithm of its relative
risk, used because a halving and a doubling are the same distance from no
effect on the log scale) and its sampling variance (the square of its standard
error). We then show a DerSimonian-Laird random-effects calculation because
every step fits on the page. A random-effects model lets each trial have its
own true effect instead of assuming that all thirteen share one. A modern
analysis should compare estimators and investigate why studies differ.

## 2. Units and design

The unit of synthesis is a study estimate, not an individual participant. The
thirteen trials differ in place, year, allocation and tuberculosis context.
Treating their participants as one giant 2x2 table would erase that structure.

## 3. Look first

<figure class="bl-figure">

{{#include ../../../figures/out/workshop-bcg-forest.svg}}

<figcaption>Figure W.16.1. A forest plot draws one line per trial, its estimate
with its interval, so every trial and its uncertainty stay visible. Effects vary far beyond a common sampling wobble, so the pooled diamond
must not replace the study-level pattern.</figcaption>
</figure>

## 4. Analyse

```bio
import "statdata" as data

let d = data.load("bcg")
let ai = col(d, "treated_cases")
let bi = col(d, "treated_non_cases")
let ci = col(d, "control_cases")
let di = col(d, "control_non_cases")
let yi = map(range(0, len(ai)), |i|
    log((float(ai[i]) / (ai[i] + bi[i])) /
        (float(ci[i]) / (ci[i] + di[i]))))
let vi = map(range(0, len(ai)), |i|
    1.0/ai[i] - 1.0/(ai[i]+bi[i]) +
    1.0/ci[i] - 1.0/(ci[i]+di[i]))
let fixed_weight = map(vi, |v| 1.0/v)
let fixed = sum(map(zip(fixed_weight, yi), |r| r[0]*r[1])) /
            sum(fixed_weight)
let q = sum(map(zip(fixed_weight, yi), |r|
    r[0] * (r[1]-fixed)*(r[1]-fixed)))
let c = sum(fixed_weight) -
        sum(map(fixed_weight, |w| w*w)) / sum(fixed_weight)
let tau2 = max(0.0, (q - (len(yi)-1)) / c)
let random_weight = map(vi, |v| 1.0/(v+tau2))
let pooled = sum(map(zip(random_weight, yi), |r| r[0]*r[1])) /
             sum(random_weight)
let pooled_se = sqrt(1.0/sum(random_weight))

println("trials " + str(len(yi)) + ", Q " + str(round(q, 3)) +
        ", tau-squared " + str(round(tau2, 4)))
println("random-effects RR " + str(round(exp(pooled), 3)) +
        " (95% CI " + str(round(exp(pooled-1.96*pooled_se), 3)) +
        " to " + str(round(exp(pooled+1.96*pooled_se), 3)) + ")")
```

```text
trials 13, Q 152.233, tau-squared 0.3088
random-effects RR 0.49 (95% CI 0.345 to 0.695)
```

How large is Q = 152? If the thirteen trials shared one true effect, Q would be
close to its degrees of freedom, 12. The excess as a share of Q, called
I-squared, is (152 − 12) ÷ 152 = 92%: about nine tenths of the spread between
trials is real disagreement, not sampling wobble. Tau-squared is the variance of
the trials' true effects on the log scale.

That disagreement widens what a new setting can expect. The interval above is
for the *average* effect across trials. A **prediction interval** is for the
true effect in one new trial, and has to include how much trials differ:

```bio
import "statistics" as stat

let new_trial = stat.prediction_interval(yi, vi)
println("I-squared " + str(round(new_trial.i_squared, 1)) + "%")
println("95% prediction interval for a new trial's RR " +
        str(round(exp(new_trial.prediction_lower), 2)) + " to " +
        str(round(exp(new_trial.prediction_upper), 2)))
```

```text
I-squared 92.1%
95% prediction interval for a new trial's RR 0.14 to 1.77
```

The arithmetic behind it is exp of −0.713 ± 2.20 × √(0.3088 + 0.179²), where
2.20 is the t multiplier for 13 − 2 degrees of freedom. The average effect is
protective, but a single new setting could see anything from strong protection
to none.

## 5. Decision

The pooled estimate suggests lower tuberculosis risk with vaccination, but the
large Q and between-study variance say that one common effect is not an adequate
description. Disagreement between studies beyond sampling wobble is called
heterogeneity. A prediction interval, prespecified moderators (study features
that might explain why effects differ, such as latitude),
and study-design appraisal are more informative than simply declaring the
diamond statistically significant.

DerSimonian-Laird is retained here for transparent arithmetic and cross-checking.
For final work, compare REML and suitable interval methods; with few studies,
their uncertainty can differ materially.

## 6. Challenge the conclusion

- Are effect definitions and follow-up comparable across trials?
- Does allocation quality alter the estimate?
- Were moderators chosen before seeing the forest plot?
- Is publication bias (unimpressive trials being less likely to be published)
  plausible, and can it be distinguished from heterogeneity?
- Does a pooled relative effect translate into a useful absolute effect in the
  target population?

## 7. Report

> Thirteen BCG trials gave a DerSimonian-Laird pooled risk ratio of 0.490 (95%
> CI 0.345 to 0.695), with substantial heterogeneity (Q = 152.23, tau-squared =
> 0.309). The pooled average should be interpreted with the study-level effects,
> prediction uncertainty, design quality and plausible moderators.

**Source:** Colditz et al. (1994), with the trial table documented as
[`metafor::dat.colditz1994`](https://wviechtb.github.io/metafor/).
Continue with [meta-analysis and evidence synthesis](../advanced/evidence-synthesis.md).

