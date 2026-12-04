# Repeated and complex experimental designs

<div class="plainly">

**Question solved.** Which comparison is valid when observations are adjusted,
repeated, nested, blocked or collected across several outcomes?

</div>

## Draw the design before choosing the test

Write one row for the independently sampled or randomised unit, then draw
measurements beneath it. This separates independent replication from repeated
or technical measurement.

<figure class="bl-figure">

{{#include ../../../figures/out/advanced-dependence-designs.svg}}

<figcaption><span class="bl-figure-number">Figure A.13.</span> Twelve rows can
represent twelve independent people, four people measured three times, or three
sites containing four people. The table size is identical; the information and
valid uncertainty are not.</figcaption>
</figure>

## ANCOVA: compare groups at common covariate values

ANCOVA is regression with a categorical group and one or more numeric
covariates. It can improve precision or adjust a prespecified baseline
difference. For a follow-up outcome, modelling follow-up with baseline outcome
as a covariate is often more efficient than analysing raw change.

Check overlap: if treated participants are all old and controls all young, the
adjusted treatment comparison is extrapolation. Check whether the group effect
changes with the covariate; a treatment-by-baseline interaction means one
adjusted difference is incomplete.

Do not choose covariates by whether their baseline p-values are below 0.05.
Choose them from design, prognosis and the estimand. Adjustment cannot recover
unmeasured confounding in an observational study.

## Repeated-measures ANOVA and its limits

Repeated-measures ANOVA can suit balanced measurements at common times, but its
standard form relies on restrictive covariance assumptions such as sphericity
and handles missing visits awkwardly. Corrections adjust degrees of freedom;
they do not model informative dropout.

Mixed-effects models are more flexible:

- random intercept: each person or cluster has a different baseline
- random slope: change can differ across units
- fixed time effects: average pattern at declared visits
- treatment-by-time interaction: treatment differences change over time

Generalised estimating equations (GEE) target population-average effects and
use a working correlation with robust uncertainty when enough independent
clusters are available. Mixed models and GEE answer related but not identical
questions.

**Cluster-robust standard errors** widen the uncertainty of an ordinary model
to allow for dependence within clusters. They need enough independent clusters
to work, and they do not describe how individual clusters differ.

Neither a mixed model nor GEE makes informative dropout disappear: if people
leave the study because of how they are doing, the remaining visits are a
selected set.

## Blocks, nests and split plots

- **Blocking:** group similar units, then randomise within blocks to remove
  known nuisance variation.
- **Nesting:** lower-level units occur inside one higher-level unit, such as
  patients within clinics.
- **Crossing:** levels of one factor occur with multiple levels of another,
  such as each rater scoring each specimen.
- **Split plot:** one treatment is randomised to large units and another within
  them; the two effects have different error terms.

The treatment's randomisation level determines its replication. Applying a
whole-field treatment and sampling ten plants inside each field does not create
ten field-treatment replicates.

## Several groups, covariates and outcomes

| Method | Main question | Important caution |
|---|---|---|
| Factorial ANOVA/regression | Do factors and their interaction change one numeric outcome? | Interpret interactions before main effects |
| ANCOVA | Do groups differ conditionally on covariates? | Require overlap and suitable functional form |
| MANOVA | Do groups differ in a joint profile of numeric outcomes? | Sensitive to covariance, scale and interpretation choices |
| MANCOVA | Joint outcome difference after covariate adjustment | Combines MANOVA and adjustment assumptions |
| Mixed model | How do average and cluster-specific patterns vary? | Random-effect structure and number of clusters matter |
| GEE | What is the population-average association? | Robust SE needs enough independent clusters |

A significant MANOVA does not say which outcomes differ. Follow-up contrasts
must respect multiplicity and should be scientifically planned. If one outcome
is primary and others secondary, a multivariate omnibus test may not answer the
decision as directly as a prespecified model for the primary outcome.

## Paired categorical and repeated categorical outcomes

McNemar's test compares paired binary classifications by focusing on discordant
pairs. Cochran's Q extends a related question to more than two paired binary
conditions. Repeated categorical outcomes with covariates may require marginal
or mixed logistic models. `mcnemar_test` takes the 2 x 2 table of paired
counts; [chapter 14](../ch14-counts-and-tables.md) works an example.

For a measured outcome on the same subjects under three or more conditions,
the **Friedman test** ranks the conditions within each subject and asks whether
some condition tends to rank higher. Each row below is one subject:

```bio
let times = [[5.40, 5.50, 5.55], [5.85, 5.70, 5.75], [5.20, 5.60, 5.50], [5.55, 5.50, 5.40],
             [5.90, 5.85, 5.70], [5.45, 5.55, 5.60], [5.40, 5.40, 5.35], [5.45, 5.50, 5.35]]
let ranked = friedman_test(times)
println("chi-square " + str(round(ranked.statistic, 3)) + " on " + str(ranked.df) + " df, p " + str(round(ranked.p_value, 3)))
println("rank sums  " + str(ranked.rank_sums))
```

```text
chi-square 0.839 on 2 df, p 0.657
rank sums  [16.5, 17.5, 14.0]
```

With eight subjects the three rank sums would each be 16 if no condition
tended to rank higher, and these are close to that: the test finds no evidence
of a difference. A significant result would say only that some condition
differs; paired comparisons with a multiplicity correction say which.

Ordinary chi-square tests assume independent counts. Counting every visit as a
new person makes the sample look larger than it is.

## Degrees of freedom come from independent information

With few sites, schools, families or batches, adding thousands of lower-level
observations does not create thousands of independent clusters. Small-cluster
corrections, randomisation-based inference or design-level summaries may be
needed. A complex model cannot estimate variation at a level represented by
only one unit.

## What to report

Report the hierarchy, sampling and randomisation levels, repeated schedule,
fixed and random effects, covariance/correlation structure, missing visits,
small-cluster method, planned contrasts, multiplicity handling and an ordinary-
unit interpretation of interactions.

Continue with [time series, spatial and other dependence](dependent-survival-time.md),
[study designs and causal questions](designs-and-causality.md) and
[planning sample size](sample-size-planning.md).

