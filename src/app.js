import { hoy, leer, vencidos } from './motor.js';

const SHEETS = 'pem-laminas-v1';
const PROGRESS = 'pem:progreso:v1';
const $ = (s, el = document) => el.querySelector(s);
const plain = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/['’]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const canSave = 'caches' in window && 'serviceWorker' in navigator && isSecureContext;

const notice = $('#aviso');
let noticeTimer;
function tell(text) {
  notice.textContent = text;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.textContent = ''; }, 7000);
}

/* Progreso: independiente de las láminas guardadas. Se relee antes de escribir para no pisar otra pestaña. */
function readProgress() {
  let raw;
  try { raw = localStorage.getItem(PROGRESS); } catch { return {}; }
  if (!raw) return {};
  try {
    const p = JSON.parse(raw);
    if (p && typeof p === 'object' && !Array.isArray(p)) return p;
  } catch { /* se trata como dañado */ }
  return null;
}
function setDone(id, done) {
  const p = readProgress();
  if (!p) throw new Error('dañado');
  if (done) p[id] = new Date().toISOString().slice(0, 10); else delete p[id];
  localStorage.setItem(PROGRESS, JSON.stringify(p));
}

const localStorageSeguro = () => { try { return localStorage; } catch { return { getItem: () => null }; } };

const savedIds = async () => {
  if (!canSave) return new Set();
  const keys = await (await caches.open(SHEETS)).keys();
  return new Set(keys.map((r) => new URL(r.url).pathname.match(/^\/pdf\/.*\/([ABC][12]-\d\d)-/)?.[1]).filter(Boolean));
};

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => { /* sin modo sin conexión, la biblioteca funciona igual */ });
}

/* ---------- Biblioteca ---------- */
async function library() {
  const form = $('.buscador'), q = $('#q'), state = $('#estado'), count = $('#cuenta'), clear = $('#limpiar');
  const items = [...document.querySelectorAll('.lamina')];
  const tabs = [...document.querySelectorAll('.indice a')];
  let level = '', saved = new Set(), done = {};
  const fromHash = () => { const h = location.hash.slice(1); return tabs.some((t) => t.hash === '#' + h) ? h : ''; };

  function paint() {
    const words = plain(q.value).split(/\s+/).filter(Boolean);
    let n = 0;
    for (const li of items) {
      const { id } = li.dataset;
      const isDone = id in done, isSaved = saved.has(id);
      $('.m-hecha', li).hidden = !isDone;
      $('.m-guardada', li).hidden = !isSaved;
      const stateOk = !state.value || { guardada: isSaved, hecha: isDone, pendiente: !isDone }[state.value];
      const show = (!level || id.startsWith(level)) && stateOk && words.every((w) => ` ${li.dataset.q}`.includes(` ${w}`)) /* desde el comienzo de la palabra: «regular» no trae «irregular» */;
      li.hidden = !show; n += show;
    }
    for (const s of document.querySelectorAll('.nivel')) s.hidden = !s.querySelector('.lamina:not([hidden])');
    for (const t of tabs) t.toggleAttribute('aria-current', t.hash === '#' + level && !!level);
    const filtered = !!(level || state.value || words.length);
    clear.hidden = !filtered;
    count.textContent = n ? `${n} ${n === 1 ? 'ficha' : 'fichas'}${level ? ` en ${level}` : ''}`
      : state.value === 'guardada' && !saved.size ? 'Todavía no guardaste ninguna lámina. Abrí una ficha y tocá «Guardar sin conexión».'
        : 'No hay fichas con esos filtros. Probá con otra palabra u otro nivel.';
  }
  function entradas() {
    const p = leer(localStorageSeguro());
    for (const a of document.querySelectorAll('[data-practica]')) {
      const c = p?.clases[a.dataset.practica], n = vencidos(c, hoy()).length, vistas = Object.keys(c?.ramas || {}).length;
      if (n) $('.detalle', a).textContent = `Tenés ${n} ${n === 1 ? 'rama' : 'ramas'} para repasar hoy`;
      else if (vistas) $('.detalle', a).textContent = vistas >= a.dataset.ramas ? `Viste las ${vistas} ramas. Podés seguir practicando` : `Seguí donde quedaste: ${vistas} de ${a.dataset.ramas} ramas vistas`;
    }
  }
  async function refresh() {
    entradas();
    done = readProgress() || {};
    saved = await savedIds().catch(() => new Set());
    paint();
  }
  const setLevel = (l) => { level = l; history.replaceState(null, '', l ? '#' + l : location.pathname); paint(); };

  form.addEventListener('submit', (e) => { e.preventDefault(); q.blur(); });
  q.addEventListener('input', paint);
  state.addEventListener('change', paint);
  tabs.forEach((t) => t.addEventListener('click', (e) => {
    e.preventDefault();
    const l = t.hash.slice(1);
    setLevel(l === level ? '' : l);
  }));
  clear.addEventListener('click', () => { q.value = ''; state.value = ''; setLevel(''); q.focus(); });
  addEventListener('hashchange', () => { level = fromHash(); paint(); });
  addEventListener('storage', refresh);
  addEventListener('pageshow', (e) => { if (e.persisted) refresh(); });
  if (new URLSearchParams(location.search).get('ver') === 'guardada') state.value = 'guardada';
  level = fromHash();
  await refresh();
  form.hidden = false; // recién con las guardadas leídas: antes, el filtro diría que no hay ninguna
}

/* ---------- Ficha ---------- */
async function sheetPage() {
  const { ficha: id, pdf, sha, bytes } = $('[data-ficha]').dataset;
  const save = $('#guardar'), mark = $('#hecha'), info = $('#estado-guardado');
  const extras = [location.pathname, `/previews/${id}.webp`, `/previews/${id}-s.webp`];
  const size = (bytes / 1e6).toLocaleString('es-AR', { maximumFractionDigits: 1, minimumFractionDigits: 1 }) + '\u00a0MB';
  let saved = false;

  const paintSave = () => {
    $('span', save).textContent = saved ? `Quitar del dispositivo (${size})` : `Guardar sin conexión (${size})`;
    save.classList.toggle('activo', saved);
    if (!save.disabled) info.textContent = saved ? 'Guardada: podés abrirla y descargarla sin internet.' : '';
  };
  const paintMark = () => {
    const on = id in (readProgress() || {});
    mark.setAttribute('aria-pressed', on);
    $('span', mark).textContent = on ? 'Estudiada' : 'Marcar como estudiada';
    mark.classList.toggle('activo', on);
  };

  const gitSha = async (buf) => {
    const head = new TextEncoder().encode(`blob ${buf.byteLength}\0`);
    const all = new Uint8Array(head.length + buf.byteLength);
    all.set(head); all.set(new Uint8Array(buf), head.length);
    return [...new Uint8Array(await crypto.subtle.digest('SHA-1', all))].map((b) => b.toString(16).padStart(2, '0')).join('');
  };
  const drop = async (cache) => { for (const u of [pdf, ...extras]) await cache.delete(u); };

  async function store() {
    const cache = await caches.open(SHEETS);
    try {
      const get = async (u) => { const r = await fetch(u, { cache: 'no-cache' }); if (!r.ok) throw new Error('red'); return r; };
      const res = await get(pdf);
      const body = await res.arrayBuffer();
      if (await gitSha(body) !== sha) throw new Error('integridad');
      for (const u of extras) await cache.put(u, await get(u));
      // El PDF va último: es lo que marca la ficha como guardada.
      await cache.put(pdf, new Response(body, { headers: { 'Content-Type': 'application/pdf', 'Content-Length': body.byteLength } }));
    } catch (e) { await drop(cache).catch(() => {}); throw e; }
  }

  paintMark();
  mark.hidden = false;
  mark.addEventListener('click', () => {
    const on = mark.getAttribute('aria-pressed') !== 'true';
    try { setDone(id, on); } catch (e) {
      tell(e.message === 'dañado' ? 'El progreso guardado en este navegador está dañado. No lo modificamos para no perderlo.'
        : 'No se pudo guardar tu progreso: el navegador no permite escribir o no queda espacio.');
    }
    paintMark();
  });
  addEventListener('storage', paintMark);

  $('#descargar').addEventListener('click', async (e) => {
    if (saved) {
      e.preventDefault();
      const hit = await (await caches.open(SHEETS)).match(pdf);
      if (!hit) { saved = false; paintSave(); tell('La copia guardada ya no está en el dispositivo. Volvé a tocar «Descargar PDF».'); return; }
      const url = URL.createObjectURL(await hit.blob());
      const a = Object.assign(document.createElement('a'), { href: url, download: pdf.split('/').pop() });
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    } else if (!navigator.onLine) {
      e.preventDefault();
      tell('No hay conexión y esta lámina no está guardada. Conectate para descargarla.');
    }
  });

  if (!canSave) return;
  await navigator.serviceWorker.ready; // si el navegador no lo instala, no se ofrece guardar: la copia no abriría sin internet
  save.addEventListener('click', async () => {
    save.disabled = true;
    try {
      if (saved) {
        await drop(await caches.open(SHEETS));
        saved = false;
        tell('Quitamos la copia de este dispositivo. Tu progreso sigue igual.');
      } else {
        $('span', save).textContent = 'Guardando…';
        await store();
        saved = true;
      }
    } catch (e) {
      tell(saved ? 'No se pudo quitar la copia. Probá de nuevo.'
        : e.name === 'QuotaExceededError' ? `No queda espacio para guardar esta lámina (${size}). Quitá otra o liberá espacio.`
          : e.message === 'integridad' ? 'El archivo llegó incompleto y no lo guardamos. Probá de nuevo.'
            : 'No se pudo guardar. Revisá la conexión y probá de nuevo.');
    } finally { save.disabled = false; paintSave(); }
  });
  try { saved = (await savedIds()).has(id); save.hidden = false; paintSave(); } catch { /* almacenamiento bloqueado: se oculta la opción */ }
}

if (document.body.dataset.page === 'inicio') library();
if (document.body.dataset.page === 'ficha') sheetPage();
