// Clase «preguntas, órdenes y pedidos en estilo indirecto». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B2-03 (oskarko, CC BY 4.0).
export default {
  id: 'B2-03',
  titulo: 'Preguntó si…, me pidió que…', corto: 'preguntas y órdenes indirectas',
  bajada: 'Vas a poder contar qué te preguntaron, qué te pidieron y qué te ordenaron.',
  centro: { en: 'She asked me where I lived and told me to call her.', es: 'Me preguntó dónde vivía y me dijo que la llamara.', texto: 'Al contar una <b>pregunta</b>, el orden vuelve a ser el de una afirmación, sin <b>do</b> ni signo de pregunta. Las <b>órdenes</b> y los <b>pedidos</b> van con <b>to</b> y el verbo.' },
  ramas: [
    {
      punto: 'wh', titulo: 'Preguntas con where, what…', resumen: 'She asked where I lived',
      texto: ['“Where do you live?” → <b>She asked me where I lived.</b> La palabra de pregunta queda, pero el orden es el de una afirmación: <b>where I lived</b>, no <b>where did I live</b>.', 'Se saca <b>do</b>, <b>does</b> y <b>did</b>, el verbo da el paso atrás y no va signo de pregunta.'],
      frases: [['She asked me where I lived.', 'Me preguntó dónde vivía.'], ['He asked what time it was.', 'Preguntó qué hora era.'], ['They asked me why I was late.', 'Me preguntaron por qué llegaba tarde.']],
      error: ['She asked me where did I live.', 'She asked me where I lived.'],
      guiada: { es: '«¿Dónde está la estación?», preguntó. → Preguntó dónde estaba la estación.', q: 'He asked where the station ___.', frase: 'He asked where the station was.', ok: 'was', ops: { is: 'Un paso atrás: <b>was</b>.', was: 'Orden de afirmación y paso atrás.', 'was it': 'No hay inversión: <b>where the station was</b>.' } },
    },
    {
      punto: 'sino', titulo: 'Preguntas de sí o no', resumen: 'He asked if I was ready',
      texto: ['Si la pregunta se contesta con sí o no, se agrega <b>if</b> o <b>whether</b> (si): “Are you ready?” → <b>He asked if I was ready.</b>', '<b>If</b> y <b>whether</b> dicen lo mismo; <b>whether</b> es un poco más formal.'],
      frases: [['He asked if I was ready.', 'Me preguntó si estaba listo.'], ['She asked whether we liked the food.', 'Preguntó si nos gustaba la comida.'], ['They asked me if I could help.', 'Me preguntaron si podía ayudar.']],
      error: ['He asked was I ready.', 'He asked if I was ready.'],
      guiada: { es: '«¿Te gusta?», me preguntó. → Me preguntó si me gustaba.', q: 'She asked me ___ I liked it.', frase: 'She asked me if I liked it.', ok: 'if', ops: { that: 'Para una pregunta de sí o no, <b>if</b> o <b>whether</b>.', if: '<b>If</b>: si.', do: 'Sin <b>do</b>: <b>if I liked it</b>.' } },
    },
    {
      punto: 'ordenes', titulo: 'Órdenes', resumen: 'told me to sit down',
      texto: ['Una orden se cuenta con <b>told</b>, la persona, <b>to</b> y el verbo: “Sit down.” → <b>She told me to sit down.</b>', 'Si la orden es negativa, <b>not to</b>: “Don’t shout.” → <b>He told us not to shout.</b>'],
      frases: [['She told me to sit down.', 'Me dijo que me sentara.'], ['He told us not to shout.', 'Nos dijo que no gritáramos.'], ['The doctor told me to rest.', 'El médico me dijo que descansara.']],
      error: ['He told us don’t shout.', 'He told us not to shout.'],
      guiada: { es: '«No llegues tarde», nos dijo. → Nos dijo que no llegáramos tarde.', q: 'She told us ___ late.', frase: 'She told us not to be late.', ok: 'not to be', ops: { 'don’t be': 'En estilo indirecto: <b>not to</b>.', 'not to be': 'Orden negativa: <b>not to</b> y el verbo.', 'to not being': 'Va <b>not to be</b>.' } },
    },
    {
      punto: 'pedidos', titulo: 'Pedidos', resumen: 'asked me to help',
      texto: ['Un pedido se cuenta con <b>asked</b>, la persona, <b>to</b> y el verbo: “Can you help me?” → <b>She asked me to help her.</b>', 'Negativo: <b>asked me not to</b>. “Please don’t tell anyone.” → <b>He asked me not to tell anyone.</b>'],
      frases: [['She asked me to help her.', 'Me pidió que la ayudara.'], ['He asked me not to tell anyone.', 'Me pidió que no le contara a nadie.'], ['My boss asked us to finish early.', 'Mi jefe nos pidió que termináramos temprano.']],
      error: ['She asked me that I help her.', 'She asked me to help her.'],
      guiada: { es: '«¿Me pasás la sal?», me pidió. → Me pidió que le pasara la sal.', q: 'He asked me ___ him the salt.', frase: 'He asked me to pass him the salt.', ok: 'to pass', ops: { pass: 'Falta <b>to</b>: <b>asked me to pass</b>.', 'to pass': '<b>Asked</b>, persona, <b>to</b> y verbo.', passing: 'Con <b>ask</b> va <b>to</b>.' } },
    },
    {
      punto: 'verbos', titulo: 'Otros verbos para contar', resumen: 'offered to, advised me to, suggested…',
      texto: ['Hay verbos que resumen lo que se dijo. Con <b>to</b>: <b>offer</b>, <b>refuse</b>, <b>promise</b> (<b>He offered to drive</b>). Con persona y <b>to</b>: <b>advise</b>, <b>warn</b>, <b>remind</b> (<b>She reminded me to call</b>).', 'Con <b>-ing</b>: <b>suggest</b>, <b>admit</b>, <b>deny</b>, <b>apologise for</b> (<b>He admitted breaking it</b>). <b>Suggest</b> no va con persona y <b>to</b>: <b>He suggested taking a taxi</b>.'],
      cabezas: ['Verbo', 'Sigue', 'Español'],
      tabla: [['offer', 'to drive', 'ofrecerse'], ['remind', 'me to call', 'recordar'], ['suggest', 'going', 'sugerir'], ['admit', 'breaking', 'admitir']],
      frases: [['He offered to drive me home.', 'Se ofreció a llevarme a casa.'], ['She reminded me to call my mum.', 'Me recordó que llamara a mi mamá.'], ['He suggested taking a taxi.', 'Sugirió tomar un taxi.']],
      error: ['He suggested me to take a taxi.', 'He suggested taking a taxi.'],
      guiada: { es: 'Admitió que había roto el vaso.', q: 'He admitted ___ the glass.', frase: 'He admitted breaking the glass.', ok: 'breaking', ops: { 'to break': 'Después de <b>admit</b> va -ing.', breaking: '<b>Admit</b> y -ing.', broke: 'Después de <b>admit</b>, el verbo con -ing.' } },
    },
    {
      punto: 'signo', titulo: 'Sin signo de pregunta', resumen: 'Can you tell me where…?',
      texto: ['Una pregunta contada termina con <b>punto</b>, no con signo de pregunta: <b>She asked where I lived.</b>', 'El mismo orden se usa en las preguntas amables: <b>Can you tell me where the station is?</b> Ahí sí va el signo, porque la pregunta es <b>Can you…?</b>, pero el resto va en orden de afirmación.'],
      frases: [['Can you tell me where the station is?', '¿Me podés decir dónde está la estación?'], ['Do you know what time it is?', '¿Sabés qué hora es?'], ['I wonder if she’s coming.', 'Me pregunto si va a venir.']],
      error: ['Can you tell me where is the station?', 'Can you tell me where the station is?'],
      guiada: { es: '¿Sabés qué hora es?', q: 'Do you know what time ___?', frase: 'Do you know what time it is?', ok: 'it is', ops: { 'is it': 'Dentro de <b>Do you know…</b> va el orden de afirmación: <b>it is</b>.', 'it is': 'Orden de afirmación.', 'does it': 'Sin <b>does</b>: <b>it is</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'La entrevista', texto: 'Tati le cuenta a su hermano cómo le fue en una entrevista de trabajo.',
    lineas: [
      ['Tati', 'They asked me why I wanted the job.', 'Me preguntaron por qué quería el trabajo.', 'wh'],
      ['Tati', 'Then they asked if I could start in March.', 'Después preguntaron si podía empezar en marzo.', 'sino'],
      ['Fede', 'And what did you say?', '¿Y qué les dijiste?', 'signo'],
      ['Tati', 'I said yes! They told me to send my documents by Friday.', '¡Les dije que sí! Me dijeron que mandara los papeles antes del viernes.', 'ordenes'],
      ['Tati', 'And the manager asked me not to tell anyone yet.', 'Y la gerente me pidió que todavía no le contara a nadie.', 'pedidos'],
      ['Fede', 'Ha! And you’ve just told me. She promised to call you, right?', '¡Ja! Y me lo acabás de contar. Prometió llamarte, ¿no?', 'verbos'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'h1', punto: 'wh', tipo: 'elegir', es: 'Me preguntó dónde vivía.', q: '', ops: ['She asked me where I lived.', 'She asked me where did I live.', 'She asked me where do I live?'], ok: ['She asked me where I lived.'], frase: 'She asked me where I lived.', porque: 'Orden de afirmación, sin <b>did</b>.' },
    { id: 'h2', punto: 'wh', tipo: 'escribir', es: '«¿Dónde está la estación?», preguntó. → Preguntó dónde estaba la estación.', q: 'He asked where the station ___.', ok: ['was'], errs: { is: 'Un paso atrás: <b>was</b>.' }, frase: 'He asked where the station was.', porque: '<b>Was</b>, al final.' },
    { id: 'h3', punto: 'wh', tipo: 'ordenar', es: 'Me preguntaron por qué llegaba tarde.', ok: ['They asked me why I was late.'], frase: 'They asked me why I was late.', porque: '<b>Why I was</b>: sin inversión.' },
    { id: 'h4', punto: 'wh', tipo: 'escribir', es: 'Preguntó qué hora era.', q: 'He asked what time it ___.', ok: ['was'], errs: { is: 'Un paso atrás: <b>was</b>.' }, frase: 'He asked what time it was.', porque: '<b>What time it was</b>.' },
    { id: 'h5', punto: 'wh', tipo: 'elegir', es: '«¿Qué querés?», me preguntó. → Me preguntó qué quería.', q: 'She asked me what ___.', ops: ['I wanted', 'did I want', 'I want?'], ok: ['I wanted'], frase: 'She asked me what I wanted.', porque: 'Sin <b>did</b> y con paso atrás.' },
    { id: 'h6', punto: 'wh', tipo: 'elegir', es: '¿Qué se saca al contar una pregunta?', q: '', ops: ['do, does o did y el signo de pregunta', 'la palabra de pregunta', 'el sujeto'], ok: ['do, does o did y el signo de pregunta'], frase: 'She asked me where I lived.', porque: 'Queda en orden de afirmación.' },

    { id: 's1', punto: 'sino', tipo: 'elegir', es: 'Me preguntó si estaba listo.', q: 'He asked ___ I was ready.', ops: ['if', 'that', 'what'], ok: ['if'], frase: 'He asked if I was ready.', porque: 'Pregunta de sí o no: <b>if</b>.' },
    { id: 's2', punto: 'sino', tipo: 'escribir', es: 'Preguntó si nos gustaba la comida.', q: 'She asked ___ we liked the food.', ok: ['if', 'whether'], errs: { that: 'Para sí o no, <b>if</b> o <b>whether</b>.', do: 'Sin <b>do</b>.' }, frase: 'She asked if we liked the food.', porque: '<b>If</b> o <b>whether</b>.' },
    { id: 's3', punto: 'sino', tipo: 'ordenar', es: 'Me preguntaron si podía ayudar.', ok: ['They asked me if I could help.'], frase: 'They asked me if I could help.', porque: '<b>If I could</b>.' },
    { id: 's4', punto: 'sino', tipo: 'elegir', es: '«¿Estás listo?», me preguntó. ¿Cuál está bien?', q: '', ops: ['He asked if I was ready.', 'He asked was I ready.', 'He asked if was I ready.'], ok: ['He asked if I was ready.'], frase: 'He asked if I was ready.', porque: '<b>If</b> y orden de afirmación.' },
    { id: 's5', punto: 'sino', tipo: 'escribir', es: '«¿Tenés auto?», me preguntó. → Me preguntó si tenía auto.', q: 'She asked me if I ___ a car.', ok: ['had'], errs: { have: 'Un paso atrás: <b>had</b>.', 'did have': 'Sin <b>did</b>: <b>had</b>.' }, frase: 'She asked me if I had a car.', porque: '<b>Have</b> → <b>had</b>.' },
    { id: 's6', punto: 'sino', tipo: 'elegir', es: '¿Qué diferencia hay entre if y whether acá?', q: '', ops: ['Casi ninguna; whether es más formal.', 'If es pasado.', 'Whether es para personas.'], ok: ['Casi ninguna; whether es más formal.'], frase: 'She asked whether we liked the food.', porque: 'Los dos son «si».' },

    { id: 'o1', punto: 'ordenes', tipo: 'elegir', es: 'Me dijo que me sentara.', q: 'She told me ___ down.', ops: ['to sit', 'sit', 'sitting'], ok: ['to sit'], frase: 'She told me to sit down.', porque: '<b>Told me to</b>.' },
    { id: 'o2', punto: 'ordenes', tipo: 'escribir', es: 'Nos dijo que no gritáramos.', q: 'He told us ___ to shout.', ok: ['not'], errs: { 'don’t': 'En estilo indirecto: <b>not to</b>.', no: 'Va <b>not to</b>.' }, frase: 'He told us not to shout.', porque: '<b>Not to</b>.' },
    { id: 'o3', punto: 'ordenes', tipo: 'ordenar', es: 'El médico me dijo que descansara.', ok: ['The doctor told me to rest.'], frase: 'The doctor told me to rest.', porque: '<b>Told me to rest</b>.' },
    { id: 'o4', punto: 'ordenes', tipo: 'elegir', es: '«No llegues tarde», nos dijo.', q: '', ops: ['She told us not to be late.', 'She told us don’t be late.', 'She told us to not being late.'], ok: ['She told us not to be late.'], frase: 'She told us not to be late.', porque: '<b>Not to be</b>.' },
    { id: 'o5', punto: 'ordenes', tipo: 'escribir', es: 'La profesora nos dijo que abriéramos los libros.', q: 'The teacher told us to ___ our books.', ok: ['open'], errs: { opened: 'Después de <b>to</b>, forma base.', opening: 'Después de <b>to</b>, forma base.' }, frase: 'The teacher told us to open our books.', porque: '<b>To open</b>.' },
    { id: 'o6', punto: 'ordenes', tipo: 'elegir', es: '¿Cómo se cuenta «Wait!»?', q: '', ops: ['He told me to wait.', 'He told me wait.', 'He said me to wait.'], ok: ['He told me to wait.'], frase: 'He told me to wait.', porque: '<b>Told</b>, persona, <b>to</b>.' },

    { id: 'p1', punto: 'pedidos', tipo: 'elegir', es: 'Me pidió que la ayudara.', q: '', ops: ['She asked me to help her.', 'She asked me that I help her.', 'She asked me help her.'], ok: ['She asked me to help her.'], frase: 'She asked me to help her.', porque: '<b>Asked me to</b>.' },
    { id: 'p2', punto: 'pedidos', tipo: 'escribir', es: 'Me pidió que no le contara a nadie.', q: 'He asked me ___ to tell anyone.', ok: ['not'], errs: { 'don’t': 'Va <b>not to</b>.' }, frase: 'He asked me not to tell anyone.', porque: '<b>Asked me not to</b>.' },
    { id: 'p3', punto: 'pedidos', tipo: 'ordenar', es: 'Mi jefe nos pidió que termináramos temprano.', ok: ['My boss asked us to finish early.'], frase: 'My boss asked us to finish early.', porque: '<b>Asked us to</b>.' },
    { id: 'p4', punto: 'pedidos', tipo: 'escribir', es: '«¿Me pasás la sal?», me pidió.', q: 'He asked me ___ pass him the salt.', ok: ['to'], errs: { for: 'Va <b>to</b>.', that: 'Va <b>to</b> y el verbo.' }, frase: 'He asked me to pass him the salt.', porque: '<b>Asked me to pass</b>.' },
    { id: 'p5', punto: 'pedidos', tipo: 'elegir', es: '¿«Asked me to» es una pregunta o un pedido?', q: '', ops: ['Un pedido.', 'Una pregunta de sí o no.', 'Una orden del jefe siempre.'], ok: ['Un pedido.'], frase: 'She asked me to help her.', porque: '<b>Ask</b> con <b>to</b> es pedir.' },
    { id: 'p6', punto: 'pedidos', tipo: 'escribir', es: 'Les pedí que bajaran la música.', q: 'I asked them to turn ___ the music.', ok: ['down'], errs: { up: '<b>Turn up</b> es subir. Bajar es <b>turn down</b>.', off: '<b>Turn off</b> es apagar.' }, frase: 'I asked them to turn down the music.', porque: '<b>Turn down</b>: bajar el volumen.' },

    { id: 'v1', punto: 'verbos', tipo: 'elegir', es: 'Se ofreció a llevarme a casa.', q: 'He offered ___ me home.', ops: ['to drive', 'driving', 'me to drive'], ok: ['to drive'], frase: 'He offered to drive me home.', porque: '<b>Offer to</b>.' },
    { id: 'v2', punto: 'verbos', tipo: 'escribir', es: 'Sugirió tomar un taxi.', q: 'He suggested ___ a taxi.', ok: ['taking', 'getting'], errs: { 'to take': 'Después de <b>suggest</b> va -ing.', 'me to take': '<b>Suggest</b> no va con persona y <b>to</b>.' }, frase: 'He suggested taking a taxi.', porque: '<b>Suggest</b> y -ing.' },
    { id: 'v3', punto: 'verbos', tipo: 'ordenar', es: 'Me recordó que llamara a mi mamá.', ok: ['She reminded me to call my mum.'], frase: 'She reminded me to call my mum.', porque: '<b>Remind</b>, persona, <b>to</b>.' },
    { id: 'v4', punto: 'verbos', tipo: 'escribir', es: 'Admitió que había roto el vaso.', q: 'He admitted ___ the glass.', ok: ['breaking', 'having broken'], errs: { 'to break': 'Después de <b>admit</b> va -ing.', broke: 'Va con -ing.' }, frase: 'He admitted breaking the glass.', porque: '<b>Admit</b> y -ing.' },
    { id: 'v5', punto: 'verbos', tipo: 'elegir', es: 'Se negó a pagar.', q: 'She refused ___.', ops: ['to pay', 'paying', 'pay'], ok: ['to pay'], frase: 'She refused to pay.', porque: '<b>Refuse to</b>.' },
    { id: 'v6', punto: 'verbos', tipo: 'elegir', es: 'Me advirtió que no tocara el cable.', q: '', ops: ['He warned me not to touch the cable.', 'He warned me don’t touch the cable.', 'He warned not touching me the cable.'], ok: ['He warned me not to touch the cable.'], frase: 'He warned me not to touch the cable.', porque: '<b>Warn</b>, persona, <b>not to</b>.' },

    { id: 'g1', punto: 'signo', tipo: 'elegir', es: '¿Me podés decir dónde está la estación?', q: '', ops: ['Can you tell me where the station is?', 'Can you tell me where is the station?', 'Can you tell me where does the station is?'], ok: ['Can you tell me where the station is?'], frase: 'Can you tell me where the station is?', porque: 'Después de <b>tell me</b>, orden de afirmación.' },
    { id: 'g2', punto: 'signo', tipo: 'escribir', es: '¿Sabés qué hora es?', q: 'Do you know what time ___ is?', ok: ['it'], errs: { is: 'Primero el sujeto: <b>it is</b>.' }, frase: 'Do you know what time it is?', porque: '<b>What time it is</b>.' },
    { id: 'g3', punto: 'signo', tipo: 'ordenar', es: 'Me pregunto si va a venir.', ok: ['I wonder if she’s coming.'], frase: 'I wonder if she’s coming.', porque: '<b>I wonder if</b>: sin signo.' },
    { id: 'g4', punto: 'signo', tipo: 'elegir', es: '¿Con qué termina «She asked where I lived»?', q: '', ops: ['con punto', 'con signo de pregunta', 'con coma'], ok: ['con punto'], frase: 'She asked where I lived.', porque: 'Es una afirmación sobre una pregunta.' },
    { id: 'g5', punto: 'signo', tipo: 'escribir', es: '¿Sabés dónde vive Pablo?', q: 'Do you know where Pablo ___?', ok: ['lives'], errs: { live: 'Con <b>Pablo</b> lleva -s.', 'does live': 'Sin <b>does</b>: <b>lives</b>.' }, frase: 'Do you know where Pablo lives?', porque: 'Orden de afirmación: <b>Pablo lives</b>.' },
    { id: 'g6', punto: 'signo', tipo: 'elegir', es: '¿Me podés decir cuánto cuesta?', q: '', ops: ['Could you tell me how much it costs?', 'Could you tell me how much does it cost?', 'Could you tell me how much costs it?'], ok: ['Could you tell me how much it costs?'], frase: 'Could you tell me how much it costs?', porque: 'Sin <b>does</b>: <b>it costs</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá dos preguntas que te hicieron hace poco.', modelo: 'My neighbour asked me where I worked and if I liked my job.', trad: 'Mi vecino me preguntó dónde trabajaba y si me gustaba mi trabajo.', mirar: ['Orden de afirmación.', 'If para sí o no.'] },
    { id: 'w2', es: 'Contá algo que te pidieron o te ordenaron.', modelo: 'My boss asked me to send the report and told me not to forget the numbers.', trad: 'Mi jefe me pidió que mandara el informe y me dijo que no me olvidara de los números.', mirar: ['Asked o told, persona y to.', 'Not to en negativo.'] },
    { id: 'w3', es: 'Hacé una pregunta amable con Can you tell me…', modelo: 'Can you tell me where the nearest pharmacy is?', trad: '¿Me podés decir dónde está la farmacia más cercana?', mirar: ['Orden de afirmación después de tell me.'] },
  ],
  pron: `a:a admit:admít admitted:admítid and:and anyone:éniuan asked:askt be:bi books:buks boss:bos breaking:bréikin by:bái cable:kéibol call:col can:can car:car coming:káming costs:kosts could:kud did:did do:du doctor:dóctor documents:dókiuments
down:dáun drive:dráiv early:érli finish:fínish food:fud forget:forguét friday:fráidei glass:glas going:góuing ha:ja had:jad he:ji help:jelp her:jer him:jim home:jóum how:jáu i:ái if:if in:in is:is it:it job:dyab just:dyast know:nóu
late:léit liked:láikt lived:livd lives:livs manager:mánayer march:march me:mi much:mach mum:mam music:miúsik my:mái nearest:níerest neighbour:néiber not:not numbers:námbers offer:ófer offered:óferd open:óupen our:áuer pablo:páblo pass:pas
pay:péi pharmacy:fármasi promised:prómist ready:rédi refused:rifiúsd remind:rimáind reminded:rimáindid report:ripórt rest:rest right:ráit said:sed salt:solt say:séi send:send she:shi she's:shis shout:sháut sit:sit start:start station:stéishon
suggest:sayést suggested:sayéstid taking:téikin taxi:táksi teacher:tíicher tell:tel the:de them:dem then:den they:déi time:táim to:tu told:tóuld touch:tach turn:tern us:as wait:uéit wanted:uóntid warned:uórnd was:uós we:ui what:uát
where:uér whether:uéder why:uái wonder:uánder worked:uérkt yes:ies yet:iet you:iu you've:iúv`,
};
