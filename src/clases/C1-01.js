// Clase «inversión». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa C1-01 (oskarko, CC BY 4.0).
export default {
  id: 'C1-01',
  titulo: 'Inversión: Never have I seen', corto: 'inversión',
  bajada: 'Vas a poder dar énfasis a una frase poniendo una expresión negativa al principio e invirtiendo el orden.',
  centro: { en: 'Never have I seen such a beautiful sunset.', es: 'Nunca vi un atardecer tan hermoso.', texto: 'Si una expresión <b>negativa o restrictiva</b> va al principio, el orden cambia como en una pregunta: <b>auxiliar + sujeto</b>. Suena formal y enfático.' },
  ramas: [
    {
      punto: 'que', titulo: '¿Qué es la inversión?', resumen: 'Never have I…',
      texto: ['Con una expresión negativa al principio, el orden pasa a ser el de una pregunta: <b>auxiliar</b> y después <b>sujeto</b>. <b>I have never seen…</b> → <b>Never have I seen…</b>', 'Si la frase no tiene auxiliar, se agrega <b>do</b>, <b>does</b> o <b>did</b> y el verbo va en infinitivo: <b>She rarely complains</b> → <b>Rarely does she complain.</b>'],
      frases: [['Never have I seen such chaos.', 'Nunca vi semejante caos.'], ['Rarely does she complain.', 'Rara vez se queja.'], ['Seldom do we eat out.', 'Rara vez comemos afuera.']],
      error: ['Never I have seen such chaos.', 'Never have I seen such chaos.'],
      guiada: { es: 'Rara vez se queja.', q: 'Rarely ___ complain.', frase: 'Rarely does she complain.', ok: 'does she', ops: { 'does she': 'Sin auxiliar, se agrega <b>does</b> antes del sujeto.', 'she does': 'Hay que invertir: <b>does she</b>.', 'she complains': 'Con <b>rarely</b> al principio se invierte.' } },
    },
    {
      punto: 'adverbios', titulo: 'Never, rarely, seldom', resumen: 'Rarely is she late',
      texto: ['<b>Never</b> (nunca), <b>rarely</b> y <b>seldom</b> (rara vez) al principio llevan inversión. Con <b>be</b>, se invierte el mismo verbo: <b>Rarely is she late.</b>', 'Si van en su lugar habitual, no hay inversión: <b>She is rarely late.</b> Las dos están bien; la invertida es más enfática.'],
      frases: [['Rarely is she late for work.', 'Rara vez llega tarde al trabajo.'], ['Never had he felt so tired.', 'Nunca se había sentido tan cansado.'], ['Seldom have I heard such nonsense.', 'Rara vez escuché semejante disparate.']],
      error: ['Rarely she is late.', 'Rarely is she late.'],
      guiada: { es: 'Nunca había visto tanta gente.', q: 'Never ___ seen so many people.', frase: 'Never had I seen so many people.', ok: 'had I', ops: { 'had I': 'Auxiliar y sujeto: <b>had I</b>.', 'I had': 'Hay que invertir: <b>had I</b>.', 'did I': 'Ya hay auxiliar: <b>had</b>.' } },
    },
    {
      punto: 'sooner', titulo: 'Hardly, no sooner, little', resumen: 'No sooner had I… than',
      texto: ['Para dos cosas seguidas: <b>Hardly had I sat down when the phone rang</b> y <b>No sooner had I sat down than the phone rang</b> (apenas me senté, sonó el teléfono). <b>Hardly</b> va con <b>when</b>; <b>no sooner</b>, con <b>than</b>.', '<b>Little did they know…</b> significa «poco sabían…»: <b>Little did we know what was coming.</b>'],
      frases: [['No sooner had I sat down than the phone rang.', 'Apenas me senté, sonó el teléfono.'], ['Hardly had we arrived when it started to rain.', 'Apenas llegamos, empezó a llover.'], ['Little did we know what was coming.', 'Poco sabíamos lo que se venía.']],
      error: ['No sooner had I sat down when the phone rang.', 'No sooner had I sat down than the phone rang.'],
      guiada: { es: 'Apenas me senté, sonó el teléfono.', q: 'No sooner had I sat down ___ the phone rang.', frase: 'No sooner had I sat down than the phone rang.', ok: 'than', ops: { than: '<b>No sooner</b> va con <b>than</b>.', when: '<b>When</b> va con <b>hardly</b>.', then: 'Se dice <b>than</b>.' } },
    },
    {
      punto: 'notonly', titulo: 'Not only, only then', resumen: 'Not only did she win…',
      texto: ['<b>Not only</b> al principio invierte la primera parte: <b>Not only did she win, but she also broke the record.</b>', 'Con <b>only then</b>, <b>only when</b>, <b>only after</b> y <b>not until</b>, la inversión va en la <b>segunda</b> parte: <b>Only when it ended did I understand.</b>'],
      frases: [['Not only did she win, but she also broke the record.', 'No solo ganó, sino que además batió el récord.'], ['Only then did we realise the mistake.', 'Recién ahí nos dimos cuenta del error.'], ['Not until I got home did I notice.', 'Recién cuando llegué a casa me di cuenta.']],
      error: ['Only when it ended I understood.', 'Only when it ended did I understand.'],
      guiada: { es: 'Recién cuando terminó entendí.', q: 'Only when it ended ___ understand.', frase: 'Only when it ended did I understand.', ok: 'did I', ops: { 'did I': 'La inversión va en la segunda parte.', 'I did': 'Hay que invertir: <b>did I</b>.', 'I': 'Falta el auxiliar: <b>did I understand</b>.' } },
    },
    {
      punto: 'condicional', titulo: 'Condicionales formales', resumen: 'Had I known…',
      texto: ['En registro formal, se puede sacar <b>if</b> e invertir: <b>Had I known</b> = <b>If I had known</b>; <b>Were I you</b> = <b>If I were you</b>; <b>Should you need</b> = <b>If you need</b>.', 'La negativa no se contrae: <b>Had I not known</b>, nunca <b>Hadn’t I known</b>.'],
      frases: [['Had I known, I would have come.', 'Si lo hubiera sabido, habría venido.'], ['Were I you, I would accept the offer.', 'Yo que vos, aceptaría la oferta.'], ['Should you need help, call me.', 'Si necesitás ayuda, llamame.']],
      error: ['Hadn’t I known, I would have come.', 'Had I not known, I would have come.'],
      guiada: { es: 'Si necesitás algo, avisame.', q: '___ you need anything, let me know.', frase: 'Should you need anything, let me know.', ok: 'Should', ops: { Should: '<b>Should you need</b> = <b>If you need</b>.', Would: 'Se dice <b>Should you need</b>.', Did: 'Para el presente formal, <b>Should</b>.' } },
    },
    {
      punto: 'cuando', titulo: 'Cuándo usarla', resumen: 'discursos, informes, emails',
      texto: ['La inversión es propia de <b>discursos, prensa, informes y ensayos</b>, o de una narración dramática. En los emails formales es muy común <b>Should you have any questions…</b>', 'Solo se invierte con expresiones <b>negativas o restrictivas</b>. <b>In no time</b> (en un abrir y cerrar de ojos) no es negativa: <b>In no time we were home.</b>'],
      frases: [['Should you have any questions, please contact us.', 'Si tiene alguna pregunta, no dude en contactarnos.'], ['In no time we were home.', 'En un abrir y cerrar de ojos estábamos en casa.'], ['At no time did I agree to that.', 'En ningún momento acepté eso.']],
      error: ['In no time were we home.', 'In no time we were home.'],
      guiada: { es: 'En ningún momento acepté eso.', q: 'At no time ___ agree to that.', frase: 'At no time did I agree to that.', ok: 'did I', ops: { 'did I': '<b>At no time</b> es negativa: se invierte.', 'I did': 'Hay que invertir: <b>did I</b>.', 'I': 'Falta el auxiliar: <b>did I agree</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'El discurso de la directora', texto: 'La directora de una empresa habla en la fiesta de fin de año.',
    lineas: [
      ['Directora', 'Never have we had such a successful year.', 'Nunca tuvimos un año tan exitoso.', 'que'],
      ['Directora', 'Rarely does a team work so hard.', 'Rara vez un equipo trabaja tanto.', 'adverbios'],
      ['Directora', 'Not only did we open a new office, but we also hired twenty people.', 'No solo abrimos una oficina nueva, sino que además contratamos a veinte personas.', 'notonly'],
      ['Directora', 'Little did we know in January how far we would go.', 'Poco sabíamos en enero hasta dónde íbamos a llegar.', 'sooner'],
      ['Directora', 'Had it not been for you, none of this would have happened.', 'Si no fuera por ustedes, nada de esto habría pasado.', 'condicional'],
      ['Directora', 'Should you have any ideas for next year, my door is open.', 'Si tienen ideas para el año que viene, mi puerta está abierta.', 'cuando'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'q1', punto: 'que', tipo: 'elegir', es: 'Nunca vi semejante caos.', q: '', ops: ['Never have I seen such chaos.', 'Never I have seen such chaos.', 'Never seen I have such chaos.'], ok: ['Never have I seen such chaos.'], frase: 'Never have I seen such chaos.', porque: 'Auxiliar y sujeto: <b>have I</b>.' },
    { id: 'q2', punto: 'que', tipo: 'escribir', es: 'Rara vez se queja.', q: 'Rarely ___ she complain.', ok: ['does'], errs: { is: 'El verbo es <b>complain</b>: se agrega <b>does</b>.', did: 'Es presente: <b>does</b>.' }, frase: 'Rarely does she complain.', porque: 'Sin auxiliar, <b>does</b>.' },
    { id: 'q3', punto: 'que', tipo: 'ordenar', es: 'Rara vez comemos afuera.', ok: ['Seldom do we eat out.'], frase: 'Seldom do we eat out.', porque: '<b>Seldom do we</b>.' },
    { id: 'q4', punto: 'que', tipo: 'elegir', es: '¿Qué orden lleva la inversión?', q: '', ops: ['auxiliar y sujeto, como en una pregunta', 'sujeto y auxiliar', 'el verbo al final'], ok: ['auxiliar y sujeto, como en una pregunta'], frase: 'Never have I…', porque: 'Igual que una pregunta.' },
    { id: 'q5', punto: 'que', tipo: 'escribir', es: 'Rara vez sale el sol en invierno acá.', q: 'Rarely ___ the sun come out here in winter.', ok: ['does'], errs: { do: 'Con <b>the sun</b>: <b>does</b>.', is: 'El verbo es <b>come</b>: <b>does</b>.' }, frase: 'Rarely does the sun come out here in winter.', porque: '<b>Does</b> y verbo en infinitivo.' },
    { id: 'q6', punto: 'que', tipo: 'elegir', es: 'Nunca me sentí tan feliz.', q: 'Never ___ so happy.', ops: ['have I felt', 'I have felt', 'I felt'], ok: ['have I felt'], frase: 'Never have I felt so happy.', porque: '<b>Have I felt</b>.' },

    { id: 'a1', punto: 'adverbios', tipo: 'elegir', es: 'Rara vez llega tarde al trabajo.', q: 'Rarely ___ late for work.', ops: ['is she', 'she is', 'does she'], ok: ['is she'], frase: 'Rarely is she late for work.', porque: 'Con <b>be</b>, se invierte <b>is</b>.' },
    { id: 'a2', punto: 'adverbios', tipo: 'escribir', es: 'Nunca se había sentido tan cansado.', q: 'Never ___ he felt so tired.', ok: ['had'], errs: { has: 'Es «se había»: <b>had</b>.', did: 'Ya hay auxiliar: <b>had</b>.' }, frase: 'Never had he felt so tired.', porque: '<b>Had he felt</b>.' },
    { id: 'a3', punto: 'adverbios', tipo: 'ordenar', es: 'Rara vez escuché semejante disparate.', ok: ['Seldom have I heard such nonsense.'], frase: 'Seldom have I heard such nonsense.', porque: '<b>Seldom have I</b>.' },
    { id: 'a4', punto: 'adverbios', tipo: 'elegir', es: '¿«She is rarely late» está bien?', q: '', ops: ['Sí: sin inversión, rarely va en el medio.', 'No, siempre hay que invertir.', 'Solo en preguntas.'], ok: ['Sí: sin inversión, rarely va en el medio.'], frase: 'She is rarely late.', porque: 'Solo se invierte si va al principio.' },
    { id: 'a5', punto: 'adverbios', tipo: 'escribir', es: 'Nunca había visto tanta gente.', q: 'Never had ___ seen so many people.', ok: ['I'], errs: { me: 'Va el sujeto: <b>I</b>.' }, frase: 'Never had I seen so many people.', porque: '<b>Had I</b>.' },
    { id: 'a6', punto: 'adverbios', tipo: 'elegir', es: 'Rara vez viajamos en avión.', q: '', ops: ['Seldom do we travel by plane.', 'Seldom we travel by plane.', 'Seldom we do travel by plane.'], ok: ['Seldom do we travel by plane.'], frase: 'Seldom do we travel by plane.', porque: '<b>Do we</b>.' },

    { id: 's1', punto: 'sooner', tipo: 'elegir', es: 'Apenas me senté, sonó el teléfono.', q: 'No sooner had I sat down ___ the phone rang.', ops: ['than', 'when', 'then'], ok: ['than'], frase: 'No sooner had I sat down than the phone rang.', porque: '<b>No sooner… than</b>.' },
    { id: 's2', punto: 'sooner', tipo: 'escribir', es: 'Apenas llegamos, empezó a llover.', q: 'Hardly had we arrived ___ it started to rain.', ok: ['when'], errs: { than: '<b>Than</b> va con <b>no sooner</b>.', then: 'Va <b>when</b>.' }, frase: 'Hardly had we arrived when it started to rain.', porque: '<b>Hardly… when</b>.' },
    { id: 's3', punto: 'sooner', tipo: 'ordenar', es: 'Poco sabíamos lo que se venía.', ok: ['Little did we know what was coming.'], frase: 'Little did we know what was coming.', porque: '<b>Little did we know</b>.' },
    { id: 's4', punto: 'sooner', tipo: 'escribir', es: 'Poco sabían ellos que era una trampa.', q: 'Little ___ they know it was a trap.', ok: ['did'], errs: { do: 'Es pasado: <b>did</b>.', had: 'Va <b>did</b>.' }, frase: 'Little did they know it was a trap.', porque: '<b>Little did</b>.' },
    { id: 's5', punto: 'sooner', tipo: 'elegir', es: 'Apenas salió, se largó a llover.', q: '', ops: ['No sooner had she left than it began to rain.', 'No sooner she had left than it began to rain.', 'No sooner had she left when it began to rain.'], ok: ['No sooner had she left than it began to rain.'], frase: 'No sooner had she left than it began to rain.', porque: 'Inversión y <b>than</b>.' },
    { id: 's6', punto: 'sooner', tipo: 'elegir', es: '¿Con qué palabra va «hardly»?', q: '', ops: ['when', 'than', 'that'], ok: ['when'], frase: 'Hardly had I… when…', porque: '<b>Hardly… when</b>; <b>no sooner… than</b>.' },

    { id: 'n1', punto: 'notonly', tipo: 'elegir', es: 'No solo ganó, sino que además batió el récord.', q: 'Not only ___, but she also broke the record.', ops: ['did she win', 'she won', 'she did win'], ok: ['did she win'], frase: 'Not only did she win, but she also broke the record.', porque: 'Inversión en la primera parte.' },
    { id: 'n2', punto: 'notonly', tipo: 'escribir', es: 'Recién ahí nos dimos cuenta del error.', q: 'Only then ___ we realise the mistake.', ok: ['did'], errs: { do: 'Es pasado: <b>did</b>.', had: 'Va <b>did</b>.' }, frase: 'Only then did we realise the mistake.', porque: '<b>Only then did we</b>.' },
    { id: 'n3', punto: 'notonly', tipo: 'ordenar', es: 'Recién cuando llegué a casa me di cuenta.', ok: ['Not until I got home did I notice.'], frase: 'Not until I got home did I notice.', porque: 'La inversión va en la segunda parte.' },
    { id: 'n4', punto: 'notonly', tipo: 'elegir', es: 'Recién cuando terminó entendí.', q: '', ops: ['Only when it ended did I understand.', 'Only when did it end I understood.', 'Only when it ended I understood.'], ok: ['Only when it ended did I understand.'], frase: 'Only when it ended did I understand.', porque: 'Se invierte después de la primera parte.' },
    { id: 'n5', punto: 'notonly', tipo: 'escribir', es: 'No solo es barato, sino que además es rico.', q: 'Not only ___ it cheap, but it’s also tasty.', ok: ['is'], errs: { does: 'Con <b>be</b>: <b>is</b>.' }, frase: 'Not only is it cheap, but it’s also tasty.', porque: '<b>Is it</b>.' },
    { id: 'n6', punto: 'notonly', tipo: 'elegir', es: 'Con «only when», ¿dónde va la inversión?', q: '', ops: ['en la segunda parte', 'en la primera parte', 'no se invierte'], ok: ['en la segunda parte'], frase: 'Only when it ended did I understand.', porque: 'Después de la frase con <b>when</b>.' },

    { id: 'c1', punto: 'condicional', tipo: 'elegir', es: 'Si lo hubiera sabido, habría venido.', q: '___ I known, I would have come.', ops: ['Had', 'Have', 'If'], ok: ['Had'], frase: 'Had I known, I would have come.', porque: '<b>Had I known</b> = <b>If I had known</b>.' },
    { id: 'c2', punto: 'condicional', tipo: 'escribir', es: 'Yo que vos, aceptaría la oferta.', q: '___ I you, I would accept the offer.', ok: ['Were'], errs: { Was: 'En la inversión formal: <b>Were</b>.', If: 'Sin <b>if</b>, invertido: <b>Were I</b>.' }, frase: 'Were I you, I would accept the offer.', porque: '<b>Were I you</b>.' },
    { id: 'c3', punto: 'condicional', tipo: 'ordenar', es: 'Si necesitás ayuda, llamame.', ok: ['Should you need help, call me.'], frase: 'Should you need help, call me.', porque: '<b>Should you need</b>.' },
    { id: 'c4', punto: 'condicional', tipo: 'elegir', es: 'Si no lo hubiera sabido, habría venido.', q: '', ops: ['Had I not known, I would have come.', 'Hadn’t I known, I would have come.', 'Had not I known, I would have come.'], ok: ['Had I not known, I would have come.'], frase: 'Had I not known, I would have come.', porque: 'La negativa no se contrae.' },
    { id: 'c5', punto: 'condicional', tipo: 'escribir', es: 'Si necesitás algo, avisame.', q: '___ you need anything, let me know.', ok: ['Should', 'If'], errs: { Would: 'Se dice <b>Should you need</b>.' }, frase: 'Should you need anything, let me know.', porque: '<b>Should</b>.' },
    { id: 'c6', punto: 'condicional', tipo: 'elegir', es: '¿Qué equivale a «Had I known»?', q: '', ops: ['If I had known', 'If I have known', 'If I knew'], ok: ['If I had known'], frase: 'Had I known…', porque: 'Tercer condicional sin <b>if</b>.' },

    { id: 'u1', punto: 'cuando', tipo: 'elegir', es: 'Si tiene alguna pregunta, no dude en contactarnos.', q: '___ you have any questions, please contact us.', ops: ['Should', 'Had', 'Were'], ok: ['Should'], frase: 'Should you have any questions, please contact us.', porque: 'Fórmula de email formal.' },
    { id: 'u2', punto: 'cuando', tipo: 'escribir', es: 'En ningún momento acepté eso.', q: 'At no time ___ I agree to that.', ok: ['did'], errs: { do: 'Es pasado: <b>did</b>.', had: 'Va <b>did</b>.' }, frase: 'At no time did I agree to that.', porque: '<b>At no time</b> es negativa.' },
    { id: 'u3', punto: 'cuando', tipo: 'ordenar', es: 'En un abrir y cerrar de ojos estábamos en casa.', ok: ['In no time we were home.'], frase: 'In no time we were home.', porque: '<b>In no time</b> no es negativa.' },
    { id: 'u4', punto: 'cuando', tipo: 'elegir', es: '¿Dónde es más común la inversión?', q: '', ops: ['discursos, informes y emails formales', 'charlas con amigos', 'mensajes de texto'], ok: ['discursos, informes y emails formales'], frase: 'Never have we had such a year.', porque: 'Es formal y enfática.' },
    { id: 'u5', punto: 'cuando', tipo: 'elegir', es: 'En un abrir y cerrar de ojos estábamos en casa. ¿Cuál está bien?', q: '', ops: ['In no time we were home.', 'In no time were we home.', 'In no time did we be home.'], ok: ['In no time we were home.'], frase: 'In no time we were home.', porque: 'Sin inversión.' },
    { id: 'u6', punto: 'cuando', tipo: 'escribir', es: 'Bajo ninguna circunstancia abras esa puerta.', q: 'Under no circumstances ___ you open that door.', ok: ['should'], errs: { do: 'Para una advertencia: <b>should</b>.', must: 'Lo habitual es <b>should</b>.' }, frase: 'Under no circumstances should you open that door.', porque: '<b>Under no circumstances</b> es negativa.' },
  ],
  escribir: [
    { id: 'w1', es: 'Escribí algo que nunca viste o hiciste, con inversión.', modelo: 'Never have I seen so much rain in December.', trad: 'Nunca vi tanta lluvia en diciembre.', mirar: ['Never y auxiliar con sujeto.'] },
    { id: 'w2', es: 'Contá dos logros de alguien con «not only».', modelo: 'Not only did my sister finish her degree, but she also found a job.', trad: 'Mi hermana no solo terminó la carrera, sino que además consiguió trabajo.', mirar: ['Not only did… but also.'] },
    { id: 'w3', es: 'Cerrá un email formal ofreciendo ayuda.', modelo: 'Should you need any further information, please do not hesitate to contact me.', trad: 'Si necesita más información, no dude en contactarme.', mirar: ['Should you need…'] },
  ],
  pron: `a:a accept:aksépt agree:agríi also:ólsou any:éni anything:énizing arrived:aráivd at:at beautiful:biútiful been:bin began:bigán broke:bróuk but:bat by:bái call:col chaos:kéios cheap:chíip circumstances:sérkumstansis come:cam coming:káming
complain:kompléin contact:kóntakt december:disémber degree:digríi did:did do:du does:das door:dor down:dáun eat:íit ended:éndid far:far felt:felt finish:fínish for:for found:fáund further:férder go:góu got:got had:jad happened:jápend
happy:jápi hard:jard hardly:járdli have:jav he:ji heard:jerd help:jelp her:jer here:jíer hesitate:jésiteit hired:jáierd home:jóum how:jáu i:ái ideas:aidías in:in information:informéishon is:is it:it it's:its january:dyániueri job:dyab
know:nóu known:nóun late:léit left:left let:let little:lítol many:méni me:mi mistake:mistéik much:mach my:mái need:níid never:néver new:niu next:nekst no:nóu none:nan nonsense:nónsens not:not notice:nóutis of:ov offer:ófer office:ófis
only:óunli open:óupen out:áut people:píipol phone:fóun plane:pléin please:plíis questions:kuéschons rain:réin rang:rang rarely:réerli realise:ríalais record:rékord sat:sat seen:síin seldom:séldom she:shi should:shud sister:síster so:sóu
sooner:súuner started:stártid successful:saksésful such:sach sun:san sunset:sánset tasty:téisti team:tíim than:dan that:dat the:de then:den they:déi this:dis time:táim tired:táierd to:tu trap:trap travel:trável twenty:tuénti under:ánder
understand:anderstánd until:antíl us:as was:uós we:ui were:uér what:uát when:uén win:uín winter:uínter work:uérk would:uud year:íer you:iu`,
};
