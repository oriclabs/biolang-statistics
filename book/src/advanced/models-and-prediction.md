# Models and prediction

<div class="plainly">

**In one sentence.** A model is a deliberately simplified rule connecting an
outcome to one or more predictors; explanation asks what its terms mean,
whereas prediction asks how well it works on new data.

</div>

## Add predictors for a reason

A multiple regression may adjust for a known confounder, estimate several
effects at once, or improve prediction. Adding every available column is not a
strategy: correlated predictors can make individual coefficients unstable,
and enough flexible terms can memorise the sample.

Before fitting, write one sentence for each predictor: why it belongs, how it
was measured and what a one-unit change means. Draw the outcome against each
important predictor. After fitting, inspect residuals for curves, widening
spread, groups and influential observations.

## Match the model to the outcome

| Outcome | Natural starting point | What the model describes |
|---|---|---|
| Continuous measurement | Linear regression | Difference in the mean |
| Yes/no outcome | Logistic regression | Change in log-odds, often reported as an odds ratio |
| Event count | Poisson or negative-binomial model | Multiplicative change in an expected count |
| Time until an event | Survival model | Event rate over follow-up time |

This choice comes from how the outcome is generated, not from which model gives
the smallest p-value. Counts cannot become negative; probabilities must stay
between zero and one; censored survival times contain different information
from ordinary measurements.

## Explanation and prediction use different checks

For **explanation**, ask whether the design and adjustment set make a
coefficient interpretable. Report the coefficient in real units, its confidence
interval, and the assumptions needed for that interpretation.

For **prediction**, separate training data from test data before tuning the
model. Use cross-validation inside the training set, then evaluate once on the
untouched test set. Report an error with units: for example, a typical absolute
error of 4.2 mm Hg. Accuracy alone is poor for rare outcomes; include
sensitivity, specificity and calibration.

## A compact diagnostic checklist

- Does the relationship look roughly like the form the model assumes?
- Is residual spread approximately stable?
- Are repeated observations, families, batches or sites being mistaken for
  independent people?
- Does one unusual observation control the answer?
- For prediction, does performance persist on data not used to choose the
  model?
- Is the model calibrated: when it says 20%, does the event happen about 20%
  of the time?

Return to [correlation and regression](../ch15-correlation-and-regression.md)
for the visual foundation, or continue to
[study design](study-design-and-biostatistics.md) before making causal claims.

Continue to [regression, interactions and generalised models](regression-and-glms.md)
for outcome-specific models, or to
[multivariate structure and statistical learning](multivariate-and-learning.md)
for PCA, clustering and predictive validation.
