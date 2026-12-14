// One-line excuse for a missed 9 AM call. The toddler/laundry detail
// is specific enough to be believable, and the phone ringing inside a
// dirty sock lands the laugh without alarm-clock or traffic clichés.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I missed the 9 AM call. My toddler buried my phone in the laundry; found it ringing inside a dirty sock.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");

console.log(excuse);
