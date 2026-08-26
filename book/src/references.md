# Sources and further reading

The prose, examples and figures in this book are original. These references
support the concepts, datasets and reporting standards; they are places to
check details, not material reproduced into the book.

## Statistical thinking and modelling

- Altman, D. G. (1991). *Practical Statistics for Medical Research*. Chapman & Hall.
- Bland, J. M. and Altman, D. G. (1986). Statistical methods for assessing
  agreement between two methods of clinical measurement. *The Lancet*, 327,
  307–310.
- Cox, D. R. (1972). Regression models and life-tables. *Journal of the Royal
  Statistical Society B*, 34, 187–220.
- Efron, B. and Tibshirani, R. J. (1993). *An Introduction to the Bootstrap*.
  Chapman & Hall/CRC.
- Gelman, A., Hill, J. and Vehtari, A. (2020). *Regression and Other Stories*.
  Cambridge University Press.
- Harrell, F. E. (2015). *Regression Modeling Strategies*, 2nd ed. Springer.
- Hernán, M. A. and Robins, J. M. (2020). *Causal Inference: What If*.
  Chapman & Hall/CRC.
- McElreath, R. (2020). *Statistical Rethinking*, 2nd ed. CRC Press.
- Stewart, A. (2016). *Basic Statistics and Epidemiology: A Practical Guide*,
  4th ed. CRC Press.

## Interpretation and reporting

- Wasserstein, R. L. and Lazar, N. A. (2016). The ASA statement on p-values:
  context, process, and purpose. *The American Statistician*, 70, 129–133.
  [ASA statement PDF](https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf).
- Lang, T. A. and Altman, D. G. (2013). Basic statistical reporting for
  articles published in biomedical journals: the SAMPL guidelines.
  [EQUATOR copy](https://www.equator-network.org/wp-content/uploads/2013/07/SAMPL-Guidelines-6-27-13.pdf).
- [EQUATOR reporting-guideline library](https://www.equator-network.org/library/)
  for CONSORT, STROBE, STARD, TRIPOD, PRISMA and their extensions.

## Datasets used in advanced workshops

- Loprinzi, C. L. et al. (1994). Prospective evaluation of prognostic variables
  from patient-completed questionnaires. *Journal of Clinical Oncology*, 12,
  601–607. [Dataset documentation](https://stat.ethz.ch/R-manual/R-devel/library/survival/help/lung.html).
- Wolberg, W. H. and Mangasarian, O. L. (1990). Multisurface method of pattern
  separation for medical diagnosis applied to breast cytology. *PNAS*, 87,
  9193–9196. [UCI dataset DOI 10.24432/C5HP4Z](https://archive.ics.uci.edu/ml/datasets/Breast%2BCancer%2BWisconsin%2B%2528Original%2529).
- Analytical Methods Committee (1987). Recommendations for the conduct and
  interpretation of co-operative trials. *The Analyst*, 112, 679–686.
  [MASS dataset documentation](https://stat.ethz.ch/CRAN/web/packages/MASS/MASS.pdf).
- Colditz, G. A. et al. (1994). Efficacy of BCG vaccine in the prevention of
  tuberculosis. *JAMA*, 271, 698–702. See the
  [`metafor` documentation](https://wviechtb.github.io/metafor/) for the
  trial-level table and analysis context.

## Reproducibility

Exact dataset citations and transformations are kept beside the files in
`packages/statdata/PROVENANCE.md`. The [validation page](appendix-validation.md)
explains which quantities are recomputed independently in R. A citation does
not make an analysis correct; it makes its source inspectable.

