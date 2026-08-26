# How to read this book

Chapters are meant to be read in order — each leans on the one before — but
they are short, and the summary box at the top of each says what it is for so
you can decide whether you need it.

## Four paths, one book

The chapter types are deliberately different because they do different jobs.
They are not four versions of the same course:

- **Foundation chapters** explain one concept at a time in a safe order.
- **Visual guides** help you recognise a pattern before naming a method.
- **The method map** is a problem-first reference when you already have data.
- **Practical workshops** combine several concepts to solve one complete case.

If you are learning from the beginning, follow chapters 1–16 and treat the
visual guides as short stops along that route. If you already have a practical
problem, begin with a [workshop](workshops/index.md); it links back to the
foundation explanation whenever a tool is needed.

## Two levels of detail

If mathematics makes you uneasy, read the green **Start here — no maths** card,
look at the figure, and read **What to remember**. That gives the practical
meaning. Return to the examples when you need to perform the analysis.

If you want the reasoning as well, continue through the chapter in order.
Sections labelled **Optional: under the hood** explain calculations or software
details; skipping them does not prevent you using the method correctly.

## The boxes

<div class="plainly">

A box like this states what a chapter or section is for, in one sentence,
before you invest in it.

</div>

<div class="first-look">

**Start here — no maths.** A green card translates the chapter into four
ordinary questions: what problem it solves, what to look at first, what answer
it provides, and what it cannot establish.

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

Workshop code follows the same rule. The published-data workshops use the
documented tables shipped with the book. Pages labelled **Design studio** use
transparent scenarios or planning questions and never present those numbers as
observed patient or experimental evidence.

## The figures

Data figures are drawn by a script from the same dataset the chapter uses, so a
figure cannot show something the code does not do. A few figures are
interactive: in a browser they have sliders, and in print or with scripting off
they are ordinary pictures showing the same thing.

Diagrams that explain an idea are also emitted by small BioLang scripts. The
build checks their SVG structure, and each has a text caption and accessibility
label. Their explanatory meaning still needs human judgement, just like prose.

The four visual-guide pages use annotated diagrams differently from ordinary
chapter figures. Read the title, then the visible clue, then the line beneath
the picture. The diagram makes the concept inspectable before the formal name
is introduced; it is not a decorative summary card.

## The numbers

Every printed number is checked twice: once by running the chapter's code and
comparing it to what the book says, and once by recomputing it in R. Both
checks run as scripts, and both are described in
[How the numbers were checked](appendix-validation.md).
