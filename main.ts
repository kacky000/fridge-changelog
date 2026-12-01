import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One changelog line for an everyday habit. Limit: 160 characters.
const LIMIT = 160;
const text = "Fridge v8.1.4, known issue #212: reopening the door 40s later still shows yogurt, half a lemon and mustard. User keeps retrying. Status: works as intended.";

const n = [...text].length;
if (n < 1 || n > LIMIT) throw new Error(`entry is ${n} characters, outside 1..${LIMIT}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
