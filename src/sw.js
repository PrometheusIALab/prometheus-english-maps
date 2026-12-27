// Dos cachés separadas: la aplicación (se renueva en cada versión) y las láminas que el alumno eligió guardar (nunca se tocan aquí).
const APP = 'pem-app-' + '__VERSION__';
const SHEETS = 'pem-laminas-v1';
const SHELL = __SHELL__;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(APP)
    .then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('pem-app-') && k !== APP).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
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
