# 11. Confidence intervals

<div class="plainly">

**In one sentence.** An estimate on its own is a guess with the uncertainty
deleted; a confidence interval puts the uncertainty back, and the "95%" describes
the *method*, not the particular interval you are holding.

</div>

<div class="first-look">

**Start here — no maths.**

- **Everyday question:** How precisely has this study pinned down the answer?
- **Look first:** The estimate and the width of its interval, both in meaningful units.
- **Useful answer:** A range produced by a method that captures the true target at a stated long-run rate.
- **It cannot do:** Include bias, confounding or measurement problems unless the method models them.

</div>

[Chapter 10](ch10-sampling.md) established that every estimate would have come
out differently with a different sample, and gave us a number for how
differently: the standard error. This chapter turns that into something you can
report.

## From an estimate to a range

Take 30 Old Faithful waiting times and ask what the mean waiting time is.

```bio
import "statdata" as data

let w = col(data.load("faithful"), "waiting")
set_seed(20260821)
let s = sample(w, 30)
let t = ttest_one(s, 0.0)

println("sample mean " + str(mean(s)))
println("std error   " + str(t.standard_error))
println("95% CI      " + str(round(t.confidence_lower, 3)) + " to " + str(round(t.confidence_upper, 3)))
```

```text
sample mean 69.13333333333334
std error   2.5707163156363495
95% CI      63.876 to 74.391
```

(`ttest_one` is a test function, and tests do not arrive until
[chapter 12](ch12-tests-and-p-values.md). We use it here only for the interval
it returns. The `0.0` is a value to test against; ignore it until then.)

The recipe is the obvious one: take the estimate and go out a couple of standard
errors either side.

You do not need to calculate this by hand. The useful reading is: **estimate in
the middle, uncertainty determining the width**. BioLang performs the remaining
calculation and reports both endpoints.

> interval = estimate ± (critical value × standard error)

For a mean the critical value comes from the t-distribution — about 2 for
moderate samples, larger for small ones because small samples are less certain
about their own spread. That is the whole formula.

We happen to know the truth here: the mean of all 272 eruptions is 70.897. Our
interval, 63.9 to 74.4, contains it. Good — but that was one sample. The
interesting question is what happens across many.

## What the 95% actually refers to

Here is the experiment that settles it. Draw a sample of 30, build a 95%
interval, and check whether it contains the true mean. Two thousand times.

```bio
let truth = mean(w)
fn covers(n) {
    let interval = ttest_one(sample(w, n), 0.0)
    interval.confidence_lower <= truth and truth <= interval.confidence_upper
}

set_seed(20260821)
let hits = filter(map(range(0, 2000), |i| covers(30)), |c| c)
println("intervals built      2000")
println("containing the truth " + str(len(hits)))
```

```text
intervals built      2000
containing the truth 1907
```

1907 out of 2000 — **95.35%**. The procedure does what it says on the tin.

<figure class="bl-figure">

{{#include ../../figures/out/ch11-interval-coverage.svg}}

<figcaption><span class="bl-figure-number">Figure 11.1.</span> One hundred 95%
intervals, each from its own sample of 30. The dashed line is the true mean,
which never moves. The intervals move. Four of these hundred miss it entirely,
and are drawn in red.</figcaption>
</figure>

Look at what varies in that picture and what does not. **The true mean is
fixed** — it is a property of the geyser, not of our sampling. **The intervals
move**, because each comes from a different sample.

That is the whole reason for the awkward phrasing statisticians insist on:

<div class="not-true">

**Not true.** There is a 95% probability the true value lies inside this
interval.

The true value is a fixed number. This particular interval either contains it or
does not — the probability is 1 or 0, and you do not know which. Four of the
hundred intervals in Figure 11.1 do not contain it, and nothing about those four
looks any different from the rest.

What is 95% is the **procedure**: intervals built this way capture the truth
95% of the time. You are not making a probability statement about the truth;
you are using a method with a known long-run success rate.

If you genuinely want "there is a 95% probability the parameter lies in here",
that is a Bayesian credible interval. It is a different object, it requires you
to state a prior, and it answers a different question. Both are legitimate; they
are not interchangeable.

</div>

In practice, "we are 95% confident the mean lies between 63.9 and 74.4" is
acceptable shorthand, as long as you know what it is shorthand *for*. The
misreading becomes dangerous when people start treating the interval as a
probability distribution over the parameter and reasoning about "the chance it's
above 70".

### The level is a choice

Nothing forces 95%. It is a convention, and you can ask for another level. The
same 30 eruptions:

```bio
for level in [["90%", 0.90], ["95%", 0.95], ["99%", 0.99]] {
    let interval = ttest_one(s, 0.0, {confidence: level[1]})
    println(level[0] + "  " + str(round(interval.confidence_lower, 2)) +
            " to " + str(round(interval.confidence_upper, 2)) +
            "   width " + str(round(interval.confidence_upper - interval.confidence_lower, 2)))
}
```

```text
90%  64.77 to 73.5   width 8.74
95%  63.88 to 74.39   width 10.52
99%  62.05 to 76.22   width 14.17
```

Asking to be right more often costs width: the 99% interval is 14.2 minutes
wide against 10.5 for the 95%, and the 90% is narrower at 8.7. The data did not change, and neither did the
estimate in the middle. Whichever level you choose, say which, and choose it
before looking at the result.

<div class="not-true">

**Not true.** A 95% confidence interval is the range that holds 95% of the
values.

It is a range for the *mean*, not for individual eruptions. Count how many of
the 272 waiting times fall inside the interval we built for their mean:

```bio
let inside = filter(w, |v| t.confidence_lower <= v and v <= t.confidence_upper)
println("waiting times inside the interval " + str(len(inside)) + " of " + str(len(w)))
```

```text
waiting times inside the interval 36 of 272
```

Only 36 of 272, about one in eight. Most eruptions are outside the interval,
and that is as it should be. How far individual
values spread is the standard deviation's job, from
[chapter 5](ch05-spread.md). The interval describes how well the mean has been
pinned down, and it narrows as the sample grows; the spread of the eruptions
themselves does not.

</div>

## Width is the useful part

```bio
for n in [10, 30, 100] {
    set_seed(99)
    let interval = ttest_one(sample(w, n), 0.0)
    println("n = " + str(n) + "  width " + str(round(interval.confidence_upper - interval.confidence_lower, 3)))
}
```

```text
n = 10  width 18.655
n = 30  width 10.541
n = 100  width 5.381
```

Ten observations buy you an answer good to ±9 minutes. A hundred buy ±2.7. The
√n law from chapter 10 again: ten times the data, about three times narrower.

**The width is the honest summary of what a study achieved.** A narrow interval
means the study pinned the answer down. A wide one means it did not, whatever
the point estimate says and whatever the p-value says.

This is why the interval is the right thing to report when a test comes back
non-significant:

- "No significant difference (95% CI −0.2 to +0.3 hours)" — the study looked,
  and any real effect must be small.
- "No significant difference (95% CI −4 to +9 hours)" — the study learned
  nothing.

Both have p > 0.05. They are completely different results, and the p-value
cannot tell them apart.

## Two intervals are not a comparison

Plant growth was measured under a control and two treatments.

```bio
let pg = data.load("PlantGrowth")
let weight = col(pg, "weight")
let group = col(pg, "group")
fn pick(g) { map(filter(zip(weight, group), |r| r[1] == g), |r| r[0]) }

for name in ["trt1", "trt2"] {
    let x = pick(name)
    let interval = ttest_one(x, 0.0)
    println(name + " mean " + str(round(mean(x), 4)) +
            "  CI " + str(round(interval.confidence_lower, 3)) +
            " to " + str(round(interval.confidence_upper, 3)))
}
```

```text
trt1 mean 4.661  CI 4.093 to 5.229
trt2 mean 5.526  CI 5.209 to 5.843
```

The two intervals **overlap**: trt1 reaches up to 5.229, trt2 starts at 5.209.
The standard move at this point is to conclude the treatments do not differ
significantly.

```bio
println("difference p " + str(round(ttest(pick("trt1"), pick("trt2")).p_value, 5)))
```

```text
difference p 0.00752
```

p = 0.0075. Strongly significant, from data whose intervals overlap.

<div class="not-true">

**Not true.** Overlapping confidence intervals mean the difference is not
significant.

Comparing two separate intervals is not the same as testing the difference. The
uncertainty in a difference is smaller than the sum of the two individual
uncertainties, so the interval you need is the one built around the difference
itself — not the two built around the separate means.

Overlap can go with a significant difference, as here. The reverse — non-overlap
with a non-significant difference — is much rarer but also possible.

**If the question is about a difference, put the interval on the difference.**

</div>

So build that interval. The same function that gave the p-value returns it:

```bio
let gap = ttest(pick("trt2"), pick("trt1"))
println("trt2 minus trt1 " + str(round(gap.mean_diff, 3)))
println("95% CI          " + str(round(gap.confidence_lower, 3)) + " to " + str(round(gap.confidence_upper, 3)))
```

```text
trt2 minus trt1 0.865
95% CI          0.261 to 1.469
```

Plants under treatment 2 weighed 0.865 more on average, in the units the
weights were recorded in, and the interval for that difference runs from 0.26
to 1.47. It stays clear of zero, which is the
same message as the small p-value, and it also says how big the difference
might be. **This one interval, not the two separate ones, answers the
question.**

The paired case in [chapter 12](ch12-tests-and-p-values.md) makes the same
point from the other direction.

## When there is no formula

The ± formula assumes you know the sampling distribution of your statistic. For
a mean, theory supplies it. For a median, a trimmed mean, a correlation, a ratio
of two quantities, or almost anything else you might actually want, it may not.

The **bootstrap** sidesteps the theory. Treat your sample as a stand-in for the
population, resample from it with replacement many times, and look at the spread
of the statistic across those resamples.

```bio
let boot = stats_uncertainty(w, {statistic: "mean", seed: 20260821})
println("estimate " + str(round(boot.estimate, 4)))
println("lower    " + str(round(boot.lower, 4)))
println("upper    " + str(round(boot.upper, 4)))
println("std err  " + str(round(boot.standard_error, 4)))
```

```text
estimate 70.8971
lower    69.3009
upper    72.5077
std err  0.8351
```

This interval is narrower than the 63.9 to 74.4 above for one reason only: it
uses all 272 eruptions rather than a sample of 30. More data, narrower interval;
the bootstrap itself did not buy the precision.

The bootstrap requires no formula for the standard error of a mean, and would
have worked identically had we asked for a median.

What it cannot do is rescue a broken sample. Resampling your data reproduces
whatever is in your data — including its bias. If your sample was collected
badly, the bootstrap will give you a confident, narrow, wrong interval. It
quantifies *sampling* uncertainty and nothing else: not measurement error, not
confounding, not selection.

## Proportions, briefly

For a proportion the same shape applies with a different standard error:

> SE = √( p(1−p) / n )

Of the 470 women aboard the Titanic, 344 survived:

```bio
let p = float(344) / 470
let se = sqrt(p * (1.0 - p) / 470)
println("proportion " + str(round(p, 4)))
println("std error  " + str(round(se, 4)))
println("95% CI     " + str(round(p - 1.96 * se, 3)) + " to " + str(round(p + 1.96 * se, 3)))
```

```text
proportion 0.7319
std error  0.0204
95% CI     0.692 to 0.772
```

73% survived, and the interval runs from 69% to 77%: about four points either
way.

That comes with two warnings. The approximation is poor when p is near 0 or 1,
or when n is small. And it can produce an interval that extends below 0 or
above 1, which is a signal you are using the wrong method, not a discovery
about the world. The **Wilson interval**, a corrected version of the same idea,
is the better choice in both cases. Suppose 9 of 10 patients respond:

```bio
import "statistics" as stat

let simple = stat.proportion_ci(9, 10, {method: "wald"})
let wilson = stat.proportion_ci(9, 10)
println("simple " + str(round(simple.lower, 3)) + " to " + str(round(simple.upper, 3)))
println("Wilson " + str(round(wilson.lower, 3)) + " to " + str(round(wilson.upper, 3)))
```

```text
simple 0.714 to 1.086
Wilson 0.596 to 0.982
```

The simple interval claims the response rate could exceed 100%. Wilson's stays
inside the possible range and reaches further down, which is the honest reading
of ten patients. With the 470 women above, the two agree to within half a
percentage point.

## What to remember

- Report an interval, not just an estimate. An estimate alone hides the
  uncertainty.
- The 95% is a property of the procedure across repeated samples, not of the
  interval in front of you.
- The truth is fixed; the intervals move. That is what Figure 11.1 shows.
- Width is the honest measure of what a study achieved — especially when
  nothing came out significant.
- Do not compare two intervals. Put an interval on the difference.
- The bootstrap gives an interval when no formula does, and cannot fix bias.

Next: [tests and p-values](ch12-tests-and-p-values.md), which is the same
machinery pointed at a different question — and the place where it most often
goes wrong.
