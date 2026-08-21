# titanic

Survival of Titanic passengers and crew by class, sex and age

**32 rows, 5 columns.** No missing values.

```bio,norun
import "statdata" as data

let titanic = data.load("titanic")
```

## Columns

| Column | Type | Range or values | Missing |
|---|---|---|---:|
| `Class` | category | `1st`, `2nd`, `3rd`, `Crew` | 0 |
| `Sex` | category | `Male`, `Female` | 0 |
| `Age` | category | `Child`, `Adult` | 0 |
| `Survived` | category | `No`, `Yes` | 0 |
| `Freq` | number | 0 to 670, mean 68.781 | 0 |

## First rows

| Class | Sex | Age | Survived | Freq |
|---|---|---|---|---|
| 1st | Male | Child | No | 0 |
| 2nd | Male | Child | No | 0 |
| 3rd | Male | Child | No | 35 |
| Crew | Male | Child | No | 0 |
| 1st | Female | Child | No | 0 |

## Source

British Board of Trade (1990) inquiry report. Via R datasets::Titanic.

**Reshaped:** 4-way contingency table flattened to one row per cell with Freq. Nothing else was changed.
