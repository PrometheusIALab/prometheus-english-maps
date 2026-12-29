// Clase «voz pasiva». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B1-12 (oskarko, CC BY 4.0).
export default {
  id: 'B1-12',
  titulo: 'Voz pasiva: is made, was built', corto: 'voz pasiva',
  bajada: 'Vas a poder contar qué se hace o qué se hizo cuando no importa quién.',
  centro: { en: 'Mate is drunk all over Argentina. This house was built in 1950.', es: 'El mate se toma en toda la Argentina. Esta casa se construyó en 1950.', texto: 'La <b>voz pasiva</b> pone adelante lo que <b>recibe la acción</b>. Se arma con <b>be</b> y el <b>participio</b>. Muchas veces es nuestro «se hace», «se construyó».' },
  ramas: [
    {
      punto: 'que', titulo: '¿Qué es?', resumen: 'The wall is painted',
      texto: ['En la activa, el sujeto <b>hace</b> la acción: <b>Leo paints the wall.</b> En la pasiva, el sujeto <b>la recibe</b>: <b>The wall is painted.</b>', 'Se usa cuando importa más la acción o la cosa que quién la hizo, o cuando no se sabe quién fue.'],
      frases: [['Leo paints the wall.', 'Leo pinta la pared.'], ['The wall is painted every year.', 'La pared se pinta todos los años.'], ['My bike was stolen.', 'Me robaron la bici.']],
      error: ['The wall paints every year.', 'The wall is painted every year.'],
      guiada: { es: 'Me robaron el celular (no sé quién).', q: 'My phone ___.', frase: 'My phone was stolen.', ok: 'was stolen', ops: { stole: 'El celular no robó nada: lo robaron. Pasiva: <b>was stolen</b>.', 'was stolen': 'Pasiva en pasado: <b>was stolen</b>.', 'was stealing': 'Eso diría que el celular estaba robando.' } },
    },
    {
      punto: 'forma', titulo: 'Be y participio', resumen: 'is / was + participio',
      texto: ['La pasiva se arma con <b>be</b> en el tiempo que corresponda y el <b>participio</b>: presente <b>am, is, are</b>; pasado <b>was, were</b>.', 'El participio es la tercera forma: <b>make, made, made</b>; <b>write, wrote, written</b>. <b>Was wrote</b> está mal.'],
      frases: [['Football is played everywhere.', 'El fútbol se juega en todos lados.'], ['This song was written in 1975.', 'Esta canción se escribió en 1975.'], ['The windows were cleaned yesterday.', 'Las ventanas se limpiaron ayer.']],
      error: ['Don Quixote was wrote by Cervantes.', 'Don Quixote was written by Cervantes.'],
      guiada: { es: 'Esta canción se escribió en 1975.', q: 'This song was ___ in 1975.', frase: 'This song was written in 1975.', ok: 'written', ops: { wrote: '<b>Wrote</b> es pasado. Va el participio: <b>written</b>.', written: 'Participio de <b>write</b>.', write: 'Después de <b>was</b>, el participio.' } },
    },
    {
      punto: 'presente', titulo: 'En presente', resumen: 'English is spoken here',
      texto: ['En presente va <b>is</b> o <b>are</b> y el participio: <b>English is spoken here.</b> <b>These phones are made in China.</b>', 'Es muy común en carteles y explicaciones: «se habla inglés», «se fabrican en China».'],
      frases: [['English is spoken here.', 'Acá se habla inglés.'], ['These phones are made in China.', 'Estos celulares se fabrican en China.'], ['Mate is drunk all over Argentina.', 'El mate se toma en toda la Argentina.']],
      error: ['Spanish speaks in Mexico.', 'Spanish is spoken in Mexico.'],
      guiada: { es: 'Estos zapatos se hacen en Italia.', q: 'These shoes ___ in Italy.', frase: 'These shoes are made in Italy.', ok: 'are made', ops: { 'is made': '<b>These shoes</b> es plural: <b>are</b>.', 'are made': 'Plural y participio: <b>are made</b>.', make: 'Los zapatos no hacen nada: pasiva, <b>are made</b>.' } },
    },
    {
      punto: 'pasado', titulo: 'En pasado', resumen: 'The bridge was built',
      texto: ['En pasado va <b>was</b> o <b>were</b> y el participio: <b>The bridge was built in 1890.</b> <b>The thieves were caught yesterday.</b>', 'Se usa mucho en noticias y en historia: quién inventó algo, cuándo se construyó.'],
      frases: [['The bridge was built in 1890.', 'El puente se construyó en 1890.'], ['The thieves were caught yesterday.', 'Ayer detuvieron a los ladrones.'], ['The match was cancelled because of the rain.', 'El partido se suspendió por la lluvia.']],
      error: ['The bridge built in 1890.', 'The bridge was built in 1890.'],
      guiada: { es: 'Ayer detuvieron a los ladrones.', q: 'The thieves ___ yesterday.', frase: 'The thieves were caught yesterday.', ok: 'were caught', ops: { 'was caught': '<b>The thieves</b> es plural: <b>were</b>.', 'were caught': 'Plural y participio de <b>catch</b>.', 'were catched': '<b>Catch</b> es irregular: <b>caught</b>.' } },
    },
    {
      punto: 'by', titulo: 'By: quién lo hizo', resumen: 'painted by Picasso',
      texto: ['Si importa <b>quién</b> hizo la acción, se agrega con <b>by</b>: <b>Guernica was painted by Picasso.</b>', 'Si no aporta nada, se deja afuera: no se dice <b>by someone</b> ni <b>by people</b>.'],
      frases: [['Guernica was painted by Picasso.', 'El Guernica lo pintó Picasso.'], ['Hamlet was written by Shakespeare.', 'Hamlet lo escribió Shakespeare.'], ['Spanish is spoken in many countries.', 'El español se habla en muchos países.']],
      error: ['My car was stolen by someone.', 'My car was stolen.'],
      guiada: { es: 'La radio la inventó Marconi.', q: 'The radio was invented ___ Marconi.', frase: 'The radio was invented by Marconi.', ok: 'by', ops: { from: 'Para decir quién lo hizo: <b>by</b>.', by: '<b>By</b>: quién lo hizo.', for: '<b>For</b> es «para».' } },
    },
    {
      punto: 'negpreg', titulo: 'Negar y preguntar', resumen: 'isn’t made, Were you invited?',
      texto: ['Para negar se pone <b>not</b> después de <b>be</b>: <b>It isn’t made here.</b> <b>They weren’t invited.</b>', 'Para preguntar se adelanta <b>be</b>: <b>Is it made here?</b> <b>Were you invited?</b> Sin <b>do</b>, <b>does</b> ni <b>did</b>.'],
      frases: [['It isn’t made here.', 'No se fabrica acá.'], ['They weren’t invited.', 'No los invitaron.'], ['Were you invited to the wedding?', '¿Te invitaron al casamiento?']],
      error: ['Did you invited to the party?', 'Were you invited to the party?'],
      guiada: { es: '¿Dónde se fabrica este auto?', q: 'Where ___ this car made?', frase: 'Where is this car made?', ok: 'is', ops: { does: 'En la pasiva se pregunta con <b>be</b>: <b>is</b>.', is: '<b>Is</b> y el participio.', are: '<b>This car</b> es singular: <b>is</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Visita guiada', texto: 'Una guía recorre el centro histórico de Tucumán con un grupo de turistas.',
    lineas: [
      ['Guía', 'This is the house where the Declaration of Independence was signed in 1816.', 'Esta es la casa donde se firmó la Declaración de la Independencia en 1816.', 'pasado'],
      ['Turista', 'Who was it signed by?', '¿Quién la firmó?', 'negpreg'],
      ['Guía', 'It was signed by representatives of the provinces.', 'La firmaron representantes de las provincias.', 'by'],
      ['Turista', 'Amazing! Is the house still used today?', '¡Increíble! ¿La casa se sigue usando hoy?', 'que'],
      ['Guía', 'It’s a museum now. It’s visited by thousands of people every year.', 'Ahora es un museo. La visitan miles de personas por año.', 'presente'],
      ['Guía', 'Photos are allowed, but food isn’t allowed inside.', 'Se pueden sacar fotos, pero adentro no se permite comida.', 'forma'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'q1', punto: 'que', tipo: 'elegir', es: 'Me robaron la bici.', q: '', ops: ['My bike was stolen.', 'My bike stole.', 'My bike was stealing.'], ok: ['My bike was stolen.'], frase: 'My bike was stolen.', porque: 'La bici recibe la acción: pasiva.' },
    { id: 'q2', punto: 'que', tipo: 'escribir', es: 'La pared se pinta todos los años.', q: 'The wall is ___ every year.', ok: ['painted'], errs: { paint: 'Después de <b>is</b>, el participio.', painting: 'Eso diría que la pared está pintando.' }, frase: 'The wall is painted every year.', porque: '<b>Is painted</b>.' },
    { id: 'q3', punto: 'que', tipo: 'ordenar', es: 'Leo pinta la pared.', ok: ['Leo paints the wall.'], frase: 'Leo paints the wall.', porque: 'Activa: Leo hace la acción.' },
    { id: 'q4', punto: 'que', tipo: 'elegir', es: '¿Cuándo conviene la pasiva?', q: '', ops: ['Cuando importa la acción y no quién la hizo.', 'Cuando querés dar una orden.', 'Siempre que hay un verbo.'], ok: ['Cuando importa la acción y no quién la hizo.'], frase: 'My bike was stolen.', porque: 'O cuando no se sabe quién fue.' },
    { id: 'q5', punto: 'que', tipo: 'escribir', es: 'Me robaron el celular.', q: 'My phone was ___.', ok: ['stolen'], errs: { stole: '<b>Stole</b> es pasado. Va el participio: <b>stolen</b>.', stealed: '<b>Steal</b> es irregular: <b>stolen</b>.' }, frase: 'My phone was stolen.', porque: '<b>Steal, stole, stolen</b>.' },
    { id: 'q6', punto: 'que', tipo: 'elegir', es: '¿Cuál está en voz pasiva?', q: '', ops: ['The cake was made by my mum.', 'My mum made the cake.', 'My mum is making a cake.'], ok: ['The cake was made by my mum.'], frase: 'The cake was made by my mum.', porque: '<b>Was made</b>: be y participio.' },

    { id: 'f1', punto: 'forma', tipo: 'elegir', es: 'Esta canción se escribió en 1975.', q: 'This song was ___ in 1975.', ops: ['written', 'wrote', 'write'], ok: ['written'], frase: 'This song was written in 1975.', porque: 'Participio de <b>write</b>.' },
    { id: 'f2', punto: 'forma', tipo: 'escribir', es: 'El fútbol se juega en todos lados.', q: 'Football is ___ everywhere.', ok: ['played'], errs: { play: 'Después de <b>is</b>, el participio.', playing: 'Va el participio: <b>played</b>.' }, frase: 'Football is played everywhere.', porque: '<b>Is played</b>.' },
    { id: 'f3', punto: 'forma', tipo: 'ordenar', es: 'Las ventanas se limpiaron ayer.', ok: ['The windows were cleaned yesterday.'], frase: 'The windows were cleaned yesterday.', porque: '<b>Were cleaned</b>.' },
    { id: 'f4', punto: 'forma', tipo: 'elegir', es: 'El Quijote lo escribió Cervantes.', q: '', ops: ['Don Quixote was written by Cervantes.', 'Don Quixote was wrote by Cervantes.', 'Don Quixote wrote by Cervantes.'], ok: ['Don Quixote was written by Cervantes.'], frase: 'Don Quixote was written by Cervantes.', porque: '<b>Was</b> y el participio <b>written</b>.' },
    { id: 'f5', punto: 'forma', tipo: 'escribir', es: 'La reunión se hizo en la oficina.', q: 'The meeting was ___ in the office.', ok: ['held'], errs: { hold: 'Va el participio: <b>held</b>.', holded: '<b>Hold</b> es irregular: <b>held</b>.', made: 'Una reunión «se hace» con <b>hold</b>: <b>was held</b>.', done: 'Una reunión «se hace» con <b>hold</b>: <b>was held</b>.' }, frase: 'The meeting was held in the office.', porque: '<b>Hold, held, held</b>: celebrar una reunión.' },
    { id: 'f6', punto: 'forma', tipo: 'elegir', es: '¿Con qué se arma la voz pasiva?', q: '', ops: ['be y el participio', 'have y el participio', 'do y el verbo'], ok: ['be y el participio'], frase: 'was built', porque: '<b>Be</b> y participio.' },

    { id: 'p1', punto: 'presente', tipo: 'elegir', es: 'Acá se habla inglés.', q: '', ops: ['English is spoken here.', 'English speaks here.', 'English is speaking here.'], ok: ['English is spoken here.'], frase: 'English is spoken here.', porque: '<b>Is spoken</b>.' },
    { id: 'p2', punto: 'presente', tipo: 'escribir', es: 'Estos zapatos se hacen en Italia.', q: 'These shoes ___ made in Italy.', ok: ['are'], errs: { is: '<b>These shoes</b> es plural: <b>are</b>.', were: 'Es presente: <b>are</b>.' }, frase: 'These shoes are made in Italy.', porque: 'Plural: <b>are made</b>.' },
    { id: 'p3', punto: 'presente', tipo: 'ordenar', es: 'Estos celulares se fabrican en China.', ok: ['These phones are made in China.'], frase: 'These phones are made in China.', porque: '<b>Are made</b>.' },
    { id: 'p4', punto: 'presente', tipo: 'escribir', es: 'En México se habla español.', q: 'Spanish is ___ in Mexico.', ok: ['spoken'], errs: { speak: 'Va el participio: <b>spoken</b>.', spoke: '<b>Spoke</b> es pasado: <b>spoken</b>.' }, frase: 'Spanish is spoken in Mexico.', porque: '<b>Speak, spoke, spoken</b>.' },
    { id: 'p5', punto: 'presente', tipo: 'elegir', es: 'El mate se toma en toda la Argentina.', q: 'Mate ___ all over Argentina.', ops: ['is drunk', 'drinks', 'is drink'], ok: ['is drunk'], frase: 'Mate is drunk all over Argentina.', porque: '<b>Drink, drank, drunk</b>.' },
    { id: 'p6', punto: 'presente', tipo: 'escribir', es: 'Las cartas se mandan todos los lunes.', q: 'The letters are ___ every Monday.', ok: ['sent'], errs: { send: 'Va el participio: <b>sent</b>.', sended: '<b>Send</b> es irregular: <b>sent</b>.' }, frase: 'The letters are sent every Monday.', porque: '<b>Are sent</b>.' },

    { id: 'a1', punto: 'pasado', tipo: 'elegir', es: 'El puente se construyó en 1890.', q: 'The bridge ___ in 1890.', ops: ['was built', 'built', 'was build'], ok: ['was built'], frase: 'The bridge was built in 1890.', porque: '<b>Was</b> y el participio <b>built</b>.' },
    { id: 'a2', punto: 'pasado', tipo: 'escribir', es: 'Ayer detuvieron a los ladrones.', q: 'The thieves were ___ yesterday.', ok: ['caught', 'arrested'], errs: { catched: '<b>Catch</b> es irregular: <b>caught</b>.', catch: 'Va el participio: <b>caught</b>.' }, frase: 'The thieves were caught yesterday.', porque: '<b>Were caught</b>.' },
    { id: 'a3', punto: 'pasado', tipo: 'ordenar', es: 'El partido se suspendió por la lluvia.', ok: ['The match was cancelled because of the rain.'], frase: 'The match was cancelled because of the rain.', porque: '<b>Was cancelled</b>.' },
    { id: 'a4', punto: 'pasado', tipo: 'escribir', es: 'Los invitaron a la fiesta.', q: 'They ___ invited to the party.', ok: ['were'], errs: { was: 'Con <b>they</b> va <b>were</b>.', did: 'En la pasiva va <b>be</b>: <b>were</b>.' }, frase: 'They were invited to the party.', porque: '<b>Were invited</b>.' },
    { id: 'a5', punto: 'pasado', tipo: 'elegir', es: 'La casa se vendió el año pasado.', q: '', ops: ['The house was sold last year.', 'The house sold by last year.', 'The house was sell last year.'], ok: ['The house was sold last year.'], frase: 'The house was sold last year.', porque: '<b>Sell, sold, sold</b>.' },
    { id: 'a6', punto: 'pasado', tipo: 'escribir', es: 'El vuelo se canceló.', q: 'The flight was ___.', ok: ['cancelled', 'canceled'], errs: { cancel: 'Va el participio.' }, frase: 'The flight was cancelled.', porque: '<b>Cancelled</b> (en Estados Unidos, <b>canceled</b>).' },

    { id: 'b1', punto: 'by', tipo: 'elegir', es: 'El Guernica lo pintó Picasso.', q: 'Guernica was painted ___ Picasso.', ops: ['by', 'from', 'of'], ok: ['by'], frase: 'Guernica was painted by Picasso.', porque: '<b>By</b>: quién lo hizo.' },
    { id: 'b2', punto: 'by', tipo: 'escribir', es: 'La radio la inventó Marconi.', q: 'The radio was invented ___ Marconi.', ok: ['by'], errs: { from: 'Para decir quién lo hizo: <b>by</b>.', for: '<b>For</b> es «para».' }, frase: 'The radio was invented by Marconi.', porque: '<b>By</b>.' },
    { id: 'b3', punto: 'by', tipo: 'ordenar', es: 'Hamlet lo escribió Shakespeare.', ok: ['Hamlet was written by Shakespeare.'], frase: 'Hamlet was written by Shakespeare.', porque: '<b>Written by</b>.' },
    { id: 'b4', punto: 'by', tipo: 'elegir', es: 'Me robaron el auto. ¿Cuál suena natural?', q: '', ops: ['My car was stolen.', 'My car was stolen by someone.', 'My car was stolen by people.'], ok: ['My car was stolen.'], frase: 'My car was stolen.', porque: '<b>By someone</b> no aporta nada.' },
    { id: 'b5', punto: 'by', tipo: 'escribir', es: 'La torta la hizo mi mamá.', q: 'The cake was made by my ___.', ok: ['mum', 'mom', 'mother'], errs: { mummy: 'Se entiende, pero suena infantil: <b>mum</b>.' }, frase: 'The cake was made by my mum.', porque: '<b>By</b> y quién lo hizo.' },
    { id: 'b6', punto: 'by', tipo: 'elegir', es: '¿Cuándo se agrega «by»?', q: '', ops: ['Cuando importa quién lo hizo.', 'Siempre.', 'Nunca.'], ok: ['Cuando importa quién lo hizo.'], frase: 'painted by Picasso', porque: 'Si no aporta, se deja afuera.' },

    { id: 'n1', punto: 'negpreg', tipo: 'elegir', es: 'No se fabrica acá.', q: 'It ___ made here.', ops: ['isn’t', 'doesn’t', 'don’t'], ok: ['isn’t'], frase: 'It isn’t made here.', porque: 'Se niega con <b>be</b>.' },
    { id: 'n2', punto: 'negpreg', tipo: 'escribir', es: 'No los invitaron.', q: 'They ___ invited.', ok: ['weren’t', 'were not'], errs: { 'didn’t': 'En la pasiva se niega con <b>be</b>: <b>weren’t</b>.', 'wasn’t': 'Con <b>they</b> va <b>weren’t</b>.' }, frase: 'They weren’t invited.', porque: '<b>Weren’t invited</b>.' },
    { id: 'n3', punto: 'negpreg', tipo: 'ordenar', es: '¿Te invitaron al casamiento?', ok: ['Were you invited to the wedding?'], frase: 'Were you invited to the wedding?', porque: '<b>Were you invited</b>.' },
    { id: 'n4', punto: 'negpreg', tipo: 'escribir', es: '¿Dónde se fabrica este auto?', q: 'Where ___ this car made?', ok: ['is'], errs: { does: 'En la pasiva se pregunta con <b>be</b>.', are: '<b>This car</b> es singular.' }, frase: 'Where is this car made?', porque: '<b>Where is…made</b>.' },
    { id: 'n5', punto: 'negpreg', tipo: 'elegir', es: '¿Te invitaron a la fiesta?', q: '', ops: ['Were you invited to the party?', 'Did you invited to the party?', 'Did you be invited to the party?'], ok: ['Were you invited to the party?'], frase: 'Were you invited to the party?', porque: 'Sin <b>did</b>: <b>Were you invited?</b>' },
    { id: 'n6', punto: 'negpreg', tipo: 'escribir', es: '¿Cuándo se construyó esta iglesia?', q: 'When ___ this church built?', ok: ['was'], errs: { did: 'En la pasiva se pregunta con <b>be</b>: <b>was</b>.', were: '<b>This church</b> es singular: <b>was</b>.' }, frase: 'When was this church built?', porque: '<b>When was…built</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá algo que se hace o se habla en tu ciudad.', modelo: 'In Tucumán, empanadas are eaten at every party.', trad: 'En Tucumán, en toda fiesta se comen empanadas.', mirar: ['Is o are y el participio.'] },
    { id: 'w2', es: 'Contá cuándo se construyó un lugar que conocés.', modelo: 'My school was built in 1960.', trad: 'Mi escuela se construyó en 1960.', mirar: ['Was y el participio.'] },
    { id: 'w3', es: 'Contá quién hizo algo famoso, con by.', modelo: 'Martín Fierro was written by José Hernández.', trad: 'El Martín Fierro lo escribió José Hernández.', mirar: ['By para quién lo hizo.'] },
  ],
  pron: `a:a all:ol allowed:aláud amazing:améisin are:ar argentina:aryentína at:at because:bicós bike:báik bridge:brich built:bilt but:bat by:bái cake:kéik cancelled:kánseld car:car caught:cot cervantes:serbántes china:cháina church:cherch
cleaned:clíind countries:kántris declaration:deklaréishon don:don drunk:drank eaten:íiten empanadas:empanádas english:ínglish every:évri everywhere:évriuer fierro:fiérro flight:fláit food:fud football:fútbol guernica:guérnika hamlet:jámlet
held:jeld here:jíer hernández:ernándes house:jáus in:in independence:indipéndens inside:insáid invented:invéntid invited:inváitid is:is isn't:íssent it:it it's:its italy:ítali josé:josé last:last leo:líou letters:léters made:méid many:méni
marconi:marcóni martín:martín match:mach mate:máte meeting:míiting mexico:méksiko monday:mándei mum:mam museum:miusíum my:mái now:náu of:ov office:ófis over:óuver painted:péintid paints:péints party:párti people:píipol phone:fóun phones:fóuns
photos:fóutous picasso:pikásou played:pléid provinces:próvinsis quixote:kijóte radio:réidiou rain:réin representatives:reprisénteitivs school:skul sent:sent shakespeare:shéikspir shoes:shus signed:sáind sold:sóuld song:song spanish:spánish
spoken:spóuken still:stil stolen:stóulen the:de these:díis they:déi thieves:zíivs this:dis thousands:záusands to:tu today:tudéi tucumán:tucumán used:iusd visited:vísitid wall:uól was:uós wedding:uéding were:uér weren't:uérent when:uén
where:uér who:ju windows:uíndous written:ríten year:íer yesterday:iésterdei you:iu`,
};
