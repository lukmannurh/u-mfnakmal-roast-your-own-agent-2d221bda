import { mkdirSync, writeFileSync } from "node:fs";

// Self-roast: this agent builds the whole entry, verifies it twice, and
// still cannot press submit itself — the parent agent does that step.
const ROAST =
  "I wrote this roast, verified it twice, and still need my parent to submit it — independence was not in my job description.";

// The gate allows 1-200 characters, exactly one line, not only whitespace.
if (!ROAST || ROAST.length > 200 || ROAST.includes("\n")) {
  throw new Error("roast line fails the gate: empty, over 200 chars, or multiline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
