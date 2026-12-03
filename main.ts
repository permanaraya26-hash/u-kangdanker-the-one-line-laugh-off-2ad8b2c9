// The One-Line Laugh-Off — u-kangdanker-the-one-line-laugh-off-2ad8b2c9
// Writes exactly one funny line to /output/entry.txt.
// Deterministic: no randomness, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I failed the CAPTCHA twice, which is how I proved I'm human.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
