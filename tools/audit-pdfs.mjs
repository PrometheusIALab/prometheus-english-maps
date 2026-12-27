// Revisión estructural de los PDF sin dependencias: descomprime los objetos y busca contenido activo.
import { readFile } from 'node:fs/promises';
import { inflateSync } from 'node:zlib';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Nombres PDF que ejecutan algo, adjuntan archivos, piden datos o cifran.
export const FORBIDDEN = ['JavaScript', 'JS', 'Launch', 'EmbeddedFile', 'EmbeddedFiles', 'SubmitForm', 'ImportData',
  'RichMedia', 'Movie', 'Sound', 'GoToR', 'GoToE', 'AcroForm', 'XFA', 'AA', 'OpenAction', 'Encrypt', 'Filespec'];

const unescapeName = (s) => s.replace(/#([0-9a-fA-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));

export function auditPdf(buf) {
  const raw = buf.toString('latin1');
  const problems = [];
  if (!raw.startsWith('%PDF-')) problems.push('no empieza con %PDF-');
  if (!raw.slice(-1024).includes('%%EOF')) problems.push('no termina con %%EOF');
  let text = '', last = 0, unread = 0;
  const re = /stream\r?\n/g;
  for (let m; (m = re.exec(raw));) {
    if (raw.slice(m.index - 3, m.index) === 'end') continue;
    const head = raw.slice(last, m.index);
    text += head + '\n';
    const start = m.index + m[0].length;
    const dict = head.slice(head.lastIndexOf(' obj'));
    const len = dict.match(/\/Length (\d+)(?! \d+ R)/);
    let end = len ? start + Number(len[1]) : raw.indexOf('endstream', start);
    if (!raw.slice(end, end + 20).includes('endstream')) end = raw.indexOf('endstream', start);
    if (/\/ObjStm/.test(dict)) {
      try { text += inflateSync(buf.subarray(start, end)).toString('latin1') + '\n'; } catch { unread++; }
    }
    last = end; re.lastIndex = end + 9;
  }
  text = unescapeName(text + raw.slice(last));
  if (unread) problems.push(`${unread} bloques de objetos ilegibles`);
  // Las cadenas de texto se quitan para no confundir contenido con nombres PDF.
  const names = text.replace(/\((?:\\[\s\S]|[^\\()])*\)/g, '()');
  for (const n of FORBIDDEN) if (new RegExp(`/${n}(?![A-Za-z0-9])`).test(names)) problems.push(`contiene /${n}`);
  const links = [...new Set([...text.matchAll(/\/URI\s*\(((?:\\[\s\S]|[^\\)])*)\)/g)].map((m) => m[1]))];
  const pages = (names.match(/\/Type\s*\/Page(?![a-zA-Z])/g) || []).length;
  if (!pages) problems.push('sin páginas');
  return { problems, links, pages };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = join(dirname(fileURLToPath(import.meta.url)), '..');
  const { assets } = JSON.parse(await readFile(join(root, 'catalogo-procedencia.json'), 'utf8'));
  let bad = 0, pages = 0; const links = new Map();
  for (const a of assets) {
    const r = auditPdf(await readFile(join(root, a.source_pdf.path)));
    pages += r.pages;
    r.links.forEach((l) => links.set(l, (links.get(l) || 0) + 1));
    if (r.problems.length) { bad++; console.error(a.id, r.problems.join('; ')); }
  }
  console.log(`${assets.length} PDF revisados, ${pages} páginas, ${bad} con problemas`);
  console.log('Enlaces:', Object.fromEntries(links));
  if (bad) process.exit(1);
}
