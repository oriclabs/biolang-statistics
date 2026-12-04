# Likelihood and Bayesian reasoning

<div class="plainly">

**In one sentence.** A likelihood says how well each possible value of an
unknown quantity fits the data; Bayesian analysis combines it with an explicit
statement of what was plausible before the data.

</div>

Bootstrap, permutation tests and simulation are explained in
[resampling in practice](resampling-in-practice.md).

## Likelihood

The **likelihood** asks: for each possible parameter value, how compatible is
the observed dataset with the proposed model? **Maximum likelihood** chooses the
value that makes the observed data most compatible.

It is not the probability that the parameter value is true, and a high maximum
does not prove the model family is suitable. Residual and predictive checks
still matter.

Many familiar methods are maximum-likelihood fits under a named model: least
squares under normal errors, logistic regression under a binomial outcome,
Poisson regression under a Poisson count. Cox regression uses a related
quantity called a partial likelihood.

## From prior to posterior

A Bayesian analysis starts with a **prior**: a distribution saying how
plausible each parameter value was before the data. It multiplies the prior by
the likelihood and rescales so the result adds up to one. That result is the
**posterior**: how plausible each value is after the data.

A small trial gives 7 responders among 20 patients. What is the response rate?
The example below tries every rate from 0.001 to 0.999 (a grid) under two
priors. The flat prior treats every rate as equally plausible. The sceptical
prior is shaped as though eight earlier patients had already been seen with one
responder, so it favours low rates.

```bio
let grid = map(range(1, 1000), |i| i / 1000.0)
fn posterior(prior) {
    let raw = map(range(0, len(grid)), |i| prior[i] * dbinom(7, 20, grid[i]))
    let total = sum(raw)
    map(raw, |w| w / total)
}
fn describe(label, post) {
    let cum = cumsum(post)
    let lower = grid[filter(range(0, len(grid)), |i| cum[i] >= 0.025)[0]]
    let upper = grid[filter(range(0, len(grid)), |i| cum[i] >= 0.975)[0]]
    let centre = sum(map(range(0, len(grid)), |i| grid[i] * post[i]))
    println(label + ": posterior mean " + str(round(centre, 3)) +
            ", 95% credible interval " + str(lower) + " to " + str(upper))
}
let flat = map(grid, |p| 1.0)
let sceptical = map(grid, |p| p * pow(1.0 - p, 7))
describe("flat prior", posterior(flat))
describe("sceptical prior", posterior(sceptical))
```

```text
flat prior: posterior mean 0.364, 95% credible interval 0.181 to 0.57
sceptical prior: posterior mean 0.3, 95% credible interval 0.153 to 0.472
```

**What to notice.** The observed proportion is 7/20 = 0.35. With the flat prior
the posterior mean sits close to it. The sceptical prior pulls the answer down
to 0.30 and moves the whole interval lower. Twenty patients are few, so the
prior still matters. With two hundred patients and the same proportion, the two
answers would be much closer.

A 95% **credible interval** means that, under the model and prior, 95% of the
posterior probability lies inside the interval. Here it is found by adding up
posterior probability along the grid until 2.5% and then 97.5% has been passed.
That is not the repeated-sampling meaning of a 95% confidence interval
described in [chapter 11](../ch11-confidence-intervals.md).

For a proportion the grid is not needed. Both priors above belong to the
**beta** family (the flat prior is Beta(1, 1); the sceptical one is Beta(2, 8)),
and a beta prior with yes/no data gives a beta posterior: add the successes
to the first number and the failures to the second. `bayes_proportion` in the
`statistics` package does this exactly, and can also say how probable it is
that the rate exceeds a value that matters:

```bio
import "statistics" as stat

let exact = stat.bayes_proportion(7, 20, {prior_a: 2.0, prior_b: 8.0, threshold: 0.5})
println("posterior " + "Beta(" + str(exact.posterior_a) + ", " + str(exact.posterior_b) + ")")
println("mean " + str(round(exact.mean, 3)) + ", 95% credible interval " +
        str(round(exact.lower, 3)) + " to " + str(round(exact.upper, 3)))
println("probability the rate is above 0.5: " + str(round(exact.probability_above, 3)))
```

```text
posterior Beta(9.0, 21.0)
mean 0.3, 95% credible interval 0.153 to 0.472
probability the rate is above 0.5: 0.012
```

The mean and interval match the grid. `bayes_rate` does the same for a count
of events over an exposure, and `bayes_compare_proportions` gives the
probability that one proportion is larger than another.

The prior should be visible and defensible. Comparing reasonable priors, as
above, is a sensitivity analysis. With little data the prior can matter
greatly; with much informative data, reasonable priors usually lead to similar
answers.

## The Bayesian workflow is more than choosing a prior

1. State a model for how the observations arise.
2. Simulate data from the prior alone. If it produces impossible outcomes,
   revise the model before looking at the results.
3. Fit the model and check the computation.
4. Simulate new observations from the fitted model.
5. Compare those simulations with features of the real data the model should
   explain.
6. Check sensitivity to other defensible priors and models.
7. Validate predictions on new data when prediction is the goal.

## When the posterior is found by simulation

A grid works for one unknown. Real models have many, so software draws a long
sequence of simulated values from the posterior instead, each value depending
on the one before. One such sequence is a **chain**, and the method is called
Markov chain Monte Carlo (MCMC). A single chain can get stuck in one region, so
several are run from different starting points. **R-hat** compares the spread
between the chains with the spread inside each one: it is close to 1 when the
chains agree, and a value clearly above 1 means they have not settled on the
same answer and the summaries should not be trusted. A sampler that finishes
has not thereby been checked. Read the warnings your software prints, and
compare data simulated from the fitted model with the data you observed.

## Comparing Bayesian models

A **Bayes factor** compares how well two specified models, each with its prior,
predicted the data. It can change a great deal when a prior is made wider or
narrower. Posterior probabilities of models are also conditional on the set of
models considered: a model nobody wrote down receives no probability, however
plausible it may be scientifically.

Continue to [estimation, power and many questions](estimation-power-multiplicity.md)
for equivalence and multiple testing.
