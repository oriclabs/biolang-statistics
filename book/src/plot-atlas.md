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

## Begin with the question, not the chart menu

| Question | Data | Start with | Look for |
|---|---|---|---|
| What values occurred? | One numeric variable, small n | Dot/strip plot | Every observation, repeats, gaps and extremes |
| What shape has the distribution? | One numeric variable | Histogram plus ECDF | Humps, skew, boundaries, gaps and tails |
| How do groups overlap? | Numeric outcome by category | Jittered points plus violin/box summary | Shift, overlap, unequal spread and group size |
| Did the same units change? | Paired numeric values | Connected-dot/slope plot | Direction and size of each unit's change |
| Which categories dominate? | One categorical variable | Ordered bar chart | Common, rare and absent categories |
| Are two categories associated? | Two categorical variables | Proportional bars or mosaic plot | Conditional proportions and sparse cells |
| How do two measurements move together? | Two numeric variables | Scatter plot | Direction, curvature, clusters, funnels and influence |
| What changes over time? | Ordered numeric observations | Line plot | Trend, seasonality, change points and dependence |
| Which estimates matter? | Effects with intervals | Interval/forest plot | Direction, practical size and precision |
| Does a model fit? | Predictions and residuals | Diagnostic panel | Bias, curvature, unequal spread and unusual cases |
| Where is data absent? | Missingness indicators | Missingness map | Variables, groups or times missing together |

## One numeric variable: preserve the observations

<figure class="bl-figure">

{{#include ../../figures/out/plot-atlas-one-variable.svg}}

<figcaption><span class="bl-figure-number">Figure P.1.</span> Four views of
the same two-group mixture. The dot plot preserves every value; the histogram
depends on bin width; the density depends on smoothing; the ECDF preserves all
values without either choice. A box plot alone would compress the two humps
into five numbers and hide the important feature.</figcaption>
</figure>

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

## Comparing groups

Do not draw only means with standard-error bars. That picture can make a group
of three and a group of three hundred look equally substantial and can hide
bimodality, skew, ceiling effects and outliers.

Prefer this order:

1. actual observations
2. distribution shape or compact summary
3. declared centre
4. an interval for the effect, when inference is intended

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

Next see the [distribution gallery](distribution-gallery.md), where the shapes
are connected to the processes that can produce them.
