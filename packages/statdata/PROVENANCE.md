# Dataset provenance

Every dataset the book uses, where it came from, and any reshaping applied.
Regenerate with `Rscript scripts/export-datasets.R`.

Exported 2026-08-22 with R version 4.5.2 (2025-10-31 ucrt).

| File | Rows | Contents | Source | Reshaping |
|---|---:|---|---|---|
| `faithful.csv` | 272 | Old Faithful eruption duration and waiting time (minutes) | Azzalini, A. and Bowman, A. W. (1990). A look at some data on the Old Faithful geyser. Applied Statistics 39, 357-365. Via R datasets::faithful. | none |
| `morley.csv` | 100 | Michelson's 1879 speed-of-light measurements (km/s less 299000) | Michelson, A. A. (1882). Experimental determination of the velocity of light. Via R datasets::morley. | none |
| `sleep.csv` | 20 | Extra hours of sleep on two drugs, ten patients, paired | Cushny, A. R. and Peebles, A. R. (1905), used by Student (1908), The probable error of a mean. Biometrika 6, 1-25. Via R datasets::sleep. | none |
| `PlantGrowth.csv` | 30 | Dried plant weight under a control and two treatments | Dobson, A. J. (1983). An Introduction to Statistical Modelling. Via R datasets::PlantGrowth. | none |
| `ToothGrowth.csv` | 60 | Guinea pig odontoblast length by vitamin C dose and delivery method | Crampton, E. W. (1947). Journal of Nutrition 33(5), 491-504. Via R datasets::ToothGrowth. | none |
| `InsectSprays.csv` | 72 | Insect counts on plots treated with six sprays | Beall, G. (1942). Biometrika 32, 243-262. Via R datasets::InsectSprays. | none |
| `chickwts.csv` | 71 | Chick weight after six weeks on six feed supplements | Anonymous (1949). Biometrika 36, 269-280. Via R datasets::chickwts. | none |
| `airquality.csv` | 153 | Daily air quality in New York, May to September 1973, with missing values | Chambers, J. M. et al. (1983). Graphical Methods for Data Analysis. Via R datasets::airquality. | none |
| `mtcars.csv` | 32 | Fuel consumption and design for 32 cars, 1973-74 Motor Trend | Henderson and Velleman (1981). Biometrics 37, 391-411. Via R datasets::mtcars. | row names moved into a 'model' column |
| `swiss.csv` | 47 | Fertility and socio-economic indicators for 47 Swiss provinces, 1888 | Mosteller, F. and Tukey, J. W. (1977). Data Analysis and Regression. Via R datasets::swiss. | row names moved into a 'province' column |
| `titanic.csv` | 32 | Survival of Titanic passengers and crew by class, sex and age | British Board of Trade (1990) inquiry report. Via R datasets::Titanic. | 4-way contingency table flattened to one row per cell with Freq |
| `berkeley.csv` | 24 | Berkeley graduate admissions by department and sex, autumn 1973 | Bickel, P. J., Hammel, E. A. and O'Connell, J. W. (1975). Sex bias in graduate admissions: data from Berkeley. Science 187, 398-404. Via R datasets::UCBAdmissions. | 3-way contingency table flattened to one row per cell with Freq |
| `haireye.csv` | 32 | Hair and eye colour of statistics students, by sex | Snee, R. D. (1974). The American Statistician 28, 9-12. Via R datasets::HairEyeColor. | 3-way contingency table flattened to one row per cell with Freq |
| `iris.csv` | 150 | Sepal and petal measurements for 150 iris flowers of three species | Anderson, E. (1935). The irises of the Gaspe Peninsula; used by Fisher, R. A. (1936). Annals of Eugenics 7, 179-188. Via R datasets::iris. | none |
| `anscombe.csv` | 11 | Anscombe's quartet: four constructed x/y pairs with identical summaries | Anscombe, F. J. (1973). Graphs in statistical analysis. The American Statistician 27, 17-21. Via R datasets::anscombe. | CONSTRUCTED, not measured -- built to have matching summary statistics |
| `lung.csv` | 228 | Survival of 228 patients with advanced lung cancer | Loprinzi, C. L. et al. (1994). Prospective evaluation of prognostic variables from patient-completed questionnaires. Journal of Clinical Oncology 12(3), 601-607. Via survival::lung. | status 1/2 recoded to event 0/1; sex 1/2 labelled female/male |
| `biopsy.csv` | 699 | Wisconsin breast-cancer cytology measurements and benign/malignant class | Wolberg, W. H. and Mangasarian, O. L. (1990). Multisurface method of pattern separation for medical diagnosis applied to breast cytology. PNAS 87, 9193-9196. UCI dataset DOI 10.24432/C5HP4Z; via MASS::biopsy. | descriptive column names added; class kept as benign/malignant |
| `coop.csv` | 252 | Co-operative analytical-chemistry trial across laboratories and specimens | Analytical Methods Committee (1987). Recommendations for the conduct and interpretation of co-operative trials. The Analyst 112, 679-686. Via MASS::coop. | columns renamed descriptively; observations unchanged |
| `bcg.csv` | 13 | Thirteen trials of BCG vaccination against tuberculosis | Colditz, G. A. et al. (1994). Efficacy of BCG vaccine in the prevention of tuberculosis. JAMA 271, 698-702. Trial table distributed as metafor::dat.colditz1994 (formerly dat.bcg). | published trial 2x2 counts given descriptive column names |
