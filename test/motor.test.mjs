import test from 'node:test';
import assert from 'node:assert/strict';
import C from '../src/clases/A1-02.js';
import GOT from '../src/clases/A1-03.js';
import * as M from '../src/motor.js';

const item = (id) => C.ejercicios.find((e) => e.id === id);
const r = (id, t) => M.corregir(item(id), t).r;
const caja = (datos = {}) => ({ datos, getItem(k) { return this.datos[k] ?? null; }, setItem(k, v) { this.datos[k] = String(v); }, removeItem(k) { delete this.datos[k]; } });

test('acepta variantes válidas: mayúsculas, apóstrofo del celular, espacios, puntuación y forma larga', () => {
  for (const [id, t] of [['n2', 'isn’t'], ['n2', "isn't"], ['n2', ' IS   not '], ['n6', "the printer isn't new"], ['n6', 'The printer is not new.'], ['p4', 'are they from Chile ?'], ['f6', "She's"], ['s2', 'It'], ['p5', 'Is the meeting at ten'], ['f3', "'re"], ['n2', "'s not"], ['t6', '’m']]) assert.equal(r(id, t), 'bien', `${id}: ${t}`);
});
test('rechaza lo incorrecto y explica los errores previstos', () => {
  for (const [id, t] of [['n2', "aren't"], ['p4', 'They are from Chile?'], ['r1', "'m"], ['t6', 'have'], ['f3', 'is'], ['s5', 'he'], ['p5', 'The meeting is at ten']]) assert.equal(r(id, t), 'mal', `${id}: ${t}`);
  assert.match(M.corregir(item('t6'), 'have').texto, /trampa/);
});
test('un apóstrofo olvidado es «casi» y una respuesta vacía no cuenta', () => {
  assert.equal(r('n2', 'isnt'), 'casi');
  assert.equal(r('f6', 'shes'), 'casi');
  assert.equal(r('n2', '  '), 'vacio');
  assert.equal(r('n2', '?!'), 'vacio');
  assert.match(M.corregir(item('p4'), 'are they from chile').texto, /signo de pregunta/);
});

test('have got: variantes, mezclas y otra forma correcta', () => {
  const g = (id, t) => M.corregir(GOT.ejercicios.find((e) => e.id === id), t);
  for (const [id, t] of [['f2', 'has'], ['f2', "'s"], ['f6', "I've got"], ['n6', "she hasn't got a car"], ['n6', 'She has not got a car.'], ['p4', 'have they got a garden?'], ['t2', "'m"], ['t6', "I'm cold and hungry"], ['o6', "don't"]]) assert.equal(g(id, t).r, 'bien', `${id}: ${t}`);
  for (const [id, t] of [['n6', "She doesn't have a car."], ['p4', 'Do they have a garden?'], ['f6', 'Ive got']]) assert.equal(g(id, t).r, 'casi', `${id}: ${t}`);
  for (const [id, t] of [['p4', 'Do they have got a garden?'], ['r1', 'have got'], ['t2', 'have'], ['n2', "haven't"], ['o6', "haven't"]]) { assert.equal(g(id, t).r, 'mal', `${id}: ${t}`); assert.ok(g(id, t).texto, id); }
});

test('repaso: el error vuelve mañana y el acierto se aleja una sola vez por día', () => {
  const c = { ramas: {}, puntos: {}, textos: {} }, f = item('f1'), p = () => c.puntos.formas;
  M.anotar(c, f, true, '2026-12-30');
  assert.deepEqual([p().nivel, p().vence], [1, '2026-12-31']);
  M.anotar(c, item('f2'), true, '2026-12-30');
  assert.deepEqual([p().nivel, p().vence], [1, '2026-12-31'], 'no avanza dos veces en el día');
  M.anotar(c, f, true, '2026-12-31');
  assert.equal(p().vence, '2027-01-03', 'cruza el año');
  M.anotar(c, f, true, '2027-01-01');
  assert.equal(p().vence, '2027-01-03', 'practicar antes no lo mueve');
  M.anotar(c, f, false, '2027-01-01');
  assert.deepEqual([p().nivel, p().vence], [0, '2027-01-02']);
  M.anotar(c, f, true, '2027-01-01');
  assert.equal(p().vence, '2027-01-02', 'acertar después de fallar no borra el repaso');
  assert.deepEqual(M.vencidos(c, '2027-01-02'), ['formas']);
  assert.deepEqual(M.vencidos(c, '2027-01-01'), []);
  for (let i = 0, d = '2027-01-02'; i < 8; i++) { M.anotar(c, f, true, d); d = p().vence; }
  assert.equal(p().nivel, 5);
});

test('la tanda usa solo las ramas pedidas y variantes no vistas antes que las repetidas', () => {
  const c = { ramas: {}, puntos: {}, textos: {} }, vistos = [];
  for (let k = 0; k < 3; k++) for (const e of M.armarTanda(C.ejercicios, ['formas', 'tener'], c, 2)) { assert.ok(['formas', 'tener'].includes(e.punto)); vistos.push(e.id); M.anotar(c, e, true, '2026-12-27'); }
  assert.equal(new Set(vistos).size, 12, 'en tres tandas no se repite ninguna');
  assert.equal(M.armarTanda(C.ejercicios, C.ramas.map((x) => x.punto), c, 2).length, 12);
});

test('guardar no pisa a otra pestaña ni toca un progreso dañado', () => {
  const a = caja();
  M.cambiar(a, 'A1-02', (c) => { c.ramas.formas = '2026-12-27'; });
  M.cambiar(a, 'A1-02', (c) => { c.textos.w1 = 'I’m Edu.'; });
  M.cambiar(a, 'A1-03', (c) => { c.ramas.uno = '2026-12-27'; });
  assert.deepEqual(M.leer(a).clases['A1-02'], { ramas: { formas: '2026-12-27' }, puntos: {}, textos: { w1: 'I’m Edu.' } });
  assert.equal(Object.keys(M.leer(a).clases).length, 2);
  for (const roto of ['{', '[]', '{"v":2,"clases":{}}', '{"v":1,"clases":{"A1-02":{}}}']) {
    const b = caja({ [M.CLAVE]: roto });
    assert.equal(M.leer(b), null);
    assert.throws(() => M.cambiar(b, 'A1-02', () => {}), /dañado/);
    assert.throws(() => M.crearRespaldo(b, '2026-12-27'), /dañado/);
    assert.equal(b.datos[M.CLAVE], roto);
  }
});

test('respaldo: ida y vuelta exacta, y rechazo de archivos ajenos o alterados', () => {
  const a = caja({ [M.CLAVE_ESTUDIADAS]: '{"B1-01":"2026-12-20"}' });
  M.cambiar(a, 'A1-02', (c) => { c.ramas.formas = '2026-12-27'; c.textos.w1 = '<b>hola</b>'; M.anotar(c, item('f1'), false, '2026-12-27'); });
  const texto = M.crearRespaldo(a, '2026-12-27'), b = caja();
  M.restaurar(b, M.leerRespaldo(texto));
  assert.deepEqual(M.leer(b), M.leer(a));
  assert.equal(b.datos[M.CLAVE_ESTUDIADAS], a.datos[M.CLAVE_ESTUDIADAS]);
  assert.equal(M.resumir(M.leerRespaldo(texto)), '1 rama vista, 1 respuesta, 1 texto, 1 ficha estudiada');
  const con = (fn) => { const x = JSON.parse(texto); fn(x); return JSON.stringify(x); };
  const p = (x) => x.practica.clases['A1-02'].puntos.formas;
  for (const malo of ['hola', '{}', 'null', con((x) => { x.app = 'otra'; }), con((x) => { x.formato = 9; }), con((x) => { x.estudiadas = { x: 1 }; }), con((x) => { p(x).bien = -1; }), con((x) => { p(x).vence = 'mañana'; }),
    con((x) => { p(x).vistos = ['<img>']; }), con((x) => { x.practica.clases['A1-02'].textos.w1 = 5; }), con((x) => { x.practica.clases.__otra = {}; }), ' '.repeat(1000001)]) assert.throws(() => M.leerRespaldo(malo), undefined, malo.slice(0, 60));
});

test('una copia sin fichas estudiadas no las menciona', () => {
  assert.equal(M.resumir({ practica: M.vacio(), estudiadas: {} }), '0 ramas vistas, 0 respuestas, 0 textos');
});

test('recibir no toca un progreso dañado', () => {
  const b = caja({ [M.CLAVE]: '{roto' });
  assert.throws(() => M.recibir(b, JSON.stringify(M.vacio())), /dañado/);
  assert.equal(b.datos[M.CLAVE], '{roto');
});

test('si la segunda escritura falla al restaurar, vuelve el progreso anterior', () => {
  const a = caja();
  M.cambiar(a, 'A1-02', (c) => { c.ramas.formas = '2026-12-01'; });
  const antes = a.datos[M.CLAVE], real = a.setItem;
  a.setItem = function (k, v) { if (k === M.CLAVE_ESTUDIADAS) throw new Error('lleno'); real.call(this, k, v); };
  assert.throws(() => M.restaurar(a, { practica: M.vacio(), estudiadas: {} }), /lleno/);
  assert.equal(a.datos[M.CLAVE], antes);
});

test('en los posesivos, el apóstrofo se explica según el caso y no con el aviso general', async () => {
  const { default: C } = await import('../src/clases/A1-10.js');
  const r = (id, t) => M.corregir(C.ejercicios.find((e) => e.id === id), t);
  assert.equal(r('e5', 'its').r, 'bien');
  assert.match(r('e5', "it's").texto, /it is/);
  assert.equal(r('v2', "brother's").r, 'mal');
  assert.match(r('v2', 'brothers').texto, /dueños/);
  assert.equal(r('v2', "brothers'").r, 'bien');
});
