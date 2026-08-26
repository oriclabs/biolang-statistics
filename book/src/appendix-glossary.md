# Glossary

<div class="plainly">

**ANOVA** — analysis of variance: a single test of whether any of several group
means differ. It never says which ones. See [chapter 13](ch13-comparing-groups.md).

**ANCOVA** — analysis of covariance: regression that compares groups while
also including one or more numeric predictors, such as baseline value or age.
Adjustment is useful only when those predictors and the model were chosen for a
scientific reason; it does not automatically remove bias.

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

**Correlation** — a unit-free description of how two variables move together.
It treats the variables symmetrically: swapping x and y does not change it.
Correlation alone does not estimate an adjusted effect, prove causation or show
agreement.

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

**Descriptive statistics** — methods that organise and summarise the data that
were observed: tables, plots, centres and spreads. They answer “what is in this
dataset?” without automatically generalising beyond it.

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
the mean computed on a log scale. It can be useful for positive multiplicative
quantities such as growth factors and fold-changes when that interpretation
matches the question. See [chapter 4](ch04-centre.md).

**Harmonic mean** — the reciprocal of the mean of the reciprocals. The right
average for some rate problems with a fixed numerator, such as equal-distance
travel; it is not a general-purpose average for every rate.

**Heteroscedasticity** — residual spread that changes with the fitted value,
showing as a fan in a residual plot. The line can be fine while its uncertainty
is understated.

**Independence** — knowing one event tells you nothing about the other. A strong,
precise condition, and the one most often assumed falsely.

**Influence** — leverage combined with a large residual: a point that both sits
far out in x and pulls the line towards itself. A high-leverage point on the
trend is harmless.

**Inferential statistics** — methods that use a sample to estimate, compare or
predict beyond the observations in hand. Confidence intervals and tests
describe sampling uncertainty, but valid generalisation still depends on how
the sample and study were designed.

**Interquartile range (IQR)** — the width of the middle half of the data: the
75th percentile minus the 25th. Unaffected by extreme values.

**Leverage** — how unusual an observation's predictor value is. High-leverage
points can determine a slope on their own.

**MAD** — median absolute deviation: the median distance from the median. The
median's counterpart to the standard deviation. (R's `mad()` multiplies this by
1.4826 by default; this book uses the raw definition.)

**MANOVA** — multivariate analysis of variance: a joint group comparison for
several correlated numeric outcomes. A significant joint result still needs
careful follow-up to learn which outcome pattern matters.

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

**Non-parametric method** — a broad and sometimes misleading label for methods
that do not use a particular small set of distribution parameters in the same
way as a normal-theory model. Rank, permutation and other methods solve
different problems; “non-parametric” does not mean assumption-free.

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
the null assignment mechanism produces a difference as large as the observed
one. Its validity depends on exchangeability: under the null, the labels being
shuffled must genuinely be interchangeable. Pairing, clustering and restricted
randomisation require restricted shuffles.

**Parametric method** — a model described by a fixed set of parameters, such as
a mean and variance or regression coefficients. It can be efficient and easy to
interpret when its mean, spread and dependence assumptions are reasonable.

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

**Regression** — a directional model for how an outcome changes with one or
more predictors. It can estimate adjusted relationships and make predictions,
but those coefficients become causal effects only with a suitable design and
causal assumptions.

**Right-skewed** — piled up at the low end with a long tail to the right. The
mean sits above the median. The commonest shape in real data.

**Risk difference** — one probability minus the other. The measure with the most
direct practical meaning, and the one most often left out.

**Robust** — describing a statistic that a small number of arbitrary values
cannot move far. The median and IQR are robust; the mean and standard deviation
are not.

**Sample** — the part of it you actually measured.

**Simple random sample** — a sample selected so that each eligible unit has a
known, usually equal, chance of selection. It requires a usable list of the
target population.

**Stratified sample** — separate sampling within declared subgroups, often used
to ensure that a small but important subgroup is represented. Analysis may need
weights when the sampling fractions differ.

**Cluster sample** — sampling natural groups such as schools or clinics and
then observing units within them. It can reduce collection cost, but people in
the same cluster are not independent and the analysis must preserve that fact.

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
and is usually less sensitive than Pearson's r to extreme numeric magnitudes.
An unusual observation can still change its rank and affect the result.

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
α, the long-run false-alarm rate controlled by the decision rule under its
assumptions.

**Type II error** — failing to reject a null that is false; a false negative.
Its rate is β for a particular real effect and design; power is 1 − β.

**Variance stabilising** — transforming so that groups with different means stop
having different spreads. The square root does this for counts.

**Welch's t-test** — a two-sample t-test that does not assume equal variances.
The better default. BioLang's `ttest` is the equal-variance version.

**Z-score** — how many standard deviations an observation sits from the mean.
Only means "unusual" if the shape was normal to begin with.

**Sampling frame** — the list or process from which units can actually be
selected. A random sample from an incomplete frame remains incomplete. See the
[visual sampling guide](sampling-visual-guide.md).

**Simple random sample (SRS)** — a fixed-size probability sample in which every
possible sample of that size has the same chance of selection. Equal individual
selection probabilities alone do not describe every complex design.

**Systematic sample** — a probability sample using a random start followed by
every kth unit in an ordered frame. Efficient, but vulnerable when ordering has
a repeating pattern aligned with k.

**Multistage sample** — selection through several levels, such as states,
clinics and then patients. Weights and dependence arise from every stage.

**Quota sample** — non-random recruitment until declared category totals are
filled. It can match visible margins while selection inside each quota remains
unknown.

**Snowball sample** — participants recruit connected participants. Useful for
hard-to-reach populations, but visibility follows the social network rather
than known population selection probabilities.

**Support** — the values a probability model allows. A binomial has a fixed
integer range; a beta lies between zero and one; a normal allows every real
number. See the [distribution gallery](distribution-gallery.md).

**Probability mass function (PMF)** — probability assigned to each possible
discrete value. The masses add directly to one.

**Probability density function (PDF)** — a curve for continuous values whose
area over a range is probability. Curve height at one exact value is not itself
a probability.

**Cumulative distribution function (CDF)** — the probability of a value at or
below each cutoff. It can only stay flat or rise from zero to one.

**Censoring** — knowing that an outcome lies beyond or within a limit without
knowing its exact value. The unit remains observed with partial information.

**Truncation** — values outside an entry rule never appear in the dataset. It
changes which population is observed, rather than merely hiding an exact value.

**MCAR, MAR and MNAR** — assumptions about missingness: unrelated to data;
explainable by observed data; or still related to unseen values after observed
information is considered. They cannot be diagnosed from missing percentage
alone. See [spotting data problems](data-quality-visual-guide.md).

**Calibration** — agreement between a measurement or predicted probability and
its real reference. A probability model is calibrated when events predicted at
20% occur about 20% of the time.

**Reliability** — consistency under repeated measurement. It does not guarantee
that the intended quantity is being measured.

**Validity** — whether a measurement or design represents the quantity or claim
it is intended to represent. High reliability can coexist with poor validity.

**Likelihood** — relative compatibility of parameter values with observed data
under a stated model. It is not the posterior probability of those parameter
values.

**Maximum likelihood estimate** — the parameter value maximising the
likelihood. Its usefulness still depends on the model and diagnostics.

**Generalised linear model (GLM)** — a regression framework combining a linear
predictor, an outcome distribution and a link function. See
[regression and GLMs](advanced/regression-and-glms.md).

**Link function** — the transformation connecting an outcome's expected value
to an unrestricted linear predictor, such as logit for probability or log for
a positive count rate.

**Offset** — a known exposure term included with a fixed coefficient, commonly
used to model event rates when observation time or area differs.

**Mixed-effects model** — a model containing ordinary fixed effects and random
effects that represent variation among people, clinics or other clusters.

**Generalised estimating equations (GEE)** — a population-average regression
approach with uncertainty accounting for repeated or clustered observations.

**Family-wise error rate (FWER)** — the probability of at least one false
positive across a declared family of tests under the procedure's assumptions.

**False discovery rate (FDR)** — the expected false share among discoveries
under a multiple-testing procedure's assumptions. It is not the probability
that each named discovery is false.

**Equivalence test** — asks whether the compatible effect range lies inside a
prespecified interval of differences considered practically negligible.

**Non-inferiority test** — asks whether one prespecified unacceptable direction
can be ruled out. Failure to find ordinary significance is not non-inferiority.

**Principal component analysis (PCA)** — a scale-dependent rotation finding
directions of high predictor variation without using an outcome. Components
are summaries, not automatically biological causes.

**Overfitting** — learning accidental detail in training data that does not
persist in new cases. Every data-driven preprocessing, selection and tuning
step must be included inside validation.

**Absolute risk reduction (ARR)** - control risk minus treatment risk for a
declared outcome and time horizon. Its reciprocal gives the number needed to
treat when the comparison supports an intervention interpretation.

**Number needed to treat (NNT) / harm (NNH)** - the number of similar people
who would need an intervention for one additional benefit or harm on average,
calculated from an absolute risk difference and always tied to a time horizon.

**Cohen's d / Hedges' g** - a difference in means expressed in pooled
standard-deviation units. Hedges' g corrects small-sample bias. Both need the
original-unit effect and context beside them.

**Likelihood ratio for a diagnostic test** - how much a test result multiplies
pre-test odds. LR+ uses sensitivity divided by one minus specificity; LR- uses
one minus sensitivity divided by specificity.

**Positive/negative predictive value (PPV/NPV)** - probability of disease
given a positive test, or no disease given a negative test. Both depend on
prevalence in the tested population.

**Variance inflation factor (VIF)** - how much linear redundancy with other
predictors inflates a coefficient's variance. It is a diagnostic clue, not an
automatic variable-deletion threshold.

**Cook's distance** - a screen for observations whose predictor position and
residual combine to change a fitted regression materially.

**Likelihood-ratio, Wald and score tests** - model-based tests that compare
full versus reduced likelihood, an estimate with its standard error, or the
likelihood slope at the null, respectively. They can disagree in sparse,
boundary or strongly nonlinear cases.

**Jackknife** - recalculating a statistic after leaving out each independent
unit in turn. It reveals sensitivity and supports some bias and standard-error
calculations.

**Bland-Altman plot** - paired method differences plotted against paired means,
used to expose bias and limits of agreement that correlation can hide.

**Kappa** - categorical agreement beyond that expected from the raters' margin
frequencies. It depends on category prevalence, so the full agreement table
must remain visible.

**Intraclass correlation coefficient (ICC)** - the share of variation
attributed to differences between units under a named reliability design.
Several ICC definitions exist; consistency and absolute agreement are not the
same target.

**Kaplan-Meier estimator** - a stepwise survival estimate that retains censored
people in each risk set until their final observed follow-up.

**Log-rank test** - a comparison of survival curves based on observed and
expected events across event times. It is not an effect-size estimate.

**Cox proportional-hazards model** - a survival regression model whose
exponentiated coefficients are hazard ratios, conditional on a proportional-
hazards relationship unless extended.

**Hazard** - the instantaneous event rate among units still event-free. A
hazard ratio is not a risk ratio or a ratio of survival times.

**Competing risk** - an event that prevents the event of interest from
occurring. Treating it as ordinary censoring answers a different hypothetical
question from estimating real-world cumulative incidence.

**Meta-analysis** - structured synthesis of compatible study effect estimates
and their uncertainty. The pooled number inherits every design, bias and
transport limitation of the included evidence.

**Heterogeneity / I-squared / tau-squared** - variation among study effects;
I-squared describes excess variation as a percentage under the model, while
tau-squared is between-study variance on the effect scale.

**Random-effects meta-analysis** - a model allowing underlying study effects
to vary around a distribution. It does not explain the variation or guarantee
that the pooled effect applies to a new setting.

**Prevalence** - the proportion currently having a condition at a stated time
or period. It reflects both incidence and duration.

**Cumulative incidence (risk)** - the proportion of an initially event-free
population developing an event during a stated follow-up period.

**Incidence rate / person-time** - new events divided by accumulated observed
time at risk. It describes event pace rather than individual probability.

**Attributable risk** - excess risk associated with an exposure under the
required causal assumptions. Population-attributable impact also depends on
how common exposure is.

**Direct/indirect standardisation** - applying stratum-specific rates to a
common population, or standard rates to the study population, so populations
with different risk composition can be compared.

**Propensity score** - estimated treatment probability from observed
covariates, used for matching, stratification or weighting. It cannot balance
unmeasured causes.

**Difference-in-differences** - a causal design comparing changes across
groups, relying on a defensible parallel-trends counterfactual.

**Regression discontinuity** - a local comparison around an assignment
threshold, relying on continuity and absence of precise threshold manipulation.
