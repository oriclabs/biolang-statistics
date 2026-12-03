# Lesson 5: Ask for a p-value

<div class="plainly">

**Twenty minutes.** Run a thousand tests on data where you know for certain
there is no difference, and count how many come back "significant".

</div>

## Run this

Take the 272 Old Faithful waits, shuffle them, and cut the shuffled list in
half. The two halves cannot differ in any real way — they are the same numbers,
dealt out at random.

Then test them against each other.

```bio
import "statdata" as data

let waiting = col(data.load("faithful"), "waiting")

set_seed(20260821)
let shuffled = sample(waiting, 272)
let left = slice(shuffled, 0, 136)
let right = slice(shuffled, 136, 272)

let once = ttest(left, right)
println("one split: p = " + str(round(once.p_value, 4)))
```

```text
one split: p = 0.2656
```

p = 0.27. Nothing found, which is correct: there is nothing there.

## Now do it a thousand times

```bio
set_seed(20260821)
let ps = map(range(0, 1000), |i| {
    let s = sample(waiting, 272)
    ttest(slice(s, 0, 136), slice(s, 136, 272)).p_value
})

println("1000 splits of the same data:")
println("  p below 0.05  " + str(len(filter(ps, |p| p < 0.05))))
println("  p below 0.01  " + str(len(filter(ps, |p| p < 0.01))))
println("  smallest p    " + str(round(min(ps), 5)))
println("  median p      " + str(round(median(ps), 3)))
```

```text
1000 splits of the same data:
  p below 0.05  59
  p below 0.01  7
  smallest p    0.00299
  median p      0.516
```

**Fifty-nine "significant" results out of a thousand, from data with nothing in
it.** Seven of them clear the stricter 0.01 bar. One reaches p = 0.003, which in
most papers would be reported as strong evidence.

That is not a bug in the test. It is the test working exactly as designed:
5% of the time, when nothing is happening, p comes out below 0.05. The
observed 5.9% is that 5% plus the wobble you would expect from a thousand
tries.

Notice also the median: 0.516. When nothing is going on, p-values are spread
evenly between 0 and 1. Half of them are below 0.5, one in twenty below 0.05,
one in a hundred below 0.01 — by construction.

## The thing to notice

<div class="plainly">

A p-value is: **if there were really no effect, how often would I see a
difference at least this big?**

That is all it is. It is a statement about what the data would do if the null
hypothesis (the assumption that there is no effect) were true — not about
whether the null hypothesis *is* true.

</div>

Read that definition against what you just ran. Nothing was going on, and 59
splits produced a difference big enough to be surprising. The p-value did not
lie. It said "this would be uncommon if nothing were happening", and it was
uncommon — it happened 5.9% of the time.

<div class="not-true">

**Not true.** p = 0.03 means there is a 97% chance the effect is real.

The p-value assumes the effect is not real and asks how odd the data would be.
It cannot tell you the probability of the assumption it started from — that
would need to know how likely the effect was before you looked, which is not in
your data.

Concretely: you just saw 59 results with p < 0.05 where the probability the
effect was real was exactly **zero**.

</div>

<div class="not-true">

**Not true.** p > 0.05 means there is no effect.

It means you did not find one. A small study will fail to find real effects
routinely — that is what [lesson 4](t04-uncertainty.md)'s wide intervals were
telling you.

"No significant difference" and "no difference" are entirely different
statements, and the first is regularly reported as the second.

</div>

## The practical consequence

Test twenty things and expect one to come back significant by luck. Test a
thousand — which a genomics screen does before breakfast — and expect fifty.

This is the **multiple comparisons** problem, and it is not hypothetical: it is
the thousand splits you just ran. Anything that involves trying many hypotheses,
or trying several analyses and reporting the one that worked, needs a correction
for it.

The other half of the answer is to stop treating 0.05 as a verdict. Report the
effect size (how big the difference is, in real units) and the confidence
interval alongside it: **how big** is a different
question from **could it be nothing**, and it is usually the one you care about.

## What you learned

- 5% of tests on data with no effect return p < 0.05. That is the definition,
  not a flaw.
- A p-value assumes there is no effect; it cannot tell you whether there is one.
- "Not significant" means "not found", not "not there".
- Many tests mean many false positives, guaranteed.

Next: [compare two groups properly](t06-compare.md) — where choosing the right
test changes p by a factor of thirty.
