# Workshop 19: a table with more than four cells

**Problem.** Hair colour and eye colour were recorded for 592 students. Are the
two related, and if they are, which combinations carry the relationship?

**Read first:** [chapter 14](../ch14-counts-and-tables.md) for contingency
tables, expected counts and χ², and [chapter 2](../ch02-kinds-of-data.md) for
categorical variables.

## 1. Briefing

A 2×2 table has one comparison in it. A table with four hair colours and four
eye colours has sixteen cells, and a single test of the whole table cannot say
where an association sits. The job has two parts: test the table, then look
cell by cell at what produced the result.

## 2. Units and design

One student is one unit. The [`haireye` dataset](../data/haireye.md) is already
counted up: each of its 32 rows is one combination of hair colour, eye colour
and sex, and `Freq` says how many students had it. Here the two sexes are added
together to give a 4×4 table, which is the table the original survey
published; the split by sex was added to the dataset later for teaching. The students were members of statistics classes
at one university, not a random sample of any wider population.

## 3. Look first

groups differ in size as well as in make-up.</figcaption>

The counts behind the figure, one row for each hair colour:

```bio
import "statdata" as data

let h = data.load("haireye")
let hair = col(h, "Hair")
let eye = col(h, "Eye")
let freq = col(h, "Freq")
let hairs = ["Black", "Brown", "Red", "Blond"]
let eyes = ["Brown", "Blue", "Hazel", "Green"]
fn count(a, b) {
    sum(map(filter(range(0, len(freq)), |i| hair[i] == a and eye[i] == b),
            |i| freq[i]))
}
let observed = map(hairs, |a| map(eyes, |b| count(a, b)))

println("eye colours " + str(eyes))
for i in range(0, 4) {
    println(hairs[i] + " hair " + str(observed[i]) +
            ", total " + str(sum(observed[i])))
}
println("students " + str(sum(freq)))
```

Brown eyes are the commonest in every row but one: among blond students, 94 of
127 have blue eyes.

## 4. Analyse

`chi_square_contingency` takes the table as a list of rows. Its **expected
counts** are what each cell would hold if hair and eye colour were unrelated,
given the row and column totals.

```bio
let test = chi_square_contingency(observed)

println("chi-square " + str(round(test.chi2, 2)) + ", df " + str(test.df) +
        ", p " + (if test.p_value < 0.001 { "below 0.001" }
                  else { str(round(test.p_value, 3)) }))
for i in range(0, 4) {
    println(hairs[i] + " expected " +
            str(map(test.expected[i], |x| round(x, 1))))
}
println("smallest expected count " +
        str(round(min(map(test.expected, |r| min(r))), 1)))
```

The degrees of freedom are (4 − 1) × (4 − 1) = 9. If the two colours were
unrelated, χ² would be somewhere near 9; it is 138. The p-value is far too
small to be chance. Every expected count is above 5, so the χ² approximation
from chapter 14 is safe here.

A tiny p-value says the table as a whole departs from independence. It does not
say where. For that, compare each cell with its expected count. Dividing the
gap by the square root of the expected count puts all sixteen cells on one
scale; the result is called a **Pearson residual**. Its square is that cell’s
share of χ², so the largest residuals are the cells that drive the result. As a
rough guide, values beyond about 2 in either direction mark cells well away
from what independence predicts.

```bio
fn residual(i, j) {
    (observed[i][j] - test.expected[i][j]) / sqrt(test.expected[i][j])
}
for i in range(0, 4) {
    println(hairs[i] + " residuals " +
            str(map(range(0, 4), |j| round(residual(i, j), 1))))
}
let big = [[3, 1], [3, 0], [0, 0], [0, 1]]
let part = sum(map(big, |c| residual(c[0], c[1]) * residual(c[0], c[1])))
println("four largest cells: " + str(round(part, 1)) + " of " +
        str(round(test.chi2, 1)) + ", " +
        str(round(100.0 * part / test.chi2, 1)) + "%")
```

Read the residuals in the same column order as before: brown, blue, hazel,
green. Blond students have far more blue eyes than expected (94 against 46.1)
and far fewer brown (7 against 47.2). Black-haired students show the reverse:
more brown eyes and fewer blue. Those four cells supply about four fifths of
χ². Red hair with green eyes (14 against 7.7) is a smaller departure in the
same direction. Brown hair, the largest group, is close to independence
throughout.

## 5. Decision

Hair and eye colour are clearly related in these students, and the relation is
concentrated at the two ends: blond with blue, black with brown. Report the
test once, then the cells. A reader learns more from “94 blond students had
blue eyes where 46 were expected” than from the size of the p-value.

## 6. Challenge the conclusion

- The students chose a statistics course at one university. The strength of the
  pattern in another population, with different ancestry, could differ a great
  deal.
- Someone decided where “brown” hair ends and “blond” begins. Different
  category boundaries give a different table.
- The residuals were inspected after the test, sixteen at once. They describe
  this table; they are not sixteen separate confirmed findings.
- The table adds groups of students together. [Workshop 3](w03-composition.md)
  shows how combining groups can change a comparison, so a pattern in the
  combined table need not hold in each group that went into it.
- χ² treats the colours as unordered labels and says nothing about the size of
  the association. A very large sample makes even a weak association
  significant.

## 7. Report

> Among 592 students, hair colour and eye colour were associated (χ² = 138.3,
> df = 9, p < 0.001; all expected counts above 5). The association was
> concentrated in four cells: blond hair with blue eyes (94 observed, 46.1
> expected) and with brown eyes (7 observed, 47.2 expected), and black hair
> with brown eyes (68 observed, 40.1 expected) and with blue eyes (20 observed,
> 39.2 expected). These four cells account for 81.5% of χ². The students were a
> convenience sample from statistics classes at one university.

Continue with [counts and tables](../ch14-counts-and-tables.md) and
[Workshop 3](w03-composition.md) for what happens when a third variable is
added.
