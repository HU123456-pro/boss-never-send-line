// One Line to Your Boss You'd Never Send
// The honest version of "per my last email", kept within 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Per my last email — the one you treated as a decorative haiku — the urgent thing is done twice over, and I framed the receipt.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
