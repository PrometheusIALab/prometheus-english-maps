// Clase «preposiciones de tiempo». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A2-07 (oskarko, CC BY 4.0).
// Diferencia con el mapa: acepta on the weekend (Estados Unidos) además de at the weekend (Inglaterra).
export default {
  id: 'A2-07',
  titulo: 'At, on, in: cuándo pasa algo', corto: 'at, on, in (tiempo)',
  bajada: 'Vas a poder decir a qué hora, qué día y en qué mes o año pasa algo.',
  centro: { en: 'The meeting is on Monday at ten.', es: 'La reunión es el lunes a las diez.', texto: '<b>At</b> va con las horas, <b>on</b> con los días y las fechas, e <b>in</b> con los meses, los años y las estaciones. De lo más chico a lo más grande.' },
  ramas: [
    {
      punto: 'at', titulo: 'At: la hora', resumen: 'At seven, at night',
      texto: ['<b>At</b> va con las horas: <b>at seven o’clock</b>, <b>at half past three</b>. Es un punto en el reloj.', 'También con algunos momentos: <b>at night</b>, <b>at midnight</b>, <b>at lunchtime</b>, <b>at the weekend</b> y las fiestas de varios días, como <b>at Christmas</b>. En Estados Unidos se dice <b>on the weekend</b>.'],
      cabezas: ['Inglés', 'Otro', 'Con'],
      tabla: [['at seven', 'at noon', 'horas'], ['at night', 'at midnight', 'momentos'], ['at Easter', 'at Christmas', 'fiestas']],
      frases: [['I get up at seven.', 'Me levanto a las siete.'], ['We have lunch at half past one.', 'Almorzamos a la una y media.'], ['I visit my parents at Christmas.', 'Visito a mis papás en Navidad.']],
      error: ['in seven o’clock', 'at seven o’clock'],
      guiada: { es: 'La clase empieza a las nueve.', q: 'The class starts ___ nine.', frase: 'The class starts at nine.', ok: 'at', ops: { in: '<b>In</b> va con meses y años. Con la hora va <b>at</b>.', at: 'Con la hora va <b>at</b>.', on: '<b>On</b> va con días. Con la hora va <b>at</b>.' } },
    },
    {
      punto: 'on', titulo: 'On: el día', resumen: 'On Monday, on 5 May',
      texto: ['<b>On</b> va con los días de la semana (<b>on Monday</b>, <b>on Fridays</b>), las fechas (<b>on 5 May</b>) y los días especiales (<b>on my birthday</b>, <b>on Christmas Day</b>).', 'Si al día se le suma una parte del día, sigue siendo <b>on</b>: <b>on Sunday morning</b>. Es una casilla del calendario.'],
      cabezas: ['Inglés', 'Otro', 'Con'],
      tabla: [['on Monday', 'on Fridays', 'días'], ['on 5 May', 'on 9 July', 'fechas']],
      frases: [['I have English on Tuesdays.', 'Tengo inglés los martes.'], ['My birthday is on 12 April.', 'Mi cumpleaños es el 12 de abril.'], ['We don’t work on Sundays.', 'No trabajamos los domingos.']],
      error: ['in Monday', 'on Monday'],
      guiada: { es: 'El partido es el sábado.', q: 'The match is ___ Saturday.', frase: 'The match is on Saturday.', ok: 'on', ops: { in: '<b>In</b> va con meses y años. Con un día va <b>on</b>.', on: 'Con un día va <b>on</b>.', at: '<b>At</b> va con la hora.' } },
    },
    {
      punto: 'in', titulo: 'In: mes, año, estación', resumen: 'In May, in 2020, in winter',
      texto: ['<b>In</b> va con los períodos largos: los meses (<b>in May</b>), los años (<b>in 2020</b>), las estaciones (<b>in winter</b>) y los siglos.', 'Es una caja grande donde entran muchos días.'],
      cabezas: ['Inglés', 'Otro', 'Español'],
      tabla: [['in May', 'in July', 'en mayo, en julio'], ['in 2020', 'in 1995', 'en 2020, en 1995'], ['in summer', 'in winter', 'en verano, en invierno']],
      frases: [['It’s cold here in July.', 'Acá hace frío en julio.'], ['She was born in 1995.', 'Nació en 1995.'], ['We go to the beach in summer.', 'Vamos a la playa en verano.']],
      error: ['on July', 'in July'],
      guiada: { es: 'Me mudé en 2019.', q: 'I moved ___ 2019.', frase: 'I moved in 2019.', ok: 'in', ops: { on: '<b>On</b> va con días. Con un año va <b>in</b>.', at: '<b>At</b> va con la hora.', in: 'Con un año va <b>in</b>.' } },
    },
    {
      punto: 'partes', titulo: 'Las partes del día', resumen: 'In the morning, at night',
      texto: ['La mañana, la tarde y el anochecer van con <b>in the</b>: <b>in the morning</b>, <b>in the afternoon</b>, <b>in the evening</b>.', 'La noche es la excepción: <b>at night</b>, sin <b>the</b>. Y si va con un día, es <b>on</b>: <b>on Monday morning</b>.'],
      frases: [['I study in the morning.', 'Estudio a la mañana.'], ['I don’t drink coffee at night.', 'De noche no tomo café.'], ['The meeting is on Monday morning.', 'La reunión es el lunes a la mañana.']],
      error: ['in the night', 'at night'],
      guiada: { es: 'Trabajo a la tarde.', q: 'I work ___ the afternoon.', frase: 'I work in the afternoon.', ok: 'in', ops: { at: '<b>At</b> va con <b>night</b>. La tarde es <b>in the afternoon</b>.', in: 'Mañana, tarde y anochecer van con <b>in the</b>.', on: '<b>On</b> va cuando hay un día: <b>on Monday afternoon</b>.' } },
    },
    {
      punto: 'sin', titulo: 'Sin preposición', resumen: 'Next week, last year',
      texto: ['Con <b>yesterday</b>, <b>today</b>, <b>tomorrow</b> y <b>tonight</b> no va preposición.', 'Tampoco con lo que empieza con <b>this</b>, <b>next</b>, <b>last</b> o <b>every</b>: <b>next Monday</b>, <b>last week</b>, <b>every day</b>. <b>On next Monday</b> está mal.'],
      frases: [['We have a test next Friday.', 'Tenemos una prueba el viernes que viene.'], ['I saw Leo yesterday.', 'Ayer vi a Leo.'], ['I go to the gym every day.', 'Voy al gimnasio todos los días.']],
      error: ['on next Monday', 'next Monday'],
      guiada: { es: 'Nos vemos el lunes que viene.', q: 'See you ___ Monday.', frase: 'See you next Monday.', ok: 'next', ops: { 'on next': 'Con <b>next</b> no va <b>on</b>.', next: '<b>Next Monday</b>, sin preposición.', 'the next': '«El lunes que viene» es <b>next Monday</b>, sin <b>the</b>.' } },
    },
    {
      punto: 'preguntar', titulo: 'Preguntar cuándo', resumen: 'What time? When?',
      texto: ['Para la hora se pregunta <b>What time…?</b> y se contesta con <b>at</b>: <b>At seven</b>.', 'Para el día, el mes o el momento se pregunta <b>When…?</b> y se contesta con <b>on</b>, <b>in</b> o sin preposición: <b>On Tuesdays</b>, <b>In June</b>, <b>Yesterday</b>.'],
      frases: [['What time do you get up? At seven.', '¿A qué hora te levantás? A las siete.'], ['When is your birthday? In June.', '¿Cuándo es tu cumpleaños? En junio.'], ['When did you see Leo? Yesterday.', '¿Cuándo viste a Leo? Ayer.']],
      error: ['What hour is the meeting?', 'What time is the meeting?'],
      guiada: { es: '¿A qué hora cerrás?', q: '___ do you close?', frase: 'What time do you close?', ok: 'What time', ops: { 'What hour': 'Para la hora se pregunta <b>What time</b>.', 'What time': 'Para la hora se pregunta <b>What time</b>.', When: '<b>When</b> se entiende, pero para una hora lo común es <b>What time</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Turno con el dentista', texto: 'Gabi llama al consultorio.',
    lineas: [
      ['Gabi', 'Hello! When can I see the dentist?', '¡Hola! ¿Cuándo me puede atender el dentista?', 'preguntar'],
      ['Recepción', 'Next week. Is Tuesday good for you?', 'La semana que viene. ¿Le viene bien el martes?', 'sin'],
      ['Gabi', 'Yes, I’m free on Tuesday.', 'Sí, el martes estoy libre.', 'on'],
      ['Recepción', 'In the morning or in the afternoon?', '¿A la mañana o a la tarde?', 'partes'],
      ['Gabi', 'In the morning, please. At nine?', 'A la mañana, por favor. ¿A las nueve?', 'at'],
      ['Recepción', 'Perfect. And your next check-up is in March.', 'Perfecto. Y su próximo control es en marzo.', 'in'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'a1', punto: 'at', tipo: 'elegir', es: 'Me levanto a las seis.', q: 'I get up ___ six.', ops: ['at', 'in', 'on'], ok: ['at'], frase: 'I get up at six.', porque: 'Con la hora va <b>at</b>.' },
    { id: 'a2', punto: 'at', tipo: 'escribir', es: 'Almorzamos al mediodía.', q: 'We have lunch ___ noon.', ok: ['at'], errs: { in: '<b>In</b> va con meses y años. Con <b>noon</b> va <b>at</b>.', on: '<b>On</b> va con días. Con <b>noon</b> va <b>at</b>.', to: '«A las» es <b>at</b>, no <b>to</b>.' }, frase: 'We have lunch at noon.', porque: '<b>Noon</b> es una hora: <b>at noon</b>.' },
    { id: 'a3', punto: 'at', tipo: 'ordenar', es: 'El colectivo sale a las ocho y media.', ok: ['The bus leaves at half past eight.'], frase: 'The bus leaves at half past eight.', porque: '<b>At</b> antes de la hora.' },
    { id: 'a4', punto: 'at', tipo: 'elegir', es: 'Viajo en Navidad.', q: 'I travel ___ Christmas.', ops: ['at', 'in', 'on'], ok: ['at'], frase: 'I travel at Christmas.', porque: 'Las fiestas de varios días van con <b>at</b>.' },
    { id: 'a5', punto: 'at', tipo: 'escribir', es: 'Nos vemos el fin de semana.', q: 'See you ___ the weekend.', ok: ['at', 'on'], errs: { in: 'Se dice <b>at the weekend</b> (Inglaterra) u <b>on the weekend</b> (Estados Unidos).', the: 'Falta la preposición: <b>at</b>.' }, frase: 'See you at the weekend.', porque: '<b>At the weekend</b> o <b>on the weekend</b>: las dos están bien.' },
    { id: 'a6', punto: 'at', tipo: 'elegir', es: 'La película termina a medianoche.', q: '', ops: ['The film ends at midnight.', 'The film ends in midnight.', 'The film ends on midnight.'], ok: ['The film ends at midnight.'], frase: 'The film ends at midnight.', porque: '<b>Midnight</b> es una hora: <b>at</b>.' },

    { id: 'o1', punto: 'on', tipo: 'elegir', es: 'La reunión es el lunes.', q: 'The meeting is ___ Monday.', ops: ['on', 'in', 'at'], ok: ['on'], frase: 'The meeting is on Monday.', porque: 'Con un día va <b>on</b>.' },
    { id: 'o2', punto: 'on', tipo: 'escribir', es: 'Mi cumpleaños es el 3 de junio.', q: 'My birthday is ___ 3 June.', ok: ['on'], errs: { in: 'Con el mes solo va <b>in</b>, pero con la fecha completa va <b>on</b>.', at: '<b>At</b> va con la hora.', the: 'Falta la preposición: <b>on</b>.' }, frase: 'My birthday is on 3 June.', porque: 'Con una fecha va <b>on</b>.' },
    { id: 'o3', punto: 'on', tipo: 'ordenar', es: 'No trabajo los domingos.', ok: ['I don’t work on Sundays.'], frase: 'I don’t work on Sundays.', porque: '<b>On Sundays</b>: los domingos, todos.' },
    { id: 'o4', punto: 'on', tipo: 'elegir', es: 'Te llamo el sábado a la mañana.', q: 'I’ll call you ___ Saturday morning.', ops: ['on', 'in', 'at'], ok: ['on'], frase: 'I’ll call you on Saturday morning.', porque: 'Día y parte del día: <b>on</b>.' },
    { id: 'o5', punto: 'on', tipo: 'escribir', es: 'La fiesta es el día de su cumpleaños.', q: 'The party is ___ her birthday.', ok: ['on'], errs: { in: 'Un día especial va con <b>on</b>.', at: 'Un día especial va con <b>on</b>.' }, frase: 'The party is on her birthday.', porque: 'Con un día especial va <b>on</b>.' },
    { id: 'o6', punto: 'on', tipo: 'elegir', es: '¿Cómo se dice «el día de Navidad»?', q: '', ops: ['on Christmas Day', 'at Christmas Day', 'in Christmas Day'], ok: ['on Christmas Day'], frase: 'on Christmas Day', porque: 'Un día concreto: <b>on</b>. Las fiestas en general: <b>at Christmas</b>.' },

    { id: 'i1', punto: 'in', tipo: 'elegir', es: 'Acá llueve mucho en abril.', q: 'It rains a lot here ___ April.', ops: ['in', 'on', 'at'], ok: ['in'], frase: 'It rains a lot here in April.', porque: 'Con un mes va <b>in</b>.' },
    { id: 'i2', punto: 'in', tipo: 'escribir', es: 'Nació en 1990.', q: 'He was born ___ 1990.', ok: ['in'], errs: { on: '<b>On</b> va con días. Con un año va <b>in</b>.', at: '<b>At</b> va con la hora.', the: 'Con un año va <b>in</b>, sin <b>the</b>.' }, frase: 'He was born in 1990.', porque: 'Con un año va <b>in</b>.' },
    { id: 'i3', punto: 'in', tipo: 'ordenar', es: 'Vamos a la playa en verano.', ok: ['We go to the beach in summer.', 'In summer we go to the beach.'], frase: 'We go to the beach in summer.', porque: 'Con una estación va <b>in</b>.' },
    { id: 'i4', punto: 'in', tipo: 'elegir', es: 'Las vacaciones son en enero.', q: '', ops: ['The holidays are in January.', 'The holidays are on January.', 'The holidays are at January.'], ok: ['The holidays are in January.'], frase: 'The holidays are in January.', porque: 'Con un mes va <b>in</b>.' },
    { id: 'i5', punto: 'in', tipo: 'escribir', es: 'En invierno anochece temprano.', q: 'It gets dark early ___ winter.', ok: ['in'], errs: { on: 'Con una estación va <b>in</b>.', at: 'Con una estación va <b>in</b>.' }, frase: 'It gets dark early in winter.', porque: 'Con una estación va <b>in</b>.' },
    { id: 'i6', punto: 'in', tipo: 'elegir', es: '¿Qué va con in?', q: '', ops: ['2025', 'Friday', 'six o’clock'], ok: ['2025'], frase: 'in 2025', porque: 'El año va con <b>in</b>. Los días con <b>on</b> y la hora con <b>at</b>.' },

    { id: 'p1', punto: 'partes', tipo: 'elegir', es: 'Estudio a la mañana.', q: 'I study ___ the morning.', ops: ['in', 'at', 'on'], ok: ['in'], frase: 'I study in the morning.', porque: 'La mañana va con <b>in the</b>.' },
    { id: 'p2', punto: 'partes', tipo: 'escribir', es: 'De noche no tomo café.', q: 'I don’t drink coffee ___ night.', ok: ['at'], errs: { in: 'La noche es la excepción: <b>at night</b>.', 'in the': 'La noche es la excepción: <b>at night</b>, sin <b>the</b>.', on: 'La noche es <b>at night</b>.', 'at the': 'Va sin <b>the</b>: <b>at night</b>.' }, frase: 'I don’t drink coffee at night.', porque: '<b>At night</b>, la excepción.' },
    { id: 'p3', punto: 'partes', tipo: 'ordenar', es: 'La reunión es el lunes a la mañana.', ok: ['The meeting is on Monday morning.'], frase: 'The meeting is on Monday morning.', porque: 'Día y parte del día: <b>on</b>.' },
    { id: 'p4', punto: 'partes', tipo: 'elegir', es: 'Llego a casa al anochecer.', q: 'I get home ___.', ops: ['in the evening', 'at the evening', 'on the evening'], ok: ['in the evening'], frase: 'I get home in the evening.', porque: '<b>Evening</b> va con <b>in the</b>.' },
    { id: 'p5', punto: 'partes', tipo: 'escribir', es: 'Ella trabaja a la tarde.', q: 'She works ___ the afternoon.', ok: ['in'], errs: { at: '<b>At</b> va con <b>night</b>. La tarde es <b>in the afternoon</b>.', on: '<b>On</b> va cuando hay un día adelante.' }, frase: 'She works in the afternoon.', porque: 'La tarde va con <b>in the</b>.' },
    { id: 'p6', punto: 'partes', tipo: 'elegir', es: '¿Cómo se dice «el viernes a la noche»?', q: '', ops: ['on Friday night', 'in Friday night', 'at Friday night'], ok: ['on Friday night'], frase: 'on Friday night', porque: 'Si hay un día, va <b>on</b>.' },

    { id: 's1', punto: 'sin', tipo: 'elegir', es: 'Tenemos una prueba el viernes que viene.', q: 'We have a test ___ Friday.', ops: ['next', 'on next', 'in next'], ok: ['next'], frase: 'We have a test next Friday.', porque: 'Con <b>next</b> no va preposición.' },
    { id: 's2', punto: 'sin', tipo: 'escribir', es: 'Me mudé el año pasado.', q: 'I moved ___ year.', ok: ['last'], errs: { 'in last': 'Con <b>last</b> no va preposición.', 'the last': '<b>Last</b> va sin <b>the</b>.', 'on last': 'Con <b>last</b> no va preposición.' }, frase: 'I moved last year.', porque: '<b>Last year</b>, sin preposición.' },
    { id: 's3', punto: 'sin', tipo: 'ordenar', es: 'Voy al gimnasio todos los días.', ok: ['I go to the gym every day.'], frase: 'I go to the gym every day.', porque: 'Con <b>every</b> no va preposición.' },
    { id: 's4', punto: 'sin', tipo: 'elegir', es: 'Ayer vi a Leo.', q: '', ops: ['I saw Leo yesterday.', 'I saw Leo on yesterday.', 'I saw Leo in yesterday.'], ok: ['I saw Leo yesterday.'], frase: 'I saw Leo yesterday.', porque: '<b>Yesterday</b> va solo.' },
    { id: 's5', punto: 'sin', tipo: 'escribir', es: 'Esta mañana llovió.', q: 'It rained ___ morning.', ok: ['this'], errs: { 'in this': 'Con <b>this</b> no va preposición.', 'in the': 'Se entiende, pero «esta mañana» es <b>this morning</b>.', 'on this': 'Con <b>this</b> no va preposición.' }, frase: 'It rained this morning.', porque: '<b>This morning</b>, sin preposición.' },
    { id: 's6', punto: 'sin', tipo: 'elegir', es: 'Nos vemos esta noche.', q: 'See you ___.', ops: ['tonight', 'at tonight', 'in tonight'], ok: ['tonight'], frase: 'See you tonight.', porque: '<b>Tonight</b> va solo.' },

    { id: 'q1', punto: 'preguntar', tipo: 'elegir', es: '¿A qué hora empieza?', q: '___ does it start?', ops: ['What time', 'What hour', 'Which hour'], ok: ['What time'], frase: 'What time does it start?', porque: 'Para la hora se pregunta <b>What time</b>.' },
    { id: 'q2', punto: 'preguntar', tipo: 'escribir', es: '¿Cuándo es tu cumpleaños? En junio.', q: 'When is your birthday? ___ June.', ok: ['In'], errs: { On: 'Con el mes solo va <b>In</b>.', At: '<b>At</b> va con la hora.' }, frase: 'When is your birthday? In June.', porque: 'Con un mes va <b>in</b>.' },
    { id: 'q3', punto: 'preguntar', tipo: 'ordenar', es: '¿A qué hora te levantás?', ok: ['What time do you get up?'], frase: 'What time do you get up?', porque: '<b>What time</b>, <b>do</b>, el sujeto y el verbo.' },
    { id: 'q4', punto: 'preguntar', tipo: 'elegir', es: '¿Cuándo tenés inglés? Los martes.', q: 'When do you have English? ___', ops: ['On Tuesdays.', 'In Tuesdays.', 'At Tuesdays.'], ok: ['On Tuesdays.'], frase: 'When do you have English? On Tuesdays.', porque: 'Con un día va <b>on</b>.' },
    { id: 'q5', punto: 'preguntar', tipo: 'escribir', es: '¿A qué hora cierra? A las seis.', q: 'What time does it close? ___ six.', ok: ['At'], errs: { In: 'Con la hora va <b>At</b>.', On: 'Con la hora va <b>At</b>.', To: '«A las» es <b>At</b>.' }, frase: 'What time does it close? At six.', porque: 'Se contesta con <b>at</b>.' },
    { id: 'q6', punto: 'preguntar', tipo: 'elegir', es: '¿Cuándo lo viste? Ayer.', q: 'When did you see him? ___', ops: ['Yesterday.', 'On yesterday.', 'In yesterday.'], ok: ['Yesterday.'], frase: 'When did you see him? Yesterday.', porque: '<b>Yesterday</b> va sin preposición.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá tu semana: qué hacés y cuándo.', modelo: 'I work from Monday to Friday. I go to the gym on Tuesdays and Thursdays, in the evening.', trad: 'Trabajo de lunes a viernes. Voy al gimnasio los martes y los jueves, al anochecer.', mirar: ['On con los días.', 'In the evening, pero at night.'] },
    { id: 'w2', es: 'Contá a qué hora hacés tres cosas en un día normal.', modelo: 'I get up at seven, I have lunch at one and I go to bed at eleven.', trad: 'Me levanto a las siete, almuerzo a la una y me acuesto a las once.', mirar: ['At con la hora.'] },
    { id: 'w3', es: 'Contá qué planes tenés para la semana que viene.', modelo: 'Next week I have a meeting on Wednesday morning. My holidays are in February.', trad: 'La semana que viene tengo una reunión el miércoles a la mañana. Mis vacaciones son en febrero.', mirar: ['Next week, sin preposición.', 'In con el mes.'] },
  ],
  pron: `a:a afternoon:afternún and:and april:éipril are:ar at:at beach:bíich bed:bed birthday:bérzdei born:born bus:bas call:col can:can check:chek christmas:krísmas class:clas close:klóus coffee:cófi cold:cóuld dark:dark day:déi dentist:déntist
did:did do:du does:das don't:dóunt drink:drink early:érli easter:íister eight:éit eleven:iléven ends:ends english:ínglish evening:íivning every:évri february:fébrueri film:film for:for free:frii friday:fráidei fridays:fráideis from:from
get:guet gets:guets go:góu good:gud gym:dyim half:jaf have:jav he:ji hello:jelóu her:jer here:jíer him:jim holidays:jólideis home:jóum i:ái i'll:áil i'm:áim in:in is:is it:it it's:its january:dyániueri july:dyulái june:dyun last:last
leaves:líivs leo:líou lot:lot lunch:lanch march:march match:mach may:méi meeting:míiting midnight:mídnait monday:mándei morning:mórning moved:muvd my:mái next:nekst night:náit nine:náin noon:nun on:on one:uán or:or parents:pérents
party:párti past:past perfect:pérfect please:plíis rained:réind rains:réins saturday:sáterdei saw:so see:síi seven:séven she:shi six:siks start:start starts:starts study:stádi summer:sámer sundays:sándeis ten:ten test:test the:de this:dis
thursdays:zérsdeis time:táim to:tu tonight:tunáit travel:trável tuesday:tiúsdei tuesdays:tiúsdeis up:ap visit:vísit was:uós we:ui wednesday:uénsdei week:uíik weekend:uíikend what:uát when:uén winter:uínter work:uérk works:uérks year:íer
yes:ies yesterday:iésterdei you:iu your:ior`,
};
