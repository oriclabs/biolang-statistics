# The datasets

Every dataset the book uses is a real, published set of measurements. None of
it is invented, and none of it has been adjusted to make an example come out
neatly.

The CSVs live in `packages/statdata/datasets/` and are exported from R's
`datasets` package by `scripts/export-datasets.R`, which is also where the
citations below come from. Where a dataset was reshaped — a contingency table
flattened to one row per cell, row names moved into a column — the reshaping is
named, and it is the only change made.

Load any of them with:

```bio,norun
import "statdata" as data

let faithful = data.load("faithful")
```

## What is available

| File | Rows | Contents | Source | Reshaping |
|---|---:|---|---|---|
| `faithful.csv` | 272 | Old Faithful eruption duration and waiting time (minutes) | Azzalini, A. and Bowman, A. W. (1990). A look at some data on the Old Faithful geyser. Applied Statistics 39, 357-365. Via R datasets::faithful. | none |
| `morley.csv` | 100 | Michelson's 1879 speed-of-light measurements (km/s less 299000) | Michelson, A. A. (1882). Experimental determination of the velocity of light. Via R datasets::morley. | none |
| `sleep.csv` | 20 | Extra hours of sleep on two drugs, ten patients, paired | Cushny, A. R. and Peebles, A. R. (1905), used by Student (1908), The probable error of a mean. Biometrika 6, 1-25. Via R datasets::sleep. | none |
| `PlantGrowth.csv` | 30 | Dried plant weight under a control and two treatments | Dobson, A. J. (1983). An Introduction to Statistical Modelling. Via R datasets::PlantGrowth. | none |
| `ToothGrowth.csv` | 60 | Guinea pig odontoblast length by vitamin C dose and delivery method | Crampton, E. W. (1947). Journal of Nutrition 33(5), 491-504. Via R datasets::ToothGrowth. | none |
| `InsectSprays.csv` | 72 | Insect counts on plots treated with six sprays | Beall, G. (1942). Biometrika 32, 243-262. Via R datasets::InsectSprays. | none |
| `chickwts.csv` | 71 | Chick weight after six weeks on six feed supplements | Anonymous (1949). Biometrika 36, 269-280. Via R datasets::chickwts. | none |
| `airquality.csv` | 153 | Daily air quality in New York, May to September 1973, with missing values | Chambers, J. M. et al. (1983). Graphical Methods for Data Analysis. Via R datasets::airquality. | none |
| `mtcars.csv` | 32 | Fuel consumption and design for 32 cars, 1973-74 Motor Trend | Henderson and Velleman (1981). Biometrics 37, 391-411. Via R datasets::mtcars. | row names moved into a 'model' column |
| `swiss.csv` | 47 | Fertility and socio-economic indicators for 47 Swiss provinces, 1888 | Mosteller, F. and Tukey, J. W. (1977). Data Analysis and Regression. Via R datasets::swiss. | row names moved into a 'province' column |
| `titanic.csv` | 32 | Survival of Titanic passengers and crew by class, sex and age | British Board of Trade (1990) inquiry report. Via R datasets::Titanic. | 4-way contingency table flattened to one row per cell with Freq |
| `berkeley.csv` | 24 | Berkeley graduate admissions by department and sex, autumn 1973 | Bickel, P. J., Hammel, E. A. and O'Connell, J. W. (1975). Sex bias in graduate admissions: data from Berkeley. Science 187, 398-404. Via R datasets::UCBAdmissions. | 3-way contingency table flattened to one row per cell with Freq |
| `haireye.csv` | 32 | Hair and eye colour of statistics students, by sex | Snee, R. D. (1974). The American Statistician 28, 9-12. Via R datasets::HairEyeColor. | 3-way contingency table flattened to one row per cell with Freq |
| `iris.csv` | 150 | Sepal and petal measurements for 150 iris flowers of three species | Anderson, E. (1935). The irises of the Gaspe Peninsula; used by Fisher, R. A. (1936). Annals of Eugenics 7, 179-188. Via R datasets::iris. | none |

## Why real data

A book about not fooling yourself with numbers cannot demonstrate that on
numbers chosen to behave. Invented data is always the right shape: it has one
tidy hump, no missing values, equal variances between groups and no outliers,
and so it never shows you the situation you will actually be in.

The datasets here were picked because they misbehave in instructive ways. Old
Faithful has two humps and no meaningful average. The air quality data has
holes in it. The insect counts have variances that grow with their means. The
Berkeley admissions figures reverse when you split them by department. Each of
those is a chapter.
