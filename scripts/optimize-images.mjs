// Convertit les captures brutes (dossier parent) en JPG optimisés dans public/projects/<slug>/
// Usage : bun run images
import sharp from "sharp";
import { readdirSync, mkdirSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

const SOURCE_ROOT = resolve(import.meta.dirname, "../..");
const OUT_ROOT = resolve(import.meta.dirname, "../public/projects");

const FOLDERS = {
  smile: "smile",
  "behind-the-light": "Behind The Light",
  cluedo: "cluedo",
  "battle-unity": "Battle Unity",
  "chateau-de-lasson": "Chateau de lasson",
};

for (const [slug, folder] of Object.entries(FOLDERS)) {
  const src = join(SOURCE_ROOT, folder);
  const out = join(OUT_ROOT, slug);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  const files = readdirSync(src).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort();
  let i = 1;
  for (const file of files) {
    const name = String(i++).padStart(2, "0") + ".jpg";
    await sharp(join(src, file))
      .resize({ width: 2400, withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(join(out, name));
    console.log(`${slug}/${name}  <-  ${folder}/${file}`);
  }
}
