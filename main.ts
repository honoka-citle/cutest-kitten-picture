// Cutest Kitten Picture Showdown (make.fun): the program ships one
// AI-generated kitten picture (entry.png, bundled beside this file) to
// /output/entry.png.
// The sealed gate reads /output/entry.png (MAKEFUN_OUTPUT_DIR locally).
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
// One kitten, one picture, copied without alteration on every run.
copyFileSync(join(here, "entry.png"), join(outputDir, "entry.png"));
console.log("entry.png written");
