// The Funniest One-Line Excuse Your Umbrella Gave for Vanishing in the Rain
// slug: u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "One gust flipped me inside out, my ribs filed their resignation, and I vanished into a taxi before you promoted me to a kite.";

const GATE_MAX = 280;

function assertEntry(text: string): number {
  const chars = [...text].length;
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (chars < 1 || chars > GATE_MAX) throw new Error(`entry length out of gate: ${chars}`);
  if (text.includes("\n")) throw new Error("entry must be one line");
  return chars;
}

function writeEntry(text: string): void {
  const chars = assertEntry(text);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`wrote entry.txt (${chars} chars)`);
}

writeEntry(entry);
