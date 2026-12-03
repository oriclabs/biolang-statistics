# Workshop 13: survival with real patient follow-up

<div class="plainly">

**Problem.** Some patients were still alive when follow-up ended. How can we
describe time to death without treating their last visit as a death or deleting
them?

</div>

**Read first:** [chapter 11](../ch11-confidence-intervals.md) for intervals,
[chapter 12](../ch12-tests-and-p-values.md) for p-values and
[chapter 13](../ch13-comparing-groups.md) for comparing groups. The survival
methods themselves are new here; [survival analysis in
practice](../advanced/survival-analysis-in-practice.md) covers them in full.

**New words on this page:** censored, risk set, Kaplan-Meier curve, log-rank
test, hazard, hazard ratio, proportional hazards, Cox model, estimand. Each is
explained where it first appears, and the [glossary](../appendix-glossary.md)
collects the definitions.

## 1. Briefing

The NCCTG dataset records 228 patients with advanced lung cancer. Follow-up
time is in days; `event = 1` means death was observed and `event = 0` means the
patient was alive at the last recorded contact. Such a patient is **censored**:
follow-up ended before the event, so we know the person was alive up to that
day and nothing after. We will describe survival, compare women and men, and
fit a deliberately small age-and-sex Cox model, a regression for time-to-event
data. Each column is described on the
[`lung` dataset page](../data/lung.md).

This is a teaching reanalysis of historical observational data, not current
clinical guidance.

## 2. Units and design

The unit is one patient. Time begins at study entry. Sex and age were not
randomly assigned, so their coefficients are associations within this dataset,
not treatment effects. Censoring must be plausibly unrelated to the unobserved
future event time after the recorded information used in the analysis.

## 3. Look first

<figure class="bl-figure">

{{#include ../../../figures/out/workshop-lung-km.svg}}

<figcaption>Figure W.13.1. The Kaplan-Meier curve is the estimated share of
patients still alive at each day. It falls only when a death is observed. A
censored patient contributes to earlier risk sets (a risk set is everyone still
alive and still being followed just before a death) and is not turned into an
event at the last contact.</figcaption>
</figure>

Also inspect the number still at risk below a grouped curve. The far-right tail
is supported by few patients and should not be read with the same confidence as
the middle of the curve.

## 4. Analyse

```bio
import "statdata" as data

let lung = data.load("lung")
let time = col(lung, "time")
let event = col(lung, "event")
let sex = col(lung, "sex")
fn pick(values, group) {
    map(filter(zip(values, sex), |r| r[1] == group), |r| r[0])
}
fn km_median(km) {
    let hit = filter(range(0, len(km.times)), |i| km.survival[i] <= 0.5)
    if len(hit) == 0 { nil } else { km.times[hit[0]] }
}

let all_km = kaplan_meier(time, event)
let female_km = kaplan_meier(pick(time, "female"), pick(event, "female"))
let male_km = kaplan_meier(pick(time, "male"), pick(event, "male"))
let lr = log_rank_test(
    pick(time, "female"), pick(event, "female"),
    pick(time, "male"), pick(event, "male"))

println("patients " + str(len(time)) + ", deaths " + str(sum(event)))
println("median days: all " + str(km_median(all_km)) +
        ", female " + str(km_median(female_km)) +
        ", male " + str(km_median(male_km)))
println("log-rank chi-square " + str(round(lr.chi2, 3)) +
        ", p " + str(round(lr.p_value, 6)))

let age10 = map(col(lung, "age"), |x| x / 10.0)
let male = map(sex, |x| if x == "male" { 1.0 } else { 0.0 })
let rows = map(range(0, len(time)), |i| [age10[i], male[i]])
let cox = cox_ph(time, event, rows)
println("Cox HR per 10 years " + str(round(exp(cox.coefficients[0]), 3)))
println("Cox HR male vs female " + str(round(exp(cox.coefficients[1]), 3)))
println("concordance " + str(round(cox.concordance, 3)))
```

```text
patients 228, deaths 165
median days: all 310.0, female 426.0, male 270.0
log-rank chi-square 10.327, p 0.001311
Cox HR per 10 years 1.185
Cox HR male vs female 1.67
concordance 0.603
```

The median is the first event time at which estimated survival reaches 0.5.
The **log-rank test** compares two whole survival curves: its p-value answers
whether curves this far apart would be surprising if women and men shared one
curve.

The **concordance** asks how well the model orders patients: take two patients
where one is known to have died first, and it is the share of such pairs in
which the model gave the earlier death the higher risk. 0.5 is a coin toss and
1 is perfect, so age and sex alone order these patients only a little better
than chance.

The **hazard** is the rate at which deaths occur among patients still alive at
that moment. A **hazard ratio** divides one group’s hazard by another’s: 1 means
deaths arrive at the same rate, 2 means twice as fast. The **Cox model**
estimates hazard ratios for several variables at once, and assumes
**proportional hazards**: each ratio stays the same throughout follow-up.
Hazard ratios are not ratios of median survival times.

An estimated ratio needs its uncertainty. `cox_ph` returns a 95% interval for
each one. (The statistics package's `stat.cox_diagnostics` fits the same model
and adds residuals and a check of the proportional-hazards assumption.)

```bio
let names = ["age10", "male"]
for i in [0, 1] {
    println(names[i] + ": HR " + str(round(cox.hazard_ratios[i], 3)) +
            ", 95% CI " + str(round(cox.hazard_ratio_lower[i], 3)) +
            " to " + str(round(cox.hazard_ratio_upper[i], 3)))
}
```

```text
age10: HR 1.185, 95% CI 0.989 to 1.42
male: HR 1.67, 95% CI 1.202 to 2.318
```

A hazard ratio of 1 means no difference, so the question to ask of each
interval is whether it includes 1. The interval for men against women, 1.20 to
2.32, does not. The interval for ten more years of age, 0.99 to 1.42, does.

## 5. Decision

Women in this dataset had longer observed survival than men. The age-and-sex
model estimates that the male hazard was 1.67 times the female hazard (95% CI
1.20 to 2.32). That interval excludes 1, so equal hazards are hard to reconcile
with these data. For age the estimate is 1.185 times the hazard per ten years
(95% CI 0.99 to 1.42). That interval includes 1: the data are compatible with
no age effect and with a hazard up to 42% higher per decade, so they do not
settle the question. Those numbers summarize a model, not a biological
mechanism or an individual prognosis.

## 6. Challenge the conclusion

- Plot confidence bands and numbers at risk, not only medians.
- Check proportional hazards, functional form for age and influential patients.
- Institution, performance status and other prognostic variables may confound
  a simple age-and-sex comparison.
- A complete model needs a prespecified estimand (the exact quantity the study
  sets out to estimate, written down before the analysis) and external
  validation.
- Do not choose subgroups because their curves looked most separated.

## 7. Report

> Among 228 patients, 165 deaths were observed. Kaplan-Meier median survival
> was 310 days overall, 426 days for women and 270 days for men (log-rank
> p = 0.0013). A two-variable Cox model estimated a male-to-female hazard ratio
> of 1.67 (95% CI 1.20 to 2.32) and a hazard ratio of 1.185 per ten years of age
> (95% CI 0.99 to 1.42, which includes 1). These are observational associations;
> model assumptions and important prognostic variables require further
> assessment.

**Source:** Loprinzi et al. (1994), via the
[official R survival documentation](https://stat.ethz.ch/R-manual/R-devel/library/survival/help/lung.html).
Continue with [survival analysis in practice](../advanced/survival-analysis-in-practice.md).

