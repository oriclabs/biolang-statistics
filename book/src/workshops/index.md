# Practical workshops: statistics solving real problems

<div class="plainly">

**In one sentence.** The chapters teach individual tools; these workshops make
you combine question, design, plots, calculations and limitations to reach a
defensible practical decision.

</div>

## Why this is a separate path

The book now has four complementary ways through the material:

| Path | Question it answers | Best use |
|---|---|---|
| Foundation chapters | “What does this concept mean?” | Learn in order or look up one feature |
| Visual guides | “What pattern am I looking at?” | Recognise shapes, sampling and data problems |
| Method map | “Which family of methods fits my question?” | Choose a starting route |
| Workshops | “How do the pieces solve one whole problem?” | Practise analysis and reporting |

They are not four competing chapter orders. A workshop tells you which
foundation pages to consult; after reading them, return to the same workshop.

## The repeated workshop pattern

Every workshop uses the same seven headings:

1. **Briefing**—the decision, not a test name.
2. **Units and design**—who or what supplied the evidence.
3. **Look first**—the picture or table that constrains the analysis.
4. **Analyse**—small, runnable BioLang code.
5. **Decision**—what the result changes in practice.
6. **Challenge**—a plausible alternative explanation or failure mode.
7. **Report**—a short conclusion that includes uncertainty and limits.

Workshop 10 holds two studies and runs through the headings once for each.
Each page opens with a **Read first** line naming the chapters it relies on.
Pages that go beyond the foundation chapters also list their **new words**.

## Published-data workshops

These use the documented datasets shipped in `statdata`.

1. [A paired clinical comparison](w01-paired-clinical.md)—the same ten patients receive two sleeping drugs.
2. [Choosing among agricultural treatments](w02-agriculture.md)—plant weights, multiple comparisons and count outcomes.
3. [When the population total reverses](w03-composition.md)—Berkeley admissions and Simpson’s paradox.
4. [Environmental monitoring with missing days](w04-environment.md)—New York ozone, skew and missingness.
5. [Communicating risk from a contingency table](w05-risk.md)—Titanic survival, absolute and relative effects.
6. [Finding measurement drift](w06-measurement.md)—Michelson’s repeated speed-of-light experiments.
7. [Prediction that has not really been validated](w07-prediction.md)—iris classification and data leakage.
8. [A model that passes numerically and fails visually](w08-misleading-model.md)—Anscombe’s quartet.

Published means the observations and provenance are documented. It does not
mean every historical design would satisfy a modern protocol, or that the
workshop proves a causal claim.

## Design studios

These teach how to design an analysis without pretending that hypothetical
numbers are real evidence.

9. [A screening programme](w09-screening.md)—base rates, false positives and decision thresholds.
10. [Surveys and survival studies](w10-survey-survival.md)—sampling frames, censoring and the information a dataset must contain.
11. [Genomics and single-cell studies](w11-high-dimensional.md)—normalisation, multiplicity, leakage and biological validation.
12. [Bring your own data](w12-bring-your-own.md)—a reusable workshop and reporting template.

## Advanced published-data workshops

These add complete, runnable analyses for four topics that the design studios
could only introduce:

13. [Survival with real patient follow-up](w13-real-survival.md)—NCCTG lung-cancer censoring, Kaplan-Meier, log-rank and a small Cox model.
14. [Choosing a diagnostic threshold](w14-real-diagnostic.md)—Wisconsin cytology, sensitivity/specificity trade-offs and validation limits.
15. [Agreement between laboratories](w15-real-agreement.md)—paired analytical-chemistry measurements, bias and limits of agreement.
16. [Combining vaccine trials](w16-real-meta-analysis.md)—BCG risk ratios, a forest plot and heterogeneity.

## Three more foundation workshops

These need nothing beyond chapters 1 to 16 and fill three gaps in the first
eight: a regression, a result that is not significant, and a table larger than
2×2.

17. [Predicting the next eruption](w17-real-regression.md)—Old Faithful, a slope with its interval, residuals and the limits of one prediction.
18. [A result that is not significant](w18-not-significant.md)—plant weights, a wide interval that includes zero, and why that is not “no effect”.
19. [A table with more than four cells](w19-larger-table.md)—hair and eye colour, expected counts and the cells that drive χ².

## How to use a workshop

Pause before each section headed **Decision** and write one sentence of your
own first. A
statistical workflow is learned by making choices and then seeing what those
choices imply, not by copying the final test call.

All printed results are checked against BioLang. Published-data quantities are
also covered by the book’s independent R comparison where they overlap the
foundation examples. See [how validation works](../appendix-validation.md).

If you cloned the repository, each workshop has an executable `.bln` companion
in `workbooks/`. For example, open Workshop 1 in the local browser editor with
`bl notebook serve workbooks/w01-paired-clinical.bln`, or run it in a terminal
with `bl notebook workbooks/w01-paired-clinical.bln`. The notebook runs required
earlier cells when you start later in the page.
