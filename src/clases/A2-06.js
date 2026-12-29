// Clase «superlativos». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A2-06 (oskarko, CC BY 4.0).
// Diferencia con el mapa: acepta the furthest y the farthest, las dos correctas.
export default {
  id: 'A2-06',
  titulo: 'The best, the biggest: el más', corto: 'superlativos',
  bajada: 'Vas a poder decir cuál es el más grande, el más caro, el mejor o el peor de un grupo.',
  centro: { en: 'It’s the best pizza in town.', es: 'Es la mejor pizza de la ciudad.', texto: 'El superlativo elige uno entre tres o más. Lleva <b>the</b> adelante: los adjetivos cortos suman <b>-est</b> y los largos llevan <b>the most</b>.' },
  ramas: [
    {
      punto: 'est', titulo: 'Adjetivos cortos', resumen: 'The tallest',
      texto: ['Los adjetivos de una sílaba suman <b>-est</b>, con <b>the</b> adelante: tall → <b>the tallest</b>, cheap → <b>the cheapest</b>. Si terminan en e, solo <b>-st</b>: nice → <b>the nicest</b>.', 'Con consonante, vocal y consonante al final se duplica la última letra, como en el comparativo: big → <b>the biggest</b>, hot → <b>the hottest</b>.'],
      cabezas: ['Adjetivo', 'El más', 'Español'],
      tabla: [['tall', 'the tallest', 'el más alto'], ['cheap', 'the cheapest', 'el más barato'], ['nice', 'the nicest', 'el más lindo'], ['big', 'the biggest', 'el más grande']],
      frases: [['Sara is the tallest in my class.', 'Sara es la más alta de mi clase.'], ['This is the cheapest phone.', 'Este es el teléfono más barato.'], ['January is the hottest month here.', 'Enero es el mes más caluroso acá.']],
      error: ['It’s the most big.', 'It’s the biggest.'],
      guiada: { es: 'Es la ciudad más grande de la Argentina.', q: 'Buenos Aires is ___ city in Argentina.', frase: 'Buenos Aires is the biggest city in Argentina.', ok: 'the biggest', ops: { 'the bigest': 'B-i-g: se duplica la g.', 'the biggest': '<b>The</b>, se duplica la g y se suma <b>-est</b>.', biggest: 'Falta <b>the</b> adelante.' } },
    },
    {
      punto: 'iest', titulo: 'Terminan en y', resumen: 'The easiest',
      texto: ['Si el adjetivo termina en consonante y <b>y</b>, la y pasa a <b>i</b> y se suma <b>-est</b>: easy → <b>the easiest</b>, happy → <b>the happiest</b>, funny → <b>the funniest</b>.', 'Aunque tengan dos sílabas, no llevan <b>most</b>.'],
      cabezas: ['Adjetivo', 'El más', 'Español'],
      tabla: [['easy', 'the easiest', 'el más fácil'], ['happy', 'the happiest', 'el más feliz'], ['busy', 'the busiest', 'el más ocupado'], ['funny', 'the funniest', 'el más gracioso']],
      frases: [['It was the happiest day of my life.', 'Fue el día más feliz de mi vida.'], ['Friday is the busiest day.', 'El viernes es el día con más trabajo.'], ['He’s the funniest person I know.', 'Es la persona más graciosa que conozco.']],
      error: ['the most easy', 'the easiest'],
      guiada: { es: 'Es la pregunta más fácil.', q: 'It’s ___ question.', frase: 'It’s the easiest question.', ok: 'the easiest', ops: { 'the easyest': 'Antes de la y hay una consonante: <b>-iest</b>.', 'the easiest': 'Consonante y y al final: <b>the easiest</b>.', 'the most easy': 'Termina en y: <b>the easiest</b>.' } },
    },
    {
      punto: 'most', titulo: 'Adjetivos largos', resumen: 'The most expensive',
      texto: ['Los de dos sílabas o más que no terminan en y llevan <b>the most</b> y no cambian: <b>the most expensive</b>, <b>the most beautiful</b>, <b>the most important</b>.', 'Nunca van <b>most</b> y <b>-est</b> juntos.'],
      frases: [['This is the most expensive restaurant in town.', 'Es el restaurante más caro de la ciudad.'], ['She’s the most famous singer in the country.', 'Es la cantante más famosa del país.'], ['The most important thing is your health.', 'Lo más importante es tu salud.']],
      error: ['the beautifulest', 'the most beautiful'],
      guiada: { es: 'Es el lugar más lindo de la provincia.', q: 'It’s ___ place in the province.', frase: 'It’s the most beautiful place in the province.', ok: 'the most beautiful', ops: { 'the beautifulest': 'Es largo: <b>the most</b> adelante.', 'the most beautiful': '<b>The most</b> y el adjetivo sin cambios.', 'the more beautiful': '<b>More</b> es para comparar dos. «El más» es <b>the most</b>.' } },
    },
    {
      punto: 'irreg', titulo: 'El mejor, el peor', resumen: 'The best, the worst',
      texto: ['Tres cambian por completo: good → <b>the best</b>, bad → <b>the worst</b>, far → <b>the furthest</b> (también <b>the farthest</b>).', '<b>The goodest</b> y <b>the baddest</b> no existen.'],
      cabezas: ['Adjetivo', 'El más', 'Español'],
      tabla: [['good', 'the best', 'el mejor'], ['bad', 'the worst', 'el peor'], ['far', 'the furthest', 'el más lejano']],
      frases: [['It’s the best pizza in town.', 'Es la mejor pizza de la ciudad.'], ['Monday is the worst day of the week.', 'El lunes es el peor día de la semana.'], ['Which planet is the furthest from the sun?', '¿Qué planeta está más lejos del sol?']],
      error: ['the goodest', 'the best'],
      guiada: { es: 'Fue la peor película del año.', q: 'It was ___ film of the year.', frase: 'It was the worst film of the year.', ok: 'the worst', ops: { 'the worse': '<b>Worse</b> es «peor», para comparar dos. «El peor» es <b>the worst</b>.', 'the worst': '<b>Bad</b> → <b>the worst</b>.', 'the baddest': '<b>Bad</b> es irregular: <b>the worst</b>.' } },
    },
    {
      punto: 'inof', titulo: 'De: in u of', resumen: 'In my class, of the three',
      texto: ['En español es siempre «de», pero en inglés se elige. Con un lugar o un grupo va <b>in</b>: <b>in my class</b>, <b>in the world</b>, <b>in Argentina</b>.', 'Con una cantidad, con <b>all</b> o con un tiempo va <b>of</b>: <b>of the three</b>, <b>of all</b>, <b>of the year</b>, <b>of my life</b>.'],
      cabezas: ['In', 'Of', 'Cuándo'],
      tabla: [['in my family', 'of the three', 'grupo, cantidad'], ['in the world', 'of all', 'lugar, todos'], ['in the office', 'of the year', 'lugar, tiempo']],
      frases: [['Ana is the youngest of the three sisters.', 'Ana es la menor de las tres hermanas.'], ['It’s the biggest office in the building.', 'Es la oficina más grande del edificio.'], ['It was the best day of my life.', 'Fue el mejor día de mi vida.']],
      error: ['the best of the world', 'the best in the world'],
      guiada: { es: 'Es la montaña más alta de América.', q: 'Aconcagua is the highest mountain ___ America.', frase: 'Aconcagua is the highest mountain in America.', ok: 'in', ops: { of: 'Con un lugar va <b>in</b>.', in: 'América es un lugar: <b>in</b>.', from: '<b>From</b> es «desde». Con un lugar va <b>in</b>.' } },
    },
    {
      punto: 'dos', titulo: '¿Más que o el más?', resumen: 'Taller than, the tallest',
      texto: ['Para comparar dos cosas va el comparativo con <b>than</b>: <b>Leo is taller than Tom</b>.', 'Para elegir uno entre tres o más va el superlativo con <b>the</b>: <b>Sara is the tallest</b>. No se mezclan: <b>the tallest than</b> está mal.'],
      frases: [['Leo is taller than Tom.', 'Leo es más alto que Tom.'], ['Sara is the tallest of the three.', 'Sara es la más alta de los tres.'], ['This one is cheaper, but that one is the cheapest.', 'Este es más barato, pero aquel es el más barato de todos.']],
      error: ['She is the tallest than me.', 'She is taller than me.'],
      guiada: { es: 'De los cinco, este es el más rápido.', q: 'Of the five, this one is ___.', frase: 'Of the five, this one is the fastest.', ok: 'the fastest', ops: { faster: '<b>Faster</b> compara dos. Entre cinco va <b>the fastest</b>.', 'the fastest': 'Uno entre cinco: superlativo.', 'the faster': 'Para «el más» va <b>-est</b>: <b>the fastest</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'El mejor lugar para cenar', texto: 'Juli y Martín eligen dónde festejar.',
    lineas: [
      ['Juli', 'What’s the best restaurant in town?', '¿Cuál es el mejor restaurante de la ciudad?', 'irreg'],
      ['Martín', 'La Esquina. It’s the most expensive, but the food is great.', 'La Esquina. Es el más caro, pero la comida es buenísima.', 'most'],
      ['Juli', 'Is it cheaper than Don Pepe?', '¿Es más barato que Don Pepe?', 'dos'],
      ['Martín', 'No. Don Pepe is the cheapest of the three.', 'No. Don Pepe es el más barato de los tres.', 'inof'],
      ['Juli', 'And which one is the nicest?', '¿Y cuál es el más lindo?', 'est'],
      ['Martín', 'La Esquina. It was the happiest night of my year!', 'La Esquina. ¡Fue la noche más feliz de mi año!', 'iest'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'e1', punto: 'est', tipo: 'elegir', es: 'Es el más alto del equipo.', q: 'He’s ___ in the team.', ops: ['the tallest', 'the most tall', 'tallest'], ok: ['the tallest'], frase: 'He’s the tallest in the team.', porque: '<b>The</b> y <b>tall</b> más <b>-est</b>.' },
    { id: 'e2', punto: 'est', tipo: 'escribir', es: 'Enero es el mes más caluroso.', q: 'January is the ___ month.', ok: ['hottest'], errs: { hotest: 'H-o-t: se duplica la t, <b>hottest</b>.', 'most hot': '<b>Hot</b> es corto: <b>hottest</b>.', hotter: '<b>Hotter</b> compara dos. «El más» es <b>hottest</b>.' }, frase: 'January is the hottest month.', porque: 'Se duplica la t: <b>the hottest</b>.' },
    { id: 'e3', punto: 'est', tipo: 'ordenar', es: 'Este es el teléfono más barato.', ok: ['This is the cheapest phone.'], frase: 'This is the cheapest phone.', porque: '<b>The cheapest</b> va antes del sustantivo.' },
    { id: 'e4', punto: 'est', tipo: 'elegir', es: '¿Cuál es el superlativo de «nice»?', q: '', ops: ['the nicest', 'the niceest', 'the most nice'], ok: ['the nicest'], frase: 'the nicest', porque: 'Termina en e: solo <b>-st</b>.' },
    { id: 'e5', punto: 'est', tipo: 'escribir', es: 'Mi abuelo es el más viejo de la familia.', q: 'My grandad is the ___ in the family.', ok: ['oldest', 'eldest'], errs: { 'most old': '<b>Old</b> es corto: <b>oldest</b>.', older: '<b>Older</b> compara dos. «El más» es <b>oldest</b>.' }, frase: 'My grandad is the oldest in the family.', porque: '<b>Old</b> más <b>-est</b>. Para la familia también se dice <b>eldest</b>.' },
    { id: 'e6', punto: 'est', tipo: 'elegir', es: 'Es la sala más grande.', q: '', ops: ['It’s the biggest room.', 'It’s the bigest room.', 'It’s the most big room.'], ok: ['It’s the biggest room.'], frase: 'It’s the biggest room.', porque: 'Se duplica la g: <b>biggest</b>.' },

    { id: 'i1', punto: 'iest', tipo: 'elegir', es: 'Fue el día más feliz de mi vida.', q: 'It was ___ day of my life.', ops: ['the happiest', 'the happyest', 'the most happy'], ok: ['the happiest'], frase: 'It was the happiest day of my life.', porque: 'Consonante y y: <b>-iest</b>.' },
    { id: 'i2', punto: 'iest', tipo: 'escribir', es: 'El viernes es el día con más trabajo.', q: 'Friday is the ___ day.', ok: ['busiest'], errs: { busyest: 'Antes de la y hay una s: <b>busiest</b>.', 'most busy': 'Termina en y: <b>busiest</b>.', busier: '<b>Busier</b> compara dos.' }, frase: 'Friday is the busiest day.', porque: '<b>Busy</b> → <b>busiest</b>.' },
    { id: 'i3', punto: 'iest', tipo: 'ordenar', es: 'Es la persona más graciosa que conozco.', ok: ['He is the funniest person I know.'], frase: 'He is the funniest person I know.', porque: '<b>Funny</b> → <b>the funniest</b>.' },
    { id: 'i4', punto: 'iest', tipo: 'elegir', es: '¿Cuál está bien escrito?', q: '', ops: ['the easiest', 'the easyest', 'the easist'], ok: ['the easiest'], frase: 'the easiest', porque: 'La y pasa a i y se suma <b>-est</b>.' },
    { id: 'i5', punto: 'iest', tipo: 'escribir', es: 'Es la valija más pesada.', q: 'It’s the ___ suitcase.', ok: ['heaviest'], errs: { heavyest: 'Antes de la y hay una v: <b>heaviest</b>.', 'most heavy': 'Termina en y: <b>heaviest</b>.', heavier: '<b>Heavier</b> compara dos.' }, casi: { heavist: 'Casi: es <b>-iest</b>, heav-i-est.' }, frase: 'It’s the heaviest suitcase.', porque: '<b>Heavy</b> → <b>heaviest</b>.' },
    { id: 'i6', punto: 'iest', tipo: 'elegir', es: '¿Qué adjetivo hace el superlativo con -iest?', q: '', ops: ['early', 'modern', 'slow'], ok: ['early'], frase: 'the earliest', porque: '<b>Early</b> termina en consonante y y: <b>the earliest</b>.' },

    { id: 'm1', punto: 'most', tipo: 'elegir', es: 'Es el restaurante más caro.', q: 'It’s ___ restaurant.', ops: ['the most expensive', 'the expensivest', 'the more expensive'], ok: ['the most expensive'], frase: 'It’s the most expensive restaurant.', porque: 'Adjetivo largo: <b>the most</b>.' },
    { id: 'm2', punto: 'most', tipo: 'escribir', es: 'Es la cantante más famosa del país.', q: 'She’s the ___ famous singer in the country.', ok: ['most'], errs: { more: '<b>More</b> compara dos. «El más» es <b>most</b>.', very: '<b>Very</b> es «muy».', much: 'Para «el más» va <b>most</b>.' }, casi: { moste: 'Casi: es <b>most</b>.' }, frase: 'She’s the most famous singer in the country.', porque: '<b>Famous</b> es largo: <b>the most famous</b>.' },
    { id: 'm3', punto: 'most', tipo: 'ordenar', es: 'Lo más importante es tu salud.', ok: ['The most important thing is your health.'], frase: 'The most important thing is your health.', porque: '«Lo más importante» es <b>the most important thing</b>.' },
    { id: 'm4', punto: 'most', tipo: 'elegir', es: 'Es la clase más interesante.', q: '', ops: ['It’s the most interesting class.', 'It’s the interestingest class.', 'It’s most interesting class.'], ok: ['It’s the most interesting class.'], frase: 'It’s the most interesting class.', porque: '<b>The most</b> y el adjetivo sin cambios.' },
    { id: 'm5', punto: 'most', tipo: 'escribir', es: 'Es el sillón más cómodo de la casa.', q: 'It’s the ___ sofa in the house.', ok: ['most comfortable'], errs: { comfortablest: 'Es largo: <b>most comfortable</b>.', 'more comfortable': '<b>More</b> compara dos: <b>most comfortable</b>.', comfortable: 'Falta <b>most</b>.' }, casi: { 'most confortable': 'Casi: se escribe con m, <b>comfortable</b>.' }, frase: 'It’s the most comfortable sofa in the house.', porque: '<b>The most</b> más el adjetivo largo.' },
    { id: 'm6', punto: 'most', tipo: 'elegir', es: '¿Cuál está mal?', q: '', ops: ['the most cheapest', 'the most modern', 'the most famous'], ok: ['the most cheapest'], frase: 'the cheapest', porque: '<b>Cheap</b> es corto: <b>the cheapest</b>, sin <b>most</b>.' },

    { id: 'r1', punto: 'irreg', tipo: 'elegir', es: 'Es la mejor pizza de la ciudad.', q: 'It’s ___ pizza in town.', ops: ['the best', 'the goodest', 'the better'], ok: ['the best'], frase: 'It’s the best pizza in town.', porque: '<b>Good</b> → <b>the best</b>.' },
    { id: 'r2', punto: 'irreg', tipo: 'escribir', es: 'El lunes es el peor día de la semana.', q: 'Monday is the ___ day of the week.', ok: ['worst'], errs: { worse: '<b>Worse</b> compara dos. «El peor» es <b>worst</b>.', baddest: '<b>Bad</b> es irregular: <b>worst</b>.', 'most bad': '<b>Bad</b> es irregular: <b>worst</b>.' }, casi: { worts: 'Casi: termina en <b>-st</b>, <b>worst</b>.' }, frase: 'Monday is the worst day of the week.', porque: '<b>Bad</b> → <b>the worst</b>.' },
    { id: 'r3', punto: 'irreg', tipo: 'ordenar', es: 'Sos mi mejor amiga.', ok: ['You are my best friend.'], frase: 'You are my best friend.', porque: 'Con <b>my</b> no va <b>the</b>: <b>my best friend</b>.' },
    { id: 'r4', punto: 'irreg', tipo: 'elegir', es: '¿Qué planeta está más lejos del sol?', q: 'Which planet is ___ from the sun?', ops: ['the furthest', 'the farest', 'the most far'], ok: ['the furthest'], frase: 'Which planet is the furthest from the sun?', porque: '<b>Far</b> → <b>the furthest</b> o <b>the farthest</b>.' },
    { id: 'r5', punto: 'irreg', tipo: 'escribir', es: 'Es el mejor equipo del mundo.', q: 'It’s the ___ team in the world.', ok: ['best'], errs: { better: '<b>Better</b> compara dos. «El mejor» es <b>best</b>.', goodest: '<b>Good</b> es irregular: <b>best</b>.', 'most good': '<b>Good</b> es irregular: <b>best</b>.' }, casi: { bets: 'Casi: es <b>best</b>.' }, frase: 'It’s the best team in the world.', porque: '<b>Good</b> → <b>the best</b>.' },
    { id: 'r6', punto: 'irreg', tipo: 'elegir', es: '¿Cuál significa «el peor»?', q: '', ops: ['the worst', 'the worse', 'the baddest'], ok: ['the worst'], frase: 'the worst', porque: '<b>Worse</b> es «peor» y <b>the baddest</b> no se usa.' },

    { id: 'n1', punto: 'inof', tipo: 'elegir', es: 'Es la más joven de las tres.', q: 'She’s the youngest ___ the three.', ops: ['of', 'in', 'from'], ok: ['of'], frase: 'She’s the youngest of the three.', porque: 'Con una cantidad va <b>of</b>.' },
    { id: 'n2', punto: 'inof', tipo: 'escribir', es: 'Es la ciudad más linda del mundo.', q: 'It’s the most beautiful city ___ the world.', ok: ['in'], errs: { of: 'Con un lugar va <b>in</b>: <b>in the world</b>.', on: 'Con <b>world</b> va <b>in</b>.', from: '<b>From</b> es «desde».' }, frase: 'It’s the most beautiful city in the world.', porque: '<b>The world</b> es un lugar: <b>in</b>.' },
    { id: 'n3', punto: 'inof', tipo: 'ordenar', es: 'Fue el mejor día de mi vida.', ok: ['It was the best day of my life.'], frase: 'It was the best day of my life.', porque: 'Con un tiempo, como <b>my life</b>, va <b>of</b>.' },
    { id: 'n4', punto: 'inof', tipo: 'elegir', es: 'Es el más alto de mi familia.', q: 'He’s the tallest ___ my family.', ops: ['in', 'of', 'than'], ok: ['in'], frase: 'He’s the tallest in my family.', porque: 'Con un grupo va <b>in</b>.' },
    { id: 'n5', punto: 'inof', tipo: 'escribir', es: 'Fue la peor película del año.', q: 'It was the worst film ___ the year.', ok: ['of'], errs: { in: 'Se entiende, pero con un tiempo, como <b>the year</b>, lo común es <b>of</b>.', from: '<b>From</b> es «desde».', than: '<b>Than</b> es para comparar dos.' }, frase: 'It was the worst film of the year.', porque: 'Con un tiempo va <b>of</b>.' },
    { id: 'n6', punto: 'inof', tipo: 'elegir', es: '¿Cuál está bien?', q: '', ops: ['It’s the best of all.', 'It’s the best in all.', 'It’s the best than all.'], ok: ['It’s the best of all.'], frase: 'It’s the best of all.', porque: 'Con <b>all</b> va <b>of</b>.' },

    { id: 'd1', punto: 'dos', tipo: 'elegir', es: 'Leo es más alto que Tom.', q: 'Leo is ___ Tom.', ops: ['taller than', 'the tallest than', 'the tallest'], ok: ['taller than'], frase: 'Leo is taller than Tom.', porque: 'Dos personas: comparativo con <b>than</b>.' },
    { id: 'd2', punto: 'dos', tipo: 'escribir', es: 'De los cinco, este es el más rápido.', q: 'Of the five, this one is the ___.', ok: ['fastest', 'quickest'], errs: { faster: '<b>Faster</b> compara dos. Entre cinco: <b>fastest</b>.', 'most fast': '<b>Fast</b> es corto: <b>fastest</b>.' }, frase: 'Of the five, this one is the fastest.', porque: 'Uno entre cinco: <b>the fastest</b>.' },
    { id: 'd3', punto: 'dos', tipo: 'ordenar', es: 'Sara es la más alta de los tres.', ok: ['Sara is the tallest of the three.'], frase: 'Sara is the tallest of the three.', porque: 'Tres o más: superlativo con <b>the</b>.' },
    { id: 'd4', punto: 'dos', tipo: 'elegir', es: 'Mi auto es más viejo que el tuyo.', q: '', ops: ['My car is older than yours.', 'My car is the oldest than yours.', 'My car is oldest than yours.'], ok: ['My car is older than yours.'], frase: 'My car is older than yours.', porque: 'Dos autos: <b>older than</b>.' },
    { id: 'd5', punto: 'dos', tipo: 'escribir', es: 'Es la mejor de la clase.', q: 'She’s the ___ in the class.', ok: ['best'], errs: { better: 'Entre todos los de la clase: <b>the best</b>.', good: 'Falta el superlativo: <b>best</b>.' }, frase: 'She’s the best in the class.', porque: 'Una entre toda la clase: superlativo.' },
    { id: 'd6', punto: 'dos', tipo: 'elegir', es: 'Este celular es más barato que aquel.', q: 'This phone is ___ that one.', ops: ['cheaper than', 'the cheapest than', 'cheapest than'], ok: ['cheaper than'], frase: 'This phone is cheaper than that one.', porque: 'Comparás dos: <b>cheaper than</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Escribí el mejor y el peor lugar donde comiste.', modelo: 'The best restaurant in my city is La Esquina. The worst was a café near the station.', trad: 'El mejor restaurante de mi ciudad es La Esquina. El peor fue un café cerca de la estación.', mirar: ['Good → the best, bad → the worst.', 'Con un lugar va in.'] },
    { id: 'w2', es: 'Describí a tu familia con superlativos.', modelo: 'My dad is the tallest, my sister is the funniest and my grandma is the oldest of all.', trad: 'Mi papá es el más alto, mi hermana es la más graciosa y mi abuela es la más grande de todos.', mirar: ['The y -est en los cortos.', 'Con all va of.'] },
    { id: 'w3', es: 'Escribí cuál fue el día más feliz de tu año.', modelo: 'The happiest day of my year was my birthday.', trad: 'El día más feliz de mi año fue mi cumpleaños.', mirar: ['Happy → the happiest.', 'Con un tiempo va of.'] },
  ],
  pron: `a:a aconcagua:aconcágua aires:áires all:ol america:américa ana:ána and:and are:ar argentina:aryentína bad:bad beautiful:biútiful best:best big:big biggest:bíguest birthday:bérzdei buenos:buénos building:bílding busiest:bísiest busy:bísi
but:bat café:kaféi car:car cheap:chíip cheaper:chíiper cheapest:chíipest city:síti class:clas comfortable:cámfortabol country:cántri dad:dad day:déi don:don earliest:érliest easiest:íisiest easy:íisi esquina:esquína expensive:ikspénsiv
family:fámili famous:féimos far:far fastest:fástest film:film five:fáiv food:fud friday:fráidei friend:frend from:from funniest:fániest funny:fáni furthest:férdest good:gud grandad:grándad grandma:grándma great:gréit happiest:jápiest
happy:jápi he:ji he's:jis health:jelz heaviest:jéviest here:jíer highest:jáiest hottest:jótest house:jáus i:ái important:impórtant in:in interesting:ínteresting is:is it:it it's:its january:dyániueri know:nóu la:la leo:líou life:láif
monday:mándei month:manz most:móust mountain:máunten my:mái near:níer nice:náis nicest:náisest night:náit no:nóu of:ov office:ófis older:óulder oldest:óuldest one:uán pepe:pépe person:pérson phone:fóun pizza:pítsa place:pléis planet:plánet
province:próvins question:kuéschon restaurant:réstorant room:rum sara:sára she's:shis singer:sínguer sister:síster sisters:sísters sofa:sóufa station:stéishon suitcase:sútkeis sun:san tall:tol taller:tóler tallest:tólest team:tíim
than:dan that:dat the:de thing:zing this:dis three:zri tom:tom town:táun was:uós week:uíik what's:uáts which:uích world:uérld worst:uérst year:íer you:iu youngest:iánguest your:ior yours:iórs`,
};
