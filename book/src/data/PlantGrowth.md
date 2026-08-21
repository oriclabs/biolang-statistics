# PlantGrowth

Dried plant weight under a control and two treatments

**30 rows, 2 columns.** No missing values.

```bio,norun
import "statdata" as data

let plantgrowth = data.load("PlantGrowth")
```

## Columns

| Column | Type | Range or values | Missing |
|---|---|---|---:|
| `weight` | number | 3.59 to 6.31, mean 5.073 | 0 |
| `group` | category | `ctrl`, `trt1`, `trt2` | 0 |

## First rows

| weight | group |
|---|---|
| 4.17 | ctrl |
| 5.58 | ctrl |
| 5.18 | ctrl |
| 6.11 | ctrl |
| 4.5 | ctrl |

## Source

Dobson, A. J. (1983). An Introduction to Statistical Modelling. Via R datasets::PlantGrowth.

Used exactly as published; no reshaping.
