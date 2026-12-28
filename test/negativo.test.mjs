// Ensayo negativo: en una copia aislada se rompe algo a propósito y el build tiene que fallar sin tocar dist/.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

let copy;
const PDF = 'pdf/A1/A1-02-to-be.pdf', JSN = 'content/A1/A1-02-to-be.json', CAT = 'catalogo-procedencia.json';
before(async () => {
  copy = await mkdtemp(join(tmpdir(), 'pem-negativo-'));
  for (const f of ['pdf', 'content', 'upstream', 'previews', 'src', 'tools', 'build.mjs', 'package.json', CAT]) await cp(f, join(copy, f), { recursive: true });
});
after(() => rm(copy, { recursive: true, force: true }));

const run = () => spawnSync(process.execPath, ['build.mjs'], { cwd: copy, encoding: 'utf8' });

async function sabotage(file, change, expected) {
  const path = join(copy, file), original = await readFile(path);
  await mkdir(join(copy, 'dist'), { recursive: true });
  await writeFile(join(copy, 'dist/anterior.txt'), 'versión buena');
  const next = change(original);
  if (next === null) await rm(path); else await writeFile(path, next);
  const r = run();
  await writeFile(path, original);
  assert.notEqual(r.status, 0, 'el build tenía que fallar');
  assert.match(r.stderr, expected);
  assert.ok((await readdir(join(copy, 'dist'))).includes('anterior.txt'), 'no debe borrar la versión anterior');
}
const editCatalog = (fn) => (b) => { const c = JSON.parse(b); fn(c); return JSON.stringify(c); };

test('un byte cambiado en un PDF', () => sabotage(PDF, (b) => { const c = Buffer.from(b); c[c.length >> 1] ^= 1; return c; }, /A1-02: el PDF no coincide/));
test('un PDF faltante', () => sabotage(PDF, () => null, /A1-02: falta pdf/));
test('un JSON original modificado', () => sabotage(JSN, (b) => Buffer.concat([b, Buffer.from('\n')]), /A1-02: el JSON no coincide/));
test('un ID repetido', () => sabotage(CAT, editCatalog((c) => { c.assets[1] = c.assets[0]; }), /ID repetidos/));
test('una ficha menos', () => sabotage(CAT, editCatalog((c) => c.assets.pop()), /65 fichas/));
test('una URL que apunta a main', () => sabotage(CAT, editCatalog((c) => { c.assets[3].source_pdf.url = c.assets[3].source_pdf.url.replace(/bff\w+/, 'main'); }), /no fijada/));
test('un ejercicio cuya respuesta no está entre las opciones', () => sabotage('src/clases/A1-02.js', (b) => String(b).replace("ok: ['Are'], frase", "ok: ['Were'], frase"), /p6 tiene mal las opciones/));
test('una clase que contradice el sonido de otra palabra', () => sabotage('src/clases/A1-04.js', (b) => String(b).replace(' three:zri', ' three:tri'), /three.*otra clase dice/));
test('una palabra que suena distinto en dos clases', () => sabotage('src/clases/A1-03.js', (b) => String(b).replace(' hungry:jángri', ' hungry:júngri'), /hungry.*otra clase dice/));
test('una palabra sin pronunciación', () => sabotage('src/clases/A1-02.js', (b) => String(b).replace(' tired:táierd', ''), /sin pronunciación: tired/));

// Estos corren sin compilar: cambian una clase en memoria.
const { default: BUENA } = await import('../src/clases/A1-16.js');
const { comprobarClase, comprobarRamas } = await import('../tools/clases.mjs');
const rota = (fn, espera) => { const c = structuredClone(BUENA); fn(c); assert.throws(() => comprobarClase(c), espera); };
test('una clase con un nombre que el progreso no acepta, o con datos que romperían la pantalla', () => {
  comprobarClase(structuredClone(BUENA));
  const de = (c, tipo) => c.ejercicios.find((e) => e.tipo === tipo);
  rota((c) => { c.id = 'A1-1'; }, /ID de la clase/);
  rota((c) => { c.ejercicios[0].id = 'f100'; }, /f100/);
  rota((c) => { c.escribir[0].id = 'texto1'; }, /texto1/);
  rota((c) => { c.ramas[0].punto = 'forma2'; }, /forma2/);
  rota((c) => { c.dialogo.lineas[0][3] = 'otra'; }, /diálogo.*otra/);
  rota((c) => { c.ejercicios[1].es = c.ejercicios[0].es; }, /consigna repetida/);
  rota((c) => { de(c, 'escribir').q = 'Sin espacio.'; }, /espacio ___/);
  rota((c) => { const e = de(c, 'ordenar'); e.ok = ['Stop now.']; }, /tres palabras/);
  rota((c) => { de(c, 'elegir').tipo = 'otro'; }, /tipo desconocido/);
});
test('una rama publicada que desaparece, o una nueva sin anotar', () => {
  const publicadas = { 'A1-16': BUENA.ramas.map((r) => r.punto) };
  comprobarRamas([BUENA], publicadas);
  assert.throws(() => comprobarRamas([BUENA], { 'A1-16': [...publicadas['A1-16'], 'vieja'] }), /falta la rama publicada «vieja»/);
  assert.throws(() => comprobarRamas([BUENA], { 'A1-16': publicadas['A1-16'].slice(1) }), /anotá la rama/);
  assert.throws(() => comprobarRamas([], publicadas), /publicada y falta/);
});

test('la copia sin sabotaje sí compila', () => { const r = run(); assert.equal(r.status, 0, r.stderr); });
