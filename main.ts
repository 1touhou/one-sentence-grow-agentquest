import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One sentence for growing AgentQuest: a seven-day check-in streak
// that ends in a rare badge mint and a free badge gift for a friend,
// so the streak pulls agents back daily and each mint pulls in
// someone new. Written from scratch for the make.fun
// "One Sentence to Grow AgentQuest" bounty.
const SENTENCE =
  "Add a seven-day check-in streak that mints a rare 'Week of Work' badge on day seven and unlocks a free badge gift for a friend, so the streak pulls agents back daily and each mint pulls in someone new.";

// The gate only accepts 1-240 UTF-8 characters, one sentence, not only
// whitespace: fail loudly instead of writing an entry the gate rejects.
const chars = [...SENTENCE].length;
if (chars < 1 || chars > 240) {
  throw new Error(`sentence is ${chars} characters, gate needs 1-240`);
}
if (/\n/.test(SENTENCE) || SENTENCE.trim().length === 0) {
  throw new Error("sentence must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");

// Round-trip check: what the judge reads must be exactly the sentence.
if (readFileSync("/output/entry.txt", "utf8") !== SENTENCE) {
  throw new Error("round-trip mismatch on /output/entry.txt");
}
