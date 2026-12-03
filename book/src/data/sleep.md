# sleep

Extra hours of sleep on two drugs, ten patients, paired

**20 rows, 3 columns.** No missing values.

```bio,norun
import "statdata" as data

let sleep = data.load("sleep")
```

**Used in:** [Chapter 12. Tests and p-values](../ch12-tests-and-p-values.md), [Workshop 1: a paired clinical comparison](../workshops/w01-paired-clinical.md), [Lesson 6: Compare two groups properly](../tutorial/t06-compare.md).

## Columns

| Column | What it records | Unit | Type | Range or values | Missing |
|---|---|---|---|---|---:|
| `extra` | Increase in sleep on the drug, compared with a night without it; negative means less sleep | hours | number | -1.6 to 5.5, mean 1.54 | 0 |
| `group` | Which of the two drugs was given, 1 or 2 | — | code | `1`, `2` | 0 |
| `ID` | Patient number; each patient has one row for each drug | — | code | 1 to 10 | 0 |

A *code* is a number used as a label, such as a patient number or a month, so
no mean is given for it.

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
