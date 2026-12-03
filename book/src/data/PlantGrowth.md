# PlantGrowth

Dried plant weight under a control and two treatments

**30 rows, 2 columns.** No missing values.

```bio,norun
import "statdata" as data

let plantgrowth = data.load("PlantGrowth")
```

**Used in:** [Chapter 1. What statistics is for](../ch01-what-statistics-is-for.md), [Chapter 5. Spread and position](../ch05-spread.md), [Chapter 11. Confidence intervals](../ch11-confidence-intervals.md), [Chapter 13. Comparing groups](../ch13-comparing-groups.md), [Workshop 2: choosing among agricultural treatments](../workshops/w02-agriculture.md), [Workshop 18: a result that is not significant](../workshops/w18-not-significant.md).

## Columns

| Column | What it records | Unit | Type | Range or values | Missing |
|---|---|---|---|---|---:|
| `weight` | Dried weight of one plant, the yield of the experiment | not stated in the R documentation | number | 3.59 to 6.31, mean 5.073 | 0 |
| `group` | Growing condition: `ctrl` is the control, `trt1` and `trt2` are the two treatments | — | category | `ctrl`, `trt1`, `trt2` | 0 |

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
