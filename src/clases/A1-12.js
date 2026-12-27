// Clase «can». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A1-12 (oskarko, CC BY 4.0).
export default {
  id: 'A1-12',
  titulo: 'Can: saber y poder', corto: 'can',
  bajada: 'Vas a poder decir qué sabés hacer, pedir permiso y pedir un favor.',
  centro: { en: 'I can, you can, she can', es: 'puedo, podés, puede', texto: '<b>Can</b> sirve para «sé hacer algo» y para «puedo». Es igual para todas las personas y después va el verbo sin ningún cambio.' },
  ramas: [
    {
      punto: 'si', titulo: 'Can: sé, puedo', resumen: 'I can swim, she can drive',
      texto: ['«Sé nadar» y «puedo nadar» se dicen igual: I <b>can</b> swim. En inglés, saber hacer algo no va con el verbo «saber», sino con <b>can</b>.', '<b>Can</b> no lleva -s, ni con he, she o it. Y el verbo que sigue va solo, sin <b>to</b> y sin -s: She <b>can drive</b>.'],
      frases: [['I can speak English.', 'Sé hablar inglés.'], ['Ana can drive.', 'Ana sabe manejar.'], ['We can start today.', 'Podemos empezar hoy.']],
      error: ['She cans to swim.', 'She can swim.'],
      guiada: { es: 'Carlos sabe cocinar.', q: 'Carlos ___.', frase: 'Carlos can cook.', ok: 'can cook', ops: { 'cans cook': '<b>Can</b> no lleva -s nunca, tampoco con he o she.', 'can cook': '<b>Can</b> y el verbo solo, sin cambios.', 'can to cook': 'Después de <b>can</b> no va <b>to</b>.' } },
    },
    {
      punto: 'no', titulo: 'Can’t: no sé, no puedo', resumen: 'I can’t come today',
      texto: ['Para decir que no, va <b>can’t</b>, igual para todos: I <b>can’t</b>, he <b>can’t</b>. La forma larga es <b>cannot</b>, en una sola palabra.', 'No se usan <b>don’t</b> ni <b>doesn’t</b>: la negación ya está adentro de <b>can’t</b>.'],
      frases: [['I can’t swim.', 'No sé nadar.'], ['Leo can’t come today.', 'Leo no puede venir hoy.'], ['We can’t open this window.', 'No podemos abrir esta ventana.']],
      error: ['I don’t can come.', 'I can’t come.'],
      guiada: { es: 'Marta no puede trabajar hoy.', q: 'Marta ___ work today.', frase: 'Marta can’t work today.', ok: 'can’t', ops: { 'doesn’t can': 'Con <b>can</b> no va <b>doesn’t</b>: la negación es <b>can’t</b>.', 'can’t': '<b>Can’t</b> es igual para todas las personas.', 'no can': 'La negación se pega atrás: <b>can’t</b>.' } },
    },
    {
      punto: 'pregunta', titulo: 'Preguntar', resumen: 'Can you drive?',
      texto: ['<b>Can</b> pasa adelante: you can drive, <b>can you</b> drive? No hacen falta <b>do</b> ni <b>does</b>.', 'Si preguntás un dato, esa palabra va primera: <b>When can</b> you come? <b>What can</b> you cook?'],
      frases: [['Can you drive?', '¿Sabés manejar?'], ['Can Sofía play the guitar?', '¿Sofía sabe tocar la guitarra?'], ['When can we start?', '¿Cuándo podemos empezar?']],
      error: ['Do you can drive?', 'Can you drive?'],
      guiada: { es: '¿Tu hermana sabe nadar?', q: '___ swim?', frase: 'Can your sister swim?', ok: 'Can your sister', ops: { 'Does your sister can': 'Con <b>can</b> no va <b>does</b>: pasa adelante <b>can</b>.', 'Can your sister': '<b>Can</b> pasa adelante y listo.', 'Your sister can': 'Así afirma. Para preguntar, <b>can</b> va primero.' } },
    },
    {
      punto: 'respuesta', titulo: 'Contestar corto', resumen: 'Yes, I can. No, I can’t.',
      texto: ['Se repite <b>can</b>, no el verbo: Can you swim? <b>Yes, I can.</b> O bien: <b>No, I can’t.</b>', 'Fijate quién contesta. Si preguntás <b>Can I…?</b>, la otra persona te dice <b>Yes, you can</b>.'],
      frases: [['Can you cook? Yes, I can.', '¿Sabés cocinar? Sí.'], ['Can Leo drive? No, he can’t.', '¿Leo sabe manejar? No.'], ['Can I sit here? Yes, you can.', '¿Me puedo sentar acá? Sí.']],
      error: ['Can you swim? Yes, I do.', 'Can you swim? Yes, I can.'],
      guiada: { es: '—¿Ana sabe manejar? —Sí.', q: 'Can Ana drive? Yes, ___.', frase: 'Can Ana drive? Yes, she can.', ok: 'she can', ops: { 'she does': 'La pregunta es con <b>can</b>: se contesta con <b>can</b>.', 'she can': 'Se repite <b>can</b>.', 'she cans': '<b>Can</b> no lleva -s nunca.' } },
    },
    {
      punto: 'permiso', titulo: 'Pedir permiso', resumen: 'Can I sit here?',
      texto: ['«¿Puedo…?» es <b>Can I…?</b> y «¿podemos…?», <b>Can we…?</b> Sumá <b>please</b> al final para que suene amable.', 'También sirve para pedir algo en un bar o un negocio: <b>Can I have</b> a coffee, please? Es lo que decimos como «¿me das un café?».'],
      frases: [['Can I use your phone?', '¿Puedo usar tu teléfono?'], ['Can we pay by card?', '¿Podemos pagar con tarjeta?'], ['Can I have a tea, please?', '¿Me das un té, por favor?']],
      error: ['I can sit here?', 'Can I sit here?'],
      guiada: { es: '¿Puedo abrir la ventana?', q: '___ open the window?', frase: 'Can I open the window?', ok: 'Can I', ops: { 'Can you': 'Eso es «¿podés abrirla <b>vos</b>?». Para vos mismo va <b>can I</b>.', 'I can': 'Así afirma: «puedo abrirla». Para preguntar, <b>can</b> va primero.', 'Can I': '«¿Puedo…?» es <b>can I</b>.' } },
    },
    {
      punto: 'favor', titulo: 'Pedir un favor', resumen: 'Can you help me?',
      texto: ['Si lo tiene que hacer la otra persona, va <b>Can you…?</b> Fijate en la diferencia: <b>Can I</b> open it? lo hago yo. <b>Can you</b> open it? lo hacés vos.', '«Me» va después del verbo: Can you help <b>me</b>? Can you call <b>me</b>?'],
      frases: [['Can you help me, please?', '¿Me ayudás, por favor?'], ['Can you repeat the question?', '¿Podés repetir la pregunta?'], ['Can you call me tomorrow?', '¿Me podés llamar mañana?']],
      error: ['Can you me help?', 'Can you help me?'],
      guiada: { es: '¿Podés cerrar la ventana?', q: '___ close the window?', frase: 'Can you close the window?', ok: 'Can you', ops: { 'Can I': 'Eso es «¿puedo cerrarla <b>yo</b>?». El favor lo hace el otro: <b>can you</b>.', 'Can you': 'Lo hace la otra persona: <b>can you</b>.', 'Do you': 'Eso es «¿cerrás la ventana?», como costumbre. Para pedirlo va <b>can you</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'En la recepción', texto: 'Laura llega a un hotel y la atiende Martín.',
    lineas: [
      ['Laura', 'Hello. Can you speak Spanish?', 'Hola. ¿Sabés hablar español?', 'pregunta'],
      ['Martín', 'Yes. I can speak Spanish and English.', 'Sí. Sé hablar español e inglés.', 'si'],
      ['Laura', 'Great! Can I pay by card?', '¡Buenísimo! ¿Puedo pagar con tarjeta?', 'permiso'],
      ['Martín', 'Yes, you can.', 'Sí.', 'respuesta'],
      ['Laura', 'Can you help me with this bag?', '¿Me ayudás con este bolso?', 'favor'],
      ['Martín', 'Sorry, I can’t leave the desk.', 'Perdón, no puedo dejar el escritorio.', 'no'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase)
  ejercicios: [
    { id: 's1', punto: 'si', tipo: 'elegir', es: 'Sé nadar.', q: 'I ___.', ops: ['can swim', 'can to swim', 'know swim'], ok: ['can swim'], frase: 'I can swim.', porque: 'Saber hacer algo es <b>can</b>, y después el verbo solo.' },
    { id: 's2', punto: 'si', tipo: 'escribir', es: 'Ella sabe manejar.', q: 'She ___ drive.', ok: ['can'], errs: { cans: '<b>Can</b> no lleva -s nunca.', knows: 'Saber hacer algo no va con «saber»: es <b>can</b>.', know: 'Saber hacer algo no va con «saber»: es <b>can</b>.', 'can to': 'Después de <b>can</b> no va <b>to</b>.' }, frase: 'She can drive.', porque: '<b>Can</b> es igual para todas las personas.' },
    { id: 's3', punto: 'si', tipo: 'elegir', es: 'Mi hermano sabe cocinar.', q: 'My brother can ___.', ops: ['cook', 'cooks', 'to cook'], ok: ['cook'], frase: 'My brother can cook.', porque: 'Después de <b>can</b>, el verbo va sin -s y sin <b>to</b>.' },
    { id: 's4', punto: 'si', tipo: 'ordenar', es: 'Podemos empezar mañana.', ok: ['We can start tomorrow.', 'Tomorrow we can start.'], frase: 'We can start tomorrow.', porque: 'La persona, <b>can</b> y después el verbo.' },
    { id: 's5', punto: 'si', tipo: 'escribir', pide: 'Usá «speak»', es: 'Él sabe hablar español.', q: 'He can ___ Spanish.', ok: ['speak'], errs: { speaks: 'Después de <b>can</b>, el verbo va sin <b>-s</b>.', 'to speak': 'Después de <b>can</b> no va <b>to</b>.' }, frase: 'He can speak Spanish.', porque: 'Después de <b>can</b>, el verbo no cambia.' },
    { id: 's6', punto: 'si', tipo: 'elegir', es: 'Puedo trabajar los sábados.', q: 'I ___ on Saturdays.', ops: ['can work', 'can works', 'work can'], ok: ['can work'], frase: 'I can work on Saturdays.', porque: '<b>Can</b> va antes y el verbo, sin cambios.' },

    { id: 'n1', punto: 'no', tipo: 'elegir', es: 'No sé nadar.', q: 'I ___ swim.', ops: ['can’t', 'don’t can', 'no can'], ok: ['can’t'], frase: 'I can’t swim.', porque: 'La negación ya está adentro de <b>can’t</b>.' },
    { id: 'n2', punto: 'no', tipo: 'escribir', es: 'Ana no puede venir hoy.', q: 'Ana ___ come today.', ok: ['can’t', 'cannot', 'can not'], errs: { 'doesn’t can': 'Con <b>can</b> no va <b>doesn’t</b>: es <b>can’t</b>.', 'don’t can': 'Con <b>can</b> no va <b>don’t</b>: es <b>can’t</b>.', 'doesn’t': 'Eso es «no viene». «No puede» es <b>can’t</b>.', 'no can': 'La negación se pega atrás: <b>can’t</b>.', can: 'Falta la negación: <b>can’t</b>.' }, frase: 'Ana can’t come today.', porque: '«No puede» es <b>can’t</b>, igual para todos.' },
    { id: 'n3', punto: 'no', tipo: 'elegir', es: 'No puedo abrir la ventana.', q: 'I can’t ___ the window.', ops: ['open', 'to open', 'opens'], ok: ['open'], frase: 'I can’t open the window.', porque: 'Después de <b>can’t</b>, el verbo va solo.' },
    { id: 'n4', punto: 'no', tipo: 'ordenar', es: 'Mis padres no saben hablar inglés.', ok: ['My parents can’t speak English.'], frase: 'My parents can’t speak English.', porque: '<b>Can’t</b> va antes del verbo.' },
    { id: 'n5', punto: 'no', tipo: 'escribir', pide: 'Pasala a negativo', es: 'Ella no sabe jugar al tenis.', q: 'She can play tennis. → ___', ok: ['She can’t play tennis.', 'She cannot play tennis.', 'She can not play tennis.'], errs: { 'She doesn’t can play tennis.': 'Con <b>can</b> no va <b>doesn’t</b>: es <b>can’t</b>.', 'She can’t plays tennis.': 'Después de <b>can’t</b>, el verbo va sin <b>-s</b>.', 'She no can play tennis.': 'La negación se pega atrás: <b>can’t</b>.', 'She doesn’t play tennis.': 'Eso es «no juega». «No sabe jugar» es <b>can’t play</b>.' }, frase: 'She can’t play tennis.', porque: '<b>Can</b> pasa a <b>can’t</b> y lo demás queda igual.' },
    { id: 'n6', punto: 'no', tipo: 'elegir', es: 'Mi papá sabe cocinar, pero no sabe bailar.', q: 'My dad can cook, but he ___.', ops: ['can’t dance', 'can dance', 'can’t dances'], ok: ['can’t dance'], frase: 'My dad can cook, but he can’t dance.', porque: '<b>Can’t</b> y el verbo sin -s.' },

    { id: 'p1', punto: 'pregunta', tipo: 'elegir', es: '¿Sabés bailar?', q: '___ dance?', ops: ['Can you', 'Do you can', 'You can'], ok: ['Can you'], frase: 'Can you dance?', porque: '<b>Can</b> pasa adelante, sin <b>do</b>.' },
    { id: 'p2', punto: 'pregunta', tipo: 'escribir', es: '¿Ella sabe manejar?', q: '___ she drive?', ok: ['Can'], errs: { does: 'Eso es «¿ella maneja?». Para «¿sabe?» va <b>can</b>.', do: 'Para «¿sabe?» va <b>can</b>, sin <b>do</b>.', is: '<b>Is</b> es «es» o «está». Para «¿sabe?» va <b>can</b>.', cans: '<b>Can</b> no lleva -s nunca.' }, frase: 'Can she drive?', porque: '«¿Sabe?» es <b>can</b>, adelante de todo.' },
    { id: 'p3', punto: 'pregunta', tipo: 'elegir', es: '¿Ellos pueden empezar hoy?', q: 'Can they ___ today?', ops: ['start', 'to start', 'starts'], ok: ['start'], frase: 'Can they start today?', porque: 'También en la pregunta, el verbo va solo.' },
    { id: 'p4', punto: 'pregunta', tipo: 'ordenar', es: '¿Tu hijo sabe leer?', ok: ['Can your son read?'], frase: 'Can your son read?', porque: '<b>Can</b>, la persona y el verbo.' },
    { id: 'p5', punto: 'pregunta', tipo: 'escribir', es: '¿Qué sabés cocinar?', q: 'What ___ you cook?', ok: ['can'], errs: { do: 'Eso es «¿qué cocinás?». Para «¿qué sabés cocinar?» va <b>can</b>.', 'do can': 'Con <b>can</b> no va <b>do</b>.', are: '<b>Are</b> es de to be. Para «sabés» va <b>can</b>.' }, frase: 'What can you cook?', porque: 'Primero <b>what</b> y después <b>can you</b>.' },
    { id: 'p6', punto: 'pregunta', tipo: 'elegir', es: '¿Cuándo podés venir?', q: 'When ___?', ops: ['can you come', 'you can come', 'do you can come'], ok: ['can you come'], frase: 'When can you come?', porque: 'Después de <b>when</b> va <b>can</b> y luego la persona.' },

    { id: 'r1', punto: 'respuesta', tipo: 'elegir', es: '—¿Sabés nadar? —Sí.', q: 'Can you swim? Yes, I ___.', ops: ['can', 'do', 'swim'], ok: ['can'], frase: 'Can you swim? Yes, I can.', porque: 'Se contesta con <b>can</b>, no con <b>do</b> ni con el verbo.' },
    { id: 'r2', punto: 'respuesta', tipo: 'escribir', es: '—¿Marta sabe manejar? —No.', q: 'Can Marta drive? No, she ___.', ok: ['can’t', 'cannot', 'can not'], errs: { 'doesn’t': 'La pregunta es con <b>can</b>: se contesta <b>can’t</b>.', 'don’t': 'La pregunta es con <b>can</b>: se contesta <b>can’t</b>.', 'isn’t': 'La pregunta es con <b>can</b>: se contesta <b>can’t</b>.', can: 'Falta la negación: <b>can’t</b>.' }, frase: 'Can Marta drive? No, she can’t.', porque: 'Se repite <b>can</b>, en negativo.' },
    { id: 'r3', punto: 'respuesta', tipo: 'elegir', es: '—¿Tus hijos saben leer? —Sí.', q: 'Can your children read? Yes, ___.', ops: ['they can', 'they do', 'can they'], ok: ['they can'], frase: 'Can your children read? Yes, they can.', porque: 'Primero la persona y después <b>can</b>.' },
    { id: 'r4', punto: 'respuesta', tipo: 'ordenar', es: 'Te preguntan si sabés cocinar: «Sí, pero no muy bien».', ok: ['Yes I can but not very well.'], frase: 'Yes, I can, but not very well.', porque: 'La respuesta corta es <b>yes, I can</b>, y después agregás el resto.' },
    { id: 'r5', punto: 'respuesta', tipo: 'escribir', es: 'En un negocio: —¿Podemos pagar con tarjeta? —Sí.', q: 'Can we pay by card? Yes, ___ can.', ok: ['you'], errs: { we: 'Contesta la persona del negocio y habla de <b>ustedes</b>: <b>you</b>.', I: 'Contesta la persona del negocio y habla de <b>ustedes</b>: <b>you</b>.', they: 'Les habla a ustedes: <b>you</b>, no <b>they</b>.' }, frase: 'Can we pay by card? Yes, you can.', porque: 'Preguntás <b>can we</b> y te contestan <b>you can</b>.' },
    { id: 'r6', punto: 'respuesta', tipo: 'elegir', es: '—¿Él sabe cocinar? —No.', q: 'Can he cook? No, ___.', ops: ['he can’t', 'he doesn’t', 'he isn’t'], ok: ['he can’t'], frase: 'Can he cook? No, he can’t.', porque: 'Se contesta con lo mismo de la pregunta: <b>can</b>.' },

    { id: 'm1', punto: 'permiso', tipo: 'elegir', es: '¿Puedo pasar?', q: '___ come in?', ops: ['Can I', 'Do I', 'I can'], ok: ['Can I'], frase: 'Can I come in?', porque: '«¿Puedo…?» es <b>can I</b>.' },
    { id: 'm2', punto: 'permiso', tipo: 'escribir', es: '¿Puedo usar tu computadora?', q: '___ use your computer?', ok: ['Can I'], casi: { 'could I': '<b>Could I</b> está bien y es más formal. ¿Cómo queda con <b>can</b>?', 'may I': '<b>May I</b> está bien y es más formal. ¿Cómo queda con <b>can</b>?' }, errs: { can: 'Falta decir quién: <b>can I</b>.', 'I can': 'Así afirma. Para preguntar, <b>can</b> va primero.', 'can you': 'Eso es «¿podés <b>vos</b>?». Pedís permiso para vos: <b>can I</b>.', 'do I': 'Con «¿puedo?» va <b>can I</b>.' }, frase: 'Can I use your computer?', porque: '«¿Puedo…?» es <b>can I</b>.' },
    { id: 'm3', punto: 'permiso', tipo: 'elegir', es: '¿Puedo pagar con tarjeta?', q: 'Can I ___ by card?', ops: ['pay', 'to pay', 'pays'], ok: ['pay'], frase: 'Can I pay by card?', porque: 'Después de <b>can I</b>, el verbo va solo.' },
    { id: 'm4', punto: 'permiso', tipo: 'ordenar', es: '¿Puedo abrir esta caja?', ok: ['Can I open this box?'], frase: 'Can I open this box?', porque: '<b>Can I</b>, el verbo y después la cosa.' },
    { id: 'm5', punto: 'permiso', tipo: 'escribir', es: '¿Nos podemos sentar acá?', q: '___ sit here?', ok: ['Can we'], casi: { 'could we': '<b>Could we</b> está bien y es más formal. ¿Cómo queda con <b>can</b>?' }, errs: { 'can I': 'Son varios: «¿podemos?» es <b>can we</b>.', 'we can': 'Así afirma. Para preguntar, <b>can</b> va primero.', 'can us': '<b>Us</b> es «nos», pero acá va quién se sienta: <b>we</b>.', 'can you': 'Eso es «¿se pueden sentar <b>ustedes</b>?». «Podemos» es <b>can we</b>.' }, frase: 'Can we sit here?', porque: '«¿Podemos…?» es <b>can we</b>.' },
    { id: 'm6', punto: 'permiso', tipo: 'elegir', es: 'En un bar: «¿Me das un café, por favor?».', q: 'Can I ___ a coffee, please?', ops: ['have', 'to have', 'has'], ok: ['have'], frase: 'Can I have a coffee, please?', porque: 'Para pedir algo se dice <b>can I have</b>.' },

    { id: 'f1', punto: 'favor', tipo: 'elegir', es: '¿Me ayudás?', q: '___ help me?', ops: ['Can you', 'Can I', 'You can'], ok: ['Can you'], frase: 'Can you help me?', porque: 'El favor lo hace la otra persona: <b>can you</b>.' },
    { id: 'f2', punto: 'favor', tipo: 'escribir', es: '¿Podés abrir la ventana, por favor?', q: '___ open the window, please?', ok: ['Can you'], casi: { 'could you': '<b>Could you</b> está bien y es más formal. ¿Cómo queda con <b>can</b>?' }, errs: { 'can I': 'Eso es «¿puedo abrirla <b>yo</b>?». Le pedís al otro: <b>can you</b>.', 'you can': 'Así afirma. Para pedirlo, <b>can</b> va primero.', can: 'Falta decir quién: <b>can you</b>.', 'do you': 'Para pedir un favor va <b>can you</b>.' }, frase: 'Can you open the window, please?', porque: 'Le pedís algo a otra persona: <b>can you</b>.' },
    { id: 'f3', punto: 'favor', tipo: 'elegir', es: '¿Me podés llamar mañana?', q: 'Can you ___ tomorrow?', ops: ['call me', 'me call', 'call I'], ok: ['call me'], frase: 'Can you call me tomorrow?', porque: '<b>Me</b> va después del verbo.' },
    { id: 'f4', punto: 'favor', tipo: 'ordenar', es: '¿Podés repetir la pregunta?', ok: ['Can you repeat the question?'], frase: 'Can you repeat the question?', porque: '<b>Can you</b>, el verbo y después la cosa.' },
    { id: 'f5', punto: 'favor', tipo: 'escribir', pide: 'Usá «speak»', es: '¿Podés hablar en español, por favor?', q: 'Can you ___ Spanish, please?', ok: ['speak'], errs: { 'to speak': 'Después de <b>can you</b> no va <b>to</b>.', speaks: 'El verbo va sin <b>-s</b>.', 'speak in': '<b>Speak Spanish</b> va sin nada en el medio.' }, frase: 'Can you speak Spanish, please?', porque: 'Después de <b>can you</b>, el verbo va solo.' },
    { id: 'f6', punto: 'favor', tipo: 'elegir', es: '¿Cuál le pide a otra persona que lo haga?', q: '', ops: ['Can you close the window?', 'Can I close the window?', 'I can close the window.'], ok: ['Can you close the window?'], frase: 'Can you close the window?', porque: 'Con <b>can you</b> lo hace el otro. Con <b>can I</b> lo hacés vos.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá dos cosas que sabés hacer y una que no.', modelo: 'I can cook and I can drive, but I can’t swim.', trad: 'Sé cocinar y sé manejar, pero no sé nadar.', mirar: ['Después de can, el verbo va solo.', 'Para decir que no va can’t, sin don’t.'] },
    { id: 'w2', es: 'Estás en un hotel. Pedí permiso para algo y pedí un favor.', modelo: 'Can I use the computer? Can you help me with my bags, please?', trad: '¿Puedo usar la computadora? ¿Me ayudás con mis bolsos, por favor?', mirar: ['Can I: lo hacés vos.', 'Can you: lo hace la otra persona.', 'Please va al final.'] },
    { id: 'w3', es: 'Hablá de alguien de tu familia: qué sabe hacer y qué no.', modelo: 'My sister can speak English very well. She can’t play the guitar.', trad: 'Mi hermana sabe hablar inglés muy bien. No sabe tocar la guitarra.', mirar: ['Can no lleva -s con he o she.', 'El verbo que sigue tampoco.'] },
  ],
  // Pronunciación escrita, con la misma notación que Technical English: la tilde marca la sílaba fuerte.
  pron: `a:a ana:ána and:and bag:bag bags:bags box:boks brother:bráder but:bat by:bái call:col can:can can't:cant card:card carlos:cárlos children:chíldren close:klóus coffee:cófi come:cam computer:kompiúter cook:cuk dad:dad dance:dans desk:desk
drive:dráiv english:ínglish great:gréit guitar:guitár have:jav he:ji hello:jelóu help:jelp here:jíer i:ái in:in leave:líiv leo:líou marta:márta me:mi my:mái no:nóu not:not on:on open:óupen parents:pérents pay:péi phone:fóun play:pléi
please:plíis question:kuéschon read:ríid repeat:ripíit saturdays:sáterdeis she:shi sister:síster sit:sit sofía:sofía son:san sorry:sóri spanish:spánish speak:spíik start:start swim:suím tea:tíi tennis:ténis the:de they:déi this:dis
today:tudéi tomorrow:tumórou use:iús very:véri we:ui well:uél what:uát when:uén window:uíndou with:uid work:uérk yes:ies you:iu your:ior`,
};
