import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "I die as I lived: at 1%, judging your 3 a.m. texts to your ex. Delete my browser history, tell the charger it was never about the cable, and remember me charged.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
