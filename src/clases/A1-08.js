// Clase «artículos». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A1-08 (oskarko, CC BY 4.0).
export default {
  id: 'A1-08',
  titulo: 'A, an, the: un, el o nada', corto: 'a, an, the',
  bajada: 'Vas a poder nombrar cosas y trabajos, y saber cuándo el inglés no pone nada.',
  centro: { en: 'a dog, the dog, dogs', es: 'un perro, el perro, los perros en general', texto: '<b>A</b> y <b>an</b> son «un» o «una». <b>The</b> es «el», «la», «los» y «las». Y muchas veces, donde en español va «el» o «los», en inglés no va nada.' },
  ramas: [
    {
      punto: 'uno', titulo: 'A: un, una', resumen: 'Una sola cosa, cualquiera',
      texto: ['<b>A</b> sirve para «un» y para «una»: <b>a</b> brother, <b>a</b> sister. Se usa cuando hablás de una cosa sin decir cuál.', 'Como quiere decir una sola, nunca va con un plural: <b>a</b> dog, pero <b>dogs</b>. Y si es una sola, no se puede dejar afuera: I need <b>a</b> chair.'],
      frases: [['I’ve got a dog.', 'Tengo un perro.'], ['She needs a new phone.', 'Ella necesita un teléfono nuevo.'], ['We’ve got a big garden.', 'Tenemos un jardín grande.']],
      error: ['I need chair.', 'I need a chair.'],
      guiada: { es: 'Necesito una mesa.', q: 'I need ___.', frase: 'I need a table.', ok: 'a table', ops: { table: 'Es una sola: falta <b>a</b> adelante.', 'a table': '<b>A</b> es «un» o «una».', 'a tables': '<b>A</b> es una sola: no va con plural.' } },
    },
    {
      punto: 'sonido', titulo: 'A o an', resumen: 'Lo decide el sonido que sigue',
      texto: ['Si lo que sigue empieza con <b>sonido</b> de vocal, <b>a</b> pasa a ser <b>an</b>: <b>an</b> apple, <b>an</b> idea. La <b>n</b> evita que choquen las dos vocales.', 'Cuenta cómo suena, no cómo se escribe. Y manda la palabra que está justo después: <b>a</b> car, pero <b>an</b> old car.'],
      cabezas: ['Palabra', 'Con a o an', 'Empieza con'],
      tabla: [['hour', 'an hour', 'la h no suena'], ['uniform', 'a uniform', 'suena «iu»'], ['old car', 'an old car', 'sonido de o'], ['new office', 'a new office', 'sonido de n']],
      frases: [['I want an apple.', 'Quiero una manzana.'], ['I’ve got an interview today.', 'Hoy tengo una entrevista.'], ['The class is an hour.', 'La clase dura una hora.']],
      error: ['I need a hour.', 'I need an hour.'],
      guiada: { es: 'Tengo una idea.', q: 'I’ve got ___ idea.', frase: 'I’ve got an idea.', ok: 'an', ops: { a: '<b>Idea</b> empieza con sonido de vocal: va <b>an</b>.', an: '<b>Idea</b> empieza con sonido de vocal.', the: '<b>The</b> es «la». Acá dice «una».' } },
    },
    {
      punto: 'trabajo', titulo: 'Decir de qué trabajás', resumen: 'I’m a nurse, y no «I’m nurse»',
      texto: ['En español decimos «soy enfermera», sin nada en el medio. En inglés hace falta <b>a</b> o <b>an</b>: I’m <b>a</b> nurse.', 'Se elige igual que siempre, por el sonido: <b>a</b> teacher, <b>an</b> engineer. Si son varios, no va: they’re doctors.'],
      frases: [['I’m a teacher.', 'Soy profesora.'], ['He’s an electrician.', 'Él es electricista.'], ['They’re nurses.', 'Son enfermeros.']],
      error: ['She is doctor.', 'She is a doctor.'],
      guiada: { es: 'Laura es abogada.', q: 'Laura is ___.', frase: 'Laura is a lawyer.', ok: 'a lawyer', ops: { lawyer: 'Con los trabajos hace falta <b>a</b> o <b>an</b>.', 'a lawyer': 'Los trabajos llevan <b>a</b> o <b>an</b>.', 'the lawyer': 'Eso es «Laura es <b>la</b> abogada». Para decir de qué trabaja, va <b>a</b>.' } },
    },
    {
      punto: 'the', titulo: 'The: el, la, los, las', resumen: 'Ya se sabe cuál es',
      texto: ['Usá <b>the</b> cuando la otra persona sabe de cuál hablás: porque ya la nombraste, porque es clara o porque hay una sola, como <b>the</b> sun, el sol.', 'Primero <b>a</b>, después <b>the</b>: I’ve got <b>a</b> dog. <b>The</b> dog is black. Y no cambia nunca:'],
      cabezas: ['Uno', 'Más de uno', 'En español'],
      tabla: [['the brother', 'the brothers', 'el, los'], ['the sister', 'the sisters', 'la, las']],
      frases: [['I’ve got a cat. The cat is white.', 'Tengo un gato. El gato es blanco.'], ['The shops are open.', 'Los negocios están abiertos.'], ['The sun is hot today.', 'Hoy el sol está fuerte.']],
      error: ['I’ve got a cat. A cat is white.', 'I’ve got a cat. The cat is white.'],
      guiada: { es: 'Los platos están en la cocina.', q: '___ dishes are in the kitchen.', frase: 'The dishes are in the kitchen.', ok: 'The', ops: { A: '<b>A</b> es «un» o «una», y <b>dishes</b> es plural.', The: '«Los» es <b>the</b>, igual que «el» y «la».', Thes: '<b>The</b> no tiene plural: es siempre igual.' } },
    },
    {
      punto: 'general', titulo: 'En general, nada', resumen: 'I like dogs, sin the',
      texto: ['«Me gustan <b>los</b> perros» habla de todos los perros. En inglés, cuando es en general, no va <b>the</b>: I like <b>dogs</b>.', 'Si son unos en particular, <b>the</b> vuelve: <b>the</b> dogs in my street, los perros de mi calle. Con cosas como el café pasa lo mismo: I like <b>coffee</b>.'],
      frases: [['Children like football.', 'A los chicos les gusta el fútbol.'], ['I don’t like coffee.', 'No me gusta el café.'], ['The dogs in my street are big.', 'Los perros de mi calle son grandes.']],
      error: ['I like the big cities.', 'I like big cities.'],
      guiada: { es: 'Me gustan las ciudades grandes (en general).', q: 'I like ___.', frase: 'I like big cities.', ok: 'big cities', ops: { 'the big cities': 'Con <b>the</b> serían unas en particular. En general, no va nada.', 'big cities': 'Hablás de todas, en general: no va nada.', 'a big cities': '<b>A</b> es una sola: no va con plural.' } },
    },
    {
      punto: 'fijas', titulo: 'Las que van sin the', resumen: 'At home, play football, English',
      texto: ['Tampoco llevan <b>the</b> los idiomas (<b>English</b>), los deportes (play <b>football</b>) ni las comidas del día (have <b>lunch</b>).', 'Y hay lugares que se dicen sin nada: <b>at home</b>, <b>at work</b>, <b>at school</b>, <b>go to bed</b>. Los demás sí lo llevan: go to <b>the</b> bank, at <b>the</b> office.'],
      frases: [['English is easy.', 'El inglés es fácil.'], ['I have breakfast at home.', 'Desayuno en casa.'], ['She is at work.', 'Ella está en el trabajo.']],
      error: ['I play the football.', 'I play football.'],
      guiada: { es: 'Juego al fútbol los sábados.', q: 'I play ___ on Saturdays.', frase: 'I play football on Saturdays.', ok: 'football', ops: { 'the football': 'Con los deportes no va <b>the</b>.', football: 'Los deportes van sin nada adelante.', 'a football': '<b>A football</b> es una pelota. El deporte va sin nada.' } },
    },
  ],
  dialogo: {
    titulo: 'Un vecino nuevo', texto: 'Carla conoce a Diego y le pregunta de qué trabaja.',
    lineas: [
      ['Carla', 'Are you a nurse?', '¿Sos enfermero?', 'trabajo'],
      ['Diego', 'No, I’m a cook. I’ve got a restaurant.', 'No, soy cocinero. Tengo un restaurante.', 'uno'],
      ['Carla', 'Great! I like restaurants.', '¡Buenísimo! Me gustan los restaurantes.', 'general'],
      ['Diego', 'The restaurant is next to the bank.', 'El restaurante está al lado del banco.', 'the'],
      ['Carla', 'I don’t have lunch at home. Are you open today?', 'No almuerzo en casa. ¿Abren hoy?', 'fijas'],
      ['Diego', 'Yes, we open in an hour.', 'Sí, abrimos en una hora.', 'sonido'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase)
  ejercicios: [
    { id: 'u1', punto: 'uno', tipo: 'elegir', es: 'Tengo un perro.', q: 'I’ve got ___.', ops: ['a dog', 'dog', 'a dogs'], ok: ['a dog'], frase: 'I’ve got a dog.', porque: 'Es uno solo: <b>a</b> y la palabra sin -s.' },
    { id: 'u2', punto: 'uno', tipo: 'escribir', pide: 'Escribí dos palabras, con «chair»', es: 'Necesito una silla.', q: 'I need ___.', ok: ['a chair'], casi: { 'one chair': '<b>One</b> es el número uno: remarca la cantidad. ¿Cómo decís «una» cualquiera?' }, errs: { chair: 'Es una sola: falta <b>a</b> adelante.', 'an chair': '<b>An</b> va antes de sonido de vocal. Acá va <b>a</b>.', 'the chair': '<b>The chair</b> es «la silla». Acá dice «una».', 'a chairs': '<b>A</b> es una sola: va sin <b>-s</b>.' }, frase: 'I need a chair.', porque: '«Una», sin decir cuál, es <b>a</b>.' },
    { id: 'u3', punto: 'uno', tipo: 'elegir', es: 'Tenemos dos gatos.', q: 'We’ve got ___.', ops: ['two cats', 'a two cats', 'a cats'], ok: ['two cats'], frase: 'We’ve got two cats.', porque: 'Son dos: <b>a</b> no va con plural.' },
    { id: 'u4', punto: 'uno', tipo: 'ordenar', es: 'Ella tiene una bici nueva.', ok: ['She has got a new bike.'], frase: 'She has got a new bike.', porque: '<b>A</b> va primero, después <b>new</b> y al final <b>bike</b>.' },
    { id: 'u5', punto: 'uno', tipo: 'escribir', es: '¿Tenés una lapicera?', q: 'Have you got ___ pen?', ok: ['a'], casi: { one: '<b>One</b> es el número uno: remarca la cantidad. ¿Cómo decís «una» cualquiera?' }, errs: { an: '<b>An</b> va antes de sonido de vocal. <b>Pen</b> empieza con p.', the: '<b>The</b> es «la». Acá sirve cualquiera: <b>a</b>.' }, frase: 'Have you got a pen?', porque: 'Pedís una cualquiera: <b>a</b>.' },
    { id: 'u6', punto: 'uno', tipo: 'elegir', es: 'Es un buen hotel.', q: 'It’s ___.', ops: ['a good hotel', 'good hotel', 'good a hotel'], ok: ['a good hotel'], frase: 'It’s a good hotel.', porque: '<b>A</b> no se puede dejar afuera, y va antes de <b>good</b>.' },

    { id: 's1', punto: 'sonido', tipo: 'elegir', es: 'Quiero una manzana.', q: 'I want ___ apple.', ops: ['an', 'a', 'the'], ok: ['an'], frase: 'I want an apple.', porque: '<b>Apple</b> empieza con sonido de vocal.' },
    { id: 's2', punto: 'sonido', tipo: 'escribir', es: 'Necesito una hora.', q: 'I need ___ hour.', ok: ['an'], casi: { one: '<b>One hour</b> remarca que es una sola. ¿Cómo decís «una» sin remarcar?' }, errs: { a: 'La <b>h</b> de <b>hour</b> no suena: empieza con sonido de vocal y va <b>an</b>.', the: '<b>The</b> es «la». Acá dice «una».' }, frase: 'I need an hour.', porque: 'La <b>h</b> de <b>hour</b> no suena: va <b>an</b>.' },
    { id: 's3', punto: 'sonido', tipo: 'elegir', es: '¿Cuál lleva «a» y no «an»?', q: '', ops: ['uniform', 'umbrella', 'office'], ok: ['uniform'], frase: 'I’ve got a uniform.', porque: '<b>Uniform</b> suena «iu» al empezar: lleva <b>a</b>. Las otras llevan <b>an</b>.' },
    { id: 's4', punto: 'sonido', tipo: 'escribir', es: 'Mi papá tiene un auto viejo.', q: 'My dad has got ___ old car.', ok: ['an'], casi: { one: '<b>One</b> es el número uno. ¿Cómo decís «un» cualquiera?' }, errs: { a: 'Mirá la palabra que sigue: es <b>old</b>, con sonido de vocal. Va <b>an</b>.', the: '<b>The</b> es «el». Acá dice «un».' }, frase: 'My dad has got an old car.', porque: 'Decide la palabra que sigue, <b>old</b>, y no <b>car</b>.' },
    { id: 's5', punto: 'sonido', tipo: 'elegir', es: 'Es una oficina nueva.', q: 'It’s ___ new office.', ops: ['a', 'an', 'the'], ok: ['a'], frase: 'It’s a new office.', porque: 'Lo que sigue es <b>new</b>, que empieza con n: va <b>a</b>.' },
    { id: 's6', punto: 'sonido', tipo: 'ordenar', es: 'Necesitamos un paraguas.', ok: ['We need an umbrella.'], frase: 'We need an umbrella.', porque: '<b>Umbrella</b> empieza con sonido de vocal: va <b>an</b>.' },

    { id: 't1', punto: 'trabajo', tipo: 'elegir', es: 'Soy enfermera.', q: 'I’m ___.', ops: ['a nurse', 'nurse', 'nurses'], ok: ['a nurse'], frase: 'I’m a nurse.', porque: 'En inglés, el trabajo lleva <b>a</b> o <b>an</b>.' },
    { id: 't2', punto: 'trabajo', tipo: 'escribir', es: 'Ella es ingeniera.', q: 'She’s ___ engineer.', ok: ['an'], errs: { a: '<b>Engineer</b> empieza con sonido de vocal: va <b>an</b>.', the: '<b>The</b> es «la ingeniera». Para decir de qué trabaja, va <b>an</b>.', one: '<b>One</b> es el número. Para el trabajo va <b>an</b>.' }, frase: 'She’s an engineer.', porque: 'Es un trabajo y empieza con sonido de vocal.' },
    { id: 't3', punto: 'trabajo', tipo: 'elegir', es: 'Mi papá es médico.', q: 'My dad ___.', ops: ['is a doctor', 'is doctor', 'is an doctor'], ok: ['is a doctor'], frase: 'My dad is a doctor.', porque: 'El trabajo lleva <b>a</b>, porque <b>doctor</b> empieza con d.' },
    { id: 't4', punto: 'trabajo', tipo: 'ordenar', es: 'Mi hermano es mecánico.', ok: ['My brother is a mechanic.'], frase: 'My brother is a mechanic.', porque: 'Entre <b>is</b> y el trabajo va <b>a</b>.' },
    { id: 't5', punto: 'trabajo', tipo: 'escribir', pide: 'Escribí dos palabras, con «teacher»', es: '¿Sos profesora?', q: 'Are you ___?', ok: ['a teacher'], errs: { teacher: 'Falta <b>a</b>: en inglés no se deja afuera.', 'an teacher': '<b>Teacher</b> empieza con t: va <b>a</b>.', 'the teacher': 'Eso es «¿sos <b>la</b> profesora?». Para preguntar de qué trabaja, va <b>a</b>.' }, frase: 'Are you a teacher?', porque: 'También en la pregunta el trabajo lleva <b>a</b>.' },
    { id: 't6', punto: 'trabajo', tipo: 'elegir', es: 'Mis hermanas son médicas.', q: 'My sisters are ___.', ops: ['doctors', 'a doctors', 'doctor'], ok: ['doctors'], frase: 'My sisters are doctors.', porque: 'Son varias: va el plural y sin <b>a</b>.' },

    { id: 'h1', punto: 'the', tipo: 'elegir', es: 'Las llaves están en el auto.', q: '___ keys are in the car.', ops: ['The', 'A', 'Thes'], ok: ['The'], frase: 'The keys are in the car.', porque: '<b>The</b> es igual para «el», «la», «los» y «las».' },
    { id: 'h2', punto: 'the', tipo: 'escribir', es: 'El banco abre a las diez.', q: '___ bank opens at ten.', ok: ['The'], errs: { a: '<b>A bank</b> es «un banco», cualquiera. Acá es «el» banco.', an: '<b>An</b> es «un». Acá dice «el»: <b>the</b>.' }, frase: 'The bank opens at ten.', porque: 'Se sabe de qué banco hablás: <b>the</b>.' },
    { id: 'h3', punto: 'the', tipo: 'elegir', es: 'Tengo un gato. El gato es negro.', q: 'I’ve got a cat. ___ cat is black.', ops: ['The', 'A', 'An'], ok: ['The'], frase: 'I’ve got a cat. The cat is black.', porque: 'La primera vez va <b>a</b>. Cuando ya lo nombraste, <b>the</b>.' },
    { id: 'h4', punto: 'the', tipo: 'ordenar', es: 'Los chicos están en el jardín.', ok: ['The children are in the garden.'], frase: 'The children are in the garden.', porque: '«Los» y «el» se dicen igual: <b>the</b>.' },
    { id: 'h5', punto: 'the', tipo: 'escribir', es: '¿Dónde está el baño?', q: 'Where is ___ bathroom?', ok: ['the'], errs: { a: '<b>A</b> es «un» baño cualquiera. Preguntás por «el» baño: <b>the</b>.', an: '<b>An</b> es «un». Acá dice «el»: <b>the</b>.' }, frase: 'Where is the bathroom?', porque: 'Es el baño de ese lugar: se sabe cuál.' },
    { id: 'h6', punto: 'the', tipo: 'elegir', es: 'El sol está fuerte.', q: '___ is hot.', ops: ['The sun', 'A sun', 'Sun'], ok: ['The sun'], frase: 'The sun is hot.', porque: 'Hay uno solo, así que se sabe cuál: <b>the</b>.' },

    { id: 'g1', punto: 'general', tipo: 'elegir', es: 'Me gustan los perros (en general).', q: 'I like ___.', ops: ['dogs', 'the dogs', 'a dogs'], ok: ['dogs'], frase: 'I like dogs.', porque: 'Son todos los perros: no va nada adelante.' },
    { id: 'g2', punto: 'general', tipo: 'escribir', pide: 'Usá «cat»', es: 'A Ana le gustan los gatos (en general).', q: 'Ana likes ___.', ok: ['cats'], errs: { 'the cats': 'Con <b>the</b> serían unos en particular. En general, solo <b>cats</b>.', cat: 'Son todos los gatos: falta la <b>-s</b>.', 'the cat': 'Eso es «el gato», uno en particular. En general, <b>cats</b>.', 'a cat': 'Eso es «un gato». En general, <b>cats</b>.' }, frase: 'Ana likes cats.', porque: 'En general: plural y sin <b>the</b>.' },
    { id: 'g3', punto: 'general', tipo: 'elegir', es: 'Los libros de esta caja son viejos.', q: '___ in this box are old.', ops: ['The books', 'Books', 'A books'], ok: ['The books'], frase: 'The books in this box are old.', porque: 'No son todos los libros, sino los de esta caja: va <b>the</b>.' },
    { id: 'g4', punto: 'general', tipo: 'ordenar', es: 'A mis hijos les gustan los perros grandes.', ok: ['My children like big dogs.'], frase: 'My children like big dogs.', porque: 'En general: <b>big dogs</b>, sin <b>the</b>.' },
    { id: 'g5', punto: 'general', tipo: 'escribir', pide: 'Usá «coffee»', es: 'Me gusta el café (en general).', q: 'I like ___.', ok: ['coffee'], errs: { 'the coffee': 'Con <b>the</b> sería un café en particular. En general, solo <b>coffee</b>.', 'a coffee': '<b>A coffee</b> es una taza de café. En general, solo <b>coffee</b>.' }, frase: 'I like coffee.', porque: 'El café en general: no va nada adelante.' },
    { id: 'g6', punto: 'general', tipo: 'elegir', es: '¿Cuál habla de todos los perros?', q: '', ops: ['Dogs are friendly.', 'The dogs are friendly.', 'The dog is friendly.'], ok: ['Dogs are friendly.'], frase: 'Dogs are friendly.', porque: 'Sin <b>the</b> es en general. Con <b>the</b> son unos en particular.' },

    { id: 'f1', punto: 'fijas', tipo: 'elegir', es: 'Juego al tenis los lunes.', q: 'I play ___ on Mondays.', ops: ['tennis', 'the tennis', 'a tennis'], ok: ['tennis'], frase: 'I play tennis on Mondays.', porque: 'Los deportes van sin <b>the</b>.' },
    { id: 'f2', punto: 'fijas', tipo: 'escribir', es: 'El inglés es fácil.', q: '___ is easy.', ok: ['English'], errs: { 'The English': 'Los idiomas van sin <b>the</b>: solo <b>English</b>.', 'An English': 'Los idiomas van sin nada adelante: <b>English</b>.' }, frase: 'English is easy.', porque: 'Los idiomas van sin <b>the</b>.' },
    { id: 'f3', punto: 'fijas', tipo: 'elegir', es: 'Estoy en casa.', q: 'I’m ___.', ops: ['at home', 'at the home', 'at a home'], ok: ['at home'], frase: 'I’m at home.', porque: '<b>At home</b> es fija: no lleva nada en el medio.' },
    { id: 'f4', punto: 'fijas', tipo: 'ordenar', es: 'Almorzamos a las dos.', ok: ['We have lunch at two.', 'At two we have lunch.'], frase: 'We have lunch at two.', porque: 'Las comidas del día van sin <b>the</b>: <b>have lunch</b>.' },
    { id: 'f5', punto: 'fijas', tipo: 'escribir', pide: 'Usá «bed»', es: 'Me voy a la cama a las diez.', q: 'I go to ___ at ten.', ok: ['bed'], errs: { 'the bed': 'Para ir a dormir se dice <b>go to bed</b>, sin <b>the</b>.', 'a bed': 'Para ir a dormir se dice <b>go to bed</b>, sin nada en el medio.' }, frase: 'I go to bed at ten.', porque: '<b>Go to bed</b> es fija: va sin <b>the</b>.' },
    { id: 'f6', punto: 'fijas', tipo: 'elegir', es: 'Los viernes voy al banco.', q: 'I go to ___ on Fridays.', ops: ['the bank', 'bank', 'the banks'], ok: ['the bank'], frase: 'I go to the bank on Fridays.', porque: '<b>Bank</b> no es de las fijas, como <b>bed</b> o <b>school</b>: lleva <b>the</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá de qué trabajan vos y otra persona.', modelo: 'I’m a teacher. My brother is an engineer.', trad: 'Soy profesora. Mi hermano es ingeniero.', mirar: ['El trabajo lleva a o an.', 'Va an si empieza con sonido de vocal.', 'En plural no va a ni an.'] },
    { id: 'w2', es: 'Nombrá algo que tenés y después contá cómo es.', modelo: 'I’ve got a bike. The bike is old, but it’s good.', trad: 'Tengo una bici. La bici es vieja, pero es buena.', mirar: ['La primera vez va a o an.', 'La segunda vez va the.'] },
    { id: 'w3', es: 'Decí qué te gusta y qué no te gusta, en general.', modelo: 'I like dogs and coffee. I don’t like big cities.', trad: 'Me gustan los perros y el café. No me gustan las ciudades grandes.', mirar: ['En general no va the.', 'Lo que se puede contar va en plural.', 'Deportes e idiomas van sin the.'] },
  ],
  // Pronunciación escrita, con la misma notación que Technical English: la tilde marca la sílaba fuerte.
  pron: `a:a an:an ana:ána and:and apple:ápol are:ar at:at bank:bank bathroom:bázrum bed:bed big:big bike:báik black:blak books:buks box:boks breakfast:brékfast brother:bráder brothers:bráders but:bat car:car cat:cat cats:cats chair:cher children:chíldren
cities:sítis class:clas coffee:cófi cook:cuk dad:dad dishes:díshes doctor:dóctor doctors:dóctors dog:dog dogs:dogs don't:dóunt easy:íisi electrician:ilectríshan engineer:endyiníer english:ínglish football:fútbol fridays:fráideis friendly:fréndli
garden:gárden go:góu good:gud got:got great:gréit has:jas have:jav he's:jis home:jóum hot:jot hotel:joutél hour:áuer i:ái i'm:áim i've:áiv idea:aidía in:in interview:ínterviu is:is it's:its keys:kíis kitchen:kíchen laura:lóra lawyer:lóier
like:láik likes:láiks lunch:lanch mechanic:mecánic mondays:mándeis my:mái need:níid needs:níids new:niu next:nekst no:nóu nurse:ners nurses:nérses office:ófis old:óuld on:on open:óupen opens:óupens pen:pen phone:fóun play:pléi restaurant:réstorant
restaurants:réstorants saturdays:sáterdeis she:shi she's:shis shops:shops sister:síster sisters:sísters street:stríit sun:san table:téibol teacher:tíicher ten:ten tennis:ténis the:de they're:dér this:dis to:tu today:tudéi two:tu umbrella:ambréla
uniform:iúniform want:uánt we:ui we've:uív where:uér white:uáit work:uérk yes:ies you:iu`,
};
