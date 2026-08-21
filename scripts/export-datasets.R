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
