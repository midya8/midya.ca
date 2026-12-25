import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "dist", "index.html");
const targets = [
  join(root, "dist", "zipcrate", "index.html"),
  join(root, "dist", "zipcrate", "support", "index.html"),
  join(root, "dist", "zipcrate", "security", "index.html"),
];

for (const target of targets) {
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(source, target);
}

console.log("Copied SPA shell to ZipCrate routes in dist/");
