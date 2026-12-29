// Clase «nominalización». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa C2-05 (oskarko, CC BY 4.0).
export default {
  id: 'C2-05',
  titulo: 'Nominalización: growth, analysis', corto: 'nominalización',
  bajada: 'Vas a poder convertir verbos y adjetivos en sustantivos para escribir con el tono denso y objetivo de los textos académicos.',
  centro: { en: 'Because the economy grew rapidly… → Owing to rapid economic growth…', es: 'Como la economía creció rápido… → Debido al rápido crecimiento económico…', texto: 'Convertir <b>verbos</b> y <b>adjetivos</b> en <b>sustantivos</b> da al texto densidad, objetividad y tono académico.' },
  ramas: [
    {
      punto: 'que', titulo: '¿Qué es?', resumen: 'analyse → analysis',
      texto: ['La <b>nominalización</b> convierte una acción o una cualidad en un <b>sustantivo</b>: <b>analyse</b> → <b>analysis</b>, <b>fail</b> → <b>failure</b>, <b>accurate</b> → <b>accuracy</b>.', 'Así, la idea se vuelve una «cosa» de la que se puede hablar: <b>The analysis took weeks.</b> Es típico del registro formal.'],
      cabezas: ['Base', 'Nombre', 'Español'],
      tabla: [['fail', 'failure', 'fracaso'], ['grow', 'growth', 'crecimiento'], ['close', 'closure', 'cierre'], ['decide', 'decision', 'decisión']],
      frases: [['The analysis of the data took weeks.', 'El análisis de los datos llevó semanas.'], ['The failure of the plan surprised everyone.', 'El fracaso del plan sorprendió a todos.'], ['The accuracy of the results is high.', 'La precisión de los resultados es alta.']],
      error: ['The analyse of the data took weeks.', 'The analysis of the data took weeks.'],
      guiada: { es: 'El crecimiento de la ciudad fue rápido.', q: 'The ___ of the city was rapid.', frase: 'The growth of the city was rapid.', ok: 'growth', ops: { growth: 'Sustantivo de <b>grow</b>: <b>growth</b>.', grow: 'Hace falta el sustantivo: <b>growth</b>.', growing: 'El sustantivo formal es <b>growth</b>.' } },
    },
    {
      punto: 'sufijos', titulo: 'Sufijos clave', resumen: '-tion, -ment, -ity, -ness',
      texto: ['Los sufijos más comunes: <b>-tion</b> (<b>construction</b>), <b>-ment</b> (<b>development</b>), <b>-ance</b> y <b>-ence</b> (<b>performance</b>, <b>difference</b>), <b>-al</b> (<b>approval</b>), <b>-ity</b> (<b>complexity</b>), <b>-ness</b> (<b>awareness</b>), <b>-ure</b> (<b>failure</b>), <b>-sis</b> (<b>analysis</b>).', 'Algunos no cambian (<b>conversión</b>): <b>an increase</b>, <b>a decline</b>, <b>a review</b>.'],
      frases: [['The construction of the bridge took two years.', 'La construcción del puente llevó dos años.'], ['Her contribution to the project was vital.', 'Su aporte al proyecto fue fundamental.'], ['There was an increase in prices.', 'Hubo un aumento de precios.']],
      error: ['We underestimated the complexness of the task.', 'We underestimated the complexity of the task.'],
      guiada: { es: 'Su aporte fue fundamental.', q: 'Her ___ was vital.', frase: 'Her contribution was vital.', ok: 'contribution', ops: { contribution: '<b>Contribute</b> → <b>contribution</b>.', contributement: 'El sufijo es <b>-tion</b>: <b>contribution</b>.', contribute: 'Hace falta el sustantivo.' } },
    },
    {
      punto: 'frase', titulo: 'De oración a frase nominal', resumen: 'owing to economic growth',
      texto: ['Una oración entera se puede volver una frase nominal: <b>because the economy grew</b> → <b>owing to economic growth</b>; <b>they analysed the data</b> → <b>the analysis of the data</b>.', 'El adverbio pasa a ser <b>adjetivo</b>: <b>grew rapidly</b> → <b>rapid growth</b>.'],
      frases: [['Owing to rapid economic growth, unemployment fell.', 'Debido al rápido crecimiento económico, bajó el desempleo.'], ['The closure of the factory affected the town.', 'El cierre de la fábrica afectó al pueblo.'], ['A sharp decline in sales was reported.', 'Se informó una fuerte caída de las ventas.']],
      error: ['Owing to the economy grew, unemployment fell.', 'Owing to economic growth, unemployment fell.'],
      guiada: { es: 'Las ventas cayeron fuertemente → una fuerte caída de las ventas.', q: 'Sales fell sharply → a ___ fall in sales.', frase: 'Sales fell sharply → a sharp fall in sales.', ok: 'sharp', ops: { sharp: 'El adverbio pasa a adjetivo: <b>sharp</b>.', sharply: 'Delante de un sustantivo, adjetivo: <b>sharp</b>.', sharpness: 'Va el adjetivo: <b>sharp</b>.' } },
    },
    {
      punto: 'colocaciones', titulo: 'Colocaciones formales', resumen: 'carry out, conduct, reach',
      texto: ['Los sustantivos formales van con verbos fijos: <b>carry out</b> o <b>conduct</b> an investigation o research; <b>reach</b> a conclusion; <b>pose</b> a threat; <b>make</b> a contribution; <b>draw</b> a distinction.', 'Ojo con el falso amigo: «realizar un estudio» es <b>carry out a study</b>. <b>Realise</b> es «darse cuenta».'],
      frases: [['They carried out a study on poverty.', 'Realizaron un estudio sobre la pobreza.'], ['The committee reached a conclusion.', 'El comité llegó a una conclusión.'], ['Climate change poses a serious threat.', 'El cambio climático representa una amenaza seria.']],
      error: ['They realised a study on poverty.', 'They carried out a study on poverty.'],
      guiada: { es: 'Los investigadores llegaron a una conclusión.', q: 'The researchers ___ a conclusion.', frase: 'The researchers reached a conclusion.', ok: 'reached', ops: { reached: '<b>Reach a conclusion</b>.', arrived: 'Se dice <b>reached a conclusion</b> (o <b>arrived at</b>).', did: 'La colocación es <b>reach</b>.' } },
    },
    {
      punto: 'causa', titulo: 'Causa y efecto', resumen: 'owing to, lead to, result in',
      texto: ['Para la <b>causa</b>, con un sustantivo: <b>owing to</b>, <b>due to</b>, <b>in view of</b>. <b>Owing to the rain, the match was cancelled.</b>', 'Para el <b>efecto</b>: <b>lead to</b>, <b>result in</b>, <b>give rise to</b>. <b>Rising costs led to the closure of the plant.</b>'],
      frases: [['Owing to the rain, the match was cancelled.', 'Debido a la lluvia, se suspendió el partido.'], ['Rising costs led to the closure of the plant.', 'El aumento de los costos llevó al cierre de la planta.'], ['The new law resulted in fewer accidents.', 'La nueva ley tuvo como resultado menos accidentes.']],
      error: ['Owing to it rained, the match was cancelled.', 'Owing to the rain, the match was cancelled.'],
      guiada: { es: 'La sequía provocó una caída de la producción.', q: 'The drought ___ to a fall in production.', frase: 'The drought led to a fall in production.', ok: 'led', ops: { led: '<b>Lead to</b>, en pasado <b>led</b>.', resulted: '<b>Result</b> va con <b>in</b>, no con <b>to</b>.', caused: '<b>Cause</b> no lleva <b>to</b>: <b>caused a fall</b>.' } },
    },
    {
      punto: 'registro', titulo: 'Sin abusar', resumen: 'make an assessment of → assess',
      texto: ['Al hablar o en textos informales, mejor los <b>verbos</b>; en textos académicos, los <b>sustantivos</b>.', 'Pero no hay que abusar: los <b>zombie nouns</b> (sustantivos que «matan» al verbo) hacen el texto pesado. <b>Make an assessment of</b> → <b>assess</b>; <b>carry out an examination of</b> → <b>examine</b>.'],
      frases: [['We need to assess the risks.', 'Tenemos que evaluar los riesgos.'], ['The team will examine the results.', 'El equipo va a examinar los resultados.'], ['Prices rose, so people bought less.', 'Los precios subieron, así que la gente compró menos.']],
      error: ['We need to make an assessment of the risks.', 'We need to assess the risks.'],
      guiada: { es: 'Vamos a analizar las opciones (forma directa).', q: 'We will ___ the options.', frase: 'We will analyse the options.', ok: 'analyse', ops: { analyse: 'Verbo directo, sin rodeos.', 'carry out an analysis of': 'Correcto, pero pesado: alcanza con <b>analyse</b>.', analysis: 'Después de <b>will</b> va un verbo.' } },
    },
  ],
  dialogo: {
    titulo: 'El informe del proyecto', texto: 'Una editora ayuda a un investigador a pasar su texto a un registro académico.',
    lineas: [
      ['Investigador', 'I wrote that the town grew quickly, so there was more traffic.', 'Escribí que el pueblo creció rápido, así que hubo más tránsito.', 'frase'],
      ['Editora', 'Try this: rapid growth led to an increase in traffic.', 'Probá así: el rápido crecimiento llevó a un aumento del tránsito.', 'causa'],
      ['Investigador', 'Can I say that we realised a survey?', '¿Puedo decir que «realised a survey»?', 'colocaciones'],
      ['Editora', 'No, that’s a false friend. We carried out a survey.', 'No, es un falso amigo. Se dice «we carried out a survey».', 'colocaciones'],
      ['Investigador', 'And what is the noun for accurate?', '¿Y cuál es el sustantivo de «accurate»?', 'sufijos'],
      ['Editora', 'Accuracy. But don’t overdo it: simple verbs are fine too.', 'Accuracy. Pero no abuses: los verbos simples también están bien.', 'registro'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'q1', punto: 'que', tipo: 'elegir', es: 'El análisis de los datos llevó semanas.', q: 'The ___ of the data took weeks.', ops: ['analysis', 'analyse', 'analysing of'], ok: ['analysis'], frase: 'The analysis of the data took weeks.', porque: 'Sustantivo: <b>analysis</b>.' },
    { id: 'q2', punto: 'que', tipo: 'escribir', es: 'El fracaso del plan sorprendió a todos.', q: 'The ___ of the plan surprised everyone.', ok: ['failure'], errs: { fail: 'Hace falta el sustantivo: <b>failure</b>.', failing: 'El sustantivo es <b>failure</b>.' }, frase: 'The failure of the plan surprised everyone.', porque: '<b>Fail</b> → <b>failure</b>.' },
    { id: 'q3', punto: 'que', tipo: 'ordenar', es: 'La precisión de los resultados es alta.', ok: ['The accuracy of the results is high.'], frase: 'The accuracy of the results is high.', porque: '<b>Accurate</b> → <b>accuracy</b>.' },
    { id: 'q4', punto: 'que', tipo: 'elegir', es: '¿Qué hace la nominalización?', q: '', ops: ['convierte verbos y adjetivos en sustantivos', 'convierte sustantivos en verbos', 'agrega adverbios'], ok: ['convierte verbos y adjetivos en sustantivos'], frase: 'analyse → analysis', porque: 'Acción o cualidad → sustantivo.' },
    { id: 'q5', punto: 'que', tipo: 'escribir', es: 'El crecimiento de la ciudad fue rápido.', q: 'The ___ of the city was rapid.', ok: ['growth'], errs: { grow: 'Va el sustantivo: <b>growth</b>.', growing: 'El sustantivo formal es <b>growth</b>.' }, frase: 'The growth of the city was rapid.', porque: '<b>Growth</b>.' },
    { id: 'q6', punto: 'que', tipo: 'elegir', es: '¿En qué registro es típica la nominalización?', q: '', ops: ['formal y académico', 'chat entre amigos', 'canciones'], ok: ['formal y académico'], frase: 'The analysis took weeks.', porque: 'Da densidad y objetividad.' },

    { id: 's1', punto: 'sufijos', tipo: 'elegir', es: 'La construcción del puente llevó dos años.', q: 'The ___ of the bridge took two years.', ops: ['construction', 'constructment', 'constructness'], ok: ['construction'], frase: 'The construction of the bridge took two years.', porque: '<b>-tion</b>.' },
    { id: 's2', punto: 'sufijos', tipo: 'escribir', es: 'Su aporte al proyecto fue fundamental.', q: 'Her ___ to the project was vital.', ok: ['contribution'], errs: { contribute: 'Va el sustantivo: <b>contribution</b>.', contributement: 'El sufijo es <b>-tion</b>.' }, frase: 'Her contribution to the project was vital.', porque: '<b>Contribution</b>.' },
    { id: 's3', punto: 'sufijos', tipo: 'ordenar', es: 'Hubo un aumento de precios.', ok: ['There was an increase in prices.'], frase: 'There was an increase in prices.', porque: 'Conversión: <b>an increase</b>.' },
    { id: 's4', punto: 'sufijos', tipo: 'escribir', es: 'Subestimamos la complejidad de la tarea.', q: 'We underestimated the ___ of the task.', ok: ['complexity'], errs: { complexness: 'El sufijo es <b>-ity</b>: <b>complexity</b>.', complex: 'Va el sustantivo: <b>complexity</b>.' }, frase: 'We underestimated the complexity of the task.', porque: '<b>Complex</b> → <b>complexity</b>.' },
    { id: 's5', punto: 'sufijos', tipo: 'elegir', es: 'Hace falta más conciencia sobre el problema.', q: 'We need more ___ of the problem.', ops: ['awareness', 'awarement', 'awarity'], ok: ['awareness'], frase: 'We need more awareness of the problem.', porque: '<b>Aware</b> → <b>awareness</b>.' },
    { id: 's6', punto: 'sufijos', tipo: 'escribir', es: 'El desarrollo del barrio llevó años.', q: 'The ___ of the area took years.', ok: ['development'], errs: { develop: 'Va el sustantivo: <b>development</b>.', develoption: 'El sufijo es <b>-ment</b>.' }, frase: 'The development of the area took years.', porque: '<b>-ment</b>.' },

    { id: 'f1', punto: 'frase', tipo: 'elegir', es: 'Debido al rápido crecimiento económico, bajó el desempleo.', q: 'Owing to ___, unemployment fell.', ops: ['rapid economic growth', 'the economy grew rapidly', 'rapidly economic growth'], ok: ['rapid economic growth'], frase: 'Owing to rapid economic growth, unemployment fell.', porque: 'Frase nominal después de <b>owing to</b>.' },
    { id: 'f2', punto: 'frase', tipo: 'escribir', es: 'Las ventas cayeron fuertemente → una fuerte caída de las ventas.', q: 'a ___ decline in sales', ok: ['sharp'], errs: { sharply: 'Delante del sustantivo, adjetivo: <b>sharp</b>.' }, frase: 'a sharp decline in sales', porque: 'Adverbio → adjetivo.' },
    { id: 'f3', punto: 'frase', tipo: 'ordenar', es: 'El cierre de la fábrica afectó al pueblo.', ok: ['The closure of the factory affected the town.'], frase: 'The closure of the factory affected the town.', porque: '<b>Close</b> → <b>closure</b>.' },
    { id: 'f4', punto: 'frase', tipo: 'elegir', es: '«They analysed the data» como frase nominal:', q: '', ops: ['the analysis of the data', 'the analyse of the data', 'the data analysed of'], ok: ['the analysis of the data'], frase: 'the analysis of the data', porque: '<b>The analysis of</b>.' },
    { id: 'f5', punto: 'frase', tipo: 'escribir', es: 'Creció rápido → un crecimiento rápido.', q: 'grew rapidly → ___ growth', ok: ['rapid'], errs: { rapidly: 'Delante del sustantivo: <b>rapid</b>.', quick: 'Se mantiene la misma palabra: <b>rapid</b>.' }, frase: 'rapid growth', porque: 'El adverbio pasa a adjetivo.' },
    { id: 'f6', punto: 'frase', tipo: 'elegir', es: 'Debido al rápido crecimiento económico… ¿Cuál está bien?', q: '', ops: ['Owing to economic growth, unemployment fell.', 'Owing to the economy grew, unemployment fell.', 'Owing the economy growth, unemployment fell.'], ok: ['Owing to economic growth, unemployment fell.'], frase: 'Owing to economic growth, unemployment fell.', porque: '<b>Owing to</b> + sustantivo.' },

    { id: 'c1', punto: 'colocaciones', tipo: 'elegir', es: 'Realizaron un estudio sobre la pobreza.', q: 'They ___ a study on poverty.', ops: ['carried out', 'realised', 'made out'], ok: ['carried out'], frase: 'They carried out a study on poverty.', porque: '<b>Realise</b> es «darse cuenta».' },
    { id: 'c2', punto: 'colocaciones', tipo: 'escribir', es: 'El comité llegó a una conclusión.', q: 'The committee ___ a conclusion.', ok: ['reached', 'came to'], errs: { arrived: 'Con <b>arrive</b> va <b>at</b>; lo más común es <b>reached</b>.', did: 'La colocación es <b>reach</b>.' }, frase: 'The committee reached a conclusion.', porque: '<b>Reach a conclusion</b>.' },
    { id: 'c3', punto: 'colocaciones', tipo: 'ordenar', es: 'El cambio climático representa una amenaza seria.', ok: ['Climate change poses a serious threat.'], frase: 'Climate change poses a serious threat.', porque: '<b>Pose a threat</b>.' },
    { id: 'c4', punto: 'colocaciones', tipo: 'escribir', es: 'Hizo un aporte importante a la ciencia.', q: 'She ___ an important contribution to science.', ok: ['made'], errs: { did: 'Se dice <b>make a contribution</b>.', gave: 'Lo habitual es <b>made</b>.' }, frase: 'She made an important contribution to science.', porque: '<b>Make a contribution</b>.' },
    { id: 'c5', punto: 'colocaciones', tipo: 'elegir', es: 'Hay que hacer una distinción entre las dos ideas.', q: 'We must ___ a distinction between the two ideas.', ops: ['draw', 'do', 'pose'], ok: ['draw'], frase: 'We must draw a distinction between the two ideas.', porque: '<b>Draw a distinction</b>.' },
    { id: 'c6', punto: 'colocaciones', tipo: 'elegir', es: '¿Qué significa «realise»?', q: '', ops: ['darse cuenta', 'realizar', 'reunir'], ok: ['darse cuenta'], frase: 'I realised my mistake.', porque: 'Falso amigo.' },

    { id: 'e1', punto: 'causa', tipo: 'elegir', es: 'Debido a la lluvia, se suspendió el partido.', q: '___ the rain, the match was cancelled.', ops: ['Owing to', 'Because', 'Owing'], ok: ['Owing to'], frase: 'Owing to the rain, the match was cancelled.', porque: '<b>Owing to</b> + sustantivo.' },
    { id: 'e2', punto: 'causa', tipo: 'escribir', es: 'El aumento de los costos llevó al cierre de la planta.', q: 'Rising costs ___ to the closure of the plant.', ok: ['led'], errs: { leaded: '<b>Lead</b> es irregular: <b>led</b>.', resulted: '<b>Result</b> va con <b>in</b>.' }, frase: 'Rising costs led to the closure of the plant.', porque: '<b>Led to</b>.' },
    { id: 'e3', punto: 'causa', tipo: 'ordenar', es: 'La nueva ley tuvo como resultado menos accidentes.', ok: ['The new law resulted in fewer accidents.'], frase: 'The new law resulted in fewer accidents.', porque: '<b>Result in</b>.' },
    { id: 'e4', punto: 'causa', tipo: 'elegir', es: 'La sequía provocó una caída de la producción.', q: '', ops: ['The drought led to a fall in production.', 'The drought resulted to a fall in production.', 'The drought caused to a fall in production.'], ok: ['The drought led to a fall in production.'], frase: 'The drought led to a fall in production.', porque: '<b>Lead to</b>; <b>result in</b>; <b>cause</b> sin <b>to</b>.' },
    { id: 'e5', punto: 'causa', tipo: 'escribir', es: 'La decisión dio lugar a muchas quejas.', q: 'The decision gave rise ___ many complaints.', ok: ['to'], errs: { in: '<b>Give rise to</b>.', at: '<b>Give rise to</b>.' }, frase: 'The decision gave rise to many complaints.', porque: '<b>Give rise to</b>.' },
    { id: 'e6', punto: 'causa', tipo: 'elegir', es: 'Debido a que llovió… ¿Cuál está bien?', q: '', ops: ['Owing to the rain…', 'Owing to it rained…', 'Owing it rained…'], ok: ['Owing to the rain…'], frase: 'Owing to the rain…', porque: 'Después de <b>owing to</b>, un sustantivo.' },

    { id: 'r1', punto: 'registro', tipo: 'elegir', es: 'Tenemos que evaluar los riesgos (forma directa).', q: '', ops: ['We need to assess the risks.', 'We need to make an assessment of the risks.', 'We need to carry out an assessment of the risks of.'], ok: ['We need to assess the risks.'], frase: 'We need to assess the risks.', porque: 'Sin zombie nouns.' },
    { id: 'r2', punto: 'registro', tipo: 'escribir', es: 'El equipo va a examinar los resultados.', q: 'The team will ___ the results.', ok: ['examine', 'review', 'analyse', 'analyze'], errs: { examination: 'Después de <b>will</b>, un verbo: <b>examine</b>.' }, frase: 'The team will examine the results.', porque: 'Verbo directo.' },
    { id: 'r3', punto: 'registro', tipo: 'ordenar', es: 'Los precios subieron, así que la gente compró menos.', ok: ['Prices rose, so people bought less.'], frase: 'Prices rose, so people bought less.', porque: 'Informal: verbos.' },
    { id: 'r4', punto: 'registro', tipo: 'elegir', es: '¿Qué es un «zombie noun»?', q: '', ops: ['un sustantivo que reemplaza sin necesidad a un verbo', 'un sustantivo muy antiguo', 'un error de ortografía'], ok: ['un sustantivo que reemplaza sin necesidad a un verbo'], frase: 'make an assessment of → assess', porque: 'Hace el texto pesado.' },
    { id: 'r5', punto: 'registro', tipo: 'escribir', es: 'Vamos a analizar las opciones (forma directa).', q: 'We will ___ the options.', ok: ['analyse', 'analyze', 'examine', 'review'], errs: { analysis: 'Después de <b>will</b>, un verbo.' }, frase: 'We will analyse the options.', porque: '<b>Analyse</b>.' },
    { id: 'r6', punto: 'registro', tipo: 'elegir', es: 'Al hablar con amigos, ¿qué conviene?', q: '', ops: ['usar verbos', 'usar muchos sustantivos abstractos', 'usar solo frases nominales'], ok: ['usar verbos'], frase: 'Prices rose.', porque: 'La nominalización es para textos formales.' },
  ],
  escribir: [
    { id: 'w1', es: 'Pasá esta idea a registro académico: «La ciudad creció rápido y hubo más tránsito».', modelo: 'Rapid urban growth led to an increase in traffic.', trad: 'El rápido crecimiento urbano llevó a un aumento del tránsito.', mirar: ['Sustantivos y lead to.'] },
    { id: 'w2', es: 'Contá un estudio con una colocación formal.', modelo: 'The university carried out a survey on student habits.', trad: 'La universidad realizó una encuesta sobre los hábitos de los estudiantes.', mirar: ['Carry out / conduct.'] },
    { id: 'w3', es: 'Escribí una causa con «owing to».', modelo: 'Owing to the heavy rain, the concert was postponed.', trad: 'Debido a la lluvia intensa, el concierto se postergó.', mirar: ['Owing to + sustantivo.'] },
  ],
  pron: `a:a accidents:áksidents accuracy:ákiurasi accurate:ákiurat affected:aféktid an:an analyse:ánalais analysis:análisis and:and are:ar area:éria assess:asés assessment:asésment awareness:auéernes because:bicós between:bituíin bought:bot
bridge:brich but:bat can:can cancelled:kánseld carried:kérid change:chéinch city:síti climate:kláimat close:klóus closure:klóuyer committee:komíti complaints:kompléints complexity:kompléksiti concert:kónsert conclusion:konklúyon construction:konstrákshon
contribution:kontribiúshon costs:kosts data:déita decide:disáid decision:disíyon decline:dikláin development:divélopment distinction:distínkshon don't:dóunt draw:dro drought:dráut economic:ikonómik economy:ikónomi everyone:évriuan
examine:igsámin factory:fáktori fail:féil failure:féiliur fall:fol false:fols fell:fel fewer:fiúer fine:fáin for:for friend:frend gave:guéiv grew:gru grow:gróu growth:gróuz habits:jábits heavy:jévi her:jer high:jái i:ái ideas:aidías
important:impórtant in:in increase:ínkriis is:is it:it law:lóo led:led less:les made:méid make:méik many:méni match:mach mistake:mistéik more:mor must:mast my:mái need:níid new:niu no:nóu noun:náun of:ov on:on options:ópshons out:áut
overdo:ouverdú owing:óuin people:píipol plan:plan plant:plant poses:póusis postponed:postpóund poverty:póverti prices:práisis problem:práblem production:prodákshon project:próyekt quickly:kuíkli rain:réin rapid:rápid rapidly:rápidli
reached:riicht realised:ríalaisd reported:ripórtid researchers:risérchers resulted:risáltid results:risálts rise:ráis rising:ráisin risks:risks rose:róus sales:séils say:séi science:sáians serious:síirias sharp:sharp sharply:shárpli
she:shi simple:símpol so:sóu student:stiúdent study:stádi surprised:serpráisd survey:sérvei task:task team:tíim that:dat that's:dats the:de there:der they:déi this:dis threat:zret to:tu too:tu took:tuk town:táun traffic:tráfic try:trái
two:tu underestimated:anderéstimeitid unemployment:animplóiment university:iunivérsiti urban:érban verbs:verbs vital:váital was:uós we:ui weeks:uíiks what:uát will:uíl wrote:róut years:íirs`,
};
