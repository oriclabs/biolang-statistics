# Computational and Bayesian statistics

<div class="plainly">

**In one sentence.** When a formula is unavailable or unhelpful, simulation can
show what repeated sampling would do; Bayesian analysis adds an explicit model
for what was plausible before the data.

</div>

## Resampling makes uncertainty visible

A **bootstrap** repeatedly samples observations with replacement and recalculates
the statistic. The resulting cloud approximates how the statistic would vary
across repeated samples. It is useful for medians, ratios and other summaries
whose standard error is awkward to derive.

A **permutation test** instead shuffles group labels under a null hypothesis of
exchangeability. It asks how often an arbitrary relabelling produces a result
at least as extreme as the observed one. Bootstrap and permutation are not
interchangeable: one estimates sampling uncertainty, the other constructs a
null distribution.

Simulation is also a design tool. Generate data under plausible effect sizes,
missingness and clustering; run the complete planned analysis; then count how
often it succeeds or misleads. This exposes assumptions hidden inside a single
power formula.

## Likelihood and Bayesian updating

The **likelihood** asks which parameter values make the observed data most
compatible with a stated model. Maximum likelihood chooses the peak. A
Bayesian analysis multiplies that likelihood by a **prior** distribution and
normalises the result to obtain a **posterior** distribution.

The prior should be visible and defendable. Compare reasonable priors in a
sensitivity analysis. With little data, the prior can matter greatly; with
much informative data, reasonable priors usually converge toward similar
answers.

A 95% credible interval means that, under the model and prior, 95% of posterior
probability lies in the interval. That is not the repeated-sampling meaning of
a 95% confidence interval described in [chapter 11](../ch11-confidence-intervals.md).

### The Bayesian workflow is more than choosing a prior

1. State a generative model for how observations arise.
2. Simulate from the prior predictive distribution. If it produces impossible
   outcomes, revise the model before seeing the data result.
3. Fit the model and check computation.
4. Simulate replicated observations from the posterior predictive distribution.
5. Compare those replications with features the model should explain.
6. Check sensitivity to defensible priors and likelihood choices.
7. Validate predictions on new data when prediction is the goal.

A Bayes factor compares specified models and priors; it is not universal
evidence independent of prior scale. Posterior probability also remains
conditional on the model set. Models omitted from consideration do not receive
probability merely because they may be scientifically plausible.

## Monte Carlo checks

Algorithms such as MCMC approximate a posterior with dependent simulated
draws. Do not trust a result merely because the sampler finished. Check several
chains, mixing, effective sample size, divergent transitions where applicable,
and whether predictions generated from the fitted model resemble the observed
data.

The practical rule is unchanged: calculation is not validation. Inspect what
the method generated and test whether the answer is stable under choices you
could reasonably have made differently.

For MCMC, inspect trace plots rather than relying on one scalar diagnostic.
Multiple chains should explore the same distribution; rank-normalised R-hat
near 1 and adequate bulk and tail effective sample sizes are starting checks.
Divergences, maximum-depth warnings or poor energy exploration can indicate
that reported posterior summaries are unreliable even when R-hat looks good.

Bayesian model comparison also requires care. Leave-one-out predictive checks
compare expected prediction for held-out observations; Bayes factors compare
specified marginal likelihoods and can be highly sensitive to prior scale.
Neither turns a set of candidate models into an exhaustive list of reality.

For a fuller distinction among percentile, basic, studentised and BCa
intervals, jackknife sensitivity and design-respecting permutation, continue to
[resampling in practice](resampling-in-practice.md).

Continue to [estimation, power and many questions](estimation-power-multiplicity.md)
for likelihood, resampling design, equivalence and multiplicity.
