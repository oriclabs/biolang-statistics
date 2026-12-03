# Workshop 4: environmental monitoring with missing days

**Problem.** Summarise summer ozone in New York without hiding missing monitor
days or allowing a long right tail to make “typical” ambiguous.

**Read first:** [chapter 4](../ch04-centre.md) for mean and median,
[chapter 5](../ch05-spread.md) for SD and IQR, and
[chapter 6](../ch06-shape-and-outliers.md) for skew.

## 1. Briefing

The table records 153 consecutive days. The practical questions are what a
recorded day looked like, how variable the days were and whether missing days
could distort that description.

## 2. Units and design

One row is one day, but adjacent weather days may be dependent. These are not a
simple random sample of every possible future summer day.

## 3. Look first

several times higher: the histogram is right-skewed.</figcaption>

The histogram shows only the days that were recorded. Look by month as well: a
missing block or a seasonal shift matters more than the overall missing
percentage.

```bio
import "statdata" as data

let air = data.load("airquality")
let ozone_all = col(air, "Ozone")
let month = col(air, "Month")
fn recorded(v) { v != nil and v != "" }

for m in [5, 6, 7, 8, 9] {
    let days = filter(zip(ozone_all, month), |r| r[1] == m)
    let seen = map(filter(days, |r| recorded(r[0])), |r| r[0])
    println("month " + str(m) + ": " + str(len(days)) + " days, " +
            str(len(days) - len(seen)) + " missing, median of the rest " +
            str(median(seen)))
}
```

The missing days are not spread evenly. June lost 21 of its 30 days; no other
month lost more than five. The recorded months also differ: the July and August
medians are more than twice those of May, June and September. So the overall
summary is mostly a description of four months, and what June would have added
cannot be recovered from the nine days that remain.

## 4. Analyse

```bio
let ozone = filter(ozone_all, |v| recorded(v))
fn iqr(x) { quantile(x, 0.75) - quantile(x, 0.25) }

println("days " + str(nrow(air)) + ", observed " + str(len(ozone)) +
        ", missing " + str(nrow(air) - len(ozone)))
println("median " + str(median(ozone)) + ", IQR " + str(iqr(ozone)))
println("mean " + str(round(mean(ozone), 2)) +
        ", SD " + str(round(stdev(ozone), 2)))
```

## 5. Decision

Use median and IQR for a typical recorded day because the long upper tail pulls
the mean upward. Keep mean and SD when total burden or an additive model is the
scientific target. State the 37 missing values, and that 21 of them fall in
June, before either summary.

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
> 32.99). Of the 37 missing days, 21 were in June. Conclusions apply to
> recorded days and may be biased if monitor missingness depended on pollution
> or weather.

Continue with [spotting data problems](../data-quality-visual-guide.md) and
[dependent time observations](../advanced/dependent-survival-time.md).
