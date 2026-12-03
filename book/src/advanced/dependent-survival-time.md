# Time series, spatial and other dependence

<div class="plainly">

**Question solved.** What changes when neighbouring rows share a time history,
a location, a network or a fixed total?

</div>

## Dependence reduces independent information

Ten measurements from one person do not contain the same information about
between-person variation as one measurement from ten people. Ordinary methods
often produce plausible coefficients but uncertainty that is too small when
dependence is ignored.

## Repeated, clustered and survival data live on other pages

Two kinds of dependence have their own pages, so they are only named here.

- **Repeated and clustered measurements** — several visits per person, or
  patients within clinics. Mixed-effects models and generalised estimating
  equations are explained in
  [repeated and complex experimental designs](repeated-and-complex-designs.md).
- **Time until an event** — follow-up that ends before the event for some
  people (censoring). Kaplan-Meier curves, the log-rank test and Cox regression
  are explained in [survival analysis in practice](survival-analysis-in-practice.md).

The rest of this page covers dependence that comes from time order, from
location, from network links and from parts that must sum to a whole.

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

Name every dependence level, the number of independent units, the time
ordering, how trend and seasonality were handled, the spatial or network
structure assumed, the validation scheme and how the answer changes under other
reasonable dependence assumptions.
