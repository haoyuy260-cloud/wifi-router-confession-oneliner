import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I drop you mid-meeting every night because the microwave and I need two minutes alone to talk.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", { mode: 0o644 });
chmodSync(entryPath, 0o644);
console.log(line);
