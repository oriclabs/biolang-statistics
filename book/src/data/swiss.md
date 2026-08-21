# swiss

Fertility and socio-economic indicators for 47 Swiss provinces, 1888

**47 rows, 7 columns.** No missing values.

```bio,norun
import "statdata" as data

let swiss = data.load("swiss")
```

## Columns

| Column | Type | Range or values | Missing |
|---|---|---|---:|
| `province` | category | 47 distinct values | 0 |
| `Fertility` | number | 35 to 92.5, mean 70.143 | 0 |
| `Agriculture` | number | 1.2 to 89.7, mean 50.66 | 0 |
| `Examination` | number | 3 to 37, mean 16.489 | 0 |
| `Education` | number | 1 to 53, mean 10.979 | 0 |
| `Catholic` | number | 2.15 to 100, mean 41.144 | 0 |
| `Infant.Mortality` | number | 10.8 to 26.6, mean 19.943 | 0 |

## First rows

| province | Fertility | Agriculture | Examination | Education | Catholic | Infant.Mortality |
|---|---|---|---|---|---|---|
| Courtelary | 80.2 | 17 | 15 | 12 | 9.96 | 22.2 |
| Delemont | 83.1 | 45.1 | 6 | 9 | 84.84 | 22.2 |
| Franches-Mnt | 92.5 | 39.7 | 5 | 5 | 93.4 | 20.2 |
| Moutier | 85.8 | 36.5 | 12 | 7 | 33.77 | 20.3 |
| Neuveville | 76.9 | 43.5 | 17 | 15 | 5.16 | 20.6 |

## Source

Mosteller, F. and Tukey, J. W. (1977). Data Analysis and Regression. Via R datasets::swiss.

**Reshaped:** row names moved into a 'province' column. Nothing else was changed.
