// Clase «wish / if only». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B2-08 (oskarko, CC BY 4.0).
export default {
  id: 'B2-08',
  titulo: 'Wish, if only: ojalá', corto: 'wish / if only',
  bajada: 'Vas a poder expresar deseos que no son reales, lamentarte por el pasado y quejarte con educación.',
  centro: { en: 'I wish I had more time. If only I hadn’t accepted that job!', es: 'Ojalá tuviera más tiempo. ¡Ojalá no hubiera aceptado ese trabajo!', texto: '<b>Wish</b> e <b>if only</b> expresan deseos <b>irreales</b>: el verbo da un paso atrás. Presente → pasado simple; pasado → past perfect.' },
  ramas: [
    {
      punto: 'presente', titulo: 'Ojalá ahora', resumen: 'I wish I had more time',
      texto: ['Para algo que querés que <b>fuera distinto ahora</b>: <b>wish</b> y el <b>pasado simple</b>. <b>I wish I had more time</b> (ojalá tuviera más tiempo, pero no tengo).', 'Con «poder», <b>could</b>: <b>I wish I could drive</b> (ojalá supiera manejar).'],
      frases: [['I wish I had more time.', 'Ojalá tuviera más tiempo.'], ['I wish I could drive.', 'Ojalá supiera manejar.'], ['She wishes she lived by the sea.', 'Ojalá viviera cerca del mar, piensa ella.']],
      error: ['I wish I have more money.', 'I wish I had more money.'],
      guiada: { es: 'Ojalá hablara chino.', q: 'I wish I ___ Chinese.', frase: 'I wish I spoke Chinese.', ok: 'spoke', ops: { speak: 'Deseo irreal: un paso atrás, <b>spoke</b>.', spoke: '<b>Wish</b> y pasado simple.', 'had spoken': 'Eso sería sobre el pasado. Ahora: <b>spoke</b>.' } },
    },
    {
      punto: 'pasado', titulo: 'Ojalá antes', resumen: 'I wish I had studied more',
      texto: ['Para lamentarte por algo del <b>pasado</b>, que ya no se puede cambiar: <b>wish</b> y el <b>past perfect</b>.', '<b>I wish I had studied more</b> (ojalá hubiera estudiado más). <b>I wish I hadn’t eaten so much</b> (ojalá no hubiera comido tanto).'],
      frases: [['I wish I had studied more.', 'Ojalá hubiera estudiado más.'], ['I wish I hadn’t eaten so much!', '¡Ojalá no hubiera comido tanto!'], ['He wishes he had taken the job.', 'Él lamenta no haber aceptado el trabajo.']],
      error: ['I wish I studied more last year.', 'I wish I had studied more last year.'],
      guiada: { es: 'Ojalá no hubiera dicho eso.', q: 'I wish I ___ that.', frase: 'I wish I hadn’t said that.', ok: 'hadn’t said', ops: { 'didn’t say': 'Es sobre el pasado: past perfect, <b>hadn’t said</b>.', 'hadn’t said': 'Lamento del pasado: <b>hadn’t said</b>.', 'wouldn’t say': '<b>Would</b> es para quejas sobre otros.' } },
    },
    {
      punto: 'quejas', titulo: 'Quejas: wish + would', resumen: 'I wish you would stop!',
      texto: ['Para quejarte de lo que <b>otra persona</b> hace o no hace: <b>wish</b>, la persona y <b>would</b>. <b>I wish you would stop shouting!</b> (¡a ver si dejás de gritar!).', 'No se usa con uno mismo: <b>I wish I would…</b> está mal. Para vos, va el pasado: <b>I wish I could stop.</b>'],
      frases: [['I wish you would stop shouting!', '¡Ojalá dejaras de gritar!'], ['I wish it would stop raining.', 'Ojalá parara de llover.'], ['I wish my neighbours wouldn’t play loud music.', 'Ojalá mis vecinos no pusieran la música tan fuerte.']],
      error: ['I wish I would stop smoking.', 'I wish I could stop smoking.'],
      guiada: { es: '¡Ojalá dejaras de interrumpirme!', q: 'I wish you ___ interrupting me!', frase: 'I wish you would stop interrupting me!', ok: 'would stop', ops: { stop: 'Queja sobre otra persona: <b>would stop</b>.', 'would stop': '<b>Wish</b>, persona y <b>would</b>.', 'will stop': 'Va <b>would</b>.' } },
    },
    {
      punto: 'ifonly', titulo: 'If only', resumen: 'If only I knew!',
      texto: ['<b>If only</b> es como <b>wish</b>, pero <b>más intenso</b>: «¡ojalá!», «¡si tan solo…!».', 'Sigue las mismas reglas: <b>If only I knew her number!</b> (presente) <b>If only I hadn’t said that!</b> (pasado).'],
      frases: [['If only I knew her number!', '¡Si tan solo supiera su número!'], ['If only I hadn’t said that!', '¡Ojalá no hubiera dicho eso!'], ['If only we lived by the sea.', 'Si tan solo viviéramos cerca del mar.']],
      error: ['If only I know her number!', 'If only I knew her number!'],
      guiada: { es: '¡Si tan solo hubiera llegado a tiempo!', q: 'If only I ___ on time!', frase: 'If only I had arrived on time!', ok: 'had arrived', ops: { arrived: 'Es sobre el pasado: <b>had arrived</b>.', 'had arrived': 'Lamento del pasado.', arrive: 'Hace falta el paso atrás: <b>had arrived</b>.' } },
    },
    {
      punto: 'were', titulo: 'Was o were', resumen: 'I wish I were taller',
      texto: ['Con <b>be</b>, la forma cuidada es <b>were</b> para todas las personas: <b>I wish I were taller.</b>', 'En el habla informal muchos dicen <b>I wish I was taller</b>, y los diccionarios lo aceptan. En un examen, mejor <b>were</b>.'],
      frases: [['I wish I were taller.', 'Ojalá fuera más alto.'], ['She wishes she were on holiday.', 'Ojalá estuviera de vacaciones, piensa ella.'], ['I wish it were Friday.', 'Ojalá fuera viernes.']],
      error: ['I wish I am taller.', 'I wish I were taller.'],
      guiada: { es: 'Ojalá estuviera acá.', q: 'I wish she ___ here.', frase: 'I wish she were here.', ok: 'were', ops: { is: 'Deseo irreal: un paso atrás, <b>were</b>.', were: 'Forma cuidada: <b>were</b>.', 'would be': 'Con <b>be</b> va <b>were</b>.' } },
    },
    {
      punto: 'hope', titulo: 'Wish o hope', resumen: 'I hope you pass / I wish I were',
      texto: ['<b>Hope</b> es para algo <b>posible</b>, con el tiempo normal: <b>I hope you pass!</b> (espero que apruebes).', '<b>Wish</b> es para algo <b>irreal</b>, con el paso atrás: <b>I wish I were rich.</b> <b>I wish you pass</b> está mal.'],
      frases: [['I hope you pass the exam!', '¡Espero que apruebes el examen!'], ['I wish I were rich.', 'Ojalá fuera rico.'], ['I hope it doesn’t rain tomorrow.', 'Espero que mañana no llueva.']],
      error: ['I wish you pass the exam.', 'I hope you pass the exam.'],
      guiada: { es: 'Espero que te guste el regalo.', q: 'I ___ you like the present.', frase: 'I hope you like the present.', ok: 'hope', ops: { wish: 'Es algo posible: <b>hope</b>.', hope: 'Posible: <b>hope</b> y tiempo normal.', want: 'Para «espero que», <b>hope</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Lunes de lluvia', texto: 'Dos compañeros de trabajo se quejan un lunes a la mañana.',
    lineas: [
      ['Sole', 'I wish it were Friday.', 'Ojalá fuera viernes.', 'were'],
      ['Rama', 'Me too. I wish I had more holidays.', 'Yo también. Ojalá tuviera más vacaciones.', 'presente'],
      ['Sole', 'I wish I hadn’t stayed up so late last night.', 'Ojalá no me hubiera quedado despierta hasta tan tarde anoche.', 'pasado'],
      ['Rama', 'And I wish the boss would stop calling meetings at eight!', '¡Y ojalá el jefe dejara de poner reuniones a las ocho!', 'quejas'],
      ['Sole', 'If only we could work from home on Mondays!', '¡Si tan solo pudiéramos trabajar desde casa los lunes!', 'ifonly'],
      ['Rama', 'Well, I hope the coffee machine is working today.', 'Bueno, espero que la máquina de café ande hoy.', 'hope'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'p1', punto: 'presente', tipo: 'elegir', es: 'Ojalá tuviera más tiempo.', q: 'I wish I ___ more time.', ops: ['had', 'have', 'would have'], ok: ['had'], frase: 'I wish I had more time.', porque: 'Un paso atrás: <b>had</b>.' },
    { id: 'p2', punto: 'presente', tipo: 'escribir', es: 'Ojalá supiera manejar.', q: 'I wish I ___ drive.', ok: ['could'], errs: { can: 'Un paso atrás: <b>could</b>.', would: 'Para uno mismo, <b>could</b>.' }, frase: 'I wish I could drive.', porque: '<b>Can</b> → <b>could</b>.' },
    { id: 'p3', punto: 'presente', tipo: 'ordenar', es: 'Ojalá viviera cerca del mar, piensa ella.', ok: ['She wishes she lived by the sea.'], frase: 'She wishes she lived by the sea.', porque: '<b>Wishes</b> y pasado simple.' },
    { id: 'p4', punto: 'presente', tipo: 'escribir', es: 'Ojalá hablara chino.', q: 'I wish I ___ Chinese.', ok: ['spoke', 'could speak'], errs: { speak: 'Un paso atrás: <b>spoke</b>.', speaked: '<b>Speak</b> es irregular: <b>spoke</b>.' }, frase: 'I wish I spoke Chinese.', porque: '<b>Spoke</b>.' },
    { id: 'p5', punto: 'presente', tipo: 'elegir', es: 'Ojalá tuviera más plata. ¿Cuál está bien?', q: '', ops: ['I wish I had more money.', 'I wish I have more money.', 'I wish I would have more money.'], ok: ['I wish I had more money.'], frase: 'I wish I had more money.', porque: 'Presente irreal: pasado simple.' },
    { id: 'p6', punto: 'presente', tipo: 'elegir', es: 'Ojalá conociera a más gente acá.', q: 'I wish I ___ more people here.', ops: ['knew', 'know', 'had known'], ok: ['knew'], frase: 'I wish I knew more people here.', porque: '<b>Know</b> → <b>knew</b>.' },

    { id: 'a1', punto: 'pasado', tipo: 'elegir', es: 'Ojalá hubiera estudiado más.', q: 'I wish I ___ more.', ops: ['had studied', 'studied', 'would study'], ok: ['had studied'], frase: 'I wish I had studied more.', porque: 'Lamento del pasado: past perfect.' },
    { id: 'a2', punto: 'pasado', tipo: 'escribir', es: '¡Ojalá no hubiera comido tanto!', q: 'I wish I ___ eaten so much!', ok: ['hadn’t', 'had not'], errs: { 'didn’t': 'Es sobre el pasado: <b>hadn’t</b>.', 'haven’t': 'Va <b>hadn’t</b>.' }, frase: 'I wish I hadn’t eaten so much!', porque: '<b>Hadn’t eaten</b>.' },
    { id: 'a3', punto: 'pasado', tipo: 'ordenar', es: 'Él lamenta no haber aceptado el trabajo.', ok: ['He wishes he had taken the job.'], frase: 'He wishes he had taken the job.', porque: '<b>Had taken</b>.' },
    { id: 'a4', punto: 'pasado', tipo: 'escribir', es: 'Ojalá no hubiera dicho eso.', q: 'I wish I hadn’t ___ that.', ok: ['said'], errs: { say: 'Va el participio: <b>said</b>.', sayed: '<b>Say</b> es irregular: <b>said</b>.' }, frase: 'I wish I hadn’t said that.', porque: '<b>Hadn’t said</b>.' },
    { id: 'a5', punto: 'pasado', tipo: 'elegir', es: 'Ojalá hubiera traído campera.', q: '', ops: ['I wish I had brought a jacket.', 'I wish I brought a jacket yesterday.', 'I wish I would bring a jacket.'], ok: ['I wish I had brought a jacket.'], frase: 'I wish I had brought a jacket.', porque: '<b>Had brought</b>.' },
    { id: 'a6', punto: 'pasado', tipo: 'elegir', es: '¿Qué tiempo va con «wish» para lamentar algo del pasado?', q: '', ops: ['past perfect', 'pasado simple', 'presente'], ok: ['past perfect'], frase: 'I wish I had studied.', porque: 'Un paso atrás del pasado.' },

    { id: 'q1', punto: 'quejas', tipo: 'elegir', es: '¡Ojalá dejaras de gritar!', q: 'I wish you ___ shouting!', ops: ['would stop', 'stop', 'will stop'], ok: ['would stop'], frase: 'I wish you would stop shouting!', porque: 'Queja: <b>would</b>.' },
    { id: 'q2', punto: 'quejas', tipo: 'escribir', es: 'Ojalá parara de llover.', q: 'I wish it ___ stop raining.', ok: ['would'], errs: { will: 'Va <b>would</b>.', could: 'Para quejarse de algo que no depende de uno: <b>would</b>.' }, frase: 'I wish it would stop raining.', porque: '<b>Wish it would</b>.' },
    { id: 'q3', punto: 'quejas', tipo: 'ordenar', es: 'Ojalá mis vecinos no pusieran la música tan fuerte.', ok: ['I wish my neighbours wouldn’t play loud music.'], frase: 'I wish my neighbours wouldn’t play loud music.', porque: '<b>Wouldn’t</b> en la queja.' },
    { id: 'q4', punto: 'quejas', tipo: 'elegir', es: 'Ojalá pudiera dejar de fumar (yo).', q: '', ops: ['I wish I could stop smoking.', 'I wish I would stop smoking.', 'I wish I will stop smoking.'], ok: ['I wish I could stop smoking.'], frase: 'I wish I could stop smoking.', porque: 'Con uno mismo no va <b>would</b>.' },
    { id: 'q5', punto: 'quejas', tipo: 'escribir', es: '¡Ojalá dejaras de interrumpirme!', q: 'I wish you would stop ___ me!', ok: ['interrupting'], errs: { interrupt: 'Después de <b>stop</b>, -ing.' }, frase: 'I wish you would stop interrupting me!', porque: '<b>Stop</b> y -ing.' },
    { id: 'q6', punto: 'quejas', tipo: 'elegir', es: '¿Para qué sirve «wish + would»?', q: '', ops: ['Para quejarse de lo que hace otro.', 'Para lamentar el pasado.', 'Para algo posible.'], ok: ['Para quejarse de lo que hace otro.'], frase: 'I wish you would listen.', porque: 'Queja sobre otra persona o cosa.' },

    { id: 'o1', punto: 'ifonly', tipo: 'elegir', es: '¡Si tan solo supiera su número!', q: 'If only I ___ her number!', ops: ['knew', 'know', 'had know'], ok: ['knew'], frase: 'If only I knew her number!', porque: 'Presente irreal: <b>knew</b>.' },
    { id: 'o2', punto: 'ifonly', tipo: 'escribir', es: '¡Si tan solo hubiera llegado a tiempo!', q: 'If only I ___ arrived on time!', ok: ['had'], errs: { have: 'Pasado: <b>had</b>.', would: 'Va <b>had</b>.' }, frase: 'If only I had arrived on time!', porque: '<b>Had arrived</b>.' },
    { id: 'o3', punto: 'ifonly', tipo: 'ordenar', es: 'Si tan solo viviéramos cerca del mar.', ok: ['If only we lived by the sea.'], frase: 'If only we lived by the sea.', porque: '<b>If only</b> y pasado simple.' },
    { id: 'o4', punto: 'ifonly', tipo: 'escribir', es: '¡Ojalá no hubiera dicho eso!', q: 'If ___ I hadn’t said that!', ok: ['only'], errs: { just: 'Se dice <b>If only</b>.' }, frase: 'If only I hadn’t said that!', porque: '<b>If only</b>.' },
    { id: 'o5', punto: 'ifonly', tipo: 'elegir', es: '¿En qué se diferencia «if only» de «wish»?', q: '', ops: ['Es más intenso.', 'Es para cosas posibles.', 'Va con presente.'], ok: ['Es más intenso.'], frase: 'If only I knew!', porque: 'Mismas reglas, más emoción.' },
    { id: 'o6', punto: 'ifonly', tipo: 'elegir', es: '¡Si tan solo pudiera ayudarte!', q: '', ops: ['If only I could help you!', 'If only I can help you!', 'If only I would help you!'], ok: ['If only I could help you!'], frase: 'If only I could help you!', porque: '<b>Could</b>.' },

    { id: 'w4', punto: 'were', tipo: 'elegir', es: 'Ojalá fuera más alto.', q: 'I wish I ___ taller.', ops: ['were', 'am', 'would be'], ok: ['were'], frase: 'I wish I were taller.', porque: 'Forma cuidada: <b>were</b>.' },
    { id: 'w5', punto: 'were', tipo: 'escribir', es: 'Ojalá estuviera acá.', q: 'I wish she ___ here.', ok: ['were', 'was'], errs: { is: 'Un paso atrás: <b>were</b>.', 'would be': 'Con <b>be</b>: <b>were</b>.' }, frase: 'I wish she were here.', porque: '<b>Were</b> (o <b>was</b> al hablar).' },
    { id: 'w6', punto: 'were', tipo: 'ordenar', es: 'Ojalá fuera viernes.', ok: ['I wish it were Friday.'], frase: 'I wish it were Friday.', porque: '<b>It were</b>.' },
    { id: 'w7', punto: 'were', tipo: 'escribir', es: 'Ojalá estuviéramos de vacaciones.', q: 'I wish we ___ on holiday.', ok: ['were'], errs: { are: 'Un paso atrás: <b>were</b>.', was: 'Con <b>we</b>, <b>were</b>.' }, frase: 'I wish we were on holiday.', porque: '<b>We were</b>.' },
    { id: 'w8', punto: 'were', tipo: 'elegir', es: '¿«I wish I was taller» está mal?', q: '', ops: ['No, es informal; were es la forma cuidada.', 'Sí, siempre.', 'Solo en preguntas.'], ok: ['No, es informal; were es la forma cuidada.'], frase: 'I wish I were taller.', porque: 'En un examen, <b>were</b>.' },
    { id: 'w9', punto: 'were', tipo: 'elegir', es: 'Ojalá estuviera en la playa.', q: 'I wish I ___ at the beach.', ops: ['were', 'am', 'be'], ok: ['were'], frase: 'I wish I were at the beach.', porque: '<b>Were</b>.' },

    { id: 'h1', punto: 'hope', tipo: 'elegir', es: '¡Espero que apruebes el examen!', q: 'I ___ you pass the exam!', ops: ['hope', 'wish', 'would'], ok: ['hope'], frase: 'I hope you pass the exam!', porque: 'Posible: <b>hope</b>.' },
    { id: 'h2', punto: 'hope', tipo: 'escribir', es: 'Espero que mañana no llueva.', q: 'I hope it ___ rain tomorrow.', ok: ['doesn’t', 'does not', 'won’t'], errs: { 'didn’t': 'Con <b>hope</b>, tiempo normal: <b>doesn’t</b>.', 'wouldn’t': 'Con <b>hope</b>, tiempo normal.' }, frase: 'I hope it doesn’t rain tomorrow.', porque: '<b>Hope</b> y presente.' },
    { id: 'h3', punto: 'hope', tipo: 'ordenar', es: 'Ojalá fuera rico.', ok: ['I wish I were rich.'], frase: 'I wish I were rich.', porque: 'Irreal: <b>wish</b>.' },
    { id: 'h4', punto: 'hope', tipo: 'elegir', es: 'Espero que te guste el regalo.', q: '', ops: ['I hope you like the present.', 'I wish you like the present.', 'I wish you liked the present tomorrow.'], ok: ['I hope you like the present.'], frase: 'I hope you like the present.', porque: 'Posible: <b>hope</b>.' },
    { id: 'h5', punto: 'hope', tipo: 'escribir', es: 'Espero que te mejores pronto.', q: 'I ___ you feel better soon.', ok: ['hope'], errs: { wish: 'Es posible: <b>hope</b>.' }, frase: 'I hope you feel better soon.', porque: '<b>Hope</b>.' },
    { id: 'h6', punto: 'hope', tipo: 'elegir', es: '¿Cuál es para algo posible?', q: '', ops: ['hope', 'wish', 'if only'], ok: ['hope'], frase: 'I hope you pass!', porque: '<b>Wish</b> e <b>if only</b> son irreales.' },
  ],
  escribir: [
    { id: 'w1', es: 'Escribí algo que desearías que fuera distinto en tu vida ahora.', modelo: 'I wish I had more free time during the week.', trad: 'Ojalá tuviera más tiempo libre durante la semana.', mirar: ['Wish y pasado simple.'] },
    { id: 'w2', es: 'Escribí algo que lamentás del pasado.', modelo: 'I wish I had learned to play the piano as a child.', trad: 'Ojalá hubiera aprendido a tocar el piano de chico.', mirar: ['Wish y past perfect.'] },
    { id: 'w3', es: 'Quejate de algo que hace otra persona.', modelo: 'I wish my brother would answer my messages.', trad: 'Ojalá mi hermano contestara mis mensajes.', mirar: ['Wish, persona y would.'] },
  ],
  pron: `a:a accepted:akséptid and:and answer:ánser arrived:aráivd as:as at:at beach:bíich better:béter boss:bos brother:bráder brought:brot by:bái calling:kólin child:cháild chinese:chainís coffee:cófi could:kud doesn't:dásnt drive:dráiv during:diúring
eaten:íiten eight:éit exam:igsám feel:fíil free:frii friday:fráidei from:from had:jad hadn't:jádent he:ji help:jelp her:jer here:jíer holiday:jólidei holidays:jólideis home:jóum hope:jóup i:ái if:if interrupting:interráptin is:is it:it
jacket:yáket job:dyab knew:niu last:last late:léit learned:lernd like:láik listen:lísen lived:livd loud:láud machine:mashíin me:mi meetings:míitings messages:mésichis mondays:mándeis money:máni more:mor much:mach music:miúsik my:mái
neighbours:néibers night:náit number:námber on:on only:óunli pass:pas people:píipol piano:piáno play:pléi present:présent rain:réin raining:réining rich:rich said:sed sea:sii she:shi shouting:sháutin smoking:smóukin so:sóu soon:sun
spoke:spóuk stayed:stéid stop:stop studied:stádid taken:téiken taller:tóler that:dat the:de time:táim to:tu today:tudéi tomorrow:tumórou too:tu up:ap we:ui week:uíik well:uél were:uér wish:uísh wishes:uíshis work:uérk working:uérking
would:uud wouldn't:uúdent you:iu`,
};
