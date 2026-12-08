// One Packet, One Genius Upgrade — make.fun program/v1 entry.
// Writes a single vivid sentence to /output/entry.txt and exits.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Bloom the sachet in sizzling sesame oil with a crushed garlic clove, then add the water — the broth turns glossy and garlicky, the noodles drinking smoky depth no packet can fake.";

// Gate: the entry must be 1–180 characters of UTF-8 text, exactly one sentence.
if (SENTENCE.length > 180 || SENTENCE.trim().length === 0) {
  throw new Error("sentence fails the 1-180 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
