# Lesson 6: Compare two groups properly

<div class="plainly">

**Twenty minutes.** The same twenty numbers, the same difference, two tests —
and a p-value that changes by a factor of thirty depending on which you pick.

</div>

## Run this

In 1908 a chemist at the Guinness brewery, publishing under the name "Student",
compared two sleeping drugs on ten patients. Each patient took **both** drugs,
and the extra hours of sleep were recorded.

```bio
import "statdata" as data

let extra = col(data.load("sleep"), "extra")
let drug1 = slice(extra, 0, 10)
let drug2 = slice(extra, 10, 20)

println("drug 1 mean " + str(mean(drug1)))
println("drug 2 mean " + str(round(mean(drug2), 2)))
println("difference  " + str(round(mean(drug2) - mean(drug1), 2)))
```

```text
drug 1 mean 0.75
drug 2 mean 2.33
difference  1.58
```

Drug 2 bought patients about an hour and a half more sleep. Is that real, or the
kind of gap ten patients would show by luck?

## The obvious test

```bio
let wrong = ttest(drug1, drug2)
println("as 20 patients: p = " + str(round(wrong.p_value, 5)))
```

```text
as 20 patients: p = 0.07919
```

p = 0.079, above the conventional 0.05. In a great many papers this becomes "no
significant difference between the drugs" and the analysis stops.

That conclusion is wrong — and not because of anything to do with thresholds.
**The test is wrong.** It treats the twenty numbers as twenty unrelated
patients. There were ten patients, measured twice each.

## Look at the actual data

```bio
println("patient  drug 1  drug 2  gain")
for i in range(0, 10) {
    println(pad_left(str(i + 1), 6, " ") + "  " +
            pad_left(str(float(drug1[i])), 6, " ") + "  " +
            pad_left(str(float(drug2[i])), 6, " ") + "  " +
            pad_left(str(round(float(drug2[i]) - float(drug1[i]), 1)), 4, " "))
}
```

```text
patient  drug 1  drug 2  gain
     1     0.7     1.9   1.2
     2    -1.6     0.8   2.4
     3    -0.2     1.1   1.3
     4    -1.2     0.1   1.3
     5    -0.1    -0.1   0.0
     6     3.4     4.4   1.0
     7     3.7     5.5   1.8
     8     0.8     1.6   0.8
     9     0.0     4.6   4.6
    10     2.0     3.4   1.4
```

Read down the last column. **Every single patient did at least as well on drug
2**, nine of them strictly better and one unchanged. Not one got worse.

Now read down the first two columns. Patient 4 slept less on both drugs; patient
7 slept more on both. Patients differ from each other enormously — far more than
the drugs differ from each other.

```bio
println("spread between patients " + str(round(stdev(drug1), 2)))
println("spread of the gains     " +
        str(round(stdev(map(range(0, 10), |i| float(drug2[i]) - float(drug1[i]))), 2)))
```

```text
spread between patients 1.79
spread of the gains     1.23
```

That patient-to-patient spread is noise as far as the drug question is
concerned, and the two-sample test has to fight through all of it.

## The right test

Compare each patient with themselves.

```bio
let right = ttest_paired(drug1, drug2)
println("as 10, twice  : p = " + str(round(right.p_value, 6)))
```

```text
as 10, twice  : p = 0.002833
```

p = 0.0028. The same twenty numbers, the same 1.58 hours, and a p-value nearly
thirty times smaller — from "nothing here" to strong evidence.

Nothing was manipulated. The first test threw away the pairing, and with it most
of the information the experiment was designed to collect.

## The thing to notice

<div class="plainly">

The **design** chooses the test. Who was measured, how many times, under what
conditions — that is settled before any data exists, and it determines what
analysis is legitimate.

No amount of care afterwards recovers from getting it wrong.

</div>

A short version of the decision:

| Your situation | Test |
|---|---|
| Two independent groups | Two-sample t-test |
| One group measured twice | **Paired** t-test |
| More than two independent groups | ANOVA, then look at which pairs |
| Two groups, small and clearly skewed | Wilcoxon rank-sum |
| Counts in categories | Chi-square, or Fisher's exact for small counts |

<div class="not-true">

**Not true.** Three groups means three t-tests.

Three tests at 5% each give you about a 14% chance of at least one false
positive — [lesson 5](t05-pvalues.md) again, in miniature. ANOVA asks "is there
any difference among these groups" once, and only then do you look at pairs,
with a correction.

</div>

<div class="not-true">

**Not true.** p = 0.0028 means the drug effect is large.

It means a gap this size would be very rare if the two drugs were the same.
How large the effect is, is the 1.58 hours —
and that number, with an interval around it, is what a doctor needs. A tiny
effect measured in ten thousand patients gets a spectacular p-value and may be
worth nothing.

Report the size. The p-value only ever answers "could this be nothing".

</div>

## What you learned

- The design of the study, not the data, determines the test.
- Paired data analysed as unpaired throws away the pairing and hides real
  effects.
- Comparing each subject with themselves cancels out differences between
  subjects, which are usually the largest source of noise.
- Always report the effect size next to the p-value.

## You are done

Six lessons. If you remember four things:

1. **Plot it first.** The summary will not warn you.
2. **The answer would have been different.** The standard error says by how
   much.
3. **p is not the probability you are right**, and 5% of nothing is
   significant.
4. **The design chooses the test.**

The [book](../ch01-what-statistics-is-for.md) covers all of this properly, with
the reasoning worked out and considerably more care. If you read only one more
page, make it [Things people get wrong](../appendix-misconceptions.md).
