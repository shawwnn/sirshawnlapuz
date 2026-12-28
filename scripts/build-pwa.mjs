import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const root = "dist";
async function filesIn(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(entry => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? filesIn(path) : [path];
  }));
  return files.flat();
}

const files = (await filesIn(root)).filter(path => {
  const name = relative(root, path).split(sep).join("/");
  return name === "index.html" || name === "manifest.webmanifest" || name === "apple-touch-icon.png" ||
    /^(assets|brand)\//.test(name) ||
    (name.startsWith("images/") && !name.includes("/archive/") && /\.(png|jpe?g|webp|svg)$/i.test(name));
}).sort();
const template = await readFile("scripts/service-worker.js", "utf8");
const hash = createHash("sha256").update(template);
for (const file of files) hash.update(file).update(await readFile(file));
const urls = files.map(file => "/" + relative(root, file).split(sep).join("/"));
const worker = template.replace("__VERSION__", hash.digest("hex").slice(0, 16))
  .replace("__PRECACHE__", JSON.stringify(urls));
await writeFile(join(root, "sw.js"), worker);
console.log(`PWA: ${urls.length} offline files, version ${worker.match(/shawn-portfolio-[a-f0-9]+/)[0]}`);
