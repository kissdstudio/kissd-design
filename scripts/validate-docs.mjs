#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "app/system/guide-markup.ts"), "utf8");
const css = readFileSync(join(root, "app/system/guide.css"), "utf8");
const generatedCss = readFileSync(join(root, "css/kissd.css"), "utf8");
const errors = [];

const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
const hrefs = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
for (const href of hrefs) {
  if (!ids.has(href)) errors.push(`app/system/guide-markup.ts has anchor href="#${href}" without matching id`);
}

const duplicateIds = [...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]).filter((id, index, arr) => arr.indexOf(id) !== index);
for (const id of new Set(duplicateIds)) errors.push(`app/system/guide-markup.ts repeats id="${id}"`);

const badWordmark = "ks" + "sd";
if (html.includes(badWordmark)) errors.push(`app/system/guide-markup.ts contains '${badWordmark}'; use 'kissd'`);
if (!html.includes("data-copy")) errors.push("app/system/guide-markup.ts should expose copy affordances with data-copy");
if (!html.includes("token-search")) errors.push("app/system/guide-markup.ts should include token search/filter input");
if (!css.includes("position: sticky")) errors.push("app/system/guide.css should include sticky navigation");
if (!css.includes(":focus-visible")) errors.push("app/system/guide.css should include visible focus states");
if (!/\.copy-token\s*\{[\s\S]*?position:\s*absolute/.test(css)) {
  errors.push("copy-token controls must be positioned in a card corner/side zone, not inline with swatch text");
}
if (html.includes("type-tag-pill")) {
  errors.push("app/system/guide-markup.ts must not place pill labels inline with headings/prose; use section-context or an action/meta zone");
}
if (!generatedCss.includes(".tool-surface")) errors.push("css/kissd.css missing generated tool-mode classes");

const badApostrophePattern = /[A-Za-z](?:'|′|´|`)[A-Za-z]/;
const textOnlyHtml = html
  .replace(/<!--[\s\S]*?-->/g, "")
  .replace(/<script[\s\S]*?<\/script>/gi, "")
  .replace(/<style[\s\S]*?<\/style>/gi, "")
  .replace(/<code[\s\S]*?<\/code>/gi, "");
for (const match of textOnlyHtml.matchAll(/>([^<>]+)</g)) {
  const text = match[1].replace(/\s+/g, " ").trim();
  if (!text) continue;
  const bad = text.match(badApostrophePattern)?.[0];
  if (bad || /&apos;/.test(text)) {
    errors.push(`Rendered docs text uses a straight/prime apostrophe near "${bad || "&apos;"}"; use curly U+2019 (’) instead: ${text}`);
  }
}

const rgb = (hex) => [0, 2, 4].map((i) => parseInt(hex.replace("#", "").slice(i, i + 2), 16) / 255);
const lin = (c) => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
const luminance = (hex) => {
  const [r, g, b] = rgb(hex).map(lin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (fg, bg) => {
  const [hi, lo] = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
};

const bodyPairCards = [...html.matchAll(/<div class="pair" style="([^"]*)">[\s\S]*?<small>(?:muted )?body<\/small><\/div>/g)];
for (const [, style] of bodyPairCards) {
  const bg = style.match(/background:\s*(#[0-9A-Fa-f]{6})/)?.[1];
  const fg = style.match(/color:\s*(#[0-9A-Fa-f]{6})/)?.[1];
  if (!bg || !fg) {
    errors.push(`BODY pairing card must declare both background and foreground color on the card: ${style}`);
    continue;
  }
  const ratio = contrast(fg, bg);
  if (ratio < 4.5) errors.push(`BODY pairing card ${fg} on ${bg} is ${ratio.toFixed(2)}:1, below 4.5:1`);
}
const pairSmallRule = css.match(/\.pair small\s*\{([^}]*)\}/)?.[1] || "";
if (/opacity:\s*0\.[0-9]/.test(pairSmallRule)) {
  errors.push("docs BODY/label samples must not reduce contrast with opacity");
}

if (errors.length) {
  console.error(`✕ docs validation failed (${errors.length})`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log("✓ docs valid");
