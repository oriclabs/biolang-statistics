# Sources and further reading

The prose, examples and figures in this book are original. These references
support the concepts, datasets and reporting standards; they are places to
check details, not material reproduced into the book.

## Statistical thinking and modelling

- Altman, D. G. (1991). *Practical Statistics for Medical Research*. Chapman & Hall.
- Anscombe, F. J. (1973). Graphs in statistical analysis. *The American
  Statistician*, 27, 17–21.
- Benjamini, Y. and Hochberg, Y. (1995). Controlling the false discovery rate:
  a practical and powerful approach to multiple testing. *Journal of the Royal
  Statistical Society B*, 57, 289–300.
- Bickel, P. J., Hammel, E. A. and O'Connell, J. W. (1975). Sex bias in
  graduate admissions: data from Berkeley. *Science*, 187, 398–404.
- Bland, J. M. and Altman, D. G. (1986). Statistical methods for assessing
  agreement between two methods of clinical measurement. *The Lancet*, 327,
  307–310.
- Borenstein, M., Hedges, L. V., Higgins, J. P. T. and Rothstein, H. R. (2009).
  *Introduction to Meta-Analysis*. Wiley.
- Cohen, J. (1960). A coefficient of agreement for nominal scales. *Educational
  and Psychological Measurement*, 20, 37–46.
- Cohen, J. (1988). *Statistical Power Analysis for the Behavioral Sciences*,
  2nd ed. Lawrence Erlbaum Associates.
- Cox, D. R. (1972). Regression models and life-tables. *Journal of the Royal
  Statistical Society B*, 34, 187–220.
- DerSimonian, R. and Laird, N. (1986). Meta-analysis in clinical trials.
  *Controlled Clinical Trials*, 7, 177–188.
- Efron, B. and Tibshirani, R. J. (1993). *An Introduction to the Bootstrap*.
  Chapman & Hall/CRC.
- Gelman, A., Hill, J. and Vehtari, A. (2020). *Regression and Other Stories*.
  Cambridge University Press.
- Harrell, F. E. (2015). *Regression Modeling Strategies*, 2nd ed. Springer.
- Hernán, M. A. and Robins, J. M. (2020). *Causal Inference: What If*.
  Chapman & Hall/CRC.
- James, G., Witten, D., Hastie, T. and Tibshirani, R. (2021). *An Introduction
  to Statistical Learning*, 2nd ed. Springer.
- Kaplan, E. L. and Meier, P. (1958). Nonparametric estimation from incomplete
  observations. *Journal of the American Statistical Association*, 53, 457–481.
- Little, R. J. A. and Rubin, D. B. (2019). *Statistical Analysis with Missing
  Data*, 3rd ed. Wiley.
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

