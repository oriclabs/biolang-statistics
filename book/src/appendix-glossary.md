# Glossary

Terms are in alphabetical order, and each entry can be read without the others.

**Absolute risk reduction (ARR)** — control risk minus treatment risk for a
declared outcome and time horizon. Its reciprocal gives the number needed to
treat when the comparison supports an intervention interpretation.

**Accuracy** — how close a measurement or estimate is to the truth. For a
diagnostic test or classifier it also means the proportion of all cases
classified correctly, a number that misleads when one class is rare: calling
everyone healthy is 99% accurate for a condition 1% of people have.

**AIC** — the Akaike information criterion, a score for comparing models fitted
to the same data: twice the number of estimated parameters minus twice the
maximised log-likelihood. Lower is better. Its value means nothing alone; only
differences between models matter. See [model diagnostics and
comparison](advanced/model-diagnostics-and-comparison.md).

**ANCOVA** — analysis of covariance: regression that compares groups while
also including one or more numeric predictors, such as baseline value or age.
Adjustment is useful only when those predictors and the model were chosen for a
scientific reason; it does not automatically remove bias.

**ANOVA** — analysis of variance: a single test of whether any of several group
means differ. It never says which ones. See [chapter 13](ch13-comparing-groups.md).

**Anscombe's quartet** — four constructed datasets sharing a mean, variance,
correlation and fitted line while looking nothing alike. The standard argument
that summaries cannot replace plotting. See
[chapter 15](ch15-correlation-and-regression.md).

**Attributable risk** — excess risk associated with an exposure under the
required causal assumptions. Population-attributable impact also depends on
how common exposure is.

**AUC** — the area under a ROC curve. It is the probability that a randomly
chosen person with the condition gets a higher test score than a randomly chosen
person without it: 1 is perfect ranking and 0.5 is no better than chance. It
does not choose a threshold.

**Base rate** — how common something is before any evidence arrives. It
dominates the reversed conditional, which is why a 99% accurate test for a rare
condition is mostly wrong when it fires. See [chapter 8](ch08-probability.md).

**Bayes' theorem** — the rule converting P(A given B) into P(B given A). Not a
new fact about the world; bookkeeping that lets you turn the conditional you can
measure into the one you want.

**Bias** — systematic error: a tendency to miss the true value in the same
direction every time. A larger sample makes an estimate more precise but does
not remove bias.

**BIC** — the Bayesian information criterion, a score for comparing models
fitted to the same data. It works like AIC but charges more for each extra
parameter as the sample grows. Lower is better, and only differences between
models matter.

**Bimodal** — having two humps. A bimodal distribution usually means two
different things have been mixed together, and its mean can be a value that
almost never occurs. See [chapter 3](ch03-looking-at-data.md).

**Bin** — one of the intervals a numeric scale is divided into for a histogram.
The bar for a bin shows how many values fall inside it.

**Binary** — describing a variable with exactly two possible values, such as
yes/no or alive/dead.

**Binomial distribution** — the distribution of the number of successes in a
fixed number of independent trials that all have the same probability of
success, such as the number of heads in ten coin tosses. See [chapter
9](ch09-distributions.md).

**Bland-Altman plot** — paired method differences plotted against paired means,
used to expose bias and limits of agreement that correlation can hide.

**Bonferroni correction** — an adjustment for multiple testing that multiplies
each p-value by the number of tests, or equivalently divides the significance
threshold by it. It keeps the chance of even one false positive at or below the
stated level, at the cost of missing more real effects.

**Bootstrap** — estimating uncertainty by resampling your own data with
replacement, instead of relying on a formula. Quantifies sampling uncertainty
only; it cannot repair a biased sample.

**Box plot** — a drawing of the five-number summary: a box from the first to the
third quartile with a line at the median, and whiskers reaching towards the
extremes. Points beyond Tukey's fences are usually drawn one by one. It hides
the sample size and any second hump. See [chapter
6](ch06-shape-and-outliers.md).

**Calibration** — agreement between a measurement or predicted probability and
its real reference. A probability model is calibrated when events predicted at
20% occur about 20% of the time.

**Censoring** — knowing that an outcome lies beyond or within a limit without
knowing its exact value. In survival data, a person who was still event-free at
last contact is censored: their event time is known only to be later than that.
The person remains in the analysis with partial information.

**Central limit theorem** — the result that the distribution of a sample mean
becomes bell-shaped as the sample grows, whatever shape the underlying data has.
It is not a rule that switches on at any particular sample size. See
[chapter 10](ch10-sampling.md).

**Chi-square test** — a test of whether the counts in a table differ from the
counts expected under a stated hypothesis, most often the hypothesis that two
categorical variables are unrelated. See [chapter
14](ch14-counts-and-tables.md).

**Cluster sample** — sampling natural groups such as schools or clinics and
then observing units within them. It can reduce collection cost, but people in
the same cluster are not independent and the analysis must preserve that fact.

**Cochran's Q** — a name shared by two different tests. In meta-analysis,
Cochran's Q tests whether the study estimates differ from one another by more
than chance would produce (heterogeneity); I-squared is calculated from it. For
paired data, Cochran's Q test compares a yes/no outcome across three or more
conditions measured on the same subjects, extending McNemar's test beyond two
conditions.

**Coefficient of variation** — the standard deviation divided by the mean, so
that variability can be compared across quantities on different scales. Needs a
true zero; meaningless for temperatures in Celsius. See
[chapter 5](ch05-spread.md).

**Cohen's d / Hedges' g** — a difference in means expressed in pooled
standard-deviation units. Hedges' g corrects small-sample bias. Both need the
original-unit effect and context beside them.

**Collider** — a variable that is caused by two other variables. Selecting
people on a collider, or adjusting for it, can create an association between its
two causes that does not exist in the whole population. See [study designs and
causal questions](advanced/designs-and-causality.md).

**Competing risk** — an event that prevents the event of interest from
occurring. Treating it as ordinary censoring answers a different hypothetical
question from estimating real-world cumulative incidence.

**Complement rule** — the probability that something does not happen is one
minus the probability that it does: P(not A) = 1 − P(A). It is the easy route to
"at least one" questions. See [chapter 8](ch08-probability.md).

**Conditional probability** — P(A given B): restrict to the cases where B
happened, and ask what fraction had A. Swapping the condition changes the
denominator and therefore the answer.

**Confidence interval** — a range built by a procedure that captures the true
value a stated percentage of the time across repeated samples. The percentage
describes the procedure, not the interval in your hand. See
[chapter 11](ch11-confidence-intervals.md).

**Confounder / confounding** — a confounder is a variable that influences both
the supposed cause and the outcome, so that some or all of the association
between them is produced by it. Confounding is the distortion that results.
Ice-cream sales and drownings rise together because hot weather drives both. See
[chapter 15](ch15-correlation-and-regression.md).

**Contingency table** — a table of counts cross-classified by two or more
categorical variables. See [chapter 14](ch14-counts-and-tables.md).

**Continuous** — describing a numeric variable that can take any value in a
range, limited only by the precision of the instrument, such as height or blood
pressure.

**Cook's distance** — a screen for observations whose predictor position and
residual combine to change a fitted regression materially.

**Correlation** — a unit-free description of how two variables move together.
It treats the variables symmetrically: swapping x and y does not change it.
Correlation alone does not estimate an adjusted effect, prove causation or show
agreement.

**Cox proportional-hazards model** — a survival regression model whose
exponentiated coefficients are hazard ratios, conditional on a proportional-
hazards relationship unless extended.

**Conjugate prior** — a prior that combines with the data to give a posterior
of the same family, so the answer can be written down without simulation: a
beta prior for a proportion, a gamma prior for a rate. In BioLang,
`bayes_proportion` and `bayes_rate` in the `statistics` package.

**Credible interval** — the Bayesian counterpart of a confidence interval: a
range that, given the model and the prior, contains the unknown quantity with a
stated probability such as 95%. Unlike a confidence interval it is a direct
probability statement about the quantity, and it changes if the prior changes.
See [likelihood and Bayesian reasoning](advanced/computational-statistics.md).

**Cross-validation** — estimating how well a model predicts new data by
splitting the data into parts, fitting the model on all parts but one, measuring
its error on the part left out, and repeating so that each part is left out
once. Every step that learns from the data must be redone inside each fit.

**Cumulative distribution function (CDF)** — the probability of a value at or
below each cutoff. It can only stay flat or rise from zero to one.

**Cumulative incidence (risk)** — the proportion of an initially event-free
population developing an event during a stated follow-up period.

**Degrees of freedom** — the number of independent pieces of information left
for estimating variability after other quantities have been estimated from the
same data. A sample of n values has n − 1 degrees of freedom for its standard
deviation, because the mean was estimated first. The t and chi-square
distributions change shape with it.

**Density** — for a continuous variable, how thickly the values are packed
around each point. The area under a density curve over a range is the proportion
of values in that range; the height at a single point is not a probability. A
density plot is a smoothed histogram.

**Descriptive statistics** — methods that organise and summarise the data that
were observed: tables, plots, centres and spreads. They answer “what is in this
dataset?” without automatically generalising beyond it.

**Difference-in-differences** — a causal design comparing changes across
groups, relying on a defensible parallel-trends counterfactual.

**Direct/indirect standardisation** — applying stratum-specific rates to a
common population, or standard rates to the study population, so populations
with different risk composition can be compared.

**Discrete** — describing a numeric variable that can take only separate values,
usually whole-number counts such as the number of children in a family.

**Distribution** — the full account of which values occur and how often, as
opposed to any single summary of it.

**ECDF** — the empirical cumulative distribution function: for each value, the
proportion of observations at or below it. Drawn as a rising staircase, it shows
every observation and needs no bins. See [chapter 3](ch03-looking-at-data.md).

**Effect modifier** — a variable across whose values the size of an effect
genuinely differs, such as a drug that works better in younger patients. It is
analysed with an interaction and reported as separate effects.

**Effect size** — a number saying how large a difference or relationship is, as
opposed to how sure we are that it exists. A difference in means in the original
units, Cohen's d, a risk difference and a correlation are all effect sizes. See
[effect size](advanced/effect-sizes-and-clinical-meaning.md).

**Equivalence test** — asks whether the compatible effect range lies inside a
prespecified interval of differences considered practically negligible.

**Estimand** — the exact quantity a study sets out to estimate: which effect, in
which population, at what time, summarised how. "The difference in mean blood
pressure at eight weeks among all randomised patients" is an estimand; "the
treatment effect" is not.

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

**False discovery rate (FDR)** — the expected false share among discoveries
under a multiple-testing procedure's assumptions. It is not the probability
that each named discovery is false.

**Family-wise error rate (FWER)** — the probability of at least one false
positive across a declared family of tests under the procedure's assumptions.

**Fisher's exact test** — the significance of a 2x2 table computed directly from
the hypergeometric distribution, with no large-sample approximation. The right
choice for sparse tables.

**Five-number summary** — the minimum, first quartile, median, third quartile
and maximum of a set of values. A box plot draws it.

**Forest plot** — the standard picture of a meta-analysis: one row per study,
with a square at the study's estimate and a horizontal line for its confidence
interval, and the pooled estimate at the bottom. See [meta-analysis and evidence
synthesis](advanced/evidence-synthesis.md).

**Generalised estimating equations (GEE)** — a population-average regression
approach with uncertainty accounting for repeated or clustered observations.

**Generalised linear model (GLM)** — a regression framework combining a linear
predictor, an outcome distribution and a link function. See
[regression and GLMs](advanced/regression-and-glms.md).

**Geometric mean** — the *n*th root of the product of the values, equivalently
the mean computed on a log scale. It can be useful for positive multiplicative
quantities such as growth factors and fold-changes when that interpretation
matches the question. See [chapter 4](ch04-centre.md).

**Harmonic mean** — the reciprocal of the mean of the reciprocals. The right
average for some rate problems with a fixed numerator, such as equal-distance
travel; it is not a general-purpose average for every rate.

**Hazard** — the instantaneous event rate among units still event-free. A
hazard ratio is not a risk ratio or a ratio of survival times.

**Hazard ratio** — the ratio of two groups' hazards, where a hazard is the event
rate among those still event-free. A hazard ratio of 2 means that, at any
moment, people in one group who have not yet had the event are having it at
twice the rate of those in the other. It is not a ratio of risks, and it does
not mean half the survival time. See [survival analysis in
practice](advanced/survival-analysis-in-practice.md).

**Heterogeneity** — in a meta-analysis, variation among the study estimates
beyond what chance alone would produce. It is tested with Cochran's Q and
described with I-squared and tau-squared.

**Heteroscedasticity** — residual spread that changes with the fitted value,
showing as a fan in a residual plot. The line can be fine while its uncertainty
is understated.

**Histogram** — a plot that divides a numeric scale into intervals called bins
and draws a bar for the number of values in each. It shows the shape of a
distribution, and that shape can change with the bin width. See [chapter
3](ch03-looking-at-data.md).

**Incidence rate / person-time** — new events divided by accumulated observed
time at risk. It describes event pace rather than individual probability.

**Independence** — knowing one event tells you nothing about the other. A strong,
precise condition, and the one most often assumed falsely.

**Inferential statistics** — methods that use a sample to estimate, compare or
predict beyond the observations in hand. Confidence intervals and tests
describe sampling uncertainty, but valid generalisation still depends on how
the sample and study were designed.

**Influence** — leverage combined with a large residual: a point that both sits
far out in x and pulls the line towards itself. A high-leverage point on the
trend is harmless.

**Interaction** — a situation in which the effect of one variable on the outcome
depends on the value of another. In a regression it appears as a product term,
and it means no single number describes the effect of either variable.

**Interquartile range (IQR)** — the width of the middle half of the data: the
75th percentile minus the 25th. Unaffected by extreme values.

**Intraclass correlation coefficient (ICC)** — the share of variation
attributed to differences between units under a named reliability design.
Several ICC definitions exist; consistency and absolute agreement are not the
same target.

**I-squared** — in a meta-analysis, the percentage of the variation among the
study estimates that is attributed to real differences between studies as
opposed to chance. It is a proportion, so it does not say how large those
differences are in the units of the effect.

**Jackknife** — recalculating a statistic after leaving out each independent
unit in turn. It reveals sensitivity and supports some bias and standard-error
calculations.

**Kaplan-Meier estimator** — a stepwise survival estimate that retains censored
people in each risk set until their final observed follow-up.

**Kappa** — categorical agreement beyond that expected from the raters' margin
frequencies. It depends on category prevalence, so the full agreement table
must remain visible.

**Kurtosis** — how much of a distribution's spread comes from rare, far-out
values. Reported as excess kurtosis, where a normal distribution scores 0 and
heavier tails score above it. In BioLang, `kurtosis`.

**Leverage** — how unusual an observation's predictor value is. High-leverage
points can determine a slope on their own.

**Likelihood** — relative compatibility of parameter values with observed data
under a stated model. It is not the posterior probability of those parameter
values.

**Likelihood ratio for a diagnostic test** — how much a test result multiplies
pre-test odds. LR+ uses sensitivity divided by one minus specificity; LR- uses
one minus sensitivity divided by specificity.

**Likelihood-ratio, Wald and score tests** — model-based tests that compare
full versus reduced likelihood, an estimate with its standard error, or the
likelihood slope at the null, respectively. They can disagree in sparse,
boundary or strongly nonlinear cases.

**Limits of agreement** — the mean difference between two measurement methods
plus and minus 1.96 standard deviations of the differences. About 95% of
differences between the methods are expected to fall inside, if the differences
are roughly normal. Whether that range is acceptable is a practical judgement.
See [agreement and reliability](advanced/agreement-and-reliability.md).

**Linear discriminant analysis** — a classification rule that assigns a case
to the group whose mean it is closest to, measuring distance with the spread
shared by the groups. It gives a probability for each group. In BioLang,
`lda` and `lda_predict`.

**Link function** — the transformation connecting an outcome's expected value
to an unrestricted linear predictor, such as logit for probability or log for
a positive count rate.

**Logarithm** — the power to which a base must be raised to give a number: the
base-10 logarithm of 1,000 is 3 because 10 × 10 × 10 = 1,000. Logarithms turn
multiplication into addition, so equal ratios become equal distances. They are
defined only for positive numbers. See [chapter 7](ch07-transformations.md).

**Log-rank test** — a comparison of survival curves based on observed and
expected events across event times. It is not an effect-size estimate.

**MAD** — median absolute deviation: the median distance from the median. The
median's counterpart to the standard deviation. (R's `mad()` multiplies this by
1.4826 by default, and so does BioLang's `mad(x)`; this book uses the raw
definition, `mad(x, 1)`.)

**MANOVA** — multivariate analysis of variance: a joint group comparison for
several correlated numeric outcomes. A significant joint result still needs
careful follow-up to learn which outcome pattern matters.

**Maximum likelihood estimate** — the parameter value maximising the
likelihood. Its usefulness still depends on the model and diagnostics.

**MCAR, MAR and MNAR** — assumptions about missingness: unrelated to data;
explainable by observed data; or still related to unseen values after observed
information is considered. They cannot be diagnosed from missing percentage
alone. See [spotting data problems](data-quality-visual-guide.md).

**McNemar's test** — the counterpart of the chi-square test for a paired yes/no
outcome, used when each subject is classified twice, such as before and after
treatment or by two methods. It looks only at the pairs that disagree and asks
whether changes in one direction outnumber changes in the other.

**Mean** — the balance point of the values: their sum divided by how many there
are. Sensitive to every value, including wrong ones.

**Median** — the middle value when sorted. Unaffected by how extreme the
extremes are.

**Mediator** — a variable on the causal path between an exposure and an outcome:
the exposure changes the mediator, and the mediator changes the outcome.
Adjusting for a mediator removes the part of the effect that passes through it.

**Meta-analysis** — structured synthesis of compatible study effect estimates
and their uncertainty. The pooled number inherits every design, bias and
transport limitation of the included evidence.

**Mixed-effects model** — a model containing ordinary fixed effects and random
effects that represent variation among people, clinics or other clusters.

**Mode** — the most frequent value, or the highest peak of a distribution. It is
the only kind of centre that works for unordered categories. See [chapter
4](ch04-centre.md).

**Multiple imputation** — a way of handling missing values: fill each one in
several times with plausible values, analyse each completed dataset, and combine
the results so that the final uncertainty includes not knowing the missing
values. See [missing data](advanced/missingness-and-measurement.md).

**Multiple testing** — running many tests in one analysis. Each test has its own
chance of a false positive, so the chance of at least one grows with the number
of tests: with 20 independent tests at the 5% level and no real effects it is 1
− 0.95 × 0.95 × … (20 factors), about 64%. Corrections such as Bonferroni and
Benjamini-Hochberg adjust for this.

**Multistage sample** — selection through several levels, such as states,
clinics and then patients. Weights and dependence arise from every stage.

**Nominal** — describing categorical data whose categories have no order, such
as blood group or species.

**Non-inferiority test** — asks whether one prespecified unacceptable direction
can be ruled out. Failure to find ordinary significance is not non-inferiority.

**Non-parametric method** — a broad and sometimes misleading label for methods
that do not use a particular small set of distribution parameters in the same
way as a normal-theory model. Rank, permutation and other methods solve
different problems; “non-parametric” does not mean assumption-free.

**Normal distribution** — the symmetric, bell-shaped distribution fixed by two
numbers, its mean and its standard deviation. About 68% of values lie within one
standard deviation of the mean and about 95% within two. See [chapter
9](ch09-distributions.md).

**Null hypothesis** — the specific, boring model a test assumes while computing
a p-value: no effect, no difference, same population. A p-value is computed
*given* that this is true, which is why it cannot report the probability that it
is. See [chapter 12](ch12-tests-and-p-values.md).

**Number needed to treat (NNT) / harm (NNH)** — the number of similar people
who would need an intervention for one additional benefit or harm on average,
calculated from an absolute risk difference and always tied to a time horizon.

**Odds** — the probability that something happens divided by the probability
that it does not. A probability of 0.2 is odds of 0.2 / 0.8 = 0.25, or 1 to 4.
Odds and probability are close only when the probability is small.

**Odds ratio** — the ratio of the odds of an outcome between two groups. Always
further from 1 than the corresponding risk ratio, and routinely misreported as
though it were one.

**Offset** — a known exposure term included with a fixed coefficient, commonly
used to model event rates when observation time or area differs.

**Ordinal** — describing categorical data whose categories have an order but no
fixed distance between them, such as mild, moderate and severe.

**Outlier** — an observation far from the bulk of the data. The word describes
position, not error: an outlier may be a mistake, a rare but real value, or a
sign that the assumed shape is wrong. See [chapter
6](ch06-shape-and-outliers.md).

**Overdispersion** — count data more variable than a Poisson allows, i.e.
variance above the mean. The normal state of real counts; the negative binomial
is the usual repair. See [chapter 9](ch09-distributions.md).

**Overfitting** — learning accidental detail in training data that does not
persist in new cases. Every data-driven preprocessing, selection and tuning
step must be included inside validation.

**Parametric method** — a model described by a fixed set of parameters, such as
a mean and variance or regression coefficients. It can be efficient and easy to
interpret when its mean, spread and dependence assumptions are reasonable.

**Pearson's r** — how closely points lie to a straight line, from -1 to +1. It
measures straightness, not strength of relationship, and cannot distinguish a
curve or a single outlier from a linear trend.

**Percentile** — the value below which a stated percentage of the data fall. The
90th percentile is larger than about 90% of the values; the 50th percentile is
the median.

**Permutation test** — shuffling the group labels many times to see how often
the null assignment mechanism produces a difference as large as the observed
one. Its validity depends on exchangeability: under the null, the labels being
shuffled must genuinely be interchangeable. Pairing, clustering and restricted
randomisation require restricted shuffles.

**P-hacking** — trying several analyses, outcomes, subgroups or exclusions and
reporting the one that gives a small p-value. The reported p-value then no
longer means what a p-value is supposed to mean.

**Poisson distribution** — counts of events at a constant rate in a fixed window.
Its variance equals its mean, which is a testable and usually false claim.

**Population** — everything you would like to draw a conclusion about.

**Positive/negative predictive value (PPV/NPV)** — probability of disease
given a positive test, or no disease given a negative test. Both depend on
prevalence in the tested population.

**Posterior** — in Bayesian analysis, the distribution saying how plausible each
value of an unknown quantity is after the data have been taken into account. It
combines the prior with the likelihood.

**Power** — the probability that a study rejects the null hypothesis when an
effect of a stated size really exists. It equals 1 − β, where β is the Type II
error rate, and it rises with sample size and effect size. Low-powered studies
miss real effects and overstate the ones they find. See [planning sample
size](advanced/sample-size-planning.md).

**Precision** — how close repeated measurements or estimates are to one another.
A precise estimate has a small standard error and a narrow confidence interval;
it can still be biased.

**Prediction interval** — a range intended to contain a single future
observation with a stated probability. It is wider than a confidence interval
for the mean, because it includes the variation between individuals as well as
the uncertainty in the estimate.

**Prevalence** — the proportion currently having a condition at a stated time
or period. It reflects both incidence and duration.

**Principal component analysis (PCA)** — a scale-dependent rotation finding
directions of high predictor variation without using an outcome. Components
are summaries, not automatically biological causes.

**Prior** — in Bayesian analysis, the distribution saying how plausible each
value of an unknown quantity is before the current data are taken into account.
It should be stated and defended, and the analysis repeated with other
reasonable priors.

**Probability density function (PDF)** — a curve for continuous values whose
area over a range is probability. Curve height at one exact value is not itself
a probability.

**Probability mass function (PMF)** — probability assigned to each possible
discrete value. The masses add directly to one.

**Probability sample** — any sample in which every unit has a known, non-zero
chance of selection. A simple random sample is one kind.

**Propensity score** — estimated treatment probability from observed
covariates, used for matching, stratification or weighting. It cannot balance
unmeasured causes.

**Pseudoreplication** — treating repeated measurements on the same unit as
though they were independent units, such as counting ten cells from each of
three mice as thirty animals. It makes the uncertainty look much smaller than it
is. See [chapter 1](ch01-what-statistics-is-for.md).

**p-value** — the probability of a result at least as extreme as the one
observed, assuming the null hypothesis is true. Not the probability that the
null is true; not the probability the result was chance.

**Q-Q plot** — observed values plotted against the values a reference
distribution would have produced at the same positions. Straight means the
shapes match; it needs no bin width and shows the tails clearly. See
[chapter 6](ch06-shape-and-outliers.md).

**Quantile** — a cut point below which a stated fraction of the data fall; the
0.25 quantile is the 25th percentile. Percentiles and quartiles are quantiles
under other names. Software uses several slightly different rules to calculate
them from a small sample.

**Quartile** — one of the three cut points that divide sorted data into four
equal parts: the first quartile (25th percentile), the median, and the third
quartile (75th percentile).

**Quota sample** — non-random recruitment until declared category totals are
filled. It can match visible margins while selection inside each quota remains
unknown.

**Random effect** — a term in a mixed-effects model that lets each cluster, such
as each person or clinic, have its own level or slope. The cluster values are
treated as draws from a distribution, and the model estimates how widely they
spread.

**Random variable** — a number attached to each outcome of a random process.

**Random-effects meta-analysis** — a model allowing underlying study effects
to vary around a distribution. It does not explain the variation or guarantee
that the pooled effect applies to a new setting.

**Regression** — a directional model for how an outcome changes with one or
more predictors. It can estimate adjusted relationships and make predictions,
but those coefficients become causal effects only with a suitable design and
causal assumptions.

**Regression discontinuity** — a local comparison around an assignment
threshold, relying on continuity and absence of precise threshold manipulation.

**Relative risk** — the ratio of two probabilities. "Three times as likely"
means a relative risk of 3.

**Reliability** — consistency under repeated measurement. It does not guarantee
that the intended quantity is being measured.

**Residual** — observed minus predicted. Fitting is easy; everything that
decides whether to believe the fit is in the residuals.

**Restricted mean survival time** — the average time lived free of the event up
to a stated time limit, equal to the area under the survival curve up to that
limit. It can be compared between groups without assuming proportional hazards.

**Right-skewed** — piled up at the low end with a long tail to the right. The
mean sits above the median. The commonest shape in real data.

**Risk difference** — one probability minus the other. The measure with the most
direct practical meaning, and the one most often left out.

**Risk set** — in survival analysis, the people still under observation and
still event-free just before a given event time. It is the denominator at each
step of a Kaplan-Meier curve.

**Robust** — describing a statistic that a small number of arbitrary values
cannot move far. The median and IQR are robust; the mean and standard deviation
are not.

**ROC curve** — a plot of a test's sensitivity against its false-positive rate
(1 − specificity), with one point for every possible threshold. It shows the
trade-off between missing cases and raising false alarms. See [Workshop
14](workshops/w14-real-diagnostic.md).

**R-squared** — the share of variation in the outcome accounted for by the
model, measured on the data the model was fitted to. Not a measure of
predictive accuracy.

**Sample** — the part of the population you actually measured.

**Sampling distribution** — the distribution of a statistic across repeated
samples. Not the distribution of your data; the distribution of your *answer*.
See [chapter 10](ch10-sampling.md).

**Sampling frame** — the list or process from which units can actually be
selected. A random sample from an incomplete frame remains incomplete. See the
[visual sampling guide](sampling-visual-guide.md).

**Sensitivity** — of a diagnostic test, the proportion of people who have the
condition that the test correctly calls positive. It says nothing by itself
about how likely a positive result is to be right; that also depends on how
common the condition is.

**Sensitivity analysis** — re-running the analysis under other defensible
choices and reporting how much the conclusion moves. The choices might be
including or excluding a disputed observation, using a different model, or
making a different assumption about missing values. It is honest only when every
version that was tried is reported.

**Simple random sample (SRS)** — a fixed-size probability sample in which every
possible sample of that size has the same chance of selection. It requires a
usable list of the target population. Equal individual selection probabilities
alone do not describe every complex design.

**Simpson's paradox** — an association seen within subgroups weakening or
reversing when the subgroups are pooled. Real, and not rare: Berkeley's 1973 admissions favour
men overall and women in four of six departments.

**Skewness** — a single number for asymmetry; positive means a tail to the
right. A flag, not a verdict. BioLang reports the adjusted Fisher-Pearson
coefficient (G1).

**Snowball sample** — participants recruit connected participants. Useful for
hard-to-reach populations, but visibility follows the social network rather
than known population selection probabilities.

**Spearman's correlation** — Pearson's r computed on ranks. Measures whether a
relationship is consistently increasing without requiring it to be straight,
and is usually less sensitive than Pearson's r to extreme numeric magnitudes.
An unusual observation can still change its rank and affect the result.

**Specificity** — of a diagnostic test, the proportion of people who do not have
the condition that the test correctly calls negative. One minus specificity is
the false-positive rate.

**Standard deviation** — how far individual values sit from their mean, on
average.

**Standard error** — how far an *estimate* would sit from its average across
repeated samples. Roughly the standard deviation divided by √n. Confusing it
with the standard deviation misstates your precision by a factor of √n.

**Standardising** — subtracting the mean and dividing by the standard deviation,
giving z-scores. Makes variables on different scales comparable. Does not change
shape. See [chapter 7](ch07-transformations.md).

**Stratified sample** — separate sampling within declared subgroups, often used
to ensure that a small but important subgroup is represented. Analysis may need
weights when the sampling fractions differ.

**Summary statistic** — a single number standing in for a distribution. Every
one answers a specific question, and returns a plausible-looking number even
when that question is meaningless for the data.

**Support** — the values a probability model allows. A binomial has a fixed
integer range; a beta lies between zero and one; a normal allows every real
number. See the [distribution gallery](distribution-gallery.md).

**Systematic sample** — a probability sample using a random start followed by
every kth unit in an ordered frame. Efficient, but vulnerable when ordering has
a repeating pattern aligned with k.

**Tau-squared** — in a random-effects meta-analysis, the estimated variance of
the true effects across studies, on the same scale as the effect. Its square
root, tau, is the standard deviation of the true effects.

**Transformation** — applying a non-linear function to change shape: logs for
multiplicative quantities, square roots for counts. Changes what your answer
means, so back-transformed results need naming carefully.

**Trimmed mean** — the mean after discarding a declared percentage from each
end. Costs almost nothing on clean data and protects against bad values.

**Truncation** — values outside an entry rule never appear in the dataset. It
changes which population is observed, rather than merely hiding an exact value.

**t-test** — a test of whether a mean differs from a stated value, or whether
two means differ from each other, by comparing the difference with its standard
error. There are one-sample, paired and two-sample versions. See [chapter
13](ch13-comparing-groups.md).

**Tukey's fence** — the 1.5 x IQR rule for flagging extreme values. It measures
distance from the middle, not error, and flags the tail of any skewed
distribution automatically.

**Tukey's HSD** — Tukey's honestly significant difference: a method for
comparing every pair of group means after an ANOVA, with p-values and intervals
adjusted so that the chance of any false positive across all the pairs stays at
the stated level. See [chapter 13](ch13-comparing-groups.md).

**Type I error** — rejecting a null that is true; a false positive. Its rate is
α, the long-run false-alarm rate controlled by the decision rule under its
assumptions.

**Type II error** — failing to reject a null that is false; a false negative.
Its rate is β for a particular real effect and design; power is 1 − β.

**Validity** — whether a measurement or design represents the quantity or claim
it is intended to represent. High reliability can coexist with poor validity.

**Variance** — the average squared distance of the values from their mean, with
n − 1 as the divisor in a sample. The standard deviation is its square root and
is easier to read because it is in the original units. See [chapter
5](ch05-spread.md).

**Variance inflation factor (VIF)** — how much linear redundancy with other
predictors inflates a coefficient's variance. It is a diagnostic clue, not an
automatic variable-deletion threshold.

**Variance stabilising** — transforming so that groups with different means stop
having different spreads. The square root does this for counts.

**Welch's t-test** — a two-sample t-test that does not assume equal variances.
The better default. BioLang's `ttest` is the equal-variance version.

**Wilson interval** — a confidence interval for a proportion that behaves well
for small samples and for proportions near 0 or 1, where the simple "estimate
plus or minus 1.96 standard errors" interval can run below 0 or above 1. See
[chapter 11](ch11-confidence-intervals.md).

**Z-score** — how many standard deviations an observation sits from the mean.
Only means "unusual" if the shape was normal to begin with.
