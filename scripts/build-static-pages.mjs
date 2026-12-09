import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const output = path.join(root, "out");
const docs = path.join(root, "docs");
if (!fs.existsSync(path.join(output, "index.html")))
  throw new Error("Static export is missing.");
if (path.dirname(docs) !== root || path.basename(docs) !== "docs")
  throw new Error("Unsafe output directory.");
fs.rmSync(docs, { recursive: true, force: true });
fs.mkdirSync(docs, { recursive: true });
fs.cpSync(output, docs, { recursive: true });
fs.writeFileSync(path.join(docs, "CNAME"), "vergecurrency.com\n");
fs.writeFileSync(path.join(docs, ".nojekyll"), "\n");
console.log("Static site prepared in docs/.");
