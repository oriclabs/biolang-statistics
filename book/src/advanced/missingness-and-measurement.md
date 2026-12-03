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

## Reliability and validity

Reliability concerns repeated consistency; validity concerns whether the right
quantity is measured. A perfectly repeatable instrument can be consistently
wrong.

Agreement between measurement methods should examine differences, calibration
bias and acceptable limits. Correlation is insufficient because it ignores
systematic offset and scale disagreement.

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
