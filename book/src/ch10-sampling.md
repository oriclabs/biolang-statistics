# 10. Samples, and how much they wobble

<div class="plainly">

**In one sentence.** You never measure everything, so every number you compute
would have come out differently with a different sample — and the whole of
statistical inference is about predicting how differently.

</div>

<div class="first-look">

**Start here — no maths.**

- **Everyday question:** If I repeated this study with different people or observations, how much would my answer change?
- **Look first:** The number of independent observations and how variable they are.
- **Useful answer:** The standard error: the expected wobble of an estimate across repeated samples.
- **It cannot do:** Measure bias. Repeating a biased sampling method repeats the bias.

</div>

<figure class="bl-figure">

{{#include ../../figures/out/ch10-three-layers.svg}}

<figcaption><span class="bl-figure-number">Figure 10.1.</span> Three objects
that are easy to mix up. The raw observations have an SD. One sample produces
one estimate. The hypothetical estimates from repeated samples form a sampling
distribution whose width is the standard error.</figcaption>
</figure>

Keep the nouns separate: a **population distribution** describes individuals;
a **sample distribution** is the individuals actually observed; a **sampling
distribution** describes how an estimate would vary if the whole study were
repeated. The central limit theorem concerns the third one. It does not claim
that the raw data becomes normal.

You have a sample. You compute its mean. You write the number down.

Someone else, measuring the same thing on a different day with a different
handful of subjects, gets a different number. Neither of you did anything
wrong. The question this chapter answers is: **how different should you have
expected it to be?**

## The experiment

We can answer this exactly, for once, because for Old Faithful we have all 272
eruptions. Treat those as the whole population:

```bio
import "statdata" as data

let waiting = col(data.load("faithful"), "waiting")
println("population mean   " + str(mean(waiting)))
println("population spread " + str(stdev(waiting)))
```

```text
population mean   70.8970588235294
population spread 13.594973789999393
```

Now pretend we could only afford to watch 30 eruptions:

```bio
set_seed(20260821)
let one = sample(waiting, 30)
println("one sample of 30, mean " + str(mean(one)))
```

```text
one sample of 30, mean 69.13333333333334
```

69.13, against a true value of 70.90. We were out by about 1.8 minutes — not
because of any mistake, but because we saw 30 eruptions instead of 272.

Do it again and you get a different answer. Do it two thousand times and you can
see the whole range of answers the experiment could have produced:

```bio
set_seed(20260821)
let means = map(range(0, 2000), |i| mean(sample(waiting, 30)))
println("mean of the 2000 sample means   " + str(mean(means)))
println("spread of the 2000 sample means " + str(stdev(means)))
```

```text
mean of the 2000 sample means   70.81499999999991
spread of the 2000 sample means 2.2725882444174377
```

Two things happened, and both matter.

**The means centre on the truth.** Averaging 2000 sample means gives 70.81,
against the true 70.90. The procedure is not biased: it does not systematically
aim high or low.

**The means are far less spread out than the data.** Individual waiting times
have a spread of 13.6 minutes. Means of 30 waiting times have a spread of 2.3.
Averaging cancels out variation, and that cancellation is the single most useful
fact in statistics.

That second number — the spread of an estimate across repeated samples — is
called the **standard error**. It is not the spread of your data. It is the
spread of your *answer*.

<div class="not-true">

**Not true.** Standard deviation and standard error are two names for the same
thing.

The standard deviation (13.6 here) describes how much individual eruptions
differ from each other. The standard error (2.3) describes how much a *mean of
30* would differ from another mean of 30. Quoting one when you meant the other
overstates or understates your precision by a factor of √n — here, by more than
five times.

</div>

## Watch it happen

The picture below is the same experiment, live. The pale strip is all 272 real
waiting times, which never changes. The dark strip is the distribution of the
mean of **n** of them. Drag n and watch.

<figure class="bl-figure">

{{#include ../../figures/out/ch10-clt-widget.html}}

<figcaption><span class="bl-figure-number">Figure 10.2.</span> Top: every
recorded waiting time — two humps, nothing like a bell curve. Bottom: the
distribution of the mean of n of them. As n grows the lower distribution
narrows and turns symmetric, while the upper one never changes.
<em>Static in print; drag the sliders in a browser.</em></figcaption>
</figure>

At n = 1 the two strips are identical — a "mean" of one value is just the
value, humps and all. By n = 5 the dip in the middle has filled in. By n = 30
the lower strip is a tidy bell shape centred on 70.9.

**The parent data never becomes normal. The distribution of its mean does.**
That is the central limit theorem, and seeing it happen is worth more than the
statement of it.

## How much narrower? A useful √n rule

The spread of the sample mean falls as the square root of the sample size:

> standard error ≈ standard deviation ÷ √n

Check it:

```bio
println("predicted spread (sd / sqrt(n)) " + str(stdev(waiting) / sqrt(30)))
```

```text
predicted spread (sd / sqrt(n)) 2.482091271158056
```

Predicted 2.48, observed 2.27. Close, and the gap is real rather than sloppiness
— it is worth a paragraph.

`sample` draws **without replacement**: 30 different eruptions out of 272. The
√n formula assumes you are drawing from an effectively unlimited population, so
that one draw tells you nothing about the next. When your sample is a
noticeable fraction of everything there is — 30 out of 272 is 11% — the samples
end up slightly more alike than the formula expects, and the true spread is a
little smaller. Multiplying by √((272−30)/(272−1)) predicts 2.35, which is what
a longer run converges to.

For most real work the population is enormous compared with the sample and this
correction is irrelevant. It is here because the number did not match, and a
number that does not match should be explained rather than rounded away.

The √n law has an unglamorous consequence:

<div class="plainly">

To halve your uncertainty you need **four times** the data. To divide it by ten,
a hundred times. This is why large studies are expensive and why small studies
disagree with each other so much more than people expect.

</div>

## Where this stops working

The CLT is often quoted as though it were a permission slip. It is not.

<div class="not-true">

**Not true.** "n ≥ 30, so the central limit theorem applies."

There is no threshold at which it switches on. How large n needs to be depends
on the data. Old Faithful's waiting times are bimodal but not skewed and have
short tails, so n = 5 already looks reasonable and n = 30 is comfortable. For
strongly skewed data — incomes, waiting times before a rare event, most count
data — 30 can be badly insufficient, and the sampling distribution stays
lopsided.

Two things break it outright:

- **Dependent observations.** The theorem assumes independent draws. Measure
  the same 5 patients 6 times each and you have something much closer to 5
  independent observations than to 30;
  the effective sample size is what counts.
- **Very heavy tails.** Distributions where extreme values dominate the average
  can converge extraordinarily slowly, or not at all.

The honest procedure is the one this chapter used: simulate. Resample your own
data, look at the distribution of the statistic you care about, and see whether
it has settled.

</div>

## What to remember

- Every estimate would have been different with a different sample.
- The standard error is the spread of your *answer*, not of your data.
- Averaging shrinks spread by √n — so four times the data halves the error.
- Means of n observations become bell-shaped even when the data never does.
- No sample size makes that automatic. Check by resampling rather than by rule.

Next: [confidence intervals](ch11-confidence-intervals.md) — turning the
standard error into a statement about what the data can support.
