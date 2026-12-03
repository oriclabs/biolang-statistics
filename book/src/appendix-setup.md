# Setup, and running the code

You do not need any of this to read the book. Every output is printed in the
text. This is for running and changing the examples yourself.

## What you need

**BioLang.** Download a release archive and unpack it; `bl` is inside, along
with the packages it needs. Check it works:

```bash
bl --version
```

The book needs BioLang 1.7.0 or later: the t multiplier `qt`, the intervals
`cox_ph` returns and the statistics package's interval functions arrived in
that release.

The foundation chapters use builtins, plus one call to the statistics package
in chapter 11. Workshops and advanced examples use that package more:

```bash
bl install statistics
```

```bio,norun
import "statistics" as stat
```

If a release archive bundles `packages/statistics` beside `bl`, no separate
install is needed.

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

Windows PowerShell uses:

```powershell
$env:BIOLANG_STATDATA = "C:\path\to\biolang-statistics\packages\statdata\datasets"
```

For a BioLang source checkout, point package imports at its package directory:

```powershell
$env:BIOLANG_PATH = "C:\path\to\biolang\packages"
```

On macOS/Linux, the equivalent is
`export BIOLANG_PATH=/path/to/biolang/packages`. An installed GitHub release
should normally find its bundled or `bl install` packages without this source-
checkout setting.

## Seeing what data there is

```bio,norun
import "statdata" as data
data.catalogue()
```

That prints every dataset with a one-line description. Full sources are in
[The datasets](data/index.md).

## Every chapter, ready to run

`examples/` holds each chapter's code as a runnable file:

```bash
bl run examples/ch04-centre.bl
```

Those files are generated from the book by
`node scripts/build-examples.mjs`, so they are exactly the code the chapter
shows — not a copy that can drift from it. Edit the chapter, not the example.

Each one also has a `.bl.md` twin: the same code with the chapter's prose
around it.

## In the workbench

The workbench opens a folder of `.bl` and `.bl.md` files, so **point it at
`examples/`** and you have the whole book as a workspace, code and narration
together.

For the datasets, `statdata` is an ordinary BioLang package: open this
repository as the workspace root, or copy `packages/statdata` into
`~/.biolang/packages`, and `import "statdata" as data` works in any cell.

## Interactive workshop workbooks

The sixteen complete workshops also have generated `.bln` companions in the
repository's `workbooks/` directory. To edit and run one in a lightweight local
browser page:

```bash
bl notebook serve workbooks/w01-paired-clinical.bln
```

Without installing BioLang, open
[biolang.dev/notebook](https://biolang.dev/notebook/), choose a downloaded workbook,
and run it there. The browser fetches this repository's small `statdata`
bundle only after a workbook imports it. The datasets are not compiled into or
shipped with `bl`.

Running a later cell automatically executes any earlier cells it needs, so a
setup variable is not missing merely because you began halfway down the page.
Use `bl notebook workbooks/w01-paired-clinical.bln` for a terminal run. The
bring-your-own-data workbook contains a deliberately skipped template cell
until you replace its path and column names.

## Rebuilding the book

```bash
node scripts/build-figures.mjs      # redraw every generated figure
node scripts/build-data-pages.mjs   # regenerate the dataset pages from the CSVs
node scripts/build-examples.mjs     # regenerate the runnable examples
node scripts/build-workbooks.mjs    # regenerate the workshop notebooks
node scripts/check-examples.mjs     # check printed output matches the code
node scripts/compare-with-r.mjs     # check the code agrees with R
mdbook build book                   # build the site into ./site
```

Regenerating the datasets themselves needs R, and is only necessary if you
suspect a CSV has drifted:

```bash
Rscript scripts/export-datasets.R
```
