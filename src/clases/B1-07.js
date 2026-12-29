// Clase «primer condicional». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B1-07 (oskarko, CC BY 4.0).
export default {
  id: 'B1-07',
  titulo: 'Primer condicional: si pasa…', corto: 'if + presente, will',
  bajada: 'Vas a poder decir qué va a pasar si se cumple algo posible.',
  centro: { en: 'If it rains, we’ll stay at home.', es: 'Si llueve, nos quedamos en casa.', texto: 'El <b>primer condicional</b> une una condición <b>posible</b> en el futuro con su resultado: <b>If</b> y el presente, después <b>will</b> y el verbo.' },
  ramas: [
    {
      punto: 'que', titulo: '¿Qué es?', resumen: 'Si llueve, nos quedamos',
      texto: ['Sirve para algo que <b>puede pasar de verdad</b> en el futuro y lo que pasaría después: <b>If it rains, we’ll stay at home.</b>', 'Es como nuestro «si llueve, nos quedamos» o «si llueve, nos vamos a quedar».'],
      frases: [['If it rains, we’ll stay at home.', 'Si llueve, nos quedamos en casa.'], ['If you study, you’ll pass.', 'Si estudiás, vas a aprobar.'], ['If I see Ana, I’ll say hi.', 'Si veo a Ana, la saludo.']],
      error: ['If I see Ana, I said hi.', 'If I see Ana, I’ll say hi.'],
      guiada: { es: 'Si llueve, nos quedamos en casa.', q: 'If it rains, ___ at home.', frase: 'If it rains, we’ll stay at home.', ok: 'we’ll stay', ops: { 'we’ll stay': 'El resultado va con <b>will</b>.', 'we stayed': 'Es futuro: <b>we’ll stay</b>.', 'we staying': 'Va <b>will</b> y la forma base.' } },
    },
    {
      punto: 'estructura', titulo: 'If y presente, will', resumen: 'If it rains, nunca if it will',
      texto: ['Después de <b>if</b> va el <b>presente</b>, aunque se hable del futuro: <b>If it rains…</b> Nunca <b>If it will rain</b>.', 'En el resultado va <b>will</b> y el verbo en forma base. Igual que en español: «si llueve», no «si lloverá».'],
      frases: [['If she calls, I’ll tell you.', 'Si llama, te aviso.'], ['If they win, they’ll celebrate.', 'Si ganan, van a festejar.'], ['If you need help, I’ll be here.', 'Si necesitás ayuda, voy a estar acá.']],
      error: ['If it will rain, we’ll stay in.', 'If it rains, we’ll stay in.'],
      guiada: { es: 'Si ella llama, te aviso.', q: 'If she ___, I’ll tell you.', frase: 'If she calls, I’ll tell you.', ok: 'calls', ops: { 'will call': 'Después de <b>if</b>, presente: <b>calls</b>.', calls: '<b>If</b> y el presente, con -s por <b>she</b>.', call: 'Con <b>she</b> lleva -s: <b>calls</b>.' } },
    },
    {
      punto: 'orden', titulo: 'Orden y coma', resumen: 'If…, … / … if …',
      texto: ['Las dos partes se pueden dar vuelta. Si <b>if</b> va adelante, se pone una <b>coma</b>: <b>If you study, you’ll pass.</b>', 'Si <b>if</b> va en el medio, sin coma: <b>You’ll pass if you study.</b> El significado es el mismo.'],
      frases: [['If you study, you’ll pass.', 'Si estudiás, vas a aprobar.'], ['You’ll pass if you study.', 'Vas a aprobar si estudiás.'], ['I’ll lend you my car if you need it.', 'Te presto el auto si lo necesitás.']],
      error: ['You’ll pass, if you study.', 'You’ll pass if you study.'],
      guiada: { es: 'Te presto el auto si lo necesitás.', q: '', frase: 'I’ll lend you my car if you need it.', ok: 'I’ll lend you my car if you need it.', ops: { 'I’ll lend you my car if you need it.': '<b>If</b> en el medio, sin coma.', 'I’ll lend you my car, if you will need it.': 'Después de <b>if</b> no va <b>will</b>, y en el medio no lleva coma.', 'If you need it I lend you my car.': 'Con <b>if</b> adelante va coma, y el resultado lleva <b>will</b>.' } },
    },
    {
      punto: 'negpreg', titulo: 'Negar y preguntar', resumen: 'If I don’t…, I won’t…',
      texto: ['Cualquiera de las dos partes puede ser negativa: <b>If I don’t hurry, I’ll be late.</b> <b>If you’re late, I won’t wait.</b>', 'Para preguntar por el resultado: <b>What will you do if he says no?</b>'],
      frases: [['If I don’t hurry, I’ll be late.', 'Si no me apuro, voy a llegar tarde.'], ['If you’re late, I won’t wait.', 'Si llegás tarde, no te espero.'], ['What will you do if he says no?', '¿Qué vas a hacer si dice que no?']],
      error: ['If you won’t hurry, you’ll be late.', 'If you don’t hurry, you’ll be late.'],
      guiada: { es: 'Si no te apurás, vas a perder el tren.', q: 'If you ___ hurry, you’ll miss the train.', frase: 'If you don’t hurry, you’ll miss the train.', ok: 'don’t', ops: { 'won’t': 'Después de <b>if</b>, presente: <b>don’t</b>.', 'don’t': 'Negativa en presente: <b>don’t</b>.', 'doesn’t': 'Con <b>you</b> va <b>don’t</b>.' } },
    },
    {
      punto: 'unless', titulo: 'Unless: a menos que', resumen: 'unless = if… not',
      texto: ['<b>Unless</b> quiere decir «a menos que», o sea, <b>if… not</b>: <b>I’ll go unless it rains</b> es lo mismo que <b>I’ll go if it doesn’t rain</b>.', 'Después de <b>unless</b> el verbo va en afirmativa: <b>unless it rains</b>, no <b>unless it doesn’t rain</b>.'],
      frases: [['I’ll go unless it rains.', 'Voy, a menos que llueva.'], ['You won’t pass unless you study.', 'No vas a aprobar a menos que estudies.'], ['Unless you hurry, we’ll miss the bus.', 'Si no te apurás, perdemos el colectivo.']],
      error: ['I’ll go unless it doesn’t rain.', 'I’ll go unless it rains.'],
      guiada: { es: 'No te llamo, a menos que haya un problema.', q: 'I won’t call you ___ there’s a problem.', frase: 'I won’t call you unless there’s a problem.', ok: 'unless', ops: { if: '«A menos que» es <b>unless</b>.', unless: '<b>Unless</b>: a menos que.', when: '<b>When</b> es «cuando».' } },
    },
    {
      punto: 'ifwhen', titulo: '¿If o when?', resumen: 'if = quizás, when = seguro',
      texto: ['<b>If</b> es para algo que <b>quizás</b> pase: <b>If I see her, I’ll tell her.</b>', '<b>When</b> es para algo que <b>va a pasar seguro</b>: <b>When I get home, I’ll call you.</b> Después de <b>when</b> también va el presente.'],
      frases: [['When I get home, I’ll call you.', 'Cuando llegue a casa, te llamo.'], ['If I get the job, I’ll buy a car.', 'Si consigo el trabajo, me compro un auto.'], ['I’ll text you when the film finishes.', 'Te escribo cuando termine la película.']],
      error: ['When I will get home, I’ll call you.', 'When I get home, I’ll call you.'],
      guiada: { es: 'Cuando termine la reunión (va a terminar), te escribo.', q: '___ the meeting finishes, I’ll text you.', frase: 'When the meeting finishes, I’ll text you.', ok: 'When', ops: { If: 'Va a terminar seguro: <b>When</b>.', When: 'Algo seguro: <b>When</b>.', Unless: '<b>Unless</b> es «a menos que».' } },
    },
  ],
  dialogo: {
    titulo: 'El picnic del domingo', texto: 'Lara y Tomás organizan una salida con amigos.',
    lineas: [
      ['Lara', 'If it’s sunny on Sunday, we’ll have a picnic.', 'Si el domingo hay sol, hacemos un picnic.', 'que'],
      ['Tomás', 'And what will we do if it rains?', '¿Y qué hacemos si llueve?', 'negpreg'],
      ['Lara', 'If it rains, we’ll watch a film at my place.', 'Si llueve, miramos una película en casa.', 'estructura'],
      ['Tomás', 'OK. I’ll bring the food unless I have to work.', 'Bueno. Llevo la comida, a menos que tenga que trabajar.', 'unless'],
      ['Lara', 'Great. I’ll call the others when I get home.', 'Genial. Llamo a los demás cuando llegue a casa.', 'ifwhen'],
      ['Tomás', 'They’ll come if you ask them.', 'Van a venir si los invitás vos.', 'orden'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'q1', punto: 'que', tipo: 'elegir', es: 'Si estudiás, vas a aprobar.', q: '', ops: ['If you study, you’ll pass.', 'If you study, you passed.', 'If you’ll study, you pass.'], ok: ['If you study, you’ll pass.'], frase: 'If you study, you’ll pass.', porque: '<b>If</b> y presente, <b>will</b> en el resultado.' },
    { id: 'q2', punto: 'que', tipo: 'escribir', es: 'Si veo a Ana, la saludo.', q: 'If I see Ana, I’ll ___ hi.', ok: ['say'], errs: { says: 'Después de <b>will</b>, la forma base.', said: 'Después de <b>will</b>, la forma base.', tell: 'Se dice <b>say hi</b>.' }, frase: 'If I see Ana, I’ll say hi.', porque: '<b>I’ll say</b>.' },
    { id: 'q3', punto: 'que', tipo: 'ordenar', es: 'Si llueve, nos quedamos en casa.', ok: ['If it rains, we’ll stay at home.'], frase: 'If it rains, we’ll stay at home.', porque: 'Condición y resultado.' },
    { id: 'q4', punto: 'que', tipo: 'elegir', es: '¿Para qué sirve el primer condicional?', q: '', ops: ['Para algo posible en el futuro y su resultado.', 'Para algo imposible.', 'Para algo que ya pasó.'], ok: ['Para algo posible en el futuro y su resultado.'], frase: 'If it rains, we’ll stay at home.', porque: 'Situaciones reales y posibles.' },
    { id: 'q5', punto: 'que', tipo: 'escribir', es: 'Si tenés hambre, te hago un sándwich.', q: 'If you’re hungry, I’ll ___ you a sandwich.', ok: ['make'], errs: { do: 'Un sándwich se «hace» con <b>make</b>.', making: 'Después de <b>will</b>, la forma base.' }, frase: 'If you’re hungry, I’ll make you a sandwich.', porque: '<b>Make</b> un sándwich.' },
    { id: 'q6', punto: 'que', tipo: 'elegir', es: 'Si ganan, van a festejar.', q: 'If they win, ___.', ops: ['they’ll celebrate', 'they celebrated', 'they celebrating'], ok: ['they’ll celebrate'], frase: 'If they win, they’ll celebrate.', porque: 'Resultado: <b>will</b>.' },

    { id: 'e1', punto: 'estructura', tipo: 'elegir', es: 'Si llueve, nos quedamos adentro.', q: '', ops: ['If it rains, we’ll stay in.', 'If it will rain, we’ll stay in.', 'If it rained, we’ll stay in.'], ok: ['If it rains, we’ll stay in.'], frase: 'If it rains, we’ll stay in.', porque: 'Después de <b>if</b>, nunca <b>will</b>.' },
    { id: 'e2', punto: 'estructura', tipo: 'escribir', es: 'Si ella llama, te aviso.', q: 'If she ___, I’ll tell you.', ok: ['calls', 'phones', 'rings'], errs: { 'will call': 'Después de <b>if</b>, presente.', call: 'Con <b>she</b> lleva -s.' }, frase: 'If she calls, I’ll tell you.', porque: '<b>If she calls</b>.' },
    { id: 'e3', punto: 'estructura', tipo: 'ordenar', es: 'Si necesitás ayuda, voy a estar acá.', ok: ['If you need help, I’ll be here.'], frase: 'If you need help, I’ll be here.', porque: '<b>If</b> y presente.' },
    { id: 'e4', punto: 'estructura', tipo: 'escribir', es: 'Si el colectivo llega tarde, voy a perder la clase.', q: 'If the bus ___ late, I’ll miss the class.', ok: ['is'], errs: { 'will be': 'Después de <b>if</b>, presente: <b>is</b>.', are: 'Con <b>the bus</b> va <b>is</b>.' }, frase: 'If the bus is late, I’ll miss the class.', porque: '<b>If the bus is</b>.' },
    { id: 'e5', punto: 'estructura', tipo: 'escribir', es: 'Si me ayudás, terminamos rápido.', q: 'If you help me, we ___ finish quickly.', ok: ['will'], errs: { would: '<b>Would</b> es para otro condicional. Acá, <b>will</b>.' }, frase: 'If you help me, we will finish quickly.', porque: 'Resultado: <b>will</b>.' },
    { id: 'e6', punto: 'estructura', tipo: 'elegir', es: '¿Qué tiempo va después de «if» en el primer condicional?', q: '', ops: ['presente', 'will', 'pasado'], ok: ['presente'], frase: 'If it rains', porque: 'Como en español: «si llueve».' },

    { id: 'o1', punto: 'orden', tipo: 'elegir', es: 'Vas a aprobar si estudiás.', q: '', ops: ['You’ll pass if you study.', 'You’ll pass, if you study.', 'You pass if you will study.'], ok: ['You’ll pass if you study.'], frase: 'You’ll pass if you study.', porque: '<b>If</b> en el medio: sin coma.' },
    { id: 'o2', punto: 'orden', tipo: 'ordenar', es: 'Te presto el auto si lo necesitás.', ok: ['I’ll lend you my car if you need it.'], frase: 'I’ll lend you my car if you need it.', porque: 'Resultado primero, sin coma.' },
    { id: 'o3', punto: 'orden', tipo: 'elegir', es: 'Si estudiás, vas a aprobar. ¿Dónde va la coma?', q: '', ops: ['If you study, you’ll pass.', 'If, you study you’ll pass.', 'If you study you’ll, pass.'], ok: ['If you study, you’ll pass.'], frase: 'If you study, you’ll pass.', porque: 'Coma al final de la parte con <b>if</b>.' },
    { id: 'o4', punto: 'orden', tipo: 'ordenar', es: 'Si me llamás, voy.', ok: ['If you call me, I’ll come.'], frase: 'If you call me, I’ll come.', porque: '<b>If</b> adelante, con coma.' },
    { id: 'o5', punto: 'orden', tipo: 'elegir', es: '¿Cambia el significado si se dan vuelta las partes?', q: '', ops: ['No, es lo mismo.', 'Sí, cambia.', 'Solo cambia en preguntas.'], ok: ['No, es lo mismo.'], frase: 'You’ll pass if you study.', porque: 'Solo cambia la coma.' },
    { id: 'o6', punto: 'orden', tipo: 'ordenar', es: 'Llegamos a tiempo si salimos ahora.', ok: ['We’ll arrive on time if we leave now.'], frase: 'We’ll arrive on time if we leave now.', porque: '<b>If</b> en el medio, sin coma.' },

    { id: 'n1', punto: 'negpreg', tipo: 'elegir', es: 'Si no me apuro, voy a llegar tarde.', q: 'If I ___ hurry, I’ll be late.', ops: ['don’t', 'won’t', 'doesn’t'], ok: ['don’t'], frase: 'If I don’t hurry, I’ll be late.', porque: 'Después de <b>if</b>: <b>don’t</b>.' },
    { id: 'n2', punto: 'negpreg', tipo: 'escribir', es: 'Si llegás tarde, no te espero.', q: 'If you’re late, I ___ wait.', ok: ['won’t', 'will not'], errs: { 'don’t': 'Es el resultado: <b>won’t</b>.', 'willn’t': 'La contracción es <b>won’t</b>.' }, frase: 'If you’re late, I won’t wait.', porque: 'Resultado negativo: <b>won’t</b>.' },
    { id: 'n3', punto: 'negpreg', tipo: 'ordenar', es: '¿Qué vas a hacer si dice que no?', ok: ['What will you do if he says no?'], frase: 'What will you do if he says no?', porque: '<b>What will you do</b> y la condición.' },
    { id: 'n4', punto: 'negpreg', tipo: 'escribir', es: 'Si no te apurás, vas a perder el tren.', q: 'If you ___ hurry, you’ll miss the train.', ok: ['don’t', 'do not'], errs: { 'won’t': 'Después de <b>if</b>, presente: <b>don’t</b>.', 'doesn’t': 'Con <b>you</b> va <b>don’t</b>.' }, frase: 'If you don’t hurry, you’ll miss the train.', porque: '<b>If you don’t</b>.' },
    { id: 'n5', punto: 'negpreg', tipo: 'elegir', es: '¿Vas a venir si te invito?', q: '', ops: ['Will you come if I invite you?', 'Do you come if I will invite you?', 'Will you come if I will invite you?'], ok: ['Will you come if I invite you?'], frase: 'Will you come if I invite you?', porque: 'Pregunta con <b>will</b>, <b>if</b> con presente.' },
    { id: 'n6', punto: 'negpreg', tipo: 'escribir', es: 'Si ella no viene, no vamos.', q: 'If she ___ come, we won’t go.', ok: ['doesn’t', 'does not'], errs: { 'don’t': 'Con <b>she</b> va <b>doesn’t</b>.', 'won’t': 'Después de <b>if</b>, presente.' }, frase: 'If she doesn’t come, we won’t go.', porque: '<b>If she doesn’t</b>.' },

    { id: 'u1', punto: 'unless', tipo: 'elegir', es: 'Voy, a menos que llueva.', q: 'I’ll go ___ it rains.', ops: ['unless', 'if', 'when'], ok: ['unless'], frase: 'I’ll go unless it rains.', porque: '<b>Unless</b>: a menos que.' },
    { id: 'u2', punto: 'unless', tipo: 'escribir', es: 'No vas a aprobar a menos que estudies.', q: 'You won’t pass ___ you study.', ok: ['unless'], errs: { if: '«A menos que» es <b>unless</b>.' }, casi: { unles: 'Casi: con dos s, <b>unless</b>.' }, frase: 'You won’t pass unless you study.', porque: '<b>Unless</b>.' },
    { id: 'u3', punto: 'unless', tipo: 'ordenar', es: 'No te llamo, a menos que haya un problema.', ok: ['I won’t call you unless there’s a problem.'], frase: 'I won’t call you unless there’s a problem.', porque: '<b>Unless</b> y afirmativa.' },
    { id: 'u4', punto: 'unless', tipo: 'elegir', es: '«I’ll go unless it rains» es lo mismo que…', q: '', ops: ['I’ll go if it doesn’t rain.', 'I’ll go if it rains.', 'I won’t go if it doesn’t rain.'], ok: ['I’ll go if it doesn’t rain.'], frase: 'I’ll go if it doesn’t rain.', porque: '<b>Unless</b> = <b>if… not</b>.' },
    { id: 'u5', punto: 'unless', tipo: 'elegir', es: 'Voy, a menos que llueva. ¿Cuál está bien?', q: '', ops: ['I’ll go unless it rains.', 'I’ll go unless it doesn’t rain.', 'I’ll go unless it will rain.'], ok: ['I’ll go unless it rains.'], frase: 'I’ll go unless it rains.', porque: 'Después de <b>unless</b>, afirmativa y presente.' },
    { id: 'u6', punto: 'unless', tipo: 'escribir', es: 'Si no te apurás, perdemos el colectivo (con unless).', q: '___ you hurry, we’ll miss the bus.', ok: ['Unless'], errs: { If: 'Con <b>if</b> sería <b>If you don’t hurry</b>. Acá va <b>Unless</b>.' }, frase: 'Unless you hurry, we’ll miss the bus.', porque: '<b>Unless</b> = <b>if… not</b>.' },

    { id: 'w4', punto: 'ifwhen', tipo: 'elegir', es: 'Cuando llegue a casa, te llamo (voy a llegar seguro).', q: '___ I get home, I’ll call you.', ops: ['When', 'If', 'Unless'], ok: ['When'], frase: 'When I get home, I’ll call you.', porque: 'Algo seguro: <b>When</b>.' },
    { id: 'w5', punto: 'ifwhen', tipo: 'escribir', es: 'Si consigo el trabajo, me compro un auto (no es seguro).', q: '___ I get the job, I’ll buy a car.', ok: ['If'], errs: { When: 'No es seguro: <b>If</b>.' }, frase: 'If I get the job, I’ll buy a car.', porque: 'Quizás pase: <b>If</b>.' },
    { id: 'w6', punto: 'ifwhen', tipo: 'ordenar', es: 'Te escribo cuando termine la película.', ok: ['I’ll text you when the film finishes.'], frase: 'I’ll text you when the film finishes.', porque: '<b>When</b> y presente.' },
    { id: 'w7', punto: 'ifwhen', tipo: 'elegir', es: 'Cuando llegue a casa, te llamo. ¿Cuál está bien?', q: '', ops: ['When I get home, I’ll call you.', 'When I will get home, I’ll call you.', 'When I got home, I’ll call you.'], ok: ['When I get home, I’ll call you.'], frase: 'When I get home, I’ll call you.', porque: 'Después de <b>when</b>, presente.' },
    { id: 'w8', punto: 'ifwhen', tipo: 'escribir', es: 'Cuando termine la reunión, te escribo.', q: 'When the meeting ___, I’ll text you.', ok: ['finishes', 'ends'], errs: { 'will finish': 'Después de <b>when</b>, presente.', finish: 'Con <b>the meeting</b> lleva -es: <b>finishes</b>.' }, frase: 'When the meeting finishes, I’ll text you.', porque: '<b>When</b> y presente.' },
    { id: 'w9', punto: 'ifwhen', tipo: 'elegir', es: '¿Cuál es la diferencia entre if y when?', q: '', ops: ['If: quizás pase. When: pasa seguro.', 'If: pasado. When: futuro.', 'No hay diferencia.'], ok: ['If: quizás pase. When: pasa seguro.'], frase: 'When I get home', porque: 'Depende de si es seguro.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá qué vas a hacer si mañana hace calor.', modelo: 'If it’s hot tomorrow, I’ll go to the pool.', trad: 'Si mañana hace calor, voy a ir a la pileta.', mirar: ['If y presente.', 'Will en el resultado.'] },
    { id: 'w2', es: 'Escribí una condición con unless.', modelo: 'I’ll finish the report today unless my boss gives me more work.', trad: 'Hoy termino el informe, a menos que mi jefe me dé más trabajo.', mirar: ['Unless con afirmativa.'] },
    { id: 'w3', es: 'Contá qué vas a hacer cuando llegues a casa.', modelo: 'When I get home, I’ll have a shower.', trad: 'Cuando llegue a casa, me voy a bañar.', mirar: ['When y presente.'] },
  ],
  pron: `a:a ana:ána and:and arrive:aráiv ask:ask at:at be:bi boss:bos bring:bring bus:bas buy:bái call:col calls:kols car:car celebrate:sélebreit class:clas come:cam do:du doesn't:dásnt don't:dóunt film:film finish:fínish finishes:fínishes
food:fud get:guet gives:guivs go:góu great:gréit have:jav he:ji help:jelp here:jíer hi:jái home:jóum hot:jot hungry:jángri hurry:jári i:ái i'll:áil if:if in:in invite:inváit is:is it:it it's:its job:dyab late:léit leave:líiv lend:lend
make:méik me:mi meeting:míiting miss:mis more:mor my:mái need:níid no:nóu now:náu ok:oukéi on:on others:áders pass:pas picnic:píknik place:pléis pool:pul problem:práblem quickly:kuíkli rain:réin rains:réins report:ripórt sandwich:sánuich
say:séi says:ses see:síi she:shi shower:sháuer stay:stéi study:stádi sunday:sándei sunny:sáni tell:tel text:tekst the:de them:dem there's:ders they:déi they'll:déil time:táim to:tu today:tudéi tomorrow:tumórou train:tréin unless:anlés
wait:uéit watch:uóch we:ui we'll:uil what:uát when:uén will:uíl win:uín won't:uóunt work:uérk you:iu you'll:iul you're:iór`,
};
