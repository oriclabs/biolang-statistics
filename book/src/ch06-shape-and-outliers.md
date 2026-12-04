# 6. Shape, skew and outliers

<div class="plainly">

**In one sentence.** Shape decides which summaries are honest, and the extreme
values that distort them are a judgement call — not a calculation.

</div>

<div class="first-look">

**Start here — no maths.**

- **Everyday question:** Is the data balanced, stretched to one side, split into groups, or affected by unusual values?
- **Look first:** The histogram or ECDF, then the Q–Q plot when a normal-shaped reference matters.
- **Useful answer:** Which centre, spread, transformation or robust method is believable.
- **It cannot do:** Decide automatically that an unusual value is an error. Investigate its origin first.

</div>

Chapters 4 and 5 kept running into the same thing. The mean and median
disagreed. The SD dwarfed the IQR. One mistyped value moved everything. All of
that is *shape*, and this chapter is about naming it and deciding what to do.

## What shape tells you

Shape is not decoration. It tells you what a “typical” value means, whether one
spread is being dominated by extremes, and whether a proposed model is a useful
simplification.

| Shape you see | What it suggests | Practical response |
|---|---|---|
| One roughly balanced hump | Mean and SD may summarise it well | Check for unusual points, then use ordinary additive methods |
| Long right tail | A few large values pull the mean upward | Show mean and median; consider log scale or robust summaries |
| Long left tail | A few small values pull the mean downward | Investigate lower limits and use robust summaries if needed |
| Two or more humps | Different groups or processes may be mixed | Find and plot the groups; do not force one centre onto all of them |
| Heavy tails | Extreme values occur more often than a normal model expects | Use robust methods and inspect influence |
| Hard boundary or many zeros | The outcome cannot vary like an unlimited measurement | Consider a count, proportion or other outcome-specific model |

Shape does not identify the cause. A second hump could be two biological cell
types, two instruments or a data-processing mistake. It tells you which
question to investigate next.

## Skew, as a number

Comparing mean and median tells you skew exists. A skewness coefficient says how
much.

```bio
import "statdata" as data

let ozone = filter(col(data.load("airquality"), "Ozone"), |v| v != nil and v != "")
let shape = stats_shape(ozone).summary

println("skewness " + str(round(shape.skewness, 4)))
println("mean " + str(round(shape.mean, 3)) + "  median " + str(round(shape.median, 3)))
```

```text
skewness 1.2418
mean 42.129  median 31.5
```

Positive means a tail to the right. As rough guidance: below about 0.5 in
absolute value is near-symmetric, 0.5 to 1 is moderate, above 1 is strong.
Ozone at 1.24 is strongly right-skewed, which is what
[Figure 4.1](ch04-centre.md) showed.

`skewness` returns the same coefficient on its own, and `kurtosis` its
companion: how much of the spread comes from rare, far-out values, measured
against a normal distribution, which scores 0.

```bio
println("skewness " + str(round(skewness(ozone), 4)))
println("kurtosis " + str(round(kurtosis(ozone), 4)))
```

```text
skewness 1.2418
kurtosis 1.2903
```

A positive kurtosis means heavier tails than a normal curve of the same SD:
more values near the centre and more far away, fewer in between. Like
skewness it is one number standing in for a picture, and a few extreme
values move it a long way.

Do not take the thresholds too seriously. Skewness is a single number
summarising shape, and this book's whole argument is that a single number
summarising shape is not to be trusted on its own. It is a flag, not a verdict.

## Q-Q plots: do the sorted values follow the expected shape?

A Q–Q plot asks a simple question: if these data followed the reference shape,
where would the smallest, middle and largest values be expected to fall? It
sorts the observed values and compares each one with its expected position.

The reference is an upward-sloping line, not a horizontal line at zero. A
horizontal zero line belongs to a different picture, the residual plot of
[chapter 15](ch15-correlation-and-regression.md). In a Q–Q plot, dots following
the sloping line mean the two shapes are similar; systematic bending shows how
they differ.

<figure class="bl-figure">

{{#include ../../figures/out/ch06-ozone-qq.svg}}

<figcaption><span class="bl-figure-number">Figure 6.1.</span> Ozone against a
normal reference. Straight would mean the shapes match. The upward curve at the
right is the long tail: the largest days are far larger than a normal
distribution predicts.</figcaption>
</figure>

```bio,norun
normal_qq_plot(ozone)
```

Reading one takes practice, and there are only four patterns worth knowing:

| What you see | What it means |
|---|---|
| A straight line | The shape matches |
| Curve upward at the right | Right skew — a long upper tail |
| Both ends bending away from the line | Heavy tails; more extremes than normal |
| Both ends bending toward the line | Light tails; fewer extremes than normal |

The Q-Q plot beats a histogram for this because it does not depend on a bin
width, and it puts the tails — where the disagreement matters — at the edges
where you can see them.

<div class="not-true">

**Not true.** A normality test is the way to decide this.

Normality tests flag harmless departures when the sample is large and miss
serious ones when it is small. That is close to the opposite of useful;
[chapters 10](ch10-sampling.md) and [12](ch12-tests-and-p-values.md) explain
why.

Look at the Q-Q plot instead, and ask what the method you intend to use
actually requires. Often it is not normal-looking raw data at all.

</div>

## What counts as an outlier

The common rule is Tukey's: anything more than 1.5 × IQR beyond the quartiles.

```bio
let iqr = shape.q3 - shape.q1
println("q1 " + str(shape.q1) + "   q3 " + str(shape.q3) + "   iqr " + str(iqr))
println("upper fence " + str(shape.q3 + 1.5 * iqr))
let beyond = filter(ozone, |v| v > shape.q3 + 1.5 * iqr)
println("beyond it: " + str(len(beyond)) + " days — " + str(sort(beyond)))
```

```text
q1 18.0   q3 63.25   iqr 45.25
upper fence 131.125
beyond it: 2 days — [135, 168]
```

This rule is also how a **box plot** is drawn, which is why it matters even if
you never compute a fence yourself.

<figure class="bl-figure">

{{#include ../../figures/out/ch06-ozone-box.svg}}

<figcaption><span class="bl-figure-number">Figure 6.2.</span> The same 116 days
as a box plot. The dashed fence is not normally drawn; it is shown here to
explain where the right-hand whisker stops and why two days are drawn on their
own.</figcaption>
</figure>

The box runs from Q1 to Q3, so it holds the middle half of the data. The line
inside it is the median. Each whisker runs out to the last value still inside
its fence, and any value beyond a fence is drawn as a separate point.

```bio
let inside = filter(ozone, |v| v >= shape.q1 - 1.5 * iqr and v <= shape.q3 + 1.5 * iqr)
println("lower fence " + str(shape.q1 - 1.5 * iqr))
println("whiskers reach from " + str(min(inside)) + " to " + str(max(inside)))
```

```text
lower fence -49.875
whiskers reach from 1 to 122
```

The lower fence is below zero, where no reading can be, so the left whisker
simply stops at the smallest day. A box plot is five numbers and a rule. That
makes it compact, and it is also why it cannot show two humps.

Two days out of 116. Now — are they errors?

Almost certainly not. They are hot, still, sunny days in a New York summer, and
ground-level ozone genuinely spikes on days like that. **They are the most
interesting days in the dataset**, and an air quality analysis that discarded
them would have deleted the phenomenon it was studying.

<div class="not-true">

**Not true.** A value flagged by the 1.5 × IQR rule is an outlier and should be
removed.

The rule flags values that are *far from the middle*. It knows nothing about
whether they are wrong. On perfectly well-behaved normal data it flags about
0.7% of observations by construction — so in a sample of 1000, seven flagged
points is what you should expect to see, not evidence of anything.

For skewed data it is worse: the rule is symmetric and the distribution is not,
so it flags the long tail as a matter of arithmetic. Ozone's two "outliers" are
not anomalies. They are the tail.

</div>

## Three kinds of extreme value

The flag tells you where to look. What you find is one of:

**A mistake.** A transcription error, a unit mix-up, a sentinel like `-999` that
meant "missing", an instrument fault. Correct it if you can, remove it if you
cannot, and say that you did.

**A different population.** A value that is genuine but does not belong to the
question — an adult in a study of children, a control sample among treated ones.
Exclude it and state the rule you excluded it by, not the value.

**A real, extreme observation.** The most informative point you have. Ozone's
135 and 168. The customer worth more than the next hundred.

Only the first is a data problem, and **only knowing where the data came from
tells you which you are looking at.** No statistic can.

## What to do instead of deleting

If a point is not demonstrably wrong, the honest procedure is a **sensitivity
analysis**: report the result with it and without it.

- If the answer barely moves, say so and keep the point. The question is closed.
- If the answer changes materially, that is the finding. Your conclusion rests
  on one observation, and your readers need to know that.

This is a strictly better move than deletion, because it is impossible to do
dishonestly. It also removes the temptation that makes outlier removal
dangerous: deciding to drop a point *after* seeing which answer that gives is
p-hacking (choosing the analysis after seeing which gives the answer you want)
with extra steps.

<div class="plainly">

The alternative is to use methods that were never sensitive in the first place.
The median, the IQR, a trimmed mean and rank-based tests do not need the
decision to be made at all — which is often the cleanest way to avoid making it
badly.

</div>

## When there is no shape to describe

One more case, which the geyser has been making all along: sometimes shape
questions do not apply.

Old Faithful's waiting times have two humps. Their skewness is only about −0.4, which
would ordinarily suggest a nearly symmetric distribution. It is not one — it is
two distributions added together, and *every* summary of shape is misleading
about it in the same way every summary of centre was.

Count the modes before you describe the shape.

## What to remember

- Skewness quantifies what the mean-versus-median gap hints at. Treat it as a
  flag.
- Q-Q plots show shape without depending on a bin width, and show the tails
  clearly.
- The 1.5 × IQR rule flags distance from the middle, not error — and flags the
  tail of any skewed distribution automatically.
- Errors, wrong-population values and genuine extremes look identical in the
  data and are told apart only by knowing its provenance.
- Report with and without, rather than deleting.
- Two humps means no shape summary applies.

Next: [transformations](ch07-transformations.md) — changing the scale so the
shape stops being a problem.
