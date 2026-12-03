# One-page analysis and reporting checklist

Use this before analysis, then again before sharing a result. A polished model
cannot repair a question, unit or data problem that was never written down.

Items marked **Advanced** apply only to methods beyond chapters 1 to 16:
surveys, prediction models, survival analysis and other iteratively fitted
models. Skip them for an analysis that uses the foundation chapters alone.

## Before calculating

- [ ] State the practical/scientific question in one sentence.
- [ ] Name the target population and the independent experimental or sampling unit.
- [ ] Define the outcome, the exposure or treatment, and the primary estimand:
      the exact quantity you set out to estimate, such as the difference in
      mean weight between two groups.
- [ ] **Advanced** (follow-up studies): define the time origin, the moment each
      person's clock starts.
- [ ] Record sampling, randomisation, pairing, repeated measures, clusters and batches.
- [ ] Prespecify the important effect, main analysis, exclusions and multiplicity plan
      (how many comparisons you will make and how you will adjust for them).
- [ ] Plan sample size for precision or power, including dropout.
- [ ] **Advanced** (surveys and clustered designs): allow for the design
      effect, which is how much less information clustered or weighted data
      carry than the same number of independent observations.

## Check the data

- [ ] Preserve raw data and create an auditable analysis copy.
- [ ] Verify units, category labels, impossible ranges, duplicates and date/time order.
- [ ] Quantify missingness by variable, group, visit and important earlier outcomes.
- [ ] Draw individual observations, distributions, group/time structure and relationships.
- [ ] Investigate unusual values from source records; do not delete them automatically.
- [ ] Separate technical replicates from independent biological or human units.

## Fit and challenge

- [ ] Use a model family that matches the outcome and dependence.
- [ ] Inspect the residuals for a curve, for changing spread and for points
      with a large influence on the fit.
- [ ] **Advanced** (models fitted by repeated approximation, such as logistic,
      mixed and Cox models): check that the fit converged, meaning the software
      reached a stable answer, before interpreting coefficients.
- [ ] **Advanced** (prediction models): check calibration, which is whether
      predicted probabilities match how often the outcome actually happens.
- [ ] **Advanced** (survival models): check risk-set support, which is how many
      people were still being followed at the times you report.
- [ ] **Advanced** (prediction models): keep all preprocessing, selection and
      tuning inside the resampling folds. A fold is one portion of the data
      held back in turn to test a model fitted to the rest. Nothing learned
      from a fold's rows may be used when predicting those same rows.
- [ ] Run sensitivity analyses for consequential assumptions and researcher choices.
- [ ] Compare with a simple baseline and explain material disagreements.

## Report the result

- [ ] Give group/sample counts and explain every exclusion.
- [ ] Report the effect in meaningful units with an interval.
- [ ] Give exact p-values when useful; never use them as effect size or truth probability.
- [ ] Report absolute effects alongside relative effects when decisions need both.
- [ ] Show the main raw-data/diagnostic figure, not only a summary bar chart.
- [ ] State missing-data, model, multiplicity and validation assumptions.
- [ ] **Advanced** (survival analysis): state the censoring assumption, that
      people whose follow-up ended early were at no different risk from those
      who stayed.
- [ ] Separate association, prediction and causal claims.
- [ ] Name software, package versions, options, seeds and compute backend.
- [ ] Link data/code where permitted and state access/licensing restrictions.
- [ ] End with limitations and what evidence would change the decision.

## Choose the study-specific reporting guide

This checklist is statistical scaffolding, not a replacement for a reporting
standard. The [EQUATOR Network library](https://www.equator-network.org/library/)
routes randomised trials to CONSORT, observational studies to STROBE,
diagnostic accuracy to STARD, prediction models to TRIPOD, systematic reviews
to PRISMA, and protocols to SPIRIT/PRISMA-P. Use the current guide and relevant
extensions for the actual study.

For general biomedical statistical reporting, consult the
[SAMPL guidelines](https://www.equator-network.org/wp-content/uploads/2013/07/SAMPL-Guidelines-6-27-13.pdf).

