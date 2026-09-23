import { execFileSync } from "node:child_process";
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

function walk(dir) {
  return readdirSync(dir).flatMap(name => {
    const file = join(dir, name);
    return statSync(file).isDirectory() ? walk(file) : [file];
  });
}

const files = walk("src").filter(file => file.endsWith(".js"));
let failed = 0;
for (const file of files) {
  try { execFileSync(process.execPath, ["--check", file], { stdio: "pipe" }); }
  catch { console.error(`Syntax error: ${file}`); failed++; }
}
if (failed) process.exit(1);
console.log(`Checked ${files.length} JavaScript files.`);
