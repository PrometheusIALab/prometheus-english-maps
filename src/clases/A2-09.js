// Clase «going to». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A2-09 (oskarko, CC BY 4.0).
export default {
  id: 'A2-09',
  titulo: 'I’m going to: planes y predicciones', corto: 'going to',
  bajada: 'Vas a poder contar lo que pensás hacer y decir lo que se ve que va a pasar.',
  centro: { en: 'I’m going to call the bank tomorrow.', es: 'Mañana voy a llamar al banco.', texto: '<b>Going to</b> es el «voy a» del español. Lleva <b>am</b>, <b>is</b> o <b>are</b> adelante y el verbo en forma base después.' },
  ramas: [
    {
      punto: 'formas', titulo: 'Am, is, are + going to', resumen: 'I’m going to work',
      texto: ['Se arma con <b>am</b>, <b>is</b> o <b>are</b>, después <b>going to</b> y el verbo en forma base: <b>I’m going to work</b>, <b>She’s going to travel</b>.', 'El verbo va limpio: sin -s, sin -ing y sin <b>to</b> de más. <b>She’s going to works</b> está mal.'],
      cabezas: ['Persona', 'Se dice', 'Español'],
      tabla: [['I', 'I’m going to', 'voy a'], ['you', 'you’re going to', 'vas a'], ['he, she', 'she’s going to', 'va a'], ['we', 'we’re going to', 'vamos a'], ['they', 'they’re going to', 'van a']],
      frases: [['I’m going to call my mum.', 'Voy a llamar a mi mamá.'], ['She’s going to start a new job.', 'Va a empezar un trabajo nuevo.'], ['They’re going to buy a car.', 'Van a comprar un auto.']],
      error: ['He going to come.', 'He’s going to come.'],
      guiada: { es: 'Vamos a cocinar.', q: 'We ___ cook.', frase: 'We’re going to cook.', ok: 'are going to', ops: { 'going to': 'Falta <b>are</b>: <b>We’re going to</b>.', 'are going to': '<b>We</b> va con <b>are</b>, después <b>going to</b> y el verbo.', 'is going to': '<b>We</b> va con <b>are</b>.' } },
    },
    {
      punto: 'planes', titulo: 'Planes', resumen: 'Ya lo decidiste',
      texto: ['<b>Going to</b> sirve para lo que ya decidiste hacer: <b>I’m going to visit my grandma tomorrow</b>.', 'Suele ir con palabras de futuro: <b>tomorrow</b>, <b>tonight</b>, <b>next week</b>, <b>this weekend</b>, <b>soon</b>.'],
      cabezas: ['Inglés', 'Otro', 'Español'],
      tabla: [['tomorrow', 'tonight', 'mañana, esta noche'], ['next week', 'next year', 'semana, año que viene'], ['this weekend', 'soon', 'este finde, pronto']],
      frases: [['I’m going to visit my grandma tomorrow.', 'Mañana voy a visitar a mi abuela.'], ['We’re going to paint the house next month.', 'El mes que viene vamos a pintar la casa.'], ['He’s going to study English this year.', 'Este año va a estudiar inglés.']],
      error: ['I go to travel next week.', 'I’m going to travel next week.'],
      guiada: { es: 'Este finde voy a descansar.', q: 'I’m going to ___ this weekend.', frase: 'I’m going to rest this weekend.', ok: 'rest', ops: { resting: 'Después de <b>going to</b>, el verbo sin -ing.', rest: 'Después de <b>going to</b>, la forma base.', rests: 'Después de <b>going to</b>, sin -s.' } },
    },
    {
      punto: 'prediccion', titulo: 'Lo que se ve venir', resumen: 'It’s going to rain',
      texto: ['También sirve para decir lo que va a pasar cuando hay algo que lo muestra: <b>Look at those clouds! It’s going to rain.</b>', 'Es como un detective: ves una pista y decís lo que viene. <b>Careful! You’re going to fall!</b>'],
      frases: [['Look at the clouds! It’s going to rain.', '¡Mirá las nubes! Va a llover.'], ['Careful! You’re going to fall!', '¡Cuidado! ¡Te vas a caer!'], ['The bus is full. We’re going to be late.', 'El colectivo está lleno. Vamos a llegar tarde.']],
      error: ['It will to rain.', 'It’s going to rain.'],
      guiada: { es: 'El vaso está en el borde: se va a caer.', q: 'The glass is on the edge. It’s ___ fall.', frase: 'The glass is on the edge. It’s going to fall.', ok: 'going to', ops: { going: 'Falta <b>to</b>: <b>going to fall</b>.', 'going to': 'Se ve venir: <b>it’s going to fall</b>.', 'go to': 'Es <b>going to</b>, con -ing.' } },
    },
    {
      punto: 'negar', titulo: 'Decir que no', resumen: 'I’m not going to',
      texto: ['Para negar va <b>not</b> después de <b>am</b>, <b>is</b> o <b>are</b>: <b>I’m not going to</b>, <b>she isn’t going to</b>, <b>they aren’t going to</b>.', 'No se usa <b>don’t</b>: <b>I don’t going to</b> está mal.'],
      frases: [['I’m not going to eat that!', '¡No voy a comer eso!'], ['Tom isn’t going to come.', 'Tom no va a venir.'], ['We aren’t going to watch TV tonight.', 'Esta noche no vamos a mirar tele.']],
      error: ['I don’t going to go.', 'I’m not going to go.'],
      guiada: { es: 'Ella no va a renunciar.', q: 'She ___ going to quit.', frase: 'She isn’t going to quit.', ok: 'isn’t', ops: { 'doesn’t': 'Con <b>going to</b> se niega con <b>be</b>: <b>isn’t</b>.', 'isn’t': '<b>Is</b> más <b>not</b>: <b>isn’t</b>.', 'aren’t': '<b>She</b> va con <b>is</b>: <b>isn’t</b>.' } },
    },
    {
      punto: 'pregunta', titulo: 'Preguntar', resumen: 'Are you going to…?',
      texto: ['En la pregunta, <b>am</b>, <b>is</b> o <b>are</b> pasan adelante del sujeto: <b>Are you going to come?</b>, <b>Is it going to snow?</b>', 'Con <b>what</b>, <b>where</b> o <b>when</b>, esa palabra va primero: <b>What are you going to do?</b>'],
      frases: [['Are you going to come tonight?', '¿Vas a venir esta noche?'], ['Is it going to snow?', '¿Va a nevar?'], ['What are you going to do this weekend?', '¿Qué vas a hacer este finde?']],
      error: ['You are going to come?', 'Are you going to come?'],
      guiada: { es: '¿Dónde van a vivir?', q: 'Where ___ going to live?', frase: 'Where are they going to live?', ok: 'are they', ops: { 'they are': 'En la pregunta, <b>are</b> va antes de <b>they</b>.', 'are they': '<b>Where</b>, <b>are</b>, el sujeto y <b>going to</b>.', 'do they': 'Con <b>going to</b> se pregunta con <b>be</b>, no con <b>do</b>.' } },
    },
    {
      punto: 'corta', titulo: 'Respuestas cortas', resumen: 'Yes, I am. No, it isn’t.',
      texto: ['Se contesta con <b>am</b>, <b>is</b> o <b>are</b>, sin repetir <b>going to</b>: <b>Yes, I am.</b> / <b>No, I’m not.</b>', 'Si te preguntan con <b>you</b>, contestás con <b>I</b>. En el sí no se acorta: <b>Yes, I am</b>, no <b>Yes, I’m</b>.'],
      frases: [['Are you going to come? Yes, I am.', '¿Vas a venir? Sí.'], ['Is it going to rain? No, it isn’t.', '¿Va a llover? No.'], ['Are they going to win? Yes, they are.', '¿Van a ganar? Sí.']],
      error: ['Yes, I’m.', 'Yes, I am.'],
      guiada: { es: '¿Él va a jugar? No.', q: 'Is he going to play? No, he ___.', frase: 'Is he going to play? No, he isn’t.', ok: 'isn’t', ops: { 'doesn’t': 'La pregunta es con <b>is</b>: <b>isn’t</b>.', 'isn’t': 'Se contesta con el mismo verbo: <b>isn’t</b>.', 'isn’t going': 'La respuesta corta no repite <b>going to</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Planes para el finde', texto: 'Romi y Juan hablan el viernes a la salida del trabajo.',
    lineas: [
      ['Romi', 'What are you going to do this weekend?', '¿Qué vas a hacer este finde?', 'pregunta'],
      ['Juan', 'I’m going to visit my parents in Tafí.', 'Voy a visitar a mis papás en Tafí.', 'planes'],
      ['Romi', 'You’re going to drive, right?', 'Vas a ir manejando, ¿no?', 'formas'],
      ['Juan', 'No, I’m not. My brother is going to take me.', 'No. Me va a llevar mi hermano.', 'corta'],
      ['Romi', 'Look at the sky. It’s going to rain.', 'Mirá el cielo. Va a llover.', 'prediccion'],
      ['Juan', 'Then we aren’t going to have an asado!', '¡Entonces no vamos a hacer asado!', 'negar'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'f1', punto: 'formas', tipo: 'elegir', es: 'Voy a llamar a mi mamá.', q: '___ call my mum.', ops: ['I’m going to', 'I going to', 'I am go to'], ok: ['I’m going to'], frase: 'I’m going to call my mum.', porque: '<b>I’m</b>, <b>going to</b> y el verbo.' },
    { id: 'f2', punto: 'formas', tipo: 'escribir', es: 'Ella va a viajar.', q: 'She’s going to ___.', ok: ['travel'], errs: { travels: 'Después de <b>going to</b>, sin -s.', travelling: 'Después de <b>going to</b>, sin -ing.', 'to travel': 'Ya hay un <b>to</b>: va solo <b>travel</b>.' }, casi: { traveling: 'Casi: después de <b>going to</b>, sin -ing.' }, frase: 'She’s going to travel.', porque: 'Después de <b>going to</b>, la forma base.' },
    { id: 'f3', punto: 'formas', tipo: 'ordenar', es: 'Van a comprar un auto.', ok: ['They are going to buy a car.'], frase: 'They are going to buy a car.', porque: '<b>They are going to</b> y el verbo.' },
    { id: 'f4', punto: 'formas', tipo: 'elegir', es: 'Él va a venir.', q: '', ops: ['He’s going to come.', 'He going to come.', 'He’s going to comes.'], ok: ['He’s going to come.'], frase: 'He’s going to come.', porque: 'Hace falta <b>is</b> (’s) y el verbo va sin -s.' },
    { id: 'f5', punto: 'formas', tipo: 'escribir', es: 'Vamos a cocinar.', q: 'We ___ going to cook.', ok: ['are'], errs: { is: '<b>We</b> va con <b>are</b>.', am: '<b>Am</b> va solo con <b>I</b>.', go: 'Va <b>are going to</b>.' }, frase: 'We are going to cook.', porque: '<b>We</b> va con <b>are</b>.' },
    { id: 'f6', punto: 'formas', tipo: 'elegir', es: '¿Qué va después de «going to»?', q: '', ops: ['el verbo en forma base', 'el verbo con -ing', 'el verbo con -s'], ok: ['el verbo en forma base'], frase: 'going to work', porque: 'El verbo va limpio: <b>going to work</b>.' },

    { id: 'p1', punto: 'planes', tipo: 'elegir', es: 'Mañana voy a visitar a mi abuela.', q: '', ops: ['I’m going to visit my grandma tomorrow.', 'I go to visit my grandma tomorrow.', 'I’m going visit my grandma tomorrow.'], ok: ['I’m going to visit my grandma tomorrow.'], frase: 'I’m going to visit my grandma tomorrow.', porque: '«Voy a» es <b>I’m going to</b>.' },
    { id: 'p2', punto: 'planes', tipo: 'escribir', es: 'El año que viene voy a estudiar.', q: 'I’m going to study ___ year.', ok: ['next'], errs: { 'the next': '<b>Next year</b>, sin <b>the</b>.', 'in next': 'Con <b>next</b> no va preposición.', last: '<b>Last</b> es «pasado». «Que viene» es <b>next</b>.' }, frase: 'I’m going to study next year.', porque: '«El año que viene» es <b>next year</b>.' },
    { id: 'p3', punto: 'planes', tipo: 'ordenar', es: 'Vamos a pintar la casa.', ok: ['We are going to paint the house.'], frase: 'We are going to paint the house.', porque: '<b>We are going to</b> y el verbo.' },
    { id: 'p4', punto: 'planes', tipo: 'elegir', es: 'Esta noche voy a mirar una serie.', q: 'I’m going to watch a series ___.', ops: ['tonight', 'at tonight', 'yesterday'], ok: ['tonight'], frase: 'I’m going to watch a series tonight.', porque: '<b>Tonight</b>, sin preposición.' },
    { id: 'p5', punto: 'planes', tipo: 'escribir', es: 'Él va a cambiar de trabajo pronto.', q: 'He’s going to change jobs ___.', ok: ['soon'], casi: { son: 'Casi: <b>son</b> es «hijo». «Pronto» es <b>soon</b>, con dos o.' }, errs: { early: '<b>Early</b> es «temprano». «Pronto» es <b>soon</b>.', fast: '<b>Fast</b> es «rápido». «Pronto» es <b>soon</b>.' }, frase: 'He’s going to change jobs soon.', porque: '«Pronto» es <b>soon</b>.' },
    { id: 'p6', punto: 'planes', tipo: 'elegir', es: '¿Cuál es un plan?', q: '', ops: ['I’m going to learn French.', 'I learned French.', 'I’m learning French now.'], ok: ['I’m going to learn French.'], frase: 'I’m going to learn French.', porque: 'Algo decidido para el futuro: <b>going to</b>.' },

    { id: 'r1', punto: 'prediccion', tipo: 'elegir', es: '¡Mirá las nubes! Va a llover.', q: 'Look at the clouds! It’s ___ rain.', ops: ['going to', 'go to', 'going'], ok: ['going to'], frase: 'Look at the clouds! It’s going to rain.', porque: 'Se ve venir: <b>going to</b>.' },
    { id: 'r2', punto: 'prediccion', tipo: 'escribir', es: '¡Cuidado! ¡Te vas a caer!', q: 'Careful! You’re going to ___!', ok: ['fall'], errs: { falling: 'Después de <b>going to</b>, sin -ing.', fell: '<b>Fell</b> es pasado.', falls: 'Sin -s.' }, frase: 'Careful! You’re going to fall!', porque: 'Después de <b>going to</b>, la forma base.' },
    { id: 'r3', punto: 'prediccion', tipo: 'ordenar', es: 'Vamos a llegar tarde.', ok: ['We are going to be late.'], frase: 'We are going to be late.', porque: '«Llegar tarde» es <b>be late</b>.' },
    { id: 'r4', punto: 'prediccion', tipo: 'elegir', es: 'Leo corre muy rápido. Va a ganar.', q: 'Leo is running very fast. ___ win.', ops: ['He’s going to', 'He going to', 'He goes to'], ok: ['He’s going to'], frase: 'Leo is running very fast. He’s going to win.', porque: 'Hay una pista: <b>he’s going to</b>.' },
    { id: 'r5', punto: 'prediccion', tipo: 'escribir', es: 'El cielo está negro: va a haber tormenta.', q: 'The sky is black. There’s going to ___ a storm.', ok: ['be'], errs: { is: 'Después de <b>going to</b>, la forma base: <b>be</b>.', have: '«Haber» es <b>there is</b>: en futuro, <b>there’s going to be</b>.', being: 'Sin -ing: <b>be</b>.' }, frase: 'The sky is black. There’s going to be a storm.', porque: '<b>There is</b> en futuro: <b>there’s going to be</b>.' },
    { id: 'r6', punto: 'prediccion', tipo: 'elegir', es: '¿Cuál es una predicción con pista?', q: '', ops: ['The bus is full. We’re going to be late.', 'We were late yesterday.', 'We are late every day.'], ok: ['The bus is full. We’re going to be late.'], frase: 'The bus is full. We’re going to be late.', porque: 'Hay una pista, el colectivo lleno, y se dice lo que viene.' },

    { id: 'n1', punto: 'negar', tipo: 'elegir', es: 'No voy a comer eso.', q: 'I ___ going to eat that.', ops: ['’m not', 'don’t', 'not'], ok: ['’m not'], frase: 'I’m not going to eat that.', porque: 'Se niega con <b>be</b>: <b>I’m not</b>.' },
    { id: 'n2', punto: 'negar', tipo: 'escribir', es: 'Tom no va a venir.', q: 'Tom ___ going to come.', ok: ['isn’t', 'is not'], errs: { 'doesn’t': 'Con <b>going to</b> se niega con <b>be</b>: <b>isn’t</b>.', 'aren’t': 'Tom es uno: <b>isn’t</b>.', 'not': 'Falta <b>is</b>: <b>isn’t</b>.' }, casi: { "is'nt": 'Casi: el apóstrofo va donde falta la o, <b>isn’t</b>.' }, frase: 'Tom isn’t going to come.', porque: '<b>Is</b> más <b>not</b>.' },
    { id: 'n3', punto: 'negar', tipo: 'ordenar', es: 'No vamos a mirar tele.', ok: ['We aren’t going to watch TV.', 'We are not going to watch TV.'], frase: 'We aren’t going to watch TV.', porque: '<b>Aren’t going to</b> y el verbo.' },
    { id: 'n4', punto: 'negar', tipo: 'elegir', es: 'No va a llover.', q: '', ops: ['It isn’t going to rain.', 'It doesn’t going to rain.', 'It isn’t going to rains.'], ok: ['It isn’t going to rain.'], frase: 'It isn’t going to rain.', porque: '<b>Isn’t going to</b> y la forma base.' },
    { id: 'n5', punto: 'negar', tipo: 'escribir', es: 'Ellos no van a ganar.', q: 'They ___ going to win.', ok: ['aren’t', 'are not'], errs: { 'don’t': 'Con <b>going to</b> se niega con <b>be</b>: <b>aren’t</b>.', 'isn’t': '<b>They</b> va con <b>are</b>: <b>aren’t</b>.' }, frase: 'They aren’t going to win.', porque: '<b>Are</b> más <b>not</b>.' },
    { id: 'n6', punto: 'negar', tipo: 'elegir', es: '¿Cuál está mal?', q: '', ops: ['I don’t going to go.', 'I’m not going to go.', 'She isn’t going to go.'], ok: ['I don’t going to go.'], frase: 'I’m not going to go.', porque: 'No se usa <b>don’t</b> con <b>going to</b>.' },

    { id: 'q1', punto: 'pregunta', tipo: 'elegir', es: '¿Vas a venir?', q: '___ going to come?', ops: ['Are you', 'Do you', 'You are'], ok: ['Are you'], frase: 'Are you going to come?', porque: '<b>Are</b> va antes de <b>you</b>.' },
    { id: 'q2', punto: 'pregunta', tipo: 'escribir', es: '¿Va a nevar?', q: '___ it going to snow?', ok: ['Is'], errs: { Does: 'Con <b>going to</b> se pregunta con <b>be</b>: <b>Is</b>.', Are: '<b>It</b> va con <b>is</b>.', Will: 'Se usa en otra forma de futuro. Con <b>going to</b> va <b>Is</b>.' }, frase: 'Is it going to snow?', porque: '<b>Is</b> adelante de <b>it</b>.' },
    { id: 'q3', punto: 'pregunta', tipo: 'ordenar', es: '¿Qué vas a hacer?', ok: ['What are you going to do?'], frase: 'What are you going to do?', porque: '<b>What</b>, <b>are</b>, <b>you</b>, <b>going to</b> y <b>do</b>.' },
    { id: 'q4', punto: 'pregunta', tipo: 'elegir', es: '¿Dónde van a vivir?', q: '', ops: ['Where are they going to live?', 'Where they are going to live?', 'Where do they going to live?'], ok: ['Where are they going to live?'], frase: 'Where are they going to live?', porque: 'En la pregunta, <b>are</b> va antes de <b>they</b>.' },
    { id: 'q5', punto: 'pregunta', tipo: 'escribir', es: '¿Cuándo vas a terminar?', q: 'When are you going to ___?', ok: ['finish'], errs: { finishing: 'Sin -ing.', finished: 'Sin -ed: es futuro.', finishes: 'Sin -s.' }, frase: 'When are you going to finish?', porque: 'Después de <b>going to</b>, la forma base.' },
    { id: 'q6', punto: 'pregunta', tipo: 'elegir', es: '¿Ana va a cocinar?', q: '___ going to cook?', ops: ['Is Ana', 'Does Ana', 'Ana is'], ok: ['Is Ana'], frase: 'Is Ana going to cook?', porque: '<b>Is</b> va antes del sujeto.' },

    { id: 'c1', punto: 'corta', tipo: 'elegir', es: '¿Vas a venir? Sí.', q: 'Are you going to come? ___', ops: ['Yes, I am.', 'Yes, I’m.', 'Yes, I do.'], ok: ['Yes, I am.'], frase: 'Are you going to come? Yes, I am.', porque: 'En el sí no se acorta: <b>Yes, I am</b>.' },
    { id: 'c2', punto: 'corta', tipo: 'escribir', es: '¿Va a llover? No.', q: 'Is it going to rain? No, it ___.', ok: ['isn’t', 'is not'], errs: { 'doesn’t': 'La pregunta es con <b>is</b>: <b>isn’t</b>.', 'won’t': 'La pregunta es con <b>is</b>: <b>isn’t</b>.' }, frase: 'Is it going to rain? No, it isn’t.', porque: 'Se contesta con el mismo verbo.' },
    { id: 'c3', punto: 'corta', tipo: 'ordenar', es: '¿Van a ganar? Sí.', ok: ['Are they going to win? Yes, they are.'], frase: 'Are they going to win? Yes, they are.', porque: 'Pregunta con <b>are</b>, respuesta con <b>are</b>.' },
    { id: 'c4', punto: 'corta', tipo: 'elegir', es: '¿Vas a manejar? No.', q: 'Are you going to drive? ___', ops: ['No, I’m not.', 'No, I don’t.', 'No, you aren’t.'], ok: ['No, I’m not.'], frase: 'Are you going to drive? No, I’m not.', porque: 'Contestás por vos: <b>No, I’m not</b>.' },
    { id: 'c5', punto: 'corta', tipo: 'escribir', es: '¿Ella va a cantar? Sí.', q: 'Is she going to sing? Yes, she ___.', ok: ['is'], errs: { 'is going': 'La respuesta corta no repite <b>going to</b>.', does: 'La pregunta es con <b>is</b>.', "'s": 'En el sí no se acorta: <b>Yes, she is</b>.' }, frase: 'Is she going to sing? Yes, she is.', porque: '<b>Yes, she is</b>, sin acortar.' },
    { id: 'c6', punto: 'corta', tipo: 'elegir', es: '¿Ustedes van a venir? Sí.', q: 'Are you going to come? ___', ops: ['Yes, we are.', 'Yes, you are.', 'Yes, we’re.'], ok: ['Yes, we are.'], frase: 'Are you going to come? Yes, we are.', porque: 'Si te preguntan a vos y a otros: <b>we are</b>, sin acortar.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá tres cosas que vas a hacer este fin de semana.', modelo: 'This weekend I’m going to rest, I’m going to see my friends and I’m going to cook pizza.', trad: 'Este finde voy a descansar, voy a ver a mis amigos y voy a hacer pizza.', mirar: ['Am, is o are, going to y el verbo base.'] },
    { id: 'w2', es: 'Escribí una cosa que no vas a hacer más.', modelo: 'I’m not going to drink coffee at night.', trad: 'No voy a tomar café de noche.', mirar: ['Se niega con not, no con don’t.'] },
    { id: 'w3', es: 'Mirá por la ventana y escribí qué va a pasar.', modelo: 'There are a lot of clouds. It’s going to rain.', trad: 'Hay muchas nubes. Va a llover.', mirar: ['Una pista y lo que viene.'] },
  ],
  pron: `a:a am:am an:an ana:ána and:and are:ar aren't:árent asado:asádo at:at bank:bank be:bi black:blak brother:bráder bus:bas buy:bái call:col car:car careful:kérful change:chéinch clouds:cláuds coffee:cófi come:cam cook:cuk do:du drink:drink
drive:dráiv eat:íit edge:edch english:ínglish fall:fol fast:fast finish:fínish french:french friends:frends full:ful glass:glas go:góu going:góuing grandma:grándma have:jav he:ji he's:jis house:jáus i:ái i'm:áim in:in is:is isn't:íssent
it:it it's:its job:dyab jobs:dyobs late:léit learn:lern leo:líou live:liv look:luk lot:lot me:mi month:manz mum:mam my:mái new:niu next:nekst night:náit no:nóu not:not of:ov on:on paint:péint parents:pérents pizza:pítsa play:pléi quit:kuít
rain:réin rest:rest right:ráit running:ráning see:síi series:síriis she:shi she's:shis sing:sing sky:skái snow:snóu soon:sun start:start storm:storm study:stádi tafí:tafí take:téik that:dat the:de then:den there:der there's:ders they:déi
they're:dér this:dis to:tu tom:tom tomorrow:tumórou tonight:tunáit travel:trável tv:tiví very:véri visit:vísit watch:uóch we:ui we're:uír week:uíik weekend:uíikend what:uát when:uén where:uér win:uín work:uérk year:íer yes:ies you:iu
you're:iór`,
};
