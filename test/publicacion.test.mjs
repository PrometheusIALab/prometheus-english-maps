// Lo que frena una publicación con pruebas fallidas y lo que espera a que el sitio esté completo.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { serve } from '../serve.mjs';
import { consultar, esperarPruebas } from '../tools/esperar-pruebas.mjs';
import { archivos, esperarVersion } from '../tools/esperar-version.mjs';

const rapido = { pausa: 1, maximo: 60 };
test('publica solo si las pruebas pasaron: espera, y ante una falla o una duda no publica', async () => {
  const pasos = ['falta', 'falta', 'bien'];
  await esperarPruebas('x', { ...rapido, maximo: 5000, mirar: async () => pasos.shift() });
  assert.equal(pasos.length, 0);
  await assert.rejects(esperarPruebas('x', { ...rapido, mirar: async () => 'mal' }), /fallaron: no se publica/);
  await assert.rejects(esperarPruebas('x', { ...rapido, mirar: async () => 'falta' }), /No se pudo confirmar/);
  await assert.rejects(esperarPruebas('x', { ...rapido, mirar: async () => { throw new Error('sin red'); } }), /sin red.*no se publica/);
});
test('lee el resultado de «verificar» y no el de Cloudflare; si la página no responde usa la API', async () => {
  const con = (runs) => async () => Response.json({ checkRuns: runs });
  const nube = { name: 'Workers Builds: prometheus-english-maps', state: 'success' }, prueba = (state) => ({ name: 'Verificar / verificar (push)', state });
  assert.equal(await consultar('x', con([nube])), 'falta');
  for (const [s, r] of [['success', 'bien'], ['failure', 'mal'], ['cancelled', 'mal'], ['in_progress', 'falta'], ['pending', 'falta']]) assert.equal(await consultar('x', con([nube, prueba(s)])), r, s);
  const api = (conclusion) => async (u) => (u.startsWith('https://api.') ? Response.json({ check_runs: [{ app: { slug: 'github-actions' }, conclusion }] }) : new Response('', { status: 404 }));
  assert.equal(await consultar('x', api('success')), 'bien');
  assert.equal(await consultar('x', api('failure')), 'mal');
  assert.equal(await consultar('x', api(null)), 'falta');
});
test('el verificador espera mientras el sitio mezcla archivos viejos y nuevos', async (t) => {
  const dir = await mkdtemp(join(tmpdir(), 'pem-esp-'));
  await mkdir(join(dir, 'clase'));
  await writeFile(join(dir, 'index.html'), 'nueva'); await writeFile(join(dir, 'clase/index.html'), 'clase'); await writeFile(join(dir, 'sw.js'), 'sw'); await writeFile(join(dir, '_headers'), '');
  const lista = await archivos(dir), s = await serve({ dir });
  t.after(async () => { await s.close(); await rm(dir, { recursive: true, force: true }); });
  assert.deepEqual(lista.map(([u]) => u).sort(), ['/', '/clase/', '/sw.js']);
  await esperarVersion([[s.url, lista]], { pausa: 1 });
  await writeFile(join(dir, 'index.html'), 'vieja');
  await assert.rejects(esperarVersion([[s.url, lista]], { pausa: 1, maximo: 200 }), /no coincide.*1 archivos/);
  setTimeout(() => writeFile(join(dir, 'index.html'), 'nueva'), 200);
  await esperarVersion([[s.url, lista]], { pausa: 20 });
});
