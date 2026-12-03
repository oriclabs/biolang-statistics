# lung

Survival of 228 patients with advanced lung cancer

**228 rows, 10 columns.** 67 missing values, kept as recorded.

```bio,norun
import "statdata" as data

let lung = data.load("lung")
```

**Used in:** [Workshop 13: survival with real patient follow-up](../workshops/w13-real-survival.md), [Survival analysis in practice](../advanced/survival-analysis-in-practice.md).

## Columns

| Column | What it records | Unit | Type | Range or values | Missing |
|---|---|---|---|---|---:|
| `inst` | Code of the institution that enrolled the patient | — | code | 1 to 33 | 1 |
| `time` | Follow-up time: to death if `event` is 1, to the last contact if `event` is 0 | days | number | 5 to 1022, mean 305.232 | 0 |
| `age` | Age of the patient | years | number | 39 to 82, mean 62.447 | 0 |
| `sex` | Sex of the patient (coded 1 for male and 2 for female in the R original) | — | category | `male`, `female` | 0 |
| `ph.ecog` | ECOG performance score rated by the physician: 0 is no symptoms, higher is worse, 4 is confined to bed | score, 0 to 4 | number | 0 to 3, mean 0.952 | 1 |
| `ph.karno` | Karnofsky performance score rated by the physician: 0 is worst, 100 is best | score, 0 to 100 | number | 50 to 100, mean 81.938 | 1 |
| `pat.karno` | Karnofsky performance score rated by the patient | score, 0 to 100 | number | 30 to 100, mean 79.956 | 3 |
| `meal.cal` | Calories consumed at meals | calories | number | 96 to 2600, mean 928.779 | 47 |
| `wt.loss` | Weight lost in the last six months; a negative value is a gain | pounds | number | -24 to 68, mean 9.832 | 14 |
| `event` | 1 if the death was observed, 0 if the patient was alive at the last contact (censored). The R original codes these 2 and 1 in a column called `status` | — | code | `0`, `1` | 0 |

A *code* is a number used as a label, such as a patient number or a month, so
no mean is given for it.

## First rows

| inst | time | age | sex | ph.ecog | ph.karno | pat.karno | meal.cal | wt.loss | event |
|---|---|---|---|---|---|---|---|---|---|
| 3 | 306 | 74 | male | 1 | 90 | 100 | 1175 | *(missing)* | 1 |
| 3 | 455 | 68 | male | 0 | 90 | 90 | 1225 | 15 | 1 |
| 3 | 1010 | 56 | male | 0 | 90 | 90 | *(missing)* | 15 | 0 |
| 5 | 210 | 57 | male | 1 | 90 | 60 | 1150 | 11 | 1 |
| 1 | 883 | 60 | male | 0 | 100 | 90 | *(missing)* | 0 | 1 |

## Source

Loprinzi, C. L. et al. (1994). Prospective evaluation of prognostic variables from patient-completed questionnaires. Journal of Clinical Oncology 12(3), 601-607. Via survival::lung.

**Reshaped:** status 1/2 recoded to event 0/1; sex 1/2 labelled female/male. Nothing else was changed.
