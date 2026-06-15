#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const core = JSON.parse(readFileSync(join(root, "tokens/core.json"), "utf8"));
const semantic = JSON.parse(readFileSync(join(root, "tokens/semantic.json"), "utf8"));
const errors = [];
const warnings = [];

const rgb = (hex) => {
  const clean = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(clean.slice(i, i + 2), 16) / 255);
};
const lin = (c) => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
const luminance = (hex) => {
  const [r, g, b] = rgb(hex).map(lin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (fg, bg) => {
  const a = luminance(core.color[fg].hex);
  const b = luminance(core.color[bg].hex);
  const [hi, lo] = a > b ? [a, b] : [b, a];
  return (hi + 0.05) / (lo + 0.05);
};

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
