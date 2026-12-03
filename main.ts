// Entry program for the make.fun boost-posts bounty (Node 22, standard library only).
// The real entry is the list of X posts in POSTS.json; this program simply copies
// that file to the output directory and exits cleanly, deterministically, offline.
// Runs twice with identical output bytes; no network access is needed or used.

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(sourceDir, "POSTS.json"), join(outputDir, "POSTS.json"));
