# Workshop 3: when the population total reverses

<div class="plainly">

**Problem.** Berkeley’s 1973 graduate-admission totals show a lower admission
rate for women. Does the same pattern hold inside the departments where
applications were actually decided?

</div>

**Read first:** [chapter 8](../ch08-probability.md) for conditional probability
and [chapter 14](../ch14-counts-and-tables.md) for tables and Simpson’s paradox.

## 1. Briefing

This is a comparison problem with an aggregation decision hidden inside it.
The first task is not choosing χ²; it is deciding which table represents the
question.

## 2. Units and design

The published table contains aggregated application counts, not one row per
person. `Freq` supplies the denominator. Department is related both to who
applied and to admission difficulty, so discarding it changes the comparison.

## 3. Look first

<figure class="bl-figure">

{{#include ../../../figures/out/ch14-berkeley.svg}}

<figcaption>The university total and the department-specific comparisons are
both correct summaries. They answer different questions.</figcaption>
</figure>

## 4. Analyse

```bio
import "statdata" as data

let u = data.load("berkeley")
let gender = col(u, "Gender")
let admit = col(u, "Admit")
let dept = col(u, "Dept")
let freq = col(u, "Freq")

fn total(g, a, d) {
    sum(map(filter(zip(zip(zip(gender, admit), dept), freq), |r|
        r[0][0][0] == g and r[0][0][1] == a and (d == "" or r[0][1] == d)), |r| r[1]))
}
fn rate(g, d) {
    let yes = total(g, "Admitted", d)
    100.0 * yes / (yes + total(g, "Rejected", d))
}

println("all departments: men " + str(round(rate("Male", ""), 1)) +
        "%, women " + str(round(rate("Female", ""), 1)) + "%")
for d in ["A", "B", "C", "D", "E", "F"] {
    println(d + ": men " + str(round(rate("Male", d), 1)) +
            "%, women " + str(round(rate("Female", d), 1)) + "%")
}
```

```text
all departments: men 44.5%, women 30.4%
A: men 62.1%, women 82.4%
B: men 63.0%, women 68.0%
C: men 36.9%, women 34.1%
D: men 33.1%, women 34.9%
E: men 27.7%, women 23.9%
F: men 5.9%, women 7.0%
```

## 5. Decision

The aggregate gap cannot be interpreted as a uniform within-department gap.
Women applied more often to departments with lower overall admission rates.
Four of six department-specific rates are higher for women.

## 6. Challenge the conclusion

Stratification resolves the arithmetic reversal; it does not prove that the
admissions process was fair. Department choice could itself reflect earlier
barriers, and aggregate records omit qualifications and individual decisions.
“Adjust for department” is therefore a causal choice, not an automatic repair.

For a survey, add another layer: ask who entered the sampling frame, who was
selected, who responded and which weights recover the target population. A
large χ² cannot repair coverage or nonresponse bias.

## 7. Report

> The pooled admission rates were 44.5% for men and 30.4% for women, but the
> direction reversed in four of six departments. The pooled association is
> strongly affected by different application patterns across departments and
> should not be reported as a single within-department effect.

See [how samples are selected](../sampling-visual-guide.md) and
[causal roles](../advanced/designs-and-causality.md).
