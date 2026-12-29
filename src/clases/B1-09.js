// Clase «oraciones de relativo». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B1-09 (oskarko, CC BY 4.0).
export default {
  id: 'B1-09',
  titulo: 'Who, which, that, where, whose', corto: 'oraciones de relativo',
  bajada: 'Vas a poder decir de qué persona, cosa o lugar hablás sin empezar otra frase.',
  centro: { en: 'The woman who lives next door has a dog which barks all night.', es: 'La mujer que vive al lado tiene un perro que ladra toda la noche.', texto: 'Las <b>oraciones de relativo</b> agregan datos a una persona, cosa o lugar. Nuestro «que» se dice <b>who</b>, <b>which</b> o <b>that</b>; «donde» es <b>where</b> y «cuyo» es <b>whose</b>.' },
  ramas: [
    {
      punto: 'who', titulo: 'Who: personas', resumen: 'the man who called',
      texto: ['Para personas va <b>who</b>: <b>The man who called you is my boss.</b>', 'Va justo después de la persona de la que hablás.'],
      frases: [['The man who called you is my boss.', 'El hombre que te llamó es mi jefe.'], ['She’s the girl who won the race.', 'Ella es la chica que ganó la carrera.'], ['I have a friend who speaks Japanese.', 'Tengo un amigo que habla japonés.']],
      error: ['The man which called you is my boss.', 'The man who called you is my boss.'],
      guiada: { es: 'Ese es el médico que me atendió.', q: 'That’s the doctor ___ saw me.', frase: 'That’s the doctor who saw me.', ok: 'who', ops: { which: '<b>Which</b> es para cosas. Para personas, <b>who</b>.', who: 'Persona: <b>who</b>.', where: '<b>Where</b> es para lugares.' } },
    },
    {
      punto: 'which', titulo: 'Which: cosas y animales', resumen: 'the phone which I bought',
      texto: ['Para cosas y animales va <b>which</b>: <b>The phone which I bought is broken.</b>', 'No lo confundas con <b>what</b>: <b>everything that I know</b>, no <b>everything what I know</b>.'],
      frases: [['The phone which I bought is broken.', 'El celular que compré está roto.'], ['Is this the bus which goes to the centre?', '¿Este es el colectivo que va al centro?'], ['We have a cat which sleeps all day.', 'Tenemos un gato que duerme todo el día.']],
      error: ['The phone what I bought is broken.', 'The phone which I bought is broken.'],
      guiada: { es: '¿Dónde está la torta que estaba acá?', q: 'Where’s the cake ___ was here?', frase: 'Where’s the cake which was here?', ok: 'which', ops: { who: '<b>Who</b> es para personas. Cosa: <b>which</b>.', which: 'Cosa: <b>which</b>.', what: '<b>What</b> no se usa como «que» después de una cosa.' } },
    },
    {
      punto: 'that', titulo: 'That: personas y cosas', resumen: 'the film that we saw',
      texto: ['<b>That</b> sirve para personas y cosas, en lugar de <b>who</b> o <b>which</b>. Es lo más común al hablar: <b>The film that we saw was great.</b>', 'Después de <b>everything</b>, <b>something</b>, <b>nothing</b> o <b>all</b> se prefiere <b>that</b>: <b>Everything that she said was true.</b>'],
      frases: [['The film that we saw was great.', 'La película que vimos estuvo buenísima.'], ['She’s the teacher that helped me.', 'Es la profesora que me ayudó.'], ['Everything that she said was true.', 'Todo lo que dijo era verdad.']],
      error: ['Everything what she said was true.', 'Everything that she said was true.'],
      guiada: { es: 'No hay nada que yo pueda hacer.', q: 'There’s nothing ___ I can do.', frase: 'There’s nothing that I can do.', ok: 'that', ops: { what: 'Después de <b>nothing</b> no va <b>what</b>: <b>that</b>.', that: 'Después de <b>nothing</b>: <b>that</b>.', who: '<b>Nothing</b> no es una persona.' } },
    },
    {
      punto: 'where', titulo: 'Where: lugares', resumen: 'the café where we met',
      texto: ['Para lugares va <b>where</b> (donde, en el que): <b>The café where we met has closed.</b>', 'Después de <b>where</b> viene un sujeto y su verbo: <b>where we met</b>, <b>where I work</b>.'],
      frases: [['The café where we met has closed.', 'El café donde nos conocimos cerró.'], ['That’s the gym where I train.', 'Ese es el gimnasio donde entreno.'], ['I love the town where I grew up.', 'Me encanta el pueblo donde crecí.']],
      error: ['The café which we met has closed.', 'The café where we met has closed.'],
      guiada: { es: 'Esa es la oficina donde trabajo.', q: 'That’s the office ___ I work.', frase: 'That’s the office where I work.', ok: 'where', ops: { which: 'Para decir «donde» en un lugar, <b>where</b>.', where: 'Lugar: <b>where</b>.', who: '<b>Who</b> es para personas.' } },
    },
    {
      punto: 'whose', titulo: 'Whose: cuyo', resumen: 'the girl whose dog…',
      texto: ['<b>Whose</b> es «cuyo» o «cuya», y muestra de quién es algo: <b>The boy whose dad is a pilot</b>, el chico cuyo papá es piloto.', 'Reemplaza a <b>his</b>, <b>her</b> o <b>their</b>. No lo confundas con <b>who’s</b> (who is), que suena igual.'],
      frases: [['He’s the boy whose dad is a pilot.', 'Es el chico cuyo papá es piloto.'], ['That’s the woman whose car was stolen.', 'Esa es la mujer a la que le robaron el auto.'], ['I met a man whose sister lives in Rosario.', 'Conocí a un hombre cuya hermana vive en Rosario.']],
      error: ['He’s the boy who’s dad is a pilot.', 'He’s the boy whose dad is a pilot.'],
      guiada: { es: 'Es la chica cuyo perro me mordió.', q: 'She’s the girl ___ dog bit me.', frase: 'She’s the girl whose dog bit me.', ok: 'whose', ops: { 'who’s': '<b>Who’s</b> es <b>who is</b>. «Cuyo» es <b>whose</b>.', whose: '«Cuyo»: <b>whose</b>.', which: '<b>Which</b> no muestra de quién es algo.' } },
    },
    {
      punto: 'quitar', titulo: '¿Se puede quitar?', resumen: 'the book (that) I bought',
      texto: ['Si después de <b>who</b>, <b>which</b> o <b>that</b> viene <b>otro sujeto</b>, se puede quitar: <b>the book (that) I bought</b>. Es muy común al hablar.', 'Si el relativo es el sujeto, no se quita: <b>the man who lives here</b>. Y no repitas el objeto: <b>the book that I bought</b>, no <b>that I bought it</b>.'],
      frases: [['This is the book I bought.', 'Este es el libro que compré.'], ['The man who lives here is a doctor.', 'El hombre que vive acá es médico.'], ['The people we met were very nice.', 'La gente que conocimos era muy simpática.']],
      error: ['This is the book that I bought it.', 'This is the book that I bought.'],
      guiada: { es: 'El hombre que vive acá es médico. ¿Se puede quitar «who»?', q: '', frase: 'The man who lives here is a doctor.', ok: 'No, porque «who» es el sujeto de «lives».', ops: { 'No, porque «who» es el sujeto de «lives».': 'Sin <b>who</b>, <b>lives</b> se queda sin sujeto.', 'Sí, siempre se puede quitar.': 'Solo se quita si después viene otro sujeto.', 'Sí, pero hay que agregar «it».': 'Nunca se repite el objeto con <b>it</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Fotos del viaje', texto: 'Male le muestra a su compañera Sofi las fotos de un viaje a Mendoza.',
    lineas: [
      ['Male', 'This is the hotel where we stayed.', 'Este es el hotel donde nos quedamos.', 'where'],
      ['Sofi', 'Nice! And who’s the man who is smiling?', '¡Lindo! ¿Y quién es el hombre que sonríe?', 'who'],
      ['Male', 'He’s the guide that took us to the vineyards.', 'Es el guía que nos llevó a los viñedos.', 'that'],
      ['Male', 'And this is the wine which we bought for you!', '¡Y este es el vino que te compramos!', 'which'],
      ['Sofi', 'Thanks! Is that the couple whose car broke down?', '¡Gracias! ¿Esa es la pareja a la que se le rompió el auto?', 'whose'],
      ['Male', 'Yes! The people we met there were lovely.', '¡Sí! La gente que conocimos allá era divina.', 'quitar'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'h1', punto: 'who', tipo: 'elegir', es: 'Ella es la chica que ganó la carrera.', q: 'She’s the girl ___ won the race.', ops: ['who', 'which', 'where'], ok: ['who'], frase: 'She’s the girl who won the race.', porque: 'Persona: <b>who</b> (o <b>that</b>).' },
    { id: 'h2', punto: 'who', tipo: 'escribir', es: 'El hombre que te llamó es mi jefe.', q: 'The man ___ called you is my boss.', ok: ['who', 'that'], errs: { which: '<b>Which</b> es para cosas.', what: '<b>What</b> no sirve como «que» acá.', whose: '<b>Whose</b> es «cuyo».' }, frase: 'The man who called you is my boss.', porque: 'Persona: <b>who</b>.' },
    { id: 'h3', punto: 'who', tipo: 'ordenar', es: 'Tengo un amigo que habla japonés.', ok: ['I have a friend who speaks Japanese.'], frase: 'I have a friend who speaks Japanese.', porque: '<b>Who</b> después de <b>a friend</b>.' },
    { id: 'h4', punto: 'who', tipo: 'escribir', es: 'Ese es el médico que me atendió.', q: 'That’s the doctor ___ saw me.', ok: ['who', 'that'], errs: { which: 'Persona: <b>who</b>.', where: '<b>Where</b> es para lugares.' }, frase: 'That’s the doctor who saw me.', porque: '<b>Who</b> con personas.' },
    { id: 'h5', punto: 'who', tipo: 'elegir', es: 'Los chicos que viven al lado son ruidosos.', q: '', ops: ['The kids who live next door are noisy.', 'The kids which live next door are noisy.', 'The kids who lives next door are noisy.'], ok: ['The kids who live next door are noisy.'], frase: 'The kids who live next door are noisy.', porque: '<b>Who</b> y el verbo en plural.' },
    { id: 'h6', punto: 'who', tipo: 'elegir', es: '¿Para qué se usa «who»?', q: '', ops: ['para personas', 'para cosas', 'para lugares'], ok: ['para personas'], frase: 'the man who called', porque: '<b>Who</b>: personas.' },

    { id: 'c1', punto: 'which', tipo: 'elegir', es: 'El celular que compré está roto.', q: 'The phone ___ I bought is broken.', ops: ['which', 'who', 'what'], ok: ['which'], frase: 'The phone which I bought is broken.', porque: 'Cosa: <b>which</b>.' },
    { id: 'c2', punto: 'which', tipo: 'escribir', es: '¿Este es el colectivo que va al centro?', q: 'Is this the bus ___ goes to the centre?', ok: ['which', 'that'], errs: { who: '<b>Who</b> es para personas.', what: '<b>What</b> no sirve como «que» acá.' }, frase: 'Is this the bus which goes to the centre?', porque: 'Cosa: <b>which</b>.' },
    { id: 'c3', punto: 'which', tipo: 'ordenar', es: 'Tenemos un gato que duerme todo el día.', ok: ['We have a cat which sleeps all day.'], frase: 'We have a cat which sleeps all day.', porque: 'Animal: <b>which</b>.' },
    { id: 'c4', punto: 'which', tipo: 'elegir', es: 'El celular que compré está roto. ¿Cuál está bien?', q: '', ops: ['The phone which I bought is broken.', 'The phone what I bought is broken.', 'The phone who I bought is broken.'], ok: ['The phone which I bought is broken.'], frase: 'The phone which I bought is broken.', porque: 'Nunca <b>what</b> después de una cosa.' },
    { id: 'c5', punto: 'which', tipo: 'escribir', es: '¿Dónde está la torta que estaba acá?', q: 'Where’s the cake ___ was here?', ok: ['which', 'that'], errs: { who: 'Cosa: <b>which</b>.', what: 'Después de <b>the cake</b>: <b>which</b> o <b>that</b>.' }, frase: 'Where’s the cake which was here?', porque: '<b>Which</b>.' },
    { id: 'c6', punto: 'which', tipo: 'elegir', es: '¿Para qué se usa «which»?', q: '', ops: ['para cosas y animales', 'para personas', 'para decir de quién es'], ok: ['para cosas y animales'], frase: 'the phone which I bought', porque: '<b>Which</b>: cosas y animales.' },

    { id: 't1', punto: 'that', tipo: 'elegir', es: 'La película que vimos estuvo buenísima.', q: 'The film ___ we saw was great.', ops: ['that', 'who', 'what'], ok: ['that'], frase: 'The film that we saw was great.', porque: '<b>That</b> sirve para cosas.' },
    { id: 't2', punto: 'that', tipo: 'escribir', es: 'Todo lo que dijo era verdad.', q: 'Everything ___ she said was true.', ok: ['that'], errs: { what: 'Después de <b>everything</b> no va <b>what</b>.', which: 'Después de <b>everything</b> se prefiere <b>that</b>.' }, frase: 'Everything that she said was true.', porque: '<b>Everything that</b>.' },
    { id: 't3', punto: 'that', tipo: 'ordenar', es: 'Es la profesora que me ayudó.', ok: ['She’s the teacher that helped me.'], frase: 'She’s the teacher that helped me.', porque: '<b>That</b> también sirve para personas.' },
    { id: 't4', punto: 'that', tipo: 'escribir', es: 'No hay nada que yo pueda hacer.', q: 'There’s nothing ___ I can do.', ok: ['that'], errs: { what: 'Después de <b>nothing</b>: <b>that</b>.' }, frase: 'There’s nothing that I can do.', porque: '<b>Nothing that</b>.' },
    { id: 't5', punto: 'that', tipo: 'elegir', es: '¿Con qué puede ir «that»?', q: '', ops: ['con personas y cosas', 'solo con personas', 'solo con lugares'], ok: ['con personas y cosas'], frase: 'the film that we saw', porque: '<b>That</b> reemplaza a <b>who</b> y a <b>which</b>.' },
    { id: 't6', punto: 'that', tipo: 'elegir', es: 'Es algo que siempre quise hacer.', q: 'It’s something ___ I’ve always wanted to do.', ops: ['that', 'what', 'who'], ok: ['that'], frase: 'It’s something that I’ve always wanted to do.', porque: 'Después de <b>something</b>: <b>that</b>.' },

    { id: 'p1', punto: 'where', tipo: 'elegir', es: 'El café donde nos conocimos cerró.', q: 'The café ___ we met has closed.', ops: ['where', 'which', 'who'], ok: ['where'], frase: 'The café where we met has closed.', porque: 'Lugar: <b>where</b>.' },
    { id: 'p2', punto: 'where', tipo: 'escribir', es: 'Ese es el gimnasio donde entreno.', q: 'That’s the gym ___ I train.', ok: ['where'], errs: { which: 'Para «donde», <b>where</b>.', who: '<b>Who</b> es para personas.' }, frase: 'That’s the gym where I train.', porque: '<b>Where</b>.' },
    { id: 'p3', punto: 'where', tipo: 'ordenar', es: 'Me encanta el pueblo donde crecí.', ok: ['I love the town where I grew up.'], frase: 'I love the town where I grew up.', porque: '<b>Where</b> y sujeto.' },
    { id: 'p4', punto: 'where', tipo: 'escribir', es: 'Esa es la oficina donde trabajo.', q: 'That’s the office ___ I work.', ok: ['where'], errs: { which: 'Para «donde», <b>where</b>.', that: 'Para «donde», <b>where</b>.' }, frase: 'That’s the office where I work.', porque: '<b>Where</b>.' },
    { id: 'p5', punto: 'where', tipo: 'elegir', es: 'Es el restaurante donde trabaja mi hermano.', q: '', ops: ['It’s the restaurant where my brother works.', 'It’s the restaurant which my brother works.', 'It’s the restaurant where works my brother.'], ok: ['It’s the restaurant where my brother works.'], frase: 'It’s the restaurant where my brother works.', porque: '<b>Where</b>, sujeto y verbo.' },
    { id: 'p6', punto: 'where', tipo: 'elegir', es: '¿Qué viene después de «where»?', q: '', ops: ['un sujeto y su verbo', 'un sustantivo solo', 'nada'], ok: ['un sujeto y su verbo'], frase: 'where we met', porque: '<b>Where we met</b>.' },

    { id: 'z1', punto: 'whose', tipo: 'elegir', es: 'Es el chico cuyo papá es piloto.', q: 'He’s the boy ___ dad is a pilot.', ops: ['whose', 'who’s', 'who'], ok: ['whose'], frase: 'He’s the boy whose dad is a pilot.', porque: '«Cuyo»: <b>whose</b>.' },
    { id: 'z2', punto: 'whose', tipo: 'escribir', es: 'Es la chica cuyo perro me mordió.', q: 'She’s the girl ___ dog bit me.', ok: ['whose'], errs: { 'who’s': '<b>Who’s</b> es <b>who is</b>.', who: '<b>Who</b> no muestra de quién es algo.', which: '<b>Which</b> no muestra de quién es algo.' }, frase: 'She’s the girl whose dog bit me.', porque: '<b>Whose</b>.' },
    { id: 'z3', punto: 'whose', tipo: 'ordenar', es: 'Conocí a un hombre cuya hermana vive en Rosario.', ok: ['I met a man whose sister lives in Rosario.'], frase: 'I met a man whose sister lives in Rosario.', porque: '<b>Whose sister</b>.' },
    { id: 'z4', punto: 'whose', tipo: 'elegir', es: 'Esa es la mujer a la que le robaron el auto.', q: '', ops: ['That’s the woman whose car was stolen.', 'That’s the woman who’s car was stolen.', 'That’s the woman which car was stolen.'], ok: ['That’s the woman whose car was stolen.'], frase: 'That’s the woman whose car was stolen.', porque: 'El auto de ella: <b>whose car</b>.' },
    { id: 'z5', punto: 'whose', tipo: 'escribir', es: 'Son los vecinos cuyos hijos van a mi escuela.', q: 'They’re the neighbours ___ kids go to my school.', ok: ['whose'], errs: { who: '<b>Who</b> no muestra de quién es algo.', 'who’s': '<b>Who’s</b> es <b>who is</b>.' }, frase: 'They’re the neighbours whose kids go to my school.', porque: '<b>Whose kids</b>.' },
    { id: 'z6', punto: 'whose', tipo: 'elegir', es: '¿Qué reemplaza «whose»?', q: '', ops: ['his, her o their', 'he, she o they', 'it'], ok: ['his, her o their'], frase: 'the boy whose dad', porque: 'Muestra de quién es algo.' },

    { id: 'x1', punto: 'quitar', tipo: 'elegir', es: 'Este es el libro que compré.', q: '', ops: ['This is the book I bought.', 'This is the book that I bought it.', 'This is the book what I bought.'], ok: ['This is the book I bought.'], frase: 'This is the book I bought.', porque: 'Viene otro sujeto (<b>I</b>): se puede quitar <b>that</b>.' },
    { id: 'x2', punto: 'quitar', tipo: 'ordenar', es: 'La gente que conocimos era muy simpática.', ok: ['The people we met were very nice.'], frase: 'The people we met were very nice.', porque: 'Sin <b>that</b>: viene otro sujeto.' },
    { id: 'x3', punto: 'quitar', tipo: 'elegir', es: '¿En cuál NO se puede quitar el relativo?', q: '', ops: ['The man who lives here is a doctor.', 'The film that we saw was great.', 'The book which I bought is new.'], ok: ['The man who lives here is a doctor.'], frase: 'The man who lives here is a doctor.', porque: '<b>Who</b> es el sujeto de <b>lives</b>.' },
    { id: 'x4', punto: 'quitar', tipo: 'escribir', es: 'Este es el libro que compré (sin repetir nada).', q: 'This is the book that I ___.', ok: ['bought'], errs: { 'bought it': 'No repitas el objeto: <b>that</b> ya lo reemplaza.', buyed: '<b>Buy</b> es irregular: <b>bought</b>.' }, frase: 'This is the book that I bought.', porque: 'Sin <b>it</b> al final.' },
    { id: 'x5', punto: 'quitar', tipo: 'ordenar', es: 'El hombre que vive acá es médico.', ok: ['The man who lives here is a doctor.'], frase: 'The man who lives here is a doctor.', porque: 'Acá <b>who</b> no se quita.' },
    { id: 'x6', punto: 'quitar', tipo: 'elegir', es: '¿Cuándo se puede quitar who, which o that?', q: '', ops: ['Cuando después viene otro sujeto.', 'Siempre.', 'Nunca.'], ok: ['Cuando después viene otro sujeto.'], frase: 'the book I bought', porque: '<b>The book (that) I bought</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Describí a una persona con who.', modelo: 'My sister is the person who helps me most.', trad: 'Mi hermana es la persona que más me ayuda.', mirar: ['Who para personas.'] },
    { id: 'w2', es: 'Describí un lugar con where.', modelo: 'Tafí del Valle is the place where I spend my holidays.', trad: 'Tafí del Valle es el lugar donde paso mis vacaciones.', mirar: ['Where y sujeto.'] },
    { id: 'w3', es: 'Contá algo que compraste, sin that.', modelo: 'The shoes I bought last week are very comfortable.', trad: 'Los zapatos que compré la semana pasada son muy cómodos.', mirar: ['Sin that porque sigue otro sujeto.', 'No repitas it.'] },
  ],
  pron: `a:a all:ol always:ólueis and:and are:ar barks:barks bit:bit book:buk boss:bos bought:bot boy:bói broke:bróuk broken:bróuken brother:bráder bus:bas café:kaféi cake:kéik called:cold can:can car:car cat:cat centre:sénter closed:clóusd
comfortable:cámfortabol couple:kápel dad:dad day:déi del:del do:du doctor:dóctor dog:dog door:dor down:dáun everything:évrizing film:film for:for friend:frend girl:guérl go:góu goes:góus great:gréit grew:gru guide:gáid gym:dyim has:jas
have:jav he's:jis helped:jelpt helps:jelps here:jíer holidays:jólideis hotel:joutél i:ái i've:áiv in:in is:is it's:its japanese:yapanís kids:kids last:last live:liv lives:livs love:lav lovely:lávli man:man me:mi met:met most:móust
my:mái neighbours:néibers next:nekst nice:náis night:náit noisy:nóisi nothing:názing office:ófis people:píipol person:pérson phone:fóun pilot:páilot place:pléis race:réis restaurant:réstorant rosario:rosário said:sed saw:so school:skul
she:shi she's:shis shoes:shus sister:síster sleeps:sliips smiling:smáilin something:sámzing speaks:spíiks spend:spend stayed:stéid stolen:stóulen tafí:tafí teacher:tíicher thanks:zanks that:dat that's:dats the:de there:der there's:ders
they're:dér this:dis to:tu took:tuk town:táun train:tréin true:tru up:ap us:as valle:váye very:véri vineyards:víniards wanted:uóntid was:uós we:ui week:uíik were:uér where:uér where's:uérs which:uích who:ju who's:jus whose:jus wine:uáin
woman:uúman won:uán work:uérk works:uérks yes:ies you:iu`,
};
