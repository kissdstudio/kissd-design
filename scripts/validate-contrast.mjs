#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const core = JSON.parse(readFileSync(join(root, "tokens/core.json"), "utf8"));
const semantic = JSON.parse(readFileSync(join(root, "tokens/semantic.json"), "utf8"));
const tool = JSON.parse(readFileSync(join(root, "tokens/modes/tool.json"), "utf8"));
const contrastMode = JSON.parse(readFileSync(join(root, "tokens/modes/contrast.json"), "utf8"));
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
const ratioOf = (fgHex, bgHex) => {
  const a = luminance(fgHex);
  const b = luminance(bgHex);
  const [hi, lo] = a > b ? [a, b] : [b, a];
  return (hi + 0.05) / (lo + 0.05);
};
const contrast = (fg, bg) => ratioOf(core.color[fg].hex, core.color[bg].hex);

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

// High-contrast theme (tokens/modes/contrast.json): text ≥7:1 and control
// borders ≥3:1 on black and every tool ground, with the theme's values applied.
{
  const hc = { ...tool.cssVariables, ...contrastMode.toolCssVariables };
  const brand = Object.fromEntries(Object.entries(core.color).map(([k, c]) => [k, contrastMode.color?.[k]?.hex || c.hex]));
  const grounds = { black: brand.black, "tool-bg": hc.bg, "tool-bg-deep": hc["bg-deep"], "tool-panel": hc.panel, "tool-panel-2": hc["panel-2"] };
  const texts = { offwhite: brand.offwhite, grey: brand.grey, red: brand.red, lime: brand.lime, "tool-ink": hc.ink, "tool-muted": hc.muted, "tool-faint": hc.faint, "tool-accent": hc.accent };
  for (const [t, fg] of Object.entries(texts)) {
    for (const [g, bg] of Object.entries(grounds)) {
      const r = ratioOf(fg, bg);
      if (r < 7) errors.push(`contrast theme: ${t} on ${g} is ${r.toFixed(2)}:1, below 7:1`);
    }
  }
  for (const [label, fill] of [["tool-accent", hc.accent], ["tool-accent-hover", hc["accent-hover"]]]) {
    const r = ratioOf(hc["on-accent"], fill);
    if (r < 7) errors.push(`contrast theme: tool-on-accent on ${label} is ${r.toFixed(2)}:1, below 7:1`);
  }
  for (const [label, line] of [["tool-line", hc.line], ["tool-line-strong", hc["line-strong"]]]) {
    for (const [g, bg] of Object.entries(grounds)) {
      const r = ratioOf(line, bg);
      if (r < 3) errors.push(`contrast theme: ${label} on ${g} is ${r.toFixed(2)}:1, below 3:1`);
    }
  }
  const r = ratioOf(brand.offwhite, brand.red);
  warnings.push(`contrast theme: offwhite on red is ${r.toFixed(2)}:1; never use it in this theme`);
  const def = ratioOf(tool.cssVariables["on-accent"], tool.cssVariables.accent);
  warnings.push(`default theme: tool-on-accent on tool-accent is ${def.toFixed(2)}:1 (below 4.5:1); data-theme="contrast" fixes it`);
}

if (errors.length) {
  console.error(`✕ contrast validation failed (${errors.length})`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
for (const warning of warnings) console.warn(`! ${warning}`);
console.log("✓ contrast rules valid");
