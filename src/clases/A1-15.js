// Clase «palabras para preguntar». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A1-15 (oskarko, CC BY 4.0).
export default {
  id: 'A1-15',
  titulo: 'What, who, why: palabras para preguntar', corto: 'what, who, why',
  bajada: 'Vas a poder pedir cualquier dato: quién, dónde, cuándo, por qué, cuántos y cuánto sale.',
  centro: { en: 'What? Who? Where? When? Why? How?', es: 'qué, quién, dónde, cuándo, por qué, cómo', texto: 'La palabra que pregunta va <b>primera</b>. Después sigue la pregunta que ya sabés hacer: <b>Are you</b> happy? <b>Why are you</b> happy?' },
  ramas: [
    {
      punto: 'que', titulo: 'What, who, which', resumen: 'Qué, quién, cuál',
      texto: ['<b>What</b> es «qué» y <b>who</b> es «quién», solo para personas. Fijate cómo suenan: who se dice «ju».', '«Cuál» casi siempre es <b>what</b>: <b>What’s</b> your name? <b>Which</b> es «cuál» cuando elegís entre pocas cosas que están a la vista: <b>Which</b> bag is yours?'],
      frases: [['What’s your phone number?', '¿Cuál es tu número de teléfono?'], ['Who is that man?', '¿Quién es ese hombre?'], ['Which bag is yours?', '¿Cuál bolso es el tuyo?']],
      error: ['How is your name?', 'What’s your name?'],
      guiada: { es: '¿Quién es tu jefe?', q: '___ is your boss?', frase: 'Who is your boss?', ok: 'Who', ops: { What: '<b>What</b> es «qué». Para una persona va <b>who</b>.', Who: '«Quién» es <b>who</b>.', How: '<b>How</b> es «cómo». «Quién» es <b>who</b>.' } },
    },
    {
      punto: 'donde', titulo: 'Where, when, what time', resumen: 'Dónde, cuándo, a qué hora',
      texto: ['<b>Where</b> pregunta por un lugar. <b>When</b> pregunta por un momento: un día, un mes, una fecha. <b>What time</b> pregunta por la hora.', '«¿De dónde sos?» termina con <b>from</b>: <b>Where</b> are you <b>from</b>? El «de» va al final.'],
      frases: [['Where do you work?', '¿Dónde trabajás?'], ['When is the meeting? On Monday.', '¿Cuándo es la reunión? El lunes.'], ['What time does the bank open?', '¿A qué hora abre el banco?']],
      error: ['From where are you?', 'Where are you from?'],
      guiada: { es: '—¿Cuándo es la entrevista? —El viernes.', q: '___ is the interview? On Friday.', frase: 'When is the interview? On Friday.', ok: 'When', ops: { Where: '<b>Where</b> es «dónde». Contestan un día: <b>when</b>.', When: '«Cuándo» es <b>when</b>.', 'What time': 'Eso pide la hora. Contestan un día: <b>when</b>.' } },
    },
    {
      punto: 'porque', titulo: 'Why y because', resumen: 'Por qué, porque',
      texto: ['En español «por qué» y «porque» se parecen. En inglés son dos palabras distintas: preguntás con <b>why</b> y contestás con <b>because</b>.', 'Después de <b>because</b> va una frase completa, con su persona: because <b>I’m</b> tired, porque estoy cansado.'],
      frases: [['Why are you at home?', '¿Por qué estás en casa?'], ['Because I don’t work today.', 'Porque hoy no trabajo.'], ['Why do you study English?', '¿Por qué estudiás inglés?']],
      error: ['Why I’m tired.', 'Because I’m tired.'],
      guiada: { es: '—¿Por qué estás cansado? —Porque trabajo mucho.', q: 'Why are you tired? ___ I work a lot.', frase: 'Why are you tired? Because I work a lot.', ok: 'Because', ops: { Why: '<b>Why</b> es para preguntar. Para contestar va <b>because</b>.', Because: '«Porque», en la respuesta, es <b>because</b>.', When: '<b>When</b> es «cuándo». «Porque» es <b>because</b>.' } },
    },
    {
      punto: 'como', titulo: 'How, how old', resumen: 'Cómo, cuántos años',
      texto: ['<b>How</b> es «cómo»: <b>How</b> are you? Se dice «jáu». No lo confundas con <b>who</b>, que suena «ju».', 'La edad se pregunta con <b>how old</b> y to be: <b>How old are you?</b> Es «¿cuántos años tenés?», pero sin <b>have</b>, como viste en la primera clase.'],
      cabezas: ['Palabra', 'Ejemplo', 'Pregunta'],
      tabla: [['how', 'How is he?', 'cómo está'], ['how old', 'How old is he?', 'qué edad tiene']],
      frases: [['How are your parents?', '¿Cómo están tus padres?'], ['How do you go to work? By bus.', '¿Cómo vas al trabajo? En colectivo.'], ['How old is your son? He’s ten.', '¿Cuántos años tiene tu hijo? Tiene diez.']],
      error: ['How many years do you have?', 'How old are you?'],
      guiada: { es: '¿Cuántos años tiene tu hija?', q: '___ is your daughter?', frase: 'How old is your daughter?', ok: 'How old', ops: { How: 'Eso es «¿cómo está?». La edad es <b>how old</b>.', 'How old': 'La edad se pregunta con <b>how old</b>.', 'How many years': 'Es la traducción palabra por palabra. En inglés va <b>how old</b>.' } },
    },
    {
      punto: 'cuanto', titulo: 'How many, how much', resumen: 'Cuántos, cuánto',
      texto: ['Si lo podés contar de a uno, va <b>how many</b> y la cosa en plural: <b>How many</b> books? Si no se cuenta de a uno, como el agua, el café o la plata, va <b>how much</b>.', 'El precio también es <b>how much</b>: <b>How much is it?</b> es «¿cuánto sale?». Si son varios, <b>How much are</b> they?'],
      frases: [['How many children do you have?', '¿Cuántos hijos tenés?'], ['How much coffee do you drink?', '¿Cuánto café tomás?'], ['How much are these shoes?', '¿Cuánto salen estos zapatos?']],
      error: ['How much people are there?', 'How many people are there?'],
      guiada: { es: '¿Cuántas sillas hay?', q: '___ chairs are there?', frase: 'How many chairs are there?', ok: 'How many', ops: { 'How much': 'Las sillas se cuentan de a una: <b>how many</b>.', 'How many': 'Se cuentan de a una y van en plural: <b>how many</b>.', How: '<b>How</b> solo es «cómo». Falta <b>many</b>.' } },
    },
    {
      punto: 'orden', titulo: 'El orden de la pregunta', resumen: 'Where do you live?',
      texto: ['Armá primero la pregunta de sí o no y poné la palabra adelante. <b>Is she</b> at home? <b>Where is she</b>? <b>Do you live</b> here? <b>Where do you live</b>?', 'O sea: la palabra, el ayudante (<b>is, are, do, does, can</b>), la persona y el verbo. Y al escribir hay un solo signo, al final: <b>?</b>'],
      frases: [['Where does Ana live?', '¿Dónde vive Ana?'], ['When can you start?', '¿Cuándo podés empezar?'], ['Why is he sleeping?', '¿Por qué está durmiendo?']],
      error: ['Where you live?', 'Where do you live?'],
      guiada: { es: '¿Qué necesitás?', q: 'What ___?', frase: 'What do you need?', ok: 'do you need', ops: { 'you need': 'Falta el ayudante: <b>do</b>.', 'do you need': 'La palabra, <b>do</b>, la persona y el verbo.', 'need you': 'El verbo no pasa adelante: va el ayudante, <b>do you need</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Un compañero nuevo', texto: 'Marta conoce a Diego en su primer día de trabajo.',
    lineas: [
      ['Marta', 'Hi! What’s your name?', '¡Hola! ¿Cómo te llamás?', 'que'],
      ['Diego', 'I’m Diego. Where is my desk?', 'Soy Diego. ¿Dónde está mi escritorio?', 'donde'],
      ['Marta', 'It’s here. How do you go home?', 'Está acá. ¿Cómo volvés a tu casa?', 'como'],
      ['Diego', 'By train. How much is the bus?', 'En tren. ¿Cuánto sale el colectivo?', 'cuanto'],
      ['Marta', 'I don’t know. Where do you live?', 'No sé. ¿Dónde vivís?', 'orden'],
      ['Diego', 'Near the park, because I like running!', 'Cerca del parque, ¡porque me gusta correr!', 'porque'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase)
  ejercicios: [
    { id: 'q1', punto: 'que', tipo: 'elegir', es: '¿Quién es esa mujer?', q: '___ is that woman?', ops: ['Who', 'What', 'How'], ok: ['Who'], frase: 'Who is that woman?', porque: 'Preguntás por una persona: <b>who</b>.' },
    { id: 'q2', punto: 'que', tipo: 'escribir', es: '¿Cuál es tu número de teléfono?', q: '___ is your phone number?', ok: ['What'], errs: { which: '<b>Which</b> es para elegir entre pocas cosas a la vista. Para un dato va <b>what</b>.', how: '<b>How</b> es «cómo». Para pedir un dato va <b>what</b>.', who: '<b>Who</b> es «quién». Para pedir un dato va <b>what</b>.' }, frase: 'What is your phone number?', porque: 'Para pedir un dato, «cuál» es <b>what</b>.' },
    { id: 'q3', punto: 'que', tipo: 'elegir', es: 'Hay dos bolsos en la mesa: «¿Cuál es el tuyo?».', q: '___ bag is yours?', ops: ['Which', 'Who', 'How'], ok: ['Which'], frase: 'Which bag is yours?', porque: 'Elegís entre pocas cosas a la vista: <b>which</b>.' },
    { id: 'q4', punto: 'que', tipo: 'ordenar', es: '¿Quién es tu médico?', ok: ['Who is your doctor?'], frase: 'Who is your doctor?', porque: 'La palabra que pregunta va primera y después <b>is</b>.' },
    { id: 'q5', punto: 'que', tipo: 'escribir', es: '¿Quiénes son esos hombres?', q: '___ are those men?', ok: ['Who'], errs: { what: '<b>What</b> es «qué». Para personas va <b>who</b>.', whos: '<b>Who</b> no lleva -s: sirve para uno y para varios.', how: '<b>How</b> es «cómo». Para personas va <b>who</b>.', whose: '<b>Whose</b> es «de quién». «Quiénes» es <b>who</b>.' }, frase: 'Who are those men?', porque: '<b>Who</b> sirve para «quién» y «quiénes».' },
    { id: 'q6', punto: 'que', tipo: 'elegir', es: '¿Cómo te llamás?', q: '___ your name?', ops: ['What’s', 'How’s', 'Who’s'], ok: ['What’s'], frase: 'What’s your name?', porque: 'En inglés preguntás «¿cuál es tu nombre?»: <b>what</b>.' },

    { id: 'd1', punto: 'donde', tipo: 'elegir', es: '¿Dónde está la impresora?', q: '___ is the printer?', ops: ['Where', 'When', 'What'], ok: ['Where'], frase: 'Where is the printer?', porque: 'Preguntás por un lugar: <b>where</b>.' },
    { id: 'd2', punto: 'donde', tipo: 'escribir', es: '—¿Cuándo es la reunión? —El lunes.', q: '___ is the meeting? On Monday.', ok: ['When'], errs: { where: '<b>Where</b> es «dónde». Contestan un día: <b>when</b>.', 'what time': 'Eso pide la hora. Contestan un día: <b>when</b>.', what: '<b>What</b> es «qué». «Cuándo» es <b>when</b>.' }, frase: 'When is the meeting? On Monday.', porque: 'Contestan un día: <b>when</b>.' },
    { id: 'd3', punto: 'donde', tipo: 'elegir', es: '—¿A qué hora empezás? —A las nueve.', q: '___ do you start? At nine.', ops: ['What time', 'Where', 'What'], ok: ['What time'], frase: 'What time do you start? At nine.', porque: 'Contestan una hora: <b>what time</b>.' },
    { id: 'd4', punto: 'donde', tipo: 'ordenar', es: '¿De dónde son tus padres?', ok: ['Where are your parents from?'], frase: 'Where are your parents from?', porque: '<b>From</b> va al final de la pregunta.' },
    { id: 'd5', punto: 'donde', tipo: 'escribir', es: '¿De dónde sos?', q: 'Where are you ___?', ok: ['from'], errs: { of: '«De», cuando es el origen, es <b>from</b>.', live: '«¿Dónde vivís?» lleva <b>do</b>. Para el origen va <b>from</b>.', to: '<b>To</b> es «a». El origen es <b>from</b>.' }, frase: 'Where are you from?', porque: 'El origen es <b>from</b>, al final.' },
    { id: 'd6', punto: 'donde', tipo: 'elegir', es: '—¿Dónde trabaja Laura? —En un hospital.', q: '___ does Laura work? In a hospital.', ops: ['Where', 'When', 'What time'], ok: ['Where'], frase: 'Where does Laura work? In a hospital.', porque: 'Contestan un lugar: <b>where</b>.' },

    { id: 'b1', punto: 'porque', tipo: 'elegir', es: '¿Por qué estás en la oficina?', q: '___ are you at the office?', ops: ['Why', 'Because', 'When'], ok: ['Why'], frase: 'Why are you at the office?', porque: 'Para preguntar el motivo va <b>why</b>.' },
    { id: 'b2', punto: 'porque', tipo: 'escribir', es: '—¿Por qué estás en casa? —Porque estoy cansado.', q: 'Why are you at home? ___ I’m tired.', ok: ['Because'], casi: { 'becouse': 'Casi: revisá cómo se escribe.', 'becose': 'Casi: revisá cómo se escribe.', 'becaus': 'Casi: revisá cómo se escribe.' }, errs: { why: '<b>Why</b> pregunta. Para contestar va <b>because</b>.', 'because of': 'Antes de una frase va <b>because</b> solo.', for: '«Porque» es <b>because</b>.' }, frase: 'Why are you at home? Because I’m tired.', porque: 'Se contesta con <b>because</b>.' },
    { id: 'b3', punto: 'porque', tipo: 'elegir', es: 'Estudio porque quiero un trabajo nuevo.', q: 'I study ___ I want a new job.', ops: ['because', 'why', 'when'], ok: ['because'], frase: 'I study because I want a new job.', porque: '«Porque», cuando das el motivo, es <b>because</b>.' },
    { id: 'b4', punto: 'porque', tipo: 'ordenar', es: '¿Por qué está enojado tu jefe?', ok: ['Why is your boss angry?'], frase: 'Why is your boss angry?', porque: '<b>Why</b>, después <b>is</b> y luego la persona.' },
    { id: 'b5', punto: 'porque', tipo: 'escribir', es: '¿Por qué necesitás un auto?', q: '___ do you need a car?', ok: ['Why'], casi: { 'what for': 'Eso es «¿para qué?». ¿Cómo es «por qué»?' }, errs: { because: '<b>Because</b> es para contestar. Para preguntar va <b>why</b>.', what: '<b>What</b> es «qué». «Por qué» es <b>why</b>.', 'for what': 'Es la traducción palabra por palabra. «Por qué» es <b>why</b>.', 'why do': '<b>Do</b> ya está en la frase: solo falta <b>why</b>.' }, frase: 'Why do you need a car?', porque: '«Por qué», en la pregunta, es <b>why</b>.' },
    { id: 'b6', punto: 'porque', tipo: 'elegir', es: '¿Quién contesta bien «Why are you late?»?', q: '', ops: ['Because the bus is late.', 'Why the bus is late.', 'At nine.'], ok: ['Because the bus is late.'], frase: 'Because the bus is late.', porque: 'Preguntan el motivo: se contesta con <b>because</b>.' },

    { id: 'h1', punto: 'como', tipo: 'elegir', es: '¿Cómo está tu mamá?', q: '___ is your mum?', ops: ['How', 'Who', 'What'], ok: ['How'], frase: 'How is your mum?', porque: '«Cómo está» es <b>how is</b>.' },
    { id: 'h2', punto: 'como', tipo: 'escribir', es: '¿Cuántos años tenés?', q: '___ are you?', ok: ['How old'], errs: { how: 'Eso es «¿cómo estás?». La edad es <b>how old</b>.', 'how many years': 'Es la traducción palabra por palabra. Va <b>how old</b>.', 'how many': 'La edad es <b>how old</b>.', 'what old': 'Va con <b>how</b>: <b>how old</b>.' }, frase: 'How old are you?', porque: 'La edad se pregunta con <b>how old</b> y to be.' },
    { id: 'h3', punto: 'como', tipo: 'elegir', es: '¿Cuántos años tiene Leo?', q: 'How old ___ Leo?', ops: ['is', 'has', 'does'], ok: ['is'], frase: 'How old is Leo?', porque: 'La edad va con to be: <b>is</b>, no <b>has</b>.' },
    { id: 'h4', punto: 'como', tipo: 'ordenar', es: '¿Cómo vas a la escuela?', ok: ['How do you go to school?'], frase: 'How do you go to school?', porque: '<b>How</b>, <b>do</b>, la persona y el verbo.' },
    { id: 'h5', punto: 'como', tipo: 'escribir', es: '—¿Cómo están tus hijos? —Bien.', q: '___ are your children? They’re fine.', ok: ['How'], errs: { who: '<b>Who</b> es «quién» y suena «ju». «Cómo» es <b>how</b>.', 'how old': 'Eso pide la edad. «Cómo están» es solo <b>how</b>.', what: '<b>What</b> es «qué». «Cómo» es <b>how</b>.', where: '<b>Where</b> es «dónde». «Cómo» es <b>how</b>.' }, frase: 'How are your children? They’re fine.', porque: '«Cómo están» es <b>how are</b>.' },
    { id: 'h6', punto: 'como', tipo: 'elegir', es: '¿Qué pregunta contesta «I’m thirty»?', q: '', ops: ['How old are you?', 'How are you?', 'Who are you?'], ok: ['How old are you?'], frase: 'How old are you?', porque: '«Tengo treinta» contesta la edad: <b>how old</b>.' },

    { id: 'c1', punto: 'cuanto', tipo: 'elegir', es: '¿Cuántos hermanos tenés?', q: '___ brothers do you have?', ops: ['How many', 'How much', 'How old'], ok: ['How many'], frase: 'How many brothers do you have?', porque: 'Se cuentan de a uno: <b>how many</b>.' },
    { id: 'c2', punto: 'cuanto', tipo: 'escribir', es: 'En un negocio: «¿Cuánto sale?».', q: '___ is it?', ok: ['How much'], errs: { 'how many': 'Para el precio va <b>how much</b>.', how: 'Falta <b>much</b>: <b>how much</b>.', what: 'Eso es «¿qué es?». El precio es <b>how much</b>.' }, frase: 'How much is it?', porque: 'El precio se pregunta con <b>how much</b>.' },
    { id: 'c3', punto: 'cuanto', tipo: 'elegir', es: '¿Cuánta agua tomás?', q: '___ water do you drink?', ops: ['How much', 'How many', 'How'], ok: ['How much'], frase: 'How much water do you drink?', porque: 'El agua no se cuenta de a una: <b>how much</b>.' },
    { id: 'c4', punto: 'cuanto', tipo: 'ordenar', es: '¿Cuántas personas hay en la reunión?', ok: ['How many people are there in the meeting?'], frase: 'How many people are there in the meeting?', porque: 'Las personas se cuentan: <b>how many people</b>, y después <b>are there</b>.' },
    { id: 'c5', punto: 'cuanto', tipo: 'escribir', es: '¿Cuántos cuartos hay?', q: '___ rooms are there?', ok: ['How many'], errs: { 'how much': 'Los cuartos se cuentan de a uno: <b>how many</b>.', how: 'Falta <b>many</b>: <b>how many</b>.', many: 'Falta <b>how</b>: <b>how many</b>.', 'how manys': '<b>Many</b> no lleva -s: el plural ya está en <b>rooms</b>.' }, frase: 'How many rooms are there?', porque: 'Se cuentan de a uno: <b>how many</b>.' },
    { id: 'c6', punto: 'cuanto', tipo: 'elegir', es: '¿Cuánto salen estas sillas?', q: 'How much ___ these chairs?', ops: ['are', 'is', 'do'], ok: ['are'], frase: 'How much are these chairs?', porque: 'Son varias: <b>how much are</b>.' },

    { id: 'o1', punto: 'orden', tipo: 'elegir', es: '¿Dónde estás?', q: 'Where ___?', ops: ['are you', 'you are', 'do you are'], ok: ['are you'], frase: 'Where are you?', porque: '<b>Are</b> va antes de la persona.' },
    { id: 'o2', punto: 'orden', tipo: 'escribir', es: '¿Dónde viven tus padres?', q: 'Where ___ your parents live?', ok: ['do'], errs: { does: 'Son varios: va <b>do</b>.', are: 'Con el verbo <b>live</b> va <b>do</b>, no <b>are</b>.' }, frase: 'Where do your parents live?', porque: 'Falta el ayudante: para varios es <b>do</b>.' },
    { id: 'o3', punto: 'orden', tipo: 'elegir', es: '¿Qué quiere Sofía?', q: 'What ___?', ops: ['does Sofía want', 'Sofía wants', 'does Sofía wants'], ok: ['does Sofía want'], frase: 'What does Sofía want?', porque: '<b>Does</b> ya lleva la -s: el verbo va sin ella.' },
    { id: 'o4', punto: 'orden', tipo: 'ordenar', es: '¿Cuándo puede empezar tu hermano?', ok: ['When can your brother start?'], frase: 'When can your brother start?', porque: 'La palabra, <b>can</b>, la persona y el verbo.' },
    { id: 'o5', punto: 'orden', tipo: 'escribir', pide: 'Completá la pregunta nueva', es: '¿Dónde trabajás?', q: 'Do you work here? → Where ___?', ok: ['do you work', 'Where do you work?'], errs: { 'you work': 'Falta el ayudante: <b>do you work</b>.', 'are you work': 'Con el verbo <b>work</b> va <b>do</b>, no <b>are</b>.', 'work you': 'El verbo no pasa adelante: <b>do you work</b>.', 'does you work': 'Con <b>you</b> va <b>do</b>.', 'do you work here': '<b>Here</b> sale: es justo lo que preguntás con <b>where</b>.' }, frase: 'Where do you work?', porque: 'La pregunta queda igual y <b>where</b> va adelante.' },
    { id: 'o6', punto: 'orden', tipo: 'elegir', es: '¿Por qué están corriendo los chicos?', q: 'Why ___ running?', ops: ['are the children', 'the children are', 'do the children'], ok: ['are the children'], frase: 'Why are the children running?', porque: 'Con <b>-ing</b> el ayudante es <b>are</b>, y va antes de la persona.' },
  ],
  escribir: [
    { id: 'w1', es: 'Conocés a alguien en el trabajo. Escribile tres preguntas.', modelo: 'What’s your name? Where are you from? How do you go to work?', trad: '¿Cómo te llamás? ¿De dónde sos? ¿Cómo vas al trabajo?', mirar: ['La palabra que pregunta va primera.', 'Un solo signo, al final.'] },
    { id: 'w2', es: 'Estás en un negocio. Preguntá el precio de una cosa y de varias.', modelo: 'How much is this bag? How much are those shoes?', trad: '¿Cuánto sale este bolso? ¿Cuánto salen esos zapatos?', mirar: ['Una cosa: how much is.', 'Varias: how much are.'] },
    { id: 'w3', es: 'Contá por qué estudiás inglés.', modelo: 'I study English because I want a new job.', trad: 'Estudio inglés porque quiero un trabajo nuevo.', mirar: ['«Porque» es because, no why.', 'Después de because va la persona: I, she, we.'] },
  ],
  // Pronunciación escrita, con la misma notación que Technical English: la tilde marca la sílaba fuerte.
  pron: `a:a ana:ána angry:ángri are:ar at:at bag:bag bank:bank because:bicós boss:bos brother:bráder brothers:bráders bus:bas by:bái can:can car:car chairs:chers children:chíldren coffee:cófi daughter:dóter desk:desk diego:diégo do:du doctor:dóctor
does:das don't:dóunt drink:drink english:ínglish fine:fáin friday:fráidei from:from go:góu have:jav he:ji he's:jis here:jíer hi:jái home:jóum hospital:jóspital how:jáu i:ái i'm:áim in:in interview:ínterviu is:is it:it it's:its job:dyab
know:nóu late:léit laura:lóra leo:líou like:láik live:liv lot:lot man:man many:méni meeting:míiting men:men monday:mándei much:mach mum:mam my:mái name:néim near:níer need:níid new:niu nine:náin number:námber office:ófis old:óuld on:on
open:óupen parents:pérents park:park people:píipol phone:fóun printer:prínter rooms:rums running:ráning school:skul shoes:shus sleeping:slíiping sofía:sofía son:san start:start study:stádi ten:ten that:dat the:de there:der these:díis
they're:dér this:dis those:dóus time:táim tired:táierd to:tu today:tudéi train:tréin want:uánt water:uóter what:uát what's:uáts when:uén where:uér which:uích who:ju why:uái woman:uúman work:uérk you:iu your:ior yours:iórs`,
};
