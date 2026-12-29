// Clase «idioms». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa C2-04 (oskarko, CC BY 4.0).
export default {
  id: 'C2-04',
  titulo: 'Idioms: hit the nail on the head', corto: 'idioms',
  bajada: 'Vas a poder entender y usar expresiones idiomáticas frecuentes, con su forma fija y su registro.',
  centro: { en: 'You hit the nail on the head. That new phone cost an arm and a leg!', es: 'Diste en el clavo. ¡Ese celular nuevo costó un ojo de la cara!', texto: 'Un <b>idiom</b> es una expresión fija cuyo sentido <b>no se deduce</b> de sus palabras. Se aprende <b>en bloque</b>, con un ejemplo.' },
  ramas: [
    {
      punto: 'que', titulo: '¿Qué es un idiom?', resumen: 'spill the beans',
      texto: ['El sentido es <b>figurado</b>: <b>spill the beans</b> no habla de porotos, significa «contar un secreto, irse de la lengua». <b>Hit the nail on the head</b> es «dar en el clavo».', 'Por eso no se traducen palabra por palabra: se aprende qué significa todo el bloque.'],
      frases: [['Who spilled the beans about the party?', '¿Quién se fue de la lengua con lo de la fiesta?'], ['You hit the nail on the head.', 'Diste en el clavo.'], ['I’m feeling a bit under the weather.', 'Me siento medio mal.']],
      error: ['You hit the nail in the head.', 'You hit the nail on the head.'],
      guiada: { es: 'Alguien se fue de la lengua.', q: 'Someone spilled the ___.', frase: 'Someone spilled the beans.', ok: 'beans', ops: { beans: '<b>Spill the beans</b>: contar un secreto.', milk: 'La expresión es <b>spill the beans</b>.', secret: 'El idiom usa <b>beans</b>.' } },
    },
    {
      punto: 'fijo', titulo: 'Qué cambia y qué no', resumen: 'she threw in the towel',
      texto: ['El <b>verbo se conjuga</b> y el <b>posesivo concuerda</b>: <b>She threw in the towel.</b> <b>I bit my tongue</b> (me mordí la lengua, no dije nada); <b>he bit his tongue</b>.', 'Lo demás queda <b>fijo</b>: los sustantivos, los artículos y las partículas. Casi nunca se pasan a pasiva.'],
      frases: [['After three defeats, she threw in the towel.', 'Después de tres derrotas, tiró la toalla.'], ['I wanted to answer, but I bit my tongue.', 'Quería contestar, pero me mordí la lengua.'], ['We played a game to break the ice.', 'Jugamos un juego para romper el hielo.']],
      error: ['She bit my tongue and said nothing.', 'She bit her tongue and said nothing.'],
      guiada: { es: 'Él se mordió la lengua y no dijo nada.', q: 'He bit ___ tongue and said nothing.', frase: 'He bit his tongue and said nothing.', ok: 'his', ops: { his: 'El posesivo concuerda con <b>he</b>: <b>his</b>.', my: 'Concuerda con el sujeto: <b>his</b>.', the: 'El idiom lleva posesivo: <b>his tongue</b>.' } },
    },
    {
      punto: 'registro', titulo: 'Registro', resumen: 'a piece of cake',
      texto: ['Muchos idioms son <b>coloquiales</b>: <b>a piece of cake</b> (pan comido). La <b>prensa</b> usa otros: <b>at the eleventh hour</b> (a último momento), <b>in hot water</b> (en problemas).', 'En un <b>ensayo académico</b> conviene decir lo mismo con palabras neutras: <b>at the last moment</b>, <b>in trouble</b>.'],
      frases: [['The exam was a piece of cake.', 'El examen fue pan comido.'], ['The deal was signed at the eleventh hour.', 'El acuerdo se firmó a último momento.'], ['The company is in hot water again.', 'La empresa está otra vez en problemas.']],
      error: ['The exam was a piece of pie.', 'The exam was a piece of cake.'],
      guiada: { es: 'El acuerdo se cerró a último momento.', q: 'The deal was closed at the ___ hour.', frase: 'The deal was closed at the eleventh hour.', ok: 'eleventh', ops: { eleventh: '<b>At the eleventh hour</b>: a último momento.', last: 'El idiom es <b>at the eleventh hour</b>.', twelfth: 'Es <b>eleventh</b>.' } },
    },
    {
      punto: 'temas', titulo: 'Por temas', resumen: 'trabajo, dinero, tiempo',
      texto: ['Se aprenden mejor <b>agrupados</b>. Trabajo: <b>learn the ropes</b> (aprender cómo funciona algo). Dinero: <b>cost an arm and a leg</b> (costar un ojo de la cara).', 'Tiempo: <b>in the nick of time</b> (justo a tiempo). Cada uno, con su ejemplo.'],
      frases: [['It took me a month to learn the ropes.', 'Me llevó un mes agarrarle la mano.'], ['That new phone cost an arm and a leg.', 'Ese celular nuevo costó un ojo de la cara.'], ['We arrived in the nick of time.', 'Llegamos justo a tiempo.']],
      error: ['We arrived in the nick of the time.', 'We arrived in the nick of time.'],
      guiada: { es: 'Le estoy agarrando la mano al trabajo nuevo.', q: 'I’m learning the ___ at my new job.', frase: 'I’m learning the ropes at my new job.', ok: 'ropes', ops: { ropes: '<b>Learn the ropes</b>: aprender cómo funciona.', hand: 'En inglés es <b>learn the ropes</b>.', strings: 'La expresión es <b>the ropes</b>.' } },
    },
    {
      punto: 'trampas', titulo: 'Trampas de traducción', resumen: 'an arm and a leg',
      texto: ['Muchos idioms se parecen al español, pero <b>no son iguales</b>: «un ojo de la cara» es <b>an arm and a leg</b>; «me suena a chino» es <b>it’s all Greek to me</b>.', 'Ojo con las partículas: «tirar la toalla» es <b>throw in the towel</b>, con <b>in</b>.'],
      frases: [['It cost an arm and a leg.', 'Costó un ojo de la cara.'], ['This manual is all Greek to me.', 'Este manual me suena a chino.'], ['Don’t throw in the towel yet.', 'No tires la toalla todavía.']],
      error: ['It cost an eye of the face.', 'It cost an arm and a leg.'],
      guiada: { es: 'Esto me suena a chino.', q: 'It’s all ___ to me.', frase: 'It’s all Greek to me.', ok: 'Greek', ops: { Greek: 'En inglés, <b>Greek</b>.', Chinese: 'En inglés no es chino: <b>Greek</b>.', Spanish: 'Es <b>Greek</b>.' } },
    },
    {
      punto: 'charla', titulo: 'En la conversación', resumen: 'the ball is in your court',
      texto: ['Algunos muy frecuentes: <b>beat around the bush</b> (andar con rodeos; en británico, <b>beat about the bush</b>), <b>the ball is in your court</b> (te toca a vos), <b>pull someone’s leg</b> (tomar el pelo).', 'Uno o dos por texto alcanzan: encadenarlos suena forzado. Si dudás del registro, decilo con otras palabras.'],
      frases: [['Don’t beat around the bush. Tell me!', 'No andes con rodeos. ¡Decime!'], ['We’ve made our offer: the ball is in your court.', 'Ya hicimos nuestra oferta: te toca a vos.'], ['Are you pulling my leg?', '¿Me estás tomando el pelo?']],
      error: ['Are you pulling my hair?', 'Are you pulling my leg?'],
      guiada: { es: 'Ya hice mi parte: te toca a vos.', q: 'I’ve done my part: the ball is in your ___.', frase: 'I’ve done my part: the ball is in your court.', ok: 'court', ops: { court: '<b>The ball is in your court</b>.', hands: 'La expresión es <b>in your court</b>.', field: 'Es <b>court</b>, como en el tenis.' } },
    },
  ],
  dialogo: {
    titulo: 'El primer mes', texto: 'Una empleada nueva charla con su jefe sobre su primer mes.',
    lineas: [
      ['Jefe', 'So, have you learned the ropes yet?', '¿Y? ¿Ya le agarraste la mano?', 'temas'],
      ['Sol', 'Mostly. The reports were a piece of cake.', 'Casi. Los informes fueron pan comido.', 'registro'],
      ['Jefe', 'Good. I won’t beat around the bush: we want you to stay.', 'Bien. No voy a andar con rodeos: queremos que te quedes.', 'charla'],
      ['Sol', 'Are you pulling my leg?', '¿Me está tomando el pelo?', 'que'],
      ['Jefe', 'Not at all. The offer is on the table, so the ball is in your court.', 'Para nada. La oferta está sobre la mesa, así que te toca a vos.', 'fijo'],
      ['Sol', 'I accept! I nearly threw in the towel in week two, you know.', '¡Acepto! Sabe que en la segunda semana casi tiro la toalla.', 'trampas'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'q1', punto: 'que', tipo: 'elegir', es: '¿Qué significa «spill the beans»?', q: '', ops: ['contar un secreto', 'cocinar porotos', 'derramar algo'], ok: ['contar un secreto'], frase: 'Who spilled the beans?', porque: 'Sentido figurado.' },
    { id: 'q2', punto: 'que', tipo: 'escribir', es: 'Diste en el clavo.', q: 'You hit the ___ on the head.', ok: ['nail'], errs: { nails: 'Es uno: <b>the nail</b>.', clove: 'Es <b>nail</b>: clavo de ferretería.' }, frase: 'You hit the nail on the head.', porque: '<b>Hit the nail on the head</b>.' },
    { id: 'q3', punto: 'que', tipo: 'ordenar', es: 'Me siento un poco mal.', ok: ['I’m feeling a bit under the weather.'], frase: 'I’m feeling a bit under the weather.', porque: '<b>Under the weather</b>: un poco enfermo.' },
    { id: 'q4', punto: 'que', tipo: 'elegir', es: '¿Por qué no se traduce un idiom palabra por palabra?', q: '', ops: ['Porque su sentido es figurado.', 'Porque es muy largo.', 'Porque no tiene verbo.'], ok: ['Porque su sentido es figurado.'], frase: 'spill the beans', porque: 'Se aprende el bloque.' },
    { id: 'q5', punto: 'que', tipo: 'escribir', es: 'Alguien se fue de la lengua.', q: 'Someone spilled the ___.', ok: ['beans'], errs: { secret: 'El idiom usa <b>beans</b>.', milk: 'Es <b>spill the beans</b>.' }, frase: 'Someone spilled the beans.', porque: '<b>Beans</b>.' },
    { id: 'q6', punto: 'que', tipo: 'elegir', es: 'Diste en el clavo. ¿Cuál está bien?', q: '', ops: ['You hit the nail on the head.', 'You hit the nail in the head.', 'You hit the head on the nail.'], ok: ['You hit the nail on the head.'], frase: 'You hit the nail on the head.', porque: 'Con <b>on</b>.' },

    { id: 'f1', punto: 'fijo', tipo: 'elegir', es: 'Después de tres derrotas, tiró la toalla.', q: 'After three defeats, she ___ in the towel.', ops: ['threw', 'throw', 'thrown'], ok: ['threw'], frase: 'After three defeats, she threw in the towel.', porque: 'El verbo se conjuga.' },
    { id: 'f2', punto: 'fijo', tipo: 'escribir', es: 'Él se mordió la lengua y no dijo nada.', q: 'He bit ___ tongue and said nothing.', ok: ['his'], errs: { my: 'Concuerda con <b>he</b>: <b>his</b>.', the: 'Lleva posesivo: <b>his</b>.' }, frase: 'He bit his tongue and said nothing.', porque: 'El posesivo concuerda.' },
    { id: 'f3', punto: 'fijo', tipo: 'ordenar', es: 'Jugamos un juego para romper el hielo.', ok: ['We played a game to break the ice.'], frase: 'We played a game to break the ice.', porque: '<b>Break the ice</b>.' },
    { id: 'f4', punto: 'fijo', tipo: 'elegir', es: '¿Qué parte de un idiom se puede cambiar?', q: '', ops: ['el tiempo del verbo y el posesivo', 'los sustantivos', 'las partículas'], ok: ['el tiempo del verbo y el posesivo'], frase: 'she threw in the towel', porque: 'Lo demás queda fijo.' },
    { id: 'f5', punto: 'fijo', tipo: 'escribir', es: 'Me mordí la lengua.', q: 'I bit ___ tongue.', ok: ['my'], errs: { his: 'Concuerda con <b>I</b>: <b>my</b>.', the: 'Lleva posesivo: <b>my</b>.' }, frase: 'I bit my tongue.', porque: '<b>My</b>.' },
    { id: 'f6', punto: 'fijo', tipo: 'elegir', es: 'Ella se mordió la lengua.', q: '', ops: ['She bit her tongue.', 'She bit my tongue.', 'She bit the tongue her.'], ok: ['She bit her tongue.'], frase: 'She bit her tongue.', porque: '<b>Her</b>.' },

    { id: 'r1', punto: 'registro', tipo: 'elegir', es: 'El examen fue pan comido.', q: 'The exam was a piece of ___.', ops: ['cake', 'bread', 'pie'], ok: ['cake'], frase: 'The exam was a piece of cake.', porque: '<b>A piece of cake</b>.' },
    { id: 'r2', punto: 'registro', tipo: 'escribir', es: 'La empresa está otra vez en problemas.', q: 'The company is in ___ water again.', ok: ['hot'], errs: { deep: 'Se dice <b>in hot water</b>.', cold: 'Se dice <b>in hot water</b>.' }, frase: 'The company is in hot water again.', porque: '<b>In hot water</b>.' },
    { id: 'r3', punto: 'registro', tipo: 'ordenar', es: 'El acuerdo se firmó a último momento.', ok: ['The deal was signed at the eleventh hour.'], frase: 'The deal was signed at the eleventh hour.', porque: '<b>At the eleventh hour</b>.' },
    { id: 'r4', punto: 'registro', tipo: 'elegir', es: 'En un ensayo académico, ¿qué conviene?', q: '', ops: ['decirlo con palabras neutras', 'usar muchos idioms', 'usar idioms coloquiales'], ok: ['decirlo con palabras neutras'], frase: 'at the last moment', porque: 'Mejor parafrasear.' },
    { id: 'r5', punto: 'registro', tipo: 'escribir', es: 'El acuerdo se cerró a último momento.', q: 'The deal was closed at the ___ hour.', ok: ['eleventh'], errs: { last: 'El idiom es <b>at the eleventh hour</b>.', twelfth: 'Es <b>eleventh</b>.' }, frase: 'The deal was closed at the eleventh hour.', porque: '<b>Eleventh</b>.' },
    { id: 'r6', punto: 'registro', tipo: 'elegir', es: '¿Qué registro tiene «a piece of cake»?', q: '', ops: ['coloquial', 'académico', 'legal'], ok: ['coloquial'], frase: 'It was a piece of cake.', porque: 'Se usa al hablar.' },

    { id: 't1', punto: 'temas', tipo: 'elegir', es: 'Me llevó un mes agarrarle la mano.', q: 'It took me a month to learn the ___.', ops: ['ropes', 'hands', 'strings'], ok: ['ropes'], frase: 'It took me a month to learn the ropes.', porque: '<b>Learn the ropes</b>.' },
    { id: 't2', punto: 'temas', tipo: 'escribir', es: 'Ese celular nuevo costó un ojo de la cara.', q: 'That new phone cost an arm and a ___.', ok: ['leg'], errs: { eye: 'En inglés: <b>an arm and a leg</b>.', hand: 'Es <b>an arm and a leg</b>.' }, frase: 'That new phone cost an arm and a leg.', porque: '<b>An arm and a leg</b>.' },
    { id: 't3', punto: 'temas', tipo: 'ordenar', es: 'Llegamos justo a tiempo.', ok: ['We arrived in the nick of time.'], frase: 'We arrived in the nick of time.', porque: '<b>In the nick of time</b>.' },
    { id: 't4', punto: 'temas', tipo: 'elegir', es: 'Llegamos justo a tiempo. ¿Cuál está bien?', q: '', ops: ['We arrived in the nick of time.', 'We arrived in the nick of the time.', 'We arrived on the nick of time.'], ok: ['We arrived in the nick of time.'], frase: 'We arrived in the nick of time.', porque: 'Sin <b>the</b> antes de <b>time</b>.' },
    { id: 't5', punto: 'temas', tipo: 'escribir', es: 'Le estoy agarrando la mano al trabajo nuevo.', q: 'I’m learning the ___ at my new job.', ok: ['ropes'], errs: { hand: 'En inglés: <b>the ropes</b>.' }, frase: 'I’m learning the ropes at my new job.', porque: '<b>Ropes</b>.' },
    { id: 't6', punto: 'temas', tipo: 'elegir', es: '¿Cómo conviene aprender idioms?', q: '', ops: ['agrupados por tema y con un ejemplo', 'de una lista alfabética', 'traduciendo palabra por palabra'], ok: ['agrupados por tema y con un ejemplo'], frase: 'learn the ropes', porque: 'Así se recuerdan mejor.' },

    { id: 'p1', punto: 'trampas', tipo: 'elegir', es: 'Costó un ojo de la cara.', q: '', ops: ['It cost an arm and a leg.', 'It cost an eye of the face.', 'It cost an eye and a face.'], ok: ['It cost an arm and a leg.'], frase: 'It cost an arm and a leg.', porque: 'No se traduce palabra por palabra.' },
    { id: 'p2', punto: 'trampas', tipo: 'escribir', es: 'Este manual me suena a chino.', q: 'This manual is all ___ to me.', ok: ['Greek'], errs: { Chinese: 'En inglés: <b>Greek</b>.' }, frase: 'This manual is all Greek to me.', porque: '<b>Greek</b>.' },
    { id: 'p3', punto: 'trampas', tipo: 'ordenar', es: 'No tires la toalla todavía.', ok: ['Don’t throw in the towel yet.'], frase: 'Don’t throw in the towel yet.', porque: '<b>Throw in</b>.' },
    { id: 'p4', punto: 'trampas', tipo: 'elegir', es: 'Tiró la toalla.', q: 'She threw ___ the towel.', ops: ['in', 'out', 'away'], ok: ['in'], frase: 'She threw in the towel.', porque: 'Con <b>in</b>.' },
    { id: 'p5', punto: 'trampas', tipo: 'escribir', es: 'Las entradas costaron un ojo de la cara.', q: 'The tickets cost an ___ and a leg.', ok: ['arm'], errs: { eye: 'En inglés: <b>an arm</b>.', hand: 'Es <b>an arm</b>.' }, frase: 'The tickets cost an arm and a leg.', porque: '<b>Arm</b>.' },
    { id: 'p6', punto: 'trampas', tipo: 'elegir', es: 'Me suena a chino. ¿Cuál está bien?', q: '', ops: ['It’s all Greek to me.', 'It sounds Chinese to me.', 'It’s all Chinese for me.'], ok: ['It’s all Greek to me.'], frase: 'It’s all Greek to me.', porque: 'En inglés es griego.' },

    { id: 'c1', punto: 'charla', tipo: 'elegir', es: 'No andes con rodeos. ¡Decime!', q: 'Don’t beat around the ___. Tell me!', ops: ['bush', 'tree', 'house'], ok: ['bush'], frase: 'Don’t beat around the bush. Tell me!', porque: '<b>Beat around the bush</b>.' },
    { id: 'c2', punto: 'charla', tipo: 'escribir', es: 'Ya hicimos nuestra oferta: te toca a vos.', q: 'We’ve made our offer: the ball is in your ___.', ok: ['court'], errs: { hands: 'Se dice <b>in your court</b>.', field: 'Es <b>court</b>.' }, frase: 'We’ve made our offer: the ball is in your court.', porque: '<b>Court</b>.' },
    { id: 'c3', punto: 'charla', tipo: 'ordenar', es: '¿Me estás tomando el pelo?', ok: ['Are you pulling my leg?'], frase: 'Are you pulling my leg?', porque: '<b>Pull someone’s leg</b>.' },
    { id: 'c4', punto: 'charla', tipo: 'elegir', es: '¿Me estás tomando el pelo? ¿Cuál está bien?', q: '', ops: ['Are you pulling my leg?', 'Are you pulling my hair?', 'Are you taking my hair?'], ok: ['Are you pulling my leg?'], frase: 'Are you pulling my leg?', porque: 'En inglés, la pierna.' },
    { id: 'c5', punto: 'charla', tipo: 'escribir', es: 'No andes con rodeos.', q: 'Don’t beat ___ the bush.', ok: ['around', 'about'], errs: { round: 'Se dice <b>around</b> (o <b>about</b> en británico).', on: 'Se dice <b>around</b>.' }, frase: 'Don’t beat around the bush.', porque: '<b>Around</b> o <b>about</b>.' },
    { id: 'c6', punto: 'charla', tipo: 'elegir', es: '¿Cuántos idioms conviene usar por texto?', q: '', ops: ['uno o dos', 'todos los que se pueda', 'ninguno nunca'], ok: ['uno o dos'], frase: 'the ball is in your court', porque: 'Encadenarlos suena forzado.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá algo que fue muy fácil con «a piece of cake».', modelo: 'Setting up the new printer was a piece of cake.', trad: 'Instalar la impresora nueva fue pan comido.', mirar: ['A piece of cake.'] },
    { id: 'w2', es: 'Contá algo que costó muy caro.', modelo: 'Our holiday in the south cost an arm and a leg.', trad: 'Las vacaciones en el sur nos costaron un ojo de la cara.', mirar: ['Cost an arm and a leg.'] },
    { id: 'w3', es: 'Contá cuándo llegaste justo a tiempo.', modelo: 'I caught the last bus in the nick of time.', trad: 'Agarré el último colectivo justo a tiempo.', mirar: ['In the nick of time.'] },
  ],
  pron: `a:a about:abáut accept:aksépt after:áfter again:aguén all:ol an:an and:and answer:ánser are:ar arm:arm around:aráund arrived:aráivd at:at ball:bol beans:biins beat:biit bit:bit break:bréik bus:bas bush:bush but:bat cake:kéik caught:cot
closed:clóusd company:kámpani cost:cost court:kort deal:diil defeats:difíits don't:dóunt done:dan eleventh:ilévenz exam:igsám feeling:fíilin game:guéim good:gud greek:griik have:jav he:ji head:jed her:jer his:jis hit:jit holiday:jólidei
hot:jot hour:áuer i:ái i'm:áim i've:áiv ice:áis in:in is:is it:it it's:its job:dyab know:nóu last:last learn:lern learned:lernd learning:lérnin leg:leg made:méid manual:mániual me:mi moment:móument month:manz mostly:móustli my:mái
nail:néil nearly:níerli new:niu nick:nik not:not nothing:názing of:ov offer:ófer on:on our:áuer part:part party:párti phone:fóun piece:píis played:pléid printer:prínter pulling:púlin reports:ripórts ropes:róups said:sed setting:sétin
she:shi signed:sáind so:sóu someone:sámuan south:sáuz spill:spil spilled:spild stay:stéi table:téibol tell:tel that:dat the:de this:dis three:zri threw:zru throw:zróu tickets:tíkets time:táim to:tu tongue:tang took:tuk towel:táuel
two:tu under:ánder up:ap want:uánt wanted:uóntid was:uós water:uóter we:ui we've:uív weather:uéder week:uíik were:uér who:ju won't:uóunt yet:iet you:iu your:ior`,
};
