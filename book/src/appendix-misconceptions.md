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
true; it cannot also report the probability that it is.

</div>

<div class="not-true">

**Not true.** "p > 0.05, so there is no effect" — or "so the groups are the
same", or "so we accept the null".

Failing to find evidence is not evidence of absence. A large p-value is
consistent with no effect, with a small effect, and with a real effect that
the study was too small to detect. The correct phrase is **fail to reject the
null**, and the useful follow-up is the confidence interval: it shows which
effect sizes remain plausible.

</div>

<div class="not-true">

**Not true.** "p = 0.049 and p = 0.051 mean opposite things."

They mean almost exactly the same thing. The 0.05 threshold is a convention,
not a property of nature, and nothing physical changes as a statistic crosses
it.

</div>

## About significance

<div class="not-true">

**Not true.** "The result is statistically significant, so it matters."

Statistical significance says an effect is detectable given your sample size.
It says nothing about whether the effect is large enough to care about. With
enough data, effects far too small to have any practical meaning become
significant. Report the effect size and its uncertainty; the significance
verdict on its own is the least informative part of the result.

</div>

<div class="not-true">

**Not true.** "The effect is large, so it is real."

A large estimate from a small or biased sample is exactly what noise and
selection produce. Size and reliability are different questions.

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
histogram of the outcome.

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
intervals.

</div>

## About tests

<div class="not-true">

**Not true.** "Rank tests compare medians."

The Mann-Whitney and Wilcoxon tests ask whether values from one group tend to
be larger than values from the other. That becomes a statement about medians
only under extra assumptions about the shapes of the two distributions. Without
them, a rank test can be significant when the medians are identical.

</div>

<div class="not-true">

**Not true.** "The data failed a normality test, so I must switch to a
non-parametric test."

Normality tests detect small departures in large samples and miss large ones in
small samples — which is close to the opposite of what would be useful. Choose
the method from the design and the question, look at the residuals, and prefer
robust alternatives on their merits.

</div>

## About relationships

<div class="not-true">

**Not true.** "Correlation does not imply causation, but a strong correlation
does."

Strength is irrelevant to the question. A correlation of 0.99 between two
things driven by a common cause is still not evidence that one causes the
other. What licenses a causal claim is the design — randomisation, or explicit
assumptions about confounding — not the size of the coefficient.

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
and agree on nothing. Agreement is a different question with different methods.

</div>

## About groups and subgroups

<div class="not-true">

**Not true.** "The effect held in every subgroup, so it is robust." — and its
mirror image, "it only held in one subgroup, but that subgroup is the
interesting one."

Splitting data into subgroups multiplies the number of comparisons and shrinks
each sample. Some subgroup will look impressive. If the subgroups were not
specified in advance, the result is a hypothesis, not a finding.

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
show both answers.

</div>

<div class="not-true">

**Not true.** "Missing values are a nuisance; drop those rows."

Dropping incomplete rows is unbiased only when the missingness is unrelated to
what you are studying — which is the one case you usually cannot verify. If
sicker patients missed appointments, complete-case analysis silently studies
the healthier ones.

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
