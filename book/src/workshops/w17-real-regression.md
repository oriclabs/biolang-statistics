# Workshop 17: predicting the next eruption

<div class="plainly">

**Problem.** A visitor has just watched Old Faithful erupt for four minutes.
How long until the next eruption, and how far can that answer be trusted?

</div>

**Read first:** [chapter 15](../ch15-correlation-and-regression.md) for the
fitted line, the slope and residuals, and
[chapter 11](../ch11-confidence-intervals.md) for intervals.

## 1. Briefing

The outcome is the wait until the next eruption, in minutes. The predictor is
how long the eruption just seen lasted, also in minutes. Two different numbers
are wanted: the slope, which says how much longer the wait is for each extra
minute of eruption, and a prediction for one new eruption, which is much less
certain than the slope.

## 2. Units and design

One row is one eruption and the wait that followed it. The 272 rows of the
[`faithful` dataset](../data/faithful.md) are consecutive eruptions of one
geyser over a short period. They are not a random sample of all eruptions, and
neighbouring eruptions may not be independent of each other.

## 3. Look first

<figure class="bl-figure">

{{#include ../../../figures/out/ch15-faithful-scatter.svg}}

<figcaption>Longer eruptions are followed by longer waits. The points form two
clusters, short eruptions and long ones, with few in between.</figcaption>
</figure>

The trend is clear and roughly straight. The gap matters: around three minutes
the line is supported by very few eruptions.

## 4. Analyse

```bio
import "statdata" as data

let f = data.load("faithful")
let e = col(f, "eruptions")
let w = col(f, "waiting")
let n = len(e)
let fit = lm(e, w)

println("eruptions " + str(n) + ", lasting " + str(min(e)) + " to " +
        str(max(e)) + " minutes")
println("intercept " + str(round(fit.intercept, 2)) + " minutes")
println("slope     " + str(round(fit.slope, 2)) +
        " minutes of waiting per minute of eruption")
let t = qt(0.975, n - 2)
println("95% CI    " + str(round(fit.slope - t * fit.std_error, 2)) +
        " to " + str(round(fit.slope + t * fit.std_error, 2)))
println("R2        " + str(round(fit.r_squared, 3)))
```

```text
eruptions 272, lasting 1.6 to 5.1 minutes
intercept 33.47 minutes
slope     10.73 minutes of waiting per minute of eruption
95% CI    10.11 to 11.35
R2        0.811
```

Each extra minute of eruption goes with about 10.7 more minutes of waiting, and
the interval, 10.11 to 11.35, is narrow. `fit.std_error` is the standard error
of the slope, and `qt(0.975, n - 2)` is the multiplier for a 95% interval: 1.97
here, and larger for a smaller sample. The intercept is the predicted wait after an
eruption of zero minutes, which nobody observed, so it has no meaning by itself.

Now check the residuals, each observed wait minus the wait the line predicts.
If the line is a fair summary, their average should be near zero for short and
long eruptions alike, and their spread should be about the same.

```bio
let res = map(range(0, n), |i| w[i] - (fit.intercept + fit.slope * e[i]))
let s = sqrt(sum(map(res, |r| r * r)) / (n - 2))

println("residual SD " + str(round(s, 2)) + " minutes")
for band in [[1.5, 2.5], [2.5, 3.5], [3.5, 4.5], [4.5, 5.5]] {
    let r = map(filter(range(0, n), |i| e[i] >= band[0] and e[i] < band[1]),
                |i| res[i])
    println("eruptions " + str(band[0]) + " to " + str(band[1]) + " min: " +
            str(len(r)) + " rows, mean residual " + str(round(mean(r), 2)) +
            ", SD " + str(round(stdev(r), 2)))
}
println("correlation of each residual with the next one " +
        str(round(cor(slice(res, 0, n - 1), slice(res, 1, n)), 2)))
```

```text
residual SD 5.91 minutes
eruptions 1.5 to 2.5 min: 92 rows, mean residual -0.64, SD 5.68
eruptions 2.5 to 3.5 min: 12 rows, mean residual -0.5, SD 7.14
eruptions 3.5 to 4.5 min: 103 rows, mean residual 2.02, SD 5.82
eruptions 4.5 to 5.5 min: 65 rows, mean residual -2.22, SD 5.18
correlation of each residual with the next one -0.28
```

The spread is similar in every band, so there is no widening fan. The averages
are not all zero: the line runs about 2 minutes low for eruptions of 3.5 to 4.5
minutes and about 2 minutes high for the longest ones. Against a scatter of
nearly 6 minutes that is small, but it says the straight line is an
approximation. Only 12 eruptions fall in the gap between the clusters.

The last line is about order. A residual is negatively correlated with the one
after it: a wait longer than the line predicts tends to be followed by a
shorter one. The rows are therefore not independent of each other.

Now the visitor’s question. The same line gives two intervals. One is for the
average wait after all four-minute eruptions. The other, the **prediction
interval**, is for the single wait this visitor will experience, and it has to
include the scatter of individual eruptions around the line.

```bio
let x0 = 4.0
let predicted = fit.intercept + fit.slope * x0
let xbar = mean(e)
let sxx = sum(map(e, |x| (x - xbar) * (x - xbar)))
let se_line = s * sqrt(1.0 / n + (x0 - xbar) * (x0 - xbar) / sxx)
let se_new = s * sqrt(1 + 1.0 / n + (x0 - xbar) * (x0 - xbar) / sxx)

println("predicted wait after a 4-minute eruption " +
        str(round(predicted, 1)) + " minutes")
println("95% interval for the average wait " +
        str(round(predicted - t * se_line, 1)) + " to " +
        str(round(predicted + t * se_line, 1)))
println("95% interval for one new wait     " +
        str(round(predicted - t * se_new, 1)) + " to " +
        str(round(predicted + t * se_new, 1)))
```

```text
predicted wait after a 4-minute eruption 76.4 minutes
95% interval for the average wait 75.6 to 77.2
95% interval for one new wait     64.7 to 88.1
```

The average is pinned down to within a minute. One new wait is not: the
interval is about 23 minutes wide. Almost all of that width is the residual SD,
the scatter of single eruptions, and more data would not shrink it.

## 5. Decision

Tell the visitor to expect the next eruption in about 76 minutes, and that
anything from 65 to 88 minutes would be unremarkable. The slope is well
estimated; an individual wait is not well predicted. Which of the two matters
depends on whether the reader is a geologist or someone deciding whether there
is time for lunch.

## 6. Challenge the conclusion

- The line was fitted to eruptions lasting 1.6 to 5.1 minutes. It says nothing
  reliable about a six-minute eruption.
- The prediction interval assumes residuals with the same spread everywhere and
  a roughly normal shape. The bands above support the first; a Q–Q plot of the
  residuals would check the second.
- The prediction was judged on the same eruptions that fitted the line. With
  two fitted numbers and 272 rows the flattery is slight, but
  [Workshop 7](w07-prediction.md) shows why a held-out check is the honest one.
- Consecutive eruptions are not independent (the correlation between
  neighbouring residuals was −0.28), and the intervals assume they are. Treat
  them as approximate.
- The data describe one geyser in one period. A geyser can change its habits,
  and nothing here predicts next year.
- The association is not a claim that long eruptions cause long waits, although
  here a physical explanation is plausible.

## 7. Report

> In 272 consecutive eruptions, each additional minute of eruption was followed
> by 10.73 more minutes of waiting (95% CI 10.11 to 11.35; R² = 0.811).
> Residual spread was similar across eruption lengths (residual SD 5.91
> minutes), with small departures from a straight line. For a four-minute
> eruption the predicted wait was 76.4 minutes, with a 95% prediction interval
> of 64.7 to 88.1 minutes. The prediction applies to eruptions of 1.6 to 5.1
> minutes in the period observed and was not checked on held-out data.

Continue with [correlation and regression](../ch15-correlation-and-regression.md)
and [Workshop 8](w08-misleading-model.md), where the same summary numbers hide
four different pictures.
