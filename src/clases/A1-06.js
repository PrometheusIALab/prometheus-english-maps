// Clase «adverbios de frecuencia». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A1-06 (oskarko, CC BY 4.0).
export default {
  id: 'A1-06',
  titulo: 'Always, never: cada cuánto', corto: 'always, never',
  bajada: 'Vas a poder decir cada cuánto hacés algo y preguntárselo a otra persona.',
  centro: { en: 'always, sometimes, never', es: 'cada cuánto', texto: 'Son palabras para contar si algo pasa <b>siempre</b>, <b>a veces</b> o <b>nunca</b>. Lo que más cuesta no es el significado, sino el lugar: en inglés tienen una posición bastante fija.' },
  ramas: [
    {
      punto: 'escala', titulo: 'De siempre a nunca', resumen: 'Cinco palabras, de más a menos',
      texto: ['Estas cinco alcanzan para casi todo. Los porcentajes son una guía, no una cuenta exacta.', '<b>Usually</b> es lo que hacés casi siempre. <b>Often</b> es muchas veces, pero no tanto como usually.'],
      cabezas: ['Palabra', 'Más o menos', 'En español'],
      tabla: [['always', '100 %', 'siempre'], ['usually', '90 %', 'casi siempre'], ['often', '70 %', 'muchas veces'], ['sometimes', '50 %', 'a veces'], ['never', '0 %', 'nunca']],
      frases: [['I always drink coffee.', 'Siempre tomo café.'], ['We usually start at nine.', 'Casi siempre empezamos a las nueve.'], ['She never works on Sundays.', 'Ella nunca trabaja los domingos.']],
      guiada: { es: 'A veces cocino.', q: 'I ___ cook.', frase: 'I sometimes cook.', ok: 'sometimes', ops: { always: '<b>Always</b> es siempre. «A veces» es <b>sometimes</b>.', never: '<b>Never</b> es nunca. «A veces» es <b>sometimes</b>.', sometimes: '<b>Sometimes</b> es «a veces», más o menos la mitad de las veces.' } },
    },
    {
      punto: 'antes', titulo: 'Antes del verbo', resumen: 'I always play, y no «I play always»',
      texto: ['Con verbos como work, play o drink, la palabra va <b>entre la persona y el verbo</b>: I <b>always</b> work. En español podés decir «trabajo siempre»; en inglés, ese orden suena mal.', 'La <b>-s</b> de he, she, it sigue en el verbo: he always work<b>s</b>. Y <b>sometimes</b> es más libre: también puede ir al principio, <b>Sometimes</b> I cook.'],
      frases: [['I always play football on Fridays.', 'Siempre juego al fútbol los viernes.'], ['My boss usually starts at eight.', 'Mi jefa casi siempre empieza a las ocho.'], ['Sometimes we work at home.', 'A veces trabajamos en casa.']],
      error: ['I play always football.', 'I always play football.'],
      guiada: { es: 'Leo siempre toma té.', q: 'Leo ___ tea.', frase: 'Leo always drinks tea.', ok: 'always drinks', ops: { 'drinks always': '<b>Always</b> va antes del verbo: <b>always drinks</b>.', 'always drink': 'El lugar está bien, pero Leo es <b>he</b> y al verbo le falta la <b>-s</b>.', 'always drinks': 'Primero <b>always</b> y después el verbo, con su <b>-s</b>.' } },
    },
    {
      punto: 'be', titulo: 'Después de to be', resumen: 'I’m always, she is never',
      texto: ['Con <b>am</b>, <b>is</b> y <b>are</b> es al revés: la palabra va <b>después</b>. She is <b>always</b> late.', 'Fijate en el verbo de la frase. Si es to be, después. Si es cualquier otro, antes.'],
      frases: [['I’m always tired on Mondays.', 'Siempre estoy cansado los lunes.'], ['The office is never cold.', 'En la oficina nunca hace frío.'], ['They are often late.', 'Muchas veces llegan tarde.']],
      error: ['She always is late.', 'She is always late.'],
      guiada: { es: 'Mi hermano siempre tiene hambre.', q: 'My brother ___ hungry.', frase: 'My brother is always hungry.', ok: 'is always', ops: { 'always is': 'Con <b>is</b> el orden cambia: <b>always</b> va después.', 'is always': 'El verbo es <b>is</b>, de to be: <b>always</b> va después.', always: 'Falta el verbo. «Tener hambre» se dice con to be: <b>is always</b>.' } },
    },
    {
      punto: 'nunca', titulo: 'Never ya dice que no', resumen: 'Sin don’t ni doesn’t',
      texto: ['En español usamos dos palabras: «<b>no</b> tomo café <b>nunca</b>». En inglés alcanza con <b>never</b>, porque ya es negativa: I <b>never</b> drink coffee.', 'Por eso don’t y never no van juntas. Y como no hay doesn’t, el verbo conserva su <b>-s</b>: she never drink<b>s</b> coffee.'],
      frases: [['I never drink coffee at night.', 'Nunca tomo café a la noche.'], ['He never watches the news.', 'Él nunca mira las noticias.'], ['We are never late.', 'Nunca llegamos tarde.']],
      error: ['I don’t never cook.', 'I never cook.'],
      guiada: { es: 'Ana no trabaja nunca los sábados.', q: 'Ana ___ on Saturdays.', frase: 'Ana never works on Saturdays.', ok: 'never works', ops: { 'doesn’t never work': 'Son dos negaciones. Con <b>never</b> sobra <b>doesn’t</b>.', 'never works': '<b>Never</b> ya niega, y el verbo conserva la <b>-s</b>.', 'never work': 'Ana es <b>she</b> y no hay doesn’t: el verbo lleva <b>-s</b>.' } },
    },
    {
      punto: 'veces', titulo: 'Una vez, dos veces', resumen: 'Once a week, twice a month',
      texto: ['Una vez es <b>once</b> y dos veces es <b>twice</b>. Desde tres se usa el número y <b>times</b>: three <b>times</b>, four <b>times</b>.', '«Por semana» es <b>a week</b> y «por mes» es <b>a month</b>. Todo eso va <b>al final</b> de la frase, igual que every day.'],
      frases: [['I run twice a week.', 'Corro dos veces por semana.'], ['We have a meeting once a month.', 'Tenemos una reunión una vez por mes.'], ['She studies three times a week.', 'Ella estudia tres veces por semana.']],
      error: ['I run every days.', 'I run every day.'],
      guiada: { es: 'Cocino una vez por semana.', q: 'I cook ___ a week.', frase: 'I cook once a week.', ok: 'once', ops: { one: '<b>One</b> es el número uno. «Una vez» es <b>once</b>.', twice: '<b>Twice</b> es dos veces. «Una vez» es <b>once</b>.', once: '<b>Once</b> es «una vez». Se escribe como el número once del español, pero no tiene nada que ver.' } },
    },
    {
      punto: 'cuanto', titulo: 'Preguntar cada cuánto', resumen: 'How often do you…?',
      texto: ['«¿Cada cuánto?» es <b>How often</b>. Después sigue la pregunta de siempre, con <b>do</b> o <b>does</b>: How often <b>do you</b> run?', 'Para contestar alcanza con la frecuencia: <b>Twice a week</b>, <b>Every day</b>. También podés preguntar por una sola: Do you <b>often</b> cook?'],
      frases: [['How often do you play tennis?', '¿Cada cuánto jugás al tenis?'], ['How often does the train stop here?', '¿Cada cuánto para el tren acá?'], ['Do you often work at night?', '¿Trabajás muchas veces de noche?']],
      error: ['How often you cook?', 'How often do you cook?'],
      guiada: { es: '¿Cada cuánto corre tu hermana?', q: 'How often ___ run?', frase: 'How often does your sister run?', ok: 'does your sister', ops: { 'your sister': 'Falta el ayudante. Después de <b>How often</b> va <b>does</b>.', 'do your sister': 'Tu hermana es <b>she</b>: el ayudante es <b>does</b>.', 'does your sister': '<b>How often</b>, ayudante, persona y verbo.' } },
    },
  ],
  dialogo: {
    titulo: 'Después del trabajo', texto: 'Paula invita a Diego a jugar al tenis.',
    lineas: [
      ['Paula', 'How often do you play tennis?', '¿Cada cuánto jugás al tenis?', 'cuanto'],
      ['Diego', 'I play once a month. And you?', 'Juego una vez por mes. ¿Y vos?', 'veces'],
      ['Paula', 'I usually play on Fridays.', 'Casi siempre juego los viernes.', 'escala'],
      ['Diego', 'I’m always tired on Fridays.', 'Los viernes siempre estoy cansado.', 'be'],
      ['Paula', 'I never play at night. I start at five.', 'Nunca juego de noche. Empiezo a las cinco.', 'nunca'],
      ['Diego', 'Great! I always finish work at four.', '¡Buenísimo! Siempre termino de trabajar a las cuatro.', 'antes'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase)
  ejercicios: [
    { id: 'e1', punto: 'escala', tipo: 'elegir', es: 'Siempre tomo té.', q: 'I ___ drink tea.', ops: ['always', 'often', 'never'], ok: ['always'], frase: 'I always drink tea.', porque: '<b>Always</b> es siempre.' },
    { id: 'e2', punto: 'escala', tipo: 'escribir', es: 'Nunca corro.', q: 'I ___ run.', ok: ['never'], errs: { always: '<b>Always</b> es siempre. «Nunca» es <b>never</b>.', 'don’t never': 'Son dos negaciones. Alcanza con <b>never</b>.', no: '«Nunca» es <b>never</b>.' }, casi: { 'don’t': '«I don’t run» es correcto, pero quiere decir «no corro». Acá buscamos «nunca».' }, frase: 'I never run.', porque: '<b>Never</b> es nunca.' },
    { id: 'e3', punto: 'escala', tipo: 'elegir', es: 'Trabajo en casa casi siempre, un 90 % de los días.', q: 'I ___ work at home.', ops: ['usually', 'sometimes', 'never'], ok: ['usually'], frase: 'I usually work at home.', porque: '<b>Usually</b> es lo que pasa casi siempre.' },
    { id: 'e4', punto: 'escala', tipo: 'escribir', es: 'A veces cocinamos.', q: 'We ___ cook.', ok: ['sometimes'], errs: { sometime: 'Falta la <b>s</b> final: <b>sometimes</b>.', 'some times': 'Va todo junto: <b>sometimes</b>.', always: '<b>Always</b> es siempre. «A veces» es <b>sometimes</b>.' }, frase: 'We sometimes cook.', porque: '<b>Sometimes</b> es «a veces» y se escribe todo junto.' },
    { id: 'e5', punto: 'escala', tipo: 'elegir', es: '¿Cuál es más que «sometimes»?', q: '', ops: ['often', 'never', 'sometimes'], ok: ['often'], frase: 'I often cook.', porque: '<b>Often</b> es muchas veces. <b>Sometimes</b>, a veces.' },
    { id: 'e6', punto: 'escala', tipo: 'elegir', es: '¿Cuál quiere decir «nunca»?', q: '', ops: ['never', 'often', 'usually'], ok: ['never'], frase: 'She never cooks.', porque: '<b>Never</b> es nunca, el 0 %.' },

    { id: 'a1', punto: 'antes', tipo: 'elegir', es: 'Siempre juego al tenis los viernes.', q: 'I ___ tennis on Fridays.', ops: ['always play', 'play always', 'am always play'], ok: ['always play'], frase: 'I always play tennis on Fridays.', porque: '<b>Always</b> va antes del verbo.' },
    { id: 'a2', punto: 'antes', tipo: 'ordenar', es: 'Siempre empezamos a las ocho.', ok: ['We always start at eight.'], frase: 'We always start at eight.', porque: 'Persona, <b>always</b>, verbo y al final la hora.' },
    { id: 'a3', punto: 'antes', tipo: 'escribir', pide: 'Escribí dos palabras, con «cook»', es: 'Mi hermana siempre cocina.', q: 'My sister ___.', ok: ['always cooks'], errs: { 'cooks always': 'Es al revés: <b>always</b> va antes del verbo.', 'always cook': 'Tu hermana es <b>she</b>: al verbo le falta la <b>-s</b>.', 'is always cook': 'Sobra <b>is</b>. El verbo es <b>cooks</b>.' }, frase: 'My sister always cooks.', porque: '<b>Always</b> antes del verbo, y el verbo con <b>-s</b>.' },
    { id: 'a4', punto: 'antes', tipo: 'elegir', es: 'Él siempre termina a las seis.', q: '', ops: ['He always finishes at six.', 'He finishes always at six.', 'He always finish at six.'], ok: ['He always finishes at six.'], frase: 'He always finishes at six.', porque: '<b>Always</b> va antes del verbo, que con <b>he</b> termina en <b>-es</b>.' },
    { id: 'a5', punto: 'antes', tipo: 'ordenar', es: 'A veces trabajo de noche.', ok: ['I sometimes work at night.', 'Sometimes I work at night.', 'I work at night sometimes.'], frase: 'I sometimes work at night.', porque: '<b>Sometimes</b> puede ir antes del verbo, al principio o al final.' },
    { id: 'a6', punto: 'antes', tipo: 'escribir', pide: 'Agregá «always»', es: 'Siempre tomo café a la mañana.', q: 'I drink coffee in the morning. → ___', ok: ['I always drink coffee in the morning.'], errs: { 'I drink always coffee in the morning.': 'Es al revés: <b>always</b> va antes de <b>drink</b>.', 'Always I drink coffee in the morning.': '<b>Always</b> no va al principio. Va entre <b>I</b> y <b>drink</b>.', 'I drink coffee always in the morning.': '<b>Always</b> va antes del verbo: I <b>always drink</b>.' }, frase: 'I always drink coffee in the morning.', porque: '<b>Always</b> va entre la persona y el verbo.' },

    { id: 'b1', punto: 'be', tipo: 'elegir', es: 'Ella siempre llega tarde.', q: 'She ___ late.', ops: ['is always', 'always is', 'always'], ok: ['is always'], frase: 'She is always late.', porque: '«Llegar tarde» se dice con <b>to be</b>, y la palabra va después de <b>is</b>.' },
    { id: 'b2', punto: 'be', tipo: 'ordenar', es: 'Nunca estoy cansado.', ok: ['I am never tired.'], frase: 'I am never tired.', porque: 'El verbo es <b>am</b>, así que <b>never</b> va después.' },
    { id: 'b3', punto: 'be', tipo: 'escribir', pide: 'Agregá «always»', es: 'Mi jefe siempre está ocupado.', q: 'My boss is busy. → ___', ok: ['My boss is always busy.', 'My boss’s always busy.'], errs: { 'My boss always is busy.': 'Es al revés: con <b>is</b>, <b>always</b> va después.', 'My boss always busy.': 'Falta el verbo: <b>is</b>.', 'My boss is busy always.': '<b>Always</b> va justo después de <b>is</b>.' }, frase: 'My boss is always busy.', porque: 'Con to be, <b>always</b> va después del verbo.' },
    { id: 'b4', punto: 'be', tipo: 'elegir', es: 'El café nunca está caliente.', q: 'The coffee ___ hot.', ops: ['is never', 'never is', 'doesn’t never'], ok: ['is never'], frase: 'The coffee is never hot.', porque: 'Con <b>is</b>, <b>never</b> va después.' },
    { id: 'b5', punto: 'be', tipo: 'elegir', es: '¿En cuál va después del verbo?', q: '', ops: ['They are ___ hungry.', 'They ___ work here.', 'They ___ play tennis.'], ok: ['They are ___ hungry.'], frase: 'They are always hungry.', porque: 'Solo esa frase tiene <b>to be</b>. En las otras va antes del verbo.' },
    { id: 'b6', punto: 'be', tipo: 'escribir', pide: 'Escribí dos palabras', es: 'Siempre tenemos hambre.', q: 'We ___ hungry.', ok: ['are always'], errs: { 'always are': 'Es al revés: con <b>are</b>, <b>always</b> va después.', 'always have': '«Tener hambre» se dice con to be: <b>are always</b>.', 'have always': '«Tener hambre» se dice con to be: <b>are always</b>.', 'is always': 'Con <b>we</b> va <b>are</b>.' }, frase: 'We are always hungry.', porque: 'El verbo es <b>are</b> y <b>always</b> va después.' },

    { id: 'n1', punto: 'nunca', tipo: 'elegir', es: 'No cocino nunca.', q: '', ops: ['I never cook.', 'I don’t never cook.', 'I no cook never.'], ok: ['I never cook.'], frase: 'I never cook.', porque: '<b>Never</b> ya es negativa: no hace falta nada más.' },
    { id: 'n2', punto: 'nunca', tipo: 'escribir', pide: 'Completá con «drink»', es: 'Él nunca toma café.', q: 'He never ___ coffee.', ok: ['drinks'], errs: { drink: 'No hay doesn’t, así que el verbo lleva su <b>-s</b>: <b>drinks</b>.' }, casi: { has: 'También es correcto. Acá practicamos <b>drink</b>.' }, frase: 'He never drinks coffee.', porque: 'Con <b>never</b> el verbo conserva la <b>-s</b>.' },
    { id: 'n3', punto: 'nunca', tipo: 'ordenar', es: 'Mis padres nunca miran las noticias.', ok: ['My parents never watch the news.'], frase: 'My parents never watch the news.', porque: '<b>Never</b> va antes del verbo, sin <b>don’t</b>.' },
    { id: 'n4', punto: 'nunca', tipo: 'elegir', es: 'Marta no estudia nunca de noche.', q: 'Marta ___ at night.', ops: ['never studies', 'doesn’t never study', 'never study'], ok: ['never studies'], frase: 'Marta never studies at night.', porque: 'Una sola negación, <b>never</b>, y el verbo con su terminación.' },
    { id: 'n5', punto: 'nunca', tipo: 'escribir', pide: 'Corregí la frase', es: 'No trabajo nunca los domingos.', q: 'I don’t never work on Sundays. → ___', ok: ['I never work on Sundays.'], casi: { 'I don’t work on Sundays.': 'Es correcta, pero perdió el «nunca». Sacá <b>don’t</b> y dejá <b>never</b>.' }, errs: { 'I never don’t work on Sundays.': 'Siguen siendo dos negaciones. Sacá <b>don’t</b>.', 'I work never on Sundays.': '<b>Never</b> va antes del verbo.' }, frase: 'I never work on Sundays.', porque: 'Con <b>never</b>, <b>don’t</b> sobra.' },
    { id: 'n6', punto: 'nunca', tipo: 'elegir', es: 'El colectivo nunca para acá.', q: 'The bus ___ here.', ops: ['never stops', 'doesn’t never stop', 'stops never'], ok: ['never stops'], frase: 'The bus never stops here.', porque: '<b>Never</b> va antes del verbo y ya niega.' },

    { id: 'v1', punto: 'veces', tipo: 'elegir', es: 'Juego al fútbol dos veces por semana.', q: 'I play football ___ a week.', ops: ['twice', 'once', 'two'], ok: ['twice'], frase: 'I play football twice a week.', porque: '«Dos veces» es <b>twice</b>.' },
    { id: 'v2', punto: 'veces', tipo: 'escribir', es: 'Ella corre una vez por mes.', q: 'She runs ___ a month.', ok: ['once'], casi: { 'one time': 'Se entiende y se usa, pero lo común es una sola palabra. ¿Cuál?' }, errs: { one: '<b>One</b> es el número uno. «Una vez» es <b>once</b>.', twice: '<b>Twice</b> es dos veces.' }, frase: 'She runs once a month.', porque: '«Una vez» es <b>once</b>.' },
    { id: 'v3', punto: 'veces', tipo: 'ordenar', es: 'Estudio cuatro veces por semana.', ok: ['I study four times a week.'], frase: 'I study four times a week.', porque: 'Desde tres va el número con <b>times</b>, y todo al final.' },
    { id: 'v4', punto: 'veces', tipo: 'elegir', es: 'Trabajamos todos los días.', q: 'We work ___.', ops: ['every day', 'every days', 'all day'], ok: ['every day'], frase: 'We work every day.', porque: 'Después de <b>every</b> va en singular. <b>All day</b> es «todo el día».' },
    { id: 'v5', punto: 'veces', tipo: 'escribir', pide: 'Escribí dos palabras', es: 'Tenemos reunión tres veces por mes.', q: 'We have a meeting ___ a month.', ok: ['three times'], errs: { 'three time': 'Son varias: <b>times</b>, con <b>-s</b>.', 'three twice': '<b>Twice</b> es dos veces. Para tres: <b>three times</b>.' }, frase: 'We have a meeting three times a month.', porque: 'Desde tres: número y <b>times</b>.' },
    { id: 'v6', punto: 'veces', tipo: 'elegir', es: 'Leo cocina una vez por semana.', q: '', ops: ['Leo cooks once a week.', 'Leo once a week cooks.', 'Leo cooks one a week.'], ok: ['Leo cooks once a week.'], frase: 'Leo cooks once a week.', porque: '<b>Once a week</b> va al final de la frase.' },

    { id: 'c1', punto: 'cuanto', tipo: 'elegir', es: '¿Cada cuánto corrés?', q: '___ do you run?', ops: ['How often', 'How many', 'What time'], ok: ['How often'], frase: 'How often do you run?', porque: '<b>How often</b> es cada cuánto. <b>How many</b> es cuántos y <b>what time</b>, a qué hora.' },
    { id: 'c2', punto: 'cuanto', tipo: 'ordenar', es: '¿Cada cuánto cocinás?', ok: ['How often do you cook?'], frase: 'How often do you cook?', porque: '<b>How often</b> adelante, y después ayudante, persona y verbo.' },
    { id: 'c3', punto: 'cuanto', tipo: 'escribir', es: '¿Cada cuánto trabaja Ana de noche?', q: 'How often ___ Ana work at night?', ok: ['does'], errs: { do: 'Ana es <b>she</b>: va <b>does</b>.', is: '<b>Is</b> es de to be. Con <b>work</b> va <b>does</b>.' }, frase: 'How often does Ana work at night?', porque: 'Ana es <b>she</b>: el ayudante es <b>does</b>.' },
    { id: 'c4', punto: 'cuanto', tipo: 'elegir', es: '¿Cada cuánto jugás al tenis? Dos veces por mes.', q: 'How often do you play tennis? ___.', ops: ['Twice a month', 'At two', 'On Mondays at two'], ok: ['Twice a month'], frase: 'Twice a month.', porque: 'Preguntan cada cuánto, y se contesta con la cantidad de veces.' },
    { id: 'c5', punto: 'cuanto', tipo: 'escribir', pide: 'Escribí dos palabras', es: '¿Cada cuánto estudiás?', q: '___ do you study?', ok: ['How often'], errs: { 'how many': '<b>How many</b> es cuántos. «Cada cuánto» es <b>how often</b>.', 'what often': 'Empieza con <b>how</b>: <b>how often</b>.', 'when often': 'Empieza con <b>how</b>: <b>how often</b>.' }, frase: 'How often do you study?', porque: '«Cada cuánto» es <b>How often</b>.' },
    { id: 'c6', punto: 'cuanto', tipo: 'elegir', es: '¿Cada cuánto abre el banco los sábados?', q: '', ops: ['How often does the bank open on Saturdays?', 'How often the bank opens on Saturdays?', 'How often does the bank opens on Saturdays?'], ok: ['How often does the bank open on Saturdays?'], frase: 'How often does the bank open on Saturdays?', porque: 'Va <b>does</b>, y entonces el verbo queda sin <b>-s</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá algo que hacés siempre, algo que hacés a veces y algo que no hacés nunca.', modelo: 'I always drink coffee in the morning. I sometimes run. I never work on Sundays.', trad: 'Siempre tomo café a la mañana. A veces corro. Nunca trabajo los domingos.', mirar: ['La palabra va antes del verbo.', 'Con never no hay don’t.', 'Con am, is o are, va después.'] },
    { id: 'w2', es: 'Contá cada cuánto hacés tres cosas: una vez, dos veces o todos los días.', modelo: 'I cook every day. I play tennis once a week. I run twice a month.', trad: 'Cocino todos los días. Juego al tenis una vez por semana. Corro dos veces por mes.', mirar: ['Va al final de la frase.', 'Una vez es once y dos veces es twice.', 'Every day va sin -s.'] },
    { id: 'w3', es: 'Escribí dos preguntas para saber cada cuánto hace algo otra persona.', modelo: 'How often do you cook? How often does your brother play football?', trad: '¿Cada cuánto cocinás? ¿Cada cuánto juega al fútbol tu hermano?', mirar: ['Empiezan con How often.', 'Tienen do o does antes de la persona.', 'El verbo va sin -s.'] },
  ],
  // Pronunciación escrita, con la misma notación que Technical English: la tilde marca la sílaba fuerte.
  pron: `a:a always:ólueis am:am ana:ána and:and are:ar at:at bank:bank boss:bos brother:bráder bus:bas busy:bísi coffee:cófi cold:cóuld cook:cuk cooks:cuks day:déi do:du does:das drink:drink drinks:drinks
eight:éit every:évri finish:fínish finishes:fínishes five:fáiv football:fútbol four:for fridays:fráideis great:gréit have:jav he:ji here:jíer home:jóum hot:jot how:jáu hungry:jángri i'm:áim i:ái in:in is:is
late:léit leo:líou marta:márta meeting:míiting mondays:mándeis month:manz morning:mórning my:mái never:néver news:nius night:náit nine:náin often:ófen office:ófis on:on once:uáns open:óupen parents:pérents play:pléi
run:ran runs:rans saturdays:sáterdeis she:shi sister:síster six:siks sometimes:sámtaims start:start starts:starts stop:stop stops:stops studies:stádis study:stádi sundays:sándeis tea:tíi tennis:ténis the:de they:déi
three:zri times:táims tired:táierd train:tréin twice:tuáis usually:iúzhuali watch:uóch watches:uóches we:ui week:uíik work:uérk works:uérks you:iu your:ior`,
};
