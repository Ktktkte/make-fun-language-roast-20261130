import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Output contract: exactly one line, 130 chars, no trailing newline,
// written to $MAKEFUN_OUTPUT_DIR/entry.txt. The grader reads this file
// verbatim, so the line must never gain a newline or extra whitespace.
const ROAST_LINE =
  "npm install pulls in 400 packages so your app can left-pad a string, then runs an audit on the vulnerabilities it just invited in.";

// Paths resolve from this script's own location, never process.cwd(),
// so the entry works no matter where the grader invokes it from.
const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || join(scriptDir, "output");
}

function writeEntry(outDir: string, text: string): void {
  // Guard the contract: a stray newline would change the judged output.
  if (text.includes("\n")) throw new Error("entry must be a single line");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

writeEntry(resolveOutputDir(), ROAST_LINE);
