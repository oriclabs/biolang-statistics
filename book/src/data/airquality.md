# airquality

Daily air quality in New York, May to September 1973, with missing values

**153 rows, 6 columns.** 44 missing values, kept as recorded.

```bio,norun
import "statdata" as data

let airquality = data.load("airquality")
```

**Used in:** [Chapter 1. What statistics is for](../ch01-what-statistics-is-for.md), [Chapter 4. The centre](../ch04-centre.md), [Chapter 5. Spread and position](../ch05-spread.md), [Chapter 6. Shape, skew and outliers](../ch06-shape-and-outliers.md), [Chapter 7. Transformations and standardising](../ch07-transformations.md), [Chapter 9. The distributions worth knowing](../ch09-distributions.md), [Chapter 13. Comparing groups](../ch13-comparing-groups.md), [Chapter 16. A first analysis, from question to report](../ch16-first-analysis.md), [Workshop 4: environmental monitoring with missing days](../workshops/w04-environment.md), [Lesson 2: The centre that lies](../tutorial/t02-centre.md), [Visual guide: spotting problems before analysis](../data-quality-visual-guide.md).

## Columns

| Column | What it records | Unit | Type | Range or values | Missing |
|---|---|---|---|---|---:|
| `Ozone` | Mean ozone from 13:00 to 15:00 at Roosevelt Island | parts per billion (ppb) | number | 1 to 168, mean 42.129 | 37 |
| `Solar.R` | Solar radiation from 08:00 to 12:00 at Central Park | langleys | number | 7 to 334, mean 185.932 | 7 |
| `Wind` | Average wind speed at 07:00 and 10:00 at LaGuardia Airport | miles per hour | number | 1.7 to 20.7, mean 9.958 | 0 |
| `Temp` | Maximum temperature of the day at LaGuardia Airport | degrees Fahrenheit | number | 56 to 97, mean 77.882 | 0 |
| `Month` | Month of 1973, as a number: 5 is May, 9 is September | — | code | `5`, `6`, `7`, `8`, `9` | 0 |
| `Day` | Day of the month | — | code | 1 to 31 | 0 |

A *code* is a number used as a label, such as a patient number or a month, so
no mean is given for it.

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
