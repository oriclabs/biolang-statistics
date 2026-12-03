# Lesson 4: Your answer would have wobbled

<div class="plainly">

**Twenty minutes.** Run the same study five thousand times, watch the answer
come out different every time, and then predict how different from a single
study.

</div>

## The problem

Every number you have computed so far describes the data you happened to
collect. What you actually want to know is about the world the data came from —
and if you had collected a different sample, you would have got a different
number.

How different? That question has an answer, and it is the reason statistics
exists.

## Run this

We will treat the 272 Old Faithful waits from [lesson 1](t01-look.md) as the
whole truth, and pretend to be a researcher who could only afford to watch 30
eruptions. Then we do that five thousand times.

```bio
import "statdata" as data

let waiting = col(data.load("faithful"), "waiting")
println("all 272 eruptions, mean " + str(round(mean(waiting), 2)))

set_seed(20260821)
let means = map(range(0, 5000), |i| mean(sample(waiting, 30)))

println("")
println("5000 studies of 30 eruptions each:")
println("  smallest study mean " + str(round(min(means), 2)))
println("  largest study mean  " + str(round(max(means), 2)))
println("  middle 95% from     " + str(round(quantile(means, 0.025), 2)) +
        " to " + str(round(quantile(means, 0.975), 2)))
println("  spread of the means " + str(round(stdev(means), 2)))
```

```text
all 272 eruptions, mean 70.9

5000 studies of 30 eruptions each:
  smallest study mean 62.0
  largest study mean  78.7
  middle 95% from     66.23 to 75.4
  spread of the means 2.35
```

Five thousand honest studies of the same geyser. The truth is 70.9, and the
answers run from 62 to 78.7.

Not one of those researchers did anything wrong. They watched 30 eruptions and
averaged them, which is exactly the right thing to do. The differences are
**sampling variation**, and they are unavoidable.

<div class="plainly">

The `set_seed` line makes the random draws repeatable, so you get the numbers
printed here rather than your own. Take it out and you get a different set —
which is itself the lesson.

</div>

## Now predict it

Here is the part that looks like a trick. Any *one* of those researchers, with
only their own 30 eruptions, can work out how much their answer would have
wobbled — without repeating the study.

Here is one of them — the first of the five thousand, drawn again with the same
seed — using nothing but its own 30 waits:

```bio
set_seed(20260821)
let one = sample(waiting, 30)

println("one study of 30: mean " + str(round(mean(one), 2)) +
        ", sd " + str(round(stdev(one), 2)))
println("from that study alone: sd / sqrt(30) = " +
        str(round(stdev(one) / sqrt(30.0), 2)))
```

```text
one study of 30: mean 69.13, sd 14.08
from that study alone: sd / sqrt(30) = 2.57
```

2.57 predicted against 2.35 observed. Close, from 30 numbers. The gap has two
ordinary causes: this study's own SD happened to come out a little high, and
our five thousand studies drew from a fixed pool of 272, so they overlap each
other more than five thousand genuinely new visits to the geyser would.

That number — the standard deviation divided by the square root of the sample
size — is the **standard error of the mean**. It is the single most useful
formula in the subject, and it says something remarkable: *the amount your
answer would have wobbled is recoverable from the answer you have.*

## What it buys you

Take the study mean, go about two standard errors either side, and you have a
**95% confidence interval**:

69.13 ± 2 × 2.57, which is 64.0 to 74.3. This researcher never saw the other
242 eruptions, and the interval still contains the truth, 70.9. It is also about
as wide as the middle 95% of the five thousand studies, which ran from 66.2 to
75.4.

<div class="not-true">

**Not true.** A 95% confidence interval has a 95% chance of containing the true
value.

The true value is a fixed number; it is either in your interval or it is not,
and there is no chance about it. What is random is the interval — a different
sample gives a different one.

The correct statement is about the **procedure**: intervals built this way
contain the truth 95% of the time. Yours is one draw from that process, and you
will never know which kind you got. [Chapter 11](../ch11-confidence-intervals.md)
draws a hundred of them so you can see the five that miss.

</div>

## The square root, and why studies get expensive

The standard error divides by √n, not by n. To halve your uncertainty you need
**four times** as much data:

| Sample size | Standard error, for the same SD of 14.08 |
|---:|---:|
| 30 | 2.57 |
| 120 | 1.29 |
| 480 | 0.64 |

This is why studies are expensive, why a pilot with n = 6 tells you very little,
and why doubling a sample is often not worth the money.

## What you learned

- Repeat a study and you get a different answer. The size of that difference is
  the thing statistics measures.
- The standard error, sd / √n, predicts it from a single study.
- A confidence interval is roughly the estimate ± two standard errors, and the
  95% is a property of the method, not of your particular interval.
- Precision improves with the square root of the sample size, so four times the
  data buys half the uncertainty.

Next: [ask for a p-value](t05-pvalues.md) — and find out what it is actually
telling you.
