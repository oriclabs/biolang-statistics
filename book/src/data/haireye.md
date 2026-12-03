# haireye

Hair and eye colour of statistics students, by sex

**32 rows, 4 columns.** No missing values.

```bio,norun
import "statdata" as data

let haireye = data.load("haireye")
```

**Used in:** [Chapter 2. Kinds of data](../ch02-kinds-of-data.md), [Workshop 19: a table with more than four cells](../workshops/w19-larger-table.md).

## Columns

| Column | What it records | Unit | Type | Range or values | Missing |
|---|---|---|---|---|---:|
| `Hair` | Hair colour | — | category | `Black`, `Brown`, `Red`, `Blond` | 0 |
| `Eye` | Eye colour | — | category | `Brown`, `Blue`, `Hazel`, `Green` | 0 |
| `Sex` | Sex of the student. The original survey published only hair by eye colour; R's documentation says the split by sex was added later (Friendly, 1992) for teaching | — | category | `Male`, `Female` | 0 |
| `Freq` | Number of students with this combination of hair colour, eye colour and sex | students | number | 2 to 66, mean 18.5 | 0 |

## First rows

| Hair | Eye | Sex | Freq |
|---|---|---|---|
| Black | Brown | Male | 32 |
| Brown | Brown | Male | 53 |
| Red | Brown | Male | 10 |
| Blond | Brown | Male | 3 |
| Black | Blue | Male | 11 |

## Source

Snee, R. D. (1974). The American Statistician 28, 9-12. Via R datasets::HairEyeColor.

**Reshaped:** 3-way contingency table flattened to one row per cell with Freq. Nothing else was changed.
