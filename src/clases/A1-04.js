// Clase «present simple». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A1-04 (oskarko, CC BY 4.0).
// Como el mapa, solo afirmaciones: las preguntas y negaciones con do/does son el tema A1-05.
export default {
  id: 'A1-04',
  titulo: 'Present simple: lo de siempre', corto: 'present simple',
  bajada: 'Vas a poder contar tu rutina, decir qué te gusta y hablar de lo que hace otra persona.',
  centro: { en: 'present simple', es: 'lo de siempre', texto: 'Es el presente de las rutinas, los gustos y lo que siempre es así. El verbo casi no cambia: solo suma una <b>-s</b> con <b>he</b>, <b>she</b> e <b>it</b>.' },
  ramas: [
    {
      punto: 'uso', titulo: 'Cuándo se usa', resumen: 'Rutinas, gustos y lo que siempre es así',
      texto: ['Usalo para lo que hacés siempre, lo que te gusta y lo que no cambia. No hace falta que esté pasando en este momento.', 'Va <b>un solo verbo</b>. Si ya hay otro, como work o like, <b>am, is</b> y <b>are</b> sobran: I <b>work</b>, y no «I am work».'],
      frases: [['I work in an office.', 'Trabajo en una oficina.'], ['I like coffee.', 'Me gusta el café.'], ['We live in Rosario.', 'Vivimos en Rosario.']],
      error: ['I am work here.', 'I work here.'],
      guiada: { es: 'Necesito una computadora.', q: 'I ___ a computer.', frase: 'I need a computer.', ok: 'need', ops: { 'am need': 'Sobra <b>am</b>. <b>Need</b> ya es el verbo de la frase.', need: 'Un solo verbo, sin <b>am</b>: I <b>need</b>.', needing: 'La forma con <b>-ing</b> no va sola. Acá alcanza con <b>need</b>.' } },
    },
    {
      punto: 'base', titulo: 'I, you, we, they', resumen: 'El verbo va igual que en el diccionario',
      texto: ['Con <b>I</b>, <b>you</b>, <b>we</b> y <b>they</b> el verbo no cambia nada. En español decimos trabajo, trabajás, trabajamos; en inglés es siempre <b>work</b>.', 'Por eso hay que nombrar a la persona: sin ella no se sabe quién. Los plurales, como <b>my friends</b>, funcionan igual que <b>they</b>.'],
      frases: [['You cook very well.', 'Cocinás muy bien.'], ['We open at nine.', 'Abrimos a las nueve.'], ['My friends speak English.', 'Mis amigos hablan inglés.']],
      error: ['My friends speaks English.', 'My friends speak English.'],
      guiada: { es: 'Mis padres viven en Salta.', q: 'My parents ___ in Salta.', frase: 'My parents live in Salta.', ok: 'live', ops: { lives: 'La <b>-s</b> es para una sola persona. Tus padres son dos, como <b>they</b>.', live: '<b>My parents</b> son dos, como <b>they</b>: el verbo queda igual.', 'are live': 'Sobra <b>are</b>. <b>Live</b> ya es el verbo.' } },
    },
    {
      punto: 'ese', titulo: 'He, she, it: la -s', resumen: 'Con una sola persona, el verbo suma -s',
      texto: ['Cuando hablás de una sola persona, un animal o una cosa, el verbo suma una <b>-s</b>: she work<b>s</b>.', 'Vale también con nombres: <b>Ana</b>, <b>my boss</b>, <b>the bus</b>. Parece el plural del español, pero es al revés: la -s marca que es <b>uno solo</b>.'],
      frases: [['She works in a bank.', 'Ella trabaja en un banco.'], ['My son plays football.', 'Mi hijo juega al fútbol.'], ['The bus leaves at eight.', 'El colectivo sale a las ocho.']],
      error: ['My boss live here.', 'My boss lives here.'],
      guiada: { es: 'Mi hermano cocina bien.', q: 'My brother ___ well.', frase: 'My brother cooks well.', ok: 'cooks', ops: { cook: 'Falta la <b>-s</b>. Tu hermano es una sola persona, como <b>he</b>.', cooks: '<b>My brother</b> es <b>he</b>: el verbo suma <b>-s</b>.', 'is cook': 'Sobra <b>is</b>. El verbo es <b>cook</b>, y lo que suma es la <b>-s</b>.' } },
    },
    {
      punto: 'letra', titulo: 'Cómo se escribe', resumen: '-s, -es, -ies y has',
      texto: ['La mayoría suma solo <b>-s</b>. Mirá cómo termina el verbo: con <b>-s, -sh, -ch, -x</b> u <b>-o</b>, suma <b>-es</b>. Con <b>consonante + y</b>, la y pasa a <b>-ies</b>.', 'Si antes de la y hay una vocal, no cambia: play → play<b>s</b>. Y <b>have</b> es especial: <b>has</b>.'],
      cabezas: ['Verbo', 'He, she, it', 'Por qué'],
      tabla: [['work', 'works', 'lo común'], ['watch', 'watches', 'termina en ch'], ['finish', 'finishes', 'termina en sh'], ['go', 'goes', 'termina en o'], ['study', 'studies', 'consonante + y'], ['play', 'plays', 'vocal + y'], ['have', 'has', 'especial']],
      frases: [['He watches the news.', 'Él mira las noticias.'], ['Ana studies at night.', 'Ana estudia a la noche.'], ['My boss has a meeting.', 'Mi jefa tiene una reunión.']],
      error: ['She studys English.', 'She studies English.'],
      guiada: { es: 'Ella va al trabajo en auto.', q: 'She ___ to work by car.', frase: 'She goes to work by car.', ok: 'goes', ops: { gos: '<b>Go</b> termina en <b>-o</b>, así que suma <b>-es</b>, no solo <b>-s</b>.', goes: '<b>Go</b> termina en <b>-o</b>: suma <b>-es</b>.', goies: '<b>-ies</b> es para consonante + y. <b>Go</b> termina en <b>-o</b>.' } },
    },
    {
      punto: 'sonido', titulo: 'Cómo suena la -s', resumen: 'A veces suma una sílaba',
      texto: ['Después de <b>p, t, k, f</b> suena como una «sss»: works, eats. En casi todos los demás casos vibra, como una abeja, «zzz»: opens, plays.', 'Después de un sonido como <b>s, sh, ch</b> o <b>x</b> suma <b>una sílaba más</b>: watch se dice de un golpe, wat-ches en dos.'],
      frases: [['She works a lot.', 'Ella trabaja mucho. (sss)'], ['He opens the store.', 'Él abre el negocio. (zzz)'], ['The class finishes at six.', 'La clase termina a las seis. (una sílaba más)']],
      guiada: { es: '¿cuál suma una sílaba?', q: '', frase: 'He watches the news.', ok: 'watches', trad: 'Él mira las noticias.', ops: { works: 'Work y works se dicen en un solo golpe: solo se agrega la «sss».', plays: 'Play y plays se dicen en un solo golpe: solo se agrega la «zzz».', watches: 'Después de <b>ch</b> hace falta una sílaba más para poder decirlo: wat-ches.' } },
    },
    {
      punto: 'cuando', titulo: 'Decir cuándo', resumen: 'Every day, on Mondays, at eight',
      texto: ['Lo común es decirlo <b>al final</b> de la frase: I work <b>every day</b>.', 'Cada momento lleva su palabra: <b>on</b> con los días (on Mondays, los lunes), <b>at</b> con la hora y con night (at eight, at night), e <b>in</b> con las partes del día (in the morning).'],
      frases: [['I drink coffee every day.', 'Tomo café todos los días.'], ['We have a meeting on Mondays.', 'Tenemos una reunión los lunes.'], ['She starts at eight in the morning.', 'Ella empieza a las ocho de la mañana.']],
      error: ['I work the Mondays.', 'I work on Mondays.'],
      guiada: { es: 'La reunión empieza a las diez.', q: 'The meeting starts ___ ten.', frase: 'The meeting starts at ten.', ok: 'at', ops: { on: '<b>On</b> va con los días: on Mondays. Con la hora va <b>at</b>.', at: 'Con la hora va siempre <b>at</b>.', in: '<b>In</b> va con las partes del día: in the morning. Con la hora va <b>at</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'La pausa del café', texto: 'Paula y Diego trabajan juntos y charlan de sus horarios.',
    lineas: [
      ['Paula', 'I start at eight every day.', 'Empiezo a las ocho todos los días.', 'cuando'],
      ['Diego', 'I start at nine. My wife works at night.', 'Yo empiezo a las nueve. Mi esposa trabaja de noche.', 'ese'],
      ['Paula', 'My husband studies at night!', '¡Mi marido estudia de noche!', 'letra'],
      ['Diego', 'We drink a lot of coffee.', 'Tomamos mucho café.', 'base'],
      ['Paula', 'I like tea.', 'A mí me gusta el té.', 'uso'],
      ['Diego', 'My son finishes school at five. We cook dinner.', 'Mi hijo termina la escuela a las cinco. Cocinamos la cena.', 'sonido'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase)
  ejercicios: [
    { id: 'u1', punto: 'uso', tipo: 'elegir', es: 'Trabajo en un banco.', q: '', ops: ['I work in a bank.', 'I’m work in a bank.', 'I working in a bank.'], ok: ['I work in a bank.'], frase: 'I work in a bank.', porque: 'Va un solo verbo, <b>work</b>, sin <b>am</b>.' },
    { id: 'u2', punto: 'uso', tipo: 'elegir', es: 'Me gusta el té.', q: 'I ___ tea.', ops: ['like', 'am like', 'liking'], ok: ['like'], frase: 'I like tea.', porque: 'En inglés la persona que siente el gusto va primero: <b>I like</b>. Sin <b>am</b>.' },
    { id: 'u3', punto: 'uso', tipo: 'ordenar', es: 'Vivimos en Córdoba.', ok: ['We live in Córdoba.'], frase: 'We live in Córdoba.', porque: 'Persona, verbo y después el lugar. No hace falta <b>are</b>.' },
    { id: 'u4', punto: 'uso', tipo: 'escribir', pide: 'Completá con «drink»', es: 'Tomo té a la mañana.', q: 'I ___ tea in the morning.', ok: ['drink'], errs: { 'am drink': 'Sobra <b>am</b>: <b>drink</b> ya es el verbo.', drinks: 'La <b>-s</b> es para una sola persona que no sos vos. Con <b>I</b> va <b>drink</b>.' }, casi: { have: 'También es correcto. Acá practicamos <b>drink</b>.' }, frase: 'I drink tea in the morning.', porque: 'Es una costumbre, y con <b>I</b> el verbo queda igual.' },
    { id: 'u5', punto: 'uso', tipo: 'elegir', es: '¿Cuál cuenta una costumbre?', q: '', ops: ['I run every day.', 'I’m at home.', 'I’m tired.'], ok: ['I run every day.'], frase: 'I run every day.', porque: 'Correr todos los días es una rutina. Las otras dicen cómo o dónde estás ahora, con <b>to be</b>.' },
    { id: 'u6', punto: 'uso', tipo: 'elegir', es: 'Necesitamos ayuda.', q: 'We ___ help.', ops: ['need', 'are need', 'needing'], ok: ['need'], frase: 'We need help.', porque: '<b>Need</b> ya es el verbo: <b>are</b> sobra.' },

    { id: 'b1', punto: 'base', tipo: 'elegir', es: 'Mis hermanos trabajan mucho.', q: 'My brothers ___ a lot.', ops: ['work', 'works', 'are work'], ok: ['work'], frase: 'My brothers work a lot.', porque: '<b>My brothers</b> son varios, como <b>they</b>: el verbo queda igual.' },
    { id: 'b2', punto: 'base', tipo: 'escribir', pide: 'Completá con «live»', es: 'Ellos viven en Chile.', q: 'They ___ in Chile.', ok: ['live'], errs: { lives: 'Con <b>they</b> no va la <b>-s</b>.', 'are live': 'Sobra <b>are</b>: <b>live</b> ya es el verbo.' }, frase: 'They live in Chile.', porque: 'Con <b>they</b> el verbo queda igual.' },
    { id: 'b3', punto: 'base', tipo: 'ordenar', es: 'Mis padres hablan español.', ok: ['My parents speak Spanish.'], frase: 'My parents speak Spanish.', porque: 'Primero quiénes, después el verbo sin <b>-s</b> y al final el resto.' },
    { id: 'b4', punto: 'base', tipo: 'elegir', es: 'Ana y Leo juegan al tenis.', q: 'Ana and Leo ___ tennis.', ops: ['play', 'plays', 'playing'], ok: ['play'], frase: 'Ana and Leo play tennis.', porque: 'Ana y Leo son dos, como <b>they</b>: sin <b>-s</b>.' },
    { id: 'b5', punto: 'base', tipo: 'escribir', pide: 'Completá con «open»', es: 'Abrimos el negocio a las nueve.', q: 'We ___ the store at nine.', ok: ['open'], errs: { opens: 'Con <b>we</b> no va la <b>-s</b>.' }, frase: 'We open the store at nine.', porque: 'Con <b>we</b> el verbo queda igual.' },
    { id: 'b6', punto: 'base', tipo: 'escribir', pide: 'Completá con «cook»', es: 'Vos cocinás muy bien.', q: 'You ___ very well.', ok: ['cook'], errs: { cooks: 'En español «cocinás» termina en s, pero con <b>you</b> el verbo queda igual.' }, frase: 'You cook very well.', porque: 'Con <b>you</b> el verbo queda igual.' },

    { id: 'e1', punto: 'ese', tipo: 'elegir', es: 'Mi hermana trabaja en un hospital.', q: 'My sister ___ in a hospital.', ops: ['works', 'work', 'is work'], ok: ['works'], frase: 'My sister works in a hospital.', porque: 'Tu hermana es <b>she</b>: el verbo suma <b>-s</b>.' },
    { id: 'e2', punto: 'ese', tipo: 'escribir', pide: 'Completá con «live»', es: 'Martín vive en Mendoza.', q: 'Martín ___ in Mendoza.', ok: ['lives'], errs: { live: 'Falta la <b>-s</b>: Martín es uno solo, como <b>he</b>.' }, frase: 'Martín lives in Mendoza.', porque: 'Martín es <b>he</b>: live suma <b>-s</b>.' },
    { id: 'e3', punto: 'ese', tipo: 'ordenar', es: 'Mi hija juega al fútbol.', ok: ['My daughter plays football.'], frase: 'My daughter plays football.', porque: 'Tu hija es <b>she</b>, por eso <b>plays</b> lleva <b>-s</b>.' },
    { id: 'e4', punto: 'ese', tipo: 'elegir', es: 'El tren sale a las seis.', q: 'The train ___ at six.', ops: ['leaves', 'leave', 'is leave'], ok: ['leaves'], frase: 'The train leaves at six.', porque: 'El tren es una cosa, <b>it</b>: el verbo suma <b>-s</b>.' },
    { id: 'e5', punto: 'ese', tipo: 'escribir', pide: 'Completá con «like»', es: 'A Marta le gusta su trabajo.', q: 'Marta ___ her job.', ok: ['likes'], errs: { like: 'Falta la <b>-s</b>: Marta es una sola persona, como <b>she</b>.', 'is like': 'Sobra <b>is</b>. Lo que hace falta es la <b>-s</b>.' }, frase: 'Marta likes her job.', porque: 'Marta es <b>she</b>: like suma <b>-s</b>.' },
    { id: 'e6', punto: 'ese', tipo: 'escribir', pide: 'Cambiá I por he', es: 'Él necesita una computadora.', q: 'I need a computer. → ___', ok: ['He needs a computer.'], errs: { 'He need a computer.': 'Cambiaste la persona, pero falta la <b>-s</b> en el verbo.' }, frase: 'He needs a computer.', porque: 'Al pasar de <b>I</b> a <b>he</b>, el verbo suma <b>-s</b>.' },

    { id: 'l1', punto: 'letra', tipo: 'escribir', pide: 'Completá con «watch»', es: 'Ella mira las noticias.', q: 'She ___ the news.', ok: ['watches'], errs: { watchs: '<b>Watch</b> termina en <b>-ch</b>: suma <b>-es</b>.', watch: 'Con <b>she</b> hace falta la terminación: <b>watches</b>.' }, frase: 'She watches the news.', porque: '<b>Watch</b> termina en <b>-ch</b>: suma <b>-es</b>.' },
    { id: 'l2', punto: 'letra', tipo: 'elegir', es: 'Leo estudia inglés.', q: 'Leo ___ English.', ops: ['studies', 'studys', 'study'], ok: ['studies'], frase: 'Leo studies English.', porque: 'Antes de la y hay una consonante, la d: <b>study</b> pasa a <b>studies</b>.' },
    { id: 'l3', punto: 'letra', tipo: 'escribir', pide: 'Completá con «go»', es: 'Mi jefe va a la oficina en tren.', q: 'My boss ___ to the office by train.', ok: ['goes'], errs: { gos: '<b>Go</b> termina en <b>-o</b>: suma <b>-es</b>.', go: 'Tu jefe es <b>he</b>: hace falta la terminación, <b>goes</b>.' }, frase: 'My boss goes to the office by train.', porque: '<b>Go</b> termina en <b>-o</b>: suma <b>-es</b>.' },
    { id: 'l4', punto: 'letra', tipo: 'elegir', es: 'Él tiene dos reuniones los lunes.', q: 'He ___ two meetings on Mondays.', ops: ['has', 'haves', 'have'], ok: ['has'], frase: 'He has two meetings on Mondays.', porque: '<b>Have</b> es especial: con he, she e it es <b>has</b>.' },
    { id: 'l5', punto: 'letra', tipo: 'escribir', pide: 'Completá con «play»', es: 'Mi hijo juega en el patio.', q: 'My son ___ in the garden.', ok: ['plays'], errs: { plaies: 'Antes de la y hay una vocal, la a: la y se queda, <b>plays</b>.', play: 'Tu hijo es <b>he</b>: hace falta la <b>-s</b>.' }, frase: 'My son plays in the garden.', porque: 'Antes de la y hay una vocal: solo suma <b>-s</b>.' },
    { id: 'l6', punto: 'letra', tipo: 'escribir', pide: 'Completá con «finish»', es: 'La reunión termina a las cinco.', q: 'The meeting ___ at five.', ok: ['finishes'], errs: { finishs: '<b>Finish</b> termina en <b>-sh</b>: suma <b>-es</b>.', finish: 'La reunión es <b>it</b>: hace falta la terminación, <b>finishes</b>.' }, casi: { ends: 'También es correcto. Acá practicamos <b>finish</b>.' }, frase: 'The meeting finishes at five.', porque: '<b>Finish</b> termina en <b>-sh</b>: suma <b>-es</b>.' },

    { id: 's1', punto: 'sonido', tipo: 'elegir', es: 'de estos tres, ¿cuál suma una sílaba?', q: '', ops: ['finishes', 'works', 'opens'], ok: ['finishes'], frase: 'The class finishes at five.', porque: 'Después de <b>sh</b> hace falta una sílaba más: fi-ni-shes.' },
    { id: 's2', punto: 'sonido', tipo: 'elegir', es: 'close, play y eat: ¿cuál suma una sílaba con la -s?', q: '', ops: ['closes', 'plays', 'eats'], ok: ['closes'], frase: 'The bank closes at three.', porque: '<b>Close</b> ya termina con sonido de s: para agregar otra hace falta una sílaba más, clo-ses.' },
    { id: 's3', punto: 'sonido', tipo: 'elegir', es: '¿cuál termina en «sss», sin vibrar?', q: '', ops: ['likes', 'plays', 'lives'], ok: ['likes'], frase: 'She likes coffee.', porque: '<b>Like</b> termina con sonido de <b>k</b>: después suena «sss».' },
    { id: 's4', punto: 'sonido', tipo: 'elegir', es: '¿cuál termina vibrando, como «zzz»?', q: '', ops: ['opens', 'works', 'eats'], ok: ['opens'], frase: 'He opens the store.', porque: '<b>Open</b> termina en <b>n</b>, que ya vibra, y la -s sigue igual: «zzz».' },
    { id: 's5', punto: 'sonido', tipo: 'elegir', es: '¿cómo suena goes?', q: 'He goes home.', ops: ['góus', 'góues', 'gos'], ok: ['góus'], frase: 'He goes home.', porque: 'Se escribe con <b>-es</b>, pero no suma sílaba: go y goes se dicen de un solo golpe.' },
    { id: 's6', punto: 'sonido', tipo: 'elegir', es: '¿cómo suena watches?', q: 'She watches the news.', ops: ['uóches', 'uóchs', 'uách'], ok: ['uóches'], frase: 'She watches the news.', porque: 'Después de <b>ch</b> suma una sílaba: uó-ches.' },

    { id: 'c1', punto: 'cuando', tipo: 'elegir', es: 'Los lunes trabajo en casa.', q: 'I work at home ___ Mondays.', ops: ['on', 'in', 'the'], ok: ['on'], frase: 'I work at home on Mondays.', porque: 'Con los días va <b>on</b>.' },
    { id: 'c2', punto: 'cuando', tipo: 'escribir', es: 'La clase empieza a las siete.', q: 'The class starts ___ seven.', ok: ['at'], errs: { on: '<b>On</b> va con los días. Con la hora va <b>at</b>.', in: '<b>In</b> va con las partes del día. Con la hora va <b>at</b>.', to: 'La «a» de «a las siete» no es <b>to</b>: con la hora va <b>at</b>.' }, frase: 'The class starts at seven.', porque: 'Con la hora va <b>at</b>.' },
    { id: 'c3', punto: 'cuando', tipo: 'ordenar', es: 'Tomamos café todos los días.', ok: ['We drink coffee every day.', 'Every day we drink coffee.'], frase: 'We drink coffee every day.', porque: 'Lo común es dejar <b>every day</b> para el final.' },
    { id: 'c4', punto: 'cuando', tipo: 'elegir', es: 'Ella estudia a la noche.', q: 'She studies ___ night.', ops: ['at', 'in', 'on'], ok: ['at'], frase: 'She studies at night.', porque: '<b>Night</b> es distinta de las otras partes del día: va con <b>at</b>.' },
    { id: 'c5', punto: 'cuando', tipo: 'escribir', es: 'Corro a la mañana.', q: 'I run ___ the morning.', ok: ['in'], errs: { at: '<b>At</b> va con la hora y con night. Con <b>the morning</b> va <b>in</b>.', on: '<b>On</b> va con los días. Con <b>the morning</b> va <b>in</b>.' }, frase: 'I run in the morning.', porque: 'Con las partes del día va <b>in</b>: in the morning.' },
    { id: 'c6', punto: 'cuando', tipo: 'elegir', es: 'Él cocina los viernes.', q: '', ops: ['He cooks on Fridays.', 'He on Fridays cooks.', 'He cooks the Fridays.'], ok: ['He cooks on Fridays.'], frase: 'He cooks on Fridays.', porque: '«Los viernes» es <b>on Fridays</b>, y va al final.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá tu rutina: qué hacés y cuándo.', modelo: 'I start work at eight. I drink coffee every morning. I cook at night.', trad: 'Empiezo a trabajar a las ocho. Tomo café todas las mañanas. Cocino a la noche.', mirar: ['Con I, el verbo va sin -s.', 'No hay am delante de otro verbo.', 'Usaste at con la hora y on con los días.'] },
    { id: 'w2', es: 'Contá qué hace otra persona: dónde trabaja, dónde vive, qué le gusta.', modelo: 'My sister lives in Salta. She works in a bank. She likes tennis.', trad: 'Mi hermana vive en Salta. Trabaja en un banco. Le gusta el tenis.', mirar: ['Todos los verbos llevan -s.', 'Si termina en -ch, -sh u -o, va -es.', 'Cada frase dice quién: she, he o el nombre.'] },
    { id: 'w3', es: 'Compará: algo que hacés vos y algo que hace un amigo o alguien de tu familia.', modelo: 'I drink tea. My brother drinks coffee. We play football on Fridays.', trad: 'Yo tomo té. Mi hermano toma café. Jugamos al fútbol los viernes.', mirar: ['Con I y we, sin -s.', 'Con la otra persona, con -s.', 'El cuándo va al final.'] },
  ],
  // Pronunciación escrita, con la misma notación que Technical English: la tilde marca la sílaba fuerte.
  pron: `a:a am:am an:an ana:ána and:and are:ar at:at bank:bank boss:bos brother:bráder brothers:bráders bus:bas by:bái car:car chile:chíli class:clas closes:klóuses coffee:cófi computer:kompiúter cook:cuk cooks:cuks córdoba:córdoba
daughter:dóter day:déi dinner:díner drink:drink drinks:drinks eight:éit english:ínglish every:évri finish:fínish finishes:fínishes five:fáiv football:fútbol fridays:fráideis friends:frends garden:gárden go:góu goes:góus
has:jas have:jav he:ji help:jelp her:jer here:jíer home:jóum hospital:jóspital husband:jásband i:ái i'm:áim in:in is:is job:dyab leaves:líivs leo:líou like:láik likes:láiks live:liv lives:livs lot:lot
marta:márta martín:martín meeting:míiting meetings:míitings mendoza:mendóza mondays:mándeis morning:mórning my:mái need:níid needs:níids news:nius night:náit nine:náin of:ov office:ófis on:on open:óupen opens:óupens
parents:pérents paula:póla play:pléi plays:pléis present:présent rosario:rosário run:ran salta:sálta school:skul seven:séven she:shi simple:símpol sister:síster six:siks son:san spanish:spánish speak:spíik start:start starts:starts store:stor studies:stádis study:stádi
tea:tíi ten:ten tennis:ténis the:de they:déi three:zri to:tu train:tréin two:tu very:véri watch:uóch watches:uóches we:ui well:uél wife:uáif work:uérk works:uérks you:iu`,
};
