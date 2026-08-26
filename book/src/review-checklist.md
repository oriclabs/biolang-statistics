# Review and accessibility record

This page separates checks already performed from reviews that still require a
person with a different role. It must not be read as an independent peer-review
claim.

## Automated and visual checks in this repository

- Runnable output blocks are executed and compared exactly.
- Reference quantities are independently recomputed in R.
- Generated SVGs are rebuilt from their BioLang scripts and checked for stale output.
- Internal links are scanned after the mdBook build.
- Representative pages are inspected at desktop and narrow mobile widths.
- Figures carry `role="img"` and meaningful `aria-label` text.
- Colour is not intended to be the only carrier of a statistical conclusion.
- Code is copyable static text; the book does not require a live interpreter.

### Latest recorded run

On 22 August 2026, the repository checks reported:

- 122 runnable output blocks matched; one intentionally prints nothing.
- 295 reference quantities agreed with independently evaluated R calculations
  at the documented tolerances. One Cox-model hazard ratio uses a named
  `5e-9` tolerance because the two solvers stop at slightly different final
  iterates.
- 50 generated figures and 20 data pages for 19 datasets were current.
- The mdBook build and its internal-link scan completed successfully.
- Ten representative new or substantially updated pages were inspected at
  1440 px desktop width and with a 390 x 844 mobile viewport. None introduced
  horizontal page overflow; the four new workshop figures exposed meaningful
  `aria-label` text.

These are software and author visual checks, not independent statistical,
beginner or assistive-technology reviews.

## Beginner review form

Ask someone who has not studied statistics recently to read one foundation
chapter and one workshop without coaching:

1. What practical question is being solved?
2. What is the unit—the thing independently observed?
3. What does the main plot show in their own words?
4. Which result is the effect, and which part is uncertainty?
5. What conclusion would be too strong?
6. Which unexplained word or sentence made them stop?

Record the page, reviewer background, date and exact sticking point. Revise the
sentence rather than labelling the reader confused.

## Statistician/epidemiologist review form

- Is the estimand stated before the method?
- Does the method match sampling, allocation, pairing, clustering and time?
- Are assumptions and sensitivity analyses proportionate to the claim?
- Are p-values, confidence intervals, risks, odds and hazards interpreted correctly?
- Are multiplicity, missingness and validation leakage handled honestly?
- Does each case study separate association, prediction and causation?
- Are historically limited datasets framed as teaching material rather than
  present-day clinical evidence?

## Accessibility review form

- Keyboard-only navigation and visible focus
- Correct heading order and link purpose
- Text alternatives for every meaningful figure
- Sufficient contrast in light and dark themes
- No clipped labels at 200% zoom or a 320–390 px viewport
- Tables scroll within their container instead of widening the page
- Mathematical symbols explained in nearby words
- Screen-reader check on at least the introduction, a figure-heavy page, a
  code-heavy page and the reporting checklist

## Open review status

Automated checks and author visual review can be completed in this repository.
Independent beginner, statistical/epidemiological and assistive-technology
reviews require real reviewers and remain open until their names/roles, dates,
pages and findings are recorded. The book must not imply those reviews occurred
before they do.
