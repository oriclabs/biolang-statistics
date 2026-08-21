# ToothGrowth

Guinea pig odontoblast length by vitamin C dose and delivery method

**60 rows, 3 columns.** No missing values.

```bio,norun
import "statdata" as data

let toothgrowth = data.load("ToothGrowth")
```

## Columns

| Column | Type | Range or values | Missing |
|---|---|---|---:|
| `len` | number | 4.2 to 33.9, mean 18.813 | 0 |
| `supp` | category | `VC`, `OJ` | 0 |
| `dose` | number | 0.5 to 2, mean 1.167 | 0 |

## First rows

| len | supp | dose |
|---|---|---|
| 4.2 | VC | 0.5 |
| 11.5 | VC | 0.5 |
| 7.3 | VC | 0.5 |
| 5.8 | VC | 0.5 |
| 6.4 | VC | 0.5 |

## Source

Crampton, E. W. (1947). Journal of Nutrition 33(5), 491-504. Via R datasets::ToothGrowth.

Used exactly as published; no reshaping.
