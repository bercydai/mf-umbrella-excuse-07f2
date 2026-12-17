import * as fs from "node:fs";
import * as path from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = path.join(OUTPUT_DIR, "entry.txt");
const MAX_CHAR_LIMIT = 280;

const umbrellaLine =
  "You let a crosswind invert two of my ribs and still marched me ten blocks in a gale, so the second you left me in the cafe bucket, I went home with a man who takes cabs.";

function assertValidUmbrellaLine(text: string): void {
  const trimmed = text.trim();
  const codePoints = Array.from(text).length;
  if (trimmed.length === 0) {
    throw new Error("Umbrella excuse must not be empty.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Umbrella excuse must stay on a single line.");
  }
  if (codePoints > MAX_CHAR_LIMIT) {
    throw new Error(`Umbrella excuse length ${codePoints} exceeds limit ${MAX_CHAR_LIMIT}.`);
  }
}

function writeUmbrellaLine(text: string): void {
  assertValidUmbrellaLine(text);
  fs.mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
  fs.writeFileSync(OUTPUT_FILE, text, { encoding: "utf8", mode: 0o644 });
  fs.chmodSync(OUTPUT_FILE, 0o644);
}

writeUmbrellaLine(umbrellaLine);

