# berkeley

Berkeley graduate admissions by department and sex, autumn 1973

**24 rows, 4 columns.** No missing values.

```bio,norun
import "statdata" as data

let berkeley = data.load("berkeley")
```

**Used in:** [Chapter 14. Counts and tables](../ch14-counts-and-tables.md), [Workshop 3: when the population total reverses](../workshops/w03-composition.md).

## Columns

| Column | What it records | Unit | Type | Range or values | Missing |
|---|---|---|---|---|---:|
| `Admit` | Decision on the application | — | category | `Admitted`, `Rejected` | 0 |
| `Gender` | Sex of the applicant, as recorded | — | category | `Male`, `Female` | 0 |
| `Dept` | Department applied to: the six largest, labelled A to F | — | category | `A`, `B`, `C`, `D`, `E`, `F` | 0 |
| `Freq` | Number of applicants with this combination of decision, sex and department | applicants | number | 8 to 512, mean 188.583 | 0 |

## First rows

| Admit | Gender | Dept | Freq |
|---|---|---|---|
| Admitted | Male | A | 512 |
| Rejected | Male | A | 313 |
| Admitted | Female | A | 89 |
| Rejected | Female | A | 19 |
| Admitted | Male | B | 353 |

## Source

Bickel, P. J., Hammel, E. A. and O'Connell, J. W. (1975). Sex bias in graduate admissions: data from Berkeley. Science 187, 398-404. Via R datasets::UCBAdmissions.

**Reshaped:** 3-way contingency table flattened to one row per cell with Freq. Nothing else was changed.
