// Clase «comparativos». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A2-05 (oskarko, CC BY 4.0).
// Diferencia con el mapa: acepta further y farther, las dos correctas para «más lejos».
export default {
  id: 'A2-05',
  titulo: 'Taller, more expensive: comparar', corto: 'comparativos',
  bajada: 'Vas a poder comparar dos cosas o personas: más grande, más caro, mejor, tan alto como.',
  centro: { en: 'My flat is smaller than yours.', es: 'Mi departamento es más chico que el tuyo.', texto: 'Los adjetivos cortos suman <b>-er</b> y los largos llevan <b>more</b> adelante. El «que» de la comparación es siempre <b>than</b>.' },
  ramas: [
    {
      punto: 'er', titulo: 'Adjetivos cortos', resumen: 'Tall, taller',
      texto: ['Los adjetivos de una sílaba suman <b>-er</b>: tall → <b>taller</b>, old → <b>older</b>, cheap → <b>cheaper</b>. Si terminan en e, solo <b>-r</b>: nice → <b>nicer</b>, large → <b>larger</b>.', 'Si terminan en consonante, vocal y consonante, la última letra se duplica: big → <b>bigger</b>, hot → <b>hotter</b>, thin → <b>thinner</b>. La w no se duplica: slow → <b>slower</b>.'],
      cabezas: ['Adjetivo', 'Más', 'Español'],
      tabla: [['tall', 'taller', 'más alto'], ['cheap', 'cheaper', 'más barato'], ['nice', 'nicer', 'más lindo'], ['big', 'bigger', 'más grande'], ['hot', 'hotter', 'más caluroso']],
      frases: [['Lucía is taller than me.', 'Lucía es más alta que yo.'], ['This phone is cheaper.', 'Este teléfono es más barato.'], ['July is colder than March.', 'Julio es más frío que marzo.']],
      error: ['My dog is more big.', 'My dog is bigger.'],
      guiada: { es: 'Hoy hace más calor que ayer.', q: 'Today is ___ than yesterday.', frase: 'Today is hotter than yesterday.', ok: 'hotter', ops: { hoter: 'H-o-t termina en consonante, vocal y consonante: la t se duplica.', hotter: 'Se duplica la t y se suma <b>-er</b>.', 'more hot': '<b>Hot</b> es corto: suma <b>-er</b>, sin <b>more</b>.' } },
    },
    {
      punto: 'ier', titulo: 'Terminan en y', resumen: 'Easy, easier',
      texto: ['Si el adjetivo termina en consonante y <b>y</b>, la y pasa a <b>i</b> y se suma <b>-er</b>: easy → <b>easier</b>, happy → <b>happier</b>, busy → <b>busier</b>.', 'Aunque tengan dos sílabas, estos no llevan <b>more</b>.'],
      cabezas: ['Adjetivo', 'Más', 'Español'],
      tabla: [['easy', 'easier', 'más fácil'], ['happy', 'happier', 'más contento'], ['busy', 'busier', 'más ocupado'], ['funny', 'funnier', 'más gracioso'], ['early', 'earlier', 'más temprano']],
      frases: [['English is easier than maths.', 'El inglés es más fácil que la matemática.'], ['I’m busier this week.', 'Esta semana estoy más ocupado.'], ['Can we meet earlier?', '¿Nos podemos ver más temprano?']],
      error: ['This is more easy.', 'This is easier.'],
      guiada: { es: 'Ella está más contenta ahora.', q: 'She’s ___ now.', frase: 'She’s happier now.', ok: 'happier', ops: { happyer: 'Antes de la y hay una consonante: la y pasa a i.', happier: 'Consonante y y al final: <b>-ier</b>.', 'more happy': 'Termina en y: se dice <b>happier</b>.' } },
    },
    {
      punto: 'more', titulo: 'Adjetivos largos', resumen: 'More expensive',
      texto: ['Los adjetivos de dos sílabas o más que no terminan en y llevan <b>more</b> adelante y no cambian: <b>more expensive</b>, <b>more interesting</b>, <b>more difficult</b>.', 'Nunca van <b>more</b> y <b>-er</b> juntos: <b>more bigger</b> está mal.'],
      cabezas: ['Adjetivo', 'Otro', 'Español'],
      tabla: [['expensive', 'famous', 'caro, famoso'], ['difficult', 'modern', 'difícil, moderno'], ['useful', 'boring', 'útil, aburrido']],
      frases: [['A plane is more expensive than a bus.', 'El avión es más caro que el colectivo.'], ['This book is more interesting.', 'Este libro es más interesante.'], ['Health is more important than money.', 'La salud es más importante que la plata.']],
      error: ['It is expensiver.', 'It is more expensive.'],
      guiada: { es: 'Este sillón es más cómodo.', q: 'This sofa is ___.', frase: 'This sofa is more comfortable.', ok: 'more comfortable', ops: { comfortabler: 'Es largo: va <b>more</b> adelante.', 'more comfortable': 'Adjetivo largo: <b>more</b> y el adjetivo sin cambios.', 'more comfortabler': 'Nunca <b>more</b> y <b>-er</b> juntos.' } },
    },
    {
      punto: 'irreg', titulo: 'Mejor y peor', resumen: 'Better, worse',
      texto: ['Tres adjetivos cambian por completo: good → <b>better</b> (mejor), bad → <b>worse</b> (peor), far → <b>further</b> (más lejos).', 'Para «más lejos» también se usa <b>farther</b>. <b>Gooder</b>, <b>more good</b> y <b>badder</b> no existen.'],
      cabezas: ['Adjetivo', 'Más', 'Español'],
      tabla: [['good', 'better', 'mejor'], ['bad', 'worse', 'peor'], ['far', 'further', 'más lejos']],
      frases: [['Your plan is better than mine.', 'Tu plan es mejor que el mío.'], ['The traffic is worse today.', 'Hoy el tránsito está peor.'], ['My office is further than yours.', 'Mi oficina queda más lejos que la tuya.']],
      error: ['This is more good.', 'This is better.'],
      guiada: { es: 'Hoy me siento peor.', q: 'I feel ___ today.', frase: 'I feel worse today.', ok: 'worse', ops: { badder: '<b>Bad</b> es irregular: <b>worse</b>.', worse: '<b>Bad</b> → <b>worse</b>.', worst: '<b>Worst</b> es «el peor». «Peor» es <b>worse</b>.' } },
    },
    {
      punto: 'than', titulo: 'Que: than', resumen: 'Taller than me',
      texto: ['El «que» de una comparación es <b>than</b>: <b>Ana is older than Leo</b>. No es <b>that</b> ni <b>what</b>.', 'Después de <b>than</b> puede ir un nombre o una persona: <b>than me</b>, <b>than him</b>, <b>than us</b>.'],
      frases: [['Sara is faster than me.', 'Sara es más rápida que yo.'], ['Cats are quieter than dogs.', 'Los gatos son más tranquilos que los perros.'], ['My car is older than yours.', 'Mi auto es más viejo que el tuyo.']],
      error: ['He is taller that me.', 'He is taller than me.'],
      guiada: { es: 'Es más caro que el otro.', q: 'It’s more expensive ___ the other one.', frase: 'It’s more expensive than the other one.', ok: 'than', ops: { that: '<b>That</b> no se usa para comparar. «Que» es <b>than</b>.', than: 'En una comparación, «que» es <b>than</b>.', then: '<b>Then</b> es «entonces». «Que» es <b>than</b>.' } },
    },
    {
      punto: 'asas', titulo: 'Tan … como', resumen: 'As tall as',
      texto: ['Para decir que dos cosas son iguales va <b>as</b> + adjetivo + <b>as</b>: <b>Ana is as tall as Sara</b>. El adjetivo no cambia: sin <b>-er</b> ni <b>more</b>.', 'Con <b>not</b> quiere decir «no tan … como»: <b>My bike isn’t as fast as yours</b>.'],
      frases: [['Ana is as tall as Sara.', 'Ana es tan alta como Sara.'], ['My bike isn’t as fast as yours.', 'Mi bici no es tan rápida como la tuya.'], ['The test wasn’t as difficult as I thought.', 'La prueba no fue tan difícil como pensaba.']],
      error: ['She is as taller as me.', 'She is as tall as me.'],
      guiada: { es: 'Leo es tan gracioso como su papá.', q: 'Leo is ___ his dad.', frase: 'Leo is as funny as his dad.', ok: 'as funny as', ops: { 'as funnier as': 'Con <b>as … as</b> el adjetivo no cambia.', 'as funny as': '<b>As</b>, el adjetivo sin cambios y <b>as</b>.', 'so funny like': 'Es la traducción palabra por palabra. Va <b>as funny as</b>.' } },
    },
  ],
  dialogo: {
    titulo: '¿Qué departamento alquilo?', texto: 'Vale le cuenta a Fede los dos que vio.',
    lineas: [
      ['Vale', 'The first flat is bigger and nicer.', 'El primer departamento es más grande y más lindo.', 'er'],
      ['Fede', 'Is it more expensive?', '¿Es más caro?', 'more'],
      ['Vale', 'Yes, it’s a lot more expensive than the second one.', 'Sí, es mucho más caro que el segundo.', 'than'],
      ['Fede', 'Which one is easier to get to?', '¿A cuál es más fácil llegar?', 'ier'],
      ['Vale', 'The second one. The first one is further from my office.', 'Al segundo. El primero queda más lejos de mi oficina.', 'irreg'],
      ['Fede', 'Then take the second one. It isn’t as big as the first, but it’s cheaper.', 'Entonces quedate con el segundo. No es tan grande como el primero, pero es más barato.', 'asas'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'e1', punto: 'er', tipo: 'elegir', es: 'Mi hermano es más alto que yo.', q: 'My brother is ___ than me.', ops: ['taller', 'more tall', 'tallest'], ok: ['taller'], frase: 'My brother is taller than me.', porque: '<b>Tall</b> es corto: <b>taller</b>.' },
    { id: 'e2', punto: 'er', tipo: 'escribir', es: 'Tu casa es más grande.', q: 'Your house is ___.', ok: ['bigger'], errs: { biger: 'B-i-g termina en consonante, vocal y consonante: la g se duplica.', 'more big': '<b>Big</b> es corto: <b>bigger</b>.', biggest: '<b>Biggest</b> es «el más grande». «Más grande» es <b>bigger</b>.' }, frase: 'Your house is bigger.', porque: 'Se duplica la g: <b>bigger</b>.' },
    { id: 'e3', punto: 'er', tipo: 'ordenar', es: 'Este teléfono es más barato.', ok: ['This phone is cheaper.'], frase: 'This phone is cheaper.', porque: '<b>Cheap</b> más <b>-er</b>.' },
    { id: 'e4', punto: 'er', tipo: 'elegir', es: '¿Cuál es el comparativo de «nice»?', q: '', ops: ['nicer', 'niceer', 'more nice'], ok: ['nicer'], frase: 'nicer', porque: 'Termina en e: solo <b>-r</b>.' },
    { id: 'e5', punto: 'er', tipo: 'escribir', es: 'Él es más viejo que su hermana.', q: 'He’s ___ than his sister.', ok: ['older'], errs: { elder: '<b>Elder</b> se usa para hermanos o hijos antes del nombre, nunca con <b>than</b>: va <b>older</b>.', 'more old': '<b>Old</b> es corto: <b>older</b>.', oldest: '<b>Oldest</b> es «el más viejo».', old: 'Falta el comparativo: <b>older</b>.' }, frase: 'He’s older than his sister.', porque: '<b>Old</b> más <b>-er</b>.' },
    { id: 'e6', punto: 'er', tipo: 'elegir', es: 'El colectivo es más lento que el tren.', q: 'The bus is ___ than the train.', ops: ['slower', 'slowwer', 'more slow'], ok: ['slower'], frase: 'The bus is slower than the train.', porque: 'La w no se duplica: <b>slower</b>.' },

    { id: 'i1', punto: 'ier', tipo: 'elegir', es: 'Esta prueba es más fácil.', q: 'This test is ___.', ops: ['easier', 'more easy', 'easyer'], ok: ['easier'], frase: 'This test is easier.', porque: 'Consonante y y al final: <b>easier</b>.' },
    { id: 'i2', punto: 'ier', tipo: 'escribir', es: 'Esta semana estoy más ocupada.', q: 'I’m ___ this week.', ok: ['busier'], errs: { busyer: 'Antes de la y hay una s: la y pasa a i, <b>busier</b>.', 'more busy': 'Termina en y: <b>busier</b>.', busy: 'Falta el comparativo: <b>busier</b>.' }, frase: 'I’m busier this week.', porque: '<b>Busy</b> → <b>busier</b>.' },
    { id: 'i3', punto: 'ier', tipo: 'ordenar', es: '¿Nos podemos ver más temprano?', ok: ['Can we meet earlier?'], frase: 'Can we meet earlier?', porque: '<b>Early</b> → <b>earlier</b>.' },
    { id: 'i4', punto: 'ier', tipo: 'elegir', es: 'Su chiste fue más gracioso.', q: 'His joke was ___.', ops: ['funnier', 'more funny', 'funnyer'], ok: ['funnier'], frase: 'His joke was funnier.', porque: '<b>Funny</b> → <b>funnier</b>.' },
    { id: 'i5', punto: 'ier', tipo: 'escribir', es: 'Ahora estoy más contento.', q: 'I’m ___ now.', ok: ['happier'], errs: { happyer: 'Antes de la y hay una p: <b>happier</b>.', 'more happy': 'Termina en y: <b>happier</b>.', happiest: '<b>Happiest</b> es «el más contento».' }, casi: { hapier: 'Casi: lleva doble p, <b>happier</b>.' }, frase: 'I’m happier now.', porque: '<b>Happy</b> → <b>happier</b>.' },
    { id: 'i6', punto: 'ier', tipo: 'elegir', es: '¿Cuál está bien escrito?', q: '', ops: ['heavier', 'heavyer', 'more heavy'], ok: ['heavier'], frase: 'heavier', porque: '<b>Heavy</b> termina en consonante y y: <b>heavier</b>.' },

    { id: 'm1', punto: 'more', tipo: 'elegir', es: 'Este hotel es más caro.', q: 'This hotel is ___.', ops: ['more expensive', 'expensiver', 'more expensiver'], ok: ['more expensive'], frase: 'This hotel is more expensive.', porque: 'Adjetivo largo: <b>more</b> adelante.' },
    { id: 'm2', punto: 'more', tipo: 'escribir', es: 'La segunda parte es más difícil.', q: 'The second part is ___ difficult.', ok: ['more'], errs: { most: '<b>Most</b> es «el más». «Más» es <b>more</b>.', much: 'Para comparar va <b>more</b>.', very: '<b>Very</b> es «muy». «Más» es <b>more</b>.' }, casi: { mor: 'Casi: termina en e, <b>more</b>.' }, frase: 'The second part is more difficult.', porque: '<b>Difficult</b> es largo: <b>more difficult</b>.' },
    { id: 'm3', punto: 'more', tipo: 'ordenar', es: 'La salud es más importante que la plata.', ok: ['Health is more important than money.'], frase: 'Health is more important than money.', porque: '<b>More important</b> y después <b>than</b>.' },
    { id: 'm4', punto: 'more', tipo: 'elegir', es: 'Esta película es más interesante.', q: '', ops: ['This film is more interesting.', 'This film is interestinger.', 'This film is more interestinger.'], ok: ['This film is more interesting.'], frase: 'This film is more interesting.', porque: 'Adjetivo largo: <b>more</b> y sin cambios.' },
    { id: 'm5', punto: 'more', tipo: 'escribir', es: 'Este sillón es más cómodo.', q: 'This sofa is ___.', ok: ['more comfortable'], errs: { comfortabler: 'Es largo: <b>more comfortable</b>.', 'more comfortabler': 'Nunca <b>more</b> y <b>-er</b> juntos.', comfortable: 'Falta <b>more</b>.' }, casi: { 'more confortable': 'Casi: se escribe con m, <b>comfortable</b>.', 'more comfortible': 'Casi: termina en <b>-able</b>.' }, frase: 'This sofa is more comfortable.', porque: '<b>More</b> más el adjetivo largo.' },
    { id: 'm6', punto: 'more', tipo: 'elegir', es: '¿Cuál está mal?', q: '', ops: ['more bigger', 'more famous', 'more modern'], ok: ['more bigger'], frase: 'bigger', porque: '<b>Big</b> es corto: <b>bigger</b>, sin <b>more</b>.' },

    { id: 'r1', punto: 'irreg', tipo: 'elegir', es: 'Este café es mejor.', q: 'This coffee is ___.', ops: ['better', 'gooder', 'more good'], ok: ['better'], frase: 'This coffee is better.', porque: '<b>Good</b> → <b>better</b>.' },
    { id: 'r2', punto: 'irreg', tipo: 'escribir', es: 'El tránsito está peor que ayer.', q: 'The traffic is ___ than yesterday.', ok: ['worse'], errs: { badder: '<b>Bad</b> es irregular: <b>worse</b>.', 'more bad': '<b>Bad</b> es irregular: <b>worse</b>.', worst: '<b>Worst</b> es «el peor».', worser: '<b>Worse</b> ya es comparativo: no lleva -er.' }, casi: { wors: 'Casi: termina en e, <b>worse</b>.' }, frase: 'The traffic is worse than yesterday.', porque: '<b>Bad</b> → <b>worse</b>.' },
    { id: 'r3', punto: 'irreg', tipo: 'ordenar', es: 'Tu plan es mejor que el mío.', ok: ['Your plan is better than mine.'], frase: 'Your plan is better than mine.', porque: '<b>Better than</b>: «mejor que».' },
    { id: 'r4', punto: 'irreg', tipo: 'elegir', es: 'Su casa queda más lejos.', q: 'Her house is ___.', ops: ['further', 'farer', 'more far'], ok: ['further'], frase: 'Her house is further.', porque: '<b>Far</b> → <b>further</b> o <b>farther</b>.' },
    { id: 'r5', punto: 'irreg', tipo: 'escribir', es: 'Me siento mejor.', q: 'I feel ___.', ok: ['better'], errs: { gooder: '<b>Good</b> es irregular: <b>better</b>.', 'more good': '<b>Good</b> es irregular: <b>better</b>.', best: '<b>Best</b> es «el mejor».', well: '<b>Well</b> es «bien». «Mejor» es <b>better</b>.' }, casi: { beter: 'Casi: lleva dos t, <b>better</b>.' }, frase: 'I feel better.', porque: '<b>Good</b> → <b>better</b>.' },
    { id: 'r6', punto: 'irreg', tipo: 'elegir', es: '¿Cuál significa «peor»?', q: '', ops: ['worse', 'worst', 'badder'], ok: ['worse'], frase: 'worse', porque: '<b>Worst</b> es «el peor» y <b>badder</b> no existe.' },

    { id: 't1', punto: 'than', tipo: 'elegir', es: 'Ana es más grande que Leo.', q: 'Ana is older ___ Leo.', ops: ['than', 'that', 'what'], ok: ['than'], frase: 'Ana is older than Leo.', porque: 'En una comparación, «que» es <b>than</b>.' },
    { id: 't2', punto: 'than', tipo: 'escribir', es: 'Los gatos son más tranquilos que los perros.', q: 'Cats are quieter ___ dogs.', ok: ['than'], errs: { that: '<b>That</b> no se usa para comparar: <b>than</b>.', then: '<b>Then</b> es «entonces»: <b>than</b>.', as: '<b>As</b> va en <b>as … as</b>. Con <b>quieter</b> va <b>than</b>.', what: '<b>What</b> es «qué»: <b>than</b>.' }, frase: 'Cats are quieter than dogs.', porque: 'Comparativo más <b>than</b>.' },
    { id: 't3', punto: 'than', tipo: 'ordenar', es: 'Sara es más rápida que yo.', ok: ['Sara is faster than me.'], frase: 'Sara is faster than me.', porque: '<b>Faster than me</b>: después de <b>than</b>, <b>me</b>.' },
    { id: 't4', punto: 'than', tipo: 'elegir', es: 'Mi auto es más viejo que el tuyo.', q: '', ops: ['My car is older than yours.', 'My car is older that yours.', 'My car is more old than yours.'], ok: ['My car is older than yours.'], frase: 'My car is older than yours.', porque: '<b>Older than</b>, y «el tuyo» es <b>yours</b>.' },
    { id: 't5', punto: 'than', tipo: 'escribir', es: 'Él trabaja más que nosotros. Completá con la persona.', q: 'He works more than ___.', ok: ['us', 'we do'], errs: { we: 'Después de <b>than</b> va <b>us</b>, o <b>we do</b> completo.', our: '<b>Our</b> es «nuestro». Va <b>us</b>.', ours: '<b>Ours</b> es «el nuestro». Va <b>us</b>.' }, frase: 'He works more than us.', porque: 'Después de <b>than</b>: <b>me</b>, <b>him</b>, <b>us</b>.' },
    { id: 't6', punto: 'than', tipo: 'elegir', es: 'Es más fácil de lo que pensaba.', q: 'It’s easier ___ I thought.', ops: ['than', 'that', 'like'], ok: ['than'], frase: 'It’s easier than I thought.', porque: '«De lo que» en una comparación también es <b>than</b>.' },

    { id: 'a1', punto: 'asas', tipo: 'elegir', es: 'Ana es tan alta como Sara.', q: 'Ana is ___ Sara.', ops: ['as tall as', 'as taller as', 'so tall like'], ok: ['as tall as'], frase: 'Ana is as tall as Sara.', porque: '<b>As</b>, el adjetivo sin cambios y <b>as</b>.' },
    { id: 'a2', punto: 'asas', tipo: 'escribir', es: 'Mi bici no es tan rápida como la tuya.', q: 'My bike isn’t as ___ as yours.', ok: ['fast'], errs: { faster: 'Con <b>as … as</b> el adjetivo no cambia: <b>fast</b>.', 'more fast': 'Con <b>as … as</b> va el adjetivo solo.', quick: 'Se entiende, pero acá practicamos <b>fast</b>.' }, frase: 'My bike isn’t as fast as yours.', porque: 'Entre los dos <b>as</b>, el adjetivo sin cambios.' },
    { id: 'a3', punto: 'asas', tipo: 'ordenar', es: 'La prueba no fue tan difícil como pensaba.', ok: ['The test wasn’t as difficult as I thought.'], frase: 'The test wasn’t as difficult as I thought.', porque: '<b>Wasn’t as … as</b>: «no tan … como».' },
    { id: 'a4', punto: 'asas', tipo: 'elegir', es: 'Él es tan gracioso como su papá.', q: '', ops: ['He’s as funny as his dad.', 'He’s as funnier as his dad.', 'He’s so funny as his dad.'], ok: ['He’s as funny as his dad.'], frase: 'He’s as funny as his dad.', porque: '<b>As funny as</b>, sin <b>-ier</b>.' },
    { id: 'a5', punto: 'asas', tipo: 'escribir', es: 'Tu casa es tan grande como la mía.', q: 'Your house is ___ big as mine.', ok: ['as'], errs: { so: 'Para «tan … como» va <b>as … as</b>.', more: 'Para decir que son iguales va <b>as … as</b>.', than: '<b>Than</b> es para «más … que».' }, frase: 'Your house is as big as mine.', porque: '<b>As big as</b>: «tan grande como».' },
    { id: 'a6', punto: 'asas', tipo: 'elegir', es: 'Si Tom es más alto que Leo, entonces…', q: '', ops: ['Leo isn’t as tall as Tom.', 'Leo is as tall as Tom.', 'Leo isn’t as taller as Tom.'], ok: ['Leo isn’t as tall as Tom.'], frase: 'Leo isn’t as tall as Tom.', porque: '<b>Not as … as</b> es lo contrario de un comparativo.' },
  ],
  escribir: [
    { id: 'w1', es: 'Compará dos lugares donde viviste o que conocés.', modelo: 'Córdoba is bigger than Salta, but Salta is quieter and more beautiful.', trad: 'Córdoba es más grande que Salta, pero Salta es más tranquila y más linda.', mirar: ['Cortos con -er, largos con more.', '«Que» es than.'] },
    { id: 'w2', es: 'Compará dos teléfonos, autos o computadoras.', modelo: 'My new phone is better and faster, but it’s more expensive than the old one.', trad: 'Mi teléfono nuevo es mejor y más rápido, pero es más caro que el viejo.', mirar: ['Good → better.', 'Nunca more y -er juntos.'] },
    { id: 'w3', es: 'Escribí una frase con as … as y otra con not as … as.', modelo: 'My sister is as tall as me. Winter here isn’t as cold as in Ushuaia.', trad: 'Mi hermana es tan alta como yo. El invierno acá no es tan frío como en Ushuaia.', mirar: ['Entre los dos as, el adjetivo sin cambios.'] },
  ],
  pron: `a:a ana:ána and:and are:ar as:as bad:bad beautiful:biútiful better:béter big:big bigger:bíguer bike:báik book:buk boring:bóring brother:bráder bus:bas busier:bísier busy:bísi but:bat can:can car:car cats:cats cheap:chíip cheaper:chíiper
coffee:cófi cold:cóuld colder:cóulder comfortable:cámfortabol córdoba:córdoba dad:dad difficult:dífikalt dogs:dogs earlier:érlier early:érli easier:íisier easy:íisi english:ínglish expensive:ikspénsiv famous:féimos far:far fast:fast
faster:fáster feel:fíil film:film first:ferst flat:flat from:from funnier:fánier funny:fáni further:férder get:guet good:gud happier:jápier happy:jápi he:ji he's:jis health:jelz heavier:jévier her:jer here:jíer his:jis hot:jot hotel:joutél
hotter:jóter house:jáus i:ái i'm:áim important:impórtant in:in interesting:ínteresting is:is isn't:íssent it:it it's:its joke:yóuk july:dyulái leo:líou lot:lot lucía:lusía march:march maths:maz me:mi meet:míit mine:máin modern:módern
money:máni more:mor my:mái new:niu nice:náis nicer:náiser now:náu office:ófis old:óuld older:óulder one:uán other:áder part:part phone:fóun plan:plan plane:pléin quieter:kuáieter salta:sálta sara:sára second:sécond she's:shis sister:síster
slower:slóuer smaller:smóler sofa:sóufa take:téik tall:tol taller:tóler test:test than:dan the:de then:den this:dis thought:zot to:tu today:tudéi tom:tom traffic:tráfic train:tréin us:as useful:iúsful ushuaia:usuáia was:uós wasn't:uósent
we:ui week:uíik which:uích winter:uínter works:uérks worse:uérs yes:ies yesterday:iésterdei your:ior yours:iórs`,
};
