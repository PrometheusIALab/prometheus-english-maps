// Qué se descarga y qué queda guardado en el dispositivo, en Chrome real sin pantalla.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { cp, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildPractica } from '../build.mjs';
import { serve } from '../serve.mjs';
import { launch } from '../tools/chrome.mjs';

const CLASES = (await readdir(new URL('../src/clases/', import.meta.url))).sort().map((f) => ({ id: f.replace('.js', '') }));
const A1 = CLASES.filter(({ id }) => id.startsWith('A1-')); // el botón «Guardar este nivel» de la prueba es el de A1
const J = JSON.stringify, shots = process.env.CAPTURAS;
let out, chrome;
before(async () => { out = await mkdtemp(join(tmpdir(), 'pem-gua-')); await buildPractica({ out }); chrome = await launch(); if (shots) await mkdir(shots, { recursive: true }); });
after(async () => { await chrome?.close(); await rm(out, { recursive: true, force: true }); });

const VERSIONES = `caches.keys().then((k) => k.filter((n) => n.startsWith('pem-app-')))`; // sin contar la caché de láminas
const ficheros = (p) => p.evaluate(`caches.keys().then(async (ks) => (await Promise.all(ks.map(async (k) => (await (await caches.open(k)).keys()).map((r) => new URL(r.url).pathname)))).flat())`);

test('se guarda solo la clase que se abre; el botón guarda el nivel; sin internet abre lo guardado y avisa del resto', async () => {
  let s = await serve({ dir: out }); // otro puerto es otro origen: arranca sin nada guardado
  const p = await chrome.page(), port = Number(new URL(s.url).port);
  try {
    await p.size(390, 844);
    await p.goto(s.url + '/');
    await p.until(`navigator.serviceWorker.controller && !document.querySelector('.guardar-nivel').hidden`);
    assert.deepEqual((await ficheros(p)).filter((u) => /A1-/.test(u)), [], 'la portada no baja clases');
    await p.goto(s.url + '/A1-03/');
    await p.until(`document.querySelector('[data-lista]') && caches.match('/A1-03/').then(Boolean)`);
    assert.deepEqual((await ficheros(p)).filter((u) => /A1-/.test(u)).sort().map((u) => u.replace(/\.[0-9a-f]{8}/, '')), ['/A1-03/', '/clase-A1-03.js']);
    await p.goto(s.url + '/#A1');
    await p.until(`document.querySelectorAll('.guardada:not([hidden])').length === 1`);
    assert.match(await p.evaluate(`document.querySelector('.guardar-nivel .nota').textContent`), /Ya hay 1 guardada/);
    await s.close(); // sin internet
    await p.goto(s.url + '/A1-03/');
    await p.until(`document.querySelector('[data-lista]')`);
    await p.goto(s.url + '/A1-04/');
    assert.match(await p.evaluate(`document.querySelector('main').textContent`), /No hay conexión.*Esta clase no está guardada/s);
    await p.goto(s.url + '/#A1');
    await p.until(`!document.querySelector('.guardar-nivel').hidden`);
    await p.evaluate(`document.querySelector('.guardar-nivel button').click()`);
    await p.until(`/No se pudo guardar todo/.test(document.querySelector('.guardar-nivel .nota').textContent) && !document.querySelector('.guardar-nivel button').disabled`);
    s = await serve({ dir: out, port });
    await p.evaluate(`document.querySelector('.guardar-nivel button').click()`);
    await p.until(`/Nivel guardado/.test(document.querySelector('.guardar-nivel .nota').textContent)`);
    assert.equal(await p.evaluate(`document.querySelectorAll('.guardada:not([hidden])').length`), A1.length);
    if (shots) await writeFile(join(shots, 'nivel-guardado-390.png'), await p.shot());
    await s.close();
    for (const { id } of A1) { await p.goto(`${s.url}/${id}/`); await p.until(`document.querySelector('[data-lista]')`); }
    for (const f of ['/app.js', '/app.css', '/app.00000000.js']) assert.equal(await p.evaluate(`fetch(${J(f)}).then((r) => r.ok)`), true, f);
  } finally { await s.close().catch(() => {}); }
});

test('al publicar una versión nueva se baja solo lo que cambió y no se pierde ninguna clase guardada', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'pem-ver-'));
  await cp(out, dir, { recursive: true });
  const sw = await readFile(join(dir, 'sw.js'), 'utf8');
  const huella = (t) => createHash('sha256').update(t).digest('hex').slice(0, 12);
  // Así guardaba la v0.15.0: todas las clases en una sola caché.
  const viejas = [...Object.keys(JSON.parse(sw.match(/const BASE = (.*);/)[1])), ...CLASES.flatMap(({ id }) => Object.keys(JSON.parse(sw.match(/const APARTE = (.*);/)[1])[id]))];
  await writeFile(join(dir, 'sw.js'), `self.addEventListener('install', (e) => e.waitUntil(caches.open('pem-app-vieja').then((c) => c.addAll(${J(viejas)})).then(() => self.skipWaiting()))); self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));`);
  const s = await serve({ dir }), p = await chrome.page();
  const actualizar = async (texto, vieja) => {
    const antes = vieja ? [vieja] : await p.evaluate(VERSIONES);
    await writeFile(join(dir, 'sw.js'), texto);
    s.pedidos.length = 0;
    await p.evaluate(`navigator.serviceWorker.getRegistration().then((r) => r.update())`);
    await p.until(`${VERSIONES}.then((k) => k.length === 1 && k[0] !== ${J(antes[0])})`);
    return [...new Set(s.pedidos)].filter((u) => u !== '/sw.js').sort();
  };
  try {
    await p.goto(s.url + '/creditos/');
    await p.until(`navigator.serviceWorker.controller && ${VERSIONES}.then((k) => k.length === 1)`);
    const migrado = await actualizar(sw);
    assert.ok(!migrado.some((u) => /\.[0-9a-f]{8}\./.test(u)), migrado.join());
    for (const { id } of CLASES) assert.ok(await p.evaluate(`caches.match('/${id}/').then(Boolean)`), id);
    // Una versión en la que cambia una sola clase.
    const html = await readFile(join(dir, 'A1-05/index.html'), 'utf8'), h = sw.match(/"\/A1-05\/":"([0-9a-f]+)"/)[1];
    const cambiada = html.replace('</main>', '<!-- nueva --></main>');
    const nueva = sw.replace(h, huella(cambiada)).replace(/'pem-app-' \+ "\w+"/, `'pem-app-' + "otra"`);
    // Publicación a medio llegar: el service worker ya es el nuevo y la página todavía es la vieja. No se instala ni toca lo guardado.
    const antes = (await p.evaluate(VERSIONES))[0];
    await writeFile(join(dir, 'sw.js'), nueva);
    await p.evaluate(`navigator.serviceWorker.getRegistration().then((r) => r.update()).then((r) => new Promise((ok) => { const w = r.installing; if (!w || w.state === 'redundant') ok(); else w.onstatechange = () => w.state === 'redundant' && ok(); }))`);
    assert.ok(await p.evaluate(`caches.has(${J(antes)})`));
    assert.doesNotMatch(await p.evaluate(`caches.match('/A1-05/').then((r) => r.text())`), /<!-- nueva -->/);
    assert.equal(await p.evaluate(`caches.open('pem-app-otra').then((c) => c.match('/A1-05/')).then(Boolean)`), false);
    // En la visita siguiente ya llegó todo.
    await writeFile(join(dir, 'A1-05/index.html'), cambiada);
    assert.deepEqual(await actualizar(nueva, antes), ['/A1-05/']);
    assert.match(await p.evaluate(`caches.match('/A1-05/').then((r) => r.text())`), /<!-- nueva -->/);
    assert.equal((await ficheros(p)).filter((u) => /^\/[ABC][12]-/.test(u)).length, CLASES.length);
    // Y si no hay clases guardadas, no aparece ninguna.
    await p.evaluate(`caches.open('pem-app-otra').then((c) => Promise.all(${J(CLASES.map((x) => `/${x.id}/`))}.map((u) => c.delete(u))))`);
    assert.deepEqual(await actualizar(sw), []);
    assert.equal((await ficheros(p)).filter((u) => /^\/[ABC][12]-/.test(u)).length, 0);
    assert.deepEqual(p.errors, []);
  } finally { await s.close(); await rm(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); }
});
