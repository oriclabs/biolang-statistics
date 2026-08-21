# 12. Tests and p-values

<div class="plainly">

**In one sentence.** A p-value answers exactly one question — *if nothing were
going on, how often would I see data this extreme?* — and almost every famous
misuse comes from answering a different question with it.

</div>

This is the chapter where most of the damage happens, so it is the longest one,
and it argues almost entirely by simulation. You will not be asked to accept
anything about p-values on authority. We will generate data where we *know*
there is nothing to find, and watch what the tests do.

## The data that invented this

In 1908 a chemist at the Guinness brewery, publishing as "Student", needed to
compare two soporific drugs on ten patients. Each patient took both drugs, and
the extra hours of sleep were recorded.

```bio
import "statdata" as data

let sleep = data.load("sleep")
let extra = col(sleep, "extra")
let drug1 = slice(extra, 0, 10)
let drug2 = slice(extra, 10, 20)

println("drug 1 mean " + str(mean(drug1)))
println("drug 2 mean " + str(mean(drug2)))
```

```text
drug 1 mean 0.75
drug 2 mean 2.3299999999999996
```

Drug 2 gained patients about 1.58 hours more sleep than drug 1. Is that a real
difference, or the kind of gap ten patients would show by luck?

## Asking the question badly first

The obvious move is a two-sample t-test:

```bio
let wrong = ttest(drug1, drug2)
println("t  " + str(round(wrong.statistic, 4)))
println("df " + str(wrong.df))
println("p  " + str(round(wrong.p_value, 5)))
```

```text
t  -1.8608
df 18.0
p  0.07919
```

p = 0.079. Above the conventional 0.05. In a great many papers this becomes
"no significant difference between the drugs", and the analysis stops.

That conclusion is wrong, and not because of anything to do with thresholds.
**The test is wrong.** It treats the twenty numbers as twenty unrelated
patients. There were ten patients, each measured twice. Patient 3 sleeping
badly on both drugs tells you about patient 3, not about the drugs.

The right test compares each patient with themselves:

```bio
let right = ttest_paired(drug1, drug2)
println("t  " + str(round(right.statistic, 4)))
println("df " + str(right.df))
println("p  " + str(round(right.p_value, 6)))
```

```text
t  -4.0621
df 9.0
p  0.002833
```

p = 0.0028. The same twenty numbers, the same difference of 1.58 hours, and a
p-value nearly thirty times smaller — from "nothing here" to strong evidence.

Nothing was p-hacked. The first test discarded the pairing, and with it most of
the information the experiment was designed to collect. Individual patients
differ from each other far more than the drugs differ; comparing each patient
with themselves cancels that out.

<div class="plainly">

Choosing the test is not a formality performed after the analysis. It *is* the
analysis. The design — who was measured, how many times, under what conditions —
determines the test, and no amount of care afterwards recovers from getting it
wrong.

</div>

## So what is a p-value?

Here is the definition, and every word of it is load-bearing:

> **A p-value is the probability of getting a result at least as extreme as the
> one you observed, *assuming the null hypothesis is true*.**

The null hypothesis is a specific, boring model of the world: the drugs are
identical, the groups come from the same population, there is no effect. The
p-value asks how surprising your data would be *in that world*.

p = 0.0028 says: if the two drugs were truly identical, data as lopsided as
Student's would turn up about 3 times in every thousand experiments. That is
surprising enough to doubt the premise.

Read the definition again, and notice what it does not contain. It says nothing
about the probability that the null is true. It cannot: it *started* by assuming
the null is true. You cannot assume something and then compute its probability.

<div class="not-true">

**Not true.** p = 0.03 means there is a 3% chance the result happened by
chance.

**Not true.** p = 0.03 means there is a 3% chance the null hypothesis is true.

Both reverse the conditioning. The p-value is *P(data this extreme | null
true)*. Both misreadings claim it is *P(null true | data)*, which is a
different quantity and requires knowing how plausible the null was before you
started.

The distinction is not pedantry. Consider a test for a disease affecting 1 in
10,000 people, with a 1% false-positive rate. A positive result has p = 0.01,
and the probability the person actually has the disease is about 1%. Not 99%.
The two numbers answer different questions and here they differ by a factor of a
hundred.

</div>

## What p-values do when nothing is happening

Now the experiment. Take the Old Faithful waiting times, draw 40 of them, split
those 40 at random into two groups of 20, and test whether the groups differ.

They cannot differ. They came from the same pot and were split by a coin flip.
Every difference is noise, guaranteed. Do it 2000 times:

```bio
let w = col(data.load("faithful"), "waiting")

fn null_p() {
    let forty = sample(w, 40)
    ttest(slice(forty, 0, 20), slice(forty, 20, 40)).p_value
}

set_seed(20260821)
let p_values = map(range(0, 2000), |i| null_p())
println("tests run    " + str(len(p_values)))
println("p below 0.05 " + str(len(filter(p_values, |p| p < 0.05))))
println("p below 0.01 " + str(len(filter(p_values, |p| p < 0.01))))
println("p below 0.50 " + str(len(filter(p_values, |p| p < 0.50))))
```

```text
tests run    2000
p below 0.05 107
p below 0.01 24
p below 0.50 975
```

107 out of 2000 — 5.4% — of these tests found a "significant" difference between
two groups that were the same group. About 1% came in under 0.01. About half
came in under 0.5.

<figure class="bl-figure">

{{#include ../../figures/out/ch12-null-pvalues.svg}}

<figcaption><span class="bl-figure-number">Figure 12.1.</span> The p-values from
those 2000 tests. Flat. When the null is true a p-value is equally likely to
land anywhere between 0 and 1 — including, 5% of the time, below
0.05.</figcaption>
</figure>

That flatness is the whole thing. **When nothing is going on, p-values are
uniformly distributed.** Not clustered near 1, as intuition suggests. Spread
evenly.

Which means:

- α = 0.05 does not detect a real effect 95% of the time. It is a decision to
  accept being wrong 5% of the time *when there is nothing there*.
- A significant result from a single test is not proof of anything. It is an
  outcome that happens 1 time in 20 by construction.
- Every threshold is a choice about which error you would rather make.

## The two ways to be wrong

|  | Null is actually true | Null is actually false |
|---|---|---|
| **Reject the null** | Type I error (false positive) — rate α | Correct |
| **Fail to reject** | Correct | Type II error (false negative) — rate β |

α is what you choose: set it to 0.05 and you accept a 5% false-positive rate,
as the simulation just showed. β is what you get, and it depends on how big the
real effect is and how much data you have. **Power** is 1 − β: the chance of
detecting an effect that is genuinely there.

The two trade off. Demanding p < 0.001 makes false positives rare and false
negatives common. Underpowered studies — the usual situation — miss real effects
routinely, and, more insidiously, the effects they *do* detect are biased
upwards, because only the luckiest, largest estimates clear the bar.

<div class="not-true">

**Not true.** p > 0.05, so there is no effect.

Absence of evidence is not evidence of absence. A large p-value is consistent
with no effect, with a small effect, and with a real effect in a study too small
to see it. The correct phrase is **fail to reject the null**.

What to report instead is the confidence interval, which says which effect
sizes remain plausible. "No significant difference (95% CI −0.2 to +0.3
hours)" rules out anything large. "No significant difference (95% CI −4 to +9
hours)" rules out nothing at all and means the study was uninformative. Both
have p > 0.05.

</div>

## Twenty questions

The simulation showed one test in twenty comes up significant on nothing. What
happens when a study asks twenty questions?

```bio
set_seed(20260821)
fn study() { len(filter(map(range(0, 20), |i| null_p()), |p| p < 0.05)) > 0 }
let studies = map(range(0, 1000), |i| study())
println("studies of 20 comparisons, nothing real " + str(len(studies)))
println("studies with at least one 'significant' result " + str(len(filter(studies, |s| s))))
```

```text
studies of 20 comparisons, nothing real 1000
studies with at least one 'significant' result 676
```

**Two thirds of studies found something, and there was nothing to find.**

This is not fraud, and no individual test misbehaved. Each was correct at its 5%
rate. It is arithmetic: 1 − 0.95²⁰ ≈ 64%. Ask enough questions and one will
answer.

Twenty comparisons is not unusual. It is one outcome across four subgroups at
five timepoints. A genomics study runs twenty thousand.

Look at one such study:

```bio
set_seed(1)
let one = map(range(0, 20), |i| null_p())
println("smallest raw p       " + str(round(min(one), 5)))
println("smallest after bh    " + str(round(min(p_adjust(one, "bh")), 4)))
println("smallest after bonf  " + str(round(min(p_adjust(one, "bonferroni")), 4)))
```

```text
smallest raw p       0.00296
smallest after bh    0.0591
smallest after bonf  0.0591
```

The best result is p = 0.003. Written up alone, that is a confident finding —
well past 0.05, past 0.01. It is noise. Twenty coins were flipped and this is
the one that came up heads.

Adjusting for the twenty tests moves it to 0.059, and the finding evaporates,
correctly.

**Bonferroni** multiplies each p-value by the number of tests: simple, strict,
controls the chance of *any* false positive. **Benjamini-Hochberg** controls the
*proportion* of your discoveries that are false — less strict, and usually the
right choice when you are screening many candidates and expect some to be real.

The rule that matters more than either: **the number of tests you must adjust
for is the number you ran, not the number you reported.**

## Significance is not importance

A p-value depends on effect size *and* sample size. Make the sample large enough
and any difference at all becomes significant, including differences far too
small to care about.

With a million users, an A/B test detects a 0.01% change in click rate with
p < 0.001. It is real. It is also worthless.

<div class="not-true">

**Not true.** The result is statistically significant, so it matters.

Significant means *detectable*, given how much data you collected. It says
nothing about size or importance. Always report the effect size and its
interval; the p-value is the least informative number in the output.

</div>

The reverse also holds: a study of twelve people can miss an important effect
entirely and report p = 0.4. That is a statement about the study, not the
treatment.

<div class="not-true">

**Not true.** p = 0.049 and p = 0.051 mean different things.

They mean almost the same thing. 0.05 is a convention with no basis in nature,
and nothing changes as a statistic crosses it. Report the value, and the
interval, and let the reader think.

</div>

## What to remember

- A p-value is *P(data this extreme | null true)*. Never the reverse.
- The design chooses the test. Student's paired data went from p = 0.079 to
  p = 0.0028 on that alone.
- Under the null, p-values are uniform — 5% land below 0.05 by construction.
- Twenty null comparisons produce a "finding" two thirds of the time.
- Adjust for every test you ran, not every test you published.
- "Not significant" is not "no effect" — quote the interval.
- Significant is not important. Report the effect size.

Next: [comparing groups](ch13-comparing-groups.md) — the tests themselves, and
choosing between them.
