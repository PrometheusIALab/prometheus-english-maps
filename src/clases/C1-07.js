// Clase «pasado irreal». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa C1-07 (oskarko, CC BY 4.0).
export default {
  id: 'C1-07',
  titulo: 'Pasado irreal: I’d rather you stayed', corto: 'pasado irreal',
  bajada: 'Vas a poder usar el pasado para algo irreal, deseado o imaginado: would rather, it’s time, as if, suppose.',
  centro: { en: 'I’d rather you stayed. It’s time we left. He talks as if he knew everything.', es: 'Prefiero que te quedes. Ya es hora de que nos vayamos. Habla como si supiera todo.', texto: 'En inglés, el <b>pasado</b> no siempre habla del pasado: también expresa lo <b>irreal</b>, lo <b>deseado</b> o lo <b>imaginado</b> en el presente.' },
  ramas: [
    {
      punto: 'que', titulo: '¿Qué es el pasado irreal?', resumen: 'forma pasada, sentido presente',
      texto: ['Con algunas expresiones, el verbo va en <b>pasado</b> pero habla del <b>presente o del futuro</b>: <b>I’d rather you stayed</b> (prefiero que te quedes, ahora).', 'Ya lo viste con <b>wish</b> e <b>if only</b>. Si lo irreal es del pasado, se da un paso más atrás: <b>past perfect</b>.'],
      frases: [['I’d rather you stayed.', 'Prefiero que te quedes.'], ['It’s time we left.', 'Ya es hora de que nos vayamos.'], ['Suppose you won the lottery.', 'Imaginate que ganaras la lotería.']],
      error: ['I’d rather you stay.', 'I’d rather you stayed.'],
      guiada: { es: 'Prefiero que vengas mañana.', q: 'I’d rather you ___ tomorrow.', frase: 'I’d rather you came tomorrow.', ok: 'came', ops: { came: 'Forma pasada con sentido futuro.', come: 'Con otro sujeto va el pasado: <b>came</b>.', will: 'Va el pasado: <b>came</b>.' } },
    },
    {
      punto: 'rather', titulo: 'Would rather', resumen: 'I’d rather walk / you drove',
      texto: ['Con el <b>mismo sujeto</b>, <b>would rather</b> + infinitivo <b>sin to</b>: <b>I’d rather walk</b> (prefiero caminar).', 'Con <b>otro sujeto</b>, sujeto + <b>pasado</b>: <b>I’d rather you drove</b> (prefiero que manejes vos). La negativa es <b>didn’t</b>: <b>I’d rather you didn’t smoke here.</b>'],
      frases: [['I’d rather walk.', 'Prefiero caminar.'], ['I’d rather you drove.', 'Prefiero que manejes vos.'], ['I’d rather you didn’t smoke here.', 'Prefiero que no fumes acá.']],
      error: ['I’d rather you don’t tell her.', 'I’d rather you didn’t tell her.'],
      guiada: { es: 'Prefiero que no le cuentes.', q: 'I’d rather you ___ tell her.', frase: 'I’d rather you didn’t tell her.', ok: 'didn’t', ops: { 'didn’t': 'Otro sujeto: pasado, <b>didn’t</b>.', 'don’t': 'Con otro sujeto va el pasado: <b>didn’t</b>.', 'not to': 'Va <b>didn’t</b>.' } },
    },
    {
      punto: 'time', titulo: 'It’s time', resumen: 'It’s high time we left',
      texto: ['<b>It’s time</b>, <b>it’s high time</b> o <b>it’s about time</b> + sujeto + <b>pasado</b>: «ya va siendo hora de que…». <b>It’s high time we left.</b>', 'Suena a queja o a urgencia. La forma neutra es <b>it’s time to</b> + verbo: <b>It’s time to leave.</b>'],
      frases: [['It’s high time we left.', 'Ya va siendo hora de que nos vayamos.'], ['It’s about time you got a job.', 'Ya es hora de que consigas trabajo.'], ['It’s time to go home.', 'Es hora de volver a casa.']],
      error: ['It’s high time we leave.', 'It’s high time we left.'],
      guiada: { es: 'Ya es hora de que limpies tu cuarto.', q: 'It’s about time you ___ your room.', frase: 'It’s about time you cleaned your room.', ok: 'cleaned', ops: { cleaned: 'Después de <b>it’s about time</b> + sujeto: pasado.', clean: 'Va el pasado: <b>cleaned</b>.', 'to clean': 'Con sujeto va el pasado: <b>you cleaned</b>.' } },
    },
    {
      punto: 'asif', titulo: 'As if, as though', resumen: 'as if he knew it all',
      texto: ['<b>As if</b> y <b>as though</b> = «como si». Si es <b>irreal</b>, va el pasado: <b>He talks as if he knew it all</b> (habla como si supiera todo, y no sabe). Al hablar también se oye el presente, pero el pasado marca que es irreal.', 'Si es <b>probable</b>, va el presente: <b>It looks as if it’s going to rain</b> (parece que va a llover).'],
      frases: [['He talks as if he knew it all.', 'Habla como si supiera todo.'], ['She acts as though she owned the place.', 'Se comporta como si fuera la dueña del lugar.'], ['It looks as if it’s going to rain.', 'Parece que va a llover.']],
      error: ['He talks as if he know it all.', 'He talks as if he knew it all.'],
      guiada: { es: 'Me trata como si fuera un nene.', q: 'He treats me as if I ___ a child.', frase: 'He treats me as if I were a child.', ok: 'were', ops: { were: 'Irreal: pasado, <b>were</b>.', is: 'Con <b>I</b> no va <b>is</b>; y es irreal: <b>were</b>.', be: 'Va <b>were</b>.' } },
    },
    {
      punto: 'suppose', titulo: 'Suppose, imagine', resumen: 'Suppose you lost your job',
      texto: ['<b>Suppose</b>, <b>imagine</b> y <b>what if</b> + pasado plantean una <b>hipótesis</b>: <b>Suppose you lost your job, what would you do?</b>', 'Con presente, la situación se ve más posible: <b>What if it rains?</b> Con pasado, más improbable: <b>What if it rained?</b>'],
      frases: [['Suppose you lost your job, what would you do?', 'Suponete que perdieras el trabajo: ¿qué harías?'], ['Imagine you lived by the sea.', 'Imaginate que vivieras cerca del mar.'], ['What if nobody came?', '¿Y si no viniera nadie?']],
      error: ['Suppose you will lose your job.', 'Suppose you lost your job.'],
      guiada: { es: 'Imaginate que pudieras volar.', q: 'Imagine you ___ fly.', frase: 'Imagine you could fly.', ok: 'could', ops: { could: 'Hipótesis irreal: <b>could</b>.', can: 'Para algo imaginado: <b>could</b>.', will: 'Va el pasado: <b>could</b>.' } },
    },
    {
      punto: 'pasado', titulo: 'Irreal en el pasado y were', resumen: 'I’d rather you had told me',
      texto: ['Si lo irreal es del <b>pasado</b>, va el <b>past perfect</b>: <b>I’d rather you had told me yesterday</b>; <b>He looked as if he had seen a ghost</b>; <b>What if he had seen us?</b>', 'En registro formal, <b>were</b> con todas las personas: <b>He acts as if he were the boss.</b>'],
      frases: [['I’d rather you had told me yesterday.', 'Hubiera preferido que me lo dijeras ayer.'], ['He looked as if he had seen a ghost.', 'Tenía cara de haber visto un fantasma.'], ['He acts as if he were the boss.', 'Se comporta como si fuera el jefe.']],
      error: ['I’d rather you told me yesterday.', 'I’d rather you had told me yesterday.'],
      guiada: { es: '¿Y si nos hubiera visto?', q: 'What if he ___ us?', frase: 'What if he had seen us?', ok: 'had seen', ops: { 'had seen': 'Irreal en el pasado: past perfect.', saw: 'Es sobre el pasado: <b>had seen</b>.', sees: 'Va <b>had seen</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'El compañero de piso', texto: 'Dos amigas que comparten departamento hablan de un compañero.',
    lineas: [
      ['Euge', 'It’s high time Martín did the dishes.', 'Ya va siendo hora de que Martín lave los platos.', 'time'],
      ['Agus', 'I know. He acts as if he were a guest here.', 'Ya sé. Se comporta como si fuera un invitado.', 'asif'],
      ['Euge', 'I’d rather we talked to him together.', 'Prefiero que hablemos con él juntas.', 'rather'],
      ['Agus', 'Suppose he got angry, what would we do?', 'Suponete que se enojara, ¿qué haríamos?', 'suppose'],
      ['Euge', 'I’d rather he had said something months ago.', 'Hubiera preferido que dijera algo hace meses.', 'pasado'],
      ['Agus', 'It’s time to be honest with him.', 'Es hora de ser sinceras con él.', 'que'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'q1', punto: 'que', tipo: 'elegir', es: 'Prefiero que te quedes.', q: 'I’d rather you ___.', ops: ['stayed', 'stay', 'will stay'], ok: ['stayed'], frase: 'I’d rather you stayed.', porque: 'Forma pasada, sentido presente.' },
    { id: 'q2', punto: 'que', tipo: 'escribir', es: 'Prefiero que vengas mañana.', q: 'I’d rather you ___ tomorrow.', ok: ['came'], errs: { come: 'Con otro sujeto: pasado, <b>came</b>.', comed: '<b>Come</b> es irregular: <b>came</b>.' }, frase: 'I’d rather you came tomorrow.', porque: '<b>Came</b>.' },
    { id: 'q3', punto: 'que', tipo: 'ordenar', es: 'Imaginate que ganaras la lotería.', ok: ['Suppose you won the lottery.'], frase: 'Suppose you won the lottery.', porque: '<b>Suppose</b> y pasado.' },
    { id: 'q4', punto: 'que', tipo: 'elegir', es: 'En «I’d rather you stayed», ¿de cuándo habla?', q: '', ops: ['del presente o el futuro', 'del pasado', 'de una costumbre'], ok: ['del presente o el futuro'], frase: 'I’d rather you stayed.', porque: 'Pasado irreal.' },
    { id: 'q5', punto: 'que', tipo: 'elegir', es: 'Si lo irreal es del pasado, ¿qué tiempo va?', q: '', ops: ['past perfect', 'pasado simple', 'presente'], ok: ['past perfect'], frase: 'I’d rather you had told me.', porque: 'Un paso más atrás.' },
    { id: 'q6', punto: 'que', tipo: 'escribir', es: 'Ya es hora de que nos vayamos.', q: 'It’s time we ___.', ok: ['left', 'went'], errs: { leave: 'Va el pasado: <b>left</b>.', leaved: '<b>Leave</b> es irregular: <b>left</b>.' }, frase: 'It’s time we left.', porque: '<b>Left</b>.' },

    { id: 'r1', punto: 'rather', tipo: 'elegir', es: 'Prefiero caminar.', q: 'I’d rather ___.', ops: ['walk', 'to walk', 'walked'], ok: ['walk'], frase: 'I’d rather walk.', porque: 'Mismo sujeto: infinitivo sin <b>to</b>.' },
    { id: 'r2', punto: 'rather', tipo: 'escribir', es: 'Prefiero que manejes vos.', q: 'I’d rather you ___.', ok: ['drove'], errs: { drive: 'Otro sujeto: pasado, <b>drove</b>.', drived: '<b>Drive</b> es irregular: <b>drove</b>.' }, frase: 'I’d rather you drove.', porque: '<b>Drove</b>.' },
    { id: 'r3', punto: 'rather', tipo: 'ordenar', es: 'Prefiero que no fumes acá.', ok: ['I’d rather you didn’t smoke here.'], frase: 'I’d rather you didn’t smoke here.', porque: 'Negativa: <b>didn’t</b>.' },
    { id: 'r4', punto: 'rather', tipo: 'elegir', es: 'Prefiero que no le cuentes.', q: '', ops: ['I’d rather you didn’t tell her.', 'I’d rather you don’t tell her.', 'I’d rather you not to tell her.'], ok: ['I’d rather you didn’t tell her.'], frase: 'I’d rather you didn’t tell her.', porque: '<b>Didn’t</b>.' },
    { id: 'r5', punto: 'rather', tipo: 'escribir', es: 'Prefiero quedarme en casa esta noche.', q: 'I’d rather ___ at home tonight.', ok: ['stay'], errs: { 'to stay': 'Sin <b>to</b>: <b>stay</b>.', stayed: 'Mismo sujeto: infinitivo, <b>stay</b>.' }, frase: 'I’d rather stay at home tonight.', porque: 'Infinitivo sin <b>to</b>.' },
    { id: 'r6', punto: 'rather', tipo: 'elegir', es: '¿Qué va después de «I’d rather» con otro sujeto?', q: '', ops: ['sujeto y pasado', 'sujeto y presente', 'to y verbo'], ok: ['sujeto y pasado'], frase: 'I’d rather you drove.', porque: '<b>You drove</b>.' },

    { id: 't1', punto: 'time', tipo: 'elegir', es: 'Ya va siendo hora de que nos vayamos.', q: 'It’s high time we ___.', ops: ['left', 'leave', 'will leave'], ok: ['left'], frase: 'It’s high time we left.', porque: 'Sujeto y pasado.' },
    { id: 't2', punto: 'time', tipo: 'escribir', es: 'Ya es hora de que consigas trabajo.', q: 'It’s about time you ___ a job.', ok: ['got', 'found'], errs: { get: 'Va el pasado: <b>got</b>.', 'to get': 'Con sujeto: pasado, <b>got</b>.' }, frase: 'It’s about time you got a job.', porque: '<b>Got</b>.' },
    { id: 't3', punto: 'time', tipo: 'ordenar', es: 'Es hora de volver a casa.', ok: ['It’s time to go home.'], frase: 'It’s time to go home.', porque: 'Forma neutra: <b>time to</b>.' },
    { id: 't4', punto: 'time', tipo: 'elegir', es: 'Ya es hora de que limpies tu cuarto.', q: '', ops: ['It’s about time you cleaned your room.', 'It’s about time you clean your room.', 'It’s about time you to clean your room.'], ok: ['It’s about time you cleaned your room.'], frase: 'It’s about time you cleaned your room.', porque: '<b>Cleaned</b>.' },
    { id: 't5', punto: 'time', tipo: 'escribir', es: 'Es hora de empezar.', q: 'It’s time ___ start.', ok: ['to'], errs: { we: 'También se puede, pero con <b>we</b> va pasado: <b>we started</b>. Acá: <b>to</b>.', for: 'Va <b>to</b>.' }, frase: 'It’s time to start.', porque: 'Neutro: <b>time to</b>.' },
    { id: 't6', punto: 'time', tipo: 'elegir', es: '¿Qué agrega «high» en «It’s high time»?', q: '', ops: ['urgencia o queja', 'que es temprano', 'que es de noche'], ok: ['urgencia o queja'], frase: 'It’s high time we left.', porque: '«Ya va siendo hora».' },

    { id: 'a1', punto: 'asif', tipo: 'elegir', es: 'Habla como si supiera todo.', q: 'He talks as if he ___ it all.', ops: ['knew', 'know', 'had know'], ok: ['knew'], frase: 'He talks as if he knew it all.', porque: 'Irreal: pasado.' },
    { id: 'a2', punto: 'asif', tipo: 'escribir', es: 'Se comporta como si fuera la dueña del lugar.', q: 'She acts as though she ___ the place.', ok: ['owned'], errs: { owns: 'Al hablar se oye <b>owns</b>, pero para algo irreal la forma cuidada es <b>owned</b>.', own: 'Va el pasado: <b>owned</b>.' }, frase: 'She acts as though she owned the place.', porque: '<b>Owned</b>.' },
    { id: 'a3', punto: 'asif', tipo: 'ordenar', es: 'Parece que va a llover.', ok: ['It looks as if it’s going to rain.'], frase: 'It looks as if it’s going to rain.', porque: 'Probable: presente.' },
    { id: 'a4', punto: 'asif', tipo: 'elegir', es: 'Me trata como si fuera un nene.', q: '', ops: ['He treats me as if I were a child.', 'He treats me as if I to be a child.', 'He treats me as if I be a child.'], ok: ['He treats me as if I were a child.'], frase: 'He treats me as if I were a child.', porque: 'Irreal: <b>were</b>.' },
    { id: 'a5', punto: 'asif', tipo: 'escribir', es: 'Parece que está cansada (y probablemente lo está).', q: 'She looks as if she ___ tired.', ok: ['is'], errs: { were: 'Si es probable, presente: <b>is</b>.' }, frase: 'She looks as if she is tired.', porque: 'Probable: presente.' },
    { id: 'a6', punto: 'asif', tipo: 'elegir', es: 'Con «as if», ¿cuándo va el presente?', q: '', ops: ['cuando es probable', 'cuando es irreal', 'nunca'], ok: ['cuando es probable'], frase: 'It looks as if it’s going to rain.', porque: 'Irreal: pasado; probable: presente.' },

    { id: 's1', punto: 'suppose', tipo: 'elegir', es: 'Suponete que perdieras el trabajo: ¿qué harías?', q: 'Suppose you ___ your job, what would you do?', ops: ['lost', 'lose', 'will lose'], ok: ['lost'], frase: 'Suppose you lost your job, what would you do?', porque: 'Hipótesis: pasado.' },
    { id: 's2', punto: 'suppose', tipo: 'escribir', es: 'Imaginate que vivieras cerca del mar.', q: 'Imagine you ___ by the sea.', ok: ['lived'], errs: { live: 'Va el pasado: <b>lived</b>.', 'will live': 'Va el pasado: <b>lived</b>.' }, frase: 'Imagine you lived by the sea.', porque: '<b>Lived</b>.' },
    { id: 's3', punto: 'suppose', tipo: 'ordenar', es: '¿Y si no viniera nadie?', ok: ['What if nobody came?'], frase: 'What if nobody came?', porque: '<b>What if</b> y pasado: improbable.' },
    { id: 's4', punto: 'suppose', tipo: 'elegir', es: 'Imaginate que pudieras volar.', q: '', ops: ['Imagine you could fly.', 'Imagine you can fly tomorrow.', 'Imagine you will fly.'], ok: ['Imagine you could fly.'], frase: 'Imagine you could fly.', porque: '<b>Could</b>.' },
    { id: 's5', punto: 'suppose', tipo: 'escribir', es: 'Suponete que ganaras un viaje: ¿adónde irías?', q: 'Suppose you ___ a trip, where would you go?', ok: ['won'], errs: { win: 'Va el pasado: <b>won</b>.', winned: '<b>Win</b> es irregular: <b>won</b>.' }, frase: 'Suppose you won a trip, where would you go?', porque: '<b>Won</b>.' },
    { id: 's6', punto: 'suppose', tipo: 'elegir', es: '¿Cuál ve la situación como más improbable?', q: '', ops: ['What if it rained?', 'What if it rains?', 'Las dos igual.'], ok: ['What if it rained?'], frase: 'What if it rained?', porque: 'El pasado la aleja.' },

    { id: 'p1', punto: 'pasado', tipo: 'elegir', es: 'Hubiera preferido que me lo dijeras ayer.', q: 'I’d rather you ___ me yesterday.', ops: ['had told', 'told', 'tell'], ok: ['had told'], frase: 'I’d rather you had told me yesterday.', porque: 'Irreal en el pasado: past perfect.' },
    { id: 'p2', punto: 'pasado', tipo: 'escribir', es: 'Tenía cara de haber visto un fantasma.', q: 'He looked as if he had ___ a ghost.', ok: ['seen'], errs: { saw: 'Va el participio: <b>seen</b>.', see: 'Va el participio: <b>seen</b>.' }, frase: 'He looked as if he had seen a ghost.', porque: '<b>Had seen</b>.' },
    { id: 'p3', punto: 'pasado', tipo: 'ordenar', es: 'Se comporta como si fuera el jefe.', ok: ['He acts as if he were the boss.'], frase: 'He acts as if he were the boss.', porque: '<b>Were</b>, formal.' },
    { id: 'p4', punto: 'pasado', tipo: 'elegir', es: '¿Y si nos hubiera visto?', q: '', ops: ['What if he had seen us?', 'What if he saw us yesterday?', 'What if he sees us?'], ok: ['What if he had seen us?'], frase: 'What if he had seen us?', porque: 'Past perfect.' },
    { id: 'p5', punto: 'pasado', tipo: 'escribir', es: 'Se comporta como si fuera el dueño.', q: 'He acts as if he ___ the owner.', ok: ['were', 'was'], errs: { is: 'Irreal: pasado, <b>were</b>.' }, frase: 'He acts as if he were the owner.', porque: '<b>Were</b> (o <b>was</b>, informal).' },
    { id: 'p6', punto: 'pasado', tipo: 'elegir', es: 'En registro formal, ¿qué forma de «be» va con «I» en lo irreal?', q: '', ops: ['were', 'was', 'am'], ok: ['were'], frase: 'as if I were…', porque: '<b>Were</b> con todas las personas.' },
  ],
  escribir: [
    { id: 'w1', es: 'Decí qué preferís que haga otra persona.', modelo: 'I’d rather you called me instead of sending a message.', trad: 'Prefiero que me llames en lugar de mandar un mensaje.', mirar: ['I’d rather + sujeto + pasado.'] },
    { id: 'w2', es: 'Decí algo que ya va siendo hora de hacer.', modelo: 'It’s high time I started going to the gym again.', trad: 'Ya va siendo hora de que vuelva al gimnasio.', mirar: ['It’s high time + sujeto + pasado.'] },
    { id: 'w3', es: 'Describí a alguien con «as if».', modelo: 'My cat behaves as if it owned the whole house.', trad: 'Mi gato se comporta como si fuera dueño de toda la casa.', mirar: ['As if + pasado, porque es irreal.'] },
  ],
  pron: `a:a about:abáut acts:akts again:aguén ago:agóu all:ol angry:ángri as:as at:at be:bi behaves:bijéivs boss:bos by:bái called:cold came:kéim cat:cat child:cháild cleaned:clíind could:kud did:did didn't:dídent dishes:díshes do:du drove:dróuv
everything:évrizing fly:flái ghost:góust go:góu going:góuing got:got guest:guest gym:dyim had:jad he:ji her:jer here:jíer high:jái him:jim home:jóum honest:ónest house:jáus i:ái i'd:áid if:if imagine:imáchin instead:instéd is:is it:it
it's:its job:dyab knew:niu know:nóu left:left lived:livd looked:lukt looks:luks lost:lost lottery:lóteri martín:martín me:mi message:mésich months:manzs my:mái nobody:nóubodi of:ov owned:óund owner:óuner place:pléis rain:réin rained:réind
rather:ráder room:rum said:sed sea:sii seen:síin sending:séndin she:shi smoke:smóuk something:sámzing start:start started:stártid stay:stéi stayed:stéid suppose:sapóus talked:tokt talks:toks tell:tel the:de though:dóu time:táim tired:táierd
to:tu together:tuguéder told:tóuld tomorrow:tumórou tonight:tunáit treats:triits trip:trip us:as walk:uók we:ui were:uér what:uát where:uér whole:jóul with:uid won:uán would:uud yesterday:iésterdei you:iu your:ior`,
};
