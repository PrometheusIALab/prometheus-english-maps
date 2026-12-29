// Clase «some, any, much, many». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A2-08 (oskarko, CC BY 4.0).
export default {
  id: 'A2-08',
  titulo: 'Some, any, much, many: cantidades', corto: 'some, any, much, many',
  bajada: 'Vas a poder decir cuánto hay de algo y preguntar cuántos o cuánto.',
  centro: { en: 'There isn’t much time, but there are a lot of ideas.', es: 'No hay mucho tiempo, pero hay muchas ideas.', texto: 'Todo depende de si la cosa se puede contar: <b>two apples</b> sí, <b>two waters</b> no. Con eso se elige entre <b>many</b> y <b>much</b>, <b>a few</b> y <b>a little</b>.' },
  ramas: [
    {
      punto: 'contar', titulo: 'Se cuenta o no', resumen: 'Apples, water',
      texto: ['Las cosas contables tienen plural y en singular llevan <b>a</b> o <b>an</b>: <b>an apple</b>, <b>two apples</b>. Son casi todos los objetos, personas y animales.', 'Las incontables no tienen plural ni llevan <b>a</b>, y el verbo va en singular: <b>water</b>, <b>milk</b>, <b>bread</b>, <b>money</b>, <b>information</b>, <b>advice</b>. «Un pan» se dice <b>a loaf of bread</b>.'],
      cabezas: ['Contable', 'Incontable', 'Español'],
      tabla: [['an apple', 'water', 'manzana, agua'], ['a coin', 'money', 'moneda, plata'], ['a chair', 'furniture', 'silla, muebles'], ['a job', 'work', 'empleo, trabajo']],
      frases: [['Water is very important.', 'El agua es muy importante.'], ['I need some information.', 'Necesito información.'], ['There are two chairs here.', 'Acá hay dos sillas.']],
      error: ['I need an information.', 'I need some information.'],
      guiada: { es: 'La plata no es todo.', q: 'Money ___ everything.', frase: 'Money isn’t everything.', ok: 'isn’t', ops: { 'aren’t': '<b>Money</b> es incontable: el verbo va en singular.', 'isn’t': 'Incontable, verbo en singular: <b>isn’t</b>.', 'don’t': 'Con <b>money</b> y «ser» va <b>isn’t</b>.' } },
    },
    {
      punto: 'someany', titulo: 'Some o any', resumen: 'Algo, nada',
      texto: ['<b>Some</b> y <b>any</b> son «algo de» o «algunos». Van con plurales e incontables. <b>Some</b> va en las afirmaciones y <b>any</b> en las negaciones y las preguntas.', 'Para ofrecer o pedir algo se usa <b>some</b> aunque sea pregunta: <b>Would you like some coffee?</b>, <b>Can I have some water?</b>'],
      frases: [['I bought some bread.', 'Compré pan.'], ['There isn’t any milk.', 'No hay leche.'], ['Do you have any questions?', '¿Tenés alguna pregunta?']],
      error: ['There isn’t some milk.', 'There isn’t any milk.'],
      guiada: { es: '¿Querés café?', q: 'Would you like ___ coffee?', frase: 'Would you like some coffee?', ok: 'some', ops: { any: 'Es un ofrecimiento: se usa <b>some</b> aunque sea pregunta.', some: 'Para ofrecer va <b>some</b>.', many: '<b>Many</b> va con plurales. Para ofrecer va <b>some</b>.' } },
    },
    {
      punto: 'muchmany', titulo: 'Much o many', resumen: 'Mucho, muchos',
      texto: ['<b>Many</b> va con plurales que se cuentan: <b>many friends</b>, <b>many emails</b>. <b>Much</b> va con lo que no se cuenta: <b>much time</b>, <b>much money</b>.', 'Se usan sobre todo en negaciones y preguntas: <b>I don’t have much time</b>, <b>Are there many people?</b>'],
      cabezas: ['Many +', 'Much +', 'Español'],
      tabla: [['friends', 'time', 'amigos, tiempo'], ['emails', 'work', 'mails, trabajo'], ['people', 'money', 'gente, plata']],
      frases: [['I don’t have much time.', 'No tengo mucho tiempo.'], ['Are there many people?', '¿Hay mucha gente?'], ['He doesn’t eat many vegetables.', 'No come muchas verduras.']],
      error: ['I don’t have many money.', 'I don’t have much money.'],
      guiada: { es: 'No recibí muchos mails.', q: 'I didn’t get ___ emails.', frase: 'I didn’t get many emails.', ok: 'many', ops: { much: '<b>Emails</b> se cuentan: <b>many</b>.', many: 'Plural que se cuenta: <b>many</b>.', 'a lot': 'Falta <b>of</b>: <b>a lot of</b>. Acá practicamos <b>many</b>.' } },
    },
    {
      punto: 'alot', titulo: 'A lot of', resumen: 'Sirve para todo',
      texto: ['<b>A lot of</b> (o <b>lots of</b>) es «mucho» o «muchos», y sirve con todo: <b>a lot of friends</b>, <b>a lot of work</b>.', 'En las afirmaciones es lo más natural: <b>I have a lot of work</b>. <b>I have much work</b> suena raro.'],
      frases: [['I have a lot of work today.', 'Hoy tengo mucho trabajo.'], ['There are lots of people in the park.', 'Hay mucha gente en el parque.'], ['We eat a lot of fruit.', 'Comemos mucha fruta.']],
      error: ['I have much work.', 'I have a lot of work.'],
      guiada: { es: 'Tiene muchos amigos.', q: 'She has ___ friends.', frase: 'She has a lot of friends.', ok: 'a lot of', ops: { 'a lot': 'Falta <b>of</b>: <b>a lot of friends</b>.', 'a lot of': 'En una afirmación, <b>a lot of</b> es lo más natural.', much: '<b>Friends</b> se cuentan, y en una afirmación va <b>a lot of</b>.' } },
    },
    {
      punto: 'how', titulo: '¿Cuántos? ¿Cuánto?', resumen: 'How many, how much',
      texto: ['«¿Cuántos?» es <b>How many</b>, con plurales que se cuentan: <b>How many brothers do you have?</b>', '«¿Cuánto?» es <b>How much</b>, con lo que no se cuenta: <b>How much water do you drink?</b> Para el precio también: <b>How much is it?</b>'],
      frases: [['How many people are there?', '¿Cuántas personas hay?'], ['How much milk is there?', '¿Cuánta leche hay?'], ['How much is it?', '¿Cuánto sale?']],
      error: ['How much chairs are there?', 'How many chairs are there?'],
      guiada: { es: '¿Cuánta plata tenés?', q: '___ money do you have?', frase: 'How much money do you have?', ok: 'How much', ops: { 'How many': '<b>Money</b> no se cuenta: <b>How much</b>.', 'How much': 'Incontable: <b>How much</b>.', 'How lot': 'No existe. Va <b>How much</b>.' } },
    },
    {
      punto: 'poco', titulo: 'Un poco, unos pocos', resumen: 'A few, a little',
      texto: ['Para una cantidad chica: <b>a few</b> (unos pocos) con lo que se cuenta, y <b>a little</b> (un poco) con lo que no.', '<b>A few minutes</b>, <b>a few friends</b>; <b>a little sugar</b>, <b>a little time</b>.'],
      cabezas: ['A few +', 'A little +', 'Español'],
      tabla: [['minutes', 'time', 'minutos, tiempo'], ['friends', 'help', 'amigos, ayuda'], ['eggs', 'sugar', 'huevos, azúcar']],
      frases: [['Wait a few minutes, please.', 'Esperá unos minutos, por favor.'], ['Can I have a little sugar?', '¿Me das un poco de azúcar?'], ['I have a few questions.', 'Tengo unas preguntas.']],
      error: ['a little friends', 'a few friends'],
      guiada: { es: 'Necesito un poco de ayuda.', q: 'I need ___ help.', frase: 'I need a little help.', ok: 'a little', ops: { 'a few': '<b>Help</b> no se cuenta: <b>a little</b>.', 'a little': 'Incontable: <b>a little</b>.', 'a bit': 'Falta <b>of</b>: <b>a bit of help</b>. Acá practicamos <b>a little</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Las compras para el asado', texto: 'Marcos y Lu revisan la heladera antes de ir al súper.',
    lineas: [
      ['Marcos', 'Is there any ice in the freezer?', '¿Hay hielo en el freezer?', 'someany'],
      ['Lu', 'No, and there isn’t much bread.', 'No, y no hay mucho pan.', 'muchmany'],
      ['Marcos', 'How many people are coming?', '¿Cuántas personas vienen?', 'how'],
      ['Lu', 'A lot of people. My cousins, my friends…', 'Mucha gente. Mis primos, mis amigos…', 'alot'],
      ['Marcos', 'Then we need a lot of meat and a few bottles of water.', 'Entonces necesitamos mucha carne y unas botellas de agua.', 'poco'],
      ['Lu', 'Water isn’t a problem. Money is!', 'El agua no es problema. ¡La plata sí!', 'contar'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'c1', punto: 'contar', tipo: 'elegir', es: '¿Cuál es incontable?', q: '', ops: ['milk', 'egg', 'chair'], ok: ['milk'], frase: 'milk', porque: '<b>Two milks</b> suena mal: no se cuenta.' },
    { id: 'c2', punto: 'contar', tipo: 'escribir', es: 'El agua está fría.', q: 'The water ___ cold.', ok: ['is'], errs: { are: '<b>Water</b> no se cuenta: el verbo va en singular.', 'it’s': 'Sobra <b>it</b>: <b>The water is cold</b>.' }, frase: 'The water is cold.', porque: 'Incontable: verbo en singular.' },
    { id: 'c3', punto: 'contar', tipo: 'ordenar', es: 'Necesito información.', ok: ['I need some information.'], frase: 'I need some information.', porque: '<b>Information</b> no lleva <b>an</b> ni -s.' },
    { id: 'c4', punto: 'contar', tipo: 'elegir', es: 'Compré un pan.', q: 'I bought ___.', ops: ['a loaf of bread', 'a bread', 'one bread'], ok: ['a loaf of bread'], frase: 'I bought a loaf of bread.', porque: '<b>Bread</b> no se cuenta: «un pan» es <b>a loaf of bread</b>.' },
    { id: 'c5', punto: 'contar', tipo: 'escribir', es: 'Me dio un consejo. Completá sin «a».', q: 'He gave me some ___.', ok: ['advice'], errs: { advices: '<b>Advice</b> no se cuenta: no lleva -s.', advise: '<b>Advise</b>, con s, es el verbo «aconsejar». El consejo es <b>advice</b>.', consejo: 'En inglés es <b>advice</b>.' }, frase: 'He gave me some advice.', porque: '<b>Advice</b> es incontable: <b>some advice</b>.' },
    { id: 'c6', punto: 'contar', tipo: 'elegir', es: '¿Cuál está bien?', q: '', ops: ['The furniture is new.', 'The furnitures are new.', 'A furniture is new.'], ok: ['The furniture is new.'], frase: 'The furniture is new.', porque: '<b>Furniture</b> es incontable: sin -s y con verbo en singular.' },

    { id: 's1', punto: 'someany', tipo: 'elegir', es: 'Compré pan.', q: 'I bought ___ bread.', ops: ['some', 'any', 'a'], ok: ['some'], frase: 'I bought some bread.', porque: 'En una afirmación va <b>some</b>.' },
    { id: 's2', punto: 'someany', tipo: 'escribir', es: 'No hay leche.', q: 'There isn’t ___ milk.', ok: ['any'], errs: { some: 'En una negación va <b>any</b>.', no: 'Ya hay <b>isn’t</b>: va <b>any</b>.', much: '<b>Much</b> es «mucha». «Nada de» es <b>any</b>.' }, frase: 'There isn’t any milk.', porque: 'En una negación va <b>any</b>.' },
    { id: 's3', punto: 'someany', tipo: 'ordenar', es: '¿Tenés alguna pregunta?', ok: ['Do you have any questions?'], frase: 'Do you have any questions?', porque: 'En una pregunta va <b>any</b>.' },
    { id: 's4', punto: 'someany', tipo: 'elegir', es: '¿Me das agua?', q: 'Can I have ___ water?', ops: ['some', 'any', 'many'], ok: ['some'], frase: 'Can I have some water?', porque: 'Para pedir algo va <b>some</b>.' },
    { id: 's5', punto: 'someany', tipo: 'escribir', es: '¿Hay manzanas?', q: 'Are there ___ apples?', ok: ['any'], errs: { some: 'En una pregunta común va <b>any</b>.', much: '<b>Apples</b> se cuentan, y acá va <b>any</b>.' }, frase: 'Are there any apples?', porque: 'Pregunta: <b>any</b>.' },
    { id: 's6', punto: 'someany', tipo: 'elegir', es: 'No tengo hermanos.', q: '', ops: ['I don’t have any brothers.', 'I don’t have some brothers.', 'I have any brothers.'], ok: ['I don’t have any brothers.'], frase: 'I don’t have any brothers.', porque: 'Negación: <b>any</b>.' },

    { id: 'm1', punto: 'muchmany', tipo: 'elegir', es: 'No tengo mucho tiempo.', q: 'I don’t have ___ time.', ops: ['much', 'many', 'a few'], ok: ['much'], frase: 'I don’t have much time.', porque: '<b>Time</b> no se cuenta: <b>much</b>.' },
    { id: 'm2', punto: 'muchmany', tipo: 'escribir', es: '¿Hay muchos chicos en tu clase?', q: 'Are there ___ children in your class?', ok: ['many', 'a lot of', 'lots of'], errs: { much: '<b>Children</b> se cuentan: <b>many</b>.', 'a lot': 'Falta <b>of</b>.' }, frase: 'Are there many children in your class?', porque: 'Plural que se cuenta: <b>many</b>.' },
    { id: 'm3', punto: 'muchmany', tipo: 'ordenar', es: 'No come muchas verduras.', ok: ['He doesn’t eat many vegetables.'], frase: 'He doesn’t eat many vegetables.', porque: '<b>Vegetables</b> se cuentan: <b>many</b>.' },
    { id: 'm4', punto: 'muchmany', tipo: 'elegir', es: '¿Tomás mucho café?', q: 'Do you drink ___ coffee?', ops: ['much', 'many', 'a few'], ok: ['much'], frase: 'Do you drink much coffee?', porque: '<b>Coffee</b> no se cuenta: <b>much</b>.' },
    { id: 'm5', punto: 'muchmany', tipo: 'escribir', es: 'No hay mucha plata.', q: 'There isn’t ___ money.', ok: ['much'], errs: { many: '<b>Money</b> no se cuenta: <b>much</b>.', any: 'Se entiende «nada de plata». «Mucha» es <b>much</b>.' }, casi: { 'a lot of': 'También es correcto. Acá practicamos <b>much</b>.' }, frase: 'There isn’t much money.', porque: 'Incontable: <b>much</b>.' },
    { id: 'm6', punto: 'muchmany', tipo: 'elegir', es: '¿Cuál está mal?', q: '', ops: ['many money', 'many emails', 'much time'], ok: ['many money'], frase: 'much money', porque: '<b>Money</b> no se cuenta: <b>much money</b>.' },

    { id: 'l1', punto: 'alot', tipo: 'elegir', es: 'Hoy tengo mucho trabajo.', q: 'I have ___ work today.', ops: ['a lot of', 'many', 'a lot'], ok: ['a lot of'], frase: 'I have a lot of work today.', porque: 'En una afirmación, <b>a lot of</b>.' },
    { id: 'l2', punto: 'alot', tipo: 'escribir', es: 'Hay mucha gente en el parque.', q: 'There are ___ people in the park.', ok: ['a lot of', 'lots of', 'many'], errs: { 'a lot': 'Falta <b>of</b>: <b>a lot of</b>.', much: '<b>People</b> se cuentan: <b>a lot of</b> o <b>many</b>.', 'lot of': 'Falta <b>a</b>: <b>a lot of</b>.' }, frase: 'There are a lot of people in the park.', porque: '<b>A lot of</b> sirve con todo.' },
    { id: 'l3', punto: 'alot', tipo: 'ordenar', es: 'Comemos mucha fruta.', ok: ['We eat a lot of fruit.'], frase: 'We eat a lot of fruit.', porque: '<b>A lot of</b> antes de <b>fruit</b>.' },
    { id: 'l4', punto: 'alot', tipo: 'elegir', es: 'Ella tiene muchos amigos.', q: '', ops: ['She has a lot of friends.', 'She has a lot friends.', 'She has much friends.'], ok: ['She has a lot of friends.'], frase: 'She has a lot of friends.', porque: 'Con <b>of</b>: <b>a lot of friends</b>.' },
    { id: 'l5', punto: 'alot', tipo: 'escribir', es: 'Tomo mucha agua.', q: 'I drink ___ water.', ok: ['a lot of', 'lots of'], errs: { 'a lot': 'Falta <b>of</b>.', many: '<b>Water</b> no se cuenta.' }, casi: { much: 'En una afirmación suena raro. Lo natural es <b>a lot of</b>.' }, frase: 'I drink a lot of water.', porque: 'Afirmación: <b>a lot of</b>.' },
    { id: 'l6', punto: 'alot', tipo: 'elegir', es: '¿Qué es lo mismo que «a lot of»?', q: '', ops: ['lots of', 'a lots', 'lot'], ok: ['lots of'], frase: 'lots of', porque: '<b>Lots of</b> quiere decir lo mismo.' },

    { id: 'h1', punto: 'how', tipo: 'elegir', es: '¿Cuántas personas hay?', q: '___ people are there?', ops: ['How many', 'How much', 'How lot'], ok: ['How many'], frase: 'How many people are there?', porque: '<b>People</b> se cuentan: <b>How many</b>.' },
    { id: 'h2', punto: 'how', tipo: 'escribir', es: '¿Cuánta leche hay?', q: '___ milk is there?', ok: ['How much'], errs: { 'How many': '<b>Milk</b> no se cuenta: <b>How much</b>.', 'What much': 'Va <b>How much</b>.' }, frase: 'How much milk is there?', porque: 'Incontable: <b>How much</b>.' },
    { id: 'h3', punto: 'how', tipo: 'ordenar', es: '¿Cuánto sale?', ok: ['How much is it?'], frase: 'How much is it?', porque: 'El precio se pregunta con <b>How much</b>.' },
    { id: 'h4', punto: 'how', tipo: 'elegir', es: '¿Cuántos hermanos tenés?', q: '', ops: ['How many brothers do you have?', 'How much brothers do you have?', 'How many brothers you have?'], ok: ['How many brothers do you have?'], frase: 'How many brothers do you have?', porque: '<b>How many</b> y la pregunta con <b>do</b>.' },
    { id: 'h5', punto: 'how', tipo: 'escribir', es: '¿Cuántos mails mandaste?', q: 'How ___ emails did you send?', ok: ['many'], errs: { much: '<b>Emails</b> se cuentan: <b>many</b>.', lot: 'Va <b>How many</b>.' }, frase: 'How many emails did you send?', porque: 'Se cuentan: <b>many</b>.' },
    { id: 'h6', punto: 'how', tipo: 'elegir', es: '¿Cuánto tiempo tenemos?', q: 'How ___ time do we have?', ops: ['much', 'many', 'long'], ok: ['much'], frase: 'How much time do we have?', porque: '<b>Time</b> no se cuenta: <b>much</b>.' },

    { id: 'p1', punto: 'poco', tipo: 'elegir', es: 'Esperá unos minutos.', q: 'Wait ___ minutes.', ops: ['a few', 'a little', 'much'], ok: ['a few'], frase: 'Wait a few minutes.', porque: '<b>Minutes</b> se cuentan: <b>a few</b>.' },
    { id: 'p2', punto: 'poco', tipo: 'escribir', es: '¿Me das un poco de azúcar?', q: 'Can I have ___ sugar?', ok: ['a little', 'some', 'a bit of'], errs: { 'a few': '<b>Sugar</b> no se cuenta: <b>a little</b>.', little: 'Con <b>a</b> es «un poco»: <b>a little</b>.' }, frase: 'Can I have a little sugar?', porque: 'Incontable: <b>a little</b>.' },
    { id: 'p3', punto: 'poco', tipo: 'ordenar', es: 'Tengo unas preguntas.', ok: ['I have a few questions.'], frase: 'I have a few questions.', porque: '<b>Questions</b> se cuentan: <b>a few</b>.' },
    { id: 'p4', punto: 'poco', tipo: 'elegir', es: 'Necesito un poco de tiempo.', q: 'I need ___ time.', ops: ['a little', 'a few', 'many'], ok: ['a little'], frase: 'I need a little time.', porque: '<b>Time</b> no se cuenta: <b>a little</b>.' },
    { id: 'p5', punto: 'poco', tipo: 'escribir', es: 'Invité a unos amigos.', q: 'I invited ___ friends.', ok: ['a few', 'some'], errs: { 'a little': '<b>Friends</b> se cuentan: <b>a few</b>.', few: 'Con <b>a</b> es «unos pocos»: <b>a few</b>.' }, frase: 'I invited a few friends.', porque: 'Se cuentan: <b>a few</b>.' },
    { id: 'p6', punto: 'poco', tipo: 'elegir', es: '¿Cómo se dice «unos huevos»?', q: '', ops: ['a few eggs', 'a little eggs', 'a few milk'], ok: ['a few eggs'], frase: 'a few eggs', porque: '<b>Eggs</b> se cuentan: <b>a few</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá qué hay y qué no hay en tu heladera.', modelo: 'There is some cheese and a lot of fruit, but there isn’t any milk.', trad: 'Hay queso y mucha fruta, pero no hay leche.', mirar: ['Some en la afirmación, any en la negación.'] },
    { id: 'w2', es: 'Escribí dos preguntas con how many y how much.', modelo: 'How many people work here? How much coffee do you drink?', trad: '¿Cuántas personas trabajan acá? ¿Cuánto café tomás?', mirar: ['Many con lo que se cuenta.', 'Much con lo que no.'] },
    { id: 'w3', es: 'Contá tu semana con a lot of, a few y a little.', modelo: 'I have a lot of work this week, a few meetings and a little free time.', trad: 'Esta semana tengo mucho trabajo, unas reuniones y un poco de tiempo libre.', mirar: ['A few con plurales.', 'A little con lo que no se cuenta.'] },
  ],
  pron: `a:a advice:adváis an:an and:and any:éni apple:ápol apples:ápols are:ar bottles:bótols bought:bot bread:bred brothers:bráders but:bat can:can chair:cher chairs:chers cheese:chíis children:chíldren class:clas coffee:cófi coin:kóin cold:cóuld
coming:káming cousins:kásins did:did didn't:dídent do:du doesn't:dásnt don't:dóunt drink:drink eat:íit eggs:egs emails:íimeils everything:évrizing few:fiu free:frii freezer:fríiser friends:frends fruit:frut furniture:férnicher gave:guéiv
get:guet has:jas have:jav he:ji help:jelp here:jíer how:jáu i:ái ice:áis ideas:aidías important:impórtant in:in information:informéishon invited:inváitid is:is isn't:íssent it:it job:dyab like:láik little:lítol loaf:lóuf lot:lot lots:lots
many:méni me:mi meat:míit meetings:míitings milk:milk minutes:mínits money:máni much:mach my:mái need:níid new:niu no:nóu of:ov park:park people:píipol please:plíis problem:práblem questions:kuéschons send:send she:shi some:sam sugar:shúgar
the:de then:den there:der this:dis time:táim today:tudéi two:tu vegetables:védyitabols very:véri wait:uéit water:uóter we:ui week:uíik work:uérk would:uud you:iu your:ior`,
};
