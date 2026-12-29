// Clase «used to». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B1-10 (oskarko, CC BY 4.0).
// La ayuda de pronunciación dice «iúst tu» cuando a used le sigue to (src/motor.js).
export default {
  id: 'B1-10',
  titulo: 'Used to: antes solía', corto: 'used to',
  bajada: 'Vas a poder contar costumbres y situaciones del pasado que ya no son así.',
  centro: { en: 'I used to play the piano, but now I don’t.', es: 'Antes tocaba el piano, pero ahora no.', texto: '<b>Used to</b> más el verbo cuenta algo que <b>pasaba antes</b>, muchas veces o durante un tiempo, y que <b>ahora ya no</b>. Es nuestro «antes…» o «solía…».' },
  ramas: [
    {
      punto: 'que', titulo: '¿Qué significa?', resumen: 'Antes tocaba el piano',
      texto: ['<b>Used to</b> habla de algo que pasaba en el pasado y <b>ya no pasa</b>: <b>I used to play the piano</b> (ahora no toco).', 'Al hablar suena «iúst tu», con s y no con z. No hace falta decir «ahora no»: ya se entiende.'],
      frases: [['I used to play the piano.', 'Antes tocaba el piano.'], ['We used to live in Salta.', 'Antes vivíamos en Salta.'], ['My dad used to smoke.', 'Mi papá fumaba.']],
      error: ['I use to play the piano when I was a kid.', 'I used to play the piano when I was a kid.'],
      guiada: { es: 'Antes íbamos a la playa todos los veranos.', q: 'We ___ go to the beach every summer.', frase: 'We used to go to the beach every summer.', ok: 'used to', ops: { 'use to': 'En afirmativa va con d: <b>used to</b>.', 'used to': 'Costumbre del pasado: <b>used to</b>.', 'were used to': '<b>Be used to</b> es otra cosa: estar acostumbrado.' } },
    },
    {
      punto: 'afirmativa', titulo: 'Afirmativa', resumen: 'she used to live',
      texto: ['Se arma con <b>used to</b> y el verbo en forma base. Es igual para todas las personas: <b>I used to</b>, <b>she used to</b>, <b>they used to</b>.', 'Después de <b>used to</b> nunca va -s ni -ing: <b>She used to live in Paris</b>.'],
      frases: [['She used to live in Paris.', 'Ella antes vivía en París.'], ['They used to work together.', 'Antes trabajaban juntos.'], ['He used to have long hair.', 'Antes tenía el pelo largo.']],
      error: ['She used to lives in Paris.', 'She used to live in Paris.'],
      guiada: { es: 'Él antes tenía el pelo largo.', q: 'He used to ___ long hair.', frase: 'He used to have long hair.', ok: 'have', ops: { has: 'Después de <b>used to</b>, forma base: <b>have</b>.', have: 'Forma base: <b>have</b>.', having: 'Sin -ing: <b>have</b>.' } },
    },
    {
      punto: 'negativa', titulo: 'Negativa', resumen: 'I didn’t use to',
      texto: ['Para negar: <b>didn’t use to</b> y el verbo. Ojo: con <b>didn’t</b>, <b>use</b> va <b>sin d</b>, como cualquier verbo después de <b>did</b>.', '<b>I didn’t use to like coffee</b>: antes no me gustaba el café (y ahora sí). También se dice <b>I never used to…</b>.'],
      frases: [['I didn’t use to like coffee.', 'Antes no me gustaba el café.'], ['She didn’t use to wear glasses.', 'Antes no usaba anteojos.'], ['We never used to watch TV.', 'Antes nunca mirábamos tele.']],
      error: ['I didn’t used to like fish.', 'I didn’t use to like fish.'],
      guiada: { es: 'Antes ella no tomaba mate.', q: 'She ___ drink mate.', frase: 'She didn’t use to drink mate.', ok: 'didn’t use to', ops: { 'didn’t used to': 'Después de <b>didn’t</b>, sin d: <b>use to</b>.', 'didn’t use to': '<b>Didn’t use to</b>, sin d.', 'used not to': 'Existe, pero es formal y poco común. Lo de todos los días es <b>didn’t use to</b>.' } },
    },
    {
      punto: 'pregunta', titulo: 'Preguntar', resumen: 'Did you use to…?',
      texto: ['Para preguntar: <b>Did</b>, el sujeto, <b>use to</b> (sin d) y el verbo: <b>Did you use to wear glasses?</b>', 'Se contesta con <b>did</b>: <b>Yes, I did.</b> / <b>No, I didn’t.</b>'],
      frases: [['Did you use to wear glasses?', '¿Antes usabas anteojos?'], ['Did they use to argue a lot? Yes, they did.', '¿Antes discutían mucho? Sí.'], ['Where did you use to live?', '¿Dónde vivías antes?']],
      error: ['Did you used to wear glasses?', 'Did you use to wear glasses?'],
      guiada: { es: '¿Antes jugabas al fútbol?', q: '___ you use to play football?', frase: 'Did you use to play football?', ok: 'Did', ops: { Do: 'Es pasado: <b>Did</b>.', Did: '<b>Did</b>, sujeto y <b>use to</b>.', Used: 'Se pregunta con <b>Did</b>.' } },
    },
    {
      punto: 'ahora', titulo: 'Y ahora: usually', resumen: 'used to / usually',
      texto: ['<b>Used to</b> sirve para <b>costumbres</b> (<b>I used to walk to school</b>) y para <b>estados</b> (<b>We used to have a cat</b>).', 'Solo existe en pasado. Para una costumbre de ahora se usa <b>usually</b> y el presente: <b>I usually walk to work</b>. <b>I use to walk</b> está mal.'],
      frases: [['I used to walk to school.', 'Antes iba caminando a la escuela.'], ['We used to have a cat.', 'Antes teníamos un gato.'], ['Now I usually take the bus.', 'Ahora en general tomo el colectivo.']],
      error: ['I use to get up at seven.', 'I usually get up at seven.'],
      guiada: { es: 'Ahora normalmente trabajo desde casa.', q: 'Now I ___ work from home.', frase: 'Now I usually work from home.', ok: 'usually', ops: { 'use to': '<b>Use to</b> no existe para el presente: <b>usually</b>.', usually: 'Costumbre de ahora: <b>usually</b>.', 'used to': '<b>Used to</b> es para el pasado.' } },
    },
    {
      punto: 'beused', titulo: 'Ojo: be used to', resumen: 'I’m used to getting up early',
      texto: ['<b>Be used to</b> con <b>-ing</b> es otra cosa: «<b>estar acostumbrado a</b>». <b>I’m used to getting up early</b>: estoy acostumbrado a levantarme temprano.', 'Fijate en <b>be</b> (am, is, are, was) y el <b>-ing</b>. Lo vas a ver más a fondo en B2.'],
      frases: [['I’m used to getting up early.', 'Estoy acostumbrado a levantarme temprano.'], ['She isn’t used to the cold.', 'Ella no está acostumbrada al frío.'], ['I used to get up early.', 'Antes me levantaba temprano.']],
      error: ['I’m used to get up early.', 'I’m used to getting up early.'],
      guiada: { es: 'Estoy acostumbrada a manejar de noche.', q: 'I’m used to ___ at night.', frase: 'I’m used to driving at night.', ok: 'driving', ops: { drive: 'Después de <b>be used to</b> va -ing: <b>driving</b>.', driving: '<b>Be used to</b> y -ing.', drove: 'Va con -ing: <b>driving</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Fotos viejas', texto: 'Juli y su abuela miran un álbum de fotos.',
    lineas: [
      ['Juli', 'Grandma, did you use to live in this house?', 'Abuela, ¿antes vivías en esta casa?', 'pregunta'],
      ['Abuela', 'Yes, I did. We used to have a big garden.', 'Sí. Antes teníamos un jardín grande.', 'afirmativa'],
      ['Juli', 'And who’s this man? He used to have a moustache!', '¿Y este señor? ¡Tenía bigote!', 'que'],
      ['Abuela', 'That’s your grandpa. He didn’t use to wear glasses then.', 'Es tu abuelo. En esa época no usaba anteojos.', 'negativa'],
      ['Juli', 'Now he usually wears them all day.', 'Ahora en general los usa todo el día.', 'ahora'],
      ['Abuela', 'Yes, he’s used to them now.', 'Sí, ahora ya está acostumbrado.', 'beused'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'q1', punto: 'que', tipo: 'elegir', es: 'Antes tocaba el piano.', q: 'I ___ play the piano.', ops: ['used to', 'use to', 'am used to'], ok: ['used to'], frase: 'I used to play the piano.', porque: 'Costumbre del pasado: <b>used to</b>.' },
    { id: 'q2', punto: 'que', tipo: 'escribir', es: 'Antes vivíamos en Salta.', q: 'We ___ to live in Salta.', ok: ['used'], errs: { use: 'En afirmativa va con d: <b>used</b>.', were: 'Va <b>used to</b>, sin <b>were</b>.' }, frase: 'We used to live in Salta.', porque: '<b>Used to</b>.' },
    { id: 'q3', punto: 'que', tipo: 'ordenar', es: 'Mi papá fumaba.', ok: ['My dad used to smoke.'], frase: 'My dad used to smoke.', porque: '<b>Used to</b> y la forma base.' },
    { id: 'q4', punto: 'que', tipo: 'elegir', es: '«I used to play the piano.» ¿Toca ahora?', q: '', ops: ['No, ya no.', 'Sí, todos los días.', 'No se sabe nada.'], ok: ['No, ya no.'], frase: 'I used to play the piano.', porque: '<b>Used to</b>: antes sí, ahora no.' },
    { id: 'q5', punto: 'que', tipo: 'escribir', es: 'Antes íbamos a la playa todos los veranos.', q: 'We used to ___ to the beach every summer.', ok: ['go'], errs: { went: 'Después de <b>used to</b>, forma base.', going: 'Sin -ing.' }, frase: 'We used to go to the beach every summer.', porque: '<b>Used to go</b>.' },
    { id: 'q6', punto: 'que', tipo: 'elegir', es: '¿Cómo suena «used to»?', q: '', ops: ['«iúst tu», con s', '«iúsd tu», con z', '«usé tu»'], ok: ['«iúst tu», con s'], frase: 'I used to', porque: 'En <b>used to</b> la s suena como s.' },

    { id: 'a1', punto: 'afirmativa', tipo: 'elegir', es: 'Ella antes vivía en París.', q: '', ops: ['She used to live in Paris.', 'She used to lives in Paris.', 'She uses to live in Paris.'], ok: ['She used to live in Paris.'], frase: 'She used to live in Paris.', porque: 'Igual para todos y forma base.' },
    { id: 'a2', punto: 'afirmativa', tipo: 'escribir', es: 'Antes trabajaban juntos.', q: 'They used to ___ together.', ok: ['work'], errs: { worked: 'Después de <b>used to</b>, forma base.', working: 'Sin -ing.', works: 'Sin -s.' }, frase: 'They used to work together.', porque: '<b>Used to work</b>.' },
    { id: 'a3', punto: 'afirmativa', tipo: 'ordenar', es: 'Él antes tenía el pelo largo.', ok: ['He used to have long hair.'], frase: 'He used to have long hair.', porque: '<b>Used to have</b>.' },
    { id: 'a4', punto: 'afirmativa', tipo: 'escribir', es: 'Mi abuela antes hacía su propio pan.', q: 'My grandma used to ___ her own bread.', ok: ['make', 'bake'], errs: { makes: 'Sin -s.', made: 'Forma base: <b>make</b>.', do: 'El pan se «hace» con <b>make</b>.' }, frase: 'My grandma used to make her own bread.', porque: '<b>Used to make</b>.' },
    { id: 'a5', punto: 'afirmativa', tipo: 'elegir', es: '¿Cambia «used to» con she o he?', q: '', ops: ['No, es igual para todos.', 'Sí, lleva -s.', 'Sí, va uses to.'], ok: ['No, es igual para todos.'], frase: 'She used to', porque: 'Igual para todas las personas.' },
    { id: 'a6', punto: 'afirmativa', tipo: 'elegir', es: 'Antes corría todas las mañanas.', q: 'I used to ___ every morning.', ops: ['run', 'running', 'ran'], ok: ['run'], frase: 'I used to run every morning.', porque: 'Forma base.' },

    { id: 'n1', punto: 'negativa', tipo: 'elegir', es: 'Antes no me gustaba el café.', q: 'I ___ like coffee.', ops: ['didn’t use to', 'didn’t used to', 'don’t used to'], ok: ['didn’t use to'], frase: 'I didn’t use to like coffee.', porque: 'Con <b>didn’t</b>: <b>use to</b>, sin d.' },
    { id: 'n2', punto: 'negativa', tipo: 'escribir', es: 'Antes no usaba anteojos.', q: 'She didn’t ___ to wear glasses.', ok: ['use'], errs: { used: 'Después de <b>didn’t</b>, sin d: <b>use</b>.', uses: 'Después de <b>didn’t</b>, la forma base.' }, frase: 'She didn’t use to wear glasses.', porque: '<b>Didn’t use to</b>.' },
    { id: 'n3', punto: 'negativa', tipo: 'ordenar', es: 'Antes nunca mirábamos tele.', ok: ['We never used to watch TV.'], frase: 'We never used to watch TV.', porque: '<b>Never used to</b>, con d.' },
    { id: 'n4', punto: 'negativa', tipo: 'elegir', es: 'Antes no me gustaba el pescado. ¿Cuál está bien?', q: '', ops: ['I didn’t use to like fish.', 'I didn’t used to like fish.', 'I wasn’t use to like fish.'], ok: ['I didn’t use to like fish.'], frase: 'I didn’t use to like fish.', porque: 'Después de <b>did</b>, sin d.' },
    { id: 'n5', punto: 'negativa', tipo: 'escribir', es: 'Antes ellos no salían tanto.', q: 'They ___ use to go out so much.', ok: ['didn’t', 'did not'], errs: { 'don’t': 'Es pasado: <b>didn’t</b>.', 'weren’t': 'Se niega con <b>didn’t</b>.' }, frase: 'They didn’t use to go out so much.', porque: '<b>Didn’t use to</b>.' },
    { id: 'n6', punto: 'negativa', tipo: 'elegir', es: 'Con «never», ¿va used o use?', q: 'We never ___ to watch TV.', ops: ['used', 'use', 'uses'], ok: ['used'], frase: 'We never used to watch TV.', porque: 'Sin <b>did</b>, va con d: <b>used</b>.' },

    { id: 'p1', punto: 'pregunta', tipo: 'elegir', es: '¿Antes usabas anteojos?', q: '', ops: ['Did you use to wear glasses?', 'Did you used to wear glasses?', 'Used you to wear glasses?'], ok: ['Did you use to wear glasses?'], frase: 'Did you use to wear glasses?', porque: '<b>Did</b> y <b>use to</b>, sin d.' },
    { id: 'p2', punto: 'pregunta', tipo: 'escribir', es: '¿Antes jugabas al fútbol?', q: '___ you use to play football?', ok: ['Did'], errs: { Do: 'Es pasado: <b>Did</b>.', Used: 'Se pregunta con <b>Did</b>.' }, frase: 'Did you use to play football?', porque: '<b>Did you use to</b>.' },
    { id: 'p3', punto: 'pregunta', tipo: 'ordenar', es: '¿Dónde vivías antes?', ok: ['Where did you use to live?'], frase: 'Where did you use to live?', porque: '<b>Where did you use to</b>.' },
    { id: 'p4', punto: 'pregunta', tipo: 'elegir', es: '¿Antes discutían mucho? Sí.', q: 'Did they use to argue a lot? ___', ops: ['Yes, they did.', 'Yes, they used.', 'Yes, they used to did.'], ok: ['Yes, they did.'], frase: 'Did they use to argue a lot? Yes, they did.', porque: 'Se contesta con <b>did</b>.' },
    { id: 'p5', punto: 'pregunta', tipo: 'escribir', es: '¿Antes ella trabajaba acá?', q: 'Did she ___ to work here?', ok: ['use'], errs: { used: 'Después de <b>Did</b>, sin d.', uses: 'Después de <b>Did</b>, forma base.' }, frase: 'Did she use to work here?', porque: '<b>Did she use to</b>.' },
    { id: 'p6', punto: 'pregunta', tipo: 'escribir', es: '¿Antes ibas en bici? No.', q: 'Did you use to cycle? No, I ___.', ok: ['didn’t', 'did not'], errs: { 'don’t': 'Es pasado: <b>didn’t</b>.', 'usedn’t': 'Se contesta con <b>didn’t</b>.' }, frase: 'Did you use to cycle? No, I didn’t.', porque: '<b>No, I didn’t</b>.' },

    { id: 'h1', punto: 'ahora', tipo: 'elegir', es: 'Antes teníamos un gato (un estado).', q: '', ops: ['We used to have a cat.', 'We use to have a cat.', 'We used to having a cat.'], ok: ['We used to have a cat.'], frase: 'We used to have a cat.', porque: '<b>Used to</b> sirve también para estados.' },
    { id: 'h2', punto: 'ahora', tipo: 'escribir', es: 'Ahora normalmente trabajo desde casa.', q: 'Now I ___ work from home.', ok: ['usually', 'normally', 'generally'], errs: { 'use to': 'Para el presente no hay <b>use to</b>: <b>usually</b>.', 'used to': '<b>Used to</b> es pasado.' }, frase: 'Now I usually work from home.', porque: 'Costumbre de ahora: <b>usually</b>.' },
    { id: 'h3', punto: 'ahora', tipo: 'ordenar', es: 'Antes iba caminando a la escuela.', ok: ['I used to walk to school.'], frase: 'I used to walk to school.', porque: 'Costumbre del pasado.' },
    { id: 'h4', punto: 'ahora', tipo: 'elegir', es: 'Normalmente me levanto a las siete.', q: '', ops: ['I usually get up at seven.', 'I use to get up at seven.', 'I used to getting up at seven.'], ok: ['I usually get up at seven.'], frase: 'I usually get up at seven.', porque: 'Presente: <b>usually</b>.' },
    { id: 'h5', punto: 'ahora', tipo: 'escribir', es: 'Antes tomaba el colectivo; ahora en general manejo.', q: 'I used to take the bus. Now I ___ drive.', ok: ['usually', 'normally', 'generally'], errs: { 'use to': 'Para ahora: <b>usually</b>.' }, frase: 'I used to take the bus. Now I usually drive.', porque: 'Antes: <b>used to</b>. Ahora: <b>usually</b>.' },
    { id: 'h6', punto: 'ahora', tipo: 'elegir', es: '¿Existe «used to» en presente?', q: '', ops: ['No, solo en pasado.', 'Sí: use to.', 'Sí: uses to.'], ok: ['No, solo en pasado.'], frase: 'I usually', porque: 'En presente se usa <b>usually</b>.' },

    { id: 'b1', punto: 'beused', tipo: 'elegir', es: 'Estoy acostumbrado a levantarme temprano.', q: '', ops: ['I’m used to getting up early.', 'I used to get up early.', 'I’m used to get up early.'], ok: ['I’m used to getting up early.'], frase: 'I’m used to getting up early.', porque: '<b>Be used to</b> y -ing.' },
    { id: 'b2', punto: 'beused', tipo: 'elegir', es: 'Antes me levantaba temprano.', q: '', ops: ['I used to get up early.', 'I’m used to getting up early.', 'I used to getting up early.'], ok: ['I used to get up early.'], frase: 'I used to get up early.', porque: 'Costumbre del pasado: <b>used to</b> y forma base.' },
    { id: 'b3', punto: 'beused', tipo: 'ordenar', es: 'Ella no está acostumbrada al frío.', ok: ['She isn’t used to the cold.'], frase: 'She isn’t used to the cold.', porque: '<b>Be used to</b> y un sustantivo.' },
    { id: 'b4', punto: 'beused', tipo: 'escribir', es: 'Estoy acostumbrada a manejar de noche.', q: 'I’m used to ___ at night.', ok: ['driving'], errs: { drive: 'Después de <b>be used to</b>, -ing.', driveing: 'La e se va: <b>driving</b>.' }, frase: 'I’m used to driving at night.', porque: '<b>Be used to</b> y -ing.' },
    { id: 'b5', punto: 'beused', tipo: 'elegir', es: '¿Qué quiere decir «be used to»?', q: '', ops: ['estar acostumbrado a', 'antes solía', 'usar algo'], ok: ['estar acostumbrado a'], frase: 'I’m used to it.', porque: '<b>Be used to</b>: estar acostumbrado.' },
    { id: 'b6', punto: 'beused', tipo: 'escribir', es: '¿Estás acostumbrado a trabajar de noche?', q: '___ you used to working at night?', ok: ['Are'], errs: { Did: 'Es <b>be used to</b>: se pregunta con <b>Are</b>.', Do: 'Se pregunta con <b>Are</b>.' }, frase: 'Are you used to working at night?', porque: '<b>Are you used to</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá algo que hacías de chico y ya no.', modelo: 'When I was a kid, I used to play in the street every afternoon.', trad: 'De chico jugaba en la calle todas las tardes.', mirar: ['Used to con d.', 'Forma base.'] },
    { id: 'w2', es: 'Contá algo que antes no te gustaba y ahora sí.', modelo: 'I didn’t use to like vegetables, but now I love them.', trad: 'Antes no me gustaban las verduras, pero ahora me encantan.', mirar: ['Didn’t use to, sin d.'] },
    { id: 'w3', es: 'Compará una costumbre de antes con una de ahora.', modelo: 'I used to take the bus, but now I usually walk.', trad: 'Antes tomaba el colectivo, pero ahora en general camino.', mirar: ['Usually para ahora.'] },
  ],
  pron: `a:a afternoon:afternún all:ol and:and are:ar argue:árguiu at:at beach:bíich big:big bread:bred bus:bas but:bat cat:cat coffee:cófi cold:cóuld cycle:sáikel dad:dad day:déi did:did didn't:dídent don't:dóunt drink:drink drive:dráiv driving:dráiving
early:érli every:évri fish:fish football:fútbol from:from garden:gárden get:guet getting:guétin glasses:gláses go:góu grandma:grándma grandpa:gránpa hair:jer have:jav he:ji he's:jis her:jer here:jíer home:jóum house:jáus i:ái i'm:áim
in:in isn't:íssent it:it kid:kid like:láik live:liv long:long lot:lot love:lav make:méik man:man mate:máte morning:mórning moustache:mustásh much:mach my:mái never:néver night:náit no:nóu now:náu out:áut own:óun paris:páris piano:piáno
play:pléi run:ran salta:sálta school:skul seven:séven she:shi smoke:smóuk so:sóu street:stríit summer:sámer take:téik that's:dats the:de them:dem then:den they:déi this:dis to:tu together:tuguéder tv:tiví up:ap use:iús used:iusd usually:iúzhuali
vegetables:védyitabols walk:uók was:uós watch:uóch we:ui wear:uér wears:uérs when:uén where:uér who's:jus work:uérk working:uérking yes:ies you:iu your:ior`,
};
