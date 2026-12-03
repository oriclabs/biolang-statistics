# The datasets

Every dataset in this book is published and cited. All but Anscombe's
deliberately constructed quartet are real measurements, and every number and
figure comes from one of these files, except in the three design studios
(Workshops 9 to 11), which use small invented numbers and say so. Nothing has
been tidied to make an example come out neatly.

```bio,norun
import "statdata" as data

data.catalogue()
```

| Dataset | Rows | Contents |
|---|---:|---|
| [InsectSprays](InsectSprays.md) | 72 | Insect counts on plots treated with six sprays |
| [PlantGrowth](PlantGrowth.md) | 30 | Dried plant weight under a control and two treatments |
| [ToothGrowth](ToothGrowth.md) | 60 | Guinea pig odontoblast length by vitamin C dose and delivery method |
| [airquality](airquality.md) | 153 | Daily air quality in New York, May to September 1973, with missing values |
| [anscombe](anscombe.md) | 11 | Anscombe's quartet: four constructed x/y pairs with identical summaries |
| [bcg](bcg.md) | 13 | Thirteen trials of BCG vaccination against tuberculosis |
| [berkeley](berkeley.md) | 24 | Berkeley graduate admissions by department and sex, autumn 1973 |
| [biopsy](biopsy.md) | 699 | Wisconsin breast-cancer cytology measurements and benign/malignant class |
| [chickwts](chickwts.md) | 71 | Chick weight after six weeks on six feed supplements |
| [coop](coop.md) | 252 | Co-operative analytical-chemistry trial across laboratories and specimens |
| [faithful](faithful.md) | 272 | Old Faithful eruption duration and waiting time (minutes) |
| [haireye](haireye.md) | 32 | Hair and eye colour of statistics students, by sex |
| [iris](iris.md) | 150 | Sepal and petal measurements for 150 iris flowers of three species |
| [lung](lung.md) | 228 | Survival of 228 patients with advanced lung cancer |
| [morley](morley.md) | 100 | Michelson's 1879 speed-of-light measurements (km/s less 299000) |
| [mtcars](mtcars.md) | 32 | Fuel consumption and design for 32 cars, 1973-74 Motor Trend |
| [sleep](sleep.md) | 20 | Extra hours of sleep on two drugs, ten patients, paired |
| [swiss](swiss.md) | 47 | Fertility and socio-economic indicators for 47 Swiss provinces, 1888 |
| [titanic](titanic.md) | 32 | Survival of Titanic passengers and crew by class, sex and age |

These pages are generated from the CSVs by
`node scripts/build-data-pages.mjs`, so the row counts, column types and
ranges are read from the files rather than described from memory. What each
column means, and its unit, cannot be read from a file: those are written by
hand from each dataset's published documentation, and the generator refuses
to run if a column has no description.

Full citations, including any reshaping applied on export, are on each
dataset's page and in `packages/statdata/PROVENANCE.md`.
