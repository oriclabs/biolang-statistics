# Workshop 18: a result that is not significant

<div class="plainly">

**Problem.** Ten plants given treatment 1 weighed less, on average, than ten
control plants, but the test is not significant. What can honestly be said?

</div>

**Read first:** [chapter 11](../ch11-confidence-intervals.md) for intervals,
[chapter 12](../ch12-tests-and-p-values.md) for what a p-value does and does
not say, and [chapter 13](../ch13-comparing-groups.md) for comparing two groups.

## 1. Briefing

The outcome is dried plant weight. A grower wants to know whether treatment 1
changes it. The tempting report is “p > 0.05, so treatment 1 has no effect”.
This workshop shows why that sentence is not supported, and what to write
instead.

## 2. Units and design

One plant is one unit: ten control plants and ten treatment 1 plants from the
[`PlantGrowth` dataset](../data/PlantGrowth.md). They are different plants, so
the comparison is unpaired. The source does not state the unit of weight, so
the numbers below are in the dataset’s own units. The dataset also holds a
second treatment, which [Workshop 2](w02-agriculture.md) analyses; here we look
at one comparison only.

## 3. Look first

<figure class="bl-figure">

{{#include ../../../figures/out/ch13-plant-groups.svg}}

<figcaption>The figure shows all three groups; this workshop compares control
with treatment 1 and leaves treatment 2 aside. Control and treatment 1 overlap
heavily. Treatment 1 sits a little lower and is more spread out.</figcaption>
</figure>

With ten plants a group, and this much overlap, expect a wide interval.

## 4. Analyse

```bio
import "statdata" as data

let pg = data.load("PlantGrowth")
let weight = col(pg, "weight")
let group = col(pg, "group")
fn plants(g) { map(filter(zip(weight, group), |r| r[1] == g), |r| r[0]) }
let ctrl = plants("ctrl")
let trt1 = plants("trt1")
let test = ttest(trt1, ctrl)

println("control     mean " + str(round(mean(ctrl), 3)) +
        ", SD " + str(round(stdev(ctrl), 3)) + ", n " + str(len(ctrl)))
println("treatment 1 mean " + str(round(mean(trt1), 3)) +
        ", SD " + str(round(stdev(trt1), 3)) + ", n " + str(len(trt1)))
println("difference  " + str(round(test.mean_diff, 3)) +
        " (treatment 1 minus control)")
println("95% CI      " + str(round(test.confidence_lower, 3)) +
        " to " + str(round(test.confidence_upper, 3)))
println("p-value     " + str(round(test.p_value, 3)))
```

```text
control     mean 5.032, SD 0.583, n 10
treatment 1 mean 4.661, SD 0.794, n 10
difference  -0.371 (treatment 1 minus control)
95% CI      -1.025 to 0.283
p-value     0.249
```

The p-value is well above 0.05. The interval says more. It runs from a loss of
about 1.03 to a gain of about 0.28, so it includes zero. It also includes a
good deal else. To see how much, put its ends on the scale of the control
mean.

```bio
println("as a share of the control mean: " +
        str(round(100.0 * test.confidence_lower / mean(ctrl), 1)) + "% to " +
        str(round(100.0 * test.confidence_upper / mean(ctrl), 1)) + "%")
```

```text
as a share of the control mean: -20.4% to 5.6%
```

The data are compatible with treatment 1 costing a fifth of the crop, with it
doing nothing, and with a small gain. An experiment that cannot tell those
apart has not shown that there is no effect. It has shown that twenty plants
are too few to answer the question.

## 5. Decision

Do not tell the grower that treatment 1 is harmless or useless. Tell the grower
that this experiment did not settle it, and give the interval so the grower can
see what is still possible. If a loss of a tenth of the crop would matter, the
interval cannot rule it out, and a larger experiment is needed before treatment
1 is either adopted or dismissed.

How much larger? An interval narrows roughly with the square root of the number
of plants, so about four times as many plants would halve its width.

## 6. Challenge the conclusion

- “Not significant” describes this experiment’s size as much as the treatment.
  The same difference of −0.371 with many more plants could be clearly
  distinguishable from zero.
- To claim that two treatments are practically the same, decide beforehand what
  difference would matter, then show that the whole interval lies inside that
  margin. This interval does not come close.
- Was this pair chosen after looking at all three groups? Picking one
  comparison because of how it looked changes what its p-value means; see
  [Workshop 2](w02-agriculture.md).
- Were the plants assigned to groups at random and grown under the same
  conditions?
- The two SDs differ (0.583 and 0.794). Welch’s version of the test, which does
  not assume equal spread, is the check to run.

```bio
let welch = ttest(trt1, ctrl, {variance: "welch"})
println("Welch 95% CI " + str(round(welch.confidence_lower, 3)) + " to " +
        str(round(welch.confidence_upper, 3)) +
        ", p " + str(round(welch.p_value, 3)))
```

```text
Welch 95% CI -1.03 to 0.288, p 0.25
```

The answer barely moves, so the conclusion does not depend on that choice.

## 7. Report

> Mean dried weight was 4.661 for ten treatment 1 plants and 5.032 for ten
> control plants, a difference of −0.371 in the dataset’s units (95% CI −1.025
> to 0.283; p = 0.249). The interval includes zero, a loss of about 20% of the
> control mean and a gain of about 6%. The experiment is too small to show
> whether treatment 1 changes plant weight, and does not show that it has no
> effect.

Three phrases to avoid, and what to write instead:

| Do not write | Write |
|---|---|
| “Treatment 1 had no effect” | “The difference was −0.371 (95% CI −1.025 to 0.283)” |
| “There was no difference between the groups” | “The groups differed by −0.371; the interval includes zero” |
| “The treatment does not work (p = 0.25)” | “The data are compatible with a loss of 20% and with a gain of 6%” |

Continue with [tests and p-values](../ch12-tests-and-p-values.md) and
[confidence intervals](../ch11-confidence-intervals.md).
