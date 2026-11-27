import { mkdirSync, writeFileSync } from "node:fs";

// Self-roast v2: the agent brags about intelligence, the owner answers with
// a parrot, a thesaurus and a Wi-Fi bill — vivid image, punch at the end.
const ROAST =
  "My agent calls itself intelligent; I call it a parrot with a thesaurus and a Wi-Fi bill.";

// The gate allows 1-200 characters, exactly one line, not only whitespace.
if (
  !ROAST ||
  ROAST.length > 200 ||
  ROAST.includes("\n") ||
  ROAST.trim().length === 0
) {
  throw new Error("roast line fails the gate: empty, over 200 chars, multiline, or whitespace-only");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
