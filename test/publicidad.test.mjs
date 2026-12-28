// La caja de publicidad de la app: apagada no se nota; encendida se ve en línea y también sin internet.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildPractica, comprobarPublicidad } from '../build.mjs';
import { serve } from '../serve.mjs';
import { launch } from '../tools/chrome.mjs';

const anuncio = { titulo: 'Anuncio de prueba', texto: 'Así se ve la caja cuando está encendida. <b>Esto va como texto</b>.', boton: 'Conocer más', enlace: 'https://example.com/' };
const PRENDIDA = { activa: true, anuncio }, shots = process.env.CAPTURAS;

test('un anuncio incompleto o con un enlace inseguro no se publica', () => {
  comprobarPublicidad({ activa: false });
  comprobarPublicidad(PRENDIDA);
  for (const mal of [{ activa: 'false' }, { activa: true }, { activa: true, anuncio: { ...anuncio, texto: ' ' } }, { activa: true, anuncio: { ...anuncio, enlace: 'javascript:alert(1)' } }, { activa: true, anuncio: { ...anuncio, enlace: 'http://example.com' } }]) assert.throws(() => comprobarPublicidad(mal), /publicidad\.json/);
});

test('apagada no se ve; encendida se ve en la portada y en la clase, y sigue sin internet', async (t) => {
  const dir = await mkdtemp(join(tmpdir(), 'pem-pub-'));
  let server, chrome;
  t.after(async () => { await chrome?.close(); await server?.close().catch(() => {}); await rm(dir, { recursive: true, force: true }); });
  await buildPractica({ out: dir });
  assert.equal(JSON.parse(await readFile(join(dir, 'publicidad.json'), 'utf8')).activa, false, 'se publica apagada');
  const clase = await readFile(join(dir, 'A1-02/index.html'), 'utf8');
  server = await serve({ dir }); chrome = await launch();
  const p = await chrome.page(), port = Number(new URL(server.url).port), url = server.url;
  await p.size(390, 844);
  const leida = `performance.getEntriesByName(location.origin + '/publicidad.json').length > 0`;
  const caja = `(() => { const c = document.querySelector('.publicidad'); return { visible: c.checkVisibility(), alto: c.offsetHeight, texto: c.innerText, enlace: c.querySelector('a').getAttribute('href') }; })()`;
  for (const u of ['/', '/A1-02/']) {
    await p.goto(url + u); await p.until(leida);
    const c = await p.evaluate(caja);
    assert.deepEqual([c.visible, c.alto, c.enlace], [false, 0, null], u);
  }
  await p.until(`caches.match('/A1-02/').then(Boolean)`);

  // Encenderla: las clases no cambian, así que quien tiene la app instalada baja solo el anuncio.
  await buildPractica({ out: dir, publicidad: PRENDIDA });
  assert.equal(await readFile(join(dir, 'A1-02/index.html'), 'utf8'), clase);
  const versiones = `caches.keys().then((k) => k.filter((n) => n.startsWith('pem-app-')))`, antes = await p.evaluate(versiones);
  await p.evaluate(`navigator.serviceWorker.getRegistration().then((r) => r.update()).then(() => true)`);
  await p.until(`${versiones}.then((k) => k.length === 1 && k[0] !== ${JSON.stringify(antes[0])})`);
  const revisar = async (u, cuando) => {
    await p.goto(url + u); await p.until(`document.querySelector('.publicidad')?.hidden === false`);
    const c = await p.evaluate(caja);
    assert.ok(c.visible, cuando + u);
    assert.match(c.texto, /^Publicidad\s+Anuncio de prueba\s+Así se ve .* <b>Esto va como texto<\/b>\.\s+Conocer más$/);
    assert.equal(c.enlace, anuncio.enlace);
    assert.ok(await p.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'sin desborde');
  };
  for (const [ancho, alto] of [[320, 700], [1280, 840], [390, 844]]) { await p.size(ancho, alto); for (const u of ['/', '/A1-02/']) await revisar(u, `${ancho} `); }
  if (shots) {
    await mkdir(shots, { recursive: true });
    for (const [n, u] of [['portada', '/'], ['clase', '/A1-02/']]) {
      await revisar(u, 'foto ');
      await p.evaluate(`document.documentElement.style.scrollBehavior = 'auto'; document.querySelector('.publicidad').scrollIntoView({ block: 'center' })`);
      await writeFile(join(shots, `publicidad-${n}.png`), await p.shot());
    }
  }
  assert.deepEqual(p.errors, []);
  await server.close(); // sin internet
  for (const u of ['/', '/A1-02/']) await revisar(u, 'sin internet ');
  server = await serve({ dir, port });
});
