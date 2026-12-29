// Comprueba una clase antes de compilar: si algo no cierra, el build se corta.
import { corregir, ID, ITEM, pronunciar, PUNTO } from '../src/motor.js';

export function comprobarClase(c) {
  const mal = (t) => { throw new Error(`${c.id}: ${t}`); };
  if (!ID.test(c.id)) mal('el ID de la clase no tiene la forma A1-02');
  const puntos = c.ramas.map((r) => r.punto);
  for (const p of puntos) if (!PUNTO.test(p)) mal(`la rama «${p}» solo puede llevar letras minúsculas sin tilde`);
  if (new Set(puntos).size !== puntos.length) mal('ramas repetidas');
  const ids = [...c.ejercicios, ...c.escribir].map((e) => e.id);
  if (new Set(ids).size !== ids.length) mal('ejercicios con ID repetido');
  for (const i of ids) if (!ITEM.test(i)) mal(`el ID «${i}» tiene que ser una letra y uno o dos números`);
  const consignas = c.ejercicios.map((e) => e.es), doble = consignas.find((t, i) => consignas.indexOf(t) !== i);
  if (doble) mal(`consigna repetida: ${doble}`);
  for (const [, en, , p] of c.dialogo.lineas) if (!puntos.includes(p)) mal(`el diálogo usa una rama que no existe: «${p}» en «${en}»`);
  for (const r of c.ramas) {
    if (!Object.hasOwn(r.guiada.ops, r.guiada.ok)) mal(`la guiada de ${r.punto} no tiene su respuesta`);
    if (c.ejercicios.filter((e) => e.punto === r.punto).length < 4) mal(`${r.punto} necesita al menos 4 variantes`);
  }
  for (const e of c.ejercicios) {
    if (!puntos.includes(e.punto)) mal(`${e.id} no pertenece a ninguna rama`);
    if (!e.es || !e.porque || !e.frase) mal(`${e.id} está incompleto`);
    for (const o of e.ok) if (corregir(e, o).r !== 'bien') mal(`${e.id} rechaza su propia respuesta: ${o}`);
    if (!['elegir', 'escribir', 'ordenar'].includes(e.tipo)) mal(`${e.id} tiene un tipo desconocido`);
    if (e.tipo === 'escribir' && !e.q?.includes('___')) mal(`${e.id} no tiene el espacio ___ para completar`);
    if (e.tipo === 'ordenar' && new Set(e.ok[0].split(' ')).size < 3) mal(`${e.id} necesita al menos tres palabras distintas para ordenar`);
    if (e.tipo === 'elegir' && (e.ok.length !== 1 || !e.ops.includes(e.ok[0]) || new Set(e.ops).size !== e.ops.length)) mal(`${e.id} tiene mal las opciones`);
    for (const m of Object.keys(e.casi || {})) if (corregir(e, m).r !== 'casi') mal(`${e.id}: «${m}» debería ser casi`);
    for (const m of Object.keys(e.errs || {})) if (corregir(e, m).texto !== e.errs[m]) mal(`${e.id}: el error previsto «${m}» no se reconoce`);
  }
  for (const e of c.escribir) if (!e.es || !e.modelo || !e.trad || !e.mirar?.length) mal(`${e.id} está incompleto`);
  // La tabla de una rama se dibuja con tres columnas: con menos, aparece una celda «undefined».
  for (const r of c.ramas) if (r.tabla && ((r.cabezas && r.cabezas.length !== 3) || r.tabla.some((f) => f.length !== 3))) mal(`la tabla de ${r.punto} necesita tres columnas`);
  const frases = [...c.ramas.flatMap((r) => [...(r.tabla || []).flatMap((f) => f.slice(0, 2)), ...r.frases.map((f) => f[0]), r.guiada.frase]),
    ...c.dialogo.lineas.map((l) => l[1]), ...c.ejercicios.map((e) => e.frase), ...c.escribir.map((e) => e.modelo), c.centro.en];
  const faltan = new Set(frases.flatMap((f) => pronunciar(c, f).faltan));
  if (faltan.size) mal('sin pronunciación: ' + [...faltan].join(', '));
  return c;
}

/** Una rama publicada no puede desaparecer ni cambiar de nombre: quien ya la hizo perdería ese avance. */
export function comprobarRamas(clases, publicadas) {
  for (const [id, puntos] of Object.entries(publicadas)) {
    const c = clases.find((x) => x.id === id);
    if (!c) throw new Error(`${id}: es una clase publicada y falta`);
    for (const p of puntos) if (!c.ramas.some((r) => r.punto === p)) throw new Error(`${id}: falta la rama publicada «${p}»`);
  }
  for (const c of clases) for (const r of c.ramas) if (!publicadas[c.id]?.includes(r.punto)) throw new Error(`${c.id}: anotá la rama «${r.punto}» en src/ramas-publicadas.json`);
}

/** Una palabra tiene que sonar igual en todas las clases. */
export function comprobarPronunciacion(clases) {
  const vistas = new Map();
  for (const c of clases) for (const par of c.pron.split(/\s+/).filter(Boolean)) {
    const [w, p] = par.split(':'), antes = vistas.get(w);
    if (antes && antes !== p) throw new Error(`${c.id}: «${w}» se pronuncia «${p}», pero otra clase dice «${antes}»`);
    vistas.set(w, p);
  }
}
