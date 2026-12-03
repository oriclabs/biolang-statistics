# 8. Probability, the parts you need

<div class="plainly">

**In one sentence.** You need about five rules, and the one that causes all the
trouble is that *the probability of A given B is not the probability of B given
A*.

</div>

<div class="first-look">

**Start here — no maths.**

- **Everyday question:** Out of the cases I am considering, how often does the event happen?
- **Look first:** The denominator — exactly which people or outcomes count as “out of”.
- **Useful answer:** A chance from 0 to 1, or 0% to 100%, for a clearly stated group.
- **It cannot do:** Let you reverse “among people with A, how many have B?” into “among people with B, how many have A?”

</div>

This is not a probability course. Everything from here on — sampling
distributions, confidence intervals, p-values — is built on a small number of
ideas, and this chapter covers those and stops.

We will use the Titanic's passenger list throughout, because conditional
probability is much easier to believe when you can count it.

## The vocabulary, quickly

An **outcome** is one thing that can happen. The **sample space** is everything
that could happen. An **event** is a set of outcomes you care about — "survived",
"was female", "travelled third class".

A probability is a number from 0 to 1 attached to an event. That is all the
formality needed here.

```bio
import "statdata" as data

let t = data.load("titanic")
let sex = col(t, "Sex")
let cls = col(t, "Class")
let survived = col(t, "Survived")
let freq = col(t, "Freq")
let rows = zip(zip(sex, cls), zip(survived, freq))

fn count(f) { sum(map(filter(rows, f), |r| r[1][1])) }

let everyone = count(|r| true)
let lived = count(|r| r[1][0] == "Yes")
let women = count(|r| r[0][0] == "Female")
let women_who_lived = count(|r| r[0][0] == "Female" and r[1][0] == "Yes")

println("everyone aboard        " + str(everyone))
println("P(survived)            " + str(round(float(lived) / everyone, 4)))
println("P(female)              " + str(round(float(women) / everyone, 4)))
println("P(female and survived) " + str(round(float(women_who_lived) / everyone, 4)))
```

```text
everyone aboard        2201
P(survived)            0.323
P(female)              0.2135
P(female and survived) 0.1563
```

Every one of those is a count divided by a count. There is nothing else going
on.

## Two rules, and one that comes free

**Complement, for "not".** P(not A) = 1 − P(A). An event either happens or it
does not, so the two probabilities add to 1. P(survived) was 0.323, so:

```bio
println("P(did not survive) = " + str(round(1.0 - float(lived) / everyone, 4)))
```

```text
P(did not survive) = 0.677
```

It looks too simple to need stating, but it is the quickest route to any "at
least one" question — find the chance of *none* and subtract it from 1 — and
[chapter 12](ch12-tests-and-p-values.md) relies on it.

**Addition, for "or".** P(A or B) = P(A) + P(B) − P(A and B). Subtract the
overlap, or you count it twice. If the events cannot both happen — *mutually
exclusive* — the overlap is zero and it is a plain sum.

**Multiplication, for "and".** P(A and B) = P(A) × P(B | A). The probability of
both is the probability of the first, times the probability of the second
*given* the first.

That conditional part is not decoration. Only when the events are
**independent** — when knowing one tells you nothing about the other — does it
simplify to P(A) × P(B).

```bio
println("P(female) x P(survived) = " + str(round(float(women) / everyone * float(lived) / everyone, 4)))
println("actual P(female and survived) = " + str(round(float(women_who_lived) / everyone, 4)))
```

```text
P(female) x P(survived) = 0.069
actual P(female and survived) = 0.1563
```

0.069 against 0.156 — more than double. Sex and survival were emphatically not
independent aboard the Titanic, so multiplying the two probabilities gives the
wrong answer.

<div class="not-true">

**Not true.** Independent means unrelated in some vague sense, so it is usually
safe enough.

Independence is a precise and strong condition, and assuming it when it is
false is the most common way probability calculations go wrong. It is why "the
chance of two engines failing" is not the square of one engine failing if they
share a fuel supply, and why treating measurements on the same subject as
independent gives the wrong answer in either direction. Counting repeated rows
as extra subjects overstates your evidence; ignoring that two measurements
belong to the same person can hide it — in
[chapter 12](ch12-tests-and-p-values.md) that mistake turns p = 0.0028 into
p = 0.079.

</div>

## Conditional probability, and the thing everyone gets backwards

**P(A | B)** — "the probability of A, given B" — means: restrict attention to
the cases where B happened, and ask what fraction of *those* had A.

```bio
println("P(survived | female)   " + str(round(float(women_who_lived) / women, 4)))
println("P(female | survived)   " + str(round(float(women_who_lived) / lived, 4)))
```

```text
P(survived | female)   0.7319
P(female | survived)   0.4838
```

**Look at those two numbers.** They involve the same two events. They are
73% and 48%.

- *Of the women, 73% survived.* True.
- *Of the survivors, 48% were women.* Also true.

Swapping the condition changes the answer, because you are dividing by a
different group: 470 women in one case, 711 survivors in the other.

<div class="not-true">

**Not true.** P(A given B) and P(B given A) are roughly the same thing.

They are different questions with different denominators and, in general,
different answers. This is the single most consequential mistake in applied
probability.

It is the p-value error from [chapter 12](ch12-tests-and-p-values.md) exactly:
a p-value is P(data this extreme | null true), and reading it as "the
probability the null is true" is reading it as P(null true | data). Same
reversal, same mistake, and here you can count the people it applies to.

</div>

## Base rates, and why a good test can still mislead

The reversal has a famous practical form. Suppose a test for a rare condition is
99% accurate in both directions, and one person in ten thousand has it. Someone
tests positive. What is the probability they have it?

Work through 1,000,000 people:

- 100 have the condition. The test catches 99 of them.
- 999,900 do not. The test wrongly flags 1% of them — **9,999 people**.

So 10,098 positives, of whom 99 are genuine: **about 1%**.

<figure class="bl-figure">

{{#include ../../figures/out/ch08-base-rate-flow.svg}}

<figcaption><span class="bl-figure-number">Figure 8.1.</span> Follow counts,
not intuition. The false-positive rate is small, but it is applied to an
enormous healthy group. The base rate determines which branch supplies most
positive results.</figcaption>
</figure>

P(positive | condition) = 99%. P(condition | positive) = 1%. Same test, same two
events, reversed condition, and the answers differ by a factor of a hundred.

Four words describe this calculation, and each is one of the counts above
divided by another:

```bio
let people = 1000000
let sick = people / 10000
let healthy = people - sick
let true_positives = sick * 99 / 100
let false_positives = healthy / 100

println("prevalence                " + str(float(sick) / people))
println("sensitivity               " + str(float(true_positives) / sick))
println("specificity               " + str(float(healthy - false_positives) / healthy))
println("positive predictive value " + str(round(float(true_positives) / (true_positives + false_positives), 4)))
```

```text
prevalence                0.0001
sensitivity               0.99
specificity               0.99
positive predictive value 0.0098
```

- **Prevalence** is the share of the whole group that has the condition: 100
  of 1,000,000. It is the base rate.
- **Sensitivity** is the share of people *with* the condition whom the test
  flags: 99 of 100.
- **Specificity** is the share of people *without* the condition whom the test
  clears: 989,901 of 999,900.
- **Positive predictive value** is the share of positive results that are
  genuine: 99 of 10,098. (The negative predictive value is the same idea for
  negative results.)

Sensitivity and specificity describe the test. The predictive value describes
the test *and* the group it was used on, which is why it is the one that
changes with the base rate.

Nothing is wrong with the test. The rarity of the condition — the **base
rate** — dominates, and it is the piece the intuition leaves out. This is why
screening a whole population for a rare disease produces mostly false alarms,
and why "the test is 99% accurate" is not the reassurance it sounds like.

## Bayes' theorem

That calculation, written as a rule:

> P(A | B) = P(B | A) × P(A) ÷ P(B)

It converts between the two conditionals, and the term that does the work is
P(A) — the base rate, the thing you knew before the evidence arrived.

Check it against the Titanic, where we already have both sides:

```bio
let p_survived = float(lived) / everyone
let p_female = float(women) / everyone
let p_female_given_survived = float(women_who_lived) / lived
let p_survived_given_female = p_female_given_survived * p_survived / p_female

println("P(survived | female), via Bayes " + str(round(p_survived_given_female, 4)))
```

```text
P(survived | female), via Bayes 0.7319
```

0.7319 — the number we counted directly. Bayes' theorem is not a new fact about
the world; it is bookkeeping that lets you turn the conditional you can measure
into the one you want.

## Conditioning on something else

The same machinery answers a different question by changing what you condition
on:

```bio
let third = count(|r| r[0][1] == "3rd")
let third_survived = count(|r| r[0][1] == "3rd" and r[1][0] == "Yes")
println("P(survived | 3rd class) " + str(round(float(third_survived) / third, 4)))
```

```text
P(survived | 3rd class) 0.2521
```

25%, against 32% overall. Which variable you condition on is a choice, and
[chapter 14](ch14-counts-and-tables.md) shows what happens when you pick the
wrong one.

## Optional: under the hood — random variables and expectation

A **random variable** attaches a number to each outcome. Its **expected value**
is the long-run average: each value times its probability, summed.

Two things worth knowing.

**The expected value need not be attainable.** The expected number of heads in
three coin flips is 1.5. You will never see 1.5 heads. This is
[chapter 4's](ch04-centre.md) point about the mean, in probability form.

**Variances add for independent variables; standard deviations do not.** If you
sum n independent draws, the variance is n times one variance, so the standard
deviation is only √n times as large. That √n is the whole of
[chapter 10](ch10-sampling.md).

Finally, the **law of large numbers**: as a sample grows, its mean converges on
the expected value. It says averages settle down. It does *not* say a run of bad
luck will be balanced by a run of good luck — nothing remembers, and the early
results are diluted rather than corrected.

## What to remember

- Probabilities here are counts divided by counts.
- "And" needs P(B | A) unless the events are independent, and independence is a
  strong claim.
- **P(A | B) is not P(B | A).** 73% of women survived; 48% of survivors were
  women.
- Base rates dominate. A 99% accurate test for a 1-in-10,000 condition is right
  about 1% of the time it fires.
- Bayes' theorem converts between the two conditionals.
- Variances add; standard deviations grow like √n.

## What to report

For any conditional probability, write the denominator in words: “among people
who tested positive” or “among people who have the condition.” For a diagnostic
test, report the 2 × 2 counts, sensitivity, specificity, prevalence and both
predictive values. “99% accurate” hides the information a reader needs.

Next: [the distributions worth knowing](ch09-distributions.md).
