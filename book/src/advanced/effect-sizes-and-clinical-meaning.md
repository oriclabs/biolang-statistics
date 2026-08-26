# Effect size: how large is the difference?

<div class="plainly">

**Question solved.** A p-value says whether the data are difficult to explain
by a particular null model. What number says whether the difference is large
enough to matter?

</div>

## Begin in the original unit

Suppose treatment lowers mean systolic blood pressure by 4 mmHg. That is an
**absolute effect**. It is immediately interpretable and should normally be
reported before a standardised effect.

For a yes/no outcome, begin with the event risks in both groups. If 20 of 100
untreated people have an event and 12 of 100 treated people have one:

- control risk = 20/100 = 0.20
- treatment risk = 12/100 = 0.12
- absolute risk reduction (ARR) = 0.20 - 0.12 = 0.08
- relative risk (RR) = 0.12 / 0.20 = 0.60
- relative risk reduction (RRR) = 1 - 0.60 = 0.40
- number needed to treat (NNT) = 1 / 0.08 = 12.5, rounded up to 13

```bio
let control_events = 20
let control_total = 100
let treated_events = 12
let treated_total = 100

let control_risk = float(control_events) / control_total
let treated_risk = float(treated_events) / treated_total
let arr = control_risk - treated_risk
let rr = treated_risk / control_risk

println("absolute reduction " + str(round(arr, 3)))
println("relative risk     " + str(round(rr, 3)))
println("relative reduction " + str(round(1 - rr, 3)))
println("NNT                " + str(ceil(1 / arr)))
```

```text
absolute reduction 0.08
relative risk     0.6
relative reduction 0.4
NNT                13
```

<figure class="bl-figure">

{{#include ../../../figures/out/advanced-clinical-effects.svg}}

<figcaption><span class="bl-figure-number">Figure A.5.</span> The same result
seen on three scales. Absolute risk describes the number of people affected;
relative risk describes proportional change; NNT translates the absolute
difference into a treatment count. None should be reported without the two
original risks and their time horizon.</figcaption>
</figure>

The RRR of 40% sounds much larger than the ARR of 8 percentage points, but they
describe the same table. NNT says that about 13 similar people would need the
treatment, for the stated follow-up period, to prevent one additional event on
average. It does not identify which person will benefit.

If treatment causes an unwanted event, use **absolute risk increase** and
**number needed to harm (NNH)** in the same way. Benefits and harms can have
different time horizons and should not be combined casually.

## Standardised differences

Different instruments can measure the same general construct in different
units. A standardised mean difference divides the group difference by a spread:

\[
d = \frac{\bar{x}_1-\bar{x}_0}{s_{pooled}}.
\]

**Cohen's d** is useful for comparing effects measured on different numeric
scales. **Hedges' g** applies a small-sample correction and is commonly
preferred when studies will be combined. The sign gives direction; the
magnitude expresses the difference in standard-deviation units.

Do not replace the original-unit result with `d`. A change of 0.5 standard
deviations can be clinically important for one outcome and trivial for another.
The spread also depends on who was sampled: the same raw difference produces a
smaller standardised effect in a more varied population.

## Effects for other designs

| Problem | Useful effect | What it answers |
|---|---|---|
| Two numeric groups | Mean/median difference; Cohen's d or Hedges' g | How far apart are the groups? |
| Paired numeric values | Mean/median change; standardised paired change | How much did the same units change? |
| Several numeric groups | Eta squared or omega squared | How much outcome variation is associated with the grouping? |
| Two categories | Risk difference, RR, odds ratio | How do event frequencies differ? |
| Larger count table | Cramer's V | How strong is the table association? |
| Ranked or skewed data | Rank-biserial correlation or probability of superiority | How often does a value from one group exceed one from the other? |
| Regression | Coefficient, predicted contrast, partial R-squared | How does the expected outcome change conditionally? |
| Survival | Survival difference at a time, restricted mean difference, hazard ratio | How do event histories differ? |

Omega squared is often less optimistic than eta squared in small samples. An
odds ratio is not a risk ratio. A hazard ratio is neither a risk ratio nor a
ratio of survival times. Always translate an unfamiliar scale into predicted
outcomes at meaningful values.

## Uncertainty belongs beside magnitude

An estimate without an interval hides its precision. A wide interval might be
compatible with important benefit, negligible change and important harm. A
small p-value can accompany a tiny effect in a huge sample; a large p-value can
accompany an important but imprecisely measured effect in a small sample.

Avoid treating conventional labels such as `d = 0.2` small, `0.5` medium and
`0.8` large as natural laws. Define importance using clinical, biological,
economic or policy consequences before seeing the result.

## Decision checklist

1. What change would alter a real decision?
2. Can the effect be stated in the original unit?
3. For binary outcomes, what are both risks and the follow-up time?
4. Is a relative measure being made to sound like an absolute one?
5. Is the interval narrow enough to exclude effects that would change action?
6. Which population and baseline risk make this interpretation valid?

Continue with [planning sample size](sample-size-planning.md) to make the
important effect part of the study design, or [epidemiological frequency and
impact](epidemiology-frequency-impact.md) for risks, rates and population
effects.

