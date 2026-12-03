# Visual guide: which plot answers which question?

<div class="plainly">

**In one sentence.** Choose a plot from the data types and question, then read
its visible clues before calculating a test.

</div>

<div class="first-look">

**Start here — no maths.**

- **Everyday question:** What picture will expose the feature I care about?
- **Look first:** Number of variables, their types, and whether observations are paired or ordered.
- **Useful answer:** A plot that reveals values, shape, relationship or uncertainty.
- **It cannot do:** Rescue a misleading scale, hidden subgroup or unsuitable summary.

</div>

<div class="plainly">

**First time through.** Read down to the heading *The full starting map* and
move on. Everything after it is reference, for when you meet a plot or a word
you have not been taught yet — violin, mosaic, forest plot, residual, ROC.

</div>

## Begin with the question, not the chart menu

The same dataset can need several different pictures because “what values
occurred?”, “do the groups differ?” and “did each person change?” are different
questions. Before opening a chart menu, answer these four:

1. **What does one row represent?** A person, patient visit, animal, gene,
   country or day? If one person appears on several rows, those rows are
   related rather than independent.
2. **What do I want to learn?** Values, shape, group difference, relationship,
   change over time, uncertainty or missingness?
3. **What kind of variables answer that question?** Numbers, categories, dates
   or an ordered sequence?
4. **Is there important structure?** The same units measured twice, repeated
   measurements, groups, batches, locations or unequal observation times?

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

## One numeric variable: preserve the observations

<figure class="bl-figure">

{{#include ../../figures/out/plot-atlas-one-variable.svg}}

<figcaption><span class="bl-figure-number">Figure P.1.</span> Four views of
the same two-group mixture. The dot plot preserves every value; the histogram
depends on bin width; the density depends on smoothing; the ECDF preserves all
values without either choice. A box plot alone would compress the two humps
into five numbers and hide the important feature.</figcaption>
</figure>

No view is “the data itself”. Each plot keeps some information and compresses
something else:

| Plot | What you will see easily | What becomes hard or invisible | When it is a poor choice by itself |
|---|---|---|---|
| Dot or strip plot | Every observation, repeats, gaps and sample size | Dense piles can cover one another | Large datasets unless marks are transparent, jittered, sampled or binned |
| Histogram | Broad shape, humps, gaps, skew and tails | Exact values; appearance changes with bin width | Very small samples, or when only one convenient bin width is shown |
| Density curve | Smooth shape and easy group overlays | Actual observations, sample size and the chosen smoothing | Small samples, bounded data, or data with many exact ties unless raw values are also shown |
| ECDF | Every observation contributes; medians, percentiles and group shifts | Humps are less immediate to an unfamiliar reader | When the audience needs a quick first view of local clusters—pair it with a histogram |
| Box plot | Median, middle half, broad spread and flagged extremes | Humps, gaps, group size and most individual values | One group alone, tiny groups, or any case where shape is the main question |
| Mean with error bars | Chosen centre and chosen uncertainty | Almost the entire distribution | As the only display of raw groups; very different datasets can produce the same mean and error bar |

### Dot or strip plot

Use it when the number of observations is small enough to display. It answers
the most literal question: “What values did I actually observe?” Stack or
jitter coincident points so repeated values remain visible.

### Histogram

Use it to inspect rough shape in a larger sample. Compare several reasonable
bin widths. A hump that exists only at one width is weak evidence; a gap that
survives many widths deserves investigation.

### Density plot

A density is a smoothed estimate, not a photograph of the observations. The
bandwidth decides how much nearby values blend. It is useful for comparison,
but always show group size and consider raw points or an ECDF as a check.

### ECDF

The height at x is the proportion at or below x. Vertical separation between
two ECDFs shows where one group tends to be larger; crossings show that the
difference is not a simple uniform shift.

### Box plot and violin

A box plot efficiently shows median, middle half and flagged extremes, but not
sample size, gaps or several humps. A violin shows smoothed shape, but a small
sample can acquire an impressive-looking silhouette it did not earn. Overlay
actual observations whenever practical.

This is why “histogram **or** box plot?” is often the wrong question. A
histogram answers “what shape?”, while a box plot answers “where are a few
compact landmarks?” If both questions matter, use both—or show raw points with
a compact summary. [Chapter 6](ch06-shape-and-outliers.md) explains how a box
plot is built.

## The full starting map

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
| Does a model fit? | Predictions and residuals | Diagnostic panel | Bias, curvature, unequal spread and unusual cases |
| Where is information missing? | Missing/not-missing indicators | Missingness map | Variables, groups or times missing together |
| How do many variables move together? | Several numeric variables | Small scatterplot matrix or heatmap | Groups, redundancy and blocks of association |

## Small and large datasets fail in different ways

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

## Comparing groups

Do not draw only means with standard-error bars. That picture can make a group
of three and a group of three hundred look equally substantial and can hide
bimodality, skew, ceiling effects and outliers.

Build the picture in layers instead:

1. show the observations or their density;
2. show the structure—groups, pairs or time order;
3. add a clearly named centre or model only if it helps;
4. add an interval when the question concerns uncertainty;
5. label units, group sizes and missing-data handling.

This order stops a neat summary from becoming more visible than the data that
produced it. Colour and smoothing can guide attention, but neither should be
the only place important information is encoded.

For paired data, connect each unit's two observations. An unpaired group plot
can hide the fact that nearly everyone improved even when between-person
variation is large.

## Two numeric variables: read the cloud

<figure class="bl-figure">

{{#include ../../figures/out/plot-atlas-scatter-clues.svg}}

<figcaption><span class="bl-figure-number">Figure P.2.</span> Four scatterplot
clues that a correlation alone cannot distinguish: a straight association, a
curve, two subgroups and a fan-shaped spread. Each requires a different next
question.</figcaption>
</figure>

Read a scatter plot in this order:

1. **Direction:** increasing, decreasing or neither.
2. **Form:** straight, curved, thresholded or segmented.
3. **Spread:** constant or widening into a fan.
4. **Groups:** one cloud or several populations.
5. **Unusual cases:** high residual, high leverage or both.
6. **Range:** whether the observed x range supports the requested prediction.

| Visible clue | Likely question | Useful next action |
|---|---|---|
| Curve | Is the effect nonlinear or is a transformation justified? | Fit/plot a scientifically meaningful curve; inspect residuals |
| Fan | Does variability grow with the mean? | Consider transformation, robust uncertainty or a different outcome model |
| Several clouds | Is a group or batch variable hidden? | Colour/facet by plausible variables before pooling |
| One distant x | Does one case determine the slope? | Report influence and sensitivity, verify the case |
| Horizontal bands | Is y rounded or ordinal? | Do not pretend the distances contain more precision than recorded |
| Empty region | Is there a structural boundary or selection process? | Check measurement limits and entry criteria |

## Categories

Use bars for counts or proportions, but label which. A count answers “how many
were observed?” A proportion answers “what share within the stated
denominator?” Those are different questions when group sizes differ.

For two categorical variables, compare **conditional proportions** or use a
mosaic plot. A stacked count chart often mostly displays unequal group sizes.
Always inspect the underlying table: a visually dramatic 100% bar based on two
cases is not stable evidence.

Pie and doughnut charts require comparing angles and areas, which people judge
less accurately than aligned lengths. Use an ordered bar chart unless a
part-to-whole message with very few categories is genuinely clearer. Avoid
radar and 3-D charts for quantitative comparison.

## Time is not just another x-axis

A line plot asserts order and continuity. Use it for measurements ordered in
time, not for unrelated categories.

Look for:

- trend
- repeating seasonality
- sudden level or variance change
- gaps in observation
- values that follow the previous value
- different groups changing on different schedules

Neighbouring times are rarely independent. A strong trend in two series can
create a large correlation even when their short-term changes are unrelated.

## Plots for estimates and models

<figure class="bl-figure">

{{#include ../../figures/out/plot-atlas-diagnostics.svg}}

<figcaption><span class="bl-figure-number">Figure P.3.</span> A useful model
plot does not merely display a fitted line. It shows residual shape, uncertainty
or calibration—the evidence needed to decide whether the fitted output can be
trusted.</figcaption>
</figure>

### Interval or forest plot

Use aligned points and intervals for estimates across outcomes or subgroups.
Read practical size and precision before checking whether an interval crosses a
null value. Order estimates meaningfully and distinguish adjusted from raw
effects.

### Residual plot

Plot observed minus predicted against fitted value and important predictors.
A useful residual cloud is structureless around zero. Curves, fans, stripes,
clusters or time order show what the model failed to represent.

### Q-Q plot

It compares sorted residuals or observations with a reference distribution. The
reference is a sloping line, not a zero line. Systematic tail departure matters
more than tiny middle deviations in a large sample.

### Calibration plot

For probabilistic predictions, group or smooth predictions and compare predicted
with observed event rates. Discrimination asks whether high-risk cases rank
above low-risk cases; calibration asks whether a stated 20% risk really occurs
about 20% of the time. A model can do one well and the other poorly.

### ROC and precision-recall plots

These display threshold trade-offs rather than a single operating point. ROC
curves can look reassuring when the event is very rare; precision-recall makes
the false-positive burden more visible. Neither chooses the real-world cost of
a false alarm versus a missed case.

## Why the tempting alternative may be unsuitable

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

Pie and 3-D charts are covered under [Categories](#categories).

## Similar-looking problems that need different pictures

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

## Common ways a plot misleads

- Truncated bar axes exaggerate differences; bars encode magnitude from zero.
- Unequal bin widths drawn with equal bar widths distort histogram area.
- Connecting unordered categories invents a trajectory.
- Dual y-axes can manufacture visual agreement through arbitrary scaling.
- Overplotting hides sample density; use transparency, jitter, binning or contours.
- Rainbow colour maps create false boundaries and fail perceptually.
- Area and volume encodings exaggerate size differences.
- Smoothing without showing bandwidth or raw data hides modelling choices.
- Facets with unrelated scales prevent direct magnitude comparison unless clearly disclosed.
- Error bars without saying SD, SE or confidence interval are uninterpretable.

## BioLang plot forms

```bio,norun
# one numeric variable
histogram(values, {bins: 20, title: "Observed values"})
ecdf_plot(values, {title: "Cumulative distribution"})
density_plot(values, {title: "Smoothed density"})
boxplot(values)                       # compact ASCII summary

# rows with numeric x and y columns
plot(rows, {type: "scatter", x: "x", y: "y"})
plot(rows, {type: "line", x: "time", y: "value"})

# grouped numeric columns
plot(groups, {type: "box"})
violin(groups, {title: "Group distributions"})

# matrices or tables
heatmap(matrix, {title: "Pattern across variables"})
```

These are starting pictures. Labels, units, group sizes, missing-value handling
and the question being answered belong in the final figure.

## The shortest plot checklist

Before believing a visual conclusion, ask:

1. What does one mark represent?
2. What is the denominator?
3. Are observations independent, paired or ordered?
4. What is hidden by aggregation?
5. Which visual settings could change the appearance?
6. Are units and scales honest?
7. Is uncertainty shown and named?
8. What pattern would contradict the proposed interpretation?

Next: the [data-quality guide](data-quality-visual-guide.md) — what to check in
a table before any of these pictures can be believed.
