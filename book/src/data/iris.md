# iris

Sepal and petal measurements for 150 iris flowers of three species

**150 rows, 5 columns.** No missing values.

```bio,norun
import "statdata" as data

let iris = data.load("iris")
```

**Used in:** [Chapter 2. Kinds of data](../ch02-kinds-of-data.md), [Chapter 7. Transformations and standardising](../ch07-transformations.md), [Workshop 7: prediction that has not really been validated](../workshops/w07-prediction.md), [Multivariate structure and statistical learning](../advanced/multivariate-and-learning.md).

## Columns

| Column | What it records | Unit | Type | Range or values | Missing |
|---|---|---|---|---|---:|
| `Sepal.Length` | Length of the sepal, the outer part of the flower | centimetres | number | 4.3 to 7.9, mean 5.843 | 0 |
| `Sepal.Width` | Width of the sepal | centimetres | number | 2 to 4.4, mean 3.057 | 0 |
| `Petal.Length` | Length of the petal | centimetres | number | 1 to 6.9, mean 3.758 | 0 |
| `Petal.Width` | Width of the petal | centimetres | number | 0.1 to 2.5, mean 1.199 | 0 |
| `Species` | Species of iris the flower came from | — | category | `setosa`, `versicolor`, `virginica` | 0 |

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
