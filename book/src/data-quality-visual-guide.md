# Visual guide: spotting problems before analysis

<div class="plainly">

**In one sentence.** Data cleaning is not making inconvenient observations
disappear; it is discovering how the recorded table differs from the process
you intended to measure.

</div>

<div class="first-look">

**Start here — no maths.**

- **Everyday question:** What could make these values misleading before any test is run?
- **Look first:** Rows, units, types, ranges, repeated IDs, missingness, time and batches.
- **Useful answer:** A documented distinction between errors, real extremes and design features.
- **It cannot do:** Recover information that was never measured or identify every error automatically.

</div>

<div class="plainly">

**First time through.** Read down to the heading *MCAR, MAR and MNAR in plain
language* and move on to chapter 4. Everything after it is reference, for when
you meet a data-cleaning word you have not been taught yet — imputation, batch
effect, censoring, winsorisation.

</div>

## Start with what one row means

Before inspecting values, identify:

- one row's unit
- the independently sampled or assigned unit
- repeated measurements
- cluster or batch identifiers
- outcome, predictor, treatment and adjustment roles
- measurement units and valid ranges
- missing-value codes

If 600 rows come from 20 patients measured 30 times, the table has 600
measurements but not 600 independent patients. This structural error cannot be
found from a histogram of the outcome.

## A first-pass problem map

<figure class="bl-figure">

{{#include ../../figures/out/data-quality-clues.svg}}

<figcaption><span class="bl-figure-number">Figure Q.1.</span> Common clues
that summaries hide: impossible values, unit mixtures, duplicated subjects,
rounded heaps, batch shifts, detection limits and patterned missingness. Each
clue triggers a question; none is an automatic deletion rule.</figcaption>
</figure>

## Structural checks

| Check | Visible clue | Why it matters | Action |
|---|---|---|---|
| Duplicate row | Identical ID, time and values | Can double-count evidence | Trace import/join history; remove only confirmed duplicate records |
| Duplicate subject | Same ID appears unexpectedly | May be a real repeat or accidental merge | Compare dates, sample IDs and protocol |
| Wrong row unit | Many rows per experimental unit | Pseudoreplication | Preserve grouping and use a dependent-data design |
| Broken join | Sudden row multiplication or mismatched fields | Creates combinations that never existed | Check key uniqueness before and after every join |
| Missing identifier | Measurements cannot be linked to units | Pairing and provenance are lost | Recover from source or limit the analysis |
| Impossible time order | Follow-up before baseline | Date parsing, time zone or label error | Verify original timestamps |

Always record counts before and after reshaping, filtering and joining. A
pipeline that silently changes 1,000 patients into 1,087 rows needs an
explanation before it needs a model.

## Type, range and unit checks

### Numbers stored as text

Values such as `"0.001"`, `"<5"`, `"NA"` and `"5 mg"` are not one clean numeric
column. Parsing everything to `nil` hides the problem; blindly stripping text
can turn “<5” into an observed 5.

### Impossible and improbable values

An impossible value violates the measurement definition: negative age, oxygen
saturation above 100%, or a category outside the codebook. An improbable value
is merely unusual. Verify both, but do not delete a real rare case because a
box plot flagged it.

### Mixed units

A two-hump distribution may represent centimetres mixed with inches rather
than two biological populations. Unit problems often create ratios near 2.54,
1,000 or 60. Plot by source, instrument, site and date.

### Rounding and heaping

Spikes at multiples of 5 or 10 suggest rounding, recall or data-entry
preference. Rounding reduces apparent resolution and creates ties; it does not
automatically make a measurement invalid.

## Missingness is a pattern, not one percentage

<figure class="bl-figure">

{{#include ../../figures/out/missingness-patterns.svg}}

<figcaption><span class="bl-figure-number">Figure Q.2.</span> The same overall
missing percentage can mean isolated accidental gaps, a variable absent for one
site, dropout after worsening health, or a whole instrument batch failure. The
pattern determines the threat and the repair.</figcaption>
</figure>

### MCAR, MAR and MNAR in plain language

- **MCAR—missing completely at random:** after considering nothing else,
  missingness is unrelated to observed or missing values. This is strong and
  uncommon.
- **MAR—missing at random given observed information:** missingness can depend
  on recorded variables, such as age or treatment, but not on the unobserved
  value after conditioning on them.
- **MNAR—missing not at random:** missingness still depends on the unseen value,
  such as patients with severe symptoms being less likely to return even after
  measured predictors are considered.

These labels describe assumptions, not diagnoses returned by a test. Plot
missingness against treatment, site, time and observed outcomes. Record the
reason when the collection process supplies it.

### Analysis choices

| Choice | When it may be defensible | Limitation |
|---|---|---|
| Complete-case analysis | Missingness is plausibly unrelated to the outcome after model variables, and enough complete units remain | Loses information and can be biased |
| Single simple fill | Display or explicitly limited preprocessing | Treats guessed values as certain; generally poor for inference |
| Multiple imputation | A defensible model can represent uncertainty under an MAR-type assumption | Depends on included variables and imputation model |
| Weighting for response | Response probabilities can be estimated from observed data | Sensitive to model and extreme weights |
| Sensitivity analysis | MNAR mechanisms are plausible | Requires a meaningful range of departures, not one arbitrary scenario |

## Zeros require provenance

A zero can mean:

- truly none
- below detection
- instrument did not run
- missing value encoded as zero
- structural impossibility
- ordinary count-process zero

These meanings lead to different models. Keep the raw field and a separate
quality/status field rather than replacing every special value with the same
number.

## Batch, instrument and time drift

A batch effect is a systematic difference associated with laboratory run,
machine, operator, plate, centre or processing date. It can mimic treatment if
treatment and batch are aligned.

Useful views include:

- outcome by batch
- control samples over run order
- per-batch distributions
- principal-component or heatmap patterns coloured by batch
- missingness by batch
- treatment-by-batch table

Normalization can reduce known technical effects, but it cannot separate
treatment from batch when every control was processed on Monday and every
treatment on Tuesday. That is a design failure.

## Measurement validity, reliability and calibration

- **Validity:** does the measurement represent the intended quantity?
- **Reliability:** would repeated measurement give a similar result?
- **Calibration:** does the numeric scale agree with a trusted reference?
- **Agreement:** are two methods close enough to substitute?

High correlation does not prove agreement. One device can always read twice
the other and have correlation 1. Plot method difference against their average,
inspect systematic bias and determine whether limits are practically
acceptable.

Classical random measurement noise in a predictor often weakens a regression
slope. Differential error can bias it in less predictable directions. A larger
sample does not repair a miscalibrated instrument.

## Selection and processing distortions

Look for:

- range restriction from eligibility rules
- left/right truncation
- censoring
- survivor bias
- informative dropout
- class imbalance
- oversampling without weights
- winsorisation or clipping
- transformations applied to only some batches
- data leakage from outcomes into predictors
- test cases used during feature selection

The raw data, analysis data and exclusions should remain distinguishable. Never
overwrite the raw file as part of cleaning.

## A practical BioLang inspection skeleton

This example uses the real `airquality` table shipped with this book. Every
function below is part of BioLang; the code is not pseudocode.

```bio
import "statdata" as data

let d = data.load("airquality")
let ozone_raw = col(d, "Ozone")
let ozone = filter(ozone_raw, |v| v != nil and v != "")

# Structure
println("rows " + str(nrow(d)) + ", columns " + str(ncol(d)))
println(colnames(d))
println("ozone observed " + str(len(ozone)) + ", missing " + str(len(ozone_raw) - len(ozone)))

# Inspect each important field in its real units.
let ozone_summary = summary(ozone)
println("ozone min " + str(ozone_summary.min) + ", median " + str(ozone_summary.median) + ", mean " + str(ozone_summary.mean) + ", max " + str(ozone_summary.max))
histogram(ozone, {title: "Ozone before any filtering"})

# Keep design fields visible. Month acts like a collection period here.
println(value_counts(d, "Month"))
```

```text
rows 153, columns 6
[Ozone, Solar.R, Wind, Temp, Month, Day]
ozone observed 116, missing 37
ozone min 1.0, median 31.5, mean 42.12931034482759, max 168.0
Table: 5 rows x 2 cols
 value | count
 <int> | <int>
 ------+------
 5     | 31   
 7     | 31   
 8     | 31   
 6     | 30   
 9     | 30   
```

For another table, replace the dataset and field names; keep the sequence:
structure, identifiers, types, ranges, missingness, groups, time and only then
modelling.

## Cleaning decisions need an audit trail

For every changed or excluded value, record:

- stable row/sample identifier
- original value
- new value or exclusion status
- reason
- rule or source used
- date/software version

A sensitivity analysis should compare reasonable decisions: original versus
corrected unit, included versus disputed case, complete-case versus imputed,
or alternative detection-limit treatment. If the conclusion changes, that
dependence is part of the result.

## The shortest pre-analysis checklist

1. Does one row mean what I think it means?
2. Are IDs unique where they should be?
3. Did joins preserve expected row counts?
4. Are types, units, ranges and category levels valid?
5. What do missingness and zeros mean?
6. Do site, batch or time explain a visible pattern?
7. Were any values transformed, clipped, imputed or removed?
8. Can another analyst reproduce every decision from the raw data?

Next: [the centre](ch04-centre.md) — the mean, the median, and how to tell
which one is lying to you.
