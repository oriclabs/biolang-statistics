# Planning sample size before collecting data

<div class="plainly">

**Question solved.** How much information is needed to estimate an effect with
useful precision or to detect a prespecified meaningful difference?

</div>

## Sample size begins with the decision

Do not begin by asking for 80% power. Begin by writing the result that would
change practice:

> A difference smaller than 5 units would not change the decision. The study
> should estimate the group difference closely enough to distinguish 5 units
> from no important change.

That statement supplies the **minimum important effect**. It prevents an
optimistic pilot estimate from becoming the target merely because it permits a
small study.

<figure class="bl-figure">

{{#include ../../../figures/out/advanced-study-planning.svg}}

<figcaption><span class="bl-figure-number">Figure A.6.</span> Sample size is
not chosen by power alone. Smaller important effects, noisier measurements,
higher desired power, clustering, imbalance and dropout all require more
participants or independent units.</figcaption>
</figure>

## Two valid planning questions

### Precision planning

Ask how narrow the confidence interval must be. This is often the clearest
choice for descriptive studies, prevalence surveys and estimation-focused
research.

### Power planning

Ask for the probability that a declared analysis will cross its decision
threshold if a particular effect is real. Power depends on the effect, spread
or event rate, sample size, alpha, allocation and design.

For a simple two-group numeric comparison, BioLang can illustrate the
relationship using the standardised effect `difference / SD`:

```bio
let small = power_t_test(0.3, 0.05, 0.80)
let medium = power_t_test(0.5, 0.05, 0.80)
let high_power = power_t_test(0.5, 0.05, 0.90)

println("d=0.3, 80% power: " + str(small.n) + " per group")
println("d=0.5, 80% power: " + str(medium.n) + " per group")
println("d=0.5, 90% power: " + str(high_power.n) + " per group")
```

```text
d=0.3, 80% power: 176 per group
d=0.5, 80% power: 64 per group
d=0.5, 90% power: 86 per group
```

This calculation is only a starting model: equal groups, independent values,
a two-sided two-sample comparison and a stable SD. It is not a general trial
calculator.

## Different questions need different information

There is no single “sample-size formula.” Match the calculation to the outcome,
estimand and independent unit.

| Planning target | Main inputs | Result counts |
|---|---|---|
| One prevalence/proportion with target margin | anticipated proportion, confidence level, half-width | independently sampled people/units |
| Two independent proportions | both expected risks, important risk difference, alpha, power, allocation | people per group |
| Paired numeric change | important mean change, SD of within-pair differences, alpha, power | complete pairs |
| Time-to-event treatment effect | target hazard ratio, alpha, power, allocation | required events first; enrolment then depends on event/censoring rates |
| Cluster trial | individual requirement, cluster size, ICC, imbalance | clusters and people, not people alone |
| No simple formula | full data-generating and analysis model | simulation-based performance for each design |

These transparent approximations show why the answers have different units.
They use two-sided alpha 0.05, 80% power where relevant, and simple balanced
designs.

```bio
let z_alpha = qnorm(0.975)
let z_power = qnorm(0.80)

# Estimate prevalence 0.20 to within +/-0.03.
let prevalence_n = ceil(z_alpha*z_alpha*0.20*0.80/(0.03*0.03))

# Detect paired mean change 5 when SD of within-pair differences is 8.
let paired_n = ceil(pow((z_alpha+z_power)*8.0/5.0, 2))

# Compare risks 0.25 and 0.15 with equal groups.
let p1 = 0.25
let p2 = 0.15
let pooled_p = (p1+p2)/2.0
let proportions_n = ceil(pow(
    z_alpha*sqrt(2*pooled_p*(1-pooled_p)) +
    z_power*sqrt(p1*(1-p1)+p2*(1-p2)), 2) / pow(p1-p2, 2))

# Equal-allocation event target for hazard ratio 0.75.
let survival_events = ceil(4*pow(z_alpha+z_power, 2)/pow(log(0.75), 2))

println("prevalence precision n " + str(prevalence_n))
println("paired comparison n " + str(paired_n))
println("two proportions n/group " + str(proportions_n))
println("survival events " + str(survival_events))
```

```text
prevalence precision n 683
paired comparison n 21
two proportions n/group 250
survival events 380
```

These are planning approximations, not promises. The prevalence calculation
needs finite-population/design adjustments for complex sampling. Paired work
needs the SD of the *differences*, not two separate SDs. The survival result is
an **event count**; converting 380 events into enrolled patients requires
accrual, follow-up, competing-event and censoring assumptions.

## Adjust for the design, not just attrition

| Design feature | Why information changes |
|---|---|
| Pairing | Within-pair correlation can reduce noise in change scores |
| Repeated measurements | More visits help, but do not become new independent people |
| Clustering | Similarity inside sites, schools, families or batches reduces effective sample size |
| Unequal allocation | Fewer observations in one group usually reduces efficiency |
| Rare events | Information follows the event count, not only total enrollment |
| Imperfect measurement | Extra noise weakens the signal |
| Multiple primary claims | A stricter decision rule may be required |
| Dropout | Fewer usable observations and possible bias, not merely a percentage surcharge |

For a simple equal-size cluster design, a rough inflation factor is

\[
DE = 1 + (m-1)\rho,
\]

where `m` is average cluster size and `rho` is the intraclass correlation. If
`m = 20` and `rho = 0.05`, the design effect is 1.95: nearly twice the
independent-sample requirement. Unequal cluster sizes can make matters worse.

```bio
let independent_per_group = 64
let average_cluster_size = 20
let icc = 0.05
let design_effect = 1 + (average_cluster_size-1)*icc
let clustered_per_group = ceil(independent_per_group*design_effect)
let allowing_loss = ceil(clustered_per_group/0.90)
println("cluster adjusted 64 -> " + str(clustered_per_group) +
        ", then 10% loss -> " + str(allowing_loss))
```

```text
cluster adjusted 64 -> 125, then 10% loss -> 139
```

This still does not prove that the number of clusters is adequate. Ten clusters
with many people are not interchangeable with many clusters containing fewer
people; degrees of freedom and cluster-level balance can dominate.

## When simulation is the right calculator

Use simulation when the planned analysis includes irregular visits, nonlinear
effects, informative missingness, unequal clusters, adaptive rules or a target
such as calibration. For each candidate design:

1. generate data from a stated plausible mechanism;
2. apply the complete planned analysis, including missingness and exclusions;
3. record interval width, coverage, convergence and decision rate;
4. repeat many times with a fixed master seed;
5. vary every uncertain assumption, not only the effect size.

Simulation is not permission to tune assumptions until the design becomes
affordable. Publish the generator, seed, parameter grid, failed-fit count and
summary rule. A simulation that omits the study's hardest feature produces a
precise answer to an easier imaginary study.

## Use a sensitivity table

The inputs are uncertain, so one calculation is false precision. Plan across
plausible scenarios:

| Scenario | Important difference | SD | Standardised effect | Dropout |
|---|---:|---:|---:|---:|
| Optimistic | 5 | 8 | 0.625 | 5% |
| Central | 5 | 10 | 0.500 | 10% |
| Conservative | 5 | 13 | 0.385 | 15% |

If the study is feasible only under the optimistic row, redesign the study,
improve measurement, narrow the population or acknowledge that the question
cannot be answered precisely.

## Common mistakes

- Power is not the probability that this study's hypothesis is true.
- An observed non-significant result does not acquire meaning from post-hoc
  power calculated using the observed effect.
- A pilot is often better for workflow and spread than for estimating the true
  effect, which is very unstable in a small sample.
- Technical replicates improve measurement but do not replace biological units.
- Increasing sample size reduces random error; it does not remove selection,
  confounding or systematic measurement bias.

## Planning record

Before data collection, record the primary estimand, analysis method, important
effect, spread/event assumption and source, alpha, power or target interval
width, allocation, clustering, expected loss, stopping rule and sensitivity
range. This record belongs in the protocol and later methods section.

Why a small study that reaches significance tends to overstate its effect is
explained in [estimation, power and many questions](estimation-power-multiplicity.md).

Continue with [effect size](effect-sizes-and-clinical-meaning.md) and
[repeated and complex designs](repeated-and-complex-designs.md).
