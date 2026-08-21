# iris

Sepal and petal measurements for 150 iris flowers of three species

**150 rows, 5 columns.** No missing values.

```bio,norun
import "statdata" as data

let iris = data.load("iris")
```

## Columns

| Column | Type | Range or values | Missing |
|---|---|---|---:|
| `Sepal.Length` | number | 4.3 to 7.9, mean 5.843 | 0 |
| `Sepal.Width` | number | 2 to 4.4, mean 3.057 | 0 |
| `Petal.Length` | number | 1 to 6.9, mean 3.758 | 0 |
| `Petal.Width` | number | 0.1 to 2.5, mean 1.199 | 0 |
| `Species` | category | `setosa`, `versicolor`, `virginica` | 0 |

## First rows

| Sepal.Length | Sepal.Width | Petal.Length | Petal.Width | Species |
|---|---|---|---|---|
| 5.1 | 3.5 | 1.4 | 0.2 | setosa |
| 4.9 | 3 | 1.4 | 0.2 | setosa |
| 4.7 | 3.2 | 1.3 | 0.2 | setosa |
| 4.6 | 3.1 | 1.5 | 0.2 | setosa |
| 5 | 3.6 | 1.4 | 0.2 | setosa |

## Source

Anderson, E. (1935). The irises of the Gaspe Peninsula; used by Fisher, R. A. (1936). Annals of Eugenics 7, 179-188. Via R datasets::iris.

Used exactly as published; no reshaping.
