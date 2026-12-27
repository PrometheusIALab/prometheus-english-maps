import { cp, mkdir, readFile, readdir, rm, writeFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadCatalog, MAX_ASSET } from './tools/catalogo.mjs';
import { homePage, mapPage, creditsPage, offlinePage, notFoundPage } from './src/paginas.mjs';

const here = dirname(fileURLToPath(import.meta.url));
export async function build({ root = here, out = join(here, 'dist') } = {}) {
  const { maps } = await loadCatalog(root); // si algo no coincide, no se toca dist/
  await rm(out, { recursive: true, force: true });
  await mkdir(out, { recursive: true });
  const put = async (path, text) => {
    await mkdir(dirname(join(out, path)), { recursive: true });
    await writeFile(join(out, path), text);
  };
  await put('index.html', homePage(maps));
  await Promise.all(maps.map((m, i) => put(`fichas/${m.id}/index.html`, mapPage(m, maps[i - 1], maps[i + 1]))));
  await put('creditos/index.html', creditsPage());
  await put('sin-conexion/index.html', offlinePage());
  await put('404.html', notFoundPage());
  await cp(join(root, 'src/assets'), join(out, 'assets'), { recursive: true });
  for (const f of ['app.css', 'app.js', 'manifest.webmanifest', '_headers']) await cp(join(root, 'src', f), join(out, f));
  for (const m of maps) {
    await mkdir(dirname(join(out, m.pdf)), { recursive: true });
    await cp(join(root, m.pdf), join(out, m.pdf));
    for (const s of ['', '-s']) await cp(join(root, `previews/${m.id}${s}.webp`), join(out, `previews/${m.id}${s}.webp`));
  }

  // Solo la aplicación entra en la caché inicial: ni los PDF ni las vistas previas.
  const shell = ['/', '/creditos/', '/sin-conexion/', '/app.css', '/app.js', '/manifest.webmanifest',
    ...(await readdir(join(out, 'assets'))).filter((f) => /\.woff2$|^(logo|prometheus)/.test(f)).map((f) => `/assets/${f}`)];
  const hash = createHash('sha256');
  const sw = await readFile(join(root, 'src/sw.js'), 'utf8');
  hash.update(sw);
  let shellBytes = 0;
  for (const u of shell) {
    const b = await readFile(join(out, u.endsWith('/') ? u + 'index.html' : u));
    shellBytes += b.length; hash.update(u).update(b);
  }
  const done = sw.replace("'__VERSION__'", JSON.stringify(hash.digest('hex').slice(0, 12))).replace('__SHELL__', JSON.stringify(shell));
  if (/__(VERSION|SHELL)__/.test(done)) throw new Error('No se completó el service worker');
  await put('sw.js', done);

  let files = 0;
  for (const e of await readdir(out, { recursive: true, withFileTypes: true })) {
    if (!e.isFile()) continue;
    files++;
    const p = join(e.parentPath, e.name);
    if ((await stat(p)).size >= MAX_ASSET) throw new Error(`${p} supera el límite de 25 MiB`);
  }
  return { maps, shell, shellBytes, files };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const r = await build();
  console.log(`dist/ listo: ${r.maps.length} fichas, ${r.files} archivos, caché inicial de ${Math.round(r.shellBytes / 1024)} KB`);
}
