# 3. Looking at data

<div class="plainly">

**In one sentence.** Draw the distribution before you summarise it, because
every summary throws information away and the picture tells you which
information you are about to lose.

</div>

There is a strong temptation, when handed a column of numbers, to compute the
average immediately. It is one line of code and it produces a single tidy
number, which feels like progress.

This chapter is about why that is the wrong first move, and it makes the case
with a geyser.

## The geyser

Old Faithful, in Yellowstone, erupts at intervals. Between 1989 and 1990,
Azzalini and Bowman recorded 272 consecutive eruptions: how long each eruption
lasted, and how long visitors waited for the next one.

```bio
import "statdata" as data

let faithful = data.load("faithful")
let waiting = col(faithful, "waiting")

println(mean(waiting))
println(median(waiting))
```

```text
70.8970588235294
76.0
```

So: about 71 minutes between eruptions. Slightly more than an hour. If you were
writing a visitor leaflet you would print "roughly every 71 minutes" and move
on.

That leaflet would be wrong, and not slightly wrong. It would send people away
at the one time they are least likely to see anything.

## Now look at it

<figure class="bl-figure">

{{#include ../../figures/out/ch03-faithful-waiting.svg}}

<figcaption><span class="bl-figure-number">Figure 3.1.</span> Waiting times
between 272 consecutive Old Faithful eruptions. There is no single typical
wait. There are two, and the average sits in the gap between them.</figcaption>
</figure>

The figure was drawn by this script, from the same data:

```bio
let svg = histogram(waiting, {
    bins: 24,
    title: "Waiting time between Old Faithful eruptions (272 eruptions)"
})
```

There are two clusters: short waits around 55 minutes and long waits around 80.
Between them, at 65 minutes, is a trough where almost nothing happens.

The mean is 70.9. The median is 76. **Neither corresponds to a common outcome.**
The mean in particular lands in the quiet zone — it describes a waiting time
that Old Faithful rarely produces.

<div class="not-true">

**Not true.** The average tells you what to expect.

The average tells you where the values balance. When a distribution has one
hump, that is usually close to what you should expect. When it has two, the
balance point can be the least likely place to be. Old Faithful is not an
exotic counterexample; bimodal data turns up whenever two different mechanisms
are mixed together — two kinds of eruption, two populations of patients, two
manufacturing lines.

</div>

## What the summary hid

The summary and the picture come from the same 272 numbers:

```bio
let s = summary(waiting)
println("count  " + str(s.count))
println("min    " + str(s.min))
println("mean   " + str(s.mean))
println("median " + str(s.median))
println("max    " + str(s.max))
println("sd     " + str(s.sd))
```

```text
count  272
min    43.0
mean   70.8970588235294
median 76.0
max    96.0
sd     13.594973789999393
```

Everything there is true. Min 43, max 96, spread about 13.6. None of it
says "two humps". No collection of centre-and-spread numbers can, because
centre and spread are answers to questions that assume there is one hump to
begin with.

This is the general point, and it is worth stating plainly:

<div class="plainly">

A summary statistic answers a specific question. If the shape of your data
makes that question meaningless, the statistic still returns a number, and the
number still looks reasonable.

</div>

## Choosing what to draw

You do not need many kinds of plot. You need to match the plot to the number of
variables and their type.

| What you have | What to draw | What it shows you |
|---|---|---|
| One numeric variable | Histogram, or density | Humps, skew, gaps, outliers |
| One categorical variable | Bar chart | Which categories dominate, which are rare |
| One numeric, one categorical | Box plot, or violin | Whether groups differ, and how much they overlap |
| Two numeric variables | Scatter plot | Shape of the relationship, and its outliers |
| One numeric over time | Line plot | Trend, seasonality, sudden changes |

The histogram deserves one warning: **the bin width is a choice, and it changes
the story.**

```bio
histogram(waiting, {bins: 6})
histogram(waiting, {bins: 24})
histogram(waiting, {bins: 90})
```

With 6 bins the two humps blur into one lump and the leaflet's "71 minutes"
looks defensible. With 90 bins, each bar is a handful of eruptions and the
picture is mostly noise. Neither is dishonest; both are the same data. When you
read someone else's histogram, the bin width is part of the argument they are
making.

## The other reason to look

The second job of a plot is catching the things that are not statistics
problems at all: the impossible value, the column that was read as text, the
sentinel `-999` that means "missing", the duplicate rows from a double export.

These are extremely common, they will silently destroy any analysis you do
afterwards, and a histogram finds most of them in one second — a value at −999
sits alone at the far left of the axis where you cannot miss it. No test will
tell you; the test will just quietly return a wrong answer.

## What to remember

- Plot the distribution before computing a summary of it.
- A single number cannot describe a distribution with two humps, and will not
  warn you that it failed.
- Match the plot to the type and number of variables.
- Bin width is an argument, not a setting.
- Most data problems are visible and are not statistical.

Next: [the centre](ch04-centre.md) — the mean, the median, and how to tell
which one is lying to you.
