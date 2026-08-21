# Glossary

<div class="plainly">

**ANOVA** — analysis of variance: a single test of whether any of several group
means differ. It never says which ones. See [chapter 13](ch13-comparing-groups.md).

**Anscombe's quartet** — four constructed datasets sharing a mean, variance,
correlation and fitted line while looking nothing alike. The standard argument
that summaries cannot replace plotting. See
[chapter 15](ch15-correlation-and-regression.md).

**Base rate** — how common something is before any evidence arrives. It
dominates the reversed conditional, which is why a 99% accurate test for a rare
condition is mostly wrong when it fires. See [chapter 8](ch08-probability.md).

**Bayes' theorem** — the rule converting P(A given B) into P(B given A). Not a
new fact about the world; bookkeeping that lets you turn the conditional you can
measure into the one you want.

**Being written alongside the chapters.** Terms are added here as the chapter
that introduces them is written, so that every entry is one the book actually
uses and defines. The entries below cover the chapters that are finished.

</div>

**Bimodal** — having two humps. A bimodal distribution usually means two
different things have been mixed together, and its mean can be a value that
almost never occurs. See [chapter 3](ch03-looking-at-data.md).

**Bootstrap** — estimating uncertainty by resampling your own data with
replacement, instead of relying on a formula. Quantifies sampling uncertainty
only; it cannot repair a biased sample.

**Central limit theorem** — the result that the distribution of a sample mean
becomes bell-shaped as the sample grows, whatever shape the underlying data has.
It is not a rule that switches on at any particular sample size. See
[chapter 10](ch10-sampling.md).

**Coefficient of variation** — the standard deviation divided by the mean, so
that variability can be compared across quantities on different scales. Needs a
true zero; meaningless for temperatures in Celsius. See
[chapter 5](ch05-spread.md).

**Conditional probability** — P(A given B): restrict to the cases where B
happened, and ask what fraction had A. Swapping the condition changes the
denominator and therefore the answer.

**Confidence interval** — a range built by a procedure that captures the true
value a stated percentage of the time across repeated samples. The percentage
describes the procedure, not the interval in your hand. See
[chapter 11](ch11-confidence-intervals.md).

**Contingency table** — a table of counts cross-classified by two or more
categorical variables. See [chapter 14](ch14-counts-and-tables.md).

**Credible interval** — the Bayesian counterpart, which *does* say there is a
95% probability the parameter lies inside. Requires a prior.

**Distribution** — the full account of which values occur and how often, as
opposed to any single summary of it.

**Eta squared (η²)** — the share of total variation explained by group
membership. An effect size for ANOVA.

**Expected counts** — what a contingency table would hold if the variables were
unrelated, computed from the margins. Chi-square needs every one of them to be
about 5 or more; observed zeros are fine, expected near-zeros are not.

**Expected value** — the long-run average of a random variable. Need not be a
value the variable can take.

**Experimental unit** — the thing that was independently sampled or assigned.
Measuring one subject six times gives six measurements but one unit, and
treating them as six is one of the most common ways to overstate a result.

**Fisher's exact test** — the significance of a 2x2 table computed directly from
the hypergeometric distribution, with no large-sample approximation. The right
choice for sparse tables.

**Geometric mean** — the *n*th root of the product of the values, equivalently
the mean computed on a log scale. The right average for ratios, growth rates
and fold-changes. See [chapter 4](ch04-centre.md).

**Harmonic mean** — the reciprocal of the mean of the reciprocals. The right
average for rates over a fixed distance.

**Heteroscedasticity** — residual spread that changes with the fitted value,
showing as a fan in a residual plot. The line can be fine while its uncertainty
is understated.

**Independence** — knowing one event tells you nothing about the other. A strong,
precise condition, and the one most often assumed falsely.

**Influence** — leverage combined with a large residual: a point that both sits
far out in x and pulls the line towards itself. A high-leverage point on the
trend is harmless.

**Interquartile range (IQR)** — the width of the middle half of the data: the
75th percentile minus the 25th. Unaffected by extreme values.

**Leverage** — how unusual an observation's predictor value is. High-leverage
points can determine a slope on their own.

**MAD** — median absolute deviation: the median distance from the median. The
median's counterpart to the standard deviation. (R's `mad()` multiplies this by
1.4826 by default; this book uses the raw definition.)

**McNemar's test** — the paired counterpart for categorical data, used when each
row is one subject measured twice. It looks only at the disagreements.

**Mean** — the balance point of the values: their sum divided by how many there
are. Sensitive to every value, including wrong ones.

**Median** — the middle value when sorted. Unaffected by how extreme the
extremes are.

**Null hypothesis** — the specific, boring model a test assumes while computing
a p-value: no effect, no difference, same population. A p-value is computed
*given* that this is true, which is why it cannot report the probability that it
is. See [chapter 12](ch12-tests-and-p-values.md).

**Odds ratio** — the ratio of the odds of an outcome between two groups. Always
further from 1 than the corresponding risk ratio, and routinely misreported as
though it were one.

**Overdispersion** — count data more variable than a Poisson allows, i.e.
variance above the mean. The normal state of real counts; the negative binomial
is the usual repair. See [chapter 9](ch09-distributions.md).

**p-value** — the probability of a result at least as extreme as the one
observed, assuming the null hypothesis is true. Not the probability that the
null is true; not the probability the result was chance.

**Pearson's r** — how closely points lie to a straight line, from -1 to +1. It
measures straightness, not strength of relationship, and cannot distinguish a
curve or a single outlier from a linear trend.

**Permutation test** — shuffling the group labels many times to see how often
chance produces a difference as large as the observed one. Assumes very little.

**Poisson distribution** — counts of events at a constant rate in a fixed window.
Its variance equals its mean, which is a testable and usually false claim.

**Population** — everything you would like to draw a conclusion about.

**Power** — the probability of detecting an effect that is genuinely there,
1 − β. Low-powered studies miss real effects, and overstate the ones they find.

**Q-Q plot** — observed values plotted against the values a reference
distribution would have produced at the same positions. Straight means the
shapes match; it needs no bin width and shows the tails clearly. See
[chapter 6](ch06-shape-and-outliers.md).

**R-squared** — the share of variation in the outcome accounted for by the
model, measured on the data the model was fitted to. Not a measure of
predictive accuracy.

**Random variable** — a number attached to each outcome of a random process.

**Relative risk** — the ratio of two probabilities. "Three times as likely"
means a relative risk of 3.

**Residual** — observed minus predicted. Fitting is easy; everything that
decides whether to believe the fit is in the residuals.

**Right-skewed** — piled up at the low end with a long tail to the right. The
mean sits above the median. The commonest shape in real data.

**Risk difference** — one probability minus the other. The measure with the most
direct practical meaning, and the one most often left out.

**Robust** — describing a statistic that a small number of arbitrary values
cannot move far. The median and IQR are robust; the mean and standard deviation
are not.

**Sample** — the part of it you actually measured.

**Sampling distribution** — the distribution of a statistic across repeated
samples. Not the distribution of your data; the distribution of your *answer*.
See [chapter 10](ch10-sampling.md).

**Sensitivity analysis** — reporting a result with and without a disputed
observation, instead of deciding whether to delete it. Impossible to do
dishonestly, which is the point.

**Simpson's paradox** — an association present in every subgroup reversing when
the subgroups are pooled. Real, and not rare: Berkeley's 1973 admissions favour
men overall and women in four of six departments.

**Skewness** — a single number for asymmetry; positive means a tail to the
right. A flag, not a verdict. BioLang reports the adjusted Fisher-Pearson
coefficient (G1).

**Spearman's correlation** — Pearson's r computed on ranks. Measures whether a
relationship is consistently increasing without requiring it to be straight,
and is unmoved by extreme values.

**Standard deviation** — how far individual values sit from their mean, on
average.

**Standard error** — how far an *estimate* would sit from its average across
repeated samples. Roughly the standard deviation divided by √n. Confusing it
with the standard deviation misstates your precision by a factor of √n.

**Standardising** — subtracting the mean and dividing by the standard deviation,
giving z-scores. Makes variables on different scales comparable. Does not change
shape. See [chapter 7](ch07-transformations.md).

**Summary statistic** — a single number standing in for a distribution. Every
one answers a specific question, and returns a plausible-looking number even
when that question is meaningless for the data.

**Transformation** — applying a non-linear function to change shape: logs for
multiplicative quantities, square roots for counts. Changes what your answer
means, so back-transformed results need naming carefully.

**Trimmed mean** — the mean after discarding a declared percentage from each
end. Costs almost nothing on clean data and protects against bad values.

**Tukey's fence** — the 1.5 x IQR rule for flagging extreme values. It measures
distance from the middle, not error, and flags the tail of any skewed
distribution automatically.

**Type I error** — rejecting a null that is true; a false positive. Its rate is
α, the threshold you chose.

**Type II error** — failing to reject a null that is false; a false negative.
Its rate is β.

**Variance stabilising** — transforming so that groups with different means stop
having different spreads. The square root does this for counts.

**Welch's t-test** — a two-sample t-test that does not assume equal variances.
The better default. BioLang's `ttest` is the equal-variance version.

**Z-score** — how many standard deviations an observation sits from the mean.
Only means "unusual" if the shape was normal to begin with.
