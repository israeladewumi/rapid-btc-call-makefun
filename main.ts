import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Bitcoin reclaims $52,000 in 72 hours: $3.7B of longs just flushed " +
  "at $41,500 with fear at 9 - forced sellers are done, and the bounce squeezes shorts.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
