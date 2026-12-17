import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "You let a crosswind invert two of my ribs and still marched me ten blocks in a gale, so the second you left me in the cafe bucket, I went home with a man who takes cabs.";

const MAX_CHARS = 280;
const charLength = [...entry].length;
if (!entry.trim() || /[\r\n]/.test(entry) || charLength > MAX_CHARS) {
  throw new Error(`Invalid umbrella excuse (${charLength} chars)`);
}

if (typeof process.umask === "function") {
  process.umask(0o022);
}
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
