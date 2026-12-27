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

test('la copia sin sabotaje sí compila', () => { const r = run(); assert.equal(r.status, 0, r.stderr); });
