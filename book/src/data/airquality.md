# airquality

Daily air quality in New York, May to September 1973, with missing values

**153 rows, 6 columns.** 44 missing values, kept as recorded.

```bio,norun
import "statdata" as data

let airquality = data.load("airquality")
```

## Columns

| Column | Type | Range or values | Missing |
|---|---|---|---:|
| `Ozone` | number | 1 to 168, mean 42.129 | 37 |
| `Solar.R` | number | 7 to 334, mean 185.932 | 7 |
| `Wind` | number | 1.7 to 20.7, mean 9.958 | 0 |
| `Temp` | number | 56 to 97, mean 77.882 | 0 |
| `Month` | number | 5 to 9, mean 6.993 | 0 |
| `Day` | number | 1 to 31, mean 15.804 | 0 |

## First rows

| Ozone | Solar.R | Wind | Temp | Month | Day |
|---|---|---|---|---|---|
| 41 | 190 | 7.4 | 67 | 5 | 1 |
| 36 | 118 | 8 | 72 | 5 | 2 |
| 12 | 149 | 12.6 | 74 | 5 | 3 |
| 18 | 313 | 11.5 | 62 | 5 | 4 |
| *(missing)* | *(missing)* | 14.3 | 56 | 5 | 5 |

## Source

Chambers, J. M. et al. (1983). Graphical Methods for Data Analysis. Via R datasets::airquality.

Used exactly as published; no reshaping.
