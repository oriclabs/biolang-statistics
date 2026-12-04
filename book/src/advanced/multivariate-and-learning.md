# Multivariate structure and statistical learning

<div class="plainly">

**Question solved.** How can many related variables be summarised or used for
prediction without mistaking noise for structure?

</div>

## Three different jobs

- **Summarising** many variables in a few: principal component analysis (PCA)
  finds the directions along which the observations vary most. It does not use
  an outcome.
- **Grouping** observations: clustering puts similar observations together,
  for a stated meaning of "similar". It does not use an outcome either.
- **Predicting** a known outcome from the variables: supervised learning.

These jobs answer different questions even when their plots look similar.

## PCA and clustering depend on the scale

PCA and k-means both work with distances between observations. A variable
measured in large numbers contributes large distances, so the unit of
measurement can decide the answer. **Standardising** (subtracting each
variable's mean and dividing by its standard deviation) gives every variable
the same weight.

The [iris data](../data/iris.md) hold four measurements, in centimetres, on 150
flowers of three species. The example runs PCA and k-means three times: on the
data as recorded, with sepal width rewritten in millimetres, and standardised.
The flowers are the same each time.

```bio
import "statdata" as data

let iris = data.load("iris")
let species = col(iris, "Species")
let cm = map(["Sepal.Length", "Sepal.Width", "Petal.Length", "Petal.Width"],
             |name| col(iris, name))
fn standardise(v) { map(v, |x| (x - mean(v)) / stdev(v)) }
fn rows(columns) { map(range(0, 150), |i| map(columns, |c| c[i])) }
fn describe(label, columns) {
    let fit = pca(rows(columns))
    println(label + ": PC1 holds " + str(round(100 * fit.explained_variance_ratio[0], 1)) +
            "% of the variance, weights " + str(map(fit.loadings, |w| round(abs(w[0]), 2))))
    let found = kmeans(rows(columns), 3).clusters
    for s in unique(species) {
        println("  " + s + " " + str(map([0, 1, 2], |k|
            len(filter(range(0, 150), |i| species[i] == s && found[i] == k)))))
    }
}
describe("centimetres", cm)
describe("sepal width in mm", [cm[0], map(cm[1], |x| x * 10), cm[2], cm[3]])
describe("standardised", map(cm, standardise))
```

```text
centimetres: PC1 holds 92.5% of the variance, weights [0.36, 0.08, 0.86, 0.36]
  setosa [0, 50, 0]
  versicolor [2, 0, 48]
  virginica [36, 0, 14]
sepal width in mm: PC1 holds 84.6% of the variance, weights [0.04, 0.98, 0.2, 0.08]
  setosa [33, 1, 16]
  versicolor [0, 21, 29]
  virginica [3, 11, 36]
standardised: PC1 holds 73.0% of the variance, weights [0.52, 0.27, 0.58, 0.56]
  setosa [0, 1, 49]
  versicolor [13, 37, 0]
  virginica [42, 8, 0]
```

**What to notice.** The four weights say how much each measurement contributes
to the first principal component (PC1), in the order sepal length, sepal width,
petal length, petal width. In centimetres PC1 is mostly petal length (0.86),
the measurement with the largest spread. Rewrite one column in millimetres and
PC1 becomes almost entirely sepal width (0.98). Nothing about the flowers
changed. The three numbers after each species count its flowers in each of the
three clusters k-means found; the cluster numbers themselves are arbitrary
labels. In centimetres all 50 setosa share a cluster. After the change of unit
they are split 33, 1 and 16. Standardising removes the dependence on units, and
here it spreads the weight across all four measurements. It is not
automatically right: it also gives a noisy, unimportant variable the same
weight as an informative one. State which you did and why.

Reading a PCA:

- **Loadings** (the weights above) describe a component; **scores** place each
  observation along it.
- The sign of a component is arbitrary, which is why the example prints
  absolute values.
- A two-dimensional plot shows only part of the variation. Say how much.
- Colouring the plot by an outcome afterwards can suggest a hypothesis. It does
  not validate a prediction.

Reading a clustering:

- k-means was told to find three clusters and would have found three in any
  data, including data with no groups at all.
- The result depends on the variables, their scale, the distance, the
  algorithm, the number of clusters and sometimes a random start.
- The species labels were used here only to judge the result. Check stability
  under resampling and reasonable preprocessing choices, and validate against
  information that was not used to form the clusters.

<div class="plainly">

**Names you will meet.**
**Factor analysis**: proposes unobserved variables that explain why observed
measurements move together.
**Multidimensional scaling (MDS)**: places observations on a map so that plotted
distances approximate stated dissimilarities.
**Correspondence analysis**: a similar map for the rows and columns of a table
of counts.
**Canonical correlation**: finds a combination of one set of variables that
correlates most strongly with a combination of another set.
**MANOVA**: tests whether groups differ in several outcomes considered
together; see [repeated and complex experimental designs](repeated-and-complex-designs.md).

</div>

A two-dimensional map made by any of these is a compression. Report how much
structure was retained and which preprocessing created the picture.

## Distance that respects correlation

Straight-line distance treats every variable as separate. When two variables
rise and fall together, a point can be ordinary on each and still be unusual
as a pair. **Mahalanobis distance** measures how far a point lies from the
centre in units of the data's own spread and correlation. `mahalanobis` returns
the squared distance for every row.

```bio
# The first 50 flowers are setosa: sepal length and width for each.
let setosa = map(range(0, 50), |i| [cm[0][i], cm[1][i]])
let d2 = mahalanobis(setosa)
let far = filter(range(0, 50), |i| d2[i] > qchisq(0.975, 2))
println("largest squared distance " + str(round(max(d2), 2)))
println("flowers beyond the 97.5% chi-square limit: " + str(len(far)))
```

```text
largest squared distance 10.19
flowers beyond the 97.5% chi-square limit: 1
```

One flower in fifty lies beyond the limit, about what chance alone gives at
the 97.5% level, so nothing here needs explaining. For normal data the squared
distances follow a chi-square distribution with as
many degrees of freedom as there are variables, which gives the limit used
here. The same distance underlies **Hotelling's T²** (`hotelling_t2`), the
two-group t-test for several measurements at once. **Classical
multidimensional scaling** (`cmdscale`) goes the other way: given only a table
of distances between items, it lays them out on a map that reproduces those
distances as well as two or three dimensions allow.

## Overfitting: a rule that memorises

A flexible rule can fit the data it was built from very well by fitting their
noise. The only honest test is data the rule has not seen.

Take the 100 versicolor and virginica flowers and only their two sepal
measurements, which separate the species poorly. Put every other flower in a
training set and hold the rest out. The rule: find the `k` training flowers
with the most similar measurements and let them vote. With `k = 1` the rule is
as flexible as it can be: it copies the single nearest training flower. With
`k = 15` it is smoother.

```bio
let flowers = map(range(50, 150), |i| {
    length: cm[0][i], width: cm[1][i], species: species[i]})
let train = map(filter(range(0, 100), |i| i % 2 == 0), |i| flowers[i])
let held_out = map(filter(range(0, 100), |i| i % 2 == 1), |i| flowers[i])
fn gap(a, b) { pow(a.length - b.length, 2) + pow(a.width - b.width, 2) }
fn predict(flower, k) {
    let near = slice(sort_by(train, |t| gap(flower, t)), 0, k)
    let votes = len(filter(near, |t| t.species == "virginica"))
    if 2 * votes > k { "virginica" } else { "versicolor" }
}
fn error(group, k) {
    100.0 * len(filter(group, |f| predict(f, k) != f.species)) / len(group)
}
for k in [1, 15] {
    println("k = " + str(k) + ": training error " + str(error(train, k)) +
            "%, held-out error " + str(error(held_out, k)) + "%")
}
```

```text
k = 1: training error 8.0%, held-out error 46.0%
k = 15: training error 28.0%, held-out error 32.0%
```

**What to notice.** Judged on its own training flowers, the flexible rule looks
excellent: 8% wrong against 28% for the smooth rule. (Each training flower's
nearest neighbour is itself; the four errors are flowers whose two measurements
are identical to those of a training flower of the other species.) On the
held-out flowers the order reverses. The flexible rule is wrong 46% of the
time, close to a coin toss, and the smooth rule 32%. The smooth rule's two
numbers are close together, so its training error was a fair preview. The gap
between 8% and 46% is overfitting. With only 50 held-out flowers these
percentages are rough, but the reversal is the point.

## Honest validation

Every choice learned from data must be learned inside the training data alone.
That includes standardising, filling in missing values, selecting variables,
reducing dimensions and choosing settings such as `k`. Selecting the most
promising variables on all the data and then cross-validating gives an
accuracy that is too good, because the held-out rows helped to choose the
variables.

Use grouped folds when rows share a person or batch, and time-ordered splits
for forecasting. Compare against a simple baseline and report how much
performance varies across folds. External validation asks whether performance
carries over to a new site, time or population; another random split of the
original data cannot answer that.

## Classification results

Accuracy is misleading when one class is rare. Report the full table of
predicted against true classes, with sensitivity, specificity and positive
predictive value, as in
[diagnostic tests and screening decisions](diagnostic-testing-and-screening.md).
Check calibration as well: whether events given a 20% probability happen about
20% of the time. A threshold is a decision that uses costs and prevalence; it
is not something a single score such as AUC can choose.

`confusion_matrix` builds that table from the true and predicted labels, with
the per-class measures beside it:

```bio
let truth = ["sick", "sick", "sick", "sick", "well", "well", "well", "well", "well", "well", "well", "well"]
let called = ["sick", "sick", "well", "well", "well", "well", "well", "well", "well", "well", "well", "sick"]
let result = confusion_matrix(truth, called)
println(result.matrix)
println("accuracy " + str(round(result.accuracy, 3)) + "   kappa " + str(round(result.kappa, 3)))
println("recall for sick " + str(result.per_class[0].recall))
```

```text
Table: 2 rows x 3 cols
 actual | sick  | well 
 <str>  | <int> | <int>
 -------+-------+------
 sick   | 2     | 2    
 well   | 1     | 7    

accuracy 0.75   kappa 0.4
recall for sick 0.5
```

Three calls in four are right, yet half the sick are missed. Kappa, which
discounts the agreement expected from the class sizes alone, is the more
honest single number, and recall for the class that matters is more honest
still.

<div class="plainly">

**Names you will meet.**
**Discriminant analysis (LDA, QDA)**: describes each class by a multivariate
normal distribution and assigns a new case to the most plausible class.
**Support vector machine**: looks for the boundary that separates the classes
with the widest margin.
**Decision tree**: splits the data by a sequence of yes/no rules.
**Random forest**: averages many trees, each grown on a resampled version of
the data.
**Boosting**: builds trees in sequence, each concentrating on the cases the
earlier ones got wrong.

</div>

None of these is automatically better than logistic regression. Compare them
on the same untouched cases, with all preprocessing and tuning inside the
training folds.

Here is that discipline with linear discriminant analysis on the iris
measurements. `lda` fits the rule, `lda_predict` applies it to flowers it has
not seen, and `kfold` deals the 150 flowers into five folds, each held out
once:

```bio
let flowers = rows(cm)
let fitted_to_all = lda(flowers, species)
println("accuracy on the flowers it was fitted to " + str(round(fitted_to_all.accuracy, 3)))

let right = 0
for fold in kfold(150, 5) {
    let rule = lda(map(fold.train, |i| flowers[i]), map(fold.train, |i| species[i]))
    let guess = lda_predict(rule, map(fold.test, |i| flowers[i])).predicted
    right = right + len(filter(range(0, len(guess)), |j| guess[j] == species[fold.test[j]]))
}
println("accuracy on held-out flowers             " + str(round(right / 150.0, 3)))
```

```text
accuracy on the flowers it was fitted to 0.98
accuracy on held-out flowers             0.98
```

The two agree here because the species are well separated and the rule is
simple. The held-out figure is the one to report; the gap between the two
grows with the flexibility of the method and shrinks with the amount of data.

## Explaining a prediction

"Variable importance" has several definitions that can disagree. Plots that
show how the prediction changes with one variable can mislead when predictors
are strongly correlated. An explanation of one prediction describes how the
model behaves near that case, not the biological cause of the outcome. Check
whether the explanation is stable across resamples and across equally accurate
models.

## Many more variables than samples

When variables greatly outnumber independent samples, as with gene expression,
every problem on this page becomes sharper: batch and biology can become
indistinguishable, selected variables are unstable, and a heatmap of variables
chosen for their separation will show separation. This case has its own page,
[high-dimensional biology](high-dimensional-biology.md).

## What to report

State preprocessing, scale, distance, algorithm, tuning, random seeds, split
unit, validation design, performance uncertainty, class prevalence and every
data-dependent choice made before final evaluation.
