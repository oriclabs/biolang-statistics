# Workshop 7: prediction that has not really been validated

<div class="plainly">

**Problem.** A simple rule classifies most iris flowers correctly. Does its
apparent accuracy tell us how well it will work on new flowers?

</div>

## 1. Briefing

The outcome is species; predictors are petal measurements. Prediction asks
about future, unseen units—not how well a rule describes the same data used to
invent it.

## 2. Units and design

There are 150 flowers from three species. Before splitting rows, ask whether
flowers from the same site or plant are clustered; a random row split could
leak site-specific information into both sets.

## 3. Look first

A petal-length versus petal-width scatter plot reveals that setosa separates
cleanly while versicolor and virginica overlap. That overlap is the biological
limit a classifier must face.

## 4. Analyse

The following rule is deliberately evaluated on the data used to inspect and
choose its cut points. Its score is therefore an **apparent accuracy**, not a
validated performance estimate.

```bio
import "statdata" as data

let iris = data.load("iris")
let length = col(iris, "Petal.Length")
let width = col(iris, "Petal.Width")
let truth = col(iris, "Species")
let predicted = map(zip(length, width), |r|
    if r[0] < 2.5 { "setosa" }
    else if r[1] < 1.75 { "versicolor" }
    else { "virginica" })
let correct = sum(map(zip(predicted, truth), |r| if r[0] == r[1] { 1 } else { 0 }))

println("correct " + str(correct) + " of " + str(len(truth)))
println("apparent accuracy " + str(round(100.0 * correct / len(truth), 1)) + "%")
```

```text
correct 144 of 150
apparent accuracy 96.0%
```

## 5. Decision

The rule is useful as a transparent description of this table. The 96% cannot
be advertised as expected future accuracy because feature choice, thresholds
and evaluation all saw the same observations.

## 6. Challenge the conclusion

A defensible prediction study would:

1. define the future population and error costs;
2. keep a genuinely untouched test set or external cohort;
3. perform all preprocessing and threshold selection using training data only;
4. split by plant, site, patient or batch when rows share those sources;
5. report a confusion matrix, per-class recall, uncertainty and calibration;
6. compare against a simple baseline.

Accuracy alone is especially misleading when one class is rare.

## 7. Report

> A transparent two-threshold rule classified 144 of 150 flowers in the
> development dataset. This 96% apparent accuracy is descriptive and optimistically
> biased; performance on unseen populations requires group-aware external or
> held-out validation.

Continue with [multivariate learning](../advanced/multivariate-and-learning.md).
