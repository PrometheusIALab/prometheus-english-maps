// Clase «present perfect o pasado simple». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B1-04 (oskarko, CC BY 4.0).
export default {
  id: 'B1-04',
  titulo: 'Present perfect o pasado simple', corto: 'I’ve seen / I saw',
  bajada: 'Vas a poder elegir entre los dos según si el tiempo terminó o no se dice cuándo.',
  centro: { en: 'I’ve seen that film. I saw it last Friday.', es: 'Vi esa película. La vi el viernes pasado.', texto: 'Si el momento <b>terminó y se dice</b> (ayer, en 2019), va el <b>pasado simple</b>. Si <b>no se dice cuándo</b> o el período <b>sigue abierto</b> (hoy, esta semana), va el <b>present perfect</b>.' },
  ramas: [
    {
      punto: 'pasado', titulo: 'Tiempo terminado', resumen: 'I saw it yesterday',
      texto: ['Con un momento <b>terminado y conocido</b> va el pasado simple: <b>I saw it yesterday</b>.', 'Las palabras que lo marcan: <b>yesterday</b>, <b>last week</b>, <b>in 2019</b>, <b>two days ago</b>, <b>when I was a child</b>. Con ellas, nunca present perfect.'],
      frases: [['I saw him yesterday.', 'Lo vi ayer.'], ['We went to Rome last summer.', 'Fuimos a Roma el verano pasado.'], ['She started the job two weeks ago.', 'Empezó el trabajo hace dos semanas.']],
      error: ['I have seen him yesterday.', 'I saw him yesterday.'],
      guiada: { es: 'Fui a Roma el verano pasado.', q: 'I ___ to Rome last summer.', frase: 'I went to Rome last summer.', ok: 'went', ops: { 'have been': 'Con <b>last summer</b>, tiempo terminado: <b>went</b>.', went: '<b>Last summer</b>: pasado simple.', 'have gone': 'Con un momento terminado no va present perfect.' } },
    },
    {
      punto: 'perfecto', titulo: 'Sin fecha o sin terminar', resumen: 'I’ve seen it this week',
      texto: ['Va el present perfect cuando <b>no decís cuándo</b>, como en las experiencias: <b>She’s never tried sushi</b>.', 'También con un período que <b>todavía no terminó</b>: <b>today</b>, <b>this week</b>, <b>this year</b>. <b>I’ve worked a lot this week</b> (y la semana sigue).'],
      frases: [['She’s never tried sushi.', 'Ella nunca probó el sushi.'], ['I’ve worked a lot this week.', 'Esta semana trabajé mucho.'], ['Have you seen Ana today?', '¿Viste a Ana hoy?']],
      error: ['I worked a lot this week, and it’s only Tuesday.', 'I’ve worked a lot this week, and it’s only Tuesday.'],
      guiada: { es: 'Este año viajé tres veces (y el año sigue).', q: 'I ___ three times this year.', frase: 'I’ve travelled three times this year.', ok: 'I’ve travelled', ops: { 'I travelled': 'El año sigue abierto: present perfect.', 'I’ve travelled': '<b>This year</b> sin terminar: present perfect.', 'I travel': 'Hablás de lo que ya pasó: <b>I’ve travelled</b>.' } },
    },
    {
      punto: 'noticia', titulo: 'Noticia y detalles', resumen: 'I’ve lost my keys! Where did you…?',
      texto: ['Para dar una <b>noticia</b>, algo reciente que importa ahora, va el present perfect: <b>I’ve lost my keys!</b>', 'Para los <b>detalles</b> (dónde, cuándo, cómo), se pasa al pasado simple: <b>Where did you lose them?</b> En Estados Unidos muchos usan el pasado simple también para la noticia.'],
      frases: [['I’ve lost my keys!', '¡Perdí las llaves!'], ['Where did you lose them?', '¿Dónde las perdiste?'], ['I dropped them on the bus.', 'Se me cayeron en el colectivo.']],
      error: ['Where have you lost them?', 'Where did you lose them?'],
      guiada: { es: '¡Me corté el pelo! Lo hice ayer.', q: 'Look! I’ve cut my hair. I ___ it yesterday.', frase: 'Look! I’ve cut my hair. I did it yesterday.', ok: 'did', ops: { 'have done': 'Con <b>yesterday</b>, detalle con fecha: <b>did</b>.', did: 'El detalle, con fecha: pasado simple.', do: 'Es algo que ya pasó: <b>did</b>.' } },
    },
    {
      punto: 'when', titulo: 'When…? What time…?', resumen: 'When did you arrive?',
      texto: ['<b>When…?</b> y <b>What time…?</b> preguntan por un momento, así que van siempre con el pasado simple: <b>When did you arrive?</b>', '<b>When have you arrived?</b> está mal.'],
      frases: [['When did you arrive?', '¿Cuándo llegaste?'], ['What time did the film start?', '¿A qué hora empezó la película?'], ['When did she call you?', '¿Cuándo te llamó?']],
      error: ['When have you arrived?', 'When did you arrive?'],
      guiada: { es: '¿Cuándo compraste ese auto?', q: 'When ___ you buy that car?', frase: 'When did you buy that car?', ok: 'did', ops: { have: '<b>When</b> pide un momento: pasado simple, <b>did</b>.', did: '<b>When did</b> y el verbo.', do: 'Es algo que ya pasó: <b>did</b>.' } },
    },
    {
      punto: 'manana', titulo: 'This morning: depende', resumen: 'I’ve had / I had',
      texto: ['<b>This morning</b> depende de la hora. A las diez, la mañana sigue: <b>I’ve had three coffees this morning</b>.', 'A las seis de la tarde la mañana ya terminó: <b>I had three coffees this morning</b>.'],
      frases: [['It’s ten in the morning. I’ve had three coffees this morning.', 'Son las 10. Esta mañana ya tomé tres cafés.'], ['It’s six in the evening. I had three coffees this morning.', 'Son las 18. Esta mañana tomé tres cafés.'], ['Have you had lunch today?', '¿Almorzaste hoy?']],
      error: ['It’s nine in the evening. I’ve called her this morning.', 'It’s nine in the evening. I called her this morning.'],
      guiada: { es: 'Son las 20. Esta mañana fui al gimnasio.', q: 'It’s eight in the evening. I ___ to the gym this morning.', frase: 'It’s eight in the evening. I went to the gym this morning.', ok: 'went', ops: { 'have been': 'A las 20 la mañana ya terminó: pasado simple.', went: 'La mañana terminó: <b>went</b>.', go: 'Ya pasó: <b>went</b>.' } },
    },
    {
      punto: 'espanol', titulo: 'Ojo con el español', resumen: 'Fui = went o have been',
      texto: ['En el Río de la Plata casi siempre decimos «fui», «vi», «perdí», tanto con fecha como sin fecha. En inglés hay que elegir.', 'Preguntate: ¿se dice <b>cuándo</b> y ese momento <b>terminó</b>? Entonces pasado simple: «fui el lunes», <b>I went on Monday</b>. Si no, present perfect: «fui a Chile», <b>I’ve been to Chile</b>.'],
      frases: [['I went to Chile in 2022.', 'Fui a Chile en 2022.'], ['I’ve been to Chile.', 'Fui a Chile (alguna vez).'], ['I saw the match on Sunday.', 'Vi el partido el domingo.']],
      error: ['I’ve been to Chile in 2022.', 'I went to Chile in 2022.'],
      guiada: { es: 'Vi el partido el domingo.', q: 'I ___ the match on Sunday.', frase: 'I saw the match on Sunday.', ok: 'saw', ops: { 'have seen': '<b>On Sunday</b> es un momento terminado: <b>saw</b>.', saw: 'Con fecha: pasado simple.', seen: '<b>Seen</b> es participio y necesita <b>have</b>.' } },
    },
  ],
  dialogo: {
    titulo: '¿Viste el partido?', texto: 'Dos amigos hablan el lunes en la oficina.',
    lineas: [
      ['Gonza', 'Did you see the match yesterday?', '¿Viste el partido ayer?', 'espanol'],
      ['Romi', 'No, I didn’t. I’ve had a crazy week.', 'No. Tuve una semana de locos.', 'perfecto'],
      ['Gonza', 'Oh no! What happened?', '¡Uy! ¿Qué pasó?', 'pasado'],
      ['Romi', 'I’ve lost my phone! I left it in a taxi on Saturday.', '¡Perdí el celular! Lo dejé en un taxi el sábado.', 'noticia'],
      ['Gonza', 'When did you notice?', '¿Cuándo te diste cuenta?', 'when'],
      ['Romi', 'At home. And this morning I’ve already called the company three times.', 'En casa. Y esta mañana ya llamé tres veces a la empresa.', 'manana'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'a1', punto: 'pasado', tipo: 'elegir', es: 'Lo vi ayer.', q: '', ops: ['I saw him yesterday.', 'I have seen him yesterday.', 'I’ve saw him yesterday.'], ok: ['I saw him yesterday.'], frase: 'I saw him yesterday.', porque: '<b>Yesterday</b>: pasado simple.' },
    { id: 'a2', punto: 'pasado', tipo: 'escribir', es: 'Fuimos a Roma el verano pasado.', q: 'We ___ to Rome last summer.', ok: ['went'], errs: { 'have been': 'Con <b>last summer</b>: <b>went</b>.', 'have gone': 'Con <b>last summer</b>: <b>went</b>.', goed: '<b>Go</b> es irregular: <b>went</b>.' }, frase: 'We went to Rome last summer.', porque: '<b>Last summer</b>: pasado simple.' },
    { id: 'a3', punto: 'pasado', tipo: 'ordenar', es: 'Empezó el trabajo hace dos semanas.', ok: ['She started the job two weeks ago.'], frase: 'She started the job two weeks ago.', porque: '<b>Ago</b>: pasado simple.' },
    { id: 'a4', punto: 'pasado', tipo: 'elegir', es: '¿Con cuál de estas va el pasado simple?', q: '', ops: ['in 2019', 'ever', 'yet'], ok: ['in 2019'], frase: 'in 2019', porque: 'Un momento terminado.' },
    { id: 'a5', punto: 'pasado', tipo: 'escribir', es: 'Ella me llamó anoche.', q: 'She ___ me last night.', ok: ['called', 'phoned', 'rang'], errs: { 'has called': 'Con <b>last night</b>: pasado simple.' }, frase: 'She called me last night.', porque: '<b>Last night</b>: pasado simple.' },
    { id: 'a6', punto: 'pasado', tipo: 'elegir', es: 'Cuando era chico vivía en Salta.', q: '', ops: ['When I was a child, I lived in Salta.', 'When I was a child, I’ve lived in Salta.', 'When I’ve been a child, I lived in Salta.'], ok: ['When I was a child, I lived in Salta.'], frase: 'When I was a child, I lived in Salta.', porque: 'Una etapa terminada: pasado simple.' },

    { id: 'b1', punto: 'perfecto', tipo: 'elegir', es: 'Ella nunca probó el sushi.', q: 'She ___ sushi.', ops: ['has never tried', 'have never tried', 'is never trying'], ok: ['has never tried'], frase: 'She has never tried sushi.', porque: 'Experiencia sin fecha.' },
    { id: 'b2', punto: 'perfecto', tipo: 'escribir', es: '¿Viste a Ana hoy?', q: '___ you seen Ana today?', ok: ['Have'], errs: { Did: 'Con el participio <b>seen</b> y <b>today</b>, <b>Have</b>.', Has: 'Con <b>you</b>, <b>Have</b>.' }, frase: 'Have you seen Ana today?', porque: '<b>Today</b> sigue: present perfect.' },
    { id: 'b3', punto: 'perfecto', tipo: 'ordenar', es: 'Esta semana trabajé mucho.', ok: ['I’ve worked a lot this week.'], frase: 'I’ve worked a lot this week.', porque: '<b>This week</b> sigue: present perfect.' },
    { id: 'b4', punto: 'perfecto', tipo: 'elegir', es: '¿Con cuál de estas va el present perfect?', q: '', ops: ['this year', 'last year', 'in 2010'], ok: ['this year'], frase: 'this year', porque: 'Un período que sigue abierto.' },
    { id: 'b5', punto: 'perfecto', tipo: 'escribir', es: 'Este año viajé tres veces (y el año sigue).', q: 'I’ve ___ three times this year.', ok: ['travelled', 'traveled', 'been away'], errs: { travel: 'Después de <b>I’ve</b>, el participio.' }, frase: 'I’ve travelled three times this year.', porque: '<b>This year</b>: present perfect.' },
    { id: 'b6', punto: 'perfecto', tipo: 'elegir', es: 'Todavía no pagué.', q: '', ops: ['I haven’t paid yet.', 'I didn’t pay yet yesterday.', 'I don’t pay yet.'], ok: ['I haven’t paid yet.'], frase: 'I haven’t paid yet.', porque: '<b>Yet</b>: present perfect.' },

    { id: 'c1', punto: 'noticia', tipo: 'elegir', es: '¡Perdí las llaves! (es la noticia)', q: '', ops: ['I’ve lost my keys!', 'I lose my keys!', 'I’ve lost my keys yesterday!'], ok: ['I’ve lost my keys!'], frase: 'I’ve lost my keys!', porque: 'La noticia: present perfect.' },
    { id: 'c2', punto: 'noticia', tipo: 'escribir', es: '¿Dónde las perdiste?', q: 'Where ___ you lose them?', ok: ['did'], errs: { have: 'El detalle (dónde): pasado simple, <b>did</b>.', do: 'Ya pasó: <b>did</b>.' }, frase: 'Where did you lose them?', porque: 'El detalle: pasado simple.' },
    { id: 'c3', punto: 'noticia', tipo: 'ordenar', es: 'Se me cayeron en el colectivo.', ok: ['I dropped them on the bus.'], frase: 'I dropped them on the bus.', porque: 'El detalle: pasado simple.' },
    { id: 'c4', punto: 'noticia', tipo: 'escribir', es: '¡Mirá! Me corté el pelo.', q: 'Look! I’ve ___ my hair.', ok: ['cut'], errs: { cutted: '<b>Cut</b> es igual en las tres formas.' }, frase: 'Look! I’ve cut my hair.', porque: '<b>Cut, cut, cut</b>.' },
    { id: 'c5', punto: 'noticia', tipo: 'elegir', es: 'Lo hice ayer.', q: 'I’ve cut my hair. I ___ it yesterday.', ops: ['did', 'have done', 'do'], ok: ['did'], frase: 'I’ve cut my hair. I did it yesterday.', porque: 'Con <b>yesterday</b>: pasado simple.' },
    { id: 'c6', punto: 'noticia', tipo: 'elegir', es: '¿Qué pasó? (pregunta por algo que acaba de pasar)', q: '', ops: ['What happened?', 'What has happened yesterday?', 'What did happened?'], ok: ['What happened?'], frase: 'What happened?', porque: 'Pedís el detalle: pasado simple.' },

    { id: 'd1', punto: 'when', tipo: 'elegir', es: '¿Cuándo llegaste?', q: '', ops: ['When did you arrive?', 'When have you arrived?', 'When you arrived?'], ok: ['When did you arrive?'], frase: 'When did you arrive?', porque: '<b>When</b>: pasado simple.' },
    { id: 'd2', punto: 'when', tipo: 'escribir', es: '¿A qué hora empezó la película?', q: 'What time ___ the film start?', ok: ['did'], errs: { has: '<b>What time</b>: pasado simple, <b>did</b>.', does: 'Ya pasó: <b>did</b>.' }, frase: 'What time did the film start?', porque: '<b>What time did</b>.' },
    { id: 'd3', punto: 'when', tipo: 'ordenar', es: '¿Cuándo te llamó?', ok: ['When did she call you?'], frase: 'When did she call you?', porque: '<b>When did</b> y el verbo.' },
    { id: 'd4', punto: 'when', tipo: 'escribir', es: '¿Cuándo compraste ese auto?', q: 'When did you ___ that car?', ok: ['buy'], errs: { bought: 'Después de <b>did</b>, la forma base.', buyed: 'Después de <b>did</b>, la forma base: <b>buy</b>.' }, frase: 'When did you buy that car?', porque: '<b>Did</b> y la forma base.' },
    { id: 'd5', punto: 'when', tipo: 'elegir', es: '¿Cuándo se mudaron?', q: '', ops: ['When did they move?', 'When have they moved?', 'When they have moved?'], ok: ['When did they move?'], frase: 'When did they move?', porque: '<b>When</b> siempre con pasado simple.' },
    { id: 'd6', punto: 'when', tipo: 'elegir', es: '¿Por qué «When have you arrived?» está mal?', q: '', ops: ['Porque when pide un momento: va pasado simple.', 'Porque falta yet.', 'Porque arrive es irregular.'], ok: ['Porque when pide un momento: va pasado simple.'], frase: 'When did you arrive?', porque: 'Un momento terminado: pasado simple.' },

    { id: 'e1', punto: 'manana', tipo: 'elegir', es: 'Son las 10. Esta mañana tomé tres cafés.', q: 'It’s ten in the morning. ___ three coffees this morning.', ops: ['I’ve had', 'I had', 'I have'], ok: ['I’ve had'], frase: 'It’s ten in the morning. I’ve had three coffees this morning.', porque: 'La mañana sigue: present perfect.' },
    { id: 'e2', punto: 'manana', tipo: 'elegir', es: 'Son las 18. Esta mañana tomé tres cafés.', q: 'It’s six in the evening. ___ three coffees this morning.', ops: ['I had', 'I’ve had', 'I have'], ok: ['I had'], frase: 'It’s six in the evening. I had three coffees this morning.', porque: 'La mañana terminó: pasado simple.' },
    { id: 'e3', punto: 'manana', tipo: 'ordenar', es: '¿Almorzaste hoy?', ok: ['Have you had lunch today?'], frase: 'Have you had lunch today?', porque: '<b>Today</b> sigue: present perfect.' },
    { id: 'e4', punto: 'manana', tipo: 'escribir', es: 'Son las 20. Esta mañana fui al gimnasio.', q: 'It’s eight in the evening. I ___ to the gym this morning.', ok: ['went'], errs: { 'have been': 'A las 20 la mañana terminó: <b>went</b>.', 'have gone': 'A las 20 la mañana terminó: <b>went</b>.' }, frase: 'It’s eight in the evening. I went to the gym this morning.', porque: 'Mañana terminada: pasado simple.' },
    { id: 'e5', punto: 'manana', tipo: 'escribir', es: 'Son las 9 de la mañana y ya mandé diez mails.', q: 'It’s nine in the morning and I’ve already ___ ten emails.', ok: ['sent'], errs: { send: 'Después de <b>I’ve</b>, el participio: <b>sent</b>.', sended: '<b>Send</b> es irregular: <b>sent</b>.' }, frase: 'It’s nine in the morning and I’ve already sent ten emails.', porque: 'La mañana sigue: present perfect.' },
    { id: 'e6', punto: 'manana', tipo: 'elegir', es: '¿De qué depende el tiempo con «this morning»?', q: '', ops: ['De si la mañana ya terminó.', 'De si el verbo es irregular.', 'De quién habla.'], ok: ['De si la mañana ya terminó.'], frase: 'this morning', porque: 'Sigue: present perfect. Terminó: pasado simple.' },

    { id: 'f1', punto: 'espanol', tipo: 'elegir', es: 'Fui a Chile en 2022.', q: '', ops: ['I went to Chile in 2022.', 'I’ve been to Chile in 2022.', 'I’ve gone to Chile in 2022.'], ok: ['I went to Chile in 2022.'], frase: 'I went to Chile in 2022.', porque: 'Con fecha: pasado simple.' },
    { id: 'f2', punto: 'espanol', tipo: 'elegir', es: 'Fui a Chile (alguna vez, sin decir cuándo).', q: '', ops: ['I’ve been to Chile.', 'I went to Chile ever.', 'I go to Chile.'], ok: ['I’ve been to Chile.'], frase: 'I’ve been to Chile.', porque: 'Sin fecha: present perfect.' },
    { id: 'f3', punto: 'espanol', tipo: 'ordenar', es: 'Vi el partido el domingo.', ok: ['I saw the match on Sunday.'], frase: 'I saw the match on Sunday.', porque: '<b>On Sunday</b>: pasado simple.' },
    { id: 'f4', punto: 'espanol', tipo: 'escribir', es: '¿Viste el partido ayer?', q: '___ you see the match yesterday?', ok: ['Did'], errs: { Have: 'Con <b>yesterday</b>: <b>Did</b>.', Do: 'Ya pasó: <b>Did</b>.' }, frase: 'Did you see the match yesterday?', porque: '<b>Yesterday</b>: pasado simple.' },
    { id: 'f5', punto: 'espanol', tipo: 'escribir', es: 'Nunca vi nieve.', q: 'I’ve never ___ snow.', ok: ['seen'], errs: { saw: 'Después de <b>I’ve</b>, el participio: <b>seen</b>.', see: 'Después de <b>I’ve</b>, el participio.' }, frase: 'I’ve never seen snow.', porque: 'Experiencia: present perfect.' },
    { id: 'f6', punto: 'espanol', tipo: 'elegir', es: '¿Qué te conviene preguntarte para elegir?', q: '', ops: ['¿Se dice cuándo y ese momento terminó?', '¿El verbo es regular?', '¿Es una pregunta?'], ok: ['¿Se dice cuándo y ese momento terminó?'], frase: 'I went on Monday.', porque: 'Momento terminado: pasado simple.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá algo que hiciste esta semana y algo que hiciste la semana pasada.', modelo: 'I’ve been to the gym twice this week. Last week I didn’t go at all.', trad: 'Esta semana fui dos veces al gimnasio. La semana pasada no fui ni una vez.', mirar: ['This week: present perfect.', 'Last week: pasado simple.'] },
    { id: 'w2', es: 'Dá una noticia y después un detalle.', modelo: 'I’ve found a new job! I had the interview on Monday.', trad: '¡Conseguí un trabajo nuevo! Tuve la entrevista el lunes.', mirar: ['Noticia: present perfect.', 'Detalle con fecha: pasado simple.'] },
    { id: 'w3', es: 'Preguntale a alguien cuándo hizo algo.', modelo: 'When did you start working here?', trad: '¿Cuándo empezaste a trabajar acá?', mirar: ['When con did.'] },
  ],
  pron: `a:a ago:agóu all:ol already:olrédi ana:ána and:and arrive:aráiv at:at been:bin bus:bas buy:bái call:col called:cold car:car child:cháild chile:chíli coffees:kófis company:kámpani crazy:kréisi cut:cat did:did didn't:dídent dropped:dropt
eight:éit emails:íimeils evening:íivning film:film found:fáund friday:fráidei go:góu gym:dyim had:jad hair:jer happened:jápend has:jas have:jav haven't:jávnt here:jíer him:jim home:jóum i:ái i've:áiv in:in interview:ínterviu it:it
it's:its job:dyab keys:kíis last:last left:left lived:livd look:luk lose:lus lost:lost lot:lot lunch:lanch match:mach me:mi monday:mándei morning:mórning move:muv my:mái never:néver new:niu night:náit nine:náin no:nóu notice:nóutis
oh:óu on:on paid:péid phone:fóun rome:róum salta:sálta saturday:sáterdei saw:so see:síi seen:síin sent:sent she:shi she's:shis six:siks snow:snóu start:start started:stártid summer:sámer sunday:sándei sushi:súshi taxi:táksi ten:ten
that:dat the:de them:dem they:déi this:dis three:zri time:táim times:táims to:tu today:tudéi travelled:trávold tried:tráid twice:tuáis two:tu was:uós we:ui week:uíik weeks:uíiks went:uént what:uát when:uén where:uér worked:uérkt working:uérking
year:íer yesterday:iésterdei yet:iet you:iu`,
};
