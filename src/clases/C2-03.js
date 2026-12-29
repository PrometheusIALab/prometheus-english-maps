// Clase «hedging y énfasis». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa C2-03 (oskarko, CC BY 4.0).
export default {
  id: 'C2-03',
  titulo: 'Hedging y énfasis: matizar y reforzar', corto: 'hedging y énfasis',
  bajada: 'Vas a poder suavizar una afirmación para ajustarla a la evidencia, o reforzarla cuando hace falta.',
  centro: { en: 'The results seem to suggest a link. I did warn you! This is by far the best option.', es: 'Los resultados parecen indicar una relación. ¡Sí que te avisé! Esta es, por lejos, la mejor opción.', texto: '<b>Matizar</b> (hedging) baja el volumen de una afirmación; <b>enfatizar</b> lo sube. Las dos cosas son clave en el inglés culto.' },
  ramas: [
    {
      punto: 'que', titulo: '¿Para qué matizar?', resumen: 'ajustar la afirmación',
      texto: ['<b>Hedging</b> es <b>matizar</b>: ajustar lo que decís a la <b>evidencia</b> que tenés. <b>Prices will rise</b> es tajante; <b>Prices are likely to rise</b> es prudente.', 'Es típico de textos académicos y también es una forma de <b>cortesía</b>: <b>It might be better to wait</b> suena más amable que <b>Wait.</b>'],
      frases: [['Prices are likely to rise.', 'Es probable que los precios suban.'], ['It might be better to wait.', 'Quizá sería mejor esperar.'], ['This may not be the best solution.', 'Puede que esta no sea la mejor solución.']],
      error: ['Prices will rise, it is sure.', 'Prices are likely to rise.'],
      guiada: { es: 'Es probable que llueva más tarde.', q: 'It’s ___ to rain later.', frase: 'It’s likely to rain later.', ok: 'likely', ops: { likely: '<b>Be likely to</b>: es probable que.', probable: '<b>Probable</b> no va con <b>to</b>; se dice <b>likely to</b>.', sure: '<b>Sure</b> no matiza: afirma.' } },
    },
    {
      punto: 'verbos', titulo: 'Verbos y modales', resumen: 'seem to, may, is likely to',
      texto: ['<b>Seem</b>, <b>appear</b> y <b>tend</b> + <b>to</b> + verbo: <b>The data appear to suggest a link.</b> Más formal aún: <b>It would appear that…</b>', 'Los modales <b>may</b>, <b>might</b> y <b>could (well)</b> también matizan: <b>This could well be the reason.</b> Y <b>is likely / unlikely to</b>: <b>He is unlikely to agree.</b>'],
      frases: [['The data appear to suggest a link.', 'Los datos parecen indicar una relación.'], ['It would appear that the plan has failed.', 'Todo indicaría que el plan fracasó.'], ['He is unlikely to agree.', 'Es poco probable que esté de acuerdo.']],
      error: ['The data seem suggest a link.', 'The data seem to suggest a link.'],
      guiada: { es: 'La gente tiende a confiar en sus amigos.', q: 'People ___ to trust their friends.', frase: 'People tend to trust their friends.', ok: 'tend', ops: { tend: '<b>Tend to</b>: suele pasar.', trend: '<b>Trend</b> es un nombre: «tendencia». El verbo es <b>tend</b>.', use: '<b>Use to</b> no existe así; es <b>tend to</b>.' } },
    },
    {
      punto: 'adverbios', titulo: 'Adverbios y distancia', resumen: 'arguably, roughly, allegedly',
      texto: ['Adverbios que matizan: <b>arguably</b> (se podría decir), <b>presumably</b> (es de suponer), <b>apparently</b> (al parecer), <b>to some extent</b> (en cierta medida), <b>on the whole</b> (en general).', 'Con cifras: <b>approximately</b>, <b>roughly</b>, <b>some</b> (unos). Para tomar <b>distancia</b>: <b>He is thought to be abroad</b>; <b>allegedly</b> (supuestamente).'],
      frases: [['It is arguably the best film of the year.', 'Se podría decir que es la mejor película del año.'], ['Roughly half of the students passed.', 'Aprobó más o menos la mitad de los alumnos.'], ['He is thought to be living abroad.', 'Se cree que vive en el exterior.']],
      error: ['It is thought that he to be abroad.', 'He is thought to be abroad.'],
      guiada: { es: 'Al parecer, la reunión se canceló.', q: '___, the meeting was cancelled.', frase: 'Apparently, the meeting was cancelled.', ok: 'Apparently', ops: { Apparently: '«Al parecer»: <b>Apparently</b>.', Actually: '<b>Actually</b> es «en realidad».', Evidently: '<b>Evidently</b> es «es evidente que»: no matiza.' } },
    },
    {
      punto: 'enfasis', titulo: 'Énfasis gramatical', resumen: 'I did warn you!',
      texto: ['<b>Do</b>, <b>does</b> o <b>did</b> en una afirmación la refuerzan: <b>I did warn you!</b> (¡sí que te avisé!). Se pronuncian con fuerza.', 'Otras formas: <b>the very</b> (<b>the very idea</b>), un pronombre con <b>-self</b> (<b>the director herself</b>), <b>whatsoever</b> y <b>at all</b> después de una negativa: <b>There is no proof whatsoever.</b>'],
      frases: [['I did warn you!', '¡Sí que te avisé!'], ['The director herself answered the phone.', 'La directora en persona atendió el teléfono.'], ['There is no proof whatsoever.', 'No hay ninguna prueba en absoluto.']],
      error: ['I did warned you!', 'I did warn you!'],
      guiada: { es: '¡Sí que cerré la puerta, te lo prometo!', q: 'I ___ lock the door, I promise!', frase: 'I did lock the door, I promise!', ok: 'did', ops: { did: 'Énfasis: <b>did</b> + verbo base.', locked: 'Para enfatizar: <b>did lock</b>.', was: 'Va <b>did</b>.' } },
    },
    {
      punto: 'intens', titulo: 'Intensificadores', resumen: 'by far, highly, utterly',
      texto: ['<b>By far</b> con superlativos (<b>by far the best</b>) y <b>far</b> con comparativos (<b>far better</b>). <b>Highly likely</b>, <b>deeply moved</b>, <b>bitterly cold</b>: cada adverbio tiene sus compañeros habituales.', 'Con adjetivos extremos (<b>perfect</b>, <b>unique</b>, <b>exhausted</b>) va <b>absolutely</b> o <b>utterly</b>, no <b>very</b>: <b>absolutely exhausted</b>.'],
      frases: [['This is by far the best option.', 'Esta es, por lejos, la mejor opción.'], ['It is highly likely to rain.', 'Es muy probable que llueva.'], ['I was absolutely exhausted.', 'Estaba completamente agotado.']],
      error: ['I was very exhausted.', 'I was absolutely exhausted.'],
      guiada: { es: 'Es, por lejos, el mejor restaurante de la ciudad.', q: 'It’s ___ far the best restaurant in town.', frase: 'It’s by far the best restaurant in town.', ok: 'by', ops: { by: '<b>By far</b> + superlativo.', so: 'Se dice <b>by far</b>.', very: 'Se dice <b>by far</b>.' } },
    },
    {
      punto: 'consejo', titulo: 'Usarlo bien', resumen: 'is expected to',
      texto: ['No acumules matices: <b>It might possibly perhaps be…</b> suena inseguro. Un matiz por idea alcanza.', '«Se supone que» o «se espera que» se dice con el sujeto: <b>Prices are expected to rise</b>, mejor que <b>It is supposed that prices will rise</b>. En textos académicos, <b>highly</b>; al hablar, <b>really</b> o <b>so</b>.'],
      frases: [['Prices are expected to rise.', 'Se espera que los precios suban.'], ['The train is supposed to arrive at ten.', 'Se supone que el tren llega a las diez.'], ['It may be too late.', 'Puede que sea demasiado tarde.']],
      error: ['It is supposed that prices will rise.', 'Prices are expected to rise.'],
      guiada: { es: 'Se espera que el ministro renuncie.', q: 'The minister is ___ to resign.', frase: 'The minister is expected to resign.', ok: 'expected', ops: { expected: 'Sujeto + <b>is expected to</b>.', expecting: 'Pasiva: <b>is expected</b>.', waited: '«Se espera que» es <b>is expected to</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'La presentación de resultados', texto: 'Una investigadora presenta un estudio y responde preguntas.',
    lineas: [
      ['Investigadora', 'Our data appear to show a link between sleep and memory.', 'Nuestros datos parecen mostrar una relación entre el sueño y la memoria.', 'verbos'],
      ['Investigadora', 'Roughly two thirds of the participants improved.', 'Mejoraron más o menos dos tercios de los participantes.', 'adverbios'],
      ['Periodista', 'So sleep is the answer?', '¿Entonces dormir es la respuesta?', 'que'],
      ['Investigadora', 'It may be part of the answer, but we did find some exceptions.', 'Puede que sea parte de la respuesta, pero sí que encontramos algunas excepciones.', 'enfasis'],
      ['Investigadora', 'Still, this is by far the largest study of its kind.', 'Aun así, este es por lejos el estudio más grande de su tipo.', 'intens'],
      ['Investigadora', 'More results are expected to be published next year.', 'Se espera que se publiquen más resultados el año que viene.', 'consejo'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'q1', punto: 'que', tipo: 'elegir', es: 'Es probable que los precios suban.', q: 'Prices are ___ to rise.', ops: ['likely', 'probable', 'sure'], ok: ['likely'], frase: 'Prices are likely to rise.', porque: '<b>Likely to</b>.' },
    { id: 'q2', punto: 'que', tipo: 'escribir', es: 'Quizá sería mejor esperar.', q: 'It ___ be better to wait.', ok: ['might', 'may', 'could', 'would'], errs: { will: '<b>Will</b> no matiza: <b>might</b>.', must: '<b>Must</b> es tajante: <b>might</b>.' }, frase: 'It might be better to wait.', porque: '<b>Might</b> suaviza.' },
    { id: 'q3', punto: 'que', tipo: 'ordenar', es: 'Puede que esta no sea la mejor solución.', ok: ['This may not be the best solution.'], frase: 'This may not be the best solution.', porque: '<b>May not</b>.' },
    { id: 'q4', punto: 'que', tipo: 'elegir', es: '¿Qué es hedging?', q: '', ops: ['ajustar una afirmación a la evidencia', 'gritar para que te escuchen', 'repetir una idea'], ok: ['ajustar una afirmación a la evidencia'], frase: 'Prices are likely to rise.', porque: 'Matizar.' },
    { id: 'q5', punto: 'que', tipo: 'elegir', es: '¿Cuál suena más prudente?', q: '', ops: ['Prices are likely to rise.', 'Prices will rise.', 'Prices rise, for sure.'], ok: ['Prices are likely to rise.'], frase: 'Prices are likely to rise.', porque: 'Deja lugar a la duda.' },
    { id: 'q6', punto: 'que', tipo: 'escribir', es: 'Es probable que llueva más tarde.', q: 'It’s ___ to rain later.', ok: ['likely', 'going'], errs: { probable: '<b>Probable</b> no va con <b>to</b>: <b>likely</b>.' }, frase: 'It’s likely to rain later.', porque: '<b>Likely</b>.' },

    { id: 'v1', punto: 'verbos', tipo: 'elegir', es: 'Los datos parecen indicar una relación.', q: 'The data ___ to suggest a link.', ops: ['appear', 'appears seem', 'are appear'], ok: ['appear'], frase: 'The data appear to suggest a link.', porque: '<b>Appear to</b>.' },
    { id: 'v2', punto: 'verbos', tipo: 'escribir', es: 'La gente tiende a confiar en sus amigos.', q: 'People ___ to trust their friends.', ok: ['tend'], errs: { trend: '<b>Trend</b> es un nombre: el verbo es <b>tend</b>.', tends: 'Con <b>people</b>: <b>tend</b>.' }, frase: 'People tend to trust their friends.', porque: '<b>Tend to</b>.' },
    { id: 'v3', punto: 'verbos', tipo: 'ordenar', es: 'Todo indicaría que el plan fracasó.', ok: ['It would appear that the plan has failed.'], frase: 'It would appear that the plan has failed.', porque: '<b>It would appear that</b>.' },
    { id: 'v4', punto: 'verbos', tipo: 'elegir', es: 'Es poco probable que esté de acuerdo.', q: '', ops: ['He is unlikely to agree.', 'He is unlikely agree.', 'He unlikely to agree.'], ok: ['He is unlikely to agree.'], frase: 'He is unlikely to agree.', porque: '<b>Is unlikely to</b>.' },
    { id: 'v5', punto: 'verbos', tipo: 'escribir', es: 'Esta bien podría ser la razón.', q: 'This could ___ be the reason.', ok: ['well'], errs: { good: 'Se dice <b>could well</b>.', very: 'Se dice <b>could well</b>.' }, frase: 'This could well be the reason.', porque: '<b>Could well</b>.' },
    { id: 'v6', punto: 'verbos', tipo: 'elegir', es: 'Los datos parecen indicar una relación. ¿Cuál está bien?', q: '', ops: ['The data seem to suggest a link.', 'The data seem suggest a link.', 'The data seems suggesting a link.'], ok: ['The data seem to suggest a link.'], frase: 'The data seem to suggest a link.', porque: '<b>Seem to</b> + verbo.' },

    { id: 'a1', punto: 'adverbios', tipo: 'elegir', es: 'Se podría decir que es la mejor película del año.', q: 'It is ___ the best film of the year.', ops: ['arguably', 'arguing', 'argued'], ok: ['arguably'], frase: 'It is arguably the best film of the year.', porque: '<b>Arguably</b>.' },
    { id: 'a2', punto: 'adverbios', tipo: 'escribir', es: 'Aprobó más o menos la mitad de los alumnos.', q: '___ half of the students passed.', ok: ['Roughly', 'Approximately', 'About', 'Around'], errs: { Rough: 'Va el adverbio: <b>Roughly</b>.', More: 'Se dice <b>Roughly</b>.' }, frase: 'Roughly half of the students passed.', porque: '<b>Roughly</b> con cifras.' },
    { id: 'a3', punto: 'adverbios', tipo: 'ordenar', es: 'Se cree que vive en el exterior.', ok: ['He is thought to be living abroad.'], frase: 'He is thought to be living abroad.', porque: '<b>Is thought to</b>.' },
    { id: 'a4', punto: 'adverbios', tipo: 'elegir', es: 'Al parecer, la reunión se canceló.', q: '___, the meeting was cancelled.', ops: ['Apparently', 'Actually', 'Evidently'], ok: ['Apparently'], frase: 'Apparently, the meeting was cancelled.', porque: '«Al parecer».' },
    { id: 'a5', punto: 'adverbios', tipo: 'escribir', es: 'Es de suponer que ya llegó.', q: '___ she has already arrived.', ok: ['Presumably'], errs: { Presuming: 'Va el adverbio: <b>Presumably</b>.', Supposed: 'Se dice <b>Presumably</b>.' }, frase: 'Presumably she has already arrived.', porque: '<b>Presumably</b>.' },
    { id: 'a6', punto: 'adverbios', tipo: 'elegir', es: '¿Qué significa «allegedly»?', q: '', ops: ['supuestamente', 'sin duda', 'finalmente'], ok: ['supuestamente'], frase: 'He allegedly stole the money.', porque: 'Toma distancia.' },

    { id: 'e1', punto: 'enfasis', tipo: 'elegir', es: '¡Sí que te avisé!', q: 'I ___ warn you!', ops: ['did', 'was', 'do warned'], ok: ['did'], frase: 'I did warn you!', porque: 'Énfasis: <b>did</b> + verbo base.' },
    { id: 'e2', punto: 'enfasis', tipo: 'escribir', es: 'No hay ninguna prueba en absoluto.', q: 'There is no proof ___.', ok: ['whatsoever', 'at all'], errs: { whatever: 'Después de una negativa: <b>whatsoever</b>.', absolutely: 'Se dice <b>whatsoever</b> o <b>at all</b>.' }, frase: 'There is no proof whatsoever.', porque: '<b>Whatsoever</b>.' },
    { id: 'e3', punto: 'enfasis', tipo: 'ordenar', es: 'La directora en persona atendió el teléfono.', ok: ['The director herself answered the phone.'], frase: 'The director herself answered the phone.', porque: '<b>Herself</b> da énfasis.' },
    { id: 'e4', punto: 'enfasis', tipo: 'elegir', es: '¡Sí que te avisé! ¿Cuál está bien?', q: '', ops: ['I did warn you!', 'I did warned you!', 'I warned did you!'], ok: ['I did warn you!'], frase: 'I did warn you!', porque: 'Después de <b>did</b>, verbo base.' },
    { id: 'e5', punto: 'enfasis', tipo: 'escribir', es: 'Sí que le gusta, aunque no lo diga.', q: 'She ___ like it, even if she doesn’t say so.', ok: ['does'], errs: { do: 'Con <b>she</b>: <b>does</b>.', likes: 'Para enfatizar: <b>does like</b>.' }, frase: 'She does like it, even if she doesn’t say so.', porque: '<b>Does like</b>.' },
    { id: 'e6', punto: 'enfasis', tipo: 'elegir', es: 'La sola idea me da miedo.', q: '', ops: ['The very idea scares me.', 'The very much idea scares me.', 'The idea very scares me.'], ok: ['The very idea scares me.'], frase: 'The very idea scares me.', porque: '<b>The very</b>.' },

    { id: 'i1', punto: 'intens', tipo: 'elegir', es: 'Esta es, por lejos, la mejor opción.', q: 'This is ___ the best option.', ops: ['by far', 'very', 'so much'], ok: ['by far'], frase: 'This is by far the best option.', porque: '<b>By far</b> + superlativo.' },
    { id: 'i2', punto: 'intens', tipo: 'escribir', es: 'Es muy probable que llueva.', q: 'It is ___ likely to rain.', ok: ['highly', 'very'], errs: { high: 'Va el adverbio: <b>highly</b>.', deeply: 'Con <b>likely</b>: <b>highly</b>.' }, frase: 'It is highly likely to rain.', porque: '<b>Highly likely</b>.' },
    { id: 'i3', punto: 'intens', tipo: 'ordenar', es: 'Estaba completamente agotado.', ok: ['I was absolutely exhausted.'], frase: 'I was absolutely exhausted.', porque: 'Adjetivo extremo: <b>absolutely</b>.' },
    { id: 'i4', punto: 'intens', tipo: 'elegir', es: 'Estaba completamente agotado. ¿Cuál está bien?', q: '', ops: ['I was absolutely exhausted.', 'I was very exhausted.', 'I was by far exhausted.'], ok: ['I was absolutely exhausted.'], frase: 'I was absolutely exhausted.', porque: 'Con extremos no va <b>very</b>.' },
    { id: 'i5', punto: 'intens', tipo: 'escribir', es: 'Este café es mucho mejor.', q: 'This coffee is ___ better.', ok: ['far', 'much', 'a lot'], errs: { very: 'Con comparativos no va <b>very</b>: <b>far</b>.', 'by far': '<b>By far</b> va con superlativos.' }, frase: 'This coffee is far better.', porque: '<b>Far</b> + comparativo.' },
    { id: 'i6', punto: 'intens', tipo: 'elegir', es: 'Hacía un frío terrible.', q: 'It was ___ cold.', ops: ['bitterly', 'deeply', 'highly'], ok: ['bitterly'], frase: 'It was bitterly cold.', porque: 'Combinación habitual: <b>bitterly cold</b>.' },

    { id: 'c1', punto: 'consejo', tipo: 'elegir', es: 'Se espera que los precios suban.', q: '', ops: ['Prices are expected to rise.', 'It is supposed that prices will rise.', 'Prices are expecting to rise.'], ok: ['Prices are expected to rise.'], frase: 'Prices are expected to rise.', porque: 'Sujeto + <b>are expected to</b>.' },
    { id: 'c2', punto: 'consejo', tipo: 'escribir', es: 'Se supone que el tren llega a las diez.', q: 'The train is ___ to arrive at ten.', ok: ['supposed', 'expected', 'due'], errs: { suppose: 'Va <b>supposed</b>.', supposing: 'Va <b>supposed</b>.' }, frase: 'The train is supposed to arrive at ten.', porque: '<b>Is supposed to</b>.' },
    { id: 'c3', punto: 'consejo', tipo: 'ordenar', es: 'Puede que sea demasiado tarde.', ok: ['It may be too late.'], frase: 'It may be too late.', porque: 'Un matiz alcanza.' },
    { id: 'c4', punto: 'consejo', tipo: 'elegir', es: '¿Cuál suena mejor?', q: '', ops: ['It may be too late.', 'It might possibly perhaps be too late.', 'It maybe perhaps is too late.'], ok: ['It may be too late.'], frase: 'It may be too late.', porque: 'No acumules matices.' },
    { id: 'c5', punto: 'consejo', tipo: 'escribir', es: 'Se espera que el ministro renuncie.', q: 'The minister is ___ to resign.', ok: ['expected'], errs: { expecting: 'Pasiva: <b>expected</b>.', waited: 'Se dice <b>expected</b>.' }, frase: 'The minister is expected to resign.', porque: '<b>Is expected to</b>.' },
    { id: 'c6', punto: 'consejo', tipo: 'elegir', es: 'En un texto académico, ¿qué intensificador es más adecuado?', q: '', ops: ['highly', 'so', 'super'], ok: ['highly'], frase: 'highly likely', porque: 'Al hablar, <b>really</b> o <b>so</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Escribí una afirmación prudente sobre el futuro.', modelo: 'Prices are likely to rise again next year.', trad: 'Es probable que los precios vuelvan a subir el año que viene.', mirar: ['Is likely to / may / might.'] },
    { id: 'w2', es: 'Insistí en que hiciste algo, con énfasis.', modelo: 'I did send you the email, I promise!', trad: '¡Sí que te mandé el correo, te lo prometo!', mirar: ['Did + verbo base.'] },
    { id: 'w3', es: 'Elogiá algo con un intensificador.', modelo: 'This is by far the best pizza I have ever had.', trad: 'Esta es, por lejos, la mejor pizza que comí en mi vida.', mirar: ['By far + superlativo.'] },
  ],
  pron: `a:a abroad:abród absolutely:absolúutli again:aguén agree:agríi allegedly:alédchidli already:olrédi and:and answer:ánser answered:ánserd apparently:apárentli appear:apíer are:ar arguably:árguiuabli arrive:aráiv arrived:aráivd at:at
be:bi best:best better:béter between:bituíin bitterly:bíterli but:bat by:bái cancelled:kánseld coffee:cófi cold:cóuld could:kud data:déita did:did director:dairéktor does:das doesn't:dásnt door:dor email:íimeil even:íiven ever:éver
exceptions:iksépshons exhausted:igsóstid expected:ikspéktid failed:féild far:far film:film find:fáind friends:frends had:jad half:jaf has:jas have:jav he:ji herself:jersélf highly:jáili i:ái idea:aidía if:if improved:imprúuvd in:in
is:is it:it it's:its its:its kind:káind largest:lárchest late:léit later:léiter like:láik likely:láikli link:link living:líving lock:lok may:méi me:mi meeting:míiting memory:mémori might:máit minister:mínister money:máni more:mor next:nekst
no:nóu not:not of:ov option:ópshon our:áuer part:part participants:partísipants passed:past people:píipol phone:fóun pizza:pítsa plan:plan presumably:prisiúmabli prices:práisis promise:prómis proof:pruuf published:páblisht rain:réin
reason:ríisn resign:risáin restaurant:réstorant results:risálts rise:ráis roughly:ráfli say:séi scares:skéers seem:siim send:send she:shi show:shóu sleep:slíip so:sóu solution:solúshon some:sam still:stil stole:stóul students:stiúdents
study:stádi suggest:sayést supposed:sapóusd ten:ten tend:tend that:dat the:de their:der there:der thirds:zerds this:dis thought:zot to:tu too:tu town:táun train:tréin trust:trast two:tu unlikely:anláikli very:véri wait:uéit warn:uórn
was:uós we:ui well:uél whatsoever:uotsouéver would:uud year:íer you:iu`,
};
