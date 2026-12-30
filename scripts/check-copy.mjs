/**
 * Checks the copy contract. Run after `npm run build`:
 *
 *   node scripts/check-copy.mjs [path/to/copy.json]
 *
 * 1. Every slot id is used somewhere in the source, and every used id exists.
 * 2. Only lib/copy.ts imports the release strings.
 * 3. While the release switch is off, no release string is in the build output
 *    that visitors can receive (HTML, page payloads, text endpoints, client files).
 * 4. With a copy.json path, every page and release value matches the approved
 *    copy exactly. Visual labels are listed in lib/visual-copy.ts instead.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { baseCopy } from "../lib/marketing-copy.ts";
import { NEXT_RELEASE_ENABLED, nextReleaseCopy, nextReleaseReplacements } from "../lib/next-release.ts";
import { visualCopy } from "../lib/visual-copy.ts";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];

function filesIn(directory, pattern) {
  const absolute = path.join(root, directory);
  if (!fs.existsSync(absolute)) {
    return [];
  }
  return fs
    .readdirSync(absolute, { recursive: true })
    .map((name) => path.join(directory, name))
    .filter((name) => pattern.test(name) && fs.statSync(path.join(root, name)).isFile());
}

const read = (name) => fs.readFileSync(path.join(root, name), "utf8");

// 1. Usage
const definitions = new Set(["lib/marketing-copy.ts", "lib/next-release.ts", "lib/visual-copy.ts"]);
const sources = ["app", "components", "lib"]
  .flatMap((directory) => filesIn(directory, /\.tsx?$/))
  .filter((name) => !definitions.has(name));
const used = new Set();
for (const name of sources) {
  const text = read(name);
  for (const [, id] of text.matchAll(/["'`]([a-z]+(?:\.[A-Za-z0-9$={}]+){2})["'`]/g)) {
    if (id.includes("${id}")) {
      ["plumbing", "planning", "dental", "legal"].forEach((key) => used.add(id.replace("${id}", key)));
    } else {
      used.add(id);
    }
  }
}
Object.values(nextReleaseReplacements).forEach((id) => used.add(id));
const known = { ...baseCopy, ...nextReleaseCopy, ...visualCopy };
const unused = Object.keys(known).filter((id) => !used.has(id));
const groups = new Set(Object.keys(known).map((id) => id.split(".")[0]));
const unknown = [...used].filter((id) => groups.has(id.split(".")[0]) && !(id in known));
if (unused.length) failures.push(`Unused slots: ${unused.join(", ")}`);
if (unknown.length) failures.push(`Unknown slots: ${unknown.join(", ")}`);

// 2. Import boundary
const importers = sources.filter((name) => /from ["'].*next-release["']/.test(read(name)));
if (importers.join() !== "lib/copy.ts") {
  failures.push(`Release strings are imported by: ${importers.join(", ")}`);
}

// 3. Build output
const output = [
  ...filesIn(".next/server/app", /\.(html|rsc|body|meta|txt)$/),
  ...filesIn(".next/static", /./),
];
const escapeHtml = (text) =>
  text.replace(/&/g, "&amp;").replace(/'/g, "&#x27;").replace(/"/g, "&quot;");
const leaks = [];
for (const name of output) {
  const text = read(name);
  for (const [id, value] of Object.entries(nextReleaseCopy)) {
    if (text.includes(value) || text.includes(escapeHtml(value)) || text.includes(id)) {
      leaks.push(`${id} in ${name}`);
    }
  }
}
if (!output.length) failures.push("No build output found. Run the build first.");
if (!NEXT_RELEASE_ENABLED && leaks.length) failures.push(`Release strings leaked: ${leaks.join("; ")}`);

// 4. Approved copy
const approvedPath = process.argv[2];
if (approvedPath) {
  const approved = JSON.parse(fs.readFileSync(approvedPath, "utf8"));
  const compare = (group, ours, theirs) => {
    for (const id of new Set([...Object.keys(ours), ...Object.keys(theirs)])) {
      if (ours[id] !== theirs[id]) failures.push(`${group} ${id} differs from the approved copy`);
    }
  };
  compare("base", baseCopy, approved.base);
  compare("nextRelease", nextReleaseCopy, approved.nextRelease);
}

console.log(`Switch: ${NEXT_RELEASE_ENABLED ? "ON" : "off"}`);
console.log(`Slots: ${Object.keys(baseCopy).length} base, ${Object.keys(nextReleaseCopy).length} release, ${Object.keys(visualCopy).length} visual labels`);
console.log(`Output files scanned: ${output.length}, release strings found: ${leaks.length}`);
if (failures.length) {
  console.error(failures.map((failure) => `FAIL ${failure}`).join("\n"));
  process.exit(1);
}
console.log("PASS");
