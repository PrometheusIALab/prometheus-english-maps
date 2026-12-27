// Portada de la app de práctica: muestra por dónde va cada tema.
import { hoy, leer, vencidos } from './motor.js';

const almacen = (() => { try { return localStorage; } catch { return { getItem: () => null }; } })();
function pintar() {
  const p = leer(almacen);
  for (const a of document.querySelectorAll('[data-practica]')) {
    const c = p?.clases[a.dataset.practica], n = vencidos(c, hoy()).length, vistas = Object.keys(c?.ramas || {}).length, total = Number(a.dataset.ramas);
    a.querySelector('.estado').textContent = n ? `${n} ${n === 1 ? 'rama' : 'ramas'} para repasar hoy` : vistas >= total ? 'Todas las ramas vistas' : vistas ? `${vistas} de ${total} ramas vistas` : 'Sin empezar';
    a.classList.toggle('repasar', n > 0);
  }
}
addEventListener('storage', pintar);
addEventListener('pageshow', (e) => { if (e.persisted) pintar(); });
pintar();
