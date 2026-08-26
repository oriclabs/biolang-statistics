# Repeated, clustered, survival and time-series data

<div class="plainly">

**Question solved.** What changes when neighbouring rows share a person,
cluster, event process or time history?

</div>

## Dependence reduces independent information

Ten measurements from one person do not contain the same information about
between-person variation as one measurement from ten people. Ordinary methods
often produce plausible coefficients but uncertainty that is too small when
dependence is ignored.

## Mixed-effects models and GEE

- A **mixed-effects model** represents cluster-specific variation through
  random effects and can estimate subject/cluster-specific relationships.
- **Generalised estimating equations (GEE)** target population-average effects
  with dependence represented in the uncertainty calculation.
- **Cluster-robust standard errors** can protect uncertainty with enough
  independent clusters, but do not automatically model cluster-specific change.

Random intercepts allow baseline levels to vary. Random slopes allow change to
vary. With very few clusters, asymptotic uncertainty can remain unreliable.

Repeated-measures ANOVA is useful for balanced, regular designs but has strong
covariance assumptions and handles missing visits awkwardly. Mixed models are
usually more flexible; neither makes informative dropout disappear.

## Survival data

Time-to-event data combines whether the event occurred with observed follow-up
time. **Censoring** means the exact event time is unknown beyond a limit; it is
not ordinary missingness.

- Kaplan-Meier estimates the survival curve.
- The log-rank test compares curves under a particular weighting of event times.
- Cox regression models hazard ratios without specifying a baseline hazard.
- Parametric survival models describe both baseline timing and covariate effects.

The hazard is the instantaneous event rate among those still event-free. A
hazard ratio is not a risk ratio and does not directly say how many more people
experience the event by a stated time.

Check proportional hazards: a single Cox hazard ratio is hard to interpret when
the relative hazard changes over time. Report survival probability or restricted
mean survival time at meaningful horizons where useful.

Competing risks, recurrent events and informative censoring require extensions;
treating competing events as ordinary independent censoring can misstate event
probabilities.

## Time series

A time series can contain:

- long-term trend
- repeating seasonality
- short-term autocorrelation
- changing variance
- interventions or change points
- irregular observation gaps

Plot the series first. Decomposition separates trend, seasonal and remainder
components as a descriptive step. Autocorrelation plots show whether residual
information persists across lags.

Random train/test splits leak future patterns into training. Forecast evaluation
must respect time order, commonly using rolling-origin validation.

Two trending series can correlate strongly without a meaningful short-term
relationship. Remove or model trend and seasonality for the question, then
inspect the relationship among appropriately defined changes or residuals.

**Stationarity** means the aspects of the process used by a model remain stable
over time. Differencing can remove some trend; seasonal differencing can remove
repeated cycles. ARIMA models combine autoregressive terms, differencing and
moving-average error structure. Select and check them on ordered training data,
then inspect residual autocorrelation and rolling-origin forecast errors.

An interrupted time-series analysis needs a defensible intervention time,
pre-intervention trend, seasonality and allowance for autocorrelation. A change
after the intervention is not causal if other events changed at the same time.

## Spatial, network and compositional dependence

Nearby locations, connected nodes and components constrained to sum to one also
violate ordinary independence. Spatial models, network-aware inference and
log-ratio methods solve different structures; adding latitude, node degree or a
raw percentage as an ordinary predictor is not always sufficient.

Spatial analysis distinguishes a point process, areal counts and a continuous
field. Maps can reveal clustering created by population density rather than
disease risk. State the neighbourhood or covariance structure, exposure
denominator, boundary decisions and whether spatial smoothing can conceal local
extremes.

Compositional measurements carry only relative information because components
sum to a fixed total. Increasing one component forces others' percentages down
even when their absolute quantities do not change. Log-ratio coordinates and
zero handling should follow the scientific comparison; analysing every raw
percentage independently creates redundant tests and misleading correlations.

## What to report

Name every dependence level, number of independent clusters, follow-up and
censoring definition, time ordering, covariance/random-effect structure,
validation scheme and sensitivity to alternative dependence assumptions.
