# BioLang findings from writing this book

Fifteen issues found while writing the fifteen chapters against the runtime,
each hit by trying to do something a statistics course needs and each verified
against R 4.6.1 or against the source.

They are recorded here rather than only in the chapters that mention them,
because a callout in a statistics book helps that book's readers and does
nothing for the runtime. Items 1 to 4 and 11 to 13 change what the reader is
told -- the first four by returning a different number, the last three by
drawing a different picture. The rest are traps, precision limits, or
ergonomics.

All of them are fixed except item 6, which is a language design decision rather
than a defect.

Verified against R 4.6.1. The book's own
[numerical check](book/src/appendix-validation.md) now compares 211 quantities
at 1 part in 10^9 with no exceptions -- it used to need two, both for `pnorm`.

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

## 2. `wilcoxon` defaulted to the least accurate of its three answers — **fixed**

**Severity: changed answers.**

On PlantGrowth ctrl vs trt2, `wilcoxon` reported p = 0.05878 where R's
`wilcox.test` reports 0.06301.

**Correction to an earlier version of this note.** It said the tie and
continuity corrections were missing. Both were implemented, and so was the
exact test — all three of R's modes were present and each matched R to within
4e-14. What was wrong was the **default**: the normal approximation with no
continuity correction, which is the least accurate of the three and was chosen
for none of them.

| | p |
|---|---|
| exact (R's default here) | 0.063012838554634 |
| normal, corrected | 0.064022101283027 |
| normal, uncorrected — the old BioLang default | 0.058781721355359 |

**Fixed.** The default is now R's rule: the exact distribution when both groups
are under 50 and no two values are tied, the corrected normal approximation
otherwise. Ties matter because the exact rank distribution assumes distinct
values. `{method: "normal"}`, `{method: "exact"}` and `{continuity: false}`
still select any of the three explicitly, and asking for `continuity` implies
the approximation it corrects.

## 3. There was no contingency-table chi-square — **fixed**

**Severity: changed answers when used on a table.**

`chi_square(observed, expected)` returns `df = k - 1`, correct for testing k
counts against k *fixed* proportions and wrong for a contingency table, where
the expected counts were estimated from the observed margins and the answer is
`(rows - 1)(columns - 1)`. On the Berkeley 2x2 aggregate the statistic was right
(92.2053, matching R) but `df = 3` where R's `chisq.test` gives 1.

Building a 2x2 table and reaching for `chi_square` is the obvious thing to do,
and there was nothing else to reach for.

**Fixed** with `chi_square_contingency(table, opts?)`, taking an r x c table as
a Table or a list of rows. Degrees of freedom are `(r-1)(c-1)`, expected counts
come from the margins, and Yates' continuity correction is applied to 2x2 tables
by default and to no other shape — the same rule R uses. Berkeley now gives
91.6096 on 1 df with the correction and 92.2053 without, both matching
`chisq.test`.

## 4. Every upper tail was computed by subtraction, and underflowed — **fixed**

**Severity: destroyed downstream work.**

A p-value is an upper tail, and every one of them was computed as
`1.0 - some_cdf(x)`. That subtraction has no digits left where the answer is
interesting: measured against `pchisq(x, 1, lower.tail = FALSE)`, the results
drifted below 1e-15 and hit exactly 0.0 past it.

| chi2 | before | R | now |
|---|---|---|---|
| 36 | 1.9732e-09 | 1.9732e-09 | 1.9732e-09 |
| 64 | 1.2212e-15 | 1.2442e-15 | 1.2442e-15 |
| 81 | **0.0** | 2.2572e-19 | 2.2572e-19 |
| 500 | **0.0** | 9.5054e-111 | 9.5054e-111 |

A p-value of zero is not a stronger result, it is a missing one, and it breaks
anything that takes a logarithm — which genomics does constantly, `-log10(p)`
being the y axis of every volcano plot including this runtime's own.
`spearman` returned exactly 0.0 on n = 272 for the same reason; it now returns
1.9895e-56, matching R.

**Fixed** by computing each tail from the side that has the digits:
`regularized_gamma_q`, `chi_square_sf`, `normal_sf` and `students_t_sf` are now
first-class rather than one minus their opposite, and every call site that
subtracted was converted.

## 5. `pnorm` was a ~7-significant-figure approximation — **fixed**

**Severity: precision limit, and worse in the tail than it looked.**

```
pnorm(1) - pnorm(-1):  before  0.6826894723352726
                       R       0.6826894921370858     (1.98e-8 relative)
                       now     0.6826894921370565     (4.3e-14 relative)
```

It was the Abramowitz & Stegun rational approximation, good to about 1.5e-7
absolute everywhere — which is a fixed *absolute* error, so in the tail it is
the whole answer. `pnorm(-10)` is 7.6199e-24; an approximation with 1e-7 error
cannot represent it at all.

**Fixed** by computing the normal tail from the incomplete gamma already in the
module — `Phi(x) = Q(1/2, x^2/2)` for the lower tail — which converges to
machine precision and adds no second approximation to maintain. This book's
numerical check no longer carries any named exception.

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

## 7. `permutation_test` was registered twice, and the dead copy won the arity check — **fixed**

**Severity: unusable as documented.**

Two implementations existed:

- `crates/bl-runtime/src/statistics.rs` — `(a, b, n_permutations: Int)`, with
  `Arity::Exact(3)`
- `crates/bl-runtime/src/stats.rs` — `(a, b, statistic: Str, n?)`, with
  `Arity::Range(3, 4)`

Dispatch reached `stats.rs` first, so it provided the behaviour. But both
registries feed one arity table and `statistics.rs` is appended second, so its
`Exact(3)` decided the arity — and the optional permutation count was rejected
before any code that could have used it ran:

```
permutation_test(a, b, "mean_diff", 20000)  -> ArityError: expected 3, got 4
permutation_test(a, b, 5000)                -> TypeError: requires Str, got Int
```

`fisher_exact` and `chi_square` were duplicated the same way; they happened to
agree on arity, so nothing showed.

**Fixed.** All three are gone from `statistics.rs`, along with four helpers that
nothing else used, and a test now asserts they stay gone. The two tests that had
been guarding the unreachable copies have been rewritten against the live ones,
and `permutation_test` gained the six it never had — including one that calls it
with four arguments.

## 8. `fisher_exact` reported only the sample odds ratio — **fixed**

**Severity: reporting gap.**

BioLang returned the cross-product `ad/bc`; R's `fisher.test` reports the
conditional maximum likelihood estimate. Both are standard and they answer
slightly different questions, but only one was on offer, so anyone
cross-checking against R found a mismatch and had to work out which was wrong.

**Fixed.** `fisher_exact` now returns both, each under its own name:
`odds_ratio` (unchanged, `sample_cross_product`) and `conditional_odds_ratio`,
with `conditional_confidence_interval` obtained by inverting the same
conditional test rather than from the Wald interval on the log of the sample
ratio.

Worth knowing for anyone comparing: on the Titanic 2x2 this gives 9.963354209
where `fisher.test` prints 9.965185. The difference is R's, not BioLang's —
`fisher.test` finds the root with `uniroot`'s default tolerance of about
1.2e-4. Solved tightly in R, the answer is 9.963354209, and the same holds for
the interval: [2.753383, 301.462338] against `fisher.test`'s
[2.753438, 300.682787] on the 10/2/3/15 table.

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

## 15. Student's t handed the tail to the normal above 100 degrees of freedom — **fixed**

**Severity: changed answers, in the direction that overstates significance.**

Found while fixing item 4, not while writing a chapter. `students_t_cdf`
short-circuited to `normal_cdf` for df > 100. The t distribution has heavier
tails than the normal at *every* finite df, so this returned p-values too small:

| df | t | true 2-sided p | what the normal gives | |
|---:|---:|---|---|---|
| 101 | 3 | 0.0034005 | 0.0026998 | 0.79x |
| 101 | 5 | 2.4199e-06 | 5.7330e-07 | **0.24x** |
| 2000 | 5 | 6.2329e-07 | 5.7330e-07 | 0.92x |

A factor of four at df = 101, which is an entirely ordinary sample size, and
still 8% out at df = 2000. Every t-test, correlation test and regression
coefficient on a sample above 100 was affected.

**Fixed** by deleting the short-circuit. The incomplete beta is right at any df
and costs a few dozen iterations.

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
