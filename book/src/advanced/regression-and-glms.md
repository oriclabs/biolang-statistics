# Regression, interactions and generalised models

<div class="plainly">

**Question solved.** How does an expected outcome change with predictors after
declared adjustment, when outcomes may be numeric, binary or counts?

</div>

## Explanation or prediction: decide first

A model is a deliberately simplified rule connecting an outcome to one or more
predictors. It can be used for two different jobs, and the checks differ.

For **explanation**, the question is what a coefficient means. Ask whether the
design and the variables adjusted for make that coefficient interpretable.
Report it in real units with its confidence interval and the assumptions the
interpretation needs.

For **prediction**, the question is how well the rule works on new data.
Separate training data from test data before tuning the model. Use
cross-validation (repeatedly fitting on part of the training data and scoring
on the rest) inside the training set, then evaluate once on the untouched test
set. Report an error with units, such as a typical absolute error of 4.2 mm Hg.
Accuracy alone is poor for rare outcomes; include sensitivity, specificity and
calibration, which asks whether events the model calls 20% likely happen about
20% of the time.

Either way, add predictors for a reason. A predictor may adjust for a known
confounder, estimate an effect of interest or improve prediction. Adding every
available column is not a strategy: correlated predictors make individual
coefficients unstable, and enough flexible terms can memorise the sample.
Before fitting, write one sentence for each predictor: why it belongs, how it
was measured and what a one-unit change means.

## Regression is a conditional comparison

A coefficient describes an expected outcome change for one predictor while
holding the model's other predictors fixed. “Holding fixed” is mathematical;
whether it represents a meaningful comparison depends on design, overlap and
causal reasoning.

Before fitting:

1. declare outcome and unit
2. draw outcome against each important predictor
3. identify nonlinear form, groups and boundaries
4. decide adjustments from the question, not stepwise p-values
5. reserve data or resampling for honest predictive validation

## Linear regression

Linear regression represents the conditional mean of a numeric outcome as a
weighted sum of predictors. Check:

- linearity of the conditional mean
- independence or represented dependence
- roughly stable residual spread, or robust uncertainty
- influential observations
- useful predictor overlap
- sensible extrapolation range

Normal residuals are mainly relevant to small-sample formula-based uncertainty;
they are not a requirement that every raw predictor and outcome be normal.

## Interactions and nonlinear terms

An interaction coefficient says the slope or contrast for one predictor changes
with another. Report effects at meaningful values rather than interpreting one
coefficient in isolation.

Polynomials and splines can represent curvature, but the plot should show the
fitted curve, uncertainty and where data are sparse. High-order polynomials can
oscillate dramatically near boundaries. A transformation changes the effect's
scale and must be interpreted accordingly.

## Generalised linear models

<figure class="bl-figure">

{{#include ../../../figures/out/model-family-map.svg}}

<figcaption><span class="bl-figure-number">Figure A.4.</span> Generalised
linear models keep the regression idea but change the outcome distribution and
link. The link maps an unrestricted linear predictor to a valid mean: probability
for binary data, positive rate for counts, ordinary mean for numeric data.</figcaption>
</figure>

| Outcome | Starting model | Common link/effect scale | Check |
|---|---|---|---|
| Numeric | Linear regression | Identity; additive change | Residual form and spread |
| Binary | Logistic regression | Log-odds; report probabilities, risks or odds ratios | Calibration, separation, class balance |
| Counts | Poisson regression | Log rate; rate ratio | Exposure and mean-variance relationship |
| Overdispersed counts | Negative-binomial regression | Log mean/rate | Remaining heterogeneity and zeros |
| Proportion from successes/trials | Binomial regression | Log-odds or other link | Denominator, clustering, overdispersion |
| Positive continuous skew | Gamma regression or transformed model | Often log mean | Residuals on relevant scale |

An **offset** represents known exposure such as time, area or sequencing depth.
It has a fixed coefficient of one on the link scale. Dividing counts into rates
first and treating them as equal-precision measurements discards information
about the denominators.

## Logistic regression

Logistic regression models the probability of a yes/no outcome through its
log-odds. The slope is a change in log-odds, so `exp(slope)` is an odds ratio:
the factor by which the odds are multiplied for each one-unit rise in the
predictor.

The [biopsy data](../data/biopsy.md) record 699 breast samples, each scored
from 1 to 10 for clump thickness and later classed as benign or malignant.

```bio
import "statdata" as data
import "statistics" as stat

let biopsy = data.load("biopsy")
let malignant = map(col(biopsy, "class"), |c| if c == "malignant" { 1 } else { 0 })
let fit = stat.glm_diagnostics(
    table({thickness: col(biopsy, "clump_thickness")}),
    malignant, {family: "binomial"})
let b = map(fit.coefficients, |row| row.estimate)
println("samples " + str(fit.complete_rows) + ", malignant " + str(sum(malignant)))
println("intercept " + str(round(b[0], 3)) + ", slope " + str(round(b[1], 3)))
println("odds ratio per point " + str(round(exp(b[1]), 2)))
```

```text
samples 699, malignant 241
intercept -5.16, slope 0.935
odds ratio per point 2.55
```

An odds ratio of 2.55 is hard to picture. Turn it into probabilities. The
model's predicted probability at thickness `x` is
`1 / (1 + exp(-(intercept + slope * x)))`.

```bio
fn probability(x) { 1.0 / (1.0 + exp(0.0 - (b[0] + b[1] * x))) }
for pair in [[2, 3], [5, 6], [8, 9]] {
    let low = probability(pair[0])
    let high = probability(pair[1])
    println("thickness " + str(pair[0]) + " to " + str(pair[1]) +
            ": probability " + str(round(low, 3)) + " to " + str(round(high, 3)) +
            ", risk ratio " + str(round(high / low, 2)) +
            ", odds ratio " + str(round((high / (1.0 - high)) / (low / (1.0 - low)), 2)))
}
```

```text
thickness 2 to 3: probability 0.036 to 0.087, risk ratio 2.41, odds ratio 2.55
thickness 5 to 6: probability 0.382 to 0.611, risk ratio 1.6, odds ratio 2.55
thickness 8 to 9: probability 0.911 to 0.963, risk ratio 1.06, odds ratio 2.55
```

**What to notice.** The odds ratio is 2.55 on every line, because that is what
the model assumes. The probability does something different each time: it rises
by 5 percentage points at the low end, 23 in the middle and 5 at the top. The
risk ratio is close to the odds ratio only where the outcome is rare (2.41) and
far from it where the outcome is common (1.06). So an odds ratio is not a risk
ratio, and "2.55 times the odds" should never be reported as "2.55 times as
likely". Report predicted probabilities at meaningful predictor values.

Watch for complete separation, where a predictor perfectly divides outcomes;
ordinary maximum-likelihood coefficients can diverge. Penalised or Bayesian
methods may be needed.

## Other regression models

The models above cover numeric, yes/no and count outcomes. Other outcomes and
other targets have their own models. This book does not teach them; the box
gives each name one line so you can recognise it.

<div class="plainly">

**Names you will meet.**
**Ordinal regression**: for ordered categories such as mild, moderate and
severe, without pretending the gaps are equal.
**Multinomial regression**: for unordered outcomes with more than two
categories; every coefficient is relative to a reference category.
**Log-linear model**: for associations among the counts in a contingency table.
**Gamma regression**: for positive, right-skewed outcomes.
**Robust regression**: reduces the pull of unusual points on the fitted line.
**Quantile regression**: models a quantile, often the median, in place of the
mean.
**Dose-response model**: a curve that can level off or turn down as dose rises.

</div>

Changing the model family changes the scale of the question. Compare predicted
outcomes in ordinary units rather than deciding from coefficient size alone. A
robust fit is a useful sensitivity check, but it does not grant permission to
ignore why points are unusual. A dose-response curve should not be extended
beyond the doses that were observed.

## Diagnostics and formal model comparisons

A returned coefficient table is not a validity certificate. Inspect residual
shape and spread, leverage, influence, collinearity, calibration and
out-of-sample performance. Likelihood-ratio, Wald and score tests can differ in
sparse or boundary cases even when they converge in large regular samples.

The complete worked route is [model diagnostics and comparison](model-diagnostics-and-comparison.md).
PCA, clustering and a worked overfitting example are in
[multivariate structure and statistical learning](multivariate-and-learning.md).

## Model selection and regularisation

Selecting variables by repeatedly testing them makes final p-values and
intervals too optimistic. For explanation, use subject knowledge and a declared
causal/measurement model. For prediction, evaluate the entire selection and
tuning process inside resampling.

**Regularisation** means deliberately shrinking coefficients towards zero to
make predictions more stable. Ridge regression shrinks all coefficients; the
lasso can shrink some exactly to zero, although which ones can change from
sample to sample; elastic net mixes the two. Regularisation improves a
prediction procedure; it does not identify causes.

## Validation

- Keep preprocessing, feature selection and tuning inside training folds.
- Use grouped folds for repeated people or clustered samples.
- Use future-time validation for forecasting.
- Report discrimination and calibration for probabilities.
- Compare with a simple baseline.
- Preserve a final untouched test set when the dataset permits it.

Cross-validation estimates performance of a specified workflow. Repeatedly
redesigning the workflow after viewing the same cross-validation results leaks
information and makes the estimate optimistic.

## What to report

Report outcome distribution, link, predictor coding, nonlinear terms,
interactions, adjustment rationale, missing-data treatment, diagnostics,
validation split, effect scale and predictions in ordinary units.
