// Clase «adjetivos». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A1-16 (oskarko, CC BY 4.0).
export default {
  id: 'A1-16',
  titulo: 'A big house: los adjetivos', corto: 'adjetivos',
  bajada: 'Vas a poder decir cómo es una persona, un lugar o una cosa, y también que tenés hambre o frío.',
  centro: { en: 'a big house', es: 'una casa grande', texto: 'El adjetivo dice <b>cómo es</b> algo. En inglés va <b>antes</b> de la cosa y nunca cambia: <b>big</b> es «grande» y también «grandes».' },
  ramas: [
    {
      punto: 'antes', titulo: 'Antes de la cosa', resumen: 'A big house, no a house big',
      texto: ['En español decimos «una casa <b>grande</b>». En inglés es al revés: primero cómo es y después qué es, <b>a big house</b>.', 'Si hay un tamaño y un color, va primero el tamaño: a <b>big red</b> bag, un bolso rojo grande.'],
      frases: [['I have a new job.', 'Tengo un trabajo nuevo.'], ['She lives in a small house.', 'Vive en una casa chica.'], ['It’s a small black car.', 'Es un auto negro chico.']],
      error: ['a car red', 'a red car'],
      guiada: { es: 'Es una casa grande.', q: 'It’s a ___.', frase: 'It’s a big house.', ok: 'big house', ops: { 'house big': 'Ese es el orden del español. Primero va cómo es: <b>big house</b>.', 'big house': 'Primero cómo es, después qué es.', 'bigs house': 'El adjetivo no lleva -s: <b>big house</b>.' } },
    },
    {
      punto: 'plural', titulo: 'Nunca lleva -s', resumen: 'Red cars, no reds cars',
      texto: ['En español el adjetivo cambia: rojo, roja, rojos, rojas. En inglés hay una sola forma para todo: <b>red</b>.', 'La -s del plural va solo en la cosa: two <b>red</b> cars. Y con hombres y mujeres es igual: a <b>tall</b> man, a <b>tall</b> woman.'],
      frases: [['I like black shoes.', 'Me gustan los zapatos negros.'], ['They have two small dogs.', 'Tienen dos perros chicos.'], ['She’s a tall woman.', 'Es una mujer alta.']],
      error: ['two reds cars', 'two red cars'],
      guiada: { es: 'Necesito zapatos nuevos.', q: 'I need ___ shoes.', frase: 'I need new shoes.', ok: 'new', ops: { news: '<b>News</b> es «noticias». El adjetivo no lleva -s: <b>new</b>.', new: 'La -s va solo en <b>shoes</b>.', 'a new': '<b>A</b> es para una sola cosa, y <b>shoes</b> es plural: va <b>new</b> solo.' } },
    },
    {
      punto: 'ser', titulo: 'Después de is y are', resumen: 'The house is big',
      texto: ['El adjetivo también va solo, después de <b>am, is, are</b>: The house <b>is big</b>. Sirve para «es» y para «está».', 'Acá tampoco lleva -s: The houses are <b>big</b>. Y en inglés siempre hay que decir de qué hablás: «es grande» es <b>It’s</b> big.'],
      frases: [['The coffee is hot.', 'El café está caliente.'], ['My shoes are old.', 'Mis zapatos son viejos.'], ['It’s easy.', 'Es fácil.']],
      error: ['The cars are blacks.', 'The cars are black.'],
      guiada: { es: 'Las oficinas son chicas.', q: 'The offices are ___.', frase: 'The offices are small.', ok: 'small', ops: { smalls: 'Tampoco lleva -s después de <b>are</b>: <b>small</b>.', small: 'Una sola forma, también para varias cosas.', 'a small': 'El adjetivo va solo, sin <b>a</b>: <b>small</b>.' } },
    },
    {
      punto: 'muy', titulo: 'Very y really', resumen: 'Muy',
      texto: ['«Muy» es <b>very</b> y va justo antes del adjetivo: <b>very</b> big, muy grande.', '<b>Really</b> también es «muy» y se usa mucho al hablar: <b>really</b> good. Con la cosa atrás, el orden es: a <b>very big</b> house.'],
      frases: [['The hotel is very expensive.', 'El hotel es muy caro.'], ['This book is really good.', 'Este libro es muy bueno.'], ['It’s a very fast train.', 'Es un tren muy rápido.']],
      error: ['a house very big', 'a very big house'],
      guiada: { es: 'Es un auto muy viejo.', q: 'It’s a ___.', frase: 'It’s a very old car.', ok: 'very old car', ops: { 'car very old': 'Ese es el orden del español. La cosa va al final: <b>very old car</b>.', 'old very car': '<b>Very</b> va antes del adjetivo: <b>very old</b>.', 'very old car': 'Muy, cómo es y al final qué es.' } },
    },
    {
      punto: 'contrario', titulo: 'Los contrarios', resumen: 'Big, small',
      texto: ['Aprendelos de a dos: así recordás el doble. <b>Old</b> es «viejo» para cosas y personas, pero su contrario cambia: una persona es <b>young</b> y una cosa es <b>new</b>.', '<b>Short</b> es «bajo» para personas y «corto» para cosas.'],
      cabezas: ['Palabra', 'Contrario', 'Español'],
      tabla: [['big', 'small', 'grande, chico'], ['hot', 'cold', 'caliente, frío'], ['good', 'bad', 'bueno, malo'], ['fast', 'slow', 'rápido, lento'], ['tall', 'short', 'alto, bajo'], ['long', 'short', 'largo, corto'], ['easy', 'difficult', 'fácil, difícil'], ['cheap', 'expensive', 'barato, caro']],
      frases: [['My son is young.', 'Mi hijo es joven.'], ['The bus is slow and the train is fast.', 'El colectivo es lento y el tren es rápido.'], ['The exercise is not difficult.', 'El ejercicio no es difícil.']],
      error: ['My sister is new. She’s ten.', 'My sister is young. She’s ten.'],
      guiada: { es: 'El café está caliente, pero el agua está fría.', q: 'The coffee is hot, but the water is ___.', frase: 'The coffee is hot, but the water is cold.', ok: 'cold', ops: { cold: 'El contrario de <b>hot</b> es <b>cold</b>.', slow: '<b>Slow</b> es «lento». «Fría» es <b>cold</b>.', small: '<b>Small</b> es «chico». «Fría» es <b>cold</b>.' } },
    },
    {
      punto: 'hambre', titulo: 'Tener hambre', resumen: 'I’m hungry, no I have hungry',
      texto: ['En español <b>tenemos</b> hambre, sed, frío y miedo. En inglés va to be con un adjetivo: <b>I’m hungry</b>. Es como la edad: <b>I’m</b> thirty.', 'Estos son los más usados: <b>hungry</b>, con hambre; <b>thirsty</b>, con sed; <b>cold</b>, con frío; <b>hot</b>, con calor; <b>scared</b>, con miedo.'],
      frases: [['I’m hungry.', 'Tengo hambre.'], ['Are you thirsty?', '¿Tenés sed?'], ['The children are scared.', 'Los chicos tienen miedo.']],
      error: ['I have hungry.', 'I’m hungry.'],
      guiada: { es: 'Tengo frío.', q: '___ cold.', frase: 'I’m cold.', ok: 'I’m', ops: { 'I have': 'Es la traducción palabra por palabra. Va to be: <b>I’m cold</b>.', 'I’m': 'Hambre, sed, frío y miedo van con to be.', 'It’s': '<b>It’s cold</b> es «hace frío». De vos decís <b>I’m cold</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'La casa nueva', texto: 'Laura se mudó y Diego le pregunta cómo es la casa.',
    lineas: [
      ['Diego', 'Is your new house big?', '¿Tu casa nueva es grande?', 'antes'],
      ['Laura', 'No, it’s small, but the rooms are nice.', 'No, es chica, pero los cuartos son lindos.', 'ser'],
      ['Diego', 'Is it expensive?', '¿Es cara?', 'contrario'],
      ['Laura', 'No, it’s very cheap.', 'No, es muy barata.', 'muy'],
      ['Diego', 'And do you have new chairs?', '¿Y tenés sillas nuevas?', 'plural'],
      ['Laura', 'Yes, four. Are you hungry? Come and eat!', 'Sí, cuatro. ¿Tenés hambre? ¡Vení a comer!', 'hambre'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase)
  ejercicios: [
    { id: 'a1', punto: 'antes', tipo: 'elegir', es: 'Tengo un auto rojo.', q: 'I have a ___.', ops: ['red car', 'car red', 'reds car'], ok: ['red car'], frase: 'I have a red car.', porque: 'Primero cómo es y después qué es: <b>red car</b>.' },
    { id: 'a2', punto: 'antes', tipo: 'escribir', es: 'Es una casa grande.', q: 'It’s a ___.', ok: ['big house'], errs: { 'house big': 'Ese es el orden del español. Va <b>big house</b>.', house: 'Falta decir cómo es: <b>big</b>.', big: 'Falta la cosa: <b>house</b>.' }, casi: { 'large house': 'También es correcto. En esta clase usamos <b>big</b>.' }, frase: 'It’s a big house.', porque: '<b>Big</b> va antes de <b>house</b>.' },
    { id: 'a3', punto: 'antes', tipo: 'ordenar', es: 'Necesito un teléfono nuevo.', ok: ['I need a new phone.'], frase: 'I need a new phone.', porque: '<b>New</b> va antes de <b>phone</b>.' },
    { id: 'a4', punto: 'antes', tipo: 'elegir', es: 'Es un bolso negro grande.', q: 'It’s a ___ bag.', ops: ['big black', 'black big', 'bigs black'], ok: ['big black'], frase: 'It’s a big black bag.', porque: 'Primero el tamaño y después el color.' },
    { id: 'a5', punto: 'antes', tipo: 'escribir', es: 'Trabajo en una oficina chica.', q: 'I work in a ___.', ok: ['small office'], errs: { 'office small': 'Ese es el orden del español. Va <b>small office</b>.', office: 'Falta decir cómo es: <b>small</b>.', small: 'Falta la cosa: <b>office</b>.' }, casi: { 'little office': 'Se entiende. En esta clase, «chico» es <b>small</b>.' }, frase: 'I work in a small office.', porque: '<b>Small</b> va antes de <b>office</b>.' },
    { id: 'a6', punto: 'antes', tipo: 'ordenar', es: 'Ella tiene un perro blanco chico.', ok: ['She has a small white dog.'], frase: 'She has a small white dog.', porque: 'Tamaño, color y al final la cosa.' },

    { id: 'p1', punto: 'plural', tipo: 'elegir', es: 'Me gustan los autos rojos.', q: 'I like ___ cars.', ops: ['red', 'reds', 'a red'], ok: ['red'], frase: 'I like red cars.', porque: 'La -s va solo en <b>cars</b>.' },
    { id: 'p2', punto: 'plural', tipo: 'escribir', es: 'Tenemos dos mesas grandes.', q: 'We have two ___.', ok: ['big tables'], errs: { 'bigs tables': 'El adjetivo no lleva -s: <b>big tables</b>.', 'big table': 'Son dos: la cosa lleva -s, <b>tables</b>.', 'tables big': 'Ese es el orden del español. Va <b>big tables</b>.', 'tables bigs': 'Primero <b>big</b>, sin -s, y después <b>tables</b>.', 'bigs table': 'Es al revés: la -s va en la cosa, <b>big tables</b>.' }, casi: { 'large tables': 'También es correcto. En esta clase usamos <b>big</b>.' }, frase: 'We have two big tables.', porque: 'La cosa lleva -s y el adjetivo no.' },
    { id: 'p3', punto: 'plural', tipo: 'elegir', es: 'Marta es una mujer alta.', q: 'Marta is a ___ woman.', ops: ['tall', 'talla', 'talls'], ok: ['tall'], frase: 'Marta is a tall woman.', porque: '«Alto» y «alta» se dicen igual: <b>tall</b>.' },
    { id: 'p4', punto: 'plural', tipo: 'ordenar', es: 'Él tiene tres perros negros.', ok: ['He has three black dogs.'], frase: 'He has three black dogs.', porque: '<b>Black</b> va sin -s y antes de <b>dogs</b>.' },
    { id: 'p5', punto: 'plural', tipo: 'escribir', es: 'Quiero sillas nuevas.', q: 'I want ___ chairs.', ok: ['new'], errs: { news: '<b>News</b> es «noticias». El adjetivo no lleva -s: <b>new</b>.', 'a new': '<b>A</b> es para una sola cosa. Va <b>new</b> solo.' }, frase: 'I want new chairs.', porque: 'El adjetivo tiene una sola forma: <b>new</b>.' },
    { id: 'p6', punto: 'plural', tipo: 'elegir', es: '¿Cómo decís «casas blancas»?', q: '', ops: ['white houses', 'whites houses', 'houses whites'], ok: ['white houses'], frase: 'white houses', porque: 'El color va primero y sin -s.' },

    { id: 's1', punto: 'ser', tipo: 'elegir', es: 'Los autos son negros.', q: 'The cars are ___.', ops: ['black', 'blacks', 'a black'], ok: ['black'], frase: 'The cars are black.', porque: 'Después de <b>are</b> tampoco lleva -s.' },
    { id: 's2', punto: 'ser', tipo: 'escribir', es: 'El agua está fría.', q: 'The water ___.', ok: ['is cold', '’s cold'], errs: { cold: 'Falta <b>is</b>: <b>is cold</b>.', 'has cold': 'Cómo está algo va con to be: <b>is cold</b>.', 'are cold': '<b>Water</b> va con <b>is</b>.' }, frase: 'The water is cold.', porque: 'Va <b>is</b> y después el adjetivo.' },
    { id: 's3', punto: 'ser', tipo: 'elegir', es: 'Hablás de un libro: «Es bueno».', q: '___ good.', ops: ['It’s', 'Is', 'It'], ok: ['It’s'], frase: 'It’s good.', porque: 'En inglés hay que decir de qué hablás: <b>it</b>, más <b>is</b>.' },
    { id: 's4', punto: 'ser', tipo: 'ordenar', es: 'Tus zapatos están limpios.', ok: ['Your shoes are clean.'], frase: 'Your shoes are clean.', porque: 'La cosa, <b>are</b> y el adjetivo sin -s.' },
    { id: 's5', punto: 'ser', tipo: 'escribir', es: 'Las casas son grandes.', q: 'The houses are ___.', ok: ['big'], errs: { bigs: 'El adjetivo no lleva -s: <b>big</b>.', 'a big': 'El adjetivo va solo, sin <b>a</b>.' }, casi: { large: 'También es correcto. En esta clase usamos <b>big</b>.' }, frase: 'The houses are big.', porque: 'Una sola forma, también para varias cosas.' },
    { id: 's6', punto: 'ser', tipo: 'elegir', es: '¿Tu hermana es alta?', q: '___ tall?', ops: ['Is your sister', 'Your sister is', 'Does your sister'], ok: ['Is your sister'], frase: 'Is your sister tall?', porque: 'Es una pregunta con to be: <b>is</b> va primero.' },

    { id: 'm1', punto: 'muy', tipo: 'elegir', es: 'El hospital es muy grande.', q: 'The hospital is ___.', ops: ['very big', 'big very', 'much big'], ok: ['very big'], frase: 'The hospital is very big.', porque: '<b>Very</b> va antes del adjetivo.' },
    { id: 'm2', punto: 'muy', tipo: 'escribir', es: 'El tren es muy rápido.', q: 'The train is ___ fast.', ok: ['very', 'really'], errs: { much: '«Muy» antes de un adjetivo es <b>very</b>.', many: '<b>Many</b> es «muchos». «Muy» es <b>very</b>.', 'a very': 'Sin <b>a</b>: acá no nombrás la cosa después.' }, frase: 'The train is very fast.', porque: '«Muy» es <b>very</b> o <b>really</b>.' },
    { id: 'm3', punto: 'muy', tipo: 'elegir', es: 'Es una casa muy vieja.', q: 'It’s a ___.', ops: ['very old house', 'house very old', 'old very house'], ok: ['very old house'], frase: 'It’s a very old house.', porque: 'Muy, cómo es y al final qué es.' },
    { id: 'm4', punto: 'muy', tipo: 'ordenar', es: 'Este café está muy caliente.', ok: ['This coffee is very hot.'], frase: 'This coffee is very hot.', porque: '<b>Very</b> va justo antes de <b>hot</b>.' },
    { id: 'm5', punto: 'muy', tipo: 'escribir', es: 'Es un médico muy bueno.', q: 'He’s a ___ doctor.', ok: ['very good', 'really good'], errs: { 'good very': '<b>Very</b> va antes: <b>very good</b>.', good: 'Falta «muy»: <b>very</b>.', 'much good': '«Muy» es <b>very</b>.', 'very well': '<b>Well</b> es «bien». «Bueno» es <b>good</b>.' }, frase: 'He’s a very good doctor.', porque: '<b>Very</b>, el adjetivo y la persona.' },
    { id: 'm6', punto: 'muy', tipo: 'elegir', es: '¿Qué otra palabra sirve para «muy» en «very good»?', q: '', ops: ['really', 'much', 'many'], ok: ['really'], frase: 'really good', porque: '<b>Really</b> también es «muy» y se usa mucho al hablar.' },

    { id: 'c1', punto: 'contrario', tipo: 'elegir', es: 'El tren es rápido. El colectivo es lento.', q: 'The train is fast. The bus is ___.', ops: ['slow', 'short', 'small'], ok: ['slow'], frase: 'The train is fast. The bus is slow.', porque: 'El contrario de <b>fast</b> es <b>slow</b>.' },
    { id: 'c2', punto: 'contrario', tipo: 'escribir', es: 'Mi casa es grande. Tu casa es chica.', q: 'My house is big. Your house is ___.', ok: ['small'], errs: { short: '<b>Short</b> es «bajo» o «corto». «Chica» es <b>small</b>.', smalls: 'El adjetivo no lleva -s.', slow: '<b>Slow</b> es «lento». «Chica» es <b>small</b>.' }, casi: { little: 'Se entiende. El contrario de <b>big</b> es <b>small</b>.' }, frase: 'My house is big. Your house is small.', porque: 'El contrario de <b>big</b> es <b>small</b>.' },
    { id: 'c3', punto: 'contrario', tipo: 'elegir', es: 'Ana tiene ocho años: es joven.', q: 'Ana is eight. She’s ___.', ops: ['young', 'new', 'short'], ok: ['young'], frase: 'Ana is eight. She’s young.', porque: 'Una persona es <b>young</b>. <b>New</b> es para cosas.' },
    { id: 'c4', punto: 'contrario', tipo: 'ordenar', es: 'El inglés no es difícil.', ok: ['English is not difficult.'], frase: 'English is not difficult.', porque: '<b>Not</b> va después de <b>is</b>. El contrario es <b>easy</b>.' },
    { id: 'c5', punto: 'contrario', tipo: 'escribir', es: 'Este hotel es caro. Ese hotel es barato.', q: 'This hotel is expensive. That hotel is ___.', ok: ['cheap'], errs: { sheep: '<b>Sheep</b> es «oveja». «Barato» es <b>cheap</b>.', ship: '<b>Ship</b> es «barco». «Barato» es <b>cheap</b>.', small: '<b>Small</b> es «chico». «Barato» es <b>cheap</b>.' }, casi: { chip: 'Casi: revisá cómo se escribe.', cheep: 'Casi: revisá cómo se escribe.' }, frase: 'This hotel is expensive. That hotel is cheap.', porque: 'El contrario de <b>expensive</b> es <b>cheap</b>.' },
    { id: 'c6', punto: 'contrario', tipo: 'elegir', es: 'Diego es alto. Leo es bajo.', q: 'Diego is tall. Leo is ___.', ops: ['short', 'long', 'slow'], ok: ['short'], frase: 'Diego is tall. Leo is short.', porque: 'El contrario de <b>tall</b> es <b>short</b>.' },

    { id: 'h1', punto: 'hambre', tipo: 'elegir', es: 'Tengo hambre.', q: '___ hungry.', ops: ['I’m', 'I have', 'I do'], ok: ['I’m'], frase: 'I’m hungry.', porque: 'El hambre va con to be: <b>I’m hungry</b>.' },
    { id: 'h2', punto: 'hambre', tipo: 'escribir', es: 'Tenemos sed.', q: 'We ___ thirsty.', ok: ['are', '’re'], errs: { have: 'Es la traducción palabra por palabra. Va to be: <b>are</b>.', is: 'Con <b>we</b> va <b>are</b>.', 'have got': 'La sed va con to be: <b>are</b>.', do: 'La sed va con to be: <b>are</b>.' }, frase: 'We are thirsty.', porque: 'La sed va con to be: <b>we are</b>.' },
    { id: 'h3', punto: 'hambre', tipo: 'elegir', es: '¿Tenés frío?', q: '___ cold?', ops: ['Are you', 'Do you have', 'Have you'], ok: ['Are you'], frase: 'Are you cold?', porque: 'Va to be también en la pregunta: <b>are you</b>.' },
    { id: 'h4', punto: 'hambre', tipo: 'ordenar', es: 'Mi hija tiene miedo.', ok: ['My daughter is scared.'], frase: 'My daughter is scared.', porque: 'El miedo va con to be: <b>is scared</b>.' },
    { id: 'h5', punto: 'hambre', tipo: 'escribir', es: 'Los chicos tienen hambre.', q: 'The children are ___.', ok: ['hungry'], errs: { hungrys: 'El adjetivo no lleva -s.', thirsty: '<b>Thirsty</b> es «con sed». «Con hambre» es <b>hungry</b>.', angry: '<b>Angry</b> es «enojado». «Con hambre» es <b>hungry</b>.', hunger: 'Después de <b>are</b> va el adjetivo: <b>hungry</b>.' }, casi: { hungri: 'Casi: revisá la última letra.' }, frase: 'The children are hungry.', porque: '«Con hambre» es <b>hungry</b>, igual para uno y para varios.' },
    { id: 'h6', punto: 'hambre', tipo: 'elegir', es: 'Estás al sol y querés decir «tengo calor».', q: '', ops: ['I’m hot.', 'I have hot.', 'I’m thirsty.'], ok: ['I’m hot.'], frase: 'I’m hot.', porque: 'El calor que sentís va con to be: <b>I’m hot</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá cómo es tu casa.', modelo: 'I live in a small white house. The rooms are big. It’s very nice.', trad: 'Vivo en una casa blanca chica. Los cuartos son grandes. Es muy linda.', mirar: ['El adjetivo va antes de la cosa: a small house.', 'Nunca lleva -s: the rooms are big.'] },
    { id: 'w2', es: 'Describí a una persona de tu familia.', modelo: 'My brother is tall. He’s young and he has a new job.', trad: 'Mi hermano es alto. Es joven y tiene un trabajo nuevo.', mirar: ['Va is antes del adjetivo.', 'Una persona es young, no new.'] },
    { id: 'w3', es: 'Decí cómo te sentís ahora: hambre, sed, frío o calor.', modelo: 'I’m hungry, but I’m not cold.', trad: 'Tengo hambre, pero no tengo frío.', mirar: ['Va to be: I’m, no I have.', 'Para decir que no: I’m not.'] },
  ],
  // Pronunciación escrita, con la misma notación que Technical English: la tilde marca la sílaba fuerte.
  pron: `a:a ana:ána and:and are:ar bad:bad bag:bag big:big black:blak book:buk brother:bráder bus:bas but:bat car:car cars:cars chairs:chers cheap:chíip children:chíldren clean:clíin coffee:cófi cold:cóuld come:cam daughter:dóter diego:diégo
difficult:dífikalt do:du doctor:dóctor dog:dog dogs:dogs easy:íisi eat:íit eight:éit english:ínglish exercise:éxersais expensive:ikspénsiv fast:fast four:for good:gud has:jas have:jav he:ji he's:jis hospital:jóspital hot:jot hotel:joutél
house:jáus houses:jáusis hungry:jángri i:ái i'm:áim in:in is:is it:it it's:its job:dyab leo:líou like:láik live:liv lives:livs long:long marta:márta my:mái need:níid new:niu nice:náis no:nóu not:not office:ófis offices:ófises old:óuld
phone:fóun really:ríili red:red rooms:rums scared:skérd she:shi she's:shis shoes:shus short:short sister:síster slow:slóu small:smol son:san tables:téibols tall:tol that:dat the:de they:déi thirsty:zérsti this:dis three:zri train:tréin
two:tu very:véri want:uánt water:uóter we:ui white:uáit woman:uúman work:uérk yes:ies you:iu young:iáng your:ior`,
};
