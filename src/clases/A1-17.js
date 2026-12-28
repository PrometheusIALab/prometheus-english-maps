// Clase «números y hora». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A1-17 (oskarko, CC BY 4.0).
export default {
  id: 'A1-17',
  titulo: 'What time is it? Números, fechas y la hora', corto: 'números y hora',
  bajada: 'Vas a poder decir números hasta cien, una fecha y qué hora es.',
  centro: { en: 'It’s half past seven.', es: 'Son las siete y media.', texto: 'La hora empieza siempre con <b>It’s</b>. Primero van los minutos y después la hora, al revés que en español.' },
  ramas: [
    {
      punto: 'numeros', titulo: 'Thirteen o thirty', resumen: 'Trece o treinta',
      texto: ['11 es <b>eleven</b> y 12 es <b>twelve</b>. Del 13 al 19 terminan en <b>-teen</b>, y las decenas terminan en <b>-ty</b>.', 'Se parecen mucho al oído. En thir<b>teen</b> la fuerza va al final; en <b>thir</b>ty va al principio.'],
      cabezas: ['-teen', '-ty', 'Números'],
      tabla: [['thirteen', 'thirty', '13, 30'], ['fourteen', 'forty', '14, 40'], ['fifteen', 'fifty', '15, 50'], ['sixteen', 'sixty', '16, 60'], ['seventeen', 'seventy', '17, 70'], ['eighteen', 'eighty', '18, 80'], ['nineteen', 'ninety', '19, 90']],
      frases: [['My son is thirteen.', 'Mi hijo tiene trece años.'], ['There are twelve months.', 'Hay doce meses.'], ['The book has sixty pages.', 'El libro tiene sesenta páginas.']],
      error: ['He’s thirty. (13)', 'He’s thirteen.'],
      guiada: { es: 'Mi hermana tiene diecisiete años.', q: 'My sister is ___.', frase: 'My sister is seventeen.', ok: 'seventeen', ops: { seventy: '<b>Seventy</b> es 70. Del 13 al 19 va <b>-teen</b>.', seventeen: '17 termina en <b>-teen</b>.', seven: '<b>Seven</b> es 7. Falta <b>-teen</b>.' } },
    },
    {
      punto: 'letras', titulo: 'Cómo se escriben', resumen: 'Forty, twenty-one',
      texto: ['<b>Four</b> lleva u, pero <b>forty</b> no. <b>Five</b> cambia a <b>fifteen</b> y <b>fifty</b>. <b>Ninety</b> conserva la e de nine.', 'Del 21 al 99 se unen con un guion y sin «y»: <b>twenty-one</b>. 100 es <b>a hundred</b>.'],
      frases: [['My mum is forty-two.', 'Mi mamá tiene cuarenta y dos años.'], ['There are twenty-six children.', 'Hay veintiséis chicos.'], ['I have a hundred books.', 'Tengo cien libros.']],
      error: ['fourty and two', 'forty-two'],
      guiada: { es: 'Mi oficina es la número cuarenta.', q: 'My office is number ___.', frase: 'My office is number forty.', ok: 'forty', ops: { fourty: 'Suena igual, pero 40 se escribe sin u: <b>forty</b>.', fourteen: '<b>Fourteen</b> es 14.', forty: '40 no lleva la u de <b>four</b>.' } },
    },
    {
      punto: 'ordinales', titulo: 'First, second, third', resumen: 'Primero, segundo, tercero',
      texto: ['Los tres primeros son especiales: <b>first</b>, <b>second</b>, <b>third</b>. A los demás se les agrega <b>-th</b>: six, six<b>th</b>. Algunos cambian un poco al escribirse; están en la tabla.', 'Se abrevian con las dos últimas letras: 1<b>st</b>, 2<b>nd</b>, 3<b>rd</b>, 4<b>th</b>. En los compuestos cambia solo el final: twenty-<b>first</b>.'],
      cabezas: ['Número', 'Orden', 'Se abrevia'],
      tabla: [['one', 'first', '1st'], ['two', 'second', '2nd'], ['three', 'third', '3rd'], ['four', 'fourth', '4th'], ['five', 'fifth', '5th'], ['eight', 'eighth', '8th'], ['nine', 'ninth', '9th'], ['twelve', 'twelfth', '12th'], ['twenty', 'twentieth', '20th']],
      frases: [['This is my second coffee.', 'Este es mi segundo café.'], ['She lives on the sixth floor.', 'Vive en el sexto piso.'], ['It’s the third door.', 'Es la tercera puerta.']],
      error: ['the floor three', 'the third floor'],
      guiada: { es: 'Es mi primer día.', q: 'It’s my ___ day.', frase: 'It’s my first day.', ok: 'first', ops: { one: '<b>One</b> es «uno». «Primero» es <b>first</b>.', first: '«Primero» tiene palabra propia: <b>first</b>.', oneth: 'Los tres primeros no llevan -th: <b>first</b>.' } },
    },
    {
      punto: 'fecha', titulo: 'La fecha', resumen: 'The third of May',
      texto: ['Para el día se usa el número de orden: el 3 de mayo es <b>the third of May</b>. Se escribe 3rd May. Con días y fechas va <b>on</b>; con un mes solo, <b>in</b>.', 'Los días y los meses van siempre con mayúscula: <b>Monday</b>, <b>Tuesday</b>, <b>Wednesday</b>, <b>Thursday</b>, <b>Friday</b>, <b>Saturday</b>, <b>Sunday</b>.'],
      cabezas: ['Enero a junio', 'Julio a diciembre', 'Mes'],
      tabla: [['January', 'July', 'ene, jul'], ['February', 'August', 'feb, ago'], ['March', 'September', 'mar, sep'], ['April', 'October', 'abr, oct'], ['May', 'November', 'may, nov'], ['June', 'December', 'jun, dic']],
      frases: [['What’s the date today?', '¿Qué fecha es hoy?'], ['It’s the first of October.', 'Es el primero de octubre.'], ['The party is on Saturday.', 'La fiesta es el sábado.']],
      error: ['the three of may', 'the third of May'],
      guiada: { es: 'Mi cumpleaños es el tres de mayo.', q: 'My birthday is on ___ May.', frase: 'My birthday is on the third of May.', ok: 'the third of', ops: { 'the three of': 'En la fecha va el número de orden: <b>third</b>.', 'the third of': 'Es como decir «el tercero de mayo».', 'three of': 'Faltan <b>the</b> y el número de orden: <b>the third of</b>.' } },
    },
    {
      punto: 'hora', titulo: '¿Qué hora es?', resumen: 'O’clock, half past',
      texto: ['Se pregunta <b>What time is it?</b> y se contesta con <b>It’s</b>, también para «son las». En punto es <b>o’clock</b>: It’s seven <b>o’clock</b>.', '«Y media» es <b>half past</b>, y va antes de la hora: <b>half past</b> seven, 7:30. «A las» es <b>at</b>: <b>at</b> seven.'],
      frases: [['What time is it?', '¿Qué hora es?'], ['It’s nine o’clock.', 'Son las nueve en punto.'], ['I start at half past eight.', 'Empiezo a las ocho y media.']],
      error: ['Are five o’clock.', 'It’s five o’clock.'],
      guiada: { es: 'Son las cinco en punto.', q: '___ five o’clock.', frase: 'It’s five o’clock.', ok: 'It’s', ops: { Are: '«Son las» no se traduce palabra por palabra. Siempre va <b>It’s</b>.', 'It’s': 'Sirve para «es la» y para «son las».', 'They’re': 'La hora va siempre en singular: <b>It’s</b>.' } },
    },
    {
      punto: 'cuarto', titulo: 'Y cuarto, menos cuarto', resumen: 'Past y to',
      texto: ['<b>Past</b> es «y»: los minutos que ya pasaron. 7:15 es <b>quarter past</b> seven.', '<b>To</b> es «menos»: los minutos que faltan para la hora que viene. 7:45 es <b>quarter to</b> eight, las ocho menos cuarto.'],
      cabezas: ['Ya pasaron', 'Faltan', 'Español'],
      tabla: [['five past', 'five to', 'y cinco, menos cinco'], ['ten past', 'ten to', 'y diez, menos diez'], ['quarter past', 'quarter to', 'y cuarto, menos cuarto'], ['twenty past', 'twenty to', 'y veinte, menos veinte']],
      frases: [['It’s quarter past four.', 'Son las cuatro y cuarto.'], ['It’s ten to eight.', 'Son las ocho menos diez.'], ['The bus leaves at twenty past nine.', 'El colectivo sale a las nueve y veinte.']],
      error: ['It’s seven and quarter.', 'It’s quarter past seven.'],
      guiada: { es: 'Son las ocho menos cuarto.', q: 'It’s quarter ___ eight.', frase: 'It’s quarter to eight.', ok: 'to', ops: { past: '<b>Past</b> es «y»: serían las ocho y cuarto.', to: 'Falta un cuarto para las ocho.', at: '<b>At</b> es «a las». «Menos» es <b>to</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'La fiesta de Leo', texto: 'Ana quiere saber cuándo es la fiesta y adónde ir.',
    lineas: [
      ['Ana', 'What day is your party?', '¿Qué día es tu fiesta?', 'fecha'],
      ['Leo', 'On Saturday, the third of May.', 'El sábado tres de mayo.', 'ordinales'],
      ['Ana', 'What time? At eight o’clock?', '¿A qué hora? ¿A las ocho en punto?', 'hora'],
      ['Leo', 'No, at quarter to nine.', 'No, a las nueve menos cuarto.', 'cuarto'],
      ['Ana', 'Is your house number fourteen?', '¿Tu casa es la número catorce?', 'numeros'],
      ['Leo', 'No, it’s number forty.', 'No, es la número cuarenta.', 'letras'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase). letras: pide el número con palabras.
  ejercicios: [
    { id: 'n1', punto: 'numeros', tipo: 'elegir', es: 'Mi hija tiene quince años.', q: 'My daughter is ___.', ops: ['fifteen', 'fifty', 'five'], ok: ['fifteen'], frase: 'My daughter is fifteen.', porque: '15 termina en <b>-teen</b>. <b>Fifty</b> es 50.' },
    { id: 'n2', punto: 'numeros', tipo: 'escribir', letras: true, es: 'Hay doce sillas.', q: 'There are ___ chairs.', ok: ['twelve'], errs: { two: '<b>Two</b> es 2. 12 es <b>twelve</b>.', twenty: '<b>Twenty</b> es 20. 12 es <b>twelve</b>.', eleven: '<b>Eleven</b> es 11. 12 es <b>twelve</b>.', twoteen: '12 no lleva -teen: es <b>twelve</b>.' }, casi: { 'a dozen': 'También es correcto: es «una docena». Acá practicamos el número.', twelv: 'Casi: falta la última letra.', twelwe: 'Casi: revisá la penúltima letra.' }, frase: 'There are twelve chairs.', porque: '12 tiene palabra propia: <b>twelve</b>.' },
    { id: 'n3', punto: 'numeros', tipo: 'ordenar', es: 'Mi jefa tiene cincuenta años.', ok: ['My boss is fifty.'], frase: 'My boss is fifty.', porque: 'La edad va con <b>is</b>, y 50 es <b>fifty</b>.' },
    { id: 'n4', punto: 'numeros', tipo: 'elegir', es: '¿Cuál es 30?', q: '', ops: ['thirty', 'thirteen', 'three'], ok: ['thirty'], frase: 'thirty', porque: 'Las decenas terminan en <b>-ty</b>.' },
    { id: 'n5', punto: 'numeros', tipo: 'escribir', letras: true, es: 'Leo tiene trece años.', q: 'Leo is ___.', ok: ['thirteen', 'thirteen years old'], errs: { thirty: '<b>Thirty</b> es 30. 13 es <b>thirteen</b>.', three: '<b>Three</b> es 3. Falta <b>-teen</b>.', threeteen: 'Three cambia: <b>thirteen</b>.', 'thirteen years': 'O <b>thirteen</b> solo, o <b>thirteen years old</b> completo.' }, casi: { thirten: 'Casi: termina en <b>-teen</b>, con dos e.', tirteen: 'Casi: empieza con <b>th</b>.' }, frase: 'Leo is thirteen.', porque: '13 termina en <b>-teen</b>, con la fuerza al final.' },
    { id: 'n6', punto: 'numeros', tipo: 'elegir', es: 'En un negocio te dicen «eighty». ¿Cuánto es?', q: '', ops: ['80', '18', '8'], ok: ['80'], frase: 'eighty', porque: 'Termina en <b>-ty</b>: es una decena. 18 es <b>eighteen</b>.' },

    { id: 'l1', punto: 'letras', tipo: 'elegir', es: '¿Cómo se escribe 40?', q: '', ops: ['forty', 'fourty', 'fourteen'], ok: ['forty'], frase: 'forty', porque: '<b>Forty</b> pierde la u de <b>four</b>.' },
    { id: 'l2', punto: 'letras', tipo: 'escribir', letras: true, es: 'Trabajo en la oficina noventa.', q: 'I work in office ___.', ok: ['ninety'], errs: { nineteen: '<b>Nineteen</b> es 19. 90 es <b>ninety</b>.', nine: '<b>Nine</b> es 9. Falta <b>-ty</b>.' }, casi: { ninty: 'Casi: conserva la e de <b>nine</b>.' }, frase: 'I work in office ninety.', porque: '<b>Nine</b> más <b>-ty</b>: conserva la e.' },
    { id: 'l3', punto: 'letras', tipo: 'ordenar', es: 'Hay cien personas acá.', ok: ['There are a hundred people here.'], frase: 'There are a hundred people here.', porque: '100 lleva <b>a</b> adelante: <b>a hundred</b>.' },
    { id: 'l4', punto: 'letras', tipo: 'elegir', es: '¿Cómo se escribe 21?', q: '', ops: ['twenty-one', 'twenty and one', 'twentyone'], ok: ['twenty-one'], frase: 'twenty-one', porque: 'Va con guion y sin «y».' },
    { id: 'l5', punto: 'letras', tipo: 'escribir', letras: true, es: 'Mi papá tiene cuarenta y cinco años.', q: 'My dad is ___.', ok: ['forty-five', 'forty-five years old'], errs: { 'forty and five': 'La «y» no se dice: <b>forty-five</b>.', forty: 'Falta el cinco: <b>forty-five</b>.', fifty: '<b>Fifty</b> es 50.' }, casi: { 'forty five': 'Casi: se unen con un guion.', 'forty five years old': 'Casi: el número lleva un guion.', fortyfive: 'Casi: se unen con un guion.', 'fourty-five': 'Casi: <b>forty</b> va sin u.', 'fourty five': 'Casi: <b>forty</b> va sin u y se une con un guion.' }, frase: 'My dad is forty-five.', porque: 'La decena, un guion y el número.' },
    { id: 'l6', punto: 'letras', tipo: 'elegir', es: 'Tengo cien libros.', q: 'I have ___ books.', ops: ['a hundred', 'hundred', 'a hundreds'], ok: ['a hundred'], frase: 'I have a hundred books.', porque: 'Cien es <b>a hundred</b>, con <b>a</b> y sin -s.' },

    { id: 'o1', punto: 'ordinales', tipo: 'elegir', es: 'Mi cuarto está en el segundo piso.', q: 'My room is on the ___ floor.', ops: ['second', 'two', 'twoth'], ok: ['second'], frase: 'My room is on the second floor.', porque: '«Segundo» tiene palabra propia: <b>second</b>.' },
    { id: 'o2', punto: 'ordinales', tipo: 'escribir', es: 'Es mi tercer café.', q: 'It’s my ___ coffee.', ok: ['third'], errs: { three: '<b>Three</b> es «tres». «Tercero» es <b>third</b>.', threeth: 'Los tres primeros no llevan -th: <b>third</b>.', 'the third': 'Con <b>my</b> no va <b>the</b>.', thirty: '<b>Thirty</b> es 30.' }, casi: { '3rd': 'La abreviatura está bien. Escribilo con letras.', '3th': 'Se abrevia <b>3rd</b>. Escribilo con letras.' }, frase: 'It’s my third coffee.', porque: '«Tercero» tiene palabra propia: <b>third</b>.' },
    { id: 'o3', punto: 'ordinales', tipo: 'ordenar', es: 'Hoy es mi quinto día.', ok: ['Today is my fifth day.'], frase: 'Today is my fifth day.', porque: 'El orden va antes: <b>fifth day</b>.' },
    { id: 'o4', punto: 'ordinales', tipo: 'elegir', es: '¿Cuál es «5th»?', q: '', ops: ['fifth', 'fiveth', 'fifteen'], ok: ['fifth'], frase: 'fifth', porque: '<b>Five</b> cambia a <b>fif-</b> y suma <b>-th</b>.' },
    { id: 'o5', punto: 'ordinales', tipo: 'escribir', es: 'Ana vive en el cuarto piso.', q: 'Ana lives on the ___ floor.', ok: ['fourth'], errs: { four: '<b>Four</b> es «cuatro». Falta <b>-th</b>.', forty: '<b>Forty</b> es 40. «Cuarto» es <b>fourth</b>.', fourteenth: 'Eso es 14º. «Cuarto» es <b>fourth</b>.', quarter: '<b>Quarter</b> es el cuarto de hora. El piso es <b>fourth</b>.' }, casi: { forth: 'Casi: conserva la u de <b>four</b>.', '4th': 'La abreviatura está bien. Escribilo con letras.' }, frase: 'Ana lives on the fourth floor.', porque: '<b>Four</b> más <b>-th</b>.' },
    { id: 'o6', punto: 'ordinales', tipo: 'elegir', es: '¿Cómo se abrevia «second»?', q: '', ops: ['2nd', '2st', '2th'], ok: ['2nd'], frase: 'second', porque: 'El número y las dos últimas letras: seco<b>nd</b>.' },

    { id: 'f1', punto: 'fecha', tipo: 'elegir', es: 'La reunión es el lunes.', q: 'The meeting is on ___.', ops: ['Monday', 'monday', 'the Monday'], ok: ['Monday'], frase: 'The meeting is on Monday.', porque: 'Los días van con mayúscula y sin <b>the</b>.' },
    { id: 'f2', punto: 'fecha', tipo: 'escribir', es: 'Mi cumpleaños es en julio.', q: 'My birthday is in ___.', ok: ['July'], errs: { June: '<b>June</b> es junio. Julio es <b>July</b>.', January: '<b>January</b> es enero. Julio es <b>July</b>.', 'the July': 'Los meses van sin <b>the</b>.', Julio: 'En inglés es <b>July</b>.' }, casi: { Juli: 'Casi: termina en y.', Jully: 'Casi: lleva una sola l.' }, frase: 'My birthday is in July.', porque: 'Julio es <b>July</b>, con mayúscula.' },
    { id: 'f3', punto: 'fecha', tipo: 'ordenar', es: '¿Qué fecha es hoy?', ok: ['What is the date today?'], frase: 'What is the date today?', porque: 'La pregunta, <b>is</b> y <b>the date</b>.' },
    { id: 'f4', punto: 'fecha', tipo: 'elegir', es: 'Es el dos de marzo.', q: 'It’s ___ March.', ops: ['the second of', 'the two of', 'two of'], ok: ['the second of'], frase: 'It’s the second of March.', porque: 'En la fecha va el número de orden, con <b>the</b> y <b>of</b>.' },
    { id: 'f5', punto: 'fecha', tipo: 'escribir', es: 'La entrevista es el miércoles.', q: 'The interview is on ___.', ok: ['Wednesday'], errs: { Tuesday: '<b>Tuesday</b> es martes.', Thursday: '<b>Thursday</b> es jueves.', 'the Wednesday': 'Los días van sin <b>the</b>.' }, casi: { Wensday: 'Casi: se escribe con una d que no suena, <b>Wed-nes-day</b>.', Wendsday: 'Casi: la d va antes de la n, <b>Wed-nes-day</b>.', Wednsday: 'Casi: falta una e, <b>Wed-nes-day</b>.', Wenesday: 'Casi: falta una d que no suena, <b>Wed-nes-day</b>.', Wendesday: 'Casi: la d va antes de la n, <b>Wed-nes-day</b>.', Wednesdays: 'Es un solo miércoles: va sin -s.' }, frase: 'The interview is on Wednesday.', porque: 'Miércoles es <b>Wednesday</b>. La primera d no suena.' },
    { id: 'f6', punto: 'fecha', tipo: 'elegir', es: '¿Cómo se escribe «enero»?', q: '', ops: ['January', 'january', 'June'], ok: ['January'], frase: 'January', porque: 'Los meses van siempre con mayúscula. <b>June</b> es junio.' },

    { id: 'h1', punto: 'hora', tipo: 'elegir', es: 'Son las siete en punto.', q: 'It’s seven ___.', ops: ['o’clock', 'hours', 'half'], ok: ['o’clock'], frase: 'It’s seven o’clock.', porque: '«En punto» es <b>o’clock</b>.' },
    { id: 'h2', punto: 'hora', tipo: 'escribir', es: 'Son las ocho y media.', q: 'It’s ___.', ok: ['half past eight', 'half-past eight'], errs: { 'eight and half': 'Es la traducción palabra por palabra. Va <b>half past eight</b>.', 'eight and a half': 'Eso es «ocho y medio», una cantidad. La hora es <b>half past eight</b>.', 'eight half': 'Es al revés y falta <b>past</b>: <b>half past eight</b>.', 'eight past half': 'Es al revés: <b>half past eight</b>.', 'half past': 'Falta la hora: <b>half past eight</b>.', 'half to eight': '«Y» es <b>past</b>: <b>half past eight</b>.', 'half past nine': 'Con <b>past</b> va la hora que ya pasó: <b>eight</b>.' }, casi: { 'eight thirty': 'También es correcto. Acá practicamos <b>half past</b>.', 'eight-thirty': 'También es correcto. Acá practicamos <b>half past</b>.', '8:30': 'La hora está bien. Escribila con palabras.', '8.30': 'La hora está bien. Escribila con palabras.', 'half eight': 'Se dice en Inglaterra. Acá practicamos la forma completa, con <b>past</b>.', 'a half past eight': 'Casi: va sin <b>a</b>.' }, frase: 'It’s half past eight.', porque: 'Primero la media y después la hora.' },
    { id: 'h3', punto: 'hora', tipo: 'ordenar', es: '¿Qué hora es?', ok: ['What time is it?'], frase: 'What time is it?', porque: '<b>What time</b>, <b>is</b> e <b>it</b>.' },
    { id: 'h4', punto: 'hora', tipo: 'elegir', es: 'La clase empieza a las seis y media.', q: 'The class starts ___.', ops: ['at half past six', 'at six and half', 'on half past six'], ok: ['at half past six'], frase: 'The class starts at half past six.', porque: '«A las» es <b>at</b>, y la media va antes de la hora.' },
    { id: 'h5', punto: 'hora', tipo: 'escribir', es: 'Es la una en punto.', q: '___ one o’clock.', ok: ['It’s', 'It is'], errs: { Is: 'Falta <b>it</b>: <b>It’s</b>.', 'Is the': 'Es la traducción palabra por palabra. Va <b>It’s</b>.', 'It’s the': 'La hora va sin <b>the</b>.', Its: '<b>Its</b>, sin apóstrofo, es «su». Va <b>It’s</b>.', It: 'Falta <b>is</b>: <b>It’s</b>.', At: '<b>At</b> es «a la». «Es la» es <b>It’s</b>.' }, frase: 'It’s one o’clock.', porque: 'La hora empieza siempre con <b>It’s</b>.' },
    { id: 'h6', punto: 'hora', tipo: 'elegir', es: '¿Qué hora es «half past two»?', q: '', ops: ['2:30', '1:30', '2:15'], ok: ['2:30'], frase: 'half past two', porque: 'Pasó media hora de las dos.' },

    { id: 'c1', punto: 'cuarto', tipo: 'elegir', es: 'Son las siete y cuarto.', q: 'It’s ___ seven.', ops: ['quarter past', 'quarter to', 'half past'], ok: ['quarter past'], frase: 'It’s quarter past seven.', porque: '«Y» es <b>past</b>.' },
    { id: 'c2', punto: 'cuarto', tipo: 'escribir', es: 'Son las nueve menos diez.', q: 'It’s ten ___ nine.', ok: ['to'], errs: { past: '<b>Past</b> es «y»: serían las nueve y diez.', at: '<b>At</b> es «a las». «Menos» es <b>to</b>.', two: 'Suena igual, pero <b>two</b> es 2. Va <b>to</b>.', too: 'Suena igual, pero <b>too</b> es «también». Va <b>to</b>.', minus: 'Con la hora, «menos» es <b>to</b>.', less: 'Con la hora, «menos» es <b>to</b>.' }, casi: { till: 'También se usa. Acá practicamos <b>to</b>.', til: 'También se usa. Acá practicamos <b>to</b>.', of: 'Se dice en Estados Unidos. Acá practicamos <b>to</b>.', before: 'Se entiende. Lo más común es <b>to</b>.' }, frase: 'It’s ten to nine.', porque: 'Faltan diez para las nueve: <b>to</b>.' },
    { id: 'c3', punto: 'cuarto', tipo: 'ordenar', es: 'El tren sale a las seis y cuarto.', ok: ['The train leaves at quarter past six.', 'At quarter past six the train leaves.'], frase: 'The train leaves at quarter past six.', porque: '<b>At</b>, el cuarto y después la hora.' },
    { id: 'c4', punto: 'cuarto', tipo: 'elegir', es: '¿Qué hora es «quarter to eight»?', q: '', ops: ['7:45', '8:15', '8:45'], ok: ['7:45'], frase: 'quarter to eight', porque: 'Falta un cuarto para las ocho.' },
    { id: 'c5', punto: 'cuarto', tipo: 'escribir', es: 'Son las cuatro y cuarto.', q: 'It’s ___.', ok: ['quarter past four', 'a quarter past four'], errs: { 'four and quarter': 'Es la traducción palabra por palabra. Va <b>quarter past four</b>.', 'four and a quarter': 'Eso es una cantidad. La hora es <b>quarter past four</b>.', 'quarter to four': '<b>To</b> es «menos»: serían las cuatro menos cuarto.', 'four past quarter': 'Es al revés: <b>quarter past four</b>.', 'four quarter': 'Es al revés y falta <b>past</b>: <b>quarter past four</b>.', 'quarter past': 'Falta la hora: <b>quarter past four</b>.', 'quarter four': 'Falta «y»: <b>past</b>.' }, casi: { 'four fifteen': 'También es correcto. Acá practicamos <b>quarter past</b>.', 'four-fifteen': 'También es correcto. Acá practicamos <b>quarter past</b>.', 'fifteen past four': 'También es correcto. Acá practicamos <b>quarter past</b>.', 'fifteen minutes past four': 'También es correcto. Acá practicamos <b>quarter past</b>.', 'quarter after four': 'Se dice en Estados Unidos. Acá practicamos <b>past</b>.', 'a quarter after four': 'Se dice en Estados Unidos. Acá practicamos <b>past</b>.', '4:15': 'La hora está bien. Escribila con palabras.', '4.15': 'La hora está bien. Escribila con palabras.' }, frase: 'It’s quarter past four.', porque: 'Primero el cuarto y después la hora.' },
    { id: 'c6', punto: 'cuarto', tipo: 'elegir', es: 'El reloj marca 10:45.', q: 'It’s quarter to ___.', ops: ['eleven', 'ten', 'twelve'], ok: ['eleven'], frase: 'It’s quarter to eleven.', porque: 'Con <b>to</b> se nombra la hora que viene: las once.' },
  ],
  escribir: [
    { id: 'w1', es: 'Escribí la fecha de hoy y qué hora es.', modelo: 'Today is the fourth of June. It’s ten past seven.', trad: 'Hoy es cuatro de junio. Son las siete y diez.', mirar: ['En la fecha va el número de orden: the fourth of.', 'La hora empieza con It’s.'] },
    { id: 'w2', es: 'Contá a qué hora empezás y terminás de trabajar o de estudiar.', modelo: 'I start at half past eight. I finish at quarter to six.', trad: 'Empiezo a las ocho y media. Termino a las seis menos cuarto.', mirar: ['«A las» es at.', 'Primero los minutos y después la hora.'] },
    { id: 'w3', es: 'Contá cuántas mesas, sillas o personas hay en un lugar. Escribí los números con letras.', modelo: 'There are twelve tables and forty-eight chairs in the restaurant.', trad: 'Hay doce mesas y cuarenta y ocho sillas en el restaurante.', mirar: ['Del 21 al 99 va un guion: forty-eight.', 'Forty se escribe sin u.'] },
  ],
  // Pronunciación escrita, con la misma notación que Technical English: la tilde marca la sílaba fuerte.
  pron: `a:a ana:ána and:and april:éipril are:ar at:at august:ógost birthday:bérzdei book:buk books:buks boss:bos bus:bas chairs:chers children:chíldren class:clas coffee:cófi dad:dad date:déit daughter:dóter day:déi december:disémber door:dor
eight:éit eighteen:eitíin eighth:éitz eighty:éiti eleven:iléven february:fébrueri fifteen:fiftíin fifth:fifz fifty:fífti finish:fínish first:ferst five:fáiv floor:flor forty:fórti four:for fourteen:fortíin fourth:forz half:jaf has:jas
have:jav here:jíer house:jáus hundred:jándred i:ái in:in interview:ínterviu is:is it:it it's:its january:dyániueri july:dyulái june:dyun leaves:líivs leo:líou lives:livs march:march may:méi meeting:míiting monday:mándei months:manzs
mum:mam my:mái nine:náin nineteen:naintíin ninety:náinti ninth:náinz no:nóu november:nouvémber number:námber o'clock:oklók october:octóuber of:ov office:ófis on:on one:uán pages:péidyis party:párti past:past people:píipol quarter:kuórter
restaurant:réstorant room:rum saturday:sáterdei second:sécond september:septémber seven:séven seventeen:seventíin seventy:séventi she:shi sister:síster six:siks sixteen:sikstíin sixth:siksz sixty:síksti son:san start:start starts:starts
tables:téibols ten:ten the:de there:der third:zerd thirteen:zertíin thirty:zérti this:dis three:zri time:táim to:tu today:tudéi train:tréin twelfth:tuélfz twelve:tuélv twentieth:tuéntiez twenty:tuénti two:tu wednesday:uénsdei what:uát
what's:uáts work:uérk your:ior`,
};
