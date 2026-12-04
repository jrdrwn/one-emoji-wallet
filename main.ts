import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Emoji for Your Wallet Today — u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
// The wallet's mood today: bleeding. BTC flushed 11.66% from $59,365 to a
// $50,923 low — every trader's wallet is bleeding, and "bleeding" is the
// word traders themselves use for a red day like this. One drop of blood
// says the whole story: funny, painfully accurate, instantly understood.
const EMOJI = "🩸";

// The gate (RULES.txt): /output/entry.txt is UTF-8 text of 1 to 280
// characters, not only white space — and the task demands exactly one
// single emoji and nothing else: no words, letters, numbers or punctuation.
const chars = [...EMOJI].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (chars !== 1) {
  throw new Error(`entry must be exactly one emoji, got ${chars} characters`);
}
if (EMOJI.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EMOJI, "utf8");

// --verify: smoke-test mode. Prints the entry, its character count and a
// PASS/FAIL against the gate, without changing what the program writes.
if (process.argv.includes("--verify")) {
  const { readFileSync } = await import("node:fs");
  const written = readFileSync(join(outDir, "entry.txt"), "utf8");
  const n = [...written].length;
  const ok =
    n >= 1 && n <= 280 && n === 1 && written.trim().length > 0;
  console.log(`entry: ${written}`);
  console.log(`chars: ${n} (gate 1-280, single emoji: ${n === 1})`);
  console.log(ok ? "PASS" : "FAIL");
  if (!ok) process.exit(1);
}
