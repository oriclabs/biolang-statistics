# 14. Counts and tables

<div class="plainly">

**In one sentence.** When the outcome is a category rather than a number, the
data is a table of counts — and the biggest danger is not the test you choose
but the table you decided to build.

</div>

<div class="first-look">

**Start here — no maths.**

- **Everyday question:** Does the proportion with an outcome differ between categories?
- **Look first:** The raw 2 × 2 counts and percentages using the correct denominator.
- **Useful answer:** Risk difference for practical change, relative risk for multiplication, and odds ratio when the design requires it.
- **It cannot do:** Remove confounding; a combined table can even reverse the patterns inside its subgroups.

</div>

Everything so far measured something: minutes, grams, km/s. Often the outcome
is a category instead. Admitted or rejected. Survived or did not. The methods
are simpler than for numbers. The traps are worse.

## Counts are integers, and integers divide badly

One practical thing first, because every proportion in this chapter is a count
divided by a count:

```bio
println(344 / 470)
println(float(344) / 470)
```

```text
0
0.7319148936170212
```

Dividing two integers in BioLang gives an integer. `344 / 470` is 0, not 0.73.
Every count you read out of a table is an integer, so **wrap the numerator in
`float()` before dividing** or your proportions will silently be zero.

This is the kind of error a plotted figure catches instantly and a summary
table does not.

## One table, several honest answers

Of the 2201 people aboard the Titanic, the recorded outcome by sex:

```bio
import "statdata" as data

let t = data.load("titanic")
let sex = col(t, "Sex")
let survived = col(t, "Survived")
let freq = col(t, "Freq")

fn n(s, v) {
    sum(map(filter(zip(zip(sex, survived), freq), |r| r[0][0] == s and r[0][1] == v), |r| r[1]))
}

let fy = n("Female", "Yes")
let fn_ = n("Female", "No")
let my = n("Male", "Yes")
let mn = n("Male", "No")

println("women survived " + str(fy) + " of " + str(fy + fn_))
println("men   survived " + str(my) + " of " + str(my + mn))
```

```text
women survived 344 of 470
men   survived 367 of 1731
```

Now, four different ways of saying how much sex mattered — all correct, all
different numbers:

```bio
let risk_women = float(fy) / (fy + fn_)
let risk_men = float(my) / (my + mn)

println("risk women      " + str(round(risk_women, 4)))
println("risk men        " + str(round(risk_men, 4)))
println("risk difference " + str(round(risk_women - risk_men, 4)))
println("relative risk   " + str(round(risk_women / risk_men, 4)))
println("odds ratio      " + str(round(float(fy * mn) / (fn_ * my), 4)))
```

```text
risk women      0.7319
risk men        0.212
risk difference 0.5199
relative risk   3.4522
odds ratio      10.147
```

**Risk difference** (0.52): 52 more women survived per hundred. This is the one
that tells you the practical size of the effect, and the one most often left
out.

**Relative risk** (3.45): women were 3.45 times as likely to survive. Intuitive,
and the usual choice when you can measure risk directly.

**Odds** divide survivors by non-survivors, not by everyone. Women: 344
survived and 126 did not, so their odds were 344 ÷ 126 = 2.73. Men: 367 ÷ 1364
= 0.27. A risk of 0.73 and odds of 2.73 describe the same women; they are two
ways of writing one fact.

**Odds ratio** (10.15): the odds of survival were 10 times higher for women
(2.73 ÷ 0.27).
The largest number of the three, and the one most likely to be misread.

<div class="not-true">

**Not true.** An odds ratio of 10 means women were ten times as likely to
survive.

That is the relative risk, and it was 3.45. Odds are not probabilities: an odds
ratio always sits further from 1 than the corresponding risk ratio, and the gap
grows as the outcome becomes common. Here the outcome is very common among
women, so 3.45 becomes 10.15.

Odds ratios are used because they behave well in case-control studies and drop
out of logistic regression. They are routinely reported as though they were
risk ratios, which overstates the effect — sometimes by a factor of three, as
here.

</div>

### An interval for each measure

Each of those is an estimate, so each needs an interval. The standard
large-sample versions take a few lines. The two ratios are skewed, so their
intervals are worked out on the log scale and converted back, which is why they
are not symmetric around the estimate.

```bio
let n_women = fy + fn_
let n_men = my + mn
let risk_diff = risk_women - risk_men
let rel_risk = risk_women / risk_men
let odds_ratio = float(fy * mn) / (fn_ * my)

let se_diff = sqrt(risk_women * (1.0 - risk_women) / n_women + risk_men * (1.0 - risk_men) / n_men)
let se_log_rr = sqrt(1.0 / fy - 1.0 / n_women + 1.0 / my - 1.0 / n_men)
let se_log_or = sqrt(1.0 / fy + 1.0 / fn_ + 1.0 / my + 1.0 / mn)

println("risk difference " + str(round(risk_diff, 3)) + "   95% CI " +
        str(round(risk_diff - 1.96 * se_diff, 3)) + " to " + str(round(risk_diff + 1.96 * se_diff, 3)))
println("relative risk   " + str(round(rel_risk, 2)) + "   95% CI " +
        str(round(exp(log(rel_risk) - 1.96 * se_log_rr), 2)) + " to " + str(round(exp(log(rel_risk) + 1.96 * se_log_rr), 2)))
println("odds ratio      " + str(round(odds_ratio, 2)) + "   95% CI " +
        str(round(exp(log(odds_ratio) - 1.96 * se_log_or), 2)) + " to " + str(round(exp(log(odds_ratio) + 1.96 * se_log_or), 2)))
```

The formulas are written out so you can see them once. In your own work,
`stat.risk_comparison(344, 126, 367, 1364)` from the statistics package returns
all three measures with these intervals in one call.

```text
risk difference 0.52   95% CI 0.475 to 0.564
relative risk   3.45   95% CI 3.1 to 3.84
odds ratio      10.15   95% CI 8.03 to 12.83
```

- **Risk difference:** between 48 and 56 more survivors per hundred women than
  per hundred men.
- **Relative risk:** women were between 3.1 and 3.8 times as likely to survive.
- **Odds ratio:** the odds of survival were between 8 and 13 times higher for
  women.

"No difference" is 0 for a difference and 1 for a ratio, and none of the three
intervals comes anywhere near its own no-difference value. These are
large-sample formulas: fine for counts in the hundreds, as here, and
unreliable when any cell of the table is small.

Whether the difference is more than chance:

```bio
let f = fisher_exact(fy, fn_, my, mn)
println("fisher odds ratio " + str(round(f.odds_ratio, 4)))
# The p-value is around 1e-96, which prints as a wall of zeros. Scale it so the
# exponent is readable: this is p x 10^96.
println("p x 10^96         " + str(round(f.p_value * 1000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000.0, 3)))
```

```text
fisher odds ratio 10.147
p x 10^96         2.691
```

So p = 2.69 × 10⁻⁹⁶. Fisher's exact test computes this directly from the
hypergeometric distribution, with no large-sample approximation — which is why
it stays usable when χ² does not.

Its odds ratio here is 10.147, the same sample ratio we calculated. Worth
knowing if you compare against R: `fisher.test` reports 10.1319 instead,
because R returns a *conditional maximum-likelihood* estimate rather than the
sample ratio. Both are standard and they answer slightly different questions,
but they are not interchangeable and the two tools do not agree by default.

## Chi-square, and what expected counts mean

The other standard test compares what you observed against what you would
expect if the two variables were unrelated. That expectation comes from the
margins: if 40% of everyone was admitted, then 40% of the men should have been.

```bio
let ucb = data.load("berkeley")
let gender = col(ucb, "Gender")
let admit = col(ucb, "Admit")
let count = col(ucb, "Freq")

fn cell(g, a) {
    sum(map(filter(zip(zip(gender, admit), count), |r| r[0][0] == g and r[0][1] == a), |r| r[1]))
}

let obs = [cell("Male", "Admitted"), cell("Male", "Rejected"),
           cell("Female", "Admitted"), cell("Female", "Rejected")]
let grand = sum(obs)
let men = obs[0] + obs[1]
let women = obs[2] + obs[3]
let admitted = obs[0] + obs[2]
let rejected = obs[1] + obs[3]
let expected = [float(men * admitted) / grand, float(men * rejected) / grand,
                float(women * admitted) / grand, float(women * rejected) / grand]

println("observed " + str(obs))
println("expected " + str(map(expected, |e| round(e, 1))))
```

```text
observed [1198, 1493, 557, 1278]
expected [1043.5, 1647.5, 711.5, 1123.5]
```

155 more men were admitted than independence predicts, and 155 fewer women. χ²
adds up those gaps, scaled by how big each expected count was. Hand the table
to `chi_square_contingency`, one row per gender, and it does all of that:

```bio
let table = [[obs[0], obs[1]], [obs[2], obs[3]]]
let test = chi_square_contingency(table)

println("chi2 " + str(round(test.chi2, 4)))
println("df   " + str(test.df))
println("p    " + str(test.p_value))
println("yates correction " + str(test.yates_correction))
println("chi2 without it  " + str(round(chi_square_contingency(table, {correct: false}).chi2, 4)))
```

```text
chi2 91.6096
df   1
p    0.0000000000000000000010557968087827943
yates correction true
chi2 without it  92.2053
```

**df** is the degrees of freedom: how many cells are free to vary once the row
and column totals are fixed. For a table it is (rows − 1) × (columns − 1), so a
2×2 table has 1.

A 2×2 table gets **Yates' continuity correction** by default, which shaves half
a unit off each deviation before squaring it — the same idea as the continuity
correction in [chapter 13](ch13-comparing-groups.md), and the same default R
uses. Pass `{correct: false}` for the uncorrected statistic, which is the plain
sum of scaled gaps described above.

The rule to remember is about **expected** counts, not observed ones: the
approximation needs every expected count to be at least about 5. Cells that are
observed as zero are fine; cells *expected* to be near zero are not. When the
table is sparse, use Fisher's exact test, which needs no approximation.

<div class="plainly">

**A different chi-square test.** `chi_square(observed, expected)` is the
**goodness of fit** test. It compares counts against proportions you fixed in
advance — is this die fair? — and has one degree of freedom fewer than the
number of categories. Do not hand it a cross-classified table with expected
counts worked out from that table's own margins: the statistic comes out right
and the p-value does not, because the degrees of freedom are wrong. A table of
counts classified by two variables wants `chi_square_contingency`.

</div>

## The trap: Berkeley, 1973

In autumn 1973, 4526 people applied to graduate study at Berkeley.

```bio
let dept = col(ucb, "Dept")

fn total(g, outcome, d) {
    let rows = filter(zip(zip(admit, gender), zip(dept, count)),
                      |r| r[0][1] == g and r[0][0] == outcome and (d == "" or r[1][0] == d))
    sum(map(rows, |r| r[1][1]))
}
fn rate(g, d) {
    let yes = total(g, "Admitted", d)
    100.0 * yes / (yes + total(g, "Rejected", d))
}

println("men   " + str(round(rate("Male", ""), 1)) + "%")
println("women " + str(round(rate("Female", ""), 1)) + "%")
```

```text
men   44.5%
women 30.4%
```

44.5% against 30.4%, on thousands of applications. We computed the χ² above: the
gap is not chance. It looks like clear evidence of discrimination against women,
and in 1975 it was published in *Science* precisely because it looked that way.

Now split it by the department people actually applied to:

```bio
for d in ["A", "B", "C", "D", "E", "F"] {
    println(d + "  men " + str(round(rate("Male", d), 1)) +
            "%   women " + str(round(rate("Female", d), 1)) + "%")
}
```

```text
A  men 62.1%   women 82.4%
B  men 63.0%   women 68.0%
C  men 36.9%   women 34.1%
D  men 33.1%   women 34.9%
E  men 27.7%   women 23.9%
F  men 5.9%   women 7.0%
```

**Women were admitted at a higher rate in four of the six departments.** In
department A, by twenty points.

<figure class="bl-figure">

{{#include ../../figures/out/ch14-berkeley.svg}}

<figcaption><span class="bl-figure-number">Figure 14.1.</span> The same 4526
applications. On the left, the university total. On the right, the six
departments people applied to. The count under each pair is how many women
applied there — which is where the explanation lives.</figcaption>
</figure>

Nothing is wrong with either calculation. Both are the same data, correctly
summarised.

The resolution is in the figure's small print. Departments A and B admitted
around 60% of applicants — and 825 of A's 933 applicants were men, against 108
women. Departments C, E and F admitted between 6% and 37% — and those are where
women applied in numbers. Women applied disproportionately to the competitive
departments, so the *university average* for women is an average over harder
choices.

This is **Simpson's paradox**: an association present in every subgroup can
reverse when the subgroups are pooled, if the subgroups differ both in outcome
rate and in composition.

<div class="not-true">

**Not true.** A trend in the whole dataset must appear in its parts.

It need not, and it can reverse completely. Aggregating is not a neutral act —
it is a modelling decision, and pooling over a variable related to both the
predictor and the outcome can invert the answer.

</div>

The uncomfortable part is that no test detects this. The aggregate χ² is
enormous and correct. Splitting by department is a decision you had to know to
make, from knowing how admissions work — and the same data pooled a different
way, or split on something irrelevant, gives yet other answers.

<div class="plainly">

Which table you build is a stronger assumption than any test you run on it.
"Adjust for department" and "do not adjust for department" are different
scientific claims about how the world works, and the data cannot choose between
them for you.

</div>

## Paired categories

One more distinction, matching the paired/unpaired split from
[chapter 12](ch12-tests-and-p-values.md). If each row is one subject measured
twice — before and after, or two tests on the same sample — the table is
**paired**, and χ² and Fisher are both wrong for it. **McNemar's test** is the
paired version, and it looks only at the disagreements: the cases that changed
one way against the cases that changed the other. The agreements carry no
information about change.

In a survey, 1,600 people were asked twice, a month apart, whether they
approved of the president. 794 approved both times and 570 disapproved both
times. 150 changed from approve to disapprove and 86 the other way.

```bio
# Rows: first survey (approve, disapprove). Columns: second survey.
let change = mcnemar_test([[794, 150], [86, 570]])
println("changed their answer  " + str(change.discordant))
println("chi-square            " + str(round(change.statistic, 2)))
println("p-value               " + str(round(change.p_value, 6)))
```

```text
changed their answer  236
chi-square            16.82
p-value               0.000041
```

Only the 236 who changed enter the calculation. If opinion had not shifted,
they would split about evenly; 150 against 86 is too lopsided for that. A
chi-square test on the same four counts would instead ask whether the two
answers are associated, and of course they are: most people said the same
thing twice.

## What to remember

- `float()` your counts before dividing, or every proportion is zero.
- Report the risk difference. It is the one with practical meaning.
- An odds ratio is not a risk ratio, and is always further from 1.
- Expected counts under 5 break χ²; Fisher's exact test does not need them.
- `chi_square` is goodness of fit; a cross-classified table wants
  `chi_square_contingency`, and the difference is the degrees of freedom.
- A pooled table can reverse every subgroup in it.
- Deciding what to put in the table is the biggest assumption you will make.

Next: [correlation and regression](ch15-correlation-and-regression.md) — two
numbers at once, and what a line through them can and cannot support.
