// Reading the chapters.
//
// Two scripts need to know where a chapter's code blocks are: the checker,
// which runs them and compares the output, and the example builder, which
// writes them out as runnable files. Parsing markdown twice in two places is
// how the runnable examples end up subtly different from the checked ones, so
// both go through here.
//
// The convention a chapter follows:
//
//   ```bio          <- code. All the bio blocks in one chapter form one
//   ...                script, run in order.
//   ```
//
//   ```text         <- exactly what the preceding bio block prints.
//   ...
//   ```
//
// A block that prints nothing has no text block after it. A block marked
// ```bio,norun is parsed but never executed -- a deliberate error, or
// something that needs a network.

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const FENCE = /^```(bio|biolang|text)(,[a-z]+)?\s*$/;

/** Splits one chapter's markdown into {code, expected, norun} blocks, in order. */
export function parseChapter(markdown) {
  const blocks = [];
  let current = null;

  for (const line of markdown.split(/\r?\n/)) {
    if (current) {
      if (line.trim() === "```") {
        blocks.push(current);
        current = null;
      } else {
        current.lines.push(line);
      }
      continue;
    }
    const match = FENCE.exec(line);
    if (match) {
      current = {
        kind: match[1] === "text" ? "text" : "code",
        modifier: (match[2] || "").replace(",", ""),
        lines: [],
      };
    }
  }

  const parsed = [];
  for (let i = 0; i < blocks.length; i += 1) {
    if (blocks[i].kind !== "code") continue;
    const next = blocks[i + 1];
    parsed.push({
      code: blocks[i].lines.join("\n"),
      norun: blocks[i].modifier === "norun",
      expected:
        next && next.kind === "text" ? next.lines.join("\n").trimEnd() : null,
    });
  }
  return parsed;
}

/** The chapter's title, from its first heading. */
export function chapterTitle(markdown, fallback) {
  const match = /^#\s+(.+)$/m.exec(markdown);
  return match ? match[1].trim() : fallback;
}

/** Every markdown page under srcDir, including subdirectories. */
function walk(dir) {
  const found = [];
  for (const entry of readdirSync(dir).sort()) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) found.push(...walk(full));
    else if (entry.endsWith(".md") && entry !== "SUMMARY.md") found.push(full);
  }
  return found;
}

/**
 * Every page, in reading order, with its parsed blocks.
 *
 * Recurses, because the tutorial lessons and the generated dataset pages live
 * in subdirectories and contain code too. A page that is not checked is a page
 * that can print a number nobody verified.
 */
export function readChapters(srcDir, filter) {
  return walk(srcDir)
    .map((path) => relative(srcDir, path).split(sep).join("/"))
    .filter((file) => !filter || file.includes(filter))
    .map((file) => {
      const markdown = readFileSync(join(srcDir, file), "utf8");
      return {
        file,
        slug: file.replace(/\.md$/, "").split("/").pop(),
        path: file.replace(/\.md$/, ""),
        title: chapterTitle(markdown, file),
        blocks: parseChapter(markdown),
        markdown,
      };
    });
}
