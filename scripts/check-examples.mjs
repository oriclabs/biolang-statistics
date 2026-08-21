#!/usr/bin/env node
//
// Runs the code in every chapter and checks that the output printed underneath
// it is the output it actually produces.
//
// The book claims that every number in it was produced by running the code
// beside it. That claim is worth nothing unless something enforces it: the
// first draft of chapter 3 quoted a standard deviation of 13.594973954767963,
// which is not what the code returns, because it was typed rather than run.
// A reader has no way to catch that. This script does.
//
// The convention a chapter follows:
//
//   ```bio          <- code. All the bio blocks in one chapter form one script,
//   ...                run in order, so later blocks can use earlier variables.
//   ```
//
//   ```text         <- what the preceding bio block prints, exactly.
//   ...
//   ```
//
// A bio block that prints nothing simply has no text block after it. A block
// that should not be run -- a deliberate error, or something needing a network
// -- is marked ```bio,norun and is parsed but not executed.
//
//   node scripts/check-examples.mjs            every chapter
//   node scripts/check-examples.mjs ch03       one chapter

import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";

const root = resolve(import.meta.dirname, "..");
const srcDir = join(root, "book", "src");
const filter = process.argv.slice(2).find((a) => !a.startsWith("--"));

function findInterpreter() {
  if (process.env.BIOLANG_BL) return process.env.BIOLANG_BL;
  const candidates = [
    join(root, "..", "biolang", "target", "release", "bl.exe"),
    join(root, "..", "biolang", "target", "release", "bl"),
    join(root, "..", "biolang", "target", "debug", "bl.exe"),
    join(root, "..", "biolang", "target", "debug", "bl"),
  ];
  for (const candidate of candidates) {
    try {
      readFileSync(candidate);
      return candidate;
    } catch {
      /* try the next one */
    }
  }
  return process.platform === "win32" ? "bl.exe" : "bl";
}

const bl = findInterpreter();

/* Pulls out the bio blocks and the text block that follows each one. */
function parseBlocks(markdown) {
  const blocks = [];
  const fence = /^```(bio|biolang|text)(,[a-z]+)?\s*$/;
  const lines = markdown.split(/\r?\n/);
  let current = null;
  for (const line of lines) {
    if (current) {
      if (line.trim() === "```") {
        blocks.push(current);
        current = null;
      } else {
        current.lines.push(line);
      }
      continue;
    }
    const match = fence.exec(line);
    if (match) {
      current = {
        kind: match[1] === "text" ? "text" : "code",
        modifier: (match[2] || "").replace(",", ""),
        lines: [],
      };
    }
  }

  const pairs = [];
  for (let i = 0; i < blocks.length; i += 1) {
    if (blocks[i].kind !== "code") continue;
    if (blocks[i].modifier === "norun") continue;
    const next = blocks[i + 1];
    pairs.push({
      code: blocks[i].lines.join("\n"),
      expected: next && next.kind === "text" ? next.lines.join("\n").trimEnd() : null,
    });
  }
  return pairs;
}

const chapters = readdirSync(srcDir)
  .filter((name) => name.endsWith(".md") && name !== "SUMMARY.md")
  .filter((name) => !filter || name.includes(filter))
  .sort();

const scratch = mkdtempSync(join(tmpdir(), "statbook-"));
let checked = 0;
let skipped = 0;
const failures = [];

for (const chapter of chapters) {
  const pairs = parseBlocks(readFileSync(join(srcDir, chapter), "utf8"));
  if (pairs.length === 0) continue;

  // Every runnable block in the chapter, in order, as one script: a chapter
  // reads as one continuous session, and checking it that way is the only way
  // to catch a block that silently depends on a variable the reader never saw
  // defined.
  const withOutput = pairs.filter((pair) => pair.expected !== null);
  if (withOutput.length === 0) {
    skipped += pairs.length;
    continue;
  }

  const script = pairs.map((pair) => pair.code).join("\n");
  const scriptPath = join(scratch, chapter.replace(/\.md$/, ".bl"));
  writeFileSync(scriptPath, script + "\n");

  let stdout;
  try {
    stdout = execFileSync(bl, ["run", scriptPath, "--no-gpu"], {
      cwd: root,
      encoding: "utf8",
      maxBuffer: 32 * 1024 * 1024,
      env: {
        ...process.env,
        BIOLANG_STATDATA: join(root, "packages", "statdata", "datasets"),
        BIOLANG_NO_UPDATE_CHECK: "1",
      },
    });
  } catch (error) {
    const detail = (error.stderr || error.message || "").toString().trim().split("\n").slice(0, 6);
    failures.push(`${chapter}: the chapter's code did not run\n    ${detail.join("\n    ")}`);
    continue;
  }

  const actual = stdout.replace(/\r\n/g, "\n").trimEnd();
  const expected = withOutput
    .map((pair) => pair.expected)
    .join("\n")
    .replace(/\r\n/g, "\n")
    .trimEnd();

  checked += withOutput.length;
  if (actual !== expected) {
    const actualLines = actual.split("\n");
    const expectedLines = expected.split("\n");
    const diff = [];
    for (let i = 0; i < Math.max(actualLines.length, expectedLines.length); i += 1) {
      if (actualLines[i] !== expectedLines[i]) {
        diff.push(`      line ${i + 1}`);
        diff.push(`        book: ${expectedLines[i] ?? "(nothing)"}`);
        diff.push(`        code: ${actualLines[i] ?? "(nothing)"}`);
        if (diff.length > 24) break;
      }
    }
    failures.push(
      `${chapter}: the printed output is not what the code produces\n${diff.join("\n")}`
    );
  }
}

rmSync(scratch, { recursive: true, force: true });

if (failures.length > 0) {
  console.error(`\n${failures.length} chapter(s) do not match their own output:\n`);
  for (const failure of failures) console.error(`  ${failure}\n`);
  process.exit(1);
}

console.log(
  `${checked} output block(s) match the code that produced them` +
    (skipped > 0 ? `; ${skipped} block(s) print nothing` : "")
);
