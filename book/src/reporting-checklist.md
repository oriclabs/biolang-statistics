# One-page analysis and reporting checklist

Use this before analysis, then again before sharing a result. A polished model
cannot repair a question, unit or data problem that was never written down.

## Before calculating

- [ ] State the practical/scientific question in one sentence.
- [ ] Name the target population and the independent experimental or sampling unit.
- [ ] Define the outcome, exposure/treatment, time origin and primary estimand.
- [ ] Record sampling, randomisation, pairing, repeated measures, clusters and batches.
- [ ] Prespecify the important effect, main analysis, exclusions and multiplicity plan.
- [ ] Plan sample size for precision or power, including dropout and design effects.

## Check the data

- [ ] Preserve raw data and create an auditable analysis copy.
- [ ] Verify units, category labels, impossible ranges, duplicates and date/time order.
- [ ] Quantify missingness by variable, group, visit and important earlier outcomes.
- [ ] Draw individual observations, distributions, group/time structure and relationships.
- [ ] Investigate unusual values from source records; do not delete them automatically.
- [ ] Separate technical replicates from independent biological or human units.

## Fit and challenge

- [ ] Use a model family that matches the outcome and dependence.
- [ ] Check convergence before interpreting coefficients.
- [ ] Inspect residual form, spread, influence, calibration or risk-set support as applicable.
- [ ] Keep all preprocessing, selection and tuning inside resampling folds.
- [ ] Run sensitivity analyses for consequential assumptions and researcher choices.
- [ ] Compare with a simple baseline and explain material disagreements.

## Report the result

- [ ] Give group/sample counts and explain every exclusion.
- [ ] Report the effect in meaningful units with an interval.
- [ ] Give exact p-values when useful; never use them as effect size or truth probability.
- [ ] Report absolute effects alongside relative effects when decisions need both.
- [ ] Show the main raw-data/diagnostic figure, not only a summary bar chart.
- [ ] State missing-data, model, censoring, multiplicity and validation assumptions.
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

