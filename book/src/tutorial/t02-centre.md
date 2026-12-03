# Lesson 2: The centre that lies

<div class="plainly">

**Ten minutes.** Compute the mean and the median of the same skewed data, watch
them disagree by a third, and find out which one answers which question.

</div>

## Run this

Ground-level ozone was measured in New York on 116 days in the summer of 1973.

```bio
import "statdata" as data

let air = data.load("airquality")
let ozone = filter(col(air, "Ozone"), |v| v != nil and v != "")

println("days measured " + str(len(ozone)))
println("mean          " + str(round(mean(ozone), 2)))
println("median        " + str(median(ozone)))
```

```text
days measured 116
mean          42.13
median        31.5
```

42 and 31.5. The mean is a third larger than the median, from the same 116
numbers. In [lesson 1](t01-look.md) the two were five minutes apart on a scale of
seventy; here the gap is a third, and the gap is the whole lesson.

## Now look at it

```bio
println("biggest        " + str(max(ozone)))
println("smallest       " + str(min(ozone)))
println("above the mean " + str(len(filter(ozone, |v| v > mean(ozone)))))
println("below the mean " + str(len(filter(ozone, |v| v < mean(ozone)))))
```

```text
biggest        168
smallest       1
above the mean 44
below the mean 72
```

**Most days are below average.** Seventy-two of 116, which is 62% of them.

That is not a paradox and not an error. Most days are quiet, and a handful of
hot, still days reach five times the typical value. The mean is the balance
point, and a few very large values pull the balance a long way.

The median cannot be pulled. Fifty-eight days above, fifty-eight below, no
matter how extreme the top ones are.

## The thing to notice

The two numbers answer different questions, and both questions are real.

**Use the mean when you care about a total.** If ozone exposure accumulates over
the summer, the total is the mean times 116, and the median gives you the wrong
total. Budgets, doses, yields and loads all work this way.

**Use the median when you want a typical case.** If someone asks what a normal
day looks like, 31.5 is the honest answer and 42 is not: only 38% of days are
that high.

The question decides. Reporting the one that suits your argument, without saying
which you used, is one of the easiest ways to mislead honestly.

<div class="not-true">

**Not true.** The median is the safe choice, so use it always.

The median throws away information — it uses only the order of the values,
never how far apart they are. When the data is roughly symmetric the mean is
the more precise of the two: from the same sample, the median moves about a
quarter more from one study to the next.

The rule is not "prefer one". It is **report both when they disagree, and say
why they do.**

</div>

## One more, for things that multiply

When values are spread over orders of magnitude — concentrations, populations,
fold-changes — the useful centre is often the **geometric mean**: average the
logarithms, then undo the log.

```bio
let logged = map(ozone, |v| log(float(v)))
println("geometric mean " + str(round(exp(mean(logged)), 2)))
```

```text
geometric mean 30.52
```

30.5, very close to the median of 31.5, and far below the mean of 42. For
right-skewed data the geometric mean usually lands near the median, and it has
a property the median lacks: it is a proper average, so it behaves sensibly
under multiplication.

## What you learned

- A large gap between mean and median is a sign of skew or extreme values. A
  small gap is reassuring but proves nothing: the picture decides.
- Most values can be below average. This is normal, not a trick.
- Mean for totals, median for typical cases. Say which you used.
- For data that spans orders of magnitude, average the logarithms.

Next: [one bad keystroke](t03-spread.md) — what a single wrong digit does to the
numbers you just computed.
