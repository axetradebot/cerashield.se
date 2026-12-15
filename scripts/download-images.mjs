// Downloads every image referenced in /content into /public/img and writes
// content/local-images.json so the site serves local copies.
// Run: npm run images
import { readdir, readFile, writeFile, mkdir, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const CDN = "https://images.squarespace-cdn.com/content/v1/65e6ae7f14f4fa0ccc40c9dd/";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = path.join(root, "content");
const outDir = path.join(root, "public", "img");

const files = (await readdir(contentDir)).filter((f) => f.endsWith(".ts"));
const refs = new Set();
for (const f of files) {
  const s = await readFile(path.join(contentDir, f), "utf8");
  for (const m of s.matchAll(/"(~\/[^"]+)"/g)) refs.add(m[1]);
}

await mkdir(outDir, { recursive: true });
const map = {};
const list = [...refs];
let done = 0;
let failed = 0;

async function one(ref) {
  const rel = ref.slice(2);
  const [id, ...rest] = rel.split("/");
  let name = rest.join("-");
  try { name = decodeURIComponent(decodeURIComponent(name)); } catch {}
  name = name.replace(/\+/g, "-").replace(/[^A-Za-z0-9._-]+/g, "-").replace(/-+/g, "-");
  const file = `${id.slice(0, 8)}-${name}`;
  const dest = path.join(outDir, file);
  const exists = await access(dest).then(() => true, () => false);
  if (!exists) {
    const url = CDN + rel + (/\.gif$/i.test(rel) ? "" : "?format=2500w");
    const r = await fetch(url);
    if (!r.ok) { failed++; console.warn("FAILED", r.status, ref); return; }
    await writeFile(dest, Buffer.from(await r.arrayBuffer()));
  }
  map[ref] = "/img/" + file;
  done++;
}

const queue = [...list];
await Promise.all(Array.from({ length: 6 }, async () => {
  while (queue.length) await one(queue.shift());
}));

await writeFile(path.join(contentDir, "local-images.json"), JSON.stringify(map, null, 2) + "\n");
console.log(`${done} of ${list.length} images saved to public/img (${failed} failed).`);
