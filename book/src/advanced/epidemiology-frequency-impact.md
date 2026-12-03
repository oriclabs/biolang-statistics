# Epidemiological frequency and impact

<div class="plainly">

**Question solved.** How often does disease occur, how strongly is it associated
with an exposure, and how much population burden might be prevented?

</div>

## Prevalence is a snapshot; incidence describes new events

**Prevalence** is the proportion of a population with a condition at a stated
time or during a stated period. It reflects both new occurrence and how long
people remain in the condition.

**Cumulative incidence** (risk) is the proportion of an initially event-free
population that develops the event during a defined period. It needs a clear
starting population and follow-up horizon.

**Incidence rate** divides new events by person-time at risk. Ten people
followed for one year and one person followed for ten years both contribute ten
person-years, but substituting one pattern for the other assumes the rate is
meaningful across that time and risk history.

Five people are followed for different lengths of time, and two of them have
the event:

```bio
let years_at_risk = [5.0, 3.0, 2.0, 4.0, 1.0]
let had_event =     [0,   0,   1,   0,   1]
let rate = sum(had_event) / sum(years_at_risk)
println(str(sum(had_event)) + " events in " + str(sum(years_at_risk)) + " person-years")
println("incidence rate " + str(round(100 * rate, 1)) + " per 100 person-years")
```

```text
2 events in 15.0 person-years
incidence rate 13.3 per 100 person-years
```

**What to notice.** The denominator is time, not people. A person stops
contributing time when the event happens or when follow-up ends. Saying "2 of 5
people, 40%" would not be a risk over any stated period, because the five were
watched for between one and five years.

<figure class="bl-figure">

{{#include ../../../figures/out/advanced-epidemiology-frequency.svg}}

<figcaption><span class="bl-figure-number">Figure A.14.</span> Prevalence is a
cross-sectional count, risk follows an initially event-free group for a fixed
period, and an incidence rate accumulates each person's observed time at risk.
They use different denominators and answer different questions.</figcaption>
</figure>

## Risk, rate and odds are not interchangeable

| Measure | Numerator | Denominator | Typical interpretation |
|---|---|---|---|
| Risk | People with a new event | Initially at-risk people | Probability over a stated period |
| Rate | New events | Person-time at risk | Event pace |
| Odds | People/events with outcome relative to without | Non-events | Comparison scale used in logistic and case-control analysis |

An odds ratio approximates a risk ratio only when the event is rare under
relevant conditions. A rate ratio compares event rates, not cumulative risks.

## Association versus impact

For exposed (`E`) and unexposed (`U`) groups:

- risk difference = `risk_E - risk_U`
- risk ratio = `risk_E / risk_U`
- attributable fraction among exposed = `(risk_E - risk_U) / risk_E`

The risk difference estimates excess cases per person under causal assumptions.
The attributable fraction describes the share of exposed-group risk associated
with exposure under those assumptions.

**Population-attributable risk** also depends on how common exposure is. A
large relative risk for a rare exposure can create less total burden than a
small relative risk for a common exposure.

The share of all cases that would not have happened without the exposure, the
population-attributable fraction, is p(RR − 1) ÷ [1 + p(RR − 1)], where p is the
proportion of people exposed and RR the relative risk. With RR = 10 and 1%
exposed it is 0.09 ÷ 1.09 = 8%. With RR = 1.5 and 40% exposed it is
0.20 ÷ 1.20 = 17%. The weaker but commoner exposure accounts for twice as many
cases.

Population impact requires causal,
transport and intervention assumptions; it is not read mechanically from an
observational table.

## Study designs change available measures

- Cohort studies can estimate risks or rates directly when sampling and
  follow-up permit.
- Case-control studies sample by outcome, so the observed case fraction is not
  population risk. Odds ratios can estimate exposure association under the
  sampling design.
- Cross-sectional studies estimate prevalence and associations at a snapshot;
  timing is often ambiguous.
- Randomised trials estimate assigned-treatment effects for their trial
  population and follow-up, subject to adherence and missingness.

## Standardisation makes populations comparable

Crude rates can differ because populations have different age, sex or other
risk composition. **Direct standardisation** applies group-specific rates to a
common standard population. **Indirect standardisation** applies standard
rates to the study population and compares observed with expected events.

The standard population is part of the estimand. A standardised rate is a
comparison tool, not necessarily the actual rate in either population.

For stratified binary data, the Mantel-Haenszel method estimates an adjusted
common association under its assumptions. Inspect stratum-specific effects
first: a common summary is misleading when effects differ materially across
strata.

## Biases to anticipate

- selection and non-response
- loss to follow-up
- exposure and outcome misclassification
- immortal time and incorrect time zero
- confounding and inappropriate adjustment
- changing diagnostic criteria or surveillance intensity
- migration and competing events

No confidence interval measures these biases automatically. Use design,
validation data and sensitivity analysis.

## A complete frequency statement

Report the event definition, population, place, calendar period, time zero,
at-risk rule, person-time construction, recurrent-event handling, crude and
standardised measures, effect scale, uncertainty, missing follow-up and the
causal assumptions behind any preventable-burden claim.

Continue with [effect sizes and clinical meaning](effect-sizes-and-clinical-meaning.md),
[diagnostic testing](diagnostic-testing-and-screening.md) and [study designs and causal questions](designs-and-causality.md).

