// Clase «gerundio o infinitivo». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B1-11 (oskarko, CC BY 4.0).
export default {
  id: 'B1-11',
  titulo: '-ing o to: enjoy doing, want to do', corto: 'gerundio o infinitivo',
  bajada: 'Vas a poder elegir si el segundo verbo va con -ing o con to.',
  centro: { en: 'I enjoy cooking, but I want to learn to make bread.', es: 'Disfruto cocinar, pero quiero aprender a hacer pan.', texto: 'Cuando un verbo va después de otro, el segundo va con <b>-ing</b> (<b>enjoy cooking</b>) o con <b>to</b> (<b>want to learn</b>). Depende del primer verbo, y hay que aprenderlo.' },
  ramas: [
    {
      punto: 'ing', titulo: 'Verbo y -ing', resumen: 'enjoy cooking',
      texto: ['Algunos verbos llevan el segundo con <b>-ing</b>: <b>enjoy</b>, <b>finish</b>, <b>avoid</b> (evitar), <b>mind</b> (molestar), <b>suggest</b>, <b>keep</b> (seguir), <b>miss</b> (extrañar).', '<b>I enjoy cooking.</b> <b>Do you mind waiting?</b> Con estos, <b>to</b> está mal.'],
      cabezas: ['Verbo', 'Ejemplo', 'Español'],
      tabla: [['enjoy', 'cooking', 'disfrutar'], ['finish', 'working', 'terminar'], ['avoid', 'eating', 'evitar'], ['keep', 'trying', 'seguir'], ['miss', 'seeing', 'extrañar']],
      frases: [['I enjoy cooking.', 'Disfruto cocinar.'], ['She finished working at six.', 'Terminó de trabajar a las seis.'], ['Do you mind waiting a minute?', '¿Te molesta esperar un minuto?']],
      error: ['I enjoy to play football.', 'I enjoy playing football.'],
      guiada: { es: 'Terminé de limpiar la cocina.', q: 'I finished ___ the kitchen.', frase: 'I finished cleaning the kitchen.', ok: 'cleaning', ops: { 'to clean': 'Después de <b>finish</b> va -ing.', cleaning: '<b>Finish</b> y -ing.', clean: 'Después de <b>finish</b> va -ing.' } },
    },
    {
      punto: 'to', titulo: 'Verbo y to', resumen: 'want to travel',
      texto: ['Otros llevan <b>to</b> y el verbo: <b>want</b>, <b>decide</b>, <b>hope</b> (esperar), <b>need</b>, <b>plan</b>, <b>learn</b>, <b>promise</b>, <b>forget</b>.', '<b>I want to travel.</b> <b>We decided to take a taxi.</b> Con estos, -ing está mal.'],
      cabezas: ['Verbo', 'Ejemplo', 'Español'],
      tabla: [['want', 'to go', 'querer'], ['decide', 'to stay', 'decidir'], ['hope', 'to see', 'esperar'], ['need', 'to work', 'necesitar'], ['learn', 'to swim', 'aprender']],
      frases: [['I want to travel.', 'Quiero viajar.'], ['We decided to take a taxi.', 'Decidimos tomar un taxi.'], ['I hope to see you soon.', 'Espero verte pronto.']],
      error: ['I want travelling.', 'I want to travel.'],
      guiada: { es: 'Ella quiere estudiar en el exterior.', q: 'She wants ___ abroad.', frase: 'She wants to study abroad.', ok: 'to study', ops: { studying: 'Después de <b>want</b> va <b>to</b>.', 'to study': '<b>Want</b> y <b>to</b>.', study: 'Falta <b>to</b>: <b>want to study</b>.' } },
    },
    {
      punto: 'prep', titulo: 'Preposición y -ing', resumen: 'good at cooking',
      texto: ['Después de una <b>preposición</b> (<b>in</b>, <b>at</b>, <b>of</b>, <b>for</b>, <b>about</b>, <b>without</b>, <b>before</b>, <b>after</b>) el verbo va siempre con <b>-ing</b>.', '<b>I’m good at cooking.</b> <b>Thanks for coming!</b> <b>She left without saying goodbye.</b>'],
      frases: [['I’m good at cooking.', 'Soy bueno cocinando.'], ['Thanks for coming!', '¡Gracias por venir!'], ['She left without saying goodbye.', 'Se fue sin saludar.']],
      error: ['Thanks for come!', 'Thanks for coming!'],
      guiada: { es: 'Me interesa aprender japonés.', q: 'I’m interested in ___ Japanese.', frase: 'I’m interested in learning Japanese.', ok: 'learning', ops: { 'to learn': 'Después de <b>in</b> va -ing.', learning: 'Preposición y -ing.', learn: 'Después de <b>in</b> va -ing.' } },
    },
    {
      punto: 'sujeto', titulo: '-ing como sujeto', resumen: 'Swimming is good for you',
      texto: ['Cuando una actividad es el <b>sujeto</b> de la frase, en inglés va con <b>-ing</b>: <b>Swimming is good for you.</b>', 'En español usamos el infinitivo: «nadar es sano». En inglés, <b>To swim is good</b> es posible, pero suena formal y se usa poco.'],
      frases: [['Swimming is good for you.', 'Nadar es sano.'], ['Learning English takes time.', 'Aprender inglés lleva tiempo.'], ['Smoking is bad for your health.', 'Fumar hace mal a la salud.']],
      error: ['Swim is good for you.', 'Swimming is good for you.'],
      guiada: { es: 'Viajar es mi pasión.', q: '___ is my passion.', frase: 'Travelling is my passion.', ok: 'Travelling', ops: { Travel: 'Como actividad sujeto, con -ing: <b>Travelling</b>.', Travelling: 'Actividad como sujeto: -ing.', 'To traveling': 'Va solo con -ing: <b>Travelling</b>.' } },
    },
    {
      punto: 'like', titulo: 'Like, love, hate', resumen: 'I love dancing / I’d like to go',
      texto: ['<b>Like</b>, <b>love</b> y <b>hate</b> aceptan los dos, casi sin diferencia: <b>I love dancing</b> = <b>I love to dance</b>. En inglés británico se prefiere -ing.', 'Pero <b>would like</b> (me gustaría) va siempre con <b>to</b>: <b>I’d like to go</b>. Lo mismo <b>would love</b>.'],
      frases: [['I love dancing.', 'Me encanta bailar.'], ['She hates getting up early.', 'Odia levantarse temprano.'], ['I’d like to go to Iguazú.', 'Me gustaría ir a Iguazú.']],
      error: ['I’d like going to the cinema.', 'I’d like to go to the cinema.'],
      guiada: { es: 'Me gustaría hablar con el gerente.', q: 'I’d like ___ to the manager.', frase: 'I’d like to speak to the manager.', ok: 'to speak', ops: { speaking: 'Con <b>would like</b> va <b>to</b>.', 'to speak': '<b>Would like</b> y <b>to</b>.', speak: 'Falta <b>to</b>.' } },
    },
    {
      punto: 'truco', titulo: 'Una ayuda para recordar', resumen: 'to mira adelante',
      texto: ['No es una regla, pero ayuda: muchos verbos con <b>to</b> miran hacia <b>algo que todavía no pasó</b> (<b>want</b>, <b>hope</b>, <b>plan</b>, <b>decide</b>, <b>promise</b>).', 'Muchos con <b>-ing</b> hablan de <b>la actividad en sí</b> (<b>enjoy</b>, <b>finish</b>, <b>avoid</b>, <b>keep</b>). Ante la duda, buscá el verbo en un diccionario como Cambridge.'],
      frases: [['I plan to start a course.', 'Planeo empezar un curso.'], ['I keep forgetting her name.', 'Me olvido una y otra vez de su nombre.'], ['He promised to call me.', 'Prometió llamarme.']],
      error: ['He promised calling me.', 'He promised to call me.'],
      guiada: { es: 'Evito manejar de noche.', q: 'I avoid ___ at night.', frase: 'I avoid driving at night.', ok: 'driving', ops: { 'to drive': 'Después de <b>avoid</b> va -ing.', driving: '<b>Avoid</b> y -ing.', drive: 'Después de <b>avoid</b> va -ing.' } },
    },
  ],
  dialogo: {
    titulo: 'Planes de año nuevo', texto: 'Dani y Lu charlan sobre lo que quieren hacer el año que viene.',
    lineas: [
      ['Dani', 'Next year I want to learn Italian.', 'El año que viene quiero aprender italiano.', 'to'],
      ['Lu', 'Nice! I’m interested in learning to cook.', '¡Bien! A mí me interesa aprender a cocinar.', 'prep'],
      ['Dani', 'But you already enjoy cooking!', '¡Pero si ya te encanta cocinar!', 'ing'],
      ['Lu', 'Yes, but cooking for ten people is hard.', 'Sí, pero cocinar para diez personas es difícil.', 'sujeto'],
      ['Dani', 'I’d like to try your food one day.', 'Me gustaría probar tu comida algún día.', 'like'],
      ['Lu', 'Deal! I promise to invite you.', '¡Trato hecho! Prometo invitarte.', 'truco'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'g1', punto: 'ing', tipo: 'elegir', es: 'Disfruto mirar películas.', q: 'I enjoy ___ films.', ops: ['watching', 'to watch', 'watch'], ok: ['watching'], frase: 'I enjoy watching films.', porque: '<b>Enjoy</b> y -ing.' },
    { id: 'g2', punto: 'ing', tipo: 'escribir', es: 'Terminé de limpiar la cocina.', q: 'I finished ___ the kitchen.', ok: ['cleaning'], errs: { 'to clean': 'Después de <b>finish</b> va -ing.', clean: 'Después de <b>finish</b> va -ing.' }, frase: 'I finished cleaning the kitchen.', porque: '<b>Finish</b> y -ing.' },
    { id: 'g3', punto: 'ing', tipo: 'ordenar', es: '¿Te molesta esperar un minuto?', ok: ['Do you mind waiting a minute?'], frase: 'Do you mind waiting a minute?', porque: '<b>Mind</b> y -ing.' },
    { id: 'g4', punto: 'ing', tipo: 'escribir', es: 'Él siguió hablando.', q: 'He kept ___.', ok: ['talking', 'speaking'], errs: { 'to talk': 'Después de <b>keep</b> va -ing.', talk: 'Después de <b>keep</b> va -ing.' }, frase: 'He kept talking.', porque: '<b>Keep</b> y -ing.' },
    { id: 'g5', punto: 'ing', tipo: 'elegir', es: 'Extraño vivir cerca del mar.', q: '', ops: ['I miss living by the sea.', 'I miss to live by the sea.', 'I miss live by the sea.'], ok: ['I miss living by the sea.'], frase: 'I miss living by the sea.', porque: '<b>Miss</b> y -ing.' },
    { id: 'g6', punto: 'ing', tipo: 'elegir', es: '¿Cuál de estos verbos lleva -ing?', q: '', ops: ['avoid', 'want', 'decide'], ok: ['avoid'], frase: 'avoid eating', porque: '<b>Avoid</b> y -ing.' },

    { id: 't1', punto: 'to', tipo: 'elegir', es: 'Quiero viajar.', q: 'I want ___.', ops: ['to travel', 'travelling', 'travel'], ok: ['to travel'], frase: 'I want to travel.', porque: '<b>Want</b> y <b>to</b>.' },
    { id: 't2', punto: 'to', tipo: 'escribir', es: 'Decidimos tomar un taxi.', q: 'We decided ___ a taxi.', ok: ['to take', 'to get'], errs: { taking: 'Después de <b>decide</b> va <b>to</b>.', take: 'Falta <b>to</b>.' }, frase: 'We decided to take a taxi.', porque: '<b>Decide</b> y <b>to</b>.' },
    { id: 't3', punto: 'to', tipo: 'ordenar', es: 'Espero verte pronto.', ok: ['I hope to see you soon.'], frase: 'I hope to see you soon.', porque: '<b>Hope</b> y <b>to</b>.' },
    { id: 't4', punto: 'to', tipo: 'escribir', es: 'Ella quiere estudiar en el exterior.', q: 'She wants ___ abroad.', ok: ['to study'], errs: { studying: 'Después de <b>want</b> va <b>to</b>.', study: 'Falta <b>to</b>.' }, frase: 'She wants to study abroad.', porque: '<b>Want</b> y <b>to</b>.' },
    { id: 't5', punto: 'to', tipo: 'elegir', es: 'Necesito hablar con vos.', q: '', ops: ['I need to talk to you.', 'I need talking to you.', 'I need talk to you.'], ok: ['I need to talk to you.'], frase: 'I need to talk to you.', porque: '<b>Need</b> y <b>to</b>.' },
    { id: 't6', punto: 'to', tipo: 'escribir', es: 'Aprendí a nadar a los cinco años.', q: 'I learned ___ when I was five.', ok: ['to swim'], errs: { swimming: 'Después de <b>learn</b> va <b>to</b>.', swim: 'Falta <b>to</b>.' }, frase: 'I learned to swim when I was five.', porque: '<b>Learn</b> y <b>to</b>.' },

    { id: 'p1', punto: 'prep', tipo: 'elegir', es: 'Soy bueno cocinando.', q: 'I’m good at ___.', ops: ['cooking', 'to cook', 'cook'], ok: ['cooking'], frase: 'I’m good at cooking.', porque: 'Después de <b>at</b>: -ing.' },
    { id: 'p2', punto: 'prep', tipo: 'escribir', es: '¡Gracias por venir!', q: 'Thanks for ___!', ok: ['coming'], errs: { come: 'Después de <b>for</b>: -ing.', 'to come': 'Después de <b>for</b>: -ing.', comming: 'Con una sola m: <b>coming</b>.' }, frase: 'Thanks for coming!', porque: '<b>For</b> y -ing.' },
    { id: 'p3', punto: 'prep', tipo: 'ordenar', es: 'Se fue sin saludar.', ok: ['She left without saying goodbye.'], frase: 'She left without saying goodbye.', porque: '<b>Without</b> y -ing.' },
    { id: 'p4', punto: 'prep', tipo: 'escribir', es: 'Me interesa aprender japonés.', q: 'I’m interested in ___ Japanese.', ok: ['learning', 'studying'], errs: { 'to learn': 'Después de <b>in</b>: -ing.', learn: 'Después de <b>in</b>: -ing.' }, frase: 'I’m interested in learning Japanese.', porque: '<b>In</b> y -ing.' },
    { id: 'p5', punto: 'prep', tipo: 'elegir', es: 'Lavate las manos antes de comer.', q: 'Wash your hands before ___.', ops: ['eating', 'to eat', 'eat'], ok: ['eating'], frase: 'Wash your hands before eating.', porque: '<b>Before</b> y -ing.' },
    { id: 'p6', punto: 'prep', tipo: 'elegir', es: 'Estoy pensando en cambiar de trabajo.', q: 'I’m thinking about ___ jobs.', ops: ['changing', 'to change', 'change'], ok: ['changing'], frase: 'I’m thinking about changing jobs.', porque: '<b>About</b> y -ing.' },

    { id: 's1', punto: 'sujeto', tipo: 'elegir', es: 'Nadar es sano.', q: '', ops: ['Swimming is good for you.', 'Swim is good for you.', 'To swimming is good for you.'], ok: ['Swimming is good for you.'], frase: 'Swimming is good for you.', porque: 'Actividad sujeto: -ing.' },
    { id: 's2', punto: 'sujeto', tipo: 'escribir', es: 'Aprender inglés lleva tiempo.', q: '___ English takes time.', ok: ['Learning', 'To learn'], errs: { Learn: 'Como sujeto, con -ing.' }, frase: 'Learning English takes time.', porque: '<b>Learning</b> como sujeto. <b>To learn</b> también es correcto, pero más formal.' },
    { id: 's3', punto: 'sujeto', tipo: 'ordenar', es: 'Fumar hace mal a la salud.', ok: ['Smoking is bad for your health.'], frase: 'Smoking is bad for your health.', porque: '<b>Smoking</b> como sujeto.' },
    { id: 's4', punto: 'sujeto', tipo: 'escribir', es: 'Viajar es mi pasión.', q: '___ is my passion.', ok: ['Travelling', 'Traveling'], errs: { Travel: 'Como actividad sujeto, con -ing.' }, frase: 'Travelling is my passion.', porque: 'Actividad como sujeto.' },
    { id: 's5', punto: 'sujeto', tipo: 'elegir', es: 'Correr a la mañana me da energía.', q: '___ in the morning gives me energy.', ops: ['Running', 'Run', 'Runing'], ok: ['Running'], frase: 'Running in the morning gives me energy.', porque: '<b>Run</b> → <b>running</b>, con doble n.' },
    { id: 's6', punto: 'sujeto', tipo: 'elegir', es: '¿Cómo va una actividad cuando es el sujeto?', q: '', ops: ['con -ing', 'con to', 'sin cambios'], ok: ['con -ing'], frase: 'Swimming is good for you.', porque: 'En español usamos infinitivo; en inglés, -ing.' },

    { id: 'l1', punto: 'like', tipo: 'elegir', es: 'Me gustaría ir al cine.', q: 'I’d like ___ to the cinema.', ops: ['to go', 'going', 'go'], ok: ['to go'], frase: 'I’d like to go to the cinema.', porque: '<b>Would like</b> y <b>to</b>.' },
    { id: 'l2', punto: 'like', tipo: 'escribir', es: 'Me encanta bailar.', q: 'I love ___.', ok: ['dancing', 'to dance'], errs: { dance: 'Va con -ing o con <b>to</b>.' }, frase: 'I love dancing.', porque: '<b>Love</b> acepta los dos.' },
    { id: 'l3', punto: 'like', tipo: 'ordenar', es: 'Odia levantarse temprano.', ok: ['She hates getting up early.'], frase: 'She hates getting up early.', porque: '<b>Hate</b> y -ing.' },
    { id: 'l4', punto: 'like', tipo: 'escribir', es: 'Me gustaría hablar con el gerente.', q: 'I’d like ___ to the manager.', ok: ['to speak', 'to talk'], errs: { speaking: 'Con <b>would like</b> va <b>to</b>.', speak: 'Falta <b>to</b>.' }, frase: 'I’d like to speak to the manager.', porque: '<b>Would like</b> y <b>to</b>.' },
    { id: 'l5', punto: 'like', tipo: 'elegir', es: '¿«I love dancing» y «I love to dance» dicen lo mismo?', q: '', ops: ['Sí, casi lo mismo.', 'No, una es pasado.', 'Solo una es correcta.'], ok: ['Sí, casi lo mismo.'], frase: 'I love dancing.', porque: '<b>Love</b> acepta los dos.' },
    { id: 'l6', punto: 'like', tipo: 'elegir', es: '¿Te gustaría venir?', q: 'Would you like ___?', ops: ['to come', 'coming', 'come'], ok: ['to come'], frase: 'Would you like to come?', porque: '<b>Would like</b> y <b>to</b>.' },

    { id: 'k1', punto: 'truco', tipo: 'elegir', es: 'Prometió llamarme.', q: 'He promised ___ me.', ops: ['to call', 'calling', 'call'], ok: ['to call'], frase: 'He promised to call me.', porque: '<b>Promise</b> y <b>to</b>.' },
    { id: 'k2', punto: 'truco', tipo: 'escribir', es: 'Evito manejar de noche.', q: 'I avoid ___ at night.', ok: ['driving'], errs: { 'to drive': 'Después de <b>avoid</b> va -ing.', drive: 'Después de <b>avoid</b> va -ing.' }, frase: 'I avoid driving at night.', porque: '<b>Avoid</b> y -ing.' },
    { id: 'k3', punto: 'truco', tipo: 'ordenar', es: 'Planeo empezar un curso.', ok: ['I plan to start a course.'], frase: 'I plan to start a course.', porque: '<b>Plan</b> y <b>to</b>.' },
    { id: 'k4', punto: 'truco', tipo: 'escribir', es: 'Me olvido una y otra vez de su nombre.', q: 'I keep ___ her name.', ok: ['forgetting'], errs: { 'to forget': 'Después de <b>keep</b> va -ing.', forgeting: 'Se dobla la t: <b>forgetting</b>.' }, frase: 'I keep forgetting her name.', porque: '<b>Keep</b> y -ing.' },
    { id: 'k5', punto: 'truco', tipo: 'elegir', es: 'Ella sugirió ir a la playa.', q: 'She suggested ___ to the beach.', ops: ['going', 'to go', 'go'], ok: ['going'], frase: 'She suggested going to the beach.', porque: '<b>Suggest</b> y -ing.' },
    { id: 'k6', punto: 'truco', tipo: 'escribir', es: 'No te olvides de cerrar la puerta.', q: 'Don’t forget ___ the door.', ok: ['to close', 'to lock', 'to shut'], errs: { closing: 'Para algo que tenés que hacer, <b>forget to</b>.', close: 'Falta <b>to</b>.' }, frase: 'Don’t forget to close the door.', porque: '<b>Forget to</b>: algo por hacer.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá algo que disfrutás y algo que querés aprender.', modelo: 'I enjoy walking in the park, and I want to learn to play chess.', trad: 'Disfruto caminar en el parque y quiero aprender a jugar al ajedrez.', mirar: ['Enjoy con -ing.', 'Want con to.'] },
    { id: 'w2', es: 'Contá algo en lo que sos bueno.', modelo: 'I’m good at organising things.', trad: 'Soy bueno organizando cosas.', mirar: ['Preposición y -ing.'] },
    { id: 'w3', es: 'Contá algo que te gustaría hacer este año.', modelo: 'I’d like to visit Iguazú this year.', trad: 'Este año me gustaría visitar Iguazú.', mirar: ['Would like con to.'] },
  ],
  pron: `a:a about:abáut abroad:abród already:olrédi and:and at:at avoid:avóid bad:bad beach:bíich before:bifór bread:bred but:bat by:bái call:col changing:chéinyin chess:ches cinema:sínema cleaning:klíinin close:klóus come:cam coming:káming
cook:cuk cooking:cúking course:cors dancing:dánsin day:déi deal:diil decide:disáid decided:disáidid do:du don't:dóunt door:dor driving:dráiving early:érli eating:íiting energy:éneryi english:ínglish enjoy:inyói films:films finish:fínish
finished:fínisht five:fáiv food:fud for:for forget:forguét forgetting:forguétin getting:guétin gives:guivs go:góu going:góuing good:gud goodbye:gudbái hands:jands hard:jard hates:jéits he:ji health:jelz her:jer hope:jóup i:ái i'd:áid
i'm:áim iguazú:iguasú in:in interested:íntrestid invite:inváit is:is italian:itálian japanese:yapanís jobs:dyobs keep:kiip kept:kept kitchen:kíchen learn:lern learned:lernd learning:lérnin left:left like:láik living:líving love:lav
make:méik manager:mánayer me:mi mind:máind minute:mínit miss:mis morning:mórning my:mái name:néim need:níid next:nekst nice:náis night:náit one:uán organising:órganaisin park:park passion:páshon people:píipol plan:plan play:pléi promise:prómis
promised:prómist running:ráning saying:séiin sea:sii see:síi seeing:síin she:shi six:siks smoking:smóukin soon:sun speak:spíik start:start stay:stéi study:stádi suggested:sayéstid swim:suím swimming:suíming take:téik takes:téiks talk:tok
talking:tókin taxi:táksi ten:ten thanks:zanks the:de things:zings thinking:zínkin this:dis time:táim to:tu travel:trável travelling:trávelin try:trái trying:tráiin up:ap visit:vísit waiting:uéiting walking:uóking want:uánt wants:uónts
was:uós wash:uósh watching:uóching we:ui when:uén without:uidáut work:uérk working:uérking would:uud year:íer yes:ies you:iu your:ior`,
};
