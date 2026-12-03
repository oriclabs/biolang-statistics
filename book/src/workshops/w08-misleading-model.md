# Workshop 8: a model that passes numerically and fails visually

<div class="plainly">

**Problem.** Four datasets have almost identical means, correlations and fitted
lines. Would the same model interpretation be reasonable for all four?

</div>

**Read first:** [chapter 15](../ch15-correlation-and-regression.md) for
correlation, the fitted line and residuals.

## 1. Briefing

Anscombe constructed the quartet specifically to show why statistical
summaries cannot replace plots. It is the only deliberately constructed
dataset in this book.

## 2. Units and design

Each panel has eleven x/y pairs. The lesson concerns model diagnostics, not a
claim about a measured population.

## 3. Look first

<figure class="bl-figure">

{{#include ../../../figures/out/ch15-anscombe.svg}}

<figcaption>One cloud, one curve, one response outlier and one high-leverage
point produce nearly the same fitted summaries.</figcaption>
</figure>

## 4. Analyse

```bio
import "statdata" as data

let a = data.load("anscombe")
for i in ["1", "2", "3", "4"] {
    let x = col(a, "x" + i)
    let y = col(a, "y" + i)
    let fit = lm(x, y)
    println("set " + i + ": r " + str(round(cor(x, y), 3)) +
            ", slope " + str(round(fit.slope, 3)) +
            ", R2 " + str(round(fit.r_squared, 3)))
}
```

```text
set 1: r 0.816, slope 0.5, R2 0.667
set 2: r 0.816, slope 0.5, R2 0.666
set 3: r 0.816, slope 0.5, R2 0.666
set 4: r 0.817, slope 0.5, R2 0.667
```

## 5. Decision

Only the first panel resembles the assumptions behind a simple linear summary.
The second needs curvature, the third is dominated by a response outlier and
the fourth obtains its entire slope from one high-leverage point.

## 6. Challenge the conclusion

A p-value for the slope would not diagnose any of those failures. Inspect raw
points, residuals, leverage and influence. Then ask whether the unusual point
is an error, a real rare unit or evidence that the target population is mixed.
Deletion is not an automatic diagnostic response.

## 7. Report

> Although all four panels have correlation about 0.816 and slope about 0.5,
> their visual structures support different models. Numeric fit summaries alone
> are insufficient; the curve, outlier and leverage patterns must be reported
> and investigated.

See [correlation and regression](../ch15-correlation-and-regression.md) and the
[plot atlas](../plot-atlas.md).
