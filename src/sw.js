// Dos cachés separadas: la aplicación (se renueva en cada versión) y las láminas que el alumno eligió guardar (nunca se tocan aquí).
const APP = 'pem-app-' + '__VERSION__';
const SHEETS = 'pem-laminas-v1';
// Cada archivo con la huella de su contenido. BASE se guarda siempre; de APARTE (una clase por entrada), solo lo que la persona abre o pide guardar.
const BASE = __BASE__;
const APARTE = __APARTE__;
const HUELLAS = Object.assign({}, BASE, ...Object.values(APARTE));
const INDICE = '/_indice'; // las huellas de esa versión, guardadas junto a sus archivos

/** Deja los archivos en la caché de esta versión: copia de una versión anterior lo que no cambió y descarga solo el resto. */
async function traer(urls, previas = []) {
  const destino = await caches.open(APP);
  await Promise.all(urls.map(async (u) => {
    if (await destino.match(u)) return;
    for (const { cache, huellas } of previas) {
      // Un nombre con versión no cambia de contenido; para los demás hay que comparar la huella.
      const igual = huellas[u] === HUELLAS[u] || /\.[0-9a-f]{8}\.(js|css)$/.test(u);
      const copia = igual && await cache.match(u);
      if (copia) return destino.put(u, copia);
    }
    // Sin la caché HTTP: así este pedido y el de la página, que puede ser del mismo archivo, no se esperan entre sí.
    const r = await fetch(u, { cache: 'no-store' });
    if (!r.ok) throw new Error(`${r.status} ${u}`);
    await destino.put(u, r);
  }));
}
const anteriores = async () => Promise.all((await caches.keys()).filter((k) => k.startsWith('pem-app-') && k !== APP).map(async (nombre) => {
  const cache = await caches.open(nombre);
  return { nombre, cache, huellas: await (await cache.match(INDICE))?.json() ?? {} };
}));
/** La página va última: es lo que marca la clase como guardada. */
async function guardarAparte(ids, previas) {
  await Promise.all(ids.map(async (id) => {
    const urls = Object.keys(APARTE[id]), pagina = urls.filter((u) => u.endsWith('/'));
    await traer(urls.filter((u) => !u.endsWith('/')), previas);
    await traer(pagina, previas);
  }));
}
const guardadasEn = async (previas) => {
  const ids = [];
  for (const id of Object.keys(APARTE)) for (const { cache } of previas) if (await cache.match(`/${id}/`)) { ids.push(id); break; }
  return ids;
};

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const previas = await anteriores();
    await traer(Object.keys(BASE), previas);
    await guardarAparte(await guardadasEn(previas), previas);
    await (await caches.open(APP)).put(INDICE, new Response(JSON.stringify(HUELLAS)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const previas = await anteriores();
    // Por si se guardó una clase mientras esta versión se instalaba.
    await guardarAparte(await guardadasEn(previas), previas).catch(() => {});
    await Promise.all(previas.map(({ nombre }) => caches.delete(nombre)));
    await self.clients.claim();
  })());
});

let cola = Promise.resolve(); // de a un pedido por vez: el segundo encuentra lo que ya bajó el primero
self.addEventListener('message', (e) => {
  const ids = Array.isArray(e.data?.guardar) && e.data.guardar.filter((id) => Object.hasOwn(APARTE, id));
  if (!ids) return;
  cola = cola.then(() => guardarAparte(ids)).then(() => e.ports[0]?.postMessage({ listo: ids }), (error) => e.ports[0]?.postMessage({ error: error.name }));
  e.waitUntil(cola);
});

const find = async (request) => {
  for (const name of [APP, SHEETS]) {
    const hit = await (await caches.open(name)).match(request, { ignoreSearch: true, ignoreVary: true });
    if (hit) return hit;
  }
};

// Una lámina guardada con una versión anterior pide archivos que ya no existen: sin red, se le da el equivalente actual.
const actual = async (pathname) => {
  const tipo = (p) => p.match(/^\/([\w-]+?)(?:\.[0-9a-f]{8})?\.(js|css)$/)?.slice(1).join('.');
  const buscado = tipo(pathname), cache = await caches.open(APP);
  if (buscado) for (const k of await cache.keys()) if (tipo(new URL(k.url).pathname) === buscado) return cache.match(k);
};

self.addEventListener('fetch', (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;
  const page = request.mode === 'navigate';
  const pdf = url.pathname.startsWith('/pdf/');
  e.respondWith((async () => {
    if (!page || pdf) {
      const hit = await find(request);
      if (hit) return hit;
    }
    try {
      const res = await fetch(request);
      return (res.status === 404 && await actual(url.pathname)) || res;
    } catch (error) {
      const hit = page && !pdf ? await find(request) : await actual(url.pathname);
      if (hit) return hit;
      if (page) {
        const notice = await find('/sin-conexion/');
        if (notice) return new Response(notice.body, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      }
      throw error;
    }
  })());
});
