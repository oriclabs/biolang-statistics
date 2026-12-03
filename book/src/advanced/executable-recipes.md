# Executable advanced recipes

<div class="plainly">

**Purpose.** These small recipes connect advanced ideas to the BioLang methods
that are supported now. They demonstrate mechanics and diagnostics; the
scientific design still decides whether the model answers the question.

</div>

All examples need the optional statistics package:

```bio
import "statdata" as data
import "statistics" as stat
```

## ANCOVA-style adjustment

Tooth length is numeric; dose is numeric; supplement is categorical. This is a
multiple linear model with a treatment contrast, the same model structure often
called ANCOVA when a group effect is adjusted for a continuous baseline or
covariate.

```bio
let tooth = data.load("ToothGrowth")
let adjusted = stat.multiple_linear_diagnostics(
    table({dose: col(tooth, "dose"), supplement: col(tooth, "supp")}),
    col(tooth, "len"))
println("R-squared " + str(round(adjusted.r_squared, 3)))
println("maximum VIF " + str(round(adjusted.maximum_vif, 3)))
println("Cook review flags " + str(adjusted.cook_review_flags))
```

```text
R-squared 0.704
maximum VIF 1.0
Cook review flags 2
```

Inspect `adjusted.coefficients` and `adjusted.encodings`; do not interpret the
supplement coefficient as causal merely because it is adjusted.

## A random-intercept model

Michelson's runs are grouped within five experiments. A random intercept asks
how much of the remaining variation lies between experiments after a linear run
effect.

```bio
let morley = data.load("morley")
let repeated = stat.random_intercept_model(
    table({run: col(morley, "Run")}),
    col(morley, "Speed"),
    col(morley, "Expt"))
println("clusters " + str(repeated.clusters))
println("ICC " + str(round(repeated.intraclass_correlation, 3)))
println("random-intercept SD " + str(round(repeated.random_intercept_sd, 2)))
```

```text
clusters 5
ICC 0.14
random-intercept SD 30.05
```

Five clusters are very few for comfortable variance-component inference. The
function has one random intercept only—no random slopes or temporal residual
correlation.

## Poisson GLM diagnostics

Insect counts are discrete, but “count” does not guarantee a Poisson model.

```bio
let sprays = data.load("InsectSprays")
let count_model = stat.glm_diagnostics(
    table({spray: col(sprays, "spray")}),
    col(sprays, "count"), {family: "poisson"})
println("converged " + str(count_model.converged))
println("Pearson dispersion " +
        str(round(count_model.pearson_dispersion, 3)))
println("review rows " + str(len(count_model.review_rows)))
```

```text
converged true
Pearson dispersion 1.508
review rows 8
```

The dispersion and review rows are prompts to inspect exposure, omitted
structure and model family. They are not automatic permission to delete rows or
switch models.

## Ordered-series diagnostics

```bio
let ordered = stat.time_series_diagnostics(
    col(morley, "Speed"), {max_lag: 5})
println("trend per observation " +
        str(round(ordered.trend_per_observation, 3)))
println("lag-1 autocorrelation " +
        str(round(ordered.autocorrelations[0].autocorrelation, 3)))
println("Ljung-Box p " + str(round(ordered.ljung_box_p_value, 7)))
```

```text
trend per observation -0.929
lag-1 autocorrelation 0.535
Ljung-Box p 0.0000048
```

This detects ordered structure. Read it carefully, though: these 100 values are
five experiments laid end to end, so part of this autocorrelation is simply the
experiments differing from one another — the same structure the random-intercept
recipe above described as clusters. Before calling a series autocorrelated,
check whether a grouping variable already explains it.

BioLang does not currently fit a supported
ARIMA, state-space or interrupted-time-series model.

## Propensity score: only the first step

A propensity score models treatment assignment. Estimating it is not the same
as producing a causal estimate.

```bio
let cars = data.load("mtcars")
let assignment = stat.glm_diagnostics(
    table({mpg: col(cars, "mpg"), weight: col(cars, "wt")}),
    col(cars, "am"), {family: "binomial"})
println("assignment model converged " + str(assignment.converged))
println("Brier score " + str(round(assignment.brier_score, 3)))
```

```text
assignment model converged true
Brier score 0.072
```

This historical car table is only a mechanics example. A real propensity
workflow must define treatment timing, use pre-treatment confounders, inspect
overlap and balance, choose matching/weighting, estimate the outcome contrast,
and use suitable uncertainty. Those later steps are not a supported BioLang
workflow today; use specialist software rather than inventing them from this
score.

## Methods deliberately not imitated

Ordinal/multinomial regression, production decision trees/forests/boosting,
ARIMA/intervention fitting, complete propensity matching/weighting, and several
specialist differential-expression/enrichment workflows are not recreated as
short teaching algorithms. Their edge cases and inference are the method. See
the [capability map](../capability-map.md) for supported domain packages and
honest hand-off guidance.
