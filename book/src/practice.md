# Practice questions and answers

These are checks for understanding, not an exam. Try to answer in words before
looking at the answer. Most statistical mistakes are interpretation mistakes,
so only some questions require arithmetic. Where one does, the working is in
the answer.

## Chapters 1–3: questions, data and pictures

1. A spreadsheet has 600 rows from 20 patients measured 30 times. For a
   treatment comparison, is `n` necessarily 600?
2. A disease stage is stored as 1, 2, 3 and 4. Is its mean automatically useful?
3. Mean and median are both 70, but a histogram has two humps at 55 and 80.
   What is the typical value?

<details><summary>Answers</summary>

1. No. The independent experimental unit may be the patient, making the
   effective `n` closer to 20. The repeated measurements require an analysis
   that represents their dependence.
2. No. The numbers may be ordered labels rather than equal numerical steps.
3. There is no honest single typical value. Describe the two groups or find the
   variable that separates them.

</details>

## Chapters 4–7: centre, spread, shape and transformations

1. Income is strongly right-skewed. Which pair is the clearest description of a
   typical person: mean + SD or median + IQR?
2. Two groups have the same mean. One has SD 2 and the other SD 20. Are they
   practically similar?
3. A log transformation makes a plot easier to model. In what units are its
   coefficients and predictions?

<details><summary>Answers</summary>

1. Median + IQR. Mean + SD may still be relevant for totals or a justified
   additive model, but it should not be labelled “typical” without explanation.
2. No. Equal centres say nothing about their very different variation.
3. On the log scale until explicitly back-transformed. Back-transformation
   changes additive differences into ratios or multiplicative effects.

</details>

## Chapters 8–12: probability and uncertainty

1. Is *P(positive test | no disease)* the same as *P(disease | positive test)*?
2. What is the difference between SD and standard error?
3. A result has p = 0.20 and a very wide confidence interval. Has the study
   shown that there is no important effect?
4. Twenty unrelated null tests are run at 0.05. Why is one small p-value not
   surprising?
5. A study reports a mean of 12 with a 95% confidence interval from 8 to 16.
   True or false?
   - (a) 95% of the individual measurements lie between 8 and 16.
   - (b) If the study were repeated many times, about 95% of the intervals
     built this way would contain the true mean.
   - (c) There is a 95% probability that the true mean lies between 8 and 16.
   - (d) A different sample would have given a different interval.
6. Measurements have SD 12 and the sample has n = 36. What is the standard
   error of the mean? If the sample mean is 50, roughly what is the 95%
   interval?
7. A test is 95% accurate in both directions: it flags 95% of people who have
   a condition and clears 95% of people who do not. One person in a hundred has
   the condition. Among 10,000 people tested, how many test positive, and what
   share of those positives really have it?
8. Daily counts of an event have mean 4 and variance 4.3. Is a Poisson model
   plausible?
9. Group A has mean 4.66 (95% CI 4.09 to 5.23) and group B has mean 5.53
   (95% CI 5.21 to 5.84). The intervals overlap. Does that show the groups do
   not differ? What should be computed instead?

<details><summary>Answers</summary>

1. No. They reverse the conditioning; the disease base rate is needed for the
   second probability.
2. SD describes variation among observations. Standard error describes
   repeated-sample variation of an estimate.
3. No. The study may simply be too imprecise to distinguish no effect from an
   important effect.
4. Each test has a false-positive opportunity. Across twenty tests, the chance
   of at least one p-value below 0.05 is about 64% when their assumptions and
   independence approximation hold.
5. (a) False. The interval is about the mean, not about individual values;
   their spread is described by the SD. (b) True. That is what the 95% refers
   to. (c) False in the sense used in this book: the true mean is fixed, and
   this one interval either contains it or does not. (d) True. The intervals
   move from sample to sample; the truth does not.
6. SE = SD ÷ √n = 12 ÷ √36 = 12 ÷ 6 = 2. The interval is roughly the mean ± 2
   standard errors: 50 ± 4, so about 46 to 54.
7. 100 people have the condition (1% of 10,000) and the test flags 95 of them.
   9,900 do not, and it wrongly flags 5% of them: 495. That makes
   95 + 495 = 590 positives, of whom 95 are genuine: 95 ÷ 590 = 16%. Five in
   six positives are false alarms, from a test that is "95% accurate".
8. Yes, plausible. A Poisson's variance equals its mean, and 4.3 against 4 is
   close. That is a check passed, not a proof: the events still need to be
   independent and to arrive at a steady rate. Compare the count with mean 4
   and variance 31 in the stretch questions below.
9. No. Overlap between two separate intervals is not a test of the difference.
   Compute the interval for the difference itself. These are the plant weights
   from chapter 11: the difference is 0.865 with a 95% interval from 0.26 to
   1.47, which excludes zero.

</details>

## Chapters 13–15: comparisons, tables and relationships

1. The same patients are measured before and after treatment. Why is an
   independent two-sample test inappropriate?
2. A 2×2 table has several expected counts below five. Which method deserves
   consideration?
3. A correlation is 0.90. Name three things this does not establish.
4. What should a residual plot contain if a straight-line model is reasonable?
5. In one group 40% of people have an outcome; in another, 20%. Work out the
   risk difference, the relative risk and the odds ratio.
6. A treatment is compared with a control in two kinds of patient. Mild cases:
   9 of 10 treated patients recover, and 80 of 100 controls. Severe cases: 30
   of 100 treated patients recover, and 2 of 10 controls. Work out the recovery
   rate in each of the four cells, then the overall rate for treated and for
   control. What happened?
7. Two independent groups: one has 9 observations with SD 18, the other 26
   observations with SD 40. Student's t-test or Welch's? Why?

<details><summary>Answers</summary>

1. It discards the within-patient pairing and pretends dependent observations
   are independent.
2. Fisher's exact test, together with an effect size and interval.
3. Causation, agreement, and accurate prediction are three possible answers.
4. Residuals should look like structureless variation around zero, without a
   curve, funnel, isolated influential point or ordered pattern.
5. Risk difference: 0.40 − 0.20 = 0.20, or 20 more per hundred. Relative risk:
   0.40 ÷ 0.20 = 2. Odds: 0.40 ÷ 0.60 = 0.667 and 0.20 ÷ 0.80 = 0.25, so the
   odds ratio is 0.667 ÷ 0.25 = 2.67. Same two groups, three different numbers,
   and the odds ratio is the one furthest from 1.
6. Mild: 90% treated against 80% control. Severe: 30% treated against 20%
   control. The treatment is ahead in both. Overall: treated 39 of 110 = 35%,
   control 82 of 110 = 75%. The treatment is far behind. This is Simpson's
   paradox. Almost all the treated patients were severe cases and almost all
   the controls were mild ones, so the pooled comparison is mostly a comparison
   of severe with mild. Severity affects both who was treated and who recovers,
   so the comparison within each severity is the one to believe here. The
   numbers alone cannot tell you that; knowing how patients were assigned does.
7. Welch's. The groups differ in both size and spread, which is exactly the
   combination where Student's pooled spread misleads. In BioLang that is
   `ttest(a, b, {variance: "welch"})`. These are the June and August ozone
   figures from chapter 13, where the two tests gave p = 0.034 and p = 0.004.

</details>

## Choosing the job and the method

1. You have measurements from every patient treated in one clinic last year.
   You want to summarise those patients only. Is this descriptive or
   inferential work?
2. A national survey must include enough people from a small rural region to
   estimate that region separately. Why might stratified random sampling be
   better than one simple random sample?
3. A trial compares a new treatment with a placebo. Which is the Type I error
   and which is the Type II error: concluding that the treatment works when it
   does not, or failing to detect a benefit that is really there?
4. You want to know whether two measurements rise together, without assigning
   either one as the outcome. Start with correlation or regression?
5. You want the expected change in blood pressure for a 10 mg increase in dose,
   while adjusting for age. Start with correlation or regression?
6. Three independent treatment groups have one numeric outcome. Name one
   reasonable starting method and two facts that could change that choice.
7. Why can two defensible methods give slightly different answers without one
   of them being a software bug?

<details><summary>Answers</summary>

1. Descriptive. The target is the observed clinic patients, not a larger
   population or an unobserved future process.
2. Stratification deliberately samples within each region, so a small but
   important subgroup is not represented by too few people merely by chance.
   The analysis must retain the sampling design and any survey weights.
3. Concluding that an ineffective treatment works is Type I: a false alarm.
   Failing to detect a real benefit is Type II: a missed signal. Their costs
   depend on the real decision, so neither should be discussed as a number
   alone.
4. Correlation. The question is symmetric association. First inspect a scatter
   plot; choose Pearson for a roughly straight relationship or a rank
   correlation for a consistently increasing or decreasing one when that
   matches the scientific question.
5. Regression. Dose is the predictor, blood pressure is the outcome, and age is
   an adjustment variable. Inspect residuals and report the estimated change
   with an interval; the model does not by itself prove a causal dose effect.
6. One-way ANOVA is a reasonable start for a mean comparison. Pairing or
   clustering would require a dependent-data method; severe outliers, unequal
   spread, a bounded or discrete outcome, or a different target such as ranks
   could favour Welch, robust, permutation or rank-based methods.
7. Methods may target different quantities, use different assumptions, or
   weight unusual observations differently. Agreement is reassuring;
   disagreement is a reason to inspect the data and explain which target and
   assumptions answer the real question.

</details>

## Chapter 16: plan an analysis

You receive a table containing patient ID, treatment, hospital, age, a biomarker
measured at baseline and week 8, and some missing week-8 values. Write down:

1. the experimental unit
2. the pairing or clustering
3. one raw-data figure
4. the missingness question
5. the effect and uncertainty you would report

There is no single numerical answer. A defensible plan recognises patients as
units, repeated biomarker measurements as paired, patients within hospitals as
potentially clustered, and missing week-8 values as a possible source of bias.
It plots patient-level change or connected before/after values and reports a
treatment contrast with an interval, not only a p-value.

## Stretch questions: diagnose before calculating

These are stretch questions. They draw on the visual guides and on ideas beyond
chapters 1 to 16, such as censoring, calibration and missing-data mechanisms.
Skip them on a first read.

1. A national health study selects 20 clinics and recruits every eligible
   patient visiting those clinics. Is the design SRS, stratified or cluster
   sampling? What must the uncertainty preserve?
2. A histogram has two humps, but a density plot with heavy smoothing has one.
   What should you do before naming a distribution?
3. A scatter plot has a strong upward trend but separates into two coloured
   laboratories. Within each laboratory the slope is nearly flat. What does the
   pooled correlation fail to show?
4. A count outcome has mean 4 and variance 31. Name three things to check before
   automatically selecting a negative-binomial model.
5. Every value below an instrument limit was stored as zero. Why is replacing
   zero with half the limit not an automatic solution?
6. A model has excellent ROC AUC but predicts 70% risk for groups in which only
   30% experience the event. What failed?
7. Measurements disappear at later visits mainly among patients whose earlier
   health was worsening. Which missing-data concern arises?

<details><summary>Answers</summary>

1. Cluster sampling. Clinic is part of the sampling unit and patients within a
   clinic are dependent; selection probabilities and clinic membership must be
   retained.
2. Inspect raw points or an ECDF, compare several histogram widths and density
   bandwidths, and search for a recorded group, batch or mechanism that could
   produce a mixture. A silhouette alone does not identify a distribution.
3. The pooled value combines between-laboratory separation with the
   within-laboratory relationship. It may describe neither laboratory's
   biological association and may reflect batch or confounding.
4. Different exposure/opportunity, known groups or batches, clustering,
   structural zeros and data errors are reasonable checks. Extra-Poisson
   variance is a clue, not the complete mechanism.
5. The observations are censored, not known values at zero or half the limit.
   Preserve the censoring information and compare models or sensitivity
   analyses that respect the scientific target.
6. Calibration. The model may rank cases well while its stated probabilities
   are systematically too high.
7. Missingness may depend on health and could be informative. An MAR model may
   use the recorded earlier health, but MNAR sensitivity remains relevant if
   dropout also depends on the unseen later value.

</details>
