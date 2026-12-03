# Statistics, Plainly

A beginner's course in statistics, for people who have a number in front of
them and want to know what it is safe to say about it.

Every example is BioLang. Every dataset is published and cited; all but
Anscombe's deliberately constructed quartet are real measurements. Every
number the book prints is produced by running the code beside it, and then
checked again against R.

```
book/
  book.toml         one mdbook; the whole site is this
  src/
    introduction.md landing page
    tutorial/       the short hands-on path, 6 lessons
    ch01..ch16.md   the foundation course
    *-guide.md      visual sampling, plotting, distribution and data-quality guides
    workshops/      complete case studies and design studios
    advanced/       optional routes beyond the foundations
    data/           a page per dataset, generated from the CSVs
    appendix-*.md   misconceptions, glossary, setup, validation
  theme/            css, and the interactive-figure script
packages/
  statdata/         the datasets, as a BioLang package
    datasets/       real CSVs, exported or reconstructed from cited sources
    PROVENANCE.md   where each one came from
examples/           runnable foundation, tutorial and workshop code, generated
                    (also the workbench workspace)
workbooks/          sixteen executable .bln workshop companions, generated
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

Every practical workshop also has a dedicated `.bln` companion. Open one in
the lightweight local browser editor:

```bash
bl notebook serve workbooks/w01-paired-clinical.bln
```

Or choose the downloaded workbook at
[biolang.dev/notebook](https://biolang.dev/notebook/). BioLang does not ship these
datasets: the browser downloads the versioned `statdata` bundle from this
repository only when a workbook imports it.

Or execute it from beginning to end with
`bl notebook workbooks/w01-paired-clinical.bln`. See
[`workbooks/README.md`](workbooks/README.md) for all sixteen.

Installable, registry-discovered teaching collections are maintained in
[`biolang-lessons`](https://github.com/oriclabs/biolang-lessons), grouped by
subject. This repository keeps the statistics package, its reference book, and
the workbooks generated directly from that book; it no longer owns standalone
Studio lesson packages.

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
node scripts/build-workbooks.mjs --check    # workshop notebooks match the chapters
node scripts/build-browser-bundle.mjs --check # optional browser data matches statdata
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
`datasets`, `survival` and `MASS` data objects plus the cited BCG trial table.
The provenance record names the original publication, source object and every
reshaping step.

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

Complete and checked: the introduction, all sixteen foundation chapters, four
visual guides, all six tutorial lessons, sixteen practical workshops, twenty-one
optional advanced routes and the reference appendices. All sixteen workshops
also have generated `.bln` companions. The executable examples run, 122 printed output blocks
match what BioLang produces, all 50 figures match their BioLang scripts, and
295 quantities are cross-checked independently in R — see
[how the numbers were checked](book/src/appendix-validation.md).

What is not machine-checkable is stated there too: the teaching meaning of a
diagram and the prose itself.

## Licence

The original code, prose and figures in this repository are MIT licensed; see
[LICENSE](LICENSE). Third-party datasets are not relicensed by that file. Their
sources and transformations are recorded in
[packages/statdata/PROVENANCE.md](packages/statdata/PROVENANCE.md), with the
repository-level distinction summarised in
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
