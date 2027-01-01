// Rewrites the file table and the per-skill counts in INVENTORY.md.
//   node scripts/inventory.mjs          update
//   node scripts/inventory.mjs --check  exit 1 if INVENTORY.md is out of date
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

process.chdir(new URL("..", import.meta.url).pathname);
const files = execFileSync("git", ["ls-files", "-co", "--exclude-standard", "--deduplicate", "-z"], { encoding: "utf8" })
  .split("\0").filter(Boolean).sort();
const rows = files.map((f) => {
  if (f === "INVENTORY.md") return "| `INVENTORY.md` | self | self |";
  const bytes = readFileSync(f);
  return `| \`${f}\` | ${bytes.length} | \`${createHash("sha256").update(bytes).digest("hex")}\` |`;
});

const old = readFileSync("INVENTORY.md", "utf8");
const head = "| File | Bytes | SHA-256 |\n| --- | ---: | --- |\n";
const at = old.indexOf(head);
if (at < 0) throw new Error("INVENTORY.md has no file table");
// Counts: a skill's own folder. The main skill's count leaves out the skills inside it.
const next = old.slice(0, at).replace(/^(\| \[[\w-]+\]\((skills\/[^)]+\/)SKILL\.md\) \| )\d+/gm,
  (_, start, dir) => start + files.filter((f) => f.startsWith(dir) && !f.startsWith(`${dir}skills/`)).length) + head + rows.join("\n") + "\n";

if (process.argv.includes("--check")) {
  if (next !== old) { console.error("INVENTORY.md is out of date. Run: node scripts/inventory.mjs"); process.exit(1); }
  console.log(`INVENTORY.md matches ${files.length} files`);
} else {
  writeFileSync("INVENTORY.md", next);
  console.log(`Listed ${files.length} files`);
}
