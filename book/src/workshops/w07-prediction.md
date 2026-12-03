# Workshop 7: prediction that has not really been validated

<div class="plainly">

**Problem.** A simple rule classifies most iris flowers correctly. Does its
apparent accuracy tell us how well it will work on new flowers?

</div>

**Read first:** [chapter 2](../ch02-kinds-of-data.md) for kinds of variable and
[chapter 15](../ch15-correlation-and-regression.md) for the difference between
describing and predicting.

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
cleanly while versicolor and virginica overlap. The range of each measurement
within each species shows the same thing in numbers (all in centimetres).

```bio
import "statdata" as data

let iris = data.load("iris")
let length = col(iris, "Petal.Length")
let width = col(iris, "Petal.Width")
let truth = col(iris, "Species")

for s in ["setosa", "versicolor", "virginica"] {
    let rows = filter(range(0, len(truth)), |i| truth[i] == s)
    println(s + ": petal length " + str(min(map(rows, |i| length[i]))) +
            " to " + str(max(map(rows, |i| length[i]))) +
            ", petal width " + str(min(map(rows, |i| width[i]))) +
            " to " + str(max(map(rows, |i| width[i]))))
}
```

```text
setosa: petal length 1 to 1.9, petal width 0.1 to 0.6
versicolor: petal length 3 to 5.1, petal width 1 to 1.8
virginica: petal length 4.5 to 6.9, petal width 1.4 to 2.5
```

No setosa petal is longer than 1.9 cm and no other petal is shorter than 3 cm,
so one cut separates setosa completely. Versicolor and virginica share petal
lengths from 4.5 to 5.1 cm and widths from 1.4 to 1.8 cm. That overlap is the
biological limit a classifier must face.

## 4. Analyse

The following rule is deliberately evaluated on the data used to inspect and
choose its cut points. Its score is therefore an **apparent accuracy**, not a
validated performance estimate.

```bio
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

A fairer check hides half the flowers while the cut points are chosen. Here the
odd-numbered rows choose them: the length cut is put halfway between the longest
setosa petal and the shortest other petal, and the width cut is whichever of
1.0, 1.1, … 2.0 classifies those rows best. The even-numbered rows are then
scored without any further adjustment.

```bio
fn rule(i, lc, wc) {
    if length[i] < lc { "setosa" } else if width[i] < wc { "versicolor" } else { "virginica" }
}
fn accuracy(rows, lc, wc) {
    100.0 * len(filter(rows, |i| rule(i, lc, wc) == truth[i])) / len(rows)
}
# Position 0 is row 1 of the file, so even positions are the odd-numbered rows.
let odd = filter(range(0, len(truth)), |i| i % 2 == 0)
let even = filter(range(0, len(truth)), |i| i % 2 == 1)
let lc = (max(map(filter(odd, |i| truth[i] == "setosa"), |i| length[i])) +
          min(map(filter(odd, |i| truth[i] != "setosa"), |i| length[i]))) / 2.0
let tries = map(range(10, 21), |k| k / 10.0)
let scores = map(tries, |wc| accuracy(odd, lc, wc))
let wc = tries[filter(range(0, len(tries)), |k| scores[k] == max(scores))[0]]

println("cuts chosen from the odd rows: length " + str(lc) + ", width " + str(wc))
println("accuracy on the odd rows that chose them " + str(round(accuracy(odd, lc, wc), 1)) + "%")
println("accuracy on the even rows, held out      " + str(round(accuracy(even, lc, wc), 1)) + "%")
```

```text
cuts chosen from the odd rows: length 2.45, width 1.7
accuracy on the odd rows that chose them 97.3%
accuracy on the even rows, held out      94.7%
```

The rows that chose the cuts flatter them: 97.3% against 94.7% on the 75 rows
the rule had never seen. The held-out figure is the honest one. It is still not
the last word: 75 flowers is a small test, and both halves come from the same
collection, so a different site or season remains untested.

## 5. Decision

The rule is useful as a transparent description of this table. The 96% cannot
be advertised as expected future accuracy because feature choice, thresholds
and evaluation all saw the same observations. If one number must be quoted, it
is the held-out 94.7%, with the warning that it comes from 75 flowers.

## 6. Challenge the conclusion

A defensible prediction study would:

1. define the future population and error costs;
2. keep a genuinely untouched test set or external cohort;
3. perform all preprocessing and threshold selection using training data only;
4. split by plant, site, patient or batch when rows share those sources;
5. report a confusion matrix (a table of true class against predicted class),
   per-class recall (the share of each true class that was found), uncertainty
   and calibration (whether stated probabilities match how often the rule is
   right);
6. compare against a simple baseline.

Accuracy alone is especially misleading when one class is rare.

## 7. Report

> A transparent two-threshold rule classified 144 of 150 flowers in the
> development dataset. This 96% apparent accuracy is descriptive and optimistically
> biased. With cut points chosen on the odd-numbered rows only, accuracy was
> 97.3% on those rows and 94.7% on the 75 held-out even-numbered rows.
> Performance on unseen populations still requires group-aware external
> validation.

Continue with [multivariate learning](../advanced/multivariate-and-learning.md).
