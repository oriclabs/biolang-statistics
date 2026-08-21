# BioLang findings from writing this book

Ten issues found while writing the fifteen chapters against the runtime, each hit
by trying to do something a statistics course needs and each verified against R
4.6.1 or against the source.

They are recorded here rather than only in the chapters that mention them,
because a callout in a statistics book helps that book's readers and does
nothing for the runtime. Items 1 to 4 change answers; the rest are traps,
precision limits, or ergonomics.

Verified with `bl` built from `crates/bl-runtime` at commit `a54b766`; the two
items marked fixed were fixed in `3c47bde` and `9b128ae`.

---

## 1. `ttest` is Student's only, and silently ignores an options record

**Severity: changes answers.**

`ttest(a, b)` is the equal-variance (Student) test. There is no Welch option,
and Welch is the better default — it is what R gives you unless you ask
otherwise, and it costs almost nothing when variances are equal.

Worse, an options record is accepted and discarded:

```bio
ttest(a, b, {welch: true})   // returns the Student result, no warning
```

On two groups with a five-fold difference in spread:

| | p |
|---|---|
| BioLang `ttest` | 0.005241 |
| R `t.test(var.equal = TRUE)` | 0.005241 |
| R `t.test()` — Welch | **0.018431** |

A factor of 3.5, in the direction of overstating significance. Unequal spread is
the normal case for counts, where variance grows with the mean.

**Suggested:** add `{welch: true}`, and reject unknown option keys rather than
ignoring them. The silent-ignore is arguably the worse half — it makes a
correct-looking call return the wrong test.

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

**Suggested order:** finish the `plot.rs` options — `ecdf_plot` and
`density_plot` are now in, and `scatter` is reachable as
`plot(table, {type: "scatter"})`, which leaves the multi-panel and multi-series
cases; consider `plotters` as an optional backend for publication-grade static
charts; and emit ECharts option JSON for the workbench, where a browser is
already present and interactivity is the actual win. That last one needs no
Rust dependency at all.

The four hand-written figures have become five: chapter 3's three-bandwidth
comparison is also hand-drawn, because comparing curves on one pair of axes is
exactly the multi-series case no builtin covers.
