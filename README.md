# Statistics, Plainly

A beginner's course in statistics, for people who have a number in front of
them and want to know what it is safe to say about it.

Every example is BioLang. Every dataset is a real, published set of
measurements. Every number the book prints is produced by running the code
beside it, and then checked again against R.

```
book/
  book.toml         one mdbook; the whole site is this
  src/
    introduction.md landing page
    tutorial/       the short hands-on path, 6 lessons
    ch01..ch15.md   the book
    data/           a page per dataset, generated from the CSVs
    appendix-*.md   misconceptions, glossary, setup, validation
  theme/            css, and the interactive-figure script
packages/
  statdata/         the datasets, as a BioLang package
    datasets/       real CSVs, exported from R
    PROVENANCE.md   where each one came from
examples/           every chapter as a runnable .bl, generated
                    (also the workbench workspace)
figures/
  generated/        scripts that draw the data figures
  out/              their output, committed
scripts/            build and check
validation/         the same quantities in BioLang and in R
site/               build output, not committed
```

Three things are generated and committed, so the book builds without R or a
BioLang toolchain, and three `--check` modes prove they are current: the
figures, the dataset pages, and the examples.

## Reading it

```bash
mdbook build book && mdbook serve book
```

The built site goes to `./site`. It is self-contained and every internal link
is relative, so it works served from a domain root or from a subdirectory of
another site — see [PUBLISHING.md](PUBLISHING.md).

## Running the code

Every chapter's code is written out as a runnable file:

```bash
bl run examples/ch04-centre.bl
```

Those are generated from the book, so they cannot drift from it. The `.bl.md`
twins carry the prose as well, and the BioLang workbench opens a folder of
`.bl`/`.bl.md` files directly — so pointing it at `examples/` gives you the
whole book as a workspace.

Examples begin `import "statdata" as data`, which resolves because the package
sits in `packages/`. From elsewhere, point at the data:

```bash
export BIOLANG_STATDATA=$PWD/packages/statdata/datasets
```

`data.catalogue()` lists what is available. Sources are in
[packages/statdata/PROVENANCE.md](packages/statdata/PROVENANCE.md).

## The checks

```bash
node scripts/check-examples.mjs             # the book prints what its code produces
node scripts/compare-with-r.mjs             # the code agrees with R
node scripts/build-figures.mjs --check      # figures match their scripts
node scripts/build-data-pages.mjs --check   # dataset pages match the CSVs
node scripts/build-examples.mjs --check     # examples match the chapters
```

The first exists because a draft chapter once quoted a standard deviation that
was written out rather than run. The second exists because the first cannot
tell you the code is right. The third exists because a figure can silently
become a picture of what the code used to do.

`compare-with-r.mjs` needs R and skips itself without it; pass `--require-r`
where a skip should be a failure.

## Regenerating the datasets

Only necessary if a CSV is suspected of having drifted. Needs R:

```bash
Rscript scripts/export-datasets.R
```

This rewrites `packages/statdata/datasets/*.csv` and `PROVENANCE.md` from R's
`datasets` package, which is where the citations come from.

## Findings against the runtime

Writing the book against BioLang turned up nine issues, recorded with
reproductions and R comparisons in [FINDINGS.md](FINDINGS.md). Four of them
change answers. One — plot builtins that hardcoded their axis labels — is
already fixed upstream.

That file also carries the measured case against adopting Apache ECharts
(`charming`) for the plot builtins: its static-image path pulls in V8.

## Where the curriculum came from

The topic list and, more usefully, the list of things people commonly get wrong
were distilled from a large collection of statistics teaching material, then
checked against standard references. None of that material is reproduced here:
the explanations, examples and figures are original, and the misconceptions
appear as claims to be corrected rather than as text to be quoted.

## Status

Complete and checked: the introduction, all fifteen chapters, all six tutorial
lessons and the reference appendices. Every one of the 87 code blocks runs and
prints what the book shows, and 192 quantities are cross-checked against R
4.6.1 — see [how the numbers were checked](book/src/appendix-validation.md).

What is not covered by a script is stated there too: the hand-drawn concept
diagrams, and the prose itself.

## Licence

MIT for the code. The datasets are redistributed from R's `datasets` package
under its terms, with sources recorded per dataset.
