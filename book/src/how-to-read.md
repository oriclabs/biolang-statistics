# How to read this book

Chapters are meant to be read in order — each leans on the one before — but
they are short, and the summary box at the top of each says what it is for so
you can decide whether you need it.

## The boxes

<div class="plainly">

A box like this states what a chapter or section is for, in one sentence,
before you invest in it.

</div>

<div class="not-true">

**Not true.** A box like this quotes something people commonly say that is
wrong, and says why.

These are the point of the book as much as the chapters are. They are collected
in [Things people get wrong](appendix-misconceptions.md).

</div>

## The code

Every code block is BioLang, and every block that prints something has its real
output underneath:

```bio
import "statdata" as data

let waiting = col(data.load("faithful"), "waiting")
println(median(waiting))
```

```text
76.0
```

You do not have to run any of it. If you want to, [Setup](appendix-setup.md)
takes a few minutes; if you would rather not, nothing is hidden from you — the
output is always there.

The blocks in a chapter form one continuous session, so a variable defined in
an early block is still available later on.

## The figures

Data figures are drawn by a script from the same dataset the chapter uses, so a
figure cannot show something the code does not do. A few figures are
interactive: in a browser they have sliders, and in print or with scripting off
they are ordinary pictures showing the same thing.

Diagrams that explain an idea rather than display data are drawn by hand, and
are labelled as diagrams.

## The numbers

Every printed number is checked twice: once by running the chapter's code and
comparing it to what the book says, and once by recomputing it in R. Both
checks run as scripts, and both are described in
[How the numbers were checked](appendix-validation.md).
