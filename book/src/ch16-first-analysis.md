# 16. A first analysis, from question to report

<div class="plainly">

**In one sentence.** Do not begin by choosing a test: begin by stating the
question, identifying the independent units, checking the data, and drawing the
observations.

</div>

<div class="first-look">

**Start here — no maths.**

- **Everyday question:** What should I do first when a dataset arrives?
- **Look first:** Question, independent unit, variable meaning, missingness and the raw-data plot.
- **Useful answer:** A reproducible description or comparison whose method follows from the question.
- **It cannot do:** Turn an unclear question or weak design into a trustworthy conclusion.

</div>

This chapter puts the pieces together. The example is deliberately ordinary:
daily ozone measurements from New York in 1973. The purpose is not to discover
something new about ozone. It is to practise an analysis that another person
could understand and repeat.

## Step 1: write the question before touching the data

Use one sentence with four parts:

> Among **New York summer days**, what was the **typical ozone concentration**,
> how much did it **vary from day to day**, and how uncertain is our summary of
> the season represented by the recorded days?

That sentence names:

- the unit: one day
- the variable: ozone concentration
- the target: a typical day and its variation
- the limit: recorded days may not represent missing days

If the question had been “did wind reduce ozone?”, the analysis would need a
relationship and a causal argument. A different question needs different work.

## Step 2: identify one independent unit

One row is not automatically one independent observation. Here one row is one
calendar day, but neighbouring days may share weather. In a patient dataset,
ten measurements from one person are still one person for many questions.

Write the unit down before calculating `n`. A large row count cannot repair a
study with only a few independent subjects.

## Step 3: check what arrived

Use the [visual data-quality guide](data-quality-visual-guide.md) when IDs,
units, duplicated rows, missingness, detection limits, batches or measurement
quality need a systematic review.

```bio
import "statdata" as data

let air = data.load("airquality")
let ozone_all = col(air, "Ozone")
let ozone = filter(ozone_all, |v| v != nil and v != "")
fn iqr(x) { quantile(x, 0.75) - quantile(x, 0.25) }

println("days in table  " + str(nrow(air)))
println("ozone present " + str(len(ozone)))
println("ozone missing " + str(nrow(air) - len(ozone)))
```

```text
days in table  153
ozone present 116
ozone missing 37
```

Thirty-seven of 153 days have no ozone value. Do not silently turn that into
“116 days were studied.” Say what was missing and ask why. If the monitor failed
on unusually polluted days, filtering missing values biases the answer.

Before continuing, also check units, impossible values, duplicated rows,
category spelling and whether a special number such as `-999` means missing.
These are data questions, not statistical tests.

## Step 4: look before summarising

```bio,norun
histogram(ozone, {
    bins: 20,
    title: "New York summer ozone",
    xlabel: "ozone (ppb)",
    ylabel: "days"
})
```

The distribution in [chapter 4](ch04-centre.md) has a long right tail. That
single observation determines the next choice: report the median and IQR for a
typical day, and retain the mean and SD when the total burden or an additive
model is the question.

## Step 5: pair a centre with a spread

```bio
println("mean   " + str(mean(ozone)))
println("median " + str(median(ozone)))
println("sd     " + str(stdev(ozone)))
println("iqr    " + str(iqr(ozone)))
```

```text
mean   42.12931034482759
median 31.5
sd     32.987884514433944
iqr    45.25
```

Do not mix these into arbitrary pairs. Mean and SD describe additive variation
around a balance point. Median and IQR describe position and the middle half
without letting the long tail dominate.

A useful plain report is:

> Ozone was available for 116 of 153 days. The median recorded concentration
> was 31.5 ppb and the middle half ranged across 45.25 ppb. The distribution was
> strongly right-skewed; the mean was 42.13 ppb (SD 32.99).

The sentence says what was measured, how much was missing, what “typical” means,
and why two centres are shown.

## Step 6: separate description from uncertainty

The SD describes how different the **days** are. A standard error or confidence
interval describes how much an **estimated statistic** would change across
repeated samples. They are not interchangeable.

Before adding an interval, decide what population repeated sampling represents.
These are consecutive summer days, not a simple random sample of every future
day in New York. A mathematically correct interval can still answer a population
question the design does not support.

## Step 7: use a test only if the question asks for one

Nothing in the question above requires a p-value. Description is a complete
analysis when the goal is to describe.

If the question changes to comparing two months, first decide:

1. Are the observations independent or paired?
2. Is the outcome numeric, categorical, a count or a time-to-event value?
3. Is the scientific target a mean, median, distribution, proportion or model
   coefficient?
4. Which assumptions concern the design, and which can be checked in residuals?
5. What effect size and interval will be reported beside any p-value?

The method comes last in that list on purpose.

### One comparison, carried through to a sentence

Suppose the question becomes: *was ozone higher in August than in June?* Work
down the list. Different days in each month, so the groups are independent,
not paired. The outcome is numeric. The target is the difference in mean
ozone. So: a two-sample t-test, and Welch's version from
[chapter 13](ch13-comparing-groups.md), because nothing says the two months
have the same spread.

```bio
let month = col(air, "Month")
let recorded = |m| map(filter(zip(ozone_all, month), |r|
        r[1] == m and r[0] != nil and r[0] != ""), |r| float(r[0]))
let june = recorded(6)
let august = recorded(8)

println("June    days recorded " + str(len(june)) + " of " + str(len(filter(month, |m| m == 6))) +
        "   mean " + str(round(mean(june), 1)) + "  sd " + str(round(stdev(june), 1)))
println("August  days recorded " + str(len(august)) + " of " + str(len(filter(month, |m| m == 8))) +
        "   mean " + str(round(mean(august), 1)) + "  sd " + str(round(stdev(august), 1)))

let gap = ttest(august, june, {variance: "welch"})
println("August minus June " + str(round(gap.mean_diff, 1)))
println("95% CI            " + str(round(gap.confidence_lower, 1)) + " to " + str(round(gap.confidence_upper, 1)))
println("Welch p           " + str(round(gap.p_value, 4)))
```

```text
June    days recorded 9 of 30   mean 29.4  sd 18.2
August  days recorded 26 of 31   mean 60.0  sd 39.7
August minus June 30.5
95% CI            10.4 to 50.7
Welch p           0.0043
```

The report sentence carries all of it:

> Mean ozone was higher in August (60.0 ppb, 26 recorded days) than in June
> (29.4 ppb, 9 recorded days): a difference of 30.5 ppb (95% CI 10.4 to 50.7;
> Welch's t-test, p = 0.004). Only 9 of June's 30 days have a reading, and
> neighbouring days share weather, so the real uncertainty is probably larger
> than this interval shows.

The difference comes first, in real units, with its interval: August was higher
by somewhere between about 10 and 51 ppb, which is a wide range. The test is
named, so a reader can check that it suits the design. The limits are part of
the sentence rather than a footnote: one summer, one month mostly missing, and
days that are not independent draws. And nothing in it says *why* August was
higher.

## Step 8: make the analysis reproducible

Keep together:

- the original data and its source
- the exact BioLang script
- software and package versions
- random seeds for sampling procedures
- decisions about exclusions and transformations
- generated figures rather than edited screenshots
- the final report, including limitations

Reproducible does not mean correct. It means another person can see exactly what
you did, reproduce it, and locate a disagreement.

## A first-analysis checklist

```text
[ ] What is the scientific question?
[ ] What is one independent unit?
[ ] What type and unit is each variable?
[ ] What is missing, duplicated or impossible?
[ ] What does the raw-data plot show?
[ ] Which centre and spread answer the question together?
[ ] What population can this design represent?
[ ] Is a test actually needed?
[ ] What effect size and uncertainty will be reported?
[ ] Can another person rerun every step?
```

## What to remember

- Question, design and data quality come before a test name.
- Plot observations before calculating summaries.
- Report missingness rather than silently filtering it away.
- Pair mean with SD and median with IQR or MAD for clear reasons.
- Distinguish variation among observations from uncertainty in an estimate.
- A comparison is reported as a difference with its interval, the named test
  and the p-value, in that order.
- A limitation stated clearly is part of the result, not an apology.

Next: [practice questions and answers](practice.md), or choose an
[appropriate statistical method](method-map.md) before continuing to an
[advanced route](advanced/index.md).
