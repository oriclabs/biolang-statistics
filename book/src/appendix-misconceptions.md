# Things people get wrong

Every one of these is a sentence that gets said confidently, in print, by people
who are otherwise being careful. They are collected here so you can find them
quickly; each is explained where it belongs in the book.

They are not trick questions. Most of them are wrong in a way that makes the
result sound *stronger* than it is, which is why they survive.

---

## About p-values

<div class="not-true">

**Not true.** "p = 0.03 means there is a 3% chance the result happened by
chance."

A p-value is computed *assuming the null hypothesis is true*. It is the
probability, under that assumption, of getting data at least as extreme as
yours. It is a statement about data given a hypothesis — not about a hypothesis
given data, and not about "chance" in general.

The chance that a result "happened by chance" is not something a p-value can
tell you, because that would require knowing how likely the null was to begin
with. See [Chapter 12](ch12-tests-and-p-values.md).

</div>

<div class="not-true">

**Not true.** "p = 0.03 means there is a 3% chance the null hypothesis is
true."

Same error, stated more directly. The p-value conditions on the null being
true; it cannot also report the probability that it is. See
[Chapter 12](ch12-tests-and-p-values.md).

</div>

<div class="not-true">

**Not true.** "p > 0.05, so there is no effect" — or "so the groups are the
same", or "so we accept the null".

Failing to find evidence is not evidence of absence. A large p-value is
consistent with no effect, with a small effect, and with a real effect that
the study was too small to detect. The correct phrase is **fail to reject the
null**, and the useful follow-up is the confidence interval: it shows which
effect sizes remain plausible. See [Chapter 12](ch12-tests-and-p-values.md) and
[Chapter 11](ch11-confidence-intervals.md).

</div>

<div class="not-true">

**Not true.** "p = 0.049 and p = 0.051 mean opposite things."

They mean almost exactly the same thing. The 0.05 threshold is a convention,
not a property of nature, and nothing physical changes as a statistic crosses
it. See [Chapter 12](ch12-tests-and-p-values.md).

</div>

## About significance

<div class="not-true">

**Not true.** "The result is statistically significant, so it matters."

Statistical significance says an effect is detectable given your sample size.
It says nothing about whether the effect is large enough to care about. With
enough data, effects far too small to have any practical meaning become
significant. Report the effect size and its uncertainty; the significance
verdict on its own is the least informative part of the result. See
[Chapter 12](ch12-tests-and-p-values.md) and
[effect size: how large is the difference?](advanced/effect-sizes-and-clinical-meaning.md).

</div>

<div class="not-true">

**Not true.** "The effect is large, so it is real."

A large estimate from a small or biased sample is exactly what noise and
selection produce. Size and reliability are different questions. Why small
studies overstate the effects they detect is explained in
[estimation, power and many questions](advanced/estimation-power-multiplicity.md).

</div>

## About sample size and normality

<div class="not-true">

**Not true.** "n ≥ 30, so the central limit theorem applies and I can proceed."

There is no threshold at which the CLT switches on. How large a sample needs to
be depends on how skewed the data is, how heavy its tails are, whether the
observations are independent, and which statistic you are computing. For badly
skewed data, 30 is nowhere near enough; for mildly non-normal data, far fewer
will do. See [Chapter 10](ch10-sampling.md).

</div>

<div class="not-true">

**Not true.** "My data is not normally distributed, so I cannot use a t-test or
regression."

These methods make assumptions about the *residuals* and the sampling
distribution of the estimate, not about the raw outcome. A predictor variable
is allowed to be any shape at all. Check the residuals and the design, not the
histogram of the outcome. See [Chapter 15](ch15-correlation-and-regression.md)
and [model diagnostics and comparison](advanced/model-diagnostics-and-comparison.md).

</div>

## About confidence intervals

<div class="not-true">

**Not true.** "There is a 95% probability the true value is in this interval."

In frequentist statistics the true value is fixed and the interval is what
varies from sample to sample. What is 95% is the *procedure*: intervals built
this way contain the true value in 95% of repeated samples, if the assumptions
hold. This particular interval either contains it or does not.

The probability statement you probably wanted is a Bayesian credible interval,
which is a different object requiring a prior. See
[Chapter 11](ch11-confidence-intervals.md).

</div>

<div class="not-true">

**Not true.** "Two confidence intervals overlap, so the groups do not differ
significantly."

Overlapping intervals can still correspond to a significant difference. The
interval you need is the one around the *difference*, not the two separate
intervals. [Chapter 11](ch11-confidence-intervals.md) works through a real case.

</div>

## About tests

<div class="not-true">

**Not true.** "Rank tests compare medians."

The Mann-Whitney and Wilcoxon tests ask whether values from one group tend to
be larger than values from the other. That becomes a statement about medians
only under extra assumptions about the shapes of the two distributions. Without
them, a rank test can be significant when the medians are identical. See
[Chapter 13](ch13-comparing-groups.md).

</div>

<div class="not-true">

**Not true.** "The data failed a normality test, so I must switch to a
non-parametric test."

Normality tests detect small departures in large samples and miss large ones in
small samples — which is close to the opposite of what would be useful. Choose
the method from the design and the question, look at the residuals, and prefer
robust alternatives on their merits. See
[Chapter 6](ch06-shape-and-outliers.md) and
[Chapter 13](ch13-comparing-groups.md).

</div>

## About relationships

<div class="not-true">

**Not true.** "Correlation does not imply causation, but a strong correlation
does."

Strength is irrelevant to the question. A correlation of 0.99 between two
things driven by a common cause is still not evidence that one causes the
other. What licenses a causal claim is the design — randomisation, or explicit
assumptions about confounding — not the size of the coefficient. See
[Chapter 15](ch15-correlation-and-regression.md) and
[study designs and causal questions](advanced/designs-and-causality.md).

</div>

<div class="not-true">

**Not true.** "r = 0.8 means the relationship is strong, whatever it looks
like."

Pearson's r measures *linear* association only. A perfect curved relationship
can have r near zero, and a single outlier can carry r from 0 to 0.8 on its
own. Plot it. See [Chapter 15](ch15-correlation-and-regression.md).

</div>

<div class="not-true">

**Not true.** "High correlation means the two measurements agree."

Two instruments where one reads exactly double the other correlate perfectly
and agree on nothing. Agreement is a different question with different methods. See
[agreement, reliability and measurement quality](advanced/agreement-and-reliability.md).

</div>

## About groups and subgroups

<div class="not-true">

**Not true.** "The effect held in every subgroup, so it is robust." — and its
mirror image, "it only held in one subgroup, but that subgroup is the
interesting one."

Splitting data into subgroups multiplies the number of comparisons and shrinks
each sample. Some subgroup will look impressive. If the subgroups were not
specified in advance, the result is a hypothesis, not a finding. The
arithmetic of many comparisons is in [Chapter 12](ch12-tests-and-p-values.md).

</div>

<div class="not-true">

**Not true.** "A trend in the whole dataset must appear in its parts."

It need not, and can reverse. Simpson's paradox is not a curiosity; the
Berkeley admissions data in [Chapter 14](ch14-counts-and-tables.md) is a real
case where four of the six departments admitted women at a higher rate than
men, while the university total favoured men.

</div>

## About the data itself

<div class="not-true">

**Not true.** "The outlier is an error, so remove it."

An unusual value can be a typo, an instrument fault, or the most informative
observation you have. Deciding which requires knowing where the data came from.
Removing points because they are inconvenient, and reporting only the result
that follows, is how analyses become fiction. Say what you removed and why, and
show both answers. See [Chapter 6](ch06-shape-and-outliers.md).

</div>

<div class="not-true">

**Not true.** "Missing values are a nuisance; drop those rows."

Dropping incomplete rows is unbiased only when the missingness is unrelated to
what you are studying — which is the one case you usually cannot verify. If
sicker patients missed appointments, complete-case analysis silently studies
the healthier ones. See
[missing data and measurement quality](advanced/missingness-and-measurement.md),
which simulates exactly this.

</div>

## Beyond the foundations

These five belong to the methods in
[Continue beyond the foundations](advanced/index.md).

<div class="not-true">

**Not true.** "An odds ratio of 3 means three times the risk."

Odds are the probability of an event divided by the probability of no event,
and tripling the odds does not triple the probability unless the event is rare.
Start from a risk of 40%: the odds are 0.4 / 0.6 = 0.67, three times that is
2.0, and odds of 2.0 are a risk of 2 / 3 = 67%. That is 1.67 times the risk,
not three. Start from a risk of 1% and the same odds ratio gives 2.9%, which is
close to three times. The more common the outcome, the more an odds ratio
overstates the risk ratio. See
[regression, interactions and generalised models](advanced/regression-and-glms.md#logistic-regression).

</div>

<div class="not-true">

**Not true.** "A hazard ratio of 0.5 means patients live twice as long."

A hazard ratio compares event *rates*, moment by moment, among the people who
have not yet had the event. It is not a ratio of survival times, and no simple
rule converts one into the other. In the lung-cancer data used in this book,
the hazard ratio for men against women is 1.70, while the ratio of median
survival times is 426 / 270 = 1.58. Report the survival times or survival
probabilities themselves beside the hazard ratio. See
[survival analysis in practice](advanced/survival-analysis-in-practice.md#cox-regression).

</div>

<div class="not-true">

**Not true.** "The test is 95% sensitive, so a positive result means a 95%
chance of disease."

Sensitivity is the chance of a positive result *given disease*. The question
asked is the reverse: the chance of disease given a positive result. That
depends on how common the disease is. Test 10,000 people of whom 1% have the
disease, with a test that is 95% sensitive and 95% specific. The 100 with the
disease give 95 positives. The 9,900 without it give 5%, or 495, false
positives. Of the 590 positives, 95 have the disease: 16%. See
[diagnostic tests and screening decisions](advanced/diagnostic-testing-and-screening.md).

</div>

<div class="not-true">

**Not true.** "The study was underpowered: its observed power was only 30%."

"Observed power" is power recalculated after the study, using the effect that
was observed as if it were the true effect. It is the p-value in another form:
a large p-value always gives a low observed power, so the calculation cannot
add anything to it. Whether a study was large enough is judged from the plan
(what effect would have mattered, and what sample was needed to detect it) and
from the width of the confidence interval. See
[estimation, power and many questions](advanced/estimation-power-multiplicity.md#low-power-exaggerates-the-effects-it-finds).

</div>

<div class="not-true">

**Not true.** "We chose the 20 most predictive genes, then cross-validation
showed 90% accuracy."

If the genes were chosen using all the samples, the samples later held out in
cross-validation had already helped to choose them. The model has seen its exam
paper. With thousands of candidate variables this can produce high
cross-validated accuracy from pure noise. Selection must be repeated inside
every fold, using only that fold's training samples. See
[multivariate structure and statistical learning](advanced/multivariate-and-learning.md#honest-validation).

</div>

---

## Where these came from

This list was assembled from a large collection of statistics teaching material
and then checked against standard references. It is deliberately a list of
*claims*, not of topics, because the mistakes are almost never arithmetic — they
are confident sentences.

If you only remember one thing from it: **a statistical result is a statement
about how much to trust a number, and every item above is a way of accidentally
claiming more certainty than the data supports.**
