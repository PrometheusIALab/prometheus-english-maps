// Clase «elipsis y sustitución». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa C2-02 (oskarko, CC BY 4.0).
export default {
  id: 'C2-02',
  titulo: 'Elipsis y sustitución: I think so', corto: 'elipsis y sustitución',
  bajada: 'Vas a poder evitar repeticiones como lo hace un hablante nativo: so, not, one, do so, y el auxiliar que se queda.',
  centro: { en: 'I think so. I hope not. The red one, please. She said she’d come, but she didn’t.', es: 'Creo que sí. Espero que no. El rojo, por favor. Dijo que iba a venir, pero no vino.', texto: 'Para no repetir, el inglés <b>sustituye</b> palabras (<b>so</b>, <b>not</b>, <b>one</b>, <b>do so</b>) o las <b>omite</b>, pero <b>conserva el auxiliar</b>.' },
  ramas: [
    {
      punto: 'sonot', titulo: 'So y not', resumen: 'I think so / I hope not',
      texto: ['«Creo que sí» es <b>I think so</b>; «espero que no» es <b>I hope not</b>; «me temo que no» es <b>I’m afraid not</b>. Nunca <b>I think yes</b> ni <b>I hope it</b>.', 'Con <b>think</b> la negativa común es <b>I don’t think so</b>, pero con <b>hope</b> solo <b>I hope not</b>. No se usa con <b>know</b>: <b>I know so</b> está mal; se dice <b>I know</b>.'],
      frases: [['I think so.', 'Creo que sí.'], ['I hope not.', 'Espero que no.'], ['I’m afraid not.', 'Me temo que no.']],
      error: ['I think yes.', 'I think so.'],
      guiada: { es: '¿Va a llover? Espero que no.', q: 'Will it rain? I hope ___.', frase: 'Will it rain? I hope not.', ok: 'not', ops: { not: '«Espero que no»: <b>I hope not</b>.', no: 'Se dice <b>not</b>.', 'it not': 'Sin <b>it</b>: <b>I hope not</b>.' } },
    },
    {
      punto: 'doso', titulo: 'Do so', resumen: 'He was asked to resign and did so',
      texto: ['<b>Do so</b> reemplaza un verbo con sus complementos, en registro <b>formal</b>: <b>He was asked to resign and did so</b> (le pidieron que renunciara y lo hizo).', 'En el habla se usa <b>do it</b> o <b>do that</b>. En inglés británico también se oye el auxiliar con <b>do</b>: <b>I may do.</b>'],
      frases: [['He was asked to resign and did so.', 'Le pidieron que renunciara y lo hizo.'], ['Passengers may leave the train if they wish to do so.', 'Los pasajeros pueden bajar del tren si así lo desean.'], ['I told him to call, and he did it.', 'Le dije que llamara, y lo hizo.']],
      error: ['He was asked to resign and did.', 'He was asked to resign and did so.'],
      guiada: { es: 'Le pidieron que esperara y lo hizo.', q: 'She was asked to wait and did ___.', frase: 'She was asked to wait and did so.', ok: 'so', ops: { so: 'Formal: <b>did so</b>.', it: '<b>Did it</b> se oye al hablar; la forma formal es <b>did so</b>.', that: 'Formal: <b>did so</b>.' } },
    },
    {
      punto: 'one', titulo: 'One y ones', resumen: 'the red one',
      texto: ['<b>One</b> y <b>ones</b> reemplazan un nombre <b>contable</b>: <b>the red one</b>, <b>the ones I like</b>. Con adjetivo no puede quedar solo: <b>a new one</b>, nunca <b>a new</b>.', 'Con posesivos, se usa <b>mine</b>, <b>yours</b>: no <b>my one</b>. Con incontables no va <b>one</b>: <b>red wine or white?</b>'],
      frases: [['Not these boots, the black ones.', 'Estas botas no, las negras.'], ['My phone broke, so I bought a new one.', 'Se me rompió el celular, así que me compré uno nuevo.'], ['Do you want red wine or white?', '¿Querés vino tinto o blanco?']],
      error: ['My phone broke, so I bought a new.', 'My phone broke, so I bought a new one.'],
      guiada: { es: '¿Cuál querés? El grande.', q: 'Which do you want? The big ___.', frase: 'Which do you want? The big one.', ok: 'one', ops: { one: 'Reemplaza el nombre: <b>the big one</b>.', ones: 'Es uno solo: <b>one</b>.', it: 'Con adjetivo: <b>the big one</b>.' } },
    },
    {
      punto: 'aux', titulo: 'El auxiliar se queda', resumen: 'but she didn’t',
      texto: ['Se omite el verbo, pero <b>el auxiliar se queda</b>: <b>She said she’d come, but she didn’t</b> (dijo que vendría, pero no vino).', 'En respuestas cortas también: <b>Do you like it? Yes, I do.</b> No se dice <b>Yes, I like</b>.'],
      frases: [['She said she’d come, but she didn’t.', 'Dijo que iba a venir, pero no vino.'], ['Do you like it? Yes, I do.', '¿Te gusta? Sí.'], ['I can’t swim, but my brother can.', 'Yo no sé nadar, pero mi hermano sí.']],
      error: ['Do you like it? Yes, I like.', 'Do you like it? Yes, I do.'],
      guiada: { es: 'No fui a la fiesta, pero Ana sí.', q: 'I didn’t go to the party, but Ana ___.', frase: 'I didn’t go to the party, but Ana did.', ok: 'did', ops: { did: 'Queda el auxiliar: <b>did</b>.', went: 'Para no repetir, el auxiliar: <b>did</b>.', yes: 'En inglés va el auxiliar: <b>Ana did</b>.' } },
    },
    {
      punto: 'to', titulo: 'El to se queda', resumen: 'I’d love to',
      texto: ['Después de verbos como <b>want</b>, <b>love</b>, <b>try</b>, <b>mean</b>, se omite el verbo pero <b>queda el to</b>: <b>I’d love to</b> (me encantaría). <b>I didn’t mean to</b> (no fue mi intención).', 'Con <b>be</b>, se mantiene <b>to be</b>: <b>He isn’t a doctor, but he’d like to be.</b>'],
      frases: [['Would you like to come? I’d love to.', '¿Querés venir? Me encantaría.'], ['Sorry, I didn’t mean to.', 'Perdón, no fue mi intención.'], ['He isn’t rich, but he’d like to be.', 'No es rico, pero le gustaría serlo.']],
      error: ['Would you like to come? I’d love.', 'Would you like to come? I’d love to.'],
      guiada: { es: 'Me gustaría ir, pero no me alcanza la plata.', q: 'I’d like to go, but I can’t afford ___.', frase: 'I’d like to go, but I can’t afford to.', ok: 'to', ops: { to: 'Queda el <b>to</b>.', it: 'Se dice <b>can’t afford to</b>.', so: 'Se dice <b>can’t afford to</b>.' } },
    },
    {
      punto: 'neither', titulo: 'So do I, neither can she', resumen: 'So do I / Neither can I',
      texto: ['Para «yo también»: <b>so</b> + auxiliar + sujeto: <b>I love jazz. So do I.</b> Para «yo tampoco»: <b>neither</b> o <b>nor</b> + auxiliar + sujeto: <b>I can’t drive. Neither can I.</b>', 'Equivalen a <b>I do too</b> y <b>I can’t either</b>.'],
      frases: [['I love jazz. So do I.', 'Me encanta el jazz. A mí también.'], ['She can’t drive and neither can I.', 'Ella no sabe manejar y yo tampoco.'], ['We haven’t finished. Nor have we.', 'No terminamos. Nosotros tampoco.']],
      error: ['I can’t drive. Neither I can.', 'I can’t drive. Neither can I.'],
      guiada: { es: 'Estoy cansado. Yo también.', q: 'I’m tired. So ___ I.', frase: 'I’m tired. So am I.', ok: 'am', ops: { am: 'Con <b>be</b>, el mismo verbo: <b>So am I</b>.', do: 'La frase tiene <b>am</b>: <b>So am I</b>.', too: 'Se dice <b>So am I</b> o <b>I am too</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Planes de fin de semana', texto: 'Dos compañeros arreglan una salida para el sábado.',
    lineas: [
      ['Gabi', 'Are you coming to the hike on Saturday? I hope so.', '¿Venís a la caminata del sábado? Espero que sí.', 'sonot'],
      ['Tomi', 'I’d love to, but I promised to help my sister move.', 'Me encantaría, pero le prometí a mi hermana ayudarla con la mudanza.', 'to'],
      ['Gabi', 'Lucas said he’d help her, but he didn’t, right?', 'Lucas dijo que la iba a ayudar, pero no lo hizo, ¿no?', 'aux'],
      ['Tomi', 'No. He hates moving furniture, and so do I.', 'No. Él odia mover muebles, y yo también.', 'neither'],
      ['Gabi', 'Take my van. Not the old one, the new one.', 'Llevate mi camioneta. La vieja no, la nueva.', 'one'],
      ['Tomi', 'Thanks! If I can join you later, I’ll do so.', '¡Gracias! Si después puedo sumarme, lo voy a hacer.', 'doso'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 's1', punto: 'sonot', tipo: 'elegir', es: '¿Viene Ana? Creo que sí.', q: 'Is Ana coming? I think ___.', ops: ['so', 'yes', 'it'], ok: ['so'], frase: 'Is Ana coming? I think so.', porque: '«Creo que sí»: <b>I think so</b>.' },
    { id: 's2', punto: 'sonot', tipo: 'escribir', es: '¿Puedo pagar con tarjeta? Me temo que no.', q: 'Can I pay by card? I’m afraid ___.', ok: ['not'], errs: { no: 'Se dice <b>I’m afraid not</b>.', so: 'Eso sería «me temo que sí».' }, frase: 'Can I pay by card? I’m afraid not.', porque: '<b>I’m afraid not</b>.' },
    { id: 's3', punto: 'sonot', tipo: 'ordenar', es: 'Espero que no.', ok: ['I hope not.'], frase: 'I hope not.', porque: '<b>Hope not</b>.' },
    { id: 's4', punto: 'sonot', tipo: 'elegir', es: '¿Va a llover? Espero que no. ¿Cuál está bien?', q: '', ops: ['I hope not.', 'I don’t hope so.', 'I hope no.'], ok: ['I hope not.'], frase: 'I hope not.', porque: 'Con <b>hope</b>, solo <b>hope not</b>.' },
    { id: 's5', punto: 'sonot', tipo: 'escribir', es: '¿Está abierto? No creo.', q: 'Is it open? I don’t think ___.', ok: ['so'], errs: { not: 'Con <b>don’t think</b> va <b>so</b>.', it: 'Va <b>so</b>.' }, frase: 'Is it open? I don’t think so.', porque: '<b>I don’t think so</b>.' },
    { id: 's6', punto: 'sonot', tipo: 'elegir', es: '¿Con qué verbo NO se usa «so»?', q: '', ops: ['know', 'think', 'hope'], ok: ['know'], frase: 'I know.', porque: '<b>I know so</b> está mal.' },

    { id: 'd1', punto: 'doso', tipo: 'elegir', es: 'Le pidieron que renunciara y lo hizo (formal).', q: 'He was asked to resign and ___.', ops: ['did so', 'did', 'made so'], ok: ['did so'], frase: 'He was asked to resign and did so.', porque: '<b>Do so</b>, formal.' },
    { id: 'd2', punto: 'doso', tipo: 'escribir', es: 'Los pasajeros pueden bajar si así lo desean.', q: 'Passengers may leave if they wish to do ___.', ok: ['so'], errs: { it: 'En un aviso formal: <b>do so</b>.', that: 'Formal: <b>do so</b>.' }, frase: 'Passengers may leave if they wish to do so.', porque: '<b>Do so</b>.' },
    { id: 'd3', punto: 'doso', tipo: 'ordenar', es: 'Le dije que llamara, y lo hizo.', ok: ['I told him to call, and he did it.'], frase: 'I told him to call, and he did it.', porque: 'Coloquial: <b>do it</b>.' },
    { id: 'd4', punto: 'doso', tipo: 'elegir', es: '¿Qué registro tiene «do so»?', q: '', ops: ['formal', 'muy informal', 'solo en canciones'], ok: ['formal'], frase: 'He did so.', porque: 'Al hablar, <b>do it</b> o <b>do that</b>.' },
    { id: 'd5', punto: 'doso', tipo: 'escribir', es: 'Le pidieron que esperara y lo hizo (formal).', q: 'She was asked to wait and ___ so.', ok: ['did'], errs: { made: 'Se dice <b>did so</b>.', does: 'Es pasado: <b>did</b>.' }, frase: 'She was asked to wait and did so.', porque: '<b>Did so</b>.' },
    { id: 'd6', punto: 'doso', tipo: 'elegir', es: '¿Qué reemplaza «do so»?', q: '', ops: ['un verbo con sus complementos', 'un nombre', 'un adjetivo'], ok: ['un verbo con sus complementos'], frase: 'resign → did so', porque: 'Evita repetir toda la acción.' },

    { id: 'o1', punto: 'one', tipo: 'elegir', es: 'Estas botas no, las negras.', q: 'Not these boots, the black ___.', ops: ['ones', 'one', 'it'], ok: ['ones'], frase: 'Not these boots, the black ones.', porque: 'Plural: <b>ones</b>.' },
    { id: 'o2', punto: 'one', tipo: 'escribir', es: 'Se me rompió el celular, así que me compré uno nuevo.', q: 'My phone broke, so I bought a new ___.', ok: ['one'], errs: { it: 'Es otro celular: <b>a new one</b>.', ones: 'Es uno: <b>one</b>.' }, frase: 'My phone broke, so I bought a new one.', porque: '<b>A new one</b>.' },
    { id: 'o3', punto: 'one', tipo: 'ordenar', es: '¿Querés vino tinto o blanco?', ok: ['Do you want red wine or white?'], frase: 'Do you want red wine or white?', porque: 'Incontable: sin <b>one</b>.' },
    { id: 'o4', punto: 'one', tipo: 'elegir', es: 'Este no es mi paraguas: el mío es azul.', q: '', ops: ['This isn’t my umbrella. Mine is blue.', 'This isn’t my umbrella. My one is blue.', 'This isn’t my umbrella. Mine one is blue.'], ok: ['This isn’t my umbrella. Mine is blue.'], frase: 'This isn’t my umbrella. Mine is blue.', porque: 'Con posesivo: <b>mine</b>.' },
    { id: 'o5', punto: 'one', tipo: 'escribir', es: 'Me gustan las que tienen bolsillos.', q: 'I like the ___ with pockets.', ok: ['ones'], errs: { one: 'Son varias: <b>ones</b>.', them: 'Se dice <b>the ones</b>.' }, frase: 'I like the ones with pockets.', porque: '<b>The ones</b>.' },
    { id: 'o6', punto: 'one', tipo: 'elegir', es: '¿Con qué nombres NO se usa «one»?', q: '', ops: ['incontables, como wine', 'contables, como phone', 'plurales con ones'], ok: ['incontables, como wine'], frase: 'red wine or white', porque: 'Solo con contables.' },

    { id: 'a1', punto: 'aux', tipo: 'elegir', es: 'Dijo que iba a venir, pero no vino.', q: 'She said she’d come, but she ___.', ops: ['didn’t', 'didn’t come it', 'not'], ok: ['didn’t'], frase: 'She said she’d come, but she didn’t.', porque: 'Queda el auxiliar.' },
    { id: 'a2', punto: 'aux', tipo: 'escribir', es: '¿Te gusta? Sí.', q: 'Do you like it? Yes, I ___.', ok: ['do'], errs: { like: 'Respuesta corta: <b>Yes, I do</b>.', 'like it': 'Respuesta corta: <b>Yes, I do</b>.' }, frase: 'Do you like it? Yes, I do.', porque: '<b>Yes, I do</b>.' },
    { id: 'a3', punto: 'aux', tipo: 'ordenar', es: 'Yo no sé nadar, pero mi hermano sí.', ok: ['I can’t swim, but my brother can.'], frase: 'I can’t swim, but my brother can.', porque: 'Queda <b>can</b>.' },
    { id: 'a4', punto: 'aux', tipo: 'elegir', es: 'No fui a la fiesta, pero Ana sí.', q: '', ops: ['I didn’t go to the party, but Ana did.', 'I didn’t go to the party, but Ana yes.', 'I didn’t go to the party, but Ana went it.'], ok: ['I didn’t go to the party, but Ana did.'], frase: 'I didn’t go to the party, but Ana did.', porque: '<b>Ana did</b>.' },
    { id: 'a5', punto: 'aux', tipo: 'escribir', es: '¿Terminaste? Todavía no, pero Juan sí.', q: 'Have you finished? Not yet, but Juan ___.', ok: ['has'], errs: { did: 'La pregunta va con <b>have</b>: <b>has</b>.', yes: 'Va el auxiliar: <b>has</b>.' }, frase: 'Have you finished? Not yet, but Juan has.', porque: '<b>Has</b>.' },
    { id: 'a6', punto: 'aux', tipo: 'elegir', es: 'Cuando se omite el verbo, ¿qué queda?', q: '', ops: ['el auxiliar', 'el sujeto solo', 'nada'], ok: ['el auxiliar'], frase: 'but she didn’t', porque: 'El auxiliar no se omite.' },

    { id: 't1', punto: 'to', tipo: 'elegir', es: '¿Querés venir? Me encantaría.', q: 'Would you like to come? I’d love ___.', ops: ['to', 'it', 'so'], ok: ['to'], frase: 'Would you like to come? I’d love to.', porque: 'Queda el <b>to</b>.' },
    { id: 't2', punto: 'to', tipo: 'escribir', es: 'Perdón, no fue mi intención.', q: 'Sorry, I didn’t mean ___.', ok: ['to', 'to do it'], errs: { it: 'Se dice <b>I didn’t mean to</b>.', so: 'Va <b>to</b>.' }, frase: 'Sorry, I didn’t mean to.', porque: '<b>Mean to</b>.' },
    { id: 't3', punto: 'to', tipo: 'ordenar', es: 'No es rico, pero le gustaría serlo.', ok: ['He isn’t rich, but he’d like to be.'], frase: 'He isn’t rich, but he’d like to be.', porque: 'Con <b>be</b>: <b>to be</b>.' },
    { id: 't4', punto: 'to', tipo: 'elegir', es: 'Me gustaría ir, pero no me alcanza la plata.', q: '', ops: ['I’d like to go, but I can’t afford to.', 'I’d like to go, but I can’t afford.', 'I’d like to go, but I can’t afford it to.'], ok: ['I’d like to go, but I can’t afford to.'], frase: 'I’d like to go, but I can’t afford to.', porque: 'Queda el <b>to</b>.' },
    { id: 't5', punto: 'to', tipo: 'escribir', es: 'No es médica, pero quiere serlo.', q: 'She isn’t a doctor, but she wants to ___.', ok: ['be'], errs: { it: 'Con <b>be</b>: <b>to be</b>.', one: 'Se dice <b>wants to be</b>.' }, frase: 'She isn’t a doctor, but she wants to be.', porque: '<b>To be</b>.' },
    { id: 't6', punto: 'to', tipo: 'elegir', es: 'Intenté llamar, pero no pude.', q: '', ops: ['I tried to call, but I couldn’t.', 'I tried to call, but I couldn’t to.', 'I tried to call, but I couldn’t it.'], ok: ['I tried to call, but I couldn’t.'], frase: 'I tried to call, but I couldn’t.', porque: 'Después de un modal, solo el modal.' },

    { id: 'n1', punto: 'neither', tipo: 'elegir', es: 'Me encanta el jazz. A mí también.', q: 'I love jazz. ___.', ops: ['So do I', 'So I do', 'Neither do I'], ok: ['So do I'], frase: 'I love jazz. So do I.', porque: '<b>So</b> + auxiliar + sujeto.' },
    { id: 'n2', punto: 'neither', tipo: 'escribir', es: 'Ella no sabe manejar y yo tampoco.', q: 'She can’t drive and neither ___ I.', ok: ['can'], errs: { do: 'La frase tiene <b>can</b>: <b>neither can I</b>.', 'can’t': 'Con <b>neither</b> va afirmativo: <b>can</b>.' }, frase: 'She can’t drive and neither can I.', porque: '<b>Neither can I</b>.' },
    { id: 'n3', punto: 'neither', tipo: 'ordenar', es: 'No terminamos. Nosotros tampoco.', ok: ['We haven’t finished. Nor have we.'], frase: 'We haven’t finished. Nor have we.', porque: '<b>Nor</b> + auxiliar.' },
    { id: 'n4', punto: 'neither', tipo: 'elegir', es: 'No sé manejar. Yo tampoco.', q: '', ops: ['I can’t drive. Neither can I.', 'I can’t drive. Neither I can.', 'I can’t drive. Neither can’t I.'], ok: ['I can’t drive. Neither can I.'], frase: 'I can’t drive. Neither can I.', porque: 'Inversión y afirmativo.' },
    { id: 'n5', punto: 'neither', tipo: 'escribir', es: 'Estoy cansado. Yo también.', q: 'I’m tired. So ___ I.', ok: ['am'], errs: { do: 'Con <b>be</b>: <b>So am I</b>.', is: 'Con <b>I</b>: <b>am</b>.' }, frase: 'I’m tired. So am I.', porque: '<b>So am I</b>.' },
    { id: 'n6', punto: 'neither', tipo: 'elegir', es: '¿Qué equivale a «Neither can I»?', q: '', ops: ['I can’t either.', 'I can too.', 'I can neither.'], ok: ['I can’t either.'], frase: 'I can’t either.', porque: '<b>Either</b> en negativa.' },
  ],
  escribir: [
    { id: 'w1', es: 'Respondé a una invitación con «I’d love to».', modelo: 'Would you like to have dinner with us? I’d love to, thanks!', trad: '¿Querés cenar con nosotros? ¡Me encantaría, gracias!', mirar: ['Queda el to.'] },
    { id: 'w2', es: 'Contá algo que no sabés hacer y otra persona sí.', modelo: 'I can’t cook very well, but my partner can.', trad: 'Yo no cocino muy bien, pero mi pareja sí.', mirar: ['Queda el auxiliar.'] },
    { id: 'w3', es: 'Respondé a una pregunta con «I hope so» o «I hope not».', modelo: 'Will the bus be late again? I hope not.', trad: '¿El colectivo va a llegar tarde otra vez? Espero que no.', mirar: ['Hope so / hope not.'] },
  ],
  pron: `a:a afford:afórd afraid:afréid again:aguén am:am ana:ána and:and are:ar asked:askt be:bi big:big black:blak blue:blu boots:buuts bought:bot broke:bróuk brother:bráder bus:bas but:bat by:bái call:col can:can can't:cant card:card come:cam
coming:káming cook:cuk couldn't:kúdent did:did didn't:dídent dinner:díner do:du doctor:dóctor don't:dóunt drive:dráiv either:áider finished:fínisht furniture:férnicher go:góu has:jas hates:jéits have:jav haven't:jávnt he:ji he'd:jíid
help:jelp her:jer hike:jáik him:jim hope:jóup i:ái i'd:áid i'll:áil i'm:áim if:if is:is isn't:íssent it:it jazz:yas join:chóin juan:juán know:nóu late:léit later:léiter leave:líiv like:láik love:lav lucas:lúkas may:méi mean:miin mine:máin
move:muv moving:múvin my:mái neither:náider new:niu no:nóu nor:nor not:not old:óuld on:on one:uán ones:uans open:óupen or:or partner:pártner party:párti passengers:pásenchers pay:péi phone:fóun please:plíis pockets:pókits promised:prómist
rain:réin red:red resign:risáin rich:rich right:ráit said:sed saturday:sáterdei she:shi she'd:shid sister:síster so:sóu sorry:sóri swim:suím take:téik thanks:zanks the:de these:díis they:déi think:zink this:dis tired:táierd to:tu told:tóuld
train:tréin tried:tráid umbrella:ambréla us:as van:van very:véri wait:uéit want:uánt wants:uónts was:uós we:ui well:uél which:uích white:uáit will:uíl wine:uáin wish:uísh with:uid would:uud yes:ies yet:iet you:iu`,
};
