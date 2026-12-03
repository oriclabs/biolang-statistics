# Missing data and measurement quality

<div class="plainly">

**Question solved.** How should uncertainty and bias be handled when values are
absent, coarsened or measured imperfectly?

</div>

## Missingness is part of the data-generating process

Three labels describe *why* values are missing:

- **MCAR**, missing completely at random: the gap is unrelated to anything. A
  tube was dropped.
- **MAR**, missing at random: the gap depends only on things you recorded.
  Older patients skip more visits, and age is in the data.
- **MNAR**, missing not at random: the gap depends on the unseen value itself.
  Patients skip the visit *because* their pain is bad that day.

The names are unhelpful (MAR is not what "at random" suggests), so hold on to
the examples. [Spotting data problems](../data-quality-visual-guide.md) shows
what each looks like.

The labels describe conditional relationships, not the amount
missing. Ten percent MNAR missingness can be more damaging than fifty percent
MCAR missingness.

A simulation makes the difference concrete. It invents pain scores for 2,000
people, so the true mean is known. Older people have more pain on average, and
everyone's age group is recorded. Then scores are hidden in three ways and the
mean of the scores still visible (the **complete-case** mean) is compared with
the truth.

```bio
set_seed(20260821)
let n = 2000
let noise = rnorm(n, 0.0, 10.0)
let people = map(range(0, n), |i| {
    let old = random() < 0.5
    {old: old, pain: (if old { 60.0 } else { 50.0 }) + noise[i], u: random()}
})
fn seen(label, keep) {
    let rows = filter(people, keep)
    println(label + ": " + str(len(rows)) + " seen, mean " +
            str(round(mean(map(rows, |p| p.pain)), 1)))
    rows
}
let everyone = seen("truth, nobody missing", |p| true)
let mcar = seen("MCAR, missing by chance", |p| p.u > 0.35)
let mar = seen("MAR, older people miss more", |p| p.u > (if p.old { 0.6 } else { 0.1 }))
let mnar = seen("MNAR, bad pain misses more", |p| p.u > (if p.pain > 60.0 { 0.75 } else { 0.1 }))
```

```text
truth, nobody missing: 2000 seen, mean 54.5
MCAR, missing by chance: 1333 seen, mean 54.5
MAR, older people miss more: 1311 seen, mean 52.6
MNAR, bad pain misses more: 1395 seen, mean 50.7
```

**What to notice.** All three versions lose about a third of the scores. Under
MCAR the complete-case mean is still 54.5: the data are fewer, not different.
Under MAR it falls to 52.6, because the people who went missing were mostly the
older ones with more pain. Under MNAR it falls to 50.7. The amount missing is
the same; the damage is not.

Age group was recorded for everyone, so the MAR version can be repaired: take
the complete-case mean within each age group and weight the two by the known
share of each group.

```bio
fn group_mean(rows, old) { mean(map(filter(rows, |p| p.old == old), |p| p.pain)) }
fn reweighted(rows) {
    let share_old = len(filter(people, |p| p.old)) / (1.0 * n)
    share_old * group_mean(rows, true) + (1.0 - share_old) * group_mean(rows, false)
}
println("MAR, reweighted by age group: mean " + str(round(reweighted(mar), 1)))
println("MNAR, reweighted by age group: mean " + str(round(reweighted(mnar), 1)))
```

```text
MAR, reweighted by age group: mean 54.6
MNAR, reweighted by age group: mean 51.3
```

Using the recorded variable brings the MAR answer back to 54.6, next to the
truth of 54.5. It does not rescue the MNAR answer, which stays at 51.3: the
reason for missingness there is the pain score itself, and nothing recorded can
stand in for it. In real data you cannot tell MAR from MNAR by looking, because
the values that would settle it are the ones you do not have. That is why the
assumption has to be argued from how the data were collected, and tested by
sensitivity analysis.

Start with a missingness map and compare missingness by treatment, site, time
and observed outcomes. Preserve reasons such as refusal, instrument failure,
below detection, not applicable and lost follow-up as separate statuses.

## Multiple imputation

Multiple imputation creates several plausible completed datasets, analyses each
one and combines estimates so uncertainty includes missing-value uncertainty.
The imputation model should include:

- analysis outcome and predictors
- variables that predict missingness
- variables that predict the missing value
- design features such as clustering and time
- transformations/interactions needed by the analysis

Imputing once and analysing the filled table as observed understates
uncertainty. Imputation does not turn an MNAR mechanism into MAR; sensitivity
analysis must examine plausible departures.

## Detection limits and censoring

Replacing every “below detection” value with zero, the limit or half the limit
creates an artificial spike and biases spread. Preserve the censoring interval
and use a model or sensitivity analysis suited to the scientific target.

## Reliability, validity and agreement

Whether a measurement is repeatable, whether it measures the right thing and
whether two methods agree are covered in
[agreement, reliability and measurement quality](agreement-and-reliability.md).

## Measurement error in models

- Random outcome error usually increases residual variation and reduces precision.
- Classical random predictor error commonly attenuates slopes toward zero.
- Differential error can bias estimates in either direction.
- Misclassification of binary exposure/outcome has effects depending on
  sensitivity, specificity and whether errors differ across groups.

Replicate measurements, validation subsets, calibration standards and explicit
measurement-error models can provide the missing information. Sample size alone
cannot identify the true scale.

## Sensitivity analysis

Report results across defensible assumptions:

- complete-case and multiply imputed
- different MNAR shifts or pattern-mixture assumptions
- alternative detection-limit treatments
- plausible sensitivity/specificity values
- included/excluded disputed records

The point is not to choose the version with the preferred conclusion. It is to
show which conclusions survive uncertainty about the measurement process.
