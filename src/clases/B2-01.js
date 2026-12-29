// Clase «tercer condicional». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B2-01 (oskarko, CC BY 4.0).
export default {
  id: 'B2-01',
  titulo: 'Tercer condicional: si hubiera…', corto: 'if + had, would have',
  bajada: 'Vas a poder imaginar un pasado distinto: lo que habría pasado si algo hubiera sido de otra manera.',
  centro: { en: 'If I had left earlier, I wouldn’t have missed the plane.', es: 'Si hubiera salido más temprano, no habría perdido el avión.', texto: 'El <b>tercer condicional</b> habla de algo que <b>no pasó</b> en el pasado y de su resultado imaginado: <b>If</b> con <b>had</b> y el participio, después <b>would have</b> y el participio.' },
  ramas: [
    {
      punto: 'que', titulo: '¿Qué es?', resumen: 'Si hubiera sabido…',
      texto: ['Sirve para imaginar <b>otro pasado</b>: algo que no pasó y lo que habría pasado. <b>If I had known, I would have come</b> (no sabía, y no fui).', 'Se usa mucho para <b>lamentarse</b>, <b>criticar</b> o sentir <b>alivio</b>: «si no me hubieras avisado…».'],
      frases: [['If I had known, I would have come.', 'Si hubiera sabido, habría venido.'], ['If she had studied, she would have passed.', 'Si hubiera estudiado, habría aprobado.'], ['If you hadn’t called me, I would have missed the meeting.', 'Si no me hubieras llamado, me habría perdido la reunión.']],
      error: ['If I knew, I would have come.', 'If I had known, I would have come.'],
      guiada: { es: 'Si hubiera estudiado, habría aprobado.', q: 'If she had studied, she ___.', frase: 'If she had studied, she would have passed.', ok: 'would have passed', ops: { 'would pass': 'Hablás del pasado: <b>would have passed</b>.', 'would have passed': 'Resultado imaginado en el pasado.', 'had passed': 'En el resultado va <b>would have</b>.' } },
    },
    {
      punto: 'forma', titulo: 'La estructura', resumen: 'had + participio, would have + participio',
      texto: ['En la parte del <b>if</b> va <b>had</b> y el participio: <b>If I had known</b> (si hubiera sabido).', 'En el resultado, <b>would have</b> y el participio: <b>I would have come</b> (habría venido). <b>Would</b> nunca va en la parte del <b>if</b>.'],
      frases: [['If he had asked me, I would have said yes.', 'Si me lo hubiera pedido, le habría dicho que sí.'], ['If we had taken a taxi, we would have arrived on time.', 'Si hubiéramos tomado un taxi, habríamos llegado a tiempo.'], ['If they had invited me, I would have gone.', 'Si me hubieran invitado, habría ido.']],
      error: ['If I would have known, I would have come.', 'If I had known, I would have come.'],
      guiada: { es: 'Si me lo hubiera pedido, le habría dicho que sí.', q: 'If he ___ me, I would have said yes.', frase: 'If he had asked me, I would have said yes.', ok: 'had asked', ops: { 'would have asked': '<b>Would</b> nunca va en la parte del <b>if</b>.', 'had asked': '<b>If</b> y <b>had</b> con el participio.', asked: 'Para un pasado que no pasó: <b>had asked</b>.' } },
    },
    {
      punto: 'negpreg', titulo: 'Negar y preguntar', resumen: 'hadn’t, wouldn’t have',
      texto: ['Para negar: <b>hadn’t</b> en la condición y <b>wouldn’t have</b> en el resultado: <b>If you hadn’t called, I wouldn’t have woken up.</b>', 'Para preguntar: <b>What would you have done?</b> (¿qué habrías hecho?) <b>Would she have said yes?</b>'],
      frases: [['If you hadn’t called, I wouldn’t have woken up.', 'Si no hubieras llamado, no me habría despertado.'], ['What would you have done?', '¿Qué habrías hecho?'], ['Would she have said yes if I had asked?', '¿Me habría dicho que sí si le hubiera preguntado?']],
      error: ['If we had run, we wouldn’t been late.', 'If we had run, we wouldn’t have been late.'],
      guiada: { es: 'Si hubiéramos corrido, no habríamos llegado tarde.', q: 'If we had run, we ___ late.', frase: 'If we had run, we wouldn’t have been late.', ok: 'wouldn’t have been', ops: { 'wouldn’t be': 'Hablás del pasado: <b>wouldn’t have been</b>.', 'wouldn’t have been': '<b>Wouldn’t have</b> y el participio.', 'hadn’t been': 'En el resultado va <b>wouldn’t have</b>.' } },
    },
    {
      punto: 'could', titulo: 'Could have, might have', resumen: 'habría podido, quizás habría',
      texto: ['En el resultado puede ir <b>could have</b> (habría podido) o <b>might have</b> (quizás habría), siempre con el participio.', '<b>If we had run, we might have caught the bus</b>: quizás lo habríamos alcanzado. <b>If you had told me, I could have helped</b>: te habría podido ayudar.'],
      frases: [['If you had told me, I could have helped.', 'Si me hubieras dicho, te habría podido ayudar.'], ['If we had run, we might have caught the bus.', 'Si hubiéramos corrido, quizás alcanzábamos el colectivo.'], ['She could have won if she hadn’t fallen.', 'Podría haber ganado si no se hubiera caído.']],
      error: ['If you had told me, I could helped.', 'If you had told me, I could have helped.'],
      guiada: { es: 'Si me hubieras avisado, te habría podido ir a buscar.', q: 'If you had told me, I ___ you up.', frase: 'If you had told me, I could have picked you up.', ok: 'could have picked', ops: { 'could pick': 'Hablás del pasado: <b>could have picked</b>.', 'could have picked': '<b>Could have</b> y el participio.', 'can have picked': 'Va <b>could have</b>.' } },
    },
    {
      punto: 'mixto', titulo: 'Pasado que cambia el presente', resumen: 'If I had studied…, I would be…',
      texto: ['A veces una condición del <b>pasado</b> cambia algo de <b>ahora</b>. Entonces el resultado va con <b>would</b> y la forma base, como en el segundo condicional.', '<b>If I had studied medicine, I would be a doctor now.</b> Se llama condicional mixto; lo vas a ver más a fondo en C1.'],
      frases: [['If I had studied medicine, I would be a doctor now.', 'Si hubiera estudiado medicina, ahora sería médico.'], ['If she had taken the job, she would live in Madrid now.', 'Si hubiera aceptado el trabajo, ahora viviría en Madrid.'], ['If I hadn’t eaten so much, I wouldn’t feel sick now.', 'Si no hubiera comido tanto, ahora no me sentiría mal.']],
      error: ['If I had studied medicine, I would have been a doctor now.', 'If I had studied medicine, I would be a doctor now.'],
      guiada: { es: 'Si hubiera dormido bien, ahora no estaría cansado.', q: 'If I had slept well, I ___ tired now.', frase: 'If I had slept well, I wouldn’t be tired now.', ok: 'wouldn’t be', ops: { 'wouldn’t have been': 'El resultado es <b>ahora</b>: <b>wouldn’t be</b>.', 'wouldn’t be': 'Resultado en el presente: <b>would</b> y forma base.', 'won’t be': 'Es imaginario: <b>wouldn’t</b>.' } },
    },
    {
      punto: 'contraccion', titulo: '’d: had o would', resumen: 'I’d known / I’d have known',
      texto: ['Al hablar todo se contrae y <b>’d</b> puede ser <b>had</b> o <b>would</b>. Si sigue un participio, es <b>had</b>: <b>If I’d known</b>. Si sigue <b>have</b>, es <b>would</b>: <b>I’d have come</b>.', '<b>Would have</b> se dice muy rápido: «údav». Por eso hay quien escribe mal <b>would of</b>: siempre es <b>would have</b>.'],
      frases: [['If I’d known, I’d have come.', 'Si hubiera sabido, habría venido.'], ['If you’d asked, I’d have helped.', 'Si me hubieras pedido, te habría ayudado.'], ['We’d have won if we’d played better.', 'Habríamos ganado si hubiéramos jugado mejor.']],
      error: ['I would of come.', 'I would have come.'],
      guiada: { es: 'En «If I’d known», ¿qué es ’d?', q: '', frase: 'If I’d known, I’d have come.', ok: 'had, porque sigue un participio', ops: { 'had, porque sigue un participio': 'Después viene <b>known</b>, un participio: <b>had</b>.', 'would, porque es condicional': 'Si fuera <b>would</b>, después vendría <b>have</b>.', 'did, porque es pasado': '<b>’d</b> no es <b>did</b> acá.' } },
    },
  ],
  dialogo: {
    titulo: 'El vuelo perdido', texto: 'Mica le cuenta a su compañero Seba por qué no llegó a Bariloche ayer.',
    lineas: [
      ['Mica', 'I missed my flight to Bariloche yesterday!', '¡Ayer perdí el vuelo a Bariloche!', 'que'],
      ['Seba', 'Oh no! If you had left earlier, you wouldn’t have missed it.', '¡Uy! Si hubieras salido más temprano, no lo habrías perdido.', 'forma'],
      ['Mica', 'I know. If I’d taken a taxi, I’d have arrived on time.', 'Ya sé. Si hubiera tomado un taxi, habría llegado a tiempo.', 'contraccion'],
      ['Seba', 'What would you have done if there hadn’t been another flight?', '¿Qué habrías hecho si no hubiera habido otro vuelo?', 'negpreg'],
      ['Mica', 'I could have taken a bus, but it’s twenty hours!', 'Podría haber tomado un micro, ¡pero son veinte horas!', 'could'],
      ['Seba', 'Well, if you had caught that flight, you would be skiing now.', 'Bueno, si hubieras alcanzado ese vuelo, ahora estarías esquiando.', 'mixto'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'q1', punto: 'que', tipo: 'elegir', es: 'Si hubiera sabido, habría venido.', q: '', ops: ['If I had known, I would have come.', 'If I knew, I would have come.', 'If I had known, I will come.'], ok: ['If I had known, I would have come.'], frase: 'If I had known, I would have come.', porque: '<b>Had known</b> y <b>would have come</b>.' },
    { id: 'q2', punto: 'que', tipo: 'escribir', es: 'Si hubiera estudiado, habría aprobado.', q: 'If she had studied, she would have ___.', ok: ['passed'], errs: { pass: 'Después de <b>would have</b>, el participio.', past: 'Se escribe <b>passed</b>: <b>past</b> es «pasado».' }, frase: 'If she had studied, she would have passed.', porque: '<b>Would have passed</b>.' },
    { id: 'q3', punto: 'que', tipo: 'ordenar', es: 'Si no me hubieras llamado, me habría perdido la reunión.', ok: ['If you hadn’t called me, I would have missed the meeting.'], frase: 'If you hadn’t called me, I would have missed the meeting.', porque: '<b>Hadn’t called</b> y <b>would have missed</b>.' },
    { id: 'q4', punto: 'que', tipo: 'elegir', es: '«If I had known, I would have come.» ¿Fue?', q: '', ops: ['No, no fue.', 'Sí, fue.', 'Va a ir mañana.'], ok: ['No, no fue.'], frase: 'If I had known, I would have come.', porque: 'Imagina un pasado que no pasó.' },
    { id: 'q5', punto: 'que', tipo: 'elegir', es: '¿Para qué se usa mucho el tercer condicional?', q: '', ops: ['Para lamentarse o sentir alivio por algo del pasado.', 'Para hacer planes.', 'Para dar instrucciones.'], ok: ['Para lamentarse o sentir alivio por algo del pasado.'], frase: 'If I had known', porque: 'Otro pasado imaginado.' },
    { id: 'q6', punto: 'que', tipo: 'escribir', es: 'Si me hubieran invitado, habría ido.', q: 'If they had invited me, I would have ___.', ok: ['gone', 'come'], errs: { went: '<b>Went</b> es pasado. Va el participio: <b>gone</b>.', go: 'Va el participio: <b>gone</b>.' }, frase: 'If they had invited me, I would have gone.', porque: '<b>Go, went, gone</b>.' },

    { id: 'f1', punto: 'forma', tipo: 'elegir', es: 'Si me lo hubiera pedido, le habría dicho que sí.', q: 'If he ___ me, I would have said yes.', ops: ['had asked', 'would have asked', 'asked'], ok: ['had asked'], frase: 'If he had asked me, I would have said yes.', porque: '<b>If</b> con <b>had</b> y participio.' },
    { id: 'f2', punto: 'forma', tipo: 'escribir', es: 'Si hubiéramos tomado un taxi, habríamos llegado a tiempo.', q: 'If we ___ taken a taxi, we would have arrived on time.', ok: ['had'], errs: { would: '<b>Would</b> no va en la parte del <b>if</b>.', have: 'Va <b>had</b>.' }, frase: 'If we had taken a taxi, we would have arrived on time.', porque: '<b>Had taken</b>.' },
    { id: 'f3', punto: 'forma', tipo: 'ordenar', es: 'Si hubiera llegado antes, la habría visto.', ok: ['If I had arrived earlier, I would have seen her.'], frase: 'If I had arrived earlier, I would have seen her.', porque: 'Condición y resultado en el pasado.' },
    { id: 'f4', punto: 'forma', tipo: 'elegir', es: 'Si hubiera sabido, habría venido. ¿Cuál está bien?', q: '', ops: ['If I had known, I would have come.', 'If I would have known, I would have come.', 'If I had known, I would had come.'], ok: ['If I had known, I would have come.'], frase: 'If I had known, I would have come.', porque: '<b>Would</b> nunca en la parte del <b>if</b>.' },
    { id: 'f5', punto: 'forma', tipo: 'escribir', es: 'Si hubiera visto la señal, habría parado.', q: 'If I had seen the sign, I would have ___.', ok: ['stopped'], errs: { stop: 'Va el participio.', stoped: 'Se dobla la p: <b>stopped</b>.' }, frase: 'If I had seen the sign, I would have stopped.', porque: '<b>Would have stopped</b>.' },
    { id: 'f6', punto: 'forma', tipo: 'elegir', es: '¿Qué va en la parte del «if» en el tercer condicional?', q: '', ops: ['had y el participio', 'would have y el participio', 'el pasado simple'], ok: ['had y el participio'], frase: 'If I had known', porque: '<b>If I had known</b>.' },

    { id: 'n1', punto: 'negpreg', tipo: 'elegir', es: 'Si no hubieras llamado, no me habría despertado.', q: 'If you hadn’t called, I ___ up.', ops: ['wouldn’t have woken', 'wouldn’t woke', 'hadn’t woken'], ok: ['wouldn’t have woken'], frase: 'If you hadn’t called, I wouldn’t have woken up.', porque: '<b>Wouldn’t have</b> y el participio <b>woken</b>.' },
    { id: 'n2', punto: 'negpreg', tipo: 'escribir', es: '¿Qué habrías hecho?', q: 'What would you have ___?', ok: ['done'], errs: { did: '<b>Did</b> es pasado. Va el participio: <b>done</b>.', do: 'Va el participio: <b>done</b>.' }, frase: 'What would you have done?', porque: '<b>Would have done</b>.' },
    { id: 'n3', punto: 'negpreg', tipo: 'ordenar', es: 'Si hubiéramos corrido, no habríamos llegado tarde.', ok: ['If we had run, we wouldn’t have been late.'], frase: 'If we had run, we wouldn’t have been late.', porque: '<b>Wouldn’t have been</b>.' },
    { id: 'n4', punto: 'negpreg', tipo: 'escribir', es: 'Si no hubiera llovido, habríamos ido a la playa.', q: 'If it ___ rained, we would have gone to the beach.', ok: ['hadn’t', 'had not'], errs: { 'didn’t': 'Para un pasado imaginado: <b>hadn’t</b>.', 'wouldn’t have': '<b>Would</b> no va en la parte del <b>if</b>.' }, frase: 'If it hadn’t rained, we would have gone to the beach.', porque: '<b>Hadn’t rained</b>.' },
    { id: 'n5', punto: 'negpreg', tipo: 'elegir', es: '¿Habrías venido si te hubiera invitado?', q: '', ops: ['Would you have come if I had invited you?', 'Would you came if I had invited you?', 'Had you come if I would have invited you?'], ok: ['Would you have come if I had invited you?'], frase: 'Would you have come if I had invited you?', porque: '<b>Would you have</b> y participio.' },
    { id: 'n6', punto: 'negpreg', tipo: 'escribir', es: 'No habría aprobado sin tu ayuda.', q: 'I ___ have passed without your help.', ok: ['wouldn’t', 'would not'], errs: { 'won’t': 'Es imaginario: <b>wouldn’t</b>.', 'didn’t': 'En el resultado: <b>wouldn’t</b>.' }, frase: 'I wouldn’t have passed without your help.', porque: '<b>Wouldn’t have passed</b>.' },

    { id: 'c1', punto: 'could', tipo: 'elegir', es: 'Si me hubieras dicho, te habría podido ayudar.', q: 'If you had told me, I ___.', ops: ['could have helped', 'could helped', 'can have helped'], ok: ['could have helped'], frase: 'If you had told me, I could have helped.', porque: '<b>Could have</b> y el participio.' },
    { id: 'c2', punto: 'could', tipo: 'escribir', es: 'Si hubiéramos corrido, quizás alcanzábamos el colectivo.', q: 'If we had run, we ___ have caught the bus.', ok: ['might', 'could', 'may'], errs: { would: 'Se entiende, pero «quizás» es <b>might</b>.' }, frase: 'If we had run, we might have caught the bus.', porque: '<b>Might have</b>: quizás habría.' },
    { id: 'c3', punto: 'could', tipo: 'ordenar', es: 'Podría haber ganado si no se hubiera caído.', ok: ['She could have won if she hadn’t fallen.'], frase: 'She could have won if she hadn’t fallen.', porque: '<b>Could have won</b>.' },
    { id: 'c4', punto: 'could', tipo: 'elegir', es: '¿Qué quiere decir «might have»?', q: '', ops: ['quizás habría', 'seguro habría', 'debería'], ok: ['quizás habría'], frase: 'we might have caught it', porque: '<b>Might</b> marca duda.' },
    { id: 'c5', punto: 'could', tipo: 'escribir', es: 'Si me hubieras avisado, te habría podido ir a buscar.', q: 'If you had told me, I could have ___ you up.', ok: ['picked'], errs: { pick: 'Va el participio: <b>picked</b>.', picking: 'Va el participio.' }, frase: 'If you had told me, I could have picked you up.', porque: '<b>Pick up</b>: ir a buscar.' },
    { id: 'c6', punto: 'could', tipo: 'elegir', es: 'Si hubiera practicado más, quizás habría ganado.', q: '', ops: ['If I had practised more, I might have won.', 'If I had practised more, I might won.', 'If I might have practised more, I had won.'], ok: ['If I had practised more, I might have won.'], frase: 'If I had practised more, I might have won.', porque: '<b>Might have won</b>.' },

    { id: 'x1', punto: 'mixto', tipo: 'elegir', es: 'Si hubiera estudiado medicina, ahora sería médico.', q: 'If I had studied medicine, I ___ a doctor now.', ops: ['would be', 'would have been', 'will be'], ok: ['would be'], frase: 'If I had studied medicine, I would be a doctor now.', porque: 'El resultado es <b>ahora</b>: <b>would be</b>.' },
    { id: 'x2', punto: 'mixto', tipo: 'escribir', es: 'Si hubiera aceptado el trabajo, ahora viviría en Madrid.', q: 'If she had taken the job, she would ___ in Madrid now.', ok: ['live', 'be living'], errs: { lived: 'Después de <b>would</b>, forma base.', 'have lived': 'El resultado es ahora: <b>would live</b>.' }, frase: 'If she had taken the job, she would live in Madrid now.', porque: '<b>Would live</b>, en el presente.' },
    { id: 'x3', punto: 'mixto', tipo: 'ordenar', es: 'Si no hubiera comido tanto, ahora no me sentiría mal.', ok: ['If I hadn’t eaten so much, I wouldn’t feel sick now.'], frase: 'If I hadn’t eaten so much, I wouldn’t feel sick now.', porque: 'Pasado que cambia el presente.' },
    { id: 'x4', punto: 'mixto', tipo: 'escribir', es: 'Si hubiera dormido bien, ahora no estaría cansado.', q: 'If I had slept well, I ___ be tired now.', ok: ['wouldn’t', 'would not'], errs: { 'won’t': 'Es imaginario: <b>wouldn’t</b>.', 'hadn’t': 'En el resultado: <b>wouldn’t</b>.' }, frase: 'If I had slept well, I wouldn’t be tired now.', porque: '<b>Wouldn’t be</b>: ahora.' },
    { id: 'x5', punto: 'mixto', tipo: 'elegir', es: '¿Por qué «I would be» y no «I would have been» en «…a doctor now»?', q: '', ops: ['Porque el resultado es en el presente.', 'Porque be es irregular.', 'Porque hay un now al principio.'], ok: ['Porque el resultado es en el presente.'], frase: 'I would be a doctor now.', porque: 'Resultado de ahora: <b>would</b> y forma base.' },
    { id: 'x6', punto: 'mixto', tipo: 'elegir', es: 'Si hubiera ahorrado, ahora tendría un auto.', q: '', ops: ['If I had saved, I would have a car now.', 'If I saved, I would have had a car now.', 'If I had saved, I had a car now.'], ok: ['If I had saved, I would have a car now.'], frase: 'If I had saved, I would have a car now.', porque: '<b>Would have</b> acá es «tendría»: <b>have</b> es el verbo tener.' },

    { id: 'k1', punto: 'contraccion', tipo: 'elegir', es: 'En «If I’d known», ¿qué es ’d?', q: '', ops: ['had', 'would', 'did'], ok: ['had'], frase: 'If I’d known', porque: 'Sigue un participio: <b>had</b>.' },
    { id: 'k2', punto: 'contraccion', tipo: 'elegir', es: 'En «I’d have come», ¿qué es ’d?', q: '', ops: ['would', 'had', 'did'], ok: ['would'], frase: 'I’d have come', porque: 'Sigue <b>have</b>: <b>would</b>.' },
    { id: 'k3', punto: 'contraccion', tipo: 'ordenar', es: 'Si hubiera sabido, habría venido (con contracciones).', ok: ['If I’d known, I’d have come.'], frase: 'If I’d known, I’d have come.', porque: '<b>I’d known</b> (had) y <b>I’d have</b> (would).' },
    { id: 'k4', punto: 'contraccion', tipo: 'escribir', es: 'Habría venido (sin contraer).', q: 'I would ___ come.', ok: ['have'], errs: { of: 'Suena parecido, pero se escribe <b>have</b>.', had: 'Después de <b>would</b> va <b>have</b>.' }, frase: 'I would have come.', porque: 'Siempre <b>would have</b>, nunca <b>would of</b>.' },
    { id: 'k5', punto: 'contraccion', tipo: 'elegir', es: '¿Cuál está bien escrito?', q: '', ops: ['I would have helped.', 'I would of helped.', 'I would’ve of helped.'], ok: ['I would have helped.'], frase: 'I would have helped.', porque: '<b>Would of</b> es un error de oído.' },
    { id: 'k6', punto: 'contraccion', tipo: 'ordenar', es: 'Habríamos ganado si hubiéramos jugado mejor.', ok: ['We’d have won if we’d played better.'], frase: 'We’d have won if we’d played better.', porque: '<b>We’d have</b> (would) y <b>we’d played</b> (had).' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá algo que habrías hecho distinto en el pasado.', modelo: 'If I had known about the sale, I would have bought the jacket.', trad: 'Si hubiera sabido de la oferta, me habría comprado la campera.', mirar: ['Had y participio en el if.', 'Would have y participio.'] },
    { id: 'w2', es: 'Contá algo que salió bien gracias a alguien.', modelo: 'If my sister hadn’t helped me, I wouldn’t have finished on time.', trad: 'Si mi hermana no me hubiera ayudado, no habría terminado a tiempo.', mirar: ['Hadn’t y wouldn’t have.'] },
    { id: 'w3', es: 'Contá una decisión del pasado que cambiaría tu presente.', modelo: 'If I had moved to Córdoba, I would live near my cousins now.', trad: 'Si me hubiera mudado a Córdoba, ahora viviría cerca de mis primos.', mirar: ['Resultado de ahora con would y forma base.'] },
  ],
  pron: `a:a about:abáut another:anáder arrived:aráivd asked:askt bariloche:barilóche be:bi beach:bíich been:bin better:béter bought:bot bus:bas but:bat called:cold car:car caught:cot come:cam could:kud cousins:kásins córdoba:córdoba doctor:dóctor
done:dan earlier:érlier eaten:íiten fallen:fólen feel:fíil finished:fínisht flight:fláit gone:gon had:jad hadn't:jádent have:jav he:ji help:jelp helped:jelpt her:jer hours:áuers i:ái i'd:áid if:if in:in invited:inváitid it:it it's:its
jacket:yáket job:dyab know:nóu known:nóun late:léit left:left live:liv madrid:madríd me:mi medicine:médisin meeting:míiting might:máit missed:mist more:mor moved:muvd much:mach my:mái near:níer no:nóu now:náu oh:óu on:on passed:past
picked:pikt plane:pléin played:pléid practised:práktist rained:réind run:ran said:sed sale:séil saved:séivd seen:síin she:shi sick:sik sign:sáin sister:síster skiing:skíiin slept:slept so:sóu stopped:stopt studied:stádid taken:téiken
taxi:táksi that:dat the:de there:der they:déi time:táim tired:táierd to:tu told:tóuld twenty:tuénti up:ap we:ui we'd:uid well:uél what:uát without:uidáut woken:uóuken won:uán would:uud wouldn't:uúdent yes:ies yesterday:iésterdei you:iu
you'd:iud your:ior`,
};
