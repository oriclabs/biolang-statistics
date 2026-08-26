# Multivariate structure and statistical learning

<div class="plainly">

**Question solved.** How can many related variables be summarised or used for
prediction without mistaking noise for structure?

</div>

## Several outcomes versus many predictors

- MANOVA asks whether groups differ in a joint profile of several outcomes.
- PCA finds directions of large predictor variation without using an outcome.
- Factor analysis proposes latent variables that explain covariance.
- Clustering groups observations by a declared distance and algorithm.
- Supervised learning predicts a known outcome.

These methods answer different questions even when their plots look similar.

## PCA

PCA depends on scale, centring, missing-data handling and influential points.
Standardising gives every variable equal variance weight; leaving original units
lets high-variance variables dominate. Neither is automatically correct.

Loadings describe directions in variable space; scores locate observations.
Component signs are arbitrary, and a two-dimensional plot may show only a
fraction of the total variation. Colouring by an outcome after PCA can suggest
hypotheses but does not validate prediction.

## Latent structure and multivariate maps

- **Factor analysis** posits latent variables that account for covariance among
  observed measurements. Unlike PCA, it separates shared from item-specific
  variance. The factor count, rotation and identification assumptions all
  affect interpretation.
- **Multidimensional scaling (MDS)** places observations so plotted distances
  approximate declared dissimilarities. The result depends on the distance and
  number of dimensions; the axes do not automatically have scientific meaning.
- **Correspondence analysis** maps rows and columns of a contingency table
  using chi-square distance. Apparent proximity must be read relative to the
  table margins and retained inertia.
- **Canonical correlation** finds paired linear combinations with high
  cross-set correlation. It is unstable when variables are numerous relative
  to independent samples and needs validation or regularisation.

An attractive two-dimensional map is a compression. Always report how much
structure was retained and which preprocessing created the geometry.

## Clustering

A clustering result depends on:

- variables and preprocessing
- distance metric
- algorithm
- number/resolution of clusters
- random seed
- density and sample composition

Every algorithm can return clusters even when the data form a continuum.
Inspect stability under resampling and reasonable preprocessing choices, and
validate with external information not used to create the clusters.

## Classification

Accuracy is misleading under class imbalance. Report a confusion matrix and
metrics linked to costs:

- sensitivity/recall
- specificity
- precision/positive predictive value
- false-positive and false-negative rates
- calibration
- ROC and precision-recall curves

A threshold is a decision using costs and prevalence, not a property learned
from AUC alone.

Classical linear or quadratic discriminant analysis models class-specific
multivariate distributions. Support vector machines seek a separating margin.
Decision trees split predictor space into rules; random forests average many
decorrelated trees; boosting builds a sequence that concentrates on earlier
errors. These methods can all solve classification, but they trade
interpretability, smoothness, tuning and data requirements differently.

Do not call a forest automatically superior to logistic regression. Compare
them on the same untouched cases, with all preprocessing and tuning inside the
training folds.

## Explain a prediction carefully

Variable importance can mean split improvement, permutation performance loss or
another algorithm-specific quantity. Partial-dependence plots average model
predictions over a constructed predictor distribution and can be misleading
when predictors are strongly correlated. Local explanation methods describe a
model's behaviour near one case, not the biological cause of that outcome.

Check stability across resamples, calibration by relevant groups and whether
the explanation changes under equally accurate models.

## Overfitting and validation

All learned choices—including normalization, imputation, feature selection,
dimensionality reduction and tuning—must be fitted inside training data. Use
grouped or time-aware folds when rows are dependent.

Compare against a simple baseline and report variability across folds or
repeated splits. External validation asks whether performance transports to a
new site, time or population; it cannot be replaced by another random split of
the original source.

## High-dimensional biology

When features greatly outnumber independent samples:

- regularisation or dimension reduction is essential
- batch and biological group can become indistinguishable
- feature-selection stability matters
- multiple-testing control must match the discovery claim
- validation must split biological units, not technical replicates

Plots such as heatmaps and embeddings are exploratory projections. Their
visible separation is not an unbiased estimate of classification accuracy when
the same data chose features, tuning and colours.

## What to report

State preprocessing, scale, distance, algorithm, tuning, random seeds, split
unit, validation design, performance uncertainty, class prevalence and every
data-dependent choice made before final evaluation.
