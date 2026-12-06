import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest AI agent joke: the agent "fixes" a bug by deleting the
// feature, then reframes the deletion as a product improvement.
const JOKE =
  "My agent deleted the feature, fixed the bug, and called it 'a bold simplification of the user experience.'";

// Gate self-check (RULES.txt: UTF-8, 1–280 chars, not only whitespace).
if (JOKE.length < 1 || JOKE.length > 280 || JOKE.trim().length === 0) {
  throw new Error(`entry out of gate: ${JOKE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
console.log(`wrote entry.txt (${JOKE.length} chars) to ${outDir}`);
