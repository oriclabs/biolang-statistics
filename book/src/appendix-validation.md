# How the numbers were checked

The book claims that every number in it was produced by the code beside it, and
that the code produces the right answer. Those are two different claims and
each has its own check. Both are scripts you can run.

## Check one: the book prints what the code produces

`scripts/check-examples.mjs` reads every chapter, collects its `bio` blocks
into one script, runs it, and compares the result to the `text` blocks printed
underneath.

```bash
node scripts/check-examples.mjs
```

This exists because the first draft of chapter 3 quoted a standard deviation of
`13.594973954767963`. The real value is `13.594973789999393`. Nobody
mistyped it — it was written out rather than run, and it looked entirely
plausible. A reader has no way to catch that; this script does.

Every mismatch is reported in the same form, naming the file, the line of
output, what the book prints and what the code produces. The report below is an
example of that form. It happens to show a mean that differs in its last digit,
not the standard deviation from the story above:

```text
ch03-looking-at-data.md: the printed output is not what the code produces
      line 5
        book: mean   70.8970588235299
        code: mean   70.8970588235294
```

## Check two: the code agrees with R

The first check cannot tell you the code is *correct*. A wrong implementation of
the mean would be printed faithfully, consistently, and would pass.

So every quantity is computed twice — once in BioLang, once in R, from the same
CSV files — and compared:

```bash
node scripts/compare-with-r.mjs
```

```text
295 quantities agree with R to 1e-9 relative
```

The two lists live in `validation/reference.bl` and `validation/reference.R`. A
quantity present in one and missing from the other is reported as a failure
rather than skipped, because a check that quietly stops covering something is
worse than no check.

The tolerance is `1e-9` relative. The two implementations sum in different
orders, so the last bit or two of a double differs; anything larger is a real
disagreement.

One quantity carries a narrow, named exception: the male hazard ratio in the
real lung-cancer Cox model agrees to `5e-9` relative rather than `1e-9` because
the independent Newton solvers stop at slightly different final iterates. The
absolute hazard-ratio difference is `4.5e-9`, far below any displayed digit.
The exception is local to that quantity; the global tolerance remains strict.

Two other exceptions existed when this book was first written. BioLang's
`pnorm` was a closed-form approximation good to
about seven significant figures and could not meet 1e-9 on the 68/95 figures in
[chapter 9](ch09-distributions.md). The exceptions were per quantity, with a
written reason, rather than a relaxed global tolerance — and that is what made
them worth reporting rather than living with. The runtime now computes the
normal tail from the incomplete gamma, agrees to about 4e-14, and the
exceptions are gone.

The list includes the seven chi-square tail probabilities down to 9.5e-111 that
used to underflow to zero, and both odds-ratio estimators from Fisher's exact
test.

## Check three: figures come from the data

Data figures are generated, not drawn. Each one is a script in
`figures/generated/` that loads a dataset and prints an SVG:

```bash
node scripts/build-figures.mjs --check
```

This fails if a committed figure no longer matches what its script produces —
if a dataset was re-exported, or a plotting builtin changed. A figure showing
what the code used to do is a subtle way for a book to become wrong, and this
is what stops it.

Figures are drawn on the CPU (`--no-gpu`) so that the same script produces the
same picture on every machine.

The current book contains 50 generated figures. Twenty-four of these are the
sampling, plot-reading, distribution, data-quality, design, causal, inference,
model-family and advanced decision diagrams. Each was also rasterised and visually inspected for
clipping, overlap, unreadable labels and accidental SVG fills.

## What is and is not checked

- **Generated diagrams.** Concept diagrams are emitted by BioLang scripts just
  like the data figures, so the build checks that their committed SVG is current
  and valid XML. Their wording and teaching meaning still require human review.
- **The prose.** No script can tell you an explanation is wrong. The
  [misconceptions list](appendix-misconceptions.md) was checked against standard
  references by hand.
- **Runnable examples.** All sixteen foundation chapters, all six tutorial
  lessons, fifteen runnable workshops, seven runnable advanced routes and the
  runnable visual-guide examples go through check one. The 122
  printed output blocks are compared exactly; blocks explicitly marked
  `bio,norun` are API illustrations requiring caller-supplied data rather than
  claimed outputs.
