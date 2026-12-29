// Clase «modales en pasado». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa C1-06 (oskarko, CC BY 4.0).
export default {
  id: 'C1-06',
  titulo: 'Modales en pasado: should have done', corto: 'modales en pasado',
  bajada: 'Vas a poder criticar, lamentarte y suponer cosas sobre el pasado con modal + have + participio.',
  centro: { en: 'You should have told me. We could have won. She may have missed the bus.', es: 'Me lo tendrías que haber dicho. Podríamos haber ganado. Puede que haya perdido el colectivo.', texto: '<b>Modal + have + participio</b> mira al pasado: para <b>criticar</b>, <b>lamentar</b> o <b>suponer</b> lo que pasó o no pasó.' },
  ramas: [
    {
      punto: 'should', titulo: 'Crítica y arrepentimiento', resumen: 'You should have told me',
      texto: ['<b>Should have</b> + participio = «debería haber…»: algo que <b>no se hizo</b> y estaba bien hacer. <b>You should have told me</b> (me lo tendrías que haber dicho).', '<b>Shouldn’t have</b> + participio: algo que <b>se hizo</b> y estuvo mal. <b>I shouldn’t have shouted.</b> <b>Ought to have</b> significa lo mismo, más formal.'],
      frases: [['You should have told me.', 'Me lo tendrías que haber dicho.'], ['I shouldn’t have shouted at him.', 'No le tendría que haber gritado.'], ['We ought to have booked earlier.', 'Tendríamos que haber reservado antes.']],
      error: ['You must have told me!', 'You should have told me!'],
      guiada: { es: 'No tendría que haber comido tanto.', q: 'I ___ eaten so much.', frase: 'I shouldn’t have eaten so much.', ok: 'shouldn’t have', ops: { 'shouldn’t have': 'Lo hice y estuvo mal: <b>shouldn’t have</b>.', 'should have': 'Al revés: eso sería «tendría que haber comido».', 'mustn’t have': 'Para criticar, <b>shouldn’t have</b>.' } },
    },
    {
      punto: 'need', titulo: '¿Hacía falta?', resumen: 'needn’t have / didn’t need to',
      texto: ['<b>Needn’t have</b> + participio: <b>lo hice</b>, pero no hacía falta. <b>I needn’t have cooked: they had already eaten</b> (cociné, pero no hacía falta).', '<b>Didn’t need to</b> + verbo: no hacía falta y, en general, <b>no lo hice</b>. <b>I didn’t need to cook, so I went out.</b>'],
      frases: [['I needn’t have cooked: they had already eaten.', 'No hacía falta que cocinara: ya habían comido.'], ['I didn’t need to cook, so I went out.', 'No necesitaba cocinar, así que salí.'], ['You needn’t have bought milk: we had plenty.', 'No hacía falta que compraras leche: teníamos de sobra.']],
      error: ['I needn’t cooked: nobody ate.', 'I needn’t have cooked: nobody ate.'],
      guiada: { es: 'Llevé paraguas, pero no hacía falta.', q: 'I ___ taken an umbrella.', frase: 'I needn’t have taken an umbrella.', ok: 'needn’t have', ops: { 'needn’t have': 'Lo hice y no hacía falta: <b>needn’t have</b>.', 'didn’t need': 'Faltaría <b>to take</b>, y suele indicar que no lo hice.', 'shouldn’t have': 'Eso sería «estuvo mal»; acá solo no hacía falta.' } },
    },
    {
      punto: 'could', titulo: 'Posibilidad perdida', resumen: 'We could have won',
      texto: ['<b>Could have</b> + participio = «podría haber…», pero <b>no pasó</b>. <b>We could have won</b> (pudimos haber ganado).', 'También es un <b>reproche</b>: <b>You could have called!</b> (¡podrías haber llamado!).'],
      frases: [['We could have won the match.', 'Podríamos haber ganado el partido.'], ['You could have called me!', '¡Me podrías haber llamado!'], ['It could have been worse.', 'Podría haber sido peor.']],
      error: ['We could won the match.', 'We could have won the match.'],
      guiada: { es: '¡Me podrías haber avisado!', q: 'You ___ warned me!', frase: 'You could have warned me!', ok: 'could have', ops: { 'could have': 'Reproche: <b>could have</b>.', could: 'Falta <b>have</b>: <b>could have warned</b>.', 'can have': 'Para el pasado, <b>could have</b>.' } },
    },
    {
      punto: 'might', titulo: 'Suposiciones', resumen: 'She may have missed it',
      texto: ['<b>Might have</b>, <b>may have</b> y <b>could have</b> + participio = «quizá…», «puede que…». <b>She may have missed the bus</b> (puede que haya perdido el colectivo).', 'Con tono de queja, <b>might have</b> es un reproche: <b>You might have warned me!</b> (¡me podrías haber avisado!).'],
      frases: [['She may have missed the bus.', 'Puede que haya perdido el colectivo.'], ['They might have forgotten.', 'Quizá se olvidaron.'], ['You might have warned me!', '¡Me podrías haber avisado!']],
      error: ['She may missed the bus.', 'She may have missed the bus.'],
      guiada: { es: 'Quizá se quedó dormido.', q: 'He ___ overslept.', frase: 'He might have overslept.', ok: 'might have', ops: { 'might have': 'Suposición sobre el pasado.', 'should have': '<b>Should have</b> es crítica, no suposición.', might: 'Falta <b>have</b>.' } },
    },
    {
      punto: 'would', titulo: 'Would have', resumen: 'I would have helped',
      texto: ['<b>Would have</b> + participio: lo que <b>habría pasado</b>, con una condición que no se dice. <b>I would have helped, but nobody asked</b> (habría ayudado, pero nadie me pidió).', 'Para un deseo que no se cumplió: <b>I’d have liked to go</b> (me habría gustado ir).'],
      frases: [['I would have helped, but nobody asked.', 'Habría ayudado, pero nadie me pidió.'], ['I’d have liked to go to the party.', 'Me habría gustado ir a la fiesta.'], ['She would have come, but she was ill.', 'Habría venido, pero estaba enferma.']],
      error: ['I would helped, but nobody asked.', 'I would have helped, but nobody asked.'],
      guiada: { es: 'Me habría gustado conocerla.', q: 'I ___ liked to meet her.', frase: 'I would have liked to meet her.', ok: 'would have', ops: { 'would have': 'Deseo que no se cumplió: <b>would have liked</b>.', would: 'Falta <b>have</b>.', 'should have': 'Eso sería «tendría que haber».' } },
    },
    {
      punto: 'forma', titulo: 'La forma y must have', resumen: 'should have, nunca should of',
      texto: ['Siempre <b>have</b> y participio: nunca <b>should of</b> (se escribe mal porque suena parecido) ni <b>should had</b>. Continuo: <b>should have been</b> + -ing. Pasiva: <b>should have been</b> + participio.', '<b>Must have</b> no es crítica: es «seguro que». <b>She must have left</b> (seguro que se fue). Para criticar, <b>should have</b>.'],
      frases: [['You should have been listening.', 'Tendrías que haber estado prestando atención.'], ['The letter should have been sent yesterday.', 'La carta tendría que haberse enviado ayer.'], ['She must have left already.', 'Seguro que ya se fue.']],
      error: ['You should of told me.', 'You should have told me.'],
      guiada: { es: 'El informe tendría que haberse terminado ayer.', q: 'The report should have ___ finished yesterday.', frase: 'The report should have been finished yesterday.', ok: 'been', ops: { been: 'Pasiva: <b>should have been</b> + participio.', be: 'Después de <b>have</b>, <b>been</b>.', being: 'Va <b>been</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'El cumpleaños sorpresa', texto: 'Dos hermanos hablan de una fiesta sorpresa que salió regular.',
    lineas: [
      ['Juan', 'You should have told me the party started at eight!', '¡Me tendrías que haber dicho que la fiesta empezaba a las ocho!', 'should'],
      ['Pili', 'I texted you. You might have missed the message.', 'Te mandé un mensaje. Quizá no lo viste.', 'might'],
      ['Juan', 'Well, I could have helped with the food.', 'Bueno, podría haber ayudado con la comida.', 'could'],
      ['Pili', 'You needn’t have worried: Mum cooked for everyone.', 'No hacía falta que te preocuparas: mamá cocinó para todos.', 'need'],
      ['Juan', 'I would have brought a cake, but the shop was closed.', 'Habría traído una torta, pero la panadería estaba cerrada.', 'would'],
      ['Pili', 'Dad must have guessed. He didn’t look surprised at all!', 'Seguro que papá se dio cuenta. ¡No pareció sorprendido para nada!', 'forma'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 's1', punto: 'should', tipo: 'elegir', es: 'Me lo tendrías que haber dicho.', q: 'You ___ told me.', ops: ['should have', 'must have', 'should'], ok: ['should have'], frase: 'You should have told me.', porque: 'Crítica: <b>should have</b>.' },
    { id: 's2', punto: 'should', tipo: 'escribir', es: 'No le tendría que haber gritado.', q: 'I ___ have shouted at him.', ok: ['shouldn’t', 'should not', 'oughtn’t to'], errs: { 'mustn’t': 'Para arrepentirse: <b>shouldn’t</b>.', 'didn’t': 'Va <b>shouldn’t have</b>.' }, frase: 'I shouldn’t have shouted at him.', porque: 'Lo hice y estuvo mal.' },
    { id: 's3', punto: 'should', tipo: 'ordenar', es: 'Tendríamos que haber reservado antes.', ok: ['We ought to have booked earlier.'], frase: 'We ought to have booked earlier.', porque: '<b>Ought to have</b> = <b>should have</b>.' },
    { id: 's4', punto: 'should', tipo: 'elegir', es: 'No tendría que haber comido tanto.', q: '', ops: ['I shouldn’t have eaten so much.', 'I should have eaten so much.', 'I mustn’t have eaten so much.'], ok: ['I shouldn’t have eaten so much.'], frase: 'I shouldn’t have eaten so much.', porque: '<b>Shouldn’t have</b>.' },
    { id: 's5', punto: 'should', tipo: 'escribir', es: 'Tendrías que haber estudiado más.', q: 'You should have ___ more.', ok: ['studied'], errs: { study: 'Va el participio: <b>studied</b>.', studying: 'Va el participio: <b>studied</b>.' }, frase: 'You should have studied more.', porque: '<b>Should have studied</b>.' },
    { id: 's6', punto: 'should', tipo: 'elegir', es: 'En «You should have told me», ¿me lo dijiste?', q: '', ops: ['No', 'Sí', 'No se sabe'], ok: ['No'], frase: 'You should have told me.', porque: 'Critica algo que no se hizo.' },

    { id: 'n1', punto: 'need', tipo: 'elegir', es: 'Cociné, pero no hacía falta: ya habían comido.', q: 'I ___ cooked: they had already eaten.', ops: ['needn’t have', 'didn’t need', 'mustn’t have'], ok: ['needn’t have'], frase: 'I needn’t have cooked: they had already eaten.', porque: 'Lo hice y no hacía falta.' },
    { id: 'n2', punto: 'need', tipo: 'escribir', es: 'No necesitaba cocinar, así que salí.', q: 'I didn’t need ___ cook, so I went out.', ok: ['to'], errs: { have: 'Va <b>didn’t need to</b> + verbo.' }, frase: 'I didn’t need to cook, so I went out.', porque: '<b>Didn’t need to</b>.' },
    { id: 'n3', punto: 'need', tipo: 'ordenar', es: 'No hacía falta que compraras leche: teníamos de sobra.', ok: ['You needn’t have bought milk: we had plenty.'], frase: 'You needn’t have bought milk: we had plenty.', porque: 'La compraste y no hacía falta.' },
    { id: 'n4', punto: 'need', tipo: 'elegir', es: '«I needn’t have taken an umbrella»: ¿llevé paraguas?', q: '', ops: ['Sí, pero no hacía falta.', 'No, no lo llevé.', 'No se sabe.'], ok: ['Sí, pero no hacía falta.'], frase: 'I needn’t have taken an umbrella.', porque: '<b>Needn’t have</b>: lo hice.' },
    { id: 'n5', punto: 'need', tipo: 'escribir', es: 'Llevé paraguas, pero no hacía falta.', q: 'I ___ have taken an umbrella.', ok: ['needn’t', 'need not'], errs: { 'shouldn’t': 'No estuvo mal, solo no hacía falta: <b>needn’t</b>.', 'didn’t': 'Va <b>needn’t have</b>.' }, frase: 'I needn’t have taken an umbrella.', porque: '<b>Needn’t have</b>.' },
    { id: 'n6', punto: 'need', tipo: 'elegir', es: '¿Cuál suele indicar que NO lo hice?', q: '', ops: ['didn’t need to', 'needn’t have', 'should have'], ok: ['didn’t need to'], frase: 'I didn’t need to cook.', porque: 'No hacía falta, y no lo hice.' },

    { id: 'c1', punto: 'could', tipo: 'elegir', es: 'Podríamos haber ganado el partido.', q: 'We ___ won the match.', ops: ['could have', 'could', 'can have'], ok: ['could have'], frase: 'We could have won the match.', porque: 'Posibilidad que no pasó.' },
    { id: 'c2', punto: 'could', tipo: 'escribir', es: '¡Me podrías haber llamado!', q: 'You could have ___ me!', ok: ['called', 'phoned', 'rung'], errs: { call: 'Va el participio: <b>called</b>.', calling: 'Va el participio: <b>called</b>.' }, frase: 'You could have called me!', porque: 'Reproche.' },
    { id: 'c3', punto: 'could', tipo: 'ordenar', es: 'Podría haber sido peor.', ok: ['It could have been worse.'], frase: 'It could have been worse.', porque: '<b>Could have been</b>.' },
    { id: 'c4', punto: 'could', tipo: 'elegir', es: '¡Me podrías haber avisado!', q: '', ops: ['You could have warned me!', 'You could warned me!', 'You can have warned me!'], ok: ['You could have warned me!'], frase: 'You could have warned me!', porque: '<b>Could have</b> + participio.' },
    { id: 'c5', punto: 'could', tipo: 'escribir', es: 'Podría haber aprobado si hubiera estudiado.', q: 'I could ___ passed if I had studied.', ok: ['have'], errs: { had: 'Va <b>could have</b>.', of: 'Se escribe <b>have</b>.' }, frase: 'I could have passed if I had studied.', porque: '<b>Could have passed</b>.' },
    { id: 'c6', punto: 'could', tipo: 'elegir', es: 'En «We could have won», ¿ganaron?', q: '', ops: ['No', 'Sí', 'Seguro que sí'], ok: ['No'], frase: 'We could have won.', porque: 'Era posible, pero no pasó.' },

    { id: 'm1', punto: 'might', tipo: 'elegir', es: 'Puede que haya perdido el colectivo.', q: 'She ___ missed the bus.', ops: ['may have', 'should have', 'may'], ok: ['may have'], frase: 'She may have missed the bus.', porque: 'Suposición: <b>may have</b>.' },
    { id: 'm2', punto: 'might', tipo: 'escribir', es: 'Quizá se olvidaron.', q: 'They ___ have forgotten.', ok: ['might', 'may', 'could'], errs: { should: '<b>Should</b> es crítica; para suponer, <b>might</b>.', must: '<b>Must</b> es «seguro que»; acá es «quizá».' }, frase: 'They might have forgotten.', porque: '<b>Might have</b>.' },
    { id: 'm3', punto: 'might', tipo: 'ordenar', es: '¡Me podrías haber dicho! (como queja)', ok: ['You might have told me!'], frase: 'You might have told me!', porque: '<b>Might have</b> como queja.' },
    { id: 'm4', punto: 'might', tipo: 'elegir', es: 'Quizá se quedó dormido.', q: '', ops: ['He might have overslept.', 'He might overslept.', 'He should have overslept.'], ok: ['He might have overslept.'], frase: 'He might have overslept.', porque: 'Suposición sobre el pasado.' },
    { id: 'm5', punto: 'might', tipo: 'escribir', es: 'Puede que haya dejado las llaves en el auto.', q: 'I may have ___ the keys in the car.', ok: ['left'], errs: { leave: 'Va el participio: <b>left</b>.', leaved: '<b>Leave</b> es irregular: <b>left</b>.' }, frase: 'I may have left the keys in the car.', porque: '<b>May have left</b>.' },
    { id: 'm6', punto: 'might', tipo: 'elegir', es: '¿Qué expresa «may have» + participio?', q: '', ops: ['una suposición sobre el pasado', 'una obligación', 'un plan futuro'], ok: ['una suposición sobre el pasado'], frase: 'She may have missed the bus.', porque: '«Puede que haya…».' },

    { id: 'o1', punto: 'would', tipo: 'elegir', es: 'Habría ayudado, pero nadie me pidió.', q: 'I ___ helped, but nobody asked.', ops: ['would have', 'would', 'will have'], ok: ['would have'], frase: 'I would have helped, but nobody asked.', porque: 'Lo que habría pasado.' },
    { id: 'o2', punto: 'would', tipo: 'escribir', es: 'Me habría gustado ir a la fiesta.', q: 'I would have ___ to go to the party.', ok: ['liked', 'loved'], errs: { like: 'Va el participio: <b>liked</b>.', liking: 'Va el participio: <b>liked</b>.' }, frase: 'I would have liked to go to the party.', porque: 'Deseo que no se cumplió.' },
    { id: 'o3', punto: 'would', tipo: 'ordenar', es: 'Habría venido, pero estaba enferma.', ok: ['She would have come, but she was ill.'], frase: 'She would have come, but she was ill.', porque: '<b>Would have come</b>.' },
    { id: 'o4', punto: 'would', tipo: 'elegir', es: 'Me habría gustado conocerla.', q: '', ops: ['I would have liked to meet her.', 'I would liked to meet her.', 'I should have liked meet her.'], ok: ['I would have liked to meet her.'], frase: 'I would have liked to meet her.', porque: '<b>Would have liked</b>.' },
    { id: 'o5', punto: 'would', tipo: 'escribir', es: 'Lo habría comprado, pero era muy caro.', q: 'I would have ___ it, but it was too expensive.', ok: ['bought'], errs: { buy: 'Va el participio: <b>bought</b>.', buyed: '<b>Buy</b> es irregular: <b>bought</b>.' }, frase: 'I would have bought it, but it was too expensive.', porque: '<b>Would have bought</b>.' },
    { id: 'o6', punto: 'would', tipo: 'elegir', es: '¿Qué suele seguir a «I would have helped»?', q: '', ops: ['but y la razón por la que no pasó', 'una orden', 'una pregunta'], ok: ['but y la razón por la que no pasó'], frase: 'I would have helped, but nobody asked.', porque: 'La condición queda implícita.' },

    { id: 'f1', punto: 'forma', tipo: 'elegir', es: 'Me lo tendrías que haber dicho. ¿Cuál está bien escrita?', q: '', ops: ['You should have told me.', 'You should of told me.', 'You should had told me.'], ok: ['You should have told me.'], frase: 'You should have told me.', porque: 'Siempre <b>have</b>.' },
    { id: 'f2', punto: 'forma', tipo: 'escribir', es: 'La carta tendría que haberse enviado ayer.', q: 'The letter should have ___ sent yesterday.', ok: ['been'], errs: { be: 'Después de <b>have</b>: <b>been</b>.', being: 'Va <b>been</b>.' }, frase: 'The letter should have been sent yesterday.', porque: 'Pasiva: <b>have been</b> + participio.' },
    { id: 'f3', punto: 'forma', tipo: 'ordenar', es: 'Seguro que ya se fue.', ok: ['She must have left already.'], frase: 'She must have left already.', porque: '<b>Must have</b> = seguro que.' },
    { id: 'f4', punto: 'forma', tipo: 'elegir', es: 'Tendrías que haber estado prestando atención.', q: '', ops: ['You should have been listening.', 'You should have listening.', 'You should been listening.'], ok: ['You should have been listening.'], frase: 'You should have been listening.', porque: 'Continuo: <b>have been</b> + -ing.' },
    { id: 'f5', punto: 'forma', tipo: 'escribir', es: '¡Me lo tendrías que haber dicho! (crítica)', q: 'You ___ have told me!', ok: ['should', 'ought to'], errs: { must: '<b>Must have</b> es «seguro que»; para criticar, <b>should</b>.' }, frase: 'You should have told me!', porque: 'Crítica: <b>should</b>.' },
    { id: 'f6', punto: 'forma', tipo: 'elegir', es: '¿Qué significa «She must have left»?', q: '', ops: ['Seguro que se fue.', 'Tendría que haberse ido.', 'Quizá se fue.'], ok: ['Seguro que se fue.'], frase: 'She must have left.', porque: '<b>Must have</b>: deducción segura.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá algo que tendrías que haber hecho distinto.', modelo: 'I should have saved more money last year.', trad: 'Tendría que haber ahorrado más plata el año pasado.', mirar: ['Should have + participio.'] },
    { id: 'w2', es: 'Contá algo que hiciste y no hacía falta.', modelo: 'I needn’t have printed the tickets: they were on my phone.', trad: 'No hacía falta que imprimiera las entradas: las tenía en el celular.', mirar: ['Needn’t have + participio.'] },
    { id: 'w3', es: 'Contá algo que te habría gustado hacer.', modelo: 'I would have liked to travel more when I was younger.', trad: 'Me habría gustado viajar más cuando era más joven.', mirar: ['Would have liked to.'] },
  ],
  pron: `a:a all:ol already:olrédi an:an asked:askt at:at been:bin booked:bukt bought:bot brought:brot bus:bas but:bat cake:kéik called:cold car:car closed:clóusd come:cam cook:cuk cooked:kukt could:kud dad:dad didn't:dídent earlier:érlier
eaten:íiten eight:éit everyone:évriuan expensive:ikspénsiv finished:fínisht food:fud for:for forgotten:forgóten go:góu guessed:gest had:jad have:jav he:ji helped:jelpt her:jer him:jim i:ái i'd:áid if:if ill:il in:in it:it keys:kíis
last:last left:left letter:léter liked:láikt listening:lísening look:luk match:mach may:méi me:mi meet:míit message:mésich might:máit milk:milk missed:mist money:máni more:mor much:mach mum:mam must:mast my:mái need:níid needn't:níident
nobody:nóubodi on:on ought:óot out:áut overslept:ouverslépt party:párti passed:past phone:fóun plenty:plénti printed:príntid report:ripórt saved:séivd sent:sent she:shi shop:shop should:shud shouldn't:shúdent shouted:sháutid so:sóu
started:stártid studied:stádid surprised:serpráisd taken:téiken texted:tékstid the:de they:déi tickets:tíkets to:tu told:tóuld too:tu travel:trável umbrella:ambréla warned:uórnd was:uós we:ui well:uél went:uént were:uér when:uén with:uid
won:uán worried:uórid worse:uérs would:uud year:íer yesterday:iésterdei you:iu younger:iánguer`,
};
