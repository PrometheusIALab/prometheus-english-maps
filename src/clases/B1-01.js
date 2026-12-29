// Clase «present perfect: experiencias». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B1-01 (oskarko, CC BY 4.0).
export default {
  id: 'B1-01',
  titulo: 'Present perfect: experiencias', corto: 'have been, have seen',
  bajada: 'Vas a poder contar lo que hiciste o no hiciste en tu vida, sin decir cuándo.',
  centro: { en: 'I’ve been to Brazil, but I’ve never seen snow.', es: 'Fui a Brasil, pero nunca vi la nieve.', texto: 'El <b>present perfect</b> es <b>have</b> o <b>has</b> más el <b>participio</b>. Sirve para contar experiencias de la vida hasta hoy, <b>sin decir cuándo</b>.' },
  ramas: [
    {
      punto: 'forma', titulo: 'Cómo se forma', resumen: 'have / has + participio',
      texto: ['Se arma con <b>have</b> (I, you, we, they) o <b>has</b> (he, she, it) y el <b>participio</b> del verbo: <b>I have visited</b>, <b>she has tried</b>.', 'Al hablar casi siempre se contrae: <b>I’ve</b>, <b>you’ve</b>, <b>we’ve</b>, <b>they’ve</b>, y <b>he’s</b>, <b>she’s</b>. Ese <b>’s</b> es <b>has</b>, no <b>is</b>.'],
      cabezas: ['Persona', 'Se dice', 'Español'],
      tabla: [['I', 'I’ve', 'yo'], ['you', 'you’ve', 'vos'], ['she', 'she’s', 'ella'], ['they', 'they’ve', 'ellos']],
      frases: [['I’ve visited Chile.', 'Conozco Chile.'], ['She’s tried sushi.', 'Ella probó el sushi.'], ['We’ve met before.', 'Ya nos conocemos.']],
      error: ['She have tried sushi.', 'She has tried sushi.'],
      guiada: { es: 'Él probó el mate.', q: 'He ___ tried mate.', frase: 'He has tried mate.', ok: 'has', ops: { have: 'Con <b>he</b> va <b>has</b>.', has: '<b>He</b>, <b>has</b> y el participio.', is: 'El present perfect se arma con <b>have</b> o <b>has</b>, no con <b>is</b>.' } },
    },
    {
      punto: 'experiencia', titulo: 'Experiencias', resumen: 'I’ve been to London',
      texto: ['Se usa para contar lo que pasó <b>en tu vida hasta hoy</b>, cuando no importa cuándo: <b>I’ve been to London</b>.', 'En el Río de la Plata decimos «fui a Londres», pero en inglés, sin fecha, va el present perfect. Se le puede sumar cuántas veces: <b>once</b>, <b>twice</b>, <b>three times</b>.'],
      frases: [['I’ve been to London.', 'Estuve en Londres.'], ['She’s climbed a mountain.', 'Ella escaló una montaña.'], ['We’ve seen that film twice.', 'Vimos esa película dos veces.']],
      error: ['I have went to London.', 'I have been to London.'],
      guiada: { es: 'Estuve en Mendoza tres veces.', q: 'I’ve ___ to Mendoza three times.', frase: 'I’ve been to Mendoza three times.', ok: 'been', ops: { went: '<b>Went</b> es pasado. Después de <b>have</b> va el participio.', been: '<b>Been to</b>: estuve y volví.', go: 'Después de <b>have</b>, el participio: <b>been</b>.' } },
    },
    {
      punto: 'never', titulo: 'Negar y never', resumen: 'I haven’t, I’ve never',
      texto: ['Para negar: <b>haven’t</b> o <b>hasn’t</b> y el participio: <b>I haven’t seen it</b>.', 'Para «nunca» va <b>never</b> entre <b>have</b> y el participio: <b>I’ve never flown</b>. <b>Never</b> ya es negativo, así que no lleva <b>not</b>.'],
      frases: [['I haven’t seen that film.', 'No vi esa película.'], ['I’ve never flown.', 'Nunca volé en avión.'], ['He’s never eaten sushi.', 'Él nunca comió sushi.']],
      error: ['I haven’t never flown.', 'I’ve never flown.'],
      guiada: { es: 'Ella nunca ganó un premio.', q: 'She’s ___ won a prize.', frase: 'She’s never won a prize.', ok: 'never', ops: { ever: '<b>Ever</b> es para preguntar. «Nunca» es <b>never</b>.', never: '<b>Never</b> entre <b>has</b> y el participio.', 'not never': '<b>Never</b> ya es negativo: sin <b>not</b>.' } },
    },
    {
      punto: 'ever', titulo: 'Preguntar con ever', resumen: 'Have you ever…?',
      texto: ['Para preguntar por experiencias: <b>Have you ever…?</b> (¿alguna vez…?) <b>Ever</b> va antes del participio.', 'Se contesta con <b>have</b> o <b>has</b>: <b>Yes, I have.</b> / <b>No, she hasn’t.</b> Sin repetir el participio.'],
      frases: [['Have you ever been to Paris?', '¿Alguna vez fuiste a París?'], ['Has she ever won a prize? Yes, she has.', '¿Ella ganó algún premio? Sí.'], ['Have they ever met a famous person? No, they haven’t.', '¿Conocieron alguna vez a alguien famoso? No.']],
      error: ['Did you ever been to Paris?', 'Have you ever been to Paris?'],
      guiada: { es: '¿Alguna vez comiste empanadas?', q: '___ you ever eaten empanadas?', frase: 'Have you ever eaten empanadas?', ok: 'Have', ops: { Did: 'Con el participio <b>eaten</b> va <b>Have</b>.', Have: '<b>Have</b>, <b>you</b>, <b>ever</b> y el participio.', Has: 'Con <b>you</b> va <b>Have</b>.' } },
    },
    {
      punto: 'beengone', titulo: 'Been o gone', resumen: 'been to, gone to',
      texto: ['<b>Been to</b> quiere decir que fue y <b>ya volvió</b>: <b>She’s been to Rome</b>, conoce Roma.', '<b>Gone to</b> quiere decir que se fue y <b>sigue allá</b>: <b>She’s gone to Rome</b>, está en Roma ahora.'],
      frases: [['Ana has been to Rome.', 'Ana conoce Roma.'], ['Ana has gone to Rome.', 'Ana se fue a Roma.'], ['Where’s Leo? He’s gone to the bank.', '¿Dónde está Leo? Se fue al banco.']],
      error: ['I’ve gone to Brazil, it was great.', 'I’ve been to Brazil, it was great.'],
      guiada: { es: 'Papá no está: se fue al súper.', q: 'Dad isn’t here. He’s ___ to the supermarket.', frase: 'Dad isn’t here. He’s gone to the supermarket.', ok: 'gone', ops: { been: '<b>Been</b> es que ya volvió. Si no está, <b>gone</b>.', gone: 'Se fue y sigue allá: <b>gone</b>.', went: 'Después de <b>he’s</b> va el participio.' } },
    },
    {
      punto: 'participio', titulo: 'Participios', resumen: 'see → seen',
      texto: ['En los verbos regulares el participio es igual al pasado: <b>visited</b>, <b>tried</b>, <b>played</b>.', 'Los irregulares hay que aprenderlos. Es la tercera forma de la lista: <b>see, saw, seen</b>. <b>I have saw</b> está mal.'],
      cabezas: ['Verbo', 'Participio', 'Español'],
      tabla: [['see', 'seen', 'visto'], ['eat', 'eaten', 'comido'], ['fly', 'flown', 'volado'], ['go', 'gone', 'ido'], ['meet', 'met', 'conocido']],
      frases: [['I’ve seen that film.', 'Vi esa película.'], ['They’ve eaten here before.', 'Ya comieron acá.'], ['Have you ever played golf?', '¿Alguna vez jugaste al golf?']],
      error: ['I have saw that film.', 'I have seen that film.'],
      guiada: { es: '¿Alguna vez volaste en helicóptero?', q: 'Have you ever ___ in a helicopter?', frase: 'Have you ever flown in a helicopter?', ok: 'flown', ops: { flew: '<b>Flew</b> es pasado. Va el participio: <b>flown</b>.', flown: 'Participio de <b>fly</b>: <b>flown</b>.', flied: '<b>Fly</b> es irregular: <b>flown</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Juego de preguntas', texto: 'Dos compañeros nuevos de trabajo juegan a conocerse en un almuerzo.',
    lineas: [
      ['Juli', 'Have you ever been to Europe?', '¿Alguna vez fuiste a Europa?', 'ever'],
      ['Mati', 'Yes, I have. I’ve been to Spain twice.', 'Sí. Fui dos veces a España.', 'experiencia'],
      ['Juli', 'Lucky you! I’ve never flown.', '¡Qué suerte! Yo nunca volé en avión.', 'never'],
      ['Mati', 'My sister loves travelling. She’s gone to Peru this month.', 'A mi hermana le encanta viajar. Este mes se fue a Perú.', 'beengone'],
      ['Juli', 'Has she seen Machu Picchu?', '¿Vio Machu Picchu?', 'participio'],
      ['Mati', 'No, she hasn’t, but she’s tried a lot of new food.', 'No, pero probó un montón de comida nueva.', 'forma'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'f1', punto: 'forma', tipo: 'elegir', es: 'Ella probó el sushi.', q: 'She ___ tried sushi.', ops: ['has', 'have', 'is'], ok: ['has'], frase: 'She has tried sushi.', porque: 'Con <b>she</b>: <b>has</b>.' },
    { id: 'f2', punto: 'forma', tipo: 'escribir', es: 'Conozco Chile.', q: 'I ___ visited Chile.', ok: ['have'], errs: { has: 'Con <b>I</b> va <b>have</b>.', am: 'Se arma con <b>have</b>.' }, frase: 'I have visited Chile.', porque: '<b>I have</b> y el participio.' },
    { id: 'f3', punto: 'forma', tipo: 'ordenar', es: 'Ya nos conocemos.', ok: ['We’ve met before.'], frase: 'We’ve met before.', porque: '<b>We’ve</b> y el participio <b>met</b>.' },
    { id: 'f4', punto: 'forma', tipo: 'elegir', es: 'En «She’s tried it», ¿qué es «’s»?', q: '', ops: ['has', 'is', 'was'], ok: ['has'], frase: 'She’s tried it.', porque: 'Con un participio, <b>’s</b> es <b>has</b>.' },
    { id: 'f5', punto: 'forma', tipo: 'escribir', es: 'Ellos jugaron al tenis alguna vez en su vida.', q: 'They ___ played tennis.', ok: ['have'], errs: { has: 'Con <b>they</b> va <b>have</b>.', did: 'Para una experiencia sin fecha, <b>have</b> y el participio.' }, frase: 'They have played tennis.', porque: '<b>They have</b>.' },
    { id: 'f6', punto: 'forma', tipo: 'elegir', es: '¿Con qué se arma el present perfect?', q: '', ops: ['have o has y el participio', 'did y el verbo', 'am y el verbo con -ing'], ok: ['have o has y el participio'], frase: 'I have seen', porque: '<b>Have</b> o <b>has</b> más participio.' },

    { id: 'x1', punto: 'experiencia', tipo: 'elegir', es: 'Estuve en Londres.', q: 'I’ve ___ to London.', ops: ['been', 'went', 'was'], ok: ['been'], frase: 'I’ve been to London.', porque: 'Después de <b>have</b>, el participio <b>been</b>.' },
    { id: 'x2', punto: 'experiencia', tipo: 'escribir', es: 'Vimos esa película dos veces.', q: 'We’ve seen that film ___.', ok: ['twice', 'two times'], errs: { 'two time': 'Más de una vez: <b>twice</b> o <b>two times</b>.' }, frase: 'We’ve seen that film twice.', porque: 'Dos veces: <b>twice</b>.' },
    { id: 'x3', punto: 'experiencia', tipo: 'ordenar', es: 'Ella escaló una montaña.', ok: ['She’s climbed a mountain.'], frase: 'She’s climbed a mountain.', porque: '<b>She’s</b> y el participio.' },
    { id: 'x4', punto: 'experiencia', tipo: 'elegir', es: 'Fui a Brasil una vez, no importa cuándo.', q: '', ops: ['I’ve been to Brazil once.', 'I have went to Brazil once.', 'I’ve go to Brazil once.'], ok: ['I’ve been to Brazil once.'], frase: 'I’ve been to Brazil once.', porque: 'Sin fecha: present perfect.' },
    { id: 'x5', punto: 'experiencia', tipo: 'escribir', es: 'Estuve en Mendoza tres veces.', q: 'I’ve been to Mendoza three ___.', ok: ['times'], errs: { time: 'Son tres: <b>times</b>.' }, frase: 'I’ve been to Mendoza three times.', porque: '<b>Three times</b>.' },
    { id: 'x6', punto: 'experiencia', tipo: 'elegir', es: '¿Cuándo va el present perfect?', q: '', ops: ['Para una experiencia, sin decir cuándo.', 'Para algo con fecha, como «ayer».', 'Para algo que pasa ahora.'], ok: ['Para una experiencia, sin decir cuándo.'], frase: 'I’ve been to London.', porque: 'Con fecha va el pasado simple.' },

    { id: 'n1', punto: 'never', tipo: 'elegir', es: 'Nunca volé en avión.', q: '', ops: ['I’ve never flown.', 'I haven’t never flown.', 'I never have flown.'], ok: ['I’ve never flown.'], frase: 'I’ve never flown.', porque: '<b>Never</b> ya es negativo.' },
    { id: 'n2', punto: 'never', tipo: 'escribir', es: 'No vi esa película.', q: 'I ___ seen that film.', ok: ['haven’t', 'have not'], errs: { 'hasn’t': 'Con <b>I</b> va <b>haven’t</b>.', 'didn’t': 'Con el participio <b>seen</b>, <b>haven’t</b>.' }, casi: { "have'nt": 'Casi: el apóstrofo va donde falta la o, <b>haven’t</b>.' }, frase: 'I haven’t seen that film.', porque: '<b>Haven’t</b> y el participio.' },
    { id: 'n3', punto: 'never', tipo: 'ordenar', es: 'Él nunca comió sushi.', ok: ['He’s never eaten sushi.'], frase: 'He’s never eaten sushi.', porque: '<b>Never</b> entre <b>has</b> y el participio.' },
    { id: 'n4', punto: 'never', tipo: 'escribir', es: 'Ella no conoce a mis padres.', q: 'She ___ met my parents.', ok: ['hasn’t', 'has not'], errs: { 'haven’t': 'Con <b>she</b> va <b>hasn’t</b>.', 'doesn’t': 'Con el participio <b>met</b>, <b>hasn’t</b>.' }, frase: 'She hasn’t met my parents.', porque: '<b>She hasn’t</b>.' },
    { id: 'n5', punto: 'never', tipo: 'elegir', es: 'Nunca ganamos nada.', q: 'We’ve ___ won anything.', ops: ['never', 'ever', 'not never'], ok: ['never'], frase: 'We’ve never won anything.', porque: '«Nunca» es <b>never</b>.' },
    { id: 'n6', punto: 'never', tipo: 'elegir', es: '¿Dónde va «never»?', q: '', ops: ['entre have y el participio', 'al final de la frase', 'antes de have'], ok: ['entre have y el participio'], frase: 'I’ve never flown.', porque: '<b>I’ve never flown</b>.' },

    { id: 'e1', punto: 'ever', tipo: 'elegir', es: '¿Alguna vez fuiste a París?', q: '', ops: ['Have you ever been to Paris?', 'Did you ever been to Paris?', 'Have you never been to Paris?'], ok: ['Have you ever been to Paris?'], frase: 'Have you ever been to Paris?', porque: '<b>Have you ever</b> y el participio.' },
    { id: 'e2', punto: 'ever', tipo: 'escribir', es: '¿Ella ganó algún premio alguna vez?', q: '___ she ever won a prize?', ok: ['Has'], errs: { Have: 'Con <b>she</b> va <b>Has</b>.', Did: 'Con el participio <b>won</b>, <b>Has</b>.', Is: 'Se pregunta con <b>Has</b>.' }, frase: 'Has she ever won a prize?', porque: '<b>Has</b>, <b>she</b>, <b>ever</b>.' },
    { id: 'e3', punto: 'ever', tipo: 'ordenar', es: '¿Alguna vez comiste empanadas?', ok: ['Have you ever eaten empanadas?'], frase: 'Have you ever eaten empanadas?', porque: '<b>Ever</b> antes del participio.' },
    { id: 'e4', punto: 'ever', tipo: 'elegir', es: '¿Alguna vez fuiste a Chile? Sí.', q: 'Have you ever been to Chile? ___', ops: ['Yes, I have.', 'Yes, I did.', 'Yes, I have been.'], ok: ['Yes, I have.'], frase: 'Have you ever been to Chile? Yes, I have.', porque: 'Se contesta con <b>have</b>, sin repetir el participio.' },
    { id: 'e5', punto: 'ever', tipo: 'escribir', es: '¿Conocieron a alguien famoso? No.', q: 'Have they ever met a famous person? No, they ___.', ok: ['haven’t', 'have not'], errs: { 'didn’t': 'La pregunta es con <b>have</b>: <b>haven’t</b>.', 'hasn’t': 'Con <b>they</b> va <b>haven’t</b>.' }, frase: 'Have they ever met a famous person? No, they haven’t.', porque: '<b>No, they haven’t</b>.' },
    { id: 'e6', punto: 'ever', tipo: 'elegir', es: '¿Qué quiere decir «ever» en una pregunta?', q: '', ops: ['alguna vez', 'nunca', 'siempre'], ok: ['alguna vez'], frase: 'Have you ever flown?', porque: '<b>Ever</b>: alguna vez.' },

    { id: 'b1', punto: 'beengone', tipo: 'elegir', es: 'Ana se fue a Roma y sigue allá.', q: 'Ana has ___ to Rome.', ops: ['gone', 'been', 'went'], ok: ['gone'], frase: 'Ana has gone to Rome.', porque: 'Sigue allá: <b>gone</b>.' },
    { id: 'b2', punto: 'beengone', tipo: 'elegir', es: 'Ana conoce Roma: fue y volvió.', q: 'Ana has ___ to Rome.', ops: ['been', 'gone', 'was'], ok: ['been'], frase: 'Ana has been to Rome.', porque: 'Fue y volvió: <b>been</b>.' },
    { id: 'b3', punto: 'beengone', tipo: 'ordenar', es: '¿Dónde está Leo? Se fue al banco.', ok: ['Where’s Leo? He’s gone to the bank.'], frase: 'Where’s Leo? He’s gone to the bank.', porque: 'No está: <b>gone</b>.' },
    { id: 'b4', punto: 'beengone', tipo: 'escribir', es: 'Papá no está: se fue al súper.', q: 'Dad isn’t here. He’s ___ to the supermarket.', ok: ['gone'], errs: { been: 'Si no está, <b>gone</b>.', went: 'Después de <b>he’s</b>, el participio: <b>gone</b>.' }, frase: 'Dad isn’t here. He’s gone to the supermarket.', porque: 'Sigue allá: <b>gone</b>.' },
    { id: 'b5', punto: 'beengone', tipo: 'escribir', es: 'Estuve en Brasil y me encantó.', q: 'I’ve ___ to Brazil and I loved it.', ok: ['been'], errs: { gone: 'Si ya volviste, <b>been</b>.', went: 'Después de <b>I’ve</b>, el participio.' }, frase: 'I’ve been to Brazil and I loved it.', porque: 'Volviste: <b>been</b>.' },
    { id: 'b6', punto: 'beengone', tipo: 'elegir', es: '«They’ve gone to Peru.» ¿Dónde están?', q: '', ops: ['En Perú.', 'En su casa.', 'No se sabe.'], ok: ['En Perú.'], frase: 'They’ve gone to Peru.', porque: '<b>Gone</b>: se fueron y siguen allá.' },

    { id: 'p1', punto: 'participio', tipo: 'elegir', es: 'Vi esa película.', q: 'I have ___ that film.', ops: ['seen', 'saw', 'see'], ok: ['seen'], frase: 'I have seen that film.', porque: 'Participio de <b>see</b>: <b>seen</b>.' },
    { id: 'p2', punto: 'participio', tipo: 'escribir', es: 'Ya comieron acá.', q: 'They’ve ___ here before.', ok: ['eaten'], errs: { ate: '<b>Ate</b> es pasado. Va el participio: <b>eaten</b>.', eated: '<b>Eat</b> es irregular: <b>eaten</b>.', eat: 'Después de <b>have</b>, el participio.' }, frase: 'They’ve eaten here before.', porque: '<b>Eat, ate, eaten</b>.' },
    { id: 'p3', punto: 'participio', tipo: 'ordenar', es: '¿Alguna vez jugaste al golf?', ok: ['Have you ever played golf?'], frase: 'Have you ever played golf?', porque: 'Regular: el participio es igual al pasado.' },
    { id: 'p4', punto: 'participio', tipo: 'escribir', es: '¿Alguna vez volaste en helicóptero?', q: 'Have you ever ___ in a helicopter?', ok: ['flown'], errs: { flew: '<b>Flew</b> es pasado: <b>flown</b>.', flied: '<b>Fly</b> es irregular: <b>flown</b>.', fly: 'Después de <b>have</b>, el participio.' }, frase: 'Have you ever flown in a helicopter?', porque: '<b>Fly, flew, flown</b>.' },
    { id: 'p5', punto: 'participio', tipo: 'elegir', es: '¿Cuál es el participio de «meet»?', q: '', ops: ['met', 'meeted', 'meet'], ok: ['met'], frase: 'met', porque: '<b>Meet, met, met</b>.' },
    { id: 'p6', punto: 'participio', tipo: 'escribir', es: 'Ella ganó dos premios.', q: 'She’s ___ two prizes.', ok: ['won'], errs: { winned: '<b>Win</b> es irregular: <b>won</b>.', win: 'Después de <b>has</b>, el participio: <b>won</b>.' }, frase: 'She’s won two prizes.', porque: '<b>Win, won, won</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá dos lugares donde estuviste.', modelo: 'I’ve been to Córdoba and I’ve been to Uruguay twice.', trad: 'Estuve en Córdoba y fui dos veces a Uruguay.', mirar: ['Been to, no went to.', 'Sin fecha.'] },
    { id: 'w2', es: 'Contá algo que nunca hiciste.', modelo: 'I’ve never eaten sushi.', trad: 'Nunca comí sushi.', mirar: ['Never sin not.', 'El participio.'] },
    { id: 'w3', es: 'Hacé una pregunta con ever a alguien.', modelo: 'Have you ever met a famous person?', trad: '¿Alguna vez conociste a alguien famoso?', mirar: ['Ever antes del participio.'] },
  ],
  pron: `a:a ana:ána and:and anything:énizing bank:bank been:bin before:bifór brazil:brasíl but:bat chile:chíli climbed:kláimd córdoba:córdoba dad:dad eat:íit eaten:íiten empanadas:empanádas europe:iúrop ever:éver famous:féimos film:film flown:flóun
fly:flái food:fud go:góu golf:golf gone:gon has:jas hasn't:jásnt have:jav haven't:jávnt he:ji he's:jis helicopter:jélikopter here:jíer i:ái i've:áiv in:in isn't:íssent it:it leo:líou london:lándon lot:lot loved:lavd loves:lavs lucky:láki
machu:máchu mate:máte meet:míit mendoza:mendóza met:met month:manz mountain:máunten my:mái never:néver new:niu no:nóu of:ov once:uáns parents:pérents paris:páris person:pérson peru:perú picchu:píchu played:pléid prize:práis prizes:práisis
rome:róum see:síi seen:síin she:shi she's:shis sister:síster snow:snóu spain:spéin supermarket:súpermarket sushi:súshi tennis:ténis that:dat the:de they:déi they've:déiv this:dis three:zri times:táims to:tu travelling:trávelin tried:tráid
twice:tuáis two:tu uruguay:iúrugüai visited:vísitid we've:uív where's:uérs won:uán yes:ies you:iu you've:iúv`,
};
