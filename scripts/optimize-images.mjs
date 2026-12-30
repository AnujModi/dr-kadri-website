// Creates WebP/AVIF versions of every photo in public/images, plus a manifest
// with intrinsic sizes. Run `npm run images` after adding or replacing a photo.
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { join, relative, resolve, sep } from 'node:path';
import sharp from 'sharp';

const root = resolve(import.meta.dirname, '..');
const source = join(root, 'public/images');
const output = join(source, 'opt');
const widths = [480, 800, 1200, 1600];

const walk = dir => readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
  const path = join(dir, entry.name);
  if (path === output) return [];
  return entry.isDirectory() ? walk(path) : [path];
});

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
sharp.concurrency(1);

const files = walk(source).filter(path => /\.(jpe?g|png|gif)$/i.test(path)).sort();
const manifest = {};

async function optimize(path) {
  const url = '/images/' + relative(source, path).split(sep).join('/');
  const bytes = readFileSync(path);
  // The content hash makes these files safe to cache for a year.
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 8);
  const base = relative(source, path).replace(/\.[^.]+$/, '').replace(/[^a-z0-9]+/gi, '-').toLowerCase();
  const name = `${base.slice(0, 60)}-${hash}`;
  const animated = /\.gif$/i.test(path);
  const meta = await sharp(bytes).rotate().toBuffer({ resolveWithObject: true });
  const { width, height } = meta.info;
  if (animated) {
    await sharp(bytes, { animated: true }).webp({ quality: 70, effort: 5 }).toFile(join(output, `${name}-${width}.webp`));
  } else {
    const sizes = [...new Set([...widths.filter(w => w < width), Math.min(width, widths.at(-1))])];
    for (const w of sizes) {
      const image = sharp(bytes).rotate().resize({ width: w, withoutEnlargement: true });
      await image.clone().webp({ quality: 76 }).toFile(join(output, `${name}-${w}.webp`));
      await image.clone().avif({ quality: 52, effort: 4 }).toFile(join(output, `${name}-${w}.avif`));
    }
    manifest[url] = { n: name, w: width, h: height, s: sizes };
    return;
  }
  manifest[url] = { n: name, w: width, h: height, s: [width], a: 1 };
}

const queue = [...files];
await Promise.all(Array.from({ length: Math.max(1, Math.floor(availableParallelism() / 2)) }, async () => {
  for (let path = queue.shift(); path; path = queue.shift()) await optimize(path);
}));
const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(join(root, 'src/data/imageManifest.json'), JSON.stringify(sorted, null, 1) + '\n');
console.log(`Optimized ${files.length} images.`);
