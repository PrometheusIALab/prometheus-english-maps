import { cp, mkdir, readFile, readdir, rm, writeFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadCatalog, MAX_ASSET } from './tools/catalogo.mjs';
import { comprobarClase, comprobarPronunciacion, comprobarRamas } from './tools/clases.mjs';
import * as P from './src/paginas.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const src = (root, f) => readFile(join(root, 'src', f), 'utf8');

/** Une el guion a su terminación («-s», «-ies») con un carácter invisible, para que el renglón no se corte entre los dos. */
export const unirGuion = (t) => t.replace(/(?<=[\s>«(])-(?=[a-z]{1,3}(?![\w-]))/g, '-\u2060');

/** Escribe un sitio completo: código con versión en el nombre, páginas, recursos y service worker. */
async function escribir({ root, out, codigo, paginas, cabeceras, manifiesto, inicial, aparte = {}, copiar = [] }) {
  // El nombre de cada archivo lleva su versión: una página nueva nunca usa el código viejo que quedó en la caché.
  const nombres = new Map(), listos = [];
  const versionar = (texto) => texto.replace(/(["'])\.?(\/[\w-]+\.(?:js|css))\1/g, (todo, c, ruta) => (nombres.has(ruta) ? c + nombres.get(ruta) + c : todo));
  for (const [ruta, origen] of codigo) {
    const crudo = versionar(await src(root, origen)), texto = origen.startsWith('clases/') ? unirGuion(crudo) : crudo;
    const nombre = ruta.replace(/\.(\w+)$/, `.${createHash('sha256').update(texto).digest('hex').slice(0, 8)}.$1`);
    nombres.set(ruta, nombre); listos.push([nombre.slice(1), texto]);
  }
  await rm(out, { recursive: true, force: true });
  await mkdir(out, { recursive: true });
  const put = async (path, text) => { await mkdir(dirname(join(out, path)), { recursive: true }); await writeFile(join(out, path), text); };
  await Promise.all([...listos, ...paginas.map(([p, html]) => [p, versionar(html)])].map(([p, t]) => put(p, t)));
  await cp(join(root, 'src/assets'), join(out, 'assets'), { recursive: true });
  await cp(join(root, 'src', manifiesto), join(out, 'manifest.webmanifest'));
  await cp(join(root, 'src', cabeceras), join(out, '_headers'));
  for (const f of copiar) {
    await mkdir(dirname(join(out, f)), { recursive: true });
    await cp(join(root, f), join(out, f));
  }

  // Lo de «aparte» (las clases) no entra en la caché inicial: se guarda cuando la persona lo abre o lo pide.
  const grupos = Object.fromEntries(Object.entries(aparte).map(([id, urls]) => [id, urls.map((u) => nombres.get(u) || u)]));
  const separados = new Set(Object.values(grupos).flat());
  const shell = [...inicial, '/creditos/', '/sin-conexion/', ...[...nombres.values()].filter((n) => !separados.has(n)), '/manifest.webmanifest',
    ...(await readdir(join(out, 'assets'))).filter((f) => /\.woff2$|^(logo|prometheus)/.test(f)).map((f) => `/assets/${f}`)];
  const huella = (t) => createHash('sha256').update(t).digest('hex').slice(0, 12);
  let shellBytes = 0;
  const huellas = async (urls, contar) => Object.fromEntries(await Promise.all(urls.map(async (u) => {
    const b = await readFile(join(out, u.endsWith('/') ? u + 'index.html' : u));
    if (contar) shellBytes += b.length;
    return [u, huella(b)];
  })));
  const base = JSON.stringify(await huellas(shell, true));
  const clases = JSON.stringify(Object.fromEntries(await Promise.all(Object.entries(grupos).map(async ([id, urls]) => [id, await huellas(urls)]))));
  const sw = await src(root, 'sw.js');
  const done = sw.replace("'__VERSION__'", JSON.stringify(huella(sw + base + clases))).replace('__BASE__', base).replace('__APARTE__', clases);
  if (/__(VERSION|BASE|APARTE)__/.test(done)) throw new Error('No se completó el service worker');
  await put('sw.js', done);

  let files = 0;
  for (const e of await readdir(out, { recursive: true, withFileTypes: true })) {
    if (!e.isFile()) continue;
    files++;
    const p = join(e.parentPath, e.name);
    if ((await stat(p)).size >= MAX_ASSET) throw new Error(`${p} supera el límite de 25 MiB`);
  }
  return { nombres, shell, grupos, shellBytes, files };
}

/** La publicidad de la app: apagada, o encendida con un anuncio completo. */
export function comprobarPublicidad({ activa, anuncio }) {
  if (typeof activa !== 'boolean') throw new Error('publicidad.json: «activa» tiene que ser true o false');
  if (!activa) return;
  for (const k of ['titulo', 'texto', 'boton', 'enlace']) if (!anuncio?.[k]?.trim?.()) throw new Error(`publicidad.json: falta «${k}»`);
  if (!/^https:\/\/[^\s/]+/.test(anuncio.enlace)) throw new Error('publicidad.json: el enlace tiene que empezar con https://');
}

const COMUN = [['/app.js', 'app.js'], ['/app.css', 'app.css']];

/** Biblioteca de láminas: english-maps.prometheusialab.com */
export async function build({ root = here, out = join(here, 'dist') } = {}) {
  const { maps } = await loadCatalog(root); // si algo no coincide, no se toca dist/
  const r = await escribir({
    root, out, codigo: [['/mudanza.js', 'mudanza.js'], ...COMUN], cabeceras: '_headers', manifiesto: 'manifest.webmanifest', inicial: ['/'],
    paginas: [['index.html', P.homePage(maps)], ...maps.map((m, i) => [`fichas/${m.id}/index.html`, P.mapPage(m, maps[i - 1], maps[i + 1])]),
      ...['', 'A1-02/', 'A1-03/', 'A1-04/'].map((v) => [`practica/${v}index.html`, P.mudanzaPage()]), // direcciones que llegaron a publicarse
      ['creditos/index.html', P.creditsPage()], ['sin-conexion/index.html', P.offlinePage()], ['404.html', P.notFoundPage()]],
    // Ni los PDF ni las vistas previas entran en la caché inicial.
    copiar: maps.flatMap((m) => [m.pdf, `previews/${m.id}.webp`, `previews/${m.id}-s.webp`]),
  });
  return { maps, ...r };
}

/** English Maps Trainer: english-maps-trainer.prometheusialab.com */
export async function buildPractica({ root = here, out = join(here, 'dist-practica'), publicidad } = {}) {
  publicidad ??= JSON.parse(await src(root, 'publicidad.json'));
  comprobarPublicidad(publicidad);
  const clases = [];
  for (const f of (await readdir(join(root, 'src/clases'))).sort()) clases.push(comprobarClase((await import(pathToFileURL(join(root, 'src/clases', f)).href)).default));
  comprobarPronunciacion(clases);
  comprobarRamas(clases, JSON.parse(await src(root, 'ramas-publicadas.json')));
  const r = await escribir({
    root, out, cabeceras: '_headers-practica', manifiesto: 'practica.webmanifest', inicial: ['/', '/publicidad.json'],
    aparte: Object.fromEntries(clases.map((c) => [c.id, [`/clase-${c.id}.js`, `/${c.id}/`]])),
    codigo: [['/motor.js', 'motor.js'], ['/sin-red.js', 'sin-red.js'], ['/publicidad.js', 'publicidad.js'], ...clases.map((c) => [`/clase-${c.id}.js`, `clases/${c.id}.js`]), ['/clase.js', 'clase.js'], ['/temas.js', 'temas.js'], ['/mudanza.js', 'mudanza.js'], ...COMUN],
    paginas: [['publicidad.json', JSON.stringify(publicidad)], ['index.html', P.temasPage(clases)], ...clases.map((c, i) => [`${c.id}/index.html`, unirGuion(P.clasePage(c, clases[i + 1]))]),
      ['creditos/index.html', P.practicaCreditsPage()], ['sin-conexion/index.html', P.practicaOfflinePage()], ['404.html', P.practicaNotFoundPage()]],
  });
  return { clases, ...r };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const p = await buildPractica(), m = await build(); // la práctica primero: si una clase tiene un error, no se toca nada más
  const kb = (r) => `${r.files} archivos, caché inicial de ${Math.round(r.shellBytes / 1024)} KB`;
  console.log(`dist/ listo: ${m.maps.length} fichas, ${kb(m)}\ndist-practica/ listo: ${p.clases.length} clases, ${kb(p)}`);
}
