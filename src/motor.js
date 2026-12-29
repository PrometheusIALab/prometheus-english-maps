// Reglas de la práctica, sin pantalla: las usan el navegador y las pruebas de Node.
export const CLAVE = 'pem:practica:v1';
export const CLAVE_ESTUDIADAS = 'pem:progreso:v1';
export const CLAVE_COPIA = 'pem:copia:v1'; // día de la última copia, o del último «Ahora no»
const ESPERA = [1, 3, 7, 14, 30]; // días hasta el próximo repaso
/** Forma de los nombres que se guardan en el progreso. El build exige la misma a cada clase: uno distinto haría rechazar todo lo guardado. */
export const ID = /^[ABC][12]-\d\d$/, PUNTO = /^[a-z]{1,20}$/, ITEM = /^[a-z]\d{1,2}$/;
const FECHA = /^\d{4}-\d\d-\d\d$/;

export const hoy = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const sumar = (fecha, dias) => { const [a, m, d] = fecha.split('-').map(Number); return hoy(new Date(a, m - 1, d + dias)); };

/* ---------- Corrección ---------- */
const limpiar = (s) => s.normalize('NFC').replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').replace(/\s+([.,!?'])/g, '$1').trim();
const UNIDADES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const DECENAS = ',,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety'.split(',');
/** «3» vale lo mismo que «three». No toca horas (9:30), decimales ni números de tres cifras. */
const enLetras = (s) => s.replace(/(?<![\w:.,])\d{1,2}(?![\w:]|[.,]\d)/g, (d) => { const n = Number(d); return UNIDADES[n] || DECENAS[Math.floor(n / 10)] + (n % 10 ? '-' + UNIDADES[n % 10] : ''); });
const nucleo = (s) => enLetras(limpiar(s)).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[.,!?¿¡]/g, '').replace(/\s+/g, ' ').trim();
const sinApostrofo = (s) => nucleo(s).replace(/'/g, '');

/** Devuelve r: 'bien', 'casi' (se puede corregir sin que cuente), 'mal' o 'vacio'; y un texto cuando hace falta. */
export function corregir(item, respuesta) {
  if (!nucleo(respuesta)) return { r: 'vacio', texto: item.tipo === 'elegir' ? 'Elegí una opción.' : 'Escribí tu respuesta antes de comprobar.' };
  if (item.tipo === 'elegir') return { r: item.ok.includes(respuesta) ? 'bien' : 'mal' };
  const n = nucleo(respuesta), valida = item.ok.find((o) => nucleo(o) === n);
  if (valida) {
    // «letras: true» es para los ejercicios que piden escribir el número en palabras.
    if (item.letras && /\d/.test(respuesta)) return { r: 'casi', texto: 'El número está bien. Escribilo con letras.' };
    if (item.tipo === 'ordenar') return { r: 'bien' };
    const avisos = [];
    if (/(^|\s)i(?=\s|'|$)/.test(limpiar(respuesta))) avisos.push('La I de «yo» va siempre en mayúscula.');
    if (valida.endsWith('?') && !limpiar(respuesta).endsWith('?')) avisos.push('Acordate del signo de pregunta al final.');
    return { r: 'bien', texto: avisos.join(' ') };
  }
  if (item.tipo === 'escribir') {
    for (const [otra, texto] of Object.entries(item.casi || {})) if (nucleo(otra) === n) return { r: 'casi', texto };
    for (const [mala, texto] of Object.entries(item.errs || {})) if (nucleo(mala) === n) return { r: 'mal', texto };
    // Va último: primero, lo que cada ejercicio explica (its / it’s, brothers’ / brother’s).
    if (item.ok.some((o) => sinApostrofo(o) === sinApostrofo(respuesta))) return { r: 'casi', texto: 'Casi. Revisá el apóstrofo: marca dónde falta una letra.' };
  }
  return { r: 'mal' };
}

/* ---------- Pronunciación escrita ---------- */
const tablas = new WeakMap();
export function pronunciar(clase, frase) {
  if (!tablas.has(clase)) tablas.set(clase, new Map(clase.pron.split(/\s+/).filter(Boolean).map((p) => { const i = p.indexOf(':'); return [p.slice(0, i), p.slice(i + 1)]; })));
  const t = tablas.get(clase), faltan = [];
  const palabras = limpiar(frase).match(/[\p{L}']+/gu) || [];
  let i = 0;
  const texto = limpiar(frase).replace(/[\p{L}']+/gu, (w) => {
    const k = w.toLowerCase(), sig = palabras[++i];
    if (!t.has(k)) { faltan.push(w); return w; }
    // «used to» (costumbre del pasado) suena «iúst tu», distinto de used «usé» (iusd).
    const dicho = k === 'the' && /^[aeiou]/i.test(sig || '') ? 'di' : k === 'used' && /^to$/i.test(sig || '') ? 'iúst' : t.get(k);
    return /^\p{Lu}/u.test(w) && !/^i(?:'|$)/.test(k) ? dicho[0].toUpperCase() + dicho.slice(1) : dicho;
  });
  return { texto: texto.replace(/(^|[.!?]\s+)(\p{L})/gu, (_, a, b) => a + b.toUpperCase()), faltan };
}

/* ---------- Progreso ---------- */
export const vacio = () => ({ v: 1, clases: {} });
const nuevaClase = () => ({ ramas: {}, puntos: {}, textos: {} });
const objeto = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);

/** Copia solo lo conocido y comprobado. Lanza un error si algo no tiene la forma esperada. */
export function validar(p) {
  const mal = (que) => { throw new Error('formato: ' + que); };
  if (!objeto(p) || p.v !== 1 || !objeto(p.clases)) mal('raíz');
  const out = vacio();
  for (const [id, c] of Object.entries(p.clases)) {
    if (!ID.test(id) || !objeto(c) || !objeto(c.ramas) || !objeto(c.puntos) || !objeto(c.textos)) mal('clase');
    const n = out.clases[id] = nuevaClase();
    for (const [k, f] of Object.entries(c.ramas)) { if (!PUNTO.test(k) || !FECHA.test(f)) mal('rama'); n.ramas[k] = f; }
    for (const [k, x] of Object.entries(c.puntos)) {
      if (!PUNTO.test(k) || !objeto(x) || ![x.bien, x.mal].every((v) => Number.isInteger(v) && v >= 0 && v < 1e6)
        || !Number.isInteger(x.nivel) || x.nivel < 0 || x.nivel > ESPERA.length || !FECHA.test(x.dia) || !FECHA.test(x.vence)
        || !Array.isArray(x.vistos) || x.vistos.length > 60 || !x.vistos.every((v) => typeof v === 'string' && ITEM.test(v))) mal('punto');
      n.puntos[k] = { bien: x.bien, mal: x.mal, nivel: x.nivel, dia: x.dia, vence: x.vence, vistos: [...x.vistos] };
    }
    for (const [k, t] of Object.entries(c.textos)) { if (!ITEM.test(k) || typeof t !== 'string' || t.length > 2000) mal('texto'); n.textos[k] = t; }
  }
  return out;
}

/** null significa «hay datos, pero están dañados»: no se tocan. */
export function leer(almacen) {
  let crudo;
  try { crudo = almacen.getItem(CLAVE); } catch { return vacio(); }
  if (!crudo) return vacio();
  try { return validar(JSON.parse(crudo)); } catch { return null; }
}

/**
 * Para escribir: si el navegador no deja leer lo guardado, corta con «lectura» en lugar de partir de cero,
 * porque escribir encima borraría el progreso que no se pudo leer. Si está dañado, corta con «dañado».
 */
function leerParaEscribir(almacen) {
  let crudo;
  try { crudo = almacen.getItem(CLAVE); } catch { throw new Error('lectura'); }
  if (!crudo) return vacio();
  try { return validar(JSON.parse(crudo)); } catch { throw new Error('dañado'); }
}

/** Relee, cambia solo lo suyo y escribe: así no pisa lo que guardó otra pestaña. */
export function cambiar(almacen, id, fn) {
  const p = leerParaEscribir(almacen);
  fn(p.clases[id] ??= nuevaClase());
  almacen.setItem(CLAVE, JSON.stringify(p));
  return p;
}

/** Un error vuelve mañana. Un acierto aleja el repaso, pero solo si tocaba y una vez por día. */
export function anotar(clase, item, bien, dia) {
  const x = clase.puntos[item.punto] ??= { bien: 0, mal: 0, nivel: 0, dia: '2000-01-01', vence: dia, vistos: [] };
  x[bien ? 'bien' : 'mal']++;
  x.vistos = [...x.vistos.filter((v) => v !== item.id), item.id];
  if (!bien) Object.assign(x, { nivel: 0, vence: sumar(dia, 1), dia });
  else if (x.vence <= dia && x.dia !== dia) Object.assign(x, { vence: sumar(dia, ESPERA[Math.min(x.nivel, ESPERA.length - 1)]), nivel: Math.min(x.nivel + 1, ESPERA.length), dia });
}

/** Lo guardado de las ramas que la clase tiene hoy. Una que se quitó o cambió de nombre se ignora, pero no se borra. */
export const soloRamas = (clase, puntos) => {
  if (!clase) return clase;
  const de = (o) => Object.fromEntries(Object.entries(o).filter(([k]) => puntos.includes(k)));
  return { ...clase, ramas: de(clase.ramas), puntos: de(clase.puntos) };
};

export const vencidos = (clase, dia) => Object.entries(clase?.puntos || {}).filter(([, x]) => x.vence <= dia).map(([k]) => k);

export const mezclar = (lista, azar = Math.random) => {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

/** Elige variantes: primero las que no se vieron, después las más viejas. Alterna las ramas. */
export function armarTanda(ejercicios, puntos, clase, porPunto, azar = Math.random) {
  const grupos = mezclar(puntos, azar).map((p) => {
    const vistos = clase?.puntos[p]?.vistos || [];
    return mezclar(ejercicios.filter((e) => e.punto === p), azar).sort((a, b) => vistos.indexOf(a.id) - vistos.indexOf(b.id)).slice(0, porPunto);
  });
  return Array.from({ length: porPunto }, (_, i) => grupos.map((g) => g[i])).flat().filter(Boolean);
}

/** Suma el progreso que llega de la dirección vieja. Si una clase ya tiene avance acá, gana el de acá. */
export function recibir(almacen, texto) {
  const viejo = validar(JSON.parse(texto)), p = leerParaEscribir(almacen);
  almacen.setItem(CLAVE, JSON.stringify({ ...p, clases: { ...viejo.clases, ...p.clases } }));
}

/* ---------- Respaldo ---------- */
const validarEstudiadas = (e) => {
  if (!objeto(e) || !Object.entries(e).every(([k, f]) => ID.test(k) && FECHA.test(f))) throw new Error('formato: estudiadas');
  return { ...e };
};
export function crearRespaldo(almacen, dia) {
  const practica = leerParaEscribir(almacen); // una copia vacía por no poder leer engañaría al restaurarla
  let estudiadas;
  try { estudiadas = validarEstudiadas(JSON.parse(almacen.getItem(CLAVE_ESTUDIADAS) || '{}')); } catch { throw new Error('dañado'); }
  return JSON.stringify({ app: 'prometheus-english-maps', formato: 1, fecha: dia, estudiadas, practica }, null, 1);
}
/** Conviene recordar la copia cuando ya hay bastante para perder y pasó un mes desde la última. */
export function tocaCopia(almacen, dia) {
  const p = leer(almacen);
  if (!p) return false;
  const respuestas = Object.values(p.clases).flatMap((c) => Object.values(c.puntos)).reduce((n, x) => n + x.bien + x.mal, 0);
  let ultima;
  try { ultima = almacen.getItem(CLAVE_COPIA); } catch { return false; }
  return respuestas >= 30 && !(FECHA.test(ultima) && sumar(ultima, 30) > dia);
}
export function leerRespaldo(texto) {
  if (texto.length > 1e6) throw new Error('formato: tamaño');
  const r = JSON.parse(texto);
  if (!objeto(r) || r.app !== 'prometheus-english-maps' || r.formato !== 1 || !FECHA.test(r.fecha)) throw new Error('formato: no es un respaldo');
  return { fecha: r.fecha, estudiadas: validarEstudiadas(r.estudiadas), practica: validar(r.practica) };
}
/** Reemplaza las dos partes o ninguna. */
export function restaurar(almacen, r) {
  const antes = almacen.getItem(CLAVE);
  almacen.setItem(CLAVE, JSON.stringify(r.practica));
  try { almacen.setItem(CLAVE_ESTUDIADAS, JSON.stringify(r.estudiadas)); } catch (e) {
    if (antes === null) almacen.removeItem(CLAVE); else almacen.setItem(CLAVE, antes);
    throw e;
  }
}
export const resumir = (r) => {
  const clases = Object.values(r.practica.clases), p = clases.flatMap((c) => Object.values(c.puntos));
  const s = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  const fichas = Object.keys(r.estudiadas).length; // solo las traen las copias hechas antes de separar los sitios
  return [s(clases.reduce((n, c) => n + Object.keys(c.ramas).length, 0), 'rama vista', 'ramas vistas'), s(p.reduce((n, x) => n + x.bien + x.mal, 0), 'respuesta', 'respuestas'),
    s(clases.reduce((n, c) => n + Object.values(c.textos).filter(Boolean).length, 0), 'texto', 'textos'), ...(fichas ? [s(fichas, 'ficha estudiada', 'fichas estudiadas')] : [])].join(', ');
};
