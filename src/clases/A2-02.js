// Clase «pasado regular». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A2-02 (oskarko, CC BY 4.0).
// Diferencia con el mapa: acepta travelled y traveled, las dos formas correctas (Reino Unido y Estados Unidos).
export default {
  id: 'A2-02',
  titulo: 'I worked: el pasado con -ed', corto: 'pasado con -ed',
  bajada: 'Vas a poder contar lo que hiciste ayer o la semana pasada con los verbos regulares.',
  centro: { en: 'I worked from home yesterday.', es: 'Ayer trabajé desde casa.', texto: 'Para algo que empezó y terminó en el pasado, los verbos regulares suman <b>-ed</b>. Es igual para todas las personas: no hay -s con <b>he</b> ni con <b>she</b>.' },
  ramas: [
    {
      punto: 'ed', titulo: 'Se suma -ed', resumen: 'Work, worked',
      texto: ['La regla general es sumar <b>-ed</b>: work → <b>worked</b>, play → <b>played</b>, watch → <b>watched</b>.', 'Es la misma forma para todos: I worked, she worked, they worked. En pasado no va la -s de <b>he</b> y <b>she</b>.'],
      cabezas: ['Verbo', 'Pasado', 'Español'],
      tabla: [['work', 'worked', 'trabajé, trabajó'], ['call', 'called', 'llamé, llamó'], ['watch', 'watched', 'miré, miró'], ['help', 'helped', 'ayudé, ayudó'], ['clean', 'cleaned', 'limpié, limpió']],
      frases: [['She called me last night.', 'Me llamó anoche.'], ['We watched a film yesterday.', 'Ayer vimos una película.'], ['My boss helped me.', 'Mi jefe me ayudó.']],
      error: ['He workeds in a bank.', 'He worked in a bank.'],
      guiada: { es: 'Ana trabajó hasta tarde.', q: 'Ana ___ late.', frase: 'Ana worked late.', ok: 'worked', ops: { works: '<b>Works</b> es presente. En pasado va <b>worked</b>.', worked: 'Pasado regular: <b>work</b> más <b>-ed</b>.', workeds: 'En pasado no va la -s: <b>worked</b>.' } },
    },
    {
      punto: 'de', titulo: 'Termina en e', resumen: 'Like, liked',
      texto: ['Si el verbo ya termina en <b>e</b>, se suma solo <b>-d</b>: like → <b>liked</b>, live → <b>lived</b>, dance → <b>danced</b>.', 'No se escriben dos e: <b>likeed</b> está mal.'],
      cabezas: ['Verbo', 'Pasado', 'Español'],
      tabla: [['like', 'liked', 'me gustó'], ['live', 'lived', 'viví, vivió'], ['use', 'used', 'usé, usó'], ['close', 'closed', 'cerré, cerró'], ['arrive', 'arrived', 'llegué, llegó']],
      frases: [['I liked the film.', 'Me gustó la película.'], ['My grandparents lived in a small town.', 'Mis abuelos vivieron en un pueblo.'], ['The bus arrived late.', 'El colectivo llegó tarde.']],
      error: ['We danceed all night.', 'We danced all night.'],
      guiada: { es: 'Usé la computadora de Leo.', q: 'I ___ Leo’s computer.', frase: 'I used Leo’s computer.', ok: 'used', ops: { useed: 'Ya termina en e: se suma solo <b>-d</b>.', used: '<b>Use</b> termina en e: se suma <b>-d</b>.', use: 'Falta el pasado: <b>used</b>.' } },
    },
    {
      punto: 'ied', titulo: 'Termina en y', resumen: 'Study, studied',
      texto: ['Hay que mirar la letra de antes de la <b>y</b>. Si es una consonante, la y pasa a <b>i</b> y se suma <b>-ed</b>: study → <b>studied</b>, try → <b>tried</b>.', 'Si antes de la y hay una vocal, la y se queda: play → <b>played</b>, stay → <b>stayed</b>, enjoy → <b>enjoyed</b>.'],
      cabezas: ['Verbo', 'Pasado', 'Antes de la y'],
      tabla: [['study', 'studied', 'consonante'], ['try', 'tried', 'consonante'], ['carry', 'carried', 'consonante'], ['play', 'played', 'vocal'], ['stay', 'stayed', 'vocal']],
      frases: [['Lucía studied for the test.', 'Lucía estudió para la prueba.'], ['The baby cried all night.', 'El bebé lloró toda la noche.'], ['We stayed at a hotel.', 'Nos quedamos en un hotel.']],
      error: ['I studyed English.', 'I studied English.'],
      guiada: { es: 'Disfrutamos el viaje.', q: 'We ___ the trip.', frase: 'We enjoyed the trip.', ok: 'enjoyed', ops: { enjoied: 'Antes de la y hay una vocal, la o: la y se queda.', enjoyed: 'Antes de la y hay una vocal, así que se suma <b>-ed</b> sin cambiar nada.', enjoy: 'Falta el pasado: <b>enjoyed</b>.' } },
    },
    {
      punto: 'doble', titulo: 'Letra doble', resumen: 'Stop, stopped',
      texto: ['Si el verbo es corto, de una sílaba, y termina en consonante, vocal y consonante, la última letra se duplica: s-t-<b>o</b>-p → <b>stopped</b>, p-l-<b>a</b>-n → <b>planned</b>.', 'Nunca se duplican la <b>w</b>, la <b>x</b> ni la <b>y</b>: snowed, fixed, played. <b>Travel</b> lleva dos l en Inglaterra (travelled) y una en Estados Unidos (traveled).'],
      cabezas: ['Verbo', 'Pasado', 'Español'],
      tabla: [['stop', 'stopped', 'paré, paró'], ['plan', 'planned', 'planeé, planeó'], ['drop', 'dropped', 'se me cayó'], ['fix', 'fixed', 'arreglé, arregló']],
      frases: [['The bus stopped near the office.', 'El colectivo paró cerca de la oficina.'], ['We planned a surprise for Mum.', 'Planeamos una sorpresa para mamá.'], ['He fixed the printer.', 'Arregló la impresora.']],
      error: ['The car stoped.', 'The car stopped.'],
      guiada: { es: 'Se me cayó el teléfono.', q: 'I ___ my phone.', frase: 'I dropped my phone.', ok: 'dropped', ops: { droped: 'Termina en consonante, vocal y consonante: la p se duplica.', dropped: 'D-r-o-p: consonante, vocal y consonante al final. Se duplica la p.', dropt: 'El pasado regular termina en <b>-ed</b>: <b>dropped</b>.' } },
    },
    {
      punto: 'suena', titulo: 'Cómo suena la -ed', resumen: 'Worked, played, wanted',
      texto: ['La <b>-ed</b> casi nunca suma una sílaba. <b>Worked</b> suena «uérkt» y <b>played</b>, «pléid».', 'Solo cuando el verbo termina en sonido <b>t</b> o <b>d</b> se agrega una sílaba: <b>wanted</b> («uóntid»), <b>needed</b> («níidid»).'],
      cabezas: ['Pasado', 'Otro igual', 'Suena'],
      tabla: [['walked', 'worked', '«t», una sílaba'], ['played', 'cleaned', '«d», una sílaba'], ['wanted', 'needed', '«id», dos sílabas']],
      frases: [['I walked to work.', 'Fui caminando al trabajo.'], ['They played tennis.', 'Jugaron al tenis.'], ['We needed more time.', 'Necesitábamos más tiempo.']],
      error: ['«uálkid» (walked)', '«uókt» (walked)'],
      guiada: { es: '¿En cuál la -ed suma una sílaba?', q: 'The extra syllable is in ___.', frase: 'The extra syllable is in wanted.', ok: 'wanted', ops: { wanted: '<b>Want</b> termina en t: <b>wanted</b> tiene dos sílabas.', worked: '<b>Worked</b> suena «uérkt»: una sola sílaba.', played: '<b>Played</b> suena «pléid»: una sola sílaba.' } },
    },
    {
      punto: 'cuando', titulo: '¿Cuándo pasó?', resumen: 'Yesterday, last, ago',
      texto: ['Para decir cuándo: <b>yesterday</b> (ayer), <b>last night</b> (anoche), <b>last week</b> (la semana pasada), <b>last year</b> (el año pasado).', '«Hace» es <b>ago</b>, y va al final: <b>two days ago</b>. <b>Last</b> va sin <b>the</b>. «Anoche» es <b>last night</b>, no <b>yesterday night</b>.'],
      cabezas: ['Inglés', 'Otro', 'Español'],
      tabla: [['yesterday', 'last night', 'ayer, anoche'], ['last week', 'last year', 'semana, año pasado'], ['two days ago', 'an hour ago', 'hace dos días, una hora']],
      frases: [['I visited my grandma last Sunday.', 'El domingo pasado visité a mi abuela.'], ['It rained a lot last night.', 'Anoche llovió mucho.'], ['We moved here three years ago.', 'Nos mudamos acá hace tres años.']],
      error: ['ago two days', 'two days ago'],
      guiada: { es: 'Empecé hace una semana.', q: 'I started ___.', frase: 'I started a week ago.', ok: 'a week ago', ops: { 'ago a week': 'Es el orden del español. <b>Ago</b> va al final.', 'a week ago': '<b>Ago</b> va después del tiempo: <b>a week ago</b>.', 'the last week': '«La semana pasada» es <b>last week</b>, sin <b>the</b>, y no es «hace una semana».' } },
    },
  ],
  dialogo: {
    titulo: 'Un lunes cualquiera', texto: 'Paula y Diego charlan al llegar a la oficina.',
    lineas: [
      ['Paula', 'How was your weekend? I stayed at home and studied.', '¿Cómo estuvo tu finde? Yo me quedé en casa y estudié.', 'ied'],
      ['Diego', 'I worked on Saturday and watched a film on Sunday.', 'Trabajé el sábado y el domingo vi una película.', 'ed'],
      ['Paula', 'Which film? I loved the new one with Ana Torres.', '¿Cuál? Me encantó la nueva de Ana Torres.', 'de'],
      ['Diego', 'That one! It was good, but it started very late.', '¡Esa! Estuvo buena, pero empezó muy tarde.', 'suena'],
      ['Paula', 'I watched it two weeks ago, at the cinema.', 'Yo la vi hace dos semanas, en el cine.', 'cuando'],
      ['Diego', 'In my cinema, the film stopped twice!', '¡En mi cine, la película se cortó dos veces!', 'doble'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'e1', punto: 'ed', tipo: 'elegir', es: 'Ayer limpié la cocina.', q: 'I ___ the kitchen yesterday.', ops: ['cleaned', 'clean', 'cleans'], ok: ['cleaned'], frase: 'I cleaned the kitchen yesterday.', porque: 'Con <b>yesterday</b> va el pasado: <b>cleaned</b>.' },
    { id: 'e2', punto: 'ed', tipo: 'escribir', es: 'Mi hermana me llamó anoche.', q: 'My sister ___ me last night.', ok: ['called'], errs: { calls: '<b>Calls</b> es presente. Va <b>called</b>.', call: 'Falta el pasado: <b>called</b>.', calleds: 'En pasado no va la -s: <b>called</b>.' }, casi: { caled: 'Casi: <b>call</b> tiene dos l, y quedan las dos: <b>called</b>.' }, frase: 'My sister called me last night.', porque: '<b>Call</b> más <b>-ed</b>.' },
    { id: 'e3', punto: 'ed', tipo: 'ordenar', es: 'Miramos una película ayer.', ok: ['We watched a film yesterday.', 'Yesterday we watched a film.'], frase: 'We watched a film yesterday.', porque: '<b>Watched</b> es el pasado de <b>watch</b>.' },
    { id: 'e4', punto: 'ed', tipo: 'elegir', es: 'Él me ayudó con el informe.', q: 'He ___ me with the report.', ops: ['helped', 'helpeds', 'helps'], ok: ['helped'], frase: 'He helped me with the report.', porque: 'En pasado es igual para todos: <b>helped</b>, sin -s.' },
    { id: 'e5', punto: 'ed', tipo: 'escribir', es: 'Trabajaron el domingo.', q: 'They ___ on Sunday.', ok: ['worked'], errs: { work: 'Falta el pasado: <b>worked</b>.', works: '<b>Works</b> es presente. Va <b>worked</b>.', working: 'Va <b>worked</b>, sin -ing.' }, casi: { workd: 'Casi: falta la e de <b>-ed</b>.' }, frase: 'They worked on Sunday.', porque: '<b>Work</b> más <b>-ed</b>.' },
    { id: 'e6', punto: 'ed', tipo: 'elegir', es: '¿Cuál es el pasado de «watch»?', q: '', ops: ['watched', 'watcht', 'watchd'], ok: ['watched'], frase: 'watched', porque: 'Se suma <b>-ed</b>: <b>watched</b>.' },

    { id: 'd1', punto: 'de', tipo: 'elegir', es: 'Me gustó la comida.', q: 'I ___ the food.', ops: ['liked', 'likeed', 'likied'], ok: ['liked'], frase: 'I liked the food.', porque: '<b>Like</b> termina en e: solo <b>-d</b>.' },
    { id: 'd2', punto: 'de', tipo: 'escribir', es: 'Vivimos en Mendoza dos años.', q: 'We ___ in Mendoza for two years.', ok: ['lived'], errs: { liveed: 'Ya termina en e: se suma solo <b>-d</b>.', live: 'Falta el pasado: <b>lived</b>.', lives: '<b>Lives</b> es presente. Va <b>lived</b>.' }, casi: { livd: 'Casi: la e de <b>live</b> se queda: <b>lived</b>.' }, frase: 'We lived in Mendoza for two years.', porque: '<b>Live</b> más <b>-d</b>.' },
    { id: 'd3', punto: 'de', tipo: 'ordenar', es: 'El colectivo llegó tarde.', ok: ['The bus arrived late.'], frase: 'The bus arrived late.', porque: '<b>Arrive</b> termina en e: <b>arrived</b>.' },
    { id: 'd4', punto: 'de', tipo: 'elegir', es: '¿Cuál es el pasado de «close»?', q: '', ops: ['closed', 'closeed', 'clossed'], ok: ['closed'], frase: 'closed', porque: 'Termina en e: se suma solo <b>-d</b>.' },
    { id: 'd5', punto: 'de', tipo: 'escribir', es: 'Ella usó mi lapicera.', q: 'She ___ my pen.', ok: ['used'], errs: { useed: 'Ya termina en e: se suma solo <b>-d</b>.', uses: '<b>Uses</b> es presente. Va <b>used</b>.', use: 'Falta el pasado: <b>used</b>.' }, frase: 'She used my pen.', porque: '<b>Use</b> más <b>-d</b>.' },
    { id: 'd6', punto: 'de', tipo: 'elegir', es: 'Bailamos toda la noche.', q: '', ops: ['We danced all night.', 'We danceed all night.', 'We dance all night yesterday.'], ok: ['We danced all night.'], frase: 'We danced all night.', porque: '<b>Dance</b> termina en e: <b>danced</b>.' },

    { id: 'i1', punto: 'ied', tipo: 'elegir', es: 'Estudié inglés.', q: 'I ___ English.', ops: ['studied', 'studyed', 'studed'], ok: ['studied'], frase: 'I studied English.', porque: 'Antes de la y hay una consonante, la d: la y pasa a <b>i</b>.' },
    { id: 'i2', punto: 'ied', tipo: 'escribir', es: 'Probé la comida.', q: 'I ___ the food.', ok: ['tried'], errs: { tryed: 'Antes de la y hay una consonante, la r: la y pasa a <b>i</b>, <b>tried</b>.', try: 'Falta el pasado: <b>tried</b>.', tries: '<b>Tries</b> es presente. Va <b>tried</b>.' }, casi: { tride: 'Casi: termina en <b>-ed</b>, <b>tried</b>.' }, frase: 'I tried the food.', porque: 'Consonante antes de la y: <b>-ied</b>.' },
    { id: 'i3', punto: 'ied', tipo: 'ordenar', es: 'Nos quedamos en un hotel.', ok: ['We stayed at a hotel.', 'We stayed in a hotel.'], frase: 'We stayed at a hotel.', porque: 'Antes de la y hay una vocal: <b>stayed</b>.' },
    { id: 'i4', punto: 'ied', tipo: 'elegir', es: 'Jugaron al fútbol.', q: 'They ___ football.', ops: ['played', 'plaied', 'plaid'], ok: ['played'], frase: 'They played football.', porque: 'Antes de la y hay una vocal, la a: la y se queda.' },
    { id: 'i5', punto: 'ied', tipo: 'escribir', es: 'El bebé lloró toda la noche.', q: 'The baby ___ all night.', ok: ['cried'], errs: { cryed: 'Antes de la y hay una consonante, la r: <b>cried</b>.', cries: '<b>Cries</b> es presente. Va <b>cried</b>.', cry: 'Falta el pasado: <b>cried</b>.' }, frase: 'The baby cried all night.', porque: 'Consonante antes de la y: <b>-ied</b>.' },
    { id: 'i6', punto: 'ied', tipo: 'elegir', es: '¿Cuál está bien escrito?', q: '', ops: ['carried', 'carryed', 'caried'], ok: ['carried'], frase: 'carried', porque: 'Antes de la y hay una r: la y pasa a <b>i</b>, y la doble r se queda.' },

    { id: 'b1', punto: 'doble', tipo: 'elegir', es: 'El auto paró.', q: 'The car ___.', ops: ['stopped', 'stoped', 'stopt'], ok: ['stopped'], frase: 'The car stopped.', porque: 'S-t-o-p: consonante, vocal y consonante. Se duplica la p.' },
    { id: 'b2', punto: 'doble', tipo: 'escribir', es: 'Planeamos el viaje.', q: 'We ___ the trip.', ok: ['planned'], errs: { planed: 'P-l-a-n termina en consonante, vocal y consonante: <b>planned</b>, con dos n.', plan: 'Falta el pasado: <b>planned</b>.', plans: '<b>Plans</b> es presente. Va <b>planned</b>.' }, frase: 'We planned the trip.', porque: 'Verbo corto con consonante, vocal y consonante: se duplica la n.' },
    { id: 'b3', punto: 'doble', tipo: 'ordenar', es: 'Él arregló la impresora.', ok: ['He fixed the printer.'], frase: 'He fixed the printer.', porque: 'La x nunca se duplica: <b>fixed</b>.' },
    { id: 'b4', punto: 'doble', tipo: 'elegir', es: '¿Cuál es el pasado de «fix»?', q: '', ops: ['fixed', 'fixxed', 'fixd'], ok: ['fixed'], frase: 'fixed', porque: 'La x nunca se duplica.' },
    { id: 'b5', punto: 'doble', tipo: 'escribir', es: 'Viajaron a Londres.', q: 'They ___ to London.', ok: ['travelled', 'traveled'], errs: { travel: 'Falta el pasado: <b>travelled</b>.', travels: '<b>Travels</b> es presente.', travelld: 'Falta la e de <b>-ed</b>.' }, frase: 'They travelled to London.', porque: '<b>Travelled</b> en Inglaterra, <b>traveled</b> en Estados Unidos: las dos están bien.' },
    { id: 'b6', punto: 'doble', tipo: 'elegir', es: 'Ayer nevó.', q: 'It ___ yesterday.', ops: ['snowed', 'snowwed', 'snowd'], ok: ['snowed'], frase: 'It snowed yesterday.', porque: 'La w nunca se duplica.' },

    { id: 's1', punto: 'suena', tipo: 'elegir', es: '¿Cuál de estos pasados tiene dos sílabas?', q: '', ops: ['needed', 'played', 'cleaned'], ok: ['needed'], frase: 'needed', porque: '<b>Need</b> termina en d: <b>needed</b> suma una sílaba.' },
    { id: 's2', punto: 'suena', tipo: 'escribir', es: 'Necesitaba ayuda. Escribí el pasado de «need».', q: 'I ___ help.', ok: ['needed'], errs: { need: 'Falta el pasado: <b>needed</b>.', needs: '<b>Needs</b> es presente.' }, casi: { neded: 'Casi: <b>need</b> tiene dos e: <b>needed</b>.' }, frase: 'I needed help.', porque: 'Se escribe <b>needed</b> y suena «níidid», con dos sílabas.' },
    { id: 's3', punto: 'suena', tipo: 'ordenar', es: 'Caminé al trabajo.', ok: ['I walked to work.'], frase: 'I walked to work.', porque: '<b>Walked</b> suena «uókt»: la -ed no suma sílaba.' },
    { id: 's4', punto: 'suena', tipo: 'elegir', es: '¿Cómo suena «worked»?', q: '', ops: ['«uérkt»', '«uérkid»', '«uérked»'], ok: ['«uérkt»'], frase: 'worked', porque: 'Termina en sonido k, no en t ni d: no suma sílaba.' },
    { id: 's5', punto: 'suena', tipo: 'elegir', es: '¿Cuál suena con una sílaba de más?', q: '', ops: ['started', 'stopped', 'stayed'], ok: ['started'], frase: 'started', porque: '<b>Start</b> termina en t: <b>started</b> suena «stártid».' },
    { id: 's6', punto: 'suena', tipo: 'escribir', es: 'Ella quería un café. Escribí el pasado de «want».', q: 'She ___ a coffee.', ok: ['wanted'], errs: { want: 'Falta el pasado: <b>wanted</b>.', wants: '<b>Wants</b> es presente.', wantid: 'Así suena, pero se escribe <b>wanted</b>.' }, casi: { wantted: 'Casi: la t no se duplica, porque antes hay dos consonantes.' }, frase: 'She wanted a coffee.', porque: '<b>Want</b> más <b>-ed</b>; suena «uóntid».' },

    { id: 'c1', punto: 'cuando', tipo: 'elegir', es: 'Anoche llovió.', q: 'It rained ___.', ops: ['last night', 'yesterday night', 'the last night'], ok: ['last night'], frase: 'It rained last night.', porque: '«Anoche» es <b>last night</b>.' },
    { id: 'c2', punto: 'cuando', tipo: 'escribir', es: 'Nos mudamos hace tres años.', q: 'We moved three years ___.', ok: ['ago'], errs: { before: '<b>Before</b> es «antes». «Hace» es <b>ago</b>.', last: '<b>Last</b> va adelante y significa «pasado». «Hace» es <b>ago</b>.', since: '<b>Since</b> es «desde». «Hace» es <b>ago</b>.' }, frase: 'We moved three years ago.', porque: '«Hace» es <b>ago</b>, al final.' },
    { id: 'c3', punto: 'cuando', tipo: 'ordenar', es: 'Visité a mi abuela el domingo pasado.', ok: ['I visited my grandma last Sunday.', 'Last Sunday I visited my grandma.'], frase: 'I visited my grandma last Sunday.', porque: '<b>Last Sunday</b>, sin <b>the</b>.' },
    { id: 'c4', punto: 'cuando', tipo: 'elegir', es: 'Llegué hace una hora.', q: 'I arrived ___.', ops: ['an hour ago', 'ago an hour', 'before one hour'], ok: ['an hour ago'], frase: 'I arrived an hour ago.', porque: '<b>Ago</b> va al final. Con <b>hour</b> va <b>an</b>.' },
    { id: 'c5', punto: 'cuando', tipo: 'escribir', es: 'Empecé este trabajo el año pasado.', q: 'I started this job ___ year.', ok: ['last'], errs: { 'the last': '<b>Last</b> va sin <b>the</b>.', past: 'Se entiende, pero se dice <b>last year</b>.', ago: '<b>Ago</b> va al final y con una cantidad: <b>a year ago</b>.' }, frase: 'I started this job last year.', porque: '«El año pasado» es <b>last year</b>, sin <b>the</b>.' },
    { id: 'c6', punto: 'cuando', tipo: 'elegir', es: '¿Cuál está bien?', q: '', ops: ['I called her yesterday.', 'I called her the yesterday.', 'I called her ago yesterday.'], ok: ['I called her yesterday.'], frase: 'I called her yesterday.', porque: '<b>Yesterday</b> va solo, sin <b>the</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá tres cosas que hiciste ayer, con verbos regulares.', modelo: 'Yesterday I worked from home, cooked pasta and watched a series.', trad: 'Ayer trabajé desde casa, cociné fideos y miré una serie.', mirar: ['Es igual para todas las personas.', 'Revisá la ortografía de la -ed.'] },
    { id: 'w2', es: 'Contá algo que hiciste el fin de semana pasado.', modelo: 'Last weekend I visited my parents. We played cards and talked a lot.', trad: 'El fin de semana pasado visité a mis papás. Jugamos a las cartas y charlamos mucho.', mirar: ['Last va sin the.', 'Play termina en vocal más y: played.'] },
    { id: 'w3', es: 'Contá algo que pasó hace un tiempo, con ago.', modelo: 'I started English classes two months ago. I liked the first class.', trad: 'Empecé clases de inglés hace dos meses. Me gustó la primera clase.', mirar: ['Ago va al final.', 'Like termina en e: liked.'] },
  ],
  pron: `a:a ago:agóu all:ol an:an ana:ána and:and arrive:aráiv arrived:aráivd at:at baby:béibi boss:bos bus:bas but:bat call:col called:cold car:car cards:cards carried:kérid carry:kéri cinema:sínema class:clas classes:clásis clean:clíin cleaned:clíind
close:klóus closed:clóusd coffee:cófi computer:kompiúter cooked:kukt cried:kráid danced:danst days:déis drop:drop dropped:dropt english:ínglish enjoyed:enyóid extra:ékstra film:film first:ferst fix:fiks fixed:fikst food:fud football:fútbol
for:for from:from good:gud grandma:grándma grandparents:grándperents he:ji help:jelp helped:jelpt her:jer here:jíer home:jóum hotel:joutél hour:áuer how:jáu i:ái in:in is:is it:it job:dyab kitchen:kíchen last:last late:léit leo's:líous
like:láik liked:láikt live:liv lived:livd london:lándon lot:lot loved:lavd lucía:lusía me:mi mendoza:mendóza months:manzs more:mor moved:muvd mum:mam my:mái near:níer needed:níidid new:niu night:náit office:ófis on:on one:uán parents:pérents
pasta:pásta pen:pen phone:fóun plan:plan planned:pland play:pléi played:pléid printer:prínter rained:réind report:ripórt saturday:sáterdei series:síriis she:shi sister:síster small:smol snowed:snóud started:stártid stay:stéi stayed:stéid
stop:stop stopped:stopt studied:stádid study:stádi sunday:sándei surprise:sorpráis syllable:sílabol talked:tokt tennis:ténis test:test that:dat the:de they:déi this:dis three:zri time:táim to:tu torres:tórres town:táun travelled:trávold
tried:tráid trip:trip try:trái twice:tuáis two:tu use:iús used:iusd very:véri visited:vísitid walked:uókt wanted:uóntid was:uós watch:uóch watched:uócht we:ui week:uíik weekend:uíikend weeks:uíiks which:uích with:uid work:uérk worked:uérkt
year:íer years:íirs yesterday:iésterdei your:ior`,
};
