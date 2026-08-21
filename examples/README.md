# Examples

Every chapter's code, ready to run. **Generated** by
`node scripts/build-examples.mjs` from the book itself -- edit the chapter,
not these files.

```bash
bl run examples/ch04-centre.bl
```

The `.bl.md` files are the same code with the chapter's prose around it.
The BioLang workbench opens a folder of `.bl` and `.bl.md` files directly,
so pointing it at this directory gives you the whole book as a workspace
with the datasets already resolvable.

Run from the repository root, or set `BIOLANG_STATDATA` so the `statdata`
package can find its CSVs. See [Setup](../book/src/appendix-setup.md).

| Example | Chapter |
|---|---|
| `ch01-what-statistics-is-for.bl` | 1. What statistics is for |
| `ch02-kinds-of-data.bl` | 2. Kinds of data |
| `ch03-looking-at-data.bl` | 3. Looking at data |
| `ch04-centre.bl` | 4. The centre |
| `ch05-spread.bl` | 5. Spread and position |
| `ch06-shape-and-outliers.bl` | 6. Shape, skew and outliers |
| `ch07-transformations.bl` | 7. Transformations and standardising |
| `ch08-probability.bl` | 8. Probability, the parts you need |
| `ch09-distributions.bl` | 9. The distributions worth knowing |
| `ch10-sampling.bl` | 10. Samples, and how much they wobble |
| `ch11-confidence-intervals.bl` | 11. Confidence intervals |
| `ch12-tests-and-p-values.bl` | 12. Tests and p-values |
| `ch13-comparing-groups.bl` | 13. Comparing groups |
| `ch14-counts-and-tables.bl` | 14. Counts and tables |
| `ch15-correlation-and-regression.bl` | 15. Correlation and regression |
| `t01-look.bl` | Lesson 1: Load something and look at it |
| `t02-centre.bl` | Lesson 2: The centre that lies |
| `t03-spread.bl` | Lesson 3: One bad keystroke |
| `t04-uncertainty.bl` | Lesson 4: Your answer would have wobbled |
| `t05-pvalues.bl` | Lesson 5: Ask for a p-value |
| `t06-compare.bl` | Lesson 6: Compare two groups properly |
