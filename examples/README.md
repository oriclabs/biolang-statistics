# Examples

Every chapter's code, ready to run. **Generated** by
`node scripts/build-examples.mjs` from the book itself -- edit the chapter,
not these files.

```bash
bl run examples/ch04-centre.bl
```

The `.bl.md` files are the same code with the chapter's prose around it.
The BioLang workbench opens a folder of `.bl` and `.bl.md` files directly,
so pointing it at this directory gives you the whole book as a workspace
with the datasets already resolvable.

Run from the repository root, or set `BIOLANG_STATDATA` so the `statdata`
package can find its CSVs. See [Setup](../book/src/appendix-setup.md).

| Example | Chapter |
|---|---|
| `agreement-and-reliability.bl` | Agreement, reliability and measurement quality |
| `computational-statistics.bl` | Likelihood and Bayesian reasoning |
| `diagnostic-testing-and-screening.bl` | Diagnostic tests and screening decisions |
| `effect-sizes-and-clinical-meaning.bl` | Effect size: how large is the difference? |
| `epidemiology-frequency-impact.bl` | Epidemiological frequency and impact |
| `estimation-power-multiplicity.bl` | Estimation, power and many questions |
| `evidence-synthesis.bl` | Meta-analysis and evidence synthesis |
| `executable-recipes.bl` | Executable advanced recipes |
| `missingness-and-measurement.bl` | Missing data and measurement quality |
| `model-diagnostics-and-comparison.bl` | Model diagnostics and comparison |
| `multivariate-and-learning.bl` | Multivariate structure and statistical learning |
| `regression-and-glms.bl` | Regression, interactions and generalised models |
| `sample-size-planning.bl` | Planning sample size before collecting data |
| `survival-analysis-in-practice.bl` | Survival analysis in practice |
| `ch01-what-statistics-is-for.bl` | 1. What statistics is for |
| `ch02-kinds-of-data.bl` | 2. Kinds of data |
| `ch03-looking-at-data.bl` | 3. Looking at data |
| `ch04-centre.bl` | 4. The centre |
| `ch05-spread.bl` | 5. Spread and position |
| `ch06-shape-and-outliers.bl` | 6. Shape, skew and outliers |
| `ch07-transformations.bl` | 7. Transformations and standardising |
| `ch08-probability.bl` | 8. Probability, the parts you need |
| `ch09-distributions.bl` | 9. The distributions worth knowing |
| `ch10-sampling.bl` | 10. Samples, and how much they wobble |
| `ch11-confidence-intervals.bl` | 11. Confidence intervals |
| `ch12-tests-and-p-values.bl` | 12. Tests and p-values |
| `ch13-comparing-groups.bl` | 13. Comparing groups |
| `ch14-counts-and-tables.bl` | 14. Counts and tables |
| `ch15-correlation-and-regression.bl` | 15. Correlation and regression |
| `ch16-first-analysis.bl` | 16. A first analysis, from question to report |
| `t01-look.bl` | Lesson 1: Load something and look at it |
| `t02-centre.bl` | Lesson 2: The centre that lies |
| `t03-spread.bl` | Lesson 3: One bad keystroke |
| `t04-uncertainty.bl` | Lesson 4: Your answer would have wobbled |
| `t05-pvalues.bl` | Lesson 5: Ask for a p-value |
| `t06-compare.bl` | Lesson 6: Compare two groups properly |
| `w01-paired-clinical.bl` | Workshop 1: a paired clinical comparison |
| `w02-agriculture.bl` | Workshop 2: choosing among agricultural treatments |
| `w03-composition.bl` | Workshop 3: when the population total reverses |
| `w04-environment.bl` | Workshop 4: environmental monitoring with missing days |
| `w05-risk.bl` | Workshop 5: communicating risk from a table |
| `w06-measurement.bl` | Workshop 6: finding measurement drift |
| `w07-prediction.bl` | Workshop 7: prediction that has not really been validated |
| `w08-misleading-model.bl` | Workshop 8: a model that passes numerically and fails visually |
| `w09-screening.bl` | Workshop 9: deciding whether a screening programme helps |
| `w10-survey-survival.bl` | Workshop 10: surveys and survival studies |
| `w11-high-dimensional.bl` | Workshop 11: genomics and single-cell studies |
| `w13-real-survival.bl` | Workshop 13: survival with real patient follow-up |
| `w14-real-diagnostic.bl` | Workshop 14: choosing a diagnostic threshold |
| `w15-real-agreement.bl` | Workshop 15: agreement between laboratories |
| `w16-real-meta-analysis.bl` | Workshop 16: combining vaccine trials |
| `w17-real-regression.bl` | Workshop 17: predicting the next eruption |
| `w18-not-significant.bl` | Workshop 18: a result that is not significant |
| `w19-larger-table.bl` | Workshop 19: a table with more than four cells |
