# Regression, interactions and generalised models

<div class="plainly">

**Question solved.** How does an expected outcome change with predictors after
declared adjustment, when outcomes may be numeric, binary or counts?

</div>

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

Logistic regression models event probability through log-odds. Odds ratios are
not risk ratios and can sound much larger when events are common. Translate
important coefficients into predicted probabilities or risk differences at
meaningful predictor values.

Watch for complete separation, where a predictor perfectly divides outcomes;
ordinary maximum-likelihood coefficients can diverge. Penalised or Bayesian
methods may be needed.

## Outcomes beyond numeric, binary and counts

- **Ordinal regression** respects ordered categories such as mild, moderate and
  severe without pretending the gaps are equal. A proportional-odds model
  assumes one predictor effect across cumulative thresholds; check that claim.
- **Multinomial regression** handles unordered outcomes with more than two
  categories. Every coefficient is relative to a reference category, so report
  predicted probabilities as well.
- **Log-linear models** describe associations among categorical counts in
  contingency tables. Their interactions identify dependence among factors;
  they do not designate one variable as an outcome in the same way as logistic
  regression.
- **Gamma and inverse-Gaussian models** can suit positive, right-skewed
  outcomes when their mean-variance relationships are credible.

Changing the model family changes the question's scale. Compare predicted
outcomes in ordinary units rather than deciding from coefficient size alone.

## Robust, quantile and dose-response regression

Ordinary least squares targets the conditional mean and gives squared errors
strong influence. Robust regression reduces the pull of unusual residuals; it
is useful for sensitivity but does not grant permission to ignore why points
are unusual.

Quantile regression models a conditional quantile, often the median. It can
show that an exposure affects the upper tail differently from the centre. Its
coefficient is not a mean effect, and fitting many quantiles introduces another
multiplicity and interpretation problem.

Dose-response analysis should represent biologically plausible curvature,
plateaus and toxicity rather than forcing a straight line. Prespecify the dose
range and clinically important response, show uncertainty over the observed
dose support, and avoid extrapolating beyond it.

## Diagnostics and formal model comparisons

A returned coefficient table is not a validity certificate. Inspect residual
shape and spread, leverage, influence, collinearity, calibration and
out-of-sample performance. Likelihood-ratio, Wald and score tests can differ in
sparse or boundary cases even when they converge in large regular samples.

The complete worked route is [model diagnostics and comparison](model-diagnostics-and-comparison.md).

## Model selection and regularisation

Selecting variables by repeatedly testing them makes final p-values and
intervals too optimistic. For explanation, use subject knowledge and a declared
causal/measurement model. For prediction, evaluate the entire selection and
tuning process inside resampling.

- Ridge shrinks correlated coefficients and often stabilises prediction.
- Lasso can set coefficients to zero but selection can be unstable.
- Elastic net combines both behaviours.

Regularisation improves a prediction procedure; it does not identify causes.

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
