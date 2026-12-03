# Workshop 14: choosing a diagnostic threshold

<div class="plainly">

**Problem.** A cytology score tends to be larger for malignant samples. Where
should a threshold go, and what does changing it cost?

</div>

**Read first:** [chapter 8](../ch08-probability.md) for conditional
probability, [chapter 11](../ch11-confidence-intervals.md) for intervals, and
[Workshop 9](w09-screening.md), which defines sensitivity and specificity.

## 1. Briefing

The Wisconsin breast-cancer dataset contains 699 clinical samples, nine
cytology features scored from 1 to 10, and a benign or malignant reference
class. To keep the reasoning visible, we use one score—uniformity of cell
size—rather than build an opaque classifier.

## 2. Units and design

The unit is one clinical sample. The class is a recorded reference label, not
infallible truth. Samples arrived in chronological groups, so a random row
split can give an optimistic validation compared with testing on a later group
or a different clinic.

## 3. Look first

A **ROC curve** plots sensitivity against the false-positive rate (the share of
benign samples wrongly called malignant, which is 1 − specificity), with one
point for each possible threshold. A curve that hugs the top-left corner means
few errors of either kind.

<figure class="bl-figure">

{{#include ../../../figures/out/workshop-biopsy-roc.svg}}

<figcaption>Figure W.14.1. Each point is a possible threshold. Moving toward
greater sensitivity usually accepts more false positives. The ROC curve shows
ranking across thresholds; it does not choose the clinically right threshold.</figcaption>
</figure>

## 4. Analyse

```bio
import "statdata" as data

let biopsy = data.load("biopsy")
let score = col(biopsy, "cell_size_uniformity")
let malignant = map(col(biopsy, "class"), |x| x == "malignant")

fn assess(cut) {
    let positive = map(score, |x| x >= cut)
    let tp = sum(map(zip(positive, malignant), |r|
        if r[0] and r[1] { 1 } else { 0 }))
    let fp = sum(map(zip(positive, malignant), |r|
        if r[0] and not r[1] { 1 } else { 0 }))
    let tn = sum(map(zip(positive, malignant), |r|
        if not r[0] and not r[1] { 1 } else { 0 }))
    let missed = sum(map(zip(positive, malignant), |r|
        if not r[0] and r[1] { 1 } else { 0 }))
    {sensitivity: float(tp) / (tp + missed),
     specificity: float(tn) / (tn + fp), tp: tp, fp: fp}
}

for cut in [3, 4, 5, 6] {
    let m = assess(cut)
    println("cut " + str(cut) + ": sensitivity " +
            str(round(m.sensitivity, 3)) + ", specificity " +
            str(round(m.specificity, 3)) + ", TP/FP " +
            str(m.tp) + "/" + str(m.fp))
}
```

```text
cut 3: sensitivity 0.95, specificity 0.91, TP/FP 229/41
cut 4: sensitivity 0.846, specificity 0.969, TP/FP 204/14
cut 5: sensitivity 0.718, specificity 0.989, TP/FP 173/5
cut 6: sensitivity 0.593, specificity 0.989, TP/FP 143/5
```

Each sensitivity and specificity is a proportion from a limited number of
samples, so it needs an interval. The **Wilson interval** is a standard 95%
interval for a proportion that cannot stray below 0 or above 1, which the
simpler plus-and-minus formula can do when a proportion is close to 1.

```bio
fn wilson(x, n) {
    let z = 1.96
    let p = float(x) / n
    let centre = (p + z * z / (2 * n)) / (1 + z * z / n)
    let half = z * sqrt(p * (1 - p) / n + z * z / (4.0 * n * n)) / (1 + z * z / n)
    str(round(centre - half, 3)) + " to " + str(round(centre + half, 3))
}

let n_malignant = sum(map(malignant, |m| if m { 1 } else { 0 }))
let n_benign = len(malignant) - n_malignant
for cut in [3, 5] {
    let m = assess(cut)
    println("cut " + str(cut) + ": sensitivity " + str(m.tp) + "/" + str(n_malignant) +
            ", 95% CI " + wilson(m.tp, n_malignant))
    println("cut " + str(cut) + ": specificity " + str(n_benign - m.fp) + "/" + str(n_benign) +
            ", 95% CI " + wilson(n_benign - m.fp, n_benign))
}
```

```text
cut 3: sensitivity 229/241, 95% CI 0.915 to 0.971
cut 3: specificity 417/458, 95% CI 0.881 to 0.933
cut 5: sensitivity 173/241, 95% CI 0.658 to 0.771
cut 5: specificity 453/458, 95% CI 0.975 to 0.995
```

The sensitivity intervals are the wider ones, partly because they rest on 241
malignant samples while specificity rests on 458 benign ones.

## 5. Decision

Raising the threshold from 3 to 5 removes 36 false positives but misses 56
additional malignant samples. There is no universally best row. Screening may
favour sensitivity; an invasive confirmation decision may place more cost on
false positives. The threshold and costs should be chosen before evaluation on
an untouched population.

Predictive values are absent from the table because they also depend on disease
prevalence in the intended population. This dataset's malignant fraction is not
automatically the prevalence of a future screening programme.

## 6. Challenge the conclusion

- Was the reference diagnosis assessed independently of the cytology features?
- How were the 16 missing bare-nuclei values handled in a multivariable model?
- Does performance hold in later chronological groups and other clinics?
- Are uncertainty intervals reported for sensitivity and specificity?
- Is the consequence of a false negative comparable with a false positive?
- Does the complete pathway improve patient outcomes?

## 7. Report

> For the single cell-size-uniformity score, a threshold of 3 gave sensitivity
> 0.950 (229 of 241; 95% CI 0.915 to 0.971) and specificity 0.910 (417 of 458;
> 95% CI 0.881 to 0.933) in the development data. A threshold of 5 gave
> sensitivity 0.718 (95% CI 0.658 to 0.771) and specificity 0.989 (95% CI 0.975
> to 0.995). This illustrates the error trade-off and is not an externally
> validated diagnostic rule.

**Source:** Wolberg (1990), [UCI Breast Cancer Wisconsin (Original), DOI
10.24432/C5HP4Z](https://archive.ics.uci.edu/ml/datasets/Breast%2BCancer%2BWisconsin%2B%2528Original%2529),
licensed CC BY 4.0. Continue with [diagnostic testing and
screening](../advanced/diagnostic-testing-and-screening.md).

