# 9. The distributions worth knowing

<div class="plainly">

**In one sentence.** A distribution is a claim about how data gets generated,
and you should choose one from the mechanism that produced your data — not from
what the histogram looks like.

</div>

<div class="first-look">

**Start here — no maths.**

- **Everyday question:** What kind of process could have produced these values?
- **Look first:** Whether the outcome is yes/no, a count, a waiting time or a measurement.
- **Useful answer:** A simplified reference model for expected variation and uncertainty.
- **It cannot do:** Become true because its curve resembles one small histogram.

</div>

## Choose from how the values arise

Do not identify a distribution only from a silhouette. Different processes can
produce similar histograms, especially in small samples. First ask what created
each value:

| Generating process | Useful starting distribution | Warning sign |
|---|---|---|
| Repeated measurement errors added together | Normal | skew, hard bounds, several groups mixed |
| Number of successes in a fixed number of tries | Binomial | changing probability or dependent tries |
| Events occurring over time, area or sequence length | Poisson | variance much larger than the mean, excess zeros |
| Waiting time until an event | Exponential | event rate changes over time |
| Positive effects multiplying together | Log-normal | exact zeros or negative values |

The distribution is a model for a process, not a label earned by passing a
normality test. Use the plot to check the model, and the scientific mechanism
to choose it.

There are hundreds of named distributions. Six matter for a first course, and
what matters about each is not its formula but **the kind of process that
produces it**.

The [visual distribution gallery](distribution-gallery.md) supplies the wider
map: PMF/PDF/CDF/quantiles, support, parameter changes, categorical,
hypergeometric, geometric, gamma, Weibull, beta, mixture and zero-generating
models. This chapter keeps the minimum needed for the foundation path.

## The ones that count things

**Bernoulli** — one trial, two outcomes. A single coin flip, a single patient
recovering or not. One parameter: p.

**Binomial** — *n* independent Bernoulli trials with the same p; the number of
successes. Twenty patients, each recovering with probability 0.3; how many
recover? The mean is np and the variance np(1 − p).

The word doing the work is **independent**. If patients are in the same ward, or
plots share a water supply, the binomial is the wrong model and it will
understate your variability.

**Poisson** — counts of events in a fixed window, when events happen
independently at a constant average rate. Mutations per genome, arrivals per
hour, insects on a plot.

The Poisson has one parameter, λ, and a strong consequence: **its variance
equals its mean.** That is a testable claim, and it is usually false:

```bio
import "statdata" as data

let sprays = data.load("InsectSprays")
let count = col(sprays, "count")
let spray = col(sprays, "spray")

for s in ["A", "C", "F"] {
    let g = map(filter(zip(count, spray), |r| r[1] == s), |r| r[0])
    println(s + "  mean " + str(round(mean(g), 3)) + "   variance " + str(round(variance(g), 3)))
}
```

```text
A  mean 14.5   variance 22.273
C  mean 2.083   variance 3.902
F  mean 16.667   variance 38.606
```

Every group has variance well above its mean — spray F by more than a factor of
two. This is **overdispersion**, and it is common in real count data.
Insects cluster; plots differ in ways nobody recorded; the rate is not constant.

Assuming Poisson anyway gives standard errors that are too small, confidence
intervals too narrow and p-values too small — all in the direction of
overconfidence. The **negative binomial** is the usual repair: a Poisson whose
rate itself varies, with a second parameter for the excess.

<div class="plainly">

Comparing the mean and the variance of a count is a free diagnostic, exactly
like comparing the mean and the median for skew. If the variance is much larger,
do not use a Poisson.

</div>

## The ones that measure things

**Uniform** — every value in a range equally likely. Rare in nature; common as a
building block, and the shape a p-value takes when the null is true, as
[chapter 12](ch12-tests-and-p-values.md) showed.

**Exponential** — waiting time until the next event, when events arrive at a
constant rate. The Poisson's continuous partner. Memoryless: having waited an
hour tells you nothing about how much longer you will wait.

**Normal** — the bell curve. It arises when many small independent effects add
up, which is why it describes measurement error so well and why
[chapter 10](ch10-sampling.md) keeps producing it from data that is nothing like
it.

The normal's useful property is that everything about it follows from the mean
and the SD:

```bio
println("within 1 sd " + str(round(pnorm(1.0) - pnorm(-1.0), 4)))
println("within 2 sd " + str(round(pnorm(2.0) - pnorm(-2.0), 4)))
```

```text
within 1 sd 0.6827
within 2 sd 0.9545
```

<div class="plainly">

**Optional software detail: where these numbers come from.** `pnorm` has no closed form — there is no
formula for the area under a bell curve — so every implementation computes it,
and how well it does so is a real property of the software.

BioLang's agrees with R to about 4 x 10^-14 here, and stays accurate a long way
into the tail: `pnorm(-10)` is 7.6199 x 10^-24 rather than the zero that a
seven-figure approximation would round it to. That matters more than it sounds,
because [chapter 14](ch14-counts-and-tables.md) needs p-values below 10^-20 and
anything taking a logarithm of one needs it not to be zero.

Every figure in this chapter is [checked against R](appendix-validation.md) to
1 part in 10^9.

</div>

68% within one standard deviation, 95% within two. The **standard normal** is
the special case with mean 0 and SD 1 — which is what a z-score from
[chapter 7](ch07-transformations.md) converts your data into, and why z-scores
and this table go together.

The [visual distribution guide](distribution-gallery.md#regions-z-scores-significance-and-confidence-intervals)
shows what the central region and tails mean, why a z-score is a location rather
than a probability, and how the tail area used for a p-value differs from a
confidence interval drawn on an effect scale.

## Testing the claim against real data

Michelson's speed-of-light measurements looked symmetric. Ozone did not. Both
have a mean and an SD, so both *have* a 68/95 rule — the question is whether it
holds.

```bio
fn within(x, k) {
    let m = mean(x)
    let s = stdev(x)
    float(len(filter(x, |v| abs(v - m) <= k * s))) / len(x)
}

let speed = col(data.load("morley"), "Speed")
let ozone = filter(col(data.load("airquality"), "Ozone"), |v| v != nil and v != "")

println("morley within 1 sd " + str(round(within(speed, 1.0), 4)) +
        "   within 2 sd " + str(round(within(speed, 2.0), 4)))
println("ozone  within 1 sd " + str(round(within(ozone, 1.0), 4)) +
        "   within 2 sd " + str(round(within(ozone, 2.0), 4)))
```

```text
morley within 1 sd 0.67   within 2 sd 0.97
ozone  within 1 sd 0.7241   within 2 sd 0.9483
```

Morley: 67% and 97% against the predicted 68% and 95%. A good match, as the
symmetry suggested.

Ozone: 72% and 95%. Also close — and ozone is strongly right-skewed, as
[chapter 6](ch06-shape-and-outliers.md) measured at +1.24.

<div class="not-true">

**Not true.** If the 68/95 percentages come out right, the data is normal.

Those two counts are a weak test. They say nothing about *where* the values
outside the range sit, and skew is precisely a statement about asymmetry. Ozone
passes the counting check and fails the [Q-Q plot](ch06-shape-and-outliers.md)
badly, because its excess is all on one side.

Counting how many fall inside a band cannot detect which side they fell out of.

</div>

## The three that come from tests

These describe statistics rather than data, and you will meet them as reference
distributions rather than as models of anything.

**t** — like a normal but with heavier tails, controlled by degrees of freedom.
It is what you use in place of a normal when the standard deviation was
estimated from the same small sample; the heavier tails are the price of not
knowing the spread. As df grows it becomes the normal.

**Chi-square** — the sum of squared standard normals. Turns up wherever squared
deviations are added: variances, and the count tables of
[chapter 14](ch14-counts-and-tables.md).

**F** — a ratio of two variances, which is why it is the ANOVA statistic in
[chapter 13](ch13-comparing-groups.md).

You do not need their formulas. You need to know that a test statistic is
compared against one of these, and that *which* one, and with how many degrees
of freedom, is determined by the design.

## Choosing

| The process that made your data | Distribution |
|---|---|
| One yes/no trial | Bernoulli |
| A fixed number of independent yes/no trials | Binomial |
| Events at a constant rate in a window | Poisson |
| Counts, more variable than Poisson allows | Negative binomial |
| Waiting time at a constant rate | Exponential |
| Many small effects adding up | Normal |
| Multiplicative effects | Log-normal — i.e. normal after a log |

Read that column again: it is a list of **mechanisms**, not of shapes.

<div class="not-true">

**Not true.** Pick the distribution whose shape best fits the histogram.

Fitting a shape to a histogram tells you what your sample looked like. Choosing
from the mechanism tells you what the *next* sample will look like, which is the
only reason to have a distribution at all.

The two often agree. When they disagree, the mechanism is usually right and the
histogram is usually a small sample.

</div>

## And the assumption you may not need

<div class="not-true">

**Not true.** My data is not normal, so I cannot use these methods.

Very little in this book requires your data to be normal. The t-test, ANOVA and
regression make assumptions about *residuals* and about the sampling
distribution of an estimate — and [chapter 10](ch10-sampling.md) showed the
sampling distribution of a mean becoming normal from a distribution with two
humps and no bell shape anywhere in it.

Real data is usually not normal. Incomes, waiting times, concentrations and
counts are all skewed by nature. That is a reason to check residuals and think
about the mechanism, not a reason to abandon the method.

</div>

## What to remember

- Choose a distribution from the mechanism, not the histogram.
- Binomial and Poisson both assume independence, and it is usually the
  assumption that fails.
- A Poisson's variance equals its mean. Real counts are often overdispersed —
  check, and consider the negative binomial when the process supports it.
- The normal gives 68% within 1 SD and 95% within 2, and those counts are a
  weak test of normality.
- t, chi-square and F describe test statistics, not data.
- Your raw data does not have to be normal for the standard methods to work.

Next: [samples, and how much they wobble](ch10-sampling.md) — where these
distributions start doing actual work.
