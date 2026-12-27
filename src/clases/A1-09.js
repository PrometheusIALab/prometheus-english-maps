// Clase «this, that, these, those». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A1-09 (oskarko, CC BY 4.0).
export default {
  id: 'A1-09',
  titulo: 'This, that: este y ese', corto: 'this, that',
  bajada: 'Vas a poder señalar cosas, presentar personas y preguntar qué es algo.',
  centro: { en: 'this, that, these, those', es: 'este, ese, estos, esos', texto: 'Para elegir, hacete dos preguntas: ¿está <b>cerca o lejos</b>? ¿Es <b>uno o más de uno</b>? No importa si es masculino o femenino.' },
  ramas: [
    {
      punto: 'this', titulo: 'This: este, esta, esto', resumen: 'Una cosa, cerca',
      texto: ['<b>This</b> señala una sola cosa que está cerca tuyo. Puede ir pegado a la cosa, <b>this</b> car, o con el verbo: <b>this is</b> my car.', 'También sirve para presentar a alguien, <b>this is</b> my sister, y para decir quién habla por teléfono: hello, <b>this is</b> Ana.'],
      frases: [['This is my desk.', 'Este es mi escritorio.'], ['This coffee is cold.', 'Este café está frío.'], ['This is my friend Leo.', 'Este es mi amigo Leo.']],
      error: ['This my brother.', 'This is my brother.'],
      guiada: { es: 'Esta es mi oficina.', q: '___ is my office.', frase: 'This is my office.', ok: 'This', ops: { This: 'Es una sola y está cerca: <b>this</b>.', These: '<b>These</b> es para más de una. Acá es una: <b>this</b>.', That: '<b>That</b> es «esa», más lejos. «Esta» es <b>this</b>.' } },
    },
    {
      punto: 'that', titulo: 'That: ese y aquel', resumen: 'Una cosa, más lejos',
      texto: ['<b>That</b> señala una sola cosa que no está cerca tuyo. En español distinguimos «ese» y «aquel»; en inglés los dos son <b>that</b>.', 'Con el verbo se acorta mucho al hablar: that is pasa a ser <b>that’s</b>. En cambio, <b>this is</b> no se acorta.'],
      frases: [['That’s my house.', 'Esa es mi casa.'], ['That hotel is very good.', 'Ese hotel es muy bueno.'], ['That woman is my boss.', 'Aquella mujer es mi jefa.']],
      error: ['That my car.', 'That’s my car.'],
      guiada: { es: 'Ese restaurante es nuevo.', q: '___ restaurant is new.', frase: 'That restaurant is new.', ok: 'That', ops: { This: '<b>This</b> es «este», cerca. «Ese» es <b>that</b>.', That: 'Es uno solo y no está cerca: <b>that</b>.', Those: '<b>Those</b> es para más de uno. Acá es uno: <b>that</b>.' } },
    },
    {
      punto: 'these', titulo: 'These: estos, estas', resumen: 'Más de uno, cerca',
      texto: ['<b>These</b> es el plural de <b>this</b>. Cuando hay más de uno, cambia todo junto: <b>this</b> book <b>is</b>, <b>these</b> book<b>s</b> <b>are</b>.', 'Al hablar, fijate en el largo: <b>this</b> es corto y <b>these</b> tiene una i larga.'],
      frases: [['These are my children.', 'Estos son mis hijos.'], ['These shoes are new.', 'Estos zapatos son nuevos.'], ['I like these chairs.', 'Me gustan estas sillas.']],
      error: ['This are my books.', 'These are my books.'],
      guiada: { es: 'Estas cajas son grandes.', q: '___ boxes are big.', frase: 'These boxes are big.', ok: 'These', ops: { This: '<b>Boxes</b> es más de una: va <b>these</b>.', These: 'Son varias y están cerca: <b>these</b>.', Those: '<b>Those</b> es «esas». «Estas» es <b>these</b>.' } },
    },
    {
      punto: 'those', titulo: 'Those: esos, aquellos', resumen: 'Más de uno, más lejos',
      texto: ['<b>Those</b> es el plural de <b>that</b>. También va con <b>are</b> y con la palabra en plural: <b>those</b> car<b>s</b> <b>are</b> new.', 'Ya tenés las cuatro:'],
      cabezas: ['Cerca', 'Lejos', 'Cuántos'],
      tabla: [['this', 'that', 'uno'], ['these', 'those', 'más de uno']],
      frases: [['Those are my keys.', 'Esas son mis llaves.'], ['Those people are doctors.', 'Esas personas son médicas.'], ['I need those boxes.', 'Necesito aquellas cajas.']],
      error: ['Those car are new.', 'Those cars are new.'],
      guiada: { es: 'Esos son mis amigos.', q: '___ are my friends.', frase: 'Those are my friends.', ok: 'Those', ops: { That: 'Son varios: <b>that</b> es para uno solo.', These: '<b>These</b> es «estos», cerca. «Esos» es <b>those</b>.', Those: 'Son varios y no están cerca: <b>those</b>.' } },
    },
    {
      punto: 'pregunta', titulo: 'Preguntar y responder', resumen: 'Is this…? Yes, it is.',
      texto: ['Para preguntar, <b>is</b> o <b>are</b> pasa adelante: <b>Is this</b> your bag? <b>Are those</b> your keys? Para saber qué es algo: <b>What’s this?</b>, o <b>What are these?</b> si son varios.', 'En la respuesta no se repite this ni those. Va <b>it</b> si es uno y <b>they</b> si son más: Yes, <b>it</b> is. No, <b>they</b> aren’t.'],
      frases: [['Is that your dog? Yes, it is.', '¿Ese es tu perro? Sí.'], ['Are these your glasses? No, they aren’t.', '¿Estos son tus lentes? No.'], ['What’s this? It’s a charger.', '¿Qué es esto? Es un cargador.']],
      error: ['Is this your pen? Yes, this is.', 'Is this your pen? Yes, it is.'],
      guiada: { es: '—¿Estas son tus llaves? —Sí.', q: 'Are these your keys? Yes, ___ are.', frase: 'Are these your keys? Yes, they are.', ok: 'they', ops: { these: 'En la respuesta no se repite <b>these</b>: va <b>they</b>.', they: 'Son varias: se responde con <b>they</b>.', it: '<b>It</b> es para una sola. Son varias: <b>they</b>.' } },
    },
    {
      punto: 'one', titulo: 'This one, that one', resumen: 'Elegir sin repetir la palabra',
      texto: ['Si ya se sabe de qué hablás, no hace falta repetirlo: <b>one</b> ocupa su lugar. <b>This one</b> es «este» y <b>that one</b>, «ese». También sirve para describir: <b>the red one</b>, «el rojo».', 'Si son varios, alcanza con <b>these</b> o <b>those</b>: I like <b>these</b>, me gustan estos.'],
      frases: [['Which bike do you want? That one.', '¿Qué bici querés? Esa.'], ['I don’t like this bag. I like the black one.', 'No me gusta este bolso. Me gusta el negro.'], ['I need a chair. This one is good.', 'Necesito una silla. Esta es buena.']],
      error: ['I want the red.', 'I want the red one.'],
      guiada: { es: '—¿Qué teléfono querés? —Este.', q: 'Which phone do you want? This ___.', frase: 'Which phone do you want? This one.', ok: 'one', ops: { one: '<b>One</b> ocupa el lugar de <b>phone</b>.', ones: '<b>Ones</b> es para varios. Es un solo teléfono: <b>one</b>.', it: 'Después de <b>this</b> no va <b>it</b>. Lo que reemplaza a <b>phone</b> es <b>one</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'El primer día', texto: 'Leo empieza en una oficina y Marta le muestra su lugar.',
    lineas: [
      ['Marta', 'This is your desk.', 'Este es tu escritorio.', 'this'],
      ['Leo', 'Great! Is that my computer?', '¡Buenísimo! ¿Esa es mi computadora?', 'pregunta'],
      ['Marta', 'No, it isn’t. That computer is very old.', 'No. Esa computadora es muy vieja.', 'that'],
      ['Leo', 'Do I need these keys?', '¿Necesito estas llaves?', 'these'],
      ['Marta', 'Yes, you do. And those books are for you.', 'Sí. Y esos libros son para vos.', 'those'],
      ['Leo', 'I need a chair. I like this one.', 'Necesito una silla. Me gusta esta.', 'one'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase)
  ejercicios: [
    { id: 't1', punto: 'this', tipo: 'elegir', es: 'Este es mi auto.', q: '___ is my car.', ops: ['This', 'These', 'That'], ok: ['This'], frase: 'This is my car.', porque: '«Este»: uno solo y cerca.' },
    { id: 't2', punto: 'this', tipo: 'escribir', es: 'Esta silla es nueva.', q: '___ chair is new.', ok: ['This'], errs: { that: '<b>That</b> es «esa». «Esta» es <b>this</b>.', these: '<b>These</b> es para varias. Es una silla: <b>this</b>.', 'this is': 'El verbo ya está en la frase. Acá va solo <b>this</b>.' }, frase: 'This chair is new.', porque: 'Una sola y cerca: <b>this</b>.' },
    { id: 't3', punto: 'this', tipo: 'elegir', es: 'Presentás a tu hermana: «Esta es mi hermana».', q: '___ my sister.', ops: ['This is', 'This', 'These are'], ok: ['This is'], frase: 'This is my sister.', porque: 'Para presentar a alguien va <b>this is</b>, con el verbo.' },
    { id: 't4', punto: 'this', tipo: 'ordenar', es: 'Este es mi amigo Carlos.', ok: ['This is my friend Carlos.'], frase: 'This is my friend Carlos.', porque: 'Para presentar: <b>this is</b> y después quién es.' },
    { id: 't5', punto: 'this', tipo: 'escribir', es: 'Necesito esta lapicera.', q: 'I need ___ pen.', ok: ['this'], errs: { that: '<b>That</b> es «esa». «Esta» es <b>this</b>.', these: '<b>These</b> es para varias. Es una: <b>this</b>.', the: '<b>The</b> es «la». Para señalar, <b>this</b>.' }, frase: 'I need this pen.', porque: 'Señalás una sola y cerca: <b>this</b>.' },
    { id: 't6', punto: 'this', tipo: 'elegir', es: 'Por teléfono: «Hola, habla Ana».', q: 'Hello, ___ Ana.', ops: ['this is', 'these are', 'this'], ok: ['this is'], frase: 'Hello, this is Ana.', porque: 'Por teléfono, para decir quién habla, va <b>this is</b>.' },

    { id: 'a1', punto: 'that', tipo: 'elegir', es: 'Esa casa es grande.', q: '___ house is big.', ops: ['That', 'This', 'Those'], ok: ['That'], frase: 'That house is big.', porque: '«Esa»: una sola y no tan cerca.' },
    { id: 'a2', punto: 'that', tipo: 'escribir', pide: 'Poné también el verbo', es: 'Ese es mi jefe.', q: '___ my boss.', ok: ['That’s', 'That is'], errs: { that: 'Falta el verbo: <b>that’s</b>.', 'this is': '<b>This</b> es «este». «Ese» es <b>that</b>.', 'those are': '<b>Those</b> es para varios. Es uno: <b>that’s</b>.' }, frase: 'That’s my boss.', porque: '<b>That’s</b> es la forma corta de <b>that is</b>.' },
    { id: 'a3', punto: 'that', tipo: 'elegir', es: 'Aquel hotel es viejo.', q: '___ hotel is old.', ops: ['That', 'This', 'These'], ok: ['That'], frase: 'That hotel is old.', porque: '«Ese» y «aquel» se dicen igual: <b>that</b>.' },
    { id: 'a4', punto: 'that', tipo: 'ordenar', es: 'Ese restaurante es muy bueno.', ok: ['That restaurant is very good.'], frase: 'That restaurant is very good.', porque: '<b>That</b> va pegado a lo que señalás.' },
    { id: 'a5', punto: 'that', tipo: 'escribir', es: 'Quiero esa bici.', q: 'I want ___ bike.', ok: ['that'], errs: { this: '<b>This</b> es «esta». «Esa» es <b>that</b>.', those: '<b>Those</b> es para varias. Es una: <b>that</b>.', the: '<b>The</b> es «la». Para señalar, <b>that</b>.' }, frase: 'I want that bike.', porque: 'Señalás una sola que no está cerca: <b>that</b>.' },
    { id: 'a6', punto: 'that', tipo: 'elegir', es: '¿Cuál señala un auto que está lejos?', q: '', ops: ['that car', 'this car', 'a car'], ok: ['that car'], frase: 'That car is red.', porque: '<b>That</b> es para lo que no está cerca.' },

    { id: 'e1', punto: 'these', tipo: 'elegir', es: 'Estos son mis padres.', q: '___ are my parents.', ops: ['These', 'This', 'Those'], ok: ['These'], frase: 'These are my parents.', porque: '«Estos»: más de uno y cerca.' },
    { id: 'e2', punto: 'these', tipo: 'escribir', es: 'Estas llaves son nuevas.', q: '___ keys are new.', ok: ['These'], errs: { this: 'Son varias llaves: el plural de <b>this</b> es <b>these</b>.', those: '<b>Those</b> es «esas». «Estas» es <b>these</b>.', thes: 'Casi: termina en <b>e</b>, <b>these</b>.' }, frase: 'These keys are new.', porque: 'Son varias y están cerca: <b>these</b>.' },
    { id: 'e3', punto: 'these', tipo: 'elegir', es: 'Me gustan estos zapatos.', q: 'I like these ___.', ops: ['shoes', 'shoe', 'the shoes'], ok: ['shoes'], frase: 'I like these shoes.', porque: 'Después de <b>these</b> va el plural, sin nada en el medio.' },
    { id: 'e4', punto: 'these', tipo: 'ordenar', es: 'Estos libros son viejos.', ok: ['These books are old.'], frase: 'These books are old.', porque: 'Todo en plural: <b>these</b>, <b>books</b>, <b>are</b>.' },
    { id: 'e5', punto: 'these', tipo: 'escribir', pide: 'Pasala a plural', es: 'Estos son mis amigos.', q: 'This is my friend. → ___', ok: ['These are my friends.'], errs: { 'This are my friends.': 'Falta un cambio: el plural de <b>this</b> es <b>these</b>.', 'These is my friends.': 'Con <b>these</b> va <b>are</b>.', 'These are my friend.': 'Falta la <b>-s</b> en <b>friends</b>.' }, frase: 'These are my friends.', porque: 'Cambian tres cosas: <b>these</b>, <b>are</b> y <b>friends</b>.' },
    { id: 'e6', punto: 'these', tipo: 'elegir', es: 'Estos chicos tienen hambre.', q: '___ are hungry.', ops: ['These children', 'This children', 'These child'], ok: ['These children'], frase: 'These children are hungry.', porque: '<b>Children</b> ya es plural, aunque no termine en -s: va <b>these</b>.' },

    { id: 'o1', punto: 'those', tipo: 'elegir', es: 'Esas cajas son grandes.', q: '___ boxes are big.', ops: ['Those', 'That', 'These'], ok: ['Those'], frase: 'Those boxes are big.', porque: '«Esas»: varias y no tan cerca.' },
    { id: 'o2', punto: 'those', tipo: 'escribir', es: 'Esos son mis hijos.', q: '___ are my children.', ok: ['Those'], errs: { that: 'Son varios: el plural de <b>that</b> es <b>those</b>.', these: '<b>These</b> es «estos». «Esos» es <b>those</b>.', they: '<b>They</b> es «ellos». Para señalar, <b>those</b>.' }, frase: 'Those are my children.', porque: 'Son varios y no están cerca: <b>those</b>.' },
    { id: 'o3', punto: 'those', tipo: 'elegir', es: 'Aquellas mujeres son médicas.', q: '___ are doctors.', ops: ['Those women', 'That women', 'Those woman'], ok: ['Those women'], frase: 'Those women are doctors.', porque: '<b>Women</b> es plural: va <b>those</b>. «Esas» y «aquellas» se dicen igual.' },
    { id: 'o4', punto: 'those', tipo: 'ordenar', es: 'Esos autos son nuevos.', ok: ['Those cars are new.'], frase: 'Those cars are new.', porque: 'Todo en plural: <b>those</b>, <b>cars</b>, <b>are</b>.' },
    { id: 'o5', punto: 'those', tipo: 'escribir', es: 'Necesito esos vasos.', q: 'I need ___ glasses.', ok: ['those'], errs: { that: '<b>Glasses</b> es plural: va <b>those</b>.', these: '<b>These</b> es «estos». «Esos» es <b>those</b>.', the: '<b>The</b> es «los». Para señalar, <b>those</b>.' }, frase: 'I need those glasses.', porque: 'Son varios y no están cerca: <b>those</b>.' },
    { id: 'o6', punto: 'those', tipo: 'elegir', es: 'Esas personas trabajan acá.', q: 'Those people ___ here.', ops: ['work', 'works', 'is work'], ok: ['work'], frase: 'Those people work here.', porque: 'Con <b>those</b>, plural, el verbo va sin <b>-s</b>.' },

    { id: 'p1', punto: 'pregunta', tipo: 'elegir', es: '¿Este es tu auto?', q: '___ your car?', ops: ['Is this', 'This is', 'Are this'], ok: ['Is this'], frase: 'Is this your car?', porque: 'Para preguntar, <b>is</b> pasa adelante.' },
    { id: 'p2', punto: 'pregunta', tipo: 'escribir', es: '—¿Este es tu teléfono? —Sí.', q: 'Is this your phone? Yes, ___ is.', ok: ['it'], errs: { this: 'En la respuesta no se repite <b>this</b>: va <b>it</b>.', that: 'En la respuesta va <b>it</b>, no <b>that</b>.', they: '<b>They</b> es para varios. Es uno: <b>it</b>.' }, frase: 'Is this your phone? Yes, it is.', porque: 'Es una sola cosa: se responde con <b>it</b>.' },
    { id: 'p3', punto: 'pregunta', tipo: 'elegir', es: '—¿Esas son tus llaves? —No.', q: 'Are those your keys? No, ___.', ops: ['they aren’t', 'those aren’t', 'it isn’t'], ok: ['they aren’t'], frase: 'Are those your keys? No, they aren’t.', porque: 'Son varias: se responde con <b>they</b>.' },
    { id: 'p4', punto: 'pregunta', tipo: 'ordenar', es: '¿Esos son tus libros?', ok: ['Are those your books?'], frase: 'Are those your books?', porque: 'Para preguntar, <b>are</b> pasa adelante.' },
    { id: 'p5', punto: 'pregunta', tipo: 'escribir', es: '¿Qué es esto?', q: '___ this?', ok: ['What’s', 'What is'], errs: { what: 'Falta el verbo: <b>what’s</b>.', 'what are': '<b>Are</b> va con <b>these</b>. Con <b>this</b> va <b>is</b>.', is: 'Falta «qué»: <b>what’s</b>.' }, frase: 'What’s this?', porque: '<b>What’s</b> es la forma corta de <b>what is</b>.' },
    { id: 'p6', punto: 'pregunta', tipo: 'elegir', es: '—¿Qué son esos? —Son mis lentes.', q: 'What are those? ___ my glasses.', ops: ['They’re', 'It’s', 'Those'], ok: ['They’re'], frase: 'What are those? They’re my glasses.', porque: 'En la respuesta, varios es <b>they’re</b>.' },

    { id: 'n1', punto: 'one', tipo: 'elegir', es: '—¿Qué silla querés? —Esta.', q: 'Which chair do you want? ___.', ops: ['This one', 'This ones', 'The this'], ok: ['This one'], frase: 'Which chair do you want? This one.', porque: '<b>One</b> ocupa el lugar de <b>chair</b>.' },
    { id: 'n2', punto: 'one', tipo: 'escribir', es: 'No me gusta este bolso. Me gusta ese.', q: 'I don’t like this bag. I like that ___.', ok: ['one'], casi: { bag: 'Está bien dicho, pero repite <b>bag</b>. ¿Qué palabra ocupa su lugar?' }, errs: { ones: '<b>Ones</b> es para varios. Es uno: <b>one</b>.', it: 'Después de <b>that</b> no va <b>it</b>: va <b>one</b>.' }, frase: 'I don’t like this bag. I like that one.', porque: '<b>One</b> evita repetir <b>bag</b>.' },
    { id: 'n3', punto: 'one', tipo: 'elegir', es: '—¿Qué auto querés? —El rojo.', q: 'Which car do you want? The ___.', ops: ['red one', 'red', 'one red'], ok: ['red one'], frase: 'Which car do you want? The red one.', porque: '<b>Red</b> no queda solo: después va <b>one</b>.' },
    { id: 'n4', punto: 'one', tipo: 'ordenar', es: 'Hablás de un teléfono: «No quiero este».', ok: ['I don’t want this one.'], frase: 'I don’t want this one.', porque: '<b>This one</b> va junto, al final.' },
    { id: 'n5', punto: 'one', tipo: 'escribir', es: 'Hablás de unas llaves: «Necesito estas».', q: 'I need ___.', ok: ['these', 'these ones'], errs: { 'this one': 'Son varias llaves: <b>these</b>.', 'these one': 'Son varias: alcanza con <b>these</b>.', those: '<b>Those</b> es «esas». «Estas» es <b>these</b>.', this: 'Son varias llaves: <b>these</b>.' }, frase: 'I need these.', porque: 'Si son varias, alcanza con <b>these</b>.' },
    { id: 'n6', punto: 'one', tipo: 'elegir', es: 'Este hotel es viejo. Ese es nuevo.', q: 'This hotel is old. ___ is new.', ops: ['That one', 'This one', 'Those'], ok: ['That one'], frase: 'This hotel is old. That one is new.', porque: '«Ese», sin repetir <b>hotel</b>, es <b>that one</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Señalá dos cosas que tengas cerca y contá cómo son.', modelo: 'This is my desk. These books are old.', trad: 'Este es mi escritorio. Estos libros son viejos.', mirar: ['Uno: this y is. Varios: these y are.', 'Después de these va el plural.'] },
    { id: 'w2', es: 'Mirá por la ventana y nombrá dos cosas que veas lejos.', modelo: 'That house is big. Those cars are new.', trad: 'Esa casa es grande. Esos autos son nuevos.', mirar: ['Uno: that. Varios: those.', 'Big y new no cambian en plural.'] },
    { id: 'w3', es: 'Presentá a dos personas que conozcas y contá algo de una.', modelo: 'This is my friend Ana and this is Leo. Ana is a nurse.', trad: 'Esta es mi amiga Ana y este es Leo. Ana es enfermera.', mirar: ['Para presentar va this is.', 'El trabajo lleva a o an.'] },
  ],
  // Pronunciación escrita, con la misma notación que Technical English: la tilde marca la sílaba fuerte.
  pron: `a:a ana:ána and:and are:ar aren't:árent bag:bag big:big bike:báik black:blak books:buks boss:bos boxes:bókses car:car carlos:cárlos cars:cars chair:cher chairs:chers charger:chárdyer children:chíldren coffee:cófi cold:cóuld computer:kompiúter
desk:desk do:du doctors:dóctors dog:dog don't:dóunt for:for friend:frend friends:frends glasses:gláses good:gud great:gréit hello:jelóu here:jíer hotel:joutél house:jáus hungry:jángri i:ái is:is isn't:íssent it:it it's:its keys:kíis
leo:líou like:láik my:mái need:níid new:niu no:nóu nurse:ners office:ófis old:óuld one:uán parents:pérents pen:pen people:píipol phone:fóun red:red restaurant:réstorant shoes:shus sister:síster that:dat that's:dats the:de these:díis
they:déi they're:dér this:dis those:dóus very:véri want:uánt what:uát what's:uáts which:uích woman:uúman women:uímen work:uérk yes:ies you:iu your:ior`,
};
