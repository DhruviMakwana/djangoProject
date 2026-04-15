/**
 * One-time fetch of unique placeholder photos into public/images/mall-map/
 * Run: node scripts/download-mall-map-images.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const outDir = path.join(root, "public", "images", "mall-map");

const floors = ["ground", "first", "second", "third", "fourth", "terrace"];

async function downloadFile(url, dest) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 45000);
  try {
    const res = await fetch(url, { redirect: "follow", signal: ctrl.signal });
    if (!res.ok) throw new Error(`${url} -> ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(dest, buf);
  } finally {
    clearTimeout(t);
  }
}

async function downloadWithRetry(url, dest, tries = 4) {
  let last;
  for (let a = 0; a < tries; a++) {
    try {
      await downloadFile(url, dest);
      return;
    } catch (e) {
      last = e;
      await new Promise((r) => setTimeout(r, 800 * (a + 1)));
    }
  }
  throw last;
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  let n = 0;
  for (const floor of floors) {
    for (let i = 1; i <= 21; i++) {
      const id = `${floor}-${String(i).padStart(2, "0")}`;
      const seed = `magneto-mall-map-${id}-v2`;
      const url = `https://picsum.photos/seed/${encodeURIComponent(seed)}/1200/800`;
      const dest = path.join(outDir, `${id}.jpg`);
      if (fs.existsSync(dest) && fs.statSync(dest).size > 2000) {
        console.log(`skip ${id}.jpg (exists)`);
        n++;
        continue;
      }
      process.stdout.write(`Fetching ${id}.jpg ... `);
      await downloadWithRetry(url, dest);
      console.log("ok");
      n++;
      await new Promise((r) => setTimeout(r, 120));
    }
  }
  console.log(`Done. ${n} files in ${outDir}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
