# anscombe

Anscombe's quartet: four constructed x/y pairs with identical summaries

**11 rows, 8 columns.** No missing values.

```bio,norun
import "statdata" as data

let anscombe = data.load("anscombe")
```

## Columns

| Column | Type | Range or values | Missing |
|---|---|---|---:|
| `x1` | number | 4 to 14, mean 9 | 0 |
| `x2` | number | 4 to 14, mean 9 | 0 |
| `x3` | number | 4 to 14, mean 9 | 0 |
| `x4` | number | 8 to 19, mean 9 | 0 |
| `y1` | number | 4.26 to 10.84, mean 7.501 | 0 |
| `y2` | number | 3.1 to 9.26, mean 7.501 | 0 |
| `y3` | number | 5.39 to 12.74, mean 7.5 | 0 |
| `y4` | number | 5.25 to 12.5, mean 7.501 | 0 |

## First rows

| x1 | x2 | x3 | x4 | y1 | y2 | y3 | y4 |
|---|---|---|---|---|---|---|---|
| 10 | 10 | 10 | 8 | 8.04 | 9.14 | 7.46 | 6.58 |
| 8 | 8 | 8 | 8 | 6.95 | 8.14 | 6.77 | 5.76 |
| 13 | 13 | 13 | 8 | 7.58 | 8.74 | 12.74 | 7.71 |
| 9 | 9 | 9 | 8 | 8.81 | 8.77 | 7.11 | 8.84 |
| 11 | 11 | 11 | 8 | 8.33 | 9.26 | 7.81 | 8.47 |

## Source

Anscombe, F. J. (1973). Graphs in statistical analysis. The American Statistician 27, 17-21. Via R datasets::anscombe.

**Reshaped:** CONSTRUCTED, not measured -- built to have matching summary statistics. Nothing else was changed.
