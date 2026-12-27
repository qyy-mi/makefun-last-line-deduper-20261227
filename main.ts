import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
lines.pop();
const seen = new Set();
const kept = [];
for (let i = lines.length - 1; i >= 0; i--) {
  const line = lines[i];
  const size = seen.size;
  seen.add(line);
  if (seen.size !== size) kept.push(line);
}
kept.reverse();
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), kept.join("\n") + "\n");
