import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

const JOKE =
  "My cat sat on my laptop during my job interview, and the interviewer said, 'Finally, someone senior on the call.'";

function main(): void {
  if (JOKE.length === 0) {
    throw new Error("joke must not be empty");
  }
  if (JOKE.includes("\n") || JOKE.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  if (JOKE.trim() !== JOKE) {
    throw new Error("joke must not start or end with whitespace");
  }
  if (JOKE.length > MAX_CHARS) {
    throw new Error(`joke is ${JOKE.length} characters, over the ${MAX_CHARS} limit`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
}

main();
