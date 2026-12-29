// Clase «futuro avanzado». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa C1-05 (oskarko, CC BY 4.0).
export default {
  id: 'C1-05',
  titulo: 'Futuro avanzado: will have done', corto: 'futuro avanzado',
  bajada: 'Vas a poder hablar de acciones en curso, terminadas o a punto de pasar en el futuro, y del futuro visto desde el pasado.',
  centro: { en: 'This time tomorrow I’ll be flying to Madrid. By Friday I’ll have finished the project.', es: 'Mañana a esta hora voy a estar volando a Madrid. Para el viernes ya voy a haber terminado el proyecto.', texto: 'Más allá de <b>will</b>: acciones <b>en curso</b>, <b>ya terminadas</b> o <b>a punto de pasar</b> en un momento futuro, y el <b>futuro visto desde el pasado</b>.' },
  ramas: [
    {
      punto: 'continuo', titulo: 'Future continuous', resumen: 'I’ll be flying',
      texto: ['<b>Will be</b> + -ing: una acción <b>en curso</b> en un momento del futuro. <b>This time tomorrow I’ll be flying to Madrid</b> (mañana a esta hora voy a estar volando).', 'También sirve para preguntar <b>con cortesía</b> por los planes de alguien: <b>Will you be using the car tonight?</b>'],
      frases: [['This time tomorrow I’ll be flying to Madrid.', 'Mañana a esta hora voy a estar volando a Madrid.'], ['At nine tonight we’ll be having dinner.', 'A las nueve de la noche vamos a estar cenando.'], ['Will you be using the car tonight?', '¿Vas a usar el auto esta noche?']],
      error: ['This time tomorrow I’ll fly to Madrid.', 'This time tomorrow I’ll be flying to Madrid.'],
      guiada: { es: 'Mañana a las diez voy a estar trabajando.', q: 'At ten tomorrow ___ working.', frase: 'At ten tomorrow I’ll be working.', ok: 'I’ll be', ops: { 'I’ll be': 'En curso en ese momento: <b>will be</b> + -ing.', 'I’ll': 'Falta <b>be</b>: <b>will be working</b>.', 'I am': 'Es futuro: <b>will be</b>.' } },
    },
    {
      punto: 'perfecto', titulo: 'Future perfect', resumen: 'I’ll have finished',
      texto: ['<b>Will have</b> + participio: algo que va a estar <b>terminado antes</b> de un momento futuro. <b>By Friday I’ll have finished the project.</b>', 'Va con <b>by</b> (para, como muy tarde), <b>by then</b> (para entonces) y <b>by the time</b> (para cuando).'],
      frases: [['By Friday I’ll have finished the project.', 'Para el viernes ya voy a haber terminado el proyecto.'], ['By the end of the year we’ll have saved enough.', 'Para fin de año ya vamos a haber ahorrado lo suficiente.'], ['By then, the film will have started.', 'Para entonces, la película ya va a haber empezado.']],
      error: ['By Friday I’ll finish the project already.', 'By Friday I’ll have finished the project.'],
      guiada: { es: 'Para el lunes ya voy a haber revisado todo.', q: 'By Monday I ___ everything.', frase: 'By Monday I will have checked everything.', ok: 'will have checked', ops: { 'will have checked': 'Terminado antes del lunes: <b>will have</b> + participio.', 'will check': 'Con <b>by</b>, para algo ya terminado: <b>will have checked</b>.', 'will be checking': 'Eso sería en curso, no terminado.' } },
    },
    {
      punto: 'perfcont', titulo: 'Future perfect continuous', resumen: 'I’ll have been working',
      texto: ['<b>Will have been</b> + -ing: cuánto <b>tiempo</b> va a haber durado algo hasta un momento futuro.', '<b>In June I’ll have been working here for ten years</b> (en junio va a hacer diez años que trabajo acá). Va con <b>for</b> y un período.'],
      frases: [['In June I’ll have been working here for ten years.', 'En junio va a hacer diez años que trabajo acá.'], ['By noon we’ll have been driving for six hours.', 'Al mediodía vamos a llevar seis horas manejando.'], ['Next month she’ll have been studying English for a year.', 'El mes que viene va a hacer un año que estudia inglés.']],
      error: ['In June I’ll have working here for ten years.', 'In June I’ll have been working here for ten years.'],
      guiada: { es: 'En marzo va a hacer dos años que vivo acá.', q: 'In March I’ll have ___ here for two years.', frase: 'In March I’ll have been living here for two years.', ok: 'been living', ops: { 'been living': 'Duración hasta ese momento: <b>have been</b> + -ing.', living: 'Falta <b>been</b>.', lived: 'Para destacar la duración: <b>been living</b>.' } },
    },
    {
      punto: 'inminente', titulo: 'A punto de, previsto', resumen: 'about to, due to',
      texto: ['<b>Be about to</b> = «estar a punto de»: <b>Hurry! The film is about to start.</b> <b>Be on the point of</b> + -ing es más formal.', '<b>Be due to</b> = «estar previsto»: <b>The train is due to leave at six.</b> <b>About to</b> nunca lleva hora: <b>about to leave at six</b> está mal.'],
      frases: [['Hurry! The film is about to start.', '¡Apurate! La película está por empezar.'], ['She was on the point of leaving when he called.', 'Estaba por irse cuando él llamó.'], ['The train is due to leave at six.', 'El tren tiene prevista la salida a las seis.']],
      error: ['The train is about to leave at six.', 'The train is due to leave at six.'],
      guiada: { es: '¡Apurate! El colectivo está por salir.', q: 'Hurry! The bus is ___ leave.', frase: 'Hurry! The bus is about to leave.', ok: 'about to', ops: { 'about to': '«A punto de»: <b>about to</b>.', 'due to': '<b>Due to</b> es para un horario previsto.', 'going to': 'Para algo inminente, <b>about to</b>.' } },
    },
    {
      punto: 'pasado', titulo: 'El futuro en el pasado', resumen: 'I was going to…',
      texto: ['<b>Was going to</b>: un plan del pasado que <b>no se cumplió</b>. <b>I was going to call you, but I forgot</b> (te iba a llamar, pero me olvidé).', '<b>Would</b>: el futuro visto desde el pasado. <b>She knew she would win</b> (sabía que iba a ganar).'],
      frases: [['I was going to call you, but I forgot.', 'Te iba a llamar, pero me olvidé.'], ['She knew she would win.', 'Sabía que iba a ganar.'], ['We were going to travel, but it rained.', 'Íbamos a viajar, pero llovió.']],
      error: ['I will call you, but I forgot.', 'I was going to call you, but I forgot.'],
      guiada: { es: 'Iba a comprar pan, pero estaba cerrado.', q: 'I ___ buy bread, but the shop was closed.', frase: 'I was going to buy bread, but the shop was closed.', ok: 'was going to', ops: { 'was going to': 'Plan que no se cumplió: <b>was going to</b>.', 'am going to': 'Habla del pasado: <b>was going to</b>.', will: 'El plan es del pasado.' } },
    },
    {
      punto: 'claves', titulo: 'By the time, by y until', resumen: 'By the time you arrive…',
      texto: ['Después de <b>by the time</b>, <b>when</b> o <b>until</b> va <b>presente</b>, nunca <b>will</b>: <b>By the time you arrive, we’ll have left.</b>', '<b>By</b> = «como muy tarde» (<b>by Friday</b>). <b>Until</b> = «hasta» (<b>I’ll wait until Friday</b>). Con verbos de estado no va el continuo: <b>I’ll have known her for ten years</b>.'],
      frases: [['By the time you arrive, we’ll have left.', 'Para cuando llegues, ya nos vamos a haber ido.'], ['Send it by Friday.', 'Mandalo antes del viernes.'], ['I’ll wait until Friday.', 'Voy a esperar hasta el viernes.']],
      error: ['By the time you will arrive, we’ll have left.', 'By the time you arrive, we’ll have left.'],
      guiada: { es: 'Mandá el informe antes del viernes (como muy tarde).', q: 'Send the report ___ Friday.', frase: 'Send the report by Friday.', ok: 'by', ops: { by: '«Como muy tarde»: <b>by</b>.', until: '<b>Until</b> es «hasta», para algo que dura.', in: 'Con un día: <b>by</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'La mudanza', texto: 'Dos amigos organizan una mudanza a otra ciudad.',
    lineas: [
      ['Nico', 'This time next week I’ll be living in Salta!', '¡La semana que viene a esta hora voy a estar viviendo en Salta!', 'continuo'],
      ['Flor', 'Will you have packed everything by Saturday?', '¿Vas a tener todo empacado para el sábado?', 'perfecto'],
      ['Nico', 'I hope so. The truck is due to arrive at eight.', 'Espero que sí. El camión tiene previsto llegar a las ocho.', 'inminente'],
      ['Flor', 'By the time you leave, you’ll have been living here for twelve years.', 'Para cuando te vayas, vas a haber vivido acá doce años.', 'perfcont'],
      ['Nico', 'I know. I was going to stay, but the job was too good.', 'Ya sé. Me iba a quedar, pero el trabajo era muy bueno.', 'pasado'],
      ['Flor', 'Call me by Sunday, and don’t forget us!', '¡Llamame antes del domingo y no te olvides de nosotros!', 'claves'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'c1', punto: 'continuo', tipo: 'elegir', es: 'Mañana a esta hora voy a estar volando a Madrid.', q: 'This time tomorrow I ___ to Madrid.', ops: ['will be flying', 'will fly', 'am flying'], ok: ['will be flying'], frase: 'This time tomorrow I will be flying to Madrid.', porque: 'En curso en un momento futuro.' },
    { id: 'c2', punto: 'continuo', tipo: 'escribir', es: 'A las nueve de la noche vamos a estar cenando.', q: 'At nine tonight we will be ___ dinner.', ok: ['having', 'eating'], errs: { have: 'Va -ing: <b>having</b>.', had: 'Va -ing: <b>having</b>.' }, frase: 'At nine tonight we will be having dinner.', porque: '<b>Will be</b> + -ing.' },
    { id: 'c3', punto: 'continuo', tipo: 'ordenar', es: '¿Vas a usar el auto esta noche?', ok: ['Will you be using the car tonight?'], frase: 'Will you be using the car tonight?', porque: 'Pregunta cortés por los planes.' },
    { id: 'c4', punto: 'continuo', tipo: 'elegir', es: '¿Para qué sirve «Will you be using the car?»', q: '', ops: ['Para preguntar con cortesía por los planes.', 'Para dar una orden.', 'Para hablar del pasado.'], ok: ['Para preguntar con cortesía por los planes.'], frase: 'Will you be using the car tonight?', porque: 'Suena menos directo que <b>Will you use…?</b>' },
    { id: 'c5', punto: 'continuo', tipo: 'escribir', es: 'Mañana a las diez voy a estar trabajando.', q: 'At ten tomorrow I will ___ working.', ok: ['be'], errs: { been: 'Va <b>will be</b>.', am: 'Va <b>will be</b>.' }, frase: 'At ten tomorrow I will be working.', porque: '<b>Will be working</b>.' },
    { id: 'c6', punto: 'continuo', tipo: 'elegir', es: 'El sábado a la tarde voy a estar jugando al fútbol.', q: '', ops: ['On Saturday afternoon I’ll be playing football.', 'On Saturday afternoon I’ll playing football.', 'On Saturday afternoon I’ll have play football.'], ok: ['On Saturday afternoon I’ll be playing football.'], frase: 'On Saturday afternoon I’ll be playing football.', porque: '<b>’ll be playing</b>.' },

    { id: 'p1', punto: 'perfecto', tipo: 'elegir', es: 'Para el viernes ya voy a haber terminado el proyecto.', q: 'By Friday I ___ the project.', ops: ['will have finished', 'will finish', 'will be finishing'], ok: ['will have finished'], frase: 'By Friday I will have finished the project.', porque: 'Terminado antes de ese momento.' },
    { id: 'p2', punto: 'perfecto', tipo: 'escribir', es: 'Para fin de año ya vamos a haber ahorrado lo suficiente.', q: 'By the end of the year we will have ___ enough.', ok: ['saved'], errs: { save: 'Va el participio: <b>saved</b>.', saving: 'Va el participio: <b>saved</b>.' }, frase: 'By the end of the year we will have saved enough.', porque: '<b>Will have saved</b>.' },
    { id: 'p3', punto: 'perfecto', tipo: 'ordenar', es: 'Para entonces, la película ya va a haber empezado.', ok: ['By then, the film will have started.'], frase: 'By then, the film will have started.', porque: '<b>By then</b>.' },
    { id: 'p4', punto: 'perfecto', tipo: 'elegir', es: '¿Qué palabra suele ir con el future perfect?', q: '', ops: ['by', 'since', 'ago'], ok: ['by'], frase: 'By Friday I’ll have finished.', porque: '<b>By</b>, <b>by then</b>, <b>by the time</b>.' },
    { id: 'p5', punto: 'perfecto', tipo: 'escribir', es: 'Para las ocho ya se van a haber ido.', q: 'By eight they will ___ left.', ok: ['have'], errs: { has: 'Después de <b>will</b>: <b>have</b>.', be: 'Terminado: <b>have left</b>.' }, frase: 'By eight they will have left.', porque: '<b>Will have left</b>.' },
    { id: 'p6', punto: 'perfecto', tipo: 'elegir', es: 'Para cuando lleguemos, ya habrán cerrado.', q: '', ops: ['By the time we arrive, they’ll have closed.', 'By the time we arrive, they’ll close already.', 'By the time we will arrive, they’ll have closed.'], ok: ['By the time we arrive, they’ll have closed.'], frase: 'By the time we arrive, they’ll have closed.', porque: 'Presente después de <b>by the time</b>.' },

    { id: 'd1', punto: 'perfcont', tipo: 'elegir', es: 'En junio va a hacer diez años que trabajo acá.', q: 'In June I ___ here for ten years.', ops: ['will have been working', 'will have working', 'will be work'], ok: ['will have been working'], frase: 'In June I will have been working here for ten years.', porque: 'Duración hasta un momento futuro.' },
    { id: 'd2', punto: 'perfcont', tipo: 'escribir', es: 'Al mediodía vamos a llevar seis horas manejando.', q: 'By noon we will have been ___ for six hours.', ok: ['driving'], errs: { drive: 'Va -ing: <b>driving</b>.', driven: 'Va -ing: <b>driving</b>.' }, frase: 'By noon we will have been driving for six hours.', porque: '<b>Have been driving</b>.' },
    { id: 'd3', punto: 'perfcont', tipo: 'ordenar', es: 'El mes que viene va a hacer un año que estudia inglés.', ok: ['Next month she’ll have been studying English for a year.'], frase: 'Next month she’ll have been studying English for a year.', porque: '<b>For</b> y un período.' },
    { id: 'd4', punto: 'perfcont', tipo: 'escribir', es: 'En marzo va a hacer dos años que vivo acá.', q: 'In March I will have ___ living here for two years.', ok: ['been'], errs: { be: 'Va <b>been</b>.', being: 'Va <b>been</b>.' }, frase: 'In March I will have been living here for two years.', porque: '<b>Have been living</b>.' },
    { id: 'd5', punto: 'perfcont', tipo: 'elegir', es: 'En mayo va a hacer diez años que la conozco.', q: '', ops: ['In May I’ll have known her for ten years.', 'In May I’ll have been knowing her for ten years.', 'In May I’ll be knowing her for ten years.'], ok: ['In May I’ll have known her for ten years.'], frase: 'In May I’ll have known her for ten years.', porque: '<b>Know</b> es de estado: sin continuo.' },
    { id: 'd6', punto: 'perfcont', tipo: 'elegir', es: '¿Con qué palabra suele ir el future perfect continuous?', q: '', ops: ['for y un período', 'ago', 'yesterday'], ok: ['for y un período'], frase: 'for ten years', porque: 'Mide la duración.' },

    { id: 'i1', punto: 'inminente', tipo: 'elegir', es: '¡Apurate! La película está por empezar.', q: 'Hurry! The film is ___ start.', ops: ['about to', 'due to', 'going'], ok: ['about to'], frase: 'Hurry! The film is about to start.', porque: '«A punto de»: <b>about to</b>.' },
    { id: 'i2', punto: 'inminente', tipo: 'escribir', es: 'El tren tiene prevista la salida a las seis.', q: 'The train is ___ to leave at six.', ok: ['due'], errs: { about: '<b>About to</b> no lleva hora: <b>due to</b>.', going: 'Para un horario previsto: <b>due to</b>.' }, frase: 'The train is due to leave at six.', porque: '<b>Due to</b> + hora.' },
    { id: 'i3', punto: 'inminente', tipo: 'ordenar', es: 'Estaba por irse cuando él llamó.', ok: ['She was on the point of leaving when he called.'], frase: 'She was on the point of leaving when he called.', porque: '<b>On the point of</b> + -ing.' },
    { id: 'i4', punto: 'inminente', tipo: 'elegir', es: 'El tren tiene prevista la salida a las seis. ¿Cuál está bien?', q: '', ops: ['The train is due to leave at six.', 'The train is about to leave at six.', 'The train is due leaving at six.'], ok: ['The train is due to leave at six.'], frase: 'The train is due to leave at six.', porque: '<b>About to</b> nunca lleva hora.' },
    { id: 'i5', punto: 'inminente', tipo: 'escribir', es: 'Estábamos por salir cuando empezó a llover.', q: 'We were ___ to go out when it started to rain.', ok: ['about'], errs: { due: 'Para algo inminente: <b>about to</b>.', going: 'Para «a punto de»: <b>about to</b>.' }, frase: 'We were about to go out when it started to rain.', porque: '<b>About to</b>.' },
    { id: 'i6', punto: 'inminente', tipo: 'elegir', es: '¿Qué forma es la más formal?', q: '', ops: ['be on the point of + -ing', 'be about to', 'be going to'], ok: ['be on the point of + -ing'], frase: 'She was on the point of leaving.', porque: 'Más formal que <b>about to</b>.' },

    { id: 'f1', punto: 'pasado', tipo: 'elegir', es: 'Te iba a llamar, pero me olvidé.', q: 'I ___ call you, but I forgot.', ops: ['was going to', 'am going to', 'will'], ok: ['was going to'], frase: 'I was going to call you, but I forgot.', porque: 'Plan que no se cumplió.' },
    { id: 'f2', punto: 'pasado', tipo: 'escribir', es: 'Sabía que iba a ganar.', q: 'She knew she ___ win.', ok: ['would'], errs: { will: 'Visto desde el pasado: <b>would</b>.', was: 'Va <b>would</b>.' }, frase: 'She knew she would win.', porque: '<b>Would</b>: futuro desde el pasado.' },
    { id: 'f3', punto: 'pasado', tipo: 'ordenar', es: 'Íbamos a viajar, pero llovió.', ok: ['We were going to travel, but it rained.'], frase: 'We were going to travel, but it rained.', porque: '<b>Were going to</b>.' },
    { id: 'f4', punto: 'pasado', tipo: 'elegir', es: 'Iba a comprar pan, pero estaba cerrado.', q: '', ops: ['I was going to buy bread, but the shop was closed.', 'I am going to buy bread, but the shop was closed.', 'I will buy bread, but the shop was closed.'], ok: ['I was going to buy bread, but the shop was closed.'], frase: 'I was going to buy bread, but the shop was closed.', porque: '<b>Was going to</b>.' },
    { id: 'f5', punto: 'pasado', tipo: 'escribir', es: 'Me dijo que iba a llegar tarde.', q: 'He told me he ___ be late.', ok: ['would', 'was going to'], errs: { will: 'Visto desde el pasado: <b>would</b>.' }, frase: 'He told me he would be late.', porque: '<b>Would</b>.' },
    { id: 'f6', punto: 'pasado', tipo: 'elegir', es: '¿Qué indica «was going to»?', q: '', ops: ['un plan del pasado que no se cumplió', 'algo que va a pasar mañana', 'una costumbre'], ok: ['un plan del pasado que no se cumplió'], frase: 'I was going to call you…', porque: 'Suele seguir un <b>but</b>.' },

    { id: 'k1', punto: 'claves', tipo: 'elegir', es: 'Para cuando llegues, ya nos vamos a haber ido.', q: 'By the time you ___, we’ll have left.', ops: ['arrive', 'will arrive', 'arrived'], ok: ['arrive'], frase: 'By the time you arrive, we’ll have left.', porque: 'Presente después de <b>by the time</b>.' },
    { id: 'k2', punto: 'claves', tipo: 'escribir', es: 'Mandalo antes del viernes (como muy tarde).', q: 'Send it ___ Friday.', ok: ['by'], errs: { until: '<b>Until</b> es «hasta», para algo que dura.', before: 'También se entiende, pero «como muy tarde» es <b>by</b>.' }, frase: 'Send it by Friday.', porque: '<b>By</b>.' },
    { id: 'k3', punto: 'claves', tipo: 'ordenar', es: 'Voy a esperar hasta el viernes.', ok: ['I’ll wait until Friday.'], frase: 'I’ll wait until Friday.', porque: '<b>Until</b>: dura hasta ese día.' },
    { id: 'k4', punto: 'claves', tipo: 'elegir', es: 'Cuando termines, avisame.', q: '', ops: ['When you finish, let me know.', 'When you will finish, let me know.', 'When you would finish, let me know.'], ok: ['When you finish, let me know.'], frase: 'When you finish, let me know.', porque: 'Presente después de <b>when</b>.' },
    { id: 'k5', punto: 'claves', tipo: 'escribir', es: 'Me quedo hasta que vuelvas.', q: 'I’ll stay until you ___ back.', ok: ['come', 'get'], errs: { 'will come': 'Después de <b>until</b>, presente.', came: 'Va presente: <b>come</b>.' }, frase: 'I’ll stay until you come back.', porque: 'Presente después de <b>until</b>.' },
    { id: 'k6', punto: 'claves', tipo: 'elegir', es: '¿Qué significa «by Friday»?', q: '', ops: ['el viernes como muy tarde', 'todo el viernes', 'después del viernes'], ok: ['el viernes como muy tarde'], frase: 'Send it by Friday.', porque: '<b>By</b> = como muy tarde.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá qué vas a estar haciendo mañana a esta hora.', modelo: 'This time tomorrow I’ll be sitting in a meeting at work.', trad: 'Mañana a esta hora voy a estar sentado en una reunión del trabajo.', mirar: ['Will be + -ing.'] },
    { id: 'w2', es: 'Contá qué vas a haber logrado para fin de año.', modelo: 'By the end of the year I’ll have finished my English course.', trad: 'Para fin de año ya voy a haber terminado el curso de inglés.', mirar: ['By y will have + participio.'] },
    { id: 'w3', es: 'Contá algo que ibas a hacer y no hiciste.', modelo: 'I was going to go to the gym yesterday, but I was too tired.', trad: 'Ayer iba a ir al gimnasio, pero estaba muy cansado.', mirar: ['Was going to y but.'] },
  ],
  pron: `a:a about:abáut afternoon:afternún and:and arrive:aráiv at:at back:bak be:bi been:bin bread:bred bus:bas but:bat buy:bái by:bái call:col called:cold car:car checked:chekt closed:clóusd come:cam course:cors dinner:díner don't:dóunt
driving:dráiving due:diú eight:éit end:end english:ínglish enough:ináf everything:évrizing film:film finish:fínish finished:fínisht flying:fláiin football:fútbol for:for forget:forguét forgot:forgót friday:fráidei go:góu going:góuing
good:gud gym:dyim have:jav having:jáving he:ji her:jer here:jíer hope:jóup hours:áuers hurry:jári i:ái i'll:áil in:in is:is it:it job:dyab june:dyun knew:niu know:nóu known:nóun late:léit leave:líiv leaving:líiving left:left let:let
living:líving madrid:madríd march:march may:méi me:mi meeting:míiting monday:mándei month:manz my:mái next:nekst nine:náin noon:nun of:ov on:on out:áut packed:pakt playing:pléing point:póint project:próyekt rain:réin rained:réind report:ripórt
salta:sálta saturday:sáterdei saved:séivd send:send she:shi she'll:shíil shop:shop sitting:sítin six:siks so:sóu start:start started:stártid stay:stéi studying:stádiing sunday:sándei ten:ten the:de then:den they:déi they'll:déil this:dis
time:táim tired:táierd to:tu told:tóuld tomorrow:tumórou tonight:tunáit too:tu train:tréin travel:trável truck:trak twelve:tuélv two:tu until:antíl us:as using:iúsin wait:uéit was:uós we:ui we'll:uil week:uíik were:uér when:uén will:uíl
win:uín work:uérk working:uérking would:uud year:íer years:íirs yesterday:iésterdei you:iu you'll:iul`,
};
