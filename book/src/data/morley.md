# morley

Michelson's 1879 speed-of-light measurements (km/s less 299000)

**100 rows, 3 columns.** No missing values.

```bio,norun
import "statdata" as data

let morley = data.load("morley")
```

**Used in:** [Chapter 1. What statistics is for](../ch01-what-statistics-is-for.md), [Chapter 2. Kinds of data](../ch02-kinds-of-data.md), [Chapter 4. The centre](../ch04-centre.md), [Chapter 5. Spread and position](../ch05-spread.md), [Chapter 9. The distributions worth knowing](../ch09-distributions.md), [Workshop 6: finding measurement drift](../workshops/w06-measurement.md), [Lesson 3: One bad keystroke](../tutorial/t03-spread.md), [Executable advanced recipes](../advanced/executable-recipes.md).

## Columns

| Column | What it records | Unit | Type | Range or values | Missing |
|---|---|---|---|---|---:|
| `Expt` | Experiment number, 1 to 5 | — | code | `1`, `2`, `3`, `4`, `5` | 0 |
| `Run` | Run number within the experiment, 1 to 20, in the order the runs were made | — | code | 1 to 20 | 0 |
| `Speed` | Measured speed of light with 299,000 subtracted, so 850 means 299,850 km/s | kilometres per second, less 299,000 | number | 620 to 1070, mean 852.4 | 0 |

A *code* is a number used as a label, such as a patient number or a month, so
no mean is given for it.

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
