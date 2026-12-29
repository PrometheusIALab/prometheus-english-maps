// Clase «conectores». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B2-10 (oskarko, CC BY 4.0).
export default {
  id: 'B2-10',
  titulo: 'Conectores: although, despite, however', corto: 'conectores',
  bajada: 'Vas a poder unir ideas de contraste, resultado y finalidad, y saber qué va detrás de cada conector.',
  centro: { en: 'Although it was raining, we went out. Despite the rain, we had fun.', es: 'Aunque llovía, salimos. A pesar de la lluvia, la pasamos bien.', texto: 'Los <b>conectores</b> unen ideas. Lo importante es <b>qué va detrás</b>: una frase con verbo, un nombre o un infinitivo.' },
  ramas: [
    {
      punto: 'aunque', titulo: 'Aunque: although', resumen: 'Although it was late…',
      texto: ['<b>Although</b>, <b>though</b> y <b>even though</b> significan «aunque» y van seguidos de una <b>frase completa</b>: sujeto y verbo.', '<b>Although it was late, we stayed.</b> <b>Even though</b> es más enfático: <b>Even though I studied, I failed.</b>'],
      frases: [['Although it was late, we stayed.', 'Aunque era tarde, nos quedamos.'], ['Even though I studied, I failed the exam.', 'Aunque estudié, reprobé el examen.'], ['I went to work, though I felt ill.', 'Fui a trabajar, aunque me sentía mal.']],
      error: ['Although the rain, we went out.', 'Although it was raining, we went out.'],
      guiada: { es: 'Aunque estaba cansada, terminó el informe.', q: '___ she was tired, she finished the report.', frase: 'Although she was tired, she finished the report.', ok: 'Although', ops: { Although: 'Va una frase con verbo: <b>although</b>.', Despite: '<b>Despite</b> va con un nombre o -ing, no con frase.', However: '<b>However</b> empieza una oración nueva.' } },
    },
    {
      punto: 'despite', titulo: 'A pesar de: despite', resumen: 'Despite the rain…',
      texto: ['<b>Despite</b> e <b>in spite of</b> significan «a pesar de» y van seguidos de un <b>nombre</b> o de un verbo con <b>-ing</b>.', '<b>Despite the rain, we went out.</b> <b>In spite of being tired, she kept working.</b> Se dice <b>despite</b>, nunca <b>despite of</b>.'],
      frases: [['Despite the rain, we went out.', 'A pesar de la lluvia, salimos.'], ['In spite of being tired, she kept working.', 'A pesar de estar cansada, siguió trabajando.'], ['We arrived on time despite the traffic.', 'Llegamos a tiempo a pesar del tránsito.']],
      error: ['Despite of the rain, we went out.', 'Despite the rain, we went out.'],
      guiada: { es: 'A pesar del tránsito, llegamos a tiempo.', q: '___ the traffic, we arrived on time.', frase: 'Despite the traffic, we arrived on time.', ok: 'Despite', ops: { Despite: 'Va un nombre: <b>despite</b>.', Although: '<b>Although</b> necesita una frase con verbo.', 'Despite of': 'No existe <b>despite of</b>.' } },
    },
    {
      punto: 'however', titulo: 'Sin embargo: however', resumen: 'It’s cheap. However, …',
      texto: ['<b>However</b> significa «sin embargo» y <b>empieza una oración nueva</b>: punto (o punto y coma) antes y coma después.', '<b>It’s cheap. However, it isn’t very good.</b> No une dos frases con una coma sola.'],
      frases: [['It’s cheap. However, it isn’t very good.', 'Es barato. Sin embargo, no es muy bueno.'], ['The hotel was nice. However, the food was awful.', 'El hotel era lindo. Sin embargo, la comida era horrible.'], ['I wanted to go; however, I had to work.', 'Quería ir; sin embargo, tenía que trabajar.']],
      error: ['It’s cheap, however it isn’t good.', 'It’s cheap. However, it isn’t good.'],
      guiada: { es: 'El plan es bueno. Sin embargo, es caro.', q: 'The plan is good. ___, it’s expensive.', frase: 'The plan is good. However, it’s expensive.', ok: 'However', ops: { However: 'Oración nueva y coma: <b>However,</b>.', Although: '<b>Although</b> no va solo con coma al principio.', Despite: '<b>Despite</b> necesita un nombre.' } },
    },
    {
      punto: 'whereas', titulo: 'Mientras que: whereas', resumen: 'I love tea, whereas Ana…',
      texto: ['<b>Whereas</b> y <b>while</b> comparan <b>dos cosas opuestas</b>: «mientras que».', '<b>I love tea, whereas Ana prefers coffee.</b> <b>While</b> también sirve, pero puede significar «mientras» de tiempo.'],
      frases: [['I love tea, whereas Ana prefers coffee.', 'A mí me encanta el té, mientras que Ana prefiere el café.'], ['My brother is tall, while I’m quite short.', 'Mi hermano es alto, mientras que yo soy bastante bajo.'], ['Some people work at night, whereas others prefer mornings.', 'Algunos trabajan de noche, mientras que otros prefieren la mañana.']],
      error: ['I like cats, however Ana prefers dogs.', 'I like cats, whereas Ana prefers dogs.'],
      guiada: { es: 'A mí me gustan los gatos, mientras que Ana prefiere los perros.', q: 'I like cats, ___ Ana prefers dogs.', frase: 'I like cats, whereas Ana prefers dogs.', ok: 'whereas', ops: { whereas: 'Compara dos cosas opuestas.', however: '<b>However</b> empieza una oración nueva.', despite: '<b>Despite</b> va con un nombre.' } },
    },
    {
      punto: 'therefore', titulo: 'Resultado: therefore', resumen: 'He was ill. Therefore, …',
      texto: ['<b>Therefore</b> significa «por lo tanto» y es <b>formal</b>. Como <b>however</b>, suele empezar una oración nueva con coma después.', '<b>He was ill. Therefore, he stayed at home.</b> En el habla diaria se usa más <b>so</b>: <b>He was ill, so he stayed at home.</b>'],
      frases: [['He was ill. Therefore, he stayed at home.', 'Estaba enfermo. Por lo tanto, se quedó en casa.'], ['He was ill, so he stayed at home.', 'Estaba enfermo, así que se quedó en casa.'], ['The tickets sold out. Therefore, the concert was moved.', 'Se agotaron las entradas. Por lo tanto, se cambió el lugar del concierto.']],
      error: ['He was ill, therefore stayed at home.', 'He was ill. Therefore, he stayed at home.'],
      guiada: { es: 'Llovía, así que nos quedamos adentro.', q: 'It was raining, ___ we stayed inside.', frase: 'It was raining, so we stayed inside.', ok: 'so', ops: { so: 'Resultado, en el habla diaria: <b>so</b>.', because: '<b>Because</b> da la causa, no el resultado.', although: '<b>Although</b> es contraste.' } },
    },
    {
      punto: 'para', titulo: 'Finalidad: para', resumen: 'to, in order to, so that',
      texto: ['Para decir «para» (finalidad): <b>to</b>, <b>in order to</b> o <b>so as to</b> y el verbo en <b>infinitivo</b>. <b>I came to help.</b> Nunca <b>for to</b>.', 'Si cambia el sujeto, <b>so that</b> con sujeto y <b>can</b> o <b>could</b>: <b>Speak up so that everyone can hear you.</b>'],
      frases: [['I came to help you.', 'Vine para ayudarte.'], ['She saved money in order to travel.', 'Ahorró plata para viajar.'], ['Speak up so that everyone can hear you.', 'Hablá más fuerte para que todos te escuchen.']],
      error: ['I came for to help you.', 'I came to help you.'],
      guiada: { es: 'Hablá más fuerte para que todos te escuchen.', q: 'Speak up ___ everyone can hear you.', frase: 'Speak up so that everyone can hear you.', ok: 'so that', ops: { 'so that': 'Cambia el sujeto: <b>so that</b>.', 'in order to': 'Después de <b>to</b> va un verbo, no un sujeto.', 'for to': 'No existe <b>for to</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'El viaje a Tafí', texto: 'Dos amigos cuentan su fin de semana en Tafí del Valle.',
    lineas: [
      ['Juli', 'Although it was cold, we had a great time in Tafí.', 'Aunque hacía frío, la pasamos genial en Tafí.', 'aunque'],
      ['Seba', 'Despite the fog on the road, we arrived early.', 'A pesar de la niebla en la ruta, llegamos temprano.', 'despite'],
      ['Juli', 'The cabin was lovely. However, it had no heating.', 'La cabaña era hermosa. Sin embargo, no tenía calefacción.', 'however'],
      ['Seba', 'I wanted to walk all day, whereas Juli wanted to rest.', 'Yo quería caminar todo el día, mientras que Juli quería descansar.', 'whereas'],
      ['Juli', 'We took warm clothes so that we wouldn’t get cold.', 'Llevamos ropa abrigada para no pasar frío.', 'para'],
      ['Seba', 'It snowed on Sunday, so we left early.', 'El domingo nevó, así que volvimos temprano.', 'therefore'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'a1', punto: 'aunque', tipo: 'elegir', es: 'Aunque era tarde, nos quedamos.', q: '___ it was late, we stayed.', ops: ['Although', 'Despite', 'However'], ok: ['Although'], frase: 'Although it was late, we stayed.', porque: 'Va una frase con verbo.' },
    { id: 'a2', punto: 'aunque', tipo: 'escribir', es: 'Aunque estudié, reprobé el examen.', q: 'Even ___ I studied, I failed the exam.', ok: ['though'], errs: { although: 'Se dice <b>even though</b>.', if: '<b>Even if</b> es «aunque» hipotético; acá pasó: <b>even though</b>.' }, frase: 'Even though I studied, I failed the exam.', porque: '<b>Even though</b>.' },
    { id: 'a3', punto: 'aunque', tipo: 'ordenar', es: 'Fui a trabajar, aunque me sentía mal.', ok: ['I went to work, though I felt ill.'], frase: 'I went to work, though I felt ill.', porque: '<b>Though</b> y frase.' },
    { id: 'a4', punto: 'aunque', tipo: 'elegir', es: 'Aunque llovía, salimos. ¿Cuál está bien?', q: '', ops: ['Although it was raining, we went out.', 'Although the rain, we went out.', 'Although of the rain, we went out.'], ok: ['Although it was raining, we went out.'], frase: 'Although it was raining, we went out.', porque: '<b>Although</b> y sujeto con verbo.' },
    { id: 'a5', punto: 'aunque', tipo: 'escribir', es: 'Aunque hacía frío, nadamos.', q: '___ it was cold, we swam.', ok: ['Although', 'Though', 'Even though'], errs: { Despite: '<b>Despite</b> no va con una frase.', However: '<b>However</b> no une así.' }, frase: 'Although it was cold, we swam.', porque: '<b>Although</b>.' },
    { id: 'a6', punto: 'aunque', tipo: 'elegir', es: '¿Qué va después de «although»?', q: '', ops: ['sujeto y verbo', 'un nombre solo', 'un verbo con -ing'], ok: ['sujeto y verbo'], frase: 'Although it was late…', porque: 'Una frase completa.' },

    { id: 'd1', punto: 'despite', tipo: 'elegir', es: 'A pesar del tránsito, llegamos a tiempo.', q: '___ the traffic, we arrived on time.', ops: ['Despite', 'Although', 'Despite of'], ok: ['Despite'], frase: 'Despite the traffic, we arrived on time.', porque: '<b>Despite</b> y nombre.' },
    { id: 'd2', punto: 'despite', tipo: 'escribir', es: 'A pesar de estar cansada, siguió trabajando.', q: 'In spite of ___ tired, she kept working.', ok: ['being'], errs: { be: 'Después de <b>of</b>, -ing: <b>being</b>.', was: 'Va -ing: <b>being</b>.' }, frase: 'In spite of being tired, she kept working.', porque: '<b>In spite of</b> y -ing.' },
    { id: 'd3', punto: 'despite', tipo: 'ordenar', es: 'Llegamos a tiempo a pesar del tránsito.', ok: ['We arrived on time despite the traffic.'], frase: 'We arrived on time despite the traffic.', porque: '<b>Despite</b> puede ir al final.' },
    { id: 'd4', punto: 'despite', tipo: 'elegir', es: 'A pesar de la lluvia, salimos. ¿Cuál está bien?', q: '', ops: ['Despite the rain, we went out.', 'Despite of the rain, we went out.', 'Despite it rained, we went out.'], ok: ['Despite the rain, we went out.'], frase: 'Despite the rain, we went out.', porque: 'Nunca <b>despite of</b>.' },
    { id: 'd5', punto: 'despite', tipo: 'escribir', es: 'A pesar de la lluvia, el partido siguió.', q: 'In ___ of the rain, the match continued.', ok: ['spite'], errs: { despite: 'Se dice <b>in spite of</b>.' }, frase: 'In spite of the rain, the match continued.', porque: '<b>In spite of</b>.' },
    { id: 'd6', punto: 'despite', tipo: 'elegir', es: '¿Qué va después de «despite»?', q: '', ops: ['un nombre o -ing', 'sujeto y verbo', 'el infinitivo con to'], ok: ['un nombre o -ing'], frase: 'Despite the rain…', porque: '<b>Despite</b> no lleva frase con verbo.' },

    { id: 'h1', punto: 'however', tipo: 'elegir', es: 'Es barato. Sin embargo, no es muy bueno.', q: 'It’s cheap. ___, it isn’t very good.', ops: ['However', 'Although', 'Whereas'], ok: ['However'], frase: 'It’s cheap. However, it isn’t very good.', porque: 'Oración nueva: <b>However,</b>.' },
    { id: 'h2', punto: 'however', tipo: 'escribir', es: 'El hotel era lindo. Sin embargo, la comida era horrible.', q: 'The hotel was nice. ___, the food was awful.', ok: ['However'], errs: { Although: '<b>Although</b> no va así.', But: '<b>But</b> no lleva coma después; acá: <b>However</b>.' }, frase: 'The hotel was nice. However, the food was awful.', porque: '<b>However</b>.' },
    { id: 'h3', punto: 'however', tipo: 'ordenar', es: 'Quería ir; sin embargo, tenía que trabajar.', ok: ['I wanted to go; however, I had to work.'], frase: 'I wanted to go; however, I had to work.', porque: 'Punto y coma antes, coma después.' },
    { id: 'h4', punto: 'however', tipo: 'elegir', es: '¿Cuál está bien puntuada?', q: '', ops: ['It’s cheap. However, it isn’t good.', 'It’s cheap, however it isn’t good.', 'It’s cheap however, it isn’t good.'], ok: ['It’s cheap. However, it isn’t good.'], frase: 'It’s cheap. However, it isn’t good.', porque: 'Punto antes, coma después.' },
    { id: 'h5', punto: 'however', tipo: 'escribir', es: 'Me gusta la ciudad. Sin embargo, es muy ruidosa.', q: 'I like the city. However, ___ very noisy.', ok: ['it’s', 'it is'], errs: { is: 'Falta el sujeto: <b>it’s</b>.' }, frase: 'I like the city. However, it’s very noisy.', porque: 'Después de <b>However,</b> va una oración completa.' },
    { id: 'h6', punto: 'however', tipo: 'elegir', es: '¿Qué significa «however»?', q: '', ops: ['sin embargo', 'aunque', 'por lo tanto'], ok: ['sin embargo'], frase: 'However, it’s expensive.', porque: 'Contraste entre oraciones.' },

    { id: 'r1', punto: 'whereas', tipo: 'elegir', es: 'A mí me encanta el té, mientras que Ana prefiere el café.', q: 'I love tea, ___ Ana prefers coffee.', ops: ['whereas', 'however', 'despite'], ok: ['whereas'], frase: 'I love tea, whereas Ana prefers coffee.', porque: 'Compara dos cosas opuestas.' },
    { id: 'r2', punto: 'whereas', tipo: 'escribir', es: 'Mi hermano es alto, mientras que yo soy bastante bajo.', q: 'My brother is tall, ___ I’m quite short.', ok: ['while', 'whereas'], errs: { however: '<b>However</b> no une con coma.', although: 'Para comparar opuestos: <b>whereas</b> o <b>while</b>.' }, frase: 'My brother is tall, while I’m quite short.', porque: '<b>While</b> o <b>whereas</b>.' },
    { id: 'r3', punto: 'whereas', tipo: 'ordenar', es: 'Algunos trabajan de noche, mientras que otros prefieren la mañana.', ok: ['Some people work at night, whereas others prefer mornings.'], frase: 'Some people work at night, whereas others prefer mornings.', porque: '<b>Whereas</b>.' },
    { id: 'r4', punto: 'whereas', tipo: 'elegir', es: 'A mí me gustan los gatos, mientras que Ana prefiere los perros.', q: '', ops: ['I like cats, whereas Ana prefers dogs.', 'I like cats, however Ana prefers dogs.', 'I like cats, despite Ana prefers dogs.'], ok: ['I like cats, whereas Ana prefers dogs.'], frase: 'I like cats, whereas Ana prefers dogs.', porque: '<b>Whereas</b> une las dos partes.' },
    { id: 'r5', punto: 'whereas', tipo: 'escribir', es: 'Yo vivo en el centro, mientras que mis padres viven en Yerba Buena.', q: 'I live in the centre, ___ my parents live in Yerba Buena.', ok: ['whereas', 'while'], errs: { however: '<b>However</b> no une con coma.' }, frase: 'I live in the centre, whereas my parents live in Yerba Buena.', porque: '<b>Whereas</b>.' },
    { id: 'r6', punto: 'whereas', tipo: 'elegir', es: '¿Para qué sirve «whereas»?', q: '', ops: ['Para comparar dos cosas opuestas.', 'Para dar un resultado.', 'Para decir la finalidad.'], ok: ['Para comparar dos cosas opuestas.'], frase: 'I love tea, whereas Ana prefers coffee.', porque: '«Mientras que».' },

    { id: 't1', punto: 'therefore', tipo: 'elegir', es: 'Estaba enfermo. Por lo tanto, se quedó en casa.', q: 'He was ill. ___, he stayed at home.', ops: ['Therefore', 'However', 'Although'], ok: ['Therefore'], frase: 'He was ill. Therefore, he stayed at home.', porque: 'Resultado formal.' },
    { id: 't2', punto: 'therefore', tipo: 'escribir', es: 'Estaba enfermo, así que se quedó en casa.', q: 'He was ill, ___ he stayed at home.', ok: ['so'], errs: { because: '<b>Because</b> da la causa.', therefore: 'Con coma sola, en el habla diaria: <b>so</b>.' }, frase: 'He was ill, so he stayed at home.', porque: '<b>So</b>: resultado.' },
    { id: 't3', punto: 'therefore', tipo: 'ordenar', es: 'Se agotaron las entradas. Por lo tanto, se cambió el lugar del concierto.', ok: ['The tickets sold out. Therefore, the concert was moved.'], frase: 'The tickets sold out. Therefore, the concert was moved.', porque: '<b>Therefore,</b>.' },
    { id: 't4', punto: 'therefore', tipo: 'elegir', es: '¿Qué palabra es más común al hablar que «therefore»?', q: '', ops: ['so', 'however', 'whereas'], ok: ['so'], frase: 'He was ill, so he stayed at home.', porque: '<b>Therefore</b> es formal.' },
    { id: 't5', punto: 'therefore', tipo: 'escribir', es: 'No estudió. Por lo tanto, reprobó.', q: 'He didn’t study. ___, he failed.', ok: ['Therefore'], errs: { However: '<b>However</b> es contraste.', So: 'Al empezar la oración, formal: <b>Therefore</b>.' }, frase: 'He didn’t study. Therefore, he failed.', porque: '<b>Therefore</b>.' },
    { id: 't6', punto: 'therefore', tipo: 'elegir', es: 'El vuelo se canceló, así que tomamos un colectivo.', q: '', ops: ['The flight was cancelled, so we took a bus.', 'The flight was cancelled, because we took a bus.', 'The flight was cancelled, whereas we took a bus.'], ok: ['The flight was cancelled, so we took a bus.'], frase: 'The flight was cancelled, so we took a bus.', porque: 'Resultado: <b>so</b>.' },

    { id: 'f1', punto: 'para', tipo: 'elegir', es: 'Vine para ayudarte.', q: 'I came ___ help you.', ops: ['to', 'for to', 'for'], ok: ['to'], frase: 'I came to help you.', porque: 'Finalidad: <b>to</b> e infinitivo.' },
    { id: 'f2', punto: 'para', tipo: 'escribir', es: 'Ahorró plata para viajar.', q: 'She saved money in order ___ travel.', ok: ['to'], errs: { for: 'Se dice <b>in order to</b>.' }, frase: 'She saved money in order to travel.', porque: '<b>In order to</b>.' },
    { id: 'f3', punto: 'para', tipo: 'ordenar', es: 'Hablá más fuerte para que todos te escuchen.', ok: ['Speak up so that everyone can hear you.'], frase: 'Speak up so that everyone can hear you.', porque: '<b>So that</b> y <b>can</b>.' },
    { id: 'f4', punto: 'para', tipo: 'elegir', es: 'Llevamos ropa abrigada para no pasar frío.', q: '', ops: ['We took warm clothes so that we wouldn’t get cold.', 'We took warm clothes for not get cold.', 'We took warm clothes so that not get cold.'], ok: ['We took warm clothes so that we wouldn’t get cold.'], frase: 'We took warm clothes so that we wouldn’t get cold.', porque: '<b>So that</b> con sujeto y verbo.' },
    { id: 'f5', punto: 'para', tipo: 'escribir', es: 'Te lo explico para que lo entiendas.', q: 'I’ll explain it so ___ you understand.', ok: ['that'], errs: { to: 'Hay sujeto nuevo: <b>so that</b>.' }, frase: 'I’ll explain it so that you understand.', porque: '<b>So that</b>.' },
    { id: 'f6', punto: 'para', tipo: 'elegir', es: '¿Cuándo hace falta «so that»?', q: '', ops: ['Cuando hay un sujeto nuevo.', 'Siempre que digo «para».', 'Nunca, es informal.'], ok: ['Cuando hay un sujeto nuevo.'], frase: 'so that everyone can hear', porque: 'Si el sujeto es el mismo, alcanza <b>to</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá algo que hiciste aunque era difícil.', modelo: 'Although I was very tired, I finished the project on time.', trad: 'Aunque estaba muy cansado, terminé el proyecto a tiempo.', mirar: ['Although y sujeto con verbo.'] },
    { id: 'w2', es: 'Compará tus gustos con los de otra persona.', modelo: 'I prefer the mountains, whereas my sister loves the beach.', trad: 'Yo prefiero la montaña, mientras que mi hermana ama la playa.', mirar: ['Whereas o while.'] },
    { id: 'w3', es: 'Contá para qué hacés algo.', modelo: 'I study English every day in order to travel more easily.', trad: 'Estudio inglés todos los días para viajar con más facilidad.', mirar: ['In order to o to con el infinitivo.'] },
  ],
  pron: `a:a all:ol although:oldóu ana:ána arrived:aráivd at:at awful:óful beach:bíich being:bíin brother:bráder buena:buéna bus:bas cabin:kábin came:kéim can:can cancelled:kánseld cats:cats centre:sénter cheap:chíip city:síti clothes:clóuds
coffee:cófi cold:cóuld concert:kónsert continued:kontíniud day:déi despite:dispáit didn't:dídent dogs:dogs early:érli easily:ísili english:ínglish even:íiven every:évri everyone:évriuan exam:igsám expensive:ikspénsiv explain:ikspléin
failed:féild felt:felt finished:fínisht flight:fláit fog:fog food:fud fun:fan get:guet go:góu good:gud great:gréit had:jad he:ji hear:jíer heating:jíitin help:jelp home:jóum hotel:joutél however:jauéver i:ái i'll:áil i'm:áim ill:il
in:in inside:insáid is:is isn't:íssent it:it it's:its juli:júli kept:kept late:léit left:left like:láik live:liv love:lav lovely:lávli loves:lavs match:mach money:máni more:mor mornings:mórnins mountains:máuntins moved:muvd my:mái
nice:náis night:náit no:nóu noisy:nóisi of:ov on:on order:órder others:áders out:áut parents:pérents people:píipol plan:plan prefer:prifér prefers:priférs project:próyekt quite:kuáit rain:réin raining:réining report:ripórt rest:rest
road:róud saved:séivd she:shi short:short sister:síster snowed:snóud so:sóu sold:sóuld some:sam speak:spíik spite:spáit stayed:stéid studied:stádid study:stádi sunday:sándei swam:suam tafí:tafí tall:tol tea:tíi that:dat the:de therefore:déerfor
though:dóu tickets:tíkets time:táim tired:táierd to:tu took:tuk traffic:tráfic travel:trável understand:anderstánd up:ap very:véri walk:uók wanted:uóntid warm:uórm was:uós we:ui went:uént whereas:ueráas while:uáil work:uérk working:uérking
wouldn't:uúdent yerba:yérba you:iu`,
};
