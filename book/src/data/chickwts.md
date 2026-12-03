# chickwts

Chick weight after six weeks on six feed supplements

**71 rows, 2 columns.** No missing values.

```bio,norun
import "statdata" as data

let chickwts = data.load("chickwts")
```

**Used in:** no page of the book yet. It is here for your own practice.

## Columns

| Column | What it records | Unit | Type | Range or values | Missing |
|---|---|---|---|---|---:|
| `weight` | Weight of one chick after six weeks on its feed | grams | number | 108 to 423, mean 261.31 | 0 |
| `feed` | Feed supplement the chick was given | — | category | `horsebean`, `linseed`, `soybean`, `sunflower`, `meatmeal`, `casein` | 0 |

## First rows

| weight | feed |
|---|---|
| 179 | horsebean |
| 160 | horsebean |
| 136 | horsebean |
| 227 | horsebean |
| 217 | horsebean |

## Source

Anonymous (1949). Biometrika 36, 269-280. Via R datasets::chickwts.

Used exactly as published; no reshaping.
