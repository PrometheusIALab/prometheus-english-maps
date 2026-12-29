// Clase «present perfect continuous». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B2-06 (oskarko, CC BY 4.0).
export default {
  id: 'B2-06',
  titulo: 'Llevo una hora esperando', corto: 'have been + -ing',
  bajada: 'Vas a poder decir cuánto hace que venís haciendo algo y explicar lo que se nota ahora.',
  centro: { en: 'I’ve been waiting for an hour, and I’ve been calling you all morning!', es: '¡Llevo una hora esperando y te estuve llamando toda la mañana!', texto: 'El <b>present perfect continuous</b> es <b>have</b> o <b>has been</b> y el verbo con <b>-ing</b>. Cuenta algo que <b>empezó antes y sigue</b>, o que <b>acaba de parar</b> y se nota.' },
  ramas: [
    {
      punto: 'forma', titulo: 'La forma', resumen: 'have / has been + -ing',
      texto: ['Con <b>I</b>, <b>you</b>, <b>we</b>, <b>they</b>: <b>have been</b> y el verbo con -ing. Con <b>he</b>, <b>she</b>, <b>it</b>: <b>has been</b>.', 'Al hablar se contrae: <b>I’ve been</b>, <b>she’s been</b>. <b>Been</b> no cambia nunca.'],
      frases: [['I’ve been working all day.', 'Estuve trabajando todo el día.'], ['She’s been studying since nine.', 'Está estudiando desde las nueve.'], ['It’s been raining since Monday.', 'Llueve desde el lunes.']],
      error: ['She have been studying.', 'She has been studying.'],
      guiada: { es: 'Llueve desde el lunes.', q: 'It ___ raining since Monday.', frase: 'It has been raining since Monday.', ok: 'has been', ops: { 'have been': 'Con <b>it</b> va <b>has been</b>.', 'has been': '<b>Has been</b> y -ing.', 'is been': 'Va <b>has been</b>.' } },
    },
    {
      punto: 'duracion', titulo: 'Desde hace…, llevo…', resumen: 'I’ve been waiting for an hour',
      texto: ['Para algo que <b>empezó en el pasado y sigue ahora</b>, sobre todo con <b>for</b>, <b>since</b> o <b>How long…?</b>: <b>I’ve been waiting for an hour.</b>', 'Es nuestro «llevo una hora esperando» o «hace una hora que espero». <b>I am waiting for an hour</b> está mal.'],
      frases: [['I’ve been waiting for an hour.', 'Llevo una hora esperando.'], ['How long have you been living here?', '¿Hace cuánto que vivís acá?'], ['We’ve been learning English since March.', 'Estudiamos inglés desde marzo.']],
      error: ['I am waiting here for an hour.', 'I’ve been waiting here for an hour.'],
      guiada: { es: 'Hace dos años que trabajo acá.', q: 'I ___ here for two years.', frase: 'I have been working here for two years.', ok: 'have been working', ops: { 'am working': 'Algo que sigue desde antes: <b>have been working</b>.', 'have been working': '<b>Have been</b> y -ing con <b>for</b>.', work: 'Va <b>have been working</b>.' } },
    },
    {
      punto: 'huella', titulo: 'Lo que se nota ahora', resumen: 'You’re wet! I’ve been running',
      texto: ['También cuenta una actividad que <b>acaba de parar</b> y deja huella: “You’re wet!” — <b>I’ve been running.</b> (estuve corriendo).', 'Con <b>lately</b> o <b>recently</b> habla de algo que pasa últimamente: <b>I’ve been feeling tired lately.</b>'],
      frases: [['You’re wet! I’ve been running.', '¡Estás empapado! Estuve corriendo.'], ['Your eyes are red. Have you been crying?', 'Tenés los ojos rojos. ¿Estuviste llorando?'], ['I’ve been feeling tired lately.', 'Últimamente me siento cansado.']],
      error: ['Your hands are dirty. What did you been doing?', 'Your hands are dirty. What have you been doing?'],
      guiada: { es: 'Tenés las manos sucias. ¿Qué estuviste haciendo?', q: 'Your hands are dirty. What ___?', frase: 'Your hands are dirty. What have you been doing?', ok: 'have you been doing', ops: { 'did you do': 'Se nota ahora: <b>have you been doing</b>.', 'have you been doing': 'Actividad reciente que deja huella.', 'are you doing': 'Ya paró: <b>have you been doing</b>.' } },
    },
    {
      punto: 'negpreg', titulo: 'Negar y preguntar', resumen: 'hasn’t been, Have you been…?',
      texto: ['Para negar: <b>haven’t been</b> o <b>hasn’t been</b> y -ing: <b>She hasn’t been sleeping well.</b>', 'Para preguntar se adelanta <b>have</b> o <b>has</b>: <b>Have you been crying?</b> — <b>Yes, I have.</b> / <b>No, I haven’t.</b>'],
      frases: [['She hasn’t been sleeping well.', 'No está durmiendo bien.'], ['Have you been crying? No, I haven’t.', '¿Estuviste llorando? No.'], ['What have you been doing all day?', '¿Qué estuviste haciendo todo el día?']],
      error: ['Has she been sleep well?', 'Has she been sleeping well?'],
      guiada: { es: 'Últimamente no dormimos bien.', q: 'We ___ well lately.', frase: 'We haven’t been sleeping well lately.', ok: 'haven’t been sleeping', ops: { 'aren’t sleeping': 'Algo de las últimas semanas: <b>haven’t been sleeping</b>.', 'haven’t been sleeping': '<b>Haven’t been</b> y -ing.', 'hasn’t been sleeping': 'Con <b>we</b> va <b>haven’t</b>.' } },
    },
    {
      punto: 'simplecont', titulo: '¿Simple o continuo?', resumen: 'I’ve been writing / I’ve written three',
      texto: ['El continuo mira la <b>actividad</b> y cuánto duró: <b>I’ve been writing emails all morning.</b>', 'El simple mira el <b>resultado</b> o cuántos: <b>I’ve written ten emails.</b> Si decís un número de cosas terminadas, va el simple.'],
      frases: [['I’ve been writing emails all morning.', 'Estuve escribiendo mails toda la mañana.'], ['I’ve written ten emails.', 'Escribí diez mails.'], ['She’s been painting the house. She’s painted two rooms.', 'Está pintando la casa. Ya pintó dos cuartos.']],
      error: ['I’ve been writing ten emails.', 'I’ve written ten emails.'],
      guiada: { es: 'Ya miré tres capítulos de la serie.', q: 'I ___ three episodes of the series.', frase: 'I’ve watched three episodes of the series.', ok: 'have watched', ops: { 'have been watching': 'Con un número de cosas terminadas va el simple.', 'have watched': 'Resultado, cuántos: simple.', 'am watching': 'Ya los miraste: <b>have watched</b>.' } },
    },
    {
      punto: 'estado', titulo: 'Verbos de estado', resumen: 'I’ve known her for years',
      texto: ['Los verbos de estado (<b>know</b>, <b>like</b>, <b>want</b>, <b>believe</b>, <b>own</b>) no van con -ing. Aunque digas «hace años que», van en simple: <b>I’ve known her for years.</b>', 'Con verbos como <b>live</b> o <b>work</b> se pueden usar los dos con casi el mismo sentido: <b>I’ve lived here</b> / <b>I’ve been living here</b>.'],
      frases: [['I’ve known her for years.', 'La conozco desde hace años.'], ['He’s wanted that bike since he was ten.', 'Quiere esa bici desde los diez años.'], ['I’ve lived here for ten years.', 'Hace diez años que vivo acá.']],
      error: ['I’ve been knowing her for years.', 'I’ve known her for years.'],
      guiada: { es: 'Hace años que tengo este reloj.', q: 'I ___ this watch for years.', frase: 'I’ve had this watch for years.', ok: 'have had', ops: { 'have been having': '<b>Have</b> como «tener» es de estado: simple.', 'have had': 'Estado: <b>have had</b>.', 'am having': 'Algo que sigue desde antes: <b>have had</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Esperando a Nico', texto: 'Paula espera a su amigo Nico en un café. Él llega tarde y transpirado.',
    lineas: [
      ['Paula', 'Finally! I’ve been waiting for forty minutes!', '¡Por fin! ¡Llevo cuarenta minutos esperando!', 'duracion'],
      ['Nico', 'Sorry! I’ve been running from the bus stop.', '¡Perdón! Vine corriendo desde la parada.', 'huella'],
      ['Paula', 'Have you been working late again?', '¿Estuviste trabajando hasta tarde otra vez?', 'negpreg'],
      ['Nico', 'Yes. My boss has been giving me extra work this week.', 'Sí. Mi jefe me está dando trabajo extra esta semana.', 'forma'],
      ['Nico', 'I’ve finished three reports today.', 'Hoy terminé tres informes.', 'simplecont'],
      ['Paula', 'Well, I’ve known you for ten years, and you’re always late!', 'Bueno, te conozco hace diez años, ¡y siempre llegás tarde!', 'estado'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'f1', punto: 'forma', tipo: 'elegir', es: 'Está estudiando desde las nueve.', q: 'She ___ since nine.', ops: ['has been studying', 'have been studying', 'is been studying'], ok: ['has been studying'], frase: 'She has been studying since nine.', porque: 'Con <b>she</b>: <b>has been</b>.' },
    { id: 'f2', punto: 'forma', tipo: 'escribir', es: 'Estuve trabajando todo el día.', q: 'I’ve been ___ all day.', ok: ['working'], errs: { worked: 'Después de <b>been</b>, -ing.', work: 'Va con -ing.' }, frase: 'I’ve been working all day.', porque: '<b>Been working</b>.' },
    { id: 'f3', punto: 'forma', tipo: 'ordenar', es: 'Llueve desde el lunes.', ok: ['It’s been raining since Monday.'], frase: 'It’s been raining since Monday.', porque: '<b>It’s been</b> = <b>it has been</b>.' },
    { id: 'f4', punto: 'forma', tipo: 'escribir', es: 'Llueve desde el lunes (sin contraer).', q: 'It ___ been raining since Monday.', ok: ['has'], errs: { have: 'Con <b>it</b> va <b>has</b>.', is: 'Va <b>has been</b>.' }, frase: 'It has been raining since Monday.', porque: '<b>Has been</b>.' },
    { id: 'f5', punto: 'forma', tipo: 'elegir', es: 'En «She’s been working», ¿qué es ’s?', q: '', ops: ['has', 'is', 'was'], ok: ['has'], frase: 'She’s been working.', porque: 'Antes de <b>been</b>, ’s es <b>has</b>.' },
    { id: 'f6', punto: 'forma', tipo: 'elegir', es: 'Estuvimos limpiando toda la tarde.', q: 'We ___ all afternoon.', ops: ['have been cleaning', 'has been cleaning', 'have been clean'], ok: ['have been cleaning'], frase: 'We have been cleaning all afternoon.', porque: 'Con <b>we</b>: <b>have been</b> y -ing.' },

    { id: 'd1', punto: 'duracion', tipo: 'elegir', es: 'Llevo una hora esperando.', q: '', ops: ['I’ve been waiting for an hour.', 'I am waiting for an hour.', 'I wait since an hour.'], ok: ['I’ve been waiting for an hour.'], frase: 'I’ve been waiting for an hour.', porque: '«Llevo… -ando»: <b>have been</b> y -ing.' },
    { id: 'd2', punto: 'duracion', tipo: 'escribir', es: '¿Hace cuánto que vivís acá?', q: 'How long have you been ___ here?', ok: ['living'], errs: { lived: 'Después de <b>been</b>, -ing.', live: 'Va con -ing.' }, frase: 'How long have you been living here?', porque: '<b>How long have you been</b>.' },
    { id: 'd3', punto: 'duracion', tipo: 'ordenar', es: 'Estudiamos inglés desde marzo.', ok: ['We’ve been learning English since March.'], frase: 'We’ve been learning English since March.', porque: '<b>Since March</b> y continuo.' },
    { id: 'd4', punto: 'duracion', tipo: 'escribir', es: 'Hace dos años que trabajo acá.', q: 'I ___ been working here for two years.', ok: ['have'], errs: { am: 'Va <b>have been</b>.', has: 'Con <b>I</b> va <b>have</b>.' }, frase: 'I have been working here for two years.', porque: '<b>Have been working</b>.' },
    { id: 'd5', punto: 'duracion', tipo: 'elegir', es: 'Hace media hora que te estoy llamando.', q: '___ you for half an hour.', ops: ['I’ve been calling', 'I’m calling', 'I call'], ok: ['I’ve been calling'], frase: 'I’ve been calling you for half an hour.', porque: 'Empezó antes y sigue.' },
    { id: 'd6', punto: 'duracion', tipo: 'elegir', es: '¿Cómo se dice «llevo dos horas estudiando»?', q: '', ops: ['I’ve been studying for two hours.', 'I carry two hours studying.', 'I’m studying for two hours.'], ok: ['I’ve been studying for two hours.'], frase: 'I’ve been studying for two hours.', porque: '«Llevo»: <b>have been</b> y -ing.' },

    { id: 'h1', punto: 'huella', tipo: 'elegir', es: '¡Estás empapado! Estuve corriendo.', q: 'You’re wet! ___.', ops: ['I’ve been running', 'I run', 'I’m running yesterday'], ok: ['I’ve been running'], frase: 'You’re wet! I’ve been running.', porque: 'Acaba de parar y se nota.' },
    { id: 'h2', punto: 'huella', tipo: 'escribir', es: 'Tenés los ojos rojos. ¿Estuviste llorando?', q: 'Your eyes are red. Have you been ___?', ok: ['crying'], errs: { cried: 'Después de <b>been</b>, -ing.', cry: 'Va con -ing.' }, frase: 'Your eyes are red. Have you been crying?', porque: '<b>Have you been crying</b>.' },
    { id: 'h3', punto: 'huella', tipo: 'ordenar', es: 'Últimamente me siento cansado.', ok: ['I’ve been feeling tired lately.'], frase: 'I’ve been feeling tired lately.', porque: '<b>Lately</b>: últimamente.' },
    { id: 'h4', punto: 'huella', tipo: 'escribir', es: 'Tenés las manos sucias. ¿Qué estuviste haciendo?', q: 'Your hands are dirty. What have you been ___?', ok: ['doing'], errs: { did: 'Después de <b>been</b>, -ing.', done: 'Después de <b>been</b>, -ing.' }, frase: 'Your hands are dirty. What have you been doing?', porque: '<b>What have you been doing</b>.' },
    { id: 'h5', punto: 'huella', tipo: 'elegir', es: 'Huele a pintura. ¿Estuvieron pintando?', q: '', ops: ['It smells of paint. Have they been painting?', 'It smells of paint. Did they been painting?', 'It smells of paint. Are they painted?'], ok: ['It smells of paint. Have they been painting?'], frase: 'It smells of paint. Have they been painting?', porque: 'Lo que se nota ahora.' },
    { id: 'h6', punto: 'huella', tipo: 'elegir', es: '¿Qué quiere decir «lately»?', q: '', ops: ['últimamente', 'tarde', 'después'], ok: ['últimamente'], frase: 'I’ve been feeling tired lately.', porque: '<b>Lately</b> no es «tarde» (<b>late</b>).' },

    { id: 'n1', punto: 'negpreg', tipo: 'elegir', es: 'No está durmiendo bien.', q: 'She ___ well.', ops: ['hasn’t been sleeping', 'haven’t been sleeping', 'isn’t been sleeping'], ok: ['hasn’t been sleeping'], frase: 'She hasn’t been sleeping well.', porque: '<b>Hasn’t been</b> y -ing.' },
    { id: 'n2', punto: 'negpreg', tipo: 'escribir', es: '¿Estuviste llorando? No.', q: 'Have you been crying? No, I ___.', ok: ['haven’t', 'have not'], errs: { 'didn’t': 'La pregunta es con <b>have</b>: <b>haven’t</b>.', 'hasn’t': 'Con <b>I</b>: <b>haven’t</b>.' }, frase: 'Have you been crying? No, I haven’t.', porque: '<b>No, I haven’t</b>.' },
    { id: 'n3', punto: 'negpreg', tipo: 'ordenar', es: '¿Qué estuviste haciendo todo el día?', ok: ['What have you been doing all day?'], frase: 'What have you been doing all day?', porque: '<b>What have you been doing</b>.' },
    { id: 'n4', punto: 'negpreg', tipo: 'escribir', es: 'Últimamente no dormimos bien.', q: 'We ___ been sleeping well lately.', ok: ['haven’t', 'have not'], errs: { 'hasn’t': 'Con <b>we</b>: <b>haven’t</b>.', 'aren’t': 'Va <b>haven’t been</b>.' }, frase: 'We haven’t been sleeping well lately.', porque: '<b>Haven’t been sleeping</b>.' },
    { id: 'n5', punto: 'negpreg', tipo: 'elegir', es: '¿Ella estuvo estudiando? Sí.', q: 'Has she been studying? ___', ops: ['Yes, she has.', 'Yes, she is.', 'Yes, she been.'], ok: ['Yes, she has.'], frase: 'Has she been studying? Yes, she has.', porque: 'Respuesta corta con <b>has</b>.' },
    { id: 'n6', punto: 'negpreg', tipo: 'escribir', es: '¿Hace cuánto que esperan?', q: 'How long ___ they been waiting?', ok: ['have'], errs: { has: 'Con <b>they</b>: <b>have</b>.', are: 'Va <b>have</b>.' }, frase: 'How long have they been waiting?', porque: '<b>How long have they been</b>.' },

    { id: 's1', punto: 'simplecont', tipo: 'elegir', es: 'Escribí diez mails.', q: '', ops: ['I’ve written ten emails.', 'I’ve been writing ten emails.', 'I’m writing ten emails since today.'], ok: ['I’ve written ten emails.'], frase: 'I’ve written ten emails.', porque: 'Cuántos terminados: simple.' },
    { id: 's2', punto: 'simplecont', tipo: 'elegir', es: 'Estuve escribiendo mails toda la mañana.', q: '', ops: ['I’ve been writing emails all morning.', 'I’ve written emails all morning ten.', 'I wrote emails all morning since nine.'], ok: ['I’ve been writing emails all morning.'], frase: 'I’ve been writing emails all morning.', porque: 'La actividad y cuánto duró: continuo.' },
    { id: 's3', punto: 'simplecont', tipo: 'ordenar', es: 'Está pintando la casa. Ya pintó dos cuartos.', ok: ['She’s been painting the house. She’s painted two rooms.'], frase: 'She’s been painting the house. She’s painted two rooms.', porque: 'Actividad y resultado.' },
    { id: 's4', punto: 'simplecont', tipo: 'escribir', es: 'Ya miré tres capítulos de la serie.', q: 'I’ve ___ three episodes of the series.', ok: ['watched', 'seen'], errs: { 'been watching': 'Con un número de cosas terminadas va el simple.' }, frase: 'I’ve watched three episodes of the series.', porque: 'Resultado: simple.' },
    { id: 's5', punto: 'simplecont', tipo: 'escribir', es: 'Estuve mirando series toda la tarde.', q: 'I’ve been ___ series all afternoon.', ok: ['watching'], errs: { watched: 'Después de <b>been</b>, -ing.' }, frase: 'I’ve been watching series all afternoon.', porque: 'Actividad que duró: continuo.' },
    { id: 's6', punto: 'simplecont', tipo: 'elegir', es: '¿Qué mira el continuo?', q: '', ops: ['la actividad y cuánto duró', 'cuántas cosas se terminaron', 'una fecha del pasado'], ok: ['la actividad y cuánto duró'], frase: 'I’ve been writing all morning.', porque: 'El simple mira el resultado.' },

    { id: 'e1', punto: 'estado', tipo: 'elegir', es: 'La conozco desde hace años.', q: '', ops: ['I’ve known her for years.', 'I’ve been knowing her for years.', 'I know her since years.'], ok: ['I’ve known her for years.'], frase: 'I’ve known her for years.', porque: '<b>Know</b>: estado, sin -ing.' },
    { id: 'e2', punto: 'estado', tipo: 'escribir', es: 'Hace años que tengo este reloj.', q: 'I’ve ___ this watch for years.', ok: ['had'], errs: { 'been having': '<b>Have</b> como «tener» es de estado.', have: 'Va el participio: <b>had</b>.' }, frase: 'I’ve had this watch for years.', porque: '<b>Have had</b>.' },
    { id: 'e3', punto: 'estado', tipo: 'ordenar', es: 'Quiere esa bici desde los diez años.', ok: ['He’s wanted that bike since he was ten.'], frase: 'He’s wanted that bike since he was ten.', porque: '<b>Want</b>: estado.' },
    { id: 'e4', punto: 'estado', tipo: 'elegir', es: 'Hace diez años que vivo acá. ¿Cuál sirve?', q: '', ops: ['Las dos: I’ve lived / I’ve been living here for ten years.', 'Solo I’ve been living.', 'Solo I live here for ten years.'], ok: ['Las dos: I’ve lived / I’ve been living here for ten years.'], frase: 'I’ve lived here for ten years.', porque: 'Con <b>live</b> y <b>work</b> sirven los dos.' },
    { id: 'e5', punto: 'estado', tipo: 'escribir', es: 'Siempre me gustó el jazz.', q: 'I’ve always ___ jazz.', ok: ['liked', 'loved'], errs: { 'been liking': '<b>Like</b> es de estado: <b>liked</b>.', like: 'Va el participio.' }, frase: 'I’ve always liked jazz.', porque: 'Estado: simple.' },
    { id: 'e6', punto: 'estado', tipo: 'elegir', es: '¿Cuál de estos verbos no va con -ing?', q: '', ops: ['believe', 'work', 'run'], ok: ['believe'], frase: 'I’ve believed it for years.', porque: '<b>Believe</b> es un verbo de estado.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá algo que venís haciendo desde hace un tiempo.', modelo: 'I’ve been learning English for six months.', trad: 'Hace seis meses que estudio inglés.', mirar: ['Have been y -ing.', 'For con un período.'] },
    { id: 'w2', es: 'Explicá por qué estás cansado hoy.', modelo: 'I’m tired because I’ve been working on a big project all week.', trad: 'Estoy cansado porque estuve trabajando en un proyecto grande toda la semana.', mirar: ['Actividad que se nota ahora.'] },
    { id: 'w3', es: 'Contá algo que venís haciendo y cuánto lograste.', modelo: 'I’ve been saving money since January, and I’ve saved enough for a trip.', trad: 'Ahorro desde enero y ya junté suficiente para un viaje.', mirar: ['Continuo para la actividad.', 'Simple para el resultado.'] },
  ],
  pron: `a:a afternoon:afternún again:aguén all:ol always:ólueis an:an and:and are:ar because:bicós been:bin believed:bilíivd big:big bike:báik boss:bos bus:bas calling:kólin cleaning:klíinin crying:kráiin day:déi dirty:dérti doing:dúing emails:íimeils
english:ínglish enough:ináf episodes:épisouds extra:ékstra eyes:áis feeling:fíilin finally:fáinali finished:fínisht for:for forty:fórti from:from giving:guívin had:jad half:jaf hands:jands has:jas hasn't:jásnt have:jav haven't:jávnt
he:ji he's:jis her:jer here:jíer hour:áuer hours:áuers house:jáus how:jáu i:ái i'm:áim i've:áiv it:it it's:its january:dyániueri jazz:yas known:nóun late:léit lately:léitli learning:lérnin liked:láikt lived:livd living:líving long:long
march:march me:mi minutes:mínits monday:mándei money:máni months:manzs morning:mórning my:mái nine:náin no:nóu of:ov on:on paint:péint painted:péintid painting:péintin project:próyekt raining:réining red:red reports:ripórts rooms:rums
running:ráning saved:séivd saving:séivin series:síriis she:shi she's:shis since:sins six:siks sleeping:slíiping smells:smels sorry:sóri stop:stop studying:stádiing ten:ten that:dat the:de they:déi this:dis three:zri tired:táierd today:tudéi
trip:trip two:tu waiting:uéiting wanted:uóntid was:uós watch:uóch watched:uócht watching:uóching we:ui we've:uív week:uíik well:uél wet:uét what:uát work:uérk working:uérking writing:ráiting written:ríten years:íirs yes:ies you:iu
you're:iór your:ior`,
};
