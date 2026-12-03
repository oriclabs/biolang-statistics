# Diagnostic tests and screening decisions

<div class="plainly">

**Question solved.** How should a test result change belief about disease, and
when does using the test as a screening programme produce more benefit than
harm?

</div>

## One table, two directions

Sensitivity and specificity condition on true disease status:

- sensitivity = positive among diseased
- specificity = negative among non-diseased

Positive and negative predictive values condition on the observed test result:

- PPV = diseased among positive tests
- NPV = non-diseased among negative tests

These directions are easy to reverse. Draw the full 2 by 2 table before using
any formula.

## Likelihood ratios update odds

Likelihood ratios describe how much more compatible a result is with disease
than with no disease:

\[
LR+ = \frac{sensitivity}{1-specificity}, \qquad
LR- = \frac{1-sensitivity}{specificity}.
\]

Convert pre-test probability to odds, multiply by the likelihood ratio, then
convert back:

\[
odds = \frac{p}{1-p}, \qquad p = \frac{odds}{1+odds}.
\]

```bio
fn probability_to_odds(p) { p / (1 - p) }
fn odds_to_probability(o) { o / (1 + o) }

let sensitivity = 0.90
let specificity = 0.95
let pretest = 0.02
let lr_pos = sensitivity / (1 - specificity)
let lr_neg = (1 - sensitivity) / specificity
let positive = odds_to_probability(probability_to_odds(pretest) * lr_pos)
let negative = odds_to_probability(probability_to_odds(pretest) * lr_neg)

println("LR+ " + str(round(lr_pos, 2)) + ", LR- " + str(round(lr_neg, 3)))
println("after a positive: " + str(round(100 * positive, 1)) + "%")
println("after a negative: " + str(round(100 * negative, 2)) + "%")
```

```text
LR+ 18.0, LR- 0.105
after a positive: 26.9%
after a negative: 0.21%
```

Even a strong positive result produces only about 27% post-test probability
when prevalence is 2%. Base rate is part of interpretation, not an inconvenient
detail.

<figure class="bl-figure">

{{#include ../../../figures/out/advanced-diagnostic-path.svg}}

<figcaption><span class="bl-figure-number">Figure A.7.</span> A test result
updates a starting probability; it does not create probability from nothing.
The action threshold depends on consequences, available confirmation and what
happens after the result.</figcaption>
</figure>

## Continuous tests require a threshold

Moving the threshold usually trades sensitivity against specificity. A **ROC
curve** displays this trade: it plots sensitivity against the false-positive
rate (1 − specificity), with one point for each possible threshold. The **AUC**
is the area under that curve. It is 1 for a test that ranks every diseased
person above every healthy one and 0.5 for a test no better than chance.

[Workshop 14](../workshops/w14-real-diagnostic.md) builds the curve for a real
cytology score, one threshold at a time, and shows sensitivity and specificity
at each cut.

The AUC summarises ranking across all thresholds. It does not select the right
one. Threshold choice depends on:

- harm of a missed case
- harm and cost of a false positive
- whether confirmation is available
- treatment benefit and burden
- capacity for follow-up
- disease prevalence in the intended population

For rare disease, a precision-recall view can be more revealing because it
keeps the positive predictive value visible.

## A diagnostic study can be biased

- **Spectrum bias:** accuracy measured in obvious severe cases and very healthy
  controls may not transport to borderline real-world patients.
- **Verification bias:** only some test results receive the reference standard.
- **Incorporation bias:** the index test helps define the supposed truth.
- **Review bias:** interpreters know the other result.
- **Site drift:** handling, devices or thresholds change across settings.

Report uncertainty for sensitivity and specificity, not only point estimates.
Validate calibration and thresholds in the population where the test will be
used.

## A test is not a screening programme

A screening programme also needs:

1. an important condition with a useful detectable phase
2. an acceptable and sufficiently accurate test
3. an agreed confirmation and referral pathway
4. an intervention that improves outcomes when started earlier
5. evidence that benefits exceed false positives, overdiagnosis, anxiety,
   complications and costs
6. fair access and continued quality monitoring

Longer survival measured from diagnosis can arise from earlier detection even
when time of death is unchanged (**lead-time bias**). Screening can also find
slow disease preferentially (**length bias**) and label disease that would
never cause harm (**overdiagnosis**). Therefore judge a programme by
disease-specific and all-cause mortality, and by the harms along the pathway,
not by earlier diagnosis or five-year survival after diagnosis.

## Report the decision, not only accuracy

State the intended population, prevalence, threshold, complete 2 by 2 counts,
sensitivity, specificity, predictive values, likelihood ratios, uncertainty,
reference standard, missing verification and downstream action. If evaluating
a programme, report benefits and harms through the whole pathway.

Work through [the screening workshop](../workshops/w09-screening.md) and, for
choosing a threshold on real data,
[Workshop 14](../workshops/w14-real-diagnostic.md), then see
[epidemiological frequency and impact](epidemiology-frequency-impact.md).
