# Choose an advanced route

You do not need every advanced method. Choose the route that matches the
question in front of you.

| Your question | Start here |
|---|---|
| How large is an effect in terms a patient or decision-maker can use? | [Effect size and clinical meaning](effect-sizes-and-clinical-meaning.md) |
| How many independent units should a study collect? | [Planning sample size](sample-size-planning.md) |
| How does a test result change disease probability and action? | [Diagnostic testing and screening](diagnostic-testing-and-screening.md) |
| Is a fitted model trustworthy, and which comparison is appropriate? | [Model diagnostics and comparison](model-diagnostics-and-comparison.md) |
| Should I bootstrap, permute or jackknife? | [Resampling in practice](resampling-in-practice.md) |
| Do instruments or raters agree closely enough? | [Agreement and reliability](agreement-and-reliability.md) |
| How do I analyse censored time-to-event data? | [Survival analysis in practice](survival-analysis-in-practice.md) |
| Can estimates from several studies be combined? | [Meta-analysis and evidence synthesis](evidence-synthesis.md) |
| How do adjustment, repetition, nesting and several outcomes change analysis? | [Repeated and complex designs](repeated-and-complex-designs.md) |
| Do I need prevalence, incidence, person-time or population impact? | [Epidemiological frequency and impact](epidemiology-frequency-impact.md) |
| Which advanced analyses can I run in BioLang now? | [Executable advanced recipes](executable-recipes.md) and the [capability map](../capability-map.md) |
| How do several variables jointly relate to an outcome? | [Models and prediction](models-and-prediction.md) |
| Was the study designed well enough to support the conclusion? | [Study design and biostatistics](study-design-and-biostatistics.md) |
| How do simulation, resampling and Bayesian reasoning work? | [Computational and Bayesian statistics](computational-statistics.md) |
| How do I handle thousands of genes, peaks or proteins? | [High-dimensional biology](high-dimensional-biology.md) |
| Which experimental or observational design supports my claim? | [Study designs and causal questions](designs-and-causality.md) |
| What are bias, power, equivalence and multiplicity doing? | [Estimation, power and many questions](estimation-power-multiplicity.md) |
| How do linear, logistic and count models connect? | [Regression, interactions and generalised models](regression-and-glms.md) |
| What changes for repeated, clustered, survival or time data? | [Dependent, survival and time-series data](dependent-survival-time.md) |
| What should I do about missing or imperfect measurements? | [Missing data and measurement quality](missingness-and-measurement.md) |
| How do PCA, clustering and prediction avoid overfitting? | [Multivariate structure and statistical learning](multivariate-and-learning.md) |

The foundations still apply. An advanced model cannot repair a biased sample,
an unsuitable outcome, hidden dependence between observations, or a misleading
plot. It merely makes a more elaborate answer to the question you gave it.

## A safe order

1. State the scientific question and the unit being observed.
2. Draw the raw data and describe missingness.
3. Decide whether the goal is description, explanation, prediction or causal
   inference. These are different jobs.
4. Fit the simplest model that answers that job.
5. Inspect residuals or held-out errors, not only a headline score.
6. Report effect sizes and uncertainty, plus decisions made after seeing the
   data.

The first ten routes above are practical deep dives. The remaining routes join
them into broader families such as regression, causal design, computational
statistics and high-dimensional biology. A reader can use one deep dive without
completing the whole advanced section.

If those six steps are unfamiliar, work through
[a first analysis](../ch16-first-analysis.md) before choosing a route.

After reading a route, use the [advanced practice studio](practice-studio.md)
to spot errors, choose among plausible methods and rewrite overclaims.
