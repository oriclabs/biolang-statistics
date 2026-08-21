# sleep

Extra hours of sleep on two drugs, ten patients, paired

**20 rows, 3 columns.** No missing values.

```bio,norun
import "statdata" as data

let sleep = data.load("sleep")
```

## Columns

| Column | Type | Range or values | Missing |
|---|---|---|---:|
| `extra` | number | -1.6 to 5.5, mean 1.54 | 0 |
| `group` | number | 1 to 2, mean 1.5 | 0 |
| `ID` | number | 1 to 10, mean 5.5 | 0 |

## First rows

| extra | group | ID |
|---|---|---|
| 0.7 | 1 | 1 |
| -1.6 | 1 | 2 |
| -0.2 | 1 | 3 |
| -1.2 | 1 | 4 |
| -0.1 | 1 | 5 |

## Source

Cushny, A. R. and Peebles, A. R. (1905), used by Student (1908), The probable error of a mean. Biometrika 6, 1-25. Via R datasets::sleep.

Used exactly as published; no reshaping.
