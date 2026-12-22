#!/usr/bin/env node
/**
 * Generates content/widgets.json — the full widget index behind /controls — from
 * the framework sources at the release tag of PLUMIX_VERSION (src/seo/routes.ts).
 * Run after a Plumix release, together with sync:changelog:
 *
 *   npm run sync:widgets                  # reads ../Plumix
 *   npm run sync:widgets -- path/to/Plumix
 *
 * The result is committed for the same reason as the changelog: the deploy build
 * needs neither the sibling repository nor network access.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const repo = resolve(process.argv[2] ?? join(ROOT, "..", "Plumix"));
const version = readFileSync(join(ROOT, "src/seo/routes.ts"), "utf8").match(/PLUMIX_VERSION = "([^"]+)"/)[1];
const tag = `v${version}`;

const git = (...args) => execFileSync("git", ["-C", repo, ...args], { encoding: "utf8", maxBuffer: 1 << 28 });

const PACKAGES = { "src/Plumix/": "Core", "src/Plumix.Material/": "Material", "src/Plumix.Cupertino/": "Cupertino" };
const files = git("ls-tree", "-r", "--name-only", tag, ...Object.keys(PACKAGES))
  .split("\n")
  .filter((f) => f.endsWith(".cs"));

const CLASS =
  /^(public )?((?:sealed |abstract |static |partial )*)class (\w+)(?:<[^>\n]+>)?\s*(?:\([^)]*\))?\s*:\s*([\w.]+)/gm;

/** All sources through one `git cat-file --batch`; a process per file takes most of a minute. */
const readAll = (paths) => {
  const out = execFileSync("git", ["-C", repo, "cat-file", "--batch"], {
    input: paths.map((p) => `${tag}:${p}\n`).join(""),
    maxBuffer: 1 << 28,
  });
  let at = 0;
  return paths.map((p) => {
    const eol = out.indexOf(10, at);
    const size = Number(out.toString("utf8", at, eol).split(" ")[2]);
    if (!Number.isInteger(size)) throw new Error(`${tag}:${p} could not be read`);
    at = eol + 1 + size + 1;
    return out.toString("utf8", eol + 1, eol + 1 + size);
  });
};

/** Dart files named by the "Dart parity source:" marker and the comment lines right after it. */
const dartSources = (source) => {
  const marker = source.match(/\/\/ Dart parity sources?\b[^\n]*(?:\n\/\/[^\n]*)*/)?.[0] ?? "";
  return [...new Set(marker.match(/(?:flutter|material_ui|cupertino_ui)\/[\w/]+\.dart/g) ?? [])];
};

const snake = (name) => name.replace(/(?<=[a-z0-9])(?=[A-Z])/g, "_").toLowerCase();

/** With several Dart files behind one C# file, link only when the name says which one it is. */
const pickDart = (name, sources) =>
  sources.length === 1
    ? sources[0]
    : sources.find((d) => d.endsWith(`/${snake(name)}.dart`) || d.endsWith(`/${snake(name).replace(/^cupertino_/, "")}.dart`));

const classes = new Map();
const contents = readAll(files);
for (const [i, file] of files.entries()) {
  const source = contents[i];
  const sources = dartSources(source);
  for (const [, isPublic, modifiers, name, base] of source.matchAll(CLASS)) {
    if (classes.has(name)) continue;
    classes.set(name, { base: base.split(".").pop(), file, dart: pickDart(name, sources), open: Boolean(isPublic) && !modifiers.includes("abstract") });
  }
}

const isWidget = (name, seen = new Set()) => {
  if (name === "Widget") return true;
  if (seen.has(name) || !classes.has(name)) return false;
  return isWidget(classes.get(name).base, seen.add(name));
};

const widgets = [...classes]
  .filter(([name, c]) => c.open && isWidget(name))
  .map(([name, c]) => {
    const prefix = Object.keys(PACKAGES).find((p) => c.file.startsWith(p));
    return { name, category: PACKAGES[prefix], file: c.file, ...(c.dart ? { dart: c.dart } : {}) };
  })
  .sort((a, b) => (a.name < b.name ? -1 : 1));

writeFileSync(
  join(ROOT, "content", "widgets.json"),
  `{\n"tag": ${JSON.stringify(tag)},\n"widgets": [\n${widgets.map((w) => JSON.stringify(w)).join(",\n")}\n]\n}\n`
);
const count = (c) => widgets.filter((w) => w.category === c).length;
console.log(`✓ ${tag}: ${widgets.length} widgets (${count("Core")} core, ${count("Material")} Material, ${count("Cupertino")} Cupertino)`);
