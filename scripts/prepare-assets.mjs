import fs from "node:fs";
import path from "node:path";

const root = path.resolve("public");
const assets = {};
function walk(folder) {
  for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (/\.(png|jpe?g|webp|svg|gif|ico|avif)$/i.test(entry.name)) {
      const url = `/${path.relative(root, file).split(path.sep).join("/")}`;
      assets[url.toLowerCase()] = url;
    }
  }
}
walk(root);
fs.mkdirSync("content", { recursive: true });
fs.writeFileSync("content/assets.json", `${JSON.stringify(assets, null, 2)}\n`);
console.log(`Prepared ${Object.keys(assets).length} image asset paths.`);
