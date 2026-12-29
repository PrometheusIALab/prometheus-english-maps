// Recorrido de la práctica en Chrome real sin pantalla.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build, buildPractica } from '../build.mjs';
import { serve } from '../serve.mjs';
import { launch } from '../tools/chrome.mjs';
import { PRACTICA } from '../src/paginas.mjs';
import C from '../src/clases/A1-02.js';
import GOT from '../src/clases/A1-03.js';
import { hoy, sumar } from '../src/motor.js';

const CLASES = await Promise.all((await readdir(new URL('../src/clases/', import.meta.url))).sort().map(async (f) => (await import(`../src/clases/${f}`)).default));
let out, server, chrome, page;
const shots = process.env.CAPTURAS, URL_CLASE = '/A1-02/';
const J = JSON.stringify, guardado = () => page.evaluate(`JSON.parse(localStorage.getItem('pem:practica:v1'))`);
const texto = async (s) => (await page.evaluate(`document.querySelector(${J(s)})?.textContent ?? ''`)).replaceAll('\u2060', ''); // el que une «-s» en el build
const tocar = (s, t) => page.evaluate(`(() => { const b = [...document.querySelectorAll(${J(s)})].find((x) => x.textContent.includes(${J(t || '')})); if (!b) throw new Error('falta ' + ${J(s + ' ' + (t || ''))}); b.click(); })()`);
const abrir = async (datos, ruta = URL_CLASE) => {
  await page.goto(server.url + '/creditos/');
  await page.evaluate(`localStorage.clear(); ${datos === undefined ? '' : `localStorage.setItem('pem:practica:v1', ${J(datos)})`}`);
  await page.goto(server.url + ruta);
  await page.until(`document.querySelector('[data-lista]')`);
};
const foto = async (n) => { if (shots) { await mkdir(shots, { recursive: true }); await writeFile(join(shots, `clase-${n}.png`), await page.shot()); } };
/** Responde la pregunta en pantalla; devuelve el ejercicio. */
const responder = async (bien, clase = C) => {
  const es = await texto('.pregunta-tanda .pregunta span'), e = clase.ejercicios.find((x) => x.es === es);
  assert.ok(e, es);
  if (e.tipo === 'elegir') await page.evaluate(`[...document.querySelectorAll('.pregunta-tanda input')].find((i) => (i.value.replaceAll('\\u2060', '') === ${J(e.ok[0])}) === ${bien}).click()`);
  else if (e.tipo === 'escribir') await page.evaluate(`document.querySelector('#respuesta').value = ${J(bien ? e.ok[0] : 'zzz')}`);
  else for (const p of bien ? e.ok[0].replace(/[.?]$/, '').split(' ') : e.ok[0].replace(/[.?]$/, '').split(' ').reverse()) await page.evaluate(`[...document.querySelectorAll('.fichas button')].find((b) => b.textContent === ${J(p)}).click()`);
  await tocar('.pregunta-tanda [type=submit]');
  assert.match(await texto('.pregunta-tanda .veredicto'), bien ? /^Bien$/ : /No es así/, e.id);
  return e;
};
// La clase con avance en los datos de prueba es to be (A1-02); A1-01 va antes en la portada.
const TEMA = `.tema[href="/${C.id}/"]`;
const NUEVE = J({ v: 1, clases: { 'A1-02': { ramas: { formas: '2026-12-01', tener: '2026-12-01' }, puntos: { formas: { bien: 1, mal: 0, nivel: 1, dia: '2026-12-01', vence: '2026-12-02', vistos: ['f1'] } }, textos: {} } } });

before(async () => {
  out = await mkdtemp(join(tmpdir(), 'pem-pra-'));
  await buildPractica({ out }); server = await serve({ dir: out }); chrome = await launch(); page = await chrome.page();
  await page.size(390, 844);
});
after(async () => { await chrome?.close(); await server?.close().catch(() => {}); await rm(out, { recursive: true, force: true }); });

test('la portada de la app lista los temas y muestra el avance de cada uno', async () => {
  await abrir(NUEVE, URL_CLASE);
  await page.goto(server.url + '/');
  await page.until(`/1 rama para repasar hoy/.test(document.querySelector('${TEMA}').textContent)`);
  await foto('temas-390');
  assert.deepEqual(await page.evaluate(`[...document.querySelectorAll('.tema')].map((a) => [a.pathname, a.querySelector('.estado').textContent])`),
    CLASES.map((c) => [`/${c.id}/`, c.id === C.id ? '1 rama para repasar hoy' : 'Sin empezar']));
  assert.equal(await page.evaluate(`document.querySelector('.logo').pathname`), '/');
  await tocar('.tema', 'Have got');
  await page.until(`location.pathname === '/A1-03/' && document.querySelector('[data-lista]')`);
  await tocar('.volver');
  await page.until(`location.pathname === '/' && document.querySelector('.tema')`);
});

test('la dirección vieja pasa el progreso a la nueva, sin pisar lo que ya haya ni aceptar algo roto', async () => {
  // Dos servidores son dos orígenes, con almacenamientos separados como en la web real. Solo se cambia el destino por el local.
  const dir = await mkdtemp(join(tmpdir(), 'pem-mud-'));
  await build({ out: dir });
  const pagina = join(dir, 'practica/A1-02/index.html');
  await writeFile(pagina, (await readFile(pagina, 'utf8')).replace(PRACTICA, server.url + '/'));
  const vieja = await serve({ dir });
  const mudar = async (viejo, nuevo) => {
    await page.goto(server.url + '/creditos/');
    await page.evaluate(`localStorage.clear(); ${nuevo ? `localStorage.setItem('pem:practica:v1', ${J(nuevo)})` : ''}`);
    await page.goto(vieja.url + '/creditos/');
    await page.evaluate(`localStorage.clear(); ${viejo ? `localStorage.setItem('pem:practica:v1', ${J(viejo)})` : ''}`);
    await page.send('Page.navigate', { url: vieja.url + '/practica/A1-02/' });
    await page.until(`location.href === ${J(server.url + '/')} && document.readyState === 'complete' && document.querySelector('.tema')`);
  };
  try {
    await mudar(NUEVE);
    assert.deepEqual(await guardado(), JSON.parse(NUEVE));
    assert.match(await texto(TEMA), /1 rama para repasar hoy/);
    const propio = { v: 1, clases: { 'A1-02': { ramas: { formas: '2026-12-20' }, puntos: {}, textos: {} } } };
    const viejo = JSON.parse(NUEVE); viejo.clases['A1-03'] = { ramas: { formas: '2026-12-02' }, puntos: {}, textos: { w1: 'Ñandú & 100% <b>' } };
    await mudar(J(viejo), J(propio));
    assert.deepEqual((await guardado()).clases, { 'A1-02': propio.clases['A1-02'], 'A1-03': viejo.clases['A1-03'] });
    await mudar('{roto', J(propio));
    assert.deepEqual(await guardado(), propio);
    assert.match(await texto('#aviso'), /No se pudo traer/);
    await mudar();
    assert.equal(await page.evaluate(`localStorage.getItem('pem:practica:v1')`), null);
  } finally { await vieja.close(); await rm(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); }
});

test('practica.… lleva a la dirección actual con el progreso; en la actual no redirige', async () => {
  // Chrome resuelve practica.localhost en esta máquina: mismo servidor, otro origen, como los dos dominios del Worker.
  const viejo = server.url.replace('127.0.0.1', 'practica.localhost');
  await page.goto(server.url + '/creditos/');
  await page.evaluate(`localStorage.clear()`);
  const { identifier } = await page.send('Page.addScriptToEvaluateOnNewDocument', { source: `if (location.hostname.startsWith('practica.')) {
    localStorage.setItem('pem:practica:v1', ${J(NUEVE)});
    new MutationObserver(() => { const c = document.querySelector('[rel=canonical]'); if (c && c.href === ${J(PRACTICA)}) c.href = ${J(server.url + '/')}; }).observe(document, { childList: true, subtree: true });
  }` });
  await page.send('Page.navigate', { url: viejo + '/A1-02/' });
  await page.until(`location.href === ${J(server.url + '/')} && /1 rama para repasar/.test(document.querySelector('${TEMA}').textContent)`);
  assert.deepEqual(await guardado(), JSON.parse(NUEVE));
  await page.send('Page.removeScriptToEvaluateOnNewDocument', { identifier });
});

test('la práctica no pregunta nada antes de enseñar; la guiada explica cada opción y habilita su rama', async () => {
  await abrir();
  assert.match(await texto('#tanda'), /primera rama/);
  await foto('inicio-390');
  await page.evaluate(`document.querySelector('[data-guiada=formas] input[value=am]').click()`);
  await tocar('[data-guiada=formas] [type=submit]');
  assert.match(await texto('[data-guiada=formas] .devolucion'), /Todavía no.*únicamente con I.*Probá/s);
  assert.equal(await page.evaluate(`localStorage.getItem('pem:practica:v1')`), null);
  await page.evaluate(`document.querySelector('[data-guiada=formas] input[value=is]').click()`);
  await tocar('[data-guiada=formas] [type=submit]');
  assert.match(await texto('[data-guiada=formas] .devolucion'), /Bien.*Mái bráder is a ners/s);
  await page.evaluate(`document.querySelector('[data-guiada=formas]').scrollIntoView()`); await foto('guiada-390');
  assert.deepEqual((await guardado()).clases['A1-02'].ramas, { formas: hoy() });
  assert.match(await texto('#avance-texto'), /1 de 6/);
  await tocar('#tanda .boton', 'Practicar 3 preguntas');
  for (let i = 0; i < 3; i++) { assert.equal((await responder(true)).punto, 'formas'); await tocar('.pregunta-tanda [role=status] .boton'); }
  assert.match(await texto('.resultado-tanda'), /3 de 3 bien/);
});

test('tanda completa con errores: explica, resume qué reforzar y agenda el repaso', async () => {
  await abrir();
  await tocar('#tanda button', 'practicar todo');
  const fallada = [];
  for (let i = 0; i < 12; i++) {
    if (i === 0) await foto('pregunta-390');
    const e = await responder(i !== 1);
    if (i === 1) { fallada.push(e.punto); assert.ok((await texto('.devolucion')).length > 40); await foto('error-390'); }
    await tocar('.pregunta-tanda [role=status] .boton');
  }
  assert.match(await texto('.resultado-tanda'), /11 de 12 bien/);
  await foto('resultado-390');
  const { puntos } = (await guardado()).clases['A1-02'];
  assert.equal(Object.keys(puntos).length, 6);
  assert.equal(puntos[fallada[0]].vence, sumar(hoy(), 1));
  assert.equal(puntos[fallada[0]].nivel, 0);
  await tocar('#tanda button', 'Practicar lo que falló');
  assert.equal(await texto('.cuenta span'), C.ramas.find((r) => r.punto === fallada[0]).titulo);
});

test('un apóstrofo olvidado no cuenta como error y se puede corregir', async () => {
  const solo = J({ v: 1, clases: { 'A1-02': { ramas: { negativa: '2026-12-01' }, puntos: { negativa: { bien: 3, mal: 0, nivel: 1, dia: '2026-12-01', vence: '2099-01-01', vistos: ['n1', 'n4', 'n5', 'n6'] } }, textos: {} } } });
  await abrir(solo);
  await tocar('#tanda .boton', 'Practicar 3');
  for (let i = 0; i < 2; i++) {
    const ok = (await texto('.pregunta-tanda .pregunta span')).startsWith('Ellos') ? 'aren’t' : 'isn’t';
    await page.evaluate(`document.querySelector('#respuesta').value = ${J(ok.replace('’', ''))}`);
    await tocar('.pregunta-tanda [type=submit]');
    assert.match(await texto('.casi'), /apóstrofo/);
    assert.equal((await guardado()).clases['A1-02'].puntos.negativa.mal, 0);
    await page.evaluate(`document.querySelector('#respuesta').value = ${J(ok)}`);
    await tocar('.pregunta-tanda [type=submit]');
    assert.equal(await texto('.veredicto'), 'Bien');
    await tocar('.pregunta-tanda [role=status] .boton');
  }
});

test('se completa una pregunta solo con teclado', async () => {
  await abrir(NUEVE);
  await page.evaluate(`document.querySelector('#t-practicar').focus()`);
  await page.key('Tab'); await page.key('Enter');
  await page.until(`document.querySelector('.cuenta')`);
  assert.equal(await page.evaluate(`document.activeElement.className`), 'cuenta');
  await page.key('Tab');
  assert.ok(await page.evaluate(`document.querySelector('.pregunta-tanda').contains(document.activeElement)`));
});

for (const X of CLASES.filter((x) => x.id !== C.id)) test(`${X.corto}: seis ramas con su guiada, tanda completa y progreso separado de to be`, async () => {
  await abrir(NUEVE, `/${X.id}/`);
  assert.match(await texto('#avance-texto'), /Todavía no empezaste/);
  for (const r of X.ramas) {
    for (const [op, porque] of Object.entries(r.guiada.ops).sort(([a]) => (a === r.guiada.ok ? 1 : -1))) {
      await page.evaluate(`[...document.querySelectorAll('[data-guiada=${r.punto}] input')].find((i) => i.value === ${J(op)}).click()`);
      await tocar(`[data-guiada=${r.punto}] [type=submit]`);
      const t = await texto(`[data-guiada=${r.punto}] .devolucion`);
      assert.match(t, op === r.guiada.ok ? /^Bien/ : /^Todavía no/);
      assert.ok(t.includes(porque.replace(/<\/?b>/g, '')), op);
    }
  }
  assert.match(await texto('#avance-texto'), /6 de 6/);
  await tocar('#tanda .boton', 'Practicar 12');
  for (let i = 0; i < 12; i++) { await responder(i % 3 > 0, X); await tocar('.pregunta-tanda [role=status] .boton'); }
  assert.match(await texto('.resultado-tanda'), /8 de 12 bien/);
  const g = await guardado();
  assert.deepEqual(g.clases['A1-02'], JSON.parse(NUEVE).clases['A1-02']);
  assert.equal(Object.keys(g.clases[X.id].puntos).length, 6);
  assert.equal(await page.evaluate(`document.querySelectorAll('.siguiente').length`), X === CLASES.at(-1) ? 0 : 1);
  await page.goto(server.url + URL_CLASE);
  assert.equal(await page.evaluate(`document.querySelector('.siguiente').pathname`), '/A1-03/');
});

test('la otra forma correcta avisa y no cuenta como error', async () => {
  const p = { bien: 0, mal: 0, nivel: 0, dia: '2026-12-01', vence: '2099-01-01', vistos: ['n1', 'n2', 'n3', 'n4', 'n5'] };
  await abrir(J({ v: 1, clases: { 'A1-03': { ramas: { negativa: '2026-12-01' }, puntos: { negativa: p }, textos: {} } } }), '/A1-03/');
  await tocar('#tanda .boton', 'Practicar 3');
  await page.evaluate(`document.querySelector('#respuesta').value = "She doesn't have a car."`);
  await tocar('.pregunta-tanda [type=submit]');
  assert.match(await texto('.casi'), /también es inglés correcto/);
  assert.equal(await page.evaluate(`document.querySelectorAll('.casi strong').length`), 2);
  assert.equal((await guardado()).clases['A1-03'].puntos.negativa.mal, 0);
  assert.equal((await responder(true, GOT)).id, 'n6');
});

test('repaso vencido: se anuncia en la clase y en la portada, con una variante distinta', async () => {
  await abrir(NUEVE);
  assert.match(await texto('#repaso-texto'), /Para repasar hoy: «Am, is, are»/);
  await tocar('#ir-practicar');
  assert.notEqual((await responder(true)).id, 'f1');
  assert.ok((await guardado()).clases['A1-02'].puntos.formas.vence > hoy());
  await page.evaluate(`localStorage.setItem('pem:practica:v1', ${J(NUEVE)})`);
  await page.goto(server.url + '/');
  await page.until(`/1 rama para repasar hoy/.test(document.querySelector('${TEMA}').textContent)`);
});

test('una rama que ya no existe no impide abrir la clase ni aparece para repasar', async () => {
  const x = { bien: 1, mal: 0, nivel: 1, dia: '2026-12-01', vence: '2026-12-02', vistos: ['f1'] };
  await abrir(J({ v: 1, clases: { 'A1-02': { ramas: { formas: '2026-12-01', vieja: '2026-12-01' }, puntos: { vieja: x }, textos: {} } } }));
  assert.match(await texto('#avance-texto'), /^1 de 6 ramas vistas\.$/);
  assert.equal(await texto('#repaso-texto'), '');
  await tocar('#tanda button', 'Practicar');
  await responder(true);
  assert.ok((await guardado()).clases['A1-02'].puntos.vieja, 'no la borra');
  await page.goto(server.url + '/');
  await page.until(`/1 de 6 ramas vistas/.test(document.querySelector('${TEMA} .estado').textContent)`);
});

test('con bastante progreso recuerda la copia, se puede postergar y pide que el navegador no lo borre', async () => {
  const x = { bien: 30, mal: 0, nivel: 1, dia: hoy(), vence: sumar(hoy(), 1), vistos: ['f1'] };
  const mucho = J({ v: 1, clases: { 'A1-02': { ramas: { formas: hoy() }, puntos: { formas: x }, textos: {} } } });
  const visible = () => page.evaluate(`document.querySelector('#recordar').getClientRects().length > 0`);
  await abrir(NUEVE);
  assert.equal(await visible(), false, 'con poco progreso no molesta');
  await abrir(mucho);
  assert.equal(await visible(), true);
  for (const w of [320, 390, 1280]) { await page.size(w, 844); assert.ok(await page.evaluate('document.documentElement.scrollWidth <= innerWidth'), String(w)); await foto('recordar-' + w); }
  await page.size(390, 844);
  await page.evaluate(`window.pedidos = 0; Object.defineProperty(navigator.storage, 'persist', { value: async () => { window.pedidos++; return true; } })`);
  await tocar('#recordar-no');
  assert.equal(await visible(), false);
  await tocar('#tanda button', 'Practicar'); await responder(true);
  await tocar('.pregunta-tanda [role=status] .boton'); await responder(true);
  assert.equal(await page.evaluate('window.pedidos'), 1, 'lo pide una sola vez');
  await page.goto(server.url + URL_CLASE); await page.until(`document.querySelector('[data-lista]')`);
  assert.equal(await visible(), false, 'no insiste hasta dentro de un mes');
});

test('dos pestañas: lo que guarda una no borra lo de la otra', async () => {
  await abrir(NUEVE);
  const otra = await chrome.page();
  await otra.goto(server.url + URL_CLASE);
  await otra.until(`document.querySelector('[data-lista]')`);
  await otra.evaluate(`(() => { const a = document.querySelector('#w1'); a.value = "I'm Laura."; a.dispatchEvent(new Event('input')); a.dispatchEvent(new Event('blur')); })()`);
  // Chrome tarda unos milisegundos en pasar lo guardado de una pestaña a otra.
  await page.until(`(localStorage.getItem('pem:practica:v1') || '').includes("I'm Laura.")`);
  await page.evaluate(`document.querySelector('[data-guiada=sujeto] input[value^="It"]').click()`);
  await tocar('[data-guiada=sujeto] [type=submit]');
  const c = (await guardado()).clases['A1-02'];
  assert.equal(c.textos.w1, "I'm Laura.");
  assert.ok(c.ramas.sujeto && c.ramas.formas && c.puntos.formas);
  await page.until(`document.querySelector('#w1').value === "I'm Laura."`);
});

test('sin espacio o con progreso dañado avisa, no lo pisa y se puede seguir practicando', async () => {
  await abrir('{roto');
  assert.match(await texto('#aviso'), /dañado/);
  await tocar('#tanda button', 'practicar todo');
  await responder(true);
  assert.equal(await page.evaluate(`localStorage.getItem('pem:practica:v1')`), '{roto');
  await abrir();
  await page.evaluate(`Storage.prototype.setItem = () => { throw new DOMException('x', 'QuotaExceededError'); }`);
  await tocar('#tanda button', 'practicar todo');
  await responder(false);
  assert.match(await texto('#aviso'), /No se pudo guardar/);
  await tocar('.pregunta-tanda [role=status] .boton');
  assert.match(await texto('.cuenta'), /Pregunta 2/);
});

test('copia del progreso: descarga real, confirmación antes de reemplazar y rechazo de archivos ajenos', async () => {
  await abrir(NUEVE);
  const dir = await mkdtemp(join(tmpdir(), 'pem-copia-')), nombre = `english-maps-trainer-progreso-${hoy()}.json`;
  await page.send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: dir });
  await tocar('#exportar');
  let copia = '';
  for (let i = 0; i < 60 && !copia; i++) { await new Promise((ok) => setTimeout(ok, 100)); copia = await readFile(join(dir, nombre), 'utf8').catch(() => ''); }
  assert.deepEqual(JSON.parse(copia).practica, JSON.parse(NUEVE));
  const cargar = (t) => page.evaluate(`(() => { const d = new DataTransfer(); d.items.add(new File([${J(t)}], 'x.json')); const i = document.querySelector('#importar'); i.files = d.files; i.dispatchEvent(new Event('change')); })()`);
  await page.evaluate(`localStorage.clear()`);
  await cargar('{"otra":"cosa"}');
  await page.until(`/no es una copia válida/.test(document.querySelector('#aviso').textContent)`);
  await cargar(copia);
  await page.until(`!document.querySelector('#confirmar').hidden`);
  assert.match(await texto('#confirmar'), /2 ramas vistas, 1 respuesta.*No se puede deshacer/);
  assert.equal(await page.evaluate(`localStorage.getItem('pem:practica:v1')`), null, 'no cambia sin confirmar');
  await tocar('#confirmar button', 'Cancelar');
  assert.equal(await page.evaluate(`localStorage.getItem('pem:practica:v1')`), null);
  await cargar(copia);
  await page.until(`!document.querySelector('#confirmar').hidden`);
  await tocar('#confirmar button', 'Reemplazar');
  assert.deepEqual(await guardado(), JSON.parse(NUEVE));
  assert.match(await texto('#avance-texto'), /2 de 6/);
  await rm(dir, { recursive: true, force: true, maxRetries: 20, retryDelay: 200 });
});

test('lo que escribe la persona se muestra como texto, nunca como HTML', async () => {
  await abrir(NUEVE);
  await page.evaluate(`document.querySelector('#w1').value = ''`);
  await tocar('#tanda button', 'practicar todo');
  for (let i = 0; i < 12; i++) {
    if (await page.evaluate(`!!document.querySelector('#respuesta')`)) {
      await page.evaluate(`document.querySelector('#respuesta').value = '<img src=x onerror=alert(1)>'`);
      await tocar('.pregunta-tanda [type=submit]');
      assert.equal(await page.evaluate(`document.querySelectorAll('.devolucion img').length`), 0);
      return;
    }
    await responder(true); await tocar('.pregunta-tanda [role=status] .boton');
  }
  assert.fail('ninguna pregunta para escribir');
});

test('sin desborde en preguntas y respuestas a 320, 390, 768 y 1280 px', async () => {
  for (const w of [320, 390, 768, 1280]) for (const clase of w === 320 ? CLASES : [C]) {
    await page.size(w, 844); await abrir(NUEVE, `/${clase.id}/`);
    await page.evaluate(`document.querySelectorAll('details').forEach((d) => { d.open = true; })`);
    const medir = () => page.evaluate(`[document.documentElement.scrollWidth - ${w}, ...[...document.querySelectorAll('main *')].filter((e) => e.getClientRects().length && !e.closest('.oculto,svg') && e.getBoundingClientRect().right > ${w} + 1).map((e) => e.className || e.tagName)]`);
    assert.deepEqual(await medir(), [0], `todo abierto a ${w}`);
    await page.evaluate(`document.querySelectorAll('details').forEach((d, i) => { d.open = !i; }); scrollTo(0, 0)`);
    await foto(`pagina-${clase.id}-${w}`);
    await tocar('#tanda button', 'practicar todo');
    for (let i = 0; i < 12; i++) { await responder(i % 2 === 0, clase); assert.deepEqual(await medir(), [0], `pregunta ${i} a ${w}`); await tocar('.pregunta-tanda [role=status] .boton'); }
  }
});

test('ningún error de consola ni de CSP', () => assert.deepEqual(page.errors, []));

test('la portada propone por dónde seguir: primero el repaso, después lo empezado y al final lo nuevo', async () => {
  await page.size(390, 844);
  const todas = (c) => Object.fromEntries(c.ramas.map((r) => [r.punto, '2026-12-01']));
  const portada = async (clases) => {
    await page.goto(server.url + '/creditos/');
    await page.evaluate(`localStorage.clear(); localStorage.setItem('pem:practica:v1', ${J(J({ v: 1, clases }))})`);
    await page.goto(server.url + '/');
    return page.evaluate(`[document.querySelector('.seguir').hidden, document.querySelector('#t-seguir').textContent, document.querySelector('.actual').pathname, document.querySelector('.actual .estado').textContent]`);
  };
  const [a, b, c] = CLASES, vista = (x) => ({ ramas: todas(x), puntos: {}, textos: {} });
  assert.deepEqual(await portada({}), [false, 'Empezá por acá', `/${a.id}/`, 'Sin empezar']);
  assert.equal(await page.evaluate(`document.querySelector('.nivel-clases').open`), false);
  await foto('portada-390');
  assert.deepEqual(await portada({ [a.id]: vista(a) }), [false, 'Seguí con esta clase', `/${b.id}/`, 'Sin empezar']);
  assert.match(await texto('.nivel-nombre small'), /clases, 1 completa$/);
  const media = { ramas: { [c.ramas[0].punto]: '2026-12-01' }, puntos: {}, textos: {} };
  assert.deepEqual(await portada({ [a.id]: vista(a), [c.id]: media }), [false, 'Seguí con esta clase', `/${c.id}/`, '1 de 6 ramas vistas']);
  assert.deepEqual(await portada({ ...JSON.parse(NUEVE).clases, [c.id]: media }), [false, 'Hoy toca repasar', `/${C.id}/`, '1 rama para repasar hoy']);
  assert.equal((await portada(Object.fromEntries(CLASES.map((x) => [x.id, vista(x)]))))[0], true);
  await page.goto(server.url + `/${b.id}/`);
  await tocar('.volver');
  await page.until(`location.hash === '#A1' && document.querySelector('#A1')?.open`);
});
