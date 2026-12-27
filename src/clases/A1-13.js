// Clase «preposiciones de lugar». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A1-13 (oskarko, CC BY 4.0).
export default {
  id: 'A1-13',
  titulo: 'In, on, under: dónde está', corto: 'in, on, under',
  bajada: 'Vas a poder decir dónde está algo y entender cuando te lo indican.',
  centro: { en: 'in the box, on the box, under the box', es: 'adentro, arriba y debajo de la caja', texto: 'Estas palabras van <b>antes</b> del lugar. En español «en» sirve para casi todo; en inglés hay que mirar dónde está la cosa.' },
  ramas: [
    {
      punto: 'caja', titulo: 'In, on, under', resumen: 'Adentro, arriba, debajo',
      texto: ['<b>In</b> es adentro de algo. <b>On</b> es apoyado sobre algo, tocándolo: también sirve para lo que está colgado en la pared, <b>on</b> the wall. <b>Under</b> es debajo.', 'Ninguna lleva <b>of</b>: <b>under</b> the table, debajo <b>de</b> la mesa.'],
      cabezas: ['Palabra', 'Ejemplo', 'Dónde'],
      tabla: [['in', 'in the box', 'adentro'], ['on', 'on the box', 'arriba, tocando'], ['under', 'under the box', 'debajo']],
      frases: [['The keys are in my bag.', 'Las llaves están en mi bolso.'], ['Your phone is on the table.', 'Tu teléfono está en la mesa.'], ['The cat is under the chair.', 'El gato está debajo de la silla.']],
      error: ['The book is in the table.', 'The book is on the table.'],
      guiada: { es: 'El pasaporte está en la cama.', q: 'The passport is ___ the bed.', frase: 'The passport is on the bed.', ok: 'on', ops: { in: '<b>In</b> es adentro. El pasaporte está apoyado arriba: <b>on</b>.', on: 'Está apoyado arriba, tocando la cama.', under: '<b>Under</b> es debajo. Está arriba: <b>on</b>.' } },
    },
    {
      punto: 'lado', titulo: 'Next to, near, between', resumen: 'Al lado, cerca, entre',
      texto: ['<b>Next to</b> es al lado, pegado. <b>Near</b> es cerca, pero no pegado. <b>Between</b> es entre dos cosas, unidas con <b>and</b>: <b>between</b> the bank <b>and</b> the hotel.', 'Acá tampoco va <b>of</b>. «Al lado <b>de</b>» es next <b>to</b>, y «cerca <b>de</b>» es <b>near</b> solo.'],
      frases: [['The bank is next to the hotel.', 'El banco está al lado del hotel.'], ['I live near the park.', 'Vivo cerca del parque.'], ['The bathroom is between the two rooms.', 'El baño está entre los dos cuartos.']],
      error: ['My house is near of the school.', 'My house is near the school.'],
      guiada: { es: 'La silla está al lado de la ventana.', q: 'The chair is ___ the window.', frase: 'The chair is next to the window.', ok: 'next to', ops: { 'next of': '«Al lado de» es next <b>to</b>, no <b>of</b>.', 'next to': '«Al lado de» es <b>next to</b>.', next: 'Falta <b>to</b>: <b>next to</b>.' } },
    },
    {
      punto: 'frente', titulo: 'Adelante, detrás, enfrente', resumen: 'In front of, behind, opposite',
      texto: ['<b>In front of</b> es adelante de algo, y es la única que lleva <b>of</b>. <b>Behind</b> es detrás, sin nada más.', 'Cuidado con «enfrente». Si es cruzando la calle o cara a cara, va <b>opposite</b>: The bank is <b>opposite</b> the park. No se dice «in front of».'],
      frases: [['The car is in front of the house.', 'El auto está adelante de la casa.'], ['The garden is behind the house.', 'El jardín está detrás de la casa.'], ['The hotel is opposite the park.', 'El hotel está enfrente del parque.']],
      error: ['The dog is behind of the door.', 'The dog is behind the door.'],
      guiada: { es: 'El restaurante está enfrente del banco, cruzando la calle.', q: 'The restaurant is ___ the bank.', frase: 'The restaurant is opposite the bank.', ok: 'opposite', ops: { 'in front of': 'Eso es adelante, del mismo lado. Cruzando la calle va <b>opposite</b>.', opposite: 'Cruzando la calle, cara a cara: <b>opposite</b>.', behind: '<b>Behind</b> es detrás.' } },
    },
    {
      punto: 'altura', titulo: 'Above y below', resumen: 'Más arriba y más abajo',
      texto: ['<b>Above</b> es más arriba, pero <b>sin tocar</b>. La lámpara que cuelga está <b>above</b> the table; la taza apoyada está <b>on</b> the table.', '<b>Below</b> es más abajo, por ejemplo en otro piso. Si está justo debajo de un mueble, lo común es <b>under</b>.'],
      frases: [['The lamp is above the table.', 'La lámpara está encima de la mesa.'], ['Our office is above the bank.', 'Nuestra oficina está arriba del banco.'], ['The restaurant is below the hotel.', 'El restaurante está abajo del hotel.']],
      error: ['The sun is on the house.', 'The sun is above the house.'],
      guiada: { es: 'Hay una ventana más arriba de la puerta.', q: 'There’s a window ___ the door.', frase: 'There’s a window above the door.', ok: 'above', ops: { on: '<b>On</b> es apoyado, tocando. Está más arriba: <b>above</b>.', above: 'Más arriba y sin apoyarse: <b>above</b>.', below: '<b>Below</b> es más abajo.' } },
    },
    {
      punto: 'donde', titulo: 'Preguntar dónde está', resumen: 'Where is…? Where are…?',
      texto: ['Para uno, <b>Where is</b> o <b>Where’s</b>. Para varios, <b>Where are</b>: <b>Where are</b> my shoes?', 'Al contestar va <b>it’s</b> si es una cosa y <b>they’re</b> si son varias. En español alcanza con «está en la mesa»; en inglés siempre hay que decir quién: <b>it</b> is on the table.'],
      frases: [['Where’s the bathroom? It’s next to the kitchen.', '¿Dónde está el baño? Está al lado de la cocina.'], ['Where are my keys? They’re in the car.', '¿Dónde están mis llaves? Están en el auto.'], ['Is the bank near here?', '¿El banco está cerca de acá?']],
      error: ['Where’s my bag? Is under the bed.', 'Where’s my bag? It’s under the bed.'],
      guiada: { es: '—¿Dónde está el perro? —Está en el jardín.', q: 'Where’s the dog? ___ in the garden.', frase: 'Where’s the dog? It’s in the garden.', ok: 'It’s', ops: { Is: 'Falta decir quién: <b>it’s</b>.', 'It’s': '«Está», para una cosa o un animal, es <b>it’s</b>.', 'There’s': '<b>There’s</b> es «hay». «Está» es <b>it’s</b>.' } },
    },
    {
      punto: 'en', titulo: '«En» se dice de tres formas', resumen: 'In Rosario, on the table, at work',
      texto: ['Con ciudades, países, calles y cuartos va <b>in</b>. Sobre una superficie, <b>on</b>. Con la casa, el trabajo y la escuela, <b>at</b>.', '<b>At home</b> y <b>at work</b> van sin <b>the</b>, como viste en la clase de artículos.'],
      cabezas: ['Palabra', 'Ejemplo', 'Va con'],
      tabla: [['in', 'in Rosario', 'ciudad, país, cuarto'], ['on', 'on the wall', 'superficie'], ['at', 'at work', 'casa, trabajo, escuela']],
      frases: [['I live in Mendoza.', 'Vivo en Mendoza.'], ['Ana is at home today.', 'Ana está en casa hoy.'], ['There’s a picture on the wall.', 'Hay un cuadro en la pared.']],
      error: ['I’m in home.', 'I’m at home.'],
      guiada: { es: 'Mi papá está en el trabajo.', q: 'My dad is ___ work.', frase: 'My dad is at work.', ok: 'at', ops: { in: 'Con <b>work</b> va <b>at</b>, no <b>in</b>.', on: '<b>On</b> es sobre una superficie. Con <b>work</b> va <b>at</b>.', at: 'Con la casa, el trabajo y la escuela va <b>at</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Una videollamada', texto: 'Carlos se mudó y le muestra la casa a Sofía por el teléfono.',
    lineas: [
      ['Sofía', 'Where is your new house?', '¿Dónde está tu casa nueva?', 'donde'],
      ['Carlos', 'It’s in Rosario.', 'Está en Rosario.', 'en'],
      ['Sofía', 'Great! Is it near the hospital?', '¡Buenísimo! ¿Está cerca del hospital?', 'lado'],
      ['Carlos', 'Yes, it’s opposite the hospital.', 'Sí, está enfrente del hospital.', 'frente'],
      ['Sofía', 'I like the picture above the table.', 'Me gusta el cuadro que está arriba de la mesa.', 'altura'],
      ['Carlos', 'That’s my dog. He’s under the table now!', 'Ese es mi perro. ¡Ahora está debajo de la mesa!', 'caja'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase)
  ejercicios: [
    { id: 'c1', punto: 'caja', tipo: 'elegir', es: 'Los vasos están adentro de la caja.', q: 'The glasses are ___ the box.', ops: ['in', 'on', 'under'], ok: ['in'], frase: 'The glasses are in the box.', porque: 'Adentro es <b>in</b>.' },
    { id: 'c2', punto: 'caja', tipo: 'escribir', es: 'Tu computadora está en la mesa.', q: 'Your computer is ___ the table.', ok: ['on'], errs: { in: '<b>In</b> es adentro. Está apoyada arriba: <b>on</b>.', under: '<b>Under</b> es debajo. Está arriba: <b>on</b>.', at: 'Está apoyada sobre la mesa: <b>on</b>.', above: '<b>Above</b> es arriba sin tocar. Está apoyada: <b>on</b>.' }, frase: 'Your computer is on the table.', porque: 'Está apoyada arriba: <b>on</b>.' },
    { id: 'c3', punto: 'caja', tipo: 'elegir', es: 'El gato está debajo de la cama.', q: 'The cat is ___ the bed.', ops: ['under', 'on', 'under of'], ok: ['under'], frase: 'The cat is under the bed.', porque: '«Debajo de» es <b>under</b>, sin <b>of</b>.' },
    { id: 'c4', punto: 'caja', tipo: 'ordenar', es: 'El pasaporte está en mi bolso.', ok: ['The passport is in my bag.'], frase: 'The passport is in my bag.', porque: '<b>In</b> va antes del lugar: <b>in my bag</b>.' },
    { id: 'c5', punto: 'caja', tipo: 'escribir', es: 'El perro está debajo de la mesa.', q: 'The dog is ___ the table.', ok: ['under'], casi: { below: '<b>Below</b> es más abajo. Justo debajo de un mueble, ¿cuál es la común?' }, errs: { 'under of': '«Debajo de» es <b>under</b>, sin <b>of</b>.', on: '<b>On</b> es arriba, apoyado. Debajo es <b>under</b>.', in: '<b>In</b> es adentro. Debajo es <b>under</b>.' }, frase: 'The dog is under the table.', porque: '«Debajo de» es <b>under</b>.' },
    { id: 'c6', punto: 'caja', tipo: 'elegir', es: 'Hay dos cuadros en la pared.', q: 'There are two pictures ___ the wall.', ops: ['on', 'in', 'under'], ok: ['on'], frase: 'There are two pictures on the wall.', porque: 'Lo que cuelga toca la pared: <b>on the wall</b>.' },

    { id: 'l1', punto: 'lado', tipo: 'elegir', es: 'El hotel está al lado del restaurante.', q: 'The hotel is ___ the restaurant.', ops: ['next to', 'next of', 'next'], ok: ['next to'], frase: 'The hotel is next to the restaurant.', porque: '«Al lado de» es <b>next to</b>.' },
    { id: 'l2', punto: 'lado', tipo: 'escribir', es: 'Mi casa está cerca del hospital.', q: 'My house is ___ the hospital.', ok: ['near'], casi: { 'close to': '<b>Close to</b> está bien. ¿Cuál es la palabra de esta clase?', 'near to': 'Se entiende, pero lo común es sin <b>to</b>.' }, errs: { 'near of': '«Cerca de» es <b>near</b>, sin <b>of</b>.', 'next to': '<b>Next to</b> es pegado, al lado. «Cerca» es <b>near</b>.' }, frase: 'My house is near the hospital.', porque: '«Cerca de» es <b>near</b>, solo.' },
    { id: 'l3', punto: 'lado', tipo: 'elegir', es: 'El baño está entre la cocina y mi cuarto.', q: 'The bathroom is ___ the kitchen and my room.', ops: ['between', 'near', 'next to'], ok: ['between'], frase: 'The bathroom is between the kitchen and my room.', porque: 'Está en el medio de dos lugares: <b>between</b>.' },
    { id: 'l4', punto: 'lado', tipo: 'ordenar', es: 'Laura está al lado de la ventana.', ok: ['Laura is next to the window.'], frase: 'Laura is next to the window.', porque: '<b>Next to</b> va junto, antes del lugar.' },
    { id: 'l5', punto: 'lado', tipo: 'escribir', es: 'La cama está al lado de la puerta.', q: 'The bed is ___ the door.', ok: ['next to'], casi: { beside: '<b>Beside</b> está bien. ¿Cómo queda con las dos palabras de esta clase?', by: '<b>By</b> está bien. ¿Cómo queda con las dos palabras de esta clase?' }, errs: { 'next of': '«Al lado de» es next <b>to</b>, no <b>of</b>.', next: 'Falta <b>to</b>: <b>next to</b>.', near: '<b>Near</b> es cerca. Pegado, al lado, es <b>next to</b>.' }, frase: 'The bed is next to the door.', porque: '«Al lado de» es <b>next to</b>.' },
    { id: 'l6', punto: 'lado', tipo: 'elegir', es: 'El parque está entre el banco y la escuela.', q: 'The park is between the bank ___ the school.', ops: ['and', 'to', 'of'], ok: ['and'], frase: 'The park is between the bank and the school.', porque: '<b>Between</b> une dos lugares con <b>and</b>.' },

    { id: 'f1', punto: 'frente', tipo: 'elegir', es: 'El auto está adelante de la casa.', q: 'The car is ___ the house.', ops: ['in front of', 'in front', 'behind'], ok: ['in front of'], frase: 'The car is in front of the house.', porque: '«Adelante de» es <b>in front of</b>, con <b>of</b>.' },
    { id: 'f2', punto: 'frente', tipo: 'escribir', es: 'El jardín está detrás de la casa.', q: 'The garden is ___ the house.', ok: ['behind'], errs: { 'behind of': '«Detrás de» es <b>behind</b>, sin <b>of</b>.', 'in front of': 'Eso es adelante. Detrás es <b>behind</b>.', back: '<b>Back</b> no va solo acá. «Detrás de» es <b>behind</b>.', opposite: '<b>Opposite</b> es enfrente. Detrás es <b>behind</b>.' }, frase: 'The garden is behind the house.', porque: '«Detrás de» es <b>behind</b>, solo.' },
    { id: 'f3', punto: 'frente', tipo: 'elegir', es: 'El hotel está enfrente del banco, cruzando la calle.', q: 'The hotel is ___ the bank.', ops: ['opposite', 'in front of', 'behind'], ok: ['opposite'], frase: 'The hotel is opposite the bank.', porque: 'Cruzando la calle es <b>opposite</b>.' },
    { id: 'f4', punto: 'frente', tipo: 'ordenar', es: 'Tus zapatos están detrás de la puerta.', ok: ['Your shoes are behind the door.'], frase: 'Your shoes are behind the door.', porque: '<b>Behind</b> va antes del lugar, sin <b>of</b>.' },
    { id: 'f5', punto: 'frente', tipo: 'escribir', es: 'Hay un auto adelante del colectivo.', q: 'There’s a car ___ the bus.', ok: ['in front of'], errs: { 'in front': 'Falta <b>of</b>: <b>in front of</b>.', 'front of': 'Falta <b>in</b>: <b>in front of</b>.', 'in the front of': 'Va sin <b>the</b>: <b>in front of</b>.', opposite: '<b>Opposite</b> es enfrente, cara a cara. Adelante es <b>in front of</b>.', behind: '<b>Behind</b> es detrás. Adelante es <b>in front of</b>.' }, frase: 'There’s a car in front of the bus.', porque: '«Adelante de» son tres palabras: <b>in front of</b>.' },
    { id: 'f6', punto: 'frente', tipo: 'elegir', es: 'La escuela está enfrente del parque, cruzando la calle.', q: 'The school is ___ the park.', ops: ['opposite', 'opposite of', 'in front'], ok: ['opposite'], frase: 'The school is opposite the park.', porque: '<b>Opposite</b> va solo, sin <b>of</b>.' },

    { id: 'a1', punto: 'altura', tipo: 'elegir', es: 'La lámpara cuelga encima de la mesa, sin tocarla.', q: 'The lamp is ___ the table.', ops: ['above', 'on', 'below'], ok: ['above'], frase: 'The lamp is above the table.', porque: 'Está más arriba y no la toca: <b>above</b>.' },
    { id: 'a2', punto: 'altura', tipo: 'escribir', es: 'El restaurante está un piso más abajo que la oficina.', q: 'The restaurant is ___ the office.', ok: ['below'], casi: { under: '<b>Under</b> se entiende. Para algo que está más abajo, en otro piso, ¿cuál va mejor?' }, errs: { above: '<b>Above</b> es más arriba. Más abajo es <b>below</b>.', 'below of': '<b>Below</b> va solo, sin <b>of</b>.' }, frase: 'The restaurant is below the office.', porque: 'Más abajo, en otro piso: <b>below</b>.' },
    { id: 'a3', punto: 'altura', tipo: 'elegir', es: 'El gato está acostado arriba de la cama.', q: 'The cat is ___ the bed.', ops: ['on', 'above', 'below'], ok: ['on'], frase: 'The cat is on the bed.', porque: 'Está apoyado, tocando la cama: <b>on</b>.' },
    { id: 'a4', punto: 'altura', tipo: 'ordenar', es: 'Nuestra oficina está arriba del banco.', ok: ['Our office is above the bank.'], frase: 'Our office is above the bank.', porque: 'Está en un piso más alto: <b>above</b>.' },
    { id: 'a5', punto: 'altura', tipo: 'escribir', es: 'Hay un cuadro en la pared, más arriba de la cama.', q: 'There’s a picture ___ the bed.', ok: ['above'], casi: { over: '<b>Over</b> está bien. ¿Cuál es la palabra de esta clase?' }, errs: { on: '<b>On</b> the bed es apoyado en la cama. Más arriba es <b>above</b>.', 'above of': '<b>Above</b> va solo, sin <b>of</b>.', below: '<b>Below</b> es más abajo. Más arriba es <b>above</b>.' }, frase: 'There’s a picture above the bed.', porque: 'Está más arriba y no toca la cama: <b>above</b>.' },
    { id: 'a6', punto: 'altura', tipo: 'elegir', es: '¿Cuál dice que la lámpara está apoyada en la mesa?', q: '', ops: ['The lamp is on the table.', 'The lamp is above the table.', 'The lamp is below the table.'], ok: ['The lamp is on the table.'], frase: 'The lamp is on the table.', porque: 'Apoyada, tocando, es <b>on</b>.' },

    { id: 'd1', punto: 'donde', tipo: 'elegir', es: '¿Dónde está el hospital?', q: 'Where ___ the hospital?', ops: ['is', 'are', 'does'], ok: ['is'], frase: 'Where is the hospital?', porque: 'Es uno solo: <b>where is</b>.' },
    { id: 'd2', punto: 'donde', tipo: 'escribir', es: '¿Dónde están mis zapatos?', q: 'Where ___ my shoes?', ok: ['are'], errs: { is: 'Son varios: va <b>are</b>.', do: '«Están» es de to be: va <b>are</b>, sin <b>do</b>.', 'are there': '<b>There</b> es para «hay». «Están» es solo <b>are</b>.' }, frase: 'Where are my shoes?', porque: 'Son varios: <b>where are</b>.' },
    { id: 'd3', punto: 'donde', tipo: 'elegir', es: '—¿Dónde están las llaves? —Están en la mesa.', q: 'Where are the keys? ___ on the table.', ops: ['They’re', 'It’s', 'There are'], ok: ['They’re'], frase: 'Where are the keys? They’re on the table.', porque: '«Están», para varias, es <b>they’re</b>.' },
    { id: 'd4', punto: 'donde', tipo: 'ordenar', es: '¿Dónde está tu hermana?', ok: ['Where is your sister?'], frase: 'Where is your sister?', porque: 'Primero <b>where</b>, después <b>is</b> y la persona.' },
    { id: 'd5', punto: 'donde', tipo: 'escribir', es: '—¿Dónde está mi teléfono? —Está debajo de la cama.', q: 'Where’s my phone? ___ under the bed.', ok: ['It’s', 'It is'], errs: { is: 'Falta <b>it</b>: en inglés siempre se dice quién o qué.', 'there’s': '<b>There’s</b> es «hay». «Está» es <b>it’s</b>.', 'there is': '<b>There is</b> es «hay». «Está» es <b>it is</b>.', 'they’re': 'Es uno solo: <b>it’s</b>.' }, frase: 'Where’s my phone? It’s under the bed.', porque: '«Está», para una cosa, es <b>it’s</b>.' },
    { id: 'd6', punto: 'donde', tipo: 'elegir', es: '¿El perro está en el jardín?', q: '___ in the garden?', ops: ['Is the dog', 'The dog is', 'Does the dog'], ok: ['Is the dog'], frase: 'Is the dog in the garden?', porque: 'Para preguntar, <b>is</b> pasa adelante.' },

    { id: 'e1', punto: 'en', tipo: 'elegir', es: 'Vivo en Córdoba.', q: 'I live ___ Córdoba.', ops: ['in', 'on', 'at'], ok: ['in'], frase: 'I live in Córdoba.', porque: 'Con ciudades y países va <b>in</b>.' },
    { id: 'e2', punto: 'en', tipo: 'escribir', es: 'Estoy en casa.', q: 'I’m ___ home.', ok: ['at'], errs: { in: 'Con <b>home</b> va <b>at</b>, no <b>in</b>.', on: 'Con <b>home</b> va <b>at</b>, no <b>on</b>.', 'at the': '<b>At home</b> va sin <b>the</b>.', 'in the': 'Es <b>at home</b>, sin <b>the</b>.' }, frase: 'I’m at home.', porque: '«En casa» es <b>at home</b>.' },
    { id: 'e3', punto: 'en', tipo: 'elegir', es: 'Laura está en el trabajo.', q: 'Laura is ___ work.', ops: ['at', 'in', 'on'], ok: ['at'], frase: 'Laura is at work.', porque: '«En el trabajo» es <b>at work</b>.' },
    { id: 'e4', punto: 'en', tipo: 'ordenar', es: 'Mis padres viven en Chile.', ok: ['My parents live in Chile.'], frase: 'My parents live in Chile.', porque: 'Con países va <b>in</b>.' },
    { id: 'e5', punto: 'en', tipo: 'escribir', es: 'El café está en la mesa.', q: 'The coffee is ___ the table.', ok: ['on'], errs: { in: '<b>In</b> es adentro. Está apoyado sobre la mesa: <b>on</b>.', at: '<b>At</b> va con la casa o el trabajo. Sobre la mesa es <b>on</b>.' }, frase: 'The coffee is on the table.', porque: 'La mesa es una superficie: <b>on</b>.' },
    { id: 'e6', punto: 'en', tipo: 'elegir', es: 'Ana está en la cocina.', q: 'Ana is ___ the kitchen.', ops: ['in', 'on', 'under'], ok: ['in'], frase: 'Ana is in the kitchen.', porque: 'Está adentro de un cuarto: <b>in</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá dónde están tres cosas de tu cuarto o tu cocina.', modelo: 'The table is next to the window. My keys are on the table. My shoes are under the bed.', trad: 'La mesa está al lado de la ventana. Mis llaves están en la mesa. Mis zapatos están debajo de la cama.', mirar: ['Apoyado es on; adentro, in.', 'Solo in front of lleva of.'] },
    { id: 'w2', es: 'Explicá dónde está tu casa o tu trabajo.', modelo: 'My house is in Salta. It’s near the hospital and opposite the park.', trad: 'Mi casa está en Salta. Está cerca del hospital y enfrente del parque.', mirar: ['Con ciudades va in.', 'Cruzando la calle es opposite.'] },
    { id: 'w3', es: 'No encontrás algo. Preguntá dónde está y escribí la respuesta.', modelo: 'Where are my glasses? They’re in your bag.', trad: '¿Dónde están mis lentes? Están en tu bolso.', mirar: ['Uno: where is. Varios: where are.', 'La respuesta empieza con it’s o they’re.'] },
  ],
  // Pronunciación escrita, con la misma notación que Technical English: la tilde marca la sílaba fuerte.
  pron: `a:a above:abáv ana:ána and:and are:ar at:at bag:bag bank:bank bathroom:bázrum bed:bed behind:bijáind below:bilóu between:bituíin box:boks bus:bas car:car cat:cat chair:cher chile:chíli coffee:cófi computer:kompiúter córdoba:córdoba
dad:dad dog:dog door:dor front:frant garden:gárden glasses:gláses great:gréit he's:jis here:jíer home:jóum hospital:jóspital hotel:joutél house:jáus i:ái i'm:áim in:in is:is it:it it's:its keys:kíis kitchen:kíchen lamp:lamp laura:lóra
like:láik live:liv mendoza:mendóza my:mái near:níer new:niu next:nekst now:náu of:ov office:ófis on:on opposite:óposit our:áuer parents:pérents park:park passport:pásport phone:fóun picture:píkcher pictures:píkchers restaurant:réstorant
room:rum rooms:rums rosario:rosário salta:sálta school:skul shoes:shus sister:síster table:téibol that's:dats the:de there:der there's:ders they're:dér to:tu today:tudéi two:tu under:ánder wall:uól where:uér where's:uérs window:uíndou
work:uérk yes:ies your:ior`,
};
