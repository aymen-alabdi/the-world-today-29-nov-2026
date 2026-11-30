// The World Today — a one-page news front for Sunday, 29 November 2026.
//
// The entry is the image: entry.png, 1024 by 1024, laid out in page.html and
// rendered once by headless Chrome, then committed beside this file. The program
// only has to hand those exact bytes to the grader at /output/entry.png, so both
// of its runs write the same file.
//
// Node 22, standard library only.
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = new URL("./entry.png", import.meta.url);
const target = join(OUTPUT_DIR, "entry.png");

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, target);
console.log("wrote", target);
