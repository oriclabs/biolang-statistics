# Statistics workshop workbooks

These nineteen `.bln` files are executable companions to the practical
workshops in *Statistics, Plainly*. The book explains the ideas; a workbook
lets you change the data or assumptions and immediately see what changes.

Open a workbook in the local browser editor:

```powershell
bl notebook serve workbooks/w01-paired-clinical.bln
```

You can also open [biolang.dev/notebook](https://biolang.dev/notebook/), choose
a downloaded `.bln` file, and run it without installing BioLang. The page
downloads the small `statdata` bundle only when a workbook imports it.

Or run it from beginning to end in a terminal:

```powershell
bl notebook workbooks/w01-paired-clinical.bln
```

Native CLI commands should run from the repository root so BioLang can find
`packages/statdata`. An installed release also needs the `statistics`
package for advanced exercises; use `bl install statistics` when it is not
already bundled.

`w12-bring-your-own.bln` contains a skipped template cell. Replace its file
and column names, remove `# @skip`, and then run it. The other fifteen
workbooks use bundled data or transparent teaching scenarios.

The workbooks are generated from the book chapters. Do not edit them
directly; change `book/src/workshops/` and run
`node scripts/build-workbooks.mjs`.

| Workbook | Problem |
|---|---|
| [w01-paired-clinical.bln](w01-paired-clinical.bln) | Workshop 1: a paired clinical comparison |
| [w02-agriculture.bln](w02-agriculture.bln) | Workshop 2: choosing among agricultural treatments |
| [w03-composition.bln](w03-composition.bln) | Workshop 3: when the population total reverses |
| [w04-environment.bln](w04-environment.bln) | Workshop 4: environmental monitoring with missing days |
| [w05-risk.bln](w05-risk.bln) | Workshop 5: communicating risk from a table |
| [w06-measurement.bln](w06-measurement.bln) | Workshop 6: finding measurement drift |
| [w07-prediction.bln](w07-prediction.bln) | Workshop 7: prediction that has not really been validated |
| [w08-misleading-model.bln](w08-misleading-model.bln) | Workshop 8: a model that passes numerically and fails visually |
| [w09-screening.bln](w09-screening.bln) | Workshop 9: deciding whether a screening programme helps |
| [w10-survey-survival.bln](w10-survey-survival.bln) | Workshop 10: surveys and survival studies |
| [w11-high-dimensional.bln](w11-high-dimensional.bln) | Workshop 11: genomics and single-cell studies |
| [w12-bring-your-own.bln](w12-bring-your-own.bln) | Workshop 12: bring your own data |
| [w13-real-survival.bln](w13-real-survival.bln) | Workshop 13: survival with real patient follow-up |
| [w14-real-diagnostic.bln](w14-real-diagnostic.bln) | Workshop 14: choosing a diagnostic threshold |
| [w15-real-agreement.bln](w15-real-agreement.bln) | Workshop 15: agreement between laboratories |
| [w16-real-meta-analysis.bln](w16-real-meta-analysis.bln) | Workshop 16: combining vaccine trials |
| [w17-real-regression.bln](w17-real-regression.bln) | Workshop 17: predicting the next eruption |
| [w18-not-significant.bln](w18-not-significant.bln) | Workshop 18: a result that is not significant |
| [w19-larger-table.bln](w19-larger-table.bln) | Workshop 19: a table with more than four cells |
