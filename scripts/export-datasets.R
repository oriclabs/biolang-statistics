#!/usr/bin/env Rscript
#
# Exports the real datasets the book uses, from R's `datasets` package, into
# packages/statdata/datasets/ as CSV, together with a provenance record for each one.
#
# The book uses real measurements throughout. Every figure and every number a
# chapter prints comes from one of these files, so a reader can recompute the
# result in R, Python or BioLang and get the same answer. Nothing here is
# invented, and nothing is quietly adjusted to make an example tidier.
#
# R's `datasets` package is the source because it is installed with R, its
# help pages carry the original citation, and the values have been stable for
# decades. Where a dataset is a reshaped version of the R object (a contingency
# table flattened to one row per cell, say), the reshaping is recorded below
# and is the only change made.
#
# Run:  Rscript scripts/export-datasets.R
#
# Re-running overwrites the CSVs. They are committed so the book builds without
# R installed; this script is how they are regenerated and checked.

suppressWarnings(suppressMessages(library(datasets)))

out_dir <- file.path("packages", "statdata", "datasets")
dir.create(out_dir, recursive = TRUE, showWarnings = FALSE)

provenance <- list()

record <- function(name, frame, title, source, reshaped = NA_character_) {
  path <- file.path(out_dir, paste0(name, ".csv"))
  write.csv(frame, path, row.names = FALSE, na = "")
  provenance[[name]] <<- list(
    name = name,
    title = title,
    rows = nrow(frame),
    columns = paste(names(frame), collapse = ", "),
    source = source,
    reshaped = reshaped
  )
  cat(sprintf("%-16s %4d rows  %s\n", name, nrow(frame), title))
}

# --- One numeric variable, shape and outliers ------------------------------

record(
  "faithful", faithful,
  "Old Faithful eruption duration and waiting time (minutes)",
  paste(
    "Azzalini, A. and Bowman, A. W. (1990). A look at some data on the Old",
    "Faithful geyser. Applied Statistics 39, 357-365. Via R datasets::faithful."
  )
)

record(
  "morley", morley,
  "Michelson's 1879 speed-of-light measurements (km/s less 299000)",
  paste(
    "Michelson, A. A. (1882). Experimental determination of the velocity of",
    "light. Via R datasets::morley."
  )
)

# --- Two groups ------------------------------------------------------------

# The data behind Student's 1908 t-test paper: extra hours of sleep on two
# drugs, ten patients, each measured on both. `group` is the drug and `ID` the
# patient, so the pairing is preserved.
record(
  "sleep", sleep,
  "Extra hours of sleep on two drugs, ten patients, paired",
  paste(
    "Cushny, A. R. and Peebles, A. R. (1905), used by Student (1908),",
    "The probable error of a mean. Biometrika 6, 1-25. Via R datasets::sleep."
  )
)

record(
  "PlantGrowth", PlantGrowth,
  "Dried plant weight under a control and two treatments",
  "Dobson, A. J. (1983). An Introduction to Statistical Modelling. Via R datasets::PlantGrowth."
)

record(
  "ToothGrowth", ToothGrowth,
  "Guinea pig odontoblast length by vitamin C dose and delivery method",
  "Crampton, E. W. (1947). Journal of Nutrition 33(5), 491-504. Via R datasets::ToothGrowth."
)

record(
  "InsectSprays", InsectSprays,
  "Insect counts on plots treated with six sprays",
  "Beall, G. (1942). Biometrika 32, 243-262. Via R datasets::InsectSprays."
)

record(
  "chickwts", chickwts,
  "Chick weight after six weeks on six feed supplements",
  "Anonymous (1949). Biometrika 36, 269-280. Via R datasets::chickwts."
)

# --- Missing data ----------------------------------------------------------

# Kept exactly as recorded, missing values included: this is the dataset the
# missing-data chapter needs, and removing the gaps would remove the subject.
record(
  "airquality", airquality,
  "Daily air quality in New York, May to September 1973, with missing values",
  "Chambers, J. M. et al. (1983). Graphical Methods for Data Analysis. Via R datasets::airquality."
)

# --- Relationships and regression ------------------------------------------

record(
  "mtcars", cbind(model = rownames(mtcars), mtcars),
  "Fuel consumption and design for 32 cars, 1973-74 Motor Trend",
  "Henderson and Velleman (1981). Biometrics 37, 391-411. Via R datasets::mtcars.",
  reshaped = "row names moved into a 'model' column"
)

record(
  "swiss", cbind(province = rownames(swiss), swiss),
  "Fertility and socio-economic indicators for 47 Swiss provinces, 1888",
  "Mosteller, F. and Tukey, J. W. (1977). Data Analysis and Regression. Via R datasets::swiss.",
  reshaped = "row names moved into a 'province' column"
)

# --- Categorical data and confounding --------------------------------------

# Flattened from a contingency table to one row per cell with a count, which is
# the shape a table-oriented language reads naturally. No counts are changed.
record(
  "titanic", as.data.frame(Titanic),
  "Survival of Titanic passengers and crew by class, sex and age",
  "British Board of Trade (1990) inquiry report. Via R datasets::Titanic.",
  reshaped = "4-way contingency table flattened to one row per cell with Freq"
)

record(
  "berkeley", as.data.frame(UCBAdmissions),
  "Berkeley graduate admissions by department and sex, autumn 1973",
  paste(
    "Bickel, P. J., Hammel, E. A. and O'Connell, J. W. (1975). Sex bias in",
    "graduate admissions: data from Berkeley. Science 187, 398-404.",
    "Via R datasets::UCBAdmissions."
  ),
  reshaped = "3-way contingency table flattened to one row per cell with Freq"
)

record(
  "haireye", as.data.frame(HairEyeColor),
  "Hair and eye colour of statistics students, by sex",
  "Snee, R. D. (1974). The American Statistician 28, 9-12. Via R datasets::HairEyeColor.",
  reshaped = "3-way contingency table flattened to one row per cell with Freq"
)

# --- Multivariate ----------------------------------------------------------

record(
  "iris", iris,
  "Sepal and petal measurements for 150 iris flowers of three species",
  paste(
    "Anderson, E. (1935). The irises of the Gaspe Peninsula; used by Fisher,",
    "R. A. (1936). Annals of Eugenics 7, 179-188. Via R datasets::iris."
  )
)

# --- Constructed, and labelled as such --------------------------------------

# The one dataset here that is not a set of measurements. Anscombe built these
# four x/y pairs so that they share a mean, a variance, a correlation and a
# fitted line while looking nothing alike, to argue that summary statistics
# cannot replace looking at the data. Using it is not a departure from the
# real-data rule: its whole content is the construction, and the book says so
# wherever it appears.
record(
  "anscombe", anscombe,
  "Anscombe's quartet: four constructed x/y pairs with identical summaries",
  paste(
    "Anscombe, F. J. (1973). Graphs in statistical analysis.",
    "The American Statistician 27, 17-21. Via R datasets::anscombe."
  ),
  reshaped = "CONSTRUCTED, not measured -- built to have matching summary statistics"
)

# --- Advanced real-data workshops -----------------------------------------

# These four datasets support complete advanced workshops. They are kept out
# of the foundation path because the design, missingness and interpretation
# require survival, diagnostic, reliability or meta-analytic reasoning.
if (!requireNamespace("survival", quietly = TRUE)) {
  stop("the recommended R package 'survival' is required to export lung.csv")
}
lung <- survival::lung
lung$event <- as.integer(lung$status == 2)
lung$sex <- ifelse(lung$sex == 1, "male", "female")
lung$status <- NULL
record(
  "lung", lung,
  "Survival of 228 patients with advanced lung cancer",
  paste(
    "Loprinzi, C. L. et al. (1994). Prospective evaluation of prognostic",
    "variables from patient-completed questionnaires. Journal of Clinical",
    "Oncology 12(3), 601-607. Via survival::lung."
  ),
  reshaped = "status 1/2 recoded to event 0/1; sex 1/2 labelled female/male"
)

if (!requireNamespace("MASS", quietly = TRUE)) {
  stop("the recommended R package 'MASS' is required to export biopsy and coop")
}
biopsy <- MASS::biopsy
names(biopsy) <- c(
  "id", "clump_thickness", "cell_size_uniformity", "cell_shape_uniformity",
  "marginal_adhesion", "single_epithelial_size", "bare_nuclei",
  "bland_chromatin", "normal_nucleoli", "mitoses", "class"
)
biopsy$class <- as.character(biopsy$class)
record(
  "biopsy", biopsy,
  "Wisconsin breast-cancer cytology measurements and benign/malignant class",
  paste(
    "Wolberg, W. H. and Mangasarian, O. L. (1990). Multisurface method of",
    "pattern separation for medical diagnosis applied to breast cytology.",
    "PNAS 87, 9193-9196. UCI dataset DOI 10.24432/C5HP4Z; via MASS::biopsy."
  ),
  reshaped = "descriptive column names added; class kept as benign/malignant"
)

coop <- MASS::coop
names(coop) <- c("laboratory", "specimen", "batch", "concentration")
record(
  "coop", coop,
  "Co-operative analytical-chemistry trial across laboratories and specimens",
  paste(
    "Analytical Methods Committee (1987). Recommendations for the conduct",
    "and interpretation of co-operative trials. The Analyst 112, 679-686.",
    "Via MASS::coop."
  ),
  reshaped = "columns renamed descriptively; observations unchanged"
)

# The 13 trial-level 2x2 tables commonly distributed as dat.bcg (now
# dat.colditz1994). Values are written here so regeneration does not depend on
# an optional meta-analysis package.
bcg <- data.frame(
  trial = 1:13,
  author = c(
    "Aronson", "Ferguson and Simes", "Rosenthal et al.",
    "Hart and Sutherland", "Frimodt-Moller et al.", "Stein and Aronson",
    "Vandiviere et al.", "TPT Madras", "Coetzee and Berjak",
    "Rosenthal et al.", "Comstock et al.", "Comstock and Webster",
    "Comstock et al."
  ),
  year = c(1948, 1949, 1960, 1977, 1973, 1953, 1973, 1980, 1968, 1961, 1974, 1969, 1976),
  treated_cases = c(4, 6, 3, 62, 33, 180, 8, 505, 29, 17, 186, 5, 27),
  treated_non_cases = c(119, 300, 228, 13536, 5036, 1361, 2537, 87886, 7470, 1699, 50448, 2493, 16886),
  control_cases = c(11, 29, 11, 248, 47, 372, 10, 499, 45, 65, 141, 3, 29),
  control_non_cases = c(128, 274, 209, 12619, 5761, 1079, 619, 87892, 7232, 1600, 27197, 2338, 17825)
)
record(
  "bcg", bcg,
  "Thirteen trials of BCG vaccination against tuberculosis",
  paste(
    "Colditz, G. A. et al. (1994). Efficacy of BCG vaccine in the prevention",
    "of tuberculosis. JAMA 271, 698-702. Trial table distributed as",
    "metafor::dat.colditz1994 (formerly dat.bcg)."
  ),
  reshaped = "published trial 2x2 counts given descriptive column names"
)

# --- Provenance record -----------------------------------------------------

lines <- c(
  "# Dataset provenance",
  "",
  "Every dataset the book uses, where it came from, and any reshaping applied.",
  "Regenerate with `Rscript scripts/export-datasets.R`.",
  "",
  sprintf("Exported %s with %s.", format(Sys.Date()), R.version.string),
  "",
  "| File | Rows | Contents | Source | Reshaping |",
  "|---|---:|---|---|---|"
)
for (p in provenance) {
  lines <- c(lines, sprintf(
    "| `%s.csv` | %d | %s | %s | %s |",
    p$name, p$rows, p$title, p$source,
    ifelse(is.na(p$reshaped), "none", p$reshaped)
  ))
}
writeLines(lines, file.path("packages", "statdata", "PROVENANCE.md"))

cat(sprintf("\n%d datasets written to %s\n", length(provenance), out_dir))
cat("provenance written to data/PROVENANCE.md\n")
