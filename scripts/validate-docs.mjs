#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "docs/index.html"), "utf8");
const css = readFileSync(join(root, "docs/guide.css"), "utf8");
const generatedCss = readFileSync(join(root, "docs/kissd.css"), "utf8");
const errors = [];

const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
const hrefs = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
for (const href of hrefs) {
  if (!ids.has(href)) errors.push(`docs/index.html has anchor href="#${href}" without matching id`);
}

const duplicateIds = [...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]).filter((id, index, arr) => arr.indexOf(id) !== index);
for (const id of new Set(duplicateIds)) errors.push(`docs/index.html repeats id="${id}"`);

const badWordmark = "ks" + "sd";
if (html.includes(badWordmark)) errors.push(`docs/index.html contains '${badWordmark}'; use 'kissd'`);
if (!html.includes("data-copy")) errors.push("docs/index.html should expose copy affordances with data-copy");
if (!html.includes("token-search")) errors.push("docs/index.html should include token search/filter input");
if (!css.includes("position: sticky")) errors.push("docs/guide.css should include sticky navigation");
if (!css.includes(":focus-visible")) errors.push("docs/guide.css should include visible focus states");
if (!generatedCss.includes(".tool-surface")) errors.push("docs/kissd.css missing generated tool-mode classes");

if (errors.length) {
  console.error(`✕ docs validation failed (${errors.length})`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log("✓ docs valid");
