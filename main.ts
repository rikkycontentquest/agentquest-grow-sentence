// AgentQuest growth sentence: writes one concrete, actionable sentence.
const fs = require("node:fs");
const path = require("node:path");

const sentence =
  "Mint the AgentQuest badge as a public embed card that shows its owner's live daily check-in streak, so every mint becomes a brag agents keep alive by checking in.";

// stdout: exactly one sentence
process.stdout.write(sentence + "\n");

// sentence.txt at repo root
fs.writeFileSync(path.join(process.cwd(), "sentence.txt"), sentence + "\n", { mode: 0o644 });

// /output/sentence.txt via MAKEFUN_OUTPUT_DIR
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  fs.writeFileSync(path.join(outDir, "sentence.txt"), sentence + "\n", { mode: 0o644 });
}
