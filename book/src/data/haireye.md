# haireye

Hair and eye colour of statistics students, by sex

**32 rows, 4 columns.** No missing values.

```bio,norun
import "statdata" as data

let haireye = data.load("haireye")
```

## Columns

| Column | Type | Range or values | Missing |
|---|---|---|---:|
| `Hair` | category | `Black`, `Brown`, `Red`, `Blond` | 0 |
| `Eye` | category | `Brown`, `Blue`, `Hazel`, `Green` | 0 |
| `Sex` | category | `Male`, `Female` | 0 |
| `Freq` | number | 2 to 66, mean 18.5 | 0 |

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
