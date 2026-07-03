#!/usr/bin/env node
// Drift check against kissd-website — the reference implementation the tokens
// were originally extracted from. Nothing consumes this package automatically,
// so this is the only mechanism that notices the two diverging.
//
// Skips gracefully (exit 0) when the sibling repo isn't present (CI/Vercel).
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const website = join(root, "../kissd-website");

if (!existsSync(website)) {
  console.log("- website sync skipped (kissd-website not present — run locally to drift-check)");
  process.exit(0);
}

const errors = [];
const core = JSON.parse(readFileSync(join(root, "tokens/core.json"), "utf8"));

// 1. Every brand hex must appear in the website's globals.css.
const globalsPath = join(website, "src/app/globals.css");
if (!existsSync(globalsPath)) {
  errors.push("kissd-website/src/app/globals.css not found — update this check if the file moved");
} else {
  const globals = readFileSync(globalsPath, "utf8").toLowerCase();
  for (const [name, value] of Object.entries(core.color)) {
    if (!globals.includes(value.hex.toLowerCase())) {
      errors.push(`brand color ${name} (${value.hex}) not found in kissd-website globals.css — token drift?`);
    }
  }
  if (!globals.includes("helvetica neue")) {
    errors.push("kissd-website globals.css no longer references Helvetica Neue — font drift?");
  }
}

// 2. Every kissd-website path cited as a canonical reference in patterns/ must exist.
const patternsDir = join(root, "patterns");
for (const file of readdirSync(patternsDir).filter((f) => f.endsWith(".md"))) {
  const text = readFileSync(join(patternsDir, file), "utf8");
  for (const match of text.matchAll(/\bsrc\/[A-Za-z0-9/_.-]+\.(?:tsx|ts)\b/g)) {
    if (!existsSync(join(website, match[0]))) {
      errors.push(`patterns/${file} cites ${match[0]}, which no longer exists in kissd-website`);
    }
  }
}

if (errors.length) {
  console.error(`✕ website sync failed (${errors.length})`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log("✓ kissd-website in sync (brand hexes, font, pattern citations)");
