# lung

Survival of 228 patients with advanced lung cancer

**228 rows, 10 columns.** 67 missing values, kept as recorded.

```bio,norun
import "statdata" as data

let lung = data.load("lung")
```

## Columns

| Column | Type | Range or values | Missing |
|---|---|---|---:|
| `inst` | number | 1 to 33, mean 11.088 | 1 |
| `time` | number | 5 to 1022, mean 305.232 | 0 |
| `age` | number | 39 to 82, mean 62.447 | 0 |
| `sex` | category | `male`, `female` | 0 |
| `ph.ecog` | number | 0 to 3, mean 0.952 | 1 |
| `ph.karno` | number | 50 to 100, mean 81.938 | 1 |
| `pat.karno` | number | 30 to 100, mean 79.956 | 3 |
| `meal.cal` | number | 96 to 2600, mean 928.779 | 47 |
| `wt.loss` | number | -24 to 68, mean 9.832 | 14 |
| `event` | number | 0 to 1, mean 0.724 | 0 |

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
