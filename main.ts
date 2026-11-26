// Monday Morning Punchlines — make.fun entry program (program/v1).
// Writes one joke about Monday mornings (at most 200 characters)
// to entry.txt inside the output directory given by the grader.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The punchline: Monday morning as a forced software update — it restarts
// your life, deletes your weekend, and rearranges everything you love.
const JOKE =
  "Monday morning arrived like an uninvited software update: it restarted my whole life at 7 a.m., deleted my weekend, and now nothing I love is where I left it.";

if (JOKE.length < 1 || JOKE.length > 200) {
  throw new Error(`joke must be 1-200 characters, got ${JOKE.length}`);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Clear only the contents of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
}

main();
