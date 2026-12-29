// Clase «for / since». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B1-03 (oskarko, CC BY 4.0).
export default {
  id: 'B1-03',
  titulo: 'For y since: desde hace, desde', corto: 'for / since',
  bajada: 'Vas a poder decir desde cuándo pasa algo que empezó antes y sigue ahora.',
  centro: { en: 'I’ve lived here for ten years, since 2016.', es: 'Vivo acá desde hace diez años, desde 2016.', texto: 'Para algo que <b>empezó en el pasado y sigue ahora</b>, el inglés usa el present perfect con <b>for</b> (un período) o <b>since</b> (un punto de inicio).' },
  ramas: [
    {
      punto: 'for', titulo: 'For: desde hace', resumen: 'for two years',
      texto: ['<b>For</b> va con un <b>período</b>, cuánto tiempo dura: <b>for two years</b>, <b>for a week</b>, <b>for ages</b> (hace siglos).', 'En español: «desde hace» o «hace… que». <b>I’ve had this phone for two years</b>: tengo este celular desde hace dos años.'],
      frases: [['I’ve had this phone for two years.', 'Tengo este celular desde hace dos años.'], ['We’ve known each other for ages.', 'Nos conocemos desde hace siglos.'], ['She’s been here for an hour.', 'Ella está acá desde hace una hora.']],
      error: ['I’ve lived here since three years.', 'I’ve lived here for three years.'],
      guiada: { es: 'Trabajo acá desde hace seis meses.', q: 'I’ve worked here ___ six months.', frase: 'I’ve worked here for six months.', ok: 'for', ops: { since: '<b>Six months</b> es un período: <b>for</b>.', for: 'Un período: <b>for</b>.', from: '<b>From</b> va con <b>to</b> (de… a…). Acá, <b>for</b>.' } },
    },
    {
      punto: 'since', titulo: 'Since: desde', resumen: 'since 2020, since Monday',
      texto: ['<b>Since</b> va con el <b>punto de inicio</b>: un año, un día, una hora o un momento. <b>Since 2020</b>, <b>since Monday</b>, <b>since nine o’clock</b>.', 'También con una frase en pasado: <b>since I was ten</b>, desde que tenía diez años.'],
      frases: [['She’s worked here since March.', 'Trabaja acá desde marzo.'], ['He’s been ill since Monday.', 'Está enfermo desde el lunes.'], ['I’ve known her since I was ten.', 'La conozco desde que tenía diez años.']],
      error: ['I’ve known her for May.', 'I’ve known her since May.'],
      guiada: { es: 'Estamos esperando desde las nueve.', q: 'We’ve been here ___ nine o’clock.', frase: 'We’ve been here since nine o’clock.', ok: 'since', ops: { for: '<b>Nine o’clock</b> es un momento: <b>since</b>.', since: 'Un punto de inicio: <b>since</b>.', from: 'Para algo que sigue, <b>since</b>.' } },
    },
    {
      punto: 'howlong', titulo: 'How long…?', resumen: 'How long have you…?',
      texto: ['Para preguntar cuánto tiempo hace: <b>How long have you…?</b> con el participio. <b>How long have you lived here?</b>', 'Se contesta con <b>for</b> o con <b>since</b>: <b>For six months.</b> / <b>Since May.</b>'],
      frases: [['How long have you lived here?', '¿Hace cuánto que vivís acá?'], ['How long has she had that car? Since 2019.', '¿Desde cuándo tiene ese auto? Desde 2019.'], ['How long have they been married? For ten years.', '¿Hace cuánto que están casados? Diez años.']],
      error: ['How long do you live here?', 'How long have you lived here?'],
      guiada: { es: '¿Hace cuánto que la conocés?', q: 'How long ___ you known her?', frase: 'How long have you known her?', ok: 'have', ops: { do: 'Para algo que sigue desde antes, <b>have</b> y el participio.', have: '<b>How long have you</b> y el participio.', are: 'Va <b>have</b>: <b>How long have you known…?</b>' } },
    },
    {
      punto: 'presente', titulo: 'No uses el presente', resumen: 'I’ve lived here since…',
      texto: ['En español decimos «vivo acá desde 2020», en presente. En inglés, si algo <b>empezó antes y sigue</b>, va el present perfect: <b>I’ve lived here since 2020</b>.', '<b>I live here since 2020</b> es un error muy común de hispanohablantes.'],
      frases: [['I’ve lived here since 2020.', 'Vivo acá desde 2020.'], ['She’s had a dog for years.', 'Tiene perro desde hace años.'], ['They’ve been friends since school.', 'Son amigos desde la escuela.']],
      error: ['I live here since 2020.', 'I’ve lived here since 2020.'],
      guiada: { es: 'Tengo este trabajo desde enero.', q: 'I ___ this job since January.', frase: 'I’ve had this job since January.', ok: 'I’ve had', ops: { have: 'Con <b>since</b> y algo que sigue: present perfect, <b>I’ve had</b>.', 'I’ve had': 'Present perfect: <b>I’ve had</b>.', had: '<b>Had</b> solo sería pasado: ya no lo tenés.' } },
    },
    {
      punto: 'negar', titulo: 'Hace… que no', resumen: 'I haven’t seen him for months',
      texto: ['«Hace meses que no lo veo» se dice con negativa y <b>for</b>: <b>I haven’t seen him for months</b>.', 'Con un punto de inicio, <b>since</b>: <b>I haven’t eaten since breakfast</b>, no como desde el desayuno.'],
      frases: [['I haven’t seen him for months.', 'Hace meses que no lo veo.'], ['She hasn’t called since Friday.', 'No llama desde el viernes.'], ['We haven’t had a holiday for two years.', 'Hace dos años que no tenemos vacaciones.']],
      error: ['I don’t see him for months.', 'I haven’t seen him for months.'],
      guiada: { es: 'No como desde el desayuno.', q: 'I haven’t eaten ___ breakfast.', frase: 'I haven’t eaten since breakfast.', ok: 'since', ops: { for: '<b>Breakfast</b> es un momento: <b>since</b>.', since: 'Desde un momento: <b>since</b>.', ago: '<b>Ago</b> va con el pasado simple.' } },
    },
    {
      punto: 'ago', titulo: 'For o ago', resumen: 'two years ago',
      texto: ['<b>Ago</b> es «hace» con algo <b>terminado</b>, y va con el pasado simple: <b>I moved here two years ago</b>, me mudé hace dos años.', '<b>For</b> con el present perfect es algo que <b>sigue</b>: <b>I’ve lived here for two years</b>. <b>Ago</b> va después del período.'],
      frases: [['I moved here two years ago.', 'Me mudé acá hace dos años.'], ['I’ve lived here for two years.', 'Vivo acá desde hace dos años.'], ['She left an hour ago.', 'Se fue hace una hora.']],
      error: ['I moved here since two years.', 'I moved here two years ago.'],
      guiada: { es: 'Empecé este curso hace tres semanas.', q: 'I started this course three weeks ___.', frase: 'I started this course three weeks ago.', ok: 'ago', ops: { for: '<b>Started</b> es pasado simple: va <b>ago</b>.', ago: 'Pasado terminado: <b>ago</b>, después del período.', since: '<b>Since</b> va con el present perfect y un momento.' } },
    },
  ],
  dialogo: {
    titulo: 'Reencuentro', texto: 'Flor se cruza en la calle con Pablo, un compañero de la facultad.',
    lineas: [
      ['Flor', 'Pablo! I haven’t seen you for ages!', '¡Pablo! ¡Hace siglos que no te veo!', 'negar'],
      ['Pablo', 'I know! I moved to Salta three years ago.', '¡Sí! Me mudé a Salta hace tres años.', 'ago'],
      ['Flor', 'How long have you lived there?', '¿Hace cuánto que vivís ahí?', 'howlong'],
      ['Pablo', 'I’ve lived there since 2023. I love it.', 'Vivo ahí desde 2023. Me encanta.', 'presente'],
      ['Flor', 'And you’ve been married for two years, right?', 'Y estás casado desde hace dos años, ¿no?', 'for'],
      ['Pablo', 'Yes! And we’ve had a dog since June.', '¡Sí! Y desde junio tenemos un perro.', 'since'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'f1', punto: 'for', tipo: 'elegir', es: 'Tengo este celular desde hace dos años.', q: 'I’ve had this phone ___ two years.', ops: ['for', 'since', 'ago'], ok: ['for'], frase: 'I’ve had this phone for two years.', porque: 'Un período: <b>for</b>.' },
    { id: 'f2', punto: 'for', tipo: 'escribir', es: 'Nos conocemos desde hace siglos.', q: 'We’ve known each other ___ ages.', ok: ['for'], errs: { since: '<b>Ages</b> es un período: <b>for</b>.' }, frase: 'We’ve known each other for ages.', porque: '<b>For ages</b>.' },
    { id: 'f3', punto: 'for', tipo: 'ordenar', es: 'Ella está acá desde hace una hora.', ok: ['She’s been here for an hour.'], frase: 'She’s been here for an hour.', porque: '<b>For an hour</b>.' },
    { id: 'f4', punto: 'for', tipo: 'escribir', es: 'Trabajo acá desde hace seis meses.', q: 'I’ve worked here ___ six months.', ok: ['for'], errs: { since: 'Un período: <b>for</b>.', from: '<b>From</b> va con <b>to</b>.' }, frase: 'I’ve worked here for six months.', porque: '<b>For six months</b>.' },
    { id: 'f5', punto: 'for', tipo: 'elegir', es: '¿Cuál va con «for»?', q: '', ops: ['a week', 'Monday', '2020'], ok: ['a week'], frase: 'for a week', porque: '<b>For</b> va con un período.' },
    { id: 'f6', punto: 'for', tipo: 'elegir', es: 'Vivo acá desde hace tres años.', q: '', ops: ['I’ve lived here for three years.', 'I’ve lived here since three years.', 'I live here for three years.'], ok: ['I’ve lived here for three years.'], frase: 'I’ve lived here for three years.', porque: 'Present perfect y <b>for</b> con un período.' },

    { id: 's1', punto: 'since', tipo: 'elegir', es: 'Trabaja acá desde marzo.', q: 'She’s worked here ___ March.', ops: ['since', 'for', 'from'], ok: ['since'], frase: 'She’s worked here since March.', porque: 'Un punto de inicio: <b>since</b>.' },
    { id: 's2', punto: 'since', tipo: 'escribir', es: 'Está enfermo desde el lunes.', q: 'He’s been ill ___ Monday.', ok: ['since'], errs: { for: '<b>Monday</b> es un momento: <b>since</b>.', from: 'Para algo que sigue, <b>since</b>.' }, frase: 'He’s been ill since Monday.', porque: '<b>Since Monday</b>.' },
    { id: 's3', punto: 'since', tipo: 'ordenar', es: 'La conozco desde que tenía diez años.', ok: ['I’ve known her since I was ten.'], frase: 'I’ve known her since I was ten.', porque: '<b>Since</b> y una frase en pasado.' },
    { id: 's4', punto: 'since', tipo: 'elegir', es: '¿Cuál va con «since»?', q: '', ops: ['2020', 'two years', 'a long time'], ok: ['2020'], frase: 'since 2020', porque: '<b>Since</b> va con un punto de inicio.' },
    { id: 's5', punto: 'since', tipo: 'escribir', es: 'Estamos acá desde las nueve.', q: 'We’ve been here ___ nine o’clock.', ok: ['since'], errs: { for: '<b>Nine o’clock</b> es un momento: <b>since</b>.' }, frase: 'We’ve been here since nine o’clock.', porque: '<b>Since nine o’clock</b>.' },
    { id: 's6', punto: 'since', tipo: 'elegir', es: 'Somos amigos desde la escuela.', q: 'We’ve been friends ___ school.', ops: ['since', 'for', 'ago'], ok: ['since'], frase: 'We’ve been friends since school.', porque: 'Desde un momento: <b>since</b>.' },

    { id: 'h1', punto: 'howlong', tipo: 'elegir', es: '¿Hace cuánto que vivís acá?', q: '', ops: ['How long have you lived here?', 'How long do you live here?', 'How much have you lived here?'], ok: ['How long have you lived here?'], frase: 'How long have you lived here?', porque: '<b>How long</b> y present perfect.' },
    { id: 'h2', punto: 'howlong', tipo: 'escribir', es: '¿Hace cuánto que la conocés?', q: 'How long ___ you known her?', ok: ['have'], errs: { do: 'Para algo que sigue, <b>have</b>.', did: 'Para algo que sigue, <b>have</b>.' }, frase: 'How long have you known her?', porque: '<b>How long have you</b>.' },
    { id: 'h3', punto: 'howlong', tipo: 'ordenar', es: '¿Hace cuánto que están casados?', ok: ['How long have they been married?'], frase: 'How long have they been married?', porque: '<b>How long have they been</b>.' },
    { id: 'h4', punto: 'howlong', tipo: 'escribir', es: '¿Desde cuándo tiene ese auto?', q: 'How long ___ she had that car?', ok: ['has'], errs: { have: 'Con <b>she</b> va <b>has</b>.', does: 'Va <b>has</b> y el participio.' }, frase: 'How long has she had that car?', porque: 'Con <b>she</b>: <b>has</b>.' },
    { id: 'h5', punto: 'howlong', tipo: 'elegir', es: '¿Hace cuánto que vivís acá? Seis meses.', q: 'How long have you lived here? ___ six months.', ops: ['For', 'Since', 'Ago'], ok: ['For'], frase: 'How long have you lived here? For six months.', porque: 'Un período: <b>For</b>.' },
    { id: 'h6', punto: 'howlong', tipo: 'elegir', es: '¿Hace cuánto que trabajás acá? Desde mayo.', q: 'How long have you worked here? ___ May.', ops: ['Since', 'For', 'From'], ok: ['Since'], frase: 'How long have you worked here? Since May.', porque: 'Un momento: <b>Since</b>.' },

    { id: 'p1', punto: 'presente', tipo: 'elegir', es: 'Vivo acá desde 2020.', q: '', ops: ['I’ve lived here since 2020.', 'I live here since 2020.', 'I lived here since 2020.'], ok: ['I’ve lived here since 2020.'], frase: 'I’ve lived here since 2020.', porque: 'Algo que sigue: present perfect.' },
    { id: 'p2', punto: 'presente', tipo: 'escribir', es: 'Tengo este trabajo desde enero.', q: 'I ___ had this job since January.', ok: ['have'], errs: { am: 'Present perfect: <b>have</b> y el participio.', has: 'Con <b>I</b> va <b>have</b>.' }, frase: 'I have had this job since January.', porque: '<b>I have had</b>.' },
    { id: 'p3', punto: 'presente', tipo: 'ordenar', es: 'Tiene perro desde hace años.', ok: ['She’s had a dog for years.'], frase: 'She’s had a dog for years.', porque: '<b>She’s had</b>: present perfect.' },
    { id: 'p4', punto: 'presente', tipo: 'escribir', es: 'Hablamos inglés desde chicos.', q: 'We ___ spoken English since we were kids.', ok: ['have'], errs: { are: 'Present perfect: <b>have</b>.', do: 'Present perfect: <b>have</b>.' }, frase: 'We have spoken English since we were kids.', porque: '<b>We have spoken</b>.' },
    { id: 'p5', punto: 'presente', tipo: 'elegir', es: 'Él está en Brasil desde el sábado.', q: '', ops: ['He’s been in Brazil since Saturday.', 'He is in Brazil since Saturday.', 'He was in Brazil since Saturday.'], ok: ['He’s been in Brazil since Saturday.'], frase: 'He’s been in Brazil since Saturday.', porque: 'Sigue allá: <b>he’s been</b>.' },
    { id: 'p6', punto: 'presente', tipo: 'elegir', es: '¿Por qué va present perfect en «I’ve lived here since 2020»?', q: '', ops: ['Porque empezó antes y sigue ahora.', 'Porque ya terminó.', 'Porque es una costumbre.'], ok: ['Porque empezó antes y sigue ahora.'], frase: 'I’ve lived here since 2020.', porque: 'Pasado que sigue hasta hoy.' },

    { id: 'n1', punto: 'negar', tipo: 'elegir', es: 'Hace meses que no lo veo.', q: '', ops: ['I haven’t seen him for months.', 'I don’t see him for months.', 'I haven’t seen him since months.'], ok: ['I haven’t seen him for months.'], frase: 'I haven’t seen him for months.', porque: 'Negativa y <b>for</b> con un período.' },
    { id: 'n2', punto: 'negar', tipo: 'escribir', es: 'No llama desde el viernes.', q: 'She ___ called since Friday.', ok: ['hasn’t', 'has not'], errs: { 'doesn’t': 'Va el present perfect: <b>hasn’t</b>.', 'haven’t': 'Con <b>she</b> va <b>hasn’t</b>.' }, frase: 'She hasn’t called since Friday.', porque: '<b>Hasn’t</b> y <b>since</b>.' },
    { id: 'n3', punto: 'negar', tipo: 'ordenar', es: 'Hace dos años que no tenemos vacaciones.', ok: ['We haven’t had a holiday for two years.'], frase: 'We haven’t had a holiday for two years.', porque: 'Negativa y <b>for</b>.' },
    { id: 'n4', punto: 'negar', tipo: 'escribir', es: 'No como desde el desayuno.', q: 'I haven’t eaten ___ breakfast.', ok: ['since'], errs: { for: '<b>Breakfast</b> es un momento: <b>since</b>.' }, frase: 'I haven’t eaten since breakfast.', porque: '<b>Since breakfast</b>.' },
    { id: 'n5', punto: 'negar', tipo: 'elegir', es: 'Hace años que no juego al tenis.', q: 'I haven’t played tennis ___ years.', ops: ['for', 'since', 'ago'], ok: ['for'], frase: 'I haven’t played tennis for years.', porque: 'Un período: <b>for</b>.' },
    { id: 'n6', punto: 'negar', tipo: 'escribir', es: 'No los veo desde Navidad.', q: 'I haven’t seen them ___ Christmas.', ok: ['since'], errs: { for: 'Navidad es un momento: <b>since</b>.' }, frase: 'I haven’t seen them since Christmas.', porque: '<b>Since Christmas</b>.' },

    { id: 'g1', punto: 'ago', tipo: 'elegir', es: 'Me mudé acá hace dos años.', q: 'I moved here two years ___.', ops: ['ago', 'for', 'since'], ok: ['ago'], frase: 'I moved here two years ago.', porque: 'Pasado terminado: <b>ago</b>.' },
    { id: 'g2', punto: 'ago', tipo: 'escribir', es: 'Se fue hace una hora.', q: 'She left an hour ___.', ok: ['ago'], errs: { before: 'Para «hace» desde ahora, <b>ago</b>.', for: '<b>Left</b> es pasado simple: <b>ago</b>.' }, frase: 'She left an hour ago.', porque: '<b>An hour ago</b>.' },
    { id: 'g3', punto: 'ago', tipo: 'ordenar', es: 'Empecé este curso hace tres semanas.', ok: ['I started this course three weeks ago.'], frase: 'I started this course three weeks ago.', porque: '<b>Ago</b> va después del período.' },
    { id: 'g4', punto: 'ago', tipo: 'elegir', es: 'Vivo acá desde hace dos años.', q: '', ops: ['I’ve lived here for two years.', 'I’ve lived here two years ago.', 'I lived here for two years ago.'], ok: ['I’ve lived here for two years.'], frase: 'I’ve lived here for two years.', porque: 'Sigue: present perfect y <b>for</b>.' },
    { id: 'g5', punto: 'ago', tipo: 'escribir', es: 'Nos conocimos hace diez años.', q: 'We met ten years ___.', ok: ['ago'], errs: { for: '<b>Met</b> es pasado simple: <b>ago</b>.', since: '<b>Since</b> va con un momento y el present perfect.' }, frase: 'We met ten years ago.', porque: '<b>Ten years ago</b>.' },
    { id: 'g6', punto: 'ago', tipo: 'elegir', es: '¿Con qué tiempo verbal va «ago»?', q: '', ops: ['pasado simple', 'present perfect', 'presente'], ok: ['pasado simple'], frase: 'two years ago', porque: '<b>Ago</b> marca algo terminado.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá desde cuándo vivís donde vivís.', modelo: 'I’ve lived in Tucumán since 2015.', trad: 'Vivo en Tucumán desde 2015.', mirar: ['Present perfect, no presente.', 'Since con un momento.'] },
    { id: 'w2', es: 'Contá hace cuánto tenés algo.', modelo: 'I’ve had my bike for five years.', trad: 'Tengo mi bici desde hace cinco años.', mirar: ['For con un período.'] },
    { id: 'w3', es: 'Contá algo que empezaste hace un tiempo y desde cuándo lo hacés.', modelo: 'I started guitar lessons two months ago. I’ve played every week since then.', trad: 'Empecé clases de guitarra hace dos meses. Toco todas las semanas desde entonces.', mirar: ['Ago con pasado simple.', 'Since then: desde entonces.'] },
  ],
  pron: `a:a ages:éiyis ago:agóu an:an and:and been:bin bike:báik brazil:brasíl breakfast:brékfast called:cold car:car christmas:krísmas course:cors dog:dog each:ich eaten:íiten english:ínglish every:évri five:fáiv for:for friday:fráidei friends:frends
guitar:guitár had:jad has:jas hasn't:jásnt have:jav haven't:jávnt he's:jis her:jer here:jíer him:jim holiday:jólidei hour:áuer how:jáu i:ái i've:áiv ill:il in:in it:it january:dyániueri job:dyab june:dyun kids:kids know:nóu known:nóun
left:left lessons:lésons lived:livd long:long love:lav march:march married:márid may:méi met:met monday:mándei months:manzs moved:muvd my:mái nine:náin o'clock:oklók other:áder pablo:páblo phone:fóun played:pléid right:ráit salta:sálta
saturday:sáterdei school:skul seen:síin she:shi she's:shis since:sins six:siks spoken:spóuken started:stártid ten:ten tennis:ténis that:dat them:dem then:den there:der they:déi they've:déiv this:dis three:zri to:tu tucumán:tucumán
two:tu was:uós we:ui we've:uív week:uíik weeks:uíiks were:uér worked:uérkt years:íirs yes:ies you:iu you've:iúv`,
};
