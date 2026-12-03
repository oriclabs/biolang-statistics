# Visual guide: how samples are selected

<div class="plainly">

**In one sentence.** A sampling method is the path by which observations enter
your data; that path decides who your answer can represent.

</div>

<div class="first-look">

**Start here — no maths.**

- **Everyday question:** Who could enter the study, and who actually did?
- **Look first:** Population, sampling frame, selected sample and nonresponse.
- **Useful answer:** Which sampling design fits the way the population can be reached.
- **It cannot do:** Make an incomplete frame representative merely by selecting randomly from it.

</div>

<div class="plainly">

**First time through.** Read down to the heading *Probability and
non-probability samples* and move on to chapter 2. Everything after it is
reference, for when you meet a sampling word you have not been taught yet —
quota sample, sampling weight, design effect.

</div>

## Four groups that are easy to confuse

Suppose the question concerns blood pressure among all adults in a city.

1. The **target population** is all city adults.
2. The **sampling frame** may be the adults listed by participating clinics.
3. The **selected sample** is the set chosen from that list.
4. The **analysed sample** is the selected people who responded and supplied
   usable measurements.

These groups can shrink at every arrow. Random selection protects the arrow
from frame to sample; it does not add adults who were absent from the frame or
repair systematic nonresponse.

<figure class="bl-figure">

{{#include ../../figures/out/sampling-path.svg}}

<figcaption><span class="bl-figure-number">Figure S.1.</span> Selection has
several gates. A perfectly random sample from a clinic list can still miss
adults who never attend those clinics; a large response rate can still leave a
biased analysed sample when nonresponse follows health or access.</figcaption>
</figure>

## Probability and non-probability samples

In a **probability sample**, every eligible unit has a known chance of
selection. The chances need not be equal, but they must be known well enough to
reconstruct the target population with design-aware analysis.

In a **non-probability sample**, selection chances are unknown. Such data can be
valuable for description, discovery, qualitative work and pilot studies, but a
large convenience sample is not automatically a population sample.

[Chapter 1](ch01-what-statistics-is-for.md#why-there-are-different-ways-to-sample)
gave the five methods you will meet most often. This is the full list, to look
things up in:

| Family | Method | How selection happens | Best reason to use it | Main danger |
|---|---|---|---|---|
| Probability | Census | Attempt to measure every unit | A small accessible population | Missing and nonresponding units can still bias it |
| Probability | Simple random sample (SRS) | Select units from a complete frame with equal probability | The frame is complete and individual contact is practical | Small subgroups may appear only a few times |
| Probability | Systematic | Choose a random start, then every kth unit | A long physical or ordered list | Periodicity in the order can align with k |
| Probability | Stratified | Divide into declared strata, then randomly sample within each | Guarantee information about small important groups | Different sampling fractions require weights |
| Probability | Cluster | Randomly choose natural groups, then observe all or many units within them | Travel or recruitment is organised by school, clinic, village or batch | Units in one cluster resemble one another |
| Probability | Multistage | Randomly sample groups, then smaller groups or people within them | A national or hierarchical frame | Every stage affects weights and uncertainty |
| Probability | Probability proportional to size | Give larger clusters a larger selection chance | Cluster sizes differ greatly | Inclusion probabilities must be retained |
| Non-probability | Convenience | Use the cases easiest to reach | Fast pilot or local operational description | The reachable cases may differ systematically |
| Non-probability | Volunteer/self-selected | People decide whether to enter | Open participation is part of the question | Motivation and outcome may both drive entry |
| Non-probability | Quota | Recruit until category totals are filled | Ensure visible category counts without a frame | Selection within each quota remains uncontrolled |
| Non-probability | Purposive | Investigator deliberately selects informative cases | Rare, expert or qualitative cases | Cannot estimate selection uncertainty from chance |
| Non-probability | Snowball | Participants recruit connected participants | Hidden or networked populations | The social network determines who becomes visible |
| Non-probability | Consecutive clinical | Take every eligible case during a period | Better than choosing favourable cases | One clinic and time window still bound the conclusion |

## See the selection, not only its name

<figure class="bl-figure">

{{#include ../../figures/out/sampling-methods.svg}}

<figcaption><span class="bl-figure-number">Figure S.2.</span> The same
population under six selection rules. Stratification samples inside every
declared subgroup; clustering selects locations; multistage selection first
chooses locations and then people; convenience selection sees only the easiest
corner.</figcaption>
</figure>

### Simple random sampling

An SRS does more than give each person the same chance: every possible sample
of the chosen size has the same chance. It is the clean reference design, but
it needs a complete usable list.

Sampling **without replacement** is normal for people: once selected, a person
is not selected again. Sampling **with replacement** allows the same unit to be
drawn repeatedly; it is mainly a mathematical or resampling device, as in the
bootstrap.

### Systematic sampling

If 1,000 records are ordered in a file and 100 are needed, choose a random start
from 1 to 10 and then take every tenth record. It spreads selection over the
list. First inspect the ordering: selecting every seventh record from a schedule
with a seven-day cycle is not safe.

### Stratified sampling

Strata are groups that are known before selection, such as region or age band.
Sampling separately inside each ensures that a small group is not missed.
Oversampling does not make that group more common in the population; weights
must restore the population proportions for population-level estimates.

### Cluster and multistage sampling

Cluster sampling saves travel by selecting locations. The price is that two
people from one clinic usually provide less independent information than two
people from unrelated clinics.

Multistage sampling continues the process: select states, then clinics, then
patients. It is practical, but the final rows do not form an SRS and should not
be analysed as though they do.

## Random sampling is not random assignment

| Operation | Happens when | What it protects |
|---|---|---|
| Random sampling | Units enter the study | Generalisation from sample to target population |
| Random assignment | Recruited units receive treatments | Fair treatment comparison within the study |

A randomised trial can use a convenience group of volunteers. Random assignment
can still support a strong treatment comparison among eligible volunteers, but
it does not prove that the effect is identical in every population.

An observational survey can use an excellent probability sample. It may
represent the population well, but without treatment assignment it remains
vulnerable to confounding when making causal claims.

## Three errors that sample size cannot cure

- **Coverage bias:** some target units have no route into the frame.
- **Selection bias:** entry depends on characteristics connected to the outcome.
- **Nonresponse bias:** selected units who respond differ systematically from
  those who do not.

More observations reduce random sampling wobble. They do not average away a
systematic selection process; they can make a biased answer extremely precise.

## Weights and design effect

A sampling weight is commonly the inverse of a unit's inclusion probability,
then adjusted for nonresponse or known population totals. A person selected
with probability 1/100 represents more population units than one selected with
probability 1/10.

Clustering usually increases uncertainty because neighbours resemble one
another. Stratification can reduce uncertainty when units inside a stratum are
similar but strata differ. The **design effect** compares the actual design's
variance with the variance an SRS of the same nominal size would have had.

These are not optional bookkeeping details: ignoring unequal weights or
clusters changes both the estimate and its interval.

## A tiny BioLang selection example

This deterministic example shows the geometry of systematic sampling after a
random start has already been chosen:

```bio
let frame = range(1, 21)
let start = 3
let step = 4
let selected = filter(frame, |id| id >= start and (id - start) % step == 0)
println(selected)
```

```text
[3, 7, 11, 15, 19]
```

In a real probability sample, save the original frame identifier, stratum,
cluster, selection probability and response status alongside the measurements.
Without them, a later analyst cannot reconstruct the design.

## The shortest sampling checklist

Before using a test, write down:

1. target population
2. sampling frame
3. unit selected at every stage
4. selection probability or why it is unknown
5. strata and clusters
6. who did not respond
7. weights required
8. population to which the conclusion will be limited

Next: [kinds of data](ch02-kinds-of-data.md) — because what you are allowed to
do with a number depends on what kind of number it is.
