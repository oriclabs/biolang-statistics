# Workshop 15: agreement between laboratories

<div class="plainly">

**Problem.** Two laboratories rank specimens almost identically. Can their
concentration results be used interchangeably?

</div>

**Read first:** [chapter 5](../ch05-spread.md) for the standard deviation,
[chapter 15](../ch15-correlation-and-regression.md) for what correlation does
and does not measure, and [Workshop 1](w01-paired-clinical.md) for paired
differences.

**New words on this page:** bias, limits of agreement, repeatability,
reproducibility, variance components. Each is explained where it first
appears, and the [glossary](../appendix-glossary.md) collects the definitions.

## 1. Briefing

In a cooperative analytical-chemistry trial, seven specimens were sent to six
laboratories in three batches and each analysis was duplicated. We compare the
mean duplicate result from laboratories L1 and L2 for the same 21
specimen-batch combinations.

## 2. Units and design

The paired unit is a specimen-batch combination. The duplicate readings first
estimate one cell mean; they do not become 42 independent comparisons. This
workshop compares two laboratories only and does not estimate the full
between-laboratory reliability of all six.

## 3. Look first

<figure class="bl-figure">

{{#include ../../../figures/out/workshop-coop-agreement.svg}}

<figcaption>Figure W.15.1. The left panel asks whether the laboratories move
together. The right panel asks whether their paired differences are small and
stable enough for the intended use. Agreement needs the second question.</figcaption>
</figure>

## 4. Analyse

```bio
import "statdata" as data

let d = data.load("coop")
let laboratory = col(d, "laboratory")
let specimen = col(d, "specimen")
let batch = col(d, "batch")
let concentration = col(d, "concentration")
fn cell_mean(l, s, b) {
    mean(map(filter(range(0, len(concentration)), |i|
        laboratory[i] == l and specimen[i] == s and batch[i] == b),
        |i| concentration[i]))
}

let l1 = []
let l2 = []
for s in unique(specimen) {
    for b in unique(batch) {
        l1 = l1 + [cell_mean("L1", s, b)]
        l2 = l2 + [cell_mean("L2", s, b)]
    }
}

let difference = map(zip(l1, l2), |r| r[0] - r[1])
# Bias here means the average difference between the two laboratories.
let bias = mean(difference)
let difference_sd = stdev(difference)
println("paired specimen-batches " + str(len(difference)))
println("correlation " + str(round(cor(l1, l2), 3)))
println("bias L1-L2 " + str(round(bias, 4)))
println("95% limits " + str(round(bias - 1.96 * difference_sd, 4)) +
        " to " + str(round(bias + 1.96 * difference_sd, 4)))
```

```text
paired specimen-batches 21
correlation 0.996
bias L1-L2 -0.3736
95% limits -1.2868 to 0.5397
```

These are **limits of agreement**: the average difference plus and minus 1.96
standard deviations of the differences. About 95% of the time, the two
laboratories measuring the same specimen should differ by an amount inside this
range — here from 1.29 g/kg lower to 0.54 g/kg higher.
`stat.limits_of_agreement(l1, l2)` from the statistics package returns the same
bias and limits in one call, with an interval for each.

## 5. Decision

Correlation is 0.996 because high-concentration specimens are high in both
laboratories. Yet L1 reads lower on average, and individual differences span a
wide range. Interchangeability depends on a prespecified acceptable difference
in g/kg; the correlation cannot answer it. Had the laboratories agreed
beforehand that differences up to 0.5 g/kg do not matter, these limits fail
that test and the results are not interchangeable; with a tolerance of 1.5 g/kg
they would pass.

The difference spread also grows with concentration. A log-ratio analysis or a
model allowing proportional error may be more meaningful than constant limits
on the original scale. That choice must follow chemistry and intended use, not
which plot looks neater.

## 6. Challenge the conclusion

- Were laboratory and batch effects stable over time?
- Is bias constant or proportional to concentration?
- What difference would alter a regulatory or laboratory decision?
- Do we need repeatability (one laboratory getting the same answer twice),
  reproducibility (different laboratories getting the same answer), or both?
- A six-laboratory variance-components model, which splits the total variation
  into a share for each source such as laboratory, batch and repeat, uses more
  of the design than this illustrative L1-versus-L2 comparison.

## 7. Report

> Across 21 paired specimen-batch means, L1 and L2 correlated at 0.996 but the
> mean L1-minus-L2 difference was -0.374 g/kg, with approximate 95% limits from
> -1.287 to 0.540 g/kg. Whether this is acceptable requires a prespecified
> domain tolerance and investigation of concentration-dependent error.

**Source:** Analytical Methods Committee (1987), documented in the
[MASS reference manual](https://stat.ethz.ch/CRAN/web/packages/MASS/MASS.pdf).
Continue with [agreement and reliability](../advanced/agreement-and-reliability.md).

