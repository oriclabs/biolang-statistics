#!/usr/bin/env node
//
// Writes each chapter's code out as a runnable file, and a narrated version
// the workbench can open.
//
//   examples/ch04-centre.bl      the code, in order, ready for `bl run`
//   examples/ch04-centre.bl.md   the same code with the chapter's prose around
//                                it, which the workbench renders as a notebook
//
// Generated rather than written by hand for the same reason the figures are:
// an example that was copied out of a chapter drifts away from it, and nothing
// notices. This way there is one source, the example is exactly the code the
// book shows, and `check-examples.mjs` has already proved it runs and produces
// the output the chapter claims.
//
// The examples directory doubles as a workbench workspace -- the workbench
// opens a tree of .bl and .bl.md files -- so "open the examples folder" is the
// whole setup story.
//
//   node scripts/build-examples.mjs           write them
//   node scripts/build-examples.mjs --check   fail if any are stale

import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { readChapters } from "./lib/chapters.mjs";

const root = resolve(import.meta.dirname, "..");
const srcDir = join(root, "book", "src");
const outDir = join(root, "examples");
const checkOnly = process.argv.includes("--check");

/* The prose around a code block, so the narrated file reads like the chapter.
 * Headings and paragraphs are kept; the output blocks are dropped, because in
 * the workbench the reader runs the cell and sees the real thing. */
function narrate(markdown) {
  const lines = markdown.split(/\r?\n/);
  const out = [];
  let inFence = null;
  for (const line of lines) {
    const fence = /^```(bio|biolang|text)(,[a-z]+)?\s*$/.exec(line);
    if (inFence === null && fence) {
      inFence = fence[1] === "text" ? "text" : "code";
      if (inFence === "code") out.push("```bio");
      continue;
    }
    if (inFence !== null) {
      if (line.trim() === "```") {
        if (inFence === "code") out.push("```");
        inFence = null;
        continue;
      }
      if (inFence === "code") out.push(line);
      continue;
    }
    // Figures and callout divs are HTML that means nothing in the workbench.
    if (/^<(figure|\/figure|figcaption|div|\/div)/.test(line.trim())) continue;
    if (/^\{\{#include/.test(line.trim())) continue;
    out.push(line);
  }
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

function header(chapter) {
  return [
    `# ${chapter.title}`,
    "#",
    "# Generated from the book chapter of the same name. Every line below is",
    "# code the book shows, in the order it shows it; the output it produces is",
    "# printed in the chapter and checked by scripts/check-examples.mjs.",
    "#",
    "# Run from the repository root:  bl run examples/" + chapter.slug + ".bl",
    "",
    "",
  ].join("\n");
}

// Numbered chapters, tutorial lessons, runnable workshops and advanced routes.
// The introduction and "how to read" pages contain code, but a file called
// introduction.bl in an examples folder is not an example of anything.
const chapters = readChapters(srcDir)
  .filter((chapter) =>
    /^(ch|t|w)\d/.test(chapter.slug) || chapter.file.startsWith("advanced/")
  )
  .filter((chapter) =>
    chapter.blocks.some((block) => !block.norun && block.expected !== null)
  );

const wanted = new Map();
for (const chapter of chapters) {
  const runnable = chapter.blocks.filter((block) => !block.norun);
  wanted.set(
    `${chapter.slug}.bl`,
    header(chapter) + runnable.map((block) => block.code).join("\n\n") + "\n"
  );
  wanted.set(`${chapter.slug}.bl.md`, narrate(chapter.markdown));
}

wanted.set(
  "README.md",
  [
    "# Examples",
    "",
    "Every chapter's code, ready to run. **Generated** by",
    "`node scripts/build-examples.mjs` from the book itself -- edit the chapter,",
    "not these files.",
    "",
    "```bash",
    "bl run examples/ch04-centre.bl",
    "```",
    "",
    "The `.bl.md` files are the same code with the chapter's prose around it.",
    "The BioLang workbench opens a folder of `.bl` and `.bl.md` files directly,",
    "so pointing it at this directory gives you the whole book as a workspace",
    "with the datasets already resolvable.",
    "",
    "Run from the repository root, or set `BIOLANG_STATDATA` so the `statdata`",
    "package can find its CSVs. See [Setup](../book/src/appendix-setup.md).",
    "",
    "| Example | Chapter |",
    "|---|---|",
    ...chapters.map((chapter) => `| \`${chapter.slug}.bl\` | ${chapter.title} |`),
    "",
  ].join("\n")
);

mkdirSync(outDir, { recursive: true });
const existing = new Set(
  existsSync(outDir) ? readdirSync(outDir).filter((name) => name !== ".gitkeep") : []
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
    continue;
  }
  writeFileSync(target, content);
  written += 1;
  console.log(`  ${current === null ? "new" : "updated"}  ${name}`);
}

// A chapter that was renamed leaves its old example behind, still runnable and
// no longer connected to anything. Remove what the book no longer produces.
for (const orphan of existing) {
  if (checkOnly) {
    stale.push(`${orphan} (no longer produced by any chapter)`);
    continue;
  }
  rmSync(join(outDir, orphan));
  console.log(`  removed  ${orphan}`);
}

if (checkOnly) {
  if (stale.length > 0) {
    console.error(
      `\n${stale.length} example file(s) do not match the book:\n` +
        stale.map((name) => `  ${name}`).join("\n") +
        `\n\nfix: node scripts/build-examples.mjs, then commit the result\n`
    );
    process.exit(1);
  }
  console.log(`all ${wanted.size} example files match the book`);
} else {
  console.log(`\n${written} written, ${wanted.size} files for ${chapters.length} chapters`);
}
