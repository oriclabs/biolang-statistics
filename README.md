# Statistics, Plainly

A beginner's course in statistics, for people who have a number in front of
them and want to know what it is safe to say about it.

Every example is BioLang. Every dataset is a real, published set of
measurements. Every number the book prints is produced by running the code
beside it, and then checked again against R.

```
book/           the book (mdbook)
packages/
  statdata/     the datasets, as a BioLang package
figures/
  generated/    scripts that draw the data figures
  concept/      hand-drawn diagrams
  out/          generated output, committed
scripts/        build and check
validation/     the same quantities in BioLang and in R
```

## Reading it

```bash
mdbook build book && mdbook serve book
```

The built site goes to `./site`, which is not committed.

## Running the examples

You need BioLang. From this repository's root:

```bash
bl run my-example.bl
```

Examples begin `import "statdata" as data`, which resolves because the package
sits in `packages/`. From elsewhere, point at the data:

```bash
export BIOLANG_STATDATA=$PWD/packages/statdata/datasets
```

`data.catalogue()` lists what is available. Sources are in
[packages/statdata/PROVENANCE.md](packages/statdata/PROVENANCE.md).

## The checks

Three, each covering something the others cannot:

```bash
node scripts/check-examples.mjs      # the book prints what its code produces
node scripts/compare-with-r.mjs      # the code agrees with R
node scripts/build-figures.mjs --check   # figures match their scripts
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

## Where the curriculum came from

The topic list and, more usefully, the list of things people commonly get wrong
were distilled from a large collection of statistics teaching material, then
checked against standard references. None of that material is reproduced here:
the explanations, examples and figures are original, and the misconceptions
appear as claims to be corrected rather than as text to be quoted.

## Status

Written and checked: the introduction, chapters 3, 4, 5, 10, 11, 12 and 13,
and the reference appendices. The remaining seven chapters are outlined and
marked as unwritten in the book itself. Nothing is presented as finished when it is not.

## Licence

MIT for the code. The datasets are redistributed from R's `datasets` package
under its terms, with sources recorded per dataset.
