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

## Choosing what to draw

Choosing a plot is not choosing a decoration. It is choosing which question
the page will answer. The same dataset can need several different pictures
because “what values occurred?”, “do the groups differ?” and “did each person
change?” are different questions.

Before opening a chart menu, answer these four plain-language questions:

1. **What does one row represent?** A person, patient visit, animal, gene,
   country or day? If one person appears on several rows, those rows are
   related rather than independent.
2. **What do I want to learn?** Values, shape, group difference, relationship,
   change over time, uncertainty or missingness?
3. **What kind of variables answer that question?** Numbers, categories, dates
   or an ordered sequence?
4. **Is there important structure?** The same units measured twice, repeated
   measurements, groups, batches, locations or unequal observation times?

That produces a more useful starting map:

| Your question | What the data look like | Start with | What to inspect |
|---|---|---|---|
| What values did I actually observe? | One numeric variable, modest sample | Dot or strip plot | Every value, repeats, gaps and extremes |
| What shape do the values make? | One numeric variable | Histogram **and** ECDF | Humps, skew, boundaries, gaps and tails |
| Which categories are common or rare? | One categorical variable | Ordered bar chart | Counts or proportions, rare and absent categories |
| How do groups differ? | Numeric outcome plus group category | Jittered points plus box or violin summary | Shift, overlap, spread, outliers and group size |
| Did the same units change? | Before/after or matched numeric values | Connected-dot or slope plot | Direction and size of every unit's change |
| Do two measurements move together? | Two numeric variables | Scatter plot | Direction, curve, clusters, fan shape and influential cases |
| What changed over time? | Numeric value in time order | Points joined by lines | Trend, cycles, sudden changes, gaps and dependence |
| Are two categories associated? | Two categorical variables | Proportional bars or mosaic | Conditional proportions and small cells |
| Which estimates are important and precise? | Effects plus confidence intervals | Interval or forest plot | Direction, practical size and uncertainty |
| Where is information missing? | Missing/not-missing indicators | Missingness map | Variables, groups or times missing together |
| How do many variables move together? | Several numeric variables | Small scatterplot matrix or heatmap | Groups, redundancy and blocks of association |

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

### First explain what the data contain

A plot cannot repair a vague description of the data. Before drawing, say what
one observation is and inspect a few basic facts:

| Check | Example | Why the picture depends on it |
|---|---|---|
| Unit being observed | one patient, one visit, one gene | Repeated rows from one patient must not look like unrelated people |
| Meaning and unit | age in years, expression count, blood group | Units decide meaningful distances, limits and labels |
| Variable kind | numeric, category, date or ordered score | A histogram needs meaningful numeric distances; bars do not |
| Possible range | proportion 0–1, score 0–10, count at least 0 | A pile-up at a boundary may be real, not a plotting error |
| Sample size | 18 people or 180,000 reads | Marks that are clear at 18 can merge into a solid block at 180,000 |
| Missing values | 4 of 60 visits absent | A plot of complete rows alone can hide selective loss |
| Group and pairing | treatment arm, batch, before/after ID | These decide which comparisons and connections are honest |

Suppose a table has a column called `score`. That name alone is not enough.
It could be a continuous laboratory measurement, a whole-number symptom scale,
an ordered severity label or repeated scores from the same patients. Those
four meanings can require four different plots even if the column looks
numeric in a spreadsheet.

### What the same numeric data look like in different plots

Each plot keeps some information and compresses something else:

| Plot | What you will see easily | What becomes hard or invisible | When it is a poor choice by itself |
|---|---|---|---|
| Dot or strip plot | Every observation, repeats, gaps and sample size | Dense piles can cover one another | Large datasets unless marks are transparent, jittered, sampled or binned |
| Histogram | Broad shape, humps, gaps, skew and tails | Exact values; appearance changes with bin width | Very small samples, or when only one convenient bin width is shown |
| Density curve | Smooth shape and easy group overlays | Actual observations, sample size and the chosen smoothing | Small samples, bounded data, or data with many exact ties unless raw values are also shown |
| ECDF | Every observation contributes; medians, percentiles and group shifts | Humps are less immediate to an unfamiliar reader | When the audience needs a quick first view of local clusters—pair it with a histogram |
| Box plot | Median, middle half, broad spread and flagged extremes | Humps, gaps, group size and most individual values | One group alone, tiny groups, or any case where shape is the main question |
| Mean with error bars | Chosen centre and chosen uncertainty | Almost the entire distribution | As the only display of raw groups; very different datasets can produce the same mean and error bar |

<figure class="bl-figure">

{{#include ../../figures/out/plot-atlas-one-variable.svg}}

<figcaption><span class="bl-figure-number">Figure 3.2.</span> Four pictures of the same values. The dots preserve observations, the histogram groups them into bins, the density smooths them and the ECDF accumulates them. No view is “the data itself”: each makes one feature easy to see and another less visible.</figcaption>
</figure>

This is why “histogram **or** box plot?” is often the wrong question. A
histogram answers “what shape?”, while a box plot answers “where are a few
compact landmarks?” If both questions matter, use both—or show raw points with
a compact summary.

### Small and large datasets fail in different ways

There is no magic sample size at which one chart becomes illegal. The practical
test is whether separate observations remain visible and whether rare but
important structure survives the compression.

| Situation | A useful first view | What you are likely to see | What to avoid or repair |
|---|---|---|---|
| A few numeric observations | Dot plot with every value | Repeats, gaps, exact extremes and how little evidence there is | A smooth density can invent a convincing shape from too few values |
| Dozens to hundreds of numeric observations | Histogram at several bin widths plus ECDF | Overall shape, clusters, skew, tails and percentiles | A box alone hides shape; one histogram width may create or erase a hump |
| Thousands or millions of numeric observations | Histogram, ECDF or binned density with counts reported | Stable common patterns and rare tails if the scale includes them | Drawing every opaque point creates a solid block; aggressive sampling may erase rare cases |
| A few observations per group | Jittered points, with pairing shown when present | Every group's actual evidence and overlap | Violin shapes and mean bars look more certain than the data deserve |
| Many observations per group | Transparent points or distribution summaries plus group sizes | Small shifts, unequal spread, subgroups and overlap | Tiny differences can look important; add an effect size and meaningful scale |
| A small scatter plot | Every point, labels for unusual cases if needed | The actual form and which points affect it | A correlation number alone hides curves and influential observations |
| A very large scatter plot | Transparent points, hexagonal bins, contours or a representative sample checked against all data | Dense regions, several clouds and changing spread | Opaque points hide density; sampling alone may miss rare clusters |
| A short time series | Points joined in time order | Individual jumps and gaps | A heavily smoothed line can hide the events that matter |
| A long or repeated time series | Thin lines, aggregation with intervals, facets or a time heatmap | Trend, cycles, change points and differences between units | One thick average line can hide opposing individual trajectories |

Large data makes random noise smaller; it does not make a biased sample,
incorrect unit or misleading scale correct. With a huge dataset, a visually tiny
difference can be estimated very precisely and still be unimportant. With a
small dataset, honest plotting means letting the reader see that the evidence
is sparse.

### Why the tempting alternative may be unsuitable

- A **pie chart** makes the reader compare angles and areas. Ordered bars make
  close categories easier to compare and leave room for counts.
- A **line chart for categories** suggests a meaningful route between adjacent
  labels. Use bars unless the horizontal axis is truly ordered and the change
  between neighbours has meaning.
- Separate **before and after box plots** discard the pairing. Connect the same
  units so improvement and deterioration cannot cancel invisibly.
- A **violin for five observations** is mostly the smoothing algorithm's shape.
  Show the five observations.
- A **box plot for a two-hump distribution** can place its median in the empty
  valley and conceal both groups. Show shape or raw points.
- A **scatter plot with opaque marks** can make 50 points and 50,000 points look
  like the same dark patch. Add transparency, bins or contours and report the
  count.
- A **map** is useful when location is the question. If geography is incidental,
  an ordered bar or dot plot usually compares values more accurately.
- A **3-D chart** spends perspective and area on decoration. It makes ordinary
  length and position comparisons harder without adding another measured
  dimension.

### Similar-looking problems that need different pictures

- **Heights of 25 people:** use a dot plot because the individual values fit on
  the page. A histogram is possible, but it hides which heights were repeated.
- **Heights of 25 people in each of three groups:** show the points by group,
  then add a box or violin only as a guide. Three mean bars hide the overlap.
- **The same 25 people before and after treatment:** connect each person's two
  points. Treating the measurements as two unrelated groups discards the design.
- **Daily temperature for one year:** use a line with points because yesterday
  and today are ordered neighbours. A histogram answers the different question
  “which temperatures were common?” Both may be useful.
- **Counts of blood groups:** use bars. A histogram is for a numeric scale; blood
  groups do not become closer because their labels are placed beside each other.

### Build the picture in layers

For a serious comparison, a useful order is:

1. show the observations or their density;
2. show the structure—groups, pairs or time order;
3. add a clearly named centre or model only if it helps;
4. add an interval when the question concerns uncertainty;
5. label units, group sizes and missing-data handling.

This order stops a neat summary from becoming more visible than the data that
produced it. Colour and smoothing can guide attention, but neither should be
the only place important information is encoded.

The [visual plot atlas](plot-atlas.md) extends this table with paired plots,
ECDFs, mosaics, interval/forest plots, missingness maps and model diagnostics,
including the clue to look for in each one. Use it when the starting plot shows
a curve, several clusters, a fan-shaped spread, sparse categories or a model
that does not fit cleanly.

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

<figcaption><span class="bl-figure-number">Figure 3.3.</span> The same 272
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

<figcaption><span class="bl-figure-number">Figure 3.4.</span> The same 272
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
which one is lying to you.
