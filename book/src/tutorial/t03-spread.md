# Lesson 3: One bad keystroke

<div class="plainly">

**Ten minutes.** Change a single digit in a hundred careful measurements and
watch the standard deviation multiply by ten, while the median does not move at
all.

</div>

## Run this

Michelson measured the speed of light a hundred times in 1879. The values are
km/s with 299,000 subtracted.

```bio
import "statdata" as data

let speed = col(data.load("morley"), "Speed")

fn iqr(x) { quantile(x, 0.75) - quantile(x, 0.25) }

println("mean   " + str(mean(speed)))
println("median " + str(median(speed)))
println("sd     " + str(round(stdev(speed), 1)))
println("iqr    " + str(iqr(speed)))
```

```text
mean   852.4
median 850.0
sd     79.0
iqr    85.0
```

Mean and median agree, so [lesson 2](t02-centre.md)'s warning sign is absent
— and the picture confirms these values are roughly symmetric. The **standard deviation** is 79: a typical measurement
sits about 79 units from the average. The **IQR** is 85: the middle half of the
measurements spans 85 units.

Both are honest descriptions of how much the answer wobbled from one attempt to
the next, which for this experiment is as interesting as the answer itself.

## Now break it

The last value is 870. Suppose whoever typed it in hit the zero key twice.

```bio
let typo = concat(slice(speed, 0, 99), [8700.0])

println("mean   " + str(mean(speed)) + " -> " + str(mean(typo)))
println("median " + str(median(speed)) + " -> " + str(median(typo)))
println("sd     " + str(round(stdev(speed), 1)) + " -> " + str(round(stdev(typo), 1)))
println("iqr    " + str(iqr(speed)) + " -> " + str(iqr(typo)))
```

```text
mean   852.4 -> 930.7
median 850.0 -> 850.0
sd     79.0 -> 788.7
iqr    85.0 -> 92.5
```

One wrong keystroke in a hundred values:

- The **mean** moved 78 units — far more than the real experimental variation
  the study existed to measure.
- The **standard deviation** went from 79 to 789. **Ten times bigger, to the
  digit.**
- The **median** did not move at all.
- The **IQR** moved by 7.5, and only because shifting one value changes which
  observations sit at the quartiles.

## The thing to notice

The standard deviation is even more fragile than the mean, and for a specific
reason: the mean adds up distances, the variance adds up **squared** distances.
A value ten times too far away contributes a hundred times too much.

A statistic that a few arbitrary values cannot move is called **robust**. The
median and the IQR are robust; the mean and the standard deviation are not.

That is not an argument for always using the robust one — the standard deviation
is what almost every method in statistics is built on, and it uses information
the IQR throws away. It is an argument for **computing both**:

<div class="plainly">

Compute the SD and the IQR together. For clean, roughly symmetric data,
SD ≈ IQR × 0.74. If the SD is much bigger than that, you have extreme values,
skew, or an error — and ten seconds of looking will tell you which.

Here, 85 × 0.74 = 63 against an SD of 79 — a quarter too big, which is a mild
flag, and looking is worth it: the two lowest measurements are 620 and 650,
against a middle half spanning 807.5 to 892.5. Those are real measurements with
long tails, not errors, but the check pointed straight at them.

After the typo, 92.5 × 0.74 = 68 against an SD of 789. That is not a mild flag.

</div>

<div class="not-true">

**Not true.** An outlier is a data point you should remove.

Sometimes it is a typo, and then it should be corrected — not deleted, and not
by guessing what was meant. Sometimes it is the most interesting observation you
have: the patient who responded, the sample that was contaminated, the day the
process broke.

An extreme value is a **question**, not a verdict. Deleting the ones that
disagree with you and keeping the ones that do not is how honest people produce
dishonest results.

</div>

## What you learned

- Spread matters as much as centre, and often more.
- One wrong digit in a hundred values can multiply the standard deviation by
  ten.
- Median and IQR are robust; mean and SD are not, because squaring exaggerates
  distance.
- SD and IQR together are a free error check.

Next: [your answer would have wobbled](t04-uncertainty.md) — how different the
number would have been if you had collected different data.
