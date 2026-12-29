// Clase «was / were». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A2-01 (oskarko, CC BY 4.0).
export default {
  id: 'A2-01',
  titulo: 'Was, were: el pasado de to be', corto: 'was / were',
  bajada: 'Vas a poder contar dónde estabas, cómo era algo y qué había, y decir dónde naciste.',
  centro: { en: 'I was at home yesterday.', es: 'Ayer estaba en casa.', texto: '<b>Was</b> y <b>were</b> son el pasado de <b>am</b>, <b>is</b> y <b>are</b>: «era», «estaba», «fue», «estuvo». Funcionan igual que en presente, sin ningún verbo de ayuda.' },
  ramas: [
    {
      punto: 'formas', titulo: 'Was o were', resumen: 'Cuál va con cada persona',
      texto: ['<b>Am</b> e <b>is</b> pasan a <b>was</b>: va con <b>I</b>, <b>he</b>, <b>she</b>, <b>it</b> y con una sola cosa o persona. <b>Are</b> pasa a <b>were</b>: va con <b>you</b>, <b>we</b>, <b>they</b> y con varias.', '<b>You</b> va siempre con <b>were</b>, aunque le hables a una sola persona. Para ubicar en el pasado: <b>yesterday</b> (ayer), <b>last night</b> (anoche), <b>last week</b> (la semana pasada).'],
      cabezas: ['Presente', 'Pasado', 'Español'],
      tabla: [['I am', 'I was', 'yo era, estaba'], ['he is', 'he was', 'él era, estaba'], ['it is', 'it was', 'era, estaba'], ['you are', 'you were', 'vos eras, estabas'], ['we are', 'we were', 'éramos, estábamos'], ['they are', 'they were', 'eran, estaban']],
      frases: [['I was tired last night.', 'Anoche estaba cansado.'], ['The meeting was very long.', 'La reunión fue muy larga.'], ['My friends were at the beach.', 'Mis amigos estaban en la playa.']],
      error: ['We was at the office.', 'We were at the office.'],
      guiada: { es: 'Ellos estaban en el parque.', q: 'They ___ in the park.', frase: 'They were in the park.', ok: 'were', ops: { was: '<b>Was</b> va con una sola persona. <b>They</b> son varios: <b>were</b>.', were: '<b>They</b> son varios, como <b>are</b>: el pasado es <b>were</b>.', are: '<b>Are</b> es presente: «están». El pasado es <b>were</b>.' } },
    },
    {
      punto: 'negativa', titulo: 'Decir que no', resumen: 'Wasn’t, weren’t',
      texto: ['Se pone <b>not</b> después: <b>was not</b>, <b>were not</b>. Casi siempre se acorta: <b>wasn’t</b> y <b>weren’t</b>.', 'Es igual que con <b>isn’t</b> y <b>aren’t</b>. No se usa <b>didn’t</b> con <b>was</b> ni con <b>were</b>.'],
      frases: [['It wasn’t cold.', 'No hacía frío.'], ['The film wasn’t very good.', 'La película no era muy buena.'], ['We weren’t late.', 'No llegamos tarde.']],
      error: ['I didn’t was at home.', 'I wasn’t at home.'],
      guiada: { es: 'Mis compañeros no estaban en la oficina.', q: 'My classmates ___ in the office.', frase: 'My classmates weren’t in the office.', ok: 'weren’t', ops: { 'wasn’t': '<b>My classmates</b> son varios: <b>weren’t</b>.', 'weren’t': 'Son varios, así que <b>were</b>, y la negación es <b>weren’t</b>.', 'didn’t were': 'Con <b>were</b> no se usa <b>didn’t</b>: alcanza con <b>weren’t</b>.' } },
    },
    {
      punto: 'pregunta', titulo: 'Preguntar y responder', resumen: 'Was it…? Yes, it was.',
      texto: ['Para preguntar, <b>was</b> o <b>were</b> pasan adelante del sujeto: <b>Was it fun?</b>, <b>Were you at home?</b>. No hace falta <b>did</b>.', 'Se responde corto, con el mismo verbo: <b>Yes, I was.</b> / <b>No, I wasn’t.</b> Si te preguntan con <b>you</b>, contestás con <b>I</b>.'],
      frases: [['Were you at home last night? Yes, I was.', '¿Estabas en casa anoche? Sí.'], ['Was the test difficult? No, it wasn’t.', '¿Fue difícil la prueba? No.'], ['Were they late? No, they weren’t.', '¿Llegaron tarde? No.'], ['Where were you yesterday?', '¿Dónde estabas ayer?']],
      error: ['Did you were at home?', 'Were you at home?'],
      guiada: { es: '¿Fue divertida la fiesta? Sí.', q: 'Was the party fun? Yes, it ___.', frase: 'Was the party fun? Yes, it was.', ok: 'was', ops: { did: 'La pregunta va con <b>was</b>, así que la respuesta también.', was: 'Se responde con el mismo verbo de la pregunta: <b>was</b>.', were: '<b>It</b> es una sola cosa: <b>was</b>.' } },
    },
    {
      punto: 'habia', titulo: 'Había', resumen: 'There was, there were',
      texto: ['<b>There is</b> y <b>there are</b> (hay) en pasado son <b>there was</b> y <b>there were</b>: «había» o «hubo».', 'En español siempre es «había», pero en inglés depende de lo que viene después: <b>there was</b> con una cosa y <b>there were</b> con varias. La pregunta es <b>Was there…?</b> o <b>Were there…?</b>'],
      frases: [['There was a problem with the printer.', 'Hubo un problema con la impresora.'], ['There were twenty people at the meeting.', 'Había veinte personas en la reunión.'], ['Was there a pool at the hotel?', '¿Había pileta en el hotel?']],
      error: ['There was two cats.', 'There were two cats.'],
      guiada: { es: 'Había muchos autos en la calle.', q: '___ a lot of cars in the street.', frase: 'There were a lot of cars in the street.', ok: 'There were', ops: { 'There was': '<b>Cars</b> son varios: <b>there were</b>.', 'There were': 'Después vienen varios autos: <b>there were</b>.', 'It was': 'Para «había» va <b>there</b>, no <b>it</b>.' } },
    },
    {
      punto: 'nacer', titulo: 'Nacer', resumen: 'I was born',
      texto: ['«Nacer» en inglés es <b>be born</b>. Por eso «nací» es <b>I was born</b>, y «nacieron», <b>they were born</b>.', 'Con el año, el mes o la ciudad va <b>in</b>: <b>I was born in 1990</b>. La pregunta es <b>Where were you born?</b> No se dice <b>I born</b>.'],
      frases: [['I was born in Tucumán.', 'Nací en Tucumán.'], ['My grandma was born in Italy.', 'Mi abuela nació en Italia.'], ['Where were you born?', '¿Dónde naciste?']],
      error: ['I born in March.', 'I was born in March.'],
      guiada: { es: 'Mi hijo nació en mayo.', q: 'My son ___ in May.', frase: 'My son was born in May.', ok: 'was born', ops: { born: 'Falta <b>was</b>: «nacer» es <b>be born</b>.', 'was born': '«Nacer» es <b>be born</b>, y en pasado con una persona, <b>was born</b>.', 'were born': 'Tu hijo es uno solo: <b>was born</b>.' } },
    },
    {
      punto: 'tener', titulo: 'Hambre, frío y miedo', resumen: 'Con be, no con have',
      texto: ['Muchas cosas que en español se «tienen» en inglés se «son»: <b>hungry</b> (hambre), <b>thirsty</b> (sed), <b>cold</b> (frío), <b>hot</b> (calor), <b>scared</b> (miedo). En pasado van con <b>was</b> o <b>were</b>.', 'Con el clima pasa lo mismo: «hacía frío» es <b>it was cold</b>, y «hacía calor», <b>it was hot</b>.'],
      cabezas: ['Inglés', 'Pasado', 'Español'],
      tabla: [['hungry', 'I was hungry', 'tenía hambre'], ['thirsty', 'I was thirsty', 'tenía sed'], ['cold', 'it was cold', 'hacía frío'], ['scared', 'I was scared', 'tenía miedo']],
      frases: [['I was very hungry.', 'Tenía mucha hambre.'], ['It was hot yesterday.', 'Ayer hacía calor.'], ['The children were scared.', 'Los chicos tenían miedo.']],
      error: ['I had hungry.', 'I was hungry.'],
      guiada: { es: 'Tenía frío.', q: 'I ___ cold.', frase: 'I was cold.', ok: 'was', ops: { had: 'Es la forma del español. El frío va con <b>be</b>: <b>I was cold</b>.', was: 'El frío va con <b>be</b>: «estaba frío».', 'had a': 'El frío no se «tiene» en inglés: <b>I was cold</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'El lunes en la oficina', texto: 'Sofía le pregunta a Martín por el sábado.',
    lineas: [
      ['Sofía', 'Were you at the office on Saturday?', '¿Estuviste en la oficina el sábado?', 'pregunta'],
      ['Martín', 'No, I wasn’t. I was at my sister’s wedding.', 'No. Estuve en el casamiento de mi hermana.', 'negativa'],
      ['Sofía', 'Nice! Were there many people?', '¡Qué lindo! ¿Había mucha gente?', 'habia'],
      ['Martín', 'Yes, and it was very hot. We were all thirsty.', 'Sí, y hacía mucho calor. Todos teníamos sed.', 'tener'],
      ['Sofía', 'Your parents were very happy, I’m sure.', 'Seguro que tus papás estaban muy contentos.', 'formas'],
      ['Martín', 'Yes, and my grandma too. She was born in Italy, and it was her first trip here.', 'Sí, y mi abuela también. Nació en Italia y fue su primer viaje acá.', 'nacer'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'f1', punto: 'formas', tipo: 'elegir', es: 'Ayer estaba cansada.', q: 'I ___ tired yesterday.', ops: ['was', 'were', 'am'], ok: ['was'], frase: 'I was tired yesterday.', porque: 'Con <b>I</b> va <b>was</b>. <b>Am</b> es presente.' },
    { id: 'f2', punto: 'formas', tipo: 'escribir', es: '¡Estuviste genial!', q: 'You ___ great!', ok: ['were'], errs: { was: '<b>You</b> va siempre con <b>were</b>, aunque sea una sola persona.', are: '<b>Are</b> es presente. El pasado es <b>were</b>.', where: '<b>Where</b> es «dónde». El verbo es <b>were</b>, sin h.' }, casi: { wer: 'Casi: termina en e, <b>were</b>.' }, frase: 'You were great!', porque: '<b>You</b> va siempre con <b>were</b>.' },
    { id: 'f3', punto: 'formas', tipo: 'ordenar', es: 'La reunión fue muy larga.', ok: ['The meeting was very long.'], frase: 'The meeting was very long.', porque: 'Una reunión es una sola cosa: <b>was</b>.' },
    { id: 'f4', punto: 'formas', tipo: 'elegir', es: 'Mis padres estaban en casa.', q: 'My parents ___ at home.', ops: ['were', 'was', 'are'], ok: ['were'], frase: 'My parents were at home.', porque: '<b>My parents</b> son dos, como <b>they</b>: <b>were</b>.' },
    { id: 'f5', punto: 'formas', tipo: 'escribir', es: 'Leo estuvo en Salta la semana pasada.', q: 'Leo ___ in Salta last week.', ok: ['was'], errs: { were: 'Leo es uno solo, como <b>he</b>: <b>was</b>.', is: '<b>Is</b> es presente. Con <b>last week</b> va <b>was</b>.', went: '<b>Went</b> es «fue a». Acá es «estuvo en»: <b>was</b>.' }, frase: 'Leo was in Salta last week.', porque: 'Una persona, como <b>he</b>: <b>was</b>.' },
    { id: 'f6', punto: 'formas', tipo: 'elegir', es: '¿Cuál es el pasado de «we are»?', q: '', ops: ['we were', 'we was', 'we are was'], ok: ['we were'], frase: 'we were', porque: '<b>Are</b> pasa a <b>were</b>.' },

    { id: 'n1', punto: 'negativa', tipo: 'elegir', es: 'No hacía frío.', q: 'It ___ cold.', ops: ['wasn’t', 'weren’t', 'didn’t'], ok: ['wasn’t'], frase: 'It wasn’t cold.', porque: '<b>It</b> va con <b>was</b>, y la negación es <b>wasn’t</b>.' },
    { id: 'n2', punto: 'negativa', tipo: 'escribir', es: 'No estábamos atrasados.', q: 'We ___ late.', ok: ['weren’t', 'were not'], errs: { 'wasn’t': '<b>We</b> va con <b>were</b>: <b>weren’t</b>.', 'didn’t': 'Con <b>were</b> no se usa <b>didn’t</b>: <b>weren’t</b>.', 'aren’t': '<b>Aren’t</b> es presente. El pasado es <b>weren’t</b>.', 'not were': '<b>Not</b> va después: <b>were not</b>.' }, casi: { "were'nt": 'Casi: el apóstrofo va donde falta la o, <b>weren’t</b>.' }, frase: 'We weren’t late.', porque: '<b>Were</b> más <b>not</b>: <b>weren’t</b>.' },
    { id: 'n3', punto: 'negativa', tipo: 'ordenar', es: 'La película no era muy buena.', ok: ['The film wasn’t very good.'], frase: 'The film wasn’t very good.', porque: 'Una película: <b>wasn’t</b>, y después <b>very good</b>.' },
    { id: 'n4', punto: 'negativa', tipo: 'elegir', es: 'Ana y Leo no estaban en la fiesta.', q: '', ops: ['Ana and Leo weren’t at the party.', 'Ana and Leo wasn’t at the party.', 'Ana and Leo didn’t were at the party.'], ok: ['Ana and Leo weren’t at the party.'], frase: 'Ana and Leo weren’t at the party.', porque: 'Son dos personas: <b>weren’t</b>.' },
    { id: 'n5', punto: 'negativa', tipo: 'escribir', es: 'No fue mi culpa.', q: 'It ___ my fault.', ok: ['wasn’t', 'was not'], errs: { 'weren’t': '<b>It</b> es una sola cosa: <b>wasn’t</b>.', 'isn’t': '<b>Isn’t</b> es presente. El pasado es <b>wasn’t</b>.', 'didn’t': 'Con <b>was</b> no se usa <b>didn’t</b>: <b>wasn’t</b>.', 'no was': 'En inglés <b>not</b> va después: <b>wasn’t</b>.' }, casi: { "was'nt": 'Casi: el apóstrofo va donde falta la o, <b>wasn’t</b>.' }, frase: 'It wasn’t my fault.', porque: '<b>Was</b> más <b>not</b>: <b>wasn’t</b>.' },
    { id: 'n6', punto: 'negativa', tipo: 'elegir', es: '¿Cuál es la forma corta de «were not»?', q: '', ops: ['weren’t', 'wern’t', 'wasn’t'], ok: ['weren’t'], frase: 'weren’t', porque: 'Se saca la o de <b>not</b> y va el apóstrofo: <b>weren’t</b>.' },

    { id: 'p1', punto: 'pregunta', tipo: 'elegir', es: '¿Estabas en casa?', q: '___ you at home?', ops: ['Were', 'Was', 'Did'], ok: ['Were'], frase: 'Were you at home?', porque: '<b>You</b> va con <b>were</b>, y en la pregunta va adelante.' },
    { id: 'p2', punto: 'pregunta', tipo: 'escribir', es: '¿Estaba enferma? No.', q: 'Was she sick? No, she ___.', ok: ['wasn’t', 'was not'], errs: { 'didn’t': 'La pregunta va con <b>was</b>, así que la respuesta también: <b>wasn’t</b>.', 'weren’t': '<b>She</b> va con <b>was</b>: <b>wasn’t</b>.', no: 'Falta el verbo: <b>No, she wasn’t.</b>', 'isn’t': 'La pregunta está en pasado: <b>wasn’t</b>.' }, frase: 'Was she sick? No, she wasn’t.', porque: 'La respuesta corta repite el verbo: <b>wasn’t</b>.' },
    { id: 'p3', punto: 'pregunta', tipo: 'ordenar', es: '¿Dónde estabas ayer?', ok: ['Where were you yesterday?'], frase: 'Where were you yesterday?', porque: '<b>Where</b>, después <b>were</b> y después <b>you</b>.' },
    { id: 'p4', punto: 'pregunta', tipo: 'elegir', es: '¿Fue difícil la prueba?', q: '', ops: ['Was the test difficult?', 'The test was difficult?', 'Did the test was difficult?'], ok: ['Was the test difficult?'], frase: 'Was the test difficult?', porque: 'En la pregunta, <b>was</b> va antes del sujeto.' },
    { id: 'p5', punto: 'pregunta', tipo: 'escribir', es: '¿Estabas cansado? Sí.', q: 'Were you tired? Yes, I ___.', ok: ['was'], errs: { were: 'Te preguntan con <b>you</b>, pero contestás con <b>I</b>: <b>I was</b>.', did: 'La pregunta va con <b>were</b>: la respuesta lleva <b>was</b>.', am: '<b>Am</b> es presente. Va <b>was</b>.' }, frase: 'Were you tired? Yes, I was.', porque: 'Contestás por vos: <b>I was</b>.' },
    { id: 'p6', punto: 'pregunta', tipo: 'elegir', es: '¿Llegaron tarde? Sí.', q: 'Were they late? ___', ops: ['Yes, they were.', 'Yes, they was.', 'Yes, they did.'], ok: ['Yes, they were.'], frase: 'Were they late? Yes, they were.', porque: '<b>They</b> va con <b>were</b>, en la pregunta y en la respuesta.' },

    { id: 'h1', punto: 'habia', tipo: 'elegir', es: 'Había un gato en el jardín.', q: '___ a cat in the garden.', ops: ['There was', 'There were', 'It was'], ok: ['There was'], frase: 'There was a cat in the garden.', porque: 'Un solo gato: <b>there was</b>.' },
    { id: 'h2', punto: 'habia', tipo: 'escribir', es: 'Había veinte personas en la reunión.', q: 'There ___ twenty people at the meeting.', ok: ['were'], errs: { was: '<b>People</b> son varias personas: <b>were</b>.', are: '<b>Are</b> es presente: «hay». Para «había» va <b>were</b>.', had: 'Es la traducción palabra por palabra. «Había» es <b>there were</b>.' }, frase: 'There were twenty people at the meeting.', porque: 'Son varias personas: <b>there were</b>.' },
    { id: 'h3', punto: 'habia', tipo: 'ordenar', es: '¿Había pileta en el hotel?', ok: ['Was there a pool at the hotel?'], frase: 'Was there a pool at the hotel?', porque: 'En la pregunta, <b>was</b> va antes de <b>there</b>.' },
    { id: 'h4', punto: 'habia', tipo: 'elegir', es: 'Había dos problemas.', q: '', ops: ['There were two problems.', 'There was two problems.', 'It had two problems.'], ok: ['There were two problems.'], frase: 'There were two problems.', porque: 'Dos problemas: <b>there were</b>.' },
    { id: 'h5', punto: 'habia', tipo: 'escribir', es: 'Hubo un error en el sistema.', q: '___ an error in the system.', ok: ['There was'], errs: { 'There were': 'Un solo error: <b>there was</b>.', 'It was': 'Para «hubo» o «había» va <b>there</b>: <b>There was</b>.', Was: 'Falta <b>there</b>: <b>There was</b>.', 'There is': '<b>There is</b> es presente. «Hubo» es <b>there was</b>.', 'Had': 'Es la traducción palabra por palabra. Va <b>There was</b>.' }, casi: { 'Their was': 'Casi: suena igual, pero se escribe <b>there</b>.' }, frase: 'There was an error in the system.', porque: 'Un solo error: <b>there was</b>.' },
    { id: 'h6', punto: 'habia', tipo: 'elegir', es: '¿Había mucha gente? Sí.', q: 'Were there many people? Yes, ___.', ops: ['there were', 'there was', 'they were'], ok: ['there were'], frase: 'Were there many people? Yes, there were.', porque: 'Se responde con <b>there</b> y el mismo verbo: <b>there were</b>.' },

    { id: 'b1', punto: 'nacer', tipo: 'elegir', es: 'Nací en Rosario.', q: 'I ___ in Rosario.', ops: ['was born', 'born', 'am born'], ok: ['was born'], frase: 'I was born in Rosario.', porque: '«Nacer» es <b>be born</b>: en pasado, <b>was born</b>.' },
    { id: 'b2', punto: 'nacer', tipo: 'escribir', es: '¿Dónde naciste?', q: 'Where ___ you born?', ok: ['were'], errs: { was: '<b>You</b> va siempre con <b>were</b>.', did: 'Con <b>born</b> no se usa <b>did</b>: <b>Where were you born?</b>', are: 'Nacer es algo del pasado: <b>were</b>.' }, frase: 'Where were you born?', porque: 'Es <b>be born</b> en pasado, y con <b>you</b> va <b>were</b>.' },
    { id: 'b3', punto: 'nacer', tipo: 'ordenar', es: 'Mi abuela nació en Italia.', ok: ['My grandma was born in Italy.'], frase: 'My grandma was born in Italy.', porque: '<b>Was born</b> y después <b>in</b> con el lugar.' },
    { id: 'b4', punto: 'nacer', tipo: 'elegir', es: 'Nació en 1985.', q: 'She was born ___ 1985.', ops: ['in', 'on', 'at'], ok: ['in'], frase: 'She was born in 1985.', porque: 'Con el año va <b>in</b>.' },
    { id: 'b5', punto: 'nacer', tipo: 'escribir', es: 'Mis hijos nacieron en Córdoba.', q: 'My children ___ in Córdoba.', ok: ['were born'], errs: { 'was born': 'Son varios: <b>were born</b>.', born: 'Falta <b>were</b>: «nacer» es <b>be born</b>.', borned: '<b>Born</b> no lleva -ed: <b>were born</b>.', 'are born': 'Es algo que ya pasó: <b>were born</b>.' }, casi: { 'were borned': 'Casi: <b>born</b> no lleva -ed.' }, frase: 'My children were born in Córdoba.', porque: 'Varios hijos: <b>were born</b>.' },
    { id: 'b6', punto: 'nacer', tipo: 'elegir', es: '¿Cuál está bien?', q: '', ops: ['He was born in May.', 'He born in May.', 'He is born in May.'], ok: ['He was born in May.'], frase: 'He was born in May.', porque: 'Para decir cuándo nació alguien va <b>was born</b>.' },

    { id: 't1', punto: 'tener', tipo: 'elegir', es: 'Teníamos hambre.', q: 'We ___ hungry.', ops: ['were', 'had', 'was'], ok: ['were'], frase: 'We were hungry.', porque: 'El hambre va con <b>be</b>, y con <b>we</b> es <b>were</b>.' },
    { id: 't2', punto: 'tener', tipo: 'escribir', es: 'Ayer hacía calor.', q: 'It ___ hot yesterday.', ok: ['was'], errs: { did: 'El clima va con <b>be</b>: <b>it was</b>.', made: 'Es la traducción palabra por palabra de «hacía». Va <b>was</b>.', had: 'El clima va con <b>be</b>: <b>it was</b>.', were: '<b>It</b> va con <b>was</b>.', is: '<b>Is</b> es presente. Con <b>yesterday</b> va <b>was</b>.' }, frase: 'It was hot yesterday.', porque: '«Hacía calor» es <b>it was hot</b>.' },
    { id: 't3', punto: 'tener', tipo: 'ordenar', es: 'Los chicos tenían miedo.', ok: ['The children were scared.'], frase: 'The children were scared.', porque: 'El miedo va con <b>be</b>: <b>were scared</b>.' },
    { id: 't4', punto: 'tener', tipo: 'elegir', es: 'Tenía sed.', q: 'I was ___.', ops: ['thirsty', 'thirty', 'hungry'], ok: ['thirsty'], frase: 'I was thirsty.', porque: '<b>Thirsty</b> es «con sed». <b>Thirty</b> es 30 y <b>hungry</b>, «con hambre».' },
    { id: 't5', punto: 'tener', tipo: 'escribir', es: 'Anoche hacía mucho frío.', q: 'It was very ___ last night.', ok: ['cold'], errs: { cool: '<b>Cool</b> es «fresco». Frío es <b>cold</b>.', hot: '<b>Hot</b> es «calor».', colder: '<b>Colder</b> es «más frío». Va <b>cold</b>.' }, frase: 'It was very cold last night.', porque: '«Hacía frío» es <b>it was cold</b>.' },
    { id: 't6', punto: 'tener', tipo: 'elegir', es: '¿Cuál significa «tenía miedo»?', q: '', ops: ['I was scared.', 'I had scared.', 'I had fear.'], ok: ['I was scared.'], frase: 'I was scared.', porque: 'El miedo va con <b>be</b>: <b>I was scared</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá dónde estabas el fin de semana y cómo fue.', modelo: 'I was at the beach on Saturday. It was great, but it was very hot.', trad: 'El sábado estaba en la playa. Estuvo genial, pero hacía mucho calor.', mirar: ['Con I, he, she e it va was.', '«Hacía calor» es it was hot.'] },
    { id: 'w2', es: 'Describí un lugar en el que estuviste: qué había.', modelo: 'There was a small hotel. There were two pools and there was a nice restaurant.', trad: 'Había un hotel chico. Había dos piletas y había un restaurante lindo.', mirar: ['There was con una cosa.', 'There were con varias.'] },
    { id: 'w3', es: 'Escribí dónde nació un personaje famoso que te guste.', modelo: 'Lionel Messi was born in Rosario in 1987.', trad: 'Lionel Messi nació en Rosario en 1987.', mirar: ['Nacer es be born: was born.', 'Con la ciudad y el año va in.'] },
  ],
  pron: `a:a all:ol am:am an:an ana:ána and:and are:ar at:at beach:bíich born:born but:bat cars:cars cat:cat children:chíldren classmates:clásmeits cold:cóuld córdoba:córdoba difficult:dífikalt error:érror fault:folt film:film first:ferst friends:frends
fun:fan garden:gárden good:gud grandma:grándma great:gréit happy:jápi he:ji her:jer here:jíer home:jóum hot:jot hotel:joutél hungry:jángri i:ái i'm:áim in:in is:is it:it italy:ítali last:last late:léit leo:líou lionel:láionel long:long
lot:lot many:méni may:méi meeting:míiting messi:mési my:mái nice:náis night:náit no:nóu of:ov office:ófis on:on parents:pérents park:park party:párti people:píipol pool:pul pools:puls printer:prínter problem:práblem problems:próblems
restaurant:réstorant rosario:rosário salta:sálta saturday:sáterdei scared:skérd she:shi sick:sik sister's:sísters small:smol son:san street:stríit sure:shur system:sístem test:test the:de there:der they:déi thirsty:zérsti tired:táierd
too:tu trip:trip tucumán:tucumán twenty:tuénti two:tu very:véri was:uós wasn't:uósent we:ui wedding:uéding week:uíik were:uér weren't:uérent where:uér with:uid yes:ies yesterday:iésterdei you:iu your:ior`,
};
