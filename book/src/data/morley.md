# morley

Michelson's 1879 speed-of-light measurements (km/s less 299000)

**100 rows, 3 columns.** No missing values.

```bio,norun
import "statdata" as data

let morley = data.load("morley")
```

## Columns

| Column | Type | Range or values | Missing |
|---|---|---|---:|
| `Expt` | number | 1 to 5, mean 3 | 0 |
| `Run` | number | 1 to 20, mean 10.5 | 0 |
| `Speed` | number | 620 to 1070, mean 852.4 | 0 |

## First rows

| Expt | Run | Speed |
|---|---|---|
| 1 | 1 | 850 |
| 1 | 2 | 740 |
| 1 | 3 | 900 |
| 1 | 4 | 1070 |
| 1 | 5 | 930 |

## Source

Michelson, A. A. (1882). Experimental determination of the velocity of light. Via R datasets::morley.

Used exactly as published; no reshaping.
