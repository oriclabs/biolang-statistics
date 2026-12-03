# bcg

Thirteen trials of BCG vaccination against tuberculosis

**13 rows, 7 columns.** No missing values.

```bio,norun
import "statdata" as data

let bcg = data.load("bcg")
```

**Used in:** [Workshop 16: combining vaccine trials](../workshops/w16-real-meta-analysis.md).

## Columns

| Column | What it records | Unit | Type | Range or values | Missing |
|---|---|---|---|---|---:|
| `trial` | Trial number, 1 to 13 | — | code | 1 to 13 | 0 |
| `author` | Authors of the trial report | — | category | 11 distinct values | 0 |
| `year` | Year the trial report was published | — | code | 1948 to 1980 | 0 |
| `treated_cases` | Vaccinated people who developed tuberculosis | people | number | 3 to 505, mean 81.923 | 0 |
| `treated_non_cases` | Vaccinated people who did not develop tuberculosis | people | number | 119 to 87886, mean 14615.308 | 0 |
| `control_cases` | Unvaccinated people who developed tuberculosis | people | number | 3 to 499, mean 116.154 | 0 |
| `control_non_cases` | Unvaccinated people who did not develop tuberculosis | people | number | 128 to 87892, mean 12674.846 | 0 |

A *code* is a number used as a label, such as a patient number or a month, so
no mean is given for it.

## First rows

| trial | author | year | treated_cases | treated_non_cases | control_cases | control_non_cases |
|---|---|---|---|---|---|---|
| 1 | Aronson | 1948 | 4 | 119 | 11 | 128 |
| 2 | Ferguson and Simes | 1949 | 6 | 300 | 29 | 274 |
| 3 | Rosenthal et al. | 1960 | 3 | 228 | 11 | 209 |
| 4 | Hart and Sutherland | 1977 | 62 | 13536 | 248 | 12619 |
| 5 | Frimodt-Moller et al. | 1973 | 33 | 5036 | 47 | 5761 |

## Source

Colditz, G. A. et al. (1994). Efficacy of BCG vaccine in the prevention of tuberculosis. JAMA 271, 698-702. Trial table distributed as metafor::dat.colditz1994 (formerly dat.bcg).

**Reshaped:** published trial 2x2 counts given descriptive column names. Nothing else was changed.
