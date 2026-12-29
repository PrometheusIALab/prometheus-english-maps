// Clase «pasado irregular». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A2-03 (oskarko, CC BY 4.0).
// «Read» no va en frases con pronunciación: la pronunciación es por palabra y el pasado suena distinto del presente («red», «riid»).
export default {
  id: 'A2-03',
  titulo: 'I went: el pasado irregular', corto: 'pasado irregular',
  bajada: 'Vas a poder contar lo que hiciste con los verbos más usados, que no llevan -ed.',
  centro: { en: 'I went to the bank and bought a coffee.', es: 'Fui al banco y me compré un café.', texto: 'Los verbos irregulares tienen su propio pasado y hay que aprenderlo. Por familias es más fácil. Igual que los regulares, son la misma forma para todas las personas.' },
  ramas: [
    {
      punto: 'igual', titulo: 'Los que no cambian', resumen: 'Cut, put, hit',
      texto: ['Algunos verbos tienen el pasado igual al presente: <b>cut</b> (cortar), <b>put</b> (poner), <b>hit</b> (golpear), <b>hurt</b> (lastimar), <b>cost</b> (costar).', 'Se entiende que es pasado por el resto de la frase: <b>Yesterday I cut my finger</b>. <b>Read</b> se escribe igual en pasado, pero suena «red».'],
      cabezas: ['Verbo', 'Pasado', 'Español'],
      tabla: [['cut', 'cut', 'cortar'], ['put', 'put', 'poner'], ['hit', 'hit', 'golpear'], ['hurt', 'hurt', 'lastimar'], ['cost', 'cost', 'costar']],
      frases: [['I cut my finger yesterday.', 'Ayer me corté el dedo.'], ['She put the keys on the table.', 'Puso las llaves en la mesa.'], ['The shoes cost fifty dollars.', 'Los zapatos costaron cincuenta dólares.']],
      error: ['I cutted the bread.', 'I cut the bread.'],
      guiada: { es: 'Ayer me lastimé la mano.', q: 'I ___ my hand yesterday.', frase: 'I hurt my hand yesterday.', ok: 'hurt', ops: { hurted: '<b>Hurt</b> es irregular y no cambia: no lleva -ed.', hurt: '<b>Hurt</b> no cambia en pasado. <b>Yesterday</b> ya dice cuándo.', hurts: '<b>Hurts</b> es presente.' } },
    },
    {
      punto: 'ought', titulo: 'Los que terminan en -ought', resumen: 'Bought, thought',
      texto: ['Varios verbos hacen el pasado con <b>-ought</b> o <b>-aught</b>, que suenan igual: «ot».', '<b>Buy</b> → <b>bought</b>, <b>bring</b> → <b>brought</b>, <b>think</b> → <b>thought</b>, <b>teach</b> → <b>taught</b>, <b>catch</b> → <b>caught</b>.'],
      cabezas: ['Verbo', 'Pasado', 'Español'],
      tabla: [['buy', 'bought', 'comprar'], ['bring', 'brought', 'traer'], ['think', 'thought', 'pensar'], ['teach', 'taught', 'enseñar'], ['catch', 'caught', 'agarrar']],
      frases: [['I bought a new phone.', 'Me compré un teléfono nuevo.'], ['She brought cake to the office.', 'Trajo torta a la oficina.'], ['I thought it was Monday.', 'Pensé que era lunes.']],
      error: ['I buyed a car.', 'I bought a car.'],
      guiada: { es: 'Mi tío me enseñó a manejar.', q: 'My uncle ___ me to drive.', frase: 'My uncle taught me to drive.', ok: 'taught', ops: { teached: '<b>Teach</b> es irregular: no lleva -ed.', taught: '<b>Teach</b> → <b>taught</b>, de la familia de <b>caught</b>.', thought: '<b>Thought</b> es el pasado de <b>think</b>, «pensar».' } },
    },
    {
      punto: 'vocal', titulo: 'Cambia la vocal', resumen: 'Drink, drank; write, wrote',
      texto: ['En muchos solo cambia una vocal. A veces pasa a <b>a</b>: drink → <b>drank</b>, swim → <b>swam</b>, begin → <b>began</b>, come → <b>came</b>, give → <b>gave</b>.', 'Otras veces pasa a <b>o</b>: write → <b>wrote</b>, speak → <b>spoke</b>, break → <b>broke</b>, get → <b>got</b>, win → <b>won</b>.'],
      cabezas: ['Verbo', 'Pasado', 'Español'],
      tabla: [['drink', 'drank', 'tomar'], ['begin', 'began', 'empezar'], ['come', 'came', 'venir'], ['give', 'gave', 'dar'], ['write', 'wrote', 'escribir'], ['speak', 'spoke', 'hablar'], ['break', 'broke', 'romper'], ['get', 'got', 'recibir']],
      frases: [['The meeting began at nine.', 'La reunión empezó a las nueve.'], ['I wrote an email to my boss.', 'Le escribí un mail a mi jefe.'], ['We won the match.', 'Ganamos el partido.']],
      error: ['She writed a letter.', 'She wrote a letter.'],
      guiada: { es: 'Rompí un vaso.', q: 'I ___ a glass.', frase: 'I broke a glass.', ok: 'broke', ops: { breaked: '<b>Break</b> es irregular: no lleva -ed.', broke: '<b>Break</b> → <b>broke</b>: la vocal pasa a o.', brake: '<b>Brake</b> es «frenar», otra palabra. El pasado de <b>break</b> es <b>broke</b>.' } },
    },
    {
      punto: 'ew', titulo: 'Los que terminan en -ew', resumen: 'Fly, flew',
      texto: ['Una familia termina en <b>-ew</b>, que suena «iu» o «u»: fly → <b>flew</b>, know → <b>knew</b>, grow → <b>grew</b>, throw → <b>threw</b>, draw → <b>drew</b>.', 'En <b>knew</b> la k no suena, igual que en <b>know</b>.'],
      cabezas: ['Verbo', 'Pasado', 'Español'],
      tabla: [['fly', 'flew', 'volar'], ['know', 'knew', 'saber, conocer'], ['grow', 'grew', 'crecer'], ['throw', 'threw', 'tirar'], ['draw', 'drew', 'dibujar']],
      frases: [['We flew to Bariloche.', 'Volamos a Bariloche.'], ['I knew the answer.', 'Sabía la respuesta.'], ['He grew up in Salta.', 'Creció en Salta.']],
      error: ['We flied to Madrid.', 'We flew to Madrid.'],
      guiada: { es: 'Sabía su nombre.', q: 'I ___ her name.', frase: 'I knew her name.', ok: 'knew', ops: { knowed: '<b>Know</b> es irregular: <b>knew</b>.', knew: '<b>Know</b> → <b>knew</b>, de la familia de <b>flew</b>.', new: 'Suena igual, pero <b>new</b> es «nuevo». El pasado se escribe con k: <b>knew</b>.' } },
    },
    {
      punto: 'td', titulo: 'Terminan en t o en d', resumen: 'Slept, made',
      texto: ['Algunos terminan en <b>t</b>: sleep → <b>slept</b>, feel → <b>felt</b>, leave → <b>left</b>, lose → <b>lost</b>, meet → <b>met</b>, send → <b>sent</b>.', 'Otros terminan en <b>d</b>: have → <b>had</b>, make → <b>made</b>, say → <b>said</b>, tell → <b>told</b>, find → <b>found</b>, hear → <b>heard</b>.'],
      cabezas: ['Verbo', 'Pasado', 'Español'],
      tabla: [['sleep', 'slept', 'dormir'], ['leave', 'left', 'irse, dejar'], ['lose', 'lost', 'perder'], ['send', 'sent', 'mandar'], ['have', 'had', 'tener'], ['make', 'made', 'hacer'], ['say', 'said', 'decir'], ['find', 'found', 'encontrar']],
      frases: [['I slept eight hours.', 'Dormí ocho horas.'], ['She left the office at six.', 'Se fue de la oficina a las seis.'], ['We had a great time.', 'La pasamos genial.']],
      error: ['He sayed hello.', 'He said hello.'],
      guiada: { es: 'Perdí las llaves.', q: 'I ___ my keys.', frase: 'I lost my keys.', ok: 'lost', ops: { losed: '<b>Lose</b> es irregular: <b>lost</b>.', lost: '<b>Lose</b> → <b>lost</b>, termina en t.', left: '<b>Left</b> es el pasado de <b>leave</b>: «me fui» o «dejé».' } },
    },
    {
      punto: 'rebeldes', titulo: 'Los rebeldes', resumen: 'Go, went; see, saw',
      texto: ['Algunos de los más usados no se parecen a nada: go → <b>went</b>, see → <b>saw</b>, eat → <b>ate</b>, do → <b>did</b>, take → <b>took</b>.', 'Hay que aprenderlos de memoria. <b>Goed</b>, <b>seed</b> y <b>eated</b> no existen.'],
      cabezas: ['Verbo', 'Pasado', 'Español'],
      tabla: [['go', 'went', 'ir'], ['see', 'saw', 'ver'], ['eat', 'ate', 'comer'], ['do', 'did', 'hacer'], ['take', 'took', 'tomar, llevar']],
      frases: [['I went to the bank.', 'Fui al banco.'], ['We saw a great film.', 'Vimos una película buenísima.'], ['They took a taxi.', 'Se tomaron un taxi.']],
      error: ['I goed home.', 'I went home.'],
      guiada: { es: 'Comimos pizza.', q: 'We ___ pizza.', frase: 'We ate pizza.', ok: 'ate', ops: { eated: '<b>Eat</b> es irregular: no lleva -ed.', ate: '<b>Eat</b> → <b>ate</b>. Hay que aprenderlo de memoria.', eat: 'Falta el pasado: <b>ate</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'La vuelta de Carla', texto: 'Carla vuelve a la oficina después de un viaje.',
    lineas: [
      ['Carla', 'Hi, Nico! We went to Bariloche and saw the lakes.', '¡Hola, Nico! Fuimos a Bariloche y vimos los lagos.', 'rebeldes'],
      ['Nico', 'Nice! I flew there last year. It was beautiful.', '¡Qué lindo! Yo volé para allá el año pasado. Era hermoso.', 'ew'],
      ['Carla', 'I bought a lot of chocolate. I brought you some.', 'Compré mucho chocolate. Te traje un poco.', 'ought'],
      ['Nico', 'Thanks! You came back just in time: the meeting began at nine.', '¡Gracias! Volviste justo: la reunión empezó a las nueve.', 'vocal'],
      ['Carla', 'I know. I slept very little and I left my bag at the airport.', 'Ya sé. Dormí muy poco y me olvidé la mochila en el aeropuerto.', 'td'],
      ['Nico', 'Don’t worry. I put the report on your desk.', 'No te preocupes. Te dejé el informe en el escritorio.', 'igual'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'g1', punto: 'igual', tipo: 'elegir', es: 'Ayer puse la ropa en el lavarropas.', q: 'Yesterday I ___ the clothes in the washing machine.', ops: ['put', 'putted', 'puted'], ok: ['put'], frase: 'Yesterday I put the clothes in the washing machine.', porque: '<b>Put</b> no cambia en pasado.' },
    { id: 'g2', punto: 'igual', tipo: 'escribir', es: 'La entrada costó veinte dólares.', q: 'The ticket ___ twenty dollars.', ok: ['cost'], errs: { costed: '<b>Cost</b> no cambia en pasado: no lleva -ed.', costs: '<b>Costs</b> es presente.', was: 'Se entiende, pero el verbo es <b>cost</b>.' }, frase: 'The ticket cost twenty dollars.', porque: '<b>Cost</b> es igual en presente y en pasado.' },
    { id: 'g3', punto: 'igual', tipo: 'ordenar', es: 'Me corté el dedo.', ok: ['I cut my finger.'], frase: 'I cut my finger.', porque: '<b>Cut</b> no cambia, y con partes del cuerpo va <b>my</b>.' },
    { id: 'g4', punto: 'igual', tipo: 'elegir', es: '¿Cuál es el pasado de «hit»?', q: '', ops: ['hit', 'hitted', 'hat'], ok: ['hit'], frase: 'hit', porque: '<b>Hit</b> es igual en pasado.' },
    { id: 'g5', punto: 'igual', tipo: 'escribir', es: 'Me lastimé la espalda la semana pasada.', q: 'I ___ my back last week.', ok: ['hurt'], errs: { hurted: '<b>Hurt</b> no cambia: no lleva -ed.', hurts: '<b>Hurts</b> es presente.' }, casi: { hurd: 'Casi: termina en t, <b>hurt</b>.', hirt: 'Casi: es <b>hurt</b>, con u.' }, frase: 'I hurt my back last week.', porque: '<b>Hurt</b> es igual en pasado.' },
    { id: 'g6', punto: 'igual', tipo: 'elegir', es: 'Puso las llaves en la mesa.', q: '', ops: ['She put the keys on the table.', 'She puts the keys on the table yesterday.', 'She putted the keys on the table.'], ok: ['She put the keys on the table.'], frase: 'She put the keys on the table.', porque: '<b>Put</b> no cambia. Con <b>she</b>, el presente llevaría -s; el pasado no.' },

    { id: 'o1', punto: 'ought', tipo: 'elegir', es: 'Me compré un teléfono nuevo.', q: 'I ___ a new phone.', ops: ['bought', 'buyed', 'brought'], ok: ['bought'], frase: 'I bought a new phone.', porque: '<b>Buy</b> → <b>bought</b>. <b>Brought</b> es de <b>bring</b>, traer.' },
    { id: 'o2', punto: 'ought', tipo: 'escribir', es: 'Trajo facturas a la oficina.', q: 'She ___ pastries to the office.', ok: ['brought'], errs: { bringed: '<b>Bring</b> es irregular: <b>brought</b>.', bought: '<b>Bought</b> es «compró». «Trajo» es <b>brought</b>, con r.', brings: '<b>Brings</b> es presente.' }, casi: { brougt: 'Casi: falta la h, <b>brought</b>.', brout: 'Casi: se escribe <b>brought</b>.' }, frase: 'She brought pastries to the office.', porque: '<b>Bring</b> → <b>brought</b>.' },
    { id: 'o3', punto: 'ought', tipo: 'ordenar', es: 'Pensé que era lunes.', ok: ['I thought it was Monday.'], frase: 'I thought it was Monday.', porque: '<b>Think</b> → <b>thought</b>.' },
    { id: 'o4', punto: 'ought', tipo: 'elegir', es: 'El perro agarró la pelota.', q: 'The dog ___ the ball.', ops: ['caught', 'catched', 'taught'], ok: ['caught'], frase: 'The dog caught the ball.', porque: '<b>Catch</b> → <b>caught</b>. <b>Taught</b> es «enseñó».' },
    { id: 'o5', punto: 'ought', tipo: 'escribir', es: 'Ella me enseñó inglés.', q: 'She ___ me English.', ok: ['taught'], errs: { teached: '<b>Teach</b> es irregular: <b>taught</b>.', thought: '<b>Thought</b> es «pensó». «Enseñó» es <b>taught</b>.', teaches: '<b>Teaches</b> es presente.' }, casi: { tought: 'Casi: es con a, <b>taught</b>.', taugt: 'Casi: falta la h, <b>taught</b>.' }, frase: 'She taught me English.', porque: '<b>Teach</b> → <b>taught</b>.' },
    { id: 'o6', punto: 'ought', tipo: 'elegir', es: '¿Cuál es el pasado de «think»?', q: '', ops: ['thought', 'thinked', 'thank'], ok: ['thought'], frase: 'thought', porque: '<b>Think</b> → <b>thought</b>.' },

    { id: 'v1', punto: 'vocal', tipo: 'elegir', es: 'La reunión empezó tarde.', q: 'The meeting ___ late.', ops: ['began', 'beginned', 'begun'], ok: ['began'], frase: 'The meeting began late.', porque: '<b>Begin</b> → <b>began</b>: la i pasa a a.' },
    { id: 'v2', punto: 'vocal', tipo: 'escribir', es: 'Le escribí a Ana.', q: 'I ___ to Ana.', ok: ['wrote'], errs: { writed: '<b>Write</b> es irregular: <b>wrote</b>.', written: '<b>Written</b> se usa con <b>have</b>. Solo, el pasado es <b>wrote</b>.', write: 'Falta el pasado: <b>wrote</b>.' }, casi: { rote: 'Casi: falta la w del principio, que no suena.', wrot: 'Casi: termina en e, <b>wrote</b>.' }, frase: 'I wrote to Ana.', porque: '<b>Write</b> → <b>wrote</b>: la i pasa a o.' },
    { id: 'v3', punto: 'vocal', tipo: 'ordenar', es: 'Ganamos el partido.', ok: ['We won the match.'], frase: 'We won the match.', porque: '<b>Win</b> → <b>won</b>.' },
    { id: 'v4', punto: 'vocal', tipo: 'elegir', es: 'Vino a mi casa.', q: 'He ___ to my house.', ops: ['came', 'comed', 'come'], ok: ['came'], frase: 'He came to my house.', porque: '<b>Come</b> → <b>came</b>.' },
    { id: 'v5', punto: 'vocal', tipo: 'escribir', es: 'Me regaló un libro.', q: 'She ___ me a book.', ok: ['gave'], errs: { gived: '<b>Give</b> es irregular: <b>gave</b>.', give: 'Falta el pasado: <b>gave</b>.', gives: '<b>Gives</b> es presente.' }, frase: 'She gave me a book.', porque: '<b>Give</b> → <b>gave</b>.' },
    { id: 'v6', punto: 'vocal', tipo: 'elegir', es: '¿Cuál es el pasado de «speak»?', q: '', ops: ['spoke', 'speaked', 'spake'], ok: ['spoke'], frase: 'spoke', porque: '<b>Speak</b> → <b>spoke</b>: la vocal pasa a o.' },

    { id: 'w1', punto: 'ew', tipo: 'elegir', es: 'Volamos a Madrid.', q: 'We ___ to Madrid.', ops: ['flew', 'flied', 'flyed'], ok: ['flew'], frase: 'We flew to Madrid.', porque: '<b>Fly</b> → <b>flew</b>.' },
    { id: 'w2', punto: 'ew', tipo: 'escribir', es: 'Conocía a su hermano.', q: 'I ___ his brother.', ok: ['knew'], errs: { knowed: '<b>Know</b> es irregular: <b>knew</b>.', new: 'Suena igual, pero <b>new</b> es «nuevo». Va con k: <b>knew</b>.', know: 'Falta el pasado: <b>knew</b>.' }, frase: 'I knew his brother.', porque: '<b>Know</b> → <b>knew</b>, con k que no suena.' },
    { id: 'w3', punto: 'ew', tipo: 'ordenar', es: 'Él creció en Salta.', ok: ['He grew up in Salta.'], frase: 'He grew up in Salta.', porque: '<b>Grow up</b> → <b>grew up</b>.' },
    { id: 'w4', punto: 'ew', tipo: 'elegir', es: 'Ella dibujó un mapa.', q: 'She ___ a map.', ops: ['drew', 'drawed', 'draw'], ok: ['drew'], frase: 'She drew a map.', porque: '<b>Draw</b> → <b>drew</b>.' },
    { id: 'w5', punto: 'ew', tipo: 'escribir', es: 'Tiró la pelota.', q: 'He ___ the ball.', ok: ['threw'], errs: { throwed: '<b>Throw</b> es irregular: <b>threw</b>.', through: 'Suena igual, pero <b>through</b> es «a través de». El pasado es <b>threw</b>.', throw: 'Falta el pasado: <b>threw</b>.' }, casi: { trew: 'Casi: empieza con <b>th</b>, <b>threw</b>.' }, frase: 'He threw the ball.', porque: '<b>Throw</b> → <b>threw</b>.' },
    { id: 'w6', punto: 'ew', tipo: 'elegir', es: '¿Cuál es el pasado de «grow»?', q: '', ops: ['grew', 'growed', 'grown'], ok: ['grew'], frase: 'grew', porque: '<b>Grow</b> → <b>grew</b>. <b>Grown</b> se usa con <b>have</b>.' },

    { id: 't1', punto: 'td', tipo: 'elegir', es: 'Dormí ocho horas.', q: 'I ___ eight hours.', ops: ['slept', 'sleeped', 'sleept'], ok: ['slept'], frase: 'I slept eight hours.', porque: '<b>Sleep</b> → <b>slept</b>: termina en t.' },
    { id: 't2', punto: 'td', tipo: 'escribir', es: 'Se fue a las seis.', q: 'She ___ at six.', ok: ['left'], errs: { leaved: '<b>Leave</b> es irregular: <b>left</b>.', lost: '<b>Lost</b> es «perdió». «Se fue» es <b>left</b>.', leaves: '<b>Leaves</b> es presente.' }, frase: 'She left at six.', porque: '<b>Leave</b> → <b>left</b>.' },
    { id: 't3', punto: 'td', tipo: 'ordenar', es: 'La pasamos genial.', ok: ['We had a great time.'], frase: 'We had a great time.', porque: '<b>Have</b> → <b>had</b>. «Pasarla bien» es <b>have a good time</b>.' },
    { id: 't4', punto: 'td', tipo: 'elegir', es: 'Me dijo la verdad.', q: 'He ___ me the truth.', ops: ['told', 'telled', 'said'], ok: ['told'], frase: 'He told me the truth.', porque: '<b>Tell</b> → <b>told</b>. Con «me», «a alguien», va <b>told</b>; <b>said</b> no lleva a quién después.' },
    { id: 't5', punto: 'td', tipo: 'escribir', es: 'Encontré mi billetera.', q: 'I ___ my wallet.', ok: ['found'], errs: { finded: '<b>Find</b> es irregular: <b>found</b>.', find: 'Falta el pasado: <b>found</b>.', fund: '<b>Fund</b> es «fondo». El pasado de <b>find</b> es <b>found</b>.' }, casi: { faund: 'Casi: se escribe <b>found</b>, con ou.' }, frase: 'I found my wallet.', porque: '<b>Find</b> → <b>found</b>.' },
    { id: 't6', punto: 'td', tipo: 'elegir', es: '¿Cuál es el pasado de «make»?', q: '', ops: ['made', 'maked', 'maid'], ok: ['made'], frase: 'made', porque: '<b>Make</b> → <b>made</b>. <b>Maid</b> suena igual, pero es «empleada».' },

    { id: 'r1', punto: 'rebeldes', tipo: 'elegir', es: 'Fui al banco.', q: 'I ___ to the bank.', ops: ['went', 'goed', 'go'], ok: ['went'], frase: 'I went to the bank.', porque: '<b>Go</b> → <b>went</b>.' },
    { id: 'r2', punto: 'rebeldes', tipo: 'escribir', es: 'Vimos una película.', q: 'We ___ a film.', ok: ['saw', 'watched'], errs: { seed: '<b>See</b> es irregular: <b>saw</b>.', seen: '<b>Seen</b> se usa con <b>have</b>. Solo, el pasado es <b>saw</b>.', see: 'Falta el pasado: <b>saw</b>.' }, casi: { sow: 'Casi: es con a, <b>saw</b>.' }, frase: 'We saw a film.', porque: '<b>See</b> → <b>saw</b>. <b>Watched</b> también está bien.' },
    { id: 'r3', punto: 'rebeldes', tipo: 'ordenar', es: 'Se tomaron un taxi.', ok: ['They took a taxi.'], frase: 'They took a taxi.', porque: '<b>Take</b> → <b>took</b>.' },
    { id: 'r4', punto: 'rebeldes', tipo: 'elegir', es: 'Hice la tarea.', q: 'I ___ my homework.', ops: ['did', 'doed', 'made'], ok: ['did'], frase: 'I did my homework.', porque: '<b>Do</b> → <b>did</b>. La tarea se «hace» con <b>do</b>.' },
    { id: 'r5', punto: 'rebeldes', tipo: 'escribir', es: 'Comieron empanadas.', q: 'They ___ empanadas.', ok: ['ate'], errs: { eated: '<b>Eat</b> es irregular: <b>ate</b>.', eat: 'Falta el pasado: <b>ate</b>.', eaten: '<b>Eaten</b> se usa con <b>have</b>. Solo, el pasado es <b>ate</b>.', eight: 'Suena igual, pero <b>eight</b> es 8. El pasado es <b>ate</b>.' }, casi: { had: 'También se dice. Acá practicamos <b>ate</b>.' }, frase: 'They ate empanadas.', porque: '<b>Eat</b> → <b>ate</b>.' },
    { id: 'r6', punto: 'rebeldes', tipo: 'elegir', es: '¿Cuál de estos pasados existe?', q: '', ops: ['went', 'goed', 'seed'], ok: ['went'], frase: 'went', porque: '<b>Goed</b> y <b>seed</b> no existen: son <b>went</b> y <b>saw</b>.' },
  ],
  escribir: [
    { id: 'x1', es: 'Contá adónde fuiste el fin de semana y qué hiciste.', modelo: 'Last weekend I went to the park with my family. We ate sandwiches and took a lot of photos.', trad: 'El fin de semana pasado fui al parque con mi familia. Comimos sándwiches y sacamos muchas fotos.', mirar: ['Go → went, eat → ate, take → took.', 'El pasado es igual para todas las personas.'] },
    { id: 'x2', es: 'Contá algo que compraste o que te regalaron.', modelo: 'I bought new shoes last month. My sister gave me a bag.', trad: 'El mes pasado me compré zapatos nuevos. Mi hermana me regaló una cartera.', mirar: ['Buy → bought.', 'Give → gave.'] },
    { id: 'x3', es: 'Contá un día que salió mal.', modelo: 'I lost my keys, I broke my phone and I left my bag on the bus.', trad: 'Perdí las llaves, se me rompió el teléfono y me olvidé la mochila en el colectivo.', mirar: ['Lose → lost, break → broke, leave → left.', 'Ninguno lleva -ed.'] },
  ],
  pron: `a:a airport:érport an:an ana:ána and:and answer:ánser at:at ate:éit back:bak bag:bag ball:bol bank:bank bariloche:barilóche beautiful:biútiful began:bigán begin:bigín book:buk boss:bos bought:bot break:bréik bring:bring broke:bróuk
brother:bráder brought:brot bus:bas buy:bái cake:kéik came:kéim catch:cach caught:cot chocolate:chóclet clothes:clóuds coffee:cófi come:cam cost:cost cut:cat desk:desk did:did do:du dog:dog dollars:dólars don't:dóunt drank:drank draw:dro
drew:dru drink:drink drive:dráiv eat:íit eight:éit email:íimeil empanadas:empanádas english:ínglish family:fámili fifty:fífti film:film find:fáind finger:fínguer flew:flu fly:flái found:fáund gave:guéiv get:guet give:guiv glass:glas
go:góu got:got great:gréit grew:gru grow:gróu had:jad hand:jand have:jav he:ji her:jer hi:jái his:jis hit:jit homework:jóumuerk hours:áuers house:jáus hurt:jert i:ái in:in it:it just:dyast keys:kíis knew:niu know:nóu lakes:léiks last:last
late:léit leave:líiv left:left little:lítol lose:lus lost:lost lot:lot machine:mashíin made:méid madrid:madríd make:méik map:map match:mach me:mi meeting:míiting monday:mándei month:manz my:mái name:néim new:niu nice:náis nico:níco
nine:náin of:ov office:ófis on:on park:park pastries:péistris phone:fóun photos:fóutous pizza:pítsa put:put report:ripórt said:sed salta:sálta sandwiches:sánuichis saw:so say:séi see:síi send:send sent:sent she:shi shoes:shus sister:síster
six:siks sleep:slíip slept:slept some:sam speak:spíik spoke:spóuk table:téibol take:téik taught:tot taxi:táksi teach:tíich thanks:zanks the:de there:der they:déi think:zink thought:zot threw:zru throw:zróu ticket:tíket time:táim to:tu
told:tóuld took:tuk truth:truz twenty:tuénti uncle:ánkol up:ap very:véri wallet:uólet was:uós washing:uóshing we:ui week:uíik weekend:uíikend went:uént with:uid won:uán worry:uóri write:ráit wrote:róut year:íer yesterday:iésterdei
you:iu your:ior`,
};
