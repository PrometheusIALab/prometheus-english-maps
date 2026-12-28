import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, stat, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { build, buildPractica } from '../build.mjs';
import { serve } from '../serve.mjs';
import { rich, esc } from '../src/paginas.mjs';
import { blobSha } from '../tools/lib.mjs';

let out, site, server, outP, app, serverP;
before(async () => { out = await mkdtemp(join(tmpdir(), 'pem-sitio-')); site = await build({ out }); server = await serve({ dir: out });
  outP = await mkdtemp(join(tmpdir(), 'pem-sitiop-')); app = await buildPractica({ out: outP }); serverP = await serve({ dir: outP }); });
after(async () => { await server.close(); await serverP.close(); for (const d of [out, outP]) await rm(d, { recursive: true, force: true }); });

const pages = async (dir = out) => (await readdir(dir, { recursive: true })).filter((f) => f.endsWith('.html')).map((f) => join(dir, f));
const todas = async () => [...await pages(), ...await pages(outP)];

test('cada enlace y recurso interno existe', async () => {
  for (const p of await todas()) {
    const html = await readFile(p, 'utf8'), out0 = p.startsWith(outP) ? outP : out;
    for (const [, u] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
      const file = join(out0, u.endsWith('/') ? u + 'index.html' : u);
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
  assert.match(await readFile(join(outP, 'creditos/index.html'), 'utf8'), /adaptación[\s\S]*oskarko\/English-all-levels[\s\S]*Óscar R\. Garrucho[\s\S]*licenses\/by\/4\.0/);
  for (const p of await pages(outP)) assert.match(await readFile(p, 'utf8'), /Mapas: oskarko, CC BY 4\.0, con adaptaciones · <a href="\/creditos\/">/, p);
  for (const f of ['MONTSERRAT-OFL.txt', 'JETBRAINS-MONO-OFL.txt']) assert.ok((await stat(join(out, 'assets', f))).size > 200);
});

test('la caché inicial no incluye PDF ni vistas previas y pesa menos de 400 KB', async () => {
  assert.ok(!site.shell.some((u) => /pdf|previews|fichas/.test(u)), site.shell.join());
  assert.ok(site.shellBytes < 400 * 1024, String(site.shellBytes));
  // En la app no entran las clases: este número no crece al sumar más. Se mide lo que viaja, ya comprimido.
  const viaja = (await Promise.all(app.shell.map(async (u) => gzipSync(await readFile(join(outP, u.endsWith('/') ? u + 'index.html' : u))).length))).reduce((a, b) => a + b);
  assert.ok(viaja < 200 * 1024, String(viaja));
});

test('sin scripts en línea, estilos en línea ni recursos de terceros', async () => {
  for (const p of await todas()) {
    const html = await readFile(p, 'utf8');
    assert.doesNotMatch(html, /<script(?![^>]*src="\/(?:app|clase|temas|mudanza|publicidad)\.[0-9a-f]{8}\.js")|style="|\son\w+="|<iframe/, p);
    assert.doesNotMatch(html, /<(?:script|img|link(?! rel="canonical"))[^>]*(?:src|href)="(?:https?:)?\/\//, p);
  }
  const code = (await Promise.all([[out, site], [outP, app]].flatMap(([d, s]) => [...s.nombres.values(), '/sw.js'].map((f) => readFile(join(d, f), 'utf8'))))).join('\n').replaceAll('http://www.w3.org/2000/svg', '');
  assert.doesNotMatch(code, /https?:\/\//);
});

test('cada archivo de código lleva su versión en el nombre y las clases quedan fuera de la caché inicial', async () => {
  for (const s of [site, app]) for (const [, n] of s.nombres) { assert.match(n, /\.[0-9a-f]{8}\.(js|css)$/); assert.equal(s.shell.includes(n), !/^\/clase-/.test(n), n); }
  for (const p of await todas()) assert.doesNotMatch(await readFile(p, 'utf8'), /"\/(?:app|clase|temas|mudanza|motor|sin-red|publicidad|clase-[\w-]+)\.(?:js|css)"/, p);
  for (const c of app.clases) { assert.ok(!app.shell.includes(`/${c.id}/`)); assert.deepEqual(app.grupos[c.id], [app.nombres.get(`/clase-${c.id}.js`), `/${c.id}/`]); }
  assert.deepEqual(site.grupos, {});
});

test('la caja de publicidad está solo en la portada y las clases de la app, y se publica apagada', async () => {
  for (const p of await pages()) assert.doesNotMatch(await readFile(p, 'utf8'), /publicidad/i, p);
  for (const p of await pages(outP)) {
    const n = (await readFile(p, 'utf8')).match(/<aside class="publicidad"[^>]* hidden>/g)?.length ?? 0;
    assert.equal(n, /creditos|sin-conexion|404/.test(p) ? 0 : 1, p);
  }
  assert.equal(JSON.parse(await readFile(join(outP, 'publicidad.json'), 'utf8')).activa, false);
  assert.ok(app.shell.includes('/publicidad.json'));
});

test('los mapas y la app son dos sitios: ninguno enlaza al otro, salvo la página de mudanza', async () => {
  for (const p of await pages()) {
    const html = await readFile(p, 'utf8');
    if (/[\\/]practica[\\/]/.test(p)) assert.match(html, /id="mudanza" href="https:\/\/english-maps-trainer\.prometheusialab\.com\/"/, p);
    else assert.doesNotMatch(html, /\/practica|trainer|mudanza/i, p);
  }
  for (const p of await pages(outP)) assert.doesNotMatch(await readFile(p, 'utf8'), /english-maps\.|href="\/(?:fichas|pdf|practica|\?)/, p);
  assert.ok(!(await readdir(outP)).some((f) => /^(pdf|previews|fichas)$/.test(f)));
  const m = JSON.parse(await readFile(join(outP, 'manifest.webmanifest'), 'utf8'));
  assert.deepEqual([m.name, m.start_url, m.scope], ['English Maps Trainer', '/', '/']);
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
  for (const u of [...['/', '/fichas/A1-02/', '/practica/', '/practica/A1-02/', '/creditos/', '/sin-conexion/'].map((u) => server.url + u), ...['/', '/creditos/', '/sin-conexion/', ...app.clases.map((c) => `/${c.id}/`)].map((u) => serverP.url + u)]) assert.match((await fetch(u)).headers.get('cache-control'), /no-transform/, u);
  assert.ok((await fetch(serverP.url + '/')).headers.get('content-security-policy'));
  assert.doesNotMatch((await fetch(server.url + site.maps[0].pdf)).headers.get('cache-control'), /no-transform/);
});

test('una terminación como «-s» no se separa de su guion al final del renglón', async () => {
  for (const f of (await readdir(outP)).filter((n) => /^clase-A1|^A1-/.test(n))) {
    const t = await readFile(join(outP, f.endsWith('.js') ? f : join(f, 'index.html')), 'utf8');
    assert.doesNotMatch(t, /[\s>«(]-[a-z]{1,3}(?![\w-])/, f);
  }
  assert.match(await readFile(join(outP, 'A1-07/index.html'), 'utf8'), /-\u2060ies/);
});
