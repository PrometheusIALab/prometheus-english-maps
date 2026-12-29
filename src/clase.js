import * as M from './motor.js';
import { guardarClases } from './sin-red.js';

const $ = (s, el = document) => el.querySelector(s);
const raiz = $('[data-clase]'), id = raiz.dataset.clase;
const { default: C } = await import(raiz.dataset.datos);
const almacen = (() => { try { return localStorage; } catch { return { getItem: () => null, setItem() { throw new Error('bloqueado'); }, removeItem() {} }; } })();
const PUNTOS = C.ramas.map((r) => r.punto);
const titulo = (p) => C.ramas.find((r) => r.punto === p).titulo;

/* Construye nodos. Solo el contenido propio de la clase pasa por HTML; lo que escribe la persona va siempre como texto. */
const nodo = (tag, props = {}, ...hijos) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) if (k in n && k !== 'list') n[k] = v; else n.setAttribute(k, v);
  n.append(...hijos.filter((h) => h !== null && h !== undefined));
  return n;
};
const ENFASIS = /<(\/?)b>/;
const conEnfasis = (texto) => {
  const p = nodo('p'); let fuerte = false;
  texto.split(/(<\/?b>)/).forEach((t) => { if (ENFASIS.test(t)) fuerte = !t.startsWith('</'); else if (t) p.append(fuerte ? nodo('strong', {}, t) : t); });
  return p;
};
const icono = (clase) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'ico'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', clase === 'bien' ? 'm5 12.5 4.5 4.5L19 7.5' : 'M12 6v8m0 4v.01'); s.append(p); return s; };
const boton = (texto, alTocar, clase = 'boton principal') => nodo('button', { type: 'button', className: clase, onclick: alTocar }, texto);
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

const aviso = $('#aviso'); let reloj;
function avisar(texto) { aviso.textContent = texto; clearTimeout(reloj); reloj = setTimeout(() => { aviso.textContent = ''; }, 8000); }
const NO_LEE = 'El navegador no dejó leer tu progreso guardado, así que no lo modificamos. Podés seguir practicando; probá recargar la página más tarde.';
const DANADO = 'El progreso guardado en este navegador está dañado. No lo modificamos. Podés cargar una copia desde «Copia de tu progreso».';
/** Pide al navegador que no borre el progreso cuando le falte espacio. Una vez por visita y recién cuando hay algo guardado. */
let pedido = false;
function cuidar() {
  if (pedido) return;
  pedido = true;
  navigator.storage?.persist?.().catch(() => { /* si no se puede, queda la copia manual */ });
}
/** Devuelve si se guardó. Nunca corta la práctica: la corrección sigue funcionando aunque no se pueda guardar. */
function guardar(fn) {
  try { M.cambiar(almacen, id, fn); cuidar(); return true; } catch (e) {
    avisar(e.message === 'dañado' ? DANADO : e.message === 'lectura' ? NO_LEE : 'No se pudo guardar tu progreso: el navegador no permite escribir o no queda espacio. Podés seguir practicando.');
    return false;
  } finally { pintar(); }
}
const estado = () => M.soloRamas(M.leer(almacen)?.clases[id], PUNTOS);
const vistas = () => PUNTOS.filter((p) => estado()?.ramas[p]);

/* ---------- Avance ---------- */
function pintar() {
  const v = vistas(), c = estado(), vencen = M.vencidos(c, M.hoy());
  for (const li of document.querySelectorAll('.rama')) $('.rama-vista', li).hidden = !v.includes(li.dataset.punto);
  const total = Object.values(c?.puntos || {}).reduce((n, x) => n + x.bien + x.mal, 0);
  $('#avance-texto').textContent = v.length || total ? `${v.length} de ${PUNTOS.length} ramas vistas${total ? ` y ${plural(total, 'respuesta', 'respuestas')} en la práctica` : ''}.` : 'Todavía no empezaste.';
  const futuras = Object.values(c?.puntos || {}).map((x) => x.vence).sort();
  $('#repaso-texto').textContent = vencen.length ? `Para repasar hoy: ${vencen.map((p) => `«${titulo(p)}»`).join(', ')}.` : futuras.length ? `Próximo repaso: ${futuras[0].split('-').reverse().slice(0, 2).join('/')}.` : '';
  $('#ir-practicar').textContent = vencen.length ? 'Repasar ahora' : v.length || total ? 'Ir a practicar' : 'Empezar por la primera rama';
}

/* ---------- Respuesta y explicación ---------- */
function explicacion(bien, titular, texto, frase, es) {
  const caja = nodo('div', { className: 'devolucion ' + (bien ? 'bien' : 'mal') }, nodo('p', { className: 'veredicto' }, icono(bien ? 'bien' : 'mal'), titular));
  for (const t of texto) if (t) caja.append(conEnfasis(t));
  if (frase) caja.append(nodo('div', { className: 'frase' }, nodo('p', { className: 'en', lang: 'en' }, frase),
    nodo('p', { className: 'pron' }, nodo('span', { className: 'oculto' }, 'Se pronuncia: '), M.pronunciar(C, frase).texto), es ? nodo('p', { className: 'es' }, es) : null));
  return caja;
}
function opciones(nombre, lista, leyenda) {
  return nodo('fieldset', { className: 'opciones' }, nodo('legend', { className: 'oculto' }, leyenda),
    ...lista.map((o) => nodo('label', {}, nodo('input', { type: 'radio', name: nombre, value: o }), nodo('span', { lang: 'en' }, o))));
}
const consigna = (q) => nodo('p', { className: 'consigna', lang: 'en' }, ...q.split('___').flatMap((t, i) => (i ? [nodo('span', { className: 'hueco' }, nodo('span', { className: 'oculto', lang: 'es' }, 'espacio para completar')), t] : [t])));

/* ---------- Pregunta guiada de cada rama: se puede reintentar y cada opción explica por qué ---------- */
for (const r of C.ramas) {
  const g = r.guiada, salida = nodo('div', { role: 'status' });
  const lista = opciones('g-' + r.punto, M.mezclar(Object.keys(g.ops)), 'Elegí la opción correcta');
  const form = nodo('form', { onsubmit: (e) => {
    e.preventDefault();
    const dada = new FormData(form).get('g-' + r.punto);
    if (!dada) { salida.replaceChildren(nodo('p', { className: 'nota' }, 'Elegí una opción.')); return; }
    const bien = dada === g.ok;
    salida.replaceChildren(explicacion(bien, bien ? 'Bien' : 'Todavía no', [g.ops[dada], bien ? '' : 'Probá con otra opción.'], bien ? g.frase : '', bien ? g.trad || g.es : ''));
    if (!bien) return;
    guardar((c) => { c.ramas[r.punto] ??= M.hoy(); });
    const sig = PUNTOS[PUNTOS.indexOf(r.punto) + 1];
    salida.append(boton(sig ? `Seguir con «${titulo(sig)}»` : 'Ir a practicar', () => {
      if (!sig) { menu(); $('#t-practicar').focus(); $('#practicar').scrollIntoView(); return; }
      const d = $(`[data-punto="${sig}"] details`); d.open = true; $('summary', d).focus(); d.scrollIntoView();
    }, 'boton'));
    if (!tanda) menu();
  } }, nodo('p', { className: 'pregunta' }, 'Comprobá: ', nodo('span', {}, g.es)), g.q ? consigna(g.q) : null, lista, nodo('button', { className: 'boton', type: 'submit' }, 'Comprobar'), salida);
  $(`[data-guiada="${r.punto}"]`).append(form);
}

const primera = () => { const s = $('.rama summary'); s.parentElement.open = true; s.focus({ preventScroll: true }); s.closest('.rama').scrollIntoView(); };

/* ---------- Práctica por tandas ---------- */
const lugar = $('#tanda');
let tanda = null;
function empezar(puntos, porPunto, repaso = false) {
  tanda = { items: M.armarTanda(C.ejercicios, puntos, estado(), porPunto), i: 0, bien: 0, fallas: new Set(), repaso };
  preguntar();
}
function menu() {
  tanda = null;
  const v = vistas(), vencen = M.vencidos(estado(), M.hoy());
  const partes = [];
  if (vencen.length) partes.push(nodo('p', {}, `Hoy toca repasar: ${vencen.map((p) => `«${titulo(p)}»`).join(', ')}.`), boton('Empezar el repaso', () => empezar(vencen, 2, true)));
  if (v.length) partes.push(nodo('p', {}, v.length === PUNTOS.length ? 'Las preguntas son distintas de las que ya viste. Si fallás una, te explicamos por qué.' : `Entran solo las ramas que ya viste: ${v.map((p) => `«${titulo(p)}»`).join(', ')}.`),
    boton(`Practicar ${plural(Math.min(C.ejercicios.length, v.length * (v.length > 3 ? 2 : 3)), 'pregunta', 'preguntas')}`, () => empezar(v, v.length > 3 ? 2 : 3), vencen.length ? 'boton' : undefined));
  else if (!vencen.length) partes.push(nodo('p', {}, 'La práctica se arma con las ramas que ya viste. Leé la primera y respondé su pregunta para empezar.'), boton('Ir a la primera rama', primera));
  if (v.length < PUNTOS.length) partes.push(boton('Ya conozco el tema, practicar todo', () => empezar(PUNTOS, 2), 'enlace'));
  lugar.replaceChildren(nodo('div', { className: 'tanda-menu' }, ...partes));
}
const TAREA = { elegir: 'Elegí la opción correcta', escribir: 'Completá en inglés', ordenar: 'Armá la frase en orden' };

function preguntar() {
  const { items, i } = tanda, e = items[i];
  const cabeza = nodo('p', { className: 'cuenta', tabIndex: -1 }, `Pregunta ${i + 1} de ${items.length}`, nodo('span', {}, titulo(e.punto)));
  const barra = nodo('progress', { max: items.length, value: i }); barra.setAttribute('aria-label', 'Avance de la tanda');
  const salida = nodo('div', { role: 'status' });
  const comprobar = nodo('button', { className: 'boton principal', type: 'submit' }, 'Comprobar');
  let leer, control, cerrar;
  if (e.tipo === 'elegir') {
    control = opciones('r', M.mezclar(e.ops), TAREA.elegir);
    leer = () => new FormData(form).get('r') || ''; cerrar = () => { control.disabled = true; };
  } else if (e.tipo === 'escribir') {
    const campo = nodo('input', { type: 'text', id: 'respuesta', className: 'respuesta', lang: 'en', autocomplete: 'off', spellcheck: false, maxLength: 120, enterKeyHint: 'done' });
    campo.setAttribute('autocapitalize', 'off'); campo.setAttribute('autocorrect', 'off');
    control = nodo('div', { className: 'campo-respuesta' }, nodo('label', { htmlFor: 'respuesta' }, 'Tu respuesta'), campo);
    leer = () => campo.value; cerrar = () => { campo.readOnly = true; };
  } else {
    const palabras = e.ok[0].replace(/[.?]$/, '').split(' '), puestas = [];
    let orden; do { orden = M.mezclar(palabras.map((_, k) => k)); } while (orden.every((k, n) => k === n));
    const arriba = nodo('div', { className: 'armada', role: 'group' }), abajo = nodo('div', { className: 'fichas', role: 'group' });
    arriba.setAttribute('aria-label', 'Tu frase. Tocá una palabra para sacarla'); abajo.setAttribute('aria-label', 'Palabras disponibles');
    let cerrada = false;
    const dibujar = (foco) => {
      const f = (k, alTocar) => nodo('button', { type: 'button', lang: 'en', onclick: alTocar, disabled: cerrada }, palabras[k]);
      arriba.replaceChildren(...(puestas.length ? puestas.map((k, n) => f(k, () => { puestas.splice(n, 1); dibujar('abajo'); })) : [nodo('span', {}, 'Tocá las palabras en orden')]));
      abajo.replaceChildren(...orden.filter((k) => !puestas.includes(k)).map((k) => f(k, () => { puestas.push(k); dibujar('abajo'); })));
      if (foco) ($('button', abajo) || comprobar).focus({ preventScroll: true });
    };
    dibujar();
    control = nodo('div', {}, arriba, abajo);
    leer = () => puestas.map((k) => palabras[k]).join(' '); cerrar = () => { cerrada = true; dibujar(); };
  }
  const form = nodo('form', { className: 'pregunta-tanda', onsubmit: (ev) => {
    ev.preventDefault();
    if (comprobar.hidden) return;
    const dada = leer(), r = M.corregir(e, dada);
    if (r.r === 'vacio' || r.r === 'casi') { salida.replaceChildren(nodo('p', { className: 'nota' + (r.r === 'casi' ? ' casi' : '') }, ...(e.tipo === 'ordenar' && r.r === 'vacio' ? ['Tocá las palabras para armar la frase.'] : conEnfasis(r.texto).childNodes))); return; }
    const bien = r.r === 'bien';
    cerrar(); comprobar.hidden = true;
    if (bien) tanda.bien++; else tanda.fallas.add(e.punto);
    guardar((c) => M.anotar(c, e, bien, M.hoy()));
    const caja = explicacion(bien, bien ? 'Bien' : 'No es así', [!bien && dada ? `Tu respuesta: ${dada.replace(/[<>]/g, '')}` : '', r.texto, r.texto && !bien ? '' : e.porque], e.frase, '');
    const ultimo = i + 1 === items.length;
    const seguir = boton(ultimo ? 'Ver el resultado' : 'Siguiente', () => { if (ultimo) terminar(); else { tanda.i++; preguntar(); } });
    salida.replaceChildren(caja, seguir);
    barra.value = i + 1;
    seguir.focus({ preventScroll: true });
    seguir.scrollIntoView({ block: 'nearest' });
  } }, nodo('p', { className: 'pregunta' }, `${e.pide || TAREA[e.tipo]}: `, nodo('span', {}, e.es)), e.q ? consigna(e.q) : null, control, comprobar, salida);
  lugar.replaceChildren(nodo('div', { className: 'tanda' }, cabeza, barra, form, boton('Terminar acá', () => { if (tanda.i || tanda.bien || tanda.fallas.size) terminar(); else { menu(); $('#t-practicar').focus(); } }, 'enlace')));
  cabeza.focus({ preventScroll: true });
  $('#practicar').scrollIntoView();
}
function terminar() {
  const { bien, fallas, repaso, i, items } = tanda, hechas = Math.min(items.length, i + (comprobada() ? 1 : 0));
  tanda = null;
  const mal = [...fallas];
  const cabeza = nodo('p', { className: 'resultado-tanda', tabIndex: -1 }, `${bien} de ${hechas} bien`);
  lugar.replaceChildren(nodo('div', { className: 'tanda-menu' }, cabeza,
    nodo('p', {}, mal.length ? `Para reforzar: ${mal.map((p) => `«${titulo(p)}»`).join(', ')}. Mañana vuelven en el repaso.` : repaso ? 'Repaso al día. Las próximas preguntas llegan más adelante.' : 'Salió todo bien. Te avisamos acá cuando toque repasar.'),
    mal.length ? boton('Practicar lo que falló', () => empezar(mal, 2)) : null,
    ...mal.map((p) => boton(`Releer «${titulo(p)}»`, () => { const d = $(`[data-punto="${p}"] details`); d.open = true; $('summary', d).focus(); d.scrollIntoView(); }, 'boton')),
    boton('Volver a la práctica', () => { menu(); $('#t-practicar').focus(); }, 'enlace')));
  cabeza.focus({ preventScroll: true });
  $('#practicar').scrollIntoView();
}
const comprobada = () => !!$('.pregunta-tanda .devolucion');

/* ---------- Escritura propia ---------- */
function cargarTextos() { const t = estado()?.textos || {}; for (const e of C.escribir) { const a = $('#' + e.id); if (a !== document.activeElement) a.value = t[e.id] || ''; } }
for (const e of C.escribir) {
  const area = $('#' + e.id), nota = $(`[data-guardado="${e.id}"]`); let espera = 0;
  const ya = () => {
    if (!espera) return;
    clearTimeout(espera); espera = 0;
    nota.textContent = guardar((c) => { if (area.value) c.textos[e.id] = area.value; else delete c.textos[e.id]; }) ? 'Guardado en este navegador.' : 'Sin guardar.';
  };
  area.addEventListener('input', () => { nota.textContent = ''; clearTimeout(espera); espera = setTimeout(ya, 600); });
  area.addEventListener('blur', ya);
  addEventListener('pagehide', ya);
}

/* ---------- Copia del progreso ---------- */
const anotarCopia = () => { try { almacen.setItem(M.CLAVE_COPIA, M.hoy()); } catch { /* volverá a recordarlo */ } $('#recordar').hidden = true; };
$('#recordar-si').addEventListener('click', () => { $('#exportar').click(); $('#ir-practicar').focus({ preventScroll: true }); });
$('#recordar-no').addEventListener('click', () => { anotarCopia(); $('#ir-practicar').focus({ preventScroll: true }); });
$('#exportar').addEventListener('click', () => {
  let texto;
  try { texto = M.crearRespaldo(almacen, M.hoy()); } catch { avisar(DANADO); return; }
  const url = URL.createObjectURL(new Blob([texto], { type: 'application/json' }));
  nodo('a', { href: url, download: `english-maps-trainer-progreso-${M.hoy()}.json` }).click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  anotarCopia();
  avisar('Copia descargada.');
});
const confirmar = $('#confirmar'), archivo = $('#importar');
archivo.addEventListener('change', async () => {
  const f = archivo.files[0]; archivo.value = '';
  confirmar.hidden = true;
  if (!f) return;
  let r;
  try { if (f.size > 1e6) throw new Error('tamaño'); r = M.leerRespaldo(await f.text()); } catch { avisar('Ese archivo no es una copia válida de English Maps. No cambiamos nada.'); return; }
  let actual = 'un progreso dañado';
  try { actual = M.resumir(M.leerRespaldo(M.crearRespaldo(almacen, M.hoy()))); } catch { /* queda el texto de arriba */ }
  const cerrar = () => { confirmar.hidden = true; $('#exportar').focus(); };
  confirmar.replaceChildren(nodo('p', {}, `Copia del ${r.fecha.split('-').reverse().join('/')}: ${M.resumir(r)}.`), nodo('p', {}, `Reemplaza lo que hay ahora: ${actual}. No se puede deshacer.`),
    boton('Reemplazar mi progreso', () => {
      try { M.restaurar(almacen, r); } catch { avisar('No se pudo guardar la copia. Tu progreso anterior sigue igual.'); return; }
      cerrar(); anotarCopia(); pintar(); cargarTextos(); menu(); avisar('Progreso reemplazado.');
    }), boton('Cancelar', cerrar, 'boton'));
  confirmar.hidden = false; confirmar.focus();
});

$('#ir-practicar').addEventListener('click', (e) => {
  e.preventDefault();
  const vencen = M.vencidos(estado(), M.hoy());
  if (vencen.length && !tanda) empezar(vencen, 2, true);
  else if (!vistas().length && !Object.keys(estado()?.puntos || {}).length) primera();
  else { $('#t-practicar').focus({ preventScroll: true }); $('#practicar').scrollIntoView(); }
});
const refrescar = () => { pintar(); cargarTextos(); if (!tanda) menu(); };
addEventListener('storage', refrescar);
addEventListener('pageshow', (e) => { if (e.persisted) refrescar(); });
// En el celular, el avance va arriba solo si ya hay algo que contar. Se decide al abrir, para que la página no salte después.
raiz.classList.toggle('empezada', M.leer(almacen) === null || !!estado());
refrescar();
if (!M.leer(almacen)) avisar(DANADO);
$('#recordar').hidden = !M.tocaCopia(almacen, M.hoy()); // solo al abrir, para que la página no salte mientras se practica
raiz.dataset.lista = 'si';
const copiar = () => guardarClases([id]).catch(() => { /* sin copia para usar sin internet, la clase funciona igual */ });
copiar();
navigator.serviceWorker?.addEventListener('controllerchange', copiar); // recién publicada, la versión anterior no puede guardar la clase nueva
