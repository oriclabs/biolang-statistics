# Agreement, reliability and measurement quality

<div class="plainly">

**Question solved.** Do two instruments, raters or repeated measurements give
values close enough to be used interchangeably or trusted over time?

</div>

## Correlation is not agreement

If instrument B always reports exactly twice instrument A, their correlation
can be 1 while they disagree for every nonzero measurement. Correlation asks
whether values move together. Agreement asks whether their differences are
acceptably small.

<figure class="bl-figure">

{{#include ../../../figures/out/advanced-agreement.svg}}

<figcaption><span class="bl-figure-number">Figure A.10.</span> High
correlation can hide constant or proportional bias. A difference-against-mean
view exposes offset, changing bias and increasing spread that a correlation
coefficient cannot.</figcaption>
</figure>

## Bland-Altman reasoning

For each subject measured by methods A and B, calculate:

\[
mean_i=(A_i+B_i)/2, \qquad difference_i=B_i-A_i.
\]

Plot difference against mean. The average difference estimates systematic
bias. If differences are roughly stable and approximately normal, descriptive
95% limits of agreement are

\[
\bar d \mathbin{\pm} 1.96s_d.
\]

These limits describe where individual method differences tend to fall; they
are not a confidence interval for the mean bias. Ask whether the limits are
acceptable in the measurement's real unit.

```bio
let method_a = [10.0, 12.0, 15.0, 18.0, 21.0, 24.0]
let method_b = [10.8, 12.6, 16.1, 18.7, 22.0, 25.4]
let differences = map(zip(method_a, method_b), |p| p[1] - p[0])
let bias = mean(differences)
let diff_sd = stdev(differences)

println("mean bias " + str(round(bias, 3)))
println("lower limit " + str(round(bias - 1.96 * diff_sd, 3)))
println("upper limit " + str(round(bias + 1.96 * diff_sd, 3)))
```

```text
mean bias 0.933
lower limit 0.356
upper limit 1.51
```

Look for proportional bias (differences rise with magnitude), funneling
(variability grows with magnitude), subgroups and repeated measurements. A log
scale may turn multiplicative disagreement into interpretable ratios. Standard
Bland-Altman limits need extensions when each subject has multiple replicates.

## Reliability is variation between and within units

Reliability asks how consistently units can be distinguished despite
measurement noise. The intraclass correlation coefficient (ICC) is roughly the
share of total variation attributable to real between-unit differences, but
there are several ICCs because designs differ:

- one-way versus two-way rater structure
- random versus fixed raters
- consistency versus absolute agreement
- single measurement versus average of several measurements

Name the ICC definition. A high ICC in a varied population can coexist with
unacceptably large measurement error. Report within-unit error or limits in the
original unit as well.

## Categorical agreement

Percent agreement includes agreement expected by chance. Cohen's kappa adjusts
for chance under a particular marginal model:

\[
\kappa=\frac{p_o-p_e}{1-p_e}.
\]

Here `p_o` is the observed proportion of agreement and `p_e` the proportion
expected if the two raters judged independently, each at their own overall
rate. Kappa is 1 for perfect agreement and 0 for agreement no better than
chance.

Two raters each read the same 100 slides as positive or negative. They agree
that 2 are positive and that 90 are negative. Rater A alone calls 4 positive,
and rater B alone calls another 4 positive.

```bio
let both_positive = 2
let only_a = 4
let only_b = 4
let both_negative = 90
let slides = 1.0 * (both_positive + only_a + only_b + both_negative)
let observed = (both_positive + both_negative) / slides
let a_positive = (both_positive + only_a) / slides
let b_positive = (both_positive + only_b) / slides
let by_chance = a_positive * b_positive + (1.0 - a_positive) * (1.0 - b_positive)
let kappa = (observed - by_chance) / (1.0 - by_chance)
println("observed agreement " + str(round(observed, 3)))
println("agreement expected by chance " + str(round(by_chance, 3)))
println("kappa " + str(round(kappa, 3)))
```

```text
observed agreement 0.92
agreement expected by chance 0.887
kappa 0.291
```

**What to notice.** The raters agree on 92 slides in 100, yet kappa is only
0.29. Each rater calls 6% of slides positive, so two raters who never looked at
the slides and simply said "negative" 94% of the time would agree on
0.06 × 0.06 + 0.94 × 0.94 = 0.887 of them. Almost all the observed agreement is
of that cheap kind. Look at the positives: of the 10 slides that either rater
called positive, they agree on 2.

Kappa therefore depends on how common each category is, and on each rater's
overall rates. The same raters, equally careful, would get a different kappa in
a population where positives are common. Show the full table, report agreement
on positives and on negatives separately, and use weighted kappa for genuinely
ordered categories when appropriate.

## Internal consistency is not validity

Cronbach's alpha describes one form of consistency among items under strong
assumptions. A high alpha can be caused by many redundant items and does not
prove a single dimension, validity or stability over time. Examine item
content, dimensional structure and test-retest behaviour rather than treating
0.7 as a universal pass mark.

## Calibration, repeatability and reproducibility

- **Calibration:** measurements correspond to known reference values.
- **Repeatability:** same method, operator and conditions give similar results.
- **Reproducibility:** results remain similar across laboratories, operators,
  devices or times.
- **Validity:** the procedure measures the intended construct.

A device can be repeatable but consistently wrong. A valid construct measure
can still have poor repeatability. State which property the study actually
tested.

## Design before analysis

Measure the range where the method will be used, randomise measurement order,
blind raters where possible, retain replicate structure, include calibration
standards and prespecify acceptable disagreement. Do not select only stable
subjects: restriction of range distorts reliability.

Report the units, subjects and raters, replicate count, measurement range,
missing results, mean bias, limits of agreement with uncertainty, ICC/kappa
definition and the practical acceptance boundary.

Then practise on real data in
[Workshop 15, agreement between laboratories](../workshops/w15-real-agreement.md).
Continue with [the measurement workshop](../workshops/w06-measurement.md) and
[missingness and measurement quality](missingness-and-measurement.md).
