# Workshop 10: surveys and survival studies

<div class="plainly">

**Design studio.** Survey weights and survival curves cannot be recovered from
a table that never recorded selection probabilities, follow-up time or event
status. This workshop identifies the required information before analysis.

</div>

## 1. Briefing

Two teams ask superficially similar questions:

- Survey team: “What proportion of city adults has symptom X?”
- Clinical team: “How long until relapse, allowing for patients still relapse-free at study end?”

Both fail if the dataset contains only an unlabelled outcome column.

## 2. Units and design

For the survey, record at minimum:

- target population and sampling frame
- stratum, cluster and sampled unit IDs
- inclusion probability or survey weight
- response status and adjustment variables
- the independently sampled primary unit

For survival, record at minimum:

- time origin
- event or censoring time
- event indicator and event definition
- entry time for delayed entry
- treatment/exposure and relevant adjustment variables
- repeated or competing event structure where applicable

## 3. Look first

For surveys, draw the path from target population to frame, selected sample,
responders and analysed rows. For survival, draw a timeline for several
participants: event marks and censoring marks are different observations.

## 4. Analyse the design before values

| Question | Wrong shortcut | Required approach |
|---|---|---|
| Population proportion | Treat responders as an SRS | Use design weights and account for strata/clusters |
| Difference between survey groups | Ignore shared clusters | Design-based SE or multilevel analysis |
| Probability event-free through time | Delete censored patients | Kaplan–Meier with censoring assumptions |
| Compare survival curves | Compare mean observed times | Log-rank or a model that retains censored information |
| Adjust time-to-event effect | Ordinary linear regression | Cox, parametric survival or another justified survival model |
| Competing outcomes | Censor every competing event blindly | State whether target is cause-specific or cumulative incidence |

Here is a deliberately small teaching timeline. It is not patient evidence; it
exists to show that censored people remain in the risk set until their last
known follow-up.

```bio
let time =  [2, 3, 4, 5, 7, 8, 10, 12]
let event = [1, 0, 1, 1, 0, 1,  0,  1]
let km = kaplan_meier(time, event)

println("event times " + str(km.times))
println("at risk     " + str(km.at_risk))
println("survival    " + str(map(km.survival, |x| round(x, 3))))
```

```text
event times [2.0, 4.0, 5.0, 8.0, 12.0]
at risk     [8, 6, 5, 3, 1]
survival    [0.875, 0.729, 0.583, 0.389, 0.0]
```

At time 4, six people remain at risk: one event has occurred and one person was
censored at time 3. The curve falls at events, not at censoring times. Display
censoring marks, confidence bands and the risk table so the increasingly
uncertain tail remains visible.

## 5. Decision

Stop before modelling if the required design columns are missing. A plain row
count is not an effective survey sample size, and a binary “ever relapsed” field
throws away follow-up duration and censoring information.

## 6. Challenge the conclusion

- Does nonresponse depend on the unobserved survey outcome?
- Are weights extreme, and what design effect do they create?
- Is survival censoring plausibly independent after measured covariates?
- Did exposure change during follow-up?
- Are proportional hazards plausible, and is a hazard ratio the clearest target?

## 7. Report

Write the design before the result:

> The survey used a stratified cluster sample with analysis weights reflecting
> selection and nonresponse; uncertainty accounted for both strata and primary
> sampling units.

> Follow-up began at treatment, ended at relapse or last contact, and retained
> censored participants in the risk sets. The estimand and censoring assumptions
> were specified before comparing groups.

Use the [sampling guide](../sampling-visual-guide.md) and
[survival analysis in practice](../advanced/survival-analysis-in-practice.md) before
accepting a software-generated percentage or curve.
