# Workshop 12: bring your own data

<div class="plainly">

**Problem.** Turn an unfamiliar table into a reproducible analysis without
starting from the software’s test menu.

</div>

**Read first:** [chapter 16](../ch16-first-analysis.md), which walks one
analysis from question to report, and [chapter 2](../ch02-kinds-of-data.md) for
kinds of variable.

## 1. Briefing

Write one decision sentence before opening the file:

> Among **[target population]**, estimate/compare/predict **[outcome]** using
> **[design and time frame]** so that **[decision or scientific use]** can be made.

If those blanks cannot be filled, calculation should wait.

## 2. Units and design

Complete this table:

| Item | Your answer |
|---|---|
| One row represents | |
| Independent experimental/sampling unit | |
| Repeated, paired or clustered identifier | |
| Outcome and unit | |
| Main comparison or predictor | |
| Potential confounders fixed before analysis | |
| Target population | |
| Sampling or assignment mechanism | |
| Missingness and censoring meanings | |

## 3. Look first

Use the [plot atlas](../plot-atlas.md) and record—not merely view—the answers:

- What shape, groups, gaps or unusual observations are visible?
- Does spread change with centre or prediction?
- Are time, site or batch aligned with the apparent effect?
- Are zeros, limits and missing values distinguishable?
- What observation most strongly challenges your first explanation?

## 4. Analyse

The template uses confirmed BioLang table and plotting functions. Replace names
with fields that actually exist in your file.

```bio,norun
let d = read_csv("study.csv")
println("rows " + str(nrow(d)) + ", columns " + str(ncol(d)))
println(colnames(d))
glimpse(d)

let outcome = filter(col(d, "outcome"), |v| v != nil and v != "")
println("outcome observed " + str(len(outcome)))
println(summary(outcome))
histogram(outcome, {title: "Outcome before exclusions"})
println(value_counts(d, "group"))
```

Then use the [method map](../method-map.md). State the estimand before the
method—for example, mean difference, median difference, risk difference,
regression slope, correlation, prediction error or survival probability.

## 5. Decision

Write two conclusions:

1. **Statistical:** estimate, interval, sample size and any test result.
2. **Practical:** whether the effect is large enough, which costs or harms matter,
   and what evidence would change the decision.

“Not statistically significant” is not a decision. It may mean an effect near
zero, an imprecise study, a noisy outcome or a design that cannot answer the
question.

## 6. Challenge the conclusion

Run at least one meaningful sensitivity analysis:

- disputed cases included versus excluded;
- raw versus justified transformed scale;
- complete cases versus a defensible missing-data approach;
- Student versus Welch when spread and group size differ;
- adjusted versus unadjusted confounder model;
- alternative cluster, threshold or feature-selection settings;
- internal versus external validation.

If the conclusion changes, report that dependence rather than selecting the
version you prefer.

## 7. Report

Use this compact structure:

> **Question and design.** [Population, units, comparison and collection.]  
> **Data quality.** [Rows, missingness, exclusions, batches and limitations.]  
> **Result.** [Effect in real units, interval, n and plot-supported shape.]  
> **Interpretation.** [Practical meaning; what is not established.]  
> **Sensitivity.** [Which reasonable choices changed or preserved the answer.]  
> **Reproducibility.** [Data source, BioLang version, script, seed and backend.]

Finish with the [first-analysis checklist](../ch16-first-analysis.md) and
[validation appendix](../appendix-validation.md).
