// Clase «present continuous». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A1-14 (oskarko, CC BY 4.0).
export default {
  id: 'A1-14',
  titulo: 'I’m working: lo que pasa ahora', corto: 'I’m working',
  bajada: 'Vas a poder contar qué estás haciendo y preguntarle a otro qué está haciendo.',
  centro: { en: 'I’m working, she’s working', es: 'estoy trabajando, está trabajando', texto: 'Son dos piezas: <b>am, is o are</b> y el verbo con <b>-ing</b>. Es nuestro «estoy trabajando». Este tiempo se llama <b>present continuous</b>.' },
  ramas: [
    {
      punto: 'forma', titulo: 'Las dos piezas', resumen: 'I’m working, he’s working',
      texto: ['«Estoy» es <b>I’m</b>, «está» es <b>he’s</b> o <b>she’s</b>, «están» es <b>they’re</b> y «estamos», <b>we’re</b>. Es el mismo to be de la primera clase.', 'Después va el verbo con <b>-ing</b>, que es nuestro «-ando, -iendo» y no cambia con la persona. Si falta una de las dos piezas, la frase queda mal.'],
      cabezas: ['Persona', 'Ejemplo', 'En español'],
      tabla: [['I', 'I’m eating', 'estoy comiendo'], ['she', 'she’s eating', 'está comiendo'], ['they', 'they’re eating', 'están comiendo']],
      frases: [['I’m reading your report.', 'Estoy leyendo tu informe.'], ['Ana is cooking.', 'Ana está cocinando.'], ['They’re playing football.', 'Están jugando al fútbol.']],
      error: ['She working today.', 'She’s working today.'],
      guiada: { es: 'Carlos está estudiando.', q: 'Carlos ___.', frase: 'Carlos is studying.', ok: 'is studying', ops: { studying: 'Falta la primera pieza: <b>is</b>.', 'is studying': 'Están las dos piezas: <b>is</b> y el verbo con <b>-ing</b>.', 'is study': 'Falta la segunda pieza: <b>-ing</b>.' } },
    },
    {
      punto: 'ing', titulo: 'Escribir el -ing', resumen: 'Working, making, running',
      texto: ['Casi siempre se agrega y listo: work, <b>working</b>. Si el verbo termina en <b>-e</b>, la <b>e</b> se va: make, <b>making</b>.', 'Algunos verbos cortos repiten la última letra: run, <b>running</b>; sit, <b>sitting</b>; swim, <b>swimming</b>. La <b>y</b> se queda: study, <b>studying</b>.'],
      cabezas: ['Verbo', 'Con -ing', 'Qué cambia'],
      tabla: [['cook', 'cooking', 'nada'], ['drive', 'driving', 'se va la e'], ['run', 'running', 'doble n']],
      frases: [['He’s driving to work.', 'Está manejando al trabajo.'], ['The children are swimming.', 'Los chicos están nadando.'], ['We’re studying English.', 'Estamos estudiando inglés.']],
      error: ['I’m writeing a report.', 'I’m writing a report.'],
      guiada: { es: 'Estoy haciendo la cena.', q: 'I’m ___ dinner.', frase: 'I’m making dinner.', ok: 'making', ops: { makeing: 'Make termina en <b>e</b>, y esa <b>e</b> se va: <b>making</b>.', making: 'La <b>e</b> de make se va.', makking: 'La <b>k</b> no se repite: solo se va la <b>e</b>.' } },
    },
    {
      punto: 'no', titulo: 'Decir que no', resumen: 'I’m not working',
      texto: ['Se agrega <b>not</b> después de am, is o are: <b>I’m not</b> working, she <b>isn’t</b> working, they <b>aren’t</b> working.', 'No se usan <b>don’t</b> ni <b>doesn’t</b>, porque acá ya está to be.'],
      frases: [['I’m not working today.', 'Hoy no estoy trabajando.'], ['The printer isn’t working.', 'La impresora no está funcionando.'], ['We aren’t watching TV.', 'No estamos mirando tele.']],
      error: ['He doesn’t working.', 'He isn’t working.'],
      guiada: { es: 'Los chicos no están durmiendo.', q: 'The children ___ sleeping.', frase: 'The children aren’t sleeping.', ok: 'aren’t', ops: { 'don’t': 'Con <b>-ing</b> no va <b>don’t</b>: va <b>aren’t</b>.', 'aren’t': 'Son varios: <b>aren’t</b>.', 'isn’t': '<b>Children</b> son varios: <b>aren’t</b>.' } },
    },
    {
      punto: 'pregunta', titulo: 'Preguntar y contestar', resumen: 'Are you working? Yes, I am.',
      texto: ['<b>Am, is</b> o <b>are</b> pasan adelante: you are working, <b>are you</b> working? No hace falta <b>do</b>.', 'La respuesta corta va sin el verbo: <b>Yes, I am. No, I’m not.</b> En el «sí» no se acorta: no se dice «Yes, I’m».'],
      frases: [['Are you working? Yes, I am.', '¿Estás trabajando? Sí.'], ['Is Leo sleeping? No, he isn’t.', '¿Leo está durmiendo? No.'], ['Are they waiting for us?', '¿Nos están esperando?']],
      error: ['Do you working?', 'Are you working?'],
      guiada: { es: '¿Laura está leyendo?', q: '___ reading?', frase: 'Is Laura reading?', ok: 'Is Laura', ops: { 'Does Laura': 'Con <b>-ing</b> no va <b>does</b>: va <b>is</b>.', 'Is Laura': '<b>Is</b> pasa adelante.', 'Laura is': 'Así afirma. Para preguntar, <b>is</b> va primero.' } },
    },
    {
      punto: 'que', titulo: '¿Qué estás haciendo?', resumen: 'What are you doing?',
      texto: ['La pregunta más útil es <b>What are you doing?</b> La palabra que pregunta va primera, y después <b>are you</b>.', 'Cambiando esa palabra preguntás otra cosa: <b>Where are you going?</b> es «¿a dónde vas?», ahora que te veo salir.'],
      frases: [['What are you doing? I’m cooking.', '¿Qué estás haciendo? Estoy cocinando.'], ['What is Marta reading?', '¿Qué está leyendo Marta?'], ['Where are you going?', '¿A dónde vas?']],
      error: ['What you are doing?', 'What are you doing?'],
      guiada: { es: '¿Qué está haciendo tu hermano?', q: 'What ___ doing?', frase: 'What is your brother doing?', ok: 'is your brother', ops: { 'your brother is': 'En la pregunta, <b>is</b> va antes de la persona.', 'is your brother': 'Primero <b>what</b>, después <b>is</b> y la persona.', 'does your brother': 'Con <b>-ing</b> va <b>is</b>, no <b>does</b>.' } },
    },
    {
      punto: 'ahora', titulo: '¿Ahora o siempre?', resumen: 'I work, I’m working',
      texto: ['Lo de siempre va con el presente simple: I <b>work</b> in a bank. Lo que pasa ahora va con -ing: <b>I’m working</b> now. Palabras como <b>every day</b> o <b>now</b> te avisan.', 'Cuidado: en español «¿qué hacés?» puede ser ahora. En inglés, si es ahora, va <b>What are you doing?</b> Y <b>want, need, like</b> y <b>have</b> (tener) van sin -ing: I <b>need</b> help now.'],
      frases: [['I drink coffee every day.', 'Tomo café todos los días.'], ['I’m drinking tea now.', 'Ahora estoy tomando té.'], ['I need your help now.', 'Necesito tu ayuda ahora.']],
      error: ['I’m wanting a coffee.', 'I want a coffee.'],
      guiada: { es: 'Mi hermana trabaja en un hospital, pero ahora está durmiendo.', q: 'My sister works in a hospital, but now she ___.', frase: 'My sister works in a hospital, but now she is sleeping.', ok: 'is sleeping', ops: { sleeps: 'Eso es lo de siempre. Ahora mismo es <b>is sleeping</b>.', 'is sleeping': 'Pasa ahora: <b>is</b> y <b>-ing</b>.', sleeping: 'Falta la primera pieza: <b>is</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Una llamada', texto: 'Paula llama a Leo mientras él trabaja en casa.',
    lineas: [
      ['Paula', 'Hi, Leo! Are you working?', '¡Hola, Leo! ¿Estás trabajando?', 'pregunta'],
      ['Leo', 'Yes, I’m writing a report.', 'Sí, estoy escribiendo un informe.', 'ing'],
      ['Paula', 'What are the children doing?', '¿Qué están haciendo los chicos?', 'que'],
      ['Leo', 'They’re playing in the garden.', 'Están jugando en el jardín.', 'forma'],
      ['Paula', 'My children aren’t playing today.', 'Mis hijos hoy no están jugando.', 'no'],
      ['Leo', 'My children play every day!', '¡Mis hijos juegan todos los días!', 'ahora'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase)
  ejercicios: [
    { id: 'f1', punto: 'forma', tipo: 'elegir', es: 'Estoy trabajando.', q: '___.', ops: ['I’m working', 'I working', 'I’m work'], ok: ['I’m working'], frase: 'I’m working.', porque: 'Van las dos piezas: <b>I’m</b> y <b>working</b>.' },
    { id: 'f2', punto: 'forma', tipo: 'escribir', es: 'Ella está cocinando.', q: 'She ___ cooking.', ok: ['is', '’s'], errs: { are: 'Con <b>she</b> va <b>is</b>.', am: '<b>Am</b> es solo para <b>I</b>. Con <b>she</b> va <b>is</b>.', does: 'Con <b>-ing</b> va <b>is</b>, no <b>does</b>.', has: '«Está» es de to be: <b>is</b>.' }, frase: 'She is cooking.', porque: '«Está», con <b>she</b>, es <b>is</b>.' },
    { id: 'f3', punto: 'forma', tipo: 'elegir', es: 'Mis padres están mirando tele.', q: 'My parents ___ TV.', ops: ['are watching', 'is watching', 'watching'], ok: ['are watching'], frase: 'My parents are watching TV.', porque: 'Son varios: <b>are</b>, más el verbo con <b>-ing</b>.' },
    { id: 'f4', punto: 'forma', tipo: 'ordenar', es: 'El perro está durmiendo en mi cama.', ok: ['The dog is sleeping on my bed.'], frase: 'The dog is sleeping on my bed.', porque: 'Quién, <b>is</b>, el verbo con <b>-ing</b> y después el lugar.' },
    { id: 'f5', punto: 'forma', tipo: 'escribir', pide: 'Usá «play»', es: 'Estamos jugando al tenis.', q: 'We’re ___ tennis.', ok: ['playing'], errs: { play: 'Falta el <b>-ing</b>: <b>playing</b>.', plays: 'Después de <b>we’re</b> va el verbo con <b>-ing</b>.', plaing: 'La <b>y</b> se queda: <b>playing</b>.', 'to play': 'Va con <b>-ing</b>, sin <b>to</b>.' }, frase: 'We’re playing tennis.', porque: '«Jugando» es <b>playing</b>.' },
    { id: 'f6', punto: 'forma', tipo: 'elegir', es: 'Martín está hablando con la jefa.', q: 'Martín is ___ to the boss.', ops: ['speaking', 'speak', 'speaks'], ok: ['speaking'], frase: 'Martín is speaking to the boss.', porque: 'Después de <b>is</b> va el verbo con <b>-ing</b>.' },

    { id: 'i1', punto: 'ing', tipo: 'elegir', es: 'Está manejando.', q: 'He’s ___.', ops: ['driving', 'driveing', 'drivving'], ok: ['driving'], frase: 'He’s driving.', porque: 'Drive termina en <b>e</b>, y esa <b>e</b> se va.' },
    { id: 'i2', punto: 'ing', tipo: 'escribir', pide: 'Usá «run»', es: 'Los chicos están corriendo.', q: 'The children are ___.', ok: ['running'], errs: { runing: 'Run repite la <b>n</b>: <b>running</b>.', run: 'Falta el <b>-ing</b>: <b>running</b>.', runs: 'Va con <b>-ing</b>: <b>running</b>.' }, frase: 'The children are running.', porque: 'Run repite la <b>n</b>.' },
    { id: 'i3', punto: 'ing', tipo: 'elegir', es: 'Estoy escribiendo tu nombre.', q: 'I’m ___ your name.', ops: ['writing', 'writting', 'writeing'], ok: ['writing'], frase: 'I’m writing your name.', porque: 'Se va la <b>e</b> y queda una sola <b>t</b>.' },
    { id: 'i4', punto: 'ing', tipo: 'escribir', pide: 'Usá «make»', es: 'Laura está haciendo café.', q: 'Laura is ___ coffee.', ok: ['making'], errs: { makeing: 'La <b>e</b> de make se va: <b>making</b>.', make: 'Falta el <b>-ing</b>: <b>making</b>.', makking: 'La <b>k</b> no se repite: <b>making</b>.', makes: 'Va con <b>-ing</b>: <b>making</b>.' }, frase: 'Laura is making coffee.', porque: 'Make pierde la <b>e</b>.' },
    { id: 'i5', punto: 'ing', tipo: 'elegir', es: 'Estamos estudiando.', q: 'We’re ___.', ops: ['studying', 'studing', 'studiing'], ok: ['studying'], frase: 'We’re studying.', porque: 'La <b>y</b> se queda y se agrega <b>-ing</b>.' },
    { id: 'i6', punto: 'ing', tipo: 'escribir', pide: 'Usá «swim»', es: 'Mi hija está nadando.', q: 'My daughter is ___.', ok: ['swimming'], errs: { swiming: 'Swim repite la <b>m</b>: <b>swimming</b>.', swim: 'Falta el <b>-ing</b>: <b>swimming</b>.', swims: 'Va con <b>-ing</b>: <b>swimming</b>.' }, frase: 'My daughter is swimming.', porque: 'Swim repite la <b>m</b>.' },

    { id: 'n1', punto: 'no', tipo: 'elegir', es: 'No estoy trabajando.', q: '___ working.', ops: ['I’m not', 'I don’t', 'I no'], ok: ['I’m not'], frase: 'I’m not working.', porque: 'Se agrega <b>not</b> a <b>I’m</b>.' },
    { id: 'n2', punto: 'no', tipo: 'escribir', es: 'Él no está escuchando.', q: 'He ___ listening.', ok: ['isn’t', 'is not', '’s not'], errs: { 'doesn’t': 'Con <b>-ing</b> no va <b>doesn’t</b>: va <b>isn’t</b>.', 'don’t': 'Con <b>-ing</b> no va <b>don’t</b>: va <b>isn’t</b>.', 'aren’t': 'Con <b>he</b> va <b>isn’t</b>.', not: 'Falta <b>is</b>: <b>isn’t</b>.', is: 'Falta la negación: <b>isn’t</b>.' }, frase: 'He isn’t listening.', porque: '«No está» es <b>isn’t</b>.' },
    { id: 'n3', punto: 'no', tipo: 'elegir', es: 'No estamos comiendo.', q: 'We aren’t ___.', ops: ['eating', 'eat', 'to eat'], ok: ['eating'], frase: 'We aren’t eating.', porque: 'En la negación, el verbo también lleva <b>-ing</b>.' },
    { id: 'n4', punto: 'no', tipo: 'ordenar', es: 'La impresora no está funcionando hoy.', ok: ['The printer isn’t working today.', 'Today the printer isn’t working.'], frase: 'The printer isn’t working today.', porque: '<b>Work</b> también es «funcionar»: <b>isn’t working</b>.' },
    { id: 'n5', punto: 'no', tipo: 'escribir', pide: 'Pasala a negativo', es: 'Ellos no están durmiendo.', q: 'They’re sleeping. → ___', ok: ['They aren’t sleeping.', 'They’re not sleeping.', 'They are not sleeping.'], errs: { 'They don’t sleeping.': 'Con <b>-ing</b> no va <b>don’t</b>: va <b>aren’t</b>.', 'They don’t sleep.': 'Eso es «no duermen», como costumbre. Ahora es <b>aren’t sleeping</b>.', 'They isn’t sleeping.': 'Con <b>they</b> va <b>aren’t</b>.', 'They not sleeping.': 'Falta <b>are</b>: <b>aren’t</b>.' }, frase: 'They aren’t sleeping.', porque: '<b>Are</b> pasa a <b>aren’t</b> y lo demás queda igual.' },
    { id: 'n6', punto: 'no', tipo: 'elegir', es: 'Sofía no está manejando.', q: 'Sofía ___ driving.', ops: ['isn’t', 'doesn’t', 'aren’t'], ok: ['isn’t'], frase: 'Sofía isn’t driving.', porque: 'Es una persona: <b>isn’t</b>.' },

    { id: 'p1', punto: 'pregunta', tipo: 'elegir', es: '¿Estás comiendo?', q: '___ eating?', ops: ['Are you', 'Do you', 'You are'], ok: ['Are you'], frase: 'Are you eating?', porque: '<b>Are</b> pasa adelante.' },
    { id: 'p2', punto: 'pregunta', tipo: 'escribir', es: '¿Ella está trabajando?', q: '___ she working?', ok: ['Is'], errs: { does: 'Con <b>-ing</b> va <b>is</b>, no <b>does</b>.', do: 'Con <b>-ing</b> va <b>is</b>, no <b>do</b>.', are: 'Con <b>she</b> va <b>is</b>.' }, frase: 'Is she working?', porque: '«¿Está?», con <b>she</b>, es <b>is</b>.' },
    { id: 'p3', punto: 'pregunta', tipo: 'elegir', es: '—¿Estás escuchando? —Sí.', q: 'Are you listening? Yes, ___.', ops: ['I am', 'I’m', 'I do'], ok: ['I am'], frase: 'Are you listening? Yes, I am.', porque: 'En el «sí» corto no se acorta: <b>Yes, I am</b>.' },
    { id: 'p4', punto: 'pregunta', tipo: 'ordenar', es: '¿Tu marido está cocinando?', ok: ['Is your husband cooking?'], frase: 'Is your husband cooking?', porque: '<b>Is</b>, la persona y el verbo con <b>-ing</b>.' },
    { id: 'p5', punto: 'pregunta', tipo: 'escribir', es: '—¿Los chicos están durmiendo? —No.', q: 'Are the children sleeping? No, they ___.', ok: ['aren’t', 'are not', '’re not'], errs: { 'don’t': 'La pregunta es con <b>are</b>: se contesta <b>aren’t</b>.', 'isn’t': 'Son varios: <b>aren’t</b>.', are: 'Falta la negación: <b>aren’t</b>.', not: 'Falta <b>are</b>: <b>aren’t</b>.' }, frase: 'Are the children sleeping? No, they aren’t.', porque: 'Se contesta con lo mismo de la pregunta: <b>are</b>.' },
    { id: 'p6', punto: 'pregunta', tipo: 'elegir', es: '¿Ellos nos están esperando?', q: 'Are they ___ for us?', ops: ['waiting', 'wait', 'waits'], ok: ['waiting'], frase: 'Are they waiting for us?', porque: 'En la pregunta, el verbo también lleva <b>-ing</b>.' },

    { id: 'q1', punto: 'que', tipo: 'elegir', es: '¿Qué estás haciendo?', q: 'What ___?', ops: ['are you doing', 'you are doing', 'do you doing'], ok: ['are you doing'], frase: 'What are you doing?', porque: 'Después de <b>what</b> va <b>are</b> y luego la persona.' },
    { id: 'q2', punto: 'que', tipo: 'escribir', es: '¿Qué está haciendo él?', q: 'What ___ he doing?', ok: ['is', '’s'], errs: { does: 'Con <b>-ing</b> va <b>is</b>, no <b>does</b>.', are: 'Con <b>he</b> va <b>is</b>.', do: 'Con <b>-ing</b> va <b>is</b>, no <b>do</b>.' }, frase: 'What is he doing?', porque: '«Está», con <b>he</b>, es <b>is</b>.' },
    { id: 'q3', punto: 'que', tipo: 'elegir', es: 'La ves salir y le preguntás: «¿A dónde vas?».', q: 'Where are you ___?', ops: ['going', 'go', 'goes'], ok: ['going'], frase: 'Where are you going?', porque: 'Está saliendo ahora: <b>are you going</b>.' },
    { id: 'q4', punto: 'que', tipo: 'ordenar', es: '¿Qué está leyendo tu hermana?', ok: ['What is your sister reading?'], frase: 'What is your sister reading?', porque: '<b>What</b>, <b>is</b>, la persona y el verbo con <b>-ing</b>.' },
    { id: 'q5', punto: 'que', tipo: 'escribir', pide: 'Usá «do»', es: '¿Qué están haciendo ustedes?', q: 'What are you ___?', ok: ['doing'], errs: { do: 'Falta el <b>-ing</b>: <b>doing</b>.', making: '<b>Making</b> es preparar o fabricar algo. En esta pregunta va <b>doing</b>.', does: 'Va con <b>-ing</b>: <b>doing</b>.' }, frase: 'What are you doing?', porque: '«Haciendo», en esta pregunta, es <b>doing</b>.' },
    { id: 'q6', punto: 'que', tipo: 'elegir', es: '¿Quién contesta bien «What are you doing?»?', q: '', ops: ['I’m making dinner.', 'I make dinner every day.', 'Yes, I am.'], ok: ['I’m making dinner.'], frase: 'I’m making dinner.', porque: 'Preguntan qué hacés ahora: contestás con <b>I’m</b> y <b>-ing</b>.' },

    { id: 'a1', punto: 'ahora', tipo: 'elegir', es: 'Trabajo todos los días.', q: '___ every day.', ops: ['I work', 'I’m working', 'I working'], ok: ['I work'], frase: 'I work every day.', porque: 'Es lo de siempre: presente simple.' },
    { id: 'a2', punto: 'ahora', tipo: 'escribir', pide: 'Usá «sleep»', es: 'El gato está durmiendo ahora.', q: 'The cat ___ now.', ok: ['is sleeping', '’s sleeping'], errs: { sleeps: 'Eso es lo de siempre. Pasa ahora: <b>is sleeping</b>.', sleeping: 'Falta la primera pieza: <b>is sleeping</b>.', 'is sleep': 'Falta el <b>-ing</b>: <b>is sleeping</b>.', 'are sleeping': 'Es un gato solo: <b>is sleeping</b>.' }, frase: 'The cat is sleeping now.', porque: '<b>Now</b> avisa que pasa ahora: <b>is</b> y <b>-ing</b>.' },
    { id: 'a3', punto: 'ahora', tipo: 'elegir', es: 'Quiero un café.', q: '___ a coffee.', ops: ['I want', 'I’m wanting', 'I wanting'], ok: ['I want'], frase: 'I want a coffee.', porque: '<b>Want</b> va sin <b>-ing</b>, aunque sea ahora.' },
    { id: 'a4', punto: 'ahora', tipo: 'ordenar', es: 'Mi papá está manejando ahora.', ok: ['My dad is driving now.', 'Now my dad is driving.', 'My dad is now driving.'], frase: 'My dad is driving now.', porque: 'Pasa ahora: <b>is driving</b>.' },
    { id: 'a5', punto: 'ahora', tipo: 'escribir', pide: 'Usá «play»', es: 'Ana juega al tenis los sábados.', q: 'Ana ___ tennis on Saturdays.', ok: ['plays'], errs: { 'is playing': 'Eso es ahora mismo. Los sábados es costumbre: <b>plays</b>.', play: 'Con Ana (ella) va con <b>-s</b>: <b>plays</b>.', playing: 'Es una costumbre: va <b>plays</b>, sin <b>-ing</b>.' }, frase: 'Ana plays tennis on Saturdays.', porque: 'Es costumbre: presente simple, con <b>-s</b>.' },
    { id: 'a6', punto: 'ahora', tipo: 'elegir', es: 'Necesito tu ayuda ahora.', q: '___ your help now.', ops: ['I need', 'I’m needing', 'I needing'], ok: ['I need'], frase: 'I need your help now.', porque: '<b>Need</b> va sin <b>-ing</b>, aunque sea ahora.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá qué estás haciendo ahora y qué está haciendo otra persona.', modelo: 'I’m studying English. My son is playing in the garden.', trad: 'Estoy estudiando inglés. Mi hijo está jugando en el jardín.', mirar: ['Van dos piezas: am, is o are, y el verbo con -ing.', 'Revisá si el verbo pierde la e o repite una letra.'] },
    { id: 'w2', es: 'Llamás a alguien. Preguntale qué está haciendo y escribí su respuesta.', modelo: 'What are you doing? I’m making dinner.', trad: '¿Qué estás haciendo? Estoy haciendo la cena.', mirar: ['Después de what va are, y luego you.', 'La respuesta empieza con I’m.'] },
    { id: 'w3', es: 'Escribí algo que hacés todos los días y algo que ahora no estás haciendo.', modelo: 'I work every day, but I’m not working now.', trad: 'Trabajo todos los días, pero ahora no estoy trabajando.', mirar: ['Lo de siempre va sin -ing.', 'Para decir que no, I’m not, sin don’t.'] },
  ],
  // Pronunciación escrita, con la misma notación que Technical English: la tilde marca la sílaba fuerte.
  pron: `a:a am:am ana:ána are:ar aren't:árent bed:bed boss:bos brother:bráder but:bat carlos:cárlos cat:cat children:chíldren coffee:cófi cook:cuk cooking:cúking dad:dad daughter:dóter day:déi dinner:díner dog:dog doing:dúing drink:drink drinking:drínking
drive:dráiv driving:dráiving eating:íiting english:ínglish every:évri football:fútbol for:for garden:gárden going:góuing he:ji he's:jis help:jelp hi:jái hospital:jóspital husband:jásband i:ái i'm:áim in:in is:is isn't:íssent laura:lóra
leo:líou listening:lísening making:méiking marta:márta martín:martín my:mái name:néim need:níid no:nóu not:not now:náu on:on parents:pérents play:pléi playing:pléing plays:pléis printer:prínter reading:ríiding report:ripórt run:ran
running:ráning saturdays:sáterdeis she:shi she's:shis sister:síster sleeping:slíiping sofía:sofía son:san speaking:spíiking studying:stádiing swimming:suíming tea:tíi tennis:ténis the:de they:déi they're:dér to:tu today:tudéi tv:tiví
us:as waiting:uéiting want:uánt watching:uóching we:ui we're:uír what:uát where:uér work:uérk working:uérking works:uérks writing:ráiting yes:ies you:iu your:ior`,
};
