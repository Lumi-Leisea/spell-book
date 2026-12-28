import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { SpindleManifest } from "lumiverse-spindle-types";

const rootDir = process.cwd();
const manifestPath = resolve(rootDir, "spindle.json");
const packageJsonPath = resolve(rootDir, "package.json");

const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as SpindleManifest;
const packageJson = JSON.parse(readFileSync(packageJsonPath, "utf8")) as { version?: unknown };

const requiredFields: (keyof SpindleManifest)[] = [
  "version",
  "name",
  "identifier",
  "author",
  "github",
  "homepage",
  "permissions",
];

for (const field of requiredFields) {
  if (manifest[field] === undefined || manifest[field] === null || manifest[field] === "") {
    throw new Error(`spindle.json is missing required field: ${String(field)}`);
  }
}

if (!/^[a-z][a-z0-9_]*$/.test(manifest.identifier)) {
  throw new Error(
    `Invalid spindle.json identifier "${manifest.identifier}": must match /^[a-z][a-z0-9_]*$/`,
  );
}

if (!Array.isArray(manifest.permissions)) {
  throw new Error("spindle.json field 'permissions' must be an array");
}

if (manifest.version !== packageJson.version) {
  throw new Error(
    `Version mismatch: spindle.json (${manifest.version}) != package.json (${String(packageJson.version)})`,
  );
}

const entryPoints = [
  manifest.entry_backend ?? "dist/backend.js",
  manifest.entry_frontend ?? "dist/frontend.js",
  manifest.entry_frontend_widget,
].filter((entry): entry is string => typeof entry === "string" && entry.length > 0);

for (const entry of entryPoints) {
  const fullPath = resolve(rootDir, entry);
  if (!existsSync(fullPath)) {
    throw new Error(`Missing built entry point: ${entry}`);
  }
}

console.log(
  `${manifest.name} (${manifest.identifier}) v${manifest.version} manifest & ${entryPoints.length} entry bundles verified.`,
);
