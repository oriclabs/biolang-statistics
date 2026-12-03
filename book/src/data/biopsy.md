# biopsy

Wisconsin breast-cancer cytology measurements and benign/malignant class

**699 rows, 11 columns.** 16 missing values, kept as recorded.

```bio,norun
import "statdata" as data

let biopsy = data.load("biopsy")
```

**Used in:** [Workshop 14: choosing a diagnostic threshold](../workshops/w14-real-diagnostic.md), [Model diagnostics and comparison](../advanced/model-diagnostics-and-comparison.md), [Regression, interactions and generalised models](../advanced/regression-and-glms.md).

## Columns

| Column | What it records | Unit | Type | Range or values | Missing |
|---|---|---|---|---|---:|
| `id` | Sample code number; a few numbers occur more than once | — | code | 61634 to 13454352 | 0 |
| `clump_thickness` | Clump thickness | score, 1 to 10 | number | 1 to 10, mean 4.418 | 0 |
| `cell_size_uniformity` | Uniformity of cell size | score, 1 to 10 | number | 1 to 10, mean 3.134 | 0 |
| `cell_shape_uniformity` | Uniformity of cell shape | score, 1 to 10 | number | 1 to 10, mean 3.207 | 0 |
| `marginal_adhesion` | Marginal adhesion | score, 1 to 10 | number | 1 to 10, mean 2.807 | 0 |
| `single_epithelial_size` | Single epithelial cell size | score, 1 to 10 | number | 1 to 10, mean 3.216 | 0 |
| `bare_nuclei` | Bare nuclei; the only column with missing values | score, 1 to 10 | number | 1 to 10, mean 3.545 | 16 |
| `bland_chromatin` | Bland chromatin | score, 1 to 10 | number | 1 to 10, mean 3.438 | 0 |
| `normal_nucleoli` | Normal nucleoli | score, 1 to 10 | number | 1 to 10, mean 2.867 | 0 |
| `mitoses` | Mitoses | score, 1 to 10 | number | 1 to 10, mean 1.589 | 0 |
| `class` | Reference diagnosis of the sample | — | category | `benign`, `malignant` | 0 |

A *code* is a number used as a label, such as a patient number or a month, so
no mean is given for it.

## First rows

| id | clump_thickness | cell_size_uniformity | cell_shape_uniformity | marginal_adhesion | single_epithelial_size | bare_nuclei | bland_chromatin | normal_nucleoli | mitoses | class |
|---|---|---|---|---|---|---|---|---|---|---|
| 1000025 | 5 | 1 | 1 | 1 | 2 | 1 | 3 | 1 | 1 | benign |
| 1002945 | 5 | 4 | 4 | 5 | 7 | 10 | 3 | 2 | 1 | benign |
| 1015425 | 3 | 1 | 1 | 1 | 2 | 2 | 3 | 1 | 1 | benign |
| 1016277 | 6 | 8 | 8 | 1 | 3 | 4 | 3 | 7 | 1 | benign |
| 1017023 | 4 | 1 | 1 | 3 | 2 | 1 | 3 | 1 | 1 | benign |

## Source

Wolberg, W. H. and Mangasarian, O. L. (1990). Multisurface method of pattern separation for medical diagnosis applied to breast cytology. PNAS 87, 9193-9196. UCI dataset DOI 10.24432/C5HP4Z; via MASS::biopsy.

**Reshaped:** descriptive column names added; class kept as benign/malignant. Nothing else was changed.
