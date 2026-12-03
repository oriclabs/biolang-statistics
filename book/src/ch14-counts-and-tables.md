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
println("chi2     " + str(round(chi_square(obs, expected).chi2, 4)))
```

```text
observed [1198, 1493, 557, 1278]
expected [1043.5, 1647.5, 711.5, 1123.5]
chi2     92.2053
```

155 more men were admitted than independence predicts, and 155 fewer women. χ²
adds up those gaps, scaled by how big each expected count was.

The rule to remember is about **expected** counts, not observed ones: the
approximation needs every expected count to be at least about 5. Cells that are
observed as zero are fine; cells *expected* to be near zero are not. When the
table is sparse, use Fisher's exact test, which needs no approximation.

## Two chi-square tests, and which degrees of freedom

That calculation used `chi_square(observed, expected)`, which is a **goodness of
fit** test: it compares k counts against k proportions you fixed in advance, and
it has k − 1 degrees of freedom. Four counts, three degrees of freedom.

But the expected counts above were not fixed in advance. They were computed from
the table's own margins, and estimating them costs degrees of freedom — one for
each row total and one for each column total that had to be matched. What is
left is (rows − 1)(columns − 1), which for a 2×2 table is **1**, not 3.

The right entry point knows that:

```bio
let table = [[1198.0, 1493.0], [557.0, 1278.0]]
let test = chi_square_contingency(table)

println("chi2 " + str(round(test.chi2, 4)))
println("df   " + str(test.df))
println("p    " + str(test.p_value))
println("yates correction " + str(test.yates_correction))
```

```text
chi2 91.6096
df   1
p    0.0000000000000000000010557968087827943
yates correction true
```

The statistic is slightly smaller than the 92.2053 above because a 2×2 table
gets **Yates' continuity correction** by default, which shaves half a unit off
each deviation before squaring it — the same idea as the continuity correction
in [chapter 13](ch13-comparing-groups.md), and the same default R uses. Pass
`{correct: false}` for the uncorrected 92.2053.

<div class="plainly">

**The rule.** Counts against proportions you decided beforehand:
`chi_square`. A table of counts cross-classified by two variables:
`chi_square_contingency`. Reaching for the first when you mean the second gives
a statistic that is right and a p-value that is not.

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
