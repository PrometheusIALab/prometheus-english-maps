// Clase «present simple o continuous». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A2-10 (oskarko, CC BY 4.0).
export default {
  id: 'A2-10',
  titulo: 'I work o I’m working: los dos presentes', corto: 'simple o continuous',
  bajada: 'Vas a poder elegir entre lo que hacés siempre y lo que estás haciendo ahora.',
  centro: { en: 'I usually work at the office, but today I’m working from home.', es: 'Normalmente trabajo en la oficina, pero hoy estoy trabajando desde casa.', texto: 'El <b>present simple</b> cuenta lo de siempre: rutinas, gustos y verdades. El <b>present continuous</b> cuenta lo que pasa ahora o solo por estos días.' },
  ramas: [
    {
      punto: 'siempre', titulo: 'Lo de siempre', resumen: 'I work, she works',
      texto: ['El present simple es para rutinas, gustos y cosas que son verdad: <b>I get up at seven</b>, <b>She likes coffee</b>, <b>Water boils at 100 degrees</b>.', 'Con <b>he</b>, <b>she</b> e <b>it</b> el verbo lleva -s. Se niega con <b>don’t</b> o <b>doesn’t</b> y se pregunta con <b>Do</b> o <b>Does</b>.'],
      frases: [['I get up at seven every day.', 'Me levanto a las siete todos los días.'], ['Lucía plays tennis on Saturdays.', 'Lucía juega al tenis los sábados.'], ['Cats don’t like water.', 'A los gatos no les gusta el agua.']],
      error: ['She work in a bank.', 'She works in a bank.'],
      guiada: { es: 'Mi hermano trabaja en un banco.', q: 'My brother ___ in a bank.', frase: 'My brother works in a bank.', ok: 'works', ops: { work: 'Con una persona, como <b>he</b>, se suma -s.', works: 'Es su trabajo de siempre: present simple, con -s.', 'is work': 'Falta -ing para el continuous, y acá va el simple: <b>works</b>.' } },
    },
    {
      punto: 'ahora', titulo: 'Lo que pasa ahora', resumen: 'I’m working',
      texto: ['El present continuous es para lo que está pasando mientras hablás: <b>The baby is sleeping</b>, <b>I’m cooking</b>.', 'Se arma con <b>am</b>, <b>is</b> o <b>are</b> y el verbo con <b>-ing</b>. Es un video en vivo.'],
      frases: [['Shh! The baby is sleeping.', '¡Shh! El bebé está durmiendo.'], ['Mario is doing his homework now.', 'Mario está haciendo la tarea ahora.'], ['Look! It’s raining.', '¡Mirá! Está lloviendo.']],
      error: ['I cooking now.', 'I’m cooking now.'],
      guiada: { es: '¿Qué estás mirando?', q: 'What ___ watching?', frase: 'What are you watching?', ok: 'are you', ops: { 'do you': 'Para lo de ahora va <b>are</b> y el verbo con -ing.', 'are you': 'Continuous: <b>are</b>, el sujeto y el verbo con -ing.', 'you are': 'En la pregunta, <b>are</b> va antes de <b>you</b>.' } },
    },
    {
      punto: 'pistas', titulo: 'Palabras que ayudan', resumen: 'Usually, now',
      texto: ['Con <b>always</b>, <b>usually</b>, <b>often</b>, <b>sometimes</b>, <b>never</b>, <b>every day</b> u <b>on Mondays</b> suele ir el simple.', 'Con <b>now</b>, <b>right now</b>, <b>at the moment</b>, <b>today</b>, <b>this week</b>, <b>Look!</b> o <b>Listen!</b> suele ir el continuous.'],
      cabezas: ['Simple', 'Continuous', 'Español'],
      tabla: [['always', 'now', 'siempre, ahora'], ['usually', 'today', 'casi siempre, hoy'], ['never', 'Look!', 'nunca, ¡mirá!']],
      frases: [['I usually walk to work.', 'Normalmente voy caminando al trabajo.'], ['Listen! Someone is singing.', '¡Escuchá! Alguien está cantando.'], ['She’s studying at the moment.', 'En este momento está estudiando.']],
      error: ['I’m always getting up at seven.', 'I always get up at seven.'],
      guiada: { es: 'En este momento estoy en una reunión.', q: 'I ___ a meeting at the moment.', frase: 'I’m having a meeting at the moment.', ok: '’m having', ops: { have: '<b>At the moment</b> pide el continuous: <b>I’m having</b>.', '’m having': '<b>At the moment</b>: continuous.', 'has': 'Con <b>I</b> no va <b>has</b>, y acá va el continuous.' } },
    },
    {
      punto: 'temporal', titulo: 'Siempre o solo estos días', resumen: 'I live, I’m living',
      texto: ['El simple sirve para lo permanente: <b>I live in Tucumán</b>. El continuous, para algo que dura un tiempo y va a terminar: <b>I’m living with my sister this month</b>.', 'Lo mismo con el trabajo: <b>I work in a bank</b>, pero <b>This week I’m working from home</b>.'],
      frases: [['I usually take the bus, but this week I’m driving.', 'Normalmente voy en colectivo, pero esta semana estoy yendo en auto.'], ['She lives in Salta.', 'Vive en Salta.'], ['He’s staying at a hotel this week.', 'Esta semana está parando en un hotel.']],
      error: ['This week I work from home.', 'This week I’m working from home.'],
      guiada: { es: 'Esta semana estoy durmiendo poco.', q: 'This week I ___ very little.', frase: 'This week I’m sleeping very little.', ok: '’m sleeping', ops: { sleep: 'Es algo de estos días: continuous.', '’m sleeping': 'Algo temporal, solo esta semana: continuous.', sleeping: 'Falta <b>am</b>: <b>I’m sleeping</b>.' } },
    },
    {
      punto: 'hacer', titulo: '¿Qué hacés?', resumen: 'What do you do?',
      texto: ['«¿Qué hacés?» se dice de dos maneras. <b>What are you doing?</b> es «¿qué estás haciendo ahora?».', '<b>What do you do?</b> es «¿a qué te dedicás?» o «¿qué hacés normalmente?»: <b>What do you do on Sundays?</b>'],
      frases: [['What are you doing? I’m cooking.', '¿Qué estás haciendo? Estoy cocinando.'], ['What do you do? I’m a nurse.', '¿A qué te dedicás? Soy enfermera.'], ['What do you do on Sundays?', '¿Qué hacés los domingos?']],
      error: ['What do you do now?', 'What are you doing now?'],
      guiada: { es: '¿A qué se dedica tu papá?', q: 'What ___ your dad do?', frase: 'What does your dad do?', ok: 'does', ops: { is: '<b>What is your dad doing?</b> sería «¿qué está haciendo ahora?».', does: 'Para el trabajo: <b>What does … do?</b>', do: 'Con <b>your dad</b>, como <b>he</b>, va <b>does</b>.' } },
    },
    {
      punto: 'estado', titulo: 'Verbos sin -ing', resumen: 'I want, I know',
      texto: ['Algunos verbos no son acciones sino estados: <b>like</b>, <b>love</b>, <b>hate</b>, <b>want</b>, <b>need</b>, <b>know</b>, <b>understand</b>, <b>remember</b>.', 'No suelen ir con -ing, aunque se hable de ahora: <b>I want a coffee now</b>, no <b>I’m wanting</b>.'],
      cabezas: ['Verbo', 'Otro', 'Español'],
      tabla: [['want', 'need', 'querer, necesitar'], ['know', 'understand', 'saber, entender'], ['like', 'hate', 'gustar, odiar']],
      frases: [['I like this song!', '¡Me gusta esta canción!'], ['Do you know the answer?', '¿Sabés la respuesta?'], ['I don’t understand this email.', 'No entiendo este mail.']],
      error: ['I’m wanting a coffee.', 'I want a coffee.'],
      guiada: { es: 'Ahora necesito ayuda.', q: 'I ___ help now.', frase: 'I need help now.', ok: 'need', ops: { '’m needing': '<b>Need</b> es un verbo de estado: sin -ing.', need: 'Verbo de estado: simple, aunque sea ahora.', needs: 'Con <b>I</b> va sin -s.' } },
    },
  ],
  dialogo: {
    titulo: 'Una llamada a la tarde', texto: 'La abuela llama a Nati.',
    lineas: [
      ['Abuela', 'Hi, Nati! What are you doing?', '¡Hola, Nati! ¿Qué estás haciendo?', 'ahora'],
      ['Nati', 'I’m working from home this week.', 'Esta semana estoy trabajando desde casa.', 'temporal'],
      ['Abuela', 'Don’t you work at the office?', '¿No trabajás en la oficina?', 'siempre'],
      ['Nati', 'I usually do, but the office is closed now.', 'Normalmente sí, pero ahora la oficina está cerrada.', 'pistas'],
      ['Abuela', 'And what does Pablo do these days?', '¿Y Pablo a qué se dedica ahora?', 'hacer'],
      ['Nati', 'He’s a teacher. He loves it!', 'Es profesor. ¡Le encanta!', 'estado'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 's1', punto: 'siempre', tipo: 'elegir', es: 'Ella toma café todas las mañanas.', q: 'She ___ coffee every morning.', ops: ['drinks', 'is drinking', 'drink'], ok: ['drinks'], frase: 'She drinks coffee every morning.', porque: 'Rutina: simple, con -s.' },
    { id: 's2', punto: 'siempre', tipo: 'escribir', es: 'No miro tele a la mañana.', q: 'I ___ watch TV in the morning.', ok: ['don’t', 'do not'], errs: { 'doesn’t': 'Con <b>I</b> va <b>don’t</b>.', 'am not': 'Para lo de siempre se niega con <b>don’t</b>.', 'not': 'Falta <b>do</b>: <b>don’t</b>.' }, casi: { "do'nt": 'Casi: el apóstrofo va donde falta la o, <b>don’t</b>.' }, frase: 'I don’t watch TV in the morning.', porque: 'Simple: <b>don’t</b> y el verbo.' },
    { id: 's3', punto: 'siempre', tipo: 'ordenar', es: 'Lucía juega al tenis los sábados.', ok: ['Lucía plays tennis on Saturdays.', 'On Saturdays Lucía plays tennis.'], frase: 'Lucía plays tennis on Saturdays.', porque: 'Rutina: <b>plays</b>.' },
    { id: 's4', punto: 'siempre', tipo: 'elegir', es: '¿Hablás francés?', q: '', ops: ['Do you speak French?', 'Are you speaking French?', 'You speak French?'], ok: ['Do you speak French?'], frase: 'Do you speak French?', porque: 'Algo que sabés siempre: <b>Do you speak…?</b>' },
    { id: 's5', punto: 'siempre', tipo: 'escribir', es: 'El agua hierve a 100 grados.', q: 'Water ___ at 100 degrees.', ok: ['boils'], errs: { boil: 'Con <b>water</b>, como <b>it</b>, va -s.', 'is boiling': 'Es una verdad de siempre: simple.' }, frase: 'Water boils at 100 degrees.', porque: 'Una verdad: present simple.' },
    { id: 's6', punto: 'siempre', tipo: 'elegir', es: '¿Tu jefe trabaja los sábados?', q: '___ your boss work on Saturdays?', ops: ['Does', 'Do', 'Is'], ok: ['Does'], frase: 'Does your boss work on Saturdays?', porque: '<b>Your boss</b> es <b>he</b> o <b>she</b>: <b>Does</b>.' },

    { id: 'a1', punto: 'ahora', tipo: 'elegir', es: 'El bebé está durmiendo.', q: 'The baby ___.', ops: ['is sleeping', 'sleeps', 'sleeping'], ok: ['is sleeping'], frase: 'The baby is sleeping.', porque: 'Ahora: <b>is</b> y -ing.' },
    { id: 'a2', punto: 'ahora', tipo: 'escribir', es: 'Estoy cocinando.', q: 'I’m ___.', ok: ['cooking'], errs: { cook: 'Después de <b>I’m</b> va el verbo con -ing.', cooked: 'Es ahora: <b>cooking</b>.', cooks: 'Va con -ing.' }, frase: 'I’m cooking.', porque: 'Continuous: <b>-ing</b>.' },
    { id: 'a3', punto: 'ahora', tipo: 'ordenar', es: 'Mario está haciendo la tarea.', ok: ['Mario is doing his homework.'], frase: 'Mario is doing his homework.', porque: '<b>Is doing</b>: lo hace ahora.' },
    { id: 'a4', punto: 'ahora', tipo: 'elegir', es: '¡Mirá! Está lloviendo.', q: 'Look! It ___.', ops: ['’s raining', 'rains', 'rain'], ok: ['’s raining'], frase: 'Look! It’s raining.', porque: '<b>Look!</b> muestra que pasa ahora.' },
    { id: 'a5', punto: 'ahora', tipo: 'escribir', es: 'No estamos mirando la tele.', q: 'We ___ watching TV.', ok: ['aren’t', 'are not'], errs: { 'don’t': 'En el continuous se niega con <b>be</b>: <b>aren’t</b>.', 'isn’t': '<b>We</b> va con <b>are</b>.', 'not': 'Falta <b>are</b>.' }, frase: 'We aren’t watching TV.', porque: '<b>Aren’t</b> y el verbo con -ing.' },
    { id: 'a6', punto: 'ahora', tipo: 'elegir', es: '¿Estás escuchando?', q: '', ops: ['Are you listening?', 'Do you listening?', 'Do you listen now?'], ok: ['Are you listening?'], frase: 'Are you listening?', porque: 'Ahora: <b>Are you</b> y -ing.' },

    { id: 'p1', punto: 'pistas', tipo: 'elegir', es: 'Normalmente camino al trabajo.', q: 'I usually ___ to work.', ops: ['walk', '’m walking', 'walking'], ok: ['walk'], frase: 'I usually walk to work.', porque: '<b>Usually</b>: simple.' },
    { id: 'p2', punto: 'pistas', tipo: 'escribir', es: 'En este momento está estudiando.', q: 'She’s ___ at the moment.', ok: ['studying'], errs: { studies: 'Ya hay <b>She’s</b>: va <b>studying</b>.', study: 'Con <b>She’s</b> va -ing.' }, casi: { studing: 'Casi: la y se queda antes de -ing, <b>studying</b>.' }, frase: 'She’s studying at the moment.', porque: '<b>At the moment</b>: continuous.' },
    { id: 'p3', punto: 'pistas', tipo: 'ordenar', es: '¡Escuchá! Alguien está cantando.', ok: ['Listen! Someone is singing.'], frase: 'Listen! Someone is singing.', porque: '<b>Listen!</b>: continuous.' },
    { id: 'p4', punto: 'pistas', tipo: 'elegir', es: 'Nunca como carne.', q: 'I never ___ meat.', ops: ['eat', '’m eating', 'eats'], ok: ['eat'], frase: 'I never eat meat.', porque: '<b>Never</b>: simple.' },
    { id: 'p5', punto: 'pistas', tipo: 'escribir', es: 'Ya mismo estoy saliendo.', q: 'I’m leaving right ___.', ok: ['now'], errs: { already: '<b>Already</b> es «ya» de algo hecho. «Ya mismo» es <b>right now</b>.', today: '<b>Today</b> es «hoy».' }, frase: 'I’m leaving right now.', porque: '«Ya mismo» es <b>right now</b>.' },
    { id: 'p6', punto: 'pistas', tipo: 'elegir', es: '¿Qué palabra va con el continuous?', q: '', ops: ['at the moment', 'every day', 'usually'], ok: ['at the moment'], frase: 'at the moment', porque: '<b>At the moment</b> es «en este momento».' },

    { id: 't1', punto: 'temporal', tipo: 'elegir', es: 'Vivo en Tucumán.', q: 'I ___ in Tucumán.', ops: ['live', '’m living', 'living'], ok: ['live'], frase: 'I live in Tucumán.', porque: 'Permanente: simple.' },
    { id: 't2', punto: 'temporal', tipo: 'escribir', es: 'Esta semana estoy trabajando desde casa.', q: 'This week I’m ___ from home.', ok: ['working'], errs: { work: 'Con <b>I’m</b> va -ing.', works: 'Va con -ing.' }, frase: 'This week I’m working from home.', porque: 'Temporal: continuous.' },
    { id: 't3', punto: 'temporal', tipo: 'ordenar', es: 'Él está parando en un hotel esta semana.', ok: ['He is staying at a hotel this week.', 'This week he is staying at a hotel.'], frase: 'He is staying at a hotel this week.', porque: 'Algo de estos días: <b>is staying</b>.' },
    { id: 't4', punto: 'temporal', tipo: 'elegir', es: 'Normalmente voy en colectivo, pero hoy voy caminando.', q: 'I usually take the bus, but today I ___.', ops: ['’m walking', 'walk', 'walks'], ok: ['’m walking'], frase: 'I usually take the bus, but today I’m walking.', porque: '<b>Today</b>, algo distinto de lo de siempre: continuous.' },
    { id: 't5', punto: 'temporal', tipo: 'escribir', es: 'Ella trabaja en un hospital.', q: 'She ___ in a hospital.', ok: ['works'], errs: { work: 'Con <b>she</b> va -s.', 'is working': 'Es su trabajo fijo: simple. <b>Is working</b> sería solo por un tiempo.' }, frase: 'She works in a hospital.', porque: 'Permanente: <b>works</b>.' },
    { id: 't6', punto: 'temporal', tipo: 'elegir', es: '¿Cuál es algo temporal?', q: '', ops: ['I’m living with my sister this month.', 'I live with my sister.', 'I lived with my sister.'], ok: ['I’m living with my sister this month.'], frase: 'I’m living with my sister this month.', porque: '<b>This month</b>: va a terminar.' },

    { id: 'h1', punto: 'hacer', tipo: 'elegir', es: '¿Qué estás haciendo?', q: '', ops: ['What are you doing?', 'What do you do?', 'What you doing?'], ok: ['What are you doing?'], frase: 'What are you doing?', porque: 'Ahora: <b>What are you doing?</b>' },
    { id: 'h2', punto: 'hacer', tipo: 'escribir', es: '¿A qué te dedicás?', q: 'What do you ___?', ok: ['do'], errs: { doing: 'Para el trabajo, <b>What do you do?</b>, sin -ing.', make: 'Se dice <b>What do you do?</b>', work: 'Se entiende, pero la pregunta es <b>What do you do?</b>' }, frase: 'What do you do?', porque: '<b>What do you do?</b> pregunta por el trabajo.' },
    { id: 'h3', punto: 'hacer', tipo: 'ordenar', es: '¿Qué hacés los domingos?', ok: ['What do you do on Sundays?'], frase: 'What do you do on Sundays?', porque: 'Lo de siempre: <b>What do you do</b>.' },
    { id: 'h4', punto: 'hacer', tipo: 'elegir', es: '¿Qué está haciendo Leo?', q: '', ops: ['What is Leo doing?', 'What does Leo do?', 'What Leo is doing?'], ok: ['What is Leo doing?'], frase: 'What is Leo doing?', porque: 'Ahora: <b>What is Leo doing?</b>' },
    { id: 'h5', punto: 'hacer', tipo: 'escribir', es: '¿A qué se dedica tu mamá?', q: 'What ___ your mum do?', ok: ['does'], errs: { do: 'Con <b>your mum</b>, como <b>she</b>: <b>does</b>.', is: 'Eso sería «qué está haciendo». Para el trabajo, <b>does</b>.' }, frase: 'What does your mum do?', porque: '<b>What does … do?</b> pregunta por el trabajo.' },
    { id: 'h6', punto: 'hacer', tipo: 'elegir', es: '¿Qué estás haciendo? Estoy cocinando.', q: 'What are you doing? ___', ops: ['I’m cooking.', 'I cook.', 'I’m a cook.'], ok: ['I’m cooking.'], frase: 'What are you doing? I’m cooking.', porque: 'Se contesta en el mismo tiempo: continuous.' },

    { id: 'e1', punto: 'estado', tipo: 'elegir', es: 'Quiero un café.', q: 'I ___ a coffee.', ops: ['want', '’m wanting', 'wanting'], ok: ['want'], frase: 'I want a coffee.', porque: '<b>Want</b> es un estado: sin -ing.' },
    { id: 'e2', punto: 'estado', tipo: 'escribir', es: 'No entiendo este mail.', q: 'I ___ understand this email.', ok: ['don’t', 'do not'], errs: { 'am not': '<b>Understand</b> es un estado: <b>don’t understand</b>.', 'doesn’t': 'Con <b>I</b> va <b>don’t</b>.' }, frase: 'I don’t understand this email.', porque: 'Verbo de estado: simple.' },
    { id: 'e3', punto: 'estado', tipo: 'ordenar', es: '¿Sabés la respuesta?', ok: ['Do you know the answer?'], frase: 'Do you know the answer?', porque: '<b>Know</b>: simple, con <b>Do</b>.' },
    { id: 'e4', punto: 'estado', tipo: 'elegir', es: 'Me gusta esta canción.', q: '', ops: ['I like this song.', 'I’m liking this song.', 'I liking this song.'], ok: ['I like this song.'], frase: 'I like this song.', porque: '<b>Like</b> es un estado: sin -ing.' },
    { id: 'e5', punto: 'estado', tipo: 'escribir', es: 'Ella necesita ayuda ahora.', q: 'She ___ help now.', ok: ['needs'], errs: { 'is needing': '<b>Need</b> es un estado: sin -ing.', need: 'Con <b>she</b> va -s.' }, frase: 'She needs help now.', porque: 'Estado, aunque sea ahora: <b>needs</b>.' },
    { id: 'e6', punto: 'estado', tipo: 'elegir', es: '¿Qué verbo no suele ir con -ing?', q: '', ops: ['know', 'cook', 'run'], ok: ['know'], frase: 'know', porque: '<b>Know</b> es un estado, no una acción.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá qué hacés normalmente un día de semana.', modelo: 'I usually get up at seven and I take the bus to work.', trad: 'Normalmente me levanto a las siete y me tomo el colectivo al trabajo.', mirar: ['Rutina: present simple.'] },
    { id: 'w2', es: 'Contá qué estás haciendo ahora y qué hacen los que están cerca.', modelo: 'I’m writing in English and my cat is sleeping on the sofa.', trad: 'Estoy escribiendo en inglés y mi gato está durmiendo en el sillón.', mirar: ['Ahora: am, is o are y -ing.'] },
    { id: 'w3', es: 'Contá algo distinto que estés haciendo esta semana.', modelo: 'I usually drive, but this week I’m walking to work.', trad: 'Normalmente voy en auto, pero esta semana voy caminando al trabajo.', mirar: ['Lo de siempre con simple, lo de estos días con continuous.'] },
  ],
  pron: `a:a always:ólueis and:and answer:ánser are:ar aren't:árent at:at baby:béibi bank:bank boils:bóils boss:bos brother:bráder bus:bas but:bat cat:cat cats:cats closed:clóusd coffee:cófi cooking:cúking dad:dad day:déi days:déis degrees:digríis
do:du does:das doing:dúing don't:dóunt drinks:drinks drive:dráiv driving:dráiving eat:íit email:íimeil english:ínglish every:évri french:french from:from get:guet hate:jéit having:jáving he:ji he's:jis help:jelp hi:jái his:jis home:jóum
homework:jóumuerk hospital:jóspital hotel:joutél i:ái i'm:áim in:in is:is it:it it's:its know:nóu leaving:líiving leo:líou like:láik listen:lísen listening:lísening little:lítol live:liv lives:livs living:líving look:luk loves:lavs
lucía:lusía mario:mário meat:míit meeting:míiting moment:móument month:manz morning:mórning mum:mam my:mái nati:náti need:níid needs:níids never:néver now:náu nurse:ners office:ófis on:on pablo:páblo plays:pléis raining:réining right:ráit
salta:sálta saturdays:sáterdeis seven:séven she:shi she's:shis shh:sh singing:sínguing sister:síster sleeping:slíiping sofa:sóufa someone:sámuan song:song speak:spíik staying:stéiing studying:stádiing sundays:sándeis take:téik teacher:tíicher
tennis:ténis the:de these:díis this:dis to:tu today:tudéi tucumán:tucumán tv:tiví understand:anderstánd up:ap usually:iúzhuali very:véri walk:uók walking:uóking want:uánt watch:uóch watching:uóching water:uóter we:ui week:uíik what:uát
with:uid work:uérk working:uérking works:uérks writing:ráiting you:iu your:ior`,
};
