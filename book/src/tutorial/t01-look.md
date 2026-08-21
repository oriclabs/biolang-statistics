# Lesson 1: Load something and look at it

<div class="plainly">

**Ten minutes.** Load a real dataset, compute its average, and find out why the
average is the wrong thing to have computed.

</div>

## Run this

Old Faithful, the geyser in Yellowstone, was watched for 272 consecutive
eruptions in 1989 and 1990. Somebody wrote down how long people waited between
them.

```bio
import "statdata" as data

let faithful = data.load("faithful")
let waiting = col(faithful, "waiting")

println("eruptions recorded " + str(len(waiting)))
println("average wait       " + str(mean(waiting)))
```

```text
eruptions recorded 272
average wait       70.8970588235294
```

About 71 minutes. If you were writing the sign at the viewing platform, you
would write "roughly every 71 minutes" and go home.

## Now look at it

```bio,norun
histogram(waiting, {bins: 24})
```

<figure class="bl-figure">

{{#include ../../../figures/out/ch03-faithful-waiting.svg}}

<figcaption><span class="bl-figure-number">Figure T1.1.</span> The same 272
numbers you just averaged.</figcaption>
</figure>

There are **two** kinds of wait: short ones around 55 minutes, and long ones
around 80. Between them, right where the average landed, is a gap where almost
nothing happens.

Your sign would send visitors away at the one time an eruption is least likely.

## The thing to notice

The average was not calculated wrongly. It is exactly the balance point of those
272 numbers. It is just that **the balance point of two clusters is the empty
space between them.**

Nothing in the output warned you. `mean` returned a perfectly reasonable
number, as it always will.

```bio
println("median " + str(median(waiting)))
```

```text
median 76.0
```

The median does not rescue you either — 76 is inside the upper cluster, so it is
less wrong, but still describes one hump while pretending the other is not
there.

<div class="not-true">

**Not true.** Every dataset has a typical value, and the average is it.

Some data has two typical values. Some has none. The summary will not tell you
which situation you are in; the picture will, in one second.

</div>

## What you learned

- Plot the data before you summarise it.
- A summary statistic answers a question that may not apply to your data, and
  returns a plausible number anyway.
- Two humps usually means two things got mixed together.

Next: [the centre that lies](t02-centre.md) — when the mean and the median
disagree, and which to believe.
