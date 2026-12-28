// Clase «there is / there are». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A1-11 (oskarko, CC BY 4.0).
export default {
  id: 'A1-11',
  titulo: 'There is, there are: hay', corto: 'there is / are',
  bajada: 'Vas a poder decir qué hay en un lugar, preguntarlo y contar cuánto.',
  centro: { en: 'there is one, there are two', es: 'hay uno, hay dos', texto: 'En español «hay» sirve para todo. En inglés va <b>there is</b> si es uno y <b>there are</b> si son más. Nunca se traduce con <b>have</b>, que es «tener».' },
  ramas: [
    {
      punto: 'uno', titulo: 'There is: hay uno', resumen: 'There’s a bank here',
      texto: ['Para una sola cosa va <b>there is</b> y después <b>a</b> o <b>an</b>: <b>There is a</b> bank. Al hablar se acorta: <b>there’s</b>.', 'El lugar suele ir al final: There’s a car <b>in the garden</b>.'],
      frases: [['There’s a problem.', 'Hay un problema.'], ['There is a hotel near here.', 'Hay un hotel cerca de acá.'], ['There’s an umbrella in the car.', 'Hay un paraguas en el auto.']],
      error: ['Have a bank in this street.', 'There is a bank in this street.'],
      guiada: { es: 'Hay un gato en la cocina.', q: '___ a cat in the kitchen.', frase: 'There is a cat in the kitchen.', ok: 'There is', ops: { Have: '<b>Have</b> es «tener». «Hay» es <b>there is</b>.', 'There is': 'Es un solo gato: <b>there is</b>.', Is: 'Falta <b>there</b>: «hay» son las dos palabras juntas.' } },
    },
    {
      punto: 'varios', titulo: 'There are: hay varios', resumen: 'There are two bathrooms',
      texto: ['Si es más de uno va <b>there are</b> y la palabra en plural: <b>There are</b> two car<b>s</b>. También con <b>a lot of</b>, «muchos», y con <b>people</b>.', 'Si no decís cuántos, usá <b>some</b>, «unos» o «algunos»: There are <b>some</b> chairs here.'],
      frases: [['There are two bathrooms.', 'Hay dos baños.'], ['There are some books on the table.', 'Hay unos libros en la mesa.'], ['There are a lot of people today.', 'Hoy hay mucha gente.']],
      error: ['There is three rooms.', 'There are three rooms.'],
      guiada: { es: 'Hay cinco personas en la oficina.', q: '___ five people in the office.', frase: 'There are five people in the office.', ok: 'There are', ops: { 'There is': 'Son cinco: va <b>there are</b>.', 'There are': 'Más de uno: <b>there are</b>.', 'They are': '<b>They are</b> es «ellos son» o «están». «Hay» es <b>there are</b>.' } },
    },
    {
      punto: 'no', titulo: 'Decir que no hay', resumen: 'There isn’t, there aren’t any',
      texto: ['<b>Not</b> se pega al verbo. Para uno: <b>there isn’t a</b> pool. Para varios se agrega <b>any</b>: <b>there aren’t any</b> chairs, no hay sillas.', '<b>Some</b> es para decir que hay; <b>any</b>, para decir que no hay y para preguntar.'],
      frases: [['There isn’t a bank in this street.', 'No hay un banco en esta calle.'], ['There aren’t any shops here.', 'No hay negocios acá.'], ['There aren’t any glasses on the table.', 'No hay vasos en la mesa.']],
      error: ['No there are chairs.', 'There aren’t any chairs.'],
      guiada: { es: 'No hay cuchillos.', q: 'There ___ knives.', frase: 'There aren’t any knives.', ok: 'aren’t any', ops: { 'isn’t any': '<b>Knives</b> es plural: va <b>aren’t</b>.', 'aren’t any': 'Varios y en negativo: <b>aren’t any</b>.', 'aren’t some': '<b>Some</b> es para decir que sí hay. En negativo va <b>any</b>.' } },
    },
    {
      punto: 'pregunta', titulo: 'Preguntar si hay', resumen: 'Is there…? Are there any…?',
      texto: ['El verbo pasa adelante: <b>Is there a</b> bathroom here? Si preguntás por varios, va <b>any</b>: <b>Are there any</b> questions?', 'En la respuesta se repite <b>there</b>: Yes, <b>there is</b>. No, <b>there aren’t</b>. En el sí no se acorta: no se dice «Yes, there’s».'],
      frases: [['Is there a bathroom here?', '¿Hay un baño acá?'], ['Are there any questions?', '¿Hay preguntas?'], ['Is there a bank near here? Yes, there is.', '¿Hay un banco cerca de acá? Sí.']],
      error: ['There is a bathroom here?', 'Is there a bathroom here?'],
      guiada: { es: '¿Hay una mesa para dos?', q: '___ a table for two?', frase: 'Is there a table for two?', ok: 'Is there', ops: { 'There is': 'Así afirma. Para preguntar, <b>is</b> pasa adelante.', 'Is there': 'Para preguntar, <b>is</b> va primero.', 'Are there': 'Es una sola mesa: va <b>is</b>.' } },
    },
    {
      punto: 'cuantos', titulo: 'Preguntar cuántos hay', resumen: 'How many… are there?',
      texto: ['Son tres partes: <b>How many</b>, la cosa en plural y <b>are there</b>. <b>How many</b> chairs <b>are there</b>?', 'Se contesta con el número: <b>There are</b> four. Si es uno, <b>there’s</b> one. Si no hay ninguno, <b>there aren’t any</b>.'],
      frases: [['How many people are there?', '¿Cuántas personas hay?'], ['How many rooms are there in the hotel?', '¿Cuántas habitaciones hay en el hotel?'], ['How many cars are there? There’s one.', '¿Cuántos autos hay? Hay uno.']],
      error: ['How many chairs there are?', 'How many chairs are there?'],
      guiada: { es: '¿Cuántos médicos hay?', q: 'How many doctors ___?', frase: 'How many doctors are there?', ok: 'are there', ops: { 'there are': 'Es una pregunta: <b>are</b> va antes de <b>there</b>.', 'are there': 'En la pregunta, <b>are</b> va antes de <b>there</b>.', are: 'Falta <b>there</b>: «hay» son las dos palabras.' } },
    },
    {
      punto: 'despues', titulo: 'Hay, es, está', resumen: 'There’s a dog. It’s black.',
      texto: ['<b>There is</b> presenta algo nuevo. Después, para contar cómo es, va <b>it’s</b> si es uno y <b>they’re</b> si son más: There’s a dog. <b>It’s</b> black.', 'Si la otra persona ya sabe de qué hablás, no va <b>there</b>: <b>The keys are</b> on the table, las llaves <b>están</b> en la mesa. Y «tenemos» sigue siendo <b>we’ve got</b>.'],
      frases: [['There’s a new restaurant. It’s very good.', 'Hay un restaurante nuevo. Es muy bueno.'], ['There are two hotels. They’re old.', 'Hay dos hoteles. Son viejos.'], ['The car is in the street.', 'El auto está en la calle.']],
      error: ['There’s a cat here. There’s white.', 'There’s a cat here. It’s white.'],
      guiada: { es: 'Hay una silla acá. Es nueva.', q: 'There’s a chair here. ___ new.', frase: 'There’s a chair here. It’s new.', ok: 'It’s', ops: { 'There’s': 'La silla ya está presentada. Para decir cómo es, va <b>it’s</b>.', 'It’s': 'Ya la nombraste: <b>it’s</b>.', 'They’re': '<b>They’re</b> es para varias. Es una: <b>it’s</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Un lugar para dormir', texto: 'Ana está de viaje y le pregunta a Carlos, que es de ahí.',
    lineas: [
      ['Ana', 'Is there a hotel near here?', '¿Hay un hotel cerca de acá?', 'pregunta'],
      ['Carlos', 'Yes. There’s a hotel in this street.', 'Sí. Hay un hotel en esta calle.', 'uno'],
      ['Ana', 'How many rooms are there?', '¿Cuántas habitaciones hay?', 'cuantos'],
      ['Carlos', 'There are thirty rooms.', 'Hay treinta habitaciones.', 'varios'],
      ['Ana', 'Great! Is it a good hotel?', '¡Buenísimo! ¿Es un buen hotel?', 'despues'],
      ['Carlos', 'Yes, but there isn’t a pool.', 'Sí, pero no hay pileta.', 'no'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase)
  ejercicios: [
    { id: 'u1', punto: 'uno', tipo: 'elegir', es: 'Hay un banco en esta calle.', q: '___ a bank in this street.', ops: ['There is', 'Have', 'Is'], ok: ['There is'], frase: 'There is a bank in this street.', porque: 'Un solo banco: <b>there is</b>.' },
    { id: 'u2', punto: 'uno', tipo: 'escribir', es: 'Hay un problema.', q: '___ a problem.', ok: ['There’s', 'There is'], errs: { 'there are': 'Es uno solo: va <b>there is</b>.', is: 'Falta <b>there</b> adelante.', there: 'Falta el verbo: <b>there is</b>.', 'it’s': '<b>It’s</b> es «es». «Hay» es <b>there’s</b>.', 'it is': '<b>It is</b> es «es». «Hay» es <b>there is</b>.', have: '<b>Have</b> es «tener». «Hay» es <b>there is</b>.', has: '<b>Has</b> es «tiene». «Hay» es <b>there is</b>.' }, frase: 'There’s a problem.', porque: '<b>There’s</b> es la forma corta de <b>there is</b>.' },
    { id: 'u3', punto: 'uno', tipo: 'elegir', es: 'Hay una mesa en la cocina.', q: 'There is ___ in the kitchen.', ops: ['a table', 'table', 'tables'], ok: ['a table'], frase: 'There is a table in the kitchen.', porque: 'Después de <b>there is</b> va una sola, con <b>a</b> o <b>an</b>.' },
    { id: 'u4', punto: 'uno', tipo: 'ordenar', es: 'Hay un auto en el jardín.', ok: ['There is a car in the garden.', 'In the garden there is a car.'], frase: 'There is a car in the garden.', porque: 'Primero <b>there is</b>, después la cosa y al final el lugar.' },
    { id: 'u5', punto: 'uno', tipo: 'escribir', pide: 'Completá con una palabra', es: 'Hay un hospital cerca de acá.', q: 'There ___ a hospital near here.', ok: ['is', '’s'], errs: { are: 'Es un solo hospital: va <b>is</b>.', has: 'Con <b>there</b> va <b>is</b>, no <b>has</b>.', have: 'Con <b>there</b> va <b>is</b>, no <b>have</b>.' }, frase: 'There is a hospital near here.', porque: 'Uno solo: <b>there is</b>.' },
    { id: 'u6', punto: 'uno', tipo: 'elegir', es: 'Hay una impresora en mi oficina.', q: '___ a printer in my office.', ops: ['There’s', 'There are', 'It’s'], ok: ['There’s'], frase: 'There’s a printer in my office.', porque: 'Una sola: <b>there’s</b>, forma corta de <b>there is</b>.' },

    { id: 'v1', punto: 'varios', tipo: 'elegir', es: 'Hay dos baños en la casa.', q: '___ two bathrooms in the house.', ops: ['There are', 'There is', 'Have'], ok: ['There are'], frase: 'There are two bathrooms in the house.', porque: 'Son dos: <b>there are</b>.' },
    { id: 'v2', punto: 'varios', tipo: 'escribir', pide: 'Completá con una palabra', es: 'Hoy hay muchos autos.', q: 'There ___ a lot of cars today.', ok: ['are'], errs: { is: 'Son muchos: va <b>are</b>.', have: 'Con <b>there</b> va <b>are</b>, no <b>have</b>.', has: 'Con <b>there</b> va <b>are</b>, no <b>has</b>.' }, frase: 'There are a lot of cars today.', porque: '<b>A lot of cars</b> es plural: <b>there are</b>.' },
    { id: 'v3', punto: 'varios', tipo: 'elegir', es: 'Hay algunas sillas acá.', q: 'There are ___ chairs here.', ops: ['some', 'a', 'one'], ok: ['some'], frase: 'There are some chairs here.', porque: '<b>Some</b> es «algunas»: varias, sin decir cuántas.' },
    { id: 'v4', punto: 'varios', tipo: 'ordenar', es: 'Hay tres camas en la habitación.', ok: ['There are three beds in the room.', 'In the room there are three beds.'], frase: 'There are three beds in the room.', porque: 'Primero <b>there are</b>, después la cosa y al final el lugar.' },
    { id: 'v5', punto: 'varios', tipo: 'escribir', pide: 'Decí que hay dos', es: 'Hay dos cajas acá.', q: 'There is a box here. → ___', ok: ['There are two boxes here.'], errs: { 'There is two boxes here.': 'Falta un cambio: son dos, va <b>there are</b>.', 'There are two box here.': 'Falta el plural: <b>boxes</b>.', 'There are two boxs here.': '<b>Box</b> lleva <b>-es</b>: <b>boxes</b>.', 'There are a two boxes here.': '<b>A</b> es una sola: con <b>two</b> no va.' }, frase: 'There are two boxes here.', porque: 'Cambian dos cosas: <b>there are</b> y <b>boxes</b>.' },
    { id: 'v6', punto: 'varios', tipo: 'elegir', es: 'Hay gente en la calle.', q: 'There ___ people in the street.', ops: ['are', 'is', 'have'], ok: ['are'], frase: 'There are people in the street.', porque: 'En inglés <b>people</b> es plural: <b>there are</b>.' },

    { id: 'n1', punto: 'no', tipo: 'elegir', es: 'No hay un hospital acá.', q: 'There ___ a hospital here.', ops: ['isn’t', 'aren’t', 'no is'], ok: ['isn’t'], frase: 'There isn’t a hospital here.', porque: 'Uno solo y en negativo: <b>there isn’t</b>.' },
    { id: 'n2', punto: 'no', tipo: 'escribir', es: 'No hay sillas.', q: 'There ___ any chairs.', ok: ['aren’t', 'are not'], errs: { 'isn’t': '<b>Chairs</b> es plural: va <b>aren’t</b>.', 'is not': '<b>Chairs</b> es plural: va <b>are not</b>.', are: 'Falta la negación: <b>aren’t</b>.', 'don’t': 'Con <b>there</b> no va <b>don’t</b>: va <b>aren’t</b>.', 'no are': 'La negación se pega al verbo: <b>aren’t</b>.' }, frase: 'There aren’t any chairs.', porque: 'Varias y en negativo: <b>there aren’t any</b>.' },
    { id: 'n3', punto: 'no', tipo: 'elegir', es: 'No hay platos en la mesa.', q: 'There aren’t ___ dishes on the table.', ops: ['any', 'some', 'a'], ok: ['any'], frase: 'There aren’t any dishes on the table.', porque: 'En negativo y con plural va <b>any</b>.' },
    { id: 'n4', punto: 'no', tipo: 'ordenar', es: 'No hay una pileta en el hotel.', ok: ['There isn’t a pool in the hotel.', 'In the hotel there isn’t a pool.'], frase: 'There isn’t a pool in the hotel.', porque: '<b>There isn’t</b> va primero y el lugar, al final.' },
    { id: 'n5', punto: 'no', tipo: 'escribir', pide: 'Pasala a negativo', es: 'No hay una reunión hoy.', q: 'There is a meeting today. → ___', ok: ['There isn’t a meeting today.', 'There is not a meeting today.', 'There’s not a meeting today.', 'There’s no meeting today.', 'There is no meeting today.'], errs: { 'No there is a meeting today.': 'La negación no va adelante: se pega al verbo, <b>isn’t</b>.', 'There no is a meeting today.': 'La negación va después del verbo: <b>isn’t</b>.', 'There aren’t a meeting today.': 'Es una sola: va <b>isn’t</b>.', 'There isn’t meeting today.': 'Falta <b>a</b> antes de <b>meeting</b>.' }, frase: 'There isn’t a meeting today.', porque: '<b>Not</b> se pega al verbo: <b>isn’t</b>.' },
    { id: 'n6', punto: 'no', tipo: 'elegir', es: 'No hay autos en la calle.', q: '___ any cars in the street.', ops: ['There aren’t', 'There isn’t', 'No there are'], ok: ['There aren’t'], frase: 'There aren’t any cars in the street.', porque: '<b>Cars</b> es plural: <b>there aren’t any</b>.' },

    { id: 'p1', punto: 'pregunta', tipo: 'elegir', es: '¿Hay un restaurante cerca de acá?', q: '___ a restaurant near here?', ops: ['Is there', 'There is', 'Has'], ok: ['Is there'], frase: 'Is there a restaurant near here?', porque: 'Para preguntar, <b>is</b> pasa adelante.' },
    { id: 'p2', punto: 'pregunta', tipo: 'escribir', es: '¿Hay preguntas?', q: '___ any questions?', ok: ['Are there'], casi: { 'Do you have': 'Eso es «¿tienen preguntas?», y también se usa. ¿Cómo preguntás si <b>hay</b>?', 'Have you got': 'Eso es «¿tienen preguntas?», y también se usa. ¿Cómo preguntás si <b>hay</b>?' }, errs: { 'there are': 'Así afirma. Para preguntar, <b>are</b> pasa adelante.', 'is there': '<b>Questions</b> es plural: va <b>are</b>.', are: 'Falta <b>there</b>: <b>are there</b>.' }, frase: 'Are there any questions?', porque: 'Preguntás por varias: <b>are there any</b>.' },
    { id: 'p3', punto: 'pregunta', tipo: 'elegir', es: '—¿Hay un baño acá? —Sí.', q: 'Is there a bathroom here? Yes, ___.', ops: ['there is', 'there’s', 'it is'], ok: ['there is'], frase: 'Is there a bathroom here? Yes, there is.', porque: 'Se repite <b>there</b> y en el sí no se acorta.' },
    { id: 'p4', punto: 'pregunta', tipo: 'ordenar', es: '¿Hay médicos en el hospital?', ok: ['Are there any doctors in the hospital?'], frase: 'Are there any doctors in the hospital?', porque: '<b>Are there any</b>, después la cosa y al final el lugar.' },
    { id: 'p5', punto: 'pregunta', tipo: 'escribir', es: '—¿Hay vasos? —No.', q: 'Are there any glasses? No, there ___.', ok: ['aren’t', 'are not', 'aren’t any', 'are not any'], errs: { 'isn’t': 'La pregunta es con <b>are</b>: se contesta <b>aren’t</b>.', are: 'Falta la negación: <b>aren’t</b>.', 'don’t': 'Se contesta con el mismo verbo de la pregunta: <b>aren’t</b>.' }, frase: 'Are there any glasses? No, there aren’t.', porque: 'Se contesta con el mismo verbo: <b>there aren’t</b>.' },
    { id: 'p6', punto: 'pregunta', tipo: 'elegir', es: '¿Hay chicos en la pileta?', q: 'Are there ___ children in the pool?', ops: ['any', 'a', 'one'], ok: ['any'], frase: 'Are there any children in the pool?', porque: 'En la pregunta con plural va <b>any</b>.' },

    { id: 'c1', punto: 'cuantos', tipo: 'elegir', es: '¿Cuántas mujeres hay?', q: 'How many women ___?', ops: ['are there', 'there are', 'is there'], ok: ['are there'], frase: 'How many women are there?', porque: 'En la pregunta, <b>are</b> va antes de <b>there</b>.' },
    { id: 'c2', punto: 'cuantos', tipo: 'escribir', es: '¿Cuántas sillas hay?', q: '___ chairs are there?', ok: ['How many'], errs: { 'how much': '<b>How much</b> es para lo que no se cuenta de a uno. Las sillas se cuentan: <b>how many</b>.', how: 'Falta una palabra: <b>how many</b>.', many: 'Falta <b>how</b> adelante.', 'how often': '<b>How often</b> es «cada cuánto». «Cuántas» es <b>how many</b>.' }, frase: 'How many chairs are there?', porque: '«Cuántas» es <b>how many</b>.' },
    { id: 'c3', punto: 'cuantos', tipo: 'elegir', es: '¿Cuántos cuartos hay en la casa?', q: 'How many ___ are there in the house?', ops: ['rooms', 'room', 'a room'], ok: ['rooms'], frase: 'How many rooms are there in the house?', porque: 'Después de <b>how many</b> va el plural.' },
    { id: 'c4', punto: 'cuantos', tipo: 'ordenar', es: '¿Cuántos autos hay en la calle?', ok: ['How many cars are there in the street?'], frase: 'How many cars are there in the street?', porque: '<b>How many</b>, la cosa, <b>are there</b> y al final el lugar.' },
    { id: 'c5', punto: 'cuantos', tipo: 'escribir', es: '—¿Cuántos baños hay? —Hay uno.', q: 'How many bathrooms are there? ___ one.', ok: ['There’s', 'There is'], errs: { 'there are': 'La pregunta va en plural, pero hay uno solo: <b>there’s</b>.', 'it’s': '<b>It’s</b> es «es». «Hay» es <b>there’s</b>.', is: 'Falta <b>there</b> adelante.' }, frase: 'How many bathrooms are there? There’s one.', porque: 'Es uno solo: <b>there’s one</b>.' },
    { id: 'c6', punto: 'cuantos', tipo: 'elegir', es: '—¿Cuántos tomates hay? —No hay ninguno.', q: 'How many tomatoes are there? There aren’t ___.', ops: ['any', 'some', 'one'], ok: ['any'], frase: 'How many tomatoes are there? There aren’t any.', porque: '«Ninguno» es <b>any</b> con el verbo en negativo.' },

    { id: 'd1', punto: 'despues', tipo: 'elegir', es: 'Hay un perro en el jardín. Es negro.', q: 'There’s a dog in the garden. ___ black.', ops: ['It’s', 'There’s', 'Is'], ok: ['It’s'], frase: 'There’s a dog in the garden. It’s black.', porque: 'Ya lo presentaste: para decir cómo es va <b>it’s</b>.' },
    { id: 'd2', punto: 'despues', tipo: 'escribir', es: 'Hay dos hoteles. Son nuevos.', q: 'There are two hotels. ___ new.', ok: ['They’re', 'They are'], errs: { 'there are': 'Ya los presentaste. Para decir cómo son va <b>they’re</b>.', 'it’s': 'Son dos: va <b>they’re</b>.', are: 'Falta <b>they</b> adelante.', their: 'Suenan igual, pero <b>their</b> es «su». «Son» es <b>they’re</b>.' }, frase: 'There are two hotels. They’re new.', porque: 'Son dos y ya están presentados: <b>they’re</b>.' },
    { id: 'd3', punto: 'despues', tipo: 'elegir', es: 'El auto está en la calle.', q: '___ in the street.', ops: ['The car is', 'There is the car', 'There is car'], ok: ['The car is'], frase: 'The car is in the street.', porque: 'Es «está», no «hay»: se sabe qué auto es y no va <b>there</b>.' },
    { id: 'd4', punto: 'despues', tipo: 'ordenar', es: 'Las llaves están en la mesa.', ok: ['The keys are on the table.'], frase: 'The keys are on the table.', porque: 'Es «están», no «hay»: empieza por <b>the keys</b>.' },
    { id: 'd5', punto: 'despues', tipo: 'escribir', es: 'Hay un restaurante en el hotel. Es muy bueno.', q: 'There’s a restaurant in the hotel. ___ very good.', ok: ['It’s', 'It is'], casi: { its: 'Casi. <b>Its</b>, sin apóstrofo, es «su». ¿Cómo se escribe «es»?' }, errs: { 'there’s': 'Ya lo presentaste. Para decir cómo es va <b>it’s</b>.', 'there is': 'Ya lo presentaste. Para decir cómo es va <b>it is</b>.', is: 'Falta <b>it</b> adelante.', 'they’re': 'Es uno solo: va <b>it’s</b>.' }, frase: 'There’s a restaurant in the hotel. It’s very good.', porque: 'Ya lo presentaste: <b>it’s</b>.' },
    { id: 'd6', punto: 'despues', tipo: 'elegir', es: 'Tenemos dos computadoras.', q: '___ two computers.', ops: ['We’ve got', 'There are', 'We are'], ok: ['We’ve got'], frase: 'We’ve got two computers.', porque: 'Dice «tenemos», no «hay»: va <b>we’ve got</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá qué hay en tu casa o en tu trabajo. Nombrá tres cosas.', modelo: 'There are three rooms in my house. There’s a big table in the kitchen.', trad: 'Hay tres cuartos en mi casa. Hay una mesa grande en la cocina.', mirar: ['Uno: there is. Varios: there are.', 'El lugar suele ir al final.'] },
    { id: 'w2', es: 'Describí tu barrio: qué hay y qué no hay.', modelo: 'There’s a hospital near my house. There aren’t any hotels.', trad: 'Hay un hospital cerca de mi casa. No hay hoteles.', mirar: ['Para uno, there isn’t a.', 'Para varios, there aren’t any.'] },
    { id: 'w3', es: 'Vas a un hotel. Escribí dos preguntas sobre lo que hay.', modelo: 'Is there a restaurant in the hotel? How many beds are there in the room?', trad: '¿Hay un restaurante en el hotel? ¿Cuántas camas hay en la habitación?', mirar: ['El verbo va antes de there.', 'Después de how many va plural.'] },
  ],
  // Pronunciación escrita, con la misma notación que Technical English: la tilde marca la sílaba fuerte.
  pron: `a:a an:an any:éni are:ar aren't:árent bank:bank bathroom:bázrum bathrooms:bázrums beds:beds big:big black:blak books:buks boxes:bókses but:bat car:car cars:cars cat:cat chair:cher chairs:chers children:chíldren computers:kompiúters
dishes:díshes doctors:dóctors dog:dog five:fáiv for:for garden:gárden glasses:gláses good:gud got:got great:gréit here:jíer hospital:jóspital hotel:joutél hotels:joutéls house:jáus how:jáu in:in is:is isn't:íssent it:it it's:its keys:kíis
kitchen:kíchen knives:náivs lot:lot many:méni meeting:míiting my:mái near:níer new:niu no:nóu of:ov office:ófis old:óuld on:on one:uán people:píipol pool:pul printer:prínter problem:práblem questions:kuéschons restaurant:réstorant
room:rum rooms:rums shops:shops some:sam street:stríit table:téibol the:de there:der there's:ders they're:dér thirty:zérti this:dis three:zri today:tudéi tomatoes:toméitous two:tu umbrella:ambréla very:véri we've:uív women:uímen yes:ies`,
};
