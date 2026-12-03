# 15. Correlation and regression

<div class="plainly">

**In one sentence.** A correlation and a fitted line compress a whole scatter
plot into two or three numbers, and the compression throws away exactly the
things that would have told you not to trust them.

</div>

<div class="first-look">

**Start here — no maths.**

- **Everyday question:** When one measurement changes, does another tend to change with it?
- **Look first:** The scatter plot, groups, curves, unusual points and the range actually observed.
- **Useful answer:** Correlation describes the strength of a pattern; regression describes an expected change in real units.
- **It cannot do:** Establish causation, agreement between instruments or performance on new data.

</div>

Two measurements on the same subject. Does one tell you anything about the
other? This is the last chapter of new methods, and it closes the loop with the first thing
the book asked you to do: look at the data.

## Two clouds and a line

Old Faithful again — this time both columns at once. How long an eruption lasts,
and how long you then wait for the next one.

```bio
import "statdata" as data

let f = data.load("faithful")
let e = col(f, "eruptions")
let w = col(f, "waiting")

println("pearson  " + str(round(cor(e, w), 4)))
println("spearman " + str(round(spearman(e, w).coefficient, 4)))
```

```text
pearson  0.9008
spearman 0.778
```

r = 0.90 is a strong relationship — longer eruptions really are followed by
longer waits, which is physically sensible: a big eruption empties more of the
chamber.

**Pearson's r** measures how close the points lie to a *straight line*, from −1
through 0 to +1. **Spearman's** does the same to the ranks rather than the
values, so it measures whether the relationship is consistently increasing
without requiring it to be straight, and it is usually less sensitive to
extreme numeric values. When the two disagree, investigate the plot: curvature,
clusters, ties and unusual observations can all contribute. Here the two-cluster
shape matters greatly.

```bio
let fit = lm(e, w)
println("slope     " + str(round(fit.slope, 4)))
println("intercept " + str(round(fit.intercept, 4)))
println("r_squared " + str(round(fit.r_squared, 4)))
println("slope std error " + str(round(fit.std_error, 4)))
let t = qt(0.975, len(e) - 2)
println("t multiplier    " + str(round(t, 3)))
println("slope 95% CI    " + str(round(fit.slope - t * fit.std_error, 2)) +
        " to " + str(round(fit.slope + t * fit.std_error, 2)))
println("r times r       " + str(round(cor(e, w) * cor(e, w), 4)))
println("eruptions from  " + str(min(e)) + " to " + str(max(e)) + " minutes")
```

```text
slope     10.7296
intercept 33.4744
r_squared 0.8115
slope std error 0.3148
t multiplier    1.969
slope 95% CI    10.11 to 11.35
r times r       0.8115
eruptions from  1.6 to 5.1 minutes
```

**Slope** is the whole content of a regression: each extra minute of eruption is
followed by about 10.7 more minutes of waiting. Always read the slope with its
units — "10.7" means nothing, "10.7 minutes of waiting per minute of eruption"
means something.

The slope is an estimate, so it has a standard error and an interval like any
other. The recipe is [chapter 11's](ch11-confidence-intervals.md): slope ± about
two standard errors. The standard error is 0.31, so the interval is 10.11 to
11.35 minutes of waiting per minute of eruption. The exact multiplier comes
from the t distribution: `qt(0.975, n − 2)`, where the 2 is the two numbers the
line estimated (slope and intercept). With 272 points it is 1.969, barely above
the 1.96 of a very large sample; with 10 points it would be 2.31.

**Intercept** is the predicted wait after an eruption lasting zero minutes,
which is not a thing that happens. Intercepts are frequently meaningless on
their own; they position the line, they are not a finding.

**R²** = 0.81 means the line accounts for 81% of the variation in waiting time.
(In a one-predictor regression R² is just r squared: 0.9008 × 0.9008 = 0.8115.)

The line was fitted to eruptions lasting between 1.6 and 5.1 minutes. Inside
that range it summarises data. Outside it — a seven-minute eruption, say — it
is **extrapolation**: a guess that the same straight line carries on, with no
observations to support it.

<figure class="bl-figure">

{{#include ../../figures/out/ch15-faithful-scatter.svg}}

<figcaption><span class="bl-figure-number">Figure 15.1.</span> The relationship
behind r = 0.90. It is real — but it is two clusters, not one cloud, and the
line passes through the gap between them.</figcaption>
</figure>

The two humps from [chapter 3](ch03-looking-at-data.md) are back, now as two
clusters. The line is a fair summary of the overall trend and a poor description
of either group: within the long-eruption cluster on the right, the slope is far
shallower than the line drawn through both.

r = 0.90 does not tell you that. Neither does R² = 0.81.

## Correlation or regression?

They use the same pair of numeric variables but answer different questions.

| If you want to know… | Use | What it gives |
|---|---|---|
| Do two numeric measurements tend to rise or fall together? | Correlation | A unitless strength and direction from −1 to +1 |
| How much does an expected outcome change as a predictor changes? | Regression | A slope with real units and an uncertainty interval |
| What is the expected outcome for a new predictor value? | Regression, validated for prediction | A prediction and prediction uncertainty |
| Do two instruments give sufficiently similar readings? | Agreement analysis | Differences in the original units; correlation is not enough |
| Did changing x cause y to change? | A causal design and model | Neither correlation nor regression alone can establish this |

Correlation is **symmetric**: the correlation of eruption with waiting is the
same as waiting with eruption. Regression is **directional**: you name an
outcome to explain or predict and predictors used to do so. Swapping them fits a
different model.

## How to use them safely

1. Draw the scatter plot and retain meaningful groups or time order.
2. For regression, state which variable is the outcome and what a one-unit
   predictor change means.
3. Fit the simplest relationship that answers the question.
4. Inspect residuals for a curve, widening spread, dependence and influential
   observations.
5. Report the slope with units and an interval, plus sample size and R² where
   useful. For correlation, report the coefficient and show the plot.
6. If the goal is prediction, evaluate error and calibration on data not used
   to choose or fit the model.

Use Spearman rather than Pearson when the relationship is consistently ordered
but not straight, or when ranks are more defensible than numeric distances.
Neither coefficient repairs mixed groups: a combined correlation can appear or
reverse when subgroups are ignored.

## The quartet

Anscombe built four datasets in 1973 to make exactly this point. They are the
only constructed data in this book, and the construction *is* the content.

```bio
let a = data.load("anscombe")
for i in ["1", "2", "3", "4"] {
    let x = col(a, "x" + i)
    let y = col(a, "y" + i)
    let m = lm(x, y)
    println("set " + i + "  r " + str(round(cor(x, y), 3)) +
            "  slope " + str(round(m.slope, 3)) +
            "  intercept " + str(round(m.intercept, 3)) +
            "  mean y " + str(round(mean(y), 3)))
}
```

```text
set 1  r 0.816  slope 0.5  intercept 3.0  mean y 7.501
set 2  r 0.816  slope 0.5  intercept 3.001  mean y 7.501
set 3  r 0.816  slope 0.5  intercept 3.002  mean y 7.5
set 4  r 0.817  slope 0.5  intercept 3.002  mean y 7.501
```

Same correlation. Same slope. Same intercept. Same mean. If you were handed
these four summaries you would call them the same dataset.

<figure class="bl-figure">

{{#include ../../figures/out/ch15-anscombe.svg}}

<figcaption><span class="bl-figure-number">Figure 15.2.</span> The four datasets
those identical numbers describe. Each red line is fitted to its own
panel.</figcaption>
</figure>

- **Set 1** is what everybody pictures: a linear relationship with scatter. The
  line is a good summary.
- **Set 2** is a clean curve. There is a perfect relationship here and it is
  not a straight one. r = 0.816 badly understates it, and the line is wrong
  everywhere.
- **Set 3** is an exact straight line with **one** outlier. Without that point
  r would be 1.0. One observation dragged the line off the other ten.
- **Set 4** has x identical for ten points and one point far to the right. That
  single point determines the entire slope. Remove it and there is no slope at
  all — no relationship is being measured, and r = 0.817 is an artefact of one
  observation.

<div class="not-true">

**Not true.** r = 0.8 means the relationship is strong.

It means the points lie fairly close to *some* straight line. Set 2 has a
perfect relationship and r = 0.816. Set 4 has no relationship and r = 0.817. A
correlation coefficient cannot distinguish these, and neither can R², a p-value,
or any other single number.

</div>

This is the argument for the habit the whole book has been pushing. Every
summary answers one narrow question. **The plot is not a presentation step at
the end; it is how you find out whether the summary was allowed.**

## Residuals: where the diagnosis lives

The residual is what the line missed: observed minus predicted. Fitting is
easy, and everything that decides whether to believe the fit is in the
residuals.

<figure class="bl-figure">

{{#include ../../figures/out/ch15-residual-anatomy.svg}}

<figcaption><span class="bl-figure-number">Figure 15.3.</span> At a given x,
the line supplies the predicted outcome. The vertical difference to the actual
outcome is its residual. Every observation has one.</figcaption>
</figure>

Plot residuals against fitted values and you are looking for **nothing** — a
shapeless band around zero. What you may find instead:

- **A curve** — the relationship is not linear. Anscombe's set 2 shows this as
  an unmistakable arc. Transform a variable, or fit a curve.
- **A widening fan** — the spread grows with the prediction
  (heteroscedasticity). The line may be fine while its uncertainty is
  understated. Common with counts and money.
- **One point far out** — an outlier, in y.
- **Structure over time or by group** — the observations are not independent,
  and the standard errors are too small.

<figure class="bl-figure">

{{#include ../../figures/out/ch15-residuals-fitted.svg}}

<figcaption><span class="bl-figure-number">Figure 15.4.</span> Residuals
against fitted values for three of Anscombe's sets, which share one fitted
line. Set 1 is the shapeless band you hope for. Set 2 leaves an arc. Set 3
leaves one point far above the rest, and the other ten slope downwards because
that point tilted the line. A widening fan is not shown; none of these sets has
one.</figcaption>
</figure>

Two more ideas worth naming. **Leverage** is how unusual a point's *x* is:
Anscombe's set 4 has one point with enormous leverage. **Influence** combines
leverage with a large residual — a point that both sits far out and pulls the
line. A high-leverage point sitting exactly on the trend does no harm; the
dangerous ones are far out *and* off the line.

## Three things a correlation is not

<div class="not-true">

**Not true.** Correlation does not imply causation, but a *strong* correlation
does.

Strength is irrelevant to the question. Two things driven by a common cause
correlate as strongly as you like. What licenses a causal claim is the
design — randomisation, or explicit and defended assumptions about
confounding — not the size of the coefficient. Chapter 14's Berkeley data is the
cautionary case: a real, large, statistically overwhelming association that
means the opposite of what it appears to.

</div>

<div class="not-true">

**Not true.** A high correlation means the two measurements agree.

Two instruments where one reads exactly double the other correlate perfectly
and agree on nothing. Correlation is invariant to shifting and rescaling either
variable, which is precisely what "agreement" is about. If the question is
whether a new method can replace an old one, plot the *difference* against the
average, and look at how big the differences are.

</div>

<div class="not-true">

**Not true.** A good R² means the model predicts well.

R² is measured on the same data the line was fitted to, so it reports how well
the model describes what it has already seen. A model with enough parameters can
achieve R² = 1 on any dataset and be useless on the next one. Prediction has to
be assessed on data the model did not see — which is a separate subject, and the
reason "explaining" and "predicting" are different jobs.

</div>

## What to remember

- The slope, with its units, is the finding. The intercept usually is not.
- Give the slope its interval, and do not trust the line outside the range of x
  it was fitted on.
- Pearson measures straightness; Spearman measures monotonicity. Disagreement
  between them is information.
- r and R² cannot tell a curve, an outlier, or a single leverage point from a
  real linear relationship. Only the plot can.
- Look at the residuals. You are hoping to see nothing.
- Correlation is not causation, not agreement, and not predictive accuracy —
  three separate claims, none of which r measures.

## What to report

Show the scatter plot and residual plot. Report the slope with units and a
confidence interval, the sample size and R². Say whether the goal was
association, explanation or prediction. If it was prediction, also report
performance on observations not used to fit or choose the model.

---

That is the end of the methods; [chapter 16](ch16-first-analysis.md) puts them
together in one analysis. If one habit survives the course, make it this one:
**compute the summary, then look at the data, and find out whether the summary
was entitled to exist.** Every misconception in
[the reference list](appendix-misconceptions.md) is a version of skipping the
second step.
