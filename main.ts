import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "The best meal I ever had was hot soto ayam eaten standing at a Pontianak night stall, turmeric broth burning my tongue while my father tore the lime over both our bowls.";

function writeEntry(): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", entry, "utf8");
  } catch {
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", entry, "utf8");
  }
}

if (entry.trim().length === 0 || entry.length > 200) {
  throw new Error("entry must be 1 to 200 characters");
}

writeEntry();
