# 5. Spread and position

<div class="plainly">

**In one sentence.** A centre without a spread is half an answer, and which
measure of spread you pick decides whether one bad value can destroy it.

</div>

<div class="first-look">

**Start here — no maths.**

- **Everyday question:** Are the observations tightly grouped or widely different?
- **Look first:** The distance between ordinary values and whether a few extremes dominate.
- **Useful answer:** SD beside a mean, or IQR/MAD beside a median.
- **It cannot do:** Say whether the centre is good or the data is unbiased; it only describes width.

</div>

"The average patient improved by 4 points." Compared to what? If everyone
improved by 3 to 5 points, that is a reliable treatment. If half improved by 40
and half got 32 points worse, the same average describes something entirely
different and considerably more alarming.

The centre says where the data sits. The spread says how much you should trust
that as a description.

## The width of a measurement

Michelson measured the speed of light 100 times, under the same conditions, on
the same apparatus. The true value did not change between runs.

<figure class="bl-figure">

{{#include ../../figures/out/ch05-speed-spread.svg}}

<figcaption><span class="bl-figure-number">Figure 5.1.</span> One hundred
measurements of a quantity that was not changing. The width of this
distribution is not variation in the speed of light — it is the precision of
the experiment.</figcaption>
</figure>

The measurements range across about 450 km/s. That width *is* the result: it is
how well 1879 apparatus could pin the number down. A physicist reading this
study cares about the spread at least as much as the centre.

## The five you will meet

There are several spreads because “how wide?” also has several useful meanings.
Match the spread to the centre and to the shape:

| Spread | What width it describes | Best partner | Sensitive to extremes? |
|---|---|---|---|
| Range | Full minimum-to-maximum span | none; mainly a limits check | Extremely |
| Standard deviation | Usual distance around the mean, calculated through squared distances | Mean | Yes |
| IQR | Width of the middle 50% | Median | Little |
| MAD | Typical absolute distance from the median | Median | Little |
| Variance | SD before taking its square root; useful inside algorithms | Mean/model | Yes |

Use mean with SD when the distribution is reasonably balanced. Use median with
IQR or MAD when a long tail or important extremes make distance from the mean a
poor description. Reporting mean with IQR is not forbidden, but it mixes two
different ideas of centre and width and is harder to interpret.

```bio
import "statdata" as data

let air = data.load("airquality")
let ozone = filter(col(air, "Ozone"), |v| v != nil and v != "")
let speed = col(data.load("morley"), "Speed")

# iqr(x) is quantile(x, 0.75) - quantile(x, 0.25).
# mad(x, 1) is the median distance from the median. Called as mad(x) it
# multiplies that by 1.4826, as R does, which makes it estimate the SD when
# the data are normal; this chapter uses the raw value.

println("ozone  sd " + str(stdev(ozone)) + "  iqr " + str(iqr(ozone)) + "  mad " + str(mad(ozone, 1)))
println("speed  sd " + str(stdev(speed)) + "  iqr " + str(iqr(speed)) + "  mad " + str(mad(speed, 1)))
```

```text
ozone  sd 32.987884514433944  iqr 45.25  mad 17.5
speed  sd 79.01054781905182  iqr 85.0  mad 45.0
```

**Range** (max − min) is the obvious one and the least useful. It depends on
exactly two values, both of them the most extreme, and it grows as you collect
more data — a larger sample gives more chances to see something unusual, so
range measures your sample size as much as your variability. Report it as a
sanity check on plausible limits, not as a summary.

**Variance** is the average squared distance from the mean. Squaring stops
positives and negatives cancelling, and it is what the mathematics of statistics
is built on. Its problem is units: the variance of a height in cm is in cm²,
which is not a thing.

**Standard deviation** is the square root of the variance, which puts it back
into the original units. This is a common default, and for roughly bell-shaped data
it has a useful reading: about two-thirds of values within one SD of the mean,
about 95% within two. That symmetric bell is called the **normal
distribution**; [chapter 9](ch09-distributions.md) treats it properly, and for
now it is simply the reference shape.

**IQR** is the width of the middle half: the 75th percentile minus the 25th.
It ignores the outer quarters entirely.

**MAD** — the median absolute deviation — is the median distance from the
median. It is the median's counterpart to the standard deviation.

<figure class="bl-figure">

{{#include ../../figures/out/ch05-sd-built.svg}}

<figcaption><span class="bl-figure-number">Figure 5.2.</span> Variance and SD
are not two different widths. Variance is the average squared working distance;
SD takes its square root so the result is readable in the original units. For
these five values the sample SD is 1.58.</figcaption>
</figure>

The same five values as a table, one step per column:

| Value | Value − mean (4) | Squared |
|---:|---:|---:|
| 2 | −2 | 4 |
| 3 | −1 | 1 |
| 4 | 0 | 0 |
| 5 | +1 | 1 |
| 6 | +2 | 4 |
| **Sum** | 0 | 10 |

Divide the sum of squares by n − 1: 10 ÷ 4 = 2.5, the variance. Take the square
root: √2.5 = 1.58, the SD. (Why 4 and not 5 is the optional section at the end
of this chapter.) The builtins do the same arithmetic:

```bio
let five = [2.0, 3.0, 4.0, 5.0, 6.0]
println("variance " + str(variance(five)) + "   sd " + str(round(stdev(five), 2)))
```

```text
variance 2.5   sd 1.58
```

Positive and negative deviations describe the two directions around the mean,
but the SD is one non-negative number describing their typical size. “Mean ± 1
SD” draws one SD to the left and the same SD to the right; it does not split a
whole variance into two halves.

The raw values of SD and IQR are not directly comparable: even for a normal
distribution, IQR is about 1.35 × SD. Put them on the same scale and ozone gives
`IQR × 0.7413 = 33.54`, close to its SD of 32.99. That agreement does **not**
prove symmetry—chapter 6's plot still shows strong skew. A large disagreement
is a useful warning; close agreement is not a clean bill of health.

## The same keystroke again

In [chapter 4](ch04-centre.md), one mistyped value moved the mean by 78 and
left the median alone. Here is what it does to spread:

```bio
let typo = concat(slice(speed, 0, 99), [8700.0])
println("sd  " + str(stdev(typo)) + "  iqr " + str(iqr(typo)) + "  mad " + str(mad(typo, 1)))
```

```text
sd  788.7430929438727  iqr 92.5  mad 50.0
```

The standard deviation went from 79 to 789 — **ten times bigger, to the digit,
from one wrong keystroke in a hundred values.**

The IQR moved from 85 to 92.5 and the MAD from 45 to 50 — barely, and only
because changing one value shifts which observations sit a quarter and three
quarters of the way through the sorted data.

Spread is even more fragile than centre. The mean uses distances; the variance
uses *squared* distances, so a value ten times too large contributes a hundred
times too much.

<div class="plainly">

If you only ever remember one habit from this chapter: compute the SD and the
IQR. If SD is much larger than IQR × 0.74, that warns of extreme values, skew or
an error—and it is worth ten seconds to find out which. Close agreement does
not rule those problems out, so keep the plot.

(The 0.74 is because for perfectly normal data, SD ≈ IQR × 0.7413.)

</div>

## Comparing spreads across different things

Is ozone more variable than the speed of light measurements? SD says 33 versus
79, so apparently not — but they are in different units on wildly different
scales, and the comparison is meaningless.

The **coefficient of variation** puts spread on the scale of the centre: the
SD divided by the mean, which is what `cv` returns.

```bio
println("cv ozone " + str(cv(ozone)))
println("cv speed " + str(cv(speed)))
```

```text
cv ozone 0.7830150611160911
cv speed 0.09269186745548079
```

Ozone varies by 78% of its own mean; Michelson's measurements by 9%. Now the
comparison means something: the ozone data is enormously more variable
relative to its own size, which is what you would expect of weather compared
with a careful physics experiment.

The CV only makes sense for quantities with a true zero and no negative values
(weight, concentration, counts). The CV of a temperature in Celsius is nonsense, because
moving to Fahrenheit changes it.

## Percentiles

The median is the 50th percentile: 50% of the data is below it. The same idea
at any position gives you the whole shape.

```bio
println("10th " + str(quantile(ozone, 0.10)))
println("25th " + str(quantile(ozone, 0.25)))
println("50th " + str(quantile(ozone, 0.50)))
println("75th " + str(quantile(ozone, 0.75)))
println("90th " + str(quantile(ozone, 0.90)))
```

```text
10th 11.0
25th 18.0
50th 31.5
75th 63.25
90th 87.0
```

Read the gaps. From the 10th to the 50th percentile is 20 units; from the 50th
to the 90th is 56. The upper half of this distribution is nearly three times as
stretched out as the lower half — the skew from chapter 4, now as a number.

Three of these have their own names. The 25th, 50th and 75th percentiles are
the **quartiles**, written Q1, the median and Q3, because they cut the sorted
data into four parts with a quarter of the values in each. The IQR is Q3 − Q1:
here 63.25 − 18 = 45.25, the number the first code block printed.

Percentiles are also how "normal ranges" are defined. A child on the 90th
percentile for height is taller than 90% of children their age. Note that this
is a statement about position in a population, not a diagnosis.

## The same summaries, one group at a time

Most real tables have groups in them, and the usual first job is a centre and a
spread for each. Thirty plants were grown under a control and two treatments,
ten in each, and their dried weight recorded:

```bio
let pg = data.load("PlantGrowth")
let weight = col(pg, "weight")
let group = col(pg, "group")
fn pick(g) { map(filter(zip(weight, group), |r| r[1] == g), |r| r[0]) }

for g in unique(group) {
    let x = pick(g)
    println(g + "  n " + str(len(x)) + "  mean " + str(round(mean(x), 3)) +
            "  sd " + str(round(stdev(x), 3)))
}
```

```text
ctrl  n 10  mean 5.032  sd 0.583
trt1  n 10  mean 4.661  sd 0.794
trt2  n 10  mean 5.526  sd 0.443
```

`pick` keeps the weights whose group label matches; everything after that is
the mean and SD you already know.

Read the two columns together. The means differ, by 0.37 to 0.87, but the SDs
inside each group are 0.44 to 0.79 — about as large as the gaps between the
groups. Whether gaps of that size are more than plants simply differing from
one another is the question [chapter 13](ch13-comparing-groups.md) answers.

## Optional: under the hood — why n − 1

Every formula for sample variance divides by n − 1 rather than n. The usual
explanation is "degrees of freedom", which explains nothing to anyone hearing it
for the first time.

Here is the actual reason, as an experiment. Take all 272 Old Faithful waiting
times as a complete population, so the true variance is known. Then repeatedly
draw samples of 5 and estimate it both ways.

```bio
let w = col(data.load("faithful"), "waiting")
let mu = mean(w)
let population_variance = sum(map(w, |v| (v - mu) * (v - mu))) / len(w)
println("true population variance " + str(population_variance))

fn divide_by_n(x) {
    let m = mean(x)
    sum(map(x, |v| (v - m) * (v - m))) / len(x)
}

set_seed(20260821)
let over_n = map(range(0, 4000), |i| divide_by_n(sample(w, 5)))
set_seed(20260821)
let over_n1 = map(range(0, 4000), |i| variance(sample(w, 5)))
println("average of 4000 estimates, dividing by n     " + str(mean(over_n)))
println("average of 4000 estimates, dividing by n - 1 " + str(mean(over_n1)))
```

```text
true population variance 184.14381487889264
average of 4000 estimates, dividing by n     148.93396000000035
average of 4000 estimates, dividing by n - 1 186.1674499999996
```

Dividing by n gives 148.9 against a true 184.1. **It is too small, and not by a
little — by about 19%.** It is not too small by accident: run it again with a
different seed and it is still too small. It is systematically wrong.

Dividing by n − 1 gives 186.2, essentially the right answer.

The reason: you do not know the true mean, so you use the sample's own mean.
The sample mean is, by construction, the point that makes the squared distances
from *this particular sample* as small as they can be. Measuring spread around
it therefore understates the spread around the true mean, every time. Dividing
by n − 1 instead of n scales the result back up by exactly the right amount.

Notice the size of the effect: for n = 5, dividing by 4 rather than 5 inflates
the estimate by 25%, and 148.9 × 5/4 = 186.2. The correction matters enormously
for small samples and barely at all for large ones — which is exactly when
people are tempted to ignore it.

<div class="plainly">

n − 1 is not a mathematical formality. Using n makes your variance
systematically too small, your standard errors too small, your confidence
intervals too narrow, and your p-values too small. Every error is in the
direction of overstating your certainty.

</div>

## What to remember

- Always report a spread with a centre.
- SD for symmetric data; IQR or MAD when there are extremes or skew.
- Spread is *more* fragile than centre — variance squares the damage.
- Compare SD against IQR as a free check for outliers and skew.
- The CV compares variability across different scales; it needs a true zero.
- Percentile gaps show skew directly.
- Divide by n − 1, or your uncertainty comes out too small.

## What to report

Give a centre and its matching spread in the original units: mean (SD) for an
approximately symmetric distribution, or median [Q1, Q3] for skewed data or
important extremes. Add the sample size and show the distribution. Variance is
usually a calculation to use, not the most understandable number to report.

<div class="plainly">

**The notation papers use.** *n* is the sample size. *x̄* ("x-bar") is the
sample mean. *s*, or SD, is the sample standard deviation. The Greek letters μ
(mu) and σ (sigma) are the mean and standard deviation of the whole population,
which you never see.

</div>

Next: [shape, skew and outliers](ch06-shape-and-outliers.md) — what to do about
the values that have been causing trouble in both of these chapters.
