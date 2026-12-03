# 1. What statistics is for

<div class="plainly">

**In one sentence.** Statistics is what you do when you want to say something
about a lot of things and you only measured a few of them — and its main job is
telling you how much of what you see is real.

</div>

<div class="first-look">

**Start here — no maths.**

- **Everyday question:** What can these observations safely tell me?
- **Look first:** Who or what was measured, how they were chosen, and what is missing.
- **Useful answer:** A clear description plus an honest statement of uncertainty.
- **It cannot do:** Repair biased sampling, poor measurement or a missing comparison group.

</div>

You have some numbers. You want to say something that is true beyond those
numbers: that this treatment works, that this difference is real, that the next
patient will probably look like the last hundred.

That step — from *the data I have* to *the thing I want to know* — is the whole
subject. Everything in this book is a tool for taking it carefully, or a warning
about a way of taking it badly.

## The two jobs: describe and infer

These jobs are related, but they answer different questions.

<figure class="bl-figure">

{{#include ../../figures/out/ch01-two-jobs.svg}}

<figcaption><span class="bl-figure-number">Figure 1.1.</span> Descriptive
statistics stays with the observations that were collected. Inferential
statistics reaches from a sample toward a wider group or process, so it must
carry uncertainty and assumptions with it.</figcaption>
</figure>

### Descriptive statistics: what happened in this data?

**The problem it solves.** A table may contain hundreds or millions of values.
You need a truthful way to see and communicate what is in it.

**Why use it.** Reading every row does not reveal the overall pattern. Counts,
plots, a centre and a spread make the pattern visible without pretending the
data represents anything beyond itself.

**How to use it.** Check missing and impossible values, draw the observations,
then report suitable summaries. For example: “Of the 100 participants we
observed, 62 improved; the typical improvement was 4 points, with substantial
person-to-person variation.”

**What it solves—and what it does not.** It accurately describes those 100
participants. It does not, by itself, say that 62% of all future patients will
improve or that the treatment caused the improvement.

### Inferential statistics: what does the sample support beyond itself?

**The problem it solves.** Usually you care about more than the observations in
the file: future patients, all products from a process, or the effect a
treatment would have in a wider population. Measuring every case is usually
impossible.

**Why use it.** A different sample would give a different answer. Inference
measures that sampling wobble and states what wider conclusion the design can
support.

**How to use it.** Define the wider population and the quantity of interest;
collect a suitable sample; describe it first; then use a confidence interval,
test or model that matches the design. Report the estimated effect and its
uncertainty, not only a p-value.

**What it solves—and what it does not.** It can turn “62 of these 100 improved”
into an estimate with an uncertainty range for a defensible target population.
It cannot make a convenience sample representative or turn an uncontrolled
association into a treatment effect.

| If your question says… | Job | Typical tools | Finished answer |
|---|---|---|---|
| “What happened in the data I collected?” | Descriptive | counts, plots, mean/median, SD/IQR | a factual summary of the observed data |
| “What might this sample tell me about a wider population or process?” | Inferential | standard error, interval, test, regression | an estimate plus uncertainty and assumptions |

Every inferential analysis begins with description. Sometimes description is
the entire job, and no p-value is required.

## A statistical question has three parts

Before any calculation, three things have to be settled, and settling them is
usually harder than the arithmetic.

**The thing you want to know about.** Not the data — the *world*. All the
patients who might take this drug. All the plots this fertiliser might be spread
on. The speed of light. Statisticians call this the **population**, which is a
misleading word: it is often not people, and often not finite.

**What you actually measured.** The **sample**. Twenty patients, thirty plots, a
hundred measurements. Always smaller than the population, and always,
inconveniently, the only thing you have.

**The single number that would answer the question.** The average effect. The
proportion who recover. The slope. This is the **estimand** — the thing you are
trying to estimate. Say it out loud before you compute anything, because a
surprising amount of bad statistics is an excellent estimate of the wrong
quantity.

The sample is the evidence. The population is the claim. Statistics is the
accounting between them.

## A hundred measurements of one number

In 1879, Albert Michelson measured the speed of light a hundred times. Here the
three parts are unusually clean: the population is every measurement his
apparatus could have produced, the sample is the hundred he made, and the
estimand is a single physical constant with one true value.

The data is in kilometres per second with 299,000 subtracted, so 852 means
299,852.

```bio
import "statdata" as data

let morley = data.load("morley")
let speed = col(morley, "Speed")

println("measurements " + str(len(speed)))
println("mean         " + str(round(mean(speed), 1)))
println("spread (sd)  " + str(round(stdev(speed), 1)))
println("uncertainty  " + str(round(stdev(speed) / sqrt(float(len(speed))), 1)))
```

```text
measurements 100
mean         852.4
spread (sd)  79.0
uncertainty  7.9
```

Individual measurements are scattered — a standard deviation of 79 — but the
*average* of a hundred of them is far more stable than any one of them. That
last number, 7.9, is how much the mean itself would wobble if he had done the
whole thing again. [Chapter 10](ch10-sampling.md) is about where it comes from.

So Michelson's answer is 299,852, give or take about 8.

The modern value is 299,792.458 km/s — 792.458 in his units.

```bio
let uncertainty = stdev(speed) / sqrt(float(len(speed)))

println("Michelson minus modern    " + str(round(mean(speed) - 792.458, 1)))
println("in his own error bars     " + str(round((mean(speed) - 792.458) / uncertainty, 1)))
```

```text
Michelson minus modern    59.9
in his own error bars     7.6
```

He is out by sixty, and his own error bar says eight. He is wrong by seven and a
half times his stated uncertainty.

Nothing here was sloppy. The measurements are careful, there are a hundred of
them, and the arithmetic is right. The error is in something the data cannot
see: an effect of the apparatus that pushed every measurement the same way.

<div class="not-true">

**Not true.** A big sample gives you the right answer.

A big sample gives you a *precise* answer. Precision is how much the answer
would move if you did the study again. Accuracy is whether it is near the truth.
They are different things, and only one of them improves with n.

If every measurement is pushed the same way — a mis-calibrated instrument, a
survey that only reaches people who answer the phone, a trial where the sicker
patients dropped out — then collecting more of them makes the error bar narrower
around the wrong number. This is **bias**, and more data actively disguises it.

Michelson's hundred measurements make his interval tight enough to exclude the
truth.

</div>

## Why two honest studies disagree

Michelson's hundred measurements were not one run. They were five experiments of
twenty, on different days.

```bio
let expt = col(morley, "Expt")

for e in [1, 2, 3, 4, 5] {
    let run = map(filter(zip(speed, expt), |r| r[1] == e), |r| r[0])
    println("experiment " + str(e) + "   mean " + str(round(mean(run), 1)))
}
```

```text
experiment 1   mean 909.0
experiment 2   mean 856.0
experiment 3   mean 845.0
experiment 4   mean 820.5
experiment 5   mean 831.5
```

Same physicist, same instrument, same fortnight, same quantity — and the five
answers span 88 units. If experiments 1 and 4 had been published by two
different laboratories, they would have looked like a serious disagreement about
the speed of light.

Mostly, they are not a disagreement. They are what twenty measurements of
anything look like: with single measurements this scattered, the average of
twenty moves by twenty or thirty units from one run to the next, so gaps of 30
or 40 between runs are routine. This is **sampling variation**, and it is the
single most useful idea in the subject: *different samples from the same world give different answers, and
the differences have a size you can calculate.*

Experiment 1 sits further from the others than that routine movement alone
explains. Conditions drifted between days — a small cousin of the bias described
above. Telling a routine gap from a real one is exactly the calculation the
later chapters build.

Almost everything ahead — standard errors, confidence intervals, p-values — is
machinery for one question: **is this difference bigger than the difference I
would have seen anyway?**

## What counts as one observation

The sample size is not how many numbers you have. It is how many independent
things you looked at, and the two come apart more often than you would like.

```bio
println("PlantGrowth rows  " + str(nrow(data.load("PlantGrowth"))))
println("InsectSprays rows " + str(nrow(data.load("InsectSprays"))))
```

```text
PlantGrowth rows  30
InsectSprays rows 72
```

Thirty plants, each weighed once: thirty observations. The **experimental unit**
— the thing that was independently assigned to a treatment — is the plant, and
there are thirty of them.

The insect data is seventy-two counts, but each row is an agricultural *plot*
that was sprayed, holding many insects. The unit is the plot. Insects on the
same plot share weather, soil and each other; they are not seventy-two
independent facts about the spray, and treating individual insects as the sample
would claim vastly more evidence than exists.

<div class="not-true">

**Not true.** n is however many measurements I took.

n is how many *independent* measurements you took. Weighing the same plant three
times gives you three numbers and one plant. Ten mice from one cage, twenty
cells from one animal, a hundred readings from one machine — in each case the
grouping is the unit, and counting the measurements instead inflates n, shrinks
the error bar and manufactures significance out of nothing.

This is called **pseudoreplication**, and it is one of the most common serious
errors in published biology. No test will detect it: the arithmetic is fine, the
question was wrong.

</div>

## Why there are different ways to sample

A sample must represent the population relevant to the question. There is no
single best sampling method because populations are organised differently and
some groups are easier or more expensive to reach than others.

Before choosing, write down the **sampling frame**: the actual list or process
from which cases can be selected. “All adults in the city” is a population;
“people listed in one online panel” is a sampling frame. A random selection from
an incomplete frame is still incomplete.

| Sampling method | Problem it solves | How it is used | Main caution |
|---|---|---|---|
| Simple random | Every listed individual should have a known, equal chance | Randomly select individuals from a complete frame | Hard when no complete list exists |
| Stratified | Small but important groups might be missed | Split into groups such as age or treatment site, then sample within each | Weight groups correctly if sampled at different rates |
| Cluster | Individuals are naturally grouped or costly to reach | Randomly choose schools, clinics or villages, then observe people inside them | People in one cluster resemble one another; they are not all independent |
| Systematic | A long ordered list makes individual random draws inconvenient | Choose a random start, then every kth item | A repeating pattern in the list can bias the sample |
| Convenience | Fast exploration or pilot work is needed | Use cases that are readily available | Usually supports description of those cases, not confident population inference |

**Why random sampling is used.** It prevents the investigator from choosing the
most convenient or favourable cases and gives inference a known selection
process to reason about.

**Why stratify.** A simple random sample of 100 may contain very few people from
a group that makes up only 2% of the population. Stratification guarantees that
the group is observed, then weighting reconstructs the population balance.

**Why cluster.** Sampling 500 people spread across a country may be impossible;
sampling people in 20 randomly selected clinics may be affordable. The saving
comes with less independent information, so the analysis must retain clinic
membership.

The method is chosen from how the population can be reached, not from the test
you hope to run later. Record who had no chance to enter the sample: they define
the conclusion's boundary.

The [visual sampling guide](sampling-visual-guide.md) draws SRS, systematic,
stratified, cluster, multistage and non-probability selection side by side, and
separates random sampling from random treatment assignment.

## What statistics cannot do

It is worth being blunt about the limits early, because most disappointments
with statistics come from expecting one of these.

**It cannot fix a bad question.** If the estimand is not what you care about, a
perfect estimate of it is worthless.

**It cannot fix bias.** Nothing in the arithmetic can detect a systematic push in
one direction, because the push is not in the data. Michelson's error is
invisible to every method in this book.

**It cannot invent missing data.** New York air quality was recorded on 153
days:

```bio
let air = data.load("airquality")

println("days           " + str(nrow(air)))
println("ozone recorded " + str(len(filter(col(air, "Ozone"), |v| v != nil and v != ""))))
```

```text
days           153
ozone recorded 116
```

Thirty-seven days have no ozone reading. Every calculation in this book that
uses ozone quietly uses 116 days, and *whether those 37 are missing for a reason
connected to ozone* is a question the data cannot answer. If the monitor failed
on the hottest days, every ozone number in this book is too low, and no
technique will tell you.

**It cannot turn a correlation into a cause.** That one has its own chapter, and
its own famous dataset, in [chapter 15](ch15-correlation-and-regression.md).

What statistics *can* do is tell you how much of what you are looking at could
be sampling variation. That is a smaller promise than most people expect, and
much more useful than it sounds.

## What to remember

- Say what the population, the sample and the estimand are before computing
  anything.
- Precision improves with sample size. Accuracy does not.
- Two honest studies of the same thing give different answers, and the size of
  that difference is calculable — that is what most of this book is doing.
- n is the number of independent units, not the number of numbers.
- Bias, bad questions and missing data are outside the reach of every method
  here.

Next: [kinds of data](ch02-kinds-of-data.md) — because what you are allowed to
do with a number depends on what kind of number it is. On the way, the
[visual guide to how samples are selected](sampling-visual-guide.md) is a
reference page: read its first section now and keep the rest for later.
