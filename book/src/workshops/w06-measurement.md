# Workshop 6: finding measurement drift

<div class="plainly">

**Problem.** Michelson repeated the speed-of-light measurement in five
experiments. Should all 100 readings be treated as one exchangeable sample?

</div>

## 1. Briefing

Repeated laboratory measurements can change with run, apparatus, operator or
conditions. The question is whether experiment identity carries a systematic
shift that an overall mean would hide.

## 2. Units and design

Each experiment contains 20 sequential runs. Runs are nested within experiment;
the experiment is a batch-like variable and the order is scientifically
meaningful.

## 3. Look first

Plot speed against run, with a separate line or panel for each experiment.
Also compare experiment distributions. A jump at a boundary is a process clue,
not an “outlier” to delete.

## 4. Analyse

```bio
import "statdata" as data

let m = data.load("morley")
let speed = col(m, "Speed")
let expt = col(m, "Expt")
fn speeds(e) { map(filter(zip(speed, expt), |r| r[1] == e), |r| r[0]) }

println("overall mean " + str(round(mean(speed), 1)) +
        ", SD " + str(round(stdev(speed), 1)))
for e in [1, 2, 3, 4, 5] {
    println("experiment " + str(e) + ": mean " +
            str(round(mean(speeds(e)), 1)) +
            ", SD " + str(round(stdev(speeds(e)), 1)))
}
```

```text
overall mean 852.4, SD 79.0
experiment 1: mean 909.0, SD 104.9
experiment 2: mean 856.0, SD 61.2
experiment 3: mean 845.0, SD 79.1
experiment 4: mean 820.5, SD 60.0
experiment 5: mean 831.5, SD 54.2
```

## 5. Decision

Experiment 1 is visibly higher and more variable than the later experiments.
An overall mean describes all recorded runs, but it is not a complete model of
a stable measurement process. Preserve experiment and run order in analysis.

## 6. Challenge the conclusion

- Was the apparatus recalibrated between experiments?
- Are sequential residuals autocorrelated?
- Is the shift a real physical condition or a measurement-system change?
- Should experiment be a fixed comparison, a random batch effect or a time trend?

More rows within one unstable process do not create independent confirmation.
A larger sample makes a systematic calibration error more precisely wrong.

This workshop detects **drift across runs**. It does not establish that two
instruments agree. An agreement study would measure the same specimens with
both methods, plot each pair's difference against its mean, and compare the
limits of agreement with a prespecified acceptable error. A high correlation
between instruments would not be enough. Likewise, an ICC must name whether it
targets consistency or absolute agreement and whether one reading or an average
of readings will be used.

## 7. Report

> Across 100 runs the mean recorded speed was 852.4 in the dataset’s shifted
> units (SD 79.0). Experiment means ranged from 820.5 to 909.0, with experiment
> 1 both higher and more variable. Analysis should retain experiment and run
> structure rather than assume all readings are exchangeable.

See [data-quality clues](../data-quality-visual-guide.md) for calibration,
agreement and batch effects, then [agreement and reliability](../advanced/agreement-and-reliability.md)
for Bland-Altman plots, kappa and ICC.
