import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "5-min bowl: microwave 2 beaten eggs 90 sec, stir in 150g Greek yogurt, 1/2 can tuna, diced cucumber, sriracha & crushed peanuts — creamy, crunchy, ~38g protein.";

// Validate the bounty constraints before writing anything.
if (entry.length > 180) {
  throw new Error(`Entry is ${entry.length} characters; limit is 180.`);
}
if (entry.includes("\n")) {
  throw new Error("Entry must be exactly one line.");
}
if (!/5-min/i.test(entry) || !/protein/i.test(entry) || !/bowl/i.test(entry)) {
  throw new Error("Entry must describe a 5-minute high-protein bowl.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(JSON.stringify({ entry, characters: entry.length }));
