# Study design and biostatistics

<div class="plainly">

**In one sentence.** The design determines what can be learned; the analysis
can quantify uncertainty but cannot create randomisation, a representative
sample or a missing comparison group after the fact.

</div>

## Begin with the unit

Name the unit that was independently sampled or randomised. Ten measurements
from each of six mice usually provide six independent biological units, not
sixty. Treating technical repeats as new animals is pseudoreplication and makes
uncertainty look much smaller than it is.

Then distinguish three roles:

- **Outcome:** what you want to explain or predict.
- **Exposure or treatment:** the comparison of scientific interest.
- **Potential confounder:** a cause of both exposure and outcome that can create
  a misleading association.

A directed causal diagram is often more useful than a long variable list. It
forces you to state which causes you believe connect the variables. Adjustment
should follow that scientific story; adjusting for a consequence of treatment
can introduce bias rather than remove it.

## Designs and the conclusions they support

| Design | Strength | Main threat |
|---|---|---|
| Randomised experiment | Treatment groups comparable on average | Non-adherence, loss to follow-up |
| Cohort study | Exposure precedes outcome | Confounding, selection and attrition |
| Case-control study | Efficient for rare outcomes | Selecting appropriate controls, recall bias |
| Cross-sectional survey | Estimates a snapshot | Timing and direction are unclear |
| Diagnostic study | Measures discrimination and calibration | Spectrum bias and an unsuitable reference standard |

Report who could enter, how they were selected, what was measured, when it was
measured, and what was missing. Those details are part of the statistical
result.

## Common biostatistical extensions

Repeated measurements need methods that represent within-person dependence,
such as mixed models or generalised estimating equations. Time-to-event data
needs survival methods because a participant who has not yet had the event is
not the same as a participant with an infinite event time. Diagnostic studies
need a full 2 × 2 table and predictive values at relevant prevalences, not one
global claim of “accuracy”.

## Before calculating sample size

Specify the smallest effect that would matter, the expected variability or
event rate, the desired uncertainty or power, the significance level, and the
planned analysis. A sample-size calculation built on an implausibly large
effect is merely a small-study justification.

Continue with [computational statistics](computational-statistics.md) for
simulation and resampling, or revisit [probability](../ch08-probability.md) for
diagnostic-test base rates.

For visual diagrams of randomisation, blocking, factorial, crossover and
cluster designs—and the difference between confounders, mediators and
colliders—continue to [study designs and causal questions](designs-and-causality.md).
