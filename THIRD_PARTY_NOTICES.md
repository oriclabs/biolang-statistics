# Third-party data notices

The MIT licence in this repository covers the original BioLang code, book
prose, build scripts and original figures. It does not claim ownership of or
relicense third-party datasets.

Most CSV files under `packages/statdata/datasets/` are exports of datasets
distributed with R's `datasets` package. The advanced workshops additionally
use `survival::lung`, `MASS::biopsy`, `MASS::coop`, and the published
trial-level table commonly distributed as `metafor::dat.colditz1994`. The
Wisconsin breast-cancer dataset is provided by UCI under CC BY 4.0 (DOI
10.24432/C5HP4Z). Each dataset page and
`packages/statdata/PROVENANCE.md` identify the original publication, the R
dataset through which it was obtained, and any reshaping performed here.

Anyone redistributing the datasets independently should review the terms and
citation requirements of the corresponding source. Removing a CSV does not
affect the MIT licence of the surrounding BioLang code or book text.
