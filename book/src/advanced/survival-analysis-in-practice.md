# Survival analysis in practice

<div class="plainly">

**Question solved.** How do we analyse time until an event when some people
leave observation before their event time is known?

</div>

## Two columns carry one outcome

Each person contributes:

- observed follow-up time
- event indicator: 1 if the event occurred, 0 if censored

A censored person is known to have remained event-free up to their final
observed time. Treating them as if the event never occurs wastes information;
dropping them can bias the result.

The usual independent-censoring assumption says that, conditional on represented
information, censored people would have had event prospects like those still
followed. Loss caused by worsening health can violate this assumption.

## Kaplan-Meier builds the curve one event time at a time

Immediately before event time `t_j`, let `n_j` people remain at risk and `d_j`
events occur. The estimated survival probability multiplies the conditional
survival steps:

\[
\hat S(t)=\prod_{t_j\le t}\left(1-\frac{d_j}{n_j}\right).
\]

Censoring reduces later risk sets but does not make the curve step down at the
censoring time.

```bio
let follow_up = [2, 3, 4, 5, 7, 8, 10, 12]
let event =     [1, 0, 1, 1, 0, 1,  0,  1]
let km = kaplan_meier(follow_up, event)

println("event times " + str(km.times))
println("survival    " + str(map(km.survival, |x| round(x, 3))))
println("at risk     " + str(km.at_risk))
```

```text
event times [2.0, 4.0, 5.0, 8.0, 12.0]
survival    [0.875, 0.729, 0.583, 0.389, 0.0]
at risk     [8, 6, 5, 3, 1]
```

<figure class="bl-figure">

{{#include ../../../figures/out/advanced-survival-risksets.svg}}

<figcaption><span class="bl-figure-number">Figure A.11.</span> The survival
curve falls only at event times. Censoring marks the last known event-free time
and removes that person from later risk sets. A curve with very few people at
risk in its tail is highly uncertain.</figcaption>
</figure>

Show censoring marks, confidence bands and numbers at risk below the curve.
Median survival is the first time the curve falls to 0.5 or below; it is
undefined if the curve never falls that far.

## Comparing curves

The log-rank test compares observed with expected event counts at every event
time, weighting all event times equally. It is most sensitive when one group's
hazard is a constant multiple of the other's (proportional hazards) and can miss
a difference when the curves cross.
It tests equality of curves; it does not estimate a clinically interpretable
size by itself.

Curves can cross because effects vary over time. In that case a single
log-rank result or hazard ratio can conceal the pattern. Consider survival
probabilities at prespecified horizons or the **restricted mean survival time**
(area under the survival curve up to a meaningful time).

## Cox regression

The Cox model represents

\[
h(t\mid x)=h_0(t)\exp(x\beta).
\]

`exp(beta)` is a hazard ratio: a relative instantaneous event rate among people
still event-free. It is not the ratio of median survival times, a risk ratio or
the percentage whose event is caused by the exposure.

Check proportional hazards using time-varying patterns or Schoenfeld-residual
methods. Also check nonlinear continuous predictors, influential people,
functional form and sparse events. If hazards are not proportional, report a
time-varying effect, stratified model, parametric alternative or horizon-based
effect suited to the question.

## Competing and repeated events

A competing event prevents the event of interest, such as death from another
cause before disease recurrence. Treating it as ordinary censoring estimates a
hypothetical world where the competing event disappears. For real-world event
probability, use cumulative incidence and a competing-risk method.

Some people can experience repeated hospitalisations or infections. Analyses
must distinguish the first event, total event burden and gap time between
events, while accounting for within-person dependence and terminal events.

## Common traps

- Comparing only the people with observed events introduces selection.
- Mean observed follow-up is not mean survival time.
- Five-year survival after screening can rise through lead-time bias without
  preventing deaths.
- A late separation based on five people at risk is fragile.
- Automated cut-point searching exaggerates group differences.
- More covariates than the event information supports creates unstable models.

## What to report

Define time zero, event, censoring, competing events and follow-up end. Report
participant flow, events, censoring reasons, numbers at risk, survival estimates
with intervals, effect measure, model checks, missingness and whether the time
origin and estimand match the clinical question.

Then practise on real data in
[Workshop 13, survival with real patient follow-up](../workshops/w13-real-survival.md).
Continue with [dependent data](dependent-survival-time.md) or the [survey and
survival workshop](../workshops/w10-survey-survival.md).
