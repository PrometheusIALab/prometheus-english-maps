// Clase «past continuous». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B1-05 (oskarko, CC BY 4.0).
export default {
  id: 'B1-05',
  titulo: 'Past continuous: estaba haciendo', corto: 'was / were + -ing',
  bajada: 'Vas a poder contar qué estabas haciendo en un momento del pasado y qué te interrumpió.',
  centro: { en: 'I was cooking when the phone rang.', es: 'Estaba cocinando cuando sonó el teléfono.', texto: 'El <b>past continuous</b> es <b>was</b> o <b>were</b> más el verbo con <b>-ing</b>. Cuenta una acción <b>en progreso</b> en un momento del pasado: «estaba haciendo».' },
  ramas: [
    {
      punto: 'forma', titulo: 'Cómo se forma', resumen: 'was / were + -ing',
      texto: ['Con <b>I</b>, <b>he</b>, <b>she</b> e <b>it</b> va <b>was</b>; con <b>you</b>, <b>we</b> y <b>they</b>, <b>were</b>. Después, el verbo con <b>-ing</b>: <b>I was working</b>.', 'Las reglas del <b>-ing</b> son las del presente continuo: <b>make</b> → <b>making</b>, <b>run</b> → <b>running</b>.'],
      cabezas: ['Persona', 'Va', 'Español'],
      tabla: [['I', 'was', 'yo'], ['he, she, it', 'was', 'él, ella'], ['you', 'were', 'vos, ustedes'], ['we, they', 'were', 'nosotros, ellos']],
      frases: [['I was working.', 'Estaba trabajando.'], ['They were playing football.', 'Estaban jugando al fútbol.'], ['It was raining.', 'Estaba lloviendo.']],
      error: ['I was cook dinner.', 'I was cooking dinner.'],
      guiada: { es: 'Estábamos mirando una película.', q: 'We ___ watching a film.', frase: 'We were watching a film.', ok: 'were', ops: { was: 'Con <b>we</b> va <b>were</b>.', were: '<b>We were</b> y el verbo con -ing.', are: 'Es pasado: <b>were</b>.' } },
    },
    {
      punto: 'negpreg', titulo: 'Negar y preguntar', resumen: 'wasn’t, Were you…?',
      texto: ['Para negar: <b>wasn’t</b> o <b>weren’t</b> y el verbo con -ing: <b>She wasn’t listening</b>.', 'Para preguntar se adelanta <b>was</b> o <b>were</b>: <b>Were you sleeping?</b> Se contesta <b>Yes, I was.</b> / <b>No, they weren’t.</b>'],
      frases: [['She wasn’t listening.', 'Ella no estaba escuchando.'], ['Were you sleeping? No, I wasn’t.', '¿Estabas durmiendo? No.'], ['What were they doing?', '¿Qué estaban haciendo?']],
      error: ['Did you sleeping?', 'Were you sleeping?'],
      guiada: { es: '¿Estaban trabajando?', q: '___ they working?', frase: 'Were they working?', ok: 'Were', ops: { Did: 'Con -ing se pregunta con <b>Were</b>.', Were: '<b>Were</b>, <b>they</b> y el verbo con -ing.', Was: 'Con <b>they</b> va <b>Were</b>.' } },
    },
    {
      punto: 'momento', titulo: 'En un momento', resumen: 'At eight I was having dinner',
      texto: ['Sirve para decir qué estaba pasando <b>en un momento</b> del pasado: <b>At eight o’clock I was having dinner</b>.', 'La pregunta típica es <b>What were you doing at…?</b> (¿qué estabas haciendo a las…?).'],
      frases: [['At eight o’clock I was having dinner.', 'A las ocho estaba cenando.'], ['What were you doing at ten last night?', '¿Qué estabas haciendo anoche a las diez?'], ['This time last year we were living in Córdoba.', 'Hace un año a esta altura vivíamos en Córdoba.']],
      error: ['At eight o’clock I was have dinner.', 'At eight o’clock I was having dinner.'],
      guiada: { es: '¿Qué estabas haciendo a las nueve?', q: 'What ___ you doing at nine?', frase: 'What were you doing at nine?', ok: 'were', ops: { did: 'Con <b>doing</b> va <b>were</b>.', were: '<b>What were you doing…?</b>', are: 'Es pasado: <b>were</b>.' } },
    },
    {
      punto: 'interrumpe', titulo: 'Una acción interrumpe a otra', resumen: 'I was cooking when…',
      texto: ['La acción <b>larga</b>, que estaba en curso, va en past continuous. La <b>corta</b>, que la interrumpe, en pasado simple.', '<b>I was cooking when the phone rang</b>: estaba cocinando (larga) cuando sonó el teléfono (corta).'],
      frases: [['I was cooking when the phone rang.', 'Estaba cocinando cuando sonó el teléfono.'], ['She was driving when she saw the accident.', 'Iba manejando cuando vio el accidente.'], ['We were having lunch when the lights went out.', 'Estábamos almorzando cuando se cortó la luz.']],
      error: ['I cooked when the phone was ringing.', 'I was cooking when the phone rang.'],
      guiada: { es: 'Estaba durmiendo cuando llegaste.', q: 'I was sleeping when you ___.', frase: 'I was sleeping when you arrived.', ok: 'arrived', ops: { 'were arriving': 'Llegar es la acción corta: pasado simple, <b>arrived</b>.', arrived: 'La corta, que interrumpe: <b>arrived</b>.', arrive: 'Es pasado: <b>arrived</b>.' } },
    },
    {
      punto: 'while', titulo: 'When o while', resumen: 'when + corta, while + larga',
      texto: ['<b>When</b> suele ir con la acción corta, en pasado simple: <b>…when the phone rang</b>.', '<b>While</b> (mientras) va con la acción larga, en past continuous: <b>While I was cooking, the phone rang.</b>'],
      frases: [['While I was cooking, the phone rang.', 'Mientras cocinaba, sonó el teléfono.'], ['Mum called while I was driving.', 'Mamá llamó mientras yo manejaba.'], ['I fell asleep while I was watching TV.', 'Me quedé dormido mientras miraba la tele.']],
      error: ['While the phone rang, I was cooking.', 'While I was cooking, the phone rang.'],
      guiada: { es: 'Mamá llamó mientras yo manejaba.', q: 'Mum called ___ I was driving.', frase: 'Mum called while I was driving.', ok: 'while', ops: { while: '<b>While</b> con la acción larga.', during: '<b>During</b> va con un sustantivo: <b>during the trip</b>. Con una frase, <b>while</b>.', for: '«Mientras» es <b>while</b>.' } },
    },
    {
      punto: 'historia', titulo: 'Para contar historias', resumen: 'It was raining…',
      texto: ['Al contar una historia, el past continuous pinta el <b>fondo</b> de la escena: <b>It was raining and people were running.</b> Después, el pasado simple cuenta lo que pasó.', 'Los verbos de estado (<b>know</b>, <b>want</b>, <b>like</b>, <b>need</b>) no van con -ing: <b>I knew</b>, no <b>I was knowing</b>.'],
      frases: [['It was raining and people were running.', 'Llovía y la gente corría.'], ['The sun was shining and the birds were singing.', 'Brillaba el sol y cantaban los pájaros.'], ['I knew the answer.', 'Sabía la respuesta.']],
      error: ['I was knowing the answer.', 'I knew the answer.'],
      guiada: { es: 'Quería un café.', q: 'I ___ a coffee.', frase: 'I wanted a coffee.', ok: 'wanted', ops: { 'was wanting': '<b>Want</b> es un verbo de estado: sin -ing.', wanted: 'Verbo de estado: pasado simple.', want: 'Es pasado: <b>wanted</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'El corte de luz', texto: 'Pau le cuenta a Seba qué pasó anoche en su edificio.',
    lineas: [
      ['Seba', 'What were you doing at nine last night?', '¿Qué estabas haciendo anoche a las nueve?', 'momento'],
      ['Pau', 'I was cooking dinner when the lights went out.', 'Estaba cocinando cuando se cortó la luz.', 'interrumpe'],
      ['Seba', 'Oh no! Were your kids sleeping?', '¡Uy! ¿Tus hijos estaban durmiendo?', 'negpreg'],
      ['Pau', 'No, they were playing in their room.', 'No, estaban jugando en su cuarto.', 'forma'],
      ['Pau', 'It was raining and the street was very dark.', 'Llovía y la calle estaba muy oscura.', 'historia'],
      ['Pau', 'While I was looking for candles, the lights came back!', '¡Mientras buscaba velas, volvió la luz!', 'while'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'f1', punto: 'forma', tipo: 'elegir', es: 'Estaba trabajando.', q: 'I ___ working.', ops: ['was', 'were', 'am'], ok: ['was'], frase: 'I was working.', porque: 'Con <b>I</b>: <b>was</b>.' },
    { id: 'f2', punto: 'forma', tipo: 'escribir', es: 'Estaban jugando al fútbol.', q: 'They were ___ football.', ok: ['playing'], errs: { play: 'Después de <b>were</b>, el verbo con -ing.', played: 'Va con -ing: <b>playing</b>.' }, frase: 'They were playing football.', porque: '<b>Were playing</b>.' },
    { id: 'f3', punto: 'forma', tipo: 'ordenar', es: 'Estaba lloviendo.', ok: ['It was raining.'], frase: 'It was raining.', porque: '<b>It was</b> y -ing.' },
    { id: 'f4', punto: 'forma', tipo: 'elegir', es: 'Estaba cocinando la cena.', q: '', ops: ['I was cooking dinner.', 'I was cook dinner.', 'I were cooking dinner.'], ok: ['I was cooking dinner.'], frase: 'I was cooking dinner.', porque: '<b>Was</b> y el verbo con -ing.' },
    { id: 'f5', punto: 'forma', tipo: 'escribir', es: 'Estábamos mirando una película.', q: 'We ___ watching a film.', ok: ['were'], errs: { was: 'Con <b>we</b> va <b>were</b>.', are: 'Es pasado: <b>were</b>.' }, frase: 'We were watching a film.', porque: '<b>We were</b>.' },
    { id: 'f6', punto: 'forma', tipo: 'escribir', es: 'Él estaba corriendo.', q: 'He was ___.', ok: ['running'], errs: { runing: 'Con <b>run</b> se dobla la n: <b>running</b>.', run: 'Va con -ing.' }, frase: 'He was running.', porque: '<b>Run</b> → <b>running</b>.' },

    { id: 'n1', punto: 'negpreg', tipo: 'elegir', es: 'Ella no estaba escuchando.', q: 'She ___ listening.', ops: ['wasn’t', 'weren’t', 'didn’t'], ok: ['wasn’t'], frase: 'She wasn’t listening.', porque: 'Con <b>she</b>: <b>wasn’t</b>.' },
    { id: 'n2', punto: 'negpreg', tipo: 'escribir', es: '¿Estabas durmiendo?', q: '___ you sleeping?', ok: ['Were'], errs: { Was: 'Con <b>you</b> va <b>Were</b>.', Did: 'Con -ing se pregunta con <b>Were</b>.' }, frase: 'Were you sleeping?', porque: '<b>Were you</b> y -ing.' },
    { id: 'n3', punto: 'negpreg', tipo: 'ordenar', es: '¿Qué estaban haciendo?', ok: ['What were they doing?'], frase: 'What were they doing?', porque: '<b>What were they</b> y -ing.' },
    { id: 'n4', punto: 'negpreg', tipo: 'escribir', es: 'No estábamos hablando de vos.', q: 'We ___ talking about you.', ok: ['weren’t', 'were not'], errs: { 'wasn’t': 'Con <b>we</b> va <b>weren’t</b>.', 'didn’t': 'Con -ing va <b>weren’t</b>.' }, frase: 'We weren’t talking about you.', porque: '<b>We weren’t</b>.' },
    { id: 'n5', punto: 'negpreg', tipo: 'elegir', es: '¿Estabas durmiendo? No.', q: 'Were you sleeping? ___', ops: ['No, I wasn’t.', 'No, I didn’t.', 'No, I weren’t.'], ok: ['No, I wasn’t.'], frase: 'Were you sleeping? No, I wasn’t.', porque: 'Con <b>I</b>: <b>wasn’t</b>.' },
    { id: 'n6', punto: 'negpreg', tipo: 'elegir', es: '¿Estaban trabajando? Sí.', q: 'Were they working? ___', ops: ['Yes, they were.', 'Yes, they was.', 'Yes, they did.'], ok: ['Yes, they were.'], frase: 'Were they working? Yes, they were.', porque: 'Con <b>they</b>: <b>were</b>.' },

    { id: 'm1', punto: 'momento', tipo: 'elegir', es: 'A las ocho estaba cenando.', q: 'At eight o’clock I ___ dinner.', ops: ['was having', 'were having', 'am having'], ok: ['was having'], frase: 'At eight o’clock I was having dinner.', porque: 'En curso en ese momento.' },
    { id: 'm2', punto: 'momento', tipo: 'escribir', es: '¿Qué estabas haciendo anoche a las diez?', q: 'What were you ___ at ten last night?', ok: ['doing'], errs: { do: 'Va con -ing: <b>doing</b>.', did: 'Va con -ing: <b>doing</b>.' }, frase: 'What were you doing at ten last night?', porque: '<b>What were you doing</b>.' },
    { id: 'm3', punto: 'momento', tipo: 'ordenar', es: 'Hace un año a esta altura vivíamos en Córdoba.', ok: ['This time last year we were living in Córdoba.'], frase: 'This time last year we were living in Córdoba.', porque: 'En ese momento: past continuous.' },
    { id: 'm4', punto: 'momento', tipo: 'escribir', es: 'A las seis ella estaba estudiando.', q: 'At six she ___ studying.', ok: ['was'], errs: { were: 'Con <b>she</b> va <b>was</b>.', is: 'Es pasado: <b>was</b>.' }, frase: 'At six she was studying.', porque: '<b>She was</b>.' },
    { id: 'm5', punto: 'momento', tipo: 'elegir', es: '¿Qué estabas haciendo a las nueve?', q: '', ops: ['What were you doing at nine?', 'What did you doing at nine?', 'What you were doing at nine?'], ok: ['What were you doing at nine?'], frase: 'What were you doing at nine?', porque: '<b>Were</b> antes de <b>you</b>.' },
    { id: 'm6', punto: 'momento', tipo: 'elegir', es: 'Ayer a las tres los chicos estaban nadando.', q: 'At three yesterday the kids ___.', ops: ['were swimming', 'was swimming', 'swimming'], ok: ['were swimming'], frase: 'At three yesterday the kids were swimming.', porque: 'Plural: <b>were</b>.' },

    { id: 'i1', punto: 'interrumpe', tipo: 'elegir', es: 'Estaba cocinando cuando sonó el teléfono.', q: '', ops: ['I was cooking when the phone rang.', 'I cooked when the phone was ringing.', 'I was cooking when the phone was ring.'], ok: ['I was cooking when the phone rang.'], frase: 'I was cooking when the phone rang.', porque: 'Larga en continuous, corta en simple.' },
    { id: 'i2', punto: 'interrumpe', tipo: 'escribir', es: 'Estaba durmiendo cuando llegaste.', q: 'I was sleeping when you ___.', ok: ['arrived', 'came', 'got here', 'got home'], errs: { arrive: 'Es pasado: <b>arrived</b>.', 'were arriving': 'Llegar interrumpe: pasado simple.' }, frase: 'I was sleeping when you arrived.', porque: 'La corta: pasado simple.' },
    { id: 'i3', punto: 'interrumpe', tipo: 'ordenar', es: 'Iba manejando cuando vio el accidente.', ok: ['She was driving when she saw the accident.'], frase: 'She was driving when she saw the accident.', porque: '<b>Was driving</b> y <b>saw</b>.' },
    { id: 'i4', punto: 'interrumpe', tipo: 'escribir', es: 'Estábamos almorzando cuando se cortó la luz.', q: 'We ___ having lunch when the lights went out.', ok: ['were'], errs: { was: 'Con <b>we</b> va <b>were</b>.' }, frase: 'We were having lunch when the lights went out.', porque: 'La larga: <b>were having</b>.' },
    { id: 'i5', punto: 'interrumpe', tipo: 'elegir', es: 'Él se cayó mientras corría.', q: 'He ___ while he was running.', ops: ['fell', 'was falling', 'falls'], ok: ['fell'], frase: 'He fell while he was running.', porque: 'Caerse es la corta: <b>fell</b>.' },
    { id: 'i6', punto: 'interrumpe', tipo: 'elegir', es: '¿Qué tiempo va en la acción que interrumpe?', q: '', ops: ['pasado simple', 'past continuous', 'present perfect'], ok: ['pasado simple'], frase: 'when the phone rang', porque: 'La corta va en pasado simple.' },

    { id: 'w4', punto: 'while', tipo: 'elegir', es: 'Mamá llamó mientras yo manejaba.', q: 'Mum called ___ I was driving.', ops: ['while', 'during', 'for'], ok: ['while'], frase: 'Mum called while I was driving.', porque: '<b>While</b> con la acción larga.' },
    { id: 'w5', punto: 'while', tipo: 'escribir', es: 'Mientras cocinaba, sonó el teléfono.', q: '___ I was cooking, the phone rang.', ok: ['While', 'When'], errs: { During: '<b>During</b> va con un sustantivo. Con una frase, <b>While</b>.' }, frase: 'While I was cooking, the phone rang.', porque: '<b>While</b> y la acción larga.' },
    { id: 'w6', punto: 'while', tipo: 'ordenar', es: 'Me quedé dormido mientras miraba la tele.', ok: ['I fell asleep while I was watching TV.'], frase: 'I fell asleep while I was watching TV.', porque: '<b>While</b> y past continuous.' },
    { id: 'w7', punto: 'while', tipo: 'elegir', es: 'Mientras cocinaba, sonó el teléfono. ¿Cuál está bien armada?', q: '', ops: ['While I was cooking, the phone rang.', 'While the phone rang, I was cooking.', 'During I was cooking, the phone rang.'], ok: ['While I was cooking, the phone rang.'], frase: 'While I was cooking, the phone rang.', porque: '<b>While</b> va con la acción larga.' },
    { id: 'w8', punto: 'while', tipo: 'escribir', es: 'Conocí a Juan durante el viaje.', q: 'I met Juan ___ the trip.', ok: ['during', 'on'], errs: { while: '<b>The trip</b> es un sustantivo: <b>during</b>.' }, frase: 'I met Juan during the trip.', porque: 'Con sustantivo: <b>during</b>.' },
    { id: 'w9', punto: 'while', tipo: 'elegir', es: 'Sonó el timbre cuando me estaba bañando.', q: 'The doorbell rang ___ I was having a shower.', ops: ['while', 'during', 'since'], ok: ['while'], frase: 'The doorbell rang while I was having a shower.', porque: '<b>While</b> con la acción larga.' },

    { id: 'h1', punto: 'historia', tipo: 'elegir', es: 'Llovía y la gente corría.', q: '', ops: ['It was raining and people were running.', 'It rained and people were run.', 'It was rain and people were running.'], ok: ['It was raining and people were running.'], frase: 'It was raining and people were running.', porque: 'El fondo de la escena: past continuous.' },
    { id: 'h2', punto: 'historia', tipo: 'escribir', es: 'Brillaba el sol.', q: 'The sun was ___.', ok: ['shining'], errs: { shineing: 'La e se va: <b>shining</b>.', shine: 'Va con -ing.' }, frase: 'The sun was shining.', porque: '<b>Shine</b> → <b>shining</b>.' },
    { id: 'h3', punto: 'historia', tipo: 'ordenar', es: 'Sabía la respuesta.', ok: ['I knew the answer.'], frase: 'I knew the answer.', porque: '<b>Know</b> es de estado: sin -ing.' },
    { id: 'h4', punto: 'historia', tipo: 'elegir', es: 'Quería un café.', q: 'I ___ a coffee.', ops: ['wanted', 'was wanting', 'want'], ok: ['wanted'], frase: 'I wanted a coffee.', porque: '<b>Want</b>: verbo de estado.' },
    { id: 'h5', punto: 'historia', tipo: 'escribir', es: 'Necesitábamos ayuda.', q: 'We ___ help.', ok: ['needed'], errs: { 'were needing': '<b>Need</b> es un verbo de estado: <b>needed</b>.', need: 'Es pasado: <b>needed</b>.' }, frase: 'We needed help.', porque: 'Verbo de estado: pasado simple.' },
    { id: 'h6', punto: 'historia', tipo: 'elegir', es: '¿Para qué sirve el past continuous en una historia?', q: '', ops: ['Para describir el fondo de la escena.', 'Para decir qué pasó al final.', 'Para dar una orden.'], ok: ['Para describir el fondo de la escena.'], frase: 'It was raining.', porque: 'Lo que pasaba alrededor.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá qué estabas haciendo ayer a las ocho de la noche.', modelo: 'At eight o’clock last night I was watching a series.', trad: 'Ayer a las ocho de la noche estaba mirando una serie.', mirar: ['Was o were y -ing.'] },
    { id: 'w2', es: 'Contá algo que te interrumpió.', modelo: 'I was having a shower when my boss called.', trad: 'Me estaba bañando cuando llamó mi jefe.', mirar: ['Larga: past continuous.', 'Corta: pasado simple.'] },
    { id: 'w3', es: 'Empezá una historia describiendo la escena.', modelo: 'It was a cold night. It was raining and I was walking home.', trad: 'Era una noche fría. Llovía y yo volvía caminando a casa.', mirar: ['El fondo con -ing.'] },
  ],
  pron: `a:a about:abáut accident:áksident and:and answer:ánser arrived:aráivd asleep:aslíip at:at back:bak birds:berds boss:bos called:cold came:kéim candles:kándels coffee:cófi cold:cóuld cooking:cúking córdoba:córdoba dark:dark dinner:díner
doing:dúing doorbell:dórbel driving:dráiving during:diúring eight:éit fell:fel film:film football:fútbol for:for having:jáving he:ji help:jelp home:jóum i:ái in:in it:it juan:juán kids:kids knew:niu last:last lights:láits listening:lísening
living:líving looking:lúkin lunch:lanch met:met mum:mam my:mái needed:níidid night:náit nine:náin no:nóu o'clock:oklók oh:óu out:áut people:píipol phone:fóun playing:pléing raining:réining rang:rang room:rum running:ráning saw:so series:síriis
she:shi shining:sháinin shower:sháuer singing:sínguing six:siks sleeping:slíiping street:stríit studying:stádiing sun:san swimming:suíming talking:tókin ten:ten the:de their:der they:déi this:dis three:zri time:táim trip:trip tv:tiví
very:véri walking:uóking wanted:uóntid was:uós wasn't:uósent watching:uóching we:ui went:uént were:uér weren't:uérent what:uát when:uén while:uáil working:uérking year:íer yes:ies yesterday:iésterdei you:iu your:ior`,
};
