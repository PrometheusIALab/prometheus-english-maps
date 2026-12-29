// Clase «already, yet, just, still». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B1-02 (oskarko, CC BY 4.0).
export default {
  id: 'B1-02',
  titulo: 'Already, yet, just, still', corto: 'ya, todavía',
  bajada: 'Vas a poder decir si algo ya pasó, si todavía no y si acaba de pasar.',
  centro: { en: 'I’ve already paid, but the food hasn’t arrived yet.', es: 'Ya pagué, pero la comida todavía no llegó.', texto: 'Con el present perfect, <b>already</b> (ya), <b>yet</b> (¿ya?, todavía no), <b>just</b> (acabar de) y <b>still</b> (todavía) dicen cómo va algo hasta ahora.' },
  ramas: [
    {
      punto: 'already', titulo: 'Already: ya', resumen: 'I’ve already eaten',
      texto: ['<b>Already</b> es «ya» en frases afirmativas: algo pasó, a veces antes de lo esperado. <b>I’ve already eaten.</b>', 'Va entre <b>have</b> y el participio. En una pregunta, al final, muestra sorpresa: <b>Have you finished already?</b> (¿ya terminaste, tan rápido?).'],
      frases: [['I’ve already eaten.', 'Ya comí.'], ['She’s already left.', 'Ella ya se fue.'], ['We’ve already seen this film.', 'Ya vimos esta película.']],
      error: ['I’ve finished yet.', 'I’ve already finished.'],
      guiada: { es: 'Ya hice la tarea.', q: 'I’ve ___ done my homework.', frase: 'I’ve already done my homework.', ok: 'already', ops: { yet: '<b>Yet</b> va en negativas y preguntas. En afirmativa, <b>already</b>.', already: '«Ya», en afirmativa: <b>already</b>.', still: '<b>Still</b> es «todavía».' } },
    },
    {
      punto: 'yet', titulo: 'Yet: todavía no', resumen: 'I haven’t paid yet',
      texto: ['En negativa, <b>yet</b> es «todavía no»: <b>I haven’t paid yet</b>. Algo que esperás que pase, pero no pasó.', 'Va <b>al final</b> de la frase.'],
      frases: [['I haven’t paid yet.', 'Todavía no pagué.'], ['She hasn’t replied yet.', 'Ella todavía no contestó.'], ['The bus hasn’t arrived yet.', 'El colectivo todavía no llegó.']],
      error: ['I haven’t yet paid.', 'I haven’t paid yet.'],
      guiada: { es: 'Todavía no terminamos.', q: 'We haven’t finished ___.', frase: 'We haven’t finished yet.', ok: 'yet', ops: { already: '<b>Already</b> va en afirmativas. Con <b>haven’t</b>, <b>yet</b>.', yet: '«Todavía no», al final: <b>yet</b>.', just: '<b>Just</b> es «acabar de».' } },
    },
    {
      punto: 'pregunta', titulo: '¿Ya…?', resumen: 'Have you paid yet?',
      texto: ['En una pregunta, <b>yet</b> es «¿ya…?»: <b>Have you paid yet?</b> (¿ya pagaste?).', 'También va al final. Se contesta <b>Yes, I have</b>, <b>Yes, already</b>, o <b>No, not yet</b> (todavía no).'],
      frases: [['Have you paid yet?', '¿Ya pagaste?'], ['Has the film started yet? No, not yet.', '¿Ya empezó la película? No, todavía no.'], ['Have they called yet? Yes, they have.', '¿Ya llamaron? Sí.']],
      error: ['Have you already paid yet?', 'Have you paid yet?'],
      guiada: { es: '¿Ya viste el trailer nuevo?', q: 'Have you seen the new trailer ___?', frase: 'Have you seen the new trailer yet?', ok: 'yet', ops: { already: 'Para preguntar sin sorpresa, <b>yet</b>.', yet: '«¿Ya…?», al final: <b>yet</b>.', still: '<b>Still</b> es «todavía».' } },
    },
    {
      punto: 'just', titulo: 'Just: acabar de', resumen: 'She’s just left',
      texto: ['<b>Just</b> es «acabar de»: algo que pasó hace muy poco. <b>She’s just left</b>, acaba de irse.', 'Va entre <b>have</b> y el participio, como <b>already</b>.'],
      frases: [['She’s just left.', 'Acaba de irse.'], ['The film has just started.', 'La película acaba de empezar.'], ['I’ve just got home.', 'Acabo de llegar a casa.']],
      error: ['I’ve finished just.', 'I’ve just finished.'],
      guiada: { es: 'Acabo de ver tu mensaje.', q: 'I’ve ___ seen your message.', frase: 'I’ve just seen your message.', ok: 'just', ops: { just: '«Acabar de»: <b>just</b>.', yet: '<b>Yet</b> va al final, en negativas y preguntas.', still: '<b>Still</b> es «todavía».' } },
    },
    {
      punto: 'still', titulo: 'Still: todavía', resumen: 'I still haven’t paid',
      texto: ['<b>Still</b> es «todavía» y dice que algo <b>sigue igual</b>. Con una negativa suena más impaciente que <b>yet</b>: <b>I still haven’t paid</b>.', 'Va <b>delante</b> de <b>haven’t</b> o <b>hasn’t</b>, no al final.'],
      frases: [['I still haven’t paid.', 'Todavía no pagué.'], ['He still hasn’t called me.', 'Todavía no me llamó.'], ['They still haven’t fixed the lift.', 'Todavía no arreglaron el ascensor.']],
      error: ['I haven’t still paid.', 'I still haven’t paid.'],
      guiada: { es: 'Ella todavía no me devolvió el libro.', q: 'She ___ hasn’t given me the book back.', frase: 'She still hasn’t given me the book back.', ok: 'still', ops: { yet: '<b>Yet</b> va al final. Delante de <b>hasn’t</b>, <b>still</b>.', still: '<b>Still</b> delante de <b>hasn’t</b>.', already: '<b>Already</b> va en afirmativas.' } },
    },
    {
      punto: 'ya', titulo: 'Los «ya» del español', resumen: 'already, yet, any more',
      texto: ['Nuestro «ya» tiene varias traducciones: «ya terminé» es <b>already</b>, «¿ya terminaste?» es <b>yet</b>.', '«Ya no» es otra cosa: algo que pasaba y dejó de pasar. Va <b>not… any more</b> al final: <b>I don’t live there any more</b>.'],
      frases: [['I don’t smoke any more.', 'Ya no fumo.'], ['She doesn’t work here any more.', 'Ya no trabaja acá.'], ['I’ve already finished. Have you finished yet?', 'Ya terminé. ¿Vos ya terminaste?']],
      error: ['I already don’t live there.', 'I don’t live there any more.'],
      guiada: { es: 'Ya no tomo café.', q: 'I don’t drink coffee ___.', frase: 'I don’t drink coffee any more.', ok: 'any more', ops: { already: '«Ya no» no es <b>already</b>: <b>not… any more</b>.', 'any more': '«Ya no»: <b>not… any more</b>.', yet: '<b>Yet</b> es «todavía no», algo que esperás que pase.' } },
    },
  ],
  dialogo: {
    titulo: 'Antes del viaje', texto: 'Caro y Nacho salen mañana de vacaciones y repasan lo que falta.',
    lineas: [
      ['Caro', 'Have you booked the hotel yet?', '¿Ya reservaste el hotel?', 'pregunta'],
      ['Nacho', 'Yes, I’ve already booked it.', 'Sí, ya lo reservé.', 'already'],
      ['Caro', 'Great. I haven’t packed yet.', 'Genial. Yo todavía no armé la valija.', 'yet'],
      ['Nacho', 'And the taxi? I’ve just called them.', '¿Y el taxi? Acabo de llamarlos.', 'just'],
      ['Caro', 'Good. But the bank still hasn’t sent my new card.', 'Bien. Pero el banco todavía no me mandó la tarjeta nueva.', 'still'],
      ['Nacho', 'Don’t worry, you don’t use that old card any more.', 'Tranquila, esa tarjeta vieja ya no la usás.', 'ya'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'a1', punto: 'already', tipo: 'elegir', es: 'Ya comí.', q: 'I’ve ___ eaten.', ops: ['already', 'yet', 'still'], ok: ['already'], frase: 'I’ve already eaten.', porque: 'Afirmativa: <b>already</b>.' },
    { id: 'a2', punto: 'already', tipo: 'escribir', es: 'Ella ya se fue.', q: 'She’s ___ left.', ok: ['already'], errs: { yet: 'En afirmativa, <b>already</b>.', still: '<b>Still</b> es «todavía».', just: '<b>Just</b> es «acaba de». «Ya» es <b>already</b>.' }, casi: { alredy: 'Casi: se escribe <b>already</b>.' }, frase: 'She’s already left.', porque: '<b>Already</b> entre <b>has</b> y el participio.' },
    { id: 'a3', punto: 'already', tipo: 'ordenar', es: 'Ya vimos esta película.', ok: ['We’ve already seen this film.'], frase: 'We’ve already seen this film.', porque: '<b>Already</b> antes del participio.' },
    { id: 'a4', punto: 'already', tipo: 'elegir', es: 'Ya terminé.', q: '', ops: ['I’ve already finished.', 'I’ve finished yet.', 'I already have finish.'], ok: ['I’ve already finished.'], frase: 'I’ve already finished.', porque: 'Afirmativa con <b>already</b>.' },
    { id: 'a5', punto: 'already', tipo: 'elegir', es: '«Have you finished already?» ¿Qué muestra?', q: '', ops: ['Sorpresa: ¿ya, tan rápido?', 'Que todavía no terminó.', 'Que terminó hace un año.'], ok: ['Sorpresa: ¿ya, tan rápido?'], frase: 'Have you finished already?', porque: '<b>Already</b> en una pregunta muestra sorpresa.' },
    { id: 'a6', punto: 'already', tipo: 'escribir', es: 'Ya pagaron la cuenta.', q: 'They’ve ___ paid the bill.', ok: ['already'], errs: { yet: 'En afirmativa, <b>already</b>.', just: 'Se entiende, pero <b>just</b> es «acaban de».' }, frase: 'They’ve already paid the bill.', porque: '<b>Already</b>.' },

    { id: 'y1', punto: 'yet', tipo: 'elegir', es: 'Todavía no pagué.', q: 'I haven’t paid ___.', ops: ['yet', 'already', 'just'], ok: ['yet'], frase: 'I haven’t paid yet.', porque: 'Negativa: <b>yet</b> al final.' },
    { id: 'y2', punto: 'yet', tipo: 'escribir', es: 'Ella todavía no contestó.', q: 'She hasn’t replied ___.', ok: ['yet'], errs: { already: 'Con <b>hasn’t</b>, <b>yet</b>.', still: '<b>Still</b> va delante de <b>hasn’t</b>.' }, frase: 'She hasn’t replied yet.', porque: '<b>Yet</b> al final.' },
    { id: 'y3', punto: 'yet', tipo: 'ordenar', es: 'El colectivo todavía no llegó.', ok: ['The bus hasn’t arrived yet.'], frase: 'The bus hasn’t arrived yet.', porque: '<b>Yet</b> al final.' },
    { id: 'y4', punto: 'yet', tipo: 'elegir', es: 'Todavía no terminamos.', q: '', ops: ['We haven’t finished yet.', 'We haven’t yet finished.', 'We have finished yet.'], ok: ['We haven’t finished yet.'], frase: 'We haven’t finished yet.', porque: 'Negativa y <b>yet</b> al final.' },
    { id: 'y5', punto: 'yet', tipo: 'escribir', es: 'Él todavía no llamó.', q: 'He ___ called yet.', ok: ['hasn’t', 'has not'], errs: { 'haven’t': 'Con <b>he</b> va <b>hasn’t</b>.', 'didn’t': 'Con <b>yet</b> va el present perfect: <b>hasn’t</b>.' }, frase: 'He hasn’t called yet.', porque: '<b>Hasn’t</b> y <b>yet</b>.' },
    { id: 'y6', punto: 'yet', tipo: 'elegir', es: '¿Dónde va «yet»?', q: '', ops: ['al final de la frase', 'entre have y el participio', 'al principio'], ok: ['al final de la frase'], frase: 'I haven’t paid yet.', porque: '<b>Yet</b> va al final.' },

    { id: 'q1', punto: 'pregunta', tipo: 'elegir', es: '¿Ya pagaste?', q: '', ops: ['Have you paid yet?', 'Have you yet paid?', 'Did you already paid?'], ok: ['Have you paid yet?'], frase: 'Have you paid yet?', porque: '<b>Yet</b> al final de la pregunta.' },
    { id: 'q2', punto: 'pregunta', tipo: 'escribir', es: '¿Ya viste el trailer nuevo?', q: 'Have you seen the new trailer ___?', ok: ['yet'], errs: { still: '<b>Still</b> es «todavía».', just: '<b>Just</b> es «acabar de».' }, frase: 'Have you seen the new trailer yet?', porque: '«¿Ya…?»: <b>yet</b>.' },
    { id: 'q3', punto: 'pregunta', tipo: 'ordenar', es: '¿Ya llamaron?', ok: ['Have they called yet?'], frase: 'Have they called yet?', porque: '<b>Have</b>, sujeto, participio y <b>yet</b>.' },
    { id: 'q4', punto: 'pregunta', tipo: 'elegir', es: '¿Ya empezó la película? No, todavía no.', q: 'Has the film started yet? No, ___.', ops: ['not yet', 'yet not', 'not already'], ok: ['not yet'], frase: 'Has the film started yet? No, not yet.', porque: 'Respuesta corta: <b>not yet</b>.' },
    { id: 'q5', punto: 'pregunta', tipo: 'escribir', es: '¿Ella ya llegó?', q: '___ she arrived yet?', ok: ['Has'], errs: { Have: 'Con <b>she</b> va <b>Has</b>.', Did: 'Con <b>yet</b> y el participio, <b>Has</b>.', Is: 'Se pregunta con <b>Has</b>.' }, frase: 'Has she arrived yet?', porque: '<b>Has she…yet?</b>' },
    { id: 'q6', punto: 'pregunta', tipo: 'elegir', es: '¿Ya terminaste? Sí.', q: 'Have you finished yet? ___', ops: ['Yes, I have.', 'Yes, I yet.', 'Yes, I did yet.'], ok: ['Yes, I have.'], frase: 'Have you finished yet? Yes, I have.', porque: 'Se contesta con <b>have</b>.' },

    { id: 'j1', punto: 'just', tipo: 'elegir', es: 'Acaba de irse.', q: 'She’s ___ left.', ops: ['just', 'yet', 'still'], ok: ['just'], frase: 'She’s just left.', porque: '«Acabar de»: <b>just</b>.' },
    { id: 'j2', punto: 'just', tipo: 'escribir', es: 'La película acaba de empezar.', q: 'The film has ___ started.', ok: ['just'], errs: { yet: '<b>Yet</b> va al final de negativas y preguntas.', already: 'Se entiende, pero «acaba de» es <b>just</b>.' }, frase: 'The film has just started.', porque: '<b>Just</b> entre <b>has</b> y el participio.' },
    { id: 'j3', punto: 'just', tipo: 'ordenar', es: 'Acabo de llegar a casa.', ok: ['I’ve just got home.'], frase: 'I’ve just got home.', porque: '<b>Just</b> antes del participio.' },
    { id: 'j4', punto: 'just', tipo: 'elegir', es: 'Acabo de terminar.', q: '', ops: ['I’ve just finished.', 'I’ve finished just.', 'I just have finish.'], ok: ['I’ve just finished.'], frase: 'I’ve just finished.', porque: '<b>Just</b> entre <b>have</b> y el participio.' },
    { id: 'j5', punto: 'just', tipo: 'escribir', es: 'Acabamos de conocernos.', q: 'We’ve just ___.', ok: ['met'], errs: { meet: 'Después de <b>have</b>, el participio: <b>met</b>.', meeted: '<b>Meet</b> es irregular: <b>met</b>.' }, frase: 'We’ve just met.', porque: '<b>Just</b> y el participio <b>met</b>.' },
    { id: 'j6', punto: 'just', tipo: 'elegir', es: '¿Qué quiere decir «just» con el present perfect?', q: '', ops: ['acabar de', 'todavía no', 'nunca'], ok: ['acabar de'], frase: 'I’ve just eaten.', porque: 'Algo de hace muy poco.' },

    { id: 's1', punto: 'still', tipo: 'elegir', es: 'Todavía no pagué (y ya debería).', q: 'I ___ haven’t paid.', ops: ['still', 'yet', 'already'], ok: ['still'], frase: 'I still haven’t paid.', porque: '<b>Still</b> delante de <b>haven’t</b>.' },
    { id: 's2', punto: 'still', tipo: 'escribir', es: 'Todavía no me llamó.', q: 'He ___ hasn’t called me.', ok: ['still'], errs: { yet: '<b>Yet</b> va al final. Delante de <b>hasn’t</b>, <b>still</b>.', already: '<b>Already</b> es para afirmativas.' }, frase: 'He still hasn’t called me.', porque: '<b>Still</b> delante.' },
    { id: 's3', punto: 'still', tipo: 'ordenar', es: 'Todavía no arreglaron el ascensor.', ok: ['They still haven’t fixed the lift.'], frase: 'They still haven’t fixed the lift.', porque: '<b>Still</b> antes de <b>haven’t</b>.' },
    { id: 's4', punto: 'still', tipo: 'elegir', es: 'Todavía no pagué. ¿Dónde va «still»?', q: '', ops: ['I still haven’t paid.', 'I haven’t still paid.', 'I haven’t paid still.'], ok: ['I still haven’t paid.'], frase: 'I still haven’t paid.', porque: '<b>Still</b> va delante de <b>haven’t</b>.' },
    { id: 's5', punto: 'still', tipo: 'escribir', es: 'Ella todavía no contestó mi mail.', q: 'She still ___ answered my email.', ok: ['hasn’t', 'has not'], errs: { 'haven’t': 'Con <b>she</b>, <b>hasn’t</b>.', 'didn’t': 'Va el present perfect: <b>hasn’t</b>.' }, frase: 'She still hasn’t answered my email.', porque: '<b>Still hasn’t</b>.' },
    { id: 's6', punto: 'still', tipo: 'elegir', es: '¿Cuál suena más impaciente?', q: '', ops: ['I still haven’t paid.', 'I haven’t paid yet.', 'Suenan igual.'], ok: ['I still haven’t paid.'], frase: 'I still haven’t paid.', porque: '<b>Still</b> marca que ya debería haber pasado.' },

    { id: 'z1', punto: 'ya', tipo: 'elegir', es: 'Ya no fumo.', q: '', ops: ['I don’t smoke any more.', 'I already don’t smoke.', 'I don’t smoke yet.'], ok: ['I don’t smoke any more.'], frase: 'I don’t smoke any more.', porque: '«Ya no»: <b>not… any more</b>.' },
    { id: 'z2', punto: 'ya', tipo: 'escribir', es: 'Ya no trabaja acá.', q: 'She doesn’t work here any ___.', ok: ['more'], errs: { longer: '<b>No longer</b> existe, pero acá va <b>any more</b>.' }, frase: 'She doesn’t work here any more.', porque: '<b>Any more</b> al final.' },
    { id: 'z3', punto: 'ya', tipo: 'ordenar', es: 'Ya no tomo café.', ok: ['I don’t drink coffee any more.'], frase: 'I don’t drink coffee any more.', porque: 'Negativa y <b>any more</b> al final.' },
    { id: 'z4', punto: 'ya', tipo: 'elegir', es: '¿Vos ya terminaste?', q: 'Have you finished ___?', ops: ['yet', 'already', 'any more'], ok: ['yet'], frase: 'Have you finished yet?', porque: '«¿Ya…?» es <b>yet</b>.' },
    { id: 'z5', punto: 'ya', tipo: 'escribir', es: '«Ya terminé», en afirmativa.', q: 'I’ve ___ finished.', ok: ['already'], errs: { yet: '«Ya» en afirmativa es <b>already</b>.', just: '<b>Just</b> es «acabo de». «Ya terminé» es <b>already</b>.' }, frase: 'I’ve already finished.', porque: '«Ya terminé»: <b>already</b>.' },
    { id: 'z6', punto: 'ya', tipo: 'elegir', es: '«Ya no vivo ahí.» ¿Qué cambió?', q: 'I don’t live there any more.', ops: ['Antes vivía ahí y ahora no.', 'Nunca vivió ahí.', 'Va a vivir ahí.'], ok: ['Antes vivía ahí y ahora no.'], frase: 'I don’t live there any more.', porque: '<b>Any more</b>: algo que dejó de pasar.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá algo que ya hiciste hoy y algo que todavía no.', modelo: 'I’ve already had breakfast, but I haven’t checked my email yet.', trad: 'Ya desayuné, pero todavía no revisé el mail.', mirar: ['Already entre have y el participio.', 'Yet al final.'] },
    { id: 'w2', es: 'Contá algo que acaba de pasar.', modelo: 'I’ve just finished work.', trad: 'Acabo de terminar de trabajar.', mirar: ['Just antes del participio.'] },
    { id: 'w3', es: 'Contá algo que ya no hacés.', modelo: 'I don’t play football any more.', trad: 'Ya no juego al fútbol.', mirar: ['Not… any more al final.'] },
  ],
  pron: `already:olrédi and:and answered:ánserd any:éni arrived:aráivd back:bak bank:bank bill:bil book:buk booked:bukt breakfast:brékfast bus:bas but:bat called:cold card:card checked:chekt coffee:cófi doesn't:dásnt don't:dóunt done:dan drink:drink
eaten:íiten email:íimeil film:film finished:fínisht fixed:fikst food:fud football:fútbol given:guíven good:gud got:got great:gréit had:jad has:jas hasn't:jásnt have:jav haven't:jávnt he:ji here:jíer home:jóum homework:jóumuerk hotel:joutél
i:ái i've:áiv it:it just:dyast left:left lift:lift live:liv me:mi message:mésich met:met more:mor my:mái new:niu no:nóu not:not old:óuld packed:pakt paid:péid play:pléi replied:ripláid seen:síin sent:sent she:shi she's:shis smoke:smóuk
started:stártid still:stil taxi:táksi that:dat the:de them:dem there:der they:déi they've:déiv this:dis trailer:tréiler use:iús we:ui we've:uív work:uérk worry:uóri yes:ies yet:iet you:iu your:ior`,
};
