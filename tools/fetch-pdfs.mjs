// Descarga los PDF originales desde la revisión fijada y los coteja con el SHA de blob Git.
// Un archivo que no coincide nunca se guarda. Los que ya están y coinciden no se vuelven a bajar.
import { mkdir, readFile, writeFile, rename } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { blobSha } from './lib.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { source, assets } = JSON.parse(await readFile(join(root, 'catalogo-procedencia.json'), 'utf8'));
const prefix = `https://raw.githubusercontent.com/oskarko/English-all-levels/${source.commit}/`;
const queue = [...assets];
let ok = 0, fresh = 0;
const failed = [];

async function one({ id, source_pdf: pdf }) {
  if (pdf.url !== prefix + pdf.path) throw new Error('la URL no está fijada a la revisión');
  const target = join(root, pdf.path);
  const have = await readFile(target).catch(() => null);
  if (have && blobSha(have) === pdf.sha) return;
  const res = await fetch(pdf.url, { signal: AbortSignal.timeout(90_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const body = Buffer.from(await res.arrayBuffer());
  if (body.length !== pdf.bytes || blobSha(body) !== pdf.sha) throw new Error('el SHA o el tamaño no coincide');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target + '.part', body);
  await rename(target + '.part', target);
  fresh++;
}

await Promise.all(Array.from({ length: 6 }, async () => {
  for (let a; (a = queue.shift());) {
    try { await one(a); ok++; } catch (e) { failed.push(`${a.id}: ${e.message}`); }
  }
}));
console.log(`${ok}/${assets.length} PDF verificados (${fresh} descargados ahora)`);
if (failed.length) { console.error(failed.join('\n')); process.exit(1); }
