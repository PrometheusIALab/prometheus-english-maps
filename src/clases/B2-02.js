// Clase «estilo indirecto: lo que alguien dijo». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B2-02 (oskarko, CC BY 4.0).
export default {
  id: 'B2-02',
  titulo: 'Estilo indirecto: dijo que…', corto: 'reported speech',
  bajada: 'Vas a poder contar lo que dijo otra persona, con los cambios que hacen falta.',
  centro: { en: '“I’m tired,” Ana said. → Ana said she was tired.', es: '«Estoy cansada», dijo Ana. → Ana dijo que estaba cansada.', texto: 'En el <b>estilo indirecto</b> contás lo que alguien dijo sin comillas. Cambian el <b>tiempo verbal</b> (un paso atrás), los <b>pronombres</b> y las palabras de <b>tiempo y lugar</b>.' },
  ramas: [
    {
      punto: 'cambia', titulo: '¿Qué cambia?', resumen: 'tiempo, pronombres, lugar',
      texto: ['Cuando contás algo que alguien dijo antes, con <b>said</b>, cambian tres cosas: el <b>verbo</b> va un paso atrás, los <b>pronombres</b> se acomodan a quién habla y las palabras de <b>tiempo y lugar</b> también.', '“I love my job,” Ana said. → <b>Ana said she loved her job.</b> El <b>that</b> después de <b>said</b> es opcional.'],
      frases: [['Ana said she loved her job.', 'Ana dijo que le encantaba su trabajo.'], ['Leo said that he was hungry.', 'Leo dijo que tenía hambre.'], ['They said they lived near the park.', 'Dijeron que vivían cerca del parque.']],
      error: ['Ana said I love my job.', 'Ana said she loved her job.'],
      guiada: { es: '«Tengo hambre», dijo Leo. → Leo dijo que tenía hambre.', q: 'Leo said he ___ hungry.', frase: 'Leo said he was hungry.', ok: 'was', ops: { is: 'Con <b>said</b>, un paso atrás: <b>was</b>.', was: '<b>Is</b> pasa a <b>was</b>.', am: 'Cambian el tiempo y la persona: <b>he was</b>.' } },
    },
    {
      punto: 'atras', titulo: 'Un paso atrás', resumen: 'is → was, will → would',
      texto: ['El verbo retrocede un tiempo: <b>is</b> → <b>was</b>, <b>work</b> → <b>worked</b>, <b>will</b> → <b>would</b>, <b>can</b> → <b>could</b>.', 'El pasado y el present perfect pasan a <b>had</b> y el participio: “I saw it.” → <b>He said he had seen it.</b>'],
      cabezas: ['Dijo', 'Se cuenta', 'Ejemplo'],
      tabla: [['is', 'was', 'tired'], ['works', 'worked', 'here'], ['will', 'would', 'call'], ['can', 'could', 'come'], ['saw', 'had seen', 'it']],
      frases: [['He said he would call me.', 'Dijo que me iba a llamar.'], ['They said they couldn’t come.', 'Dijeron que no podían venir.'], ['He said he had seen the film.', 'Dijo que había visto la película.']],
      error: ['He said he will call me.', 'He said he would call me.'],
      guiada: { es: '«Te llamo», dijo. → Dijo que me iba a llamar.', q: 'He said he ___ call me.', frase: 'He said he would call me.', ok: 'would', ops: { will: 'Un paso atrás: <b>will</b> → <b>would</b>.', would: '<b>Will</b> pasa a <b>would</b>.', can: 'Dijo <b>I’ll call</b>: va <b>would</b>.' } },
    },
    {
      punto: 'saytell', titulo: 'Say o tell', resumen: 'said that / told me that',
      texto: ['<b>Tell</b> va siempre con la persona a quien se le dice: <b>She told me she was tired.</b>', '<b>Say</b> va sin persona: <b>She said she was tired.</b> Si querés nombrarla, con <b>to</b>: <b>She said to me…</b> <b>She said me</b> está mal.'],
      frases: [['She told me she was tired.', 'Me dijo que estaba cansada.'], ['She said she was tired.', 'Dijo que estaba cansada.'], ['He told us he was leaving.', 'Nos dijo que se iba.']],
      error: ['She said me that she was tired.', 'She told me that she was tired.'],
      guiada: { es: 'Me dijo que se iba.', q: 'She ___ me she was leaving.', frase: 'She told me she was leaving.', ok: 'told', ops: { said: 'Con la persona (<b>me</b>) va <b>told</b>.', told: '<b>Tell</b> y la persona.', talked: '<b>Talk</b> es «hablar».' } },
    },
    {
      punto: 'tiempolugar', titulo: 'Tiempo y lugar', resumen: 'today → that day',
      texto: ['Si lo contás otro día o en otro lugar, cambian estas palabras: <b>now</b> → <b>then</b>, <b>today</b> → <b>that day</b>, <b>tomorrow</b> → <b>the next day</b>, <b>yesterday</b> → <b>the day before</b>, <b>here</b> → <b>there</b>.', '“I’ll see you tomorrow.” → <b>He said he would see me the next day.</b>'],
      frases: [['He said he would see me the next day.', 'Dijo que me vería al día siguiente.'], ['She said she had arrived the day before.', 'Dijo que había llegado el día anterior.'], ['They said they were busy then.', 'Dijeron que en ese momento estaban ocupados.']],
      error: ['Last week he said he would come tomorrow.', 'Last week he said he would come the next day.'],
      guiada: { es: '«Llegué ayer», dijo. (Se cuenta una semana después.)', q: 'She said she had arrived ___.', frase: 'She said she had arrived the day before.', ok: 'the day before', ops: { yesterday: 'Si lo contás otro día, <b>yesterday</b> pasa a <b>the day before</b>.', 'the day before': '<b>Yesterday</b> → <b>the day before</b>.', 'the next day': 'Eso es <b>tomorrow</b>.' } },
    },
    {
      punto: 'pronombres', titulo: 'Pronombres', resumen: 'I → she, my → her',
      texto: ['Los pronombres cambian según <b>quién cuenta</b>: “I love my job,” Ana said → <b>Ana said she loved her job.</b>', '“We’re ready,” they said → <b>They said they were ready.</b> Pensá quién habla ahora y a quién se refiere.'],
      frases: [['Ana said she loved her job.', 'Ana dijo que le encantaba su trabajo.'], ['They said they were ready.', 'Dijeron que estaban listos.'], ['Tom told me he had lost his keys.', 'Tom me dijo que había perdido sus llaves.']],
      error: ['Tom said I had lost my keys.', 'Tom said he had lost his keys.'],
      guiada: { es: '«Perdí mis llaves», dijo Tom. → Tom dijo que había perdido sus llaves.', q: 'Tom said he had lost ___ keys.', frase: 'Tom said he had lost his keys.', ok: 'his', ops: { my: 'Ahora contás vos: <b>my</b> de Tom pasa a <b>his</b>.', his: 'Las llaves de Tom: <b>his</b>.', her: 'El dueño de las llaves es <b>he</b>: <b>his</b>.' } },
    },
    {
      punto: 'nocambia', titulo: '¿Siempre cambia?', resumen: 'He said he lives in Rome',
      texto: ['Si lo que dijo <b>sigue siendo verdad</b>, el verbo puede quedar igual: <b>He said he lives in Rome</b> (y todavía vive ahí).', 'Con <b>says</b> o <b>has said</b>, en presente, no cambia nada: <b>She says she’s tired.</b>'],
      frases: [['He said he lives in Rome.', 'Dijo que vive en Roma (y sigue ahí).'], ['She says she’s tired.', 'Dice que está cansada.'], ['The teacher said the Earth goes round the Sun.', 'La profesora dijo que la Tierra gira alrededor del Sol.']],
      error: ['She says she was tired now.', 'She says she’s tired now.'],
      guiada: { es: 'Dice que está cansada (lo dice ahora).', q: 'She says she ___ tired.', frase: 'She says she is tired.', ok: 'is', ops: { was: 'Con <b>says</b>, en presente, no cambia: <b>is</b>.', is: '<b>Says</b>: el verbo queda igual.', were: 'Con <b>she</b> y en presente: <b>is</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Chismes de oficina', texto: 'Clara le cuenta a Martín lo que pasó en la reunión de la mañana.',
    lineas: [
      ['Martín', 'What did the boss say?', '¿Qué dijo el jefe?', 'cambia'],
      ['Clara', 'He said the company was opening a new office.', 'Dijo que la empresa iba a abrir una oficina nueva.', 'atras'],
      ['Clara', 'And he told us he would choose two people for it.', 'Y nos dijo que iba a elegir a dos personas para esa oficina.', 'saytell'],
      ['Martín', 'Did Laura say anything?', '¿Laura dijo algo?', 'pronombres'],
      ['Clara', 'She said she wanted to go, and that she had already spoken to him the day before.', 'Dijo que quería ir y que ya había hablado con él el día anterior.', 'tiempolugar'],
      ['Martín', 'Laura says she wants everything!', '¡Laura dice que quiere todo!', 'nocambia'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'c1', punto: 'cambia', tipo: 'elegir', es: '«Estoy cansada», dijo Ana. → Ana dijo que estaba cansada.', q: '', ops: ['Ana said she was tired.', 'Ana said I am tired.', 'Ana said she is tiring.'], ok: ['Ana said she was tired.'], frase: 'Ana said she was tired.', porque: 'Cambian el pronombre y el tiempo.' },
    { id: 'c2', punto: 'cambia', tipo: 'escribir', es: '«Tengo hambre», dijo Leo. → Leo dijo que tenía hambre.', q: 'Leo said he ___ hungry.', ok: ['was'], errs: { is: 'Con <b>said</b>, un paso atrás: <b>was</b>.', am: 'Cambian el tiempo y la persona.' }, frase: 'Leo said he was hungry.', porque: '<b>Is</b> → <b>was</b>.' },
    { id: 'c3', punto: 'cambia', tipo: 'ordenar', es: 'Dijeron que vivían cerca del parque.', ok: ['They said they lived near the park.'], frase: 'They said they lived near the park.', porque: '<b>Live</b> → <b>lived</b>.' },
    { id: 'c4', punto: 'cambia', tipo: 'elegir', es: '¿Qué tres cosas pueden cambiar?', q: '', ops: ['el verbo, los pronombres y el tiempo y lugar', 'solo el verbo', 'solo los pronombres'], ok: ['el verbo, los pronombres y el tiempo y lugar'], frase: 'Ana said she was tired.', porque: 'Las tres se acomodan.' },
    { id: 'c5', punto: 'cambia', tipo: 'elegir', es: '¿Es obligatorio «that» después de «said»?', q: '', ops: ['No, es opcional.', 'Sí, siempre.', 'Solo con tell.'], ok: ['No, es opcional.'], frase: 'Leo said that he was hungry.', porque: '<b>Said that he was</b> = <b>said he was</b>.' },
    { id: 'c6', punto: 'cambia', tipo: 'escribir', es: '«Me encanta mi trabajo», dijo Ana. → Ana dijo que le encantaba su trabajo.', q: 'Ana said she ___ her job.', ok: ['loved', 'liked'], errs: { loves: 'Con <b>said</b>, un paso atrás: <b>loved</b>.', love: 'Un paso atrás: <b>loved</b>.' }, frase: 'Ana said she loved her job.', porque: '<b>Love</b> → <b>loved</b>.' },

    { id: 'a1', punto: 'atras', tipo: 'elegir', es: '«Te llamo», dijo. → Dijo que me iba a llamar.', q: 'He said he ___ call me.', ops: ['would', 'will', 'can'], ok: ['would'], frase: 'He said he would call me.', porque: '<b>Will</b> → <b>would</b>.' },
    { id: 'a2', punto: 'atras', tipo: 'escribir', es: '«No podemos venir», dijeron. → Dijeron que no podían venir.', q: 'They said they ___ come.', ok: ['couldn’t', 'could not'], errs: { 'can’t': 'Un paso atrás: <b>couldn’t</b>.', 'wouldn’t': '<b>Can’t</b> pasa a <b>couldn’t</b>.' }, frase: 'They said they couldn’t come.', porque: '<b>Can’t</b> → <b>couldn’t</b>.' },
    { id: 'a3', punto: 'atras', tipo: 'ordenar', es: 'Dijo que había visto la película.', ok: ['He said he had seen the film.'], frase: 'He said he had seen the film.', porque: '<b>Saw</b> → <b>had seen</b>.' },
    { id: 'a4', punto: 'atras', tipo: 'escribir', es: '«La vi», dijo. → Dijo que la había visto.', q: 'He said he ___ seen it.', ok: ['had'], errs: { has: 'Un paso atrás: <b>had seen</b>.', have: 'Un paso atrás: <b>had seen</b>.' }, frase: 'He said he had seen it.', porque: 'Pasado → <b>had</b> y participio.' },
    { id: 'a5', punto: 'atras', tipo: 'elegir', es: '«Trabajo acá», dijo. → Dijo que trabajaba ahí.', q: 'She said she ___ there.', ops: ['worked', 'works', 'will work'], ok: ['worked'], frase: 'She said she worked there.', porque: '<b>Work</b> → <b>worked</b>.' },
    { id: 'a6', punto: 'atras', tipo: 'escribir', es: '«Terminé el informe», dijo. → Dijo que había terminado el informe.', q: 'She said she had ___ the report.', ok: ['finished', 'done', 'completed'], errs: { finish: 'Va el participio: <b>finished</b>.' }, frase: 'She said she had finished the report.', porque: '<b>Had finished</b>.' },

    { id: 's1', punto: 'saytell', tipo: 'elegir', es: 'Me dijo que estaba cansada.', q: 'She ___ me she was tired.', ops: ['told', 'said', 'talked'], ok: ['told'], frase: 'She told me she was tired.', porque: 'Con persona: <b>told</b>.' },
    { id: 's2', punto: 'saytell', tipo: 'escribir', es: 'Dijo que estaba cansada.', q: 'She ___ she was tired.', ok: ['said'], errs: { told: '<b>Tell</b> necesita la persona. Sin persona, <b>said</b>.', telled: '<b>Tell</b> es irregular: <b>told</b>; acá va <b>said</b>.' }, frase: 'She said she was tired.', porque: 'Sin persona: <b>said</b>.' },
    { id: 's3', punto: 'saytell', tipo: 'ordenar', es: 'Nos dijo que se iba.', ok: ['He told us he was leaving.'], frase: 'He told us he was leaving.', porque: '<b>Told us</b>.' },
    { id: 's4', punto: 'saytell', tipo: 'elegir', es: 'Me dijo que estaba cansada. ¿Cuál está bien?', q: '', ops: ['She told me that she was tired.', 'She said me that she was tired.', 'She told that she was tired me.'], ok: ['She told me that she was tired.'], frase: 'She told me that she was tired.', porque: '<b>Said me</b> está mal.' },
    { id: 's5', punto: 'saytell', tipo: 'escribir', es: 'Le dijo a su jefe que estaba enfermo.', q: 'He ___ his boss he was ill.', ok: ['told'], errs: { said: 'Con persona sin <b>to</b>: <b>told</b>.' }, frase: 'He told his boss he was ill.', porque: '<b>Told</b> y la persona.' },
    { id: 's6', punto: 'saytell', tipo: 'elegir', es: 'Me dijo algo lindo.', q: 'She said something nice ___ me.', ops: ['to', 'for', 'at'], ok: ['to'], frase: 'She said something nice to me.', porque: '<b>Say</b> algo <b>to</b> alguien.' },

    { id: 't1', punto: 'tiempolugar', tipo: 'elegir', es: '«Te veo mañana», dijo. (Se cuenta otro día.)', q: 'He said he would see me ___.', ops: ['the next day', 'tomorrow', 'the day before'], ok: ['the next day'], frase: 'He said he would see me the next day.', porque: '<b>Tomorrow</b> → <b>the next day</b>.' },
    { id: 't2', punto: 'tiempolugar', tipo: 'escribir', es: '«Llegué ayer», dijo. (Se cuenta una semana después.)', q: 'She said she had arrived the day ___.', ok: ['before'], errs: { after: '<b>Yesterday</b> → <b>the day before</b>.', yesterday: 'Va <b>the day before</b>.' }, frase: 'She said she had arrived the day before.', porque: '<b>Yesterday</b> → <b>the day before</b>.' },
    { id: 't3', punto: 'tiempolugar', tipo: 'ordenar', es: 'Dijeron que en ese momento estaban ocupados.', ok: ['They said they were busy then.'], frase: 'They said they were busy then.', porque: '<b>Now</b> → <b>then</b>.' },
    { id: 't4', punto: 'tiempolugar', tipo: 'escribir', es: '«Estoy acá», dijo. → Dijo que estaba ahí.', q: 'He said he was ___.', ok: ['there'], errs: { here: 'Si lo contás desde otro lugar, <b>there</b>.', their: '<b>Their</b> es «su». «Ahí» es <b>there</b>.' }, frase: 'He said he was there.', porque: '<b>Here</b> → <b>there</b>.' },
    { id: 't5', punto: 'tiempolugar', tipo: 'elegir', es: '«Hoy estoy ocupada», dijo. (Se cuenta otro día.)', q: 'She said she was busy ___.', ops: ['that day', 'today', 'tomorrow'], ok: ['that day'], frase: 'She said she was busy that day.', porque: '<b>Today</b> → <b>that day</b>.' },
    { id: 't6', punto: 'tiempolugar', tipo: 'elegir', es: '¿Por qué cambian las palabras de tiempo?', q: '', ops: ['Porque se cuenta en otro momento.', 'Porque son irregulares.', 'Porque say lo exige siempre.'], ok: ['Porque se cuenta en otro momento.'], frase: 'the next day', porque: 'Si lo contás el mismo día, pueden quedar igual.' },

    { id: 'p1', punto: 'pronombres', tipo: 'elegir', es: '«Estamos listos», dijeron. → Dijeron que estaban listos.', q: '', ops: ['They said they were ready.', 'They said we were ready.', 'They said they are ready yesterday.'], ok: ['They said they were ready.'], frase: 'They said they were ready.', porque: '<b>We</b> → <b>they</b>.' },
    { id: 'p2', punto: 'pronombres', tipo: 'escribir', es: '«Perdí mis llaves», dijo Tom. → Tom dijo que había perdido sus llaves.', q: 'Tom said he had lost ___ keys.', ok: ['his'], errs: { my: 'Ahora contás vos: <b>his</b>.', her: 'Las llaves son de Tom: <b>his</b>.' }, frase: 'Tom said he had lost his keys.', porque: '<b>My</b> → <b>his</b>.' },
    { id: 'p3', punto: 'pronombres', tipo: 'ordenar', es: 'Tom me dijo que había perdido sus llaves.', ok: ['Tom told me he had lost his keys.'], frase: 'Tom told me he had lost his keys.', porque: '<b>Told me</b>, <b>he</b> y <b>his</b>.' },
    { id: 'p4', punto: 'pronombres', tipo: 'escribir', es: '«Me encanta mi casa», dijo Sara. → Sara dijo que le encantaba su casa.', q: 'Sara said she loved ___ house.', ok: ['her'], errs: { my: 'Ahora contás vos: <b>her</b>.', his: 'La casa es de Sara: <b>her</b>.', hers: 'Con sustantivo va <b>her</b>.' }, frase: 'Sara said she loved her house.', porque: '<b>My</b> → <b>her</b>.' },
    { id: 'p5', punto: 'pronombres', tipo: 'elegir', es: '«Te voy a ayudar», me dijo Ale. → Ale me dijo que me iba a ayudar.', q: 'Ale told me he would help ___.', ops: ['me', 'you', 'him'], ok: ['me'], frase: 'Ale told me he would help me.', porque: '<b>You</b> era yo: ahora es <b>me</b>.' },
    { id: 'p6', punto: 'pronombres', tipo: 'elegir', es: '¿Qué decide cómo cambian los pronombres?', q: '', ops: ['Quién cuenta y a quién se refiere.', 'El tiempo verbal.', 'Si se usa say o tell.'], ok: ['Quién cuenta y a quién se refiere.'], frase: 'Tom said he had lost his keys.', porque: 'Pensá quién habla ahora.' },

    { id: 'n1', punto: 'nocambia', tipo: 'elegir', es: 'Dice que está cansada (lo dice ahora).', q: 'She says she ___ tired.', ops: ['is', 'was', 'had been'], ok: ['is'], frase: 'She says she is tired.', porque: 'Con <b>says</b>, no cambia.' },
    { id: 'n2', punto: 'nocambia', tipo: 'escribir', es: 'Dijo que vive en Roma (y sigue viviendo ahí).', q: 'He said he ___ in Rome.', ok: ['lives', 'lived'], errs: { live: 'Con <b>he</b> lleva -s: <b>lives</b>.' }, frase: 'He said he lives in Rome.', porque: 'Sigue siendo verdad: puede quedar <b>lives</b>.' },
    { id: 'n3', punto: 'nocambia', tipo: 'ordenar', es: 'La profesora dijo que la Tierra gira alrededor del Sol.', ok: ['The teacher said the Earth goes round the Sun.'], frase: 'The teacher said the Earth goes round the Sun.', porque: 'Una verdad general no cambia.' },
    { id: 'n4', punto: 'nocambia', tipo: 'escribir', es: 'Mi mamá siempre dice que soy su favorito.', q: 'My mum always says I ___ her favourite.', ok: ['am'], errs: { was: 'Con <b>says</b>, no cambia: <b>am</b>.' }, frase: 'My mum always says I am her favourite.', porque: '<b>Says</b>: presente.' },
    { id: 'n5', punto: 'nocambia', tipo: 'elegir', es: '¿Cuándo no hace falta el paso atrás?', q: '', ops: ['Con says o si sigue siendo verdad.', 'Nunca.', 'Solo con preguntas.'], ok: ['Con says o si sigue siendo verdad.'], frase: 'She says she’s tired.', porque: 'El cambio depende del momento.' },
    { id: 'n6', punto: 'nocambia', tipo: 'elegir', es: 'El pronóstico dice que mañana llueve.', q: 'The forecast says it ___ rain tomorrow.', ops: ['will', 'would', 'had'], ok: ['will'], frase: 'The forecast says it will rain tomorrow.', porque: 'Con <b>says</b>: <b>will</b> queda igual.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá algo que te dijo alguien esta semana.', modelo: 'My friend told me she was moving to Salta.', trad: 'Mi amiga me dijo que se mudaba a Salta.', mirar: ['Told y la persona.', 'Un paso atrás.'] },
    { id: 'w2', es: 'Contá una promesa que te hicieron.', modelo: 'My boss said he would give me a day off.', trad: 'Mi jefe dijo que me iba a dar un día libre.', mirar: ['Will pasa a would.'] },
    { id: 'w3', es: 'Contá algo que alguien dijo ayer, con tiempo y lugar.', modelo: 'Yesterday Juan said he had been there the day before.', trad: 'Ayer Juan dijo que había estado ahí el día anterior.', mirar: ['Here pasa a there.', 'Yesterday pasa a the day before.'] },
  ],
  pron: `a:a ale:ále already:olrédi always:ólueis am:am ana:ána and:and anything:énizing arrived:aráivd been:bin before:bifór boss:bos busy:bísi call:col can:can choose:chuus come:cam company:kámpani could:kud couldn't:kúdent day:déi did:did
earth:erz everything:évrizing favourite:féivrit film:film finished:fínisht for:for forecast:fórkast friend:frend give:guiv go:góu goes:góus had:jad he:ji help:jelp her:jer here:jíer him:jim his:jis house:jáus hungry:jángri i:ái i'm:áim
ill:il in:in is:is it:it job:dyab juan:juán keys:kíis laura:lóra leaving:líiving leo:líou lived:livd lives:livs lost:lost loved:lavd me:mi moving:múvin mum:mam my:mái near:níer new:niu next:nekst nice:náis now:náu off:of office:ófis
opening:óupenin park:park people:píipol rain:réin ready:rédi report:ripórt rome:róum round:ráund said:sed salta:sálta sara:sára saw:so say:séi says:ses see:síi seen:síin she:shi she's:shis something:sámzing spoken:spóuken sun:san teacher:tíicher
that:dat the:de then:den there:der they:déi tired:táierd to:tu today:tudéi told:tóuld tom:tom tomorrow:tumórou two:tu us:as wanted:uóntid wants:uónts was:uós were:uér what:uát will:uíl worked:uérkt works:uérks would:uud yesterday:iésterdei`,
};
