# 3. Looking at data

<div class="plainly">

**In one sentence.** Draw the distribution before you summarise it, because
every summary throws information away and the picture tells you which
information you are about to lose.

</div>

<div class="first-look">

**Start here — no maths.**

- **Everyday question:** What pattern is hidden behind the summary number?
- **Look first:** A plot of the individual observations, with groups kept visible.
- **Useful answer:** Whether there is one cluster, several groups, skew, gaps or unusual values.
- **It cannot do:** Explain why a pattern exists; the study and subject matter must do that.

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

A **histogram** cuts the horizontal axis into equal-width intervals and draws a
bar over each one, as tall as the number of values that fall inside it. Each
interval is called a **bin**; this picture has 24 of them.

The figure was drawn by this script, from the same data:

```bio
let svg = histogram(waiting, {
    bins: 24,
    title: "Waiting time between Old Faithful eruptions (272 eruptions)"
})
```

There are two clusters: short waits around 55 minutes and long waits around 80.
Between them, at 65 minutes, is a trough where almost nothing happens.

The mean is 70.9. The median is 76. **Neither describes the geyser.** The mean
lands in the quiet zone — a waiting time that Old Faithful rarely produces. The
median sits inside the upper hump, so it describes the long waits and says
nothing about the third of eruptions in the lower one.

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

## The bin width is a choice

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

## The plot with nothing to choose

There is a way to draw a distribution that has no setting to get wrong. For
each value on the axis, plot the **proportion of the data at or below it**.
That is the *empirical cumulative distribution function*, and it uses every
observation exactly as it is.

<figure class="bl-figure">

{{#include ../../figures/out/ch03-faithful-ecdf.svg}}

<figcaption><span class="bl-figure-number">Figure 3.2.</span> The same 272
waiting times. Each eruption is one step up. The steep stretches are the two
clusters; the flat stretch across the middle is the gap between them. Nothing
in this picture was chosen by the person who drew it.</figcaption>
</figure>

```bio
ecdf_plot(waiting, {
    xlabel: "minutes until the next eruption",
    ylabel: "proportion of eruptions at or below"
})
```

It is a staircase because the data is: the curve is genuinely flat between one
observation and the next, because no eruption waited that long. Reading it
takes a moment of practice, and then it repays the effort:

- **Steep** means many values close together — a cluster.
- **Flat** means a gap where nothing happened.
- Where the curve crosses 0.5, that is the **median**. Here it is around 76,
  and you can read it straight off the axis.
- The height at any value is the proportion below it. At 65 minutes the curve
  is near 0.35, so just over a third of waits are shorter than 65.

Both plots show the same two humps. The histogram shows them more obviously and
the ECDF shows them more honestly, which is why it is worth having both.

<div class="not-true">

**Not true.** A smooth density curve avoids the bin-width problem.

It looks like it has escaped the choice. It has renamed it. Instead of a bin
width a density has a **bandwidth**, and the picture changes with it in exactly
the same way:

```bio
# bandwidth chosen for you: 3.99
density_plot(waiting)
# eight bumps
density_plot(waiting, {bandwidth: 1.0})
# one
density_plot(waiting, {bandwidth: 12.0})
```

<figure class="bl-figure">

{{#include ../../figures/out/ch03-bandwidth-choice.svg}}

<figcaption><span class="bl-figure-number">Figure 3.3.</span> The same 272
waiting times, smoothed three ways, on one shared pair of axes. The ticks along
the bottom are the eruptions themselves. At bandwidth 1 the curve has eight
bumps and is mostly counting individual eruptions; at 12 it has one and the gap
has been smoothed away; the default finds the two that are really
there.</figcaption>
</figure>

A smooth curve is not more trustworthy than a bar chart. It is a bar chart with
the choice moved somewhere less visible, and with the added suggestion that
something was measured between the points where nothing was.

The default is worth knowing rather than trusting. BioLang picks it with
**Silverman's rule** — roughly, the spread of the data divided by a power of how
much data there is — which is the same rule R uses and is a reasonable guess for
one hump. It has no way of knowing your data has two. Draw more than one.

</div>

## Choosing what to draw

Choosing a plot is not choosing a decoration. It is choosing which question
the page will answer. Five plots answer most first questions:

| Your question | What the data look like | Start with | What to inspect |
|---|---|---|---|
| What values did I actually observe? | One numeric variable, modest sample | Dot plot: one dot per value | Every value, repeats, gaps and extremes |
| What shape do the values make? | One numeric variable | Histogram | Humps, skew, gaps and tails |
| How much of the data lies below a given value? | One numeric variable | ECDF, the proportion of values at or below each point | Median, clusters and gaps |
| Which categories are common or rare? | One categorical variable | Ordered bar chart | Counts or proportions, rare and absent categories |
| Do two measurements move together? | Two numeric variables | Scatter plot | Direction, curve, clusters, fan shape and points far from the rest |

“Start with” matters. A first plot is a way into the data, not a final answer.
If it exposes something unexpected, draw the follow-up that can distinguish
the possible explanations.

### Three decisions that prevent many wrong plots

**Show individual observations when you can.** With a small sample, a mean bar
or a box alone throws away the most useful information. Actual points reveal
sample size, repeats, gaps, overlap and unusual cases. With thousands of
points, use transparency, small marks, binning or contours so dense regions do
not become an opaque blob.

**Preserve pairing and order.** Two separate group summaries hide who changed.
A connected-dot plot shows whether nearly everyone moved in the same direction
or whether a mean difference was caused by a few people. A line joins values
only when the order means something, usually time; joining unrelated categories
invents a journey that never happened.

**Name the denominator.** A bar can mean 80 patients or 80% of patients. When
groups have different sizes, counts and percentages answer different questions.
Write the denominator in the label or caption rather than asking the reader to
guess it.

The [plot atlas](plot-atlas.md) has the rest: plots for groups, before-and-after
pairs, time order, two categorical variables and missing values, what each
plot hides, and how the choice changes between twenty values and twenty
thousand.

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
- Bin width is an argument, not a setting — and a density's bandwidth is the
  same argument in smoother clothes.
- The ECDF has no such setting at all, and is worth learning to read.
- Most data problems are visible and are not statistical.

Next: [the centre](ch04-centre.md) — the mean, the median, and how to tell
which one is lying to you. Two reference pages sit in between, the
[plot atlas](plot-atlas.md) and the
[guide to spotting data problems](data-quality-visual-guide.md): read the first
section of each now and return when you need them.
