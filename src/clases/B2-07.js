// Clase «modales de deducción». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B2-07 (oskarko, CC BY 4.0).
export default {
  id: 'B2-07',
  titulo: 'Must be, might be, can’t be', corto: 'modales de deducción',
  bajada: 'Vas a poder decir qué tan seguro estás de algo, ahora o en el pasado, a partir de pistas.',
  centro: { en: 'The lights are off. They must be out, or they might be sleeping.', es: 'Las luces están apagadas. Deben de haber salido, o capaz están durmiendo.', texto: '<b>Must</b>, <b>might</b>, <b>could</b> y <b>can’t</b> sirven para <b>deducir</b>: sacar una conclusión a partir de lo que ves o sabés, y decir qué tan seguro estás.' },
  ramas: [
    {
      punto: 'certeza', titulo: 'Qué tan seguro', resumen: 'must, might, can’t',
      texto: ['<b>Must</b>: estás casi seguro de que sí. <b>May</b>, <b>might</b> o <b>could</b>: es posible, quizás. <b>Can’t</b>: estás casi seguro de que no.', 'No son reglas de matemática, sino tu opinión según las pistas: <b>She must be tired</b> (seguro está cansada).'],
      cabezas: ['Modal', 'Ejemplo', 'Español'],
      tabla: [['must', 'must be', 'seguro que sí'], ['might', 'might be', 'quizás'], ['could', 'could be', 'puede ser'], ['can’t', 'can’t be', 'seguro que no']],
      frases: [['She must be tired.', 'Debe de estar cansada.'], ['He might be at the gym.', 'Capaz está en el gimnasio.'], ['That can’t be true!', '¡Eso no puede ser verdad!']],
      error: ['He’s only fifteen. He must not be a doctor.', 'He’s only fifteen. He can’t be a doctor.'],
      guiada: { es: 'Tiene quince años. No puede ser médico.', q: 'He’s only fifteen. He ___ be a doctor.', frase: 'He’s only fifteen. He can’t be a doctor.', ok: 'can’t', ops: { 'mustn’t': '<b>Mustn’t</b> es «está prohibido». «Seguro que no» es <b>can’t</b>.', 'can’t': 'Seguro que no: <b>can’t</b>.', might: '<b>Might</b> es «quizás». Acá estás seguro.' } },
    },
    {
      punto: 'presente', titulo: 'En el presente', resumen: 'She must be at home',
      texto: ['Para el presente: modal y el verbo en forma base, sin <b>to</b>: <b>She must be at home.</b> <b>He can’t be forty!</b>', 'Es como nuestro «debe de estar en casa» o «estará en casa».'],
      frases: [['Her lights are on. She must be at home.', 'Tiene las luces prendidas. Debe de estar en casa.'], ['He can’t be forty! He looks so young.', '¡No puede tener cuarenta! Parece tan joven.'], ['Take an umbrella. It might rain.', 'Llevá paraguas. Capaz llueve.']],
      error: ['She must to be at home.', 'She must be at home.'],
      guiada: { es: 'Las luces están prendidas. Debe de estar en casa.', q: 'The lights are on. She ___ at home.', frase: 'The lights are on. She must be at home.', ok: 'must be', ops: { 'must be': 'Casi seguro que sí: <b>must be</b>.', 'must to be': 'Después de <b>must</b>, sin <b>to</b>.', 'can’t be': 'Las luces dicen que está: <b>must be</b>.' } },
    },
    {
      punto: 'pasado', titulo: 'En el pasado', resumen: 'They must have left',
      texto: ['Para deducir algo del pasado: modal, <b>have</b> y el participio. <b>They must have left</b> (se habrán ido). <b>She might have missed the bus</b> (capaz perdió el colectivo).', 'Imposible en el pasado: <b>can’t have</b> o <b>couldn’t have</b>: <b>He can’t have seen me.</b>'],
      frases: [['The road is wet. It must have rained.', 'La calle está mojada. Debe de haber llovido.'], ['She’s late. She might have missed the bus.', 'Está tarde. Capaz perdió el colectivo.'], ['He can’t have seen me. I was hiding.', 'No me puede haber visto. Estaba escondido.']],
      error: ['It must rained last night.', 'It must have rained last night.'],
      guiada: { es: 'No encuentro las llaves. Capaz las dejé en el trabajo.', q: 'I can’t find my keys. I ___ them at work.', frase: 'I can’t find my keys. I might have left them at work.', ok: 'might have left', ops: { 'might left': 'Para el pasado: <b>might have</b> y participio.', 'might have left': 'Quizás, en el pasado.', 'must leave': 'Hablás del pasado y no estás seguro: <b>might have left</b>.' } },
    },
    {
      punto: 'ahora', titulo: 'Justo ahora', resumen: 'He must be working',
      texto: ['Para algo que <b>estará pasando</b> en este momento: modal, <b>be</b> y el verbo con <b>-ing</b>.', '<b>He’s not answering. He must be working.</b> (estará trabajando). <b>They might be sleeping.</b>'],
      frases: [['He’s not answering. He must be working.', 'No contesta. Estará trabajando.'], ['Don’t call now. They might be sleeping.', 'No llames ahora. Capaz están durmiendo.'], ['She can’t be driving. Her car is here.', 'No puede estar manejando. Tiene el auto acá.']],
      error: ['He must working now.', 'He must be working now.'],
      guiada: { es: 'No contesta. Estará en una reunión.', q: 'She isn’t answering. She ___ a meeting.', frase: 'She isn’t answering. She must be having a meeting.', ok: 'must be having', ops: { 'must having': 'Falta <b>be</b>: <b>must be having</b>.', 'must be having': 'Modal, <b>be</b> y -ing.', 'must have': 'Eso sería «debe de tener». Acá: <b>must be having</b>.' } },
    },
    {
      punto: 'negar', titulo: 'Negativas', resumen: 'can’t, might not',
      texto: ['Para «seguro que no» va <b>can’t</b> o <b>couldn’t</b>. Para «quizás no», <b>might not</b> o <b>may not</b>: <b>She might not come.</b>', 'Ojo: <b>mustn’t</b> no sirve para deducir, solo para prohibir. Y <b>could</b> es «quizás», pero <b>couldn’t</b> es «imposible».'],
      frases: [['She might not come tonight.', 'Capaz no viene esta noche.'], ['It couldn’t have been him. He was in Chile.', 'No pudo haber sido él. Estaba en Chile.'], ['They may not know about it.', 'Quizás no lo saben.']],
      error: ['He mustn’t be at home. The car is gone.', 'He can’t be at home. The car is gone.'],
      guiada: { es: 'Quizás no le guste.', q: 'She ___ like it.', frase: 'She might not like it.', ok: 'might not', ops: { 'can’t': '<b>Can’t</b> es «seguro que no». «Quizás no» es <b>might not</b>.', 'might not': 'Quizás no: <b>might not</b>.', 'mustn’t': '<b>Mustn’t</b> es prohibir.' } },
    },
    {
      punto: 'pistas', titulo: 'De la pista a la conclusión', resumen: 'The lights are off → they must be out',
      texto: ['La deducción parte de una <b>pista</b>: <b>The lights are off.</b> → <b>They must be out.</b> <b>He’s wearing a suit.</b> → <b>He might have a meeting.</b>', 'Cuanto más fuerte la pista, más seguro el modal: con una sola pista débil, mejor <b>might</b>.'],
      frases: [['The lights are off. They must be out.', 'Las luces están apagadas. Deben de haber salido.'], ['He’s wearing a suit. He might have a meeting.', 'Tiene traje. Capaz tiene una reunión.'], ['There are three cups. Someone must have visited her.', 'Hay tres tazas. Alguien debe de haberla visitado.']],
      error: ['He’s wearing a suit. He must to have a meeting.', 'He’s wearing a suit. He might have a meeting.'],
      guiada: { es: 'Hay barro en el piso. El perro debe de haber entrado.', q: 'There’s mud on the floor. The dog ___ in.', frase: 'There’s mud on the floor. The dog must have come in.', ok: 'must have come', ops: { 'must have come': 'Pista clara del pasado: <b>must have come</b>.', 'must come': 'Ya pasó: <b>must have come</b>.', 'can’t have come': 'La pista dice que sí entró.' } },
    },
  ],
  dialogo: {
    titulo: '¿Dónde está Juli?', texto: 'Caro y Mati esperan a una compañera que no llega a la reunión.',
    lineas: [
      ['Caro', 'Juli isn’t here yet. She’s never late.', 'Juli todavía no llegó. Nunca llega tarde.', 'certeza'],
      ['Mati', 'She might have missed the bus.', 'Capaz perdió el colectivo.', 'pasado'],
      ['Caro', 'She can’t have missed it. She lives next to the stop.', 'No puede haberlo perdido. Vive al lado de la parada.', 'negar'],
      ['Mati', 'She isn’t answering. She must be driving.', 'No contesta. Estará manejando.', 'ahora'],
      ['Caro', 'Look, her bag is on the chair. She must be in the building!', 'Mirá, su cartera está en la silla. ¡Debe de estar en el edificio!', 'pistas'],
      ['Mati', 'Then she must be at the coffee machine.', 'Entonces debe de estar en la máquina de café.', 'presente'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'c1', punto: 'certeza', tipo: 'elegir', es: 'Debe de estar cansada (estás casi seguro).', q: 'She ___ be tired.', ops: ['must', 'might', 'can’t'], ok: ['must'], frase: 'She must be tired.', porque: 'Casi seguro que sí: <b>must</b>.' },
    { id: 'c2', punto: 'certeza', tipo: 'escribir', es: '¡Eso no puede ser verdad!', q: 'That ___ be true!', ok: ['can’t', 'cannot', 'couldn’t'], errs: { 'mustn’t': '<b>Mustn’t</b> es prohibir. Imposible: <b>can’t</b>.', 'might not': 'Estás seguro: <b>can’t</b>.' }, frase: 'That can’t be true!', porque: 'Seguro que no: <b>can’t</b>.' },
    { id: 'c3', punto: 'certeza', tipo: 'ordenar', es: 'Capaz está en el gimnasio.', ok: ['He might be at the gym.'], frase: 'He might be at the gym.', porque: '<b>Might</b>: quizás.' },
    { id: 'c4', punto: 'certeza', tipo: 'elegir', es: '¿Cuál expresa «seguro que no»?', q: '', ops: ['can’t', 'mustn’t', 'might not'], ok: ['can’t'], frase: 'He can’t be a doctor.', porque: '<b>Mustn’t</b> es prohibir.' },
    { id: 'c5', punto: 'certeza', tipo: 'escribir', es: 'Tiene quince años. No puede ser médico.', q: 'He’s only fifteen. He ___ be a doctor.', ok: ['can’t', 'cannot', 'couldn’t'], errs: { 'mustn’t': 'Para deducir que no: <b>can’t</b>.' }, frase: 'He’s only fifteen. He can’t be a doctor.', porque: '<b>Can’t be</b>.' },
    { id: 'c6', punto: 'certeza', tipo: 'elegir', es: '¿Cuál significa «quizás»?', q: '', ops: ['might', 'must', 'can’t'], ok: ['might'], frase: 'He might be at home.', porque: '<b>Might</b>, <b>may</b>, <b>could</b>: quizás.' },

    { id: 'p1', punto: 'presente', tipo: 'elegir', es: 'Tiene las luces prendidas. Debe de estar en casa.', q: '', ops: ['Her lights are on. She must be at home.', 'Her lights are on. She must to be at home.', 'Her lights are on. She must is at home.'], ok: ['Her lights are on. She must be at home.'], frase: 'Her lights are on. She must be at home.', porque: '<b>Must be</b>, sin <b>to</b>.' },
    { id: 'p2', punto: 'presente', tipo: 'escribir', es: '¡No puede tener cuarenta!', q: 'He can’t ___ forty!', ok: ['be'], errs: { is: 'Después de <b>can’t</b>, forma base: <b>be</b>.', 'to be': 'Sin <b>to</b>.' }, frase: 'He can’t be forty!', porque: '<b>Can’t be</b>.' },
    { id: 'p3', punto: 'presente', tipo: 'ordenar', es: 'Llevá paraguas. Capaz llueve.', ok: ['Take an umbrella. It might rain.'], frase: 'Take an umbrella. It might rain.', porque: '<b>Might rain</b>.' },
    { id: 'p4', punto: 'presente', tipo: 'escribir', es: 'Tiene un Ferrari. Debe de ser rico.', q: 'He has a Ferrari. He ___ be rich.', ok: ['must'], errs: { might: 'La pista es fuerte: <b>must</b>.', 'can’t': 'La pista dice que sí.' }, frase: 'He has a Ferrari. He must be rich.', porque: 'Casi seguro: <b>must</b>.' },
    { id: 'p5', punto: 'presente', tipo: 'elegir', es: 'Puede que tengas razón.', q: 'You ___ right.', ops: ['could be', 'could to be', 'can’t be'], ok: ['could be'], frase: 'You could be right.', porque: '<b>Could</b>: quizás.' },
    { id: 'p6', punto: 'presente', tipo: 'elegir', es: '¿Qué va después de must, might o can’t?', q: '', ops: ['el verbo en forma base, sin to', 'to y el verbo', 'el verbo con -s'], ok: ['el verbo en forma base, sin to'], frase: 'She must be at home.', porque: 'Modal y forma base.' },

    { id: 'a1', punto: 'pasado', tipo: 'elegir', es: 'La calle está mojada. Debe de haber llovido.', q: 'The road is wet. It ___.', ops: ['must have rained', 'must rained', 'must have rain'], ok: ['must have rained'], frase: 'The road is wet. It must have rained.', porque: '<b>Must have</b> y participio.' },
    { id: 'a2', punto: 'pasado', tipo: 'escribir', es: 'Está tarde. Capaz perdió el colectivo.', q: 'She’s late. She might have ___ the bus.', ok: ['missed'], errs: { miss: 'Va el participio: <b>missed</b>.', lost: 'Perder un colectivo es <b>miss</b>.' }, frase: 'She’s late. She might have missed the bus.', porque: '<b>Might have missed</b>.' },
    { id: 'a3', punto: 'pasado', tipo: 'ordenar', es: 'No me puede haber visto. Estaba escondido.', ok: ['He can’t have seen me. I was hiding.'], frase: 'He can’t have seen me. I was hiding.', porque: '<b>Can’t have seen</b>.' },
    { id: 'a4', punto: 'pasado', tipo: 'escribir', es: 'Capaz dejé las llaves en el trabajo.', q: 'I might ___ left my keys at work.', ok: ['have'], errs: { had: 'Después de <b>might</b>: <b>have</b>.', of: 'Suena parecido, pero se escribe <b>have</b>.' }, frase: 'I might have left my keys at work.', porque: '<b>Might have left</b>.' },
    { id: 'a5', punto: 'pasado', tipo: 'elegir', es: 'Se habrán ido (la casa está vacía).', q: '', ops: ['They must have left.', 'They must left.', 'They must have leave.'], ok: ['They must have left.'], frase: 'They must have left.', porque: '<b>Must have</b> y participio.' },
    { id: 'a6', punto: 'pasado', tipo: 'escribir', es: 'No puede haber sido Ana: estaba de viaje.', q: 'It ___ have been Ana. She was away.', ok: ['can’t', 'couldn’t', 'cannot'], errs: { 'mustn’t': 'Imposible: <b>can’t</b> o <b>couldn’t</b>.', might: 'Estás seguro: <b>can’t</b>.' }, frase: 'It can’t have been Ana. She was away.', porque: '<b>Can’t have been</b>.' },

    { id: 'h1', punto: 'ahora', tipo: 'elegir', es: 'No contesta. Estará trabajando.', q: 'He’s not answering. He ___.', ops: ['must be working', 'must working', 'must works'], ok: ['must be working'], frase: 'He’s not answering. He must be working.', porque: 'Modal, <b>be</b> y -ing.' },
    { id: 'h2', punto: 'ahora', tipo: 'escribir', es: 'No llames ahora. Capaz están durmiendo.', q: 'Don’t call now. They might be ___.', ok: ['sleeping'], errs: { sleep: 'Después de <b>be</b>, -ing.', slept: 'Va con -ing.' }, frase: 'Don’t call now. They might be sleeping.', porque: '<b>Might be sleeping</b>.' },
    { id: 'h3', punto: 'ahora', tipo: 'ordenar', es: 'No puede estar manejando. Tiene el auto acá.', ok: ['She can’t be driving. Her car is here.'], frase: 'She can’t be driving. Her car is here.', porque: '<b>Can’t be driving</b>.' },
    { id: 'h4', punto: 'ahora', tipo: 'escribir', es: 'Se oye ruido. Los vecinos estarán haciendo una fiesta.', q: 'It’s noisy. The neighbours must ___ having a party.', ok: ['be'], errs: { have: 'Va <b>be</b> y -ing.', being: 'Después de <b>must</b>: <b>be</b>.' }, frase: 'It’s noisy. The neighbours must be having a party.', porque: '<b>Must be having</b>.' },
    { id: 'h5', punto: 'ahora', tipo: 'elegir', es: '¿Con qué se dice algo que «estará pasando» ahora?', q: '', ops: ['modal, be y el verbo con -ing', 'modal y el participio', 'modal y to'], ok: ['modal, be y el verbo con -ing'], frase: 'He must be working.', porque: '<b>Must be working</b>.' },
    { id: 'h6', punto: 'ahora', tipo: 'elegir', es: 'Capaz está duchándose.', q: '', ops: ['She might be having a shower.', 'She might having a shower.', 'She might be have a shower.'], ok: ['She might be having a shower.'], frase: 'She might be having a shower.', porque: '<b>Might be having</b>.' },

    { id: 'n1', punto: 'negar', tipo: 'elegir', es: 'Capaz no viene esta noche.', q: 'She ___ come tonight.', ops: ['might not', 'can’t', 'mustn’t'], ok: ['might not'], frase: 'She might not come tonight.', porque: 'Quizás no: <b>might not</b>.' },
    { id: 'n2', punto: 'negar', tipo: 'escribir', es: 'No pudo haber sido él. Estaba en Chile.', q: 'It ___ have been him. He was in Chile.', ok: ['couldn’t', 'can’t', 'could not'], errs: { 'mustn’t': 'Para deducir: <b>couldn’t</b> o <b>can’t</b>.', 'might not': 'Estás seguro: <b>couldn’t</b>.' }, frase: 'It couldn’t have been him. He was in Chile.', porque: '<b>Couldn’t have been</b>.' },
    { id: 'n3', punto: 'negar', tipo: 'ordenar', es: 'Quizás no lo saben.', ok: ['They may not know about it.'], frase: 'They may not know about it.', porque: '<b>May not</b>: quizás no.' },
    { id: 'n4', punto: 'negar', tipo: 'elegir', es: 'No puede estar en casa: no está el auto.', q: '', ops: ['He can’t be at home. The car is gone.', 'He mustn’t be at home. The car is gone.', 'He might be at home. The car is gone.'], ok: ['He can’t be at home. The car is gone.'], frase: 'He can’t be at home. The car is gone.', porque: '<b>Mustn’t</b> no sirve para deducir.' },
    { id: 'n5', punto: 'negar', tipo: 'elegir', es: '¿Qué diferencia hay entre «could» y «couldn’t» al deducir?', q: '', ops: ['could es quizás; couldn’t es imposible', 'son lo mismo', 'could es pasado; couldn’t es presente'], ok: ['could es quizás; couldn’t es imposible'], frase: 'It couldn’t be him.', porque: 'La negativa es más fuerte.' },
    { id: 'n6', punto: 'negar', tipo: 'escribir', es: 'Quizás no le guste.', q: 'She ___ not like it.', ok: ['might', 'may'], errs: { 'can’t': 'Va <b>might not</b>.', must: '<b>Must not</b> sería prohibir.' }, frase: 'She might not like it.', porque: '<b>Might not</b>.' },

    { id: 'k1', punto: 'pistas', tipo: 'elegir', es: 'Las luces están apagadas. Deben de haber salido.', q: 'The lights are off. They ___ out.', ops: ['must be', 'can’t be', 'must to be'], ok: ['must be'], frase: 'The lights are off. They must be out.', porque: 'La pista apunta a que sí.' },
    { id: 'k2', punto: 'pistas', tipo: 'escribir', es: 'Tiene traje. Capaz tiene una reunión.', q: 'He’s wearing a suit. He ___ have a meeting.', ok: ['might', 'may', 'could', 'must'], errs: { 'can’t': 'La pista no dice que no.', 'must to': 'Sin <b>to</b>.' }, frase: 'He’s wearing a suit. He might have a meeting.', porque: 'Una pista débil: mejor <b>might</b>.' },
    { id: 'k3', punto: 'pistas', tipo: 'ordenar', es: 'Hay tres tazas. Alguien debe de haberla visitado.', ok: ['There are three cups. Someone must have visited her.'], frase: 'There are three cups. Someone must have visited her.', porque: '<b>Must have visited</b>.' },
    { id: 'k4', punto: 'pistas', tipo: 'escribir', es: 'Hay barro en el piso. El perro debe de haber entrado.', q: 'There’s mud on the floor. The dog must have ___ in.', ok: ['come', 'got', 'been'], errs: { came: 'Va el participio: <b>come</b>.' }, frase: 'There’s mud on the floor. The dog must have come in.', porque: '<b>Come, came, come</b>.' },
    { id: 'k5', punto: 'pistas', tipo: 'elegir', es: 'Está bostezando. Debe de tener sueño.', q: 'He’s yawning. He ___.', ops: ['must be sleepy', 'can’t be sleepy', 'mustn’t be sleepy'], ok: ['must be sleepy'], frase: 'He’s yawning. He must be sleepy.', porque: 'La pista es clara: <b>must</b>.' },
    { id: 'k6', punto: 'pistas', tipo: 'elegir', es: 'Con una sola pista débil, ¿qué modal conviene?', q: '', ops: ['might', 'must', 'can’t'], ok: ['might'], frase: 'He might have a meeting.', porque: 'Menos seguridad: <b>might</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Mirá a tu alrededor y deducí algo con must.', modelo: 'The street is wet, so it must have rained this morning.', trad: 'La calle está mojada, así que debe de haber llovido esta mañana.', mirar: ['Must have y participio para el pasado.'] },
    { id: 'w2', es: 'Pensá dónde puede estar alguien ahora, con might.', modelo: 'My sister isn’t answering. She might be at the gym.', trad: 'Mi hermana no contesta. Capaz está en el gimnasio.', mirar: ['Might y la forma base.'] },
    { id: 'w3', es: 'Decí algo que es imposible, con can’t.', modelo: 'That can’t be my phone. Mine is blue.', trad: 'Ese no puede ser mi celular. El mío es azul.', mirar: ['Can’t, no mustn’t.'] },
  ],
  pron: `a:a about:abáut an:an ana:ána answering:ánserin are:ar at:at away:auéi bag:bag be:bi been:bin blue:blu building:bílding bus:bas call:col can't:cant car:car chair:cher chile:chíli coffee:cófi come:cam could:kud couldn't:kúdent cups:kaps
doctor:dóctor dog:dog don't:dóunt driving:dráiving ferrari:ferári fifteen:fiftíin find:fáind floor:flor forty:fórti gone:gon gym:dyim has:jas have:jav having:jáving he:ji he's:jis her:jer here:jíer hiding:jáidin him:jim home:jóum i:ái
in:in is:is isn't:íssent it:it it's:its juli:júli keys:kíis know:nóu late:léit left:left lights:láits like:láik lives:livs look:luk looks:luks machine:mashíin may:méi me:mi meeting:míiting might:máit mine:máin missed:mist morning:mórning
mud:mad must:mast my:mái neighbours:néibers never:néver next:nekst noisy:nóisi not:not now:náu off:of on:on only:óunli or:or out:áut party:párti phone:fóun rain:réin rained:réind rich:rich right:ráit road:róud seen:síin she:shi she's:shis
shower:sháuer sister:síster sleeping:slíiping sleepy:slíipi so:sóu someone:sámuan stop:stop street:stríit suit:sut take:téik that:dat the:de them:dem then:den there:der there's:ders they:déi this:dis three:zri tired:táierd to:tu tonight:tunáit
true:tru umbrella:ambréla visited:vísitid was:uós wearing:uérin wet:uét work:uérk working:uérking yawning:iónin yet:iet you:iu young:iáng`,
};
