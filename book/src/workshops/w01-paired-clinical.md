# Workshop 1: a paired clinical comparison

<div class="plainly">

**Problem.** Ten patients received both sleeping drugs. Which comparison keeps
the information created by that design?

</div>

**Read first:** [chapter 11](../ch11-confidence-intervals.md) for intervals,
[chapter 12](../ch12-tests-and-p-values.md) for the paired test and
[chapter 13](../ch13-comparing-groups.md) for choosing a comparison.

## 1. Briefing

The outcome is extra hours of sleep. The practical target is the average
within-patient gain from drug 1 to drug 2—not whether two unrelated crowds have
different averages.

## 2. Units and design

There are 20 rows but only ten patients. `ID` connects two measurements from
the same person. Patient-to-patient differences are not ten extra independent
replicates.

## 3. Look first

Before calculating, put each patient’s two values side by side. The data come
from the sleep-drug experiment used by Student and are documented on the
[`sleep` dataset page](../data/sleep.md).

```bio
import "statdata" as data

# The file lists drug 1 for patients 1 to 10, then drug 2 for the same patients
# in the same order, so position i in each half is the same person.
let extra = col(data.load("sleep"), "extra")
let drug1 = slice(extra, 0, 10)
let drug2 = slice(extra, 10, 20)
let gains = map(range(0, 10), |i| float(drug2[i]) - float(drug1[i]))

for i in range(0, 10) {
    println("patient " + str(i + 1) + ": drug 1 " + str(round(float(drug1[i]), 1)) +
            ", drug 2 " + str(round(float(drug2[i]), 1)) +
            ", gain " + str(round(gains[i], 1)))
}
```

```text
patient 1: drug 1 0.7, drug 2 1.9, gain 1.2
patient 2: drug 1 -1.6, drug 2 0.8, gain 2.4
patient 3: drug 1 -0.2, drug 2 1.1, gain 1.3
patient 4: drug 1 -1.2, drug 2 0.1, gain 1.3
patient 5: drug 1 -0.1, drug 2 -0.1, gain 0.0
patient 6: drug 1 3.4, drug 2 4.4, gain 1.0
patient 7: drug 1 3.7, drug 2 5.5, gain 1.8
patient 8: drug 1 0.8, drug 2 1.6, gain 0.8
patient 9: drug 1 0.0, drug 2 4.6, gain 4.6
patient 10: drug 1 2.0, drug 2 3.4, gain 1.4
```

Nine patients improve and one is unchanged. Patients differ a great deal from
each other: drug 1 alone runs from −1.6 to 3.7 hours. The gain column sets that
aside by comparing each patient only with themselves. A paired-line plot should
retain those connections; two separate histograms would hide them.

## 4. Analyse

```bio
let paired = ttest_paired(drug1, drug2)

println("patients       " + str(len(gains)))
println("mean gain      " + str(round(mean(gains), 2)) + " hours")
println("smallest gain  " + str(round(min(gains), 1)) + " hours")
println("paired p-value " + str(round(paired.p_value, 6)))
```

```text
patients       10
mean gain      1.58 hours
smallest gain  0.0 hours
paired p-value 0.002833
```

## 5. Decision

The data support a positive average difference in this small experiment. The
decision-relevant number is 1.58 hours; the p-value describes evidence against
zero difference, not clinical importance or safety.

## 6. Challenge the conclusion

- Was the treatment order randomised or could order and carry-over matter?
- Were sleep measurements blinded and measured consistently?
- Do ten historical patients represent the intended clinical population?
- Are adverse effects acceptable relative to 1.58 additional hours?

An unpaired t-test discards the ID connection and gives a much weaker result
(p = 0.079 instead of 0.003). In your own data, match the two measurements by
patient ID before testing: a paired test on rows that are out of step is wrong,
and nothing warns you.
The design—not the appearance of the values—chooses the paired analysis.

## 7. Report

> In ten paired patients, drug 2 produced an average 1.58 additional hours of
> sleep relative to drug 1 (95% CI 0.70 to 2.46 hours); the paired test gave
> p = 0.0028. The small historical
> sample supports a within-patient difference but is insufficient by itself for
> a modern treatment recommendation, safety assessment or broad generalisation.

Continue with [comparing groups](../ch13-comparing-groups.md) for independent,
paired and repeated designs.
