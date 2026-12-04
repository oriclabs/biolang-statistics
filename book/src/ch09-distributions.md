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

Put the numbers in. The SD is the square root of the variance, and
`pbinom(k, n, p)` is the probability of k or fewer successes in n tries:

```bio
println("expected recoveries " + str(20 * 0.3))
println("sd                  " + str(round(sqrt(20 * 0.3 * (1.0 - 0.3)), 2)))
println("P(4 to 8 recover)   " + str(round(pbinom(8, 20, 0.3) - pbinom(3, 20, 0.3), 4)))
```

```text
expected recoveries 6.0
sd                  2.05
P(4 to 8 recover)   0.7796
```

Expect 6 recoveries, give or take about 2. A ward that sees 4 or 8 has not
seen anything unusual: results in that range turn up more than three times in
four.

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

Assuming Poisson anyway makes you more confident than the data justify: every
statement of uncertainty built on it comes out too small. Chapters 10 to 12
show how. The **negative binomial** is the usual repair: a Poisson whose
rate itself varies, with a second parameter for the excess.

<div class="plainly">

Comparing the mean and the variance of a count is a free diagnostic, exactly
like comparing the mean and the median for skew. If the variance is much larger,
do not use a Poisson.

</div>

## The ones that measure things

**Uniform** — every value in a range equally likely. Rare in nature; common as a
building block, and it returns in
[chapter 12](ch12-tests-and-p-values.md), where it describes what a test
reports when there is nothing to find.

**Exponential** — waiting time until the next event, when events arrive at a
constant rate. The Poisson's continuous partner. Memoryless: having waited an
hour tells you nothing about how much longer you will wait.

**Normal** — the bell curve. It arises when many small independent effects add
up, which is why it describes measurement error so well and why
[chapter 10](ch10-sampling.md) will keep producing it from data that is nothing
like it.

The normal's useful property is that everything about it follows from the mean
and the SD. `pnorm(z)` is the share of a normal distribution lying below the
point z standard deviations from the mean, so the share between −1 and +1 is
`pnorm(1.0) - pnorm(-1.0)`:

```bio
println("within 1 sd " + str(round(pnorm(1.0) - pnorm(-1.0), 4)))
println("within 2 sd " + str(round(pnorm(2.0) - pnorm(-2.0), 4)))
```

```text
within 1 sd 0.6827
within 2 sd 0.9545
```

<figure class="bl-figure">

{{#include ../../figures/out/ch09-normal-bands.svg}}

<figcaption><span class="bl-figure-number">Figure 9.1.</span> The same two
numbers as areas. The horizontal axis counts standard deviations from the mean,
so the picture fits any normal distribution: about two thirds of values fall in
the dark band, and all but about one in twenty fall in the two bands
together.</figcaption>
</figure>

<div class="plainly">

**Optional software detail: where these numbers come from.** `pnorm` has no closed form — there is no
formula for the area under a bell curve — so every implementation computes it,
and how well it does so is a real property of the software.

BioLang's agrees with R to about 4 x 10^-14 here, and stays accurate a long way
into the tail: `pnorm(-10)` is 7.6199 x 10^-24 rather than the zero that a
seven-figure approximation would round it to. That matters more than it sounds,
because [chapter 14](ch14-counts-and-tables.md) needs probabilities below 10^-20 and
anything taking a logarithm of one needs it not to be zero.

Every figure in this chapter is [checked against R](appendix-validation.md) to
1 part in 10^9.

</div>

68% within one standard deviation, 95% within two. The **standard normal** is
the special case with mean 0 and SD 1 — which is what a z-score from
[chapter 7](ch07-transformations.md) converts your data into, and why z-scores
and this table go together.

The [visual distribution guide](distribution-gallery.md#regions-z-scores-significance-and-confidence-intervals)
shows what the central region and tails mean and why a z-score is a location
rather than a probability. The rest of that section connects the regions to
tests and intervals, which need chapters 10 to 12 first.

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

A sharper comparison fits each candidate to the data and asks which describes
it best. `fit_distribution` finds the parameter values that make the observed
data most probable, and reports the AIC, where lower is better
([model comparison](advanced/model-diagnostics-and-comparison.md) explains the
score):

```bio
for name in ["normal", "lognormal", "gamma", "weibull"] {
    let fit = fit_distribution(ozone, name)
    println(name + "  AIC " + str(round(fit.aic, 1)))
}
```

```text
normal  AIC 1143.3
lognormal  AIC 1091.8
gamma  AIC 1087.1
weibull  AIC 1089.2
```

The normal curve is last by a wide margin, which agrees with the Q-Q plot.
The others are close to one another, and that is typical: data seldom single
out one skewed distribution, and the choice among them should rest on how the
values arise, as the start of this chapter argued.

## Three you will meet later

**t**, **chi-square** and **F** are not models of data. They are the yardsticks
that tests hold a result against, to judge whether it is bigger than chance
alone would produce. You do not need their formulas, and you will meet each
where it is used, in chapters 11 to 14.

Each has the same three functions as the normal: `d` for the height of the
curve, `p` for the probability of falling at or below a value, and `q` for the
value below which a given probability falls. So do the gamma, beta, log-normal
and Weibull distributions (`pgamma`, `qbeta`, `plnorm`, `pweibull` and so on),
with the same argument order as R.

```bio
println("chi-square, 3 df, above 7.81   " + str(round(1.0 - pchisq(7.81, 3), 4)))
println("F(2, 27), 95th percentile      " + str(round(qf(0.95, 2, 27), 3)))
println("t, 9 df, 97.5th percentile     " + str(round(qt(0.975, 9), 3)))
println("gamma(shape 2, rate 0.5) <= 3  " + str(round(pgamma(3.0, 2, 0.5), 4)))
println("beta(2, 5), median             " + str(round(qbeta(0.5, 2, 5), 4)))
```

```text
chi-square, 3 df, above 7.81   0.0501
F(2, 27), 95th percentile      3.354
t, 9 df, 97.5th percentile     2.262
gamma(shape 2, rate 0.5) <= 3  0.4422
beta(2, 5), median             0.2644
```

The first three lines are the numbers printed in the back of older textbooks:
7.81 is the chi-square value a 3-df test must exceed for p < 0.05.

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

Very little in this book requires your raw data to be normal. The methods in
the later chapters lean on something weaker: that an *average* of many values
behaves normally, even when the values themselves do not.
[Chapter 10](ch10-sampling.md) will show exactly that, starting from a
distribution with two humps and no bell shape anywhere in it.

Real data is usually not normal. Incomes, waiting times, concentrations and
counts are all skewed by nature. That is a reason to think about the mechanism
and to check each method's own assumptions when you reach it, not a reason to
abandon the method.

</div>

## What to remember

- Choose a distribution from the mechanism, not the histogram.
- Binomial and Poisson both assume independence, and it is usually the
  assumption that fails.
- A Poisson's variance equals its mean. Real counts are often overdispersed —
  check, and consider the negative binomial when the process supports it.
- The normal gives 68% within 1 SD and 95% within 2, and those counts are a
  weak test of normality.
- A binomial count has mean np and SD √(np(1 − p)): 20 tries at p = 0.3 give 6,
  give or take about 2.
- t, chi-square and F are yardsticks for tests, not models of data. They come
  later.
- Your raw data does not have to be normal for the standard methods to work.

Next: [samples, and how much they wobble](ch10-sampling.md) — where these
distributions start doing actual work.
