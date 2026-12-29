// Clase «must / have to». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A2-11 (oskarko, CC BY 4.0).
// La pronunciación es por palabra: el «jáfta» de have to se explica en la teoría, porque have aparece con su sonido de siempre.
export default {
  id: 'A2-11',
  titulo: 'Must, have to: tener que', corto: 'must / have to',
  bajada: 'Vas a poder decir qué es obligatorio, qué está prohibido y qué no hace falta.',
  centro: { en: 'You mustn’t smoke here, but you don’t have to pay.', es: 'Acá no se puede fumar, pero no hace falta pagar.', texto: '<b>Must</b> y <b>have to</b> son «tener que». En la negación cambian mucho: <b>mustn’t</b> es «prohibido» y <b>don’t have to</b> es «no hace falta».' },
  ramas: [
    {
      punto: 'must', titulo: 'Must', resumen: 'You must listen',
      texto: ['<b>Must</b> es una obligación fuerte, que uno siente o que está en una norma escrita: <b>You must wear a helmet</b>.', 'Va con el verbo en forma base, sin <b>to</b>, y no cambia nunca: sin -s y sin <b>do</b>. <b>She musts</b> y <b>must to go</b> están mal.'],
      frases: [['I must call my mum today.', 'Hoy tengo que llamar a mi mamá.'], ['You must wear a helmet.', 'Tenés que usar casco.'], ['Visitors must sign here.', 'Las visitas tienen que firmar acá.']],
      error: ['She must to go.', 'She must go.'],
      guiada: { es: 'Tengo que terminar esto hoy.', q: 'I ___ this today.', frase: 'I must finish this today.', ok: 'must finish', ops: { 'must to finish': 'Después de <b>must</b> no va <b>to</b>.', 'must finish': '<b>Must</b> y el verbo en forma base.', 'musts finish': '<b>Must</b> no cambia nunca.' } },
    },
    {
      punto: 'haveto', titulo: 'Have to', resumen: 'I have to, she has to',
      texto: ['<b>Have to</b> también es «tener que», sobre todo cuando la regla viene de afuera: el trabajo, un horario, la ley. <b>I have to wear a uniform</b>.', 'Sí cambia: con <b>he</b>, <b>she</b> e <b>it</b> es <b>has to</b>. Al hablar suena «jáfta» y «jásta».'],
      cabezas: ['Persona', 'Se dice', 'Español'],
      tabla: [['I', 'I have to', 'tengo que'], ['you', 'you have to', 'tenés que'], ['he, she', 'she has to', 'tiene que'], ['we, they', 'they have to', 'tienen que']],
      frases: [['I have to get up at six.', 'Tengo que levantarme a las seis.'], ['Mario has to walk the dog.', 'Mario tiene que sacar al perro.'], ['We have to wear a uniform.', 'Tenemos que usar uniforme.']],
      error: ['He have to work.', 'He has to work.'],
      guiada: { es: 'Ella tiene que trabajar el sábado.', q: 'She ___ work on Saturday.', frase: 'She has to work on Saturday.', ok: 'has to', ops: { 'have to': 'Con <b>she</b>, <b>have</b> pasa a <b>has</b>.', 'has to': '<b>She</b> va con <b>has to</b>.', must: '<b>Must</b> también está bien, pero acá practicamos <b>has to</b>.' } },
    },
    {
      punto: 'prohibido', titulo: 'Prohibido: mustn’t', resumen: 'You mustn’t smoke',
      texto: ['<b>Mustn’t</b> (must not) quiere decir «no se puede», «está prohibido»: <b>You mustn’t smoke here</b>. Es una luz roja.', 'Tampoco cambia con <b>he</b> o <b>she</b>. Al hablar, la primera t no suena: «másnt».'],
      frases: [['You mustn’t run here.', 'Acá no se puede correr.'], ['We mustn’t use our phones in class.', 'En clase no podemos usar el celular.'], ['Dogs mustn’t eat chocolate.', 'Los perros no pueden comer chocolate.']],
      error: ['You don’t must smoke.', 'You mustn’t smoke.'],
      guiada: { es: 'No se puede estacionar acá.', q: 'You ___ park here.', frase: 'You mustn’t park here.', ok: 'mustn’t', ops: { 'don’t have to': 'Eso es «no hace falta». Prohibido es <b>mustn’t</b>.', 'mustn’t': 'Está prohibido: <b>mustn’t</b>.', 'don’t must': '<b>Must</b> no usa <b>don’t</b>: <b>mustn’t</b>.' } },
    },
    {
      punto: 'nohace', titulo: 'No hace falta', resumen: 'You don’t have to',
      texto: ['<b>Don’t have to</b> quiere decir «no hace falta», «no es obligatorio»: si querés, podés. Es una luz verde. <b>You don’t have to pay. It’s free.</b>', 'Se niega como un verbo común: <b>don’t have to</b>, y con <b>he</b> o <b>she</b>, <b>doesn’t have to</b>.'],
      frases: [['It’s Saturday. I don’t have to get up early.', 'Es sábado. No tengo que levantarme temprano.'], ['You don’t have to pay. It’s free.', 'No hace falta pagar. Es gratis.'], ['She doesn’t have to wear a uniform.', 'Ella no tiene que usar uniforme.']],
      error: ['He don’t have to come.', 'He doesn’t have to come.'],
      guiada: { es: 'No hace falta que traigas nada.', q: 'You ___ bring anything.', frase: 'You don’t have to bring anything.', ok: 'don’t have to', ops: { 'mustn’t': '<b>Mustn’t</b> es «está prohibido». «No hace falta» es <b>don’t have to</b>.', 'don’t have to': 'Podés traer si querés, pero no hace falta.', 'haven’t to': 'Se niega con <b>don’t</b>: <b>don’t have to</b>.' } },
    },
    {
      punto: 'pregunta', titulo: 'Preguntar', resumen: 'Do I have to…?',
      texto: ['Para preguntar si algo es obligatorio va <b>Do</b> o <b>Does</b>, el sujeto, <b>have to</b> y el verbo: <b>Do I have to sign?</b>', 'Se contesta con <b>do</b> o <b>does</b>: <b>Yes, you do.</b> / <b>No, she doesn’t.</b> <b>Must I…?</b> existe, pero es formal y casi no se usa.'],
      frases: [['Do I have to sign here?', '¿Tengo que firmar acá?'], ['Does he have to work today? No, he doesn’t.', '¿Tiene que trabajar hoy? No.'], ['Do we have to pay? Yes, you do.', '¿Tenemos que pagar? Sí.']],
      error: ['Have I to pay?', 'Do I have to pay?'],
      guiada: { es: '¿Ella tiene que venir?', q: '___ she have to come?', frase: 'Does she have to come?', ok: 'Does', ops: { Do: 'Con <b>she</b> va <b>Does</b>.', Does: '<b>Does</b>, <b>she</b>, <b>have to</b> y el verbo.', Has: 'Se pregunta con <b>Does</b>: <b>Does she have to…?</b>' } },
    },
    {
      punto: 'pasado', titulo: 'Tuve que', resumen: 'I had to',
      texto: ['<b>Must</b> no tiene pasado. Para «tuve que» o «tenía que» se usa <b>had to</b>, igual para todos: <b>I had to work late</b>.', 'Para negar y preguntar en pasado: <b>didn’t have to</b>, <b>Did you have to…?</b>'],
      frases: [['I had to work late yesterday.', 'Ayer tuve que trabajar hasta tarde.'], ['We didn’t have to wait.', 'No tuvimos que esperar.'], ['Did you have to pay?', '¿Tuviste que pagar?']],
      error: ['Yesterday I must work.', 'Yesterday I had to work.'],
      guiada: { es: 'Ayer tuve que ir al médico.', q: 'Yesterday I ___ go to the doctor.', frase: 'Yesterday I had to go to the doctor.', ok: 'had to', ops: { must: '<b>Must</b> no tiene pasado: <b>had to</b>.', 'had to': '«Tuve que» es <b>had to</b>.', 'have to': 'Con <b>yesterday</b> va el pasado: <b>had to</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Primer día en la empresa', texto: 'Cami le explica las reglas a Fran, que entra hoy.',
    lineas: [
      ['Fran', 'Do I have to wear a suit?', '¿Tengo que usar traje?', 'pregunta'],
      ['Cami', 'No, you don’t have to. Jeans are fine.', 'No, no hace falta. Con jean está bien.', 'nohace'],
      ['Cami', 'But you must wear your ID card all day.', 'Pero tenés que llevar la credencial todo el día.', 'must'],
      ['Fran', 'OK. And what time do we start?', 'Bien. ¿Y a qué hora empezamos?', 'haveto'],
      ['Cami', 'We have to be here at nine. And you mustn’t eat at your desk.', 'Tenemos que estar a las nueve. Y no se puede comer en el escritorio.', 'prohibido'],
      ['Fran', 'Good to know. Yesterday I had to eat at my desk all day!', 'Bueno saberlo. ¡Ayer tuve que comer en el escritorio todo el día!', 'pasado'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'm1', punto: 'must', tipo: 'elegir', es: 'Tengo que llamar a mi mamá.', q: 'I ___ call my mum.', ops: ['must', 'must to', 'musts'], ok: ['must'], frase: 'I must call my mum.', porque: '<b>Must</b> y el verbo, sin <b>to</b>.' },
    { id: 'm2', punto: 'must', tipo: 'escribir', es: 'Él tiene que estudiar.', q: 'He must ___.', ok: ['study'], errs: { studies: 'Después de <b>must</b>, la forma base.', 'to study': 'Después de <b>must</b> no va <b>to</b>.', studying: 'Después de <b>must</b>, sin -ing.' }, frase: 'He must study.', porque: '<b>Must</b> más la forma base.' },
    { id: 'm3', punto: 'must', tipo: 'ordenar', es: 'Tenés que usar casco.', ok: ['You must wear a helmet.'], frase: 'You must wear a helmet.', porque: '<b>Must</b> y <b>wear</b>.' },
    { id: 'm4', punto: 'must', tipo: 'elegir', es: 'Ella tiene que firmar.', q: '', ops: ['She must sign.', 'She musts sign.', 'She must to sign.'], ok: ['She must sign.'], frase: 'She must sign.', porque: '<b>Must</b> no cambia y no lleva <b>to</b>.' },
    { id: 'm5', punto: 'must', tipo: 'escribir', es: 'Las visitas tienen que firmar acá.', q: 'Visitors ___ sign here.', ok: ['must', 'have to'], errs: { 'must to': 'Después de <b>must</b> no va <b>to</b>.', 'has to': '<b>Visitors</b> son varios: <b>have to</b> o <b>must</b>.' }, frase: 'Visitors must sign here.', porque: 'Una norma escrita: <b>must</b>.' },
    { id: 'm6', punto: 'must', tipo: 'elegir', es: '¿Qué va después de «must»?', q: '', ops: ['el verbo en forma base', 'to y el verbo', 'el verbo con -s'], ok: ['el verbo en forma base'], frase: 'must go', porque: '<b>Must go</b>, sin <b>to</b>.' },

    { id: 'h1', punto: 'haveto', tipo: 'elegir', es: 'Tengo que levantarme a las seis.', q: 'I ___ get up at six.', ops: ['have to', 'has to', 'have'], ok: ['have to'], frase: 'I have to get up at six.', porque: 'Con <b>I</b>: <b>have to</b>.' },
    { id: 'h2', punto: 'haveto', tipo: 'escribir', es: 'Mario tiene que sacar al perro.', q: 'Mario ___ to walk the dog.', ok: ['has'], errs: { have: 'Mario es uno, como <b>he</b>: <b>has to</b>.', must: 'Ya hay <b>to</b>: va <b>has</b>.', is: 'Va <b>has to</b>.' }, frase: 'Mario has to walk the dog.', porque: 'Con <b>he</b>: <b>has to</b>.' },
    { id: 'h3', punto: 'haveto', tipo: 'ordenar', es: 'Tenemos que usar uniforme.', ok: ['We have to wear a uniform.'], frase: 'We have to wear a uniform.', porque: '<b>We have to</b> y el verbo.' },
    { id: 'h4', punto: 'haveto', tipo: 'elegir', es: 'Él tiene que trabajar.', q: '', ops: ['He has to work.', 'He have to work.', 'He has work.'], ok: ['He has to work.'], frase: 'He has to work.', porque: '<b>He has to</b>.' },
    { id: 'h5', punto: 'haveto', tipo: 'escribir', es: 'Tienen que esperar.', q: 'They have to ___.', ok: ['wait'], errs: { waiting: 'Sin -ing.', waits: 'Sin -s.', 'to wait': 'Ya hay <b>to</b>.' }, frase: 'They have to wait.', porque: '<b>Have to</b> y la forma base.' },
    { id: 'h6', punto: 'haveto', tipo: 'elegir', es: '¿Cómo suena «have to» al hablar?', q: '', ops: ['«jáfta»', '«jáv tu»', '«jéiv to»'], ok: ['«jáfta»'], frase: 'have to', porque: 'La v suena como f y se une con <b>to</b>.' },

    { id: 'x1', punto: 'prohibido', tipo: 'elegir', es: 'Acá no se puede fumar.', q: 'You ___ smoke here.', ops: ['mustn’t', 'don’t have to', 'don’t must'], ok: ['mustn’t'], frase: 'You mustn’t smoke here.', porque: 'Prohibido: <b>mustn’t</b>.' },
    { id: 'x2', punto: 'prohibido', tipo: 'escribir', es: 'No podemos usar el celular en clase.', q: 'We ___ use our phones in class.', ok: ['mustn’t', 'must not', 'can’t'], errs: { 'don’t have to': 'Eso es «no hace falta». Prohibido es <b>mustn’t</b>.', 'don’t must': '<b>Must</b> no usa <b>don’t</b>.' }, casi: { "must'nt": 'Casi: el apóstrofo va donde falta la o, <b>mustn’t</b>.' }, frase: 'We mustn’t use our phones in class.', porque: 'Prohibido: <b>mustn’t</b>. <b>Can’t</b> también sirve.' },
    { id: 'x3', punto: 'prohibido', tipo: 'ordenar', es: 'Los perros no pueden comer chocolate.', ok: ['Dogs mustn’t eat chocolate.'], frase: 'Dogs mustn’t eat chocolate.', porque: '<b>Mustn’t</b> y el verbo.' },
    { id: 'x4', punto: 'prohibido', tipo: 'elegir', es: 'Un cartel dice «Prohibido estacionar». ¿Qué significa «You mustn’t park here»?', q: '', ops: ['No se puede estacionar.', 'No hace falta estacionar.', 'Hay que estacionar.'], ok: ['No se puede estacionar.'], frase: 'You mustn’t park here.', porque: '<b>Mustn’t</b> es prohibido.' },
    { id: 'x5', punto: 'prohibido', tipo: 'escribir', es: 'Ella no puede llegar tarde.', q: 'She ___ be late.', ok: ['mustn’t', 'must not', 'can’t'], errs: { 'mustn’ts': '<b>Mustn’t</b> no cambia con <b>she</b>.', 'doesn’t have to': 'Eso es «no hace falta».', 'don’t must': '<b>Must</b> no usa <b>don’t</b>.' }, frase: 'She mustn’t be late.', porque: 'Prohibido, igual para todos: <b>mustn’t</b>.' },
    { id: 'x6', punto: 'prohibido', tipo: 'elegir', es: '¿Cómo suena «mustn’t»?', q: '', ops: ['«másnt»', '«mastent»', '«mast not»'], ok: ['«másnt»'], frase: 'mustn’t', porque: 'La primera t no suena.' },

    { id: 'd1', punto: 'nohace', tipo: 'elegir', es: 'No hace falta pagar. Es gratis.', q: 'You ___ pay. It’s free.', ops: ['don’t have to', 'mustn’t', 'haven’t to'], ok: ['don’t have to'], frase: 'You don’t have to pay. It’s free.', porque: 'No hace falta: <b>don’t have to</b>.' },
    { id: 'd2', punto: 'nohace', tipo: 'escribir', es: 'Ella no tiene que usar uniforme.', q: 'She ___ have to wear a uniform.', ok: ['doesn’t', 'does not'], errs: { 'don’t': 'Con <b>she</b> va <b>doesn’t</b>.', 'mustn’t': 'Ya hay <b>have to</b>: va <b>doesn’t</b>.', 'hasn’t': 'Se niega con <b>doesn’t</b>.' }, frase: 'She doesn’t have to wear a uniform.', porque: 'Con <b>she</b>: <b>doesn’t have to</b>.' },
    { id: 'd3', punto: 'nohace', tipo: 'ordenar', es: 'No tengo que levantarme temprano.', ok: ['I don’t have to get up early.'], frase: 'I don’t have to get up early.', porque: '<b>Don’t have to</b> y el verbo.' },
    { id: 'd4', punto: 'nohace', tipo: 'elegir', es: '¿Qué significa «You don’t have to come»?', q: '', ops: ['No hace falta que vengas.', 'No podés venir.', 'Tenés que venir.'], ok: ['No hace falta que vengas.'], frase: 'You don’t have to come.', porque: '<b>Don’t have to</b>: no es obligatorio.' },
    { id: 'd5', punto: 'nohace', tipo: 'escribir', es: 'No hace falta que traigas nada.', q: 'You don’t have to ___ anything.', ok: ['bring'], errs: { brought: 'Después de <b>have to</b>, la forma base.', bringing: 'Sin -ing.', take: 'Se entiende, pero «traer» es <b>bring</b>.' }, frase: 'You don’t have to bring anything.', porque: '<b>Have to</b> más la forma base.' },
    { id: 'd6', punto: 'nohace', tipo: 'elegir', es: 'Es domingo: no hace falta que trabajes. ¿Cuál va?', q: '', ops: ['You don’t have to work.', 'You mustn’t work.', 'You must work.'], ok: ['You don’t have to work.'], frase: 'You don’t have to work.', porque: 'No es obligatorio, pero tampoco está prohibido.' },

    { id: 'q1', punto: 'pregunta', tipo: 'elegir', es: '¿Tengo que firmar acá?', q: '', ops: ['Do I have to sign here?', 'Have I to sign here?', 'Must I to sign here?'], ok: ['Do I have to sign here?'], frase: 'Do I have to sign here?', porque: '<b>Do</b>, el sujeto y <b>have to</b>.' },
    { id: 'q2', punto: 'pregunta', tipo: 'escribir', es: '¿Él tiene que trabajar hoy?', q: '___ he have to work today?', ok: ['Does'], errs: { Do: 'Con <b>he</b> va <b>Does</b>.', Has: 'Se pregunta con <b>Does</b>.', Is: 'Se pregunta con <b>Does</b>.' }, frase: 'Does he have to work today?', porque: 'Con <b>he</b>: <b>Does</b>.' },
    { id: 'q3', punto: 'pregunta', tipo: 'ordenar', es: '¿Tenemos que pagar?', ok: ['Do we have to pay?'], frase: 'Do we have to pay?', porque: '<b>Do we have to</b> y el verbo.' },
    { id: 'q4', punto: 'pregunta', tipo: 'elegir', es: '¿Tenemos que pagar? Sí.', q: 'Do we have to pay? ___', ops: ['Yes, you do.', 'Yes, you have.', 'Yes, you must to.'], ok: ['Yes, you do.'], frase: 'Do we have to pay? Yes, you do.', porque: 'Se contesta con <b>do</b>.' },
    { id: 'q5', punto: 'pregunta', tipo: 'escribir', es: '¿Ella tiene que venir? No.', q: 'Does she have to come? No, she ___.', ok: ['doesn’t', 'does not'], errs: { 'mustn’t': 'La pregunta es con <b>does</b>: <b>doesn’t</b>.', 'don’t': 'Con <b>she</b> va <b>doesn’t</b>.', 'hasn’t': 'Se contesta con <b>doesn’t</b>.' }, frase: 'Does she have to come? No, she doesn’t.', porque: 'Pregunta con <b>does</b>, respuesta con <b>doesn’t</b>.' },
    { id: 'q6', punto: 'pregunta', tipo: 'elegir', es: '¿A qué hora tenés que salir?', q: 'What time ___ leave?', ops: ['do you have to', 'have you to', 'you have to'], ok: ['do you have to'], frase: 'What time do you have to leave?', porque: '<b>What time</b>, <b>do</b>, el sujeto y <b>have to</b>.' },

    { id: 'p1', punto: 'pasado', tipo: 'elegir', es: 'Ayer tuve que trabajar hasta tarde.', q: 'Yesterday I ___ work late.', ops: ['had to', 'must', 'have to'], ok: ['had to'], frase: 'Yesterday I had to work late.', porque: '«Tuve que» es <b>had to</b>.' },
    { id: 'p2', punto: 'pasado', tipo: 'escribir', es: 'No tuvimos que esperar.', q: 'We ___ have to wait.', ok: ['didn’t', 'did not'], errs: { 'don’t': 'Es pasado: <b>didn’t</b>.', 'hadn’t': 'Se niega con <b>didn’t have to</b>.', 'mustn’t': 'Eso es «prohibido» en presente.' }, frase: 'We didn’t have to wait.', porque: 'Pasado: <b>didn’t have to</b>.' },
    { id: 'p3', punto: 'pasado', tipo: 'ordenar', es: '¿Tuviste que pagar?', ok: ['Did you have to pay?'], frase: 'Did you have to pay?', porque: '<b>Did</b>, el sujeto y <b>have to</b>.' },
    { id: 'p4', punto: 'pasado', tipo: 'elegir', es: 'Ella tuvo que irse.', q: '', ops: ['She had to leave.', 'She has to leave yesterday.', 'She must leave yesterday.'], ok: ['She had to leave.'], frase: 'She had to leave.', porque: '<b>Had to</b>, igual para todos.' },
    { id: 'p5', punto: 'pasado', tipo: 'escribir', es: 'Tuvieron que tomar un taxi.', q: 'They ___ to take a taxi.', ok: ['had'], errs: { have: 'Es pasado: <b>had</b>.', must: '<b>Must</b> no tiene pasado.', has: 'Es pasado: <b>had</b>.' }, frase: 'They had to take a taxi.', porque: '<b>Had to</b>.' },
    { id: 'p6', punto: 'pasado', tipo: 'elegir', es: '¿Cuál es el pasado de «must»?', q: '', ops: ['had to', 'musted', 'must'], ok: ['had to'], frase: 'had to', porque: '<b>Must</b> no tiene pasado: se usa <b>had to</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Escribí dos cosas que tenés que hacer esta semana.', modelo: 'I have to finish a report and I must call my dentist.', trad: 'Tengo que terminar un informe y tengo que llamar a mi dentista.', mirar: ['Must sin to.', 'Have to, has to con he o she.'] },
    { id: 'w2', es: 'Escribí una regla de tu trabajo o de tu casa: algo prohibido y algo que no hace falta.', modelo: 'At my office you mustn’t eat at your desk, but you don’t have to wear a suit.', trad: 'En mi oficina no se puede comer en el escritorio, pero no hace falta usar traje.', mirar: ['Mustn’t es prohibido.', 'Don’t have to es «no hace falta».'] },
    { id: 'w3', es: 'Contá algo que tuviste que hacer ayer.', modelo: 'Yesterday I had to go to the bank.', trad: 'Ayer tuve que ir al banco.', mirar: ['Must no tiene pasado: had to.'] },
  ],
  pron: `a:a all:ol and:and anything:énizing are:ar at:at bank:bank be:bi bring:bring but:bat call:col card:card chocolate:chóclet class:clas come:cam day:déi dentist:déntist desk:desk did:did didn't:dídent do:du doctor:dóctor does:das doesn't:dásnt
dog:dog dogs:dogs don't:dóunt early:érli eat:íit fine:fáin finish:fínish free:frii get:guet go:góu good:gud had:jad has:jas have:jav he:ji helmet:jélmet here:jíer i:ái id:aidí in:in it's:its jeans:yins know:nóu late:léit leave:líiv
mario:mário mum:mam must:mast mustn't:másnt my:mái nine:náin no:nóu office:ófis ok:oukéi on:on our:áuer park:park pay:péi phones:fóuns report:ripórt run:ran saturday:sáterdei she:shi sign:sáin six:siks smoke:smóuk start:start study:stádi
suit:sut take:téik taxi:táksi the:de they:déi this:dis time:táim to:tu today:tudéi uniform:iúniform up:ap use:iús visitors:vísitors wait:uéit walk:uók we:ui wear:uér what:uát work:uérk yes:ies yesterday:iésterdei you:iu your:ior`,
};
