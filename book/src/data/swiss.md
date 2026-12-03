# swiss

Fertility and socio-economic indicators for 47 Swiss provinces, 1888

**47 rows, 7 columns.** No missing values.

```bio,norun
import "statdata" as data

let swiss = data.load("swiss")
```

**Used in:** no page of the book yet. It is here for your own practice.

## Columns

| Column | What it records | Unit | Type | Range or values | Missing |
|---|---|---|---|---|---:|
| `province` | Name of the French-speaking Swiss province | — | category | 47 distinct values | 0 |
| `Fertility` | A standardised fertility measure (called Ig in the source), scaled to run from 0 to 100 | index, 0 to 100 | number | 35 to 92.5, mean 70.143 | 0 |
| `Agriculture` | Men whose occupation was agriculture | per cent of men | number | 1.2 to 89.7, mean 50.66 | 0 |
| `Examination` | Army draftees given the highest mark in the army examination | per cent of draftees | number | 3 to 37, mean 16.489 | 0 |
| `Education` | Army draftees educated beyond primary school | per cent of draftees | number | 1 to 53, mean 10.979 | 0 |
| `Catholic` | Catholics, as opposed to Protestants | per cent | number | 2.15 to 100, mean 41.144 | 0 |
| `Infant.Mortality` | Live births who lived less than one year | per cent of live births | number | 10.8 to 26.6, mean 19.943 | 0 |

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
