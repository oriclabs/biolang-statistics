# Workshop 13: survival with real patient follow-up

<div class="plainly">

**Problem.** Some patients were still alive when follow-up ended. How can we
describe time to death without treating their last visit as a death or deleting
them?

</div>

## 1. Briefing

The NCCTG dataset records 228 patients with advanced lung cancer. Follow-up
time is in days; `event = 1` means death was observed and `event = 0` means the
patient was alive at the last recorded contact. We will describe survival,
compare women and men, and fit a deliberately small age-and-sex Cox model.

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

<figcaption>Figure W.13.1. The Kaplan-Meier curve falls only when a death is
observed. A censored patient contributes to earlier risk sets and is not turned
into an event at the last contact.</figcaption>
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
```

```text
patients 228, deaths 165
median days: all 310.0, female 426.0, male 270.0
log-rank chi-square 10.327, p 0.001311
Cox HR per 10 years 1.185
Cox HR male vs female 1.67
```

The median is the first event time at which estimated survival reaches 0.5.
The hazard ratios compare instantaneous event rates under the proportional
hazards model; they are not ratios of median survival times.

## 5. Decision

Women in this dataset had longer observed survival than men. The age-and-sex
model estimates a 1.67-fold male hazard and a 1.185-fold hazard per ten years
of age. Those numbers summarize a model, not a biological mechanism or an
individual prognosis.

## 6. Challenge the conclusion

- Plot confidence bands and numbers at risk, not only medians.
- Check proportional hazards, functional form for age and influential patients.
- Institution, performance status and other prognostic variables may confound
  a simple age-and-sex comparison.
- A complete model needs a prespecified estimand and external validation.
- Do not choose subgroups because their curves looked most separated.

## 7. Report

> Among 228 patients, 165 deaths were observed. Kaplan-Meier median survival
> was 310 days overall, 426 days for women and 270 days for men. A two-variable
> Cox model estimated a male-to-female hazard ratio of 1.67 and an age effect of
> 1.185 per decade. These are observational associations; model assumptions and
> important prognostic variables require further assessment.

**Source:** Loprinzi et al. (1994), via the
[official R survival documentation](https://stat.ethz.ch/R-manual/R-devel/library/survival/help/lung.html).
Continue with [survival analysis in practice](../advanced/survival-analysis-in-practice.md).

