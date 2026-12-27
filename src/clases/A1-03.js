// Clase «have got». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A1-03 (oskarko, CC BY 4.0).
// Diferencia con el mapa: allí «I have a dog» figura como error de examen. Es inglés correcto, y la rama «otra» lo explica.
const OTRA = 'Eso también es inglés correcto, con <b>have</b> solo. Acá practicamos la forma con <b>got</b>: probá de nuevo.';
export default {
  id: 'A1-03',
  titulo: 'Have got: tener', corto: 'have got',
  bajada: 'Vas a poder decir qué tenés, preguntar si alguien tiene algo y hablar de tu familia.',
  centro: { en: 'have got', es: 'tener', texto: 'Sirve para cosas, familia, mascotas y aspecto físico. Son dos palabras: la primera cambia, <b>have</b> o <b>has</b>, y <b>got</b> queda siempre igual.' },
  ramas: [
    {
      punto: 'formas', titulo: 'Have got, has got', resumen: 'Qué forma va con cada persona',
      texto: ['<b>Has got</b> va con una sola persona, un animal o una cosa: <b>he</b>, <b>she</b>, <b>it</b>. Con todos los demás va <b>have got</b>.', 'Al hablar se acorta: have → ’ve, has → ’s. Ojo con <b>’s</b>, que también puede ser <b>is</b>. Si después viene <b>got</b>, es <b>has</b>.'],
      tabla: [['I have got', 'I’ve got', 'yo'], ['you have got', 'you’ve got', 'vos, ustedes'], ['he has got', 'he’s got', 'él'], ['she has got', 'she’s got', 'ella'], ['it has got', 'it’s got', 'cosa o animal'], ['we have got', 'we’ve got', 'nosotros'], ['they have got', 'they’ve got', 'ellos, ellas']],
      frases: [['I’ve got two children.', 'Tengo dos hijos.'], ['My boss has got a new car.', 'Mi jefa tiene un auto nuevo.'], ['We’ve got a problem with the printer.', 'Tenemos un problema con la impresora.']],
      error: ['She has gots a dog.', 'She has got a dog.'],
      guiada: { es: 'Mi hermana tiene un perro.', q: 'My sister ___ a dog.', frase: 'My sister has got a dog.', ok: 'has got', ops: { 'have got': '<b>Have got</b> va con <b>I</b>, <b>you</b>, <b>we</b> y <b>they</b>. Tu hermana es una sola persona.', 'has got': '<b>My sister</b> es una sola persona, como <b>she</b>. Por eso va <b>has got</b>.', 'has gots': '<b>Got</b> nunca cambia. La única palabra que cambia es la primera.' } },
    },
    {
      punto: 'negativa', titulo: 'Decir que no tenés', resumen: 'Haven’t got, hasn’t got',
      texto: ['Poné <b>not</b> entre las dos palabras: have <b>not</b> got. Casi siempre se acorta: <b>haven’t got</b> y <b>hasn’t got</b>.', 'La regla de las personas no cambia: <b>hasn’t</b> con he, she e it, y <b>haven’t</b> con los demás.'],
      frases: [['I haven’t got time today.', 'Hoy no tengo tiempo.'], ['He hasn’t got the password.', 'Él no tiene la contraseña.'], ['They haven’t got a garden.', 'No tienen jardín.']],
      error: ['I no have got a car.', 'I haven’t got a car.'],
      guiada: { es: 'Leo no tiene auto.', q: 'Leo ___ a car.', frase: 'Leo hasn’t got a car.', ok: 'hasn’t got', ops: { 'no has got': 'Es el orden del español. En inglés <b>not</b> va después de <b>has</b>.', 'haven’t got': 'La negación está bien, pero Leo es uno solo, como <b>he</b>. Va con <b>has</b>.', 'hasn’t got': 'Leo es <b>he</b>: <b>has</b> más <b>not</b>, y al final <b>got</b>.' } },
    },
    {
      punto: 'pregunta', titulo: 'Preguntar', resumen: 'Have you got…? Has she got…?',
      texto: ['<b>Have</b> o <b>has</b> pasa adelante, y <b>got</b> se queda en su lugar. La persona queda en el medio: <b>Have</b> you <b>got</b>…?', 'Con <b>what</b> (qué) o <b>how many</b> (cuántos), esa parte va primero: <b>What</b> have you got?'],
      frases: [['Have you got a minute?', '¿Tenés un minuto?'], ['Has the hotel got a pool?', '¿El hotel tiene pileta?'], ['How many children have you got?', '¿Cuántos hijos tenés?']],
      error: ['You have got a pen?', 'Have you got a pen?'],
      guiada: { es: '¿Tenés un cargador?', q: '', frase: 'Have you got a charger?', ok: 'Have you got a charger?', ops: { 'You have got a charger?': 'Con el signo solo no alcanza. <b>Have</b> tiene que pasar adelante de <b>you</b>.', 'Have you got a charger?': '<b>Have</b> adelante, la persona en el medio y después <b>got</b>.', 'Have got you a charger?': 'Solo se mueve <b>have</b>. <b>Got</b> va después de la persona.' } },
    },
    {
      punto: 'respuesta', titulo: 'Responder corto', resumen: 'Yes, I have. No, I haven’t.',
      texto: ['Repetí la persona y <b>have</b> o <b>has</b>. En la respuesta corta <b>got no va</b>.', 'Cuando decís que sí, no se acorta: Yes, she <b>has</b>. Cuando decís que no, sí: No, she <b>hasn’t</b>.'],
      frases: [['Yes, I have.', 'Sí. (Have you got a pen? ¿Tenés una lapicera?)'], ['No, he hasn’t.', 'No. (Has he got a car? ¿Tiene auto?)'], ['No, we haven’t.', 'No. (Have you got a table? ¿Tienen una mesa?)']],
      error: ['Yes, I have got.', 'Yes, I have.'],
      guiada: { es: '¿Tu casa tiene patio? Sí.', q: 'Has your house got a garden? Yes, ___.', frase: 'Yes, it has.', ok: 'it has', ops: { 'it has got': 'Estás muy cerca. En la respuesta corta se saca <b>got</b>.', 'it’s': 'Con <b>yes</b> no se acorta. Va entero: it <b>has</b>.', 'it has': 'La casa es una cosa, <b>it</b>, y la respuesta termina en <b>has</b>.' } },
    },
    {
      punto: 'trampa', titulo: 'Cuándo no va', resumen: 'La edad, el hambre y el almuerzo',
      texto: ['No todo «tener» es <b>have got</b>. La edad, el hambre, la sed y el frío van con <b>to be</b>: I’m hungry. En cambio, un resfrío o un dolor sí se «tienen»: I’ve got <b>a cold</b>.', 'Para acciones, como almorzar o ducharse, va <b>have</b> sin <b>got</b>: I <b>have</b> lunch at one.'],
      frases: [['I’m cold.', 'Tengo frío.'], ['I’ve got a cold.', 'Estoy resfriado.'], ['I have lunch at one.', 'Almuerzo a la una.']],
      error: ['I’ve got forty years.', 'I’m forty years old.'],
      guiada: { es: 'Tengo hambre.', q: '', frase: 'I’m hungry.', ok: 'I’m hungry.', ops: { 'I’ve got hungry.': '<b>Hungry</b> no es una cosa que se tiene: describe cómo estás. Va con <b>to be</b>.', 'I have hungry.': 'Es la traducción palabra por palabra. El hambre va con <b>to be</b>.', 'I’m hungry.': 'El hambre, la sed, el frío y la edad van con <b>to be</b>.' } },
    },
    {
      punto: 'otra', titulo: 'También se dice «I have»', resumen: 'Dos formas correctas que no se mezclan',
      texto: ['Para decir «tener» también vas a oír <b>have</b> solo, sobre todo en Estados Unidos: I <b>have</b> a car. <b>Have got</b> es más común en Gran Bretaña, al hablar. Las dos están bien.', 'Lo que no se puede es mezclarlas. <b>Do</b> y <b>don’t</b> van con <b>have</b> solo, nunca con <b>got</b>.'],
      frases: [['Have you got a car?', '¿Tenés auto? (con got)'], ['Do you have a car?', '¿Tenés auto? (con do)'], ['I don’t have a car.', 'No tengo auto. (igual que I haven’t got a car)']],
      error: ['Do you have got a car?', 'Do you have a car?'],
      guiada: { es: '¿Tenés una lapicera?', q: 'Do you ___ a pen?', frase: 'Do you have a pen?', ok: 'have', ops: { 'have got': 'Es la mezcla que hay que evitar. Si la pregunta empieza con <b>do</b>, no va <b>got</b>.', have: 'Con <b>do</b> va <b>have</b> solo. La otra forma sería: Have you got a pen?', got: 'Falta <b>have</b>. Con <b>do</b> se usa <b>have</b> solo.' } },
    },
  ],
  dialogo: {
    titulo: 'En la recepción', texto: 'Laura llega a un hotel por trabajo. Tomás la atiende.',
    lineas: [
      ['Laura', 'Hello! I’ve got a reservation.', '¡Hola! Tengo una reserva.', 'formas'],
      ['Tomás', 'Hi! Have you got your passport?', '¡Hola! ¿Tenés tu pasaporte?', 'pregunta'],
      ['Laura', 'Yes, I have. Here you are.', 'Sí. Acá está.', 'respuesta'],
      ['Tomás', 'Thank you. Do you have a car?', 'Gracias. ¿Tenés auto?', 'otra'],
      ['Laura', 'No, I haven’t got a car. Has the room got a desk?', 'No, no tengo auto. ¿La habitación tiene escritorio?', 'negativa'],
      ['Tomás', 'Yes, it has. Are you hungry? The restaurant is open.', 'Sí. ¿Tenés hambre? El restaurante está abierto.', 'trampa'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas; casi: correctas en inglés pero con otra forma), ordenar (ok: la frase)
  ejercicios: [
    { id: 'f1', punto: 'formas', tipo: 'elegir', es: 'Tengo una computadora nueva.', q: 'I ___ a new computer.', ops: ['have got', 'has got', 'am got'], ok: ['have got'], frase: 'I have got a new computer.', porque: 'Con <b>I</b> va <b>have got</b>.' },
    { id: 'f2', punto: 'formas', tipo: 'escribir', es: 'Mi vecino tiene tres gatos.', q: 'My neighbour ___ got three cats.', ok: ['has', '’s'], errs: { have: 'Tu vecino es uno solo, como <b>he</b>: va <b>has</b>.', is: 'Delante de <b>got</b> no va <b>is</b>: va <b>has</b>.' }, frase: 'My neighbour has got three cats.', porque: 'Tu vecino es una sola persona: va <b>has</b>.' },
    { id: 'f3', punto: 'formas', tipo: 'ordenar', es: 'Mis padres tienen una casa grande.', ok: ['My parents have got a big house.'], frase: 'My parents have got a big house.', porque: 'Primero quién tiene (<b>my parents</b>), después <b>have got</b> y al final qué tienen.' },
    { id: 'f4', punto: 'formas', tipo: 'elegir', es: 'Ella tiene una reunión. ¿Qué es ’s?', q: 'She’s got a meeting. = She ___ got a meeting.', ops: ['has', 'is', 'have'], ok: ['has'], frase: 'She has got a meeting.', porque: 'Después viene <b>got</b>, así que <b>’s</b> es <b>has</b>.' },
    { id: 'f5', punto: 'formas', tipo: 'escribir', es: 'Tenemos dos oficinas.', q: 'We ___ got two offices.', ok: ['have', '’ve'], errs: { has: 'Con <b>we</b> va <b>have</b>. <b>Has</b> es para uno solo.' }, frase: 'We have got two offices.', porque: 'Con <b>we</b> va <b>have</b>.' },
    { id: 'f6', punto: 'formas', tipo: 'escribir', pide: 'Escribí la forma corta', es: 'yo tengo', q: 'I have got → ___', ok: ['I’ve got'], frase: 'I’ve got', porque: 'Se van la <b>h</b> y la <b>a</b> de <b>have</b>, y el apóstrofo ocupa su lugar: <b>I’ve got</b>.' },

    { id: 'n1', punto: 'negativa', tipo: 'elegir', es: 'No tengo hermanos.', q: 'I ___ any brothers.', ops: ['haven’t got', 'hasn’t got', 'no have got'], ok: ['haven’t got'], frase: 'I haven’t got any brothers.', porque: 'Con <b>I</b> va <b>haven’t got</b>. <b>Any</b> acompaña a la negativa y acá no se traduce.' },
    { id: 'n2', punto: 'negativa', tipo: 'escribir', es: 'La habitación no tiene ventana.', q: 'The room ___ got a window.', ok: ['hasn’t', 'has not', '’s not'], errs: { 'haven’t': 'La habitación es una sola cosa, como <b>it</b>: va <b>hasn’t</b>.', 'doesn’t': 'Con <b>got</b> no se usa <b>doesn’t</b>: va <b>hasn’t</b>.', 'isn’t': 'Delante de <b>got</b> va <b>hasn’t</b>, no <b>isn’t</b>.', 'no has': 'El orden es al revés que en español: <b>has not</b> o <b>hasn’t</b>.' }, frase: 'The room hasn’t got a window.', porque: 'La habitación es una sola cosa: <b>has</b> más <b>not</b>, o sea <b>hasn’t</b>.' },
    { id: 'n3', punto: 'negativa', tipo: 'ordenar', es: 'No tenemos la llave.', ok: ['We haven’t got the key.'], frase: 'We haven’t got the key.', porque: 'Persona, <b>haven’t</b>, <b>got</b> y después lo que falta.' },
    { id: 'n4', punto: 'negativa', tipo: 'escribir', es: 'Ellos no tienen tiempo.', q: 'They ___ got time.', ok: ['haven’t', 'have not', '’ve not'], errs: { 'hasn’t': '<b>They</b> son varios: va <b>haven’t</b>.', 'don’t': 'Con <b>got</b> no se usa <b>don’t</b>: va <b>haven’t</b>.', 'aren’t': 'Delante de <b>got</b> va <b>haven’t</b>, no <b>aren’t</b>.' }, frase: 'They haven’t got time.', porque: 'Con <b>they</b> va <b>have</b> más <b>not</b>, o sea <b>haven’t</b>.' },
    { id: 'n5', punto: 'negativa', tipo: 'elegir', es: 'Mi hija no tiene teléfono.', q: 'My daughter ___ a phone.', ops: ['hasn’t got', 'haven’t got', 'hasn’t gots'], ok: ['hasn’t got'], frase: 'My daughter hasn’t got a phone.', porque: 'Tu hija es una sola persona: <b>hasn’t</b>. Y <b>got</b> no cambia.' },
    { id: 'n6', punto: 'negativa', tipo: 'escribir', pide: 'Pasala a negativa', es: 'Ella no tiene auto.', q: 'She has got a car. → ___', ok: ['She hasn’t got a car.', 'She has not got a car.', 'She’s not got a car.'], casi: { 'She doesn’t have a car.': OTRA }, errs: { 'She doesn’t have got a car.': 'Se mezclaron las dos formas. Con <b>got</b> la negación es <b>hasn’t</b>.' }, frase: 'She hasn’t got a car.', porque: 'Solo se agrega <b>not</b> a <b>has</b>. El resto queda igual.' },

    { id: 'p1', punto: 'pregunta', tipo: 'ordenar', es: '¿Tenés mascotas?', ok: ['Have you got any pets?'], frase: 'Have you got any pets?', porque: '<b>Have</b> adelante, después <b>you</b> y <b>got</b>. <b>Any</b> se usa en preguntas y no se traduce.' },
    { id: 'p2', punto: 'pregunta', tipo: 'escribir', es: '¿Tu jefe tiene hijos?', q: '___ your boss got children?', ok: ['has'], errs: { have: 'Tu jefe es uno solo: va <b>Has</b>.', does: 'Con <b>got</b> no se usa <b>does</b>: va <b>Has</b>.', is: 'Con <b>got</b> va <b>Has</b>, no <b>Is</b>.' }, frase: 'Has your boss got children?', porque: '<b>Your boss</b> es una persona, así que va <b>has</b>, y en la pregunta pasa adelante.' },
    { id: 'p3', punto: 'pregunta', tipo: 'elegir', es: '¿Qué tenés en la mochila?', q: '', ops: ['What have you got in your bag?', 'What you have got in your bag?', 'What do you have got in your bag?'], ok: ['What have you got in your bag?'], frase: 'What have you got in your bag?', porque: 'Primero <b>what</b>, enseguida <b>have</b>, después la persona y <b>got</b>.' },
    { id: 'p4', punto: 'pregunta', tipo: 'escribir', pide: 'Convertila en pregunta', es: '¿Ellos tienen un jardín?', q: 'They have got a garden. → ___', ok: ['Have they got a garden?'], casi: { 'Do they have a garden?': OTRA }, errs: { 'They have got a garden?': 'Agregar el signo no alcanza: <b>have</b> tiene que pasar adelante.', 'Do they have got a garden?': 'Se mezclaron las dos formas. Con <b>got</b> la pregunta empieza con <b>have</b>.' }, frase: 'Have they got a garden?', porque: '<b>They have</b> se da vuelta: <b>Have they</b> got a garden?' },
    { id: 'p5', punto: 'pregunta', tipo: 'ordenar', es: '¿La oficina tiene cocina?', ok: ['Has the office got a kitchen?'], frase: 'Has the office got a kitchen?', porque: '<b>Has</b> primero, después <b>the office</b> y recién ahí <b>got</b>.' },
    { id: 'p6', punto: 'pregunta', tipo: 'elegir', es: '¿Ana y Leo tienen auto?', q: '___ Ana and Leo got a car?', ops: ['Have', 'Has', 'Do'], ok: ['Have'], frase: 'Have Ana and Leo got a car?', porque: 'Ana y Leo son dos, como <b>they</b>: va <b>have</b>.' },

    { id: 'r1', punto: 'respuesta', tipo: 'escribir', es: '¿Tenés una lapicera? Sí.', q: 'Have you got a pen? Yes, I ___.', ok: ['have'], errs: { 'have got': 'En la respuesta corta se saca <b>got</b>: Yes, I <b>have</b>.', '’ve': 'Con <b>yes</b> no se acorta: va <b>have</b> completo.', am: 'Te preguntan con <b>have</b> y contestás con <b>have</b>.' }, frase: 'Yes, I have.', porque: 'Persona y <b>have</b>, sin <b>got</b> y sin acortar.' },
    { id: 'r2', punto: 'respuesta', tipo: 'elegir', es: '¿Marta tiene un perro? No.', q: 'Has Marta got a dog? No, ___.', ops: ['she hasn’t', 'she hasn’t got', 'she isn’t'], ok: ['she hasn’t'], frase: 'No, she hasn’t.', porque: 'Te preguntan con <b>has</b> y contestás con <b>hasn’t</b>, sin <b>got</b>.' },
    { id: 'r3', punto: 'respuesta', tipo: 'escribir', es: '¿Tienen hijos? No.', q: 'Have they got children? No, they ___.', ok: ['haven’t', 'have not', '’ve not'], errs: { 'haven’t got': 'En la respuesta corta se saca <b>got</b>.', 'hasn’t': 'Con <b>they</b> va <b>haven’t</b>.', 'don’t': 'Te preguntan con <b>have</b>, no con <b>do</b>: va <b>haven’t</b>.' }, frase: 'No, they haven’t.', porque: 'Te preguntan con <b>have</b> y contestás con <b>haven’t</b>.' },
    { id: 'r4', punto: 'respuesta', tipo: 'elegir', es: '¿El hotel tiene pileta? Sí.', q: 'Has the hotel got a pool? Yes, ___.', ops: ['it has', 'it is', 'it has got'], ok: ['it has'], frase: 'Yes, it has.', porque: 'El hotel es una cosa, <b>it</b>, y la respuesta termina en <b>has</b>.' },
    { id: 'r5', punto: 'respuesta', tipo: 'escribir', es: '¿Tu hermano tiene trabajo? Sí.', q: 'Has your brother got a job? Yes, he ___.', ok: ['has'], errs: { 'has got': 'En la respuesta corta se saca <b>got</b>: Yes, he <b>has</b>.', '’s': 'Con <b>yes</b> no se acorta: va <b>has</b> completo.', is: 'Te preguntan con <b>has</b> y contestás con <b>has</b>.' }, frase: 'Yes, he has.', porque: 'Con <b>he</b> va <b>has</b>, sin <b>got</b>.' },
    { id: 'r6', punto: 'respuesta', tipo: 'elegir', es: '¿Tenés un minuto? No.', q: 'Have you got a minute? No, ___.', ops: ['I haven’t', 'I’m not', 'I no have'], ok: ['I haven’t'], frase: 'No, I haven’t.', porque: 'Te preguntan con <b>have</b> y contestás con <b>haven’t</b>.' },

    { id: 't1', punto: 'trampa', tipo: 'elegir', es: 'Mi hijo tiene diez años.', q: 'My son ___ ten years old.', ops: ['is', 'has got', 'has'], ok: ['is'], frase: 'My son is ten years old.', porque: 'La edad va con <b>to be</b>: <b>is</b>.' },
    { id: 't2', punto: 'trampa', tipo: 'escribir', es: 'Tengo sed.', q: 'I ___ thirsty.', ok: ['am', '’m'], errs: { have: 'La sed no va con <b>have</b>: va con <b>am</b>.', 'have got': 'La sed no va con <b>have got</b>: va con <b>am</b>.', '’ve got': 'La sed no va con <b>have got</b>: va con <b>am</b>.' }, frase: 'I am thirsty.', porque: 'La sed va con <b>to be</b>, y con <b>I</b> es <b>am</b>.' },
    { id: 't3', punto: 'trampa', tipo: 'elegir', es: 'Estoy resfriado.', q: '', ops: ['I’ve got a cold.', 'I’m cold.', 'I’m a cold.'], ok: ['I’ve got a cold.'], frase: 'I’ve got a cold.', porque: '<b>A cold</b>, con <b>a</b>, es un resfrío, y se «tiene». <b>I’m cold</b> es tener frío.' },
    { id: 't4', punto: 'trampa', tipo: 'elegir', es: 'Almorzamos a la una.', q: 'We ___ lunch at one.', ops: ['have', 'have got', 'are'], ok: ['have'], frase: 'We have lunch at one.', porque: 'Almorzar es una acción: va <b>have</b> sin <b>got</b>.' },
    { id: 't5', punto: 'trampa', tipo: 'escribir', es: 'Ella tiene dolor de cabeza.', q: 'She ___ got a headache.', ok: ['has', '’s'], errs: { is: 'Un dolor sí se «tiene». Delante de <b>got</b> va <b>has</b>.', have: 'Con <b>she</b> va <b>has</b>.' }, frase: 'She has got a headache.', porque: 'Un dolor se «tiene», como una cosa: va <b>has got</b>.' },
    { id: 't6', punto: 'trampa', tipo: 'ordenar', es: 'Tengo hambre y frío.', ok: ['I’m hungry and cold.', 'I’m cold and hungry.'], frase: 'I’m hungry and cold.', porque: 'El hambre y el frío van con <b>to be</b>, y alcanza con decir <b>I’m</b> una vez.' },

    { id: 'o1', punto: 'otra', tipo: 'elegir', es: '¿Tenés una pregunta?', q: 'Do you ___ a question?', ops: ['have', 'have got', 'got'], ok: ['have'], frase: 'Do you have a question?', porque: 'La pregunta empieza con <b>do</b>: va <b>have</b> solo.' },
    { id: 'o2', punto: 'otra', tipo: 'escribir', es: '¿Tenés una pregunta? (con got)', q: '___ you got a question?', ok: ['have'], errs: { do: 'Está <b>got</b> en la frase, así que no va <b>do</b>: va <b>Have</b>.' }, frase: 'Have you got a question?', porque: 'Si está <b>got</b>, la pregunta empieza con <b>have</b>.' },
    { id: 'o3', punto: 'otra', tipo: 'elegir', es: 'No tengo la dirección.', q: '', ops: ['I don’t have the address.', 'I don’t have got the address.', 'I no have the address.'], ok: ['I don’t have the address.'], frase: 'I don’t have the address.', porque: '<b>Don’t</b> va con <b>have</b> solo. La otra forma correcta es I haven’t got the address.' },
    { id: 'o4', punto: 'otra', tipo: 'ordenar', es: '¿Tenés un paraguas?', ok: ['Do you have an umbrella?'], frase: 'Do you have an umbrella?', porque: '<b>Do</b> va primero, después <b>you</b> y <b>have</b>, sin <b>got</b>.' },
    { id: 'o5', punto: 'otra', tipo: 'elegir', es: '¿Cuál significa lo mismo?', q: 'I have a car. = ___', ops: ['I’ve got a car.', 'I’m got a car.', 'I do got a car.'], ok: ['I’ve got a car.'], frase: 'I’ve got a car.', porque: '<b>I have</b> y <b>I’ve got</b> son dos formas de decir «tengo».' },
    { id: 'o6', punto: 'otra', tipo: 'escribir', es: 'No tenemos wifi.', q: 'We ___ have wifi.', ok: ['don’t', 'do not'], errs: { 'haven’t': '<b>Haven’t</b> va con <b>got</b>. Acá está <b>have</b> solo: va <b>don’t</b>.', no: 'En inglés hace falta <b>don’t</b>: we <b>don’t</b> have.', 'aren’t': 'Con <b>have</b> solo se niega con <b>don’t</b>.' }, frase: 'We don’t have wifi.', porque: 'Está <b>have</b> solo, sin <b>got</b>: se niega con <b>don’t</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá qué tenés y qué no tenés: familia, mascotas, auto, lo que quieras.', modelo: 'I’ve got two children and a dog. I haven’t got a car.', trad: 'Tengo dos hijos y un perro. No tengo auto.', mirar: ['Usaste I’ve got o I have got.', 'En la negativa va haven’t got, sin no ni don’t.', 'Si pusiste tu edad, va con I’m.'] },
    { id: 'w2', es: 'Describí a alguien: su familia, su trabajo o sus cosas.', modelo: 'Marta is my neighbour. She’s got a new job. She hasn’t got a car.', trad: 'Marta es mi vecina. Tiene un trabajo nuevo. No tiene auto.', mirar: ['Con he o she va has got.', 'En la negativa va hasn’t got.', 'Got está siempre igual, sin s.'] },
    { id: 'w3', es: 'Vas a un hotel. Escribí dos preguntas sobre lo que tiene.', modelo: 'Has the hotel got a pool? Have you got a room with a desk?', trad: '¿El hotel tiene pileta? ¿Tienen una habitación con escritorio?', mirar: ['Con el hotel va Has; con you va Have.', 'La persona o la cosa queda antes de got.', 'Si empezaste con Do, no pusiste got.'] },
  ],
  // Pronunciación escrita, con la misma notación que Technical English: la tilde marca la sílaba fuerte.
  pron: `a:a address:ádres am:am an:an ana:ána and:and any:éni are:ar at:at bag:bag big:big boss:bos brother:bráder brothers:bráders car:car cats:cats charger:chárdyer children:chíldren cold:cóuld computer:kompiúter
daughter:dóter desk:desk do:du dog:dog doesn't:dásnt don't:dóunt forty:fórti garden:gárden got:got
has:jas hasn't:jásnt have:jav haven't:jávnt he:ji he's:jis headache:jédeik hello:jelóu here:jíer hi:jái hotel:joutél house:jáus how:jáu hungry:jángri
i:ái i'm:áim i've:áiv in:in is:is it:it it's:its job:dyab key:kíi kitchen:kíchen leo:líou lunch:lanch many:méni marta:márta meeting:míiting minute:mínit my:mái
neighbour:néiber new:niu no:nóu office:ófis offices:ófises old:óuld one:uán open:óupen parents:pérents passport:pásport password:pásuerd pen:pen pets:pets phone:fóun pool:pul printer:prínter problem:práblem
question:kuéschon reservation:reservéishon restaurant:réstorant room:rum she:shi she's:shis sister:síster son:san ten:ten thank:zank the:de they:déi they've:déiv thirsty:zérsti three:zrii time:táim today:tudéi two:tu
umbrella:ambréla we:ui we've:uív what:uát wifi:uáifai window:uíndou with:uid years:íirs yes:ies you:iu you've:iúv your:ior`,
};
