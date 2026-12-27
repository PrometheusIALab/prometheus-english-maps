// Convierte los PNG de render-previews.ps1 en WebP de dos tamaños: previews/<ID>.webp (1120 px) y <ID>-s.webp (480 px).
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch } from './chrome.mjs';

const from = process.argv[2];
const to = join(dirname(fileURLToPath(import.meta.url)), '..', 'previews');
await mkdir(to, { recursive: true });
const files = (await readdir(from)).filter((f) => /^[ABC][12]-\d\d\.png$/.test(f));
const chrome = await launch();
try {
  // Una sola pestaña: Chrome frena la decodificación de imágenes en las de segundo plano.
  const page = await chrome.page();
  for (const f of files) {
    const src = 'data:image/png;base64,' + (await readFile(join(from, f))).toString('base64');
    const out = await page.evaluate(`(async () => {
      const im = await createImageBitmap(await (await fetch(${JSON.stringify(src)})).blob());
      return [[1120, .82], [480, .78]].map(([w, q]) => {
        const c = document.createElement('canvas'); c.width = w; c.height = Math.round(im.height * w / im.width);
        const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height);
        return c.toDataURL('image/webp', q).split(',')[1];
      });
    })()`);
    await writeFile(join(to, f.replace('.png', '.webp')), Buffer.from(out[0], 'base64'));
    await writeFile(join(to, f.replace('.png', '-s.webp')), Buffer.from(out[1], 'base64'));
  }
} finally { await chrome.close(); }
console.log(`${files.length} láminas convertidas`);
