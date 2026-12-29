// Clase «condicionales avanzados». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa C1-03 (oskarko, CC BY 4.0).
export default {
  id: 'C1-03',
  titulo: 'Condicionales avanzados: unless, provided', corto: 'condicionales avanzados',
  bajada: 'Vas a poder mezclar tiempos en un condicional y usar conectores más precisos que if.',
  centro: { en: 'If I had taken that job, I’d be living abroad now. You can go, provided that you’re back by ten.', es: 'Si hubiera aceptado ese trabajo, ahora estaría viviendo afuera. Podés ir, siempre que vuelvas antes de las diez.', texto: 'En C1 se <b>mezclan tiempos</b> (mixed conditionals) y se cambia <b>if</b> por conectores más precisos: <b>unless</b>, <b>provided that</b>, <b>as long as</b>, <b>but for</b>…' },
  ramas: [
    {
      punto: 'ahora', titulo: 'Mixto: pasado → ahora', resumen: 'If I had taken…, I’d be…',
      texto: ['Una condición del <b>pasado</b> con un resultado en el <b>presente</b>: <b>if</b> + past perfect, y <b>would</b> + verbo.', '<b>If I had taken the job, I’d be in Madrid now</b> (si hubiera aceptado el trabajo, ahora estaría en Madrid).'],
      frases: [['If I had taken the job, I’d be in Madrid now.', 'Si hubiera aceptado el trabajo, ahora estaría en Madrid.'], ['If she had studied law, she’d be a lawyer now.', 'Si hubiera estudiado abogacía, ahora sería abogada.'], ['If we hadn’t missed the bus, we’d be home by now.', 'Si no hubiéramos perdido el colectivo, ya estaríamos en casa.']],
      error: ['If I took the job, I’d be in Madrid now.', 'If I had taken the job, I’d be in Madrid now.'],
      guiada: { es: 'Si hubiera estudiado abogacía, ahora sería abogado.', q: 'If I ___ law, I’d be a lawyer now.', frase: 'If I had studied law, I’d be a lawyer now.', ok: 'had studied', ops: { 'had studied': 'La condición es pasada: past perfect.', studied: 'La condición es del pasado: <b>had studied</b>.', 'would study': 'Detrás de <b>if</b> no va <b>would</b>.' } },
    },
    {
      punto: 'pasado', titulo: 'Mixto: siempre → pasado', resumen: 'If I were braver, I’d have…',
      texto: ['Un <b>rasgo permanente</b> (presente) con un resultado en el <b>pasado</b>: <b>if</b> + pasado simple, y <b>would have</b> + participio.', '<b>If I were braver, I’d have spoken up</b> (si fuera más valiente, habría hablado). La persona sigue sin ser valiente.'],
      frases: [['If I were braver, I’d have spoken up.', 'Si fuera más valiente, habría hablado.'], ['If he spoke English, he’d have got the job.', 'Si hablara inglés, habría conseguido el trabajo.'], ['If I weren’t so shy, I’d have asked her out.', 'Si no fuera tan tímido, la habría invitado a salir.']],
      error: ['If I were braver, I’d speak up yesterday.', 'If I were braver, I’d have spoken up yesterday.'],
      guiada: { es: 'Si no fuera tan tímido, la habría invitado.', q: 'If I weren’t so shy, I ___ her out.', frase: 'If I weren’t so shy, I would have asked her out.', ok: 'would have asked', ops: { 'would have asked': 'El resultado es pasado: <b>would have</b> + participio.', 'would ask': 'Fue en el pasado: <b>would have asked</b>.', 'had asked': 'En el resultado va <b>would have</b>.' } },
    },
    {
      punto: 'unless', titulo: 'Unless, otherwise, but for', resumen: 'a menos que, si no',
      texto: ['<b>Unless</b> = <b>if… not</b>, «a menos que»: <b>Unless you pay, you can’t come in.</b> Ya es negativo: no se dice <b>unless you don’t pay</b>.', '<b>Otherwise</b> = «si no, de lo contrario»: <b>Hurry up, otherwise we’ll be late.</b> <b>But for</b> + nombre = «de no ser por»: <b>But for your help, I’d have failed.</b>'],
      frases: [['Unless you pay, you can’t come in.', 'A menos que pagues, no podés entrar.'], ['Hurry up, otherwise we’ll be late.', 'Apurate, si no vamos a llegar tarde.'], ['But for your help, I’d have failed.', 'De no ser por tu ayuda, habría fracasado.']],
      error: ['Unless you don’t pay, you can’t come in.', 'Unless you pay, you can’t come in.'],
      guiada: { es: 'No te llamo a menos que haya un problema.', q: 'I won’t call you ___ there’s a problem.', frase: 'I won’t call you unless there’s a problem.', ok: 'unless', ops: { unless: '«A menos que»: <b>unless</b>.', if: 'Con <b>if</b> el sentido cambia: sería «si hay un problema, no te llamo».', otherwise: '<b>Otherwise</b> es «si no», en otra posición.' } },
    },
    {
      punto: 'provided', titulo: 'Solo si: provided, as long as', resumen: 'as long as you pay',
      texto: ['Para un <b>requisito</b> («siempre que», «solo si»): <b>provided (that)</b>, <b>providing (that)</b>, <b>as long as</b>, <b>on condition that</b>.', 'Van con <b>presente</b>, nunca con <b>will</b>: <b>You can go as long as you’re back by ten.</b>'],
      frases: [['You can go as long as you’re back by ten.', 'Podés ir siempre que vuelvas antes de las diez.'], ['I’ll lend you the car provided that you drive carefully.', 'Te presto el auto siempre que manejes con cuidado.'], ['They agreed on condition that we paid in advance.', 'Aceptaron con la condición de que pagáramos por adelantado.']],
      error: ['You can go as long as you will be back by ten.', 'You can go as long as you’re back by ten.'],
      guiada: { es: 'Te lo presto siempre que me lo devuelvas.', q: 'I’ll lend it to you as long as you ___ it back.', frase: 'I’ll lend it to you as long as you give it back.', ok: 'give', ops: { give: 'Después de <b>as long as</b>, presente.', 'will give': 'Nunca <b>will</b> después de <b>as long as</b>.', gave: 'Es un requisito futuro: presente.' } },
    },
    {
      punto: 'hipotesis', titulo: 'Supposing, what if, assuming', resumen: 'What if they say no?',
      texto: ['Para imaginar una situación: <b>Supposing</b> (suponiendo que) y <b>What if…?</b> (¿y si…?). <b>What if they say no?</b> <b>Supposing you lost your job, what would you do?</b>', '<b>Assuming (that)</b> parte de algo que se da por cierto: <b>Assuming that prices rise, we’ll need more money.</b>'],
      frases: [['What if they say no?', '¿Y si dicen que no?'], ['Supposing you lost your job, what would you do?', 'Suponiendo que perdieras el trabajo, ¿qué harías?'], ['Assuming that prices rise, we’ll need more money.', 'Suponiendo que los precios suban, vamos a necesitar más plata.']],
      error: ['What if they will say no?', 'What if they say no?'],
      guiada: { es: '¿Y si llueve?', q: '___ it rains?', frase: 'What if it rains?', ok: 'What if', ops: { 'What if': '«¿Y si…?»: <b>What if</b>.', 'And if': 'Se dice <b>What if</b>.', 'How if': 'Se dice <b>What if</b>.' } },
    },
    {
      punto: 'incase', titulo: 'In case y nada de would', resumen: 'in case = por si acaso',
      texto: ['<b>In case</b> es «por si acaso», no «si»: <b>Take a coat in case it gets cold</b> (llevá abrigo por si hace frío). «En caso de que» formal es <b>if</b> o <b>in the event that</b>.', 'Después de <b>if</b> no va <b>will</b> ni <b>would</b>: <b>If I had known</b>, nunca <b>If I would have known</b>.'],
      frases: [['Take a coat in case it gets cold.', 'Llevá abrigo por si hace frío.'], ['In the event that the flight is cancelled, you will get a refund.', 'En caso de que se cancele el vuelo, se le devolverá el dinero.'], ['If I had known, I’d have come.', 'Si lo hubiera sabido, habría venido.']],
      error: ['If I would have known, I’d have come.', 'If I had known, I’d have come.'],
      guiada: { es: 'Llevá paraguas por si llueve.', q: 'Take an umbrella ___ it rains.', frase: 'Take an umbrella in case it rains.', ok: 'in case', ops: { 'in case': '«Por si acaso»: <b>in case</b>.', if: 'Con <b>if</b> sería «llevalo solo si llueve».', unless: '<b>Unless</b> es «a menos que».' } },
    },
  ],
  dialogo: {
    titulo: 'La oferta de trabajo', texto: 'Dos amigas hablan de una oferta de trabajo en otra ciudad.',
    lineas: [
      ['Vale', 'If I had accepted that offer last year, I’d be living in Córdoba now.', 'Si hubiera aceptado esa oferta el año pasado, ahora estaría viviendo en Córdoba.', 'ahora'],
      ['Mica', 'Well, if you weren’t so attached to Tucumán, you’d have gone.', 'Bueno, si no estuvieras tan apegada a Tucumán, te habrías ido.', 'pasado'],
      ['Vale', 'They’ve offered it again. I’ll accept as long as I can work from home sometimes.', 'Me la volvieron a ofrecer. La acepto siempre que pueda trabajar desde casa a veces.', 'provided'],
      ['Mica', 'What if they say no?', '¿Y si te dicen que no?', 'hipotesis'],
      ['Vale', 'Then I won’t go, unless the salary is much better.', 'Entonces no voy, a menos que el sueldo sea mucho mejor.', 'unless'],
      ['Mica', 'Ask them in writing, just in case they change their mind.', 'Pediselo por escrito, por si acaso cambian de idea.', 'incase'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'h1', punto: 'ahora', tipo: 'elegir', es: 'Si hubiera aceptado el trabajo, ahora estaría en Madrid.', q: 'If I ___ the job, I’d be in Madrid now.', ops: ['had taken', 'took', 'would take'], ok: ['had taken'], frase: 'If I had taken the job, I’d be in Madrid now.', porque: 'Condición pasada: past perfect.' },
    { id: 'h2', punto: 'ahora', tipo: 'escribir', es: 'Si hubiera estudiado abogacía, ahora sería abogada.', q: 'If she had studied law, ___ a lawyer now.', ok: ['she’d be', 'she would be'], errs: { 'she would have been': 'El resultado es <b>ahora</b>: <b>would be</b>.', 'she is': 'Resultado irreal: <b>would be</b>.' }, frase: 'If she had studied law, she’d be a lawyer now.', porque: 'Resultado presente: <b>would be</b>.' },
    { id: 'h3', punto: 'ahora', tipo: 'ordenar', es: 'Si no hubiéramos perdido el colectivo, ya estaríamos en casa.', ok: ['If we hadn’t missed the bus, we’d be home by now.'], frase: 'If we hadn’t missed the bus, we’d be home by now.', porque: 'Pasado → ahora.' },
    { id: 'h4', punto: 'ahora', tipo: 'elegir', es: 'Si no hubiera comido tanto, ahora no me sentiría mal.', q: '', ops: ['If I hadn’t eaten so much, I wouldn’t feel ill now.', 'If I didn’t eat so much, I wouldn’t have felt ill now.', 'If I wouldn’t have eaten so much, I wouldn’t feel ill now.'], ok: ['If I hadn’t eaten so much, I wouldn’t feel ill now.'], frase: 'If I hadn’t eaten so much, I wouldn’t feel ill now.', porque: 'Past perfect y <b>would</b> + verbo.' },
    { id: 'h5', punto: 'ahora', tipo: 'escribir', es: 'Si hubiera ahorrado, ahora tendría auto.', q: 'If I ___ saved, I’d have a car now.', ok: ['had'], errs: { would: 'Detrás de <b>if</b>, nunca <b>would</b>.', have: 'Va <b>had</b>.' }, frase: 'If I had saved, I’d have a car now.', porque: '<b>Had saved</b>.' },
    { id: 'h6', punto: 'ahora', tipo: 'elegir', es: 'En «If I had taken the job, I’d be in Madrid now», ¿cuándo es el resultado?', q: '', ops: ['ahora', 'en el pasado', 'en el futuro'], ok: ['ahora'], frase: 'I’d be in Madrid now.', porque: 'Condición pasada, resultado presente.' },

    { id: 'p1', punto: 'pasado', tipo: 'elegir', es: 'Si fuera más valiente, habría hablado.', q: 'If I were braver, I ___ up.', ops: ['would have spoken', 'would speak', 'had spoken'], ok: ['would have spoken'], frase: 'If I were braver, I would have spoken up.', porque: 'Resultado pasado: <b>would have</b>.' },
    { id: 'p2', punto: 'pasado', tipo: 'escribir', es: 'Si hablara inglés, habría conseguido el trabajo.', q: 'If he ___ English, he’d have got the job.', ok: ['spoke'], errs: { 'had spoken': 'Es un rasgo permanente: pasado simple, <b>spoke</b>.', speaks: 'Condición irreal: <b>spoke</b>.' }, frase: 'If he spoke English, he’d have got the job.', porque: 'Rasgo permanente: <b>spoke</b>.' },
    { id: 'p3', punto: 'pasado', tipo: 'ordenar', es: 'Si no fuera tan tímido, la habría invitado a salir.', ok: ['If I weren’t so shy, I’d have asked her out.'], frase: 'If I weren’t so shy, I’d have asked her out.', porque: 'Presente → pasado.' },
    { id: 'p4', punto: 'pasado', tipo: 'elegir', es: 'Si fuera más organizada, no habría perdido las llaves.', q: '', ops: ['If I were more organised, I wouldn’t have lost the keys.', 'If I had been more organised, I wouldn’t lose the keys.', 'If I were more organised, I wouldn’t lose the keys yesterday.'], ok: ['If I were more organised, I wouldn’t have lost the keys.'], frase: 'If I were more organised, I wouldn’t have lost the keys.', porque: '<b>Were</b> y <b>wouldn’t have lost</b>.' },
    { id: 'p5', punto: 'pasado', tipo: 'escribir', es: 'Si no fuera tan tímido, la habría invitado.', q: 'If I weren’t so shy, I would ___ asked her out.', ok: ['have'], errs: { had: 'Va <b>would have</b>.', has: 'Va <b>have</b>.' }, frase: 'If I weren’t so shy, I would have asked her out.', porque: '<b>Would have asked</b>.' },
    { id: 'p6', punto: 'pasado', tipo: 'elegir', es: 'En «If I were braver, I’d have spoken up», ¿qué es la condición?', q: '', ops: ['un rasgo que sigue siendo así', 'algo que pasó una vez', 'un plan futuro'], ok: ['un rasgo que sigue siendo así'], frase: 'If I were braver…', porque: 'Sigue sin ser valiente.' },

    { id: 'u1', punto: 'unless', tipo: 'elegir', es: 'A menos que pagues, no podés entrar.', q: '___ you pay, you can’t come in.', ops: ['Unless', 'If', 'Otherwise'], ok: ['Unless'], frase: 'Unless you pay, you can’t come in.', porque: '<b>Unless</b> = <b>if… not</b>.' },
    { id: 'u2', punto: 'unless', tipo: 'escribir', es: 'Apurate, si no vamos a llegar tarde.', q: 'Hurry up, ___ we’ll be late.', ok: ['otherwise', 'or', 'or else'], errs: { unless: '<b>Unless</b> no va así; «si no» acá es <b>otherwise</b>.', if: 'Va <b>otherwise</b>.' }, frase: 'Hurry up, otherwise we’ll be late.', porque: '<b>Otherwise</b>: de lo contrario.' },
    { id: 'u3', punto: 'unless', tipo: 'ordenar', es: 'De no ser por tu ayuda, habría fracasado.', ok: ['But for your help, I’d have failed.'], frase: 'But for your help, I’d have failed.', porque: '<b>But for</b> + nombre.' },
    { id: 'u4', punto: 'unless', tipo: 'elegir', es: 'A menos que pagues, no podés entrar. ¿Cuál está bien?', q: '', ops: ['Unless you pay, you can’t come in.', 'Unless you don’t pay, you can’t come in.', 'Unless you will pay, you can’t come in.'], ok: ['Unless you pay, you can’t come in.'], frase: 'Unless you pay, you can’t come in.', porque: '<b>Unless</b> ya es negativo.' },
    { id: 'u5', punto: 'unless', tipo: 'escribir', es: 'No te llamo a menos que haya un problema.', q: 'I won’t call you ___ there’s a problem.', ok: ['unless'], errs: { if: 'Con <b>if</b> cambia el sentido.', otherwise: 'Va <b>unless</b>.' }, frase: 'I won’t call you unless there’s a problem.', porque: '<b>Unless</b>.' },
    { id: 'u6', punto: 'unless', tipo: 'elegir', es: '¿Qué va después de «but for»?', q: '', ops: ['un nombre', 'sujeto y verbo', 'el infinitivo'], ok: ['un nombre'], frase: 'But for your help…', porque: '<b>But for</b> + nombre.' },

    { id: 'r1', punto: 'provided', tipo: 'elegir', es: 'Podés ir siempre que vuelvas antes de las diez.', q: 'You can go ___ you’re back by ten.', ops: ['as long as', 'unless', 'in case'], ok: ['as long as'], frase: 'You can go as long as you’re back by ten.', porque: 'Requisito: <b>as long as</b>.' },
    { id: 'r2', punto: 'provided', tipo: 'escribir', es: 'Te presto el auto siempre que manejes con cuidado.', q: 'I’ll lend you the car provided that you ___ carefully.', ok: ['drive'], errs: { 'will drive': 'Nunca <b>will</b> después de <b>provided that</b>.', drove: 'Va presente: <b>drive</b>.' }, frase: 'I’ll lend you the car provided that you drive carefully.', porque: 'Presente.' },
    { id: 'r3', punto: 'provided', tipo: 'ordenar', es: 'Aceptaron con la condición de que pagáramos por adelantado.', ok: ['They agreed on condition that we paid in advance.'], frase: 'They agreed on condition that we paid in advance.', porque: '<b>On condition that</b>.' },
    { id: 'r4', punto: 'provided', tipo: 'elegir', es: 'Podés ir siempre que vuelvas temprano. ¿Cuál está bien?', q: '', ops: ['You can go as long as you come back early.', 'You can go as long as you will come back early.', 'You can go as long you come back early.'], ok: ['You can go as long as you come back early.'], frase: 'You can go as long as you come back early.', porque: '<b>As long as</b> y presente.' },
    { id: 'r5', punto: 'provided', tipo: 'escribir', es: 'Te lo presto siempre que me lo devuelvas.', q: 'I’ll lend it to you as ___ as you give it back.', ok: ['long'], errs: { soon: '<b>As soon as</b> es «apenas».', far: 'Se dice <b>as long as</b>.' }, frase: 'I’ll lend it to you as long as you give it back.', porque: '<b>As long as</b>.' },
    { id: 'r6', punto: 'provided', tipo: 'elegir', es: '¿Qué tiempo va después de «provided that»?', q: '', ops: ['presente', 'will', 'would'], ok: ['presente'], frase: 'provided that you drive carefully', porque: 'Igual que con <b>if</b>.' },

    { id: 's1', punto: 'hipotesis', tipo: 'elegir', es: '¿Y si dicen que no?', q: '___ they say no?', ops: ['What if', 'And if', 'Unless'], ok: ['What if'], frase: 'What if they say no?', porque: '«¿Y si…?»: <b>What if</b>.' },
    { id: 's2', punto: 'hipotesis', tipo: 'escribir', es: 'Suponiendo que perdieras el trabajo, ¿qué harías?', q: '___ you lost your job, what would you do?', ok: ['Supposing', 'Suppose', 'If'], errs: { Assuming: '<b>Assuming</b> da algo por cierto; para imaginar, <b>Supposing</b>.' }, frase: 'Supposing you lost your job, what would you do?', porque: '<b>Supposing</b>.' },
    { id: 's3', punto: 'hipotesis', tipo: 'ordenar', es: 'Suponiendo que los precios suban, vamos a necesitar más plata.', ok: ['Assuming that prices rise, we’ll need more money.'], frase: 'Assuming that prices rise, we’ll need more money.', porque: '<b>Assuming that</b>.' },
    { id: 's4', punto: 'hipotesis', tipo: 'elegir', es: '¿Y si llueve? ¿Cuál está bien?', q: '', ops: ['What if it rains?', 'What if it will rain?', 'What it rains?'], ok: ['What if it rains?'], frase: 'What if it rains?', porque: 'Sin <b>will</b>.' },
    { id: 's5', punto: 'hipotesis', tipo: 'escribir', es: '¿Y si perdemos el tren?', q: 'What if we ___ the train?', ok: ['miss'], errs: { 'will miss': 'Sin <b>will</b>: <b>miss</b>.', lose: 'Perder un tren es <b>miss</b>.' }, frase: 'What if we miss the train?', porque: '<b>Miss</b>.' },
    { id: 's6', punto: 'hipotesis', tipo: 'elegir', es: '¿Cuál da algo por cierto para seguir razonando?', q: '', ops: ['Assuming that', 'What if', 'Supposing'], ok: ['Assuming that'], frase: 'Assuming that prices rise…', porque: '<b>Assuming</b>: lo damos por hecho.' },

    { id: 'c1', punto: 'incase', tipo: 'elegir', es: 'Llevá abrigo por si hace frío.', q: 'Take a coat ___ it gets cold.', ops: ['in case', 'if', 'unless'], ok: ['in case'], frase: 'Take a coat in case it gets cold.', porque: '«Por si acaso»: <b>in case</b>.' },
    { id: 'c2', punto: 'incase', tipo: 'escribir', es: 'Si lo hubiera sabido, habría venido.', q: 'If I ___ known, I’d have come.', ok: ['had'], errs: { 'would have': 'Detrás de <b>if</b>, nunca <b>would</b>.', have: 'Va <b>had</b>.' }, frase: 'If I had known, I’d have come.', porque: '<b>Had known</b>.' },
    { id: 'c3', punto: 'incase', tipo: 'ordenar', es: 'En caso de que se cancele el vuelo, se le devolverá el dinero.', ok: ['In the event that the flight is cancelled, you will get a refund.'], frase: 'In the event that the flight is cancelled, you will get a refund.', porque: '<b>In the event that</b>, formal.' },
    { id: 'c4', punto: 'incase', tipo: 'elegir', es: 'Si lo hubiera sabido, habría venido. ¿Cuál está bien?', q: '', ops: ['If I had known, I’d have come.', 'If I would have known, I’d have come.', 'If I knew, I’d have come yesterday.'], ok: ['If I had known, I’d have come.'], frase: 'If I had known, I’d have come.', porque: 'Nunca <b>would</b> detrás de <b>if</b>.' },
    { id: 'c5', punto: 'incase', tipo: 'escribir', es: 'Llevá paraguas por si llueve.', q: 'Take an umbrella in ___ it rains.', ok: ['case'], errs: { if: 'Se dice <b>in case</b>.' }, frase: 'Take an umbrella in case it rains.', porque: '<b>In case</b>.' },
    { id: 'c6', punto: 'incase', tipo: 'elegir', es: '¿Qué significa «in case»?', q: '', ops: ['por si acaso', 'si', 'a menos que'], ok: ['por si acaso'], frase: 'in case it rains', porque: 'No es lo mismo que <b>if</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá una decisión del pasado que cambiaría tu presente.', modelo: 'If I had learnt English as a child, I would speak it fluently now.', trad: 'Si hubiera aprendido inglés de chico, ahora lo hablaría con fluidez.', mirar: ['Had + participio y would + verbo.'] },
    { id: 'w2', es: 'Poné una condición para prestar algo.', modelo: 'I’ll lend you my laptop as long as you bring it back on Monday.', trad: 'Te presto la notebook siempre que me la devuelvas el lunes.', mirar: ['As long as y presente.'] },
    { id: 'w3', es: 'Decí qué llevás por si acaso.', modelo: 'I always carry a charger in case my phone runs out of battery.', trad: 'Siempre llevo un cargador por si se me acaba la batería.', mirar: ['In case y presente.'] },
  ],
  pron: `a:a abroad:abród accept:aksépt accepted:akséptid advance:adváns again:aguén agreed:agríid always:ólueis an:an as:as ask:ask asked:askt assuming:asiúmin attached:atácht back:bak battery:báteri be:bi better:béter braver:bréiver bring:bring
bus:bas but:bat by:bái call:col can:can can't:cant cancelled:kánseld car:car carefully:kérfuli carry:kéri case:kéis change:chéinch charger:chárdyer child:cháild coat:kóut cold:cóuld come:cam condition:kondíshon córdoba:córdoba do:du
drive:dráiv early:érli eaten:íiten english:ínglish event:ivént failed:féild feel:fíil flight:fláit fluently:flúentli for:for from:from get:guet gets:guets give:guiv go:góu gone:gon got:got had:jad hadn't:jádent have:jav he:ji he'd:jíid
help:jelp her:jer home:jóum hurry:jári i:ái i'd:áid i'll:áil if:if ill:il in:in is:is it:it job:dyab just:dyast keys:kíis known:nóun laptop:láptop last:last late:léit law:lóo lawyer:lóier learnt:lernt lend:lend living:líving long:long
lost:lost madrid:madríd mind:máind miss:mis missed:mist monday:mándei money:máni more:mor much:mach my:mái need:níid no:nóu now:náu of:ov offer:ófer offered:óferd on:on organised:órganaisd otherwise:áderuais out:áut paid:péid pay:péi
phone:fóun prices:práisis problem:práblem provided:prováidid rains:réins refund:ríifand rise:ráis runs:rans salary:sálari saved:séivd say:séi she:shi she'd:shid shy:shái so:sóu sometimes:sámtaims speak:spíik spoke:spóuk spoken:spóuken
studied:stádid supposing:supóusin take:téik taken:téiken ten:ten that:dat the:de their:der them:dem then:den there's:ders they:déi they've:déiv to:tu train:tréin tucumán:tucumán umbrella:ambréla unless:anlés up:ap we:ui we'd:uid we'll:uil
well:uél were:uér weren't:uérent what:uát will:uíl won't:uóunt work:uérk would:uud wouldn't:uúdent writing:ráiting year:íer you:iu you'd:iud you're:iór your:ior`,
};
