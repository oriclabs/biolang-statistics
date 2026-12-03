# 7. Transformations and standardising

<div class="plainly">

**In one sentence.** Changing the scale you measure on can turn awkward data
into well-behaved data — and it changes what your answer means, which is the
part people forget.

</div>

<div class="first-look">

**Start here — no maths.**

- **Everyday question:** Are units or a long tail preventing a fair comparison?
- **Look first:** Skew, changing spread, zeros, negative values and the meaning of the original scale.
- **Useful answer:** Standardising makes scales comparable; transforming changes shape or spread.
- **It cannot do:** Remove bias, create normal data by magic, or replace assay-specific normalisation.

</div>

[Chapter 6](ch06-shape-and-outliers.md) diagnosed shape. This chapter does
something about it, with two quite different tools that are often confused:
**standardising**, which makes variables comparable, and **transforming**, which
changes shape.

## Standardising: putting variables on one scale

Iris flowers were measured in centimetres — sepals around 6 cm, petal widths
around 1 cm.

```bio
import "statdata" as data

let iris = data.load("iris")
let sepal = col(iris, "Sepal.Length")
let petal = col(iris, "Petal.Width")

println("sepal length  mean " + str(round(mean(sepal), 3)) + "  sd " + str(round(stdev(sepal), 3)))
println("petal width   mean " + str(round(mean(petal), 3)) + "  sd " + str(round(stdev(petal), 3)))
```

```text
sepal length  mean 5.843  sd 0.828
petal width   mean 1.199  sd 0.762
```

Is a sepal of 5.1 cm more unusual than a petal width of 0.2 cm? The raw numbers
cannot say, because they are quantities of different things.

A **z-score** subtracts the mean and divides by the standard deviation, giving
"how many standard deviations from average":

```bio
fn z(x) {
    let m = mean(x)
    let s = stdev(x)
    map(x, |v| (v - m) / s)
}

let zs = z(sepal)
println("standardised: mean " + str(round(mean(zs), 10)) + "  sd " + str(round(stdev(zs), 10)))
println("first flower: sepal " + str(sepal[0]) + " -> z " + str(round(zs[0], 4)))
println("              petal " + str(petal[0]) + " -> z " + str(round(z(petal)[0], 4)))
```

```text
standardised: mean -0.0  sd 1.0
first flower: sepal 5.1 -> z -0.8977
              petal 0.2 -> z -1.3111
```

Now they are comparable. That flower is 0.90 standard deviations below average
on sepal length and 1.31 below on petal width — unremarkable on one, more
unusual on the other.

Standardising is required by methods that measure distances between
observations across several variables (such as the clustering and PCA of the
advanced routes). Without it, whichever variable happens to be measured in
larger units dominates, purely because of the units.

<div class="not-true">

**Not true.** Standardising makes data normally distributed.

It does not change the shape at all. Subtracting a constant slides the
distribution; dividing by a constant rescales it. Skew, humps, gaps and outliers
survive untouched — the axis numbers change and nothing else does.

Standardised skewed data is still skewed. A "z-score of 3" only means "unusual"
if the shape was normal to begin with.

</div>

## Transforming: changing the shape

A transformation applies a non-linear function, and non-linear is the point:
it stretches part of the scale and compresses another.

<div class="plainly">

**What a logarithm is.** A logarithm answers "how many times do I multiply to
get here?" Each doubling adds the same amount to the log:

```bio
println("log(2) " + str(round(log(2.0), 4)))
println("log(4) " + str(round(log(4.0), 4)))
println("log(8) " + str(round(log(8.0), 4)))
println("exp(log(8)) " + str(round(exp(log(8.0)), 4)))
```

```text
log(2) 0.6931
log(4) 1.3863
log(8) 2.0794
exp(log(8)) 8.0
```

Every doubling added 0.69. So on a log scale, equal steps mean equal
multiplications. `log` here is the **natural log**, the one most statistics
software means by `log`, and `exp` undoes it. Other bases, such as 10 or 2,
change the numbers on the axis, never the shape.

</div>

Ozone was strongly right-skewed. Take logs:

```bio
let ozone = filter(col(data.load("airquality"), "Ozone"), |v| v != nil and v != "")
let logged = map(ozone, |v| log(v))
let after = stats_shape(logged).summary

println("skewness before " + str(round(stats_shape(ozone).summary.skewness, 4)))
println("skewness after  " + str(round(after.skewness, 4)))
println("mean " + str(round(after.mean, 4)) + "   median " + str(round(after.median, 4)))
```

```text
skewness before 1.2418
skewness after  -0.5623
mean 3.4185   median 3.4499
```

Skew has gone from +1.24 to −0.56, and mean and median now nearly agree. The
long tail is gone.

<figure class="bl-figure">

{{#include ../../figures/out/ch07-ozone-log.svg}}

<figcaption><span class="bl-figure-number">Figure 7.1.</span> The same 116 days
on both sides. Nothing was removed to produce the right-hand panel — only the
scale changed.</figcaption>
</figure>

Notice it overshot, into moderate left skew: −0.56 is just past the 0.5 mark
from [chapter 6](ch06-shape-and-outliers.md). Transformation is a blunt
instrument, and "roughly symmetric" is the realistic goal.

**Why a log works.** It compresses large values much more than small ones: the
gap from 1 to 10 becomes the same size as the gap from 10 to 100, whichever
base you use. A long right
tail is exactly a few values many times larger than the rest, so a log is
precisely the right medicine — and it is the natural scale for anything that
grows by multiplication rather than addition.

Which is most things that are skewed: concentrations, incomes, populations,
gene expression, reaction rates.

## Counts often want a square root

Chapter 13 will need groups with comparable spread. The insect sprays do not
have it:

```bio
let sprays = data.load("InsectSprays")
let count = col(sprays, "count")
let spray = col(sprays, "spray")
fn group(s) { map(filter(zip(count, spray), |r| r[1] == s), |r| r[0]) }

for s in ["A", "C", "F"] {
    let g = group(s)
    println(s + "  raw sd " + str(round(stdev(g), 3)) +
            "   sqrt sd " + str(round(stdev(map(g, |v| sqrt(v))), 3)))
}
```

```text
A  raw sd 4.719   sqrt sd 0.624
C  raw sd 1.975   sqrt sd 0.763
F  raw sd 6.213   sqrt sd 0.751
```

Raw, the spreads differ by a factor of three. On the square-root scale they are
nearly identical.

That is not luck. For counts of events (chapter 9 calls them Poisson-like),
variance grows with the mean — a
plot averaging 16 insects varies more than one averaging 2 — and the square
root approximately stabilises that relationship. It can make an equal-variance
method more reasonable when it was not reasonable on the original scale.

It is not a universal prescription for count data. Overdispersed biological
counts, library-size differences and many zeros usually need a count model or
a domain-specific normalisation rather than an automatic square root.

## The catch: your units are gone

```bio
println("mean of the logs        " + str(round(after.mean, 4)))
println("exp of that             " + str(round(exp(after.mean), 4)))
```

```text
mean of the logs        3.4185
exp of that             30.5241
```

30.52 is not the mean ozone concentration. The mean is 42.13, as
[chapter 4](ch04-centre.md) reported. **Exponentiating the mean of the logs
gives the geometric mean** — the same 30.52 that chapter printed.

This is the trap of transformation, and it is not a rounding matter: those two
numbers differ by 38%. Averaging on a transformed scale and coming back gives a
different centre, and you have to know which one you are reporting.

<div class="plainly">

Transform for the analysis, then decide deliberately how to report:

- **Report on the transformed scale** and say so — "mean log ozone 3.42".
- **Back-transform and name what you get** — "geometric mean 30.5 ppb", never
  "mean 30.5 ppb".
- For a ratio-like question, back-transformed differences become *ratios*,
  which is often exactly what you wanted: a difference of 0.69 in natural logs
  is a factor of two.

</div>

## Choosing, and the limits

| Data | Try | Because |
|---|---|---|
| Right-skewed, all positive | log | Compresses the tail; suits multiplicative quantities |
| Counts of events | square root | Often stabilises variance growing with the mean |
| Proportions | logit | Unbounds a 0–1 scale |
| Right-skewed with zeros | `log(x + 1)`, or square root | log(0) is undefined |
| Left-skewed | square or cube | Stretches the upper end |

Two hard limits.

**A transformation cannot fix a bimodal distribution.** Old Faithful's two humps
stay two humps under any transformation that keeps the order of the values —
you can stretch the axis, but you
cannot merge the peaks. Two humps is a signal that two things were mixed, and
the answer is to separate them, not to rescale them.

**A transformation cannot fix bias.** If your sample was collected badly, every
scale you view it on is equally wrong.

<div class="not-true">

**Not true.** Try transformations until the data looks normal.

Choose the transformation from what the quantity *is* — multiplicative, a count,
a proportion — before looking at the result. Searching a menu of transformations
for the one that gives the nicest p-value is p-hacking (choosing the analysis
after seeing which gives the answer you want), and it is harder to spot
than most because each individual step looks like diligence.

</div>

## What to remember

- Standardising rescales; it does not change shape. Transforming changes shape.
- z-scores make variables comparable, and are required by anything
  distance-based.
- Logs suit multiplicative quantities; square roots suit counts.
- Back-transforming a mean gives a geometric mean — a different number, by 38%
  here. Name it correctly.
- Nothing rescales away two humps, or bias.
- Pick the transformation from the quantity, not from the result.

Next: [probability](ch08-probability.md) — the machinery underneath everything
from here on.
