// Clase «subjuntivo». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa C2-01 (oskarko, CC BY 4.0).
export default {
  id: 'C2-01',
  titulo: 'Subjuntivo: that he be present', corto: 'subjuntivo',
  bajada: 'Vas a poder usar el subjuntivo del inglés formal: insist that he be, it is essential that she attend, were it not for.',
  centro: { en: 'They insisted that he be present. It is essential that she attend the meeting.', es: 'Insistieron en que él estuviera presente. Es fundamental que ella asista a la reunión.', texto: 'El <b>subjuntivo</b> inglés es la <b>forma base</b> del verbo (<b>be</b>, <b>go</b>, <b>pay</b>, sin -s ni -ed) o <b>were</b>. Es propio del registro formal.' },
  ramas: [
    {
      punto: 'que', titulo: '¿Qué es?', resumen: 'forma base o were',
      texto: ['El subjuntivo usa la <b>forma base</b> del verbo para todas las personas: <b>that he be</b>, <b>that she go</b>, <b>that it pay</b>. También <b>were</b> con todas las personas: <b>if I were</b>, <b>if he were</b>.', 'Solo se nota con <b>he</b>, <b>she</b> e <b>it</b> (no hay -s), con <b>be</b> y en la negativa.'],
      frases: [['They insisted that he be present.', 'Insistieron en que él estuviera presente.'], ['It is vital that she know the truth.', 'Es fundamental que ella sepa la verdad.'], ['If I were you, I would accept.', 'Yo que vos, aceptaría.']],
      error: ['They insisted that he is being present.', 'They insisted that he be present.'],
      guiada: { es: 'Es fundamental que él llegue a tiempo.', q: 'It is essential that he ___ on time.', frase: 'It is essential that he arrive on time.', ok: 'arrive', ops: { arrive: 'Forma base, sin -s.', arrives: 'En subjuntivo no hay -s: <b>arrive</b>. Al hablar, en el inglés británico, también se oye <b>arrives</b>.', 'to arrive': 'Después de <b>that</b> + sujeto, la forma base sin <b>to</b>.' } },
    },
    {
      punto: 'mandativo', titulo: 'Insist, demand, suggest', resumen: 'They demanded that he leave',
      texto: ['Verbos de pedido u orden (<b>insist</b>, <b>demand</b>, <b>suggest</b>, <b>recommend</b>, <b>request</b>) + <b>that</b> + sujeto + <b>forma base</b>: <b>They demanded that he leave.</b>', 'La negativa es <b>not</b> + forma base, sin <b>do</b>: <b>We recommend that she not attend.</b> <b>Suggest</b> no va con <b>to</b>: <b>I suggest you to apply</b> está mal.'],
      frases: [['They demanded that he leave.', 'Exigieron que se fuera.'], ['I suggest that you apply.', 'Te sugiero que te postules.'], ['We recommend that she not attend.', 'Recomendamos que ella no asista.']],
      error: ['I suggest you to apply.', 'I suggest that you apply.'],
      guiada: { es: 'El médico recomendó que descansara.', q: 'The doctor recommended that he ___.', frase: 'The doctor recommended that he rest.', ok: 'rest', ops: { rest: 'Forma base después de <b>recommended that</b>.', 'to rest': 'Sin <b>to</b>: <b>that he rest</b>.', resting: 'Va la forma base: <b>rest</b>.' } },
    },
    {
      punto: 'adjetivos', titulo: 'Essential, vital, the requirement', resumen: 'It is vital that he be told',
      texto: ['Con adjetivos como <b>essential</b>, <b>vital</b>, <b>imperative</b>, <b>important</b> + <b>that</b> + sujeto + forma base: <b>It is imperative that the report be finished today.</b>', 'También con nombres: <b>the requirement that all staff be trained</b>. El verbo <b>no concuerda</b> con el tiempo: <b>It was vital that he be told.</b>'],
      frases: [['It is imperative that the report be finished today.', 'Es imprescindible que el informe se termine hoy.'], ['There is a requirement that all staff be trained.', 'Se exige que todo el personal esté capacitado.'], ['It was vital that he be told.', 'Era fundamental que se le avisara.']],
      error: ['It was vital that he was be told.', 'It was vital that he be told.'],
      guiada: { es: 'Era importante que ella firmara el contrato.', q: 'It was important that she ___ the contract.', frase: 'It was important that she sign the contract.', ok: 'sign', ops: { sign: 'Forma base, aunque la frase esté en pasado.', 'to sign': 'Sin <b>to</b>: <b>sign</b>.', signing: 'Va la forma base: <b>sign</b>.' } },
    },
    {
      punto: 'should', titulo: 'El should británico', resumen: 'that he should be present',
      texto: ['En el inglés británico formal se usa mucho <b>should</b> en lugar del subjuntivo: <b>They insisted that he should be present.</b> En el habla también se oye el presente: <b>that he is present</b>.', 'Con emociones o sorpresa, <b>should</b> tiene otro uso: <b>It’s odd that she should say that</b> (qué raro que haya dicho eso).'],
      frases: [['They insisted that he should be present.', 'Insistieron en que estuviera presente.'], ['It’s odd that she should say that.', 'Qué raro que haya dicho eso.'], ['I’m surprised that you should think so.', 'Me sorprende que pienses así.']],
      error: ['They insisted that he should to be present.', 'They insisted that he should be present.'],
      guiada: { es: 'Qué raro que no haya llamado.', q: 'It’s strange that he ___ not have called.', frase: 'It’s strange that he should not have called.', ok: 'should', ops: { should: 'Con sorpresa: <b>should</b>.', would: 'Para la sorpresa: <b>should</b>.', must: 'Para la sorpresa: <b>should</b>.' } },
    },
    {
      punto: 'were', titulo: 'Were, were to, were it not for', resumen: 'Were it not for you…',
      texto: ['<b>Were</b> con todas las personas en lo irreal: <b>If he were here…</b> (<b>was</b> es coloquial). <b>Were to</b> + verbo plantea una hipótesis lejana: <b>If it were to rain, we would cancel.</b>', 'Con inversión: <b>Were it not for you, I would have given up</b> (si no fuera por vos, me habría rendido).'],
      frases: [['If it were to rain, we would cancel the event.', 'Si llegara a llover, cancelaríamos el evento.'], ['Were it not for you, I would have given up.', 'Si no fuera por vos, me habría rendido.'], ['If he were here, he would help.', 'Si él estuviera acá, ayudaría.']],
      error: ['Was it not for you, I would have given up.', 'Were it not for you, I would have given up.'],
      guiada: { es: 'Si llegara a perder el trabajo, me mudaría.', q: 'If I ___ to lose my job, I would move.', frase: 'If I were to lose my job, I would move.', ok: 'were', ops: { were: 'Hipótesis lejana: <b>were to</b>.', am: 'Es irreal: <b>were to</b>.', would: 'Detrás de <b>if</b> no va <b>would</b>.' } },
    },
    {
      punto: 'formulas', titulo: 'Fórmulas fijas', resumen: 'Come what may',
      texto: ['Algunas fórmulas conservan el subjuntivo y no se tocan: <b>Be that as it may</b> (sea como sea), <b>Come what may</b> (pase lo que pase), <b>So be it</b> (que así sea).', 'Otras: <b>Suffice it to say</b> (basta con decir), <b>If need be</b> (si hace falta), <b>Far be it from me</b> (lejos de mí), <b>as it were</b> (por así decirlo).'],
      frases: [['Come what may, I’ll stand by you.', 'Pase lo que pase, voy a estar a tu lado.'], ['Be that as it may, we must act now.', 'Sea como sea, tenemos que actuar ahora.'], ['We can work late, if need be.', 'Podemos quedarnos hasta tarde, si hace falta.']],
      error: ['Come what will, I’ll stand by you.', 'Come what may, I’ll stand by you.'],
      guiada: { es: 'Sea como sea, hay que decidir hoy.', q: '___ that as it may, we must decide today.', frase: 'Be that as it may, we must decide today.', ok: 'Be', ops: { Be: 'Fórmula fija: <b>Be that as it may</b>.', Is: 'La fórmula no cambia: <b>Be</b>.', Being: 'La fórmula es <b>Be that as it may</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'La reunión del consorcio', texto: 'En la reunión de un edificio, la administradora y un vecino discuten una obra.',
    lineas: [
      ['Administradora', 'The council requires that the lift be inspected every year.', 'La municipalidad exige que el ascensor se inspeccione todos los años.', 'adjetivos'],
      ['Vecino', 'I suggest that we hire a new company, then.', 'Entonces sugiero que contratemos una empresa nueva.', 'mandativo'],
      ['Administradora', 'It is essential that every owner pay their share.', 'Es fundamental que cada propietario pague su parte.', 'que'],
      ['Vecino', 'Were it not for the delays, the work would be finished.', 'Si no fuera por las demoras, la obra estaría terminada.', 'were'],
      ['Administradora', 'It’s odd that you should complain now.', 'Qué raro que te quejes justo ahora.', 'should'],
      ['Vecino', 'Be that as it may, let’s vote today.', 'Sea como sea, votemos hoy.', 'formulas'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'q1', punto: 'que', tipo: 'elegir', es: 'Insistieron en que él estuviera presente.', q: 'They insisted that he ___ present.', ops: ['be', 'being', 'to be'], ok: ['be'], frase: 'They insisted that he be present.', porque: 'Forma base: <b>be</b>.' },
    { id: 'q2', punto: 'que', tipo: 'escribir', es: 'Es fundamental que ella sepa la verdad.', q: 'It is vital that she ___ the truth.', ok: ['know', 'should know', 'knows'], errs: { 'to know': 'Sin <b>to</b>: <b>know</b>.', knowing: 'Va la forma base: <b>know</b>.' }, frase: 'It is vital that she know the truth.', porque: 'Subjuntivo: <b>know</b>, sin -s.' },
    { id: 'q3', punto: 'que', tipo: 'ordenar', es: 'Yo que vos, aceptaría.', ok: ['If I were you, I would accept.'], frase: 'If I were you, I would accept.', porque: '<b>Were</b> con todas las personas.' },
    { id: 'q4', punto: 'que', tipo: 'elegir', es: '¿Qué forma tiene el subjuntivo inglés?', q: '', ops: ['la forma base o were', 'siempre will', 'el gerundio'], ok: ['la forma base o were'], frase: 'that he be present', porque: '<b>Be</b>, <b>go</b>, <b>pay</b> o <b>were</b>.' },
    { id: 'q5', punto: 'que', tipo: 'elegir', es: '¿Con qué personas se nota el subjuntivo en un verbo como «arrive»?', q: '', ops: ['con he, she e it', 'con I y you', 'con todas igual'], ok: ['con he, she e it'], frase: 'that he arrive', porque: 'Falta la -s.' },
    { id: 'q6', punto: 'que', tipo: 'escribir', es: 'Es fundamental que él llegue a tiempo.', q: 'It is essential that he ___ on time.', ok: ['arrive', 'should arrive', 'arrives', 'be'], errs: { 'to arrive': 'Sin <b>to</b>: <b>arrive</b>.', arriving: 'Va la forma base: <b>arrive</b>.' }, frase: 'It is essential that he arrive on time.', porque: 'Forma base.' },

    { id: 'm1', punto: 'mandativo', tipo: 'elegir', es: 'Exigieron que se fuera.', q: 'They demanded that he ___.', ops: ['leave', 'to leave', 'leaving'], ok: ['leave'], frase: 'They demanded that he leave.', porque: '<b>Demand that</b> + forma base.' },
    { id: 'm2', punto: 'mandativo', tipo: 'escribir', es: 'Recomendamos que ella no asista.', q: 'We recommend that she ___ attend.', ok: ['not', 'should not', 'shouldn’t'], errs: { 'doesn’t': 'En subjuntivo, sin <b>do</b>: <b>not attend</b>.', 'don’t': 'Sin <b>do</b>: <b>not attend</b>.' }, frase: 'We recommend that she not attend.', porque: 'Negativa: <b>not</b> + forma base.' },
    { id: 'm3', punto: 'mandativo', tipo: 'ordenar', es: 'Te sugiero que te postules.', ok: ['I suggest that you apply.'], frase: 'I suggest that you apply.', porque: '<b>Suggest that</b>.' },
    { id: 'm4', punto: 'mandativo', tipo: 'elegir', es: 'Te sugiero que te postules. ¿Cuál está bien?', q: '', ops: ['I suggest you apply.', 'I suggest you to apply.', 'I suggest to you apply.'], ok: ['I suggest you apply.'], frase: 'I suggest you apply.', porque: '<b>Suggest</b> no va con <b>to</b>.' },
    { id: 'm5', punto: 'mandativo', tipo: 'escribir', es: 'El médico recomendó que descansara.', q: 'The doctor recommended that he ___.', ok: ['rest', 'should rest'], errs: { 'to rest': 'Sin <b>to</b>.', rested: 'Va la forma base: <b>rest</b>.' }, frase: 'The doctor recommended that he rest.', porque: '<b>Rest</b>.' },
    { id: 'm6', punto: 'mandativo', tipo: 'elegir', es: 'Exigieron que se fuera. ¿Cuál está bien?', q: '', ops: ['They demanded that he leave.', 'They demanded him to leave.', 'They demanded that he to leave.'], ok: ['They demanded that he leave.'], frase: 'They demanded that he leave.', porque: '<b>Demand</b> no va con objeto y <b>to</b>.' },

    { id: 'a1', punto: 'adjetivos', tipo: 'elegir', es: 'Es imprescindible que el informe se termine hoy.', q: 'It is imperative that the report ___ finished today.', ops: ['be', 'being', 'to be'], ok: ['be'], frase: 'It is imperative that the report be finished today.', porque: 'Pasiva en subjuntivo: <b>be</b> + participio.' },
    { id: 'a2', punto: 'adjetivos', tipo: 'escribir', es: 'Era importante que ella firmara el contrato.', q: 'It was important that she ___ the contract.', ok: ['sign', 'should sign', 'signed'], errs: { 'to sign': 'Sin <b>to</b>: <b>sign</b>.', signing: 'Va la forma base: <b>sign</b>.' }, frase: 'It was important that she sign the contract.', porque: 'Forma base, sin concordancia.' },
    { id: 'a3', punto: 'adjetivos', tipo: 'ordenar', es: 'Era fundamental que se le avisara.', ok: ['It was vital that he be told.'], frase: 'It was vital that he be told.', porque: '<b>Be told</b>.' },
    { id: 'a4', punto: 'adjetivos', tipo: 'elegir', es: 'Se exige que todo el personal esté capacitado.', q: '', ops: ['There is a requirement that all staff be trained.', 'There is a requirement that all staff to be trained.', 'There is a requirement that all staff being trained.'], ok: ['There is a requirement that all staff be trained.'], frase: 'There is a requirement that all staff be trained.', porque: 'Con nombres, igual.' },
    { id: 'a5', punto: 'adjetivos', tipo: 'escribir', es: 'Es esencial que todos sigan las reglas.', q: 'It is essential that everyone ___ the rules.', ok: ['follow', 'should follow', 'follows'], errs: { 'to follow': 'Sin <b>to</b>.', following: 'Va la forma base.' }, frase: 'It is essential that everyone follow the rules.', porque: 'Forma base.' },
    { id: 'a6', punto: 'adjetivos', tipo: 'elegir', es: '¿Cambia el verbo en subjuntivo si la frase está en pasado?', q: '', ops: ['No, sigue la forma base.', 'Sí, va en pasado.', 'Sí, va con will.'], ok: ['No, sigue la forma base.'], frase: 'It was vital that he be told.', porque: 'No concuerda con el tiempo.' },

    { id: 's1', punto: 'should', tipo: 'elegir', es: 'Insistieron en que estuviera presente (inglés británico formal).', q: 'They insisted that he ___ present.', ops: ['should be', 'should to be', 'should being'], ok: ['should be'], frase: 'They insisted that he should be present.', porque: '<b>Should</b> + forma base.' },
    { id: 's2', punto: 'should', tipo: 'escribir', es: 'Qué raro que haya dicho eso.', q: 'It’s odd that she ___ say that.', ok: ['should'], errs: { would: 'Para la sorpresa: <b>should</b>.', must: 'Para la sorpresa: <b>should</b>.' }, frase: 'It’s odd that she should say that.', porque: '<b>Should</b> emotivo.' },
    { id: 's3', punto: 'should', tipo: 'ordenar', es: 'Me sorprende que pienses así.', ok: ['I’m surprised that you should think so.'], frase: 'I’m surprised that you should think so.', porque: '<b>Should</b> con sorpresa.' },
    { id: 's4', punto: 'should', tipo: 'elegir', es: '¿Dónde se usa mucho «should» en lugar del subjuntivo?', q: '', ops: ['en el inglés británico formal', 'solo en canciones', 'en ningún lado'], ok: ['en el inglés británico formal'], frase: 'that he should be present', porque: 'Es la variante británica.' },
    { id: 's5', punto: 'should', tipo: 'escribir', es: 'Qué raro que no haya llamado.', q: 'It’s strange that he ___ not have called.', ok: ['should'], errs: { would: 'Va <b>should</b>.' }, frase: 'It’s strange that he should not have called.', porque: '<b>Should</b>.' },
    { id: 's6', punto: 'should', tipo: 'elegir', es: 'Insistieron en que estuviera presente. ¿Cuál NO está bien?', q: '', ops: ['They insisted that he should to be present.', 'They insisted that he be present.', 'They insisted that he should be present.'], ok: ['They insisted that he should to be present.'], frase: 'They insisted that he should be present.', porque: 'Después de <b>should</b>, sin <b>to</b>.' },

    { id: 'w1', punto: 'were', tipo: 'elegir', es: 'Si llegara a llover, cancelaríamos el evento.', q: 'If it ___ to rain, we would cancel the event.', ops: ['were', 'is', 'would'], ok: ['were'], frase: 'If it were to rain, we would cancel the event.', porque: '<b>Were to</b>: hipótesis lejana.' },
    { id: 'w2', punto: 'were', tipo: 'escribir', es: 'Si no fuera por vos, me habría rendido.', q: '___ it not for you, I would have given up.', ok: ['Were', 'Had'], errs: { Was: 'En la inversión, <b>Were</b>.', If: 'Con inversión, sin <b>if</b>: <b>Were</b>.' }, frase: 'Were it not for you, I would have given up.', porque: '<b>Were it not for</b>.' },
    { id: 'w3', punto: 'were', tipo: 'ordenar', es: 'Si él estuviera acá, ayudaría.', ok: ['If he were here, he would help.'], frase: 'If he were here, he would help.', porque: '<b>He were</b>.' },
    { id: 'w4', punto: 'were', tipo: 'elegir', es: 'Si no fuera por la lluvia, iríamos a la playa.', q: '', ops: ['Were it not for the rain, we would go to the beach.', 'Was it not for the rain, we would go to the beach.', 'Were not it for the rain, we would go to the beach.'], ok: ['Were it not for the rain, we would go to the beach.'], frase: 'Were it not for the rain, we would go to the beach.', porque: '<b>Were it not for</b>.' },
    { id: 'w5', punto: 'were', tipo: 'escribir', es: 'Si llegara a perder el trabajo, me mudaría.', q: 'If I were ___ lose my job, I would move.', ok: ['to'], errs: { going: 'Se dice <b>were to</b>.' }, frase: 'If I were to lose my job, I would move.', porque: '<b>Were to</b>.' },
    { id: 'w6', punto: 'were', tipo: 'elegir', es: '¿Qué indica «were to» + verbo?', q: '', ops: ['una hipótesis poco probable', 'algo seguro', 'una costumbre'], ok: ['una hipótesis poco probable'], frase: 'If it were to rain…', porque: 'Aleja la hipótesis.' },

    { id: 'f1', punto: 'formulas', tipo: 'elegir', es: 'Pase lo que pase, voy a estar a tu lado.', q: 'Come what ___, I’ll stand by you.', ops: ['may', 'will', 'might'], ok: ['may'], frase: 'Come what may, I’ll stand by you.', porque: 'Fórmula fija.' },
    { id: 'f2', punto: 'formulas', tipo: 'escribir', es: 'Sea como sea, tenemos que actuar ahora.', q: '___ that as it may, we must act now.', ok: ['Be'], errs: { Is: 'La fórmula no cambia: <b>Be</b>.', Being: 'Es <b>Be that as it may</b>.' }, frase: 'Be that as it may, we must act now.', porque: '<b>Be that as it may</b>.' },
    { id: 'f3', punto: 'formulas', tipo: 'ordenar', es: 'Podemos quedarnos hasta tarde, si hace falta.', ok: ['We can work late, if need be.'], frase: 'We can work late, if need be.', porque: '<b>If need be</b>.' },
    { id: 'f4', punto: 'formulas', tipo: 'elegir', es: '¿Qué significa «So be it»?', q: '', ops: ['Que así sea.', 'Es así.', 'Así fue.'], ok: ['Que así sea.'], frase: 'So be it.', porque: 'Subjuntivo fijo.' },
    { id: 'f5', punto: 'formulas', tipo: 'escribir', es: 'Basta con decir que no volvimos.', q: 'Suffice it to ___ that we didn’t go back.', ok: ['say'], errs: { said: 'La fórmula es <b>Suffice it to say</b>.', tell: 'Se dice <b>to say</b>.' }, frase: 'Suffice it to say that we didn’t go back.', porque: '<b>Suffice it to say</b>.' },
    { id: 'f6', punto: 'formulas', tipo: 'elegir', es: '¿Qué significa «as it were»?', q: '', ops: ['por así decirlo', 'como era antes', 'si fuera así'], ok: ['por así decirlo'], frase: 'He was, as it were, the boss.', porque: 'Fórmula fija.' },
  ],
  escribir: [
    { id: 'w7', es: 'Escribí una recomendación formal con «recommend that».', modelo: 'We recommend that every employee take a short break each hour.', trad: 'Recomendamos que cada empleado haga una pausa corta cada hora.', mirar: ['Recommend that + sujeto + forma base.'] },
    { id: 'w8', es: 'Escribí una regla importante con «it is essential that».', modelo: 'It is essential that the door be locked at night.', trad: 'Es fundamental que la puerta quede cerrada con llave a la noche.', mirar: ['Forma base, también en pasiva: be + participio.'] },
    { id: 'w9', es: 'Usá una fórmula fija en una frase propia.', modelo: 'Come what may, I will finish this course.', trad: 'Pase lo que pase, voy a terminar este curso.', mirar: ['Come what may / Be that as it may / If need be.'] },
  ],
  pron: `a:a accept:aksépt act:akt all:ol apply:apláy arrive:aráiv as:as at:at attend:aténd back:bak be:bi beach:bíich boss:bos break:bréik by:bái called:cold can:can cancel:kánsel come:cam company:kámpani complain:kompléin contract:kóntrakt
council:káunsil course:cors decide:disáid delays:diléis demanded:dimándid didn't:dídent doctor:dóctor door:dor each:ich employee:emplóii essential:eséncial event:ivént every:évri everyone:évriuan finish:fínish finished:fínisht follow:fólou
for:for given:guíven go:góu have:jav he:ji help:jelp here:jíer hire:jáier hour:áuer i:ái i'll:áil i'm:áim if:if imperative:impérativ important:impórtant insisted:insístid inspected:inspéktid is:is it:it it's:its job:dyab know:nóu late:léit
leave:líiv let's:lets lift:lift locked:lokt lose:lus may:méi meeting:míiting move:muv must:mast my:mái need:níid new:niu night:náit not:not now:náu odd:od on:on owner:óuner pay:péi present:présent rain:réin recommend:rekoménd recommended:rekoméndid
report:ripórt requirement:rikuáierment requires:rikuáiers rest:rest rules:ruuls say:séi share:shéer she:shi short:short should:shud sign:sáin so:sóu staff:staf stand:stand strange:stréinch suffice:safáis suggest:sayést surprised:serpráisd
take:téik that:dat the:de their:der then:den there:der they:déi think:zink this:dis time:táim to:tu today:tudéi told:tóuld trained:tréind truth:truz up:ap vital:váital vote:vóut was:uós we:ui were:uér what:uát will:uíl work:uérk would:uud
year:íer you:iu`,
};
