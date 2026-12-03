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

Kappa depends on prevalence and rater marginal frequencies. A low kappa can
occur with high raw agreement when one category is rare. Show the full table,
positive and negative agreement, and weighted kappa for genuinely ordered
categories when appropriate.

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
