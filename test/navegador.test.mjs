// Pruebas en Chrome real sin pantalla. Los anchos de celular son emulación, no un teléfono físico.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build, buildPractica } from '../build.mjs';
import { serve } from '../serve.mjs';
import { launch } from '../tools/chrome.mjs';

let out, site, server, outP, app, clases, chrome, page;
const shots = process.env.CAPTURAS;
before(async () => {
  out = await mkdtemp(join(tmpdir(), 'pem-nav-'));
  site = await build({ out });
  server = await serve({ dir: out });
  outP = await mkdtemp(join(tmpdir(), 'pem-navp-'));
  ({ clases } = await buildPractica({ out: outP }));
  app = await serve({ dir: outP });
  chrome = await launch();
  page = await chrome.page();
  if (shots) await mkdir(shots, { recursive: true });
});
after(async () => { await chrome?.close(); await server?.close().catch(() => {}); await app?.close(); for (const d of [out, outP]) await rm(d, { recursive: true, force: true }); });

const visible = `document.querySelectorAll('.lamina:not([hidden])').length`;
const type = (v) => page.evaluate(`(() => { const q = document.querySelector('#q'); q.value = ${JSON.stringify(v)}; q.dispatchEvent(new Event('input', { bubbles: true })); return ${visible}; })()`);
const click = (s) => page.evaluate(`document.querySelector(${JSON.stringify(s)}).click()`);
const noticeText = `document.querySelector('#aviso').textContent`;

test('búsqueda sin acentos, filtro por nivel, sin resultados y volver a todo', async () => {
  await page.size(1280, 900);
  await page.goto(server.url + '/');
  await page.until(`!document.querySelector('.buscador').hidden && ${visible} === 66`);
  assert.equal(await type('INVERSION'), 1);
  await type("can't"); // con apóstrofo o sin él; «cantidades» también coincide porque se busca mientras se escribe
  assert.deepEqual(await page.evaluate(`[...document.querySelectorAll('.lamina:not([hidden])')].map((l) => l.dataset.id)`), ['A1-12', 'A2-08', 'B2-07']);
  assert.equal(await type('pasado regular'), 1);
  assert.equal(await type('a1-02'), 1);
  assert.equal(await type('zzzz'), 0);
  assert.match(await page.evaluate(`document.querySelector('#cuenta').textContent`), /No hay fichas/);
  await click('#limpiar');
  assert.equal(await page.evaluate(visible), 66);
  for (const [l, n] of Object.entries({ A1: 18, A2: 14, B1: 12, B2: 10, C1: 7, C2: 5 })) {
    await click(`.indice a.${l}`);
    assert.equal(await page.evaluate(visible), n, l);
    assert.equal(await page.evaluate('location.hash'), '#' + l);
  }
  await click('.indice a.C2');
  assert.equal(await page.evaluate(visible), 66);
});

test('la ficha vuelve a su nivel y avanza entre niveles', async () => {
  await page.goto(server.url + '/fichas/A1-18/');
  assert.equal(await page.evaluate(`document.querySelector('[rel=next]').pathname`), '/fichas/A2-01/');
  await click('.volver');
  await page.until(`location.hash === '#A1' && ${visible} === 18`);
});

test('se recorre con teclado y el foco se ve', async () => {
  await page.goto(server.url + '/');
  await page.until(`!document.querySelector('.buscador').hidden`);
  const seen = [];
  for (let i = 0; i < 13; i++) {
    await page.key('Tab');
    seen.push(await page.evaluate(`(() => { const a = document.activeElement, s = getComputedStyle(a); return [a.className || a.id || a.pathname, s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2, a.getAttribute('href')]; })()`));
  }
  assert.ok(seen.every((s) => s[1]), JSON.stringify(seen));
  assert.equal(seen[0][0], 'skip');
  assert.ok(seen.some((s) => s[0] === 'q') && seen.some((s) => s[0] === 'estado'));
  assert.equal(seen.at(-1)[2], '/fichas/A1-01/');
  await page.key('Enter');
  await page.until(`location.pathname === '/fichas/A1-01/' && document.querySelector('h1')`);
});

test('sin desborde, con botones cómodos y texto legible en 320, 360, 390, 768 y 1280 px', async () => {
  for (const [w, h] of [[320, 640], [360, 780], [390, 844], [768, 1024], [1280, 900]]) {
    await page.size(w, h);
    for (const [name, u] of [['inicio', '/'], ['ficha', '/fichas/B1-04/'], ['ficha-larga', '/fichas/C1-05/'], ['creditos', '/creditos/'], ['temas', app.url + '/'], ...clases.map((c) => [`practica-${c.id}`, `${app.url}/${c.id}/`]), ['practica-creditos', app.url + '/creditos/'], ['practica-sin-conexion', app.url + '/sin-conexion/']]) {
      await page.goto(new URL(u, server.url).href);
      await page.evaluate(`document.querySelectorAll('.rama details, .nivel-clases').forEach((d) => { d.open = true; })`); // cerradas esconden un desborde
      await page.until(`document.fonts.status === 'loaded'`);
      const r = await page.evaluate(`(() => {
        const vis = (e) => e.getClientRects().length;
        return { over: document.documentElement.scrollWidth - ${w},
          out: [...document.querySelectorAll('main *')].filter((e) => vis(e) && !e.closest('.oculto') && e.getBoundingClientRect().right > ${w} + 1).map((e) => e.className || e.tagName).slice(0, 5),
          small: [...document.querySelectorAll('button, input, select, summary, .boton, nav a, .volver')].filter((e) => vis(e) && !e.matches('.oculto, [type=radio]') && e.getBoundingClientRect().height < 44).map((e) => e.textContent.trim()) };
      })()`);
      assert.ok(r.over <= 0, `${u} a ${w}px desborda ${r.over}px`);
      assert.deepEqual([r.out, r.small], [[], []], `${u} a ${w}px`);
      if (shots) await writeFile(join(shots, `${name}-${w}.png`), await page.shot());
    }
  }
});

test('contraste de texto WCAG AA en la biblioteca y la ficha', async () => {
  await page.size(390, 844);
  for (const u of ['/', '/fichas/B2-04/', '/creditos/', app.url + '/', ...clases.map((c) => `${app.url}/${c.id}/`)]) {
    await page.goto(new URL(u, server.url).href);
    await page.evaluate(`document.querySelectorAll('.nivel-clases').forEach((d) => { d.open = true; })`);
    const bad = await page.evaluate(`(() => {
      const rgb = (c) => (c.match(/[\\d.]+/g) || []).map(Number);
      const lum = (c) => { const [r, g, b] = c.map((v) => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
      const bg = (e) => { for (; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c.length === 3 || c[3] === 1) return c.slice(0, 3); } return [3, 14, 33]; };
      return [...document.querySelectorAll('body *')].filter((e) => e.getClientRects().length && !e.closest('svg,.skip') && [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim())).map((e) => {
        const s = getComputedStyle(e), a = lum(rgb(s.color).slice(0, 3)), b = lum(bg(e)), k = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
        const big = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && s.fontWeight >= 700);
        return k < (big ? 3 : 4.5) ? e.textContent.slice(0, 30) + ' ' + k.toFixed(2) : null;
      }).filter(Boolean);
    })()`);
    assert.deepEqual(bad, [], u);
  }
});

test('la primera visita no guarda ni descarga PDF', async () => {
  await page.goto(server.url + '/');
  await page.until(`navigator.serviceWorker.controller`);
  const r = await page.evaluate(`(async () => { const keys = []; for (const n of await caches.keys()) for (const q of await (await caches.open(n)).keys()) keys.push(new URL(q.url).pathname); return keys; })()`);
  assert.ok(r.length >= 6 && !r.some((u) => /pdf|previews/.test(u)), r.join());
});

test('guardar falla con aviso claro si no hay espacio o el archivo llega alterado, sin dejar restos', async () => {
  await page.goto(server.url + '/fichas/A1-03/');
  await page.until(`!document.querySelector('#guardar').hidden`);
  await page.evaluate(`window.put0 = Cache.prototype.put; Cache.prototype.put = async () => { throw new DOMException('x', 'QuotaExceededError'); }`);
  await click('#guardar');
  assert.match(await page.until(noticeText), /No queda espacio/);
  await page.evaluate(`Cache.prototype.put = window.put0; window.fetch0 = window.fetch; window.fetch = async (u, o) => String(u).endsWith('.pdf') ? new Response('incompleto') : fetch0(u, o)`);
  await page.until(`!document.querySelector('#guardar').disabled`);
  await click('#guardar');
  await page.until(`/incompleto/.test(${noticeText})`);
  // Una página de error con 200 en lugar de la vista previa no se guarda (agenda #55).
  await page.evaluate(`window.fetch = async (u, o) => String(u).endsWith('.webp') ? new Response('<p>error</p>', { headers: { 'Content-Type': 'text/html' } }) : fetch0(u, o)`);
  await page.until(`!document.querySelector('#guardar').disabled`);
  await click('#guardar');
  await page.until(`/otra cosa/.test(${noticeText})`);
  await page.evaluate(`window.fetch = window.fetch0`);
  assert.equal(await page.evaluate(`caches.open('pem-laminas-v1').then((c) => c.keys()).then((k) => k.length)`), 0);
});

test('si el navegador no instala el service worker, no se ofrece guardar y el resto funciona', async () => {
  const { identifier } = await page.send('Page.addScriptToEvaluateOnNewDocument', { source: `
    navigator.serviceWorker.register = () => Promise.reject(new Error('bloqueado'));
    Object.defineProperty(navigator.serviceWorker, 'ready', { value: new Promise(() => {}) });` });
  await page.goto(server.url + '/fichas/A1-03/');
  await page.until(`!document.querySelector('#hecha').hidden`);
  await new Promise((r) => setTimeout(r, 400));
  assert.equal(await page.evaluate(`document.querySelector('#guardar').hidden`), true);
  assert.equal(await page.evaluate(`document.querySelector('#descargar').getClientRects().length`), 1);
  await page.send('Page.removeScriptToEvaluateOnNewDocument', { identifier });
});

test('el progreso no pisa lo que marcó otra pestaña y no se borra si está dañado', async () => {
  await page.goto(server.url + '/fichas/A1-02/');
  await page.until(`!document.querySelector('#hecha').hidden`);
  await page.evaluate(`localStorage.setItem('pem:progreso:v1', '{"C2-01":"2026-12-01"}')`);
  await click('#hecha');
  assert.deepEqual(Object.keys(JSON.parse(await page.evaluate(`localStorage.getItem('pem:progreso:v1')`))), ['C2-01', 'A1-02']);
  await page.evaluate(`localStorage.setItem('pem:progreso:v1', '{roto')`);
  await click('#hecha');
  assert.match(await page.until(noticeText), /dañado/);
  assert.equal(await page.evaluate(`localStorage.getItem('pem:progreso:v1')`), '{roto');
  await page.evaluate(`localStorage.setItem('pem:progreso:v1', '{"A1-02":"2026-12-27"}')`);
});

test('ningún error de consola ni de CSP con conexión', () => assert.deepEqual(page.errors, []));

test('sin conexión: la guardada abre y se descarga, la otra avisa, y quitarla conserva el progreso', async () => {
  const m = site.maps.find((x) => x.id === 'A1-02');
  await page.goto(server.url + '/fichas/A1-02/');
  await page.evaluate(`localStorage.setItem('pem:progreso:v1', '{"A1-02":"2026-12-27"}')`);
  await page.until(`!document.querySelector('#guardar').hidden`);
  await click('#guardar');
  await page.until(`/Guardada/.test(document.querySelector('#estado-guardado').textContent)`);
  const url = server.url;
  await server.close(); // corte real: ya no hay servidor
  await page.send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });

  await page.goto(url + '/');
  await page.until(`!document.querySelector('.buscador').hidden`);
  await page.evaluate(`(() => { const s = document.querySelector('#estado'); s.value = 'guardada'; s.dispatchEvent(new Event('change')); })()`);
  assert.equal(await page.evaluate(visible), 1);
  assert.equal(await page.evaluate(`document.querySelector('[data-id="A1-02"] .m-guardada').hidden`), false);

  await page.goto(url + '/fichas/A1-02/');
  assert.equal(await page.evaluate(`document.querySelector('h1').textContent`), m.title);
  assert.ok(await page.until(`document.querySelector('.vista img').naturalWidth > 1000`));
  assert.equal(await page.evaluate(`fetch('${m.pdf}').then((r) => r.arrayBuffer()).then((b) => b.byteLength)`), m.bytes);
  await page.until(`/Quitar/.test(document.querySelector('#guardar').textContent)`);
  const dir = await mkdtemp(join(tmpdir(), 'pem-desc-'));
  await page.send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: dir });
  await click('#descargar');
  let size = 0;
  for (let i = 0; i < 60 && size !== m.bytes; i++) { await new Promise((r) => setTimeout(r, 100)); size = (await readFile(join(dir, 'A1-02-to-be.pdf')).catch(() => '')).length; }
  await rm(dir, { recursive: true, force: true });
  assert.equal(size, m.bytes, 'descarga sin conexión');

  await page.goto(url + '/fichas/B1-01/');
  assert.match(await page.evaluate(`document.querySelector('h1').textContent`), /No hay conexión/);
  await page.goto(url + '/pdf/B1/B1-01-present-perfect.pdf');
  assert.match(await page.evaluate(`document.body.textContent`), /no está guardada/);

  await page.goto(url + '/fichas/A1-02/');
  await page.until(`/Quitar/.test(document.querySelector('#guardar').textContent)`);
  await click('#guardar');
  await page.until(`/Quitamos/.test(${noticeText})`);
  assert.equal(await page.evaluate(`caches.open('pem-laminas-v1').then((c) => c.keys()).then((k) => k.length)`), 0);
  assert.match(await page.evaluate(`localStorage.getItem('pem:progreso:v1')`), /A1-02/);
  await click('#descargar');
  await page.until(`/no está guardada/.test(${noticeText})`);
});
