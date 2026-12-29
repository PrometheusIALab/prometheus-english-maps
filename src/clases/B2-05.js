// Clase «past perfect». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B2-05 (oskarko, CC BY 4.0).
export default {
  id: 'B2-05',
  titulo: 'Past perfect: ya había…', corto: 'had + participio',
  bajada: 'Vas a poder contar qué había pasado antes de otro momento del pasado.',
  centro: { en: 'When I arrived at the station, the train had already left.', es: 'Cuando llegué a la estación, el tren ya se había ido.', texto: 'El <b>past perfect</b> es el «pasado del pasado»: <b>had</b> y el participio, para lo que pasó <b>antes</b> de otro momento pasado.' },
  ramas: [
    {
      punto: 'forma', titulo: 'La forma', resumen: 'had + participio',
      texto: ['Se arma con <b>had</b> y el participio, igual para todas las personas: <b>She had left.</b> (se había ido). Al hablar: <b>she’d left</b>.', 'Negativa: <b>hadn’t left</b>. Pregunta: <b>Had she left?</b> — <b>Yes, she had.</b> / <b>No, she hadn’t.</b>'],
      frases: [['She had left.', 'Ella se había ido.'], ['We hadn’t eaten yet.', 'Todavía no habíamos comido.'], ['Had you seen it before?', '¿Lo habías visto antes?']],
      error: ['She had went home.', 'She had gone home.'],
      guiada: { es: 'Ya habían terminado.', q: 'They ___ already finished.', frase: 'They had already finished.', ok: 'had', ops: { have: 'Es el pasado del pasado: <b>had</b>.', had: '<b>Had</b> y el participio.', has: 'Va <b>had</b>, igual para todos.' } },
    },
    {
      punto: 'antes', titulo: 'Lo que pasó antes', resumen: 'the film had started',
      texto: ['Cuando hay <b>dos cosas pasadas</b>, la que pasó <b>primero</b> va en past perfect y la otra en pasado simple.', '<b>When I arrived, the film had started</b>: primero empezó la película, después llegué. Con <b>When I arrived, the film started</b>, empezó cuando llegué.'],
      frases: [['When I arrived, the film had started.', 'Cuando llegué, la película ya había empezado.'], ['I realised I had left my keys at home.', 'Me di cuenta de que me había olvidado las llaves en casa.'], ['She was nervous because she had never flown.', 'Estaba nerviosa porque nunca había volado.']],
      error: ['When I arrived, the train already left.', 'When I arrived, the train had already left.'],
      guiada: { es: 'Cuando llegamos, la fiesta ya había terminado.', q: 'When we arrived, the party ___.', frase: 'When we arrived, the party had finished.', ok: 'had finished', ops: { finished: 'Así terminó cuando llegaron. Si terminó antes: <b>had finished</b>.', 'had finished': 'Pasó primero: past perfect.', 'has finished': 'Es el pasado del pasado: <b>had</b>.' } },
    },
    {
      punto: 'claves', titulo: 'Palabras que ayudan', resumen: 'by the time, already, never before',
      texto: ['Aparecen mucho con el past perfect: <b>by the time</b> (para cuando), <b>already</b>, <b>just</b>, <b>never… before</b>, <b>when</b>, <b>before</b>, <b>after</b>.', '<b>By the time we arrived, they had gone.</b> <b>I had never seen snow before that trip.</b>'],
      frases: [['By the time we arrived, they had gone.', 'Para cuando llegamos, ya se habían ido.'], ['I had never seen snow before that trip.', 'Nunca había visto nieve antes de ese viaje.'], ['She had just gone out when you called.', 'Acababa de salir cuando llamaste.']],
      error: ['By the time we arrived, they have gone.', 'By the time we arrived, they had gone.'],
      guiada: { es: 'Para cuando me levanté, ya se habían ido.', q: '___ I got up, they had gone.', frase: 'By the time I got up, they had gone.', ok: 'By the time', ops: { 'By the time': '«Para cuando»: <b>By the time</b>.', Until: '<b>Until</b> es «hasta que».', 'In the time': 'Se dice <b>By the time</b>.' } },
    },
    {
      punto: 'continuo', titulo: 'Had been + -ing', resumen: 'I had been waiting',
      texto: ['El past perfect continuo es <b>had been</b> y el verbo con <b>-ing</b>. Cuenta cuánto tiempo <b>venía pasando</b> algo antes de un momento pasado.', '<b>I had been waiting for an hour when he came</b>: hacía una hora que esperaba cuando llegó.'],
      frases: [['I had been waiting for an hour when he came.', 'Hacía una hora que esperaba cuando llegó.'], ['She was tired because she had been working all day.', 'Estaba cansada porque había estado trabajando todo el día.'], ['They had been living there for ten years.', 'Hacía diez años que vivían ahí.']],
      error: ['I had been wait for an hour.', 'I had been waiting for an hour.'],
      guiada: { es: 'Hacía dos horas que manejábamos cuando paramos.', q: 'We ___ for two hours when we stopped.', frase: 'We had been driving for two hours when we stopped.', ok: 'had been driving', ops: { 'had driven': 'Para la duración se prefiere <b>had been driving</b>.', 'had been driving': 'Duración antes de otro momento.', 'were drove': 'Va <b>had been</b> y -ing.' } },
    },
    {
      punto: 'simplecont', titulo: '¿Simple o continuo?', resumen: 'had written 3 / had been running',
      texto: ['El simple cuenta un <b>resultado</b> o una cantidad: <b>I had written three emails.</b> El continuo cuenta una <b>actividad que duró</b>: <b>I was tired because I’d been running.</b>', 'Los verbos de estado (<b>know</b>, <b>like</b>, <b>own</b>, <b>be</b>) van solo en simple: <b>I had known her for years</b>.'],
      frases: [['I had written three emails by ten o’clock.', 'Para las diez ya había escrito tres mails.'], ['I was tired because I’d been running.', 'Estaba cansado porque había estado corriendo.'], ['I had known her for years.', 'La conocía desde hacía años.']],
      error: ['I had been knowing her for years.', 'I had known her for years.'],
      guiada: { es: 'Le dolía la mano: había estado escribiendo todo el día.', q: 'Her hand hurt because she ___ all day.', frase: 'Her hand hurt because she had been writing all day.', ok: 'had been writing', ops: { 'had written': 'Importa la actividad que duró: continuo.', 'had been writing': 'Actividad larga: <b>had been writing</b>.', 'has been writing': 'Es el pasado del pasado: <b>had</b>.' } },
    },
    {
      punto: 'consejo', titulo: 'Cuidados', resumen: 'she’d gone, before, had went',
      texto: ['<b>’d</b> con participio es <b>had</b>: <b>she’d gone</b>. Y siempre el participio: <b>had gone</b>, nunca <b>had went</b>.', 'Si <b>before</b> o <b>after</b> ya dejan claro el orden, el pasado simple también vale: <b>I left after she arrived</b> = <b>I left after she had arrived</b>.'],
      frases: [['She’d gone before I got there.', 'Se había ido antes de que yo llegara.'], ['I left after she arrived.', 'Me fui después de que llegó.'], ['I left after she had arrived.', 'Me fui después de que había llegado.']],
      error: ['They had went to bed.', 'They had gone to bed.'],
      guiada: { es: 'En «she’d gone», ¿qué es ’d?', q: '', frase: 'She’d gone before I got there.', ok: 'had', ops: { had: 'Sigue un participio (<b>gone</b>): <b>had</b>.', would: 'Con <b>would</b> vendría la forma base: <b>she’d go</b>.', did: '<b>’d</b> no es <b>did</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Un día complicado', texto: 'Euge le cuenta a su amiga Lu cómo fue su primer día en un trabajo nuevo.',
    lineas: [
      ['Lu', 'How was your first day?', '¿Cómo fue tu primer día?', 'forma'],
      ['Euge', 'Terrible! When I got to the office, the meeting had already started.', '¡Terrible! Cuando llegué a la oficina, la reunión ya había empezado.', 'antes'],
      ['Euge', 'I had been waiting for the bus for forty minutes.', 'Hacía cuarenta minutos que esperaba el colectivo.', 'continuo'],
      ['Lu', 'Oh no! Had you told them?', '¡Uy! ¿Les habías avisado?', 'consejo'],
      ['Euge', 'Yes, but by the time I arrived, they had chosen the new manager.', 'Sí, pero para cuando llegué, ya habían elegido al nuevo gerente.', 'claves'],
      ['Euge', 'And I had prepared a whole presentation!', '¡Y yo había preparado toda una presentación!', 'simplecont'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'f1', punto: 'forma', tipo: 'elegir', es: 'Ella se había ido.', q: 'She ___ left.', ops: ['had', 'has', 'have'], ok: ['had'], frase: 'She had left.', porque: '<b>Had</b> y participio.' },
    { id: 'f2', punto: 'forma', tipo: 'escribir', es: 'Todavía no habíamos comido.', q: 'We ___ eaten yet.', ok: ['hadn’t', 'had not'], errs: { 'haven’t': 'Es el pasado del pasado: <b>hadn’t</b>.', 'didn’t': 'Con el participio: <b>hadn’t</b>.' }, frase: 'We hadn’t eaten yet.', porque: '<b>Hadn’t eaten</b>.' },
    { id: 'f3', punto: 'forma', tipo: 'ordenar', es: '¿Lo habías visto antes?', ok: ['Had you seen it before?'], frase: 'Had you seen it before?', porque: 'Se adelanta <b>had</b>.' },
    { id: 'f4', punto: 'forma', tipo: 'escribir', es: 'Se había ido a casa.', q: 'She had ___ home.', ok: ['gone', 'been'], errs: { went: '<b>Went</b> es pasado. Va el participio: <b>gone</b>.', go: 'Va el participio.' }, frase: 'She had gone home.', porque: '<b>Had gone</b>, nunca <b>had went</b>.' },
    { id: 'f5', punto: 'forma', tipo: 'elegir', es: '¿Lo había visto antes? Sí.', q: 'Had she seen it before? ___', ops: ['Yes, she had.', 'Yes, she did.', 'Yes, she has.'], ok: ['Yes, she had.'], frase: 'Had she seen it before? Yes, she had.', porque: 'Respuesta corta con <b>had</b>.' },
    { id: 'f6', punto: 'forma', tipo: 'elegir', es: '¿Cambia «had» con she o he?', q: '', ops: ['No, es igual para todos.', 'Sí, va has.', 'Sí, va haded.'], ok: ['No, es igual para todos.'], frase: 'She had left.', porque: '<b>Had</b> para todas las personas.' },

    { id: 'a1', punto: 'antes', tipo: 'elegir', es: 'Cuando llegué, la película ya había empezado.', q: '', ops: ['When I arrived, the film had started.', 'When I arrived, the film has started.', 'When I had arrived, the film starts.'], ok: ['When I arrived, the film had started.'], frase: 'When I arrived, the film had started.', porque: 'Lo que pasó primero: past perfect.' },
    { id: 'a2', punto: 'antes', tipo: 'escribir', es: 'Me di cuenta de que me había olvidado las llaves.', q: 'I realised I had ___ my keys at home.', ok: ['left', 'forgotten'], errs: { leave: 'Va el participio: <b>left</b>.', leaved: '<b>Leave</b> es irregular: <b>left</b>.' }, frase: 'I realised I had left my keys at home.', porque: 'Primero las olvidó, después se dio cuenta.' },
    { id: 'a3', punto: 'antes', tipo: 'ordenar', es: 'Estaba nerviosa porque nunca había volado.', ok: ['She was nervous because she had never flown.'], frase: 'She was nervous because she had never flown.', porque: '<b>Had never flown</b>.' },
    { id: 'a4', punto: 'antes', tipo: 'escribir', es: 'Cuando llegamos, la fiesta ya había terminado.', q: 'When we arrived, the party ___ finished.', ok: ['had'], errs: { has: 'Es el pasado del pasado: <b>had</b>.', was: 'Va <b>had finished</b>.' }, frase: 'When we arrived, the party had finished.', porque: 'Terminó antes de que llegaran.' },
    { id: 'a5', punto: 'antes', tipo: 'elegir', es: '«When I arrived, the film started.» ¿Qué pasó?', q: '', ops: ['Empezó justo cuando llegó.', 'Ya había empezado antes.', 'No empezó.'], ok: ['Empezó justo cuando llegó.'], frase: 'When I arrived, the film started.', porque: 'Con pasado simple, una después de la otra.' },
    { id: 'a6', punto: 'antes', tipo: 'elegir', es: '¿Qué acción va en past perfect?', q: '', ops: ['la que pasó primero', 'la que pasó al final', 'la más larga'], ok: ['la que pasó primero'], frase: 'the film had started', porque: 'El pasado del pasado.' },

    { id: 'k1', punto: 'claves', tipo: 'elegir', es: 'Para cuando llegamos, ya se habían ido.', q: '', ops: ['By the time we arrived, they had gone.', 'By the time we arrived, they have gone.', 'Until we arrived, they had gone.'], ok: ['By the time we arrived, they had gone.'], frase: 'By the time we arrived, they had gone.', porque: '<b>By the time</b> y past perfect.' },
    { id: 'k2', punto: 'claves', tipo: 'escribir', es: 'Nunca había visto nieve antes de ese viaje.', q: 'I had ___ seen snow before that trip.', ok: ['never'], errs: { ever: '«Nunca» es <b>never</b>.', not: 'Para «nunca», <b>never</b>.' }, frase: 'I had never seen snow before that trip.', porque: '<b>Had never… before</b>.' },
    { id: 'k3', punto: 'claves', tipo: 'ordenar', es: 'Acababa de salir cuando llamaste.', ok: ['She had just gone out when you called.'], frase: 'She had just gone out when you called.', porque: '<b>Had just</b>: acababa de.' },
    { id: 'k4', punto: 'claves', tipo: 'escribir', es: 'Para cuando me levanté, ya se habían ido.', q: 'By the ___ I got up, they had gone.', ok: ['time'], errs: { moment: 'Se dice <b>By the time</b>.' }, frase: 'By the time I got up, they had gone.', porque: '<b>By the time</b>.' },
    { id: 'k5', punto: 'claves', tipo: 'elegir', es: 'Ya habían cenado cuando llegué.', q: 'They ___ dinner when I arrived.', ops: ['had already had', 'already have had', 'had already have'], ok: ['had already had'], frase: 'They had already had dinner when I arrived.', porque: '<b>Had already</b> y participio (<b>had</b>).' },
    { id: 'k6', punto: 'claves', tipo: 'elegir', es: '¿Qué quiere decir «by the time»?', q: '', ops: ['para cuando', 'mientras', 'después de mucho tiempo'], ok: ['para cuando'], frase: 'by the time we arrived', porque: 'Marca el momento límite.' },

    { id: 'c1', punto: 'continuo', tipo: 'elegir', es: 'Hacía una hora que esperaba cuando llegó.', q: 'I ___ for an hour when he came.', ops: ['had been waiting', 'have been waiting', 'had waiting'], ok: ['had been waiting'], frase: 'I had been waiting for an hour when he came.', porque: '<b>Had been</b> y -ing.' },
    { id: 'c2', punto: 'continuo', tipo: 'escribir', es: 'Estaba cansada porque había estado trabajando todo el día.', q: 'She was tired because she had been ___ all day.', ok: ['working'], errs: { worked: 'Después de <b>had been</b>, -ing.', work: 'Va con -ing.' }, frase: 'She was tired because she had been working all day.', porque: '<b>Had been working</b>.' },
    { id: 'c3', punto: 'continuo', tipo: 'ordenar', es: 'Hacía diez años que vivían ahí.', ok: ['They had been living there for ten years.'], frase: 'They had been living there for ten years.', porque: 'Duración antes de un momento pasado.' },
    { id: 'c4', punto: 'continuo', tipo: 'escribir', es: 'Hacía dos horas que manejábamos cuando paramos.', q: 'We had ___ driving for two hours when we stopped.', ok: ['been'], errs: { be: 'Va <b>had been</b>.', being: 'Va <b>had been</b>.' }, frase: 'We had been driving for two hours when we stopped.', porque: '<b>Had been driving</b>.' },
    { id: 'c5', punto: 'continuo', tipo: 'elegir', es: '¿Con qué se arma el past perfect continuo?', q: '', ops: ['had been y el verbo con -ing', 'had y el verbo con -ing', 'was been y el participio'], ok: ['had been y el verbo con -ing'], frase: 'had been waiting', porque: '<b>Had been</b> y -ing.' },
    { id: 'c6', punto: 'continuo', tipo: 'escribir', es: 'Tenía los ojos rojos: había estado llorando.', q: 'Her eyes were red. She had been ___.', ok: ['crying'], errs: { cried: 'Después de <b>had been</b>, -ing.', crieing: 'Se escribe <b>crying</b>.' }, frase: 'Her eyes were red. She had been crying.', porque: 'Una actividad que dejó huella.' },

    { id: 's1', punto: 'simplecont', tipo: 'elegir', es: 'Para las diez ya había escrito tres mails.', q: 'By ten o’clock I ___ three emails.', ops: ['had written', 'had been writing', 'have written'], ok: ['had written'], frase: 'By ten o’clock I had written three emails.', porque: 'Una cantidad, un resultado: simple.' },
    { id: 's2', punto: 'simplecont', tipo: 'escribir', es: 'Estaba cansado porque había estado corriendo.', q: 'I was tired because I’d been ___.', ok: ['running'], errs: { run: 'Va con -ing.', runing: 'Se dobla la n: <b>running</b>.', ran: 'Va con -ing.' }, frase: 'I was tired because I’d been running.', porque: 'Actividad que duró: continuo.' },
    { id: 's3', punto: 'simplecont', tipo: 'ordenar', es: 'La conocía desde hacía años.', ok: ['I had known her for years.'], frase: 'I had known her for years.', porque: '<b>Know</b>: solo simple.' },
    { id: 's4', punto: 'simplecont', tipo: 'elegir', es: 'La conocía desde hacía años. ¿Cuál está bien?', q: '', ops: ['I had known her for years.', 'I had been knowing her for years.', 'I have been knowing her for years.'], ok: ['I had known her for years.'], frase: 'I had known her for years.', porque: 'Verbo de estado: sin -ing.' },
    { id: 's5', punto: 'simplecont', tipo: 'escribir', es: 'Le dolía la mano: había estado escribiendo todo el día.', q: 'Her hand hurt because she had been ___ all day.', ok: ['writing'], errs: { written: 'Después de <b>had been</b>, -ing.', writting: 'Con una sola t: <b>writing</b>.' }, frase: 'Her hand hurt because she had been writing all day.', porque: 'Actividad larga: continuo.' },
    { id: 's6', punto: 'simplecont', tipo: 'elegir', es: '¿Qué cuenta el simple?', q: '', ops: ['un resultado o una cantidad', 'cuánto duró algo', 'algo del futuro'], ok: ['un resultado o una cantidad'], frase: 'I had written three emails.', porque: 'El continuo cuenta la duración.' },

    { id: 'x1', punto: 'consejo', tipo: 'elegir', es: 'Se habían ido a dormir.', q: '', ops: ['They had gone to bed.', 'They had went to bed.', 'They had go to bed.'], ok: ['They had gone to bed.'], frase: 'They had gone to bed.', porque: 'Siempre el participio: <b>gone</b>.' },
    { id: 'x2', punto: 'consejo', tipo: 'elegir', es: 'En «she’d gone», ’d es…', q: '', ops: ['had', 'would', 'did'], ok: ['had'], frase: 'She’d gone.', porque: 'Sigue un participio.' },
    { id: 'x3', punto: 'consejo', tipo: 'ordenar', es: 'Se había ido antes de que yo llegara.', ok: ['She’d gone before I got there.'], frase: 'She’d gone before I got there.', porque: '<b>She’d gone</b> = <b>she had gone</b>.' },
    { id: 'x4', punto: 'consejo', tipo: 'elegir', es: '¿«I left after she arrived» está bien?', q: '', ops: ['Sí: after ya deja claro el orden.', 'No: tiene que ser had arrived.', 'No: tiene que ser has arrived.'], ok: ['Sí: after ya deja claro el orden.'], frase: 'I left after she arrived.', porque: 'Con <b>before</b> o <b>after</b>, el past perfect es opcional.' },
    { id: 'x5', punto: 'consejo', tipo: 'escribir', es: 'Nunca había comido algo tan rico.', q: 'I had never ___ anything so delicious.', ok: ['eaten', 'tasted', 'had'], errs: { ate: 'Va el participio: <b>eaten</b>.', eat: 'Va el participio.' }, frase: 'I had never eaten anything so delicious.', porque: '<b>Eat, ate, eaten</b>.' },
    { id: 'x6', punto: 'consejo', tipo: 'escribir', es: 'Ya habían visto la película.', q: 'They had already ___ the film.', ok: ['seen', 'watched'], errs: { saw: 'Va el participio: <b>seen</b>.', see: 'Va el participio.' }, frase: 'They had already seen the film.', porque: '<b>See, saw, seen</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá algo que ya había pasado cuando llegaste a algún lado.', modelo: 'When I got to the bank, it had already closed.', trad: 'Cuando llegué al banco, ya había cerrado.', mirar: ['Lo que pasó primero: had y participio.'] },
    { id: 'w2', es: 'Contá algo que nunca habías hecho antes de un viaje o un trabajo.', modelo: 'I had never used Excel macros before I started this job.', trad: 'Nunca había usado macros de Excel antes de empezar este trabajo.', mirar: ['Had never… before.'] },
    { id: 'w3', es: 'Contá por qué estabas cansado un día.', modelo: 'I was exhausted because I had been working since six in the morning.', trad: 'Estaba agotado porque había estado trabajando desde las seis de la mañana.', mirar: ['Had been y -ing para la duración.'] },
  ],
  pron: `a:a after:áfter all:ol already:olrédi an:an and:and anything:énizing arrived:aráivd at:at bank:bank because:bicós bed:bed been:bin before:bifór bus:bas but:bat by:bái called:cold came:kéim chosen:chóusen closed:clóusd crying:kráiin
day:déi delicious:dilíshos dinner:díner driving:dráiving eaten:íiten emails:íimeils excel:éksel exhausted:igsóstid eyes:áis film:film finished:fínisht first:ferst flown:flóun for:for forty:fórti gone:gon got:got had:jad hadn't:jádent
hand:jand he:ji her:jer home:jóum hour:áuer hours:áuers how:jáu hurt:jert i:ái i'd:áid in:in it:it job:dyab just:dyast keys:kíis known:nóun left:left living:líving macros:mákrous manager:mánayer meeting:míiting minutes:mínits morning:mórning
my:mái nervous:nérvos never:néver new:niu no:nóu o'clock:oklók office:ófis oh:óu out:áut party:párti prepared:pripérd presentation:presentéishon realised:ríalaisd red:red running:ráning seen:síin she:shi she'd:shid since:sins six:siks
snow:snóu so:sóu started:stártid station:stéishon stopped:stopt ten:ten terrible:térribol that:dat the:de them:dem there:der they:déi this:dis three:zri time:táim tired:táierd to:tu told:tóuld train:tréin trip:trip two:tu up:ap used:iusd
waiting:uéiting was:uós we:ui were:uér when:uén whole:jóul working:uérking writing:ráiting written:ríten years:íirs yes:ies yet:iet you:iu your:ior`,
};
