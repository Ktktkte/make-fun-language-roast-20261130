import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const line = "npm install pulls in 400 packages so your app can left-pad a string, then runs an audit on the vulnerabilities it just invited in.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(scriptDir, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
