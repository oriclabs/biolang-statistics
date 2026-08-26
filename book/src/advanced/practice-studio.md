# Advanced practice studio

These exercises practise decisions rather than function names. For each one,
write four short lines before opening the answer: **unit**, **target**, **first
picture**, and **largest threat**.

## Spot the error

1. A trial reports p = 0.03 but no group means, effect size or interval. What is
   impossible to judge?
2. Two instruments correlate at 0.99, so the new one is declared interchangeable.
   What plot and prior decision are missing?
3. A Cox model reports HR = 2.0 and says the median survival time is halved.
   Why does that not follow automatically?
4. A meta-analysis pools 40 estimates from 12 papers as 40 independent studies.
   What dependence was ignored?
5. A classifier imputes, scales and selects variables before cross-validation.
   Where is leakage?
6. A cluster trial calculates power using the participant count as if every row
   were independent. What quantity must enter the inflation?

<details><summary>Answers</summary>

1. Magnitude, practical importance and precision. The p-value does not supply
   any of them.
2. Plot paired difference against paired mean and prespecify acceptable limits
   in the measurement's units.
3. A hazard ratio compares instantaneous hazards under model assumptions; it is
   not generally a ratio of survival times or risks.
4. Estimates from the same participants/paper can share data and errors. Use a
   multilevel/multivariate approach or a justified study-level choice.
5. The held-out folds influenced every preprocessing and selection step. The
   whole pipeline must be refitted inside each training fold.
6. Average cluster size and intraclass correlation, with unequal cluster sizes
   considered where relevant.

</details>

## Choose among plausible methods

For each scenario, more than one method may be defensible. State what fact would
make you change route.

| Scenario | Reasonable start | A fact that changes it |
|---|---|---|
| Numeric outcome, treatment plus baseline value | ANCOVA-style regression | Repeated visits or site clustering requires dependent-data structure |
| Three ordered disease stages as outcome | Ordinal regression | Non-proportional odds or unordered categories suggests a different model |
| Number of infections per person-year | Poisson with exposure offset | Overdispersion, repeated people or excess structural zeros |
| Before/after data in the same patient | Paired difference/model | A control group changes the target toward difference-in-differences |
| Time to relapse with treatment group | Kaplan-Meier/log-rank for unadjusted comparison | Confounder adjustment, competing death or non-proportional hazards |
| New biomarker score and binary disease | ROC plus threshold-specific table | Clinical harms and prevalence determine threshold usefulness |
| Many genes in two groups | Count-aware differential expression plus FDR | Paired samples, batches, compositional shifts or pseudoreplication |

## Read a plot before its caption

1. A residual-versus-fitted plot bends upward. Name two possible responses and
   one response that would be unjustified.
2. A Q-Q plot follows the line except at the largest three values. What should
   you inspect before selecting a robust method?
3. A Kaplan-Meier tail has two patients at risk. What should happen to the
   confidence band and your language?
4. A forest plot has estimates on both sides of no effect and a narrow pooled
   diamond. What can the diamond hide?
5. A Bland-Altman plot fans outward with the pair mean. Why can constant limits
   mislead?

<details><summary>Answers</summary>

1. Consider a justified nonlinear term/transformation or a model with a more
   suitable mean structure. Deleting rows merely to straighten the plot is not
   justified.
2. Source records, units, subgroup/batch membership, influence on the target,
   and whether the tail is a real mixture or error.
3. The band should widen and the report should say the tail is weakly supported.
4. Heterogeneity, incompatible designs, influential large studies and an
   average that applies to no real setting.
5. Difference variability depends on magnitude; log ratios, percentage limits
   or a variance model may fit the measurement process better.

</details>

## Interpret without overclaiming

Rewrite each claim:

- “There was no difference (p = 0.24).”
- “The test is 95% accurate.”
- “Age causes higher mortality because its Cox p-value is small.”
- “The random forest discovered the important genes.”

<details><summary>Possible rewrites</summary>

- “The estimated difference was X with a 95% interval from L to U; these data
  remain compatible with [state practically relevant effects].”
- Name the metric, population, threshold, reference standard, uncertainty and
  validation cohort; “accuracy” alone is incomplete.
- “Older age was associated with a higher fitted hazard in this observational
  model; causal interpretation requires additional design assumptions.”
- “These variables improved held-out prediction under this pipeline; correlated
  features and selection instability prevent a unique causal interpretation.”

</details>

Return to the [method map](../method-map.md) or use the
[reporting checklist](../reporting-checklist.md) on one of your own analyses.

