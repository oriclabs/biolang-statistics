# Study designs and causal questions

<div class="plainly">

**Question solved.** What conclusion can the way observations were collected
support—and which variables must be preserved in the analysis?

</div>

## Design comes before model

A sophisticated model cannot recreate randomisation, a missing control group or
an unmeasured confounder. Draw the route from eligible unit to treatment,
measurement and analysis before selecting a test.

<figure class="bl-figure">

{{#include ../../../figures/out/study-design-gallery.svg}}

<figcaption><span class="bl-figure-number">Figure A.1.</span> Design diagrams
show where independence lives. Completely randomised experiments assign units;
blocks randomise within known groups; repeated and crossover measurements stay
connected within a unit; cluster trials assign whole groups.</figcaption>
</figure>

## Begin with the unit

Name the unit that was independently sampled or randomised. Ten measurements
from each of six mice usually provide six independent biological units, not
sixty. Treating repeat measurements as new animals is **pseudoreplication**,
and it makes uncertainty look much smaller than it is.

Then give each variable a role:

- **Outcome:** what you want to explain or predict.
- **Exposure or treatment:** the comparison of scientific interest.
- **Potential confounder:** a cause of both exposure and outcome that can create
  a misleading association.

A causal diagram, with an arrow from each cause to its effect, is often more
useful than a long variable list. It forces you to state which causes you
believe connect the variables. The roles a variable can play in such a diagram
are described [further down this page](#confounder-mediator-collider-and-modifier).

## Experimental designs

| Design | Structure | Problem it solves | Analysis must preserve |
|---|---|---|---|
| Completely randomised | Independent units randomly receive conditions | Balances measured and unmeasured causes on average | Assignment, treatment and independent unit |
| Randomised block | Units grouped by a known source of variation, then randomised within blocks | Improves balance and precision | Block and treatment |
| Factorial | Every planned combination of two or more factors | Estimates main effects and interactions efficiently | All factors and their interaction |
| Paired/matched | Similar units matched, or one unit provides two conditions | Removes stable between-unit variation | Pair identifier |
| Repeated measures | Several measurements from the same unit | Studies change while retaining dependence | Unit and time/condition |
| Crossover | Each unit receives treatment sequences separated by periods | Lets each unit act as its own control | Sequence, period, carryover and unit |
| Cluster randomised | Schools, clinics or villages receive treatments | Makes group-delivered intervention possible | Assigned cluster and within-cluster correlation |

Blocking is a design action performed before or during allocation. Stratified
sampling is a selection action. Statistical adjustment is an analysis action.
They may use the same grouping variable but are not interchangeable.

## Observational designs

| Design | Starts from | Useful for | Central limitation |
|---|---|---|---|
| Cross-sectional | A population at one time | Prevalence and associations | Time order is often unclear |
| Cohort | Exposure/group, followed to outcome | Incidence, risk and time order | Confounding and loss to follow-up |
| Case-control | Outcome status, then past exposure | Rare outcomes and long latency | Selection and recall; odds rather than direct risk |
| Longitudinal panel | Repeated observations over time | Change and temporal patterns | Attrition and within-unit dependence |
| Ecological | Groups rather than individuals | Population-level patterns | Group association need not hold within people |
| Natural experiment | External event changes exposure | Causal evidence when assumptions are credible | Comparison and timing assumptions require defence |
| Diagnostic accuracy | People tested with both a new test and a reference standard | How well the test separates disease from no disease | Unrepresentative patients and an unsuitable reference standard; see [diagnostic tests and screening decisions](diagnostic-testing-and-screening.md) |

## Confounder, mediator, collider and modifier

<figure class="bl-figure">

{{#include ../../../figures/out/causal-roles.svg}}

<figcaption><span class="bl-figure-number">Figure A.2.</span> Four variables
can look like ordinary columns but play different causal roles. Adjusting for a
confounder can remove a backdoor comparison; adjusting for a mediator changes
the target; conditioning on a collider can create association; an effect
modifier means the effect differs by subgroup.</figcaption>
</figure>

- A **confounder** helps cause both exposure and outcome. Adjustment may be
  needed to compare like with like.
- A **mediator** lies on the pathway through which exposure affects outcome.
  Adjusting for it changes a total-effect question into a direct-effect question.
- A **collider** is caused by two variables. Selecting or adjusting for it can
  create an association that was absent.
- An **effect modifier** means the effect genuinely differs across its values;
  represent this with an interaction and report subgroup effects.

Variable selection cannot be decided from p-values alone. Write a causal diagram
from subject knowledge first, then state the effect being estimated.

## Factorial interactions

An interaction means the effect of A changes with B. It is not merely “both
main effects are significant,” and it is not identified by comparing one
significant subgroup with one non-significant subgroup.

Plot the estimated outcome for every A-by-B combination with intervals. Lines
that are nonparallel suggest interaction; crossing lines make the dependence
especially visible. Interpret conditional effects before main effects when the
interaction is important.

## Threats to causal interpretation

- confounding
- selection into the study
- noncompliance
- treatment contamination
- informative missingness
- measurement affected by treatment awareness
- regression to the mean
- secular trends
- spillover between units
- model extrapolation beyond overlap

Blinding, allocation concealment and a prespecified control condition solve
different problems. “Randomised” is not a complete design description.

## Causal methods do not replace causal assumptions

Propensity scores estimate treatment probability from observed covariates and
can support matching, stratification or weighting. They balance measured
covariates when implemented well; they cannot balance an unmeasured cause.
Check overlap, extreme weights and balance after adjustment rather than judging
the propensity model by predictive accuracy.

Difference-in-differences compares changes between groups and depends on a
credible parallel-trends counterfactual. Plot several pre-intervention periods
and consider other time-varying changes. Regression discontinuity compares
units near an assignment threshold and requires continuity, no precise
manipulation and a clearly local interpretation.

Emulating a target trial makes an observational question explicit: eligibility,
treatment strategies, assignment, time zero, follow-up, outcome, causal
contrast and analysis. It helps reveal immortal-time and selection errors; it
does not create randomisation.

## Trial phases, outcomes and adaptive decisions

Early-phase studies emphasise safety, dose and feasibility; later phases
estimate benefit and harm against a relevant comparison; post-marketing work
examines rarer or longer-term outcomes. Phase labels alone do not determine a
valid design.

A surrogate endpoint is useful only when intervention effects on it reliably
predict effects on outcomes that matter. A strong individual-level correlation
with the clinical outcome is insufficient validation.

Sequential monitoring and adaptive designs permit prespecified looks or design
changes while controlling the operating characteristics. Repeatedly checking an
ordinary p-value and stopping when it becomes small inflates false positives.
Report the adaptation rule, information times, stopping boundaries and changes
made before outcomes were unblinded.

## What to report

Report eligibility, recruitment, sampling, assignment, unit, clustering,
follow-up, exclusions, missingness and the causal contrast. A methods section
should let the reader redraw the design without guessing.

Continue with [planning sample size](sample-size-planning.md), which starts
from the smallest effect that would matter, and
[repeated and complex experimental designs](repeated-and-complex-designs.md).
