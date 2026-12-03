# titanic

Survival of Titanic passengers and crew by class, sex and age

**32 rows, 5 columns.** No missing values.

```bio,norun
import "statdata" as data

let titanic = data.load("titanic")
```

**Used in:** [Chapter 2. Kinds of data](../ch02-kinds-of-data.md), [Chapter 8. Probability, the parts you need](../ch08-probability.md), [Chapter 14. Counts and tables](../ch14-counts-and-tables.md), [Workshop 5: communicating risk from a table](../workshops/w05-risk.md).

## Columns

| Column | What it records | Unit | Type | Range or values | Missing |
|---|---|---|---|---|---:|
| `Class` | Passenger class, or crew | — | category | `1st`, `2nd`, `3rd`, `Crew` | 0 |
| `Sex` | Sex of the person, as recorded | — | category | `Male`, `Female` | 0 |
| `Age` | Child or adult | — | category | `Child`, `Adult` | 0 |
| `Survived` | Whether the person survived the sinking | — | category | `No`, `Yes` | 0 |
| `Freq` | Number of people with this combination of class, sex, age and survival | people | number | 0 to 670, mean 68.781 | 0 |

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
