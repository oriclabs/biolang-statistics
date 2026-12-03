# ToothGrowth

Guinea pig odontoblast length by vitamin C dose and delivery method

**60 rows, 3 columns.** No missing values.

```bio,norun
import "statdata" as data

let toothgrowth = data.load("ToothGrowth")
```

**Used in:** [Chapter 2. Kinds of data](../ch02-kinds-of-data.md), [Executable advanced recipes](../advanced/executable-recipes.md).

## Columns

| Column | What it records | Unit | Type | Range or values | Missing |
|---|---|---|---|---|---:|
| `len` | Length of the odontoblasts (the cells responsible for tooth growth) in one guinea pig | not stated in the R documentation | number | 4.2 to 33.9, mean 18.813 | 0 |
| `supp` | How the vitamin C was given: `VC` is ascorbic acid, `OJ` is orange juice | — | category | `VC`, `OJ` | 0 |
| `dose` | Daily dose of vitamin C; only three doses were used | milligrams per day | number | 0.5 to 2, mean 1.167 | 0 |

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
