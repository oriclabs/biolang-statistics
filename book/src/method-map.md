# Which statistical method solves which problem?

<div class="plainly">

**In one sentence.** Choose a method from the question, outcome and study
design—not from the method's popularity or from whichever one gives the
smallest p-value.

</div>

<div class="first-look">

**Start here — no maths.**

- **First ask:** Am I describing, estimating, comparing, relating, predicting or trying to make a causal claim?
- **Then ask:** Is the outcome a measurement, ordered category, yes/no value, count or time until an event?
- **Protect the design:** Independent groups, paired observations, repeated measurements and clustered samples need different methods.
- **More than one method may fit:** Prefer the one whose target matches the scientific question and whose assumptions you can defend.

</div>

This is a map, not a menu to use blindly. Methods shown in `code font` are
demonstrated and validated elsewhere in this foundation book. Other methods
mark established next steps; naming one here does not promise that the current
BioLang executable has a dedicated builtin with that name.

<figure class="bl-figure">

{{#include ../../figures/out/method-map-flow.svg}}

<figcaption><span class="bl-figure-number">Figure M.1.</span> A first branch by
outcome type. The exact method comes only after preserving whether observations
are independent, paired, repeated, clustered or ordered through time.</figcaption>
</figure>

## The five decisions that come before a test name

1. **Goal:** describe these data, estimate a population quantity, compare
   groups, study a relationship, predict new cases, or estimate a causal effect.
2. **Outcome:** numeric measurement, ordinal rating, binary category, event
   count, proportion, or time until an event.
3. **Design:** one sample, independent groups, paired values, repeated measures,
   clusters, or time-ordered observations.
4. **Target:** mean, median, entire distribution, proportion, rate, odds,
   coefficient, prediction error, or another effect.
5. **Conditions:** sample size, skew, extremes, unequal spread, sparse counts,
   dependence and missingness.

Changing any one can change the method because it changes the question or the
noise against which the signal must be judged.

## Parametric, non-parametric, robust and resampling

These are families, not rankings from best to worst.

| Family | Plain meaning | Why use it | Important limitation |
|---|---|---|---|
| Parametric | Describes the outcome using a distribution and a small set of quantities such as means, spreads or rates | Gives direct estimates, intervals and often good precision when the model is suitable | A poor model can give misleading uncertainty |
| Rank-based, often called non-parametric | Replaces exact values with their order | Useful for ordinal data and reduces the influence of extremes | Does not mean “assumption free”; independence and distribution-shape issues remain |
| Robust | Keeps the target understandable while reducing sensitivity to extremes or unequal spreads | Useful when a few observations should not control the result | Different robust methods protect against different problems |
| Permutation/randomisation | Reassigns labels in ways allowed by the null design | Builds a null comparison with few distributional assumptions | Labels must genuinely be exchangeable under the null |
| Bootstrap | Resamples observed cases with replacement | Estimates uncertainty when a formula is awkward | Reproduces bias and dependence already present in the sample |
| Exact | Enumerates possible outcomes or tables | Reliable for small or sparse samples | May become computationally expensive |

A parametric and non-parametric method can both be reasonable but answer
slightly different questions. For example, a t-test targets a difference in
means; Mann–Whitney targets whether values from one group tend to rank above
values from the other. They are not interchangeable buttons for “normal” and
“not normal.”

## One numeric outcome

| Problem | Common starting method | Alternative or extension | Why this method exists |
|---|---|---|---|
| Describe one group | Mean with SD; median with IQR/MAD | Trimmed mean and robust spread | Different shapes need different meanings of typical and width |
| Estimate one mean, population SD known | z interval/test | — | Known spread makes the standard normal reference appropriate; uncommon in practice |
| Estimate one mean, SD estimated | One-sample t interval/test: `ttest_one` | Bootstrap interval | Estimating spread adds uncertainty, represented by the t distribution |
| Compare two independent means | Welch's t-test: `ttest(a, b, {variance: "welch"})` | Permutation test; robust regression | Allows sample sizes and spreads to differ |
| Compare two independent distributions or ordinal outcomes | Mann–Whitney/Wilcoxon rank-sum: `wilcoxon` | Permutation test | Uses order when numeric distances are doubtful |
| Compare the same subjects twice | Paired t-test: `ttest_paired` | Wilcoxon signed-rank; sign or paired-permutation test | Analyses each subject's change and removes between-subject variation |
| Compare three or more independent means | One-way ANOVA: `anova` | Welch ANOVA; Kruskal–Wallis; permutation ANOVA | One overall test avoids an unadjusted pile of pairwise tests |
| Compare three or more repeated conditions | Repeated-measures ANOVA | Friedman test; mixed-effects model | Preserves dependence among measurements from the same subject |
| Compare spread itself | Levene or Brown–Forsythe test | Robust scale modelling | A mean comparison cannot answer whether variability differs |

**Can more than one be possible?** Yes. Welch's t-test and a permutation test
may agree closely when both are appropriate. Prefer Welch for a directly
interpretable mean difference and efficient interval; prefer permutation when
the randomisation/exchangeability argument is clearer than the distributional
model. Report sensitivity when the conclusion changes across reasonable
choices.

## ANOVA, ANCOVA and MANOVA

The names are similar because all extend the idea of separating explained
variation from unexplained variation, but they solve different problems.

| Method | Outcome and predictors | Problem it solves | What to inspect |
|---|---|---|---|
| One-way ANOVA | One numeric outcome, one categorical group variable | Do any of three or more group means differ? | Group plots, residuals, spread and adjusted follow-ups |
| Factorial ANOVA | One numeric outcome, two or more categorical predictors | Main effects and whether factors interact | Interaction plot; do not interpret main effects alone when interaction is important |
| Repeated-measures ANOVA | One numeric outcome measured repeatedly on the same units | Compare conditions while keeping within-unit dependence | Missing visits, covariance/sphericity assumptions |
| ANCOVA | One numeric outcome, categorical group plus numeric covariate(s) | Compare adjusted group means or improve precision | Linearity, comparable slopes, whether adjustment variables are appropriate |
| MANOVA | Several correlated numeric outcomes analysed jointly | Test whether groups differ across an outcome profile | Outcome correlations, multivariate outliers and follow-up interpretation |

ANCOVA is ordinary regression written in group-comparison language. It does not
automatically remove confounding: a covariate must be measured well and chosen
from the study's causal logic. MANOVA is not a substitute for deciding which
outcomes matter; a significant joint result still needs interpretable
follow-up analyses with multiplicity control.

## Categories, proportions and tables

| Problem | Starting method | Alternative or extension | Why |
|---|---|---|---|
| One binary proportion | Exact binomial interval/test | One-proportion z approximation | Exact is reliable for small samples or rare outcomes |
| Counts across expected categories | Chi-square goodness-of-fit: `chi_square` | Exact multinomial method | Compares observed counts with a prespecified expected pattern |
| Two independent categorical variables | Chi-square independence: `chi_square_contingency` | `fisher_exact` for a sparse 2 × 2 table | Compares observed cells with counts expected under independence |
| Paired binary outcomes | McNemar's test | Exact McNemar | Uses only subjects whose category changed |
| Binary outcome with several predictors | Logistic regression | Penalised or mixed logistic regression | Adjusts several predictors and keeps fitted probabilities between 0 and 1 |
| Unordered outcome with more than two categories | Multinomial logistic regression | Classification model | Models the probability of each category |
| Ordered category | Ordinal logistic regression | Rank methods | Uses order without pretending category gaps are equal |

For a 2 × 2 table, report risk difference, relative risk or odds ratio with an
interval as appropriate. Chi-square or Fisher supplies evidence against
independence; it does not communicate practical size.

## Counts, rates and event numbers

| Problem | Starting model | Use another when… |
|---|---|---|
| Events per equal exposure | Poisson regression | Variance greatly exceeds the mean or events cluster |
| Overdispersed counts | Negative-binomial regression | The extra variability is not adequately represented |
| Different observation time or area | Poisson/negative-binomial with an exposure offset | Rates rather than raw counts must be compared |
| More zeros than the count process predicts | Hurdle or zero-inflated model | There is a defensible separate process producing structural zeros |

Do not choose zero-inflation solely because many zeros are visible. A low event
rate, unmeasured groups or overdispersion can also produce many zeros.

## Relationships and prediction

| Goal | Starting method | Alternative or extension | Main question |
|---|---|---|---|
| Straight numeric association | Pearson correlation: `cor` | Spearman: `spearman`; Kendall | Linear strength versus consistent ordering |
| Expected numeric change | Linear regression: `lm` | Robust, nonlinear or spline regression | How much does the expected outcome change per predictor unit? |
| Adjusted numeric relationship | Multiple linear regression | Mixed model, regularisation | What is the coefficient after stated adjustment? |
| Prediction with many correlated predictors | Ridge or elastic net | Lasso, trees, forests, boosting | How well does it predict untouched data? |
| Agreement between two measurement methods | Difference-versus-average analysis | Concordance measures | Are readings close enough to substitute, not merely correlated? |

Explanation and prediction need different validation. An explanatory
coefficient depends on design and confounding assumptions. A predictive model
must be tested on cases not used to select variables, tune settings or fit the
model; cross-validation belongs inside training, with a final untouched test
set where possible.

## Dependence, time and multiple outcomes

| Data structure | Starting method | Why ordinary methods fail |
|---|---|---|
| Repeated measurements within people | Mixed-effects model or generalised estimating equations | Values from one person are correlated |
| People within clinics, cages or schools | Multilevel/mixed model or cluster-robust uncertainty | The cluster, not every row, supplies much of the independent information |
| Time until an event with censoring | Kaplan–Meier and log-rank; Cox regression | A person not yet experiencing the event is not an ordinary missing value |
| Measurements ordered through time | Time-series model | Neighbouring times are correlated and trends/seasonality can mimic relationships |
| Several correlated outcomes | MANOVA or a multivariate model | Separate tests multiply false positives and ignore correlation |
| Thousands of features | Dimension reduction, regularisation and FDR control | Ordinary selection overfits and many tests generate chance discoveries |

## A method is not chosen by a preliminary normality test

Use the study design and target first. Then inspect the residuals or other
diagnostics relevant to the chosen model. A large dataset makes a normality test
reject harmless imperfections; a small dataset makes it miss harmful ones.

If several defensible methods give materially different conclusions, do not
hide the disagreement. Check which target each estimates, inspect assumptions,
and report a sensitivity analysis. That disagreement is information about how
strongly the conclusion depends on modelling choices.

## Problems that need more than a test name

| Practical problem | Continue with |
|---|---|
| Translate significance into benefit or harm | [Effect size and clinical meaning](advanced/effect-sizes-and-clinical-meaning.md) |
| Plan information before collection | [Sample-size planning](advanced/sample-size-planning.md) |
| Interpret a diagnostic result or screening programme | [Diagnostic testing and screening](advanced/diagnostic-testing-and-screening.md) |
| Check regression shape, influence, collinearity and model comparisons | [Model diagnostics](advanced/model-diagnostics-and-comparison.md) |
| Choose bootstrap, permutation or jackknife | [Resampling in practice](advanced/resampling-in-practice.md) |
| Compare instruments, raters or repeated measurements | [Agreement and reliability](advanced/agreement-and-reliability.md) |
| Retain censoring and event histories | [Survival analysis in practice](advanced/survival-analysis-in-practice.md) |
| Combine estimates across studies | [Meta-analysis and evidence synthesis](advanced/evidence-synthesis.md) |
| Preserve adjustment, repetition, nesting or multiple outcomes | [Repeated and complex designs](advanced/repeated-and-complex-designs.md) |
| Distinguish prevalence, risk, rate and population impact | [Epidemiological frequency and impact](advanced/epidemiology-frequency-impact.md) |

## The shortest safe workflow

```text
question → outcome type → independent unit → design → raw-data plot
         → effect to estimate → suitable model/test → diagnostics
         → effect + interval + p-value when needed → limitations
```

Return to [a first analysis](ch16-first-analysis.md) for the workflow in action,
or use [the advanced routes](advanced/index.md) for methods beyond the
foundation chapters.
