# coop

Co-operative analytical-chemistry trial across laboratories and specimens

**252 rows, 4 columns.** No missing values.

```bio,norun
import "statdata" as data

let coop = data.load("coop")
```

**Used in:** [Workshop 15: agreement between laboratories](../workshops/w15-real-agreement.md).

## Columns

| Column | What it records | Unit | Type | Range or values | Missing |
|---|---|---|---|---|---:|
| `laboratory` | Laboratory that made the analysis, `L1` to `L6` | — | category | `L1`, `L2`, `L3`, `L4`, `L5`, `L6` | 0 |
| `specimen` | Specimen analysed, `S1` to `S7` | — | category | 7 distinct values | 0 |
| `batch` | Batch, `B1` to `B3`, within each laboratory and specimen; each batch was analysed twice | — | category | `B1`, `B2`, `B3` | 0 |
| `concentration` | Measured concentration of the analyte, which the source does not name | grams per kilogram | number | 0.11 to 9.9, mean 1.922 | 0 |

## First rows

| laboratory | specimen | batch | concentration |
|---|---|---|---|
| L1 | S1 | B1 | 0.29 |
| L1 | S1 | B1 | 0.33 |
| L1 | S1 | B2 | 0.33 |
| L1 | S1 | B2 | 0.32 |
| L1 | S1 | B3 | 0.34 |

## Source

Analytical Methods Committee (1987). Recommendations for the conduct and interpretation of co-operative trials. The Analyst 112, 679-686. Via MASS::coop.

**Reshaped:** columns renamed descriptively; observations unchanged. Nothing else was changed.
