import * as fs from "node:fs";

// Final: one surrendered-to broccoli becomes the carrots' invitation —
// toddler logic, spoken in one breath, negotiation by warning.
function assembleLine(premise: string, consequence: string): string {
  return [premise, consequence].join(" ");
}

const premise = "Mama, if I eat this broccoli it wins,";
const consequence = "then it'll tell the carrots they can live here too.";
const line = assembleLine(premise, consequence);

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(line.length, line);
