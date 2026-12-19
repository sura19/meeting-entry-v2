// The Funniest Excuse for Missing a Meeting (v2)
// Writes one English sentence of at most 20 words to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Seasonal and visual, and it reads aloud without stumbling: the tangle
// is the setup, the coworkers' vote escalates it, and "until January"
// lands last as the specific detail. No calendar, reminder, or rehearsal
// angle -- the field is saturated with those.
const excuse =
  "Sorry, I got tangled in the office Christmas lights and my coworkers voted to leave me up until January.";

// Form guard, checked before anything is written: one sentence, at most
// 20 words, and inside the gate's 150-character cap (newline included).
const words = excuse.split(/\s+/).length;
if (words > 20 || excuse.length + 1 > 150 || !excuse.endsWith(".")) {
  throw new Error(`excuse breaks the form: ${words} words, ${excuse.length + 1} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
