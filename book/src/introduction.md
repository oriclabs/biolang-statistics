# Introduction

Most statistics books are written by people who already know statistics, for
people who are about to be examined on it. This one is written for someone who
has a number in front of them and wants to know what it is safe to say about it.

There is no exam at the end. There is a running argument instead, which is
this: **a statistical result is a claim about how much you should trust a
number, and most of the ways people get it wrong come from forgetting that.**

## What you will actually be able to do

By the end you should be able to look at a table of numbers and say, without
guessing:

- what kind of data it is, and which summaries are meaningful for it
- what the distribution looks like, and whether the average is even a sensible
  thing to report
- how much the answer would move if the data had been collected again
- what a p-value does and does not tell you
- when two groups differ by more than the noise, and how much more
- when a relationship between two things is worth taking seriously

That is the whole of a first course, and it is enough to read most papers and
most reports critically.

## Everything here is real

Every dataset in this book is a real set of measurements, published and cited.
Old Faithful really did erupt 272 times on that schedule. Michelson really did
measure the speed of light 100 times in 1879. The ten patients in the sleep
data are the ten patients from the paper that invented the t-test.

Nothing is invented, and nothing has been quietly adjusted to make an example
come out neatly. A book about not fooling yourself with numbers cannot
demonstrate that on numbers chosen to behave. The air quality data keeps its
missing values, the insect counts keep their unequal variances, and the geyser
refuses to have a single average — because that is what real data does, and
those are the moments worth learning from.

Where every dataset came from is recorded in [The datasets](book/src/data/index.md).

## Everything here has been checked

Every number a chapter prints was produced by running the BioLang code shown
beside it. Every figure was drawn by a script from the same data, so a figure
cannot drift away from the code that supposedly made it.

Then all of it was recomputed in R and compared. When this book says the mean
waiting time is 70.897 minutes, `mean(faithful$waiting)` in R says the same
thing, and a test fails if it ever stops saying it. That check is
[described here](appendix-validation.md) and you can run it yourself.

This matters more than it sounds. Textbook arithmetic errors are common,
survive editions, and get quoted. Nothing in this book is a number that
somebody typed in and believed.

## Why the code is in BioLang

Because you can read it without learning it first:

```bio
import "statdata" as data

let waiting = col(data.load("faithful"), "waiting")
println(mean(waiting))
println(median(waiting))
```

```text
70.8970588235294
76.0
```

That is the whole language you need for the first half of the book. Where
something genuinely needs explaining it is explained. You are not required to
run any of it — the output is printed underneath every block — but the code is
there so that nothing is a magic number, and so you can change it and see what
happens.

If you want to run it, [Setup](appendix-setup.md) takes about five minutes.

## A note on being wrong

A recurring feature of this book is a box like this one:

<div class="not-true">

**Not true.** A p-value of 0.03 means there is a 3% chance the result happened
by chance.

It does not. We will come back to what it does mean in
[Chapter 12](ch12-tests-and-p-values.md), because this particular sentence is
probably the single most repeated false statement in applied science, and it is
repeated by people who are otherwise being careful.

</div>

These are not there to catch you out. They are there because most statistical
mistakes are not arithmetic mistakes — they are confident sentences that sound
right. Collected in one place, they are in
[Things people get wrong](appendix-misconceptions.md).
