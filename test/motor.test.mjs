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

test('si el navegador no deja leer, no escribe encima del progreso (agenda #55)', () => {
  const guardado = JSON.stringify({ v: 1, clases: { 'A1-02': { ramas: { formas: '2026-12-01' }, puntos: {}, textos: {} } } });
  const b = caja({ [M.CLAVE]: guardado });
  b.getItem = () => { throw new Error('SecurityError'); };
  assert.throws(() => M.cambiar(b, 'A1-02', (c) => { c.ramas.negativa = '2026-12-29'; }), /lectura/);
  assert.throws(() => M.recibir(b, JSON.stringify(M.vacio())), /lectura/);
  assert.throws(() => M.crearRespaldo(b, '2026-12-29'), /lectura/);
  assert.equal(b.datos[M.CLAVE], guardado);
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

const clases = Object.fromEntries(await Promise.all(['A1-04', 'A1-05', 'A1-06', 'A1-07', 'A1-08', 'A1-11', 'A1-14', 'A1-16'].map(async (id) => [id, (await import(`../src/clases/${id}.js`)).default])));
test('otra respuesta correcta nunca se marca como error', () => {
  const g = (clase, id, t) => M.corregir(clases[clase].ejercicios.find((e) => e.id === id), t).r;
  for (const [c, id, t] of [['A1-05', 'n3', 'On Mondays We don’t work'], ['A1-06', 'v5', '3 times'], ['A1-08', 'f4', 'At two We have lunch'], ['A1-11', 'v5', 'There are 2 boxes here.'], ['A1-11', 'p5', 'are not any'], ['A1-14', 'a4', 'My dad is now driving']]) assert.equal(g(c, id, t), 'bien', `${c} ${id}: ${t}`);
  for (const [c, id, t] of [['A1-04', 'u4', 'have'], ['A1-04', 'l6', 'ends'], ['A1-06', 'n2', 'has'], ['A1-07', 's5', 'large dogs'], ['A1-16', 'a2', 'large house'], ['A1-16', 'p2', 'large tables'], ['A1-16', 's5', 'large']]) assert.equal(g(c, id, t), 'casi', `${c} ${id}: ${t}`);
  assert.equal(g('A1-06', 'v5', '4 times'), 'mal');
});
test('las cifras valen como palabras, salvo que el ejercicio pida letras; horas y decimales no se tocan', () => {
  const e = (ok, mas) => ({ tipo: 'escribir', ok: [ok], ...mas });
  for (const [ok, t] of [['two', '2'], ['twenty-one', '21'], ['zero', '0'], ['forty', '40'], ['I’m thirty.', 'I’m 30.'], ['ninety-nine cars', '99 cars']]) assert.equal(M.corregir(e(ok), t).r, 'bien', t);
  assert.equal(M.corregir(e('at 9:30'), 'at 9:30').r, 'bien');
  assert.equal(M.corregir(e('at nine:thirty'), 'at 9:30').r, 'mal');
  assert.equal(M.corregir(e('one hundred'), '100').r, 'mal');
  assert.equal(M.corregir(e('thirteen', { letras: true }), '13').r, 'casi');
  assert.equal(M.corregir(e('thirteen', { letras: true }), 'thirteen').r, 'bien');
  assert.equal(M.corregir(e('thirteen', { letras: true }), '30').r, 'mal');
});
test('una rama que la clase ya no tiene se ignora sin borrarla', () => {
  const x = { bien: 1, mal: 0, nivel: 1, dia: '2026-12-01', vence: '2026-12-02', vistos: ['f1'] };
  const c = { ramas: { formas: '2026-12-01', vieja: '2026-12-01' }, puntos: { formas: x, vieja: x }, textos: { w1: 'a' } };
  assert.deepEqual(M.soloRamas(c, ['formas']), { ramas: { formas: '2026-12-01' }, puntos: { formas: x }, textos: { w1: 'a' } });
  assert.ok(c.ramas.vieja && c.puntos.vieja);
  assert.equal(M.soloRamas(undefined, ['formas']), undefined);
});
test('la copia se recuerda desde las 30 respuestas y cada 30 días', () => {
  const a = caja(), sumarle = (n) => M.cambiar(a, 'A1-02', (c) => { for (let i = 0; i < n; i++) M.anotar(c, item('f1'), true, '2026-12-01'); });
  assert.equal(M.tocaCopia(a, '2026-12-27'), false);
  sumarle(29); assert.equal(M.tocaCopia(a, '2026-12-27'), false);
  sumarle(1); assert.equal(M.tocaCopia(a, '2026-12-27'), true);
  a.setItem(M.CLAVE_COPIA, '2026-12-27');
  assert.equal(M.tocaCopia(a, '2027-01-25'), false);
  assert.equal(M.tocaCopia(a, '2027-01-26'), true);
  a.setItem(M.CLAVE_COPIA, 'roto'); assert.equal(M.tocaCopia(a, '2026-12-27'), true);
  assert.equal(M.tocaCopia(caja({ [M.CLAVE]: '{' }), '2026-12-27'), false);
});
test('números y hora: pide letras, acepta la hora con cifras sueltas y avisa ante otra forma correcta', async () => {
  const { default: H } = await import('../src/clases/A1-17.js');
  const g = (id, t) => M.corregir(H.ejercicios.find((e) => e.id === id), t);
  for (const [id, t] of [['h2', 'half past 8'], ['c5', 'a quarter past 4'], ['l5', 'forty-five years old'], ['h5', 'it is']]) assert.equal(g(id, t).r, 'bien', `${id}: ${t}`);
  for (const [id, t] of [['n2', '12'], ['l5', '45'], ['l5', 'forty five'], ['o2', '3rd'], ['h2', '8:30'], ['h2', 'eight thirty'], ['c5', '4:15'], ['c2', 'till']]) assert.equal(g(id, t).r, 'casi', `${id}: ${t}`);
  for (const [id, t] of [['n5', 'thirty'], ['c2', 'past'], ['h2', 'eight and half'], ['h5', 'its']]) { assert.equal(g(id, t).r, 'mal', `${id}: ${t}`); assert.ok(g(id, t).texto, id); }
});

test('«used to» se pronuncia con s y used solo sigue con z', async () => {
  const { default: B } = await import('../src/clases/B1-10.js');
  assert.match(M.pronunciar(B, 'I used to play the piano.').texto, /iúst tu/);
  assert.match(M.pronunciar(B, 'I’m used to getting up early.').texto, /iúst tu/);
  assert.match(M.pronunciar(B, 'She used my pen.').texto, /iusd/);
});
