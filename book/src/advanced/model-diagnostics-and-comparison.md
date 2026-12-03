# Model diagnostics and comparison

<div class="plainly">

**Question solved.** A model returned coefficients and p-values. How do we
check whether its shape, uncertainty and comparisons are trustworthy?

</div>

## A fitted model is a claim about patterns left over

Regression does not end when coefficients appear. It claims that, after the
fitted relationship is removed, the remaining pattern behaves in a particular
way. Diagnostics ask where that claim fails.

Start with four views:

1. observed outcome against important predictors
2. residuals against fitted values
3. residual size or spread across the fitted range
4. influence or leverage for individual observations

<figure class="bl-figure">

{{#include ../../../figures/out/advanced-model-diagnostics.svg}}

<figcaption><span class="bl-figure-number">Figure A.8.</span> Residual plots
are clue detectors. Curvature suggests missing shape, a funnel suggests changing
spread, separated bands suggest an omitted group, and one remote point may have
too much influence. A diagnostic plot does not choose the repair automatically.</figcaption>
</figure>

## Read the clue, then revisit the data-generating story

| Visual clue | Possible cause | Useful response |
|---|---|---|
| Curved residual band | Nonlinear mean relationship | Transformation, spline, nonlinear term or a different mechanism |
| Funnel-shaped spread | Heteroscedasticity | Model the variance, transform, or use suitable robust uncertainty |
| Clusters or stripes | Missing group, batch or discreteness | Add scientifically justified structure or change outcome family |
| Heavy tails | Outliers, mixture or wrong error model | Verify records; robust or heavier-tailed model |
| Time pattern | Autocorrelation, trend or intervention | Time-aware model and validation |
| One high-leverage point | Sparse predictor region | Check influence and report sensitivity; do not delete automatically |

Normal raw data are not a requirement for linear regression. The relevant
questions concern the conditional mean, dependence, residual spread and the
uncertainty procedure. With small samples, residual distribution assumptions
matter more.

## Multicollinearity: little independent information

When predictors carry nearly the same information, the model may predict well
while individual coefficients become unstable. Standard errors grow, signs can
flip and small data changes can produce large coefficient changes.

The variance inflation factor (VIF) compares a coefficient's variance with what
it would have been without linear redundancy. There is no universal magic
cutoff. A high VIF is a prompt to ask:

- Are both variables required by the scientific question?
- Is one a component or transformation of the other?
- Is the model trying to separate effects the design never separated?
- Is the aim prediction, where combined performance may remain useful, or
  explanation, where individual coefficients matter?

Centre variables when it helps interpretation of interactions; centring alone
does not cure genuine redundancy. Never drop a required confounder merely to
reduce VIF.

## Leverage, residual and influence are different

- **Leverage:** the predictor combination is unusual.
- **Residual:** the observed outcome is far from its fitted value.
- **Influence:** removing the observation materially changes the fitted result.

A high-leverage point on the fitted relationship may have little influence. A
moderate residual at a remote predictor value can be highly influential. Cook's
distance combines these ideas as a screen, not a deletion rule.

For every influential observation, verify the record, understand why it is
unusual, show analysis with and without it, and decide from the target
population - not from which version gives a preferred p-value.

## Likelihood-ratio, Wald and score tests

These three tests often become similar with ample information, but they ask the
model in different ways:

| Test | Fits which models? | Basic idea | Common weakness |
|---|---|---|---|
| Likelihood-ratio (LR) | Full and reduced | Did the extra terms materially improve maximised likelihood? | Models must be properly nested and fitted to the same observations |
| Wald | Full model | Is the estimate far from the null relative to its estimated SE? | Can behave poorly near boundaries, separation or strong nonlinearity |
| Score | Reduced/null model | Would likelihood improve if the term moved away from the null? | Relies on local curvature at the null |

For nested models,

\[
LR = 2(\ell_{full}-\ell_{reduced}).
\]

Do not compare likelihoods from different outcomes, transformations or sets of
observations. A smaller p-value is not evidence that one test is more correct.

## Information criteria and prediction scores

A model with more terms always fits the data it was fitted to at least as well.
**AIC** (the Akaike information criterion) charges for that. With `k` estimated
parameters and a maximised log-likelihood \(\ell\),

\[
AIC = 2k - 2\ell.
\]

The log-likelihood measures fit (higher is better), and `2k` is the charge for
complexity. Lower AIC is better.

Three logistic models for the [biopsy data](../data/biopsy.md) show it in
numbers. Each predicts whether a sample is malignant. The first uses clump
thickness; the second adds the mitoses score; the third adds a column of random
numbers that cannot carry any information.

```bio
import "statdata" as data
import "statistics" as stat

let biopsy = data.load("biopsy")
let malignant = map(col(biopsy, "class"), |c| if c == "malignant" { 1 } else { 0 })
let thickness = col(biopsy, "clump_thickness")
set_seed(20260821)
let noise = rnorm(len(thickness))
fn show(label, predictors) {
    let fit = stat.glm_diagnostics(predictors, malignant, {family: "binomial"})
    let k = fit.parameters
    println(label + ": k " + str(k) +
            ", log-likelihood " + str(round(fit.log_likelihood, 2)) +
            ", 2k - 2 log-likelihood " + str(round(2 * k - 2.0 * fit.log_likelihood, 2)) +
            ", AIC " + str(round(fit.aic, 2)))
}
show("thickness", table({thickness: thickness}))
show("thickness + mitoses", table({thickness: thickness, mitoses: col(biopsy, "mitoses")}))
show("thickness + noise", table({thickness: thickness, noise: noise}))
```

```text
thickness: k 2, log-likelihood -232.03, 2k - 2 log-likelihood 468.05, AIC 468.05
thickness + mitoses: k 3, log-likelihood -202.85, 2k - 2 log-likelihood 411.7, AIC 411.7
thickness + noise: k 3, log-likelihood -231.29, 2k - 2 log-likelihood 468.58, AIC 468.58
```

**What to notice.** The formula and the reported AIC agree on every line.
Adding mitoses lowers AIC by 468.05 − 411.70 = 56.35, a large improvement.
Adding noise also raises the log-likelihood, from −232.03 to −231.29, because
an extra term can only help the fit. But the gain is smaller than the charge
for one more parameter, so AIC goes up by 0.53. The number 468.05 means nothing
alone. Only differences matter, and only between models fitted to the same
outcome and the same rows.

**BIC** (the Bayesian information criterion) works the same way with a heavier
charge that grows with sample size: `k` times the logarithm of the number of
observations in place of `2k`. Neither criterion says a model is
scientifically true.

Cross-validated error estimates performance of the whole modelling workflow on
held-out data. It should include preprocessing, imputation, selection and
tuning. Use grouped or time-ordered splits when rows are dependent.

Choose the comparison for the goal:

- explanation: prespecified contrasts, uncertainty, diagnostics and sensitivity
- prediction: out-of-sample error, calibration and decision consequences
- causal effect: design and identification assumptions before predictive fit

## GLM-specific checks

For logistic regression, check separation, calibration, influential cases and
whether important continuous effects are nonlinear. A high AUC can coexist with
poor probabilities.

For Poisson regression, compare conditional variability with the mean, include
an exposure offset for unequal time or area, and inspect zeros. Overdispersion
can make naive standard errors too small; negative-binomial or other models may
be appropriate. A zero-inflated model is not automatically required whenever
zeros are numerous.

## A defensible diagnostic report

Report the outcome family and link, predictor coding, data exclusions,
nonlinear terms, interactions, missingness treatment, residual and influence
checks, collinearity assessment, model-comparison rule, validation design and
conclusions that changed under sensitivity analyses.

Continue with [regression, interactions and generalised models](regression-and-glms.md).

