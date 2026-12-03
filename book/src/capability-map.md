# What BioLang can calculate today

<div class="plainly">

**Use this page before copying an example.** A method can be explained in this
book without yet being a supported BioLang analysis. The status column makes
that difference explicit.

</div>

## What you need for chapters 1 to 16

These are all the functions the sixteen foundation chapters call. Every one is
built in, so nothing needs installing beyond `bl` and the `statdata` package
that holds the datasets. Workshops 1 to 8 and 17 to 19 use only these as well.
If you are reading the foundation chapters, this table is the whole of what you
need; the longer tables below are for the advanced part of the book.

| Job | Functions | First used in |
|---|---|---|
| Load a dataset and take a column | `data.load`, `col`, `nrow` | Chapter 1 |
| Work through a list of values | `map`, `filter`, `zip`, `range`, `slice`, `sort`, `unique`, `concat`, `len`, `sum`, `min`, `max` | Chapters 1 to 6 |
| Arithmetic and printing | `round`, `sqrt`, `abs`, `log`, `exp`, `float`, `str`, `println`, `join`, `pad_right` | Chapters 1 to 7 |
| Tables and plots | `table`, `plot`, `summary`, `histogram`, `ecdf_plot`, `density_plot`, `normal_qq_plot` | Chapters 2, 3 and 6 |
| Centre and spread | `mean`, `median`, `stats_means`, `stdev`, `variance`, `quantile` | Chapters 1, 3, 4 and 5 |
| Shape and skew | `stats_shape` | Chapter 6 |
| Random draws you can repeat | `set_seed`, `sample` | Chapter 5 |
| Probabilities from a distribution | `pnorm`, `pbinom` | Chapter 9 |
| An interval for one mean, or by bootstrap | `ttest_one`, `stats_uncertainty` | Chapter 11 |
| Compare two groups | `ttest`, `ttest_paired`, `wilcoxon`, `permutation_test` | Chapters 11 to 13 |
| Compare several groups, and adjust many p-values | `anova`, `tukey_hsd`, `p_adjust` | Chapters 12 and 13 |
| Counts in a table | `chi_square_contingency`, `fisher_exact` | Chapter 14 |
| Two measured variables | `cor`, `spearman`, `lm` | Chapter 15 |

To see what a function returns, print its result once: `println(ttest(a, b))`
lists every field, including the interval.

## What the labels mean

| Label | Meaning |
|---|---|
| **Built in** | Available in the `bl` executable without importing a package |
| **Statistics package** | Install/import `statistics`; source checkouts can point `BIOLANG_PATH` at BioLang's `packages` directory |
| **Domain package** | Available in a separate BioLang package such as `singlecell` or `survival` |
| **Teaching calculation** | The book shows transparent arithmetic, but it is not a general production implementation |
| **Specialist software** | Not currently implemented as a supported BioLang method; prepare/check data in BioLang and use validated specialist software |

The table describes the repository version checked with this book on 22 August
2026. Run `?function_name` in `bl` because installed releases can differ.

## Description, tests and common models

| Task | Status | BioLang starting point | Important boundary |
|---|---|---|---|
| Centre, spread, quantiles, correlation | Built in | `mean`, `median`, `stdev`, `variance`, `quantile`, `cor` | Missing values and units remain the analyst's responsibility |
| Guided exploration and plots | Statistics package | `stat.explore`, `stat.scan`, `stat.visualize`, `stat.report` | Gives clues, never an automatic scientific decision |
| One/two-sample and paired t tests | Built in | `ttest_one`, `ttest`, `ttest_paired` | Choose pairing and variance assumptions from design |
| Wilcoxon/rank comparisons | Built in | `wilcoxon`, `wilcoxon_paired`, `kruskal_wallis` | Rank tests do not automatically test medians |
| Classical/Welch ANOVA and pairwise comparisons | Built in | `anova`, `tukey_hsd`, `pairwise_ttest` | Repeated or clustered observations need another model |
| Contingency tables | Built in | `chi_square_contingency`, `fisher_exact` | Report risk/odds effects and intervals, not only p-values |
| Linear regression | Built in | `lm` | Simple one-predictor fit; use diagnostics for serious work |
| Multiple linear regression and ANCOVA-style adjustment | Statistics package | `stat.multiple_linear_diagnostics` | Encodes categories/interactions and reports diagnostics; design still determines causal meaning |
| Logistic and Poisson GLMs | Built in + statistics package | `glm`; `stat.glm_diagnostics` | Check convergence, separation, dispersion, calibration and exposure offsets |
| Random-intercept linear model | Statistics package | `stat.random_intercept_model` | Random intercept only; no random slopes, crossed effects or GEE |
| Robust linear sensitivity | Statistics package | `stat.robust_linear_diagnostics` | Huber sensitivity, not a complete robust-inference framework |

## Sampling, prediction and dependence

| Task | Status | BioLang starting point | Important boundary |
|---|---|---|---|
| Bootstrap and permutation | Built in | `bootstrap`, `permutation_test` | Resample the independent unit, not automatically every row |
| Basic two-group t-test power | Built in | `power_t_test` | Other designs need formulas, simulation or specialist planning |
| Weighted descriptive summaries | Statistics package | `stat.weighted_summary` | Not a complete complex-survey estimator |
| Cluster/ICC clues | Statistics package | `stat.cluster_diagnostics` | One-way random-intercept diagnostic only |
| Time-series clues | Statistics package | `stat.time_series_diagnostics` | ACF, trend and Ljung-Box clues; no supported ARIMA/intervention fit |
| PCA and k-means | Built in | `pca`, `kmeans` | Scale, validation and stability must be handled deliberately |
| Binary prediction diagnostics | Statistics package | `stat.glm_diagnostics(..., {family: "binomial"})` | Does not replace external validation or decision analysis |
| Decision trees, random forests, boosting, SVM | Specialist software | — | Explained in the learning route; no supported production estimator in this book |
| Ordinal and multinomial regression | Specialist software | — | Do not fake these with repeated binary models |

## Clinical, epidemiological and synthesis methods

| Task | Status | BioLang starting point | Important boundary |
|---|---|---|---|
| Diagnostic 2x2 measures | Built in/teaching calculation | arithmetic from counts; `fisher_exact` | ROC ranking does not choose a clinical threshold |
| Kaplan-Meier and two-group log-rank | Built in | `kaplan_meier`, `log_rank_test` | Show censoring and numbers at risk |
| Cox proportional hazards | Built in + statistics package | `cox_ph`; `stat.cox_diagnostics` | Breslow ties; the package Schoenfeld screen is descriptive, not `cox.zph` |
| Competing risks, recurrent events, parametric survival | Specialist software | — | Choose estimand before software |
| Agreement bias and limits | Teaching calculation | paired differences as in Workshop 15 | No complete Bland-Altman/replicate model API yet |
| Kappa/ICC | Statistics package partly | `stat.cluster_diagnostics` for one-way ICC | Weighted kappa and full agreement ICC families are not supported |
| Fixed/random meta-analysis | Built in + teaching calculation | `meta_analysis`; Workshop 16 arithmetic | Production synthesis should add estimator sensitivity, prediction intervals and bias assessment |
| Propensity scores, matching, weighting | Specialist software | — | `glm` can estimate a score, but matching/balance/causal variance are not a supported workflow |
| Difference-in-differences and regression discontinuity | Teaching/model components | regression components may be expressed | Identification diagnostics and design-specific inference are not packaged |

## High-dimensional biology

| Task | Status | Starting point | Important boundary |
|---|---|---|---|
| Matrix/omics first pass | Statistics package | `stat.omics_profile`, `stat.normalization_guide` | Descriptive clues do not choose a biological normalisation automatically |
| Multiple-testing correction | Built in/statistics package | `p_adjust`, `stat.bh` | Preserve the tested family and report filtering |
| Bulk RNA-seq differential expression | Domain workflow/specialist validation | BioLang RNA-seq tools plus validated external comparison | Do not substitute ordinary t tests on raw counts |
| Single-cell QC, SCT, PCA, neighbours, clustering, markers | Domain package | `singlecell` | Backend, approximations and validation dataset must be disclosed |
| Gene-set/network enrichment | Domain package | `network.enrichment` and related tools | Background universe and database version are part of the result |
| GWAS-specialist mixed models and fine mapping | Specialist software | — | BioLang can prepare, inspect and correct simple outputs but not replace mature association suites |

## Installation pattern

Core examples run with `bl`. Package examples require an installed package:

```text
bl install statistics
```

```bio,norun
import "statistics" as stat
```

From a BioLang source checkout, set `BIOLANG_PATH` to its `packages` directory.
The [setup page](appendix-setup.md) gives Windows, macOS and Linux examples.

## If a method is not supported

Do not replace it with the nearest function because the names sound similar.
Use BioLang to audit types, missingness, units, dependence, transformations and
exported inputs; run the specialist estimator in R, Python or a validated CLI;
then bring estimates and diagnostics back for reporting. Record both software
versions and the hand-off format.

