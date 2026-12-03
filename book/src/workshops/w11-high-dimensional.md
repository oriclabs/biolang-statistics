# Workshop 11: genomics and single-cell studies

<div class="plainly">

**Design studio.** High-dimensional biology combines a measurement pipeline,
thousands of simultaneous questions and strong opportunities for leakage. The
workflow must be validated as a sequence, not only as a final p-value.

</div>

**Who this is for:** readers who work with gene-expression or single-cell
data, or are about to. It assumes you know what those experiments measure. If
you do not, the only part you need is the small example in section 4 on
adjusting many p-values, which uses nothing beyond chapters 12 and 13.

**Read first:** [chapter 12](../ch12-tests-and-p-values.md) for p-values,
[chapter 13](../ch13-comparing-groups.md) for the problem of many comparisons,
then [high-dimensional biology](../advanced/high-dimensional-biology.md).

**New words on this page:** *batch* (samples processed together), *library*
(the prepared material from one sample that goes into the sequencer),
*normalisation* (rescaling so that samples measured at different depths can be
compared), *dimensional reduction* (summarising thousands of measurements per
cell in a few numbers), *biological replicate* (a separate donor or animal, as
opposed to a repeat measurement of the same one), *false discovery rate* (the
expected share of false alarms among the results called findings) and
*leakage* (information from the test data reaching choices made during
training). See also the [glossary](../appendix-glossary.md).

## 1. Briefing

Two common goals are:

- find genes associated with a condition;
- discover and annotate cell populations in a single-cell experiment.

Rows, columns and replicates mean different things in these two settings, but
both require the biological unit to remain distinct from the measurement unit.

## 2. Units and design

For bulk expression, thousands of genes from one patient do not create
thousands of independent patients. For single-cell data, thousands of cells
from one donor do not replace biological replication across donors.

Record donor, sample, batch, library, condition and processing order. Balance
conditions across batches whenever possible; normalisation cannot separate a
treatment perfectly confounded with batch.

## 3. Look first

Inspect library size, detected features, zeros, mitochondrial or other QC
fractions, sample/batch distributions and relationships among QC measures.
Colour dimensional reductions by technical variables before interpreting
biological clusters.

## 4. Analyse without leaking information

A defensible sequence is:

1. preserve raw counts and metadata;
2. define QC rules with reasons and show sensitivity to disputed thresholds;
3. normalise using a model appropriate to count depth and composition;
4. choose variable features without using held-out outcome information;
5. fit dimensional reduction on training/reference data where prediction is intended;
6. construct neighbours and clusters with recorded parameters and random seed;
7. test differential signals using the biological replicate as the inferential unit;
8. adjust the declared family of tests for false discovery rate;
9. validate cell labels with independent markers, references or experiments;
10. record software, backend and all nondeterministic settings.

For a small multiplicity demonstration:

```bio
let raw_p = [0.0004, 0.003, 0.012, 0.031, 0.049, 0.2]
println("raw " + str(raw_p))
println("BH  " + str(map(p_adjust(raw_p, "bh"), |p| round(p, 4))))
```

```text
raw [0.0004, 0.003, 0.012, 0.031, 0.049, 0.2]
BH  [0.0024, 0.009, 0.024, 0.0465, 0.0588, 0.2]
```

Read the BH line like this: an adjusted value of 0.0465 means that calling
that test and every test with a smaller p-value a finding keeps the expected
share of false alarms among those findings at about 4.65% or less.

The fifth raw p-value is below 0.05 but its adjusted value is not. The adjustment
does not “ruin” a finding; it accounts for the fact that the finding was chosen
from a family of opportunities.

## 5. Decision

Treat clusters and marker lists as generated hypotheses until they reproduce
across donors, batches, parameter perturbations or an independent measurement.
Do not report cell count as the sample size for a donor-level treatment claim.

## 6. Challenge the conclusion

- Would the cluster survive a reasonable neighbour/resolution change?
- Is separation driven by depth, batch, cell cycle or stress?
- Was annotation evaluated using the same markers used to discover the cluster?
- Were donors split across training and validation, or only cells?
- Does the adjusted testing family match the set of opportunities actually searched?

## 7. Report

> Quality control, normalisation, feature selection, reduction and clustering
> were recorded as one reproducible pipeline. Inferential comparisons used
> biological replicates rather than treating cells as independent subjects,
> and marker tests controlled the declared false-discovery family. Cluster
> interpretation remained conditional on technical and biological validation.

Continue with [high-dimensional biology](../advanced/high-dimensional-biology.md)
and [multivariate learning](../advanced/multivariate-and-learning.md).
