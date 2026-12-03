# Workshop 4: environmental monitoring with missing days

<div class="plainly">

**Problem.** Summarise summer ozone in New York without hiding missing monitor
days or allowing a long right tail to make “typical” ambiguous.

</div>

## 1. Briefing

The table records 153 consecutive days. The practical questions are what a
recorded day looked like, how variable the days were and whether missing days
could distort that description.

## 2. Units and design

One row is one day, but adjacent weather days may be dependent. These are not a
simple random sample of every possible future summer day.

## 3. Look first

The ozone histogram is right-skewed. Plot by month and date as well: a missing
block or seasonal shift matters more than the overall missing percentage.

## 4. Analyse

```bio
import "statdata" as data

let air = data.load("airquality")
let ozone_all = col(air, "Ozone")
let ozone = filter(ozone_all, |v| v != nil and v != "")
fn iqr(x) { quantile(x, 0.75) - quantile(x, 0.25) }

println("days " + str(nrow(air)) + ", observed " + str(len(ozone)) +
        ", missing " + str(nrow(air) - len(ozone)))
println("median " + str(median(ozone)) + ", IQR " + str(iqr(ozone)))
println("mean " + str(round(mean(ozone), 2)) +
        ", SD " + str(round(stdev(ozone), 2)))
```

```text
days 153, observed 116, missing 37
median 31.5, IQR 45.25
mean 42.13, SD 32.99
```

## 5. Decision

Use median and IQR for a typical recorded day because the long upper tail pulls
the mean upward. Keep mean and SD when total burden or an additive model is the
scientific target. State the 37 missing values before either summary.

## 6. Challenge the conclusion

- Did monitors fail more often during high pollution?
- Is month confounded with temperature, solar radiation or policy changes?
- Does serial dependence make an independent-days interval too narrow?
- Would a log scale clarify multiplicative variation without hiding units?

Statisticians name three possibilities: missing for reasons unrelated to
anything (MCAR), missing for reasons we recorded, such as the month (MAR), or
missing because of the unseen value itself, such as a monitor failing on
high-ozone days (MNAR). No test proves which one holds. It is an assumption
about why the measurement is absent.

## 7. Report

> Ozone was recorded on 116 of 153 days. The median was 31.5 ppb and the IQR
> was 45.25 ppb; the right-skewed distribution had a mean of 42.13 ppb (SD
> 32.99). Conclusions apply to recorded days and may be biased if monitor
> missingness depended on pollution or weather.

Continue with [spotting data problems](../data-quality-visual-guide.md) and
[dependent time observations](../advanced/dependent-survival-time.md).
