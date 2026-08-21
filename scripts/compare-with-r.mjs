#!/usr/bin/env node
//
// Recomputes the book's quantities in R and in BioLang and compares them.
//
// check-examples.mjs proves a chapter prints what its code produces. It cannot
// prove the code is right -- a wrong mean would be printed faithfully and
// consistently, and every check would pass. This is the independent second
// opinion: the same quantities, from the same CSVs, computed by an
// implementation that shares no code with BioLang.
//
//   node scripts/compare-with-r.mjs
//
// Needs R on PATH, or R_SCRIPT pointing at Rscript. Without R it says so and
// exits 0: a reader building the book should not be blocked by a tool that
// only the numerical check needs. CI has R and treats a skip as a failure via
// --require-r.

import { execFileSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const requireR = process.argv.includes("--require-r");

// Agreement to 1e-9 relative. The two implementations sum in different orders
// and print at different precision, so the last bit or two of a double will
// differ; anything larger than that is a real disagreement about the answer,
// not floating-point noise.
const TOLERANCE = 1e-9;

// Named exceptions, each with the reason it needs one.
//
// A loosened tolerance is a claim about a known limitation, so it is recorded
// per quantity rather than by relaxing the default -- which would hide every
// other disagreement at the same time. Anything listed here is described in
// the book where it is used.
const EXCEPTIONS = new Map([
  // BioLang's pnorm uses a closed-form approximation to the normal CDF rather
  // than a high-precision erf. It agrees with R to about seven significant
  // figures, which is far beyond what the book reports (four decimals) and far
  // short of what an extreme tail probability needs. The same approximation is
  // the likely reason chi_square's p-value loses precision below 1e-15 and
  // underflows to zero past that -- see chapter 14.
  ["normal.within.1sd", { tolerance: 1e-6, why: "pnorm is a ~7-figure approximation" }],
  ["normal.within.2sd", { tolerance: 1e-6, why: "pnorm is a ~7-figure approximation" }],
]);

function findRscript() {
  if (process.env.R_SCRIPT) return process.env.R_SCRIPT;
  const roots = ["C:/Program Files/R", "C:/Program Files/R/R"];
  for (const base of roots) {
    if (!existsSync(base)) continue;
    const versions = readdirSync(base)
      .filter((name) => name.startsWith("R-"))
      .sort()
      .reverse();
    for (const version of versions) {
      const candidate = join(base, version, "bin", "Rscript.exe");
      if (existsSync(candidate)) return candidate;
    }
  }
  return "Rscript";
}

function findInterpreter() {
  if (process.env.BIOLANG_BL) return process.env.BIOLANG_BL;
  for (const candidate of [
    join(root, "..", "biolang", "target", "release", "bl.exe"),
    join(root, "..", "biolang", "target", "release", "bl"),
    join(root, "..", "biolang", "target", "debug", "bl.exe"),
    join(root, "..", "biolang", "target", "debug", "bl"),
  ]) {
    if (existsSync(candidate)) return candidate;
  }
  return process.platform === "win32" ? "bl.exe" : "bl";
}

function parse(text, label) {
  const values = new Map();
  for (const line of text.split(/\r?\n/)) {
    if (!line.includes("\t")) continue;
    const [name, raw] = line.split("\t");
    const value = Number(raw);
    if (!Number.isFinite(value)) continue;
    if (values.has(name)) throw new Error(`${label} emits '${name}' twice`);
    values.set(name, value);
  }
  return values;
}

const rscript = findRscript();
let rOutput;
try {
  rOutput = execFileSync(rscript, ["--vanilla", join(root, "validation", "reference.R")], {
    cwd: root,
    encoding: "utf8",
  });
} catch (error) {
  const message = `R is not available (${rscript}): ${error.message.split("\n")[0]}`;
  if (requireR) {
    console.error(`${message}\nThe numerical check cannot be skipped here.`);
    process.exit(1);
  }
  console.log(`${message}\nSkipping the R comparison. Install R to run it.`);
  process.exit(0);
}

const blOutput = execFileSync(
  findInterpreter(),
  ["run", join(root, "validation", "reference.bl"), "--no-gpu"],
  {
    cwd: root,
    encoding: "utf8",
    env: {
      ...process.env,
      BIOLANG_STATDATA: join(root, "packages", "statdata", "datasets"),
      BIOLANG_NO_UPDATE_CHECK: "1",
    },
  }
);

const fromR = parse(rOutput, "reference.R");
const fromBioLang = parse(blOutput, "reference.bl");

const problems = [];

// A quantity computed on only one side is not being checked, and silence about
// that is how a check quietly stops covering anything.
for (const name of fromR.keys()) {
  if (!fromBioLang.has(name)) problems.push(`${name}: computed in R but not in BioLang`);
}
for (const name of fromBioLang.keys()) {
  if (!fromR.has(name)) problems.push(`${name}: computed in BioLang but not in R`);
}

let agreed = 0;
const relaxed = [];
for (const [name, expected] of fromR) {
  if (!fromBioLang.has(name)) continue;
  const actual = fromBioLang.get(name);
  const scale = Math.max(Math.abs(expected), Math.abs(actual), 1);
  const difference = Math.abs(expected - actual) / scale;
  const exception = EXCEPTIONS.get(name);
  const limit = exception ? exception.tolerance : TOLERANCE;
  if (difference > limit) {
    problems.push(
      `${name}: R ${expected} vs BioLang ${actual} (relative difference ${difference.toExponential(2)})`
    );
  } else if (exception) {
    relaxed.push(`${name} agrees to ${limit} — ${exception.why}`);
    agreed += 1;
  } else {
    agreed += 1;
  }
}

if (problems.length > 0) {
  console.error(`\n${problems.length} disagreement(s) between R and BioLang:\n`);
  for (const problem of problems) console.error(`  ${problem}`);
  console.error("");
  process.exit(1);
}

console.log(`${agreed} quantities agree with R to ${TOLERANCE} relative`);
for (const note of relaxed) console.log(`  except ${note}`);
