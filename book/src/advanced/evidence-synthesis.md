# Meta-analysis and evidence synthesis

<div class="plainly">

**Question solved.** Several studies address a similar question. When can their
estimates be combined, what does the pooled number mean, and when should the
differences remain visible?

</div>

## Synthesis begins before pooling

Write the target population, intervention or exposure, comparison, outcome,
effect scale and follow-up. Two studies are not automatically estimating the
same thing because both mention the same disease.

Assess design and risk of bias before calculating weights. Precise bias is
still bias, and a meta-analysis cannot recover outcomes that were never
reported.

## A forest plot is the argument in one picture

Each study contributes a point estimate and interval. Its weight usually grows
as its estimated variance shrinks. The pooled diamond summarises the selected
model; it should not cover the individual evidence visually or rhetorically.

<figure class="bl-figure">

{{#include ../../../figures/out/advanced-meta-analysis.svg}}

<figcaption><span class="bl-figure-number">Figure A.12.</span> A forest plot
shows study estimates, their uncertainty and the pooled result. Heterogeneity
is visible as more than a single statistic: study populations, methods and
effect directions should be inspected.</figcaption>
</figure>

## Fixed-effect and random-effects questions

A fixed-effect model assumes the studies share one underlying effect and their
differences arise from sampling error. Its inverse-variance weight is
`1 / within-study variance`.

A random-effects model allows true study effects to vary around a distribution.
Weights use `1 / (within-study variance + tau squared)`. This normally gives
relatively more influence to smaller studies and a wider pooled interval. It
does not explain why effects differ or guarantee transport to a new setting.

```bio
let effects = [0.10, 0.28, 0.05, 0.42, 0.18]
let variances = [0.010, 0.018, 0.008, 0.030, 0.012]
let fixed = meta_analysis(effects, variances, "fixed")
let random = meta_analysis(effects, variances, "random")

println("fixed  " + str(round(fixed.pooled_effect, 3)) +
        " [" + str(round(fixed.ci_lower, 3)) + ", " +
        str(round(fixed.ci_upper, 3)) + "]")
println("random " + str(round(random.pooled_effect, 3)) +
        " [" + str(round(random.ci_lower, 3)) + ", " +
        str(round(random.ci_upper, 3)) + "]")
println("I2 " + str(round(random.i_squared, 1)) +
        "%, tau2 " + str(round(random.tau_squared, 4)))
```

```text
fixed  0.153 [0.055, 0.251]
random 0.161 [0.05, 0.272]
I2 19.0%, tau2 0.0031
```

The code exposes BioLang's current inverse-variance fixed model and
DerSimonian-Laird random-effects model. With few or heterogeneous studies,
tau-squared uncertainty and alternative estimators deserve specialist
analysis; a convenient default is not a universal best method.

## Heterogeneity is not one threshold

Cochran's Q asks whether variation exceeds within-study uncertainty but has low
power with few studies and high power with many. `I squared` estimates the
share of observed variation attributed to between-study heterogeneity under the
model. `tau squared` describes between-study variance on the effect scale.

Do not interpret `I squared = 0` as proof of identical effects or apply fixed
labels mechanically. Inspect population, intervention, measurement, follow-up,
bias and effect modification. A prediction interval can show the range of true
effects anticipated in a similar new setting, though it is uncertain with few
studies.

## Effect scales must be compatible

Combine like with like:

- mean differences when instruments and units match
- standardised mean differences when constructs match but scales differ
- log risk ratios, log odds ratios or log hazard ratios for ratio measures

Pool ratio effects on the log scale and transform back. Do not mix odds ratios
with risk ratios or adjusted with unadjusted effects without a defensible
estimand. A change-score effect and a final-score effect may require different
variance handling even when their units match.

## Publication and selective-reporting bias

Small studies with disappointing results may be missing, and published studies
may report only favourable outcomes or time points. Funnel-plot asymmetry is a
clue, not proof: heterogeneity, small-study design and chance can also create it.
Statistical corrections cannot reconstruct an unknown publication process.

Use protocol registration, comprehensive searches, duplicate screening,
risk-of-bias assessment and outcome-reporting comparisons. State whether the
analysis plan was written before study results were examined.

## When not to pool

Do not pool merely to produce one number when:

- effects answer materially different questions
- bias mechanisms dominate sampling error
- one study supplies nearly all information and transport is doubtful
- outcome definitions or follow-up are incompatible
- heterogeneity changes the decision across plausible settings

A structured narrative synthesis with comparable tables and intervals can be
more honest.

## What to report

Report eligibility, search and selection, study characteristics, risk of bias,
effect calculation, model and tau-squared estimator, study weights,
heterogeneity, sensitivity analyses, prediction interval where meaningful,
publication-bias limitations and the setting to which the pooled result is
intended to apply.

Then practise on real data in
[Workshop 16, combining vaccine trials](../workshops/w16-real-meta-analysis.md).
Continue with [effect sizes](effect-sizes-and-clinical-meaning.md) and
[estimation and multiplicity](estimation-power-multiplicity.md).
