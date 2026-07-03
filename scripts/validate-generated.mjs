#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const generated = [
  "css/kissd.css",
  "tailwind/preset.ts",
  "tailwind/preset.mjs",
  "public/logo/kissd-logo-pack.zip",
  "public/icons/kissd-icon-pack.zip",
];
const before = new Map(generated.map((file) => [file, readFileSync(join(root, file))]));
const result = spawnSync(process.execPath, [join(root, "scripts/build.mjs")], { cwd: root, stdio: "inherit" });
if (result.status !== 0) process.exit(result.status ?? 1);

const changed = [];
for (const file of generated) {
  const after = readFileSync(join(root, file));
  if (!after.equals(before.get(file))) changed.push(file);
}

if (changed.length) {
  console.error(`✕ generated files were stale before build: ${changed.join(", ")}`);
  console.error("Run npm run build and commit the regenerated files.");
  process.exit(1);
}
console.log("✓ generated files are up to date");
