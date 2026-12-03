# 2. Kinds of data

<div class="plainly">

**In one sentence.** A number in a column is not necessarily a quantity, and
what you are allowed to do with a variable depends on what kind of thing it is
rather than on what the computer will let you type.

</div>

<div class="first-look">

**Start here — no maths.**

- **Everyday question:** Is this column a name, an ordered label, a count or a measurement?
- **Look first:** What one value means in the real world, including its units and codes.
- **Useful answer:** The summaries and plots that make sense for that kind of value.
- **It cannot do:** Turn category codes such as `1`, `2`, `3` into genuine quantities.

</div>

Every method in the rest of this book expects a particular kind of variable.
Choose the wrong one and nothing complains: the code runs, a number comes out,
and it means nothing. This chapter is the vocabulary that stops that happening.

## The five kinds

**Nominal** — labels with no order. Species, hair colour, treatment group,
country. `setosa` is not less than `virginica`; they are just different.

**Ordinal** — labels *with* an order, but no meaningful distance between them.
Mild, moderate, severe. Strongly disagree to strongly agree. Tumour stage I to
IV. You know stage III is worse than stage II. You do not know it is worse by
the same amount that II is worse than I, and that is exactly what an average
would assume.

**Binary** — two categories. Survived or not, treated or control, present or
absent. A special case of nominal, but a useful one: it is the only categorical
variable whose mean means something, because the mean of a 0/1 column is the
proportion of 1s.

**Discrete** — counts. Insects on a plot, mutations in a genome, children in a
household. Whole numbers, and there is no such thing as 2.4 children in any
household, even though the average can be 2.4.

**Continuous** — measurements on a scale, where any value in a range is possible
and the precision is a property of the instrument. Weight, concentration, time,
temperature.

The line between discrete and continuous matters less than it seems — a count
big enough is usually treated as continuous, and that is fine. The line between
categorical and numeric matters enormously.

## A ten-second way to classify a column

Ask these questions in order:

1. **Are the values names or quantities?** If they are names, the variable is
   categorical even when the file stores `1`, `2`, `3`.
2. **If they are names, is there a defensible order?** No gives nominal; yes
   gives ordinal. Exactly two categories is also worth marking as binary.
3. **If they are quantities, are they counted or measured?** Whole objects or
   events are discrete counts; a measurement on a scale is continuous.
4. **What are the units and what does zero mean?** This decides whether ratios,
   logs and coefficients of variation will make sense later.

Some measurements have a true zero, where 0 means none of the thing: weight,
concentration. For those, "twice as much" makes sense. Others do not —
temperature in °C, calendar year — and for those differences make sense (20 °C
is ten degrees warmer than 10 °C) but ratios do not (it is not twice as hot).

Do not begin by asking which data type the software reports. Begin by completing
the sentence “one row records ___, and this column records ___ in ___ units.”
If that sentence is unclear, the analysis is not ready.

## The trap: categories stored as numbers

Michelson's data from [chapter 1](ch01-what-statistics-is-for.md) has a column
called `Expt` holding 1 to 5. Those are labels for five runs. They are stored as
integers, so this works:

```bio
import "statdata" as data

let morley = data.load("morley")
println("mean of Expt " + str(mean(col(morley, "Expt"))))
```

```text
mean of Expt 3.0
```

The average experiment is experiment 3. This is not a small error, and it is not
a rounding problem — the number is arithmetically correct and semantically
empty. Nothing in the data says `Expt` is a label, so nothing can warn you.

It gets subtler:

```bio
let cars = data.load("mtcars")

println("mean of cyl  " + str(round(mean(col(cars, "cyl")), 4)))
println("mean of am   " + str(round(mean(col(cars, "am")), 4)))
println("mean of gear " + str(round(mean(col(cars, "gear")), 4)))
```

```text
mean of cyl  6.1875
mean of am   0.4063
mean of gear 3.6875
```

Three means, computed identically, meaning three different things:

- **`am`** is 0 for automatic and 1 for manual. Its mean, 0.41, is the
  **proportion of manual cars**, which is a real and useful quantity. Binary
  columns are the exception.
- **`cyl`** is 4, 6 or 8 cylinders. A real count, so 6.19 is arithmetically
  meaningful — but no car has 6.19 cylinders, and only three values occur, so
  the mean describes a distribution with three spikes. [Chapter 3](ch03-looking-at-data.md)
  is about why that matters.
- **`gear`** is 3, 4 or 5 forward gears. 3.69 is on the boundary: a count, but
  one you would nearly always treat as a small set of ordered categories.

<div class="not-true">

**Not true.** If the column is numeric, numeric methods apply.

Whether a column is numeric is a fact about the file. Whether a variable is a
quantity is a fact about the world, and the file does not record it.

The check is a sentence, not a type: *does doubling this number mean twice as
much of something?* Twice the weight, yes. Twice the ozone, yes. Twice the
`Expt`, no. Twice the postcode, no. Twice the "moderate" on a five-point scale,
no.

</div>

## Ordinal data, and the argument about it

Ordered categories are the genuinely contested case, and you should know that
the argument exists rather than being told a rule.

Take a questionnaire scored 1 to 5, or a tumour staged I to IV. The order is
real: a 4 is better than a 3, and stage III is worse than stage II. What nobody
can say is that a 4 is exactly one unit better than a 3, or that each stage is
worse than the last by the same amount.

Compare that with a column that looks similar in a file but is not ordinal.
Guinea pigs in the tooth-growth experiment were given vitamin C at three doses:

```bio
let tooth = data.load("ToothGrowth")

println("doses " + str(unique(col(tooth, "dose"))))
println("supp  " + str(unique(col(tooth, "supp"))))
```

```text
doses [0.5, 1, 2]
supp  [VC, OJ]
```

Here `dose` is genuinely quantitative — milligrams per day — so the spacing is
real and treating it as a number is right. Note that the spacing is *not* even:
0.5 to 1 is a doubling, and 1 to 2 is another doubling, which is a good hint
that dose should be analysed on a log scale, as [chapter 7](ch07-transformations.md)
would suggest.

That is the difference from the questionnaire. Both columns hold a few small
numbers, but 1 mg is exactly 0.5 mg more than 0.5 mg, and no such statement can
be made about a 4 and a 3.

The usual advice: average an ordinal variable only if you are prepared to defend
the claim that its steps are equal. The safer alternatives are the median and
the rank-based methods in [chapter 13](ch13-comparing-groups.md), which use only
the order and are not troubled by the spacing at all.

And sometimes only part of a column is ordered:

```bio
println("classes " + str(unique(col(data.load("titanic"), "Class"))))
```

```text
classes [1st, 2nd, 3rd, Crew]
```

First, second and third class are ordered. `Crew` is not fourth class; it is a
different kind of thing that happens to be in the same column. Treating this as
ordinal puts crew members below third-class passengers on a scale where they do
not sit at all.

## Frequency tables

For a categorical variable, the summary is not a mean. It is a count of each
value.

```bio
let species = col(data.load("iris"), "Species")

for s in unique(species) {
    println(s + "  " + str(len(filter(species, |v| v == s))))
}
```

```text
setosa  50
versicolor  50
virginica  50
```

Fifty of each — this dataset is balanced by design, which is worth noticing
because most are not.

## Contingency tables

Two categorical variables together give a table of counts, one cell per
combination. This is the hair and eye colour of 592 statistics students. The
code below only counts each hair–eye combination and lines the numbers up; you
can skip to the output.

```bio
let hair = data.load("haireye")
let h = col(hair, "Hair")
let e = col(hair, "Eye")
let f = col(hair, "Freq")

println("            " + join(map(unique(e), |x| pad_right(x, 8, " ")), ""))
for hv in unique(h) {
    let cells = map(unique(e), |ev|
        pad_right(str(sum(map(filter(range(0, len(h)), |i| h[i] == hv and e[i] == ev), |i| f[i]))), 8, " "))
    println(pad_right(hv, 12, " ") + join(cells, ""))
}
```

```text
            Brown   Blue    Hazel   Green   
Black       68      20      15      5       
Brown       119     84      54      29      
Red         26      17      14      14      
Blond       7       94      10      16      
```

The interesting cells are the corners. Of the 127 blond students, 94 have blue
eyes and 7 have brown. Of the 108 with black hair, 68 have brown eyes and 20
have blue. That is a strong association, and [chapter 14](ch14-counts-and-tables.md)
is about measuring it and deciding whether it could be chance.

The same sixteen numbers as bars:

<figure class="bl-figure">

{{#include ../../figures/out/ch02-haireye.svg}}

<figcaption><span class="bl-figure-number">Figure 2.1.</span> Eye colour within
each hair colour. Blond and blue on the right, black and brown on the left, and
the two middle groups mixed. The heights are counts rather than rates, so the
groups are also unequal in size — brown hair is simply the commonest, which is
worth seeing before any test is run on it.</figcaption>
</figure>

```bio
fn cell(hv, ev) {
    sum(map(filter(range(0, len(h)), |i| h[i] == hv and e[i] == ev), |i| f[i]))
}

let counts = table(map(["Black", "Brown", "Red", "Blond"], |hv| {
    hair: hv,
    Brown: cell(hv, "Brown"),
    Blue: cell(hv, "Blue"),
    Hazel: cell(hv, "Hazel"),
    Green: cell(hv, "Green")
}))

plot(counts, {
    type: "bar",
    x: "hair",
    y: ["Brown", "Blue", "Hazel", "Green"],
    xlabel: "hair colour",
    ylabel: "students"
})
```

Naming four columns in `y` draws four bars per group on one shared scale, which
is what makes the groups comparable.

<div class="not-true">

**Not true.** The bars start where the data starts, so the picture is fine.

A bar's length is read as the quantity, which only works if the axis starts at
zero. Counts of 100 and 104 drawn on an axis running from 100 to 104 become a
bar of nothing beside a full-height one, and the reader sees a difference of
forty times where the data holds four percent.

This is the commonest way to mislead with a chart, and it is usually not
deliberate — most plotting tools scale to the data by default, because that is
right for a scatter plot and they do not distinguish. Check the axis on every
bar chart you are shown, including your own.

(A line or scatter plot is a different case: nothing there is read as a length,
so framing the data it has is the correct behaviour.)

</div>

Note what the table is not: it has no mean, no standard deviation and no
correlation, because none of those exist for labels. Everything you can say
about this data is a statement about counts and proportions.

## Units, coding and writing it down

Two habits that prevent more errors than any statistical method.

**Record the units.** A column called `weight` is not data until you know
whether it is grams or kilograms, and whether the values were rounded. Almost
every dataset in this book needed a line of documentation to be usable — the
speed of light with 299,000 subtracted, ozone in parts per billion, dried plant
weight in grams.

**Write down the coding.** `am` is 0 = automatic, 1 = manual. That fact lives
nowhere in the numbers. A **data dictionary** — one line per column giving its
name, kind, units and codes — is the cheapest insurance in the whole subject,
and the only reliable protection against the `mean(Expt)` mistake.

This book keeps one for every dataset it uses: see
[the datasets](data/index.md), which record where each came from and what was
changed on the way in.

<div class="not-true">

**Not true.** Missing values are just blanks; the software handles them.

Software handles them by removing them, and the removal is silent. In
[chapter 1](ch01-what-statistics-is-for.md), 37 of 153 ozone readings are
absent, so every ozone calculation in this book is about the 116 days when the
monitor worked.

That is usually the only option, and it is only safe if the missing days are
missing for reasons unrelated to ozone. Whether that is true is a question about
the monitor, not about the data. Check how much is missing, say so, and think
about why — a missingness that depends on the value itself is a bias, and
[chapter 1](ch01-what-statistics-is-for.md) has already said what statistics can
do about bias.

</div>

## What summary goes with what kind

| Kind | Centre | Spread | Plot |
|---|---|---|---|
| Nominal | Mode (the commonest) | — | Bar chart |
| Ordinal | Median | Range, IQR | Bar chart |
| Binary | Proportion | — | Bar chart |
| Discrete | Mean or median | SD, IQR | Histogram, bar chart |
| Continuous | Mean or median | SD, IQR | Histogram, density, ECDF |

The dashes are not omissions. There is no spread of a nominal variable, because
spread measures distance and labels have none.

## What to report

State the observational unit, each variable's kind, measurement units, category
codes, missing-value code and number missing. This short data dictionary makes
every later summary easier to interpret and reproduce.

## What to remember

- The kind of a variable is a fact about the world; the type in the file is a
  fact about the file, and they disagree often.
- A mean of a coded category is arithmetically valid and meaningless. Nothing
  will warn you.
- Binary is the exception: the mean of a 0/1 column is a proportion.
- Ordinal data has order but not spacing. Prefer the median and rank-based
  methods unless you can defend equal steps.
- Categorical variables are summarised by counts, in frequency and contingency
  tables.
- Write down units and codes. It prevents more errors than any technique in this
  book.

Next: [looking at data](ch03-looking-at-data.md) — the step everyone skips, and
the one that catches most of what goes wrong.
