// Clase «pronombres objeto y posesivos». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A2-13 (oskarko, CC BY 4.0).
export default {
  id: 'A2-13',
  titulo: 'Me, him, mine, yours', corto: 'pronombres',
  bajada: 'Vas a poder decir a quién le pasa algo y de quién es algo sin repetir nombres.',
  centro: { en: 'This bag isn’t mine. Is it yours? Give it to him.', es: 'Esta bolsa no es mía. ¿Es tuya? Dásela a él.', texto: '<b>Me, him, us…</b> reciben la acción. <b>Mine, yours…</b> dicen de quién es algo y van solos, sin un sustantivo detrás.' },
  ramas: [
    {
      punto: 'objeto', titulo: 'Me, him, them', resumen: 'Help me!',
      texto: ['Cuando la persona <b>recibe</b> la acción, no va <b>I</b> o <b>he</b> sino su forma de objeto: <b>Help me!</b> <b>Call him.</b>', '<b>You</b> e <b>it</b> no cambian. <b>Her</b> es «a ella» y también «su» de ella.'],
      cabezas: ['Sujeto', 'Objeto', 'Español'],
      tabla: [['I', 'me', 'me, a mí'], ['he', 'him', 'lo, le, a él'], ['she', 'her', 'la, le, a ella'], ['we', 'us', 'nos'], ['they', 'them', 'los, les']],
      frases: [['Can you help me?', '¿Me podés ayudar?'], ['I know her. She’s my neighbour.', 'La conozco. Es mi vecina.'], ['We love them.', 'Los queremos.']],
      error: ['She loves he.', 'She loves him.'],
      guiada: { es: 'Llamalo a él.', q: 'Call ___.', frase: 'Call him.', ok: 'him', ops: { he: '<b>He</b> es sujeto. Si recibe la acción, <b>him</b>.', him: 'Recibe la llamada: <b>him</b>.', his: '<b>His</b> es «su», de él.' } },
    },
    {
      punto: 'donde', titulo: '¿Dónde van?', resumen: 'I like it. With me.',
      texto: ['En español el pronombre va antes del verbo: «lo quiero». En inglés va <b>después</b>: <b>I want it</b>.', 'También después de <b>with</b>, <b>for</b>, <b>to</b>, <b>about</b>: <b>Come with me</b>. <b>This is for you</b>. Y no te olvides el <b>it</b>: «me gusta» es <b>I like it</b>.'],
      frases: [['I like it.', 'Me gusta.'], ['Come with me.', 'Vení conmigo.'], ['This present is for you.', 'Este regalo es para vos.']],
      error: ['I it want.', 'I want it.'],
      guiada: { es: '¿Querés venir con nosotros?', q: 'Do you want to come with ___?', frase: 'Do you want to come with us?', ok: 'us', ops: { we: 'Después de <b>with</b> va la forma de objeto: <b>us</b>.', us: '<b>With us</b>: con nosotros.', our: '<b>Our</b> es «nuestro» y necesita un sustantivo.' } },
    },
    {
      punto: 'mine', titulo: 'Mine, yours', resumen: 'It’s mine',
      texto: ['Para decir «el mío», «el tuyo», va <b>mine</b>, <b>yours</b>, <b>his</b>, <b>hers</b>, <b>ours</b>, <b>theirs</b>.', 'Van solos y sin <b>the</b>: <b>This is mine</b>. Nunca llevan apóstrofo: <b>yours</b>, no <b>your’s</b>.'],
      cabezas: ['Su', 'El suyo', 'Español'],
      tabla: [['my', 'mine', 'mío'], ['your', 'yours', 'tuyo'], ['his', 'his', 'de él'], ['her', 'hers', 'de ella'], ['our', 'ours', 'nuestro'], ['their', 'theirs', 'de ellos']],
      frases: [['This phone is mine.', 'Este celular es mío.'], ['Is this pen yours?', '¿Esta lapicera es tuya?'], ['That car isn’t ours. It’s theirs.', 'Ese auto no es nuestro. Es de ellos.']],
      error: ['This is the mine.', 'This is mine.'],
      guiada: { es: 'Esa bolsa es de ella.', q: 'That bag is ___.', frase: 'That bag is hers.', ok: 'hers', ops: { her: '<b>Her</b> necesita un sustantivo detrás: <b>her bag</b>. Solo, <b>hers</b>.', hers: 'Solo, sin sustantivo: <b>hers</b>.', 'her’s': 'Los posesivos no llevan apóstrofo: <b>hers</b>.' } },
    },
    {
      punto: 'mymine', titulo: '¿My o mine?', resumen: 'my bike, mine',
      texto: ['<b>My</b>, <b>your</b>, <b>her</b>… van con un sustantivo: <b>It’s my bike</b>.', '<b>Mine</b>, <b>yours</b>, <b>hers</b>… van solos, y reemplazan al sustantivo: <b>The bike is mine</b>.'],
      frases: [['It’s my bike.', 'Es mi bici.'], ['The bike is mine.', 'La bici es mía.'], ['Your room is big, but mine is small.', 'Tu cuarto es grande, pero el mío es chico.']],
      error: ['It’s mine bike.', 'It’s my bike.'],
      guiada: { es: 'Mi café está frío. ¿Y el tuyo?', q: 'My coffee is cold. What about ___?', frase: 'My coffee is cold. What about yours?', ok: 'yours', ops: { your: '<b>Your</b> necesita un sustantivo: <b>your coffee</b>. Solo, <b>yours</b>.', yours: 'Reemplaza a <b>your coffee</b>: <b>yours</b>.', you: '<b>You</b> es «vos». «El tuyo» es <b>yours</b>.' } },
    },
    {
      punto: 'whose', titulo: 'Whose…?', resumen: 'Whose is this?',
      texto: ['Para preguntar de quién es algo: <b>Whose is this?</b> o <b>Whose bag is this?</b>', 'Se contesta con un posesivo, <b>It’s mine</b>, o con el nombre y <b>’s</b>: <b>It’s Tom’s</b>. <b>Whose</b> suena igual que <b>who’s</b> (who is), pero no es lo mismo.'],
      frases: [['Whose is this?', '¿De quién es esto?'], ['Whose keys are these? They’re mine.', '¿De quién son estas llaves? Son mías.'], ['Whose bag is it? It’s Tom’s.', '¿De quién es la bolsa? Es de Tom.']],
      error: ['Who is this bag?', 'Whose bag is this?'],
      guiada: { es: '¿De quién es este libro?', q: '___ book is this?', frase: 'Whose book is this?', ok: 'Whose', ops: { 'Who’s': '<b>Who’s</b> es «quién es». «De quién» es <b>Whose</b>.', Whose: '<b>Whose</b> pregunta de quién es.', Who: '<b>Who</b> es «quién». «De quién» es <b>Whose</b>.' } },
    },
    {
      punto: 'suyo', titulo: 'Su, suyo', resumen: 'his, hers, theirs',
      texto: ['En español «su» y «suyo» sirven para él, ella, ellos y usted. En inglés hay que elegir: <b>his</b> (de él), <b>hers</b> (de ella), <b>theirs</b> (de ellos).', 'Se elige por el dueño, no por la cosa: el auto de Ana es <b>her car</b>, aunque el auto no sea femenino.'],
      frases: [['Ana loves her car.', 'Ana quiere a su auto.'], ['Leo and his sister.', 'Leo y su hermana.'], ['The dog is theirs.', 'El perro es de ellos.']],
      error: ['Ana and his brother.', 'Ana and her brother.'],
      guiada: { es: 'Esa casa es de ellos.', q: 'That house is ___.', frase: 'That house is theirs.', ok: 'theirs', ops: { his: '<b>His</b> es de él. De ellos, <b>theirs</b>.', theirs: 'Los dueños son ellos: <b>theirs</b>.', their: '<b>Their</b> necesita un sustantivo: <b>their house</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Cosas olvidadas', texto: 'Después de una reunión en la oficina, Vero y Nico juntan lo que quedó sobre la mesa.',
    lineas: [
      ['Vero', 'Whose phone is this?', '¿De quién es este celular?', 'whose'],
      ['Nico', 'It isn’t mine. Mine is in my bag.', 'No es mío. El mío está en mi bolsa.', 'mymine'],
      ['Vero', 'I think it’s Ana’s. Can you give it to her?', 'Creo que es de Ana. ¿Se lo podés dar?', 'objeto'],
      ['Nico', 'Sure. And these keys? Are they yours?', 'Claro. ¿Y estas llaves? ¿Son tuyas?', 'mine'],
      ['Vero', 'No, they’re Leo’s. They’re his.', 'No, son de Leo. Son de él.', 'suyo'],
      ['Nico', 'OK, I’ll take them to him. Come with me!', 'Bueno, se las llevo. ¡Vení conmigo!', 'donde'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'o1', punto: 'objeto', tipo: 'elegir', es: '¿Me podés ayudar?', q: 'Can you help ___?', ops: ['me', 'I', 'my'], ok: ['me'], frase: 'Can you help me?', porque: 'Recibe la ayuda: <b>me</b>.' },
    { id: 'o2', punto: 'objeto', tipo: 'escribir', es: 'La conozco a ella.', q: 'I know ___.', ok: ['her'], errs: { she: '<b>She</b> es sujeto. Si recibe la acción, <b>her</b>.', hers: '<b>Hers</b> es «la de ella».' }, frase: 'I know her.', porque: 'Objeto de <b>she</b>: <b>her</b>.' },
    { id: 'o3', punto: 'objeto', tipo: 'ordenar', es: 'Los queremos.', ok: ['We love them.'], frase: 'We love them.', porque: 'Objeto de <b>they</b>: <b>them</b>.' },
    { id: 'o4', punto: 'objeto', tipo: 'elegir', es: 'Ella lo quiere a él.', q: '', ops: ['She loves him.', 'She loves he.', 'She loves his.'], ok: ['She loves him.'], frase: 'She loves him.', porque: 'Objeto de <b>he</b>: <b>him</b>.' },
    { id: 'o5', punto: 'objeto', tipo: 'escribir', es: 'Llamanos mañana.', q: 'Call ___ tomorrow.', ok: ['us'], errs: { we: '<b>We</b> es sujeto. Objeto: <b>us</b>.', our: '<b>Our</b> es «nuestro».' }, frase: 'Call us tomorrow.', porque: 'Objeto de <b>we</b>: <b>us</b>.' },
    { id: 'o6', punto: 'objeto', tipo: 'elegir', es: '¿Cuál es el objeto de «they»?', q: '', ops: ['them', 'their', 'theirs'], ok: ['them'], frase: 'them', porque: '<b>They</b> → <b>them</b>.' },

    { id: 'n1', punto: 'donde', tipo: 'elegir', es: 'Me gusta.', q: '', ops: ['I like it.', 'I it like.', 'Like it me.'], ok: ['I like it.'], frase: 'I like it.', porque: 'El pronombre va después del verbo.' },
    { id: 'n2', punto: 'donde', tipo: 'ordenar', es: 'Vení conmigo.', ok: ['Come with me.'], frase: 'Come with me.', porque: 'Después de <b>with</b>: <b>me</b>.' },
    { id: 'n3', punto: 'donde', tipo: 'escribir', es: 'Este regalo es para vos.', q: 'This present is for ___.', ok: ['you'], errs: { your: '<b>Your</b> necesita un sustantivo. Solo, <b>you</b>.', yours: 'Para decir «para vos», <b>for you</b>.' }, frase: 'This present is for you.', porque: '<b>You</b> no cambia.' },
    { id: 'n4', punto: 'donde', tipo: 'ordenar', es: 'Lo quiero.', ok: ['I want it.'], frase: 'I want it.', porque: '<b>It</b> va después del verbo.' },
    { id: 'n5', punto: 'donde', tipo: 'escribir', es: 'Hablamos de ellos.', q: 'We talked about ___.', ok: ['them'], errs: { they: 'Después de <b>about</b>, la forma de objeto: <b>them</b>.', their: '<b>Their</b> es «su».' }, frase: 'We talked about them.', porque: 'Después de <b>about</b>: <b>them</b>.' },
    { id: 'n6', punto: 'donde', tipo: 'elegir', es: '¿Te gusta? Sí, me encanta.', q: 'Do you like it? Yes, I love ___.', ops: ['it', 'him', 'nothing'], ok: ['it'], frase: 'Do you like it? Yes, I love it.', porque: 'No te olvides el <b>it</b>.' },

    { id: 's1', punto: 'mine', tipo: 'elegir', es: 'Este celular es mío.', q: 'This phone is ___.', ops: ['mine', 'my', 'the mine'], ok: ['mine'], frase: 'This phone is mine.', porque: 'Solo y sin <b>the</b>: <b>mine</b>.' },
    { id: 's2', punto: 'mine', tipo: 'escribir', es: '¿Esta lapicera es tuya?', q: 'Is this pen ___?', ok: ['yours'], errs: { your: '<b>Your</b> necesita un sustantivo. Solo, <b>yours</b>.', you: '<b>You</b> es «vos». «Tuya» es <b>yours</b>.' }, casi: { "your's": 'Casi: los posesivos no llevan apóstrofo, <b>yours</b>.' }, frase: 'Is this pen yours?', porque: '<b>Yours</b>, sin apóstrofo.' },
    { id: 's3', punto: 'mine', tipo: 'ordenar', es: 'Ese auto no es nuestro.', ok: ['That car isn’t ours.'], frase: 'That car isn’t ours.', porque: '<b>Our</b> → <b>ours</b>.' },
    { id: 's4', punto: 'mine', tipo: 'elegir', es: 'Esto es mío.', q: '', ops: ['This is mine.', 'This is the mine.', 'This is my.'], ok: ['This is mine.'], frase: 'This is mine.', porque: '«El mío» es <b>mine</b>, sin <b>the</b>.' },
    { id: 's5', punto: 'mine', tipo: 'escribir', es: 'La bici roja es de ella.', q: 'The red bike is ___.', ok: ['hers'], errs: { her: '<b>Her</b> necesita un sustantivo. Solo, <b>hers</b>.', his: '<b>His</b> es de él.' }, casi: { "her's": 'Casi: sin apóstrofo, <b>hers</b>.' }, frase: 'The red bike is hers.', porque: '<b>Her</b> → <b>hers</b>.' },
    { id: 's6', punto: 'mine', tipo: 'elegir', es: '¿Cuál está bien escrito?', q: '', ops: ['yours', 'your’s', 'yours’'], ok: ['yours'], frase: 'yours', porque: 'Los posesivos nunca llevan apóstrofo.' },

    { id: 'y1', punto: 'mymine', tipo: 'elegir', es: 'Es mi bici.', q: 'It’s ___ bike.', ops: ['my', 'mine', 'me'], ok: ['my'], frase: 'It’s my bike.', porque: 'Con sustantivo: <b>my</b>.' },
    { id: 'y2', punto: 'mymine', tipo: 'elegir', es: 'La bici es mía.', q: 'The bike is ___.', ops: ['mine', 'my', 'me'], ok: ['mine'], frase: 'The bike is mine.', porque: 'Solo: <b>mine</b>.' },
    { id: 'y3', punto: 'mymine', tipo: 'ordenar', es: 'Tu cuarto es grande, pero el mío es chico.', ok: ['Your room is big, but mine is small.'], frase: 'Your room is big, but mine is small.', porque: '<b>Mine</b> reemplaza a <b>my room</b>.' },
    { id: 'y4', punto: 'mymine', tipo: 'escribir', es: 'Mi café está frío. ¿Y el tuyo?', q: 'My coffee is cold. What about ___?', ok: ['yours'], errs: { your: '<b>Your</b> necesita un sustantivo. Solo, <b>yours</b>.', you: '«El tuyo» es <b>yours</b>.' }, frase: 'My coffee is cold. What about yours?', porque: '<b>Yours</b> reemplaza a <b>your coffee</b>.' },
    { id: 'y5', punto: 'mymine', tipo: 'escribir', es: 'Esta es nuestra casa.', q: 'This is ___ house.', ok: ['our'], errs: { ours: 'Con sustantivo va <b>our</b>.', us: '<b>Us</b> es «nos».' }, frase: 'This is our house.', porque: 'Con sustantivo: <b>our</b>.' },
    { id: 'y6', punto: 'mymine', tipo: 'elegir', es: 'Ese es su celular, de él. ¿Cuál va?', q: '', ops: ['That’s his phone.', 'That’s him phone.', 'That’s he phone.'], ok: ['That’s his phone.'], frase: 'That’s his phone.', porque: '<b>His</b> sirve con sustantivo y solo.' },

    { id: 'h1', punto: 'whose', tipo: 'elegir', es: '¿De quién es esto?', q: '', ops: ['Whose is this?', 'Who is this?', 'Who’s is this?'], ok: ['Whose is this?'], frase: 'Whose is this?', porque: '«De quién» es <b>Whose</b>.' },
    { id: 'h2', punto: 'whose', tipo: 'escribir', es: '¿De quién es este libro?', q: '___ book is this?', ok: ['Whose'], errs: { 'Who’s': '<b>Who’s</b> es «quién es».', Who: '<b>Who</b> es «quién».' }, frase: 'Whose book is this?', porque: '<b>Whose</b> y el sustantivo.' },
    { id: 'h3', punto: 'whose', tipo: 'ordenar', es: '¿De quién son estas llaves?', ok: ['Whose keys are these?'], frase: 'Whose keys are these?', porque: '<b>Whose keys</b> y <b>are these</b>.' },
    { id: 'h4', punto: 'whose', tipo: 'elegir', es: '¿De quién es la bolsa? Es de Tom.', q: 'Whose bag is it? It’s ___.', ops: ['Tom’s', 'Tom', 'of Tom'], ok: ['Tom’s'], frase: 'Whose bag is it? It’s Tom’s.', porque: 'El dueño con <b>’s</b>.' },
    { id: 'h5', punto: 'whose', tipo: 'escribir', es: '¿De quién son? Son míos.', q: 'Whose are they? They’re ___.', ok: ['mine'], errs: { my: '<b>My</b> necesita un sustantivo. Solo, <b>mine</b>.', me: '«Míos» es <b>mine</b>.' }, frase: 'Whose are they? They’re mine.', porque: 'Se contesta con un posesivo.' },
    { id: 'h6', punto: 'whose', tipo: 'elegir', es: '¿Qué quiere decir «Who’s that?»?', q: '', ops: ['¿Quién es ese?', '¿De quién es eso?', '¿Dónde está eso?'], ok: ['¿Quién es ese?'], frase: 'Who’s that?', porque: '<b>Who’s</b> es <b>who is</b>. Suena como <b>whose</b>.' },

    { id: 'u1', punto: 'suyo', tipo: 'elegir', es: 'Ana quiere a su auto.', q: 'Ana loves ___ car.', ops: ['her', 'his', 'its'], ok: ['her'], frase: 'Ana loves her car.', porque: 'La dueña es Ana: <b>her</b>.' },
    { id: 'u2', punto: 'suyo', tipo: 'escribir', es: 'Leo y su hermana.', q: 'Leo and ___ sister.', ok: ['his'], errs: { her: 'Se elige por el dueño, Leo: <b>his</b>.', him: '<b>Him</b> es «a él».' }, frase: 'Leo and his sister.', porque: 'El dueño es Leo: <b>his</b>.' },
    { id: 'u3', punto: 'suyo', tipo: 'ordenar', es: 'El perro es de ellos.', ok: ['The dog is theirs.'], frase: 'The dog is theirs.', porque: '<b>Their</b> → <b>theirs</b>.' },
    { id: 'u4', punto: 'suyo', tipo: 'elegir', es: 'Ana y su hermano.', q: '', ops: ['Ana and her brother.', 'Ana and his brother.', 'Ana and hers brother.'], ok: ['Ana and her brother.'], frase: 'Ana and her brother.', porque: 'La dueña es Ana, aunque el hermano sea varón.' },
    { id: 'u5', punto: 'suyo', tipo: 'escribir', es: 'Esa casa es de ellos.', q: 'That house is ___.', ok: ['theirs'], errs: { their: '<b>Their</b> necesita un sustantivo. Solo, <b>theirs</b>.', his: '<b>His</b> es de él.' }, casi: { "their's": 'Casi: sin apóstrofo, <b>theirs</b>.' }, frase: 'That house is theirs.', porque: 'De ellos, solo: <b>theirs</b>.' },
    { id: 'u6', punto: 'suyo', tipo: 'elegir', es: 'Los chicos y sus padres.', q: 'The children and ___ parents.', ops: ['their', 'theirs', 'them'], ok: ['their'], frase: 'The children and their parents.', porque: 'De ellos, con sustantivo: <b>their</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá algo que te guste y con quién lo hacés.', modelo: 'I love football. I play it with my brother and his friends.', trad: 'Me encanta el fútbol. Lo juego con mi hermano y sus amigos.', mirar: ['No te olvides el it.', 'His por el dueño.'] },
    { id: 'w2', es: 'Compará algo tuyo con lo de otra persona.', modelo: 'My phone is old, but hers is new.', trad: 'Mi celular es viejo, pero el de ella es nuevo.', mirar: ['My con sustantivo.', 'Hers solo, sin apóstrofo.'] },
    { id: 'w3', es: 'Preguntá de quién es algo y contestá.', modelo: 'Whose umbrella is this? It’s ours.', trad: '¿De quién es este paraguas? Es nuestro.', mirar: ['Whose, no who’s.'] },
  ],
  pron: `about:abáut ana:ána ana's:ánas and:and are:ar bag:bag big:big bike:báik book:buk brother:bráder but:bat call:col can:can car:car children:chíldren coffee:cófi cold:cóuld come:cam do:du dog:dog football:fútbol for:for friends:frends
give:guiv he:ji help:jelp her:jer hers:jers him:jim his:jis house:jáus i:ái i'll:áil in:in is:is isn't:íssent it:it it's:its keys:kíis know:nóu leo:líou leo's:líous like:láik love:lav loves:lavs me:mi mine:máin my:mái neighbour:néiber
new:niu no:nóu ok:oukéi old:óuld our:áuer ours:áuers parents:pérents pen:pen phone:fóun play:pléi present:présent red:red room:rum she:shi she's:shis sister:síster small:smol sure:shur take:téik talked:tokt that:dat that's:dats the:de
their:der theirs:ders them:dem these:díis they:déi they're:dér think:zink this:dis to:tu tom's:toms tomorrow:tumórou umbrella:ambréla us:as want:uánt we:ui what:uát who's:jus whose:jus with:uid yes:ies you:iu your:ior yours:iórs`,
};
