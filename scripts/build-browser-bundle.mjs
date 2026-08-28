#!/usr/bin/env node
// Build the optional, browser-only statdata bundle.
//
// BioLang itself does not contain these datasets. The notebook downloads this
// artifact on demand when it sees `import "statdata" as ...`.
//
//   node scripts/build-browser-bundle.mjs
//   node scripts/build-browser-bundle.mjs --check

import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const packageRoot = join(root, "packages", "statdata");
const nativeSource = readText(join(packageRoot, "src", "mod.bl"));
const datasetRoot = join(packageRoot, "datasets");
const output = join(root, "browser", "statdata.json");
const checkOnly = process.argv.includes("--check");

function sha256(value) {
  return createHash("sha256").update(value).digest("hex");
}

// Git may materialize text files with CRLF on Windows and LF elsewhere. The
// browser artifact and its integrity hashes must not depend on the builder OS.
function readText(path) {
  return readFileSync(path, "utf8").replace(/\r\n/g, "\n");
}

function extractFunction(source, name) {
  const start = source.indexOf(`fn ${name}(`);
  if (start < 0) throw new Error(`cannot find fn ${name}() in statdata source`);
  const brace = source.indexOf("{", start);
  let depth = 0;
  let quoted = false;
  let escaped = false;
  for (let index = brace; index < source.length; index += 1) {
    const character = source[index];
    if (quoted) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === '"') quoted = false;
      continue;
    }
    if (character === '"') quoted = true;
    else if (character === "{") depth += 1;
    else if (character === "}" && --depth === 0) return source.slice(start, index + 1);
  }
  throw new Error(`unterminated fn ${name}() in statdata source`);
}

const sharedFunctions = ["names", "describe", "catalogue"]
  .map(name => extractFunction(nativeSource, name))
  .join("\n\n");

const browserSource = `# Generated browser adapter for the statdata package.
# The CSV contents are downloaded with this module, never built into BioLang.

fn root() { "downloaded browser bundle" }

${extractFunction(nativeSource, "names")}

fn path(name) { "statdata/" + name + ".csv" }

fn load(name) {
    if not contains(names(), name) {
        error("unknown dataset '" + name + "'. Available: " + join(names(), ", "))
    }
    read_csv(path(name))
}

${extractFunction(nativeSource, "describe")}

${extractFunction(nativeSource, "catalogue")}
`;

// Ensure extraction did not accidentally produce or omit a shared function.
if (!sharedFunctions.includes("fn names(") || !sharedFunctions.includes("fn describe(") ||
    !sharedFunctions.includes("fn catalogue(")) {
  throw new Error("statdata browser module extraction is incomplete");
}

const files = Object.fromEntries(
  readdirSync(datasetRoot)
    .filter(name => name.endsWith(".csv"))
    .sort((left, right) => left.localeCompare(right))
    .map(name => [`statdata/${name}`, readText(join(datasetRoot, name))]),
);
const declaredNames = [...extractFunction(nativeSource, "names").matchAll(/"([^"]+)"/g)]
  .map(match => match[1])
  .sort((left, right) => left.localeCompare(right));
const datasetNames = Object.keys(files)
  .map(name => name.replace(/^statdata\//, "").replace(/\.csv$/, ""))
  .sort((left, right) => left.localeCompare(right));
if (JSON.stringify(declaredNames) !== JSON.stringify(datasetNames)) {
  throw new Error(
    `statdata names() and datasets differ\n  declared: ${declaredNames.join(", ")}\n  files: ${datasetNames.join(", ")}`,
  );
}
const fileHashes = Object.fromEntries(
  Object.entries(files).map(([name, contents]) => [name, sha256(contents)]),
);
const packageVersion = /version\s*=\s*"([^"]+)"/.exec(
  readText(join(packageRoot, "biolang.toml")),
)?.[1] || "unknown";
const provenance = readText(join(packageRoot, "PROVENANCE.md"));
const thirdPartyNotices = readText(join(root, "THIRD_PARTY_NOTICES.md"));

const payload = {
  schema: 1,
  package: "statdata",
  version: packageVersion,
  source: "https://github.com/oriclabs/biolang-statistics",
  module: { path: "statdata", source: browserSource, sha256: sha256(browserSource) },
  files,
  file_sha256: fileHashes,
  provenance: { text: provenance, sha256: sha256(provenance) },
  third_party_notices: { text: thirdPartyNotices, sha256: sha256(thirdPartyNotices) },
};
const serialized = JSON.stringify(payload) + "\n";

if (checkOnly) {
  if (!existsSync(output) || readFileSync(output, "utf8") !== serialized) {
    console.error("browser/statdata.json is stale; run: node scripts/build-browser-bundle.mjs");
    process.exit(1);
  }
  console.log(`statdata browser bundle is current (${Object.keys(files).length} datasets)`);
} else {
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, serialized);
  console.log(`wrote ${output} (${Object.keys(files).length} datasets)`);
}
