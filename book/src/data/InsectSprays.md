# InsectSprays

Insect counts on plots treated with six sprays

**72 rows, 2 columns.** No missing values.

```bio,norun
import "statdata" as data

let insectsprays = data.load("InsectSprays")
```

## Columns

| Column | Type | Range or values | Missing |
|---|---|---|---:|
| `count` | number | 0 to 26, mean 9.5 | 0 |
| `spray` | category | `A`, `B`, `C`, `D`, `E`, `F` | 0 |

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
