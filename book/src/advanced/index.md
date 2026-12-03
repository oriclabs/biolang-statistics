# Choose an advanced route

You do not need every advanced method. Choose the route that matches the
question in front of you. Each route assumes the foundation chapters named
under "Read first".

The routes are grouped by the job they do. Within each group, read top to
bottom; across groups, any order works.

## Designing a study

| Your question | Route | Read first |
|---|---|---|
| Which experimental or observational design supports my claim, and which variables should I adjust for? | [Study designs and causal questions](designs-and-causality.md) | Chapters [1](../ch01-what-statistics-is-for.md), [15](../ch15-correlation-and-regression.md) |
| How many independent units should a study collect? | [Planning sample size before collecting data](sample-size-planning.md) | Chapters [11](../ch11-confidence-intervals.md), [12](../ch12-tests-and-p-values.md), [13](../ch13-comparing-groups.md) |

## Sizing and interpreting an effect

| Your question | Route | Read first |
|---|---|---|
| How large is an effect in terms a patient or decision-maker can use? | [Effect size: how large is the difference?](effect-sizes-and-clinical-meaning.md) | Chapters [5](../ch05-spread.md), [13](../ch13-comparing-groups.md), [14](../ch14-counts-and-tables.md) |
| What do bias, equivalence and correction for many tests do to an estimate? | [Estimation, power and many questions](estimation-power-multiplicity.md) | Chapters [10](../ch10-sampling.md), [11](../ch11-confidence-intervals.md), [12](../ch12-tests-and-p-values.md) |
| Do I need prevalence, incidence, person-time or population impact? | [Epidemiological frequency and impact](epidemiology-frequency-impact.md) | Chapters [8](../ch08-probability.md), [14](../ch14-counts-and-tables.md) |
| How does a test result change the probability of disease, and what should follow? | [Diagnostic tests and screening decisions](diagnostic-testing-and-screening.md) | Chapters [8](../ch08-probability.md), [14](../ch14-counts-and-tables.md) |
| Can estimates from several studies be combined? | [Meta-analysis and evidence synthesis](evidence-synthesis.md) | Chapters [11](../ch11-confidence-intervals.md), [14](../ch14-counts-and-tables.md) |

## Building and checking a model

| Your question | Route | Read first |
|---|---|---|
| How do I model a numeric, yes/no or count outcome with several predictors? | [Regression, interactions and generalised models](regression-and-glms.md) | Chapters [14](../ch14-counts-and-tables.md), [15](../ch15-correlation-and-regression.md) |
| Is a fitted model trustworthy, and how do I compare two models? | [Model diagnostics and comparison](model-diagnostics-and-comparison.md) | Chapter [15](../ch15-correlation-and-regression.md), then the regression route above |
| How do PCA, clustering and prediction work without fooling me? | [Multivariate structure and statistical learning](multivariate-and-learning.md) | Chapters [5](../ch05-spread.md), [7](../ch07-transformations.md), [15](../ch15-correlation-and-regression.md) |
| How do I handle thousands of genes, peaks or proteins? | [High-dimensional biology](high-dimensional-biology.md) | Chapters [7](../ch07-transformations.md), [12](../ch12-tests-and-p-values.md), then the multivariate route above |

## Data that are not independent or complete

| Your question | Route | Read first |
|---|---|---|
| What changes when units are measured repeatedly, nested or blocked? | [Repeated and complex experimental designs](repeated-and-complex-designs.md) | Chapters [1](../ch01-what-statistics-is-for.md), [13](../ch13-comparing-groups.md) |
| How do I analyse time until an event when some follow-up ends early? | [Survival analysis in practice](survival-analysis-in-practice.md) | Chapters [8](../ch08-probability.md), [11](../ch11-confidence-intervals.md), [12](../ch12-tests-and-p-values.md) |
| What changes when rows are ordered in time, located in space or sum to a total? | [Time series, spatial and other dependence](dependent-survival-time.md) | Chapter [15](../ch15-correlation-and-regression.md), [16](../ch16-first-analysis.md) |
| What should I do about missing values? | [Missing data and measurement quality](missingness-and-measurement.md) | Chapters [3](../ch03-looking-at-data.md), [4](../ch04-centre.md) |
| Do instruments or raters agree closely enough? | [Agreement, reliability and measurement quality](agreement-and-reliability.md) | Chapters [5](../ch05-spread.md), [15](../ch15-correlation-and-regression.md) |

## Computation

| Your question | Route | Read first |
|---|---|---|
| Should I bootstrap, permute or jackknife? | [Resampling in practice](resampling-in-practice.md) | Chapters [10](../ch10-sampling.md), [11](../ch11-confidence-intervals.md), [12](../ch12-tests-and-p-values.md) |
| What are a likelihood, a prior and a posterior? | [Likelihood and Bayesian reasoning](computational-statistics.md) | Chapters [8](../ch08-probability.md), [9](../ch09-distributions.md), [11](../ch11-confidence-intervals.md) |
| Which advanced analyses can I run in BioLang now? | [Executable advanced recipes](executable-recipes.md) | Chapter [15](../ch15-correlation-and-regression.md), and the route for the method you want |

The [capability map](../capability-map.md) lists what BioLang can calculate
today.

## The foundations still apply

An advanced model cannot repair a biased sample, an unsuitable outcome, hidden
dependence between observations, or a misleading plot. It merely makes a more
elaborate answer to the question you gave it.

A safe order for any analysis:

1. State the scientific question and the unit being observed.
2. Draw the raw data and describe missingness.
3. Decide whether the goal is description, explanation, prediction or causal
   inference. These are different jobs.
4. Fit the simplest model that answers that job.
5. Inspect residuals or held-out errors, not only a headline score.
6. Report effect sizes and uncertainty, plus decisions made after seeing the
   data.

If those six steps are unfamiliar, work through
[a first analysis](../ch16-first-analysis.md) before choosing a route.

After reading a route, use the [advanced practice studio](practice-studio.md)
to spot errors, choose among plausible methods and rewrite overclaims.
