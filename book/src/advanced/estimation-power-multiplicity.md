# Estimation, power and many questions

<div class="plainly">

**Question solved.** How does an estimator behave across repeated data, how
much information is needed, and what changes when many claims are examined?

</div>

## Estimate, estimator and target

- A **parameter** is the population or process quantity being targeted.
- An **estimator** is the rule applied to a sample.
- An **estimate** is the number produced for the present sample.
- An **estimand** states exactly which effect, population, time and summary are
  intended.

“Treatment effect” is incomplete. Difference in eight-week mean outcome among
all randomised patients under assigned treatment is an estimand; a complete-case
difference among those who returned is another.

## Bias and variance

<figure class="bl-figure">

{{#include ../../../figures/out/bias-variance-power.svg}}

<figcaption><span class="bl-figure-number">Figure A.3.</span> Repeated-sample
behaviour. Bias moves the centre of the estimates; variance spreads them;
larger samples usually narrow random spread but do not remove systematic bias.
Power grows as the signal becomes large relative to uncertainty.</figcaption>
</figure>

- **Bias:** the estimator's long-run centre misses the target.
- **Variance:** repeated samples give dispersed estimates.
- **Mean-squared error:** bias squared plus variance, combining accuracy and
  stability for a declared target.
- **Consistency:** estimates approach the target as information grows under the
  assumed process.
- **Efficiency:** among estimators of the same target, one uses information with
  less repeated-sample variance.

An unbiased but wildly variable estimate may be less useful than a small,
declared bias that greatly improves prediction. The choice depends on the task.

## Likelihood and maximum likelihood

Likelihood asks: for each possible parameter value, how compatible is the
observed dataset with the proposed model? Maximum likelihood chooses the value
that makes the observed data most compatible relative to the alternatives.

It is not the probability that the parameter is true, and a high maximum does
not prove the model family is suitable. Residual and predictive checks still
matter.

Many familiar methods are likelihood models:

- least squares corresponds to a normal-error likelihood
- logistic regression to Bernoulli/binomial likelihood
- Poisson regression to a Poisson likelihood
- Cox regression uses a partial likelihood

## Confidence and prediction intervals

A confidence interval describes uncertainty in a population quantity such as a
mean or coefficient. A prediction interval concerns a future individual value
and is wider because it includes both parameter uncertainty and individual
variation.

Do not use non-overlap of two separate confidence intervals as the test of their
difference. Estimate the difference directly.

## Power as separation, not a magic percentage

Power is the probability that a prespecified procedure detects a particular
effect under a particular design and model. It depends on:

- effect worth detecting
- outcome spread or event rate
- sample size
- allocation ratio
- clustering or pairing
- missingness
- significance rule
- one- or two-sided question

A calculation using an unrealistically large anticipated effect can justify an
underpowered study on paper. Begin with the smallest effect that would change a
decision, not the most optimistic published estimate.

Low power does two things: it misses real effects, and among the effects it does
detect, it preferentially selects exaggerated estimates. A post-hoc “observed
power” calculated from the observed effect adds no useful information beyond
the p-value and interval.

## Equivalence and non-inferiority

Failure to reject zero does not show that treatments are similar.

- **Equivalence:** the entire compatible effect range lies inside a declared
  interval of practically negligible differences.
- **Non-inferiority:** the data rule out one declared unacceptable direction.

The margin must be justified before results are seen. These designs also require
careful treatment of adherence and missingness because biases toward no
difference can falsely favour similarity.

## Many questions

With many null tests, some small p-values occur by chance.

- **Family-wise error rate (FWER):** probability of at least one false positive
  in a declared family. Bonferroni and Holm control this target.
- **False discovery rate (FDR):** expected false share among discoveries under
  the procedure's assumptions. Benjamini-Hochberg targets this quantity.

The family is a scientific definition, not every number a software session ever
computed. Prespecified primary outcomes and exploratory outcomes should not be
silently mixed.

In high-dimensional biology, report effect size, uncertainty or stability and
the adjusted multiplicity measure. An adjusted p-value is not the probability
that a named feature is false.

## Resampling mechanics

- **Bootstrap:** resample independent units with replacement to approximate the
  estimator's sampling distribution.
- **Permutation/randomisation:** rearrange labels only in ways permitted under
  the null design.
- **Monte Carlo:** simulate from a declared probabilistic mechanism.

For paired data, resample pairs. For clusters, resample clusters or use a method
that preserves their dependence. Shuffling individual rows breaks the design
and answers the wrong question quickly.

## What to report

State the estimand, effect unit, interval, design assumptions, multiplicity
family and correction, power assumptions made before collection, and
sensitivity to plausible alternative choices.
