// Clase «did / didn’t». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A2-04 (oskarko, CC BY 4.0).
export default {
  id: 'A2-04',
  titulo: 'Did, didn’t: preguntar y negar en pasado', corto: 'did / didn’t',
  bajada: 'Vas a poder decir lo que no hiciste y preguntar qué hizo alguien, dónde y cuándo.',
  centro: { en: 'Did you go? No, I didn’t go.', es: '¿Fuiste? No, no fui.', texto: 'En pasado, el verbo de ayuda es <b>did</b>, igual para todas las personas. <b>Did</b> ya lleva el pasado, así que el verbo vuelve a su forma base: <b>went</b> pasa a <b>go</b>.' },
  ramas: [
    {
      punto: 'negar', titulo: 'Decir que no', resumen: 'Didn’t y el verbo base',
      texto: ['Para negar va <b>didn’t</b> (did not) antes del verbo, y el verbo vuelve a la forma base: worked → <b>didn’t work</b>, went → <b>didn’t go</b>.', 'Sirve igual para regulares e irregulares, y para todas las personas. Nunca van dos pasados juntos: <b>didn’t went</b> está mal.'],
      cabezas: ['Sí', 'No', 'Español'],
      tabla: [['I worked.', 'I didn’t work.', 'no trabajé'], ['She went.', 'She didn’t go.', 'no fue'], ['We saw it.', 'We didn’t see it.', 'no lo vimos'], ['It rained.', 'It didn’t rain.', 'no llovió']],
      frases: [['I didn’t watch TV yesterday.', 'Ayer no miré tele.'], ['He didn’t eat his lunch.', 'No comió su almuerzo.'], ['We didn’t go to the beach.', 'No fuimos a la playa.']],
      error: ['She didn’t went to work.', 'She didn’t go to work.'],
      guiada: { es: 'No compré pan.', q: 'I didn’t ___ bread.', frase: 'I didn’t buy bread.', ok: 'buy', ops: { bought: '<b>Didn’t</b> ya lleva el pasado: el verbo va en forma base.', buy: 'Después de <b>didn’t</b>, la forma base: <b>buy</b>.', buyed: 'Después de <b>didn’t</b> va la forma base, y además el pasado de buy es bought.' } },
    },
    {
      punto: 'pregunta', titulo: 'Preguntar', resumen: 'Did you…?',
      texto: ['La pregunta empieza con <b>Did</b>, sigue el sujeto y después el verbo en forma base: <b>Did you like the film?</b>', 'Sin <b>did</b> no es una pregunta correcta: <b>You went to the park?</b> pasa a <b>Did you go to the park?</b>'],
      frases: [['Did you like the film?', '¿Te gustó la película?'], ['Did Lucía call her mum?', '¿Lucía llamó a su mamá?'], ['Did they win the match?', '¿Ganaron el partido?']],
      error: ['Did you saw it?', 'Did you see it?'],
      guiada: { es: '¿Terminaste el informe?', q: '___ the report?', frase: 'Did you finish the report?', ok: 'Did you finish', ops: { 'You finished': 'Para preguntar hace falta <b>did</b> adelante.', 'Did you finish': '<b>Did</b>, el sujeto y el verbo en forma base.', 'Did you finished': 'Después de <b>did</b> el verbo va sin -ed.' } },
    },
    {
      punto: 'corta', titulo: 'Respuestas cortas', resumen: 'Yes, I did. No, I didn’t.',
      texto: ['Se contesta con <b>did</b> o <b>didn’t</b>, sin repetir el verbo: <b>Yes, I did.</b> / <b>No, I didn’t.</b>', 'Es igual para todas las personas: <b>Yes, she did.</b>, <b>No, they didn’t.</b>'],
      frases: [['Did you go? Yes, I did.', '¿Fuiste? Sí.'], ['Did it rain? No, it didn’t.', '¿Llovió? No.'], ['Did they call? Yes, they did.', '¿Llamaron? Sí.']],
      error: ['Did you go? Yes, I went.', 'Did you go? Yes, I did.'],
      guiada: { es: '¿Ella vino? No.', q: 'Did she come? No, she ___.', frase: 'Did she come? No, she didn’t.', ok: 'didn’t', ops: { 'didn’t': 'La respuesta corta repite <b>did</b>: <b>No, she didn’t.</b>', 'doesn’t': '<b>Doesn’t</b> es presente. La pregunta es con <b>did</b>.', 'didn’t come': 'Se entiende, pero la respuesta corta no repite el verbo.' } },
    },
    {
      punto: 'wh', titulo: 'Qué, dónde, cuándo', resumen: 'Where did you go?',
      texto: ['Para preguntar qué, dónde, cuándo o por qué, va primero la palabra de pregunta y después lo de siempre: <b>Where did you go?</b>', 'El orden es: palabra de pregunta, <b>did</b>, sujeto, verbo base. «¿Con quién?» es <b>Who … with?</b>, con <b>with</b> al final.'],
      cabezas: ['Palabra', 'Con did', 'Español'],
      tabla: [['What', 'What did…?', 'qué'], ['Where', 'Where did…?', 'dónde'], ['When', 'When did…?', 'cuándo'], ['Why', 'Why did…?', 'por qué'], ['How', 'How did…?', 'cómo']],
      frases: [['Where did you go on holiday?', '¿Adónde fuiste de vacaciones?'], ['What did you have for lunch?', '¿Qué almorzaste?'], ['Who did you go with?', '¿Con quién fuiste?']],
      error: ['Where you went?', 'Where did you go?'],
      guiada: { es: '¿Qué te dijo?', q: 'What ___ say?', frase: 'What did he say?', ok: 'did he', ops: { 'he did': 'En la pregunta, <b>did</b> va antes del sujeto.', 'did he': 'Palabra de pregunta, <b>did</b>, sujeto y verbo base.', 'he said': 'Para preguntar hace falta <b>did</b>, y el verbo va en forma base.' } },
    },
    {
      punto: 'hacer', titulo: 'Did y do juntos', resumen: 'Did you do…?',
      texto: ['<b>Do</b> también es un verbo común: «hacer». Por eso a veces aparece dos veces: <b>Did you do your homework?</b> El primero ayuda y el segundo es «hacer».', 'Con <b>have</b> pasa lo mismo: <b>Did you have fun?</b> En las dos, el verbo va en forma base: <b>do</b> y <b>have</b>, no <b>did</b> ni <b>had</b>.'],
      frases: [['Did you do the shopping?', '¿Hiciste las compras?'], ['I didn’t do anything at the weekend.', 'No hice nada el fin de semana.'], ['Did you have a good time?', '¿La pasaste bien?']],
      error: ['Did you did it?', 'Did you do it?'],
      guiada: { es: '¿La pasaste bien en la fiesta?', q: 'Did you ___ fun at the party?', frase: 'Did you have fun at the party?', ok: 'have', ops: { had: 'Después de <b>did</b>, la forma base: <b>have</b>.', have: '<b>Did</b> lleva el pasado; <b>have</b> va en forma base.', do: '«Pasarla bien» es <b>have fun</b>.' } },
    },
    {
      punto: 'be', titulo: '¿Did o was?', resumen: 'Was y were no usan did',
      texto: ['<b>Was</b> y <b>were</b> niegan y preguntan solos, como <b>am</b>, <b>is</b> y <b>are</b>: <b>I wasn’t</b>, <b>Were you…?</b>', '<b>Did</b> es para todos los demás verbos. No se mezclan: <b>Did you were…?</b> y <b>I didn’t was</b> están mal.'],
      frases: [['Were you at home? No, I wasn’t.', '¿Estabas en casa? No.'], ['Did you stay at home? No, I didn’t.', '¿Te quedaste en casa? No.'], ['The film wasn’t good.', 'La película no era buena.']],
      error: ['Did you were late?', 'Were you late?'],
      guiada: { es: '¿Estabas cansado?', q: '___ tired?', frase: 'Were you tired?', ok: 'Were you', ops: { 'Did you were': '<b>Were</b> pregunta solo, sin <b>did</b>.', 'Were you': 'Con <b>be</b> no hace falta <b>did</b>: <b>Were you…?</b>', 'Did you': 'Falta el verbo, y con «estar» va <b>were</b>: <b>Were you tired?</b>' } },
    },
  ],
  dialogo: {
    titulo: 'El cumpleaños de Juli', texto: 'Ema llama a Tomi el lunes.',
    lineas: [
      ['Ema', 'Did you go to Juli’s party on Saturday?', '¿Fuiste a la fiesta de Juli el sábado?', 'pregunta'],
      ['Tomi', 'No, I didn’t. I was sick.', 'No. Estaba enfermo.', 'corta'],
      ['Ema', 'Oh no! Were you at home all day?', '¡Uh, no! ¿Estuviste en casa todo el día?', 'be'],
      ['Tomi', 'Yes, and I didn’t eat anything.', 'Sí, y no comí nada.', 'negar'],
      ['Ema', 'What did you do?', '¿Qué hiciste?', 'hacer'],
      ['Tomi', 'I watched films. Who did you go with?', 'Miré películas. ¿Con quién fuiste?', 'wh'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'n1', punto: 'negar', tipo: 'elegir', es: 'No fui a trabajar.', q: 'I ___ to work.', ops: ['didn’t go', 'didn’t went', 'not went'], ok: ['didn’t go'], frase: 'I didn’t go to work.', porque: 'Después de <b>didn’t</b>, la forma base: <b>go</b>.' },
    { id: 'n2', punto: 'negar', tipo: 'escribir', es: 'Ella no llamó.', q: 'She ___ call.', ok: ['didn’t', 'did not'], errs: { 'doesn’t': '<b>Doesn’t</b> es presente. En pasado va <b>didn’t</b>.', 'don’t': '<b>Don’t</b> es presente. En pasado va <b>didn’t</b>.', 'wasn’t': 'Con otro verbo, como <b>call</b>, va <b>didn’t</b>.', no: 'En inglés hace falta el verbo de ayuda: <b>didn’t</b>.' }, casi: { "did'nt": 'Casi: el apóstrofo va donde falta la o, <b>didn’t</b>.' }, frase: 'She didn’t call.', porque: 'En pasado, para todas las personas: <b>didn’t</b>.' },
    { id: 'n3', punto: 'negar', tipo: 'ordenar', es: 'No miramos el partido.', ok: ['We didn’t watch the match.'], frase: 'We didn’t watch the match.', porque: '<b>Didn’t</b> y el verbo en forma base.' },
    { id: 'n4', punto: 'negar', tipo: 'elegir', es: 'No comió nada.', q: '', ops: ['He didn’t eat anything.', 'He didn’t ate anything.', 'He doesn’t ate anything.'], ok: ['He didn’t eat anything.'], frase: 'He didn’t eat anything.', porque: 'Nunca dos pasados juntos: <b>didn’t eat</b>.' },
    { id: 'n5', punto: 'negar', tipo: 'escribir', es: 'No vimos la película.', q: 'We didn’t ___ the film.', ok: ['see', 'watch'], errs: { saw: '<b>Didn’t</b> ya lleva el pasado: <b>see</b>.', seen: 'Después de <b>didn’t</b> va <b>see</b>.', watched: '<b>Didn’t</b> ya lleva el pasado: <b>watch</b>, sin -ed.' }, frase: 'We didn’t see the film.', porque: 'Después de <b>didn’t</b>, la forma base.' },
    { id: 'n6', punto: 'negar', tipo: 'elegir', es: 'Ayer no llovió.', q: 'It ___ yesterday.', ops: ['didn’t rain', 'didn’t rained', 'wasn’t rain'], ok: ['didn’t rain'], frase: 'It didn’t rain yesterday.', porque: '<b>Didn’t</b> más la forma base: <b>rain</b>.' },

    { id: 'p1', punto: 'pregunta', tipo: 'elegir', es: '¿Te gustó?', q: '___ you like it?', ops: ['Did', 'Do', 'Were'], ok: ['Did'], frase: 'Did you like it?', porque: 'En pasado la pregunta empieza con <b>Did</b>.' },
    { id: 'p2', punto: 'pregunta', tipo: 'escribir', es: '¿Viste a Leo?', q: 'Did you ___ Leo?', ok: ['see'], errs: { saw: 'Después de <b>did</b>, la forma base: <b>see</b>.', seen: 'Después de <b>did</b>, la forma base: <b>see</b>.', sees: 'Después de <b>did</b>, la forma base, sin -s.' }, casi: { meet: 'También se dice, pero «ver» es <b>see</b>.' }, frase: 'Did you see Leo?', porque: '<b>Did</b> lleva el pasado; el verbo, en forma base.' },
    { id: 'p3', punto: 'pregunta', tipo: 'ordenar', es: '¿Ganaron el partido?', ok: ['Did they win the match?'], frase: 'Did they win the match?', porque: '<b>Did</b>, el sujeto y el verbo base.' },
    { id: 'p4', punto: 'pregunta', tipo: 'elegir', es: '¿Llamó tu hermano?', q: '', ops: ['Did your brother call?', 'Did your brother called?', 'Your brother called did?'], ok: ['Did your brother call?'], frase: 'Did your brother call?', porque: 'Después de <b>did</b>, el verbo sin -ed.' },
    { id: 'p5', punto: 'pregunta', tipo: 'escribir', es: '¿Ella terminó el trabajo?', q: '___ she finish the work?', ok: ['Did'], errs: { Does: '<b>Does</b> es presente. En pasado va <b>Did</b>.', Was: 'Con otro verbo, como <b>finish</b>, va <b>Did</b>.', Do: '<b>Do</b> es presente. En pasado va <b>Did</b>.' }, frase: 'Did she finish the work?', porque: 'La pregunta en pasado empieza con <b>Did</b>.' },
    { id: 'p6', punto: 'pregunta', tipo: 'elegir', es: '¿Cuál pregunta está bien?', q: '', ops: ['Did you go to the park?', 'You went to the park?', 'Did you went to the park?'], ok: ['Did you go to the park?'], frase: 'Did you go to the park?', porque: 'Con <b>did</b> adelante y el verbo en forma base.' },

    { id: 'c1', punto: 'corta', tipo: 'elegir', es: '¿Fuiste? Sí.', q: 'Did you go? ___', ops: ['Yes, I did.', 'Yes, I went.', 'Yes, I do.'], ok: ['Yes, I did.'], frase: 'Did you go? Yes, I did.', porque: 'La respuesta corta repite <b>did</b>.' },
    { id: 'c2', punto: 'corta', tipo: 'escribir', es: '¿Llovió? No.', q: 'Did it rain? No, it ___.', ok: ['didn’t', 'did not'], errs: { 'doesn’t': '<b>Doesn’t</b> es presente: va <b>didn’t</b>.', 'wasn’t': 'La pregunta es con <b>did</b>: <b>didn’t</b>.', 'didn’t rain': 'Se entiende, pero la respuesta corta no repite el verbo.' }, casi: { "did'nt": 'Casi: el apóstrofo va donde falta la o, <b>didn’t</b>.' }, frase: 'Did it rain? No, it didn’t.', porque: 'Se contesta con <b>didn’t</b>, sin repetir el verbo.' },
    { id: 'c3', punto: 'corta', tipo: 'ordenar', es: '¿Llamaron? Sí.', ok: ['Did they call? Yes, they did.'], frase: 'Did they call? Yes, they did.', porque: 'La pregunta y la respuesta llevan <b>did</b>.' },
    { id: 'c4', punto: 'corta', tipo: 'elegir', es: '¿Te gustó la comida? No.', q: 'Did you like the food? ___', ops: ['No, I didn’t.', 'No, I don’t.', 'No, I wasn’t.'], ok: ['No, I didn’t.'], frase: 'Did you like the food? No, I didn’t.', porque: 'En pasado, <b>didn’t</b>.' },
    { id: 'c5', punto: 'corta', tipo: 'escribir', es: '¿Ana vino? Sí.', q: 'Did Ana come? Yes, she ___.', ok: ['did'], errs: { came: 'Se entiende, pero la respuesta corta usa <b>did</b>.', does: '<b>Does</b> es presente: <b>did</b>.', was: 'La pregunta es con <b>did</b>: <b>did</b>.' }, frase: 'Did Ana come? Yes, she did.', porque: 'Se responde con el verbo de ayuda: <b>did</b>.' },
    { id: 'c6', punto: 'corta', tipo: 'elegir', es: '¿Ustedes ganaron? Sí.', q: 'Did you win? ___', ops: ['Yes, we did.', 'Yes, you did.', 'Yes, we won did.'], ok: ['Yes, we did.'], frase: 'Did you win? Yes, we did.', porque: 'Si te preguntan a vos y a otros, contestás con <b>we</b>.' },

    { id: 'w1', punto: 'wh', tipo: 'elegir', es: '¿Adónde fuiste?', q: '', ops: ['Where did you go?', 'Where you went?', 'Where did you went?'], ok: ['Where did you go?'], frase: 'Where did you go?', porque: '<b>Where</b>, <b>did</b>, el sujeto y el verbo base.' },
    { id: 'w2', punto: 'wh', tipo: 'escribir', es: '¿Qué comiste?', q: 'What did you ___?', ok: ['eat', 'have'], errs: { ate: 'Después de <b>did</b>, la forma base: <b>eat</b>.', eated: 'Después de <b>did</b>, la forma base: <b>eat</b>.', eats: 'Después de <b>did</b>, la forma base, sin -s.' }, frase: 'What did you eat?', porque: 'Después de <b>did</b>, la forma base. <b>Have</b> también está bien.' },
    { id: 'w3', punto: 'wh', tipo: 'ordenar', es: '¿Cuándo empezó la reunión?', ok: ['When did the meeting start?'], frase: 'When did the meeting start?', porque: '<b>When</b>, <b>did</b>, el sujeto y <b>start</b>.' },
    { id: 'w4', punto: 'wh', tipo: 'elegir', es: '¿Con quién fuiste?', q: '', ops: ['Who did you go with?', 'With who you went?', 'Who you went with?'], ok: ['Who did you go with?'], frase: 'Who did you go with?', porque: '<b>Who</b> adelante, <b>with</b> al final y <b>did</b> en el medio.' },
    { id: 'w5', punto: 'wh', tipo: 'escribir', es: '¿Por qué llamaste?', q: '___ did you call?', ok: ['Why'], errs: { Because: '<b>Because</b> es «porque», para responder. Para preguntar va <b>Why</b>.', What: '<b>What</b> es «qué». «Por qué» es <b>Why</b>.', How: '<b>How</b> es «cómo». «Por qué» es <b>Why</b>.' }, frase: 'Why did you call?', porque: '«Por qué» es <b>Why</b>.' },
    { id: 'w6', punto: 'wh', tipo: 'elegir', es: '¿Cómo llegaste?', q: 'How ___ here?', ops: ['did you get', 'you got', 'did you got'], ok: ['did you get'], frase: 'How did you get here?', porque: '<b>Did</b>, el sujeto y <b>get</b> en forma base.' },

    { id: 'h1', punto: 'hacer', tipo: 'elegir', es: '¿Hiciste la tarea?', q: 'Did you ___ your homework?', ops: ['do', 'did', 'make'], ok: ['do'], frase: 'Did you do your homework?', porque: 'Después de <b>did</b> va <b>do</b>, «hacer», en forma base.' },
    { id: 'h2', punto: 'hacer', tipo: 'escribir', es: 'No hice nada.', q: 'I didn’t ___ anything.', ok: ['do'], errs: { did: '<b>Didn’t</b> ya lleva el pasado: <b>do</b>.', make: 'Con <b>anything</b> se dice <b>do</b>.', done: 'Después de <b>didn’t</b> va <b>do</b>.' }, frase: 'I didn’t do anything.', porque: '<b>Didn’t</b> más <b>do</b>.' },
    { id: 'h3', punto: 'hacer', tipo: 'ordenar', es: '¿La pasaste bien?', ok: ['Did you have a good time?'], frase: 'Did you have a good time?', porque: '<b>Did</b> y después <b>have</b>, no <b>had</b>.' },
    { id: 'h4', punto: 'hacer', tipo: 'elegir', es: '¿Qué hiciste ayer?', q: '', ops: ['What did you do yesterday?', 'What did you did yesterday?', 'What you did yesterday?'], ok: ['What did you do yesterday?'], frase: 'What did you do yesterday?', porque: '<b>Did</b> ayuda; <b>do</b> es «hacer», en forma base.' },
    { id: 'h5', punto: 'hacer', tipo: 'escribir', es: '¿Desayunaste?', q: 'Did you ___ breakfast?', ok: ['have', 'eat'], errs: { had: 'Después de <b>did</b>, la forma base: <b>have</b>.', take: 'Se dice <b>have breakfast</b>.', ate: 'Después de <b>did</b>, la forma base.' }, frase: 'Did you have breakfast?', porque: '«Desayunar» es <b>have breakfast</b>.' },
    { id: 'h6', punto: 'hacer', tipo: 'elegir', es: 'Ella no hizo las compras.', q: '', ops: ['She didn’t do the shopping.', 'She didn’t did the shopping.', 'She doesn’t did the shopping.'], ok: ['She didn’t do the shopping.'], frase: 'She didn’t do the shopping.', porque: '<b>Didn’t</b> más <b>do</b>.' },

    { id: 'b1', punto: 'be', tipo: 'elegir', es: '¿Estabas en casa?', q: '___ at home?', ops: ['Were you', 'Did you', 'Did you were'], ok: ['Were you'], frase: 'Were you at home?', porque: 'Con «estar» va <b>were</b>, sin <b>did</b>.' },
    { id: 'b2', punto: 'be', tipo: 'escribir', es: 'No estaba cansado.', q: 'I ___ tired.', ok: ['wasn’t', 'was not'], errs: { 'didn’t': '«Estar» es <b>be</b>: niega solo, <b>wasn’t</b>.', 'didn’t was': 'No se mezclan: <b>wasn’t</b>.', 'weren’t': 'Con <b>I</b> va <b>wasn’t</b>.' }, frase: 'I wasn’t tired.', porque: '<b>Was</b> niega solo: <b>wasn’t</b>.' },
    { id: 'b3', punto: 'be', tipo: 'ordenar', es: '¿Te quedaste en casa?', ok: ['Did you stay at home?'], frase: 'Did you stay at home?', porque: '<b>Stay</b> es otro verbo: va con <b>did</b>.' },
    { id: 'b4', punto: 'be', tipo: 'elegir', es: 'No fue a la fiesta.', q: 'She ___ to the party.', ops: ['didn’t go', 'wasn’t go', 'wasn’t went'], ok: ['didn’t go'], frase: 'She didn’t go to the party.', porque: '<b>Go</b> es otro verbo: <b>didn’t go</b>.' },
    { id: 'b5', punto: 'be', tipo: 'escribir', es: '¿Estaba buena la película?', q: '___ the film good?', ok: ['Was'], errs: { Did: 'Con «estar» o «ser» va <b>Was</b>, sin <b>did</b>.', Were: 'Una película: <b>Was</b>.', Is: '<b>Is</b> es presente.' }, frase: 'Was the film good?', porque: '<b>Was</b> pregunta solo.' },
    { id: 'b6', punto: 'be', tipo: 'elegir', es: '¿Cuál está bien?', q: '', ops: ['They weren’t late.', 'They didn’t were late.', 'They didn’t late.'], ok: ['They weren’t late.'], frase: 'They weren’t late.', porque: '<b>Were</b> niega solo: <b>weren’t</b>.' },
  ],
  escribir: [
    { id: 'x1', es: 'Contá dos cosas que no hiciste ayer.', modelo: 'I didn’t go to the gym and I didn’t cook dinner.', trad: 'No fui al gimnasio y no cociné la cena.', mirar: ['Didn’t y el verbo base.', 'Nunca didn’t went.'] },
    { id: 'x2', es: 'Escribí tres preguntas para saber cómo le fue a alguien el fin de semana.', modelo: 'Where did you go? Who did you go with? Did you have fun?', trad: '¿Adónde fuiste? ¿Con quién fuiste? ¿La pasaste bien?', mirar: ['Palabra de pregunta, did, sujeto y verbo base.', 'Who … with, con with al final.'] },
    { id: 'x3', es: 'Contestá con respuestas cortas: ¿llovió ayer? ¿trabajaste?', modelo: 'Did it rain yesterday? No, it didn’t. Did you work? Yes, I did.', trad: '¿Llovió ayer? No. ¿Trabajaste? Sí.', mirar: ['Yes, I did. / No, I didn’t.', 'Sin repetir el verbo.'] },
  ],
  pron: `a:a all:ol ana:ána and:and anything:énizing at:at beach:bíich bread:bred breakfast:brékfast brother:bráder buy:bái call:col come:cam cook:cuk day:déi did:did didn't:dídent dinner:díner do:du eat:íit film:film films:films finish:fínish
food:fud for:for fun:fan get:guet go:góu good:gud gym:dyim have:jav he:ji her:jer here:jíer his:jis holiday:jólidei home:jóum homework:jóumuerk how:jáu i:ái it:it juli's:yúlis late:léit leo:líou like:láik lucía:lusía lunch:lanch match:mach
meeting:míiting mum:mam no:nóu oh:óu on:on park:park party:párti rain:réin rained:réind report:ripórt saturday:sáterdei saw:so say:séi see:síi she:shi shopping:shóping sick:sik start:start stay:stéi the:de they:déi time:táim tired:táierd
to:tu tv:tiví was:uós wasn't:uósent watch:uóch watched:uócht we:ui weekend:uíikend went:uént were:uér weren't:uérent what:uát when:uén where:uér who:ju why:uái win:uín with:uid work:uérk worked:uérkt yes:ies yesterday:iésterdei you:iu
your:ior`,
};
