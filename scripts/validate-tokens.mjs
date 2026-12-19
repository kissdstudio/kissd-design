#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (path) => JSON.parse(readFileSync(join(root, path), "utf8"));
const core = readJson("tokens/core.json");
const semantic = readJson("tokens/semantic.json");
const poster = readJson("tokens/modes/poster.json");
const tool = readJson("tokens/modes/tool.json");
const contrastMode = readJson("tokens/modes/contrast.json");
const errors = [];

const fail = (msg) => errors.push(msg);
const colorNames = new Set(Object.keys(core.color || {}));
const hex = /^#[0-9a-fA-F]{6}$/;

for (const [name, value] of Object.entries(core.color || {})) {
  if (!hex.test(value.hex || "")) fail(`core.color.${name}.hex must be a 6-digit hex`);
  for (const alias of value.aliases || []) {
    if (colorNames.has(alias)) fail(`core.color.${name}.aliases contains existing token name ${alias}`);
    if (!/^[a-z][a-z0-9-]*$/.test(alias)) fail(`core.color.${name}.aliases contains invalid alias ${alias}`);
  }
}

function checkPairList(name, pairs) {
  if (!Array.isArray(pairs)) return fail(`semantic.pairings.${name} must be an array`);
  pairs.forEach((pair, index) => {
    if (!Array.isArray(pair) || pair.length !== 2) return fail(`semantic.pairings.${name}[${index}] must be [foreground, background]`);
    const [fg, bg] = pair;
    if (!colorNames.has(fg)) fail(`semantic.pairings.${name}[${index}] foreground '${fg}' is not a core color token`);
    if (!colorNames.has(bg)) fail(`semantic.pairings.${name}[${index}] background '${bg}' is not a core color token`);
  });
}

for (const name of ["approved", "approvedBody", "approvedAccentOnDark", "approvedDisplay", "posterOnly", "forbidden"]) {
  checkPairList(name, semantic.pairings?.[name]);
}

const approved = JSON.stringify(semantic.pairings.approved);
const display = JSON.stringify(semantic.pairings.approvedDisplay);
if (approved !== display) fail("semantic.pairings.approved must stay a backwards-compatible alias of approvedDisplay");

for (const [role, value] of Object.entries(semantic.roles || {})) {
  if (value && typeof value === "object") {
    for (const key of ["token", "background", "text", "default"]) {
      if (value[key] && !colorNames.has(value[key])) fail(`semantic.roles.${role}.${key} references undefined token '${value[key]}'`);
    }
  }
}

const badWordmark = "ks" + "sd";
if (JSON.stringify({ core, semantic, poster, tool }).includes(badWordmark)) {
  fail(`Token files must not reference '${badWordmark}'; use 'kissd' unless a verified asset-specific exception is added.`);
}

const badApostrophePattern = /[A-Za-z](?:'|′|´|`)[A-Za-z]/;
function scanStringValues(value, path) {
  if (typeof value === "string") {
    const bad = value.match(badApostrophePattern)?.[0];
    if (bad) fail(`${path} uses a straight/prime apostrophe near "${bad}"; use curly U+2019 (’) instead`);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => scanStringValues(item, `${path}[${index}]`));
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) scanStringValues(item, `${path}.${key}`);
  }
}
scanStringValues({ core, semantic, poster, tool, contrastMode }, "tokens");

const requiredToolVars = [
  "bg", "bg-deep", "panel", "panel-2", "ink", "muted", "line", "line-strong", "accent",
  "radius-card", "radius-control", "body-size", "h1-size", "control-height", "card-padding"
];
for (const name of requiredToolVars) {
  if (!tool.cssVariables?.[name]) fail(`tokens/modes/tool.json missing cssVariables.${name}`);
}

const requiredPosterVars = ["display-leading", "display-weight", "body-leading", "body-weight"];
for (const name of requiredPosterVars) {
  if (!poster.cssVariables?.[name]) fail(`tokens/modes/poster.json missing cssVariables.${name}`);
}

// KISSD has no error color ("use copy, not color") — no token or generated
// identifier may introduce error/alert/success semantics as a color.
const statusColorPattern = /\b(error|danger|alert|success|warning)\b/i;
function scanKeys(value, path) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => scanKeys(item, `${path}[${index}]`));
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      if (statusColorPattern.test(key)) {
        fail(`${path}.${key}: status-color token names are forbidden — KISSD has no error color; use copy, not color`);
      }
      scanKeys(item, `${path}.${key}`);
    }
  }
}
scanKeys({ core, poster, tool, contrastMode }, "tokens");
for (const name of Object.keys(contrastMode.toolCssVariables || {})) {
  if (!tool.cssVariables?.[name]) fail(`tokens/modes/contrast.json overrides tool variable '${name}' that tool.json does not define`);
}
for (const name of Object.keys(contrastMode.color || {})) {
  if (!core.color?.[name]) fail(`tokens/modes/contrast.json overrides unknown brand colour '${name}'`);
}
try {
  const generatedCss = readFileSync(join(root, "css/kissd.css"), "utf8");
  const badVar = generatedCss.match(/--[a-z-]*(error|danger|alert|success|warning)[a-z-]*/i);
  if (badVar) fail(`css/kissd.css defines '${badVar[0]}' — status-color variables are forbidden (KISSD has no error color)`);
} catch {
  // generated css absent (fresh clone before build) — validate-generated covers staleness
}

if (!semantic.copy?.headingRules?.toolSystem) fail("semantic.copy.headingRules.toolSystem is required");
if (!semantic.copy?.companyName?.includes("kissd")) fail("semantic.copy.companyName must mention lowercase kissd wordmark/domain usage");
if (!semantic.copy?.quotes?.includes("U+2019")) fail("semantic.copy.quotes must specify curly apostrophe U+2019");
if (!semantic.copy?.quotes?.includes("U+0027") || !semantic.copy?.quotes?.includes("U+2032")) fail("semantic.copy.quotes must forbid ASCII and prime apostrophe marks");
if (!semantic.layout?.bodyPairingExamples?.includes("body-safe")) fail("semantic.layout.bodyPairingExamples must preserve the body-safe card rule");
if (!semantic.layout?.pillPlacement?.includes("inline")) fail("semantic.layout.pillPlacement must prohibit inline pill placement");

if (errors.length) {
  console.error(`✕ token validation failed (${errors.length})`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log("✓ tokens valid");
