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
    assert.match(html, /Mapas: oskarko, CC BY 4\.0, con adaptaciones · <a href="\/creditos\/">/, m.id);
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

test('Créditos cumple lo que exige CC BY 4.0 (autor, obra, licencia y aviso de cambios) y las fuentes llevan su licencia', async () => {
  const html = await readFile(join(out, 'creditos/index.html'), 'utf8');
  for (const s of ['Óscar R. Garrucho (oskarko)', 'https://github.com/oskarko/English-all-levels', 'creativecommons.org/licenses/by/4.0', 'adaptados', 'jdecked/twemoji', '© Twitter, Inc.']) assert.ok(html.includes(s), s);
  for (const f of ['MONTSERRAT-OFL.txt', 'JETBRAINS-MONO-OFL.txt']) assert.ok((await stat(join(out, 'assets', f))).size > 200);
});

test('la caché inicial no incluye PDF ni vistas previas y pesa menos de 400 KB', () => {
  assert.ok(!site.shell.some((u) => /pdf|previews|fichas/.test(u)), site.shell.join());
  assert.ok(site.shellBytes < 400 * 1024, String(site.shellBytes));
});

test('sin scripts en línea, estilos en línea ni recursos de terceros', async () => {
  for (const p of await pages()) {
    const html = await readFile(join(out, p), 'utf8');
    assert.doesNotMatch(html, /<script(?![^>]*src="\/(?:app|clase|temas)\.[0-9a-f]{8}\.js")|style="|\son\w+="|<iframe/, p);
    assert.doesNotMatch(html, /<(?:script|img|link)[^>]*(?:src|href)="(?:https?:)?\/\//, p);
  }
  const code = (await Promise.all([...site.nombres.values(), '/sw.js'].map((f) => readFile(join(out, f), 'utf8')))).join('\n').replaceAll('http://www.w3.org/2000/svg', '');
  assert.doesNotMatch(code, /https?:\/\//);
});

test('cada archivo de código lleva su versión en el nombre y la práctica entra completa en la caché inicial', async () => {
  for (const [, n] of site.nombres) { assert.match(n, /\.[0-9a-f]{8}\.(js|css)$/); assert.ok(site.shell.includes(n), n); }
  for (const p of await pages()) assert.doesNotMatch(await readFile(join(out, p), 'utf8'), /"\/(?:app|clase|temas|motor|clase-[\w-]+)\.(?:js|css)"/, p);
  for (const c of site.clases) assert.ok(site.shell.includes(`/practica/${c.id}/`));
});

test('los mapas y la app de práctica van separados: ninguno enlaza al otro', async () => {
  for (const p of await pages()) {
    const html = await readFile(join(out, p), 'utf8'), practica = p.replace(/\\/g, '/').startsWith('practica/');
    if (practica) assert.doesNotMatch(html, /href="\/(?:"|#|\?|fichas|pdf|manifest)/, p);
    else assert.doesNotMatch(html, /\/practica|\/(?:clase|temas)\./, p);
  }
  const m = JSON.parse(await readFile(join(out, 'practica.webmanifest'), 'utf8'));
  assert.deepEqual([m.start_url, m.scope], ['/practica/', '/practica/']);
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
  for (const u of ['/', '/fichas/A1-02/', '/practica/', '/practica/A1-02/', '/practica/A1-03/', '/practica/A1-04/', '/creditos/', '/sin-conexion/']) assert.match((await fetch(server.url + u)).headers.get('cache-control'), /no-transform/, u);
  assert.doesNotMatch((await fetch(server.url + site.maps[0].pdf)).headers.get('cache-control'), /no-transform/);
});
