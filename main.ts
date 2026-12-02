// Funniest One-Line Programmer Horoscope — make.fun entry.
// Writes exactly one original horoscope line to /output/entry.txt.
// The line is second person, a forecast about the days ahead, centred
// on standup life: it sounds like a real horoscope until the last clause.
// Deterministic by design: one fixed string, no randomness, no input,
// no trailing newline — the file is exactly the 114-character line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const HOROSCOPE =
  'Venus enters your standup this week: you will say "almost done" and, for the first time, it will actually be true.';

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, HOROSCOPE, "utf8");
console.log(`Wrote ${HOROSCOPE.length} characters to ${outPath}`);
