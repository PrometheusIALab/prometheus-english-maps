// Clase «segundo condicional». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B1-08 (oskarko, CC BY 4.0).
// Sobre was/were: Cambridge y Oxford aceptan «If I was» en el habla informal; «were» es la forma cuidada y la única en «If I were you».
export default {
  id: 'B1-08',
  titulo: 'Segundo condicional: si tuviera…', corto: 'if + pasado, would',
  bajada: 'Vas a poder imaginar situaciones que no son reales o casi seguro no van a pasar, y dar consejos.',
  centro: { en: 'If I had more time, I’d learn to play the guitar.', es: 'Si tuviera más tiempo, aprendería a tocar la guitarra.', texto: 'El <b>segundo condicional</b> es para algo <b>imaginario</b> o muy <b>poco probable</b>: <b>If</b> y el pasado, después <b>would</b> y el verbo.' },
  ramas: [
    {
      punto: 'que', titulo: '¿Qué es?', resumen: 'Si tuviera auto…',
      texto: ['Sirve para imaginar algo que <b>no es real ahora</b> o que <b>casi seguro no va a pasar</b>: <b>If I had a car, I’d drive to work</b> (pero no tengo auto).', 'En español usamos «si tuviera… iría». En inglés el pasado no habla del pasado: marca que es imaginario.'],
      frases: [['If I had a car, I’d drive to work.', 'Si tuviera auto, iría a trabajar en auto.'], ['If I won the lottery, I’d buy a house.', 'Si ganara la lotería, me compraría una casa.'], ['If she lived closer, we’d see her more.', 'Si viviera más cerca, la veríamos más.']],
      error: ['If I have a million dollars, I’d buy an island.', 'If I had a million dollars, I’d buy an island.'],
      guiada: { es: 'Si ganara la lotería, dejaría de trabajar.', q: 'If I won the lottery, I ___ working.', frase: 'If I won the lottery, I’d stop working.', ok: 'would stop', ops: { 'will stop': 'Es imaginario: <b>would</b>, no <b>will</b>.', 'would stop': 'Resultado imaginario: <b>would</b>.', stopped: 'En el resultado va <b>would</b> y la forma base.' } },
    },
    {
      punto: 'estructura', titulo: 'If y pasado, would', resumen: 'If I had…, I’d…',
      texto: ['Después de <b>if</b> va el <b>pasado simple</b>: <b>If I had…</b> Nunca <b>If I would have</b>.', 'En el resultado va <b>would</b> (contraído <b>’d</b>) y el verbo en forma base. También puede ir <b>could</b> (podría): <b>If I had time, I could help you.</b>'],
      frases: [['If I had money, I’d buy it.', 'Si tuviera plata, lo compraría.'], ['If we had a garden, we’d get a dog.', 'Si tuviéramos jardín, tendríamos un perro.'], ['If I spoke French, I could work in Paris.', 'Si hablara francés, podría trabajar en París.']],
      error: ['If I would have money, I’d buy it.', 'If I had money, I’d buy it.'],
      guiada: { es: 'Si tuviéramos jardín, tendríamos un perro.', q: 'If we ___ a garden, we’d get a dog.', frase: 'If we had a garden, we’d get a dog.', ok: 'had', ops: { have: 'Imaginario: después de <b>if</b> va el pasado, <b>had</b>.', had: '<b>If</b> y el pasado: <b>had</b>.', 'would have': 'Después de <b>if</b> nunca va <b>would</b>.' } },
    },
    {
      punto: 'were', titulo: 'Were con todos', resumen: 'If I were taller…',
      texto: ['Con <b>be</b>, la forma cuidada es <b>were</b> para todas las personas: <b>If I were taller…</b>, <b>If she were here…</b>', 'Al hablar mucha gente dice <b>If I was</b>, y los diccionarios lo aceptan como informal. <b>Were</b> nunca está mal.'],
      frases: [['If I were taller, I’d play basketball.', 'Si fuera más alto, jugaría al básquet.'], ['If she were here, she’d know what to do.', 'Si ella estuviera acá, sabría qué hacer.'], ['If it were cheaper, I’d buy it.', 'Si fuera más barato, lo compraría.']],
      error: ['If I am rich, I’d travel.', 'If I were rich, I’d travel.'],
      guiada: { es: 'Si fuera rico, viajaría por el mundo.', q: 'If I ___ rich, I’d travel the world.', frase: 'If I were rich, I’d travel the world.', ok: 'were', ops: { am: 'Es imaginario: pasado, <b>were</b>.', were: 'Forma cuidada para todos: <b>were</b>.', 'would be': 'Después de <b>if</b> no va <b>would</b>.' } },
    },
    {
      punto: 'consejo', titulo: 'If I were you', resumen: 'Yo que vos…',
      texto: ['<b>If I were you</b> es «yo que vos» o «yo en tu lugar», y sirve para <b>dar consejos</b>: <b>If I were you, I’d see a doctor.</b>', 'En esta frase siempre va <b>were</b>. Puede ir al final: <b>I wouldn’t buy it if I were you.</b>'],
      frases: [['If I were you, I’d see a doctor.', 'Yo que vos, iría al médico.'], ['I wouldn’t buy it if I were you.', 'Yo en tu lugar no lo compraría.'], ['If I were you, I’d say sorry.', 'Yo que vos, le pediría perdón.']],
      error: ['If I am you, I’d go.', 'If I were you, I’d go.'],
      guiada: { es: 'Yo que vos, le pediría perdón.', q: 'If I ___ you, I’d say sorry.', frase: 'If I were you, I’d say sorry.', ok: 'were', ops: { was: 'En <b>If I were you</b> siempre va <b>were</b>.', were: '<b>If I were you</b>: yo que vos.', am: 'Va <b>were</b>: <b>If I were you</b>.' } },
    },
    {
      punto: 'negpreg', titulo: 'Negar y preguntar', resumen: 'didn’t, wouldn’t, What would you do…?',
      texto: ['Para negar: <b>didn’t</b> en la condición y <b>wouldn’t</b> en el resultado: <b>If I didn’t work, I’d travel more.</b> <b>I wouldn’t go.</b>', 'Para preguntar: <b>What would you do if you won?</b> (¿qué harías si ganaras?).'],
      frases: [['If I didn’t work, I’d travel more.', 'Si no trabajara, viajaría más.'], ['I wouldn’t go if I were you.', 'Yo en tu lugar no iría.'], ['What would you do if you won?', '¿Qué harías si ganaras?']],
      error: ['What will you do if you won?', 'What would you do if you won?'],
      guiada: { es: '¿Qué harías si perdieras el celular?', q: 'What ___ you do if you lost your phone?', frase: 'What would you do if you lost your phone?', ok: 'would', ops: { will: 'Imaginario: <b>would</b>.', would: '<b>What would you do…?</b>', did: 'Se pregunta por el resultado con <b>would</b>.' } },
    },
    {
      punto: 'cual', titulo: '¿Primero o segundo?', resumen: 'If I have… / If I had…',
      texto: ['El <b>primero</b> es para algo <b>posible</b>: <b>If I have time, I’ll help you</b> (puede ser que tenga).', 'El <b>segundo</b> es para algo <b>imaginario</b> o poco probable: <b>If I had time, I’d help you</b> (pero no tengo). Elegís según cómo lo ves.'],
      frases: [['If I have time tomorrow, I’ll call you.', 'Si mañana tengo tiempo, te llamo.'], ['If I had time, I’d call you more.', 'Si tuviera tiempo, te llamaría más.'], ['If it’s sunny, we’ll go to the beach.', 'Si hay sol, vamos a la playa.']],
      error: ['If I had time, I’ll help you.', 'If I had time, I’d help you.'],
      guiada: { es: 'Si fuera presidente, bajaría los impuestos (no lo soy).', q: 'If I were president, I ___ taxes.', frase: 'If I were president, I’d lower taxes.', ok: 'would lower', ops: { 'will lower': 'Es imaginario: <b>would</b>.', 'would lower': 'Segundo condicional: <b>would</b>.', lower: 'Va <b>would</b> en el resultado.' } },
    },
  ],
  dialogo: {
    titulo: '¿Qué harías?', texto: 'En un viaje largo en auto, Rocío y Nico juegan a imaginar.',
    lineas: [
      ['Rocío', 'What would you do if you won the lottery?', '¿Qué harías si ganaras la lotería?', 'negpreg'],
      ['Nico', 'If I won, I’d buy a house by the sea.', 'Si ganara, me compraría una casa frente al mar.', 'que'],
      ['Rocío', 'If I had a house by the sea, I’d never work again!', '¡Si tuviera una casa frente al mar, no trabajaría nunca más!', 'estructura'],
      ['Nico', 'If I were you, I’d keep working a bit.', 'Yo que vos, seguiría trabajando un poco.', 'consejo'],
      ['Rocío', 'Maybe. If I were rich, I’d travel more.', 'Puede ser. Si fuera rica, viajaría más.', 'were'],
      ['Nico', 'Well, if we have time this summer, we’ll go to the coast.', 'Bueno, si tenemos tiempo este verano, vamos a la costa.', 'cual'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'q1', punto: 'que', tipo: 'elegir', es: 'Si tuviera auto, iría a trabajar en auto.', q: '', ops: ['If I had a car, I’d drive to work.', 'If I have a car, I’d drive to work.', 'If I would have a car, I’d drive to work.'], ok: ['If I had a car, I’d drive to work.'], frase: 'If I had a car, I’d drive to work.', porque: '<b>If</b> y pasado, <b>would</b> en el resultado.' },
    { id: 'q2', punto: 'que', tipo: 'escribir', es: 'Si ganara la lotería, me compraría una casa.', q: 'If I won the lottery, I ___ buy a house.', ok: ['would'], errs: { will: 'Es imaginario: <b>would</b>.' }, frase: 'If I won the lottery, I would buy a house.', porque: 'Resultado: <b>would</b>.' },
    { id: 'q3', punto: 'que', tipo: 'ordenar', es: 'Si viviera más cerca, la veríamos más.', ok: ['If she lived closer, we’d see her more.'], frase: 'If she lived closer, we’d see her more.', porque: 'Imaginario: pasado y <b>would</b>.' },
    { id: 'q4', punto: 'que', tipo: 'elegir', es: '«If I had a car…» ¿Tiene auto?', q: '', ops: ['No, es imaginario.', 'Sí, tenía antes.', 'Sí, tiene ahora.'], ok: ['No, es imaginario.'], frase: 'If I had a car', porque: 'El pasado marca algo imaginario.' },
    { id: 'q5', punto: 'que', tipo: 'escribir', es: 'Si ganara la lotería, dejaría de trabajar.', q: 'If I ___ the lottery, I’d stop working.', ok: ['won'], errs: { win: 'Imaginario: pasado, <b>won</b>.', 'would win': 'Después de <b>if</b> no va <b>would</b>.', winned: '<b>Win</b> es irregular: <b>won</b>.' }, frase: 'If I won the lottery, I’d stop working.', porque: '<b>If I won</b>.' },
    { id: 'q6', punto: 'que', tipo: 'elegir', es: '¿Para qué sirve el segundo condicional?', q: '', ops: ['Para algo imaginario o poco probable.', 'Para algo que seguro pasa.', 'Para algo que ya pasó.'], ok: ['Para algo imaginario o poco probable.'], frase: 'If I won the lottery', porque: 'Situaciones imaginarias.' },

    { id: 'e1', punto: 'estructura', tipo: 'elegir', es: 'Si tuviera plata, lo compraría.', q: '', ops: ['If I had money, I’d buy it.', 'If I would have money, I’d buy it.', 'If I had money, I’ll buy it.'], ok: ['If I had money, I’d buy it.'], frase: 'If I had money, I’d buy it.', porque: '<b>If</b> y pasado; nunca <b>would</b> después de <b>if</b>.' },
    { id: 'e2', punto: 'estructura', tipo: 'escribir', es: 'Si tuviéramos jardín, tendríamos un perro.', q: 'If we ___ a garden, we’d get a dog.', ok: ['had'], errs: { have: 'Imaginario: pasado, <b>had</b>.', 'would have': 'Después de <b>if</b> no va <b>would</b>.' }, frase: 'If we had a garden, we’d get a dog.', porque: '<b>If we had</b>.' },
    { id: 'e3', punto: 'estructura', tipo: 'ordenar', es: 'Si hablara francés, podría trabajar en París.', ok: ['If I spoke French, I could work in Paris.'], frase: 'If I spoke French, I could work in Paris.', porque: '<b>Could</b>: podría.' },
    { id: 'e4', punto: 'estructura', tipo: 'escribir', es: 'Si ella tuviera tiempo, nos ayudaría.', q: 'If she had time, she ___ help us.', ok: ['would', 'could'], errs: { will: 'Es imaginario: <b>would</b>.' }, frase: 'If she had time, she would help us.', porque: 'Resultado: <b>would</b>.' },
    { id: 'e5', punto: 'estructura', tipo: 'elegir', es: 'Si supiera la respuesta, te la diría.', q: 'If I ___ the answer, I’d tell you.', ops: ['knew', 'know', 'would know'], ok: ['knew'], frase: 'If I knew the answer, I’d tell you.', porque: 'Pasado de <b>know</b>: <b>knew</b>.' },
    { id: 'e6', punto: 'estructura', tipo: 'elegir', es: '¿Qué es «’d» en «I’d buy it»?', q: '', ops: ['would', 'did', 'do'], ok: ['would'], frase: 'I’d buy it.', porque: '<b>’d</b> con un verbo en forma base es <b>would</b>.' },

    { id: 'r1', punto: 'were', tipo: 'elegir', es: 'Si fuera más alto, jugaría al básquet.', q: 'If I ___ taller, I’d play basketball.', ops: ['were', 'am', 'would be'], ok: ['were'], frase: 'If I were taller, I’d play basketball.', porque: '<b>Were</b>, forma cuidada para todos.' },
    { id: 'r2', punto: 'were', tipo: 'escribir', es: 'Si ella estuviera acá, sabría qué hacer.', q: 'If she ___ here, she’d know what to do.', ok: ['were', 'was'], errs: { is: 'Imaginario: pasado, <b>were</b>.', 'would be': 'Después de <b>if</b> no va <b>would</b>.' }, frase: 'If she were here, she’d know what to do.', porque: '<b>Were</b> (o <b>was</b> al hablar).' },
    { id: 'r3', punto: 'were', tipo: 'ordenar', es: 'Si fuera más barato, lo compraría.', ok: ['If it were cheaper, I’d buy it.'], frase: 'If it were cheaper, I’d buy it.', porque: '<b>If it were</b>.' },
    { id: 'r4', punto: 'were', tipo: 'escribir', es: 'Si fuera rico, viajaría por el mundo.', q: 'If I ___ rich, I’d travel the world.', ok: ['were', 'was'], errs: { am: 'Imaginario: pasado, <b>were</b>.' }, frase: 'If I were rich, I’d travel the world.', porque: '<b>If I were</b>.' },
    { id: 'r5', punto: 'were', tipo: 'elegir', es: '¿Está bien «If I was rich» al hablar?', q: '', ops: ['Sí, es informal; «were» es la forma cuidada.', 'No, nunca se dice.', 'Solo en preguntas.'], ok: ['Sí, es informal; «were» es la forma cuidada.'], frase: 'If I were rich', porque: 'Los dos se usan; <b>were</b> nunca está mal.' },
    { id: 'r6', punto: 'were', tipo: 'elegir', es: 'Si estuviéramos de vacaciones, estaríamos en la playa.', q: 'If we ___ on holiday, we’d be at the beach.', ops: ['were', 'are', 'would be'], ok: ['were'], frase: 'If we were on holiday, we’d be at the beach.', porque: 'Con <b>we</b> también <b>were</b>.' },

    { id: 'c1', punto: 'consejo', tipo: 'elegir', es: 'Yo que vos, iría al médico.', q: '', ops: ['If I were you, I’d see a doctor.', 'If I am you, I’ll see a doctor.', 'If I would be you, I’d see a doctor.'], ok: ['If I were you, I’d see a doctor.'], frase: 'If I were you, I’d see a doctor.', porque: 'Consejo: <b>If I were you</b>.' },
    { id: 'c2', punto: 'consejo', tipo: 'escribir', es: 'Yo que vos, le pediría perdón.', q: 'If I ___ you, I’d say sorry.', ok: ['were'], errs: { was: 'En <b>If I were you</b> siempre va <b>were</b>.', am: 'Va <b>were</b>.' }, frase: 'If I were you, I’d say sorry.', porque: 'Siempre <b>were</b>.' },
    { id: 'c3', punto: 'consejo', tipo: 'ordenar', es: 'Yo en tu lugar no lo compraría.', ok: ['I wouldn’t buy it if I were you.'], frase: 'I wouldn’t buy it if I were you.', porque: '<b>If I were you</b> al final.' },
    { id: 'c4', punto: 'consejo', tipo: 'escribir', es: 'Yo que vos, buscaría otro trabajo.', q: 'If I were you, I’d ___ for another job.', ok: ['look'], errs: { search: 'Se dice <b>look for</b> o <b>search for</b>; acá va <b>look</b>.', looking: 'Después de <b>’d</b>, la forma base.' }, frase: 'If I were you, I’d look for another job.', porque: '<b>Look for</b>: buscar.' },
    { id: 'c5', punto: 'consejo', tipo: 'elegir', es: '¿Para qué sirve «If I were you»?', q: '', ops: ['Para dar un consejo.', 'Para contar algo del pasado.', 'Para pedir permiso.'], ok: ['Para dar un consejo.'], frase: 'If I were you', porque: '«Yo que vos».' },
    { id: 'c6', punto: 'consejo', tipo: 'elegir', es: 'Yo que vos, no manejaría con este tiempo.', q: 'If I were you, I ___ in this weather.', ops: ['wouldn’t drive', 'won’t drive', 'didn’t drive'], ok: ['wouldn’t drive'], frase: 'If I were you, I wouldn’t drive in this weather.', porque: 'Consejo negativo: <b>wouldn’t</b>.' },

    { id: 'n1', punto: 'negpreg', tipo: 'elegir', es: 'Si no trabajara, viajaría más.', q: 'If I ___ work, I’d travel more.', ops: ['didn’t', 'don’t', 'wouldn’t'], ok: ['didn’t'], frase: 'If I didn’t work, I’d travel more.', porque: 'Pasado negativo: <b>didn’t</b>.' },
    { id: 'n2', punto: 'negpreg', tipo: 'escribir', es: 'Yo en tu lugar no iría.', q: 'I ___ go if I were you.', ok: ['wouldn’t', 'would not'], errs: { 'won’t': 'Es imaginario: <b>wouldn’t</b>.', 'didn’t': 'En el resultado: <b>wouldn’t</b>.' }, frase: 'I wouldn’t go if I were you.', porque: '<b>Wouldn’t</b>.' },
    { id: 'n3', punto: 'negpreg', tipo: 'ordenar', es: '¿Qué harías si ganaras?', ok: ['What would you do if you won?'], frase: 'What would you do if you won?', porque: '<b>What would you do</b>.' },
    { id: 'n4', punto: 'negpreg', tipo: 'escribir', es: '¿Qué harías si perdieras el celular?', q: 'What would you do if you ___ your phone?', ok: ['lost'], errs: { lose: 'Imaginario: pasado, <b>lost</b>.', losed: '<b>Lose</b> es irregular: <b>lost</b>.' }, frase: 'What would you do if you lost your phone?', porque: '<b>If you lost</b>.' },
    { id: 'n5', punto: 'negpreg', tipo: 'elegir', es: '¿Vivirías en otro país?', q: '', ops: ['Would you live in another country?', 'Will you lived in another country?', 'Did you would live in another country?'], ok: ['Would you live in another country?'], frase: 'Would you live in another country?', porque: '<b>Would</b> adelante y la forma base.' },
    { id: 'n6', punto: 'negpreg', tipo: 'elegir', es: '¿Vivirías en otro país? Sí.', q: 'Would you live in another country? ___', ops: ['Yes, I would.', 'Yes, I will.', 'Yes, I’d.'], ok: ['Yes, I would.'], frase: 'Would you live in another country? Yes, I would.', porque: 'Respuesta corta sin contraer: <b>I would</b>.' },

    { id: 'k1', punto: 'cual', tipo: 'elegir', es: 'Si mañana tengo tiempo, te llamo (es posible).', q: '', ops: ['If I have time tomorrow, I’ll call you.', 'If I had time tomorrow, I’ll call you.', 'If I have time tomorrow, I’d called you.'], ok: ['If I have time tomorrow, I’ll call you.'], frase: 'If I have time tomorrow, I’ll call you.', porque: 'Posible: primer condicional.' },
    { id: 'k2', punto: 'cual', tipo: 'elegir', es: 'Si tuviera tiempo, te llamaría más (pero no tengo).', q: '', ops: ['If I had time, I’d call you more.', 'If I have time, I’d call you more.', 'If I had time, I’ll call you more.'], ok: ['If I had time, I’d call you more.'], frase: 'If I had time, I’d call you more.', porque: 'Imaginario: segundo condicional.' },
    { id: 'k3', punto: 'cual', tipo: 'ordenar', es: 'Si hay sol, vamos a la playa.', ok: ['If it’s sunny, we’ll go to the beach.'], frase: 'If it’s sunny, we’ll go to the beach.', porque: 'Posible: <b>will</b>.' },
    { id: 'k4', punto: 'cual', tipo: 'escribir', es: 'Si fuera presidente, bajaría los impuestos.', q: 'If I were president, I ___ lower taxes.', ok: ['would'], errs: { will: 'Imaginario: <b>would</b>.' }, frase: 'If I were president, I would lower taxes.', porque: 'Imaginario: <b>would</b>.' },
    { id: 'k5', punto: 'cual', tipo: 'escribir', es: 'Si apruebo el examen, festejo (es posible).', q: 'If I pass the exam, I ___ celebrate.', ok: ['will'], errs: { would: 'Es posible: primer condicional, <b>will</b>.' }, frase: 'If I pass the exam, I will celebrate.', porque: 'Posible: <b>will</b>.' },
    { id: 'k6', punto: 'cual', tipo: 'elegir', es: '¿Qué decide entre primero y segundo condicional?', q: '', ops: ['Si lo ves posible o imaginario.', 'Si el verbo es regular.', 'Si la frase es larga.'], ok: ['Si lo ves posible o imaginario.'], frase: 'If I have / If I had', porque: 'Depende de cómo lo ves.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá qué harías si ganaras la lotería.', modelo: 'If I won the lottery, I’d buy a house for my mum.', trad: 'Si ganara la lotería, le compraría una casa a mi mamá.', mirar: ['If y pasado.', 'Would y la forma base.'] },
    { id: 'w2', es: 'Dale un consejo a alguien.', modelo: 'If I were you, I’d take a break.', trad: 'Yo que vos, me tomaría un descanso.', mirar: ['If I were you, siempre were.'] },
    { id: 'w3', es: 'Contá algo que cambiaría si tuvieras más tiempo.', modelo: 'If I had more time, I’d go to the gym every day.', trad: 'Si tuviera más tiempo, iría al gimnasio todos los días.', mirar: ['Had, no have.'] },
  ],
  pron: `a:a again:aguén another:anáder answer:ánser at:at basketball:básketbol be:bi beach:bíich bit:bit break:bréik buy:bái by:bái call:col car:car celebrate:sélebreit cheaper:chíiper closer:klóuser coast:kóust could:kud country:cántri day:déi
didn't:dídent do:du doctor:dóctor dog:dog drive:dráiv every:évri exam:igsám for:for french:french garden:gárden get:guet go:góu guitar:guitár gym:dyim had:jad have:jav help:jelp her:jer here:jíer holiday:jólidei house:jáus i:ái i'd:áid
i'll:áil if:if in:in it:it it's:its job:dyab keep:kiip knew:niu know:nóu learn:lern live:liv lived:livd look:luk lost:lost lottery:lóteri lower:lóuer maybe:méibi money:máni more:mor mum:mam my:mái never:néver on:on paris:páris pass:pas
phone:fóun play:pléi president:président rich:rich say:séi sea:sii see:síi she:shi she'd:shid sorry:sóri spoke:spóuk stop:stop summer:sámer sunny:sáni take:téik taller:tóler taxes:táksis tell:tel the:de this:dis time:táim to:tu tomorrow:tumórou
travel:trável us:as we:ui we'd:uid we'll:uil weather:uéder well:uél were:uér what:uát will:uíl won:uán work:uérk working:uérking world:uérld would:uud wouldn't:uúdent yes:ies you:iu your:ior`,
};
