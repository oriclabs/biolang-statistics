# Workshop 10: surveys and survival studies

<div class="plainly">

**Design studio.** Survey weights and survival curves cannot be recovered from
a table that never recorded selection probabilities, follow-up time or event
status. This workshop identifies the required information before analysis.

</div>

**Read first:** [chapter 10](../ch10-sampling.md) and the
[sampling guide](../sampling-visual-guide.md) for Part A;
[chapter 11](../ch11-confidence-intervals.md) for Part B.

**New words on this page:** sampling frame, simple random sample, stratum,
cluster, survey weight, design effect, censored, risk set, delayed entry,
competing event, hazard, hazard ratio, proportional hazards, estimand. Each is
explained where it first appears, and the [glossary](../appendix-glossary.md)
collects the definitions.

This page holds two design studios with one lesson in common: some information
has to be recorded while the data are collected, because no analysis can
recreate it afterwards. Part A is about a survey and Part B is about a survival
study. Neither depends on the other, so work through one at a time.

## Part A: a survey

A survey measures some people in order to describe many. Whether that works
depends on how the some were chosen, and the dataset must say how.

### A1. Briefing

The survey team asks: “What proportion of city adults has symptom X?” The
question cannot be answered if the dataset contains only an unlabelled outcome
column.

### A2. Units and design

Record at minimum:

- the target population and the **sampling frame**, the list or process people
  were actually drawn from;
- the **stratum** (a subgroup sampled separately, such as a district), the
  **cluster** (a natural group sampled together, such as a household) and an ID
  for each sampled unit;
- the inclusion probability (each person’s chance of being selected) or the
  **survey weight**, the number of people in the population that one respondent
  stands for;
- response status and the variables used to adjust for people who did not
  respond;
- the primary sampling unit: whatever was drawn independently at the first
  step, which may be a household or a street, not a person.

### A3. Look first

Draw the path from target population to frame, selected sample, responders and
analysed rows. Every arrow is a place where people can be lost unevenly.

### A4. Analyse the design before values

| Question | Wrong shortcut | Required approach |
|---|---|---|
| Population proportion | Treat responders as a simple random sample | Use design weights and account for strata and clusters |
| Difference between survey groups | Ignore shared clusters | A standard error computed from the design, or a model with a term for each cluster |

A **simple random sample** is one in which every possible set of people of the
chosen size was equally likely to be drawn. Most real surveys are not, and
their responders even less so.

### A5. Decision

Stop before modelling if the required design columns are missing. A plain row
count is not an effective survey sample size.

### A6. Challenge the conclusion

- Does nonresponse depend on the unobserved survey outcome?
- Are weights extreme, and what design effect do they create? The **design
  effect** is the variance of an estimate under the real design divided by the
  variance a simple random sample of the same size would give. A design effect
  of 2 means the survey carries the information of half its row count.

### A7. Report

Write the design before the result:

> The survey used a stratified cluster sample with analysis weights reflecting
> selection and nonresponse; uncertainty accounted for both strata and primary
> sampling units.

Use the [sampling guide](../sampling-visual-guide.md) before accepting a
software-generated percentage.

## Part B: a survival study

A survival study measures how long it takes for something to happen. Its
special difficulty is that for some people the study ends first.

### B1. Briefing

The clinical team asks: “How long until relapse, allowing for patients still
relapse-free at study end?” A patient who has not relapsed when follow-up ends
is **censored**: follow-up ended before the event, so we know the person was
event-free up to that day and nothing after. A dataset with only an unlabelled
outcome column cannot say who was censored or when.

### B2. Units and design

Record at minimum:

- the time origin, the moment each person’s clock starts, such as the day of
  treatment;
- the event or censoring time;
- the event indicator (1 if the event was seen, 0 if the person was censored)
  and the event definition;
- the entry time where there is **delayed entry**: a person who joins the study
  some time after their own time origin, and so could not have been recorded as
  having the event before joining;
- treatment or exposure, and relevant adjustment variables;
- repeated events, and any **competing event**: an event that prevents the
  event of interest from ever happening, such as death from another cause
  before relapse.

### B3. Look first

Draw a timeline for several participants. Event marks and censoring marks are
different observations and need different symbols.

### B4. Analyse the design before values

| Question | Wrong shortcut | Required approach |
|---|---|---|
| Probability event-free through time | Delete censored patients | Kaplan–Meier with censoring assumptions |
| Compare survival curves | Compare mean observed times | Log-rank or a model that retains censored information |
| Adjust time-to-event effect | Ordinary linear regression | Cox, parametric survival or another justified survival model |
| Competing outcomes | Censor every competing event blindly | State whether the target is the event rate among people still at risk, or the share who have had the event by a given time |

Kaplan–Meier is a step-by-step estimate of the share of people still
event-free at each time. The log-rank test compares two such curves as wholes.
A Cox model is a regression for time-to-event outcomes.
[Workshop 13](w13-real-survival.md) runs all three on real patients.

Here is a deliberately small teaching timeline. It is not patient evidence; it
exists to show that censored people remain in the **risk set**, the group still
event-free and still being followed, until their last known follow-up.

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

### B5. Decision

Stop before modelling if the required design columns are missing. A binary
“ever relapsed” field throws away follow-up duration and censoring information.

### B6. Challenge the conclusion

- Is censoring plausibly independent of the outcome after measured covariates?
  That is, are the people whose follow-up ended early no more and no less
  likely to relapse than similar people who stayed?
- Did exposure change during follow-up?
- Are proportional hazards plausible, and is a hazard ratio the clearest
  target? The **hazard** is the rate at which events occur among people still
  event-free at that moment. A **hazard ratio** is one group’s hazard divided
  by another’s. **Proportional hazards** is the assumption that this ratio
  stays the same for the whole of follow-up.

### B7. Report

Write the design before the result:

> Follow-up began at treatment, ended at relapse or last contact, and retained
> censored participants in the risk sets. The estimand (the exact quantity the
> study set out to estimate) and censoring assumptions were specified before
> comparing groups.

Use [survival analysis in practice](../advanced/survival-analysis-in-practice.md)
before accepting a software-generated curve.
