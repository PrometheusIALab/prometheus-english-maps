// Clase «cleft sentences». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa C1-02 (oskarko, CC BY 4.0).
export default {
  id: 'C1-02',
  titulo: 'Cleft sentences: It was Ana who…', corto: 'cleft sentences',
  bajada: 'Vas a poder destacar la información clave partiendo la frase en dos: «fue Ana quien», «lo que necesito es».',
  centro: { en: 'It was Ana who called. What I need is a break.', es: 'Fue Ana quien llamó. Lo que necesito es un descanso.', texto: 'Una <b>cleft sentence</b> parte una frase en dos para poner el <b>foco</b> en una parte. Sirve para dar énfasis, contrastar y corregir.' },
  ramas: [
    {
      punto: 'que', titulo: '¿Qué son?', resumen: 'Fue Ana quien…',
      texto: ['En lugar de decir <b>Ana called</b>, partimos la frase para destacar quién: <b>It was Ana who called</b> (fue Ana quien llamó).', 'O para destacar qué: <b>What I need is a break</b> (lo que necesito es un descanso). En español hacemos lo mismo con «fue… quien» y «lo que… es».'],
      frases: [['It was Ana who called.', 'Fue Ana quien llamó.'], ['What I need is a break.', 'Lo que necesito es un descanso.'], ['It’s the noise that bothers me.', 'Lo que me molesta es el ruido.']],
      error: ['Was Ana who called.', 'It was Ana who called.'],
      guiada: { es: 'Fue Laura quien encontró el error.', q: '___ was Laura who found the mistake.', frase: 'It was Laura who found the mistake.', ok: 'It', ops: { It: 'La frase empieza con <b>It was</b>.', She: 'Se dice <b>It was Laura who…</b>', There: 'Se dice <b>It was</b>.' } },
    },
    {
      punto: 'itwas', titulo: 'It is / it was… that', resumen: 'It was Ana who called',
      texto: ['La estructura es <b>It is</b> o <b>It was</b>, la parte destacada y <b>that</b> (o <b>who</b> para personas). <b>It was at a party that we met.</b>', 'Siempre va <b>it is / it was</b> en singular, aunque lo destacado sea plural: <b>It was my parents who helped me.</b>'],
      frases: [['It was my parents who helped me.', 'Fueron mis padres quienes me ayudaron.'], ['It was at a party that we met.', 'Fue en una fiesta donde nos conocimos.'], ['It’s the price that worries me.', 'Lo que me preocupa es el precio.']],
      error: ['They were my parents who helped me.', 'It was my parents who helped me.'],
      guiada: { es: 'Fue el precio lo que nos sorprendió.', q: 'It was the price ___ shocked us.', frase: 'It was the price that shocked us.', ok: 'that', ops: { that: 'Para cosas, <b>that</b>.', what: '«Lo que» acá es <b>that</b>, porque ya va <b>It was</b>.', who: '<b>Who</b> es para personas.' } },
    },
    {
      punto: 'what', titulo: 'What… is / was', resumen: 'What I need is…',
      texto: ['<b>What</b> + sujeto + verbo + <b>is / was</b> + lo destacado: <b>What I need is a holiday.</b> No lleva <b>it</b> antes de <b>is</b>.', 'Para destacar una acción: <b>What I did was (to) call her.</b> Para contar algo: <b>What happened was (that) I overslept.</b>'],
      frases: [['What I need is a holiday.', 'Lo que necesito son unas vacaciones.'], ['What I did was call her.', 'Lo que hice fue llamarla.'], ['What happened was that I overslept.', 'Lo que pasó fue que me quedé dormido.']],
      error: ['What I need it’s a holiday.', 'What I need is a holiday.'],
      guiada: { es: 'Lo que quiero es dormir.', q: 'What I want ___ to sleep.', frase: 'What I want is to sleep.', ok: 'is', ops: { is: '<b>What I want is…</b>', 'it’s': 'Sin <b>it</b>: <b>is</b>.', are: 'Va en singular: <b>is</b>.' } },
    },
    {
      punto: 'all', titulo: 'All, the thing, the reason', resumen: 'All I want is…',
      texto: ['<b>All</b> + sujeto + verbo significa «lo único que»: <b>All I want is some peace.</b> Nunca <b>all what</b>.', '<b>The thing (that)</b> es «lo que»: <b>The thing I like is the view.</b> <b>The reason (why)</b> es «la razón por la que»: <b>The reason I left was the pay.</b>'],
      frases: [['All I want is some peace.', 'Lo único que quiero es un poco de paz.'], ['The thing I like most is the view.', 'Lo que más me gusta es la vista.'], ['The reason I left was the pay.', 'La razón por la que me fui fue el sueldo.']],
      error: ['All what I want is some peace.', 'All I want is some peace.'],
      guiada: { es: 'Lo único que necesito es tiempo.', q: '___ I need is time.', frase: 'All I need is time.', ok: 'All', ops: { All: '«Lo único que»: <b>All</b>.', 'All what': 'Nunca <b>all what</b>.', That: '«Lo único que»: <b>All</b>.' } },
    },
    {
      punto: 'cuando', titulo: 'Cuándo usarlas', resumen: 'corregir, presentar, emails',
      texto: ['Sirven para <b>corregir</b>: <b>It wasn’t me, it was Tom.</b> Para <b>presentar</b> un tema: <b>What I’ll show you is…</b>', 'Y en <b>emails</b> formales: <b>The reason I’m writing is to ask about…</b>'],
      frases: [['It wasn’t me who broke it, it was Tom.', 'No fui yo quien lo rompió, fue Tom.'], ['What I’ll show you today is our new plan.', 'Lo que les voy a mostrar hoy es nuestro nuevo plan.'], ['The reason I’m writing is to ask about the course.', 'Le escribo para consultar por el curso.']],
      error: ['The reason why I’m writing is because to ask.', 'The reason I’m writing is to ask.'],
      guiada: { es: 'No fui yo, fue Tom.', q: 'It wasn’t me, it ___ Tom.', frase: 'It wasn’t me, it was Tom.', ok: 'was', ops: { was: 'Pasado: <b>it was Tom</b>.', is: 'Habla del pasado: <b>was</b>.', were: 'Con <b>it</b>: <b>was</b>.' } },
    },
    {
      punto: 'until', titulo: 'It wasn’t until… y «lo que»', resumen: 'It wasn’t until… that',
      texto: ['<b>It wasn’t until</b> + momento + <b>that</b> significa «recién»: <b>It wasn’t until midnight that she called</b> (recién a la medianoche llamó).', '«Lo que» al principio de la frase es <b>what</b>, nunca <b>that</b>: <b>What surprised me was the size.</b>'],
      frases: [['It wasn’t until midnight that she called.', 'Recién a la medianoche llamó.'], ['It wasn’t until I moved that I learnt to cook.', 'Recién cuando me mudé aprendí a cocinar.'], ['What surprised me was the size.', 'Lo que me sorprendió fue el tamaño.']],
      error: ['That surprised me was the size.', 'What surprised me was the size.'],
      guiada: { es: 'Recién a las diez llegó.', q: 'It wasn’t ___ ten that he arrived.', frase: 'It wasn’t until ten that he arrived.', ok: 'until', ops: { until: '<b>It wasn’t until… that</b>.', when: 'Se dice <b>until</b>.', before: 'Se dice <b>until</b>.' } },
    },
  ],
  dialogo: {
    titulo: '¿Quién rompió la impresora?', texto: 'En la oficina, dos compañeros aclaran qué pasó.',
    lineas: [
      ['Leo', 'It was you who broke the printer, wasn’t it?', 'Fuiste vos quien rompió la impresora, ¿no?', 'itwas'],
      ['Caro', 'No! It wasn’t me, it was the new intern.', '¡No! No fui yo, fue el pasante nuevo.', 'cuando'],
      ['Leo', 'What I don’t understand is how it happened.', 'Lo que no entiendo es cómo pasó.', 'what'],
      ['Caro', 'What happened was that he tried to print three hundred pages.', 'Lo que pasó fue que intentó imprimir trescientas páginas.', 'que'],
      ['Leo', 'It wasn’t until Friday that anyone noticed.', 'Recién el viernes alguien se dio cuenta.', 'until'],
      ['Caro', 'Well, all I want now is a printer that works.', 'Bueno, lo único que quiero ahora es una impresora que ande.', 'all'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'q1', punto: 'que', tipo: 'elegir', es: 'Fue Ana quien llamó.', q: '', ops: ['It was Ana who called.', 'Was Ana who called.', 'Ana was who called.'], ok: ['It was Ana who called.'], frase: 'It was Ana who called.', porque: '<b>It was… who</b>.' },
    { id: 'q2', punto: 'que', tipo: 'escribir', es: 'Lo que necesito es un descanso.', q: '___ I need is a break.', ok: ['What'], errs: { That: '«Lo que» al principio: <b>What</b>.', It: 'Va <b>What</b>.' }, frase: 'What I need is a break.', porque: '<b>What I need is…</b>' },
    { id: 'q3', punto: 'que', tipo: 'ordenar', es: 'Lo que me molesta es el ruido.', ok: ['It’s the noise that bothers me.'], frase: 'It’s the noise that bothers me.', porque: '<b>It’s… that</b>.' },
    { id: 'q4', punto: 'que', tipo: 'elegir', es: '¿Para qué sirve una cleft sentence?', q: '', ops: ['Para destacar una parte de la frase.', 'Para hacer una pregunta.', 'Para hablar del futuro.'], ok: ['Para destacar una parte de la frase.'], frase: 'It was Ana who called.', porque: 'Pone el foco en una parte.' },
    { id: 'q5', punto: 'que', tipo: 'escribir', es: 'Fue Laura quien encontró el error.', q: 'It was Laura ___ found the mistake.', ok: ['who', 'that'], errs: { which: 'Para personas: <b>who</b> o <b>that</b>.', what: 'Va <b>who</b>.' }, frase: 'It was Laura who found the mistake.', porque: '<b>Who</b> para personas.' },
    { id: 'q6', punto: 'que', tipo: 'elegir', es: 'Lo que me gusta es la música.', q: '', ops: ['What I like is the music.', 'That I like is the music.', 'What I like it’s the music.'], ok: ['What I like is the music.'], frase: 'What I like is the music.', porque: '<b>What… is</b>.' },

    { id: 'i1', punto: 'itwas', tipo: 'elegir', es: 'Fueron mis padres quienes me ayudaron.', q: '___ my parents who helped me.', ops: ['It was', 'They were', 'It were'], ok: ['It was'], frase: 'It was my parents who helped me.', porque: 'Siempre <b>it was</b>, en singular.' },
    { id: 'i2', punto: 'itwas', tipo: 'escribir', es: 'Fue en una fiesta donde nos conocimos.', q: 'It was at a party ___ we met.', ok: ['that'], errs: { where: 'En esta estructura va <b>that</b>.', what: 'Va <b>that</b>.' }, frase: 'It was at a party that we met.', porque: '<b>It was… that</b>.' },
    { id: 'i3', punto: 'itwas', tipo: 'ordenar', es: 'Lo que me preocupa es el precio.', ok: ['It’s the price that worries me.'], frase: 'It’s the price that worries me.', porque: '<b>It’s… that</b>.' },
    { id: 'i4', punto: 'itwas', tipo: 'elegir', es: 'Fue el precio lo que nos sorprendió.', q: 'It was the price ___ shocked us.', ops: ['that', 'what', 'who'], ok: ['that'], frase: 'It was the price that shocked us.', porque: 'Para cosas, <b>that</b>.' },
    { id: 'i5', punto: 'itwas', tipo: 'escribir', es: 'Son los chicos los que hacen ruido.', q: '___ the kids who are making noise.', ok: ['It’s', 'It is'], errs: { 'They are': 'Siempre <b>it is</b>, singular.', 'It are': 'Siempre <b>it is</b>, singular.' }, frase: 'It’s the kids who are making noise.', porque: '<b>It is</b>, aunque sean varios.' },
    { id: 'i6', punto: 'itwas', tipo: 'elegir', es: '¿Qué verbo va siempre en «It … X that»?', q: '', ops: ['is o was, en singular', 'are o were, según X', 'do o did'], ok: ['is o was, en singular'], frase: 'It was my parents who…', porque: 'Siempre singular.' },

    { id: 'w4', punto: 'what', tipo: 'elegir', es: 'Lo que necesito son unas vacaciones.', q: '', ops: ['What I need is a holiday.', 'What I need it’s a holiday.', 'That I need is a holiday.'], ok: ['What I need is a holiday.'], frase: 'What I need is a holiday.', porque: 'Sin <b>it</b>.' },
    { id: 'w5', punto: 'what', tipo: 'escribir', es: 'Lo que hice fue llamarla.', q: 'What I did ___ call her.', ok: ['was', 'was to'], errs: { is: 'Es pasado: <b>was</b>.', did: 'Va <b>was</b>.' }, frase: 'What I did was call her.', porque: '<b>What I did was…</b>' },
    { id: 'w6', punto: 'what', tipo: 'ordenar', es: 'Lo que pasó fue que me quedé dormido.', ok: ['What happened was that I overslept.'], frase: 'What happened was that I overslept.', porque: '<b>What happened was that…</b>' },
    { id: 'w7', punto: 'what', tipo: 'escribir', es: 'Lo que quiero es dormir.', q: 'What I want ___ to sleep.', ok: ['is'], errs: { 'it’s': 'Sin <b>it</b>: <b>is</b>.', are: 'Singular: <b>is</b>.' }, frase: 'What I want is to sleep.', porque: '<b>Is</b>.' },
    { id: 'w8', punto: 'what', tipo: 'elegir', es: 'Lo que me sorprendió fue su respuesta.', q: '', ops: ['What surprised me was her answer.', 'What surprised me it was her answer.', 'It surprised me was her answer.'], ok: ['What surprised me was her answer.'], frase: 'What surprised me was her answer.', porque: '<b>What… was</b>.' },
    { id: 'w9', punto: 'what', tipo: 'elegir', es: '¿Qué falta en «What I need ___ a holiday»?', q: '', ops: ['is', 'it’s', 'that'], ok: ['is'], frase: 'What I need is a holiday.', porque: 'Solo el verbo, sin <b>it</b>.' },

    { id: 'l1', punto: 'all', tipo: 'elegir', es: 'Lo único que quiero es un poco de paz.', q: '___ I want is some peace.', ops: ['All', 'All what', 'Only'], ok: ['All'], frase: 'All I want is some peace.', porque: '«Lo único que»: <b>All</b>.' },
    { id: 'l2', punto: 'all', tipo: 'escribir', es: 'La razón por la que me fui fue el sueldo.', q: 'The ___ I left was the pay.', ok: ['reason', 'reason why'], errs: { why: 'Se dice <b>The reason (why)</b>.', cause: 'Se dice <b>The reason</b>.' }, frase: 'The reason I left was the pay.', porque: '<b>The reason</b>.' },
    { id: 'l3', punto: 'all', tipo: 'ordenar', es: 'Lo que más me gusta es la vista.', ok: ['The thing I like most is the view.'], frase: 'The thing I like most is the view.', porque: '<b>The thing</b>.' },
    { id: 'l4', punto: 'all', tipo: 'elegir', es: 'Lo único que necesito es tiempo.', q: '', ops: ['All I need is time.', 'All what I need is time.', 'All that I need it’s time.'], ok: ['All I need is time.'], frase: 'All I need is time.', porque: 'Nunca <b>all what</b>.' },
    { id: 'l5', punto: 'all', tipo: 'escribir', es: 'Lo único que hizo fue quejarse.', q: '___ he did was complain.', ok: ['All'], errs: { What: '«Lo único que»: <b>All</b>.', Only: 'Se dice <b>All he did</b>.' }, frase: 'All he did was complain.', porque: '<b>All he did was…</b>' },
    { id: 'l6', punto: 'all', tipo: 'elegir', es: '¿Cómo se dice «lo único que»?', q: '', ops: ['all', 'all what', 'only what'], ok: ['all'], frase: 'All I want is…', porque: '<b>All</b> y sujeto.' },

    { id: 'c1', punto: 'cuando', tipo: 'elegir', es: 'No fui yo quien lo rompió, fue Tom.', q: '', ops: ['It wasn’t me who broke it, it was Tom.', 'Wasn’t me who broke it, was Tom.', 'It wasn’t me what broke it, it was Tom.'], ok: ['It wasn’t me who broke it, it was Tom.'], frase: 'It wasn’t me who broke it, it was Tom.', porque: 'Para corregir.' },
    { id: 'c2', punto: 'cuando', tipo: 'escribir', es: 'Lo que les voy a mostrar hoy es nuestro nuevo plan.', q: '___ I’ll show you today is our new plan.', ok: ['What'], errs: { That: '«Lo que»: <b>What</b>.' }, frase: 'What I’ll show you today is our new plan.', porque: 'Para presentar un tema.' },
    { id: 'c3', punto: 'cuando', tipo: 'ordenar', es: 'Le escribo para consultar por el curso.', ok: ['The reason I’m writing is to ask about the course.'], frase: 'The reason I’m writing is to ask about the course.', porque: 'Fórmula de email.' },
    { id: 'c4', punto: 'cuando', tipo: 'escribir', es: 'No fui yo, fue Tom.', q: 'It wasn’t me, it ___ Tom.', ok: ['was'], errs: { is: 'Pasado: <b>was</b>.', were: 'Con <b>it</b>: <b>was</b>.' }, frase: 'It wasn’t me, it was Tom.', porque: '<b>It was Tom</b>.' },
    { id: 'c5', punto: 'cuando', tipo: 'elegir', es: '¿Para qué NO se suele usar una cleft sentence?', q: '', ops: ['Para pedir la hora.', 'Para corregir a alguien.', 'Para presentar un tema.'], ok: ['Para pedir la hora.'], frase: 'It wasn’t me, it was Tom.', porque: 'Es para énfasis, contraste y corrección.' },
    { id: 'c6', punto: 'cuando', tipo: 'elegir', es: 'Le escribo para pedir información.', q: '', ops: ['The reason I’m writing is to ask for information.', 'The reason I’m writing is because to ask for information.', 'The reason of my writing is ask information.'], ok: ['The reason I’m writing is to ask for information.'], frase: 'The reason I’m writing is to ask for information.', porque: '<b>Is to</b> y el verbo.' },

    { id: 'u1', punto: 'until', tipo: 'elegir', es: 'Recién a la medianoche llamó.', q: 'It wasn’t until midnight ___ she called.', ops: ['that', 'when', 'what'], ok: ['that'], frase: 'It wasn’t until midnight that she called.', porque: '<b>It wasn’t until… that</b>.' },
    { id: 'u2', punto: 'until', tipo: 'escribir', es: 'Recién a las diez llegó.', q: 'It wasn’t ___ ten that he arrived.', ok: ['until'], errs: { when: 'Se dice <b>until</b>.', till: 'También se oye, pero lo habitual es <b>until</b>.' }, frase: 'It wasn’t until ten that he arrived.', porque: '<b>Until</b>.' },
    { id: 'u3', punto: 'until', tipo: 'ordenar', es: 'Recién cuando me mudé aprendí a cocinar.', ok: ['It wasn’t until I moved that I learnt to cook.'], frase: 'It wasn’t until I moved that I learnt to cook.', porque: '<b>It wasn’t until… that</b>.' },
    { id: 'u4', punto: 'until', tipo: 'elegir', es: 'Lo que me sorprendió fue el tamaño.', q: '___ surprised me was the size.', ops: ['What', 'That', 'It'], ok: ['What'], frase: 'What surprised me was the size.', porque: '«Lo que» al principio: <b>what</b>.' },
    { id: 'u5', punto: 'until', tipo: 'escribir', es: 'Recién en marzo empezamos.', q: 'It wasn’t until March ___ we started.', ok: ['that'], errs: { when: 'Va <b>that</b>.' }, frase: 'It wasn’t until March that we started.', porque: '<b>That</b>.' },
    { id: 'u6', punto: 'until', tipo: 'elegir', es: '¿Qué significa «It wasn’t until ten that…»?', q: '', ops: ['Recién a las diez…', 'Antes de las diez…', 'No eran las diez…'], ok: ['Recién a las diez…'], frase: 'It wasn’t until ten that he arrived.', porque: 'Equivale a «recién».' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá qué necesitás ahora, con «what».', modelo: 'What I really need now is a quiet weekend.', trad: 'Lo que de verdad necesito ahora es un fin de semana tranquilo.', mirar: ['What… is, sin it.'] },
    { id: 'w2', es: 'Corregí un malentendido con «it wasn’t… it was».', modelo: 'It wasn’t my brother who took the car, it was my cousin.', trad: 'No fue mi hermano quien se llevó el auto, fue mi primo.', mirar: ['It was… who.'] },
    { id: 'w3', es: 'Empezá un email formal diciendo por qué escribís.', modelo: 'The reason I’m writing is to ask about the price of the course.', trad: 'Le escribo para consultar el precio del curso.', mirar: ['The reason I’m writing is to…'] },
  ],
  pron: `a:a about:abáut all:ol ana:ána answer:ánser anyone:éniuan are:ar arrived:aráivd ask:ask at:at bothers:bóders break:bréik broke:bróuk brother:bráder call:col called:cold car:car complain:kompléin cook:cuk course:cors cousin:cásin did:did
don't:dóunt for:for found:fáund friday:fráidei happened:jápend he:ji helped:jelpt her:jer holiday:jólidei how:jáu hundred:jándred i:ái i'll:áil i'm:áim information:informéishon intern:íntern is:is it:it it's:its kids:kids laura:lóra
learnt:lernt left:left like:láik making:méiking march:march me:mi met:met midnight:mídnait mistake:mistéik most:móust moved:muvd music:miúsik my:mái need:níid new:niu no:nóu noise:nóis noticed:nóutist now:náu of:ov our:áuer overslept:ouverslépt
pages:péidyis parents:pérents party:párti pay:péi peace:píis plan:plan price:práis print:print printer:prínter quiet:kuáiet really:ríili reason:ríisn she:shi shocked:shokt show:shóu size:sáis sleep:slíip some:sam started:stártid surprised:serpráisd
ten:ten that:dat the:de thing:zing three:zri time:táim to:tu today:tudéi tom:tom took:tuk tried:tráid understand:anderstánd until:antíl us:as view:viú want:uánt was:uós wasn't:uósent we:ui weekend:uíikend well:uél what:uát who:ju works:uérks
worries:uáris writing:ráiting you:iu`,
};
