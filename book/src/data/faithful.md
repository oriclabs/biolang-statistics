# faithful

Old Faithful eruption duration and waiting time (minutes)

**272 rows, 2 columns.** No missing values.

```bio,norun
import "statdata" as data

let faithful = data.load("faithful")
```

**Used in:** [Chapter 3. Looking at data](../ch03-looking-at-data.md), [Chapter 5. Spread and position](../ch05-spread.md), [Chapter 10. Samples, and how much they wobble](../ch10-sampling.md), [Chapter 11. Confidence intervals](../ch11-confidence-intervals.md), [Chapter 12. Tests and p-values](../ch12-tests-and-p-values.md), [Chapter 15. Correlation and regression](../ch15-correlation-and-regression.md), [Workshop 17: predicting the next eruption](../workshops/w17-real-regression.md), [Lesson 1: Load something and look at it](../tutorial/t01-look.md), [Lesson 4: Your answer would have wobbled](../tutorial/t04-uncertainty.md), [Lesson 5: Ask for a p-value](../tutorial/t05-pvalues.md), [Setup, and running the code](../appendix-setup.md), [How to read this book](../how-to-read.md), [Introduction](../introduction.md).

## Columns

| Column | What it records | Unit | Type | Range or values | Missing |
|---|---|---|---|---|---:|
| `eruptions` | How long one eruption lasted | minutes | number | 1.6 to 5.1, mean 3.488 | 0 |
| `waiting` | Wait from that eruption until the next one | minutes | number | 43 to 96, mean 70.897 | 0 |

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
