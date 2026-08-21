# BioLang findings from writing this book

Fourteen issues found while writing the fifteen chapters against the runtime,
each hit by trying to do something a statistics course needs and each verified
against R 4.6.1 or against the source.

They are recorded here rather than only in the chapters that mention them,
because a callout in a statistics book helps that book's readers and does
nothing for the runtime. Items 1 to 4 and 11 to 13 change what the reader is
told -- the first four by returning a different number, the last three by
drawing a different picture. The rest are traps, precision limits, or
ergonomics.

Six are fixed. Items 2, 3, 4, 5, 7 and 8 are open.

Verified with `bl` built from `crates/bl-runtime` at commit `a54b766`; the six
items marked fixed were fixed in `3c47bde`, `9b128ae`, `4a64476` and the commit
that added this line.

---

## 1. Inference builtins silently ignored options they did not read — **fixed**

**Severity: a correct-looking call answered a different question.**

An options record was accepted whole and never checked, so any key the builtin
did not read was dropped without a word:

```bio
ttest(a, b, {welch: true})        // returned the Student result, no warning
ttest(a, b, {varianse: "welch"})  // so did the typo
```

This is the worst way to be wrong. The call reads as deliberate on the page, it
runs, it returns a plausible number, and nothing anywhere says the request went
nowhere.

**Correction to an earlier version of this note.** It claimed `ttest` had no
Welch option at all. It has one, spelled `{variance: "welch"}`, and it agrees
with R exactly — on ozone in June against ozone in August, both give
t = -3.05, df = 29.989449, p = 0.004269. The bug was never a missing test; it
was that `{welch: true}` looked like a request and was not one.

**Fixed.** Each of the nine inference builtins now declares the keys it reads,
and anything else is refused by name with the accepted list and a "did you
mean" for a near miss. The lists differ per builtin — `anova` reads neither
`alternative` nor `confidence` — because accepting them everywhere would put
the silence straight back.

**Still worth considering:** BioLang defaults to Student's where R defaults to
Welch. That is a defensible choice rather than a bug, but it is a difference
anyone porting code will hit, and Welch is the better default: it costs almost
nothing when the variances are equal. Chapter 13 shows what it is worth — a
factor of eight on the ozone comparison above, where the groups differ in both
size (9 against 26) and spread (18 against 40).

## 2. `wilcoxon` omits the tie and continuity corrections

**Severity: changes answers, anti-conservatively.**

On PlantGrowth ctrl vs trt2, both implementations agree the statistic is
U = 25. The p-values do not agree:

| | p |
|---|---|
| BioLang `wilcoxon` | 0.05878 |
| R `wilcox.test` | 0.06301 |

The data contains ties. R corrects the variance of U for ties and applies a
continuity correction; BioLang reports `continuity_correction: false` and does
neither. R's is the standard treatment, and BioLang's p-value is the smaller of
the two.

The book describes this rather than quoting the number as a result.

## 3. `chi_square` reports goodness-of-fit degrees of freedom

**Severity: changes answers when used on a contingency table.**

`chi_square(observed, expected)` returns `df = k - 1`, correct for testing k
counts against k *fixed* proportions. It is wrong for a contingency table, where
the expected counts were estimated from the observed margins and the answer is
`(rows - 1)(columns - 1)`.

On the Berkeley 2x2 aggregate the statistic is right (92.2053, matching R) but
`df = 3` where R's `chisq.test` gives `df = 1`, so p = 7.5e-20 instead of
7.8e-22.

**Suggested:** document it as goodness-of-fit only, and add a separate
contingency-table entry point. Building a 2x2 table and reaching for
`chi_square` is the obvious thing to do and currently gives a wrong df.

## 4. `chi_square` p-values underflow to exactly zero

**Severity: destroys downstream work.**

Measured against `pchisq(x, 1, lower.tail = FALSE)`:

| chi2 | BioLang | R | |
|---|---|---|---|
| 4 | 0.0455003 | 0.0455003 | ✓ |
| 16 | 6.334e-05 | 6.334e-05 | ✓ |
| 36 | 1.9732e-09 | 1.9732e-09 | ✓ |
| 64 | 1.2212e-15 | 1.2444e-15 | drifting |
| 81 | **0.0** | 2.2571e-19 | underflow |

A p-value of zero is not a stronger result, it is a missing one, and it breaks
anything that takes a logarithm — which genomics does constantly (`-log10(p)`
is the y-axis of every volcano plot, including `volcano_plot` in this runtime).

`spearman` returns `p_value: 0.0` on n = 272 too, so this is probably not
confined to `chi_square`.

## 5. `pnorm` is a ~7-significant-figure approximation

**Severity: precision limit, worth documenting.**

```
pnorm(1) - pnorm(-1):  BioLang 0.6826894723352726
                       R       0.682689492137086     (1.98e-8 relative)
```

Fine for reporting, not fine for extreme tails, and very likely the same code
behind item 4. This book's numerical check carries a named exception for it
rather than relaxing its global 1e-9 tolerance.

**Suggested:** document the accuracy, or move to a higher-precision erf.

## 6. `Int / Int` floors, silently

**Severity: trap.**

```bio
println(344 / 470)         // 0
println(float(344) / 470)  // 0.7319148936170212
```

Every proportion is a count divided by a count, so this is the first thing
anyone doing categorical statistics hits. `3 / 2` is `1`.

Defensible as a language decision, but it deserves to be prominent in the docs.
Chapter 14 of the book opens with it.

## 7. `permutation_test` is registered twice, and the dead copy wins the arity check

**Severity: unusable as documented.**

Two implementations exist:

- `crates/bl-runtime/src/statistics.rs` — `(a, b, n_permutations: Int)`, with
  `Arity::Exact(3)`
- `crates/bl-runtime/src/stats.rs` — `(a, b, statistic: Str, n?)`, with
  `Arity::Range(3, 4)`

`stats.rs` provides the live implementation, but the `Exact(3)` arity is
enforced, so the optional permutation-count argument is rejected:

```
permutation_test(a, b, "mean_diff", 20000)  -> ArityError: expected 3, got 4
permutation_test(a, b, 5000)                -> TypeError: requires Str, got Int
```

The valid statistic names are `mean_diff`, `median_diff`, `ks`, `t`, discoverable
only by triggering the error. The published signature is
`permutation_test(arg1, arg2, arg3)`.

**Suggested:** delete the `statistics.rs` copy, and document the statistic names.

## 8. `fisher_exact` returns the sample odds ratio, R returns the conditional MLE

**Severity: reporting difference, not a bug.**

On the Titanic 2x2: BioLang 10.147 (the raw sample ratio), R `fisher.test`
10.1319 (conditional maximum likelihood). Both are standard estimators
answering slightly different questions. Worth documenting, because anyone
cross-checking against R will find the mismatch and wonder which is wrong.

## 9. Plot builtins hardcoded their axis labels — **fixed**

`histogram` drew `"Value"` and `"Count"` with no way to change them, and
accepted an `xlabel` option without using it. Unusable for a teaching or
publication figure, where the axis exists to say what was measured and in what
unit.

**Fixed** by adding an `axis_label` helper honoured by `plot`, `histogram`,
`volcano_plot`, `ma_plot` and `genome_track`, with tests. This book's figure
scripts previously string-replaced the rendered SVG; that workaround is now
deleted.

## 10. There was no way to show a distribution without choosing a bin width — **fixed**

The histogram was the only distribution plot, and chapter 3 is largely about
the fact that a histogram's shape is partly the author's choice. The book could
make that argument and then had nothing to offer instead.

**Fixed** by adding `ecdf_plot` and `density_plot`. The ECDF has no smoothing
parameter and is drawn as a genuine step function; the density's bandwidth is
an explicit option whose default is R's `bw.nrd0`, matched to twelve places
including the fallback chain for columns where every measure of spread is zero.
Fifteen mutants, all caught.

## 11. A bar chart's y axis did not start at zero — **fixed**

**Severity: the picture said something the data did not.**

`plot(table, {type: "bar"})` scaled its vertical axis to the range of the data,
like a scatter plot. Counts of 100 and 104 were therefore drawn as a bar of
nothing beside a full-height one: a four percent difference rendered as forty
times.

A bar's length is read as the quantity, which only works from zero. This is the
best-known way to mislead with a chart and it was the default.

**Fixed.** A bar chart's range now includes zero, and a negative bar hangs below
the line instead of collapsing. Line and scatter plots still frame the data they
have, which is right for them because nothing there is read as a length.

## 12. A bar chart could not label its categories — **fixed**

The x column went through the numeric reader, so a column of department names
became `NaN` and the axis was drawn running 0.0 to 1.0 underneath bars that had
nothing to do with those numbers. There was no way to get the categories onto
the axis, which is most of the reason four of this book's figures are
hand-drawn.

**Fixed** with a category axis for `type: "bar"`, thinning the labels when there
are more of them than the axis can fit.

## 13. The box plot disagreed with `quantile()` about the quartiles — **fixed**

**Severity: changes the picture, and contradicts the numbers printed beside it.**

`plot(table, {type: "box"})` took `sorted[n / 4]` and `sorted[3 * n / 4]` — the
nearest-rank rule — while `quantile()` interpolates (type 7, as R does). On this
book's ozone column that drew the top of the box at 64 next to a printed third
quartile of 63.25; on ten values 1 to 10 the two rules give 3 and 8 against 3.25
and 7.75.

The whiskers were worse: they reached to the minimum and maximum, so every
dataset was drawn as though it had no outliers. Chapter 6 teaches Tukey's
1.5 x IQR rule, and the runtime's own box plot did not use it.

**Fixed.** Both now share one type-7 helper, whiskers stop at the last value
within 1.5 IQR of the box, and anything beyond is drawn as its own mark.

## 14. Every explicit hint was printed twice — **fixed**

`format_with_source` built its output by starting from the `Display` rendering
and then appending the suggestions after the source excerpt. `Display` prints
the suggestions itself, so each one appeared twice with the file location
wedged between:

```
NameError: undefined variable 'nrows'
  hint: did you mean 'nrow'?
  at line 2, column 9
  | println(nrows(t))
  |         ^
  hint: did you mean 'nrow'?
```

Only explicit `with_suggestion` hints were affected — the centrally derived
ones go down a different branch — which is why it survived so long. It shows on
the commonest error there is.

**Fixed** by giving both renderings a shared header helper instead of one
calling the other. The hint now appears once, below the source excerpt, which
is also the better place for it.

---

## On replacing the plotting stack

Four figures in this book are hand-written SVG — the 100 confidence intervals,
the Berkeley grouped bars, Anscombe's 2x2 panels, the composed log figure —
because no builtin could express them. That is a real gap, and `charming`
(Apache ECharts for Rust) is the obvious candidate.

Measured dependency cost:

| | crates | output | JS engine |
|---|---:|---|---|
| `charming` + `ssr` (to SVG) | 239 | SVG/PNG | `v8`, `deno_core`, `serde_v8` |
| `charming` default | 103 | HTML + JS | browser required |
| `plotters` | 97 | SVG, bitmap | none |
| current `plot.rs` | 0 | SVG | none |

Getting a *static image* out of charming means embedding V8. That sits badly
beside the work making a 4.2 MiB GPU stack removable from a 38 MiB binary, and
badly beside the `-> Str (SVG)` contract that lets figures be inlined into a
book and printed.

**Suggested order:** finish the `plot.rs` options, then consider `plotters` as
an optional backend for publication-grade static charts, then emit ECharts
option JSON for the workbench, where a browser is already present and
interactivity is the actual win. That last one needs no Rust dependency at all.

Most of the first step is done. `ecdf_plot` and `density_plot` are in, `scatter`
is reachable as `plot(table, {type: "scatter"})`, and `y` now takes a list of
columns, which was the gap behind most of the hand-drawn figures. Chapter 2's
grouped bar chart is drawn by the builtin, and writing it is what turned up
items 11 to 13.

Five figures are still hand-written, and they name what is left:

| Figure | What the builtins cannot do |
|---|---|
| ch11, 100 confidence intervals | a segment per observation, coloured by a condition |
| ch14, Berkeley admission rates | gridlines, a second row of labels, an annotated divider |
| ch15, Anscombe's quartet | small multiples on shared scales |
| ch07, the log transformation | two panels composed into one figure |
| ch03, three bandwidths | a rug of the raw observations under the curves |

Small multiples and a rug are the two worth adding next; the other three are
annotation, which a plotting builtin is arguably the wrong place for.
