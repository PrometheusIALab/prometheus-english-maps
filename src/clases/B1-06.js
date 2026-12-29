// Clase «formas de futuro». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B1-06 (oskarko, CC BY 4.0).
export default {
  id: 'B1-06',
  titulo: 'Will, going to o -ing: el futuro', corto: 'formas de futuro',
  bajada: 'Vas a poder elegir el futuro que va: lo que decidís ahora, lo que ya planeaste y lo que ya está arreglado.',
  centro: { en: 'I’m meeting Ana at six. I’m going to tell her the news. Don’t worry, I’ll call you later.', es: 'A las seis me encuentro con Ana. Le voy a contar la noticia. Tranquilo, después te llamo.', texto: 'El inglés tiene tres futuros muy usados: <b>will</b> (lo decidís ahora o lo prometés), <b>going to</b> (ya lo pensaste) y el <b>present continuous</b> (ya está arreglado, con hora o lugar).' },
  ramas: [
    {
      punto: 'ahora', titulo: 'Will: decido ahora', resumen: 'I’ll close the window',
      texto: ['<b>Will</b> más el verbo en forma base, sin <b>to</b>, sirve para lo que <b>decidís en el momento</b>: <b>It’s cold. I’ll close the window.</b>', 'También para ofrecerte: <b>I’ll help you!</b> Al hablar casi siempre se contrae: <b>I’ll</b>, <b>you’ll</b>, <b>she’ll</b>.'],
      frases: [['It’s cold. I’ll close the window.', 'Hace frío. Cierro la ventana.'], ['The phone’s ringing. I’ll get it!', 'Suena el teléfono. ¡Yo atiendo!'], ['Those bags look heavy. I’ll help you.', 'Esas bolsas parecen pesadas. Te ayudo.']],
      error: ['I will to call you later.', 'I’ll call you later.'],
      guiada: { es: 'Llaman a la puerta. ¡Yo abro!', q: 'Someone’s at the door. ___ get it!', frase: 'Someone’s at the door. I’ll get it!', ok: 'I’ll', ops: { 'I’m going to': 'Lo decidís en el momento: <b>will</b>, <b>I’ll</b>.', 'I’ll': 'Decisión del momento: <b>I’ll</b>.', 'I’ll to': 'Después de <b>will</b> no va <b>to</b>.' } },
    },
    {
      punto: 'promesa', titulo: 'Will: promesas y opiniones', resumen: 'I’ll call you, I think it’ll rain',
      texto: ['<b>Will</b> también sirve para <b>prometer</b> (<b>I’ll call you tonight</b>) y para pedir algo: <b>Will you help me?</b>', 'Y para predecir lo que <b>opinás</b>, muchas veces con <b>I think</b>, <b>probably</b> o <b>I’m sure</b>: <b>I think it’ll rain tomorrow</b>.'],
      frases: [['I promise I’ll call you tonight.', 'Te prometo que esta noche te llamo.'], ['I think Argentina will win.', 'Creo que Argentina va a ganar.'], ['Will you help me with this box?', '¿Me ayudás con esta caja?']],
      error: ['I promise I call you.', 'I promise I’ll call you.'],
      guiada: { es: 'Creo que te va a gustar.', q: 'I think ___ it.', frase: 'I think you’ll like it.', ok: 'you’ll like', ops: { 'you’ll like': 'Opinión sobre el futuro: <b>will</b>.', 'you’re liking': '<b>Like</b> no va con -ing. Opinión: <b>you’ll like</b>.', 'you are like': 'Va <b>will</b>: <b>you’ll like</b>.' } },
    },
    {
      punto: 'plan', titulo: 'Going to: ya lo pensé', resumen: 'I’m going to study medicine',
      texto: ['<b>Going to</b> es para algo que <b>ya decidiste antes</b> de hablar: <b>I’m going to study medicine</b>.', 'Compará: <b>I’ll buy some bread</b> (se me ocurre ahora) y <b>I’m going to buy a car</b> (ya lo venía pensando).'],
      frases: [['I’m going to study medicine.', 'Voy a estudiar medicina.'], ['We’re going to paint the kitchen this weekend.', 'Este fin de semana vamos a pintar la cocina.'], ['She’s going to learn Portuguese.', 'Ella va a aprender portugués.']],
      error: ['I’m going to studying.', 'I’m going to study.'],
      guiada: { es: 'Ya lo decidí: voy a dejar de fumar.', q: 'I’ve decided. ___ stop smoking.', frase: 'I’ve decided. I’m going to stop smoking.', ok: 'I’m going to', ops: { 'I’ll': 'Ya lo habías decidido: <b>going to</b>.', 'I’m going to': 'Plan ya decidido: <b>going to</b>.', 'I go to': 'Va <b>I’m going to</b>.' } },
    },
    {
      punto: 'pruebas', titulo: 'Going to: lo veo venir', resumen: 'It’s going to rain',
      texto: ['<b>Going to</b> también predice algo cuando <b>ves las pruebas ahora</b>: <b>Look at those clouds! It’s going to rain.</b>', 'Con <b>will</b> es una opinión. Con <b>going to</b>, algo que ya se ve venir.'],
      frases: [['Look at those clouds! It’s going to rain.', '¡Mirá esas nubes! Va a llover.'], ['Look out! You’re going to fall!', '¡Cuidado! ¡Te vas a caer!'], ['We’re late. We’re going to miss the bus.', 'Estamos tarde. Vamos a perder el colectivo.']],
      error: ['Look at the sky! It will rain.', 'Look at the sky! It’s going to rain.'],
      guiada: { es: '¡Cuidado! ¡Se te va a caer el vaso!', q: 'Careful! ___ drop the glass!', frase: 'Careful! You’re going to drop the glass!', ok: 'You’re going to', ops: { 'You’ll': 'Lo ves venir ahora: <b>going to</b>.', 'You’re going to': 'Hay pruebas: <b>going to</b>.', 'You drop': 'Es una predicción que se ve venir: <b>going to</b>.' } },
    },
    {
      punto: 'cita', titulo: 'Present continuous: citas', resumen: 'I’m meeting Ana at six',
      texto: ['Para algo <b>ya arreglado</b> con otras personas, con hora, lugar o pasaje, va el <b>present continuous</b>: <b>I’m meeting Ana at six</b>.', 'Es como nuestro «el viernes viajamos a Roma». Lleva casi siempre una palabra de tiempo: <b>tonight</b>, <b>on Friday</b>, <b>next week</b>.'],
      frases: [['I’m meeting Ana at six.', 'A las seis me encuentro con Ana.'], ['We’re flying to Rome on Friday.', 'El viernes volamos a Roma.'], ['What are you doing tonight?', '¿Qué hacés esta noche?']],
      error: ['I meet the dentist tomorrow at five.', 'I’m seeing the dentist tomorrow at five.'],
      guiada: { es: 'Mañana ceno con mis padres (ya está arreglado).', q: '___ dinner with my parents tomorrow.', frase: 'I’m having dinner with my parents tomorrow.', ok: 'I’m having', ops: { 'I’ll have': 'Ya está arreglado: present continuous.', 'I’m having': 'Cita fija: <b>I’m having</b>.', 'I have': 'Para algo arreglado, <b>I’m having</b>.' } },
    },
    {
      punto: 'negpreg', titulo: 'Negar y preguntar', resumen: 'won’t, Will you…?',
      texto: ['<b>Will not</b> se contrae <b>won’t</b>: <b>I won’t tell anyone</b>. Pregunta: <b>Will you…?</b> — <b>Yes, I will.</b> / <b>No, I won’t.</b>', 'Con <b>going to</b> se niega y pregunta con <b>be</b>: <b>I’m not going to…</b>, <b>Are you going to…?</b> — <b>No, I’m not.</b>'],
      frases: [['I promise I won’t tell anyone.', 'Te prometo que no le cuento a nadie.'], ['Will you be at home tonight? Yes, I will.', '¿Vas a estar en casa esta noche? Sí.'], ['Are you going to sell your car? No, I’m not.', '¿Vas a vender tu auto? No.']],
      error: ['I willn’t tell anyone.', 'I won’t tell anyone.'],
      guiada: { es: 'No te preocupes, no voy a llegar tarde.', q: 'Don’t worry, I ___ be late.', frase: 'Don’t worry, I won’t be late.', ok: 'won’t', ops: { 'willn’t': 'La contracción de <b>will not</b> es <b>won’t</b>.', 'won’t': 'Promesa negativa: <b>won’t</b>.', 'don’t': 'Es futuro: <b>won’t</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Planes de viernes', texto: 'Euge y Fede se cruzan a la salida del trabajo.',
    lineas: [
      ['Euge', 'What are you doing on Friday night?', '¿Qué hacés el viernes a la noche?', 'cita'],
      ['Fede', 'I’m going to stay at home. I’m very tired.', 'Me voy a quedar en casa. Estoy muy cansado.', 'plan'],
      ['Euge', 'We’re having a barbecue at my place. Come!', 'Hacemos un asado en casa. ¡Vení!', 'cita'],
      ['Fede', 'OK, maybe I’ll come for an hour. I’ll bring some drinks.', 'Bueno, capaz voy un rato. Llevo algo para tomar.', 'ahora'],
      ['Euge', 'Great! But look at the sky. It’s going to rain.', '¡Genial! Pero mirá el cielo. Va a llover.', 'pruebas'],
      ['Fede', 'Don’t worry. I think it’ll stop soon, and I won’t forget the drinks!', 'Tranqui. Creo que va a parar pronto, ¡y no me olvido de las bebidas!', 'negpreg'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'a1', punto: 'ahora', tipo: 'elegir', es: 'Hace frío. Cierro la ventana (lo decido ahora).', q: 'It’s cold. ___ close the window.', ops: ['I’ll', 'I’m going to', 'I close'], ok: ['I’ll'], frase: 'It’s cold. I’ll close the window.', porque: 'Decisión del momento: <b>will</b>.' },
    { id: 'a2', punto: 'ahora', tipo: 'escribir', es: 'Suena el teléfono. ¡Yo atiendo!', q: 'The phone’s ringing. I’ll ___ it!', ok: ['get', 'answer'], errs: { 'to get': 'Después de <b>will</b>, sin <b>to</b>.', getting: 'Después de <b>will</b>, la forma base.' }, frase: 'The phone’s ringing. I’ll get it!', porque: '<b>I’ll</b> y la forma base.' },
    { id: 'a3', punto: 'ahora', tipo: 'ordenar', es: 'Te ayudo.', ok: ['I’ll help you.'], frase: 'I’ll help you.', porque: 'Ofrecerse: <b>will</b>.' },
    { id: 'a4', punto: 'ahora', tipo: 'elegir', es: 'Después te llamo.', q: '', ops: ['I’ll call you later.', 'I will to call you later.', 'I’ll calling you later.'], ok: ['I’ll call you later.'], frase: 'I’ll call you later.', porque: '<b>Will</b> y la forma base, sin <b>to</b>.' },
    { id: 'a5', punto: 'ahora', tipo: 'escribir', es: 'No hay leche. Voy al súper (se te ocurre ahora).', q: 'There’s no milk. I ___ go to the supermarket.', ok: ['will'], errs: { 'am going to': 'Lo decidís en el momento: <b>will</b>.', 'go': 'Va <b>will</b>: <b>I will go</b>.' }, frase: 'There’s no milk. I will go to the supermarket.', porque: 'Decisión del momento: <b>will</b>. Al hablar, <b>I’ll</b>.' },
    { id: 'a6', punto: 'ahora', tipo: 'elegir', es: '¿Para qué sirve «will» en «I’ll help you»?', q: '', ops: ['Para ofrecerse en el momento.', 'Para un plan pensado hace días.', 'Para una cita con hora.'], ok: ['Para ofrecerse en el momento.'], frase: 'I’ll help you.', porque: 'Ofrecimiento: <b>will</b>.' },

    { id: 'p1', punto: 'promesa', tipo: 'elegir', es: 'Te prometo que esta noche te llamo.', q: 'I promise ___ you tonight.', ops: ['I’ll call', 'I calling', 'I’m call'], ok: ['I’ll call'], frase: 'I promise I’ll call you tonight.', porque: 'Promesa: <b>will</b>.' },
    { id: 'p2', punto: 'promesa', tipo: 'escribir', es: 'Creo que Argentina va a ganar.', q: 'I think Argentina ___ win.', ok: ['will'], errs: { 'is going to': 'Es una opinión: <b>will</b>.', wins: 'Va <b>will</b> y la forma base.' }, frase: 'I think Argentina will win.', porque: 'Opinión: <b>will</b>.' },
    { id: 'p3', punto: 'promesa', tipo: 'ordenar', es: '¿Me ayudás con esta caja?', ok: ['Will you help me with this box?'], frase: 'Will you help me with this box?', porque: 'Pedido: <b>Will you…?</b>' },
    { id: 'p4', punto: 'promesa', tipo: 'escribir', es: 'Creo que te va a gustar.', q: 'I think you’ll ___ it.', ok: ['like', 'love'], errs: { liking: 'Después de <b>will</b>, la forma base.', 'to like': 'Sin <b>to</b>.' }, frase: 'I think you’ll like it.', porque: '<b>You’ll like</b>.' },
    { id: 'p5', punto: 'promesa', tipo: 'elegir', es: 'Seguro que vas a aprobar.', q: 'I’m sure ___.', ops: ['you’ll pass', 'you passing', 'you’ll to pass'], ok: ['you’ll pass'], frase: 'I’m sure you’ll pass.', porque: '<b>I’m sure</b> y <b>will</b>.' },
    { id: 'p6', punto: 'promesa', tipo: 'elegir', es: '¿Cuál es una promesa?', q: '', ops: ['I’ll be there at nine.', 'I’m going to the gym now.', 'It’s raining.'], ok: ['I’ll be there at nine.'], frase: 'I’ll be there at nine.', porque: 'Prometer: <b>will</b>.' },

    { id: 'g1', punto: 'plan', tipo: 'elegir', es: 'Voy a estudiar medicina (ya lo decidí).', q: '___ study medicine.', ops: ['I’m going to', 'I’ll', 'I go to'], ok: ['I’m going to'], frase: 'I’m going to study medicine.', porque: 'Plan ya decidido: <b>going to</b>.' },
    { id: 'g2', punto: 'plan', tipo: 'escribir', es: 'Este fin de semana vamos a pintar la cocina.', q: 'We’re going to ___ the kitchen this weekend.', ok: ['paint'], errs: { painting: 'Después de <b>going to</b>, la forma base.', painted: 'Después de <b>going to</b>, la forma base.' }, frase: 'We’re going to paint the kitchen this weekend.', porque: '<b>Going to</b> y la forma base.' },
    { id: 'g3', punto: 'plan', tipo: 'ordenar', es: 'Ella va a aprender portugués.', ok: ['She’s going to learn Portuguese.'], frase: 'She’s going to learn Portuguese.', porque: '<b>She’s going to</b>.' },
    { id: 'g4', punto: 'plan', tipo: 'elegir', es: 'Ya lo decidí: voy a dejar de fumar.', q: '', ops: ['I’ve decided. I’m going to stop smoking.', 'I’ve decided. I’ll to stop smoking.', 'I’ve decided. I going to stop smoking.'], ok: ['I’ve decided. I’m going to stop smoking.'], frase: 'I’ve decided. I’m going to stop smoking.', porque: 'Plan decidido: <b>going to</b>.' },
    { id: 'g5', punto: 'plan', tipo: 'escribir', es: 'Van a mudarse en marzo.', q: 'They’re ___ to move in March.', ok: ['going'], errs: { go: 'Va <b>going to</b>.', gonna: '<b>Gonna</b> se dice al hablar, pero se escribe <b>going to</b>.' }, frase: 'They’re going to move in March.', porque: '<b>Going to</b>.' },
    { id: 'g6', punto: 'plan', tipo: 'elegir', es: '¿Cuál ya estaba pensado antes de hablar?', q: '', ops: ['I’m going to buy a car.', 'Oh, I’ll buy some bread.', 'OK, I’ll come.'], ok: ['I’m going to buy a car.'], frase: 'I’m going to buy a car.', porque: 'Plan previo: <b>going to</b>.' },

    { id: 'r1', punto: 'pruebas', tipo: 'elegir', es: '¡Mirá esas nubes! Va a llover.', q: 'Look at those clouds! ___ rain.', ops: ['It’s going to', 'It’ll to', 'It rains'], ok: ['It’s going to'], frase: 'Look at those clouds! It’s going to rain.', porque: 'Se ve venir: <b>going to</b>.' },
    { id: 'r2', punto: 'pruebas', tipo: 'escribir', es: '¡Cuidado! ¡Te vas a caer!', q: 'Look out! You’re going to ___!', ok: ['fall'], errs: { falling: 'Después de <b>going to</b>, la forma base.', fell: 'Después de <b>going to</b>, la forma base.' }, frase: 'Look out! You’re going to fall!', porque: '<b>Going to fall</b>.' },
    { id: 'r3', punto: 'pruebas', tipo: 'ordenar', es: 'Vamos a perder el colectivo.', ok: ['We’re going to miss the bus.'], frase: 'We’re going to miss the bus.', porque: 'Se ve venir: <b>going to</b>.' },
    { id: 'r4', punto: 'pruebas', tipo: 'elegir', es: '¡Cuidado! ¡Se te va a caer el vaso!', q: '', ops: ['Careful! You’re going to drop the glass!', 'Careful! You drop the glass!', 'Careful! You’re going drop the glass!'], ok: ['Careful! You’re going to drop the glass!'], frase: 'Careful! You’re going to drop the glass!', porque: '<b>Going to</b> con pruebas.' },
    { id: 'r5', punto: 'pruebas', tipo: 'escribir', es: 'Está embarazada. Va a tener un bebé.', q: 'She’s pregnant. She’s ___ to have a baby.', ok: ['going'], errs: { go: 'Va <b>going to</b>.' }, frase: 'She’s pregnant. She’s going to have a baby.', porque: 'Hay pruebas: <b>going to</b>.' },
    { id: 'r6', punto: 'pruebas', tipo: 'elegir', es: '¿Cuál es una opinión y no algo que se ve venir?', q: '', ops: ['I think it’ll be sunny next week.', 'Look! It’s going to rain.', 'He’s going to fall!'], ok: ['I think it’ll be sunny next week.'], frase: 'I think it’ll be sunny next week.', porque: 'Opinión: <b>will</b>.' },

    { id: 'c1', punto: 'cita', tipo: 'elegir', es: 'A las seis me encuentro con Ana (ya quedamos).', q: '', ops: ['I’m meeting Ana at six.', 'I meet Ana at six tomorrow.', 'I’ll meeting Ana at six.'], ok: ['I’m meeting Ana at six.'], frase: 'I’m meeting Ana at six.', porque: 'Cita arreglada: present continuous.' },
    { id: 'c2', punto: 'cita', tipo: 'escribir', es: 'El viernes volamos a Roma.', q: 'We’re ___ to Rome on Friday.', ok: ['flying', 'going'], errs: { fly: 'Present continuous: <b>flying</b>.', flyng: 'Se escribe <b>flying</b>.' }, frase: 'We’re flying to Rome on Friday.', porque: 'Viaje con pasaje: <b>we’re flying</b>.' },
    { id: 'c3', punto: 'cita', tipo: 'ordenar', es: '¿Qué hacés esta noche?', ok: ['What are you doing tonight?'], frase: 'What are you doing tonight?', porque: 'Planes arreglados: present continuous.' },
    { id: 'c4', punto: 'cita', tipo: 'escribir', es: 'Mañana ceno con mis padres (ya está arreglado).', q: 'I’m ___ dinner with my parents tomorrow.', ok: ['having', 'eating'], errs: { have: 'Present continuous: <b>having</b>.', haveing: 'La e se va: <b>having</b>.' }, frase: 'I’m having dinner with my parents tomorrow.', porque: '<b>I’m having</b>.' },
    { id: 'c5', punto: 'cita', tipo: 'elegir', es: 'Mañana a las cinco voy al dentista (tengo turno).', q: '', ops: ['I’m seeing the dentist tomorrow at five.', 'I see the dentist tomorrow at five.', 'I’ll seeing the dentist at five.'], ok: ['I’m seeing the dentist tomorrow at five.'], frase: 'I’m seeing the dentist tomorrow at five.', porque: 'Turno fijo: present continuous.' },
    { id: 'c6', punto: 'cita', tipo: 'elegir', es: '¿Cuándo va el present continuous para el futuro?', q: '', ops: ['Para algo ya arreglado, con hora o lugar.', 'Para una decisión del momento.', 'Para una opinión.'], ok: ['Para algo ya arreglado, con hora o lugar.'], frase: 'I’m meeting Ana at six.', porque: 'Citas y planes fijos.' },

    { id: 'n1', punto: 'negpreg', tipo: 'elegir', es: 'Te prometo que no le cuento a nadie.', q: 'I promise I ___ tell anyone.', ops: ['won’t', 'willn’t', 'don’t'], ok: ['won’t'], frase: 'I promise I won’t tell anyone.', porque: '<b>Will not</b> → <b>won’t</b>.' },
    { id: 'n2', punto: 'negpreg', tipo: 'escribir', es: 'No te preocupes, no voy a llegar tarde.', q: 'Don’t worry, I ___ be late.', ok: ['won’t', 'will not'], errs: { 'willn’t': 'La contracción es <b>won’t</b>.', 'don’t': 'Es futuro: <b>won’t</b>.' }, casi: { "wont": 'Casi: lleva apóstrofo, <b>won’t</b>.' }, frase: 'Don’t worry, I won’t be late.', porque: '<b>Won’t</b>.' },
    { id: 'n3', punto: 'negpreg', tipo: 'ordenar', es: '¿Vas a vender tu auto?', ok: ['Are you going to sell your car?'], frase: 'Are you going to sell your car?', porque: '<b>Are you going to…?</b>' },
    { id: 'n4', punto: 'negpreg', tipo: 'elegir', es: '¿Vas a estar en casa esta noche? Sí.', q: 'Will you be at home tonight? ___', ops: ['Yes, I will.', 'Yes, I’ll.', 'Yes, I am.'], ok: ['Yes, I will.'], frase: 'Will you be at home tonight? Yes, I will.', porque: 'En la respuesta corta no se contrae: <b>I will</b>.' },
    { id: 'n5', punto: 'negpreg', tipo: 'escribir', es: '¿Vas a vender tu auto? No.', q: 'Are you going to sell your car? No, I’m ___.', ok: ['not'], errs: { 'won’t': 'La pregunta es con <b>are</b>: <b>No, I’m not</b>.', 'don’t': 'Va <b>No, I’m not</b>.' }, frase: 'Are you going to sell your car? No, I’m not.', porque: '<b>No, I’m not</b>.' },
    { id: 'n6', punto: 'negpreg', tipo: 'elegir', es: 'No vamos a ir a la fiesta (ya lo decidimos).', q: '', ops: ['We aren’t going to go to the party.', 'We don’t going to the party.', 'We willn’t go to the party.'], ok: ['We aren’t going to go to the party.'], frase: 'We aren’t going to go to the party.', porque: 'Plan negativo: <b>aren’t going to</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá un plan que ya tenés decidido para este año.', modelo: 'I’m going to take an English course this year.', trad: 'Este año voy a hacer un curso de inglés.', mirar: ['Going to y la forma base.'] },
    { id: 'w2', es: 'Contá algo que ya tenés arreglado para esta semana.', modelo: 'I’m having lunch with my sister on Thursday.', trad: 'El jueves almuerzo con mi hermana.', mirar: ['Present continuous con día u hora.'] },
    { id: 'w3', es: 'Prometé algo.', modelo: 'I’ll send you the report tomorrow, I promise.', trad: 'Mañana te mando el informe, te lo prometo.', mirar: ['Will sin to.'] },
  ],
  pron: `a:a an:an ana:ána and:and anyone:éniuan are:ar aren't:árent argentina:aryentína at:at baby:béibi bags:bags barbecue:bárbikiu be:bi box:boks bring:bring bus:bas but:bat buy:bái call:col car:car careful:kérful close:klóus clouds:cláuds
cold:cóuld come:cam course:cors decided:disáidid dentist:déntist dinner:díner doing:dúing don't:dóunt door:dor drinks:drinks drop:drop english:ínglish fall:fol five:fáiv flying:fláiin for:for forget:forguét friday:fráidei get:guet
glass:glas go:góu going:góuing great:gréit have:jav having:jáving heavy:jévi help:jelp her:jer home:jóum hour:áuer i:ái i'll:áil i'm:áim i've:áiv in:in it:it it'll:ítel it's:its kitchen:kíchen late:léit later:léiter learn:lern like:láik
look:luk lunch:lanch march:march maybe:méibi me:mi medicine:médisin meeting:míiting milk:milk miss:mis move:muv my:mái news:nius next:nekst night:náit nine:náin no:nóu not:not ok:oukéi on:on out:áut paint:péint parents:pérents party:párti
pass:pas phone's:fóuns place:pléis portuguese:porchuguís pregnant:prégnant promise:prómis rain:réin report:ripórt ringing:rínguin rome:róum seeing:síin sell:sel send:send she's:shis sister:síster six:siks sky:skái smoking:smóukin some:sam
someone's:sámuans soon:sun stay:stéi stop:stop study:stádi sunny:sáni supermarket:súpermarket sure:shur take:téik tell:tel the:de there:der there's:ders they're:dér think:zink this:dis those:dóus thursday:térsdei tired:táierd to:tu
tomorrow:tumórou tonight:tunáit very:véri we:ui we're:uír week:uíik weekend:uíikend what:uát will:uíl win:uín window:uíndou with:uid won't:uóunt worry:uóri year:íer yes:ies you:iu you'll:iul you're:iór your:ior`,
};
