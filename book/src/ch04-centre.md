# 4. The centre

<div class="plainly">

**In one sentence.** "Average" is not one thing, the choices disagree with each
other whenever data is skewed, and which one is honest depends on what question
you are answering.

</div>

<div class="first-look">

**Start here — no maths.**

- **Everyday question:** What value best represents a typical observation?
- **Look first:** Whether the distribution is balanced, skewed, grouped or affected by extremes.
- **Useful answer:** Mean for an equal-share balance point; median for a halfway point; mode for the commonest value.
- **It cannot do:** Describe variability. A centre always needs a spread and a plot.

</div>

Everyone knows how to find an average: add the numbers up, divide by how many
there are. That is the *arithmetic mean*, and it is the right answer often
enough that most people never learn there was a choice.

This chapter is about the times it is the wrong answer, and how to tell.

## What the mean actually is

The mean is the **balance point**. If you put the values on a see-saw, spaced
along a ruler, the mean is where you would put the pivot.

This has an immediate consequence: a value far out on one side moves the pivot,
and how far it moves depends on how far away it is. Every observation gets a
vote, and distant observations vote loudly.

The median is different. Sort the values, take the middle one. It is the
**halfway point** — half the data below, half above. It does not care how far
away the extremes are, only that they are on one side.

For symmetric data the two agree and the distinction is academic. For skewed
data it is not.

## Ozone

Ground-level ozone was measured in New York on 116 days in the summer of 1973.

```bio
import "statdata" as data

let air = data.load("airquality")
let ozone = filter(col(air, "Ozone"), |v| v != nil and v != "")

println("n      " + str(len(ozone)))
println("mean   " + str(mean(ozone)))
println("median " + str(median(ozone)))
println("max    " + str(max(ozone)))
```

```text
n      116
mean   42.12931034482759
median 31.5
max    168
```

The mean is 42, the median is 31.5. That is a difference of a third, from the
same 116 numbers.

<figure class="bl-figure">

{{#include ../../figures/out/ch04-ozone-skew.svg}}

<figcaption><span class="bl-figure-number">Figure 4.1.</span> Ozone on 116
summer days. Most days are low; a handful reach four or five times the typical
level. The long right tail is what pulls the mean above the median.</figcaption>
</figure>

This shape — a pile-up at the low end, a long tail to the right — is called
**right-skewed**, and it is probably the most common shape in real data.
Incomes, house prices, waiting times, pollutant concentrations, gene expression
counts, hospital stays: all of them look like this.

The rule is easy to remember once you have seen the see-saw: **the mean is
pulled towards the tail.** Right-skewed data therefore often has mean above
median; left-skewed data often has mean below. This is a useful clue, not a
definition: unusual shapes and mixtures can break the shortcut, so look at the
distribution too.

<div class="plainly">

Comparing the mean and the median is a free skewness check. If they are close,
nothing is flagged — which is not the same as symmetric: Old Faithful's two
humps pass this check. If the mean is well above the median,
there is a right tail — and you should go and look at it.

</div>

Neither number is wrong here. They answer different questions:

- *"If the summer's total ozone were shared equally across days, how much per
  day?"* — that is the mean, 42.
- *"What was a typical day like?"* — that is the median, 31.5.

Report the mean for a total, the median for a typical case. Reporting the mean
and calling it typical is where it goes wrong.

## One wrong keystroke

Michelson measured the speed of light 100 times in 1879. The values are recorded
as km/s less 299,000.

```bio
let speed = col(data.load("morley"), "Speed")
println("mean   " + str(mean(speed)))
println("median " + str(median(speed)))
```

```text
mean   852.4
median 850.0
```

Symmetric data: the two agree, as they should. Now suppose the last value was
mistyped — 870 entered as 8700, one extra zero:

```bio
let typo = concat(slice(speed, 0, 99), [8700.0])
println("mean with typo   " + str(mean(typo)))
println("median with typo " + str(median(typo)))
```

```text
mean with typo   930.7
median with typo 850.0
```

One keystroke moved the mean by 78 — a shift far larger than the real
experimental variation the whole study was trying to measure. The median did
not move at all.

This is what "robust" means. A statistic is robust if a small number of
arbitrary values cannot move it far. The median is robust; the mean is not.
A single bad row in a spreadsheet is a very ordinary event.

## Trimmed means

You do not have to choose between "use everything" and "use only the middle
one". A **trimmed mean** throws away a percentage from each end and averages
the rest:

```bio
let sorted = sort(speed)
let trimmed = slice(sorted, 10, 90)
println("10% trimmed mean " + str(mean(trimmed)))
```

```text
10% trimmed mean 852.25
```

`trimmed_mean` does the sorting and slicing for you; its second argument is
the fraction removed from each end:

```bio
println("10% trimmed mean " + str(trimmed_mean(speed, 0.1)))
```

```text
10% trimmed mean 852.25
```

Against the full mean of 852.4. On clean symmetric data trimming changes almost
nothing — which is the point: it costs you very little when you did not need it,
and protects you when you did.

The trimming fraction is a decision you must declare. Trimming until the answer
looks good is not analysis.

## The other means

"Arithmetic" is a qualifier because there are others, and they are the right
answer for particular kinds of quantity.

```bio
let m = stats_means(ozone)
println("arithmetic " + str(m.arithmetic_mean))
println("geometric  " + str(m.geometric_mean))
println("harmonic   " + str(m.harmonic_mean))
```

```text
arithmetic 42.12931034482759
geometric  30.524056206475894
harmonic   19.17358295022719
```

Three legitimate averages of the same 116 numbers, ranging from 19 to 42.
`geometric_mean(ozone)` and `harmonic_mean(ozone)` return the same two values
on their own; both refuse data containing zero or a negative number, for which
neither mean is defined.

**Geometric mean** — multiply the values and take the *n*th root. Use it for
things that compound or are ratios: growth rates, fold-changes, concentrations
spanning orders of magnitude. Two years of +50% then −50% is not 0% on average;
the geometric mean correctly reports the loss. It is equivalent to averaging on
a log scale, which is why it suits right-skewed data — note that at 30.5 it sits
much closer to the median than the arithmetic mean does.

**Harmonic mean** — the reciprocal of the mean of the reciprocals. Use it for
rates over a fixed distance. Drive somewhere at 30 km/h and back at 60, and your
average speed is 40, not 45.

**Weighted mean** — when observations do not deserve equal votes: group means
weighted by group size, measurements weighted by precision.

You do not need to memorise the formulas. You need to notice when the quantity
you are averaging is a ratio or a rate, because that is when the plain
arithmetic mean quietly gives a wrong answer that nothing will flag.

## The mode, and when there isn't a centre at all

The **mode** is the most frequent value. For unordered categories it is the only
one of the three that means anything: there is no arithmetic mean of *red,
blue, red, green*.

For numeric data the mode is mostly useful as a warning device — because
counting the humps is how you discover that the question "what is the centre?"
has no answer. Which is where [chapter 3](ch03-looking-at-data.md) came in:
Old Faithful's waiting times have two modes, its mean is 70.9, and the geyser
almost never waits 70.9 minutes.

<div class="not-true">

**Not true.** Every dataset has a typical value, and the average is it.

A distribution with two humps has two typical values and no single one. A
distribution with a long tail has a typical value that the mean overstates. The
mean is always computable, always looks reasonable, and never warns you.

</div>

## Why there is more than one centre

“Typical” can mean different things. No formula can choose the meaning for you:

- **Equal share:** pool the total and divide it equally — use the arithmetic mean.
- **Middle person:** half are below and half above — use the median.
- **Common value or category:** ask what occurs most — use the mode.
- **Typical multiplier:** combine growth ratios or fold-changes — use the geometric mean.
- **Typical rate over a fixed amount:** combine speeds or rates — use the harmonic mean.
- **A mean protected from a few extremes:** remove equal portions from both ends — use a trimmed mean.

These methods disagree because they deliberately protect different meanings.
The disagreement is useful: a mean far above the median points toward a long
upper tail or an unusual large value; several modes suggest that one centre may
not exist at all.

## A quick centre chooser

| Situation | Use | Because |
|---|---|---|
| Roughly symmetric, no wild values | Mean | Uses all the data, and standard methods build on it |
| Skewed | Median, or say both | The mean describes a total, not a typical case |
| Possible errors or extreme values | Median or trimmed mean | One bad row cannot move it |
| Multiplicative ratios, growth, fold-changes | Geometric mean | Multiplication rather than addition defines the change |
| Rates measured over equal distances or amounts | Harmonic mean | Time or another reciprocal quantity is what adds |
| Categories | Mode | Nothing else is defined |
| Two or more humps | None of them | Report the humps instead |

The instruction that covers most of it: **compute the mean and the median. If
they disagree, find out why before reporting either.**

## What to remember

- The mean balances; the median splits. Both are correct, for different
  questions.
- The mean is pulled towards extremes. Mean well above median often signals a
  right tail, but the plot decides.
- The median and the trimmed mean survive bad data; the mean does not.
- Multiplicative ratios often suit the geometric mean; rates over equal
  distances or amounts often suit the harmonic mean.
- If there are two humps, no measure of centre is an honest summary.

Next: [spread and position](ch05-spread.md) — because a centre without a spread
is half of an answer.
