# Setup, and running the code

You do not need any of this to read the book. Every output is printed in the
text. This is for running and changing the examples yourself.

## What you need

**BioLang.** Download a release archive and unpack it; `bl` is inside, along
with the packages it needs. Check it works:

```bash
bl --version
```

**The book's datasets.** They live in this repository, in
`packages/statdata/`. Clone it:

```bash
git clone https://github.com/oriclabs/biolang-statistics
cd biolang-statistics
```

## Running an example

From the repository root, put a chapter's code in a file and run it:

```bash
bl run my-example.bl
```

Every example begins the same way:

```bio
import "statdata" as data

let faithful = data.load("faithful")
```

`bl` finds the `statdata` package because it sits in `packages/` above your
working directory. From anywhere else, point at the data directly:

```bash
export BIOLANG_STATDATA=/path/to/biolang-statistics/packages/statdata/datasets
```

## Seeing what data there is

```bio,norun
import "statdata" as data
data.catalogue()
```

That prints every dataset with a one-line description. Full sources are in
[The datasets](appendix-datasets.md).

## In the workbench

`statdata` is an ordinary BioLang package, so the workbench can load it like
any other. Point the workbench at this repository, or copy `packages/statdata`
into `~/.biolang/packages`, and `import "statdata" as data` works in a notebook
cell.

## Rebuilding the book

```bash
node scripts/build-figures.mjs      # redraw every generated figure
node scripts/check-examples.mjs     # check printed output matches the code
mdbook build book                   # build the site into ./site
```

Regenerating the datasets themselves needs R, and is only necessary if you
suspect a CSV has drifted:

```bash
Rscript scripts/export-datasets.R
```
