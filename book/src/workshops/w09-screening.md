# Workshop 9: deciding whether a screening programme helps

<div class="plainly">

**Design studio.** These numbers are a transparent scenario, not patient
evidence. The purpose is to learn how prevalence turns test performance into a
decision problem.

</div>

**Read first:** [chapter 8](../ch08-probability.md) for conditional probability
and base rates.

## 1. Briefing

Suppose 1% of 10,000 screened people have a condition. A test detects 90% of
those cases and is falsely positive in 5% of people without the condition. What
does a positive result mean?

## 2. Units and design

The unit is one screened person. **Sensitivity** is the share of people *with*
the condition who test positive (here 90%). **Specificity** is the share of
people *without* it who test negative (here 95%, because 5% are falsely
positive). Both start from the truth and ask about the test. A patient asking “given my
positive test, how likely is disease?” asks the reverse conditional probability.

## 3. Look first

Use people rather than formulas:

- 100 have the condition; 90 test positive.
- 9,900 do not; 495 test positive.
- The positive queue therefore contains 585 people, only 90 of whom are true cases.

## 4. Analyse

```bio
let population = 10000
let true_cases = 100
let true_positive = 90
let false_positive = 495
let false_negative = 10
let true_negative = 9405
let all_positive = true_positive + false_positive
let all_negative = true_negative + false_negative
let sensitivity = float(true_positive) / true_cases
let specificity = float(true_negative) / (population - true_cases)
let lr_positive = sensitivity / (1 - specificity)
let lr_negative = (1 - sensitivity) / specificity

println("screened " + str(population))
println("positive tests " + str(all_positive))
println("true cases among positives " + str(true_positive))
println("positive predictive value " +
        str(round(100.0 * true_positive / all_positive, 1)) + "%")
println("negative predictive value " +
        str(round(100.0 * true_negative / all_negative, 1)) + "%")
println("LR+ " + str(round(lr_positive, 1)) +
        ", LR- " + str(round(lr_negative, 3)))
```

```text
screened 10000
positive tests 585
true cases among positives 90
positive predictive value 15.4%
negative predictive value 99.9%
LR+ 18.0, LR- 0.105
```

## 5. Decision

A positive screen is not a diagnosis: in this scenario about 15% of positives
are true cases. A confirmatory pathway may still make screening worthwhile,
but the programme must account for 495 false-positive follow-ups, anxiety,
cost, missed cases and possible treatment benefit.

The positive likelihood ratio is 18 and the negative likelihood ratio is about
0.105. They describe how a result updates pre-test odds. **Odds** are the
probability of having the condition divided by the probability of not having
it. The update is one multiplication: odds before the test, times LR+, gives
odds after a positive test, and odds convert back to a probability as
odds / (1 + odds).

```bio
let pre_test_odds = 0.01 / (1 - 0.01)
let post_test_odds = pre_test_odds * lr_positive

println("pre-test odds   " + str(round(pre_test_odds, 4)))
println("post-test odds  " + str(round(post_test_odds, 4)))
println("post-test probability " +
        str(round(100.0 * post_test_odds / (1 + post_test_odds), 1)) + "%")
```

```text
pre-test odds   0.0101
post-test odds  0.1818
post-test probability 15.4%
```

That is the same 15.4% the count table gave as the positive predictive value,
reached by a different route. The likelihood ratios do not remove the
need for the starting prevalence: the same LR+ produces a very different
post-test probability in a specialist clinic than in population screening.

## 6. Challenge the conclusion

Change prevalence and predictive value changes even when sensitivity and
specificity do not. Also ask:

- Was performance measured in the intended screening population?
- Is there spectrum bias between clinical cases and asymptomatic people?
- What harm follows false negatives and false positives?
- Is the chosen threshold calibrated and externally validated?
- Does earlier detection improve outcomes, or merely diagnosis time?
- Is there a useful detectable phase, effective earlier treatment and an agreed
  confirmation pathway?
- Could lead-time bias, length bias or overdiagnosis make the programme look
  successful without reducing meaningful harm?

## 7. Report

> Under the stated 1% prevalence, 90% sensitivity and 95% specificity scenario,
> 585 of 10,000 people would screen positive, including 90 true cases; positive
> predictive value would be 15.4%. This is a planning calculation, not evidence
> that a specific screening programme improves health.

See [probability and base rates](../ch08-probability.md) and
[diagnostic testing and screening](../advanced/diagnostic-testing-and-screening.md).
