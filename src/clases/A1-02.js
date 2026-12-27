// Clase «to be». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A1-02 (oskarko, CC BY 4.0).
// Cada ejercicio pertenece a una rama: nunca se pregunta algo que su rama no haya enseñado.
export default {
  id: 'A1-02',
  titulo: 'To be: ser y estar', corto: 'to be',
  bajada: 'Vas a poder presentarte, decir cómo estás, dónde estás y cuántos años tenés.',
  centro: { en: 'to be', es: 'ser y estar', texto: 'En español tenemos dos verbos. En inglés hay uno solo, y en presente tiene tres formas: <b>am</b>, <b>is</b> y <b>are</b>.' },
  ramas: [
    {
      punto: 'formas', titulo: 'Am, is, are', resumen: 'Qué forma va con cada persona',
      texto: ['La forma cambia según de quién hablás. <b>Am</b> va solo con <b>I</b>. <b>Is</b> va con una sola persona, un animal o una cosa. <b>Are</b> va con <b>you</b> y cuando son varios.', 'Al hablar casi siempre se acorta. El apóstrofo ocupa el lugar de la letra que se va: I am → I’m.'],
      tabla: [['I am', 'I’m', 'yo'], ['you are', 'you’re', 'vos, ustedes'], ['he is', 'he’s', 'él'], ['she is', 'she’s', 'ella'], ['it is', 'it’s', 'una cosa o un animal'], ['we are', 'we’re', 'nosotros'], ['they are', 'they’re', 'ellos, ellas']],
      frases: [['I’m a technician.', 'Soy técnico.'], ['The printer is new.', 'La impresora es nueva.'], ['My parents are at home.', 'Mis padres están en casa.']],
      guiada: { es: 'Mi hermano es enfermero.', q: 'My brother ___ a nurse.', frase: 'My brother is a nurse.', ok: 'is', ops: { am: '<b>Am</b> va únicamente con <b>I</b>. Acá hablamos de tu hermano.', is: '<b>My brother</b> es una sola persona, como <b>he</b>. Por eso va <b>is</b>.', are: '<b>Are</b> es para <b>you</b> o para varios. Tu hermano es uno solo.' } },
    },
    {
      punto: 'negativa', titulo: 'Decir que no', resumen: 'Not va después del verbo',
      texto: ['Para negar, poné <b>not</b> justo después de am, is o are. Las formas cortas son <b>I’m not</b>, <b>isn’t</b> y <b>aren’t</b>.', 'En español el «no» va antes: «no está». En inglés va después: <b>is not</b>.'],
      frases: [['I’m not tired.', 'No estoy cansado.'], ['The store isn’t open.', 'El negocio no está abierto.'], ['They aren’t at work.', 'No están en el trabajo.']],
      error: ['She no is at home.', 'She isn’t at home.'],
      guiada: { es: 'El informe no está listo.', q: 'The report ___ ready.', frase: 'The report isn’t ready.', ok: 'isn’t', ops: { 'no is': 'Es el orden del español. En inglés primero va el verbo y después <b>not</b>.', 'isn’t': '<b>Isn’t</b> es <b>is not</b>: primero el verbo, después la negación.', 'don’t is': 'Con to be no se usa <b>don’t</b>. Alcanza con agregar <b>not</b>.' } },
    },
    {
      punto: 'pregunta', titulo: 'Preguntar', resumen: 'El verbo pasa adelante',
      texto: ['Para preguntar, cambiá el orden: el verbo va antes de la persona. <b>You are</b> ready. → <b>Are you</b> ready?', 'Si usás una palabra para preguntar, como <b>where</b> (dónde) o <b>how</b> (cómo), va primero y el verbo la sigue.'],
      frases: [['Are you ready?', '¿Estás listo?'], ['Is the meeting at ten?', '¿La reunión es a las diez?'], ['Where is the bathroom?', '¿Dónde está el baño?']],
      error: ['You are ready?', 'Are you ready?'],
      guiada: { es: '¿Ana está en la oficina?', q: '', frase: 'Is Ana in the office?', ok: 'Is Ana in the office?', ops: { 'Ana is in the office?': 'En español alcanza con el tono y los signos. En inglés hay que mover el verbo adelante.', 'Is Ana in the office?': 'El verbo <b>is</b> pasó adelante de Ana. Así se arma la pregunta.', 'Does Ana is in the office?': '<b>Does</b> se usa con otros verbos. To be pregunta solo, sin ayuda.' } },
    },
    {
      punto: 'respuesta', titulo: 'Responder corto', resumen: 'Yes, I am. No, I’m not.',
      texto: ['Contestar solo «yes» puede sonar seco. Lo común es repetir la persona y el verbo.', 'Cuando decís que sí, <b>no se acorta</b>: Yes, I <b>am</b>. Cuando decís que no, sí: No, I’m not.'],
      frases: [['Yes, I am.', 'Sí. (Are you busy? ¿Estás ocupado?)'], ['No, it isn’t.', 'No. (Is it cold? ¿Hace frío?)'], ['Yes, they are.', 'Sí. (Are they here? ¿Están acá?)']],
      error: ['Yes, I’m.', 'Yes, I am.'],
      guiada: { es: '¿Estás ocupado? Sí.', q: 'Are you busy? Yes, ___.', frase: 'Yes, I am.', ok: 'I am', ops: { 'I’m': 'Al final de la respuesta con <b>yes</b> no se acorta. Va entero: I am.', 'I am': 'Persona y verbo completos: <b>Yes, I am</b>.', am: 'Falta la persona. En inglés siempre hay que decirla: <b>I</b> am.' } },
    },
    {
      punto: 'tener', titulo: 'Edad, hambre y frío', resumen: 'En español «tengo», en inglés «I’m»',
      texto: ['La edad y varias sensaciones se dicen con <b>to be</b>, no con <b>have</b>. Es como decir «soy de 34 años» o «estoy hambriento».', 'Van así: <b>hungry</b> (con hambre), <b>thirsty</b> (con sed), <b>cold</b> (con frío), <b>hot</b> (con calor) y <b>scared</b> (con miedo).'],
      frases: [['I’m thirty-four years old.', 'Tengo treinta y cuatro años.'], ['We’re hungry.', 'Tenemos hambre.'], ['How old are you?', '¿Cuántos años tenés?']],
      error: ['I have thirty years.', 'I’m thirty years old.'],
      guiada: { es: 'Tengo frío.', q: '', frase: 'I’m cold.', ok: 'I’m cold.', ops: { 'I have cold.': 'Es la traducción palabra por palabra. El frío que sentís va con <b>to be</b>.', 'I’m cold.': 'Literalmente, «estoy con frío». La edad, el hambre y la sed funcionan igual.', 'I cold.': 'Falta el verbo. <b>Cold</b> solo no alcanza: I <b>am</b> cold.' } },
    },
    {
      punto: 'sujeto', titulo: 'Siempre alguien o algo', resumen: 'It’s late, y no «is late»',
      texto: ['En español decimos «es tarde» sin nombrar a nadie. En inglés la frase necesita siempre un sujeto.', 'Si hablás de una persona, usá <b>he</b> o <b>she</b>. Para una cosa, la hora, el día o el clima, usá <b>it</b>.'],
      frases: [['It’s late.', 'Es tarde.'], ['It’s Monday.', 'Es lunes.'], ['She’s my boss.', 'Es mi jefa.']],
      error: ['Is late.', 'It’s late.'],
      guiada: { es: 'Hoy hace calor.', q: '', frase: 'It’s hot today.', ok: 'It’s hot today.', ops: { 'Is hot today.': 'Falta el sujeto. Para el clima, inglés pone <b>it</b> aunque no se traduzca.', 'It’s hot today.': '<b>It</b> no se traduce: está porque la frase necesita un sujeto.', 'Hot is today.': 'El orden es sujeto, verbo y después el resto: <b>It is</b> hot.' } },
    },
  ],
  dialogo: {
    titulo: 'Primer día de trabajo', texto: 'Sofía empieza hoy en un taller de computación. Martín la recibe.',
    lineas: [
      ['Sofía', 'Hi! I’m Sofía. I’m new here.', '¡Hola! Soy Sofía. Soy nueva acá.', 'formas'],
      ['Martín', 'Hi, Sofía! Are you a technician?', '¡Hola, Sofía! ¿Sos técnica?', 'pregunta'],
      ['Sofía', 'Yes, I am. Is this your desk?', 'Sí. ¿Este es tu escritorio?', 'respuesta'],
      ['Martín', 'No, it isn’t. It’s your desk!', 'No. ¡Es tu escritorio!', 'negativa'],
      ['Sofía', 'Great! Where is the kitchen? I’m thirsty.', '¡Genial! ¿Dónde está la cocina? Tengo sed.', 'tener'],
      ['Martín', 'It’s next to the meeting room.', 'Está al lado de la sala de reuniones.', 'sujeto'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase)
  ejercicios: [
    { id: 'f1', punto: 'formas', tipo: 'elegir', es: 'Soy empleado nuevo.', q: 'I ___ a new employee.', ops: ['am', 'is', 'are'], ok: ['am'], frase: 'I am a new employee.', porque: 'Con <b>I</b> va siempre <b>am</b>.' },
    { id: 'f2', punto: 'formas', tipo: 'elegir', es: 'Las llaves están en la mesa.', q: 'The keys ___ on the table.', ops: ['am', 'is', 'are'], ok: ['are'], frase: 'The keys are on the table.', porque: '<b>The keys</b> son varias, como <b>they</b>. Por eso va <b>are</b>.' },
    { id: 'f3', punto: 'formas', tipo: 'escribir', es: 'Estamos en la sala de reuniones.', q: 'We ___ in the meeting room.', ok: ['are', '’re'], frase: 'We are in the meeting room.', porque: '<b>We</b> somos varios: va <b>are</b>.' },
    { id: 'f4', punto: 'formas', tipo: 'elegir', es: 'Mi teléfono está en casa.', q: 'My phone ___ at home.', ops: ['am', 'is', 'are'], ok: ['is'], frase: 'My phone is at home.', porque: '<b>My phone</b> es una sola cosa, como <b>it</b>: va <b>is</b>.' },
    { id: 'f5', punto: 'formas', tipo: 'ordenar', es: 'Mis padres son de Salta.', ok: ['My parents are from Salta.'], frase: 'My parents are from Salta.', porque: 'Primero de quién hablás (<b>my parents</b>), después el verbo (<b>are</b>) y al final el resto.' },
    { id: 'f6', punto: 'formas', tipo: 'escribir', pide: 'Escribí la forma corta', es: 'ella es, ella está', q: 'she is → ___', ok: ['she’s'], frase: 'she’s', porque: 'Se va la <b>i</b> de <b>is</b> y el apóstrofo ocupa su lugar: <b>she’s</b>.' },

    { id: 'n1', punto: 'negativa', tipo: 'elegir', es: 'Hoy no estoy cansado.', q: '___ tired today.', ops: ['I’m not', 'I no am', 'I not am'], ok: ['I’m not'], frase: 'I’m not tired today.', porque: 'Primero el verbo (<b>am</b>) y después <b>not</b>: I’m not.' },
    { id: 'n2', punto: 'negativa', tipo: 'escribir', es: 'La oficina no está abierta los domingos.', q: 'The office ___ open on Sundays.', ok: ['isn’t', 'is not', '’s not'], errs: { 'aren’t': '<b>The office</b> es una sola cosa: va <b>isn’t</b>, no <b>aren’t</b>.', 'no is': 'El orden es al revés que en español: <b>is not</b> o <b>isn’t</b>.' }, frase: 'The office isn’t open on Sundays.', porque: '<b>The office</b> es una sola cosa: <b>is</b> más <b>not</b>, o sea <b>isn’t</b>.' },
    { id: 'n3', punto: 'negativa', tipo: 'escribir', es: 'Ellos no están en el trabajo.', q: 'They ___ at work.', ok: ['aren’t', 'are not', '’re not'], errs: { 'isn’t': '<b>They</b> son varios: va <b>aren’t</b>, no <b>isn’t</b>.', 'no are': 'El orden es al revés que en español: <b>are not</b> o <b>aren’t</b>.' }, frase: 'They aren’t at work.', porque: 'Con <b>they</b> va <b>are</b> más <b>not</b>, o sea <b>aren’t</b>.' },
    { id: 'n4', punto: 'negativa', tipo: 'ordenar', es: 'Ella no es mi jefa.', ok: ['She isn’t my boss.'], frase: 'She isn’t my boss.', porque: 'Persona, verbo con la negación y después el resto: <b>She isn’t</b> my boss.' },
    { id: 'n5', punto: 'negativa', tipo: 'elegir', es: 'No llegamos tarde.', q: 'We ___ late.', ops: ['aren’t', 'isn’t', 'no are'], ok: ['aren’t'], frase: 'We aren’t late.', porque: 'Con <b>we</b> va <b>are</b>, y la negación después: <b>aren’t</b>.' },
    { id: 'n6', punto: 'negativa', tipo: 'escribir', pide: 'Pasala a negativa', es: 'La impresora no es nueva.', q: 'The printer is new. → ___', ok: ['The printer isn’t new.', 'The printer is not new.', 'The printer’s not new.'], frase: 'The printer isn’t new.', porque: 'Solo se agrega <b>not</b> después de <b>is</b>. El resto queda igual.' },

    { id: 'p1', punto: 'pregunta', tipo: 'ordenar', es: '¿Tus amigos están listos?', ok: ['Are your friends ready?'], frase: 'Are your friends ready?', porque: 'El verbo <b>are</b> va adelante de la persona: <b>Are your friends</b> ready?' },
    { id: 'p2', punto: 'pregunta', tipo: 'escribir', es: '¿Tu hermano está en casa?', q: '___ your brother at home?', ok: ['is'], errs: { does: '<b>Does</b> es para otros verbos. To be pregunta solo: <b>Is</b>.', are: 'Tu hermano es uno solo: va <b>Is</b>.' }, frase: 'Is your brother at home?', porque: '<b>Your brother</b> es una persona, así que va <b>is</b>, y en la pregunta pasa adelante.' },
    { id: 'p3', punto: 'pregunta', tipo: 'elegir', es: '¿Dónde está el baño?', q: '', ops: ['Where is the bathroom?', 'Where the bathroom is?', 'Where does the bathroom is?'], ok: ['Where is the bathroom?'], frase: 'Where is the bathroom?', porque: 'Primero <b>where</b>, enseguida el verbo <b>is</b> y después el lugar.' },
    { id: 'p4', punto: 'pregunta', tipo: 'escribir', pide: 'Convertila en pregunta', es: '¿Ellos son de Chile?', q: 'They are from Chile. → ___', ok: ['Are they from Chile?'], errs: { 'They are from Chile?': 'Agregar el signo no alcanza: el verbo tiene que pasar adelante.' }, frase: 'Are they from Chile?', porque: '<b>They are</b> se da vuelta: <b>Are they</b> from Chile?' },
    { id: 'p5', punto: 'pregunta', tipo: 'ordenar', es: '¿La reunión es a las diez?', ok: ['Is the meeting at ten?'], frase: 'Is the meeting at ten?', porque: 'El verbo <b>is</b> va primero, antes de <b>the meeting</b>.' },
    { id: 'p6', punto: 'pregunta', tipo: 'elegir', es: '¿Ana y Leo son amigos?', q: '___ Ana and Leo friends?', ops: ['Are', 'Is', 'Do'], ok: ['Are'], frase: 'Are Ana and Leo friends?', porque: 'Ana y Leo son dos, como <b>they</b>: va <b>are</b>, sin <b>do</b>.' },

    { id: 'r1', punto: 'respuesta', tipo: 'escribir', es: '¿Estás cansado? Sí.', q: 'Are you tired? Yes, I ___.', ok: ['am'], errs: { '’m': 'Con <b>yes</b> no se acorta: va <b>am</b> completo.', are: 'Te preguntan con <b>you</b>, pero contestás con <b>I</b>: va <b>am</b>.' }, frase: 'Yes, I am.', porque: 'Contestás por vos: <b>I am</b>, sin acortar.' },
    { id: 'r2', punto: 'respuesta', tipo: 'elegir', es: '¿El negocio está abierto? No.', q: 'Is the store open? No, ___.', ops: ['it isn’t', 'she isn’t', 'it no is'], ok: ['it isn’t'], frase: 'No, it isn’t.', porque: '<b>The store</b> es una cosa, así que en la respuesta pasa a ser <b>it</b>.' },
    { id: 'r3', punto: 'respuesta', tipo: 'escribir', es: '¿Están en casa? No.', q: 'Are they at home? No, they ___.', ok: ['aren’t', 'are not', '’re not'], errs: { 'isn’t': 'Con <b>they</b> va <b>aren’t</b>.' }, frase: 'No, they aren’t.', porque: 'Te preguntan con <b>are</b> y contestás con <b>are</b>, negado: <b>aren’t</b>.' },
    { id: 'r4', punto: 'respuesta', tipo: 'elegir', es: '¿Marta es médica? Sí.', q: 'Is Marta a doctor? Yes, ___.', ops: ['she is', 'she’s', 'is'], ok: ['she is'], frase: 'Yes, she is.', porque: 'Persona y verbo completos. Con <b>yes</b> no se acorta.' },
    { id: 'r5', punto: 'respuesta', tipo: 'escribir', es: '¿Tu papá está en el trabajo? Sí.', q: 'Is your dad at work? Yes, he ___.', ok: ['is'], errs: { '’s': 'Con <b>yes</b> no se acorta: va <b>is</b> completo.' }, frase: 'Yes, he is.', porque: 'Con <b>he</b> va <b>is</b>, sin acortar.' },
    { id: 'r6', punto: 'respuesta', tipo: 'elegir', es: '¿Sos de Uruguay? No.', q: 'Are you from Uruguay? No, ___.', ops: ['I’m not', 'I no', 'you aren’t'], ok: ['I’m not'], frase: 'No, I’m not.', porque: 'Contestás por vos, con <b>I</b>, y negás después del verbo: <b>I’m not</b>.' },

    { id: 't1', punto: 'tener', tipo: 'elegir', es: 'Tengo hambre.', q: '', ops: ['I’m hungry.', 'I have hungry.', 'I hungry.'], ok: ['I’m hungry.'], frase: 'I’m hungry.', porque: 'El hambre va con <b>to be</b>: I’m hungry.' },
    { id: 't2', punto: 'tener', tipo: 'escribir', es: 'Mi hija tiene ocho años.', q: 'My daughter ___ eight years old.', ok: ['is', '’s'], errs: { has: 'La edad no va con <b>have</b> ni <b>has</b>: va con <b>is</b>.', have: 'La edad no va con <b>have</b>: va con <b>is</b>.' }, frase: 'My daughter is eight years old.', porque: 'La edad va con <b>to be</b>, y tu hija es una persona: <b>is</b>.' },
    { id: 't3', punto: 'tener', tipo: 'ordenar', es: '¿Cuántos años tiene tu hijo?', ok: ['How old is your son?'], frase: 'How old is your son?', porque: '<b>How old</b> va primero, después el verbo <b>is</b> y al final la persona.' },
    { id: 't4', punto: 'tener', tipo: 'escribir', es: 'Tenemos sed.', q: 'We ___ thirsty.', ok: ['are', '’re'], errs: { have: 'La sed no va con <b>have</b>: va con <b>are</b>.' }, frase: 'We are thirsty.', porque: 'La sed va con <b>to be</b>, y con <b>we</b> es <b>are</b>.' },
    { id: 't5', punto: 'tener', tipo: 'elegir', es: 'Mi hijo tiene miedo.', q: 'My son ___ scared.', ops: ['is', 'has', 'are'], ok: ['is'], frase: 'My son is scared.', porque: 'El miedo va con <b>to be</b>, y tu hijo es uno solo: <b>is</b>.' },
    { id: 't6', punto: 'tener', tipo: 'escribir', es: 'Tengo cuarenta años.', q: 'I ___ forty years old.', ok: ['am', '’m'], errs: { have: 'Es la trampa del español. La edad va con <b>am</b>, no con <b>have</b>.' }, frase: 'I am forty years old.', porque: 'La edad va con <b>to be</b>, y con <b>I</b> es <b>am</b>.' },

    { id: 's1', punto: 'sujeto', tipo: 'elegir', es: 'Es viernes.', q: '', ops: ['It’s Friday.', 'Is Friday.', 'Friday is.'], ok: ['It’s Friday.'], frase: 'It’s Friday.', porque: 'Para el día hace falta <b>it</b>, aunque en español no se diga.' },
    { id: 's2', punto: 'sujeto', tipo: 'escribir', es: 'Hoy hace frío.', q: '___ is cold today.', ok: ['it'], frase: 'It is cold today.', porque: 'Para el clima el sujeto es <b>it</b>.' },
    { id: 's3', punto: 'sujeto', tipo: 'ordenar', es: 'Es tarde y tengo hambre.', ok: ['It’s late and I’m hungry.'], frase: 'It’s late and I’m hungry.', porque: 'Cada parte lleva su sujeto: <b>it</b> para la hora e <b>I</b> para vos.' },
    { id: 's4', punto: 'sujeto', tipo: 'elegir', es: 'Marta es mi jefa. Es de Mendoza.', q: 'Marta is my boss. ___ from Mendoza.', ops: ['She’s', 'Is', 'It’s'], ok: ['She’s'], frase: 'She’s from Mendoza.', porque: 'Hablás de Marta, una persona: <b>she</b>. <b>It</b> es para cosas.' },
    { id: 's5', punto: 'sujeto', tipo: 'escribir', es: 'El informe está listo. Está en tu escritorio.', q: 'The report is ready. ___ is on your desk.', ok: ['it'], errs: { he: '<b>He</b> es para un hombre. Un informe es una cosa: <b>it</b>.' }, frase: 'It is on your desk.', porque: 'Un informe es una cosa: el sujeto es <b>it</b>.' },
    { id: 's6', punto: 'sujeto', tipo: 'escribir', es: 'Leo y Ana son mis amigos. Son de Córdoba.', q: 'Leo and Ana are my friends. ___ are from Córdoba.', ok: ['they'], errs: { we: '<b>We</b> te incluye a vos. Hablás de ellos dos: <b>they</b>.' }, frase: 'They are from Córdoba.', porque: 'Leo y Ana son dos: el sujeto es <b>they</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Presentate: tu nombre, tu edad y de dónde sos.', modelo: 'I’m Laura. I’m thirty-four years old. I’m from Rosario.', trad: 'Soy Laura. Tengo treinta y cuatro años. Soy de Rosario.', mirar: ['Cada frase empieza con I’m o I am.', 'La edad va con to be, sin have.', 'La I de «yo» está en mayúscula.'] },
    { id: 'w2', es: 'Describí a alguien de tu familia o del trabajo. Incluí algo que esa persona no es.', modelo: 'My boss is Carlos. He’s from Mendoza. He isn’t a technician.', trad: 'Mi jefe es Carlos. Es de Mendoza. No es técnico.', mirar: ['Usaste he para un hombre o she para una mujer.', 'Ninguna frase empieza con is.', 'En la negativa, not va después del verbo.'] },
    { id: 'w3', es: 'Escribí dos preguntas para un compañero nuevo.', modelo: 'Are you from here? Is your desk ready?', trad: '¿Sos de acá? ¿Tu escritorio está listo?', mirar: ['El verbo está adelante: Are you…, Is your…', 'No usaste do ni does.', 'Cada pregunta termina con signo de pregunta.'] },
  ],
  // Pronunciación escrita, con la misma notación que Technical English: la tilde marca la sílaba fuerte.
  pron: `a:a am:am ana:ána and:and are:ar aren't:árent at:at bathroom:bázrum be:bi boss:bos brother:bráder busy:bísi carlos:cárlos chile:chíli cold:cóuld córdoba:córdoba
dad:dad daughter:dóter desk:desk doctor:dóctor eight:éit employee:emplóii forty:fórti four:for friday:fráidei friends:frends from:from great:gréit
he:ji he's:jis here:jíer hi:jái home:jóum hot:jot how:jáu hungry:jángri i:ái i'm:áim in:in is:is isn't:íssent it:it it's:its keys:kíis kitchen:kíchen
late:léit laura:lóra leo:líou marta:márta martín:martín meeting:míiting mendoza:mendóza monday:mándei my:mái new:niu next:nekst no:nóu not:not nurse:ners
office:ófis old:óuld on:on open:óupen parents:pérents phone:fóun printer:prínter ready:rédi report:ripórt room:rum rosario:rosário
salta:sálta scared:skérd she:shi she's:shis sofía:sofía son:san store:stor sundays:sándeis table:téibol technician:tecníshan ten:ten
the:de they:déi they're:dér thirsty:zérsti thirty:zérti this:dis tired:táierd to:tu today:tudéi we:ui we're:uír where:uér work:uérk
years:íirs yes:ies you:iu you're:iór your:ior`,
};
