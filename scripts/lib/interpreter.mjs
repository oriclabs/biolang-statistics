// Finding the BioLang interpreter, and saying which one was found.
//
// This used to live in three scripts, each preferring target/release over
// target/debug. That silently picked a three-day-old release binary over a
// debug build from ten minutes earlier, so a change to the runtime appeared to
// have no effect and the figures were rebuilt by an interpreter that predated
// it. Nothing reported which binary had been used, which is what made it hard
// to see.
//
// So: newest wins, and the choice is printed. A build is only reproducible if
// you know what built it.

import { existsSync, statSync } from "node:fs";
import { delimiter, join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..", "..");

export function findInterpreter({ quiet = false } = {}) {
  if (process.env.BIOLANG_BL) return process.env.BIOLANG_BL;

  const candidates = [
    join(root, "..", "biolang", "target", "release", "bl.exe"),
    join(root, "..", "biolang", "target", "release", "bl"),
    join(root, "..", "biolang", "target", "debug", "bl.exe"),
    join(root, "..", "biolang", "target", "debug", "bl"),
  ].filter((path) => existsSync(path));

  if (candidates.length === 0) {
    return process.platform === "win32" ? "bl.exe" : "bl";
  }

  const newest = candidates
    .map((path) => ({ path, built: statSync(path).mtimeMs }))
    .sort((a, b) => b.built - a.built)[0];

  // Worth saying out loud when there is more than one, because the older one
  // is usually the release build somebody made last week.
  if (!quiet && candidates.length > 1) {
    const age = new Date(newest.built).toISOString().slice(0, 16).replace("T", " ");
    const kind = newest.path.includes("release") ? "release" : "debug";
    console.log(`using the ${kind} interpreter, built ${age}`);
  }

  return newest.path;
}

/** The environment a book script needs: the datasets, and no update check. */
export function runEnvironment() {
  const sourcePackages = join(root, "..", "biolang", "packages");
  const existingPath = process.env.BIOLANG_PATH;
  return {
    ...process.env,
    BIOLANG_STATDATA: join(root, "packages", "statdata", "datasets"),
    BIOLANG_PATH: existingPath
      ? `${sourcePackages}${delimiter}${existingPath}`
      : sourcePackages,
    BIOLANG_NO_UPDATE_CHECK: "1",
  };
}
