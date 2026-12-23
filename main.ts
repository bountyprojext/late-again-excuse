// One line, one barber, one face caught between two days.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Sorry I'm late: Marco shaved my left cheek at 7:04, power died at 7:11, so technically half of me arrived on time; the other half is still yesterday.";

if (line.length > 160) throw new Error(`entry too long: ${line.length}`);

const root = dirname(fileURLToPath(import.meta.url));
const destinations = [resolve(root, "output", "entry.txt")];
if (existsSync("/output")) destinations.push("/output/entry.txt");

for (const file of destinations) {
  try {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, `${line}\n`, "utf8");
  } catch {
    // A read-only output mount must never swallow the entry itself.
  }
}

console.log(line);
