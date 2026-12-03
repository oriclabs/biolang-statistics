#!/usr/bin/env node
// Build one executable .bln companion for every statistics workshop.
//
// The workshop chapter remains the single source of truth, preventing a
// corrected number, explanation, or dataset from drifting into a second copy.
//
//   node scripts/build-workbooks.mjs           write workbooks
//   node scripts/build-workbooks.mjs --check   fail when they are stale

import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { readChapters } from "./lib/chapters.mjs";

const root = resolve(import.meta.dirname, "..");
const srcDir = join(root, "book", "src");
const outDir = join(root, "workbooks");
const checkOnly = process.argv.includes("--check");

function rewriteNotebookLine(line) {
  const figure = /^\s*\{\{#include\s+.*?figures\/out\/([^}\s]+)\}\}\s*$/.exec(line);
  if (figure) return `![Workshop figure](../figures/out/${figure[1]})`;
  return line.replaceAll("](../", "](../book/src/");
}

function workbookFrom(chapter) {
  const lines = chapter.markdown.split(/\r?\n/);
  const output = [];
  let fence = null;
  let insertedGuide = false;

  for (const line of lines) {
    if (fence === "reference-output") {
      if (line.trim() === "```") fence = null;
      continue;
    }
    if (fence === "code") {
      if (line.trim() === "```") {
        output.push("```");
        fence = null;
      } else {
        output.push(line);
      }
      continue;
    }

    const codeOpening = /^```(bio|biolang|bl)(,[a-z-]+)?\s*$/.exec(line);
    if (codeOpening) {
      fence = "code";
      output.push("```biolang");
      if ((codeOpening[2] || "").includes("norun")) output.push("# @skip");
      continue;
    }
    if (/^```text\s*$/.test(line)) {
      // A workbook shows freshly executed output, never a pasted transcript.
      fence = "reference-output";
      continue;
    }

    const trimmed = line.trim();
    if (/^<\/?(figure|div)(?:\s|>)/.test(trimmed)) continue;
    const withoutCaptionTags = line.replace(/<\/?figcaption[^>]*>/g, "");
    if (withoutCaptionTags.trim() || !line.includes("figcaption")) {
      output.push(rewriteNotebookLine(withoutCaptionTags));
    }
    if (!insertedGuide && /^#\s+/.test(line)) {
      output.push(
        "",
        "> **Interactive workbook.** Run the code cells from top to bottom. The",
        "> browser notebook automatically runs required earlier cells when you",
        "> start later in the page. A cell marked `# @skip` is a template that",
        "> needs your own data before it can run.",
        "",
        "> This file is generated from the matching book workshop. Edit the",
        "> chapter, then run `node scripts/build-workbooks.mjs`.",
      );
      insertedGuide = true;
    }
  }

  return output.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

const workshops = readChapters(srcDir)
  .filter((chapter) => /^workshops\/w\d/.test(chapter.file))
  .sort((left, right) => left.slug.localeCompare(right.slug, undefined, { numeric: true }));

if (workshops.length !== 19) {
  console.error(`expected 19 workshop chapters, found ${workshops.length}`);
  process.exit(1);
}

const wanted = new Map(
  workshops.map((chapter) => [`${chapter.slug}.bln`, workbookFrom(chapter)]),
);
wanted.set(
  "README.md",
  [
    "# Statistics workshop workbooks",
    "",
    "These nineteen `.bln` files are executable companions to the practical",
    "workshops in *Statistics, Plainly*. The book explains the ideas; a workbook",
    "lets you change the data or assumptions and immediately see what changes.",
    "",
    "Open a workbook in the local browser editor:",
    "",
    "```powershell",
    "bl notebook serve workbooks/w01-paired-clinical.bln",
    "```",
    "",
    "You can also open [biolang.dev/notebook](https://biolang.dev/notebook/), choose",
    "a downloaded `.bln` file, and run it without installing BioLang. The page",
    "downloads the small `statdata` bundle only when a workbook imports it.",
    "",
    "Or run it from beginning to end in a terminal:",
    "",
    "```powershell",
    "bl notebook workbooks/w01-paired-clinical.bln",
    "```",
    "",
    "Native CLI commands should run from the repository root so BioLang can find",
    "`packages/statdata`. An installed release also needs the `statistics`",
    "package for advanced exercises; use `bl install statistics` when it is not",
    "already bundled.",
    "",
    "`w12-bring-your-own.bln` contains a skipped template cell. Replace its file",
    "and column names, remove `# @skip`, and then run it. The other fifteen",
    "workbooks use bundled data or transparent teaching scenarios.",
    "",
    "The workbooks are generated from the book chapters. Do not edit them",
    "directly; change `book/src/workshops/` and run",
    "`node scripts/build-workbooks.mjs`.",
    "",
    "| Workbook | Problem |",
    "|---|---|",
    ...workshops.map(
      (chapter) => `| [${chapter.slug}.bln](${chapter.slug}.bln) | ${chapter.title} |`,
    ),
    "",
  ].join("\n"),
);

mkdirSync(outDir, { recursive: true });
const existing = new Set(
  existsSync(outDir) ? readdirSync(outDir).filter((name) => name !== ".gitkeep") : [],
);
const stale = [];
let written = 0;

for (const [name, content] of wanted) {
  const target = join(outDir, name);
  const current = existsSync(target) ? readFileSync(target, "utf8") : null;
  existing.delete(name);
  if (current === content) continue;
  if (checkOnly) {
    stale.push(name);
  } else {
    writeFileSync(target, content);
    written += 1;
    console.log(`  ${current === null ? "new" : "updated"}  ${name}`);
  }
}

for (const orphan of existing) {
  if (checkOnly) {
    stale.push(`${orphan} (not produced by a workshop chapter)`);
  } else {
    rmSync(join(outDir, orphan));
    console.log(`  removed  ${orphan}`);
  }
}

if (checkOnly) {
  if (stale.length > 0) {
    console.error(
      `${stale.length} workbook file(s) are stale:\n` +
        stale.map((name) => `  ${name}`).join("\n") +
        "\n\nfix: node scripts/build-workbooks.mjs\n",
    );
    process.exit(1);
  }
  console.log(`all ${workshops.length} statistics workbooks match their chapters`);
} else {
  console.log(`\n${written} written, ${workshops.length} statistics workbooks`);
}
