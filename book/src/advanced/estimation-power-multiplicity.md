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

## Likelihood

Many estimators in this book are maximum-likelihood estimators: they choose the
parameter value that makes the observed data most compatible with a stated
model. The idea is explained, with a worked example, in
[likelihood and Bayesian reasoning](computational-statistics.md).

## Confidence and prediction intervals

A confidence interval describes uncertainty in a population quantity such as a
mean or coefficient. A prediction interval concerns a future individual value
and is wider because it includes both parameter uncertainty and individual
variation.

Do not use non-overlap of two separate confidence intervals as the test of their
difference. Estimate the difference directly.

## Low power exaggerates the effects it finds

Power is the probability that a planned analysis detects an effect of a stated
size. How to choose that size and work out the sample needed is covered in
[planning sample size](sample-size-planning.md). One consequence belongs here,
because it concerns estimates.

Low power does two things. It misses real effects. And among the effects it
does detect, it preferentially selects exaggerated estimates: in a small study
only an unusually large observed difference can cross the significance line, so
the differences that cross it are, on average, larger than the truth.

A post-hoc "observed power", calculated from the observed effect after the
study, adds no information beyond the p-value and interval. It cannot show that
a study was underpowered. Power belongs to the plan, and uses the effect that
would matter, not the effect that happened to be seen.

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

Ten tests from one experiment, sorted by p-value, show the difference. The
function `p_adjust` returns adjusted p-values: compare each with 0.05 as
usual.

```bio
let raw = [0.0004, 0.003, 0.008, 0.012, 0.021, 0.034, 0.048, 0.19, 0.44, 0.81]
let bonferroni = p_adjust(raw, "bonferroni")
let bh = p_adjust(raw, "bh")
fn below(values) { len(filter(values, |p| p < 0.05)) }
println("raw        " + str(raw))
println("Bonferroni " + str(map(bonferroni, |p| round(p, 3))))
println("BH         " + str(map(bh, |p| round(p, 3))))
println("below 0.05: raw " + str(below(raw)) +
        ", Bonferroni " + str(below(bonferroni)) +
        ", BH " + str(below(bh)))
```

```text
raw        [0.0004, 0.003, 0.008, 0.012, 0.021, 0.034, 0.048, 0.19, 0.44, 0.81]
Bonferroni [0.004, 0.03, 0.08, 0.12, 0.21, 0.34, 0.48, 1.0, 1.0, 1.0]
BH         [0.004, 0.015, 0.027, 0.03, 0.042, 0.057, 0.069, 0.238, 0.489, 0.81]
below 0.05: raw 7, Bonferroni 2, BH 5
```

**What to notice.** Seven raw p-values are below 0.05. Bonferroni multiplies
every p-value by the number of tests, ten, and only two survive. The
Benjamini-Hochberg method (BH) multiplies the smallest by ten, the second
smallest by ten over two, the third by ten over three and so on, never letting
a later value fall below an earlier one; five survive. The two methods promise
different things. Bonferroni keeps the chance of even one false positive among
the ten at or below 5%. BH aims to keep the share of false positives among the
results it lets through at or below 5% on average, and in return misses fewer
real effects.

The family is a scientific definition, not every number a software session ever
computed. Prespecified primary outcomes and exploratory outcomes should not be
silently mixed.

In high-dimensional biology, report effect size, uncertainty or stability and
the adjusted multiplicity measure. An adjusted p-value is not the probability
that a named feature is false. See
[high-dimensional biology](high-dimensional-biology.md).

## Resampling

Bootstrap, permutation and Monte Carlo methods, and how to make them respect
pairs and clusters, are explained in
[resampling in practice](resampling-in-practice.md).

## What to report

State the estimand, effect unit, interval, design assumptions, multiplicity
family and correction, power assumptions made before collection, and
sensitivity to plausible alternative choices.
