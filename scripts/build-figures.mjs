#!/usr/bin/env node
//
// Runs every figure script in figures/generated/ and writes the SVG it prints
// to figures/out/<same-name>.svg, which the chapters include.
//
// The point of generating figures rather than drawing them is that a data
// figure and the code beside it cannot disagree. If a builtin changes its
// output, or a dataset is re-exported, the figure changes with it or this
// script fails -- rather than the book quietly showing a picture of what the
// code used to do.
//
// A figure script prints exactly one SVG document to stdout and nothing else.
// `bl run` writes its own banners to stderr, so stdout is clean.
//
// A script named `<name>.html.bl` writes `<name>.html` instead, and is not
// checked for SVG. That is how an interactive figure gets the real measurements
// it draws: the script prints the widget element with the values embedded, so
// the numbers in the widget come from the same dataset as everything else
// rather than being retyped into JavaScript.
//
//   node scripts/build-figures.mjs           build all, report what changed
//   node scripts/build-figures.mjs --check   fail if any output is stale
//   node scripts/build-figures.mjs ch03      build only scripts matching ch03
//
// --check is what CI runs: it rebuilds into memory and compares, so a figure
// committed from an older runtime is caught in the same way stale generated
// code is caught elsewhere.

import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, basename, resolve } from "node:path";
import { findInterpreter, runEnvironment } from "./lib/interpreter.mjs";

const root = resolve(import.meta.dirname, "..");
const generatedDir = join(root, "figures", "generated");
const outDir = join(root, "figures", "out");

const args = process.argv.slice(2);
const checkOnly = args.includes("--check");
const filter = args.find((a) => !a.startsWith("--"));

const bl = findInterpreter();

function validateSvg(svg, scriptPath) {
  if (/\b(?:NaN|Infinity)\b/.test(svg)) {
    throw new Error(`${basename(scriptPath)} contains a non-finite coordinate`);
  }
  if ((svg.match(/<svg\b/g) || []).length !== 1) {
    throw new Error(`${basename(scriptPath)} must contain exactly one <svg> root`);
  }
  if (!/<svg\b[^>]*\bviewBox=/.test(svg)) {
    throw new Error(`${basename(scriptPath)} is missing a viewBox`);
  }

  // Generated figures use a small, predictable SVG subset. A tag stack catches
  // the failure that start/end checks miss: an inner plot closing </svg> early,
  // followed by more elements and a second closing root.
  const stack = [];
  const tags = svg.match(/<[^>]+>/g) || [];
  for (const tag of tags) {
    if (/^<\?|^<!/.test(tag) || /^<\//.test(tag) === false && /\/>$/.test(tag)) continue;
    const close = tag.match(/^<\/\s*([\w:-]+)/);
    if (close) {
      const open = stack.pop();
      if (open !== close[1]) {
        throw new Error(`${basename(scriptPath)} closes </${close[1]}> while <${open || "nothing"}> is open`);
      }
      continue;
    }
    const open = tag.match(/^<\s*([\w:-]+)/);
    if (open) stack.push(open[1]);
  }
  if (stack.length > 0) {
    throw new Error(`${basename(scriptPath)} leaves <${stack.at(-1)}> unclosed`);
  }
}

function render(scriptPath, expectSvg) {
  // --no-gpu because a figure must not depend on which machine drew it. The
  // GPU path computes in f32 above its dispatch thresholds, so the same script
  // could otherwise produce two slightly different pictures.
  const stdout = execFileSync(bl, ["run", scriptPath, "--no-gpu"], {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
    env: runEnvironment(),
  });
  const text = stdout.trim();
  if (expectSvg && (!text.startsWith("<svg") || !text.endsWith("</svg>"))) {
    const preview = text.slice(0, 200).replace(/\n/g, " ");
    throw new Error(
      `${basename(scriptPath)} must print exactly one SVG document to stdout.\n` +
        `  got: ${preview || "(nothing)"}`
    );
  }
  if (expectSvg) validateSvg(text, scriptPath);
  if (text.length === 0) {
    throw new Error(`${basename(scriptPath)} printed nothing to stdout.`);
  }
  return text + "\n";
}

if (!existsSync(generatedDir)) {
  console.error(`no figures/generated directory at ${generatedDir}`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });

const scripts = readdirSync(generatedDir)
  .filter((name) => name.endsWith(".bl"))
  // lib.bl holds helpers the figure scripts import; it draws nothing itself.
  .filter((name) => name !== "lib.bl")
  .filter((name) => !filter || name.includes(filter))
  .sort();

if (scripts.length === 0) {
  console.log(filter ? `no figure scripts match '${filter}'` : "no figure scripts yet");
  process.exit(0);
}

let written = 0;
let unchanged = 0;
const stale = [];
const failures = [];

for (const script of scripts) {
  const isHtml = script.endsWith(".html.bl");
  const name = basename(script, isHtml ? ".html.bl" : ".bl");
  const target = join(outDir, `${name}.${isHtml ? "html" : "svg"}`);
  let svg;
  try {
    svg = render(join(generatedDir, script), !isHtml);
  } catch (error) {
    failures.push(`${name}: ${error.message.split("\n").slice(0, 3).join("\n  ")}`);
    continue;
  }
  const current = existsSync(target) ? readFileSync(target, "utf8") : null;
  if (current === svg) {
    unchanged += 1;
    continue;
  }
  if (checkOnly) {
    stale.push(basename(target));
    continue;
  }
  writeFileSync(target, svg);
  written += 1;
  console.log(`  ${current === null ? "new" : "updated"}  ${basename(target)}`);
}

if (failures.length > 0) {
  console.error(`\n${failures.length} figure script(s) failed:\n`);
  for (const failure of failures) console.error(`  ${failure}\n`);
  process.exit(1);
}

if (checkOnly) {
  if (stale.length > 0) {
    console.error(
      `\n${stale.length} figure(s) do not match their script:\n` +
        stale.map((name) => `  ${name}`).join("\n") +
        `\n\nfix: node scripts/build-figures.mjs, then commit the result\n`
    );
    process.exit(1);
  }
  console.log(`all ${unchanged} figures match their scripts`);
} else {
  console.log(`\n${written} written, ${unchanged} unchanged (${scripts.length} scripts)`);
}
