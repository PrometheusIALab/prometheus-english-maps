// Clase «adverbios de modo». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A2-12 (oskarko, CC BY 4.0).
export default {
  id: 'A2-12',
  titulo: 'Adverbios de modo', corto: 'quickly, well',
  bajada: 'Vas a poder decir cómo hace alguien las cosas: rápido, bien, con cuidado.',
  centro: { en: 'She drives carefully, but he drives fast.', es: 'Ella maneja con cuidado, pero él maneja rápido.', texto: 'Un <b>adverbio de modo</b> dice <b>cómo</b> se hace algo. Casi siempre es el adjetivo con <b>-ly</b>, como nuestro <b>-mente</b>: <b>slow</b> → <b>slowly</b>.' },
  ramas: [
    {
      punto: 'cual', titulo: '¿Adjetivo o adverbio?', resumen: 'a slow car, drive slowly',
      texto: ['El <b>adjetivo</b> dice cómo <b>es</b> una cosa o una persona: <b>a slow car</b>, un auto lento.', 'El <b>adverbio</b> dice cómo se <b>hace</b> algo, y acompaña al verbo: <b>He drives slowly</b>, maneja despacio. Contesta a <b>How…?</b>'],
      frases: [['It’s a slow car.', 'Es un auto lento.'], ['He drives slowly.', 'Él maneja despacio.'], ['How does she speak? She speaks quietly.', '¿Cómo habla? Habla bajito.']],
      error: ['He drives slow.', 'He drives slowly.'],
      guiada: { es: 'Ella habla en voz baja.', q: 'She speaks ___.', frase: 'She speaks quietly.', ok: 'quietly', ops: { quiet: '<b>Quiet</b> es adjetivo. Para decir cómo habla va <b>quietly</b>.', quietly: 'Dice cómo habla: adverbio, <b>quietly</b>.', quietness: 'Eso es un sustantivo, «el silencio».' } },
    },
    {
      punto: 'ly', titulo: 'Se forma con -ly', resumen: 'quick → quickly',
      texto: ['La regla general es sumar <b>-ly</b> al adjetivo: <b>quick</b> → <b>quickly</b>, <b>bad</b> → <b>badly</b>, <b>quiet</b> → <b>quietly</b>.', 'Si el adjetivo termina en <b>-ful</b>, quedan dos l: <b>careful</b> → <b>carefully</b>.'],
      cabezas: ['Adjetivo', 'Adverbio', 'Español'],
      tabla: [['quick', 'quickly', 'rápido'], ['slow', 'slowly', 'despacio'], ['bad', 'badly', 'mal'], ['careful', 'carefully', 'con cuidado']],
      frases: [['Please speak slowly.', 'Por favor, hablá despacio.'], ['He plays the guitar badly.', 'Él toca mal la guitarra.'], ['Open the box carefully.', 'Abrí la caja con cuidado.']],
      error: ['She works carefuly.', 'She works carefully.'],
      guiada: { es: 'Terminó el trabajo rápido.', q: 'He finished the work ___.', frase: 'He finished the work quickly.', ok: 'quickly', ops: { quick: 'Dice cómo lo terminó: lleva <b>-ly</b>.', quickly: '<b>Quick</b> más <b>-ly</b>.', quickily: 'Solo se suma <b>-ly</b>: <b>quickly</b>.' } },
    },
    {
      punto: 'ily', titulo: 'Y, le', resumen: 'happy → happily',
      texto: ['Si el adjetivo termina en consonante más <b>y</b>, la y pasa a i: <b>happy</b> → <b>happily</b>, <b>easy</b> → <b>easily</b>.', 'Si termina en <b>-le</b>, la e se cambia por y: <b>gentle</b> → <b>gently</b>, <b>terrible</b> → <b>terribly</b>.'],
      frases: [['The children played happily.', 'Los chicos jugaron contentos.'], ['I passed the test easily.', 'Aprobé el examen fácilmente.'], ['Hold the baby gently.', 'Sostené al bebé con suavidad.']],
      error: ['She smiled happyly.', 'She smiled happily.'],
      guiada: { es: 'Lo hizo fácilmente.', q: 'She did it ___.', frase: 'She did it easily.', ok: 'easily', ops: { easyly: 'La y pasa a i: <b>easily</b>.', easily: 'Y pasa a i, más <b>-ly</b>.', easy: '<b>Easy</b> es adjetivo. Para decir cómo lo hizo, <b>easily</b>.' } },
    },
    {
      punto: 'rebeldes', titulo: 'Los rebeldes', resumen: 'good → well, fast → fast',
      texto: ['El adverbio de <b>good</b> es <b>well</b>: <b>She sings well</b>. <b>Goodly</b> no existe.', '<b>Fast</b>, <b>hard</b>, <b>late</b> y <b>early</b> no cambian: <b>He runs fast</b>. Ojo: <b>hardly</b> quiere decir «casi no» y <b>lately</b>, «últimamente».'],
      cabezas: ['Adjetivo', 'Adverbio', 'Español'],
      tabla: [['good', 'well', 'bien'], ['fast', 'fast', 'rápido'], ['hard', 'hard', 'mucho, duro'], ['late', 'late', 'tarde']],
      frases: [['She sings very well.', 'Ella canta muy bien.'], ['He runs fast.', 'Él corre rápido.'], ['They work hard.', 'Ellos trabajan mucho.']],
      error: ['He plays good.', 'He plays well.'],
      guiada: { es: 'Tu hermano maneja muy rápido.', q: 'Your brother drives very ___.', frase: 'Your brother drives very fast.', ok: 'fast', ops: { fastly: '<b>Fastly</b> no existe: <b>fast</b> no cambia.', fast: '<b>Fast</b> es igual como adjetivo y como adverbio.', quick: '<b>Quick</b> es adjetivo. El adverbio sería <b>quickly</b>.' } },
    },
    {
      punto: 'lugar', titulo: '¿Dónde va?', resumen: 'verb + object + well',
      texto: ['El adverbio va <b>después del verbo</b>: <b>She sings beautifully</b>.', 'Si el verbo tiene objeto, el adverbio va <b>después del objeto</b>, nunca en el medio: <b>He speaks English well</b>, no <b>speaks well English</b>.'],
      frases: [['She sings beautifully.', 'Ella canta hermoso.'], ['He speaks English well.', 'Él habla bien inglés.'], ['I closed the door quietly.', 'Cerré la puerta despacito.']],
      error: ['He plays well football.', 'He plays football well.'],
      guiada: { es: 'Ella cocina muy bien la pasta.', q: 'She cooks ___.', frase: 'She cooks pasta very well.', ok: 'pasta very well', ops: { 'very well pasta': 'Primero el objeto y después el adverbio.', 'pasta very well': 'Verbo, objeto y adverbio.', 'very good pasta': 'Eso diría «cocina una pasta muy buena». Para cómo cocina, <b>well</b>.' } },
    },
    {
      punto: 'parece', titulo: 'Be, look, feel', resumen: 'You look happy',
      texto: ['Con <b>be</b>, <b>look</b> (parecer), <b>feel</b>, <b>sound</b> y <b>taste</b> va el <b>adjetivo</b>, porque describen a alguien o algo: <b>You look happy</b>. <b>The soup tastes good</b>.', 'Con un verbo de acción va el adverbio: <b>a careful driver</b> → <b>she drives carefully</b>. <b>I feel well</b> también está bien, pero quiere decir «me siento bien de salud».'],
      frases: [['You look tired.', 'Parecés cansado.'], ['This soup tastes good.', 'Esta sopa tiene buen gusto.'], ['She is a careful driver.', 'Ella es una conductora cuidadosa.']],
      error: ['You look happily.', 'You look happy.'],
      guiada: { es: 'Tu idea suena bien.', q: 'Your idea sounds ___.', frase: 'Your idea sounds good.', ok: 'good', ops: { well: 'Con <b>sound</b> va el adjetivo: <b>good</b>.', good: '<b>Sound</b> describe la idea: adjetivo, <b>good</b>.', goodly: '<b>Goodly</b> no existe.' } },
    },
  ],
  dialogo: {
    titulo: 'La clase de manejo', texto: 'Lu vuelve de su primera clase de manejo y habla con Tomi.',
    lineas: [
      ['Tomi', 'How was your driving lesson?', '¿Cómo te fue en la clase de manejo?', 'cual'],
      ['Lu', 'Good! I drove slowly and carefully.', '¡Bien! Manejé despacio y con cuidado.', 'ly'],
      ['Tomi', 'And did you park easily?', '¿Y estacionaste fácil?', 'ily'],
      ['Lu', 'No, I parked badly. But my teacher explained everything well.', 'No, estacioné mal. Pero mi profesor explicó todo bien.', 'lugar'],
      ['Tomi', 'You look happy!', '¡Se te ve contenta!', 'parece'],
      ['Lu', 'I am! Next week I want to drive fast on the highway.', '¡Lo estoy! La semana que viene quiero manejar rápido en la ruta.', 'rebeldes'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'c1', punto: 'cual', tipo: 'elegir', es: 'Él maneja despacio.', q: 'He drives ___.', ops: ['slowly', 'slow', 'slowness'], ok: ['slowly'], frase: 'He drives slowly.', porque: 'Dice cómo maneja: adverbio.' },
    { id: 'c2', punto: 'cual', tipo: 'elegir', es: 'Es un auto lento.', q: 'It’s a ___ car.', ops: ['slow', 'slowly', 'slowlier'], ok: ['slow'], frase: 'It’s a slow car.', porque: 'Dice cómo es el auto: adjetivo.' },
    { id: 'c3', punto: 'cual', tipo: 'escribir', es: 'Ella habla en voz baja.', q: 'She speaks ___.', ok: ['quietly'], errs: { quiet: '<b>Quiet</b> es adjetivo. Dice cómo habla: <b>quietly</b>.', quitely: 'Se escribe <b>quietly</b>: quiet más -ly.' }, frase: 'She speaks quietly.', porque: '<b>Quiet</b> más <b>-ly</b>.' },
    { id: 'c4', punto: 'cual', tipo: 'ordenar', es: '¿Cómo habla ella?', ok: ['How does she speak?'], frase: 'How does she speak?', porque: 'El adverbio de modo contesta a <b>How</b>.' },
    { id: 'c5', punto: 'cual', tipo: 'elegir', es: '¿Qué dice un adverbio de modo?', q: '', ops: ['cómo se hace algo', 'cómo es una cosa', 'cuándo pasa algo'], ok: ['cómo se hace algo'], frase: 'drive slowly', porque: 'Acompaña al verbo: cómo se hace.' },
    { id: 'c6', punto: 'cual', tipo: 'elegir', es: 'Él es un conductor malo. ¿Cuál va?', q: '', ops: ['He is a bad driver.', 'He is a badly driver.', 'He is a driver badly.'], ok: ['He is a bad driver.'], frase: 'He is a bad driver.', porque: 'Describe a la persona: adjetivo antes del sustantivo.' },

    { id: 'l1', punto: 'ly', tipo: 'escribir', es: 'Abrí la caja con cuidado.', q: 'Open the box ___.', ok: ['carefully'], errs: { careful: 'Dice cómo abrirla: adverbio, <b>carefully</b>.' }, casi: { carefuly: 'Casi: con <b>-ful</b> quedan dos l, <b>carefully</b>.' }, frase: 'Open the box carefully.', porque: '<b>Careful</b> más <b>-ly</b>: dos l.' },
    { id: 'l2', punto: 'ly', tipo: 'elegir', es: 'Él toca mal la guitarra.', q: 'He plays the guitar ___.', ops: ['badly', 'bad', 'badily'], ok: ['badly'], frase: 'He plays the guitar badly.', porque: '<b>Bad</b> más <b>-ly</b>.' },
    { id: 'l3', punto: 'ly', tipo: 'ordenar', es: 'Por favor, hablá despacio.', ok: ['Please speak slowly.'], frase: 'Please speak slowly.', porque: 'El adverbio va después del verbo.' },
    { id: 'l4', punto: 'ly', tipo: 'escribir', es: 'Terminó rápido.', q: 'He finished ___.', ok: ['quickly'], errs: { quick: 'Dice cómo terminó: <b>quickly</b>.', quickily: 'Solo se suma <b>-ly</b>.', fastly: '<b>Fastly</b> no existe. Podés usar <b>quickly</b> o <b>fast</b>.' }, frase: 'He finished quickly.', porque: '<b>Quick</b> más <b>-ly</b>.' },
    { id: 'l5', punto: 'ly', tipo: 'elegir', es: 'Ella trabaja con cuidado.', q: '', ops: ['She works carefully.', 'She works carefuly.', 'She works careful.'], ok: ['She works carefully.'], frase: 'She works carefully.', porque: 'Dos l: <b>carefully</b>.' },
    { id: 'l6', punto: 'ly', tipo: 'escribir', es: 'Ellos hablan en voz alta.', q: 'They speak ___.', ok: ['loudly'], errs: { loud: '<b>Loud</b> es adjetivo. Dice cómo hablan: <b>loudly</b>.' }, frase: 'They speak loudly.', porque: '<b>Loud</b> más <b>-ly</b>.' },

    { id: 'i1', punto: 'ily', tipo: 'escribir', es: 'Los chicos jugaron contentos.', q: 'The children played ___.', ok: ['happily'], errs: { happy: 'Dice cómo jugaron: adverbio.', happly: 'La y pasa a i y después <b>-ly</b>: <b>happily</b>.' }, casi: { happyly: 'Casi: la y pasa a i, <b>happily</b>.' }, frase: 'The children played happily.', porque: 'Consonante y <b>y</b>: la y pasa a i.' },
    { id: 'i2', punto: 'ily', tipo: 'elegir', es: 'Aprobé el examen fácilmente.', q: 'I passed the test ___.', ops: ['easily', 'easyly', 'easy'], ok: ['easily'], frase: 'I passed the test easily.', porque: '<b>Easy</b> → <b>easily</b>.' },
    { id: 'i3', punto: 'ily', tipo: 'ordenar', es: 'Sostené al bebé con suavidad.', ok: ['Hold the baby gently.'], frase: 'Hold the baby gently.', porque: '<b>Gentle</b> → <b>gently</b>.' },
    { id: 'i4', punto: 'ily', tipo: 'escribir', es: 'Cantó muy mal, terriblemente.', q: 'He sang ___.', ok: ['terribly'], errs: { terrible: 'Dice cómo cantó: adverbio.', terriblely: 'Con <b>-le</b>, la e pasa a y: <b>terribly</b>.' }, frase: 'He sang terribly.', porque: '<b>Terrible</b> → <b>terribly</b>.' },
    { id: 'i5', punto: 'ily', tipo: 'elegir', es: 'Ella sonrió contenta.', q: '', ops: ['She smiled happily.', 'She smiled happyly.', 'She smiled happy.'], ok: ['She smiled happily.'], frase: 'She smiled happily.', porque: '<b>Happy</b> → <b>happily</b>.' },
    { id: 'i6', punto: 'ily', tipo: 'elegir', es: '¿Cuál es el adverbio de «gentle»?', q: '', ops: ['gently', 'gentlely', 'gentily'], ok: ['gently'], frase: 'gently', porque: 'Con <b>-le</b>, la e pasa a y.' },

    { id: 'r1', punto: 'rebeldes', tipo: 'elegir', es: 'Ella canta muy bien.', q: 'She sings very ___.', ops: ['well', 'good', 'goodly'], ok: ['well'], frase: 'She sings very well.', porque: 'El adverbio de <b>good</b> es <b>well</b>.' },
    { id: 'r2', punto: 'rebeldes', tipo: 'escribir', es: 'Él corre rápido.', q: 'He runs ___.', ok: ['fast', 'quickly'], errs: { fastly: '<b>Fastly</b> no existe: <b>fast</b> no cambia.', quick: '<b>Quick</b> es adjetivo: <b>quickly</b> o <b>fast</b>.' }, frase: 'He runs fast.', porque: '<b>Fast</b> no cambia.' },
    { id: 'r3', punto: 'rebeldes', tipo: 'ordenar', es: 'Ellos trabajan mucho.', ok: ['They work hard.'], frase: 'They work hard.', porque: '<b>Hard</b> no cambia.' },
    { id: 'r4', punto: 'rebeldes', tipo: 'elegir', es: '¿Qué quiere decir «I hardly sleep»?', q: '', ops: ['Casi no duermo.', 'Duermo mucho.', 'Duermo bien.'], ok: ['Casi no duermo.'], frase: 'I hardly sleep.', porque: '<b>Hardly</b> es «casi no», no «duro».' },
    { id: 'r5', punto: 'rebeldes', tipo: 'escribir', es: 'Él juega bien al fútbol.', q: 'He plays football ___.', ok: ['well'], errs: { good: 'Dice cómo juega: el adverbio es <b>well</b>.', goodly: '<b>Goodly</b> no existe.' }, frase: 'He plays football well.', porque: '<b>Good</b> → <b>well</b>.' },
    { id: 'r6', punto: 'rebeldes', tipo: 'elegir', es: 'Llegué tarde.', q: 'I arrived ___.', ops: ['late', 'lately', 'latly'], ok: ['late'], frase: 'I arrived late.', porque: '<b>Late</b> no cambia. <b>Lately</b> es «últimamente».' },

    { id: 'u1', punto: 'lugar', tipo: 'elegir', es: 'Él habla bien inglés.', q: '', ops: ['He speaks English well.', 'He speaks well English.', 'He well speaks English.'], ok: ['He speaks English well.'], frase: 'He speaks English well.', porque: 'Verbo, objeto y adverbio.' },
    { id: 'u2', punto: 'lugar', tipo: 'ordenar', es: 'Ella canta hermoso.', ok: ['She sings beautifully.'], frase: 'She sings beautifully.', porque: 'Después del verbo.' },
    { id: 'u3', punto: 'lugar', tipo: 'ordenar', es: 'Cerré la puerta despacito.', ok: ['I closed the door quietly.'], frase: 'I closed the door quietly.', porque: 'El adverbio va después de <b>the door</b>.' },
    { id: 'u4', punto: 'lugar', tipo: 'elegir', es: 'Juega mal al tenis.', q: '', ops: ['She plays tennis badly.', 'She plays badly tennis.', 'She badly plays tennis.'], ok: ['She plays tennis badly.'], frase: 'She plays tennis badly.', porque: 'Nunca entre el verbo y el objeto.' },
    { id: 'u5', punto: 'lugar', tipo: 'escribir', es: 'Manejá el auto con cuidado.', q: 'Drive the car ___.', ok: ['carefully'], errs: { careful: 'Dice cómo manejar: <b>carefully</b>.' }, casi: { carefuly: 'Casi: dos l, <b>carefully</b>.' }, frase: 'Drive the car carefully.', porque: 'Verbo, objeto y adverbio.' },
    { id: 'u6', punto: 'lugar', tipo: 'elegir', es: 'Ella cocina muy bien la pasta.', q: '', ops: ['She cooks pasta very well.', 'She cooks very well pasta.', 'She very well cooks pasta.'], ok: ['She cooks pasta very well.'], frase: 'She cooks pasta very well.', porque: 'Primero el objeto, después el adverbio.' },

    { id: 'v1', punto: 'parece', tipo: 'elegir', es: 'Parecés cansado.', q: 'You look ___.', ops: ['tired', 'tiredly', 'tiring'], ok: ['tired'], frase: 'You look tired.', porque: 'Con <b>look</b> va el adjetivo.' },
    { id: 'v2', punto: 'parece', tipo: 'escribir', es: 'Esta sopa tiene buen gusto.', q: 'This soup tastes ___.', ok: ['good', 'great', 'nice'], errs: { well: 'Con <b>taste</b> va el adjetivo: <b>good</b>.', goodly: '<b>Goodly</b> no existe.' }, frase: 'This soup tastes good.', porque: '<b>Taste</b> describe la sopa: adjetivo.' },
    { id: 'v3', punto: 'parece', tipo: 'ordenar', es: 'Ella es una conductora cuidadosa.', ok: ['She is a careful driver.'], frase: 'She is a careful driver.', porque: 'Antes de <b>driver</b> va el adjetivo.' },
    { id: 'v4', punto: 'parece', tipo: 'elegir', es: 'Se te ve contento.', q: '', ops: ['You look happy.', 'You look happily.', 'You happily look.'], ok: ['You look happy.'], frase: 'You look happy.', porque: '<b>Look</b> con adjetivo.' },
    { id: 'v5', punto: 'parece', tipo: 'escribir', es: 'Tu idea suena bien.', q: 'Your idea sounds ___.', ok: ['good', 'great'], errs: { well: 'Con <b>sound</b> va el adjetivo: <b>good</b>.' }, frase: 'Your idea sounds good.', porque: '<b>Sound</b> describe la idea: adjetivo.' },
    { id: 'v6', punto: 'parece', tipo: 'elegir', es: 'Ella maneja con cuidado.', q: 'She drives ___.', ops: ['carefully', 'careful', 'care'], ok: ['carefully'], frase: 'She drives carefully.', porque: '<b>Drive</b> es una acción: adverbio.' },
  ],
  escribir: [
    { id: 'w1', es: 'Escribí algo que hacés bien y algo que hacés mal.', modelo: 'I cook well, but I sing badly.', trad: 'Cocino bien, pero canto mal.', mirar: ['Good pasa a well.', 'Bad pasa a badly.'] },
    { id: 'w2', es: 'Describí cómo maneja o camina alguien que conocés.', modelo: 'My dad drives slowly and carefully.', trad: 'Mi papá maneja despacio y con cuidado.', mirar: ['Careful lleva dos l con -ly.'] },
    { id: 'w3', es: 'Contá cómo te sentís hoy y cómo trabajaste.', modelo: 'I feel tired today because I worked hard.', trad: 'Hoy me siento cansado porque trabajé mucho.', mirar: ['Con feel va el adjetivo.', 'Hard no cambia.'] },
  ],
  pron: `a:a am:am and:and arrived:aráivd baby:béibi bad:bad badly:bádli beautifully:biútifuli because:bicós box:boks brother:bráder but:bat car:car careful:kérful carefully:kérfuli children:chíldren closed:clóusd cook:cuk cooks:cuks dad:dad
did:did does:das door:dor drive:dráiv driver:dráiver drives:dráivs driving:dráiving drove:dróuv easily:ísili english:ínglish everything:évrizing explained:ikspléind fast:fast feel:fíil finished:fínisht football:fútbol gently:yéntli
good:gud guitar:guitár happily:jápili happy:jápi hard:jard hardly:járdli he:ji highway:jáiuei hold:jóuld how:jáu i:ái idea:aidía is:is it:it it's:its late:léit lesson:léson look:luk loudly:láudli my:mái next:nekst no:nóu on:on open:óupen
park:park parked:parkt passed:past pasta:pásta played:pléid plays:pléis please:plíis quick:kuík quickly:kuíkli quietly:kuáietli runs:rans sang:sang she:shi sing:sing sings:sings sleep:slíip slow:slóu slowly:slóuli smiled:smáild sounds:sáunds
soup:sup speak:spíik speaks:spíiks tastes:téists teacher:tíicher tennis:ténis terribly:téribli test:test the:de they:déi this:dis tired:táierd to:tu today:tudéi very:véri want:uánt was:uós week:uíik well:uél work:uérk worked:uérkt
works:uérks you:iu your:ior`,
};
