# Resampling in practice

<div class="plainly">

**Question solved.** When a formula is unavailable or doubtful, how can the
observed data or the study's randomisation be reused to expose uncertainty
without breaking the design?

</div>

## Three procedures that are often confused

| Procedure | What changes | Main question |
|---|---|---|
| Bootstrap | Sample independent units with replacement | How variable is this estimator? |
| Permutation/randomisation | Rearrange labels as allowed under a null design | How surprising is the observed statistic under that null? |
| Jackknife | Leave out one independent unit at a time | How sensitive and biased is the estimator? |

Monte Carlo simulation is broader: generate data from an explicit model to
study a procedure or future scenario. It is not automatically a bootstrap.

## Bootstrap: rebuild plausible samples

For an ordinary independent sample of `n` people, draw `n` people with
replacement, calculate the statistic, and repeat. The distribution of those
replicate statistics approximates sampling variation around the empirical
distribution.

```bio,norun
let values = [8, 9, 10, 10, 11, 12, 14, 18]
let interval = bootstrap_ci(values, 5000, 0.95)
println(interval)
```

The returned table contains the observed mean and a seeded percentile interval.
The exact printed table is intentionally left to the running interpreter: the
lesson is to inspect the estimate and endpoints, not memorize one simulation
stream.

### Interval choices

- **Percentile:** take quantiles of bootstrap estimates. Simple and intuitive,
  but can be poor with bias or strong skew.
- **Basic:** reflect bootstrap deviations around the observed estimate.
- **Studentised:** scale each replicate by its estimated standard error.
- **BCa:** adjusts for estimated bias and acceleration; often better but more
  demanding and still not universally reliable.

Simulation count controls Monte Carlo noise, not the amount of information in
the original data. Ten million resamples do not repair eight biased
observations.

## Jackknife: which unit is holding the result up?

Calculate the statistic after leaving out unit 1, then unit 2, and so on. Large
variation among leave-one-out results flags sensitivity. Jackknife values also
help estimate bias, standard error and the acceleration used by BCa intervals.

The jackknife works best for smooth statistics. It can behave poorly for
medians, extreme quantiles, model-selection rules and boundary estimates.

## Permutation: enact the null design

For independent randomised groups, shuffle treatment labels, recalculate the
chosen statistic and count results at least as extreme as observed. For paired
data, swap labels within pairs or flip change signs. For blocked experiments,
permute only inside permitted blocks.

Exchangeability is the key assumption: under the null and design, the allowed
rearrangements must be equally legitimate. Shuffling individual measurements
across patients, sites or time points destroys dependence and creates a null
experiment that was never conducted.

## Resample the independent unit

<figure class="bl-figure">

{{#include ../../../figures/out/advanced-resampling-units.svg}}

<figcaption><span class="bl-figure-number">Figure A.9.</span> The resampling
unit follows the design. Rows may be measurements, but people, animals, sites,
batches or time blocks may be the independent units. Preserve pairing,
clustering and order that the question requires.</figcaption>
</figure>

| Data structure | Bootstrap unit | Permutation rule |
|---|---|---|
| Independent people | Person | Shuffle group labels among people |
| Paired before/after | Pair | Swap conditions within pair |
| Cluster trial | Cluster | Shuffle treatment among clusters if randomised there |
| Repeated visits | Person/trajectory | Permute only under a valid within-person null |
| Time series | Time block or model residual structure | Do not freely scramble time |
| Genomic regions | Biological sample, sometimes genomic block | Preserve linkage/batch structure relevant to the null |

## A practical workflow

1. State the independent unit and null or uncertainty target.
2. Choose the statistic before inspecting resamples.
3. Write the allowed resampling operation in words.
4. Use a fixed seed for reproducible teaching and debugging.
5. Increase replicates until Monte Carlo variation is small enough for the
   decision.
6. Plot the replicate distribution and mark the observed result.
7. Compare with a formula-based answer when both are credible.
8. Report the method, unit, restrictions, replicate count and interval type.

## When resampling is not enough

The empirical sample cannot represent populations or events it did not contain.
Very small samples, rare categories, heavy censoring and selection bias remain
hard. Dependence must be represented explicitly. Bootstrap confidence intervals
also inherit the estimator's target and bias; they do not decide what should
have been estimated.

Continue with [likelihood and Bayesian reasoning](computational-statistics.md) and
[estimation, power and many questions](estimation-power-multiplicity.md).
