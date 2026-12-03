# InsectSprays

Insect counts on plots treated with six sprays

**72 rows, 2 columns.** No missing values.

```bio,norun
import "statdata" as data

let insectsprays = data.load("InsectSprays")
```

**Used in:** [Chapter 1. What statistics is for](../ch01-what-statistics-is-for.md), [Chapter 7. Transformations and standardising](../ch07-transformations.md), [Chapter 9. The distributions worth knowing](../ch09-distributions.md), [Chapter 13. Comparing groups](../ch13-comparing-groups.md), [Executable advanced recipes](../advanced/executable-recipes.md).

## Columns

| Column | What it records | Unit | Type | Range or values | Missing |
|---|---|---|---|---|---:|
| `count` | Number of insects counted on one experimental plot after spraying | insects | number | 0 to 26, mean 9.5 | 0 |
| `spray` | Which of the six insecticide sprays the plot received | — | category | `A`, `B`, `C`, `D`, `E`, `F` | 0 |

## First rows

| count | spray |
|---|---|
| 10 | A |
| 7 | A |
| 20 | A |
| 14 | A |
| 14 | A |

## Source

Beall, G. (1942). Biometrika 32, 243-262. Via R datasets::InsectSprays.

Used exactly as published; no reshaping.
