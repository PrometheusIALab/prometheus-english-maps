import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, stat, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from '../build.mjs';
import { serve } from '../serve.mjs';
import { rich, esc } from '../src/paginas.mjs';
import { blobSha } from '../tools/lib.mjs';

let out, site, server;
before(async () => { out = await mkdtemp(join(tmpdir(), 'pem-sitio-')); site = await build({ out }); server = await serve({ dir: out }); });
after(async () => { await server.close(); await rm(out, { recursive: true, force: true }); });

const pages = async () => (await readdir(out, { recursive: true })).filter((f) => f.endsWith('.html'));

test('cada enlace y recurso interno existe', async () => {
  for (const p of await pages()) {
    const html = await readFile(join(out, p), 'utf8');
    for (const [, u] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
      const file = join(out, u.endsWith('/') ? u + 'index.html' : u);
      assert.ok(await stat(file).catch(() => null), `${p} apunta a ${u}, que no existe`);
    }
  }
});

test('la biblioteca lista las 66 fichas y cada ficha trae descripción, descarga, visor y créditos', async () => {
  const home = await readFile(join(out, 'index.html'), 'utf8');
  for (const m of site.maps) {
    assert.ok(home.includes(`href="/fichas/${m.id}/"`), m.id);
    const html = await readFile(join(out, `fichas/${m.id}/index.html`), 'utf8');
    assert.ok(html.includes(`<h1>${esc(m.title)}</h1>`));
    assert.ok(html.includes(rich(m.es)) && html.includes(rich(m.en)), `${m.id}: descripción ES/EN`);
    assert.ok(html.includes(`href="${m.pdf}" download`) && html.includes(`href="${m.pdf}" target="_blank"`));
    for (const s of ['Óscar R. Garrucho (oskarko)', 'https://github.com/oskarko/English-all-levels', 'creativecommons.org/licenses/by/4.0',
      'Twemoji', 'sin cambios', 'primera página convertida en imagen', 'ni lo avala', 'Interfaz y desarrollo:']) assert.ok(html.includes(s), `${m.id}: falta «${s}»`);
  }
});

test('los 66 PDF servidos llegan idénticos, con su tipo MIME y sin CSP que rompa el visor', async () => {
  for (const m of site.maps) {
    const r = await fetch(server.url + m.pdf);
    assert.equal(r.status, 200);
    assert.equal(r.headers.get('content-type'), 'application/pdf');
    assert.equal(r.headers.get('content-security-policy'), null);
    assert.equal(blobSha(Buffer.from(await r.arrayBuffer())), m.sha, m.id);
  }
});

test('las licencias completas se publican y los avisos de las fuentes también', async () => {
  const credits = await readFile(join(out, 'creditos/index.html'), 'utf8');
  for (const f of await readdir(join(out, 'licencias'))) {
    assert.ok(credits.includes(`/licencias/${f}`), f);
    assert.ok((await stat(join(out, 'licencias', f))).size > 200);
  }
  assert.match(await readFile(join(out, 'licencias/cc-by-4.0.txt'), 'utf8'), /Attribution 4\.0 International/);
});

test('la caché inicial no incluye PDF ni vistas previas y pesa menos de 400 KB', () => {
  assert.ok(!site.shell.some((u) => /pdf|previews|fichas/.test(u)), site.shell.join());
  assert.ok(site.shellBytes < 400 * 1024, String(site.shellBytes));
});

test('sin scripts en línea, estilos en línea ni recursos de terceros', async () => {
  for (const p of await pages()) {
    const html = await readFile(join(out, p), 'utf8');
    assert.doesNotMatch(html, /<script(?![^>]*src="\/app\.js")|style="|\son\w+="|<iframe/, p);
    assert.doesNotMatch(html, /<(?:script|img|link)[^>]*(?:src|href)="(?:https?:)?\/\//, p);
  }
  const code = await readFile(join(out, 'app.js'), 'utf8') + await readFile(join(out, 'app.css'), 'utf8') + await readFile(join(out, 'sw.js'), 'utf8');
  assert.doesNotMatch(code, /https?:\/\//);
});

test('una dirección inexistente responde 404 y no se sale de dist', async () => {
  for (const u of ['/fichas/Z9-99/', '/_headers', '/..%2f..%2fpackage.json']) assert.equal((await fetch(server.url + u)).status, 404, u);
});

test('una etiqueta no prevista en el contenido corta el build', () => {
  assert.equal(rich('<b>a</b> & <i>b</i>'), '<strong>a</strong> &amp; <em>b</em>');
  assert.throws(() => rich('<script>x</script>'));
  assert.throws(() => rich('<img src=x onerror=y>'));
});

test('las páginas llevan no-transform para que Cloudflare no inserte su script de estadísticas', async () => {
  for (const u of ['/', '/fichas/A1-02/', '/creditos/', '/sin-conexion/']) assert.match((await fetch(server.url + u)).headers.get('cache-control'), /no-transform/, u);
  assert.doesNotMatch((await fetch(server.url + site.maps[0].pdf)).headers.get('cache-control'), /no-transform/);
});
