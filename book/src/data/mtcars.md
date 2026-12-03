# mtcars

Fuel consumption and design for 32 cars, 1973-74 Motor Trend

**32 rows, 12 columns.** No missing values.

```bio,norun
import "statdata" as data

let mtcars = data.load("mtcars")
```

**Used in:** [Chapter 2. Kinds of data](../ch02-kinds-of-data.md), [Executable advanced recipes](../advanced/executable-recipes.md).

## Columns

| Column | What it records | Unit | Type | Range or values | Missing |
|---|---|---|---|---|---:|
| `model` | Make and model of the car | — | category | 32 distinct values | 0 |
| `mpg` | Fuel economy | miles per US gallon | number | 10.4 to 33.9, mean 20.091 | 0 |
| `cyl` | Number of cylinders | cylinders | number | 4 to 8, mean 6.188 | 0 |
| `disp` | Engine displacement | cubic inches | number | 71.1 to 472, mean 230.722 | 0 |
| `hp` | Gross horsepower | horsepower | number | 52 to 335, mean 146.688 | 0 |
| `drat` | Rear axle ratio | — | number | 2.76 to 4.93, mean 3.597 | 0 |
| `wt` | Weight of the car | thousands of pounds | number | 1.513 to 5.424, mean 3.217 | 0 |
| `qsec` | Time to cover a quarter of a mile from a standing start | seconds | number | 14.5 to 22.9, mean 17.849 | 0 |
| `vs` | Engine shape: 0 is V-shaped, 1 is straight | — | code | `0`, `1` | 0 |
| `am` | Transmission: 0 is automatic, 1 is manual | — | code | `0`, `1` | 0 |
| `gear` | Number of forward gears | gears | number | 3 to 5, mean 3.688 | 0 |
| `carb` | Number of carburettors | carburettors | number | 1 to 8, mean 2.813 | 0 |

A *code* is a number used as a label, such as a patient number or a month, so
no mean is given for it.

## First rows

| model | mpg | cyl | disp | hp | drat | wt | qsec | vs | am | gear | carb |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Mazda RX4 | 21 | 6 | 160 | 110 | 3.9 | 2.62 | 16.46 | 0 | 1 | 4 | 4 |
| Mazda RX4 Wag | 21 | 6 | 160 | 110 | 3.9 | 2.875 | 17.02 | 0 | 1 | 4 | 4 |
| Datsun 710 | 22.8 | 4 | 108 | 93 | 3.85 | 2.32 | 18.61 | 1 | 1 | 4 | 1 |
| Hornet 4 Drive | 21.4 | 6 | 258 | 110 | 3.08 | 3.215 | 19.44 | 1 | 0 | 3 | 1 |
| Hornet Sportabout | 18.7 | 8 | 360 | 175 | 3.15 | 3.44 | 17.02 | 0 | 0 | 3 | 2 |

## Source

Henderson and Velleman (1981). Biometrics 37, 391-411. Via R datasets::mtcars.

**Reshaped:** row names moved into a 'model' column. Nothing else was changed.
