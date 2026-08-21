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
plausible. A reader has no way to catch that; this script catches it on the
line it happens:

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
182 quantities agree with R to 1e-9 relative
```

The two lists live in `validation/reference.bl` and `validation/reference.R`. A
quantity present in one and missing from the other is reported as a failure
rather than skipped, because a check that quietly stops covering something is
worse than no check.

The tolerance is `1e-9` relative. The two implementations sum in different
orders, so the last bit or two of a double differs; anything larger is a real
disagreement.

Two quantities carry a named exception with a looser tolerance and a recorded
reason: BioLang's `pnorm` is a closed-form approximation good to about seven
significant figures, so the 68/95 figures in
[chapter 9](ch09-distributions.md) agree with R to 1e-6 rather than 1e-9. The
exception is per quantity rather than a relaxed default, because a relaxed
default would hide every other disagreement at the same time.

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

## What is not checked

- **Diagrams.** Figures that explain an idea rather than display data are drawn
  by hand and no script verifies them.
- **The prose.** No script can tell you an explanation is wrong. The
  [misconceptions list](appendix-misconceptions.md) was checked against standard
  references by hand.
- **Lessons not yet written.** All fifteen chapters are written and checked.
  Tutorial lessons 2 to 6 are still marked *not written yet* and have been
  through none of this.
