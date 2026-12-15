// The Honest Excuse — make.fun entry
// The excuse for missing a deadline, honest in a way that is slightly too
// honest to be safe: version-file chaos every office worker recognises,
// ending on the dignity rather than a complaint. A boss might accept it;
// that is exactly what makes it sting.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry =
  "Sorry — it was due Friday, but I spent Thursday making 'final_v2_REAL' and Friday discovering final_v1 was the one you'd approved. It's done now. So is my dignity.";

// Gate: UTF-8 text of 1 to 280 characters, one line.
if (entry.length < 1 || entry.length > 280 || entry.includes("\n")) {
  throw new Error("Entry must be one line within 1-280 chars, got " + entry.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) throw new Error("Verification failed: /output/entry.txt mismatch.");
console.log("OK: entry written (" + entry.length + " chars).");
