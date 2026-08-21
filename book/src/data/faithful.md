# faithful

Old Faithful eruption duration and waiting time (minutes)

**272 rows, 2 columns.** No missing values.

```bio,norun
import "statdata" as data

let faithful = data.load("faithful")
```

## Columns

| Column | Type | Range or values | Missing |
|---|---|---|---:|
| `eruptions` | number | 1.6 to 5.1, mean 3.488 | 0 |
| `waiting` | number | 43 to 96, mean 70.897 | 0 |

## First rows

| eruptions | waiting |
|---|---|
| 3.6 | 79 |
| 1.8 | 54 |
| 3.333 | 74 |
| 2.283 | 62 |
| 4.533 | 85 |

## Source

Azzalini, A. and Bowman, A. W. (1990). A look at some data on the Old Faithful geyser. Applied Statistics 39, 357-365. Via R datasets::faithful.

Used exactly as published; no reshaping.
