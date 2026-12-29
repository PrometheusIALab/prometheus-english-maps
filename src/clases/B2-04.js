// Clase «pasiva avanzada». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B2-04 (oskarko, CC BY 4.0).
export default {
  id: 'B2-04',
  titulo: 'Pasiva en todos los tiempos', corto: 'pasiva avanzada',
  bajada: 'Vas a poder usar la pasiva en cualquier tiempo, con modales, y decir que otro te hizo algo.',
  centro: { en: 'My car is being repaired, so I had my bike fixed.', es: 'Me están arreglando el auto, así que hice arreglar la bici.', texto: 'La pasiva es siempre <b>be</b> en el tiempo que toque y el <b>participio</b>. Con eso sirve para todos los tiempos, para los modales y para frases como <b>I had my hair cut</b>.' },
  ramas: [
    {
      punto: 'tiempos', titulo: 'Todos los tiempos', resumen: 'is being built, has been built',
      texto: ['Cambia solo <b>be</b>; el participio queda igual. Continuo: <b>is being built</b>. Present perfect: <b>has been built</b>. Past perfect: <b>had been built</b>. Futuro: <b>will be built</b>.', '<b>My car is being repaired</b>: lo están arreglando. <b>My car is repairing</b> diría que el auto arregla algo.'],
      frases: [['The bridge is being built right now.', 'El puente se está construyendo ahora.'], ['The email has already been sent.', 'El mail ya se mandó.'], ['The results will be announced on Monday.', 'Los resultados se anuncian el lunes.']],
      error: ['My car is repairing.', 'My car is being repaired.'],
      guiada: { es: 'Están pintando la casa (ahora).', q: 'The house ___ painted.', frase: 'The house is being painted.', ok: 'is being', ops: { is: '<b>Is painted</b> es en general. Ahora mismo: <b>is being painted</b>.', 'is being': 'Continuo: <b>is being</b> y participio.', 'is painting': 'La casa no pinta: <b>is being painted</b>.' } },
    },
    {
      punto: 'modales', titulo: 'Con modales', resumen: 'must be done',
      texto: ['Con <b>must</b>, <b>can</b>, <b>should</b>, <b>will</b> o <b>might</b> va el modal, <b>be</b> y el participio: <b>It must be done today.</b>', 'Para el pasado: modal, <b>have been</b> y el participio: <b>It should have been sent yesterday</b> (debería haberse mandado ayer).'],
      frases: [['It must be done today.', 'Hay que hacerlo hoy.'], ['This form can be filled in online.', 'Este formulario se puede completar en línea.'], ['The letter should have been sent yesterday.', 'La carta se tendría que haber mandado ayer.']],
      error: ['It must done today.', 'It must be done today.'],
      guiada: { es: 'Hay que terminarlo antes del viernes.', q: 'It must ___ by Friday.', frase: 'It must be finished by Friday.', ok: 'be finished', ops: { finished: 'Falta <b>be</b>: <b>must be finished</b>.', 'be finished': 'Modal, <b>be</b> y participio.', 'been finished': 'Después de <b>must</b> va <b>be</b>, no <b>been</b>.' } },
    },
    {
      punto: 'hecho', titulo: 'Have algo done', resumen: 'I had my hair cut',
      texto: ['<b>Have</b>, la cosa y el participio cuenta que <b>otra persona</b> te hizo algo: <b>I had my hair cut</b> (me corté el pelo en la peluquería).', '<b>Get</b> es igual pero más informal: <b>I got my car fixed</b>. También sirve para algo malo: <b>He had his bike stolen</b> (le robaron la bici).'],
      frases: [['I had my hair cut yesterday.', 'Ayer me corté el pelo (en la peluquería).'], ['We’re having the kitchen painted.', 'Nos están pintando la cocina.'], ['He had his bike stolen.', 'Le robaron la bici.']],
      error: ['I cut my hair at the hairdresser’s.', 'I had my hair cut at the hairdresser’s.'],
      guiada: { es: 'Mañana llevo el auto a arreglar.', q: 'I’m going to ___ tomorrow.', frase: 'I’m going to have my car fixed tomorrow.', ok: 'have my car fixed', ops: { 'fix my car': 'Eso diría que lo arreglás vos.', 'have my car fixed': '<b>Have</b>, la cosa y el participio.', 'have fixed my car': 'Primero la cosa, después el participio.' } },
    },
    {
      punto: 'dicen', titulo: 'Se dice que…', resumen: 'It is said that… / He is said to be…',
      texto: ['Para contar lo que la gente dice o cree, sin decir quién: <b>It is said that he is rich.</b> Sirve con <b>believe</b>, <b>think</b>, <b>know</b>, <b>report</b>, <b>expect</b>.', 'Otra forma, muy usada en las noticias: <b>He is said to be rich.</b> (se dice que es rico).'],
      frases: [['It is said that he is very rich.', 'Se dice que es muy rico.'], ['He is said to be very rich.', 'Se dice que es muy rico.'], ['The president is expected to arrive at noon.', 'Se espera que el presidente llegue al mediodía.']],
      error: ['It says that he is rich.', 'It is said that he is rich.'],
      guiada: { es: 'Se cree que el cuadro es de 1890.', q: 'The painting is believed ___ from 1890.', frase: 'The painting is believed to be from 1890.', ok: 'to be', ops: { be: 'Falta <b>to</b>: <b>is believed to be</b>.', 'to be': '<b>Is believed to</b> y el verbo.', being: 'Va <b>to be</b>.' } },
    },
    {
      punto: 'ingto', titulo: 'Con -ing y con to', resumen: 'being told, to be promoted',
      texto: ['Después de verbos con <b>-ing</b>, la pasiva es <b>being</b> y el participio: <b>I hate being told what to do.</b>', 'Después de verbos con <b>to</b>, es <b>to be</b> y el participio: <b>She wants to be promoted.</b>'],
      frases: [['I hate being told what to do.', 'Odio que me digan qué hacer.'], ['She wants to be promoted.', 'Quiere que la asciendan.'], ['Nobody likes being ignored.', 'A nadie le gusta que lo ignoren.']],
      error: ['I hate telling what to do.', 'I hate being told what to do.'],
      guiada: { es: 'Espero que me inviten.', q: 'I hope ___.', frase: 'I hope to be invited.', ok: 'to be invited', ops: { 'to invite': 'Eso diría que vos invitás.', 'to be invited': '<b>Hope</b> con <b>to</b>: <b>to be invited</b>.', 'being invited': 'Después de <b>hope</b> va <b>to</b>.' } },
    },
    {
      punto: 'cuando', titulo: '¿Cuándo conviene?', resumen: 'noticias, ciencia, formal',
      texto: ['La pasiva se usa cuando <b>no se sabe</b> o <b>no importa</b> quién lo hizo, y es muy común en <b>noticias</b>, textos <b>científicos</b> y documentos <b>formales</b>.', 'Para preguntar se adelanta el primer auxiliar: <b>Has it been fixed?</b> <b>Will it be finished?</b> <b>By</b> solo si aporta información.'],
      frases: [['Has the problem been fixed?', '¿Ya se arregló el problema?'], ['Will it be finished on time?', '¿Va a estar terminado a tiempo?'], ['Three people were injured in the accident.', 'Tres personas resultaron heridas en el accidente.']],
      error: ['Has been the problem fixed?', 'Has the problem been fixed?'],
      guiada: { es: '¿Ya se mandó el paquete?', q: '___ the parcel been sent yet?', frase: 'Has the parcel been sent yet?', ok: 'Has', ops: { Was: 'Con <b>been</b> y <b>yet</b>: <b>Has</b>.', Has: '<b>Has</b>, sujeto, <b>been</b> y participio.', Did: 'En la pasiva no se usa <b>did</b> con <b>been</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Reformas en casa', texto: 'Vale le cuenta a su compañero Javi cómo van las obras en su departamento.',
    lineas: [
      ['Javi', 'How’s the flat? Has the kitchen been finished?', '¿Cómo va el depto? ¿Ya terminaron la cocina?', 'cuando'],
      ['Vale', 'Not yet. It’s being painted this week.', 'Todavía no. Esta semana la están pintando.', 'tiempos'],
      ['Vale', 'And we’re having new windows put in.', 'Y nos están poniendo ventanas nuevas.', 'hecho'],
      ['Javi', 'It must be expensive!', '¡Debe salir carísimo!', 'modales'],
      ['Vale', 'Very. And the builder is said to be the best in town.', 'Mucho. Y dicen que el albañil es el mejor de la ciudad.', 'dicen'],
      ['Vale', 'I just want to be told when it’ll be finished!', '¡Yo solo quiero que me digan cuándo va a estar listo!', 'ingto'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 't1', punto: 'tiempos', tipo: 'elegir', es: 'Me están arreglando el auto.', q: 'My car ___.', ops: ['is being repaired', 'is repairing', 'is repaired now'], ok: ['is being repaired'], frase: 'My car is being repaired.', porque: 'Continuo pasivo: <b>is being</b> y participio.' },
    { id: 't2', punto: 'tiempos', tipo: 'escribir', es: 'El mail ya se mandó.', q: 'The email has already ___ sent.', ok: ['been'], errs: { be: 'Con <b>has</b> va <b>been</b>.', being: 'Con <b>has</b> va <b>been</b>.' }, frase: 'The email has already been sent.', porque: '<b>Has been sent</b>.' },
    { id: 't3', punto: 'tiempos', tipo: 'ordenar', es: 'El puente se está construyendo ahora.', ok: ['The bridge is being built right now.'], frase: 'The bridge is being built right now.', porque: '<b>Is being built</b>.' },
    { id: 't4', punto: 'tiempos', tipo: 'escribir', es: 'Los resultados se anuncian el lunes.', q: 'The results will ___ announced on Monday.', ok: ['be'], errs: { been: 'Después de <b>will</b> va <b>be</b>.', being: 'Después de <b>will</b> va <b>be</b>.' }, frase: 'The results will be announced on Monday.', porque: '<b>Will be announced</b>.' },
    { id: 't5', punto: 'tiempos', tipo: 'elegir', es: 'Cuando llegué, la torta ya se había comido.', q: 'When I arrived, the cake ___.', ops: ['had been eaten', 'has been eating', 'was eat'], ok: ['had been eaten'], frase: 'When I arrived, the cake had been eaten.', porque: 'Past perfect pasivo: <b>had been</b> y participio.' },
    { id: 't6', punto: 'tiempos', tipo: 'elegir', es: '¿Qué cambia de un tiempo a otro en la pasiva?', q: '', ops: ['solo be', 'solo el participio', 'nada'], ok: ['solo be'], frase: 'is being built, has been built', porque: 'El participio queda igual.' },

    { id: 'm1', punto: 'modales', tipo: 'elegir', es: 'Hay que hacerlo hoy.', q: 'It must ___ today.', ops: ['be done', 'done', 'been done'], ok: ['be done'], frase: 'It must be done today.', porque: 'Modal, <b>be</b> y participio.' },
    { id: 'm2', punto: 'modales', tipo: 'escribir', es: 'Este formulario se puede completar en línea.', q: 'This form can be ___ in online.', ok: ['filled'], errs: { fill: 'Va el participio: <b>filled</b>.', filling: 'Va el participio.' }, frase: 'This form can be filled in online.', porque: '<b>Can be filled</b>.' },
    { id: 'm3', punto: 'modales', tipo: 'ordenar', es: 'La carta se tendría que haber mandado ayer.', ok: ['The letter should have been sent yesterday.'], frase: 'The letter should have been sent yesterday.', porque: '<b>Should have been sent</b>.' },
    { id: 'm4', punto: 'modales', tipo: 'escribir', es: 'Hay que terminarlo antes del viernes.', q: 'It must be ___ by Friday.', ok: ['finished', 'done', 'completed'], errs: { finish: 'Va el participio: <b>finished</b>.' }, frase: 'It must be finished by Friday.', porque: '<b>Must be finished</b>.' },
    { id: 'm5', punto: 'modales', tipo: 'elegir', es: 'Las mascotas no se pueden dejar solas.', q: 'Pets ___ alone.', ops: ['shouldn’t be left', 'shouldn’t left', 'shouldn’t be leave'], ok: ['shouldn’t be left'], frase: 'Pets shouldn’t be left alone.', porque: 'Modal negativo, <b>be</b> y participio.' },
    { id: 'm6', punto: 'modales', tipo: 'escribir', es: 'Se podría haber evitado.', q: 'It could have ___ avoided.', ok: ['been'], errs: { be: 'Para el pasado: <b>have been</b>.' }, frase: 'It could have been avoided.', porque: '<b>Could have been avoided</b>.' },

    { id: 'h1', punto: 'hecho', tipo: 'elegir', es: 'Ayer me corté el pelo (en la peluquería).', q: '', ops: ['I had my hair cut yesterday.', 'I cut my hair yesterday by the hairdresser.', 'I had cut my hair yesterday.'], ok: ['I had my hair cut yesterday.'], frase: 'I had my hair cut yesterday.', porque: '<b>Had</b>, la cosa y el participio.' },
    { id: 'h2', punto: 'hecho', tipo: 'escribir', es: 'Le robaron la bici.', q: 'He had his bike ___.', ok: ['stolen'], errs: { stole: 'Va el participio: <b>stolen</b>.', steal: 'Va el participio.' }, frase: 'He had his bike stolen.', porque: '<b>Had his bike stolen</b>.' },
    { id: 'h3', punto: 'hecho', tipo: 'ordenar', es: 'Nos están pintando la cocina.', ok: ['We’re having the kitchen painted.'], frase: 'We’re having the kitchen painted.', porque: '<b>Having</b>, la cosa, el participio.' },
    { id: 'h4', punto: 'hecho', tipo: 'escribir', es: 'Hice arreglar el auto.', q: 'I got my car ___.', ok: ['fixed', 'repaired'], errs: { fix: 'Va el participio: <b>fixed</b>.' }, frase: 'I got my car fixed.', porque: '<b>Get</b>, la cosa y el participio.' },
    { id: 'h5', punto: 'hecho', tipo: 'elegir', es: 'Mañana llevo el auto a arreglar.', q: '', ops: ['I’m going to have my car fixed tomorrow.', 'I’m going to have fixed my car tomorrow.', 'I’m going to fix my car by a mechanic tomorrow.'], ok: ['I’m going to have my car fixed tomorrow.'], frase: 'I’m going to have my car fixed tomorrow.', porque: 'Primero la cosa, después el participio.' },
    { id: 'h6', punto: 'hecho', tipo: 'elegir', es: '¿Qué quiere decir «I had my eyes tested»?', q: '', ops: ['Me hice revisar la vista.', 'Me revisé la vista yo solo.', 'Tenía los ojos cansados.'], ok: ['Me hice revisar la vista.'], frase: 'I had my eyes tested.', porque: 'Lo hizo otra persona.' },

    { id: 'd1', punto: 'dicen', tipo: 'elegir', es: 'Se dice que es muy rico.', q: '', ops: ['He is said to be very rich.', 'He says to be very rich.', 'It says he is very rich.'], ok: ['He is said to be very rich.'], frase: 'He is said to be very rich.', porque: '<b>Is said to be</b>.' },
    { id: 'd2', punto: 'dicen', tipo: 'escribir', es: 'Se cree que el cuadro es de 1890.', q: 'The painting is believed to ___ from 1890.', ok: ['be', 'date'], errs: { being: 'Va <b>to be</b>.', is: 'Después de <b>to</b>, forma base.' }, frase: 'The painting is believed to be from 1890.', porque: '<b>Is believed to be</b>.' },
    { id: 'd3', punto: 'dicen', tipo: 'ordenar', es: 'Se espera que el presidente llegue al mediodía.', ok: ['The president is expected to arrive at noon.'], frase: 'The president is expected to arrive at noon.', porque: '<b>Is expected to</b>.' },
    { id: 'd4', punto: 'dicen', tipo: 'escribir', es: 'Se sabe que el café es bueno para la memoria.', q: 'It is ___ that coffee is good for memory.', ok: ['known'], errs: { said: '«Se dice» es <b>said</b>; «se sabe» es <b>known</b>.', know: 'Va el participio: <b>known</b>.', knew: 'Va el participio: <b>known</b>.' }, frase: 'It is known that coffee is good for memory.', porque: '<b>It is known that</b>.' },
    { id: 'd5', punto: 'dicen', tipo: 'elegir', es: 'Se dice que va a llover.', q: '', ops: ['It is said that it will rain.', 'It says that it will rain.', 'It is saying it will rain.'], ok: ['It is said that it will rain.'], frase: 'It is said that it will rain.', porque: '<b>It is said that</b>.' },
    { id: 'd6', punto: 'dicen', tipo: 'elegir', es: '¿Dónde es muy común «is said to be»?', q: '', ops: ['en las noticias', 'en mensajes entre amigos', 'en recetas'], ok: ['en las noticias'], frase: 'He is said to be rich.', porque: 'No dice quién lo afirma.' },

    { id: 'i1', punto: 'ingto', tipo: 'elegir', es: 'Odio que me digan qué hacer.', q: 'I hate ___ what to do.', ops: ['being told', 'telling', 'to tell'], ok: ['being told'], frase: 'I hate being told what to do.', porque: '<b>Being</b> y participio.' },
    { id: 'i2', punto: 'ingto', tipo: 'escribir', es: 'Quiere que la asciendan.', q: 'She wants to be ___.', ok: ['promoted'], errs: { promote: 'Va el participio.', promoting: 'Va el participio.' }, frase: 'She wants to be promoted.', porque: '<b>To be promoted</b>.' },
    { id: 'i3', punto: 'ingto', tipo: 'ordenar', es: 'A nadie le gusta que lo ignoren.', ok: ['Nobody likes being ignored.'], frase: 'Nobody likes being ignored.', porque: '<b>Being ignored</b>.' },
    { id: 'i4', punto: 'ingto', tipo: 'escribir', es: 'Espero que me inviten.', q: 'I hope to ___ invited.', ok: ['be', 'get'], errs: { being: 'Después de <b>to</b>: <b>be</b>.', been: 'Después de <b>to</b>: <b>be</b>.' }, frase: 'I hope to be invited.', porque: '<b>To be invited</b>.' },
    { id: 'i5', punto: 'ingto', tipo: 'elegir', es: 'No me gusta que me saquen fotos.', q: 'I don’t like ___.', ops: ['being photographed', 'photographing', 'to photograph'], ok: ['being photographed'], frase: 'I don’t like being photographed.', porque: 'Pasiva con -ing.' },
    { id: 'i6', punto: 'ingto', tipo: 'escribir', es: 'Necesita que lo ayuden.', q: 'He needs to be ___.', ok: ['helped'], errs: { help: 'Va el participio.', helping: 'Va el participio.' }, frase: 'He needs to be helped.', porque: '<b>To be helped</b>.' },

    { id: 'c1', punto: 'cuando', tipo: 'elegir', es: '¿Ya se arregló el problema?', q: '', ops: ['Has the problem been fixed?', 'Has been the problem fixed?', 'Did the problem been fixed?'], ok: ['Has the problem been fixed?'], frase: 'Has the problem been fixed?', porque: 'Se adelanta <b>has</b>.' },
    { id: 'c2', punto: 'cuando', tipo: 'escribir', es: '¿Va a estar terminado a tiempo?', q: '___ it be finished on time?', ok: ['Will'], errs: { Is: 'Para el futuro: <b>Will</b>.', Does: 'Se pregunta con <b>Will</b>.' }, frase: 'Will it be finished on time?', porque: '<b>Will it be</b>.' },
    { id: 'c3', punto: 'cuando', tipo: 'ordenar', es: 'Tres personas resultaron heridas en el accidente.', ok: ['Three people were injured in the accident.'], frase: 'Three people were injured in the accident.', porque: 'Noticia: pasiva.' },
    { id: 'c4', punto: 'cuando', tipo: 'escribir', es: '¿Ya se mandó el paquete?', q: 'Has the parcel ___ sent yet?', ok: ['been'], errs: { be: 'Con <b>has</b>: <b>been</b>.', being: 'Con <b>has</b>: <b>been</b>.' }, frase: 'Has the parcel been sent yet?', porque: '<b>Has…been sent</b>.' },
    { id: 'c5', punto: 'cuando', tipo: 'elegir', es: '¿Cuándo conviene la pasiva?', q: '', ops: ['Cuando no se sabe o no importa quién lo hizo.', 'Cuando querés sonar informal.', 'Solo en preguntas.'], ok: ['Cuando no se sabe o no importa quién lo hizo.'], frase: 'Three people were injured.', porque: 'Común en noticias y textos formales.' },
    { id: 'c6', punto: 'cuando', tipo: 'elegir', es: 'Se encontraron los documentos.', q: '', ops: ['The documents were found.', 'The documents found.', 'The documents were find.'], ok: ['The documents were found.'], frase: 'The documents were found.', porque: '<b>Were found</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá algo que te hicieron hace poco (peluquería, arreglos).', modelo: 'Last week I had my phone screen repaired.', trad: 'La semana pasada me arreglaron la pantalla del celular.', mirar: ['Had, la cosa y el participio.'] },
    { id: 'w2', es: 'Escribí una noticia corta en pasiva.', modelo: 'A new park will be opened in my town next year.', trad: 'El año que viene se va a inaugurar un parque nuevo en mi ciudad.', mirar: ['Will be y participio.'] },
    { id: 'w3', es: 'Contá algo que hay que hacer en tu trabajo.', modelo: 'All invoices must be checked before Friday.', trad: 'Todas las facturas se tienen que revisar antes del viernes.', mirar: ['Modal, be y participio.'] },
  ],
  pron: `a:a accident:áksident all:ol alone:alóun already:olrédi and:and announced:anáunst arrive:aráiv arrived:aráivd at:at avoided:avóidid be:bi been:bin before:bifór being:bíin believed:bilíivd best:best bike:báik bridge:brich builder:bílder
built:bilt by:bái cake:kéik can:can car:car checked:chekt coffee:cófi could:kud cut:cat do:du documents:dókiuments don't:dóunt done:dan eaten:íiten email:íimeil expected:ikspéktid expensive:ikspénsiv eyes:áis filled:fild finished:fínisht
fixed:fikst flat:flat for:for form:form found:fáund friday:fráidei from:from going:góuing good:gud got:got had:jad hair:jer has:jas hate:jéit have:jav having:jáving he:ji helped:jelpt his:jis hope:jóup house:jáus how's:jáus i:ái i'm:áim
ignored:ignórd in:in injured:ínyerd invited:inváitid invoices:ínvoisis is:is it:it it'll:ítel it's:its just:dyast kitchen:kíchen known:nóun last:last left:left letter:léter like:láik likes:láiks memory:mémori monday:mándei must:mast
my:mái needs:níids new:niu next:nekst nobody:nóubodi noon:nun not:not now:náu on:on online:onláin opened:óupend painted:péintid painting:péintin parcel:pársel park:park people:píipol pets:pets phone:fóun photographed:fóutograft president:président
problem:práblem promoted:promóutid put:put rain:réin repaired:ripérd results:risálts rich:rich right:ráit said:sed screen:scriin sent:sent she:shi should:shud shouldn't:shúdent so:sóu stolen:stóulen tested:téstid that:dat the:de this:dis
three:zri time:táim to:tu today:tudéi told:tóuld tomorrow:tumórou town:táun very:véri want:uánt wants:uónts we're:uír week:uíik were:uér what:uát when:uén will:uíl windows:uíndous year:íer yesterday:iésterdei yet:iet`,
};
