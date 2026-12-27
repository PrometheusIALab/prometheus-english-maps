// Lee el paquete original y corta con error si algo no coincide con la procedencia declarada.
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { blobSha } from './lib.mjs';
import { auditPdf } from './audit-pdfs.mjs';

export const EXPECTED = { A1: 18, A2: 14, B1: 12, B2: 10, C1: 7, C2: 5 };
export const MAX_ASSET = 25 * 1024 * 1024; // límite por archivo de Cloudflare
const TOTAL_BYTES = 151_117_596;
const COMMIT = 'bff582072116232a6a245bbabea17be943aac6ef';

export async function loadCatalog(root) {
  const errors = [];
  const need = (ok, msg) => { if (!ok) errors.push(msg); };
  const { source, assets } = JSON.parse(await readFile(join(root, 'catalogo-procedencia.json'), 'utf8'));
  need(source.commit === COMMIT, 'la revisión de origen cambió');
  need(source.content_license === 'CC-BY-4.0', 'cambió la licencia del contenido');
  need(new Set(assets.map((a) => a.id)).size === assets.length, 'hay ID repetidos');
  need(assets.length === 66, `hay ${assets.length} fichas, se esperaban 66`);
  for (const [level, n] of Object.entries(EXPECTED)) {
    const got = assets.filter((a) => a.level === level).length;
    need(got === n, `${level}: ${got} fichas, se esperaban ${n}`);
  }
  let total = 0;
  const maps = [];
  for (const a of assets) {
    const { id, level, source_json: j, source_pdf: p } = a;
    need(/^[ABC][12]-\d\d$/.test(id) && id.startsWith(level), `${id}: ID o nivel inválido`);
    need(new RegExp(`^pdf/${level}/${id}-[a-z0-9-]+\\.pdf$`).test(p.path), `${id}: ruta de PDF inválida`);
    need(p.url === `https://raw.githubusercontent.com/oskarko/English-all-levels/${COMMIT}/${p.path}`, `${id}: URL no fijada a la revisión`);
    const [json, pdf] = await Promise.all([j, p].map((f) => readFile(join(root, f.path)).catch(() => null)));
    if (!json || !pdf) { errors.push(`${id}: falta ${json ? p.path : j.path}`); continue; }
    need(blobSha(json) === j.sha, `${id}: el JSON no coincide con el original`);
    need(pdf.length === p.bytes && blobSha(pdf) === p.sha, `${id}: el PDF no coincide con el original`);
    need(pdf.length < MAX_ASSET, `${id}: supera 25 MiB`);
    const audit = auditPdf(pdf);
    audit.problems.forEach((x) => errors.push(`${id}: PDF ${x}`));
    total += pdf.length;
    let data;
    try { data = JSON.parse(json); } catch { errors.push(`${id}: JSON ilegible`); continue; }
    need(data.id === id && data.level === level && data.title.replace(/<[^>]+>/g, '') === a.title, `${id}: el JSON describe otra ficha`);
    const intro = data.explain?.find((x) => x.t === 'intro');
    need(intro?.es && intro?.en, `${id}: falta la descripción en ES o EN`);
    maps.push({
      id, level, title: a.file_title, heading: a.title, subtitle: a.subtitle,
      pdf: '/' + p.path, bytes: p.bytes, sha: p.sha, pages: audit.pages,
      es: intro?.es, en: intro?.en, checklist: data.checklist, exercises: data.exercises.length,
    });
  }
  need(total === TOTAL_BYTES, `los PDF suman ${total} bytes, se esperaban ${TOTAL_BYTES}`);
  if (errors.length) throw new Error('Catálogo inválido:\n- ' + errors.join('\n- '));
  return { source, maps };
}
