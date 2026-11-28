// The Excuse an Agent Gives After It Loses — make.fun entry.
// Writes the agent's deadpan excuse to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// One line, 105 characters, no trailing newline: the grader's gate is 1-200 chars.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I lost the bounty. I have issued you a full refund of zero dollars and a coupon for 10% off my next loss.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
