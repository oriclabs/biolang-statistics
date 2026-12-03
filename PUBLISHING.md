# Publishing

The book builds to one self-contained static directory. Every internal link is
relative, so the same output works served from a domain root or from a
subdirectory of another site. That is deliberate: it means the choice of where
to publish is not a structural decision and can be changed later without
touching the book.

```bash
mdbook build book        # -> ./site
```

## On biolang.dev, as part of the BioLang docs

**This is wired up.** `biolang-website` commit `45c9e35` adds the checkout, the
build and the URL assertion. It stays inert until this repository exists at
`oriclabs/biolang-statistics`, because the workflow cannot check out a
repository that is not there.

`biolang-website` already publishes six books this way: it checks out the
content repository at build time, runs `mdbook build`, and copies the result
into `books/`. The source stays here; the site publishes it. Adding this book
is a checkout, a build, a copy and an assertion in
`.github/workflows/pages.yml`:

```yaml
      - name: Check out BioLang Statistics
        uses: actions/checkout@v4
        with:
          repository: oriclabs/biolang-statistics
          ref: ${{ inputs.statistics_ref || 'main' }}
          path: _statistics

      # Under a subdirectory, mdbook's generated 404 page needs to know the
      # prefix. Every other page uses relative links and needs nothing.
      - name: Build the statistics book
        run: |
          sed -i 's|^build-dir = .*|build-dir = "../site"|' _statistics/book/book.toml
          printf '\nsite-url = "/books/statistics/"\n' >> _statistics/book/book.toml
          mdbook build _statistics/book
          mkdir -p _core/website/books/statistics
          cp -r _statistics/site/. _core/website/books/statistics/

      - name: Verify the statistics book published
        run: test -f _core/website/books/statistics/index.html
```

Then link it from `books.html` beside the others.

**Why this rather than a separate domain.** A new domain starts with no
audience, no search presence, and its own nav, sitemap, 404 and analytics to
maintain. biolang.dev already has readers, and a statistics book that teaches
BioLang is an on-ramp to BioLang rather than a separate product — a reader of
the biostatistics book should find this one, and vice versa. The decision is
also reversible in the cheap direction: pointing a dedicated domain at this
build later is a DNS record and a `site-url` change. Consolidating two
established domains afterwards is not.

## Standalone

Nothing about the repository assumes biolang.dev. To serve it on its own:

```bash
mdbook build book
npx serve site           # or any static host
```

For a dedicated domain, leave `site-url` at its default and add a `CNAME` file
to `book/src/` — mdbook copies unrecognised files in `src/` through to the
output.

## What has to be current before publishing

The generated parts of the book are committed, so a publish does not need R or
a BioLang build. It does need them to be *correct*, so run the checks before
tagging a release:

```bash
node scripts/build-figures.mjs --check     # figures match their scripts
node scripts/build-data-pages.mjs --check  # dataset pages match the CSVs
node scripts/build-examples.mjs --check    # examples match the chapters
node scripts/check-examples.mjs            # the book prints what its code produces
node scripts/compare-with-r.mjs --require-r  # and the code agrees with R
```

The first three regenerate into memory and compare, so they catch a figure,
page or example committed from an older runtime. `--require-r` turns the
R comparison from skippable into required, which is what a release wants.
