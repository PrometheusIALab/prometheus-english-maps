// Clase «phrasal verbs». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa B2-09 (oskarko, CC BY 4.0).
export default {
  id: 'B2-09',
  titulo: 'Phrasal verbs: give up, look after', corto: 'phrasal verbs',
  bajada: 'Vas a poder usar verbos con partícula y ubicar bien el objeto.',
  centro: { en: 'I gave up smoking. Can you turn the music down and pick me up at six?', es: 'Dejé de fumar. ¿Podés bajar la música y pasarme a buscar a las seis?', texto: 'Un <b>phrasal verb</b> es un verbo con una <b>partícula</b> (<b>up</b>, <b>off</b>, <b>out</b>, <b>after</b>…). Juntos significan algo nuevo, y el objeto tiene su lugar.' },
  ramas: [
    {
      punto: 'que', titulo: '¿Qué son?', resumen: 'give, give up',
      texto: ['La partícula <b>cambia el significado</b> del verbo: <b>give</b> es dar, pero <b>give up</b> es rendirse o dejar de hacer algo. <b>Look</b> es mirar, pero <b>look after</b> es cuidar.', 'Por eso conviene aprenderlos como palabras nuevas, cada uno con un ejemplo.'],
      cabezas: ['Verbo', 'Phrasal verb', 'Español'],
      tabla: [['give', 'give up', 'dejar, rendirse'], ['look', 'look after', 'cuidar'], ['turn', 'turn down', 'bajar el volumen'], ['find', 'find out', 'averiguar']],
      frases: [['I gave up smoking last year.', 'Dejé de fumar el año pasado.'], ['Can you look after my cat this weekend?', '¿Me cuidás el gato este fin de semana?'], ['I found out the truth.', 'Me enteré de la verdad.']],
      error: ['I gave smoking last year.', 'I gave up smoking last year.'],
      guiada: { es: 'No te rindas.', q: 'Don’t give ___.', frase: 'Don’t give up.', ok: 'up', ops: { up: '<b>Give up</b>: rendirse.', in: '<b>Give in</b> es ceder; «rendirse, abandonar» es <b>give up</b>.', out: '<b>Give out</b> es repartir.' } },
    },
    {
      punto: 'separa', titulo: 'Separables', resumen: 'turn off the TV / turn the TV off',
      texto: ['Muchos phrasal verbs se pueden <b>separar</b>: el objeto va después de la partícula o en el medio.', '<b>Turn off the TV.</b> = <b>Turn the TV off.</b> Las dos están bien.'],
      frases: [['Turn off the TV.', 'Apagá la tele.'], ['Turn the TV off.', 'Apagá la tele.'], ['Please fill in this form.', 'Por favor, completá este formulario.']],
      error: ['Turn the off TV.', 'Turn the TV off.'],
      guiada: { es: 'Bajá la música, por favor.', q: 'Please turn ___ the music.', frase: 'Please turn down the music.', ok: 'down', ops: { down: '<b>Turn down</b>: bajar el volumen.', up: '<b>Turn up</b> es subir.', off: '<b>Turn off</b> es apagar.' } },
    },
    {
      punto: 'pronombre', titulo: 'Pronombre en el medio', resumen: 'turn it off, pick me up',
      texto: ['Si el objeto es un <b>pronombre</b> (<b>it</b>, <b>them</b>, <b>me</b>, <b>him</b>, <b>her</b>, <b>us</b>), va <b>siempre en el medio</b>.', '<b>Turn it off.</b> <b>Pick me up at six.</b> <b>Turn off it</b> y <b>pick up me</b> están mal.'],
      frases: [['Turn it off, please.', 'Apagalo, por favor.'], ['Can you pick me up at six?', '¿Me pasás a buscar a las seis?'], ['I wrote the address down so I wouldn’t forget it.', 'Anoté la dirección para no olvidarla.']],
      error: ['Can you pick up me at six?', 'Can you pick me up at six?'],
      guiada: { es: 'Probátelo.', q: '', frase: 'Try it on.', ok: 'Try it on.', ops: { 'Try it on.': 'Pronombre en el medio.', 'Try on it.': 'Con pronombre, en el medio: <b>try it on</b>.', 'Try on.': 'Falta el objeto: <b>try it on</b>.' } },
    },
    {
      punto: 'inseparable', titulo: 'Inseparables', resumen: 'look after him',
      texto: ['Otros <b>no se separan nunca</b>: el objeto va siempre después, sea nombre o pronombre. Por ejemplo <b>look after</b> (cuidar), <b>come across</b> (encontrarse con algo), <b>run into</b> (cruzarse con alguien).', '<b>She looks after her son.</b> <b>She looks after him.</b> Nunca <b>looks him after</b>.'],
      frases: [['She looks after her son.', 'Ella cuida a su hijo.'], ['I ran into Pablo at the supermarket.', 'Me crucé con Pablo en el súper.'], ['I came across an old photo.', 'Encontré una foto vieja.']],
      error: ['She looks him after.', 'She looks after him.'],
      guiada: { es: 'Me crucé con ella en el centro.', q: '', frase: 'I ran into her in the centre.', ok: 'I ran into her in the centre.', ops: { 'I ran into her in the centre.': '<b>Run into</b> no se separa.', 'I ran her into in the centre.': '<b>Run into</b> no se separa.', 'I ran in her to the centre.': 'Va <b>ran into her</b>.' } },
    },
    {
      punto: 'sinobjeto', titulo: 'Sin objeto', resumen: 'The car broke down',
      texto: ['Algunos phrasal verbs <b>no llevan objeto</b>: <b>get up</b> (levantarse), <b>break down</b> (romperse, una máquina), <b>grow up</b> (crecer), <b>set off</b> (salir de viaje).', '<b>The car broke down.</b> <b>I grew up in Tucumán.</b> <b>We set off early.</b>'],
      frases: [['The car broke down on the way.', 'El auto se rompió en el camino.'], ['I grew up in Tucumán.', 'Crecí en Tucumán.'], ['We set off at six to avoid the traffic.', 'Salimos a las seis para evitar el tránsito.']],
      error: ['The car broke on the way down.', 'The car broke down on the way.'],
      guiada: { es: '¿A qué hora te levantás?', q: 'What time do you get ___?', frase: 'What time do you get up?', ok: 'up', ops: { up: '<b>Get up</b>: levantarse.', off: '<b>Get off</b> es bajarse (del colectivo).', on: '<b>Get on</b> es subirse.' } },
    },
    {
      punto: 'tres', titulo: 'Tres palabras y registro', resumen: 'run out of, find out = discover',
      texto: ['Los de <b>tres palabras</b> no se separan nunca: <b>run out of</b> (quedarse sin), <b>look forward to</b> (esperar con ganas), <b>get on with</b> (llevarse bien con). <b>We’ve run out of milk.</b>', 'En textos formales se suele usar una sola palabra: <b>find out</b> = <b>discover</b>, <b>put off</b> = <b>postpone</b>.'],
      frases: [['We’ve run out of milk.', 'Nos quedamos sin leche.'], ['I’m looking forward to the holidays.', 'Tengo muchas ganas de que lleguen las vacaciones.'], ['The meeting was postponed.', 'La reunión se postergó.']],
      error: ['We’ve run out milk.', 'We’ve run out of milk.'],
      guiada: { es: 'Me llevo bien con mis compañeros.', q: 'I get on ___ my colleagues.', frase: 'I get on with my colleagues.', ok: 'with', ops: { with: '<b>Get on with</b>: llevarse bien con.', to: 'Se dice <b>get on with</b>.', at: 'Se dice <b>get on with</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Un sábado complicado', texto: 'Fran llama a su amiga Ceci para pedirle una mano.',
    lineas: [
      ['Fran', 'Hi Ceci! My car broke down on the motorway.', '¡Hola Ceci! Se me rompió el auto en la autopista.', 'sinobjeto'],
      ['Ceci', 'Oh no! Do you want me to pick you up?', '¡Uy! ¿Querés que te pase a buscar?', 'pronombre'],
      ['Fran', 'Yes, please. And could you look after my dog tonight?', 'Sí, por favor. ¿Y me podrías cuidar al perro esta noche?', 'inseparable'],
      ['Ceci', 'Of course. Turn off the engine and wait there.', 'Claro. Apagá el motor y esperá ahí.', 'separa'],
      ['Fran', 'Thanks. My phone has almost run out of battery.', 'Gracias. Casi me quedé sin batería.', 'tres'],
      ['Ceci', 'Don’t give up! I’m on my way.', '¡No te rindas! Ya voy.', 'que'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'q1', punto: 'que', tipo: 'elegir', es: 'Dejé de fumar el año pasado.', q: 'I gave ___ smoking last year.', ops: ['up', 'in', 'out'], ok: ['up'], frase: 'I gave up smoking last year.', porque: '<b>Give up</b>: dejar.' },
    { id: 'q2', punto: 'que', tipo: 'escribir', es: '¿Me cuidás el gato este fin de semana?', q: 'Can you look ___ my cat this weekend?', ok: ['after'], errs: { for: '<b>Look for</b> es buscar.', at: '<b>Look at</b> es mirar.' }, frase: 'Can you look after my cat this weekend?', porque: '<b>Look after</b>: cuidar.' },
    { id: 'q3', punto: 'que', tipo: 'ordenar', es: 'Me enteré de la verdad.', ok: ['I found out the truth.'], frase: 'I found out the truth.', porque: '<b>Find out</b>: enterarse.' },
    { id: 'q4', punto: 'que', tipo: 'elegir', es: '¿Qué hace la partícula en un phrasal verb?', q: '', ops: ['Cambia el significado del verbo.', 'Lo pasa al pasado.', 'No cambia nada.'], ok: ['Cambia el significado del verbo.'], frase: 'give up', porque: '<b>Give</b> ≠ <b>give up</b>.' },
    { id: 'q5', punto: 'que', tipo: 'escribir', es: 'Estoy buscando las llaves.', q: 'I’m looking ___ my keys.', ok: ['for'], errs: { after: '<b>Look after</b> es cuidar.', at: '<b>Look at</b> es mirar.' }, frase: 'I’m looking for my keys.', porque: '<b>Look for</b>: buscar.' },
    { id: 'q6', punto: 'que', tipo: 'elegir', es: 'No te rindas.', q: '', ops: ['Don’t give up.', 'Don’t give out.', 'Don’t give.'], ok: ['Don’t give up.'], frase: 'Don’t give up.', porque: '<b>Give up</b>: rendirse.' },

    { id: 's1', punto: 'separa', tipo: 'elegir', es: 'Apagá la tele. ¿Cuál está bien?', q: '', ops: ['Las dos: Turn off the TV / Turn the TV off.', 'Solo Turn off the TV.', 'Solo Turn the TV off.'], ok: ['Las dos: Turn off the TV / Turn the TV off.'], frase: 'Turn the TV off.', porque: 'Con un nombre, se puede separar o no.' },
    { id: 's2', punto: 'separa', tipo: 'escribir', es: 'Bajá la música, por favor.', q: 'Please turn ___ the music.', ok: ['down'], errs: { up: '<b>Turn up</b> es subir.', off: '<b>Turn off</b> es apagar.' }, frase: 'Please turn down the music.', porque: '<b>Turn down</b>.' },
    { id: 's3', punto: 'separa', tipo: 'ordenar', es: 'Por favor, completá este formulario.', ok: ['Please fill in this form.'], frase: 'Please fill in this form.', porque: '<b>Fill in</b>: completar.' },
    { id: 's4', punto: 'separa', tipo: 'escribir', es: 'Subí el volumen, que no escucho.', q: 'Turn ___ the volume, I can’t hear.', ok: ['up'], errs: { down: '<b>Turn down</b> es bajar.', on: '<b>Turn on</b> es prender.' }, frase: 'Turn up the volume, I can’t hear.', porque: '<b>Turn up</b>: subir.' },
    { id: 's5', punto: 'separa', tipo: 'ordenar', es: 'Prendé la luz.', ok: ['Turn the light on.'], frase: 'Turn the light on.', porque: 'El objeto puede ir en el medio.' },
    { id: 's6', punto: 'separa', tipo: 'elegir', es: 'Sacate los zapatos.', q: '', ops: ['Take your shoes off.', 'Take off from your shoes.', 'Take your off shoes.'], ok: ['Take your shoes off.'], frase: 'Take your shoes off.', porque: '<b>Take off</b>, separable.' },

    { id: 'p1', punto: 'pronombre', tipo: 'elegir', es: '¿Me pasás a buscar a las seis?', q: '', ops: ['Can you pick me up at six?', 'Can you pick up me at six?', 'Can you up pick me at six?'], ok: ['Can you pick me up at six?'], frase: 'Can you pick me up at six?', porque: 'Pronombre en el medio.' },
    { id: 'p2', punto: 'pronombre', tipo: 'escribir', es: 'Apagalo, por favor.', q: 'Turn ___ off, please.', ok: ['it'], errs: { 'off it': 'Con pronombre: <b>turn it off</b>.' }, frase: 'Turn it off, please.', porque: '<b>It</b> en el medio.' },
    { id: 'p3', punto: 'pronombre', tipo: 'ordenar', es: 'Anoté la dirección para no olvidarla.', ok: ['I wrote the address down so I wouldn’t forget it.'], frase: 'I wrote the address down so I wouldn’t forget it.', porque: '<b>Write down</b>, separable.' },
    { id: 'p4', punto: 'pronombre', tipo: 'elegir', es: 'Probátelo.', q: '', ops: ['Try it on.', 'Try on it.', 'Try on.'], ok: ['Try it on.'], frase: 'Try it on.', porque: 'Pronombre en el medio.' },
    { id: 'p5', punto: 'pronombre', tipo: 'escribir', es: 'Tengo los papeles. ¿Los completo?', q: 'I have the forms. Shall I fill ___ in?', ok: ['them'], errs: { they: 'Objeto: <b>them</b>.', it: 'Son varios: <b>them</b>.' }, frase: 'I have the forms. Shall I fill them in?', porque: '<b>Fill them in</b>.' },
    { id: 'p6', punto: 'pronombre', tipo: 'elegir', es: '¿Dónde va el pronombre con un phrasal verb separable?', q: '', ops: ['en el medio', 'al final', 'antes del verbo'], ok: ['en el medio'], frase: 'Pick me up.', porque: '<b>Pick me up</b>, nunca <b>pick up me</b>.' },

    { id: 'i1', punto: 'inseparable', tipo: 'elegir', es: 'Ella lo cuida.', q: '', ops: ['She looks after him.', 'She looks him after.', 'She looks after he.'], ok: ['She looks after him.'], frase: 'She looks after him.', porque: '<b>Look after</b> no se separa.' },
    { id: 'i2', punto: 'inseparable', tipo: 'escribir', es: 'Me crucé con Pablo en el súper.', q: 'I ran ___ Pablo at the supermarket.', ok: ['into'], errs: { in: 'Se dice <b>run into</b>.', to: 'Se dice <b>run into</b>.' }, frase: 'I ran into Pablo at the supermarket.', porque: '<b>Run into</b>: cruzarse.' },
    { id: 'i3', punto: 'inseparable', tipo: 'ordenar', es: 'Encontré una foto vieja.', ok: ['I came across an old photo.'], frase: 'I came across an old photo.', porque: '<b>Come across</b>: encontrar por casualidad.' },
    { id: 'i4', punto: 'inseparable', tipo: 'elegir', es: 'Me crucé con ella en el centro.', q: '', ops: ['I ran into her in the centre.', 'I ran her into in the centre.', 'I ran in her to the centre.'], ok: ['I ran into her in the centre.'], frase: 'I ran into her in the centre.', porque: 'Inseparable.' },
    { id: 'i5', punto: 'inseparable', tipo: 'escribir', es: 'Ella cuida a su hijo.', q: 'She looks ___ her son.', ok: ['after'], errs: { for: '<b>Look for</b> es buscar.' }, frase: 'She looks after her son.', porque: '<b>Look after</b>.' },
    { id: 'i6', punto: 'inseparable', tipo: 'elegir', es: '¿Dónde va el objeto con un phrasal verb inseparable?', q: '', ops: ['siempre después de la partícula', 'siempre en el medio', 'antes del verbo'], ok: ['siempre después de la partícula'], frase: 'look after him', porque: 'Nunca se separa.' },

    { id: 'n1', punto: 'sinobjeto', tipo: 'elegir', es: 'El auto se rompió en el camino.', q: 'The car ___ on the way.', ops: ['broke down', 'broke up', 'broke out'], ok: ['broke down'], frase: 'The car broke down on the way.', porque: '<b>Break down</b>: romperse una máquina.' },
    { id: 'n2', punto: 'sinobjeto', tipo: 'escribir', es: 'Crecí en Tucumán.', q: 'I grew ___ in Tucumán.', ok: ['up'], errs: { in: 'Se dice <b>grow up</b>.' }, frase: 'I grew up in Tucumán.', porque: '<b>Grow up</b>: crecer.' },
    { id: 'n3', punto: 'sinobjeto', tipo: 'ordenar', es: 'Salimos a las seis para evitar el tránsito.', ok: ['We set off at six to avoid the traffic.'], frase: 'We set off at six to avoid the traffic.', porque: '<b>Set off</b>: salir de viaje.' },
    { id: 'n4', punto: 'sinobjeto', tipo: 'escribir', es: '¿A qué hora te levantás?', q: 'What time do you get ___?', ok: ['up'], errs: { off: '<b>Get off</b> es bajarse.', on: '<b>Get on</b> es subirse.' }, frase: 'What time do you get up?', porque: '<b>Get up</b>.' },
    { id: 'n5', punto: 'sinobjeto', tipo: 'elegir', es: 'El avión despegó tarde.', q: 'The plane ___ late.', ops: ['took off', 'took up', 'took out'], ok: ['took off'], frase: 'The plane took off late.', porque: '<b>Take off</b>: despegar.' },
    { id: 'n6', punto: 'sinobjeto', tipo: 'escribir', es: '¡Ojo! Viene un auto.', q: 'Look ___! A car is coming.', ok: ['out'], errs: { after: '<b>Look after</b> es cuidar.', at: '<b>Look at</b> es mirar.' }, frase: 'Look out! A car is coming.', porque: '<b>Look out</b>: ¡cuidado!' },

    { id: 't1', punto: 'tres', tipo: 'elegir', es: 'Nos quedamos sin leche.', q: 'We’ve run ___ milk.', ops: ['out of', 'out', 'off'], ok: ['out of'], frase: 'We’ve run out of milk.', porque: '<b>Run out of</b>: tres palabras.' },
    { id: 't2', punto: 'tres', tipo: 'escribir', es: 'Me llevo bien con mis compañeros.', q: 'I get on ___ my colleagues.', ok: ['with', 'well with'], errs: { to: 'Se dice <b>get on with</b>.' }, frase: 'I get on with my colleagues.', porque: '<b>Get on with</b>.' },
    { id: 't3', punto: 'tres', tipo: 'ordenar', es: 'Tengo muchas ganas de que lleguen las vacaciones.', ok: ['I’m looking forward to the holidays.'], frase: 'I’m looking forward to the holidays.', porque: '<b>Look forward to</b>.' },
    { id: 't4', punto: 'tres', tipo: 'escribir', es: 'Espero con ganas verte (después de to va -ing).', q: 'I’m looking forward to ___ you.', ok: ['seeing'], errs: { see: 'Acá <b>to</b> es preposición: va -ing.' }, frase: 'I’m looking forward to seeing you.', porque: '<b>Look forward to</b> y -ing.' },
    { id: 't5', punto: 'tres', tipo: 'elegir', es: '¿Qué palabra formal equivale a «find out»?', q: '', ops: ['discover', 'postpone', 'continue'], ok: ['discover'], frase: 'find out = discover', porque: 'En textos formales, una sola palabra.' },
    { id: 't6', punto: 'tres', tipo: 'elegir', es: 'La reunión se postergó (formal).', q: '', ops: ['The meeting was postponed.', 'The meeting was put.', 'The meeting was out off.'], ok: ['The meeting was postponed.'], frase: 'The meeting was postponed.', porque: '<b>Put off</b> = <b>postpone</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá algo que dejaste de hacer.', modelo: 'I gave up sugar in my coffee two years ago.', trad: 'Dejé el azúcar en el café hace dos años.', mirar: ['Give up y -ing o un nombre.'] },
    { id: 'w2', es: 'Pedile a alguien que te pase a buscar.', modelo: 'Could you pick me up at the station at seven?', trad: '¿Me podrías pasar a buscar por la estación a las siete?', mirar: ['Pronombre en el medio.'] },
    { id: 'w3', es: 'Contá algo que esperás con ganas.', modelo: 'I’m looking forward to the long weekend.', trad: 'Tengo ganas de que llegue el fin de semana largo.', mirar: ['Look forward to y nombre o -ing.'] },
  ],
  pron: `a:a across:akrós address:ádres after:áfter ago:agóu almost:ólmoust an:an and:and at:at avoid:avóid battery:báteri broke:bróuk came:kéim can:can can't:cant car:car cat:cat ceci:séssi centre:sénter coffee:cófi colleagues:kóliigs coming:káming
could:kud course:cors discover:diskáver do:du dog:dog don't:dóunt down:dáun engine:énchin fill:fil find:fáind for:for forget:forguét form:form forms:forms forward:fóruard found:fáund gave:guéiv get:guet give:guiv grew:gru has:jas have:jav
hear:jíer her:jer hi:jái him:jim holidays:jólideis i:ái i'm:áim in:in into:íntu is:is it:it keys:kíis last:last late:léit light:láit long:long look:luk looking:lúkin looks:luks me:mi meeting:míiting milk:milk motorway:móutoruei music:miúsik
my:mái no:nóu of:ov off:of oh:óu old:óuld on:on out:áut pablo:páblo phone:fóun photo:fóutou pick:pik plane:pléin please:plíis postponed:postpóund ran:ran run:ran seeing:síin set:set seven:séven shall:shal she:shi shoes:shus six:siks
smoking:smóukin so:sóu son:san station:stéishon sugar:shúgar supermarket:súpermarket take:téik thanks:zanks the:de them:dem there:der this:dis time:táim to:tu tonight:tunáit took:tuk traffic:tráfic truth:truz try:trái tucumán:tucumán
turn:tern tv:tiví two:tu up:ap volume:vóliuum wait:uéit want:uánt was:uós way:uéi we:ui we've:uív weekend:uíikend what:uát with:uid wouldn't:uúdent wrote:róut year:íer years:íirs yes:ies you:iu your:ior`,
};
