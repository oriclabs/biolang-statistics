# High-dimensional biology

<div class="plainly">

**In one sentence.** Omics data repeats familiar problems at large scale:
counts need an appropriate noise model, thousands of tests need multiplicity
control, and the experimental unit is still the donor rather than the number of
cells or reads.

</div>

## Start with the matrix and the unit

Write down what rows and columns represent. In bulk RNA-seq, columns are usually
samples and rows genes. In single-cell data, columns may be cells, but treatment
was often assigned to donors. Thousands of cells from three donors do not make
three thousand independent treatment replicates.

Inspect library size, detected features, missingness or zeros, sample metadata,
and obvious technical groupings before reducing dimensions. Quality filters
should follow measurement biology and be reported, not tuned until a preferred
cluster picture appears.

## Counts, normalisation and transformation

Sequencing counts depend on both abundance and sampling depth. Dividing by a
library-size factor addresses depth; it does not automatically correct gene
length, composition bias, batch effects or biological confounding. For formal
differential analysis, use a count model such as the negative binomial rather
than treating transformed counts as ordinary measurements without checking.

Log-like and variance-stabilising transformations are useful for visualisation,
distances and dimension reduction because they reduce the dominance of the
largest counts. They do not erase the need to record which scale each result
uses.

## Thousands of simultaneous questions

At a 0.05 threshold, thousands of null tests will produce many small p-values
by chance. Control the false discovery rate, report adjusted p-values, and pair
them with effect size and expression strength. A tiny adjusted p-value for a
negligible fold change can be statistically convincing and biologically
unimportant.

Feature selection, PCA, neighbours and clustering are exploratory steps. A
cluster is an algorithmic partition whose stability depends on features,
distance, graph construction and resolution; it is not automatically a cell
type. Validate it with known biology, held-out data, alternative settings and,
where possible, independent experiments.

## Differential expression is a model, not a ranked spreadsheet

For bulk RNA-seq, model counts with library-size normalisation and an appropriate
mean-variance relationship. Include the experimental design, batches and paired
or blocked structure. Report log fold change, uncertainty, abundance and FDR;
do not rank solely by adjusted p-value.

For single-cell differential expression, cells from the same donor are not
independent subjects. Aggregate or model donor-level replication where the
scientific treatment was assigned to donors. Cell-level tests can be useful for
describing a cell population but should not manufacture treatment replication.

## Pathways and enrichment

Over-representation analysis depends on the selected-gene threshold and the
tested background universe. Ranked-set methods avoid one hard cutoff but still
depend on gene correlation, annotation overlap and the ranking statistic.
Pathway p-values are not independent biological confirmations. Show the genes
driving each result, effect directions and sensitivity to background and
database choice.

## GWAS and population structure

Genome-wide association needs sample and variant quality control, ancestry and
relatedness handling, multiplicity control, effect estimates and independent
replication. A genomic-inflation statistic can reflect confounding,
polygenicity or both; use diagnostic plots and an appropriate mixed or
structure-aware model rather than applying one correction mechanically.

Association loci can contain many correlated variants. Fine mapping expresses
uncertainty among candidates; it does not identify a causal gene without
additional evidence.

## Relative abundance and compositional assays

Microbiome proportions and some normalised omics measurements are constrained
by a total. A feature can appear to decrease because another increased. Preserve
counts and sampling depth where relevant, use log-ratio or count models suited
to the target, document zero handling, and validate findings with absolute
measurements when the claim is absolute abundance.

## A defensible order

1. Define samples, donors, batches and experimental groups.
2. Check raw quality and the consequences of filtering.
3. Normalise for the stated purpose.
4. Explore samples before features; detect swaps and batch structure.
5. Fit models at the correct replication level.
6. Adjust for multiplicity and report effect sizes.
7. Validate clusters, markers or predictive signatures outside the data used
   to discover them.

Scaling before PCA, the instability of clusters and the need to keep every
data-dependent choice inside the training data are shown with worked examples
in [multivariate structure and statistical learning](multivariate-and-learning.md).

These ideas connect directly to BioLang's dedicated workflow libraries. This
book supplies the statistical reasoning; workflow documentation should supply
the assay-specific defaults and provenance.
