# Visual guide: how distributions produce data

<div class="plainly">

**In one sentence.** A distribution describes possible values and how
probability is allocated among them; its shape follows from a proposed process,
not merely from the outline of one sample.

</div>

<div class="first-look">

**Start here — no maths.**

- **Everyday question:** What values are possible, and why are some more common?
- **Look first:** Outcome type, boundaries, counts, waiting mechanism, grouping and exposure.
- **Useful answer:** A model that predicts how repeated samples should vary.
- **It cannot do:** Be identified with certainty from one histogram.

</div>

<div class="plainly">

**On a first read.** This is a reference page, not a chapter. The first time
through, look at Figures D.1, D.2 and D.3 — how a distribution is drawn, how to
choose one, and how its parameters change its shape — then go on to
[chapter 10](ch10-sampling.md). The tables are for looking things up, and many
of their rows name methods this book does not teach.

Three later sections lean on ideas from chapters 10 to 12: the one on regions,
significance and confidence intervals, and the two on zero-inflated models and
on censoring. Each is marked **After chapter 12**. Come back to them then.

</div>

## Four distributions people call “the distribution”

The word is used for related but different objects:

| Object | Plain meaning | Example question |
|---|---|---|
| Empirical distribution | Values observed in this dataset | What proportion of these patients had glucose at most 7? |
| Population distribution | Values across the target population | How does glucose vary among all eligible patients? |
| Probability model | A simplified mechanism with parameters | Would a gamma or log-normal model represent positive skew? |
| Sampling distribution | Answers obtained across repeated samples | How much would the estimated mean change if sampling were repeated? |

Confusing the data distribution with the sampling distribution causes the
common but incorrect claim that the raw data must be normal before a mean or
large-sample interval can be used.

## PMF, PDF, CDF and quantiles

<figure class="bl-figure">

{{#include ../../figures/out/distribution-language.svg}}

<figcaption><span class="bl-figure-number">Figure D.1.</span> Four views of
probability. A PMF assigns mass to countable values; probability under a PDF is
area, not curve height; a CDF accumulates probability from the left; a quantile
reverses the CDF by starting with a proportion and returning a value.</figcaption>
</figure>

### Probability mass function—PMF

For a discrete outcome such as 0, 1, 2 or 3 events, the PMF gives the
probability of each possible value. The bar heights can be added directly.

### Probability density function—PDF

For a continuous measurement, probability is **area under the curve across a
range**. The curve's height at exactly 7 is not the probability of observing
exactly 7; under a truly continuous model that exact-value probability is zero.
A narrow high density and a broad low density can enclose the same area.

### Cumulative distribution function—CDF

The CDF at x is the probability of a value at or below x. It can only stay flat
or rise, and it ends at one. The empirical version, the ECDF, is a staircase
made directly from observations.

### Quantile function

The 0.75 quantile is the value at which the CDF reaches 0.75. Percentiles start
with a proportion and return a value; percentile ranks start with a value and
return a proportion.

## Every family begins with its support

**Support** means the values the model allows.

- Bernoulli allows only 0 and 1.
- Binomial allows integers from 0 to a fixed n.
- Poisson allows non-negative integers without a fixed upper limit.
- Beta lies between 0 and 1.
- Gamma, Weibull, exponential and log-normal are positive.
- Normal and t allow any real number.

A model assigning probability to impossible values may still approximate a
middle region, but its limitations must be relevant to the question. A normal
model for a proportion near 0.5 may be harmless; the same model near zero can
predict negative proportions.

## A practical chooser: support, process, then diagnostics

<figure class="bl-figure">

{{#include ../../figures/out/distribution-choice-map.svg}}

<figcaption><span class="bl-figure-number">Figure D.2.</span> A distribution chooser is a sequence, not a silhouette-matching contest. Begin with possible values, ask what process produced them, choose a simple starting family, and then inspect the claims that family makes about spread, zeros, tails and dependence.</figcaption>
</figure>

The arrows in this map mean “reasonable place to begin”, not “the computer has
identified the truth”. For example, a count naturally suggests Poisson, but a
Poisson also claims a constant rate, correctly measured exposure and a tight
mean–variance relationship. If those claims fail, the useful response is to
learn why—not simply to try names until one curve overlays the histogram.

Use this order:

1. **Support:** Can values be negative, fractional, zero, one, or only whole
   counts? Is there a fixed upper bound?
2. **Mechanism:** Are you counting trials, counting events in exposure, waiting
   for something, adding influences, multiplying influences or mixing groups?
3. **Dependence and exposure:** Do observations share a patient, site, batch or
   time period? Did every unit have the same opportunity for an event?
4. **Diagnostic contradiction:** Does the model miss zeros, tails, skew,
   variance, boundaries or subgroups in a way that changes the answer?

### What probabilities from common families actually answer

| Family | A probability from it can answer | Parameter with a scientific meaning | It does not automatically tell you |
|---|---|---|---|
| Bernoulli | Chance that one defined event occurs | Event probability `p` | Why units have different probabilities |
| Binomial | Chance of `k` successes among a fixed `n` | `p`, when trials share it | What happens under clustering or changing `p` |
| Poisson | Chance of `k` events in stated exposure | Event rate per unit exposure | That events are independent or the rate is constant |
| Negative binomial | Count probabilities when rates vary more than Poisson allows | Mean rate and extra dispersion | Which omitted groups or exposures created the variation |
| Normal | Proportion of a symmetric model within a stated range | Mean/location and SD/scale | That raw observations, errors or repeated rows satisfy the model |
| t | Tail probability for a standardized estimate when spread was estimated | Degrees of freedom control tail width | A model for every raw measurement in a t-test |
| Log-normal | Chance a positive multiplicative outcome falls in a range | Log-location and log-scale; effects are naturally ratios | How exact zeros arose |
| Exponential | Chance a wait exceeds a time under constant event rate | Rate, or its reciprocal mean wait | That event risk stays constant with time |
| Weibull | Chance of surviving beyond a time with changing event risk | Scale and shape of time dependence | That censoring can be discarded |
| Beta | Chance a continuous proportion lies in a sub-range of 0–1 | Centre and concentration/shape | How exact zeros, exact ones or known denominators were generated |

The important phrase is **a defined event in a stated population and exposure**.
Changing any of those words changes the distribution being described.

## Discrete families

| Distribution | Generating story | Parameters change | Visible/data clue | Common failure |
|---|---|---|---|---|
| Bernoulli | One yes/no trial | Probability p | Only two outcomes | Dependence across trials |
| Categorical | One outcome among several labels | Probability of each category | Several unordered categories | Treating labels as equal-spaced numbers |
| Binomial | Successes in fixed n independent trials with common p | n fixes range; p shifts and changes width | Integer count with known denominator | Varying p or clustered trials |
| Multinomial | Counts across several categories with a fixed total | Category probabilities | Category counts sum to n | Compositional dependence ignored |
| Hypergeometric | Successes sampled without replacement from a finite population | Population composition and draw size | Fixed finite population, no replacement | Using binomial when sampling fraction is large |
| Geometric | Trials until the first success | p changes waiting length | Positive integer waiting count | Success probability changes over trials |
| Poisson | Events in exposure with a constant rate | Rate changes centre and width together | Count variance roughly follows mean | Clustering, changing rate, excess zeros |
| Negative binomial | Poisson-like count with extra rate variation | Mean and extra dispersion vary separately | Variance exceeds mean | Unmodelled groups or exposure masquerade as dispersion |
| Beta-binomial | Binomial count whose p varies across units | Mean probability plus heterogeneity | More variation than binomial allows | Ignoring which units share a probability |

## Continuous families

| Distribution | Generating story | Visual tendency | Useful diagnostic question |
|---|---|---|---|
| Uniform | Every location in a bounded interval is equally likely | Flat density | Is equal probability over the interval scientifically plausible? |
| Normal | Many small additive influences | Symmetric bell | Are residuals roughly symmetric without severe tails or boundaries? |
| t | Normal-like centre with heavier tails | More extremes than normal | Is extra tail frequency being represented? |
| Log-normal | Positive multiplicative influences | Right-skew; log values normal-like | Do ratios and fold changes make more sense than differences? |
| Exponential | Waiting time at a constant event rate | Right-skew; most waits short | Is the event rate constant over elapsed time? |
| Gamma | Sum of positive waiting/amount components | Flexible positive right skew | Is a positive continuous response varying beyond an exponential? |
| Weibull | Time to event with changing hazard | Flexible positive shape | Does event risk rise or fall with time? |
| Beta | Proportion between zero and one | Can be central, skewed or U-shaped | Are exact zeros/ones present and generated separately? |
| Mixture | Observations come from hidden subpopulations | Several humps or shoulders | Which recorded or latent variable separates the groups? |

## See parameters move the shape

<figure class="bl-figure">

{{#include ../../figures/out/distribution-families.svg}}

<figcaption><span class="bl-figure-number">Figure D.3.</span> Parameters do
different jobs. Location moves a distribution, scale widens it, shape changes
skew or tails, and mixture weights change the contribution of hidden groups.
Two curves can share a mean and still imply very different data.</figcaption>
</figure>

This is why “mean = 10” never identifies a distribution. Even mean and variance
together cannot reveal skew, tail weight, boundaries or several populations.

## Regions, z-scores, significance and confidence intervals

<figure class="bl-figure">

{{#include ../../figures/out/distribution-regions.svg}}

<figcaption><span class="bl-figure-number">Figure D.4.</span> The top region is probability under a standard normal model. The lower-left tails are a p-value under a no-effect model. The lower-right line is a confidence interval on an effect scale—not an area containing 95% of individual observations. The example uses z = 2.20, two-sided p about 0.0278, and an estimate of 1.10 with 95% interval 0.12 to 2.08.</figcaption>
</figure>

<div class="plainly">

**After chapter 12.** This section uses standard errors (chapter 10),
confidence intervals (chapter 11), and p-values and significance levels
(chapter 12). On a first read, take only the table under “Central regions and
tails” and skip the rest.

</div>

These pictures are often drawn with the same bell shape and then described as
if they were interchangeable. They are not. Before interpreting any shaded
region, name the horizontal axis and ask **whose distribution this is**.

| What you want to know | Distribution or display to use | Meaning of the region or mark |
|---|---|---|
| What fraction of observed values are at or below a cutoff? | ECDF of the data | Height is the observed proportion |
| What fraction of a proposed population model lies in a range? | Its PDF/CDF | Area is probability under that model |
| How unusual is one observation relative to a justified normal reference? | Standardized data distribution | z locates the observation in SD units |
| How unusual is an estimate if there is no effect? | Null sampling/reference distribution | Tail beyond the statistic is the p-value |
| Which effect sizes remain compatible with the estimate? | Confidence interval | Horizontal endpoints show uncertainty on the effect scale |
| Where might a future observation land? | Predictive distribution/interval | Includes both parameter uncertainty and individual variation |

### A z-score is a location, not a probability

A z-score subtracts a reference centre and divides by a reference SD:

> z = (value − reference mean) ÷ reference SD

- `z = 0` means at the reference centre.
- `z = +1.5` means 1.5 SD above it; `z = −1.5` means 1.5 SD below it.
- The sign gives direction. A negative z-score does not mean a bad result.
- The magnitude says distance in SD units. It becomes a percentile or tail
  probability only after a reference distribution—often normal—is justified.

There are also two different things commonly called z. A **standardized
observation** locates one value within a data or population distribution. A
**z-test statistic** locates an estimate within its null sampling distribution:

> test z = (estimated effect − null effect) ÷ standard error

The first divides by variation among observations. The second divides by the
uncertainty of an estimate. Confusing SD with SE makes individual reference
ranges and inferential intervals look interchangeable when they answer
different questions.

### Central regions and tails

Under an exact standard normal model:

| Region | Approximate area | Plain reading |
|---|---:|---|
| `−1` to `+1` | 68.27% | About two thirds of modelled values are within one SD |
| `−1.96` to `+1.96` | 95% | The two outside tails contain 2.5% each |
| `−2` to `+2` | 95.45% | The memorable “about 95% within two SD” rule |
| `−3` to `+3` | 99.73% | Values beyond three SD are rare under this model |

These are model areas, not universal laws of datasets. Skewed, bounded,
heavy-tailed and mixed data allocate observations differently. Even a good
central percentage can hide the fact that all departures occur in one tail.

For a discrete distribution such as binomial or Poisson, regions are sums of
bar probabilities rather than smooth areas. A t reference has heavier tails,
so its 95% cutoffs are farther from zero when degrees of freedom are small.
Chi-square and F references are asymmetric and usually use a right tail. Do
not draw a normal bell merely because a test reports a p-value.

### Significance is a tail rule, not an importance label

For a conventional two-sided normal-reference test with `alpha = 0.05`, the
rejection regions are the 2.5% tails beyond approximately `−1.96` and `+1.96`.
The threshold is chosen before interpreting the result. The p-value is the
area at least as extreme as the statistic actually observed; it is not the
area between zero and the observation.

In Figure D.4, `z = 2.20` leaves about 0.0278 across both tails. This means:
if the null model were correct, a statistic at least this far from zero in
either direction would occur about 2.8% of the time. It does **not** mean there
is a 2.8% probability that the null is true, that chance caused 2.8% of the
effect, or that the effect is important.

A one-sided region uses one tail only and answers a directional question. That
direction must come from the study question before seeing the estimate. Moving
to one tail after seeing the sign halves a two-sided p-value without adding
evidence.

### How the confidence interval connects—and where it does not

For matching two-sided procedures using the same estimate, standard error and
assumptions:

> 95% confidence interval excludes the null exactly when p < 0.05.

The lower panels of Figure D.4 use the same information. An estimate of 1.10
is 2.20 standard errors from zero. Its normal-reference 95% interval is 0.12 to
2.08, so it just excludes zero and the two-sided p-value is below 0.05.

The interval is more informative because it keeps the effect scale visible.
It says effects near 0.12 and effects near 2.08 are both compatible with this
procedure. Whether those are trivial, useful or harmful is a scientific
question the word “significant” cannot answer.

The equivalence can fail when the test and interval use different methods,
different sidedness, different adjustments or different models. It also does
not turn an interval into a probability distribution over the parameter. A
95% confidence interval is a result of a procedure that covers the fixed truth
95% of the time under repeated sampling; it is not the middle 95% of patients
and not a 95% prediction interval for a new patient.

### Read the visual indicators literally

- **Shaded area under a curve:** probability under the named model.
- **Solid vertical line:** an observed value, estimate or test statistic; read
  its axis before interpreting it.
- **Dashed vertical line:** commonly a null, reference or decision cutoff; the
  caption must say which.
- **Horizontal point and whisker:** estimate and interval on the labelled effect
  scale; longer means less precision.
- **Curve width:** spread of that distribution, which may be SD among values or
  SE among repeated estimates. The axis and caption decide which.
- **Tail shading on both sides:** a two-sided extremeness question. One shaded
  side should correspond to a genuinely one-sided question.

A figure that shades a region but omits the axis, reference model, cutoff rule
or sidedness has hidden the information needed to interpret the colour.

## What a plot can suggest—but not prove

| Visual clue | Processes worth checking | Other explanations |
|---|---|---|
| Values only at 0 and 1 | Bernoulli/binary outcome | Boolean coding of a richer variable |
| Integers with fixed denominator | Binomial-type count | Denominator or probability differs by row |
| Count variance far above mean | Negative-binomial-type heterogeneity | Clusters, omitted exposure, mixture, data errors |
| Many zeros | Low event rate | Structural-zero process, detection limit, missing coded as zero |
| Long right tail, positive values | Log-normal, gamma or Weibull process | Mixed groups, truncation or rare errors |
| Symmetric centre with many extremes | t-like/heavy-tailed model | Outliers, mixture or changing spread |
| Two humps | Mixture of groups | Small-sample noise or histogram settings |
| Pile-up at a boundary | Censoring, ceiling/floor, beta-like outcome | Rounding or instrument limit |
| Flat ECDF region | Gap in observed values | Small sample |
| Q-Q tails bending away | Tail mismatch or skew | Dependence, mixture or isolated errors |

Use these as questions to investigate, not as an automatic classifier.

## Three particularly important comparisons

<figure class="bl-figure">

{{#include ../../figures/out/distribution-mismatches.svg}}

<figcaption><span class="bl-figure-number">Figure D.5.</span> Common model
mismatches: Poisson is too narrow for heterogeneous counts; normal hides a
positive multiplicative tail; one smooth distribution hides two populations.
The lower row shows the diagnostic clue rather than merely naming a replacement.</figcaption>
</figure>

### Poisson versus negative binomial

The Poisson ties variance to the mean. If rates differ between units, the
observed distribution widens. A negative binomial represents that extra
variation, but the first response should still be to look for known exposure,
group and batch differences.

### Normal versus log-normal or gamma

Positive concentrations and waiting times often vary multiplicatively or have
a hard zero boundary. A normal curve can fit the centre while assigning
impossible negative values and missing the upper tail. Choose between positive
families from mechanism and diagnostics, not whichever curve wins a tiny
histogram contest.

### One population versus a mixture

A mixture can put the mean in a valley where few observations occur. No single
centre describes both populations. Search for the variable that separates the
groups before reporting an elaborate one-distribution fit.

## Zero-inflated and hurdle models

<div class="plainly">

**After chapter 12.** These are names you will meet in later work on count
data, not methods taught in this book. Skip this section on a first read.

</div>

Both combine processes, but they ask different questions:

- A **hurdle model** first models whether the value is zero, then models positive
  values among those crossing the hurdle.
- A **zero-inflated model** allows zeros from both a structural-zero process and
  the ordinary count distribution.

Do not select either merely because a histogram has many zeros. A low rate,
unmodelled exposure, overdispersion or missing values coded as zero can produce
the same picture.

## Truncation and censoring

<div class="plainly">

**After chapter 12.** Censoring matters for time-to-event data, which the
[advanced routes](advanced/index.md) cover. Skip this section on a first read.

</div>

- **Truncation:** some values cannot enter the dataset at all, such as a registry
  containing only tumours above a detection threshold.
- **Censoring:** the unit is observed but its exact value is known only to lie
  beyond a limit, such as a patient still alive at the study end.

Deleting censored cases or treating their censoring time as the event time
changes the scientific outcome. Survival methods preserve that partial
information.

## Useful BioLang views

Everything down to the two `central_` lines is usable now. The lines from
`observed_z` onwards
reproduce a p-value and a confidence interval, and belong with the section
on regions marked **After chapter 12**.

```bio,norun
histogram(values, {bins: 20, title: "Observed distribution"})
density_plot(values, {bandwidth: 1.0, title: "Smoothed shape"})
ecdf_plot(values, {title: "Proportion at or below each value"})
normal_qq_plot(values)

# For counts, begin with the free mean-variance check.
println({mean: mean(counts), variance: variance(counts)})

# Read standard-normal regions and reproduce Figure D.4's calculation.
let central_68 = pnorm(1.0) - pnorm(-1.0)
let central_95 = pnorm(1.96) - pnorm(-1.96)
let observed_z = 2.2
let two_sided_p = 2.0 * pnorm(-abs(observed_z))

# The matching normal-reference interval uses the effect scale.
let estimate = 1.1
let standard_error = 0.5
let confidence_95 = [
    estimate - 1.96 * standard_error,
    estimate + 1.96 * standard_error
]
println({
    central_68: central_68,
    central_95: central_95,
    two_sided_p: two_sided_p,
    confidence_95: confidence_95
})
```

## The shortest distribution checklist

1. What values are possible?
2. Is the outcome discrete, continuous, bounded or censored?
3. What physical or sampling process created it?
4. Which parameter represents the scientific effect?
5. Does exposure or opportunity differ?
6. Are observations independent or clustered?
7. What do histogram, ECDF and residual diagnostics contradict?
8. Would another plausible model change the conclusion?

Next: [samples, and how much they wobble](ch10-sampling.md). Before fitting any
of these models to your own data, use the guide to
[spotting data problems](data-quality-visual-guide.md).
