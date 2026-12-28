// Comprueba los dos sitios publicados. Uso: node tools/verificar-publicado.mjs [mapas] [práctica]
import assert from 'node:assert/strict';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build, buildPractica } from '../build.mjs';
import { blobSha } from './lib.mjs';
import { launch, sleep } from './chrome.mjs';
import { archivos, esperarVersion } from './esperar-version.mjs';

const base = (process.argv[2] || 'https://english-maps.prometheusialab.com').replace(/\/$/, '');
const app = (process.argv[3] || 'https://english-maps-trainer.prometheusialab.com').replace(/\/$/, '');
const { assets } = JSON.parse(await readFile(new URL('../catalogo-procedencia.json', import.meta.url), 'utf8'));
const clases = await Promise.all((await readdir(new URL('../src/clases/', import.meta.url))).sort().map(async (f) => (await import(`../src/clases/${f}`)).default));
const ok = (m) => console.log('✔', m);

const dir = await mkdtemp(join(tmpdir(), 'pem-verificar-'));
try {
  await Promise.all([build({ out: join(dir, 'mapas') }), buildPractica({ out: join(dir, 'app') })]);
  await esperarVersion([[base, await archivos(join(dir, 'mapas'))], [app, await archivos(join(dir, 'app'))]]);
} finally { await rm(dir, { recursive: true, force: true }); }
ok('los dos sitios entregan completa la versión de esta carpeta');

const queue = [...assets];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let a; (a = queue.shift());) {
    const r = await fetch(`${base}/${a.source_pdf.path}`);
    assert.equal(r.status, 200, a.id);
    assert.equal(r.headers.get('content-type'), 'application/pdf', a.id);
    assert.equal(r.headers.get('content-security-policy'), null, a.id);
    assert.equal(blobSha(Buffer.from(await r.arrayBuffer())), a.source_pdf.sha, a.id);
    const p = await fetch(`${base}/fichas/${a.id}/`);
    assert.equal(p.status, 200, a.id);
    const html = await p.text();
    assert.match(html, /Mapas: oskarko, CC BY 4\.0[\s\S]*\/creditos\//, a.id);
    assert.doesNotMatch(html, /cloudflareinsights/, `${a.id}: script de estadísticas insertado`);
  }
}));
ok('66 fichas con créditos y 66 PDF idénticos al original');

for (const sitio of [base, app]) {
  const home = await fetch(sitio + '/');
  for (const h of ['content-security-policy', 'x-content-type-options', 'referrer-policy', 'x-frame-options', 'permissions-policy']) assert.ok(home.headers.get(h), sitio + h);
  assert.doesNotMatch(await home.text(), /cloudflareinsights/, sitio);
  assert.equal((await fetch(sitio + '/no-existe/')).status, 404);
  assert.match(await (await fetch(sitio + '/creditos/')).text(), /English-all-levels[\s\S]*Óscar R\. Garrucho/);
}
assert.match(await (await fetch(base + '/practica/A1-02/')).text(), /id="mudanza" href="https:\/\/english-maps-trainer\.prometheusialab\.com\/"/);
ok('los dos sitios: cabeceras de seguridad, 404 y créditos; la dirección vieja lleva a la nueva');

const chrome = await launch();
try {
  const page = await chrome.page();
  await page.size(390, 844);
  const count = `document.querySelectorAll('.lamina:not([hidden])').length`;
  await page.goto(base + '/#B1');
  await page.until(`${count} === 12`);
  await page.goto(base + '/fichas/A1-02/');
  await page.until(`navigator.serviceWorker.controller && !document.querySelector('#guardar').hidden`);
  await page.evaluate(`document.querySelector('#guardar').click()`);
  await page.until(`/Guardada/.test(document.querySelector('#estado-guardado').textContent)`, 20000);
  assert.deepEqual(page.errors, []);
  ok('filtro, guardado y consola sin errores');
  for (const { id, ramas: [{ punto: rama, guiada: { ok: bien, ops } }] } of clases) {
  const mal = Object.keys(ops).find((o) => o !== bien);
  await page.goto(`${app}/${id}/`);
  await page.until(`document.querySelector('[data-lista]')`);
  assert.equal(await page.evaluate(`document.querySelectorAll('.rama').length`), 6);
  const guiada = (v) => page.evaluate(`(() => { const f = document.querySelector('[data-guiada=${rama}]'); f.querySelector('input[value="${v}"]').click(); f.querySelector('[type=submit]').click(); return f.textContent; })()`);
  assert.match(await guiada(mal), /Todavía no/);
  assert.match(await guiada(bien), /Bien/);
  assert.ok(JSON.parse(await page.evaluate(`localStorage.getItem('pem:practica:v1')`)).clases[id].ramas[rama]);
  await page.until(`caches.match('/${id}/').then(Boolean)`, 20000); // se guarda sola al abrirla
  }
  assert.deepEqual(page.errors, []);
  await page.until(`navigator.serviceWorker.controller`);
  ok('English Maps Trainer: todas las clases corrigen, explican y guardan');
  const off = { offline: true, latency: 0, downloadThroughput: -1, uploadThroughput: -1 };
  await page.send('Network.emulateNetworkConditions', off);
  assert.ok(await chrome.workersOffline(), 'no hay service worker');
  await page.goto(base + '/fichas/A1-02/');
  await sleep(300);
  assert.equal(await page.evaluate(`fetch(document.querySelector('#descargar').href).then((r) => r.arrayBuffer()).then((b) => b.byteLength)`), assets.find((a) => a.id === 'A1-02').source_pdf.bytes);
  await page.goto(app + '/');
  await page.until(`document.querySelectorAll('.tema').length === ${clases.length} && [...document.querySelectorAll('.estado')].every((e) => e.textContent === '1 de 6 ramas vistas')`);
  for (const { id } of clases) {
    await page.goto(`${app}/${id}/`);
    await page.until(`document.querySelector('[data-lista]') && /1 de 6/.test(document.querySelector('#avance-texto').textContent)`);
  }
  await page.goto(base + '/fichas/B1-01/');
  assert.match(await page.evaluate(`document.querySelector('h1').textContent`), /No hay conexión/);
  ok('sin conexión: la guardada y las clases abren, y la otra avisa');
} finally { await chrome.close(); }
