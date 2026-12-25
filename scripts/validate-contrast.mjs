#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { contrastRatio } from "./contrast.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const core = JSON.parse(readFileSync(join(root, "tokens/core.json"), "utf8"));
const semantic = JSON.parse(readFileSync(join(root, "tokens/semantic.json"), "utf8"));
const errors = [];
const warnings = [];

const contrast = (fg, bg) => contrastRatio(core.color[fg].hex, core.color[bg].hex);

function checkPairs(name, pairs, threshold) {
  for (const [fg, bg] of pairs || []) {
    const ratio = contrast(fg, bg);
    if (ratio < threshold) errors.push(`${name}: ${fg} on ${bg} is ${ratio.toFixed(2)}:1, below ${threshold}:1`);
  }
}

checkPairs("approvedBody", semantic.pairings.approvedBody, 4.5);
checkPairs("approvedAccentOnDark", semantic.pairings.approvedAccentOnDark, 4.5);
checkPairs("approvedDisplay", semantic.pairings.approvedDisplay, 3.0);

const bodyPairs = new Set((semantic.pairings.approvedBody || []).map(([fg, bg]) => `${fg}/${bg}`));
for (const accent of ["red", "magenta", "lime"]) {
  if (bodyPairs.has(`${accent}/black`)) errors.push(`approvedBody must not include ${accent} on black; accent colors on dark are emphasis/display, not body copy`);
}

for (const [fg, bg] of semantic.pairings.posterOnly || []) {
  const ratio = contrast(fg, bg);
  warnings.push(`posterOnly: ${fg} on ${bg} is ${ratio.toFixed(2)}:1; keep out of body/UI text`);
}

if (errors.length) {
  console.error(`✕ contrast validation failed (${errors.length})`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
for (const warning of warnings) console.warn(`! ${warning}`);
console.log("✓ contrast rules valid");
