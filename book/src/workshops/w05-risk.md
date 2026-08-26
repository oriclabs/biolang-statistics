# Workshop 5: communicating risk from a table

<div class="plainly">

**Problem.** The same Titanic survival table produces a risk difference, a
relative risk and an odds ratio. Which number answers a practical question
without exaggerating it?

</div>

## 1. Briefing

The outcome is binary: survived or did not survive. The immediate target is a
descriptive comparison by sex, followed by a warning that class and age also
shape the table.

## 2. Units and design

`titanic` is an aggregated historical table. One row is a combination of
class, sex, age and outcome; `Freq` says how many people occupy that cell.

## 3. Look first

Always display the four raw counts and both denominators. A percentage without
its denominator conceals whether it describes 20 people or 2,000.

## 4. Analyse

```bio
import "statdata" as data

let t = data.load("titanic")
let sex = col(t, "Sex")
let survived = col(t, "Survived")
let freq = col(t, "Freq")
fn n(s, v) {
    sum(map(filter(zip(zip(sex, survived), freq), |r|
        r[0][0] == s and r[0][1] == v), |r| r[1]))
}

let fy = n("Female", "Yes")
let fn_ = n("Female", "No")
let my = n("Male", "Yes")
let mn = n("Male", "No")
let rw = float(fy) / (fy + fn_)
let rm = float(my) / (my + mn)

println("women " + str(fy) + "/" + str(fy + fn_) +
        ", men " + str(my) + "/" + str(my + mn))
println("risk difference " + str(round(rw - rm, 4)))
println("relative risk   " + str(round(rw / rm, 4)))
println("odds ratio      " + str(round(float(fy * mn) / (fn_ * my), 4)))
```

```text
women 344/470, men 367/1731
risk difference 0.5199
relative risk   3.4522
odds ratio      10.147
```

## 5. Decision

For practical communication, start with the risk difference: about 52
additional survivors per 100 women compared with men in these records. Relative
risk says 3.45 times as likely. The odds ratio, 10.15, is valid but easily
misread as a risk ratio and dramatically enlarges the apparent multiplication.

For an intervention study, the same absolute difference can be translated into
number needed to treat: `NNT = 1 / absolute risk reduction`, always with the
follow-up time. That translation is deliberately **not** made for this table.
Sex was not an assigned treatment, and “people needed to expose” would invent a
decision the historical data cannot support. Effect measures do not rescue an
invalid causal interpretation.

## 6. Challenge the conclusion

Sex was not assigned, and survival opportunities differed by class, location,
age and evacuation conditions. The pooled comparison describes the recorded
population; it does not isolate one causal mechanism.

The table also records only survival by the end of the event. It is not
time-to-event data and cannot support a Kaplan–Meier curve or hazard ratio.

## 7. Report

> Survival was recorded for 344 of 470 women and 367 of 1,731 men. The absolute
> difference was 0.520 and the relative risk was 3.45. These are unadjusted
> historical comparisons and should not be interpreted as an isolated causal
> effect of sex.

See [counts and tables](../ch14-counts-and-tables.md) for Fisher, χ² and
stratified comparisons, and [effect sizes and clinical meaning](../advanced/effect-sizes-and-clinical-meaning.md)
for ARR, RRR, NNT and NNH in intervention settings.
