// Portada de la app de práctica: propone por dónde seguir, muestra el avance y guarda niveles para usar sin internet.
import { hoy, leer, recibir, soloRamas, vencidos } from './motor.js';
import { guardadas, guardarClases, listo } from './sin-red.js';

const $ = (s, el = document) => el.querySelector(s);
const almacen = (() => { try { return localStorage; } catch { return { getItem: () => null, setItem() { throw new Error('bloqueado'); } }; } })();
const clases = [...document.querySelectorAll('[data-practica]')], niveles = [...document.querySelectorAll('.nivel-clases')];
const deNivel = (d) => [...d.querySelectorAll('[data-practica]')];

function pintar() {
  const p = leer(almacen);
  const datos = clases.map((a) => {
    const puntos = a.dataset.ramas.split(' '), total = puntos.length, c = soloRamas(p?.clases[a.dataset.practica], puntos), repasar = vencidos(c, hoy()).length;
    const vistas = Object.keys(c?.ramas || {}).length, empezada = vistas > 0 || Object.keys(c?.puntos || {}).length > 0;
    const estado = repasar ? `${repasar} ${repasar === 1 ? 'rama' : 'ramas'} para repasar hoy` : vistas >= total ? 'Todas las ramas vistas' : vistas ? `${vistas} de ${total} ramas vistas` : 'Sin empezar';
    $('.estado', a).textContent = estado;
    a.classList.toggle('repasar', repasar > 0);
    return { a, repasar, estado, completa: vistas >= total, empezada };
  });
  // Primero lo que toca repasar, después lo que quedó a medias y al final la próxima sin empezar.
  const x = datos.find((d) => d.repasar) || datos.find((d) => d.empezada && !d.completa) || datos.find((d) => !d.completa);
  $('.seguir').hidden = !x;
  if (x) {
    const tarjeta = $('.actual');
    $('#t-seguir').textContent = x.repasar ? 'Hoy toca repasar' : datos.some((d) => d.empezada) ? 'Seguí con esta clase' : 'Empezá por acá';
    tarjeta.href = x.a.pathname;
    tarjeta.className = `actual ${x.a.dataset.practica.slice(0, 2)}${x.repasar ? ' repasar' : ''}`;
    $('strong', tarjeta).textContent = $('strong', x.a).textContent;
    $('.detalle', tarjeta).textContent = x.a.dataset.bajada;
    $('.estado', tarjeta).textContent = x.estado;
  }
  for (const d of niveles) {
    const suyas = datos.filter(({ a }) => d.contains(a)), n = suyas.filter((s) => s.completa).length, r = suyas.filter((s) => s.repasar).length;
    $('.nivel-nombre small', d).textContent = `${suyas.length} ${suyas.length === 1 ? 'clase' : 'clases'}${n ? `, ${n} ${n === 1 ? 'completa' : 'completas'}` : ''}${r ? `, ${r} para repasar` : ''}`;
  }
}

/* ---------- Clases guardadas ---------- */
async function pintarGuardadas() {
  const hay = new Set(await guardadas(clases.map((a) => a.dataset.practica)));
  for (const a of clases) $('.guardada', a).hidden = !hay.has(a.dataset.practica);
  for (const d of niveles) {
    const boton = $('.guardar-nivel button', d), nota = $('.guardar-nivel .nota', d), ids = deNivel(d).map((a) => a.dataset.practica), n = ids.filter((id) => hay.has(id)).length;
    if (boton.disabled) continue; // está guardando: el resultado lo escribe él
    boton.hidden = n === ids.length;
    nota.textContent = n === ids.length ? 'Nivel guardado: todas sus clases abren sin internet.' : `Para usar sin internet ${ids.length === 1 ? 'la clase' : `las ${ids.length} clases`}. ${n ? `Ya hay ${n} ${n === 1 ? 'guardada' : 'guardadas'}.` : 'Las que abras se guardan solas.'}`;
  }
}
for (const d of niveles) {
  const boton = $('.guardar-nivel button', d), nota = $('.guardar-nivel .nota', d);
  boton.addEventListener('click', async () => {
    boton.disabled = true; $('span', boton).textContent = 'Guardando…';
    let falla = '';
    try { await guardarClases(deNivel(d).map((a) => a.dataset.practica)); } catch (e) {
      falla = e.message === 'QuotaExceededError' ? 'No queda espacio para guardar el nivel. Liberá espacio y probá de nuevo.' : 'No se pudo guardar todo el nivel. Revisá la conexión y probá de nuevo.';
    }
    const conFoco = document.activeElement === boton || document.activeElement === document.body;
    boton.disabled = false; $('span', boton).textContent = 'Guardar este nivel';
    await pintarGuardadas();
    if (falla) nota.textContent = falla;
    else if (conFoco) $('summary', d).focus({ preventScroll: true }); // el botón desaparece y el foco no puede quedar en la nada
  });
}

const LLEGA = '#progreso=';
if (location.hash.startsWith(LLEGA)) {
  try { recibir(almacen, decodeURIComponent(location.hash.slice(LLEGA.length))); } catch {
    $('#aviso').textContent = 'No se pudo traer tu progreso anterior. Sigue guardado en la dirección vieja.';
  }
  history.replaceState(null, '', location.pathname);
}
/** Al volver de una clase (/#A1), su nivel aparece abierto. */
const abrirNivel = () => { const d = niveles.find((n) => '#' + n.id === location.hash); if (d) { d.open = true; d.scrollIntoView(); } };
addEventListener('hashchange', abrirNivel);
addEventListener('storage', pintar);
addEventListener('pageshow', (e) => { if (e.persisted) { pintar(); pintarGuardadas(); } });
pintar();
abrirNivel();
pintarGuardadas();
listo.then(() => { for (const g of document.querySelectorAll('.guardar-nivel')) g.hidden = false; return pintarGuardadas(); });
