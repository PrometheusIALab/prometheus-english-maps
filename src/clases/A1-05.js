// Clase «do / does». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A1-05 (oskarko, CC BY 4.0).
export default {
  id: 'A1-05',
  titulo: 'Do y does: preguntar y negar', corto: 'do / does',
  bajada: 'Vas a poder preguntar por la rutina y los gustos de alguien, contestar y decir lo que no hacés.',
  centro: { en: 'do / does', es: 'los ayudantes', texto: 'Son dos palabras que ayudan a <b>preguntar</b> y a <b>negar</b> en presente. No se traducen: en español cambiamos el tono o decimos «no», y en inglés aparece el ayudante.' },
  ramas: [
    {
      punto: 'ayuda', titulo: 'Los ayudantes', resumen: 'Do o does, según la persona',
      texto: ['<b>Does</b> va con una sola persona o cosa: he, she, it. <b>Do</b> va con todas las demás: I, you, we, they.', 'Ayudan a verbos como work, like o live. Con <b>to be</b> no se usan, porque am, is y are se arreglan solos: <b>Are you</b> tired?, y no «Do you are tired?».'],
      cabezas: ['Preguntar', 'Negar', 'Con quién'],
      tabla: [['do', 'don’t', 'I, you, we, they'], ['does', 'doesn’t', 'he, she, it']],
      frases: [['Do you work here?', '¿Trabajás acá?'], ['Does she work here?', '¿Ella trabaja acá?'], ['Are you tired?', '¿Estás cansado?']],
      error: ['Do you are tired?', 'Are you tired?'],
      guiada: { es: '¿Tu hermano vive acá?', q: '___ your brother live here?', frase: 'Does your brother live here?', ok: 'Does', ops: { Do: 'Tu hermano es uno solo, como <b>he</b>. Con he va <b>does</b>.', Does: '<b>Your brother</b> es <b>he</b>: va <b>does</b>.', Is: '<b>Is</b> es de to be. Acá el verbo es <b>live</b>, y su ayudante es <b>does</b>.' } },
    },
    {
      punto: 'negar', titulo: 'Decir que no', resumen: 'Don’t o doesn’t antes del verbo',
      texto: ['Poné <b>don’t</b> o <b>doesn’t</b> justo <b>antes del verbo</b>: I <b>don’t</b> like coffee. Un «no» solo no alcanza: «I no like» no se dice.', '<b>Don’t</b> es do not y <b>doesn’t</b> es does not. Las formas completas también están bien, pero al hablar casi siempre se usan las cortas.'],
      frases: [['I don’t like coffee.', 'No me gusta el café.'], ['We don’t work on Sundays.', 'No trabajamos los domingos.'], ['He doesn’t speak English.', 'Él no habla inglés.']],
      error: ['I no like coffee.', 'I don’t like coffee.'],
      guiada: { es: 'Mi jefa no trabaja los viernes.', q: 'My boss ___ work on Fridays.', frase: 'My boss doesn’t work on Fridays.', ok: 'doesn’t', ops: { 'don’t': 'Tu jefa es una sola persona, como <b>she</b>. Va <b>doesn’t</b>.', no: 'En inglés no alcanza con «no». Hace falta el ayudante: <b>doesn’t</b>.', 'doesn’t': '<b>My boss</b> es <b>she</b>: va <b>doesn’t</b>.' } },
    },
    {
      punto: 'pregunta', titulo: 'Preguntar', resumen: 'El ayudante va primero',
      texto: ['El orden es siempre el mismo: <b>ayudante, persona, verbo</b>. <b>Do</b> you <b>like</b> tea?', 'En español alcanza con el tono: «¿Te gusta el té?». En inglés, sin <b>do</b> o <b>does</b> adelante, la pregunta queda incompleta.'],
      frases: [['Do you like tea?', '¿Te gusta el té?'], ['Do they live in Salta?', '¿Ellos viven en Salta?'], ['Does the bus stop here?', '¿El colectivo para acá?']],
      error: ['You like tea?', 'Do you like tea?'],
      guiada: { es: '¿Tus amigos hablan inglés?', q: '___ English?', frase: 'Do your friends speak English?', ok: 'Do your friends speak', ops: { 'Your friends speak': 'Falta el ayudante. Una pregunta empieza con <b>do</b> o <b>does</b>.', 'Do your friends speak': 'Ayudante, persona y verbo, en ese orden.', 'Speak your friends': 'El verbo no pasa adelante. Lo que va primero es el ayudante: <b>do</b>.' } },
    },
    {
      punto: 'corta', titulo: 'Contestar corto', resumen: 'Yes, I do. No, she doesn’t.',
      texto: ['Decir solo yes o no puede sonar seco. Lo común es repetir <b>el ayudante</b>, no el verbo: Do you like tea? Yes, I <b>do</b>.', 'Después de yes o no va <b>I, he, she, it, we</b> o <b>they</b>, no el nombre: Does Ana work here? Yes, <b>she</b> does.'],
      frases: [['Yes, I do.', 'Sí.'], ['No, we don’t.', 'No.'], ['No, she doesn’t.', 'No.']],
      error: ['Yes, I like.', 'Yes, I do.'],
      guiada: { es: '¿Leo trabaja acá? Sí.', q: 'Does Leo work here? Yes, ___.', frase: 'Yes, he does.', ok: 'he does', ops: { 'he works': 'En la respuesta corta no se repite el verbo. Va el ayudante: <b>does</b>.', 'he do': 'Con <b>he</b> el ayudante es <b>does</b>.', 'he does': 'La pregunta empieza con <b>does</b>, y la respuesta corta termina con <b>does</b>.' } },
    },
    {
      punto: 'una', titulo: 'Una sola -s', resumen: 'Si hay does, el verbo va sin -s',
      texto: ['Con he, she e it hay <b>una sola -s</b> por frase. Si no hay ayudante, la lleva el verbo: she work<b>s</b>.', 'Si aparece <b>does</b> o <b>doesn’t</b>, la -s ya está ahí y el verbo vuelve a su forma original: she doesn’t <b>work</b>. Por eso también vuelve <b>have</b>, y no has.'],
      cabezas: ['Con she', 'Negar', 'Verbo'],
      tabla: [['works', 'doesn’t work', 'work'], ['watches', 'doesn’t watch', 'watch'], ['studies', 'doesn’t study', 'study'], ['has', 'doesn’t have', 'have']],
      frases: [['She doesn’t drink coffee.', 'Ella no toma café.'], ['Does he play football?', '¿Él juega al fútbol?'], ['My sister doesn’t have a car.', 'Mi hermana no tiene auto.']],
      error: ['She doesn’t likes tea.', 'She doesn’t like tea.'],
      guiada: { es: '¿Ella estudia a la noche?', q: 'Does she ___ at night?', frase: 'Does she study at night?', ok: 'study', ops: { studies: 'La -s ya está en <b>does</b>. El verbo va sin nada: <b>study</b>.', study: 'La -s ya está en <b>does</b>, así que el verbo queda en su forma original.', studys: 'Sobra la -s: ya está en <b>does</b>.' } },
    },
    {
      punto: 'dato', titulo: 'Preguntar un dato', resumen: 'Where, what, when, what time',
      texto: ['La palabra de pregunta va adelante de todo y el resto no cambia: <b>Where</b> do you live?', '<b>Where</b> es dónde, <b>what</b> es qué, <b>when</b> es cuándo y <b>what time</b> es a qué hora.'],
      frases: [['Where do you live?', '¿Dónde vivís?'], ['What does she want?', '¿Qué quiere ella?'], ['When do you study?', '¿Cuándo estudiás?'], ['What time does the class start?', '¿A qué hora empieza la clase?']],
      error: ['Where you live?', 'Where do you live?'],
      guiada: { es: '¿Dónde trabaja tu hermana?', q: 'Where ___ work?', frase: 'Where does your sister work?', ok: 'does your sister', ops: { 'your sister': 'Falta el ayudante. Va justo después de <b>where</b>: <b>does</b>.', 'does your sister': 'Primero <b>where</b>, después el ayudante, la persona y el verbo.', 'do your sister': 'Tu hermana es <b>she</b>: el ayudante es <b>does</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'El primer día', texto: 'Diego empieza en una oficina y Paula le hace algunas preguntas.',
    lineas: [
      ['Paula', 'Hi! Do you live here in Rosario?', '¡Hola! ¿Vivís acá en Rosario?', 'pregunta'],
      ['Diego', 'Yes, I do.', 'Sí.', 'corta'],
      ['Paula', 'What time do you start?', '¿A qué hora empezás?', 'dato'],
      ['Diego', 'I start at nine. I don’t work on Fridays.', 'Empiezo a las nueve. No trabajo los viernes.', 'negar'],
      ['Paula', 'Does your wife work here?', '¿Tu esposa trabaja acá?', 'ayuda'],
      ['Diego', 'No, she doesn’t work here. She works in a hospital.', 'No, ella no trabaja acá. Trabaja en un hospital.', 'una'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase)
  ejercicios: [
    { id: 'a1', punto: 'ayuda', tipo: 'elegir', es: '¿Ellos trabajan acá?', q: '___ they work here?', ops: ['Do', 'Does', 'Are'], ok: ['Do'], frase: 'Do they work here?', porque: 'Con <b>they</b> va <b>do</b>.' },
    { id: 'a2', punto: 'ayuda', tipo: 'escribir', es: '¿Marta vive en Chile?', q: '___ Marta live in Chile?', ok: ['Does'], errs: { do: 'Marta es una sola persona, como <b>she</b>. Va <b>does</b>.', is: '<b>Is</b> es de to be. El verbo acá es <b>live</b>: va <b>does</b>.' }, frase: 'Does Marta live in Chile?', porque: 'Marta es <b>she</b>: va <b>does</b>.' },
    { id: 'a3', punto: 'ayuda', tipo: 'elegir', es: '¿Tenés hambre?', q: '___ hungry?', ops: ['Are you', 'Do you', 'Do you are'], ok: ['Are you'], frase: 'Are you hungry?', porque: '«Tener hambre» se dice con <b>to be</b>, y to be no usa <b>do</b>.' },
    { id: 'a4', punto: 'ayuda', tipo: 'escribir', es: '¿Tus padres necesitan ayuda?', q: '___ your parents need help?', ok: ['Do'], errs: { does: 'Tus padres son dos, como <b>they</b>. Va <b>do</b>.', are: '<b>Are</b> es de to be. El verbo acá es <b>need</b>: va <b>do</b>.' }, frase: 'Do your parents need help?', porque: 'Tus padres son dos, como <b>they</b>: va <b>do</b>.' },
    { id: 'a5', punto: 'ayuda', tipo: 'elegir', es: '¿El tren sale a las seis?', q: '___ the train leave at six?', ops: ['Does', 'Do', 'Is'], ok: ['Does'], frase: 'Does the train leave at six?', porque: 'El tren es una cosa, <b>it</b>: va <b>does</b>.' },
    { id: 'a6', punto: 'ayuda', tipo: 'elegir', es: '¿Cuál está bien?', q: '', ops: ['Is she tired?', 'Does she tired?', 'Does she is tired?'], ok: ['Is she tired?'], frase: 'Is she tired?', porque: '«Está cansada» usa <b>to be</b>, que pregunta solo: <b>Is she</b>.' },

    { id: 'n1', punto: 'negar', tipo: 'elegir', es: 'No me gusta el té.', q: 'I ___ tea.', ops: ['don’t like', 'no like', 'doesn’t like'], ok: ['don’t like'], frase: 'I don’t like tea.', porque: 'Con <b>I</b> va <b>don’t</b>, antes del verbo.' },
    { id: 'n2', punto: 'negar', tipo: 'escribir', es: 'Ella no vive acá.', q: 'She ___ live here.', ok: ['doesn’t', 'does not'], errs: { 'don’t': 'Con <b>she</b> va <b>doesn’t</b>.', no: 'No alcanza con «no»: hace falta <b>doesn’t</b>.', 'isn’t': '<b>Isn’t</b> es de to be. El verbo acá es <b>live</b>: va <b>doesn’t</b>.' }, frase: 'She doesn’t live here.', porque: 'Con <b>she</b> va <b>doesn’t</b>.' },
    { id: 'n3', punto: 'negar', tipo: 'ordenar', es: 'No trabajamos los lunes.', ok: ['We don’t work on Mondays.', 'On Mondays we don’t work.'], frase: 'We don’t work on Mondays.', porque: 'Persona, <b>don’t</b>, verbo y al final cuándo.' },
    { id: 'n4', punto: 'negar', tipo: 'escribir', es: 'Mis amigos no hablan español.', q: 'My friends ___ speak Spanish.', ok: ['don’t', 'do not'], errs: { 'doesn’t': 'Tus amigos son varios, como <b>they</b>. Va <b>don’t</b>.', no: 'No alcanza con «no»: hace falta <b>don’t</b>.', 'aren’t': '<b>Aren’t</b> es de to be. El verbo acá es <b>speak</b>: va <b>don’t</b>.' }, frase: 'My friends don’t speak Spanish.', porque: 'Tus amigos son varios, como <b>they</b>: va <b>don’t</b>.' },
    { id: 'n5', punto: 'negar', tipo: 'elegir', es: 'El colectivo no para acá.', q: 'The bus ___ here.', ops: ['doesn’t stop', 'don’t stop', 'no stop'], ok: ['doesn’t stop'], frase: 'The bus doesn’t stop here.', porque: 'El colectivo es <b>it</b>: va <b>doesn’t</b>.' },
    { id: 'n6', punto: 'negar', tipo: 'escribir', pide: 'Pasala a negativo', es: 'No tomo café.', q: 'I drink coffee. → ___', ok: ['I don’t drink coffee.', 'I do not drink coffee.'], errs: { 'I no drink coffee.': 'No alcanza con «no»: hace falta <b>don’t</b>.', 'I doesn’t drink coffee.': 'Con <b>I</b> va <b>don’t</b>.' }, frase: 'I don’t drink coffee.', porque: '<b>Don’t</b> va entre la persona y el verbo.' },

    { id: 'p1', punto: 'pregunta', tipo: 'elegir', es: '¿Te gusta el café?', q: '', ops: ['Do you like coffee?', 'You like coffee?', 'Like you coffee?'], ok: ['Do you like coffee?'], frase: 'Do you like coffee?', porque: 'Ayudante, persona y verbo: <b>Do you like</b>.' },
    { id: 'p2', punto: 'pregunta', tipo: 'ordenar', es: '¿Tu hermana trabaja en un banco?', ok: ['Does your sister work in a bank?'], frase: 'Does your sister work in a bank?', porque: 'Empieza el ayudante, <b>does</b>. Después la persona y el verbo.' },
    { id: 'p3', punto: 'pregunta', tipo: 'escribir', pide: 'Escribí dos palabras', es: '¿Necesitás una computadora?', q: '___ need a computer?', ok: ['Do you'], errs: { you: 'Falta el ayudante adelante: <b>do</b>.', 'are you': '<b>Are</b> es de to be. Con <b>need</b> va <b>do</b>.', 'does you': 'Con <b>you</b> va <b>do</b>.', 'you do': 'El ayudante va primero, antes de la persona.' }, frase: 'Do you need a computer?', porque: 'Primero el ayudante y después la persona: <b>Do you</b>.' },
    { id: 'p4', punto: 'pregunta', tipo: 'ordenar', es: '¿Ellos abren los domingos?', ok: ['Do they open on Sundays?'], frase: 'Do they open on Sundays?', porque: '<b>Do</b>, después <b>they</b>, después el verbo y al final cuándo.' },
    { id: 'p5', punto: 'pregunta', tipo: 'escribir', pide: 'Pasala a pregunta', es: '¿Vivís en Salta?', q: 'You live in Salta. → ___', ok: ['Do you live in Salta?'], errs: { 'You live in Salta?': 'El tono no alcanza: falta <b>do</b> al principio.', 'Are you live in Salta?': '<b>Are</b> es de to be. Con <b>live</b> va <b>do</b>.', 'Does you live in Salta?': 'Con <b>you</b> va <b>do</b>.' }, frase: 'Do you live in Salta?', porque: 'Alcanza con poner <b>do</b> adelante.' },
    { id: 'p6', punto: 'pregunta', tipo: 'elegir', es: '¿Ana habla inglés?', q: '', ops: ['Does Ana speak English?', 'Ana does speak English?', 'Speak Ana English?'], ok: ['Does Ana speak English?'], frase: 'Does Ana speak English?', porque: 'El ayudante va antes de la persona: <b>Does Ana</b>.' },

    { id: 'c1', punto: 'corta', tipo: 'elegir', es: '¿Te gusta el té? Sí.', q: 'Do you like tea? Yes, ___.', ops: ['I do', 'I like', 'I am'], ok: ['I do'], frase: 'Yes, I do.', porque: 'Se repite el ayudante de la pregunta, no el verbo.' },
    { id: 'c2', punto: 'corta', tipo: 'escribir', es: '¿Ella trabaja acá? No.', q: 'Does she work here? No, she ___.', ok: ['doesn’t', 'does not'], errs: { 'don’t': 'Con <b>she</b> va <b>doesn’t</b>.', 'isn’t': 'La pregunta empieza con <b>does</b>, así que se contesta con <b>doesn’t</b>.', does: 'Después de <b>no</b> va la forma negativa: <b>doesn’t</b>.' }, casi: { 'doesn’t work': 'Está bien dicho, pero es más largo. La respuesta corta termina en <b>doesn’t</b>.' }, frase: 'No, she doesn’t.', porque: 'La pregunta va con <b>does</b> y la respuesta negativa con <b>doesn’t</b>.' },
    { id: 'c3', punto: 'corta', tipo: 'elegir', es: '¿Tus padres viven acá? Sí.', q: 'Do your parents live here? Yes, ___.', ops: ['they do', 'they does', 'they live'], ok: ['they do'], frase: 'Yes, they do.', porque: 'Tus padres son <b>they</b>, y con they va <b>do</b>.' },
    { id: 'c4', punto: 'corta', tipo: 'escribir', es: '¿Trabajás los domingos? No.', q: 'Do you work on Sundays? No, I ___.', ok: ['don’t', 'do not'], errs: { 'doesn’t': 'Con <b>I</b> va <b>don’t</b>.', do: 'Después de <b>no</b> va la forma negativa: <b>don’t</b>.', 'am not': 'La pregunta empieza con <b>do</b>, así que se contesta con <b>don’t</b>.' }, casi: { 'don’t work': 'Está bien dicho, pero es más largo. La respuesta corta termina en <b>don’t</b>.' }, frase: 'No, I don’t.', porque: 'La pregunta va con <b>do</b> y la respuesta negativa con <b>don’t</b>.' },
    { id: 'c5', punto: 'corta', tipo: 'elegir', es: '¿Martín juega al tenis? Sí.', q: 'Does Martín play tennis? Yes, ___.', ops: ['he does', 'he plays', 'Martín do'], ok: ['he does'], frase: 'Yes, he does.', porque: 'Martín pasa a ser <b>he</b>, y se repite el ayudante: <b>does</b>.' },
    { id: 'c6', punto: 'corta', tipo: 'elegir', es: '¿Estás cansado? Sí.', q: 'Are you tired? Yes, ___.', ops: ['I am', 'I do', 'I tired'], ok: ['I am'], frase: 'Yes, I am.', porque: 'Se contesta con lo mismo que pregunta. Acá no hay <b>do</b>: es <b>to be</b>.' },

    { id: 's1', punto: 'una', tipo: 'elegir', es: 'A Leo no le gusta el café.', q: 'Leo doesn’t ___ coffee.', ops: ['like', 'likes', 'liking'], ok: ['like'], frase: 'Leo doesn’t like coffee.', porque: 'La -s ya está en <b>doesn’t</b>: el verbo va sin -s.' },
    { id: 's2', punto: 'una', tipo: 'escribir', pide: 'Completá con «watch»', es: '¿Ella mira las noticias?', q: 'Does she ___ the news?', ok: ['watch'], errs: { watches: 'La terminación ya está en <b>does</b>. El verbo vuelve a <b>watch</b>.' }, frase: 'Does she watch the news?', porque: 'Con <b>does</b>, el verbo va en su forma original.' },
    { id: 's3', punto: 'una', tipo: 'escribir', pide: 'Completá con «have»', es: 'Mi hermano no tiene auto.', q: 'My brother doesn’t ___ a car.', ok: ['have'], errs: { has: 'Con <b>doesn’t</b>, <b>has</b> vuelve a su forma original: <b>have</b>.' }, frase: 'My brother doesn’t have a car.', porque: 'Con <b>doesn’t</b>, <b>has</b> vuelve a ser <b>have</b>.' },
    { id: 's4', punto: 'una', tipo: 'elegir', es: 'Ella trabaja a la noche.', q: 'She ___ at night.', ops: ['works', 'work', 'does works'], ok: ['works'], frase: 'She works at night.', porque: 'Acá no hay ayudante, así que la -s la lleva el verbo.' },
    { id: 's5', punto: 'una', tipo: 'escribir', pide: 'Pasala a negativo', es: 'Él no estudia los viernes.', q: 'He studies on Fridays. → ___', ok: ['He doesn’t study on Fridays.', 'He does not study on Fridays.'], errs: { 'He doesn’t studies on Fridays.': 'Quedaron dos -s. Con <b>doesn’t</b>, el verbo vuelve a <b>study</b>.', 'He don’t study on Fridays.': 'Con <b>he</b> va <b>doesn’t</b>.', 'He don’t studies on Fridays.': 'La -s pasa al ayudante: <b>doesn’t study</b>.' }, frase: 'He doesn’t study on Fridays.', porque: 'La -s pasa a <b>doesn’t</b> y el verbo vuelve a <b>study</b>.' },
    { id: 's6', punto: 'una', tipo: 'elegir', es: '¿La clase termina a las cinco?', q: '', ops: ['Does the class finish at five?', 'Does the class finishes at five?', 'Do the class finishes at five?'], ok: ['Does the class finish at five?'], frase: 'Does the class finish at five?', porque: 'Una sola -s, y está en <b>does</b>.' },

    { id: 'd1', punto: 'dato', tipo: 'elegir', es: '¿Dónde viven tus padres?', q: '', ops: ['Where do your parents live?', 'Where your parents live?', 'Where live your parents?'], ok: ['Where do your parents live?'], frase: 'Where do your parents live?', porque: 'Después de <b>where</b> va el ayudante, y recién ahí la persona.' },
    { id: 'd2', punto: 'dato', tipo: 'escribir', es: '¿Qué quiere él?', q: 'What ___ he want?', ok: ['does'], errs: { do: 'Con <b>he</b> va <b>does</b>.', is: '<b>Is</b> es de to be. El verbo acá es <b>want</b>: va <b>does</b>.' }, frase: 'What does he want?', porque: 'Con <b>he</b> va <b>does</b>, también después de <b>what</b>.' },
    { id: 'd3', punto: 'dato', tipo: 'ordenar', es: '¿Dónde trabajás?', ok: ['Where do you work?'], frase: 'Where do you work?', porque: 'Dónde, ayudante, persona y verbo.' },
    { id: 'd4', punto: 'dato', tipo: 'elegir', es: '¿Cuándo empieza la clase?', q: '___ does the class start?', ops: ['When', 'Where', 'What'], ok: ['When'], frase: 'When does the class start?', porque: '<b>When</b> es cuándo. <b>Where</b> es dónde y <b>what</b> es qué.' },
    { id: 'd5', punto: 'dato', tipo: 'ordenar', es: '¿A qué hora abre el banco?', ok: ['What time does the bank open?'], frase: 'What time does the bank open?', porque: '<b>What time</b> va junto y adelante. El resto sigue igual: <b>does the bank open</b>.' },
    { id: 'd6', punto: 'dato', tipo: 'escribir', pide: 'Escribí dos palabras', es: '¿Dónde estudiás?', q: 'Where ___ study?', ok: ['do you'], errs: { you: 'Falta el ayudante: <b>do</b>.', 'are you': '<b>Are</b> es de to be. Con <b>study</b> va <b>do</b>.', 'does you': 'Con <b>you</b> va <b>do</b>.', 'you do': 'El ayudante va antes de la persona.' }, frase: 'Where do you study?', porque: 'Después de <b>where</b> van el ayudante y la persona: <b>do you</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá tres cosas que no hacés o que no te gustan.', modelo: 'I don’t like tea. I don’t work on Sundays. I don’t have a car.', trad: 'No me gusta el té. No trabajo los domingos. No tengo auto.', mirar: ['Con I va don’t.', 'Don’t está justo antes del verbo.', 'No quedó ningún «I no».'] },
    { id: 'w2', es: 'Escribí tres preguntas para conocer a un compañero nuevo.', modelo: 'Where do you live? Do you like football? What time do you start?', trad: '¿Dónde vivís? ¿Te gusta el fútbol? ¿A qué hora empezás?', mirar: ['Todas tienen do, menos las de to be.', 'El ayudante va antes de you.', 'Terminan con signo de pregunta.'] },
    { id: 'w3', es: 'Contá qué hace y qué no hace alguien de tu familia.', modelo: 'My sister works in a bank. She doesn’t work on Fridays. She doesn’t drink coffee.', trad: 'Mi hermana trabaja en un banco. No trabaja los viernes. No toma café.', mirar: ['Sin ayudante, el verbo lleva -s.', 'Con doesn’t, el verbo va sin -s.', 'Hay una sola -s en cada frase.'] },
  ],
  // Pronunciación escrita, con la misma notación que Technical English: la tilde marca la sílaba fuerte.
  pron: `a:a am:am ana:ána are:ar at:at bank:bank boss:bos brother:bráder bus:bas car:car chile:chíli class:clas coffee:cófi computer:kompiúter do:du does:das doesn't:dásnt don't:dóunt drink:drink
english:ínglish finish:fínish five:fáiv football:fútbol fridays:fráideis friends:frends has:jas have:jav he:ji help:jelp here:jíer hi:jái hospital:jóspital hungry:jángri i:ái in:in is:is
leave:líiv leo:líou like:láik live:liv marta:márta martín:martín mondays:mándeis my:mái need:níid news:nius night:náit nine:náin no:nóu on:on open:óupen parents:pérents play:pléi rosario:rosário
salta:sálta she:shi sister:síster six:siks spanish:spánish speak:spíik start:start stop:stop studies:stádis study:stádi sundays:sándeis tea:tíi tennis:ténis the:de they:déi time:táim train:tréin tired:táierd
want:uánt watch:uóch watches:uóches we:ui what:uát when:uén where:uér wife:uáif work:uérk works:uérks yes:ies you:iu your:ior`,
};
