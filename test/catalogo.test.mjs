import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { loadCatalog, EXPECTED } from '../tools/catalogo.mjs';
import { auditPdf } from '../tools/audit-pdfs.mjs';
import { blobSha } from '../tools/lib.mjs';

test('66 fichas: ID únicos, conteo por nivel, SHA, tamaño y estructura de cada PDF', async () => {
  const { maps } = await loadCatalog('.');
  assert.equal(new Set(maps.map((m) => m.id)).size, 66);
  for (const [l, n] of Object.entries(EXPECTED)) assert.equal(maps.filter((m) => m.level === l).length, n);
  assert.equal(maps.reduce((s, m) => s + m.pages, 0), 1244); // páginas que declara el autor
});

test('no hay archivos de contenido ni PDF fuera del catálogo', async () => {
  const { assets } = JSON.parse(await readFile('catalogo-procedencia.json', 'utf8'));
  for (const [dir, key] of [['content', 'source_json'], ['pdf', 'source_pdf']]) {
    const files = (await readdir(dir, { recursive: true, withFileTypes: true })).filter((e) => e.isFile()).map((e) => `${e.parentPath}/${e.name}`.replaceAll('\\', '/'));
    assert.deepEqual(files.sort(), assets.map((a) => a[key].path).sort());
  }
});

test('el SHA calculado es el mismo que da git hash-object', async () => {
  const f = 'pdf/A1/A1-02-to-be.pdf';
  const git = spawnSync('git', ['hash-object', '--no-filters', f], { encoding: 'utf8' });
  assert.equal(blobSha(await readFile(f)), git.stdout.trim());
});

test('el validador original del autor aprueba los 66 JSON', () => {
  const files = spawnSync(process.execPath, ['upstream/tools/validate.mjs', ...Object.keys(EXPECTED).map((l) => 'content/' + l)], { encoding: 'utf8' });
  assert.equal(files.status, 0, files.stdout + files.stderr);
  assert.equal((files.stdout.match(/✓/g) || []).length, 66, files.stdout);
});

test('la auditoría de PDF detecta contenido activo y archivos truncados', () => {
  const pdf = (extra) => Buffer.from(`%PDF-1.4\n1 0 obj\n<< /Type /Page ${extra} >>\nendobj\n%%EOF`);
  assert.deepEqual(auditPdf(pdf('')).problems, []);
  assert.match(auditPdf(pdf('/AA << /O << /S /JavaScript /JS (x) >> >>')).problems.join(), /JavaScript/);
  assert.match(auditPdf(pdf('/#4AavaScript 1')).problems.join(), /JavaScript/);
  assert.match(auditPdf(pdf('/OpenAction 2 0 R')).problems.join(), /OpenAction/);
  assert.match(auditPdf(Buffer.from('%PDF-1.4\n<< /Type /Page >>')).problems.join(), /EOF/);
});
