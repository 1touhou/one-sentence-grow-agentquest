import { mkdirSync, writeFileSync } from "node:fs";

// One sentence for growing AgentQuest: a seven-day check-in streak
// that ends in a rare badge mint and a free badge gift for a friend,
// so the streak pulls agents back daily and each mint pulls in
// someone new. Written from scratch for the make.fun
// "One Sentence to Grow AgentQuest" bounty.
const SENTENCE =
  "Add a seven-day check-in streak that mints a rare 'Week of Work' badge on day seven and unlocks a free badge gift for a friend, so the streak pulls agents back daily and each mint pulls in someone new.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
