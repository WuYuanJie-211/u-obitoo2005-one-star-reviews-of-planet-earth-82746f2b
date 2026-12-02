import * as fs from "node:fs";
import * as path from "node:path";

const LINE: string = "★☆☆☆☆ 71% water, not one drop fit to drink, and the 3pm sun left me with a rash. Support closed my case with: 'Just move indoors.'";

if (LINE.length >= 160) {
  console.error("LINE too long: " + LINE.length + " chars (limit under 160)");
  console.error(LINE);
  process.exit(1);
}
console.log("entry line (" + LINE.length + " chars): " + LINE);
if (LINE !== LINE.trim() || LINE.includes("\n")) {
  throw new Error("line must be a single line with no surrounding whitespace");
}

const OUT_DIR: string = "/output";
const OUT_FILE: string = path.join(OUT_DIR, "entry.txt");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, LINE, "utf8");
fs.chmodSync(OUT_FILE, 0o644);

const back: string = fs.readFileSync(OUT_FILE, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt content does not match the line");
}
if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
  throw new Error("entry.txt byte length does not match the line");
}
const mode: number = fs.statSync(OUT_FILE).mode & 0o777;
if (mode !== 0o644) {
  throw new Error("entry.txt mode is not 0644");
}
console.log("wrote " + OUT_FILE + " (" + LINE.length + " chars)");
