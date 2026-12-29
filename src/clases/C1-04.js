// Clase «participle clauses». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa C1-04 (oskarko, CC BY 4.0).
export default {
  id: 'C1-04',
  titulo: 'Participle clauses: Feeling tired, I left', corto: 'participle clauses',
  bajada: 'Vas a poder acortar frases con -ing, con el participio o con having, como en informes y textos formales.',
  centro: { en: 'Feeling tired, I left early. Having finished the report, she went home.', es: 'Como estaba cansado, me fui temprano. Después de terminar el informe, se fue a casa.', texto: 'Una <b>participle clause</b> reemplaza una frase con <b>because</b>, <b>when</b> o <b>who</b> por una forma con <b>-ing</b>, con el <b>participio</b> o con <b>having</b> y participio. Es más formal y más corta.' },
  ramas: [
    {
      punto: 'que', titulo: '¿Qué son?', resumen: 'Feeling tired, I left',
      texto: ['Es una parte de la frase <b>sin sujeto ni conector</b>: <b>Feeling tired, I left</b> = <b>As I felt tired, I left</b> (como estaba cansado, me fui).', 'Son típicas de <b>informes, noticias y ensayos</b>. Al hablar, lo común es la versión con <b>because</b> o <b>when</b>.'],
      frases: [['Feeling tired, I left early.', 'Como estaba cansado, me fui temprano.'], ['Seeing the rain, we stayed inside.', 'Al ver la lluvia, nos quedamos adentro.'], ['Knowing her well, I wasn’t surprised.', 'Como la conozco bien, no me sorprendió.']],
      error: ['Feeling tired, so I left early.', 'Feeling tired, I left early.'],
      guiada: { es: 'Como estaba cansado, me fui.', q: '___ tired, I left.', frase: 'Feeling tired, I left.', ok: 'Feeling', ops: { Feeling: 'Forma con -ing, sin sujeto.', Felt: 'El sentido es activo: <b>Feeling</b>.', 'I feeling': 'Sin sujeto: <b>Feeling</b>.' } },
    },
    {
      punto: 'ing', titulo: 'Con -ing (activa)', resumen: 'Opening the door, she…',
      texto: ['La forma con <b>-ing</b> tiene sentido <b>activo</b>: el sujeto hace la acción. <b>Opening the door, she saw a cat</b> (al abrir la puerta, vio un gato).', 'Puede dar una <b>causa</b>: <b>Being late, I took a taxi.</b> O un <b>resultado</b>, al final: <b>The storm hit the city, causing chaos.</b>'],
      frases: [['Opening the door, she saw a cat.', 'Al abrir la puerta, vio un gato.'], ['Being late, I took a taxi.', 'Como estaba atrasado, tomé un taxi.'], ['The storm hit the city, causing chaos.', 'La tormenta azotó la ciudad y causó un caos.']],
      error: ['Be late, I took a taxi.', 'Being late, I took a taxi.'],
      guiada: { es: 'Llovió toda la noche y se inundaron las calles.', q: 'It rained all night, ___ the streets.', frase: 'It rained all night, flooding the streets.', ok: 'flooding', ops: { flooding: 'Resultado al final: <b>-ing</b>.', flooded: 'Sentido activo: <b>flooding</b>.', 'and flooding': 'Sin <b>and</b>: <b>flooding</b>.' } },
    },
    {
      punto: 'ed', titulo: 'Con participio (pasiva)', resumen: 'Built long ago, the bridge…',
      texto: ['El <b>participio</b> (<b>built</b>, <b>used</b>, <b>asked</b>) tiene sentido <b>pasivo</b>: <b>Built long ago, the bridge is still in use</b> (construido hace mucho, el puente sigue en uso).', 'También para una condición: <b>Used correctly, it’s safe</b> (= <b>if it is used</b>). Y con <b>when</b>: <b>When asked, she refused.</b>'],
      frases: [['Built long ago, the bridge is still in use.', 'Construido hace mucho, el puente sigue en uso.'], ['Used correctly, this app is safe.', 'Usada correctamente, esta app es segura.'], ['When asked, she refused to answer.', 'Cuando le preguntaron, se negó a contestar.']],
      error: ['Building long ago, the bridge is still in use.', 'Built long ago, the bridge is still in use.'],
      guiada: { es: 'Hecha a mano, cada taza es única.', q: '___ by hand, each mug is unique.', frase: 'Made by hand, each mug is unique.', ok: 'Made', ops: { Made: 'Sentido pasivo: participio, <b>Made</b>.', Making: 'La taza no hace: la hacen. <b>Made</b>.', Make: 'Va el participio: <b>Made</b>.' } },
    },
    {
      punto: 'having', titulo: 'Having + participio', resumen: 'Having finished, she left',
      texto: ['<b>Having</b> + participio indica una acción <b>terminada antes</b> de la principal: <b>Having finished the report, she left</b> (después de terminar el informe, se fue).', 'La negativa es <b>not having</b>: <b>Not having seen the film, I couldn’t comment.</b>'],
      frases: [['Having finished the report, she left.', 'Después de terminar el informe, se fue.'], ['Having lived abroad, he speaks three languages.', 'Como vivió en el exterior, habla tres idiomas.'], ['Not having seen the film, I couldn’t comment.', 'Como no había visto la película, no pude opinar.']],
      error: ['Having finish the report, she left.', 'Having finished the report, she left.'],
      guiada: { es: 'Después de cenar, salimos a caminar.', q: '___ dinner, we went for a walk.', frase: 'Having had dinner, we went for a walk.', ok: 'Having had', ops: { 'Having had': 'Acción anterior: <b>having</b> + participio.', 'Having have': 'Va el participio: <b>had</b>.', Had: 'Falta <b>having</b>.' } },
    },
    {
      punto: 'relativas', titulo: 'Relativas reducidas', resumen: 'the man sitting there',
      texto: ['Se puede sacar <b>who</b> o <b>which</b> y el verbo <b>be</b>: <b>the man who is sitting there</b> → <b>the man sitting there</b>.', 'Con sentido pasivo, queda el participio: <b>the files which were sent today</b> → <b>the files sent today</b>. <b>Anyone wishing to leave</b> = <b>anyone who wishes to leave</b>.'],
      frases: [['The man sitting next to me was snoring.', 'El hombre sentado al lado mío roncaba.'], ['The files sent today are urgent.', 'Los archivos enviados hoy son urgentes.'], ['Anyone wishing to leave early must tell the manager.', 'Quien quiera irse temprano tiene que avisarle al gerente.']],
      error: ['The man sit next to me was snoring.', 'The man sitting next to me was snoring.'],
      guiada: { es: 'Los productos vendidos online tienen garantía.', q: 'Products ___ online have a guarantee.', frase: 'Products sold online have a guarantee.', ok: 'sold', ops: { sold: 'Pasivo: participio, <b>sold</b>.', selling: 'Los productos no venden: se venden. <b>Sold</b>.', sell: 'Va el participio: <b>sold</b>.' } },
    },
    {
      punto: 'sujeto', titulo: 'El mismo sujeto', resumen: 'Walking home, I got soaked',
      texto: ['El sujeto de la parte con -ing tiene que ser el <b>mismo</b> que el de la frase: <b>Walking home, I got soaked.</b> <b>Walking home, the rain started</b> está mal: la lluvia no caminaba.', 'La negativa es <b>not</b> + -ing: <b>Not knowing what to do, I asked for help.</b> Con <b>after</b>, <b>before</b> o <b>while</b> va -ing: <b>After leaving work, I went to the gym.</b>'],
      frases: [['Walking home, I got soaked.', 'Volviendo a casa a pie, me empapé.'], ['Not knowing what to do, I asked for help.', 'Como no sabía qué hacer, pedí ayuda.'], ['After leaving work, I went to the gym.', 'Después de salir del trabajo, fui al gimnasio.']],
      error: ['Walking home, the rain started.', 'Walking home, I got caught in the rain.'],
      guiada: { es: 'Como no sabía qué hacer, pedí ayuda.', q: '___ what to do, I asked for help.', frase: 'Not knowing what to do, I asked for help.', ok: 'Not knowing', ops: { 'Not knowing': 'Negativa: <b>not</b> + -ing.', 'Don’t knowing': 'No existe: <b>Not knowing</b>.', 'Knowing not': 'El <b>not</b> va antes: <b>Not knowing</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'La noticia del puente', texto: 'Una periodista lee una noticia en la radio de la ciudad.',
    lineas: [
      ['Periodista', 'Built long ago, the old bridge over the river was closed this morning.', 'Construido hace mucho, el viejo puente sobre el río fue cerrado esta mañana.', 'ed'],
      ['Periodista', 'Having inspected it on Monday, engineers found serious cracks.', 'Tras inspeccionarlo el lunes, los ingenieros encontraron grietas serias.', 'having'],
      ['Periodista', 'Heavy rain fell all week, making the damage worse.', 'Llovió fuerte toda la semana, lo que empeoró el daño.', 'ing'],
      ['Periodista', 'Drivers crossing the city should use the new bridge.', 'Los conductores que crucen la ciudad deben usar el puente nuevo.', 'relativas'],
      ['Periodista', 'Not wanting to take any risks, the mayor closed it completely.', 'Como no quería correr riesgos, el intendente lo cerró por completo.', 'sujeto'],
      ['Periodista', 'Asked about the cost, he said it would be announced next week.', 'Al preguntarle por el costo, dijo que se anunciaría la semana que viene.', 'que'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'q1', punto: 'que', tipo: 'elegir', es: 'Como estaba cansado, me fui temprano.', q: '___ tired, I left early.', ops: ['Feeling', 'Felt', 'Feel'], ok: ['Feeling'], frase: 'Feeling tired, I left early.', porque: 'Forma con -ing.' },
    { id: 'q2', punto: 'que', tipo: 'escribir', es: 'Al ver la lluvia, nos quedamos adentro.', q: '___ the rain, we stayed inside.', ok: ['Seeing'], errs: { Saw: 'Va -ing: <b>Seeing</b>.', Seen: 'Sentido activo: <b>Seeing</b>.' }, frase: 'Seeing the rain, we stayed inside.', porque: '<b>Seeing</b>.' },
    { id: 'q3', punto: 'que', tipo: 'ordenar', es: 'Como la conozco bien, no me sorprendió.', ok: ['Knowing her well, I wasn’t surprised.'], frase: 'Knowing her well, I wasn’t surprised.', porque: '<b>Knowing</b>.' },
    { id: 'q4', punto: 'que', tipo: 'elegir', es: '¿Qué le falta a una participle clause?', q: '', ops: ['el sujeto y el conector', 'el verbo', 'la coma'], ok: ['el sujeto y el conector'], frase: 'Feeling tired, I left.', porque: '= <b>As I felt tired</b>.' },
    { id: 'q5', punto: 'que', tipo: 'elegir', es: '¿Dónde son más comunes?', q: '', ops: ['en informes, noticias y ensayos', 'en charlas informales', 'en mensajes de texto'], ok: ['en informes, noticias y ensayos'], frase: 'Built long ago, the bridge…', porque: 'Son formales.' },
    { id: 'q6', punto: 'que', tipo: 'escribir', es: 'Como quería ahorrar, fui caminando.', q: '___ to save money, I walked.', ok: ['Wanting'], errs: { Wanted: 'Va -ing: <b>Wanting</b>.', Want: 'Va -ing: <b>Wanting</b>.' }, frase: 'Wanting to save money, I walked.', porque: '<b>Wanting</b>.' },

    { id: 'i1', punto: 'ing', tipo: 'elegir', es: 'Al abrir la puerta, vio un gato.', q: '___ the door, she saw a cat.', ops: ['Opening', 'Opened', 'Open'], ok: ['Opening'], frase: 'Opening the door, she saw a cat.', porque: 'Sentido activo: -ing.' },
    { id: 'i2', punto: 'ing', tipo: 'escribir', es: 'Como estaba atrasado, tomé un taxi.', q: '___ late, I took a taxi.', ok: ['Being'], errs: { Be: 'Va -ing: <b>Being</b>.', Been: 'Va <b>Being</b>.' }, frase: 'Being late, I took a taxi.', porque: '<b>Being</b>: causa.' },
    { id: 'i3', punto: 'ing', tipo: 'ordenar', es: 'La tormenta azotó la ciudad y causó un caos.', ok: ['The storm hit the city, causing chaos.'], frase: 'The storm hit the city, causing chaos.', porque: 'Resultado al final.' },
    { id: 'i4', punto: 'ing', tipo: 'elegir', es: 'Llovió toda la noche y se inundaron las calles.', q: '', ops: ['It rained all night, flooding the streets.', 'It rained all night, flooded the streets.', 'It rained all night, and flooding the streets.'], ok: ['It rained all night, flooding the streets.'], frase: 'It rained all night, flooding the streets.', porque: 'Resultado con -ing.' },
    { id: 'i5', punto: 'ing', tipo: 'escribir', es: 'El tren se retrasó y muchos perdieron el vuelo.', q: 'The train was late, ___ many people to miss their flights.', ok: ['causing'], errs: { caused: 'Resultado al final: <b>causing</b>.', cause: 'Va -ing: <b>causing</b>.' }, frase: 'The train was late, causing many people to miss their flights.', porque: '<b>Causing</b>.' },
    { id: 'i6', punto: 'ing', tipo: 'elegir', es: '¿Qué sentido tiene la forma con -ing?', q: '', ops: ['activo', 'pasivo', 'futuro'], ok: ['activo'], frase: 'Opening the door…', porque: 'El sujeto hace la acción.' },

    { id: 'e1', punto: 'ed', tipo: 'elegir', es: 'Construido hace mucho, el puente sigue en uso.', q: '___ long ago, the bridge is still in use.', ops: ['Built', 'Building', 'Build'], ok: ['Built'], frase: 'Built long ago, the bridge is still in use.', porque: 'Pasivo: participio.' },
    { id: 'e2', punto: 'ed', tipo: 'escribir', es: 'Usada correctamente, esta app es segura.', q: '___ correctly, this app is safe.', ok: ['Used'], errs: { Using: 'La app no usa: la usan. <b>Used</b>.', Use: 'Va el participio: <b>Used</b>.' }, frase: 'Used correctly, this app is safe.', porque: '= <b>If it is used</b>.' },
    { id: 'e3', punto: 'ed', tipo: 'ordenar', es: 'Cuando le preguntaron, se negó a contestar.', ok: ['When asked, she refused to answer.'], frase: 'When asked, she refused to answer.', porque: '<b>When asked</b>.' },
    { id: 'e4', punto: 'ed', tipo: 'elegir', es: 'Hecha a mano, cada taza es única.', q: '', ops: ['Made by hand, each mug is unique.', 'Making by hand, each mug is unique.', 'Make by hand, each mug is unique.'], ok: ['Made by hand, each mug is unique.'], frase: 'Made by hand, each mug is unique.', porque: 'Pasivo: <b>Made</b>.' },
    { id: 'e5', punto: 'ed', tipo: 'escribir', es: 'Escrito en inglés simple, el libro es fácil de leer.', q: '___ in simple English, the book is easy to follow.', ok: ['Written'], errs: { Writing: 'El libro no escribe: <b>Written</b>.', Wrote: 'Va el participio: <b>Written</b>.' }, frase: 'Written in simple English, the book is easy to follow.', porque: '<b>Written</b>.' },
    { id: 'e6', punto: 'ed', tipo: 'elegir', es: '¿Qué sentido tiene el participio en «Built long ago…»?', q: '', ops: ['pasivo', 'activo', 'condicional siempre'], ok: ['pasivo'], frase: 'Built long ago…', porque: 'El puente fue construido.' },

    { id: 'h1', punto: 'having', tipo: 'elegir', es: 'Después de terminar el informe, se fue.', q: '___ the report, she left.', ops: ['Having finished', 'Having finish', 'Had finished'], ok: ['Having finished'], frase: 'Having finished the report, she left.', porque: '<b>Having</b> + participio.' },
    { id: 'h2', punto: 'having', tipo: 'escribir', es: 'Como vivió en el exterior, habla tres idiomas.', q: 'Having ___ abroad, he speaks three languages.', ok: ['lived'], errs: { live: 'Va el participio: <b>lived</b>.', living: 'Después de <b>having</b>, participio.' }, frase: 'Having lived abroad, he speaks three languages.', porque: '<b>Having lived</b>.' },
    { id: 'h3', punto: 'having', tipo: 'ordenar', es: 'Como no había visto la película, no pude opinar.', ok: ['Not having seen the film, I couldn’t comment.'], frase: 'Not having seen the film, I couldn’t comment.', porque: '<b>Not having</b>.' },
    { id: 'h4', punto: 'having', tipo: 'elegir', es: 'Después de cenar, salimos a caminar.', q: '', ops: ['Having had dinner, we went for a walk.', 'Having have dinner, we went for a walk.', 'Had dinner, we went for a walk.'], ok: ['Having had dinner, we went for a walk.'], frase: 'Having had dinner, we went for a walk.', porque: '<b>Having had</b>.' },
    { id: 'h5', punto: 'having', tipo: 'escribir', es: 'Como no había recibido respuesta, volví a escribir.', q: 'Not ___ received a reply, I wrote again.', ok: ['having'], errs: { had: 'Va <b>not having</b>.', have: 'Va <b>having</b>.' }, frase: 'Not having received a reply, I wrote again.', porque: '<b>Not having received</b>.' },
    { id: 'h6', punto: 'having', tipo: 'elegir', es: '¿Qué indica «having» + participio?', q: '', ops: ['una acción terminada antes de la principal', 'una acción al mismo tiempo', 'una acción futura'], ok: ['una acción terminada antes de la principal'], frase: 'Having finished, she left.', porque: 'Primero terminó, después se fue.' },

    { id: 'r1', punto: 'relativas', tipo: 'elegir', es: 'El hombre sentado al lado mío roncaba.', q: 'The man ___ next to me was snoring.', ops: ['sitting', 'sat', 'sit'], ok: ['sitting'], frase: 'The man sitting next to me was snoring.', porque: '= <b>who was sitting</b>.' },
    { id: 'r2', punto: 'relativas', tipo: 'escribir', es: 'Los archivos enviados hoy son urgentes.', q: 'The files ___ today are urgent.', ok: ['sent'], errs: { sending: 'Los archivos no envían: <b>sent</b>.', send: 'Va el participio: <b>sent</b>.' }, frase: 'The files sent today are urgent.', porque: '= <b>which were sent</b>.' },
    { id: 'r3', punto: 'relativas', tipo: 'ordenar', es: 'Quien quiera irse temprano tiene que avisarle al gerente.', ok: ['Anyone wishing to leave early must tell the manager.'], frase: 'Anyone wishing to leave early must tell the manager.', porque: '= <b>who wishes</b>.' },
    { id: 'r4', punto: 'relativas', tipo: 'elegir', es: 'Los productos vendidos online tienen garantía.', q: '', ops: ['Products sold online have a guarantee.', 'Products selling online have a guarantee.', 'Products sell online have a guarantee.'], ok: ['Products sold online have a guarantee.'], frase: 'Products sold online have a guarantee.', porque: 'Pasivo: <b>sold</b>.' },
    { id: 'r5', punto: 'relativas', tipo: 'escribir', es: 'La chica que está hablando por teléfono es mi hermana.', q: 'The girl ___ on the phone is my sister.', ok: ['talking', 'speaking'], errs: { talk: 'Va -ing: <b>talking</b>.', talked: 'Sentido activo: <b>talking</b>.' }, frase: 'The girl talking on the phone is my sister.', porque: '= <b>who is talking</b>.' },
    { id: 'r6', punto: 'relativas', tipo: 'elegir', es: '¿Qué se saca en «the man sitting there»?', q: '', ops: ['who y el verbo be', 'solo the', 'el verbo principal'], ok: ['who y el verbo be'], frase: 'the man sitting there', porque: '= <b>the man who is sitting there</b>.' },

    { id: 's1', punto: 'sujeto', tipo: 'elegir', es: 'Volviendo a casa a pie, me empapé. ¿Cuál está bien?', q: '', ops: ['Walking home, I got soaked.', 'Walking home, the rain started.', 'Walking home, it was raining.'], ok: ['Walking home, I got soaked.'], frase: 'Walking home, I got soaked.', porque: 'Mismo sujeto en las dos partes.' },
    { id: 's2', punto: 'sujeto', tipo: 'escribir', es: 'Como no sabía qué hacer, pedí ayuda.', q: 'Not ___ what to do, I asked for help.', ok: ['knowing'], errs: { know: 'Va -ing: <b>knowing</b>.', knew: 'Va -ing: <b>knowing</b>.' }, frase: 'Not knowing what to do, I asked for help.', porque: '<b>Not</b> + -ing.' },
    { id: 's3', punto: 'sujeto', tipo: 'ordenar', es: 'Después de salir del trabajo, fui al gimnasio.', ok: ['After leaving work, I went to the gym.'], frase: 'After leaving work, I went to the gym.', porque: '<b>After</b> + -ing.' },
    { id: 's4', punto: 'sujeto', tipo: 'elegir', es: 'Como no sabía la respuesta, me quedé callado.', q: '___ the answer, I kept quiet.', ops: ['Not knowing', 'Don’t knowing', 'Knowing not'], ok: ['Not knowing'], frase: 'Not knowing the answer, I kept quiet.', porque: '<b>Not knowing</b>.' },
    { id: 's5', punto: 'sujeto', tipo: 'escribir', es: 'Antes de salir, apagá la luz.', q: 'Before ___, turn off the light.', ok: ['leaving', 'going out'], errs: { leave: 'Después de <b>before</b>, -ing.', to: 'Va -ing: <b>leaving</b>.' }, frase: 'Before leaving, turn off the light.', porque: '<b>Before</b> + -ing.' },
    { id: 's6', punto: 'sujeto', tipo: 'elegir', es: '¿Por qué está mal «Walking home, the rain started»?', q: '', ops: ['Porque la lluvia no caminaba.', 'Porque falta una coma.', 'Porque va en pasado.'], ok: ['Porque la lluvia no caminaba.'], frase: 'Walking home, I got soaked.', porque: 'El sujeto tiene que ser el mismo.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá qué hiciste después de terminar algo, con «having».', modelo: 'Having finished my work, I went for a walk in the park.', trad: 'Después de terminar el trabajo, salí a caminar por el parque.', mirar: ['Having + participio, coma y la acción principal.'] },
    { id: 'w2', es: 'Describí un objeto con una forma pasiva al principio.', modelo: 'Made in Tucumán, this table is solid wood.', trad: 'Hecha en Tucumán, esta mesa es de madera maciza.', mirar: ['Participio al principio.'] },
    { id: 'w3', es: 'Contá algo que hiciste porque no sabías otra cosa.', modelo: 'Not knowing the way, I asked a police officer.', trad: 'Como no sabía el camino, le pregunté a un policía.', mirar: ['Not + -ing.'] },
  ],
  pron: `a:a about:abáut abroad:abród after:áfter again:aguén ago:agóu all:ol announced:anáunst answer:ánser any:éni anyone:éniuan app:ap are:ar asked:askt be:bi before:bifór being:bíin book:buk bridge:brich built:bilt by:bái cat:cat causing:kóosin
chaos:kéios city:síti closed:clóusd comment:kóment completely:komplíitli correctly:koréktli cost:cost couldn't:kúdent cracks:kraks crossing:krósin damage:dámich dinner:díner do:du door:dor drivers:dráivers each:ich early:érli easy:íisi
engineers:enchiníers english:ínglish feeling:fíilin fell:fel files:fáils film:film finished:fínisht flights:fláits flooding:fládin follow:fólou for:for found:fáund girl:guérl got:got guarantee:garantíi gym:dyim had:jad hand:jand have:jav
having:jáving he:ji heavy:jévi help:jelp her:jer hit:jit home:jóum i:ái in:in inside:insáid inspected:inspéktid is:is it:it kept:kept knowing:nóuin languages:lánguichis late:léit leave:líiv leaving:líiving left:left light:láit lived:livd
long:long made:méid making:méiking man:man manager:mánayer many:méni mayor:méier me:mi miss:mis monday:mándei money:máni morning:mórning mug:mag must:mast my:mái new:niu next:nekst night:náit not:not off:of officer:ófiser old:óuld
on:on online:onláin opening:óupenin over:óuver park:park people:píipol phone:fóun police:polís products:pródakts quiet:kuáiet rain:réin rained:réind received:risíivd refused:rifiúsd reply:ripláy report:ripórt risks:risks river:ríver
safe:séif said:sed save:séiv saw:so seeing:síin seen:síin sent:sent serious:síirias she:shi should:shud simple:símpol sister:síster sitting:sítin snoring:snórin soaked:sóukt sold:sóuld solid:sólid speaks:spíiks stayed:stéid still:stil
storm:storm streets:striits surprised:serpráisd table:téibol take:téik talking:tókin taxi:táksi tell:tel the:de their:der there:der this:dis three:zri tired:táierd to:tu today:tudéi took:tuk train:tréin tucumán:tucumán turn:tern unique:iuníik
urgent:érchent use:iús used:iusd walk:uók walked:uókt walking:uóking wanting:uóntin was:uós wasn't:uósent way:uéi we:ui week:uíik well:uél went:uént what:uát when:uén wishing:uíshin wood:uud work:uérk worse:uérs would:uud written:ríten
wrote:róut`,
};
