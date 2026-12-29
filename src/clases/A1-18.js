// Clase «describir personas». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A1-18 (oskarko, CC BY 4.0).
// Diferencia con el mapa: usa el español del Río de la Plata (anteojos, lacio, con rulos) y no enseña «a bit big».
export default {
  id: 'A1-18',
  titulo: 'He’s tall: describir a una persona', corto: 'describir personas',
  bajada: 'Vas a poder decir cómo se llama alguien, cuántos años tiene, de dónde es y cómo es.',
  centro: { en: 'She’s tall and she’s got long hair.', es: 'Es alta y tiene el pelo largo.', texto: 'Casi todo se dice con dos verbos. Con <b>be</b> va lo que alguien <b>es</b>: la edad, de dónde es, la altura y el carácter. Con <b>have got</b> va lo que <b>tiene</b>: el pelo, los ojos, los anteojos.' },
  ramas: [
    {
      punto: 'nombre', titulo: 'Cómo se llama', resumen: 'His name, her name',
      texto: ['«Me llamo» es <b>My name is</b>. Para otra persona cambia solo la primera palabra: <b>his</b> si es un varón y <b>her</b> si es una mujer.', 'La pregunta es <b>What’s his name?</b> o <b>What’s her name?</b> No se usa <b>call</b> para esto.'],
      cabezas: ['Persona', 'Se llama', 'Español'],
      tabla: [['I', 'my name', 'mi nombre'], ['he', 'his name', 'su nombre (de él)'], ['she', 'her name', 'su nombre (de ella)']],
      frases: [['This is my friend. His name is Leo.', 'Este es mi amigo. Se llama Leo.'], ['What’s her name?', '¿Cómo se llama ella?'], ['Her name is Anna.', 'Se llama Anna.']],
      error: ['She name is Anna.', 'Her name is Anna.'],
      guiada: { es: 'Esta es mi jefa. Se llama Sara.', q: 'This is my boss. ___ name is Sara.', frase: 'This is my boss. Her name is Sara.', ok: 'Her', ops: { His: '<b>His</b> es «de él». La jefa es una mujer: <b>her</b>.', Her: 'La jefa es una mujer: <b>her name</b>, «su nombre».', She: '<b>She</b> es «ella». Para «su» va <b>her</b>.' } },
    },
    {
      punto: 'edad', titulo: 'La edad', resumen: 'Be, no have',
      texto: ['En español la edad se «tiene», pero en inglés se «es»: <b>I’m nine</b>, como si dijeras «soy nueve».', 'Al final podés sumar <b>years old</b>: <b>She’s twelve years old</b>. Si lo ponés, van las tres palabras; no se dice solo <b>years</b>.'],
      frases: [['I’m thirty.', 'Tengo treinta años.'], ['My son is nine years old.', 'Mi hijo tiene nueve años.'], ['How old is she?', '¿Cuántos años tiene ella?']],
      error: ['He has nine years.', 'He’s nine.'],
      guiada: { es: 'Mi hermano tiene veinte años.', q: 'My brother ___ twenty.', frase: 'My brother is twenty.', ok: 'is', ops: { has: 'Es la forma del español. La edad va con <b>be</b>: <b>is</b>.', 'has got': '<b>Have got</b> es para cosas, no para la edad. Va <b>is</b>.', is: 'La edad va con <b>be</b>: «es veinte».' } },
    },
    {
      punto: 'origen', titulo: 'De dónde es y dónde vive', resumen: 'From, live in',
      texto: ['«Es de» es <b>is from</b>: <b>He’s from Chile</b>. No se usa <b>of</b>. Los países y las nacionalidades van con mayúscula: <b>Spain</b>, <b>Spanish</b>.', 'Para el lugar donde vive va <b>live in</b>. Con <b>he</b> y <b>she</b> se suma una -s: <b>She lives in Rosario</b>.'],
      cabezas: ['País', 'Nacionalidad', 'Español'],
      tabla: [['Spain', 'Spanish', 'español'], ['England', 'English', 'inglés'], ['Italy', 'Italian', 'italiano'], ['Chile', 'Chilean', 'chileno']],
      frases: [['I’m from Argentina.', 'Soy de la Argentina.'], ['Where’s he from?', '¿De dónde es él?'], ['My cousin lives in Madrid.', 'Mi primo vive en Madrid.']],
      error: ['She is of Spain.', 'She is from Spain.'],
      guiada: { es: 'Leo es de Inglaterra.', q: 'Leo is ___ England.', frase: 'Leo is from England.', ok: 'from', ops: { of: 'Es la traducción palabra por palabra. «Ser de» un lugar es <b>be from</b>.', from: '«Ser de» un lugar es <b>be from</b>.', in: '<b>In</b> es «en»: sirve para dónde vive. El origen va con <b>from</b>.' } },
    },
    {
      punto: 'como', titulo: 'Cómo es', resumen: 'Be y un adjetivo',
      texto: ['La altura, el cuerpo y el carácter van con <b>be</b> y un adjetivo: <b>He’s tall</b>, <b>She’s kind</b>. Sin <b>a</b> adelante: <b>He’s a tall</b> está mal.', 'Para decir «muy» va <b>very</b>, y para «bastante», <b>quite</b>. Van antes del adjetivo.'],
      cabezas: ['Cuerpo', 'Carácter', 'Español'],
      tabla: [['tall', 'funny', 'alto, divertido'], ['short', 'kind', 'bajo, amable'], ['slim', 'shy', 'delgado, tímido'], ['strong', 'friendly', 'fuerte, simpático']],
      frases: [['My dad is very tall.', 'Mi papá es muy alto.'], ['Anna is short and slim.', 'Anna es baja y delgada.'], ['Tom is quite shy.', 'Tom es bastante tímido.']],
      error: ['He is a tall.', 'He is tall.'],
      guiada: { es: 'Mi abuela es muy divertida.', q: 'My grandma is ___.', frase: 'My grandma is very funny.', ok: 'very funny', ops: { 'a funny': 'Con un adjetivo solo no va <b>a</b>.', 'very funny': '<b>Very</b> va antes del adjetivo.', 'funny very': 'Es el orden del español. <b>Very</b> va antes: <b>very funny</b>.' } },
    },
    {
      punto: 'tiene', titulo: 'Ojos, anteojos y barba', resumen: 'Has got',
      texto: ['Lo que alguien tiene va con <b>have got</b>, y con <b>he</b> o <b>she</b>, <b>has got</b>: <b>She’s got blue eyes</b>. No lleva <b>the</b>, aunque en español digas «los ojos».', '«Usa anteojos» también es <b>has got glasses</b>. <b>Glasses</b> va sin <b>a</b>, y <b>beard</b> (barba) va con <b>a</b>: <b>a beard</b>.'],
      cabezas: ['Palabra', 'Se dice', 'Español'],
      tabla: [['eyes', 'blue eyes', 'ojos celestes'], ['glasses', 'glasses', 'anteojos'], ['beard', 'a beard', 'barba']],
      frases: [['He’s got brown eyes.', 'Tiene ojos marrones.'], ['My grandad has got glasses and a white beard.', 'Mi abuelo usa anteojos y tiene barba blanca.'], ['I’ve got green eyes.', 'Tengo ojos verdes.']],
      error: ['She has got the eyes blue.', 'She has got blue eyes.'],
      guiada: { es: 'Mi tío tiene barba.', q: 'My uncle ___ a beard.', frase: 'My uncle has got a beard.', ok: 'has got', ops: { 'is': '<b>Is</b> es para lo que alguien es. La barba se tiene: <b>has got</b>.', 'have got': 'Tu tío es uno solo, como <b>he</b>: <b>has got</b>.', 'has got': 'Tu tío es uno solo, como <b>he</b>: <b>has got</b>.' } },
    },
    {
      punto: 'pelo', titulo: 'El pelo, en orden', resumen: 'Long curly black hair',
      texto: ['Los adjetivos van antes de <b>hair</b>, en este orden: el largo, la forma y el color. <b>Long curly black hair</b> es «pelo largo, con rulos y negro». No hace falta usar los tres.', '<b>Hair</b> va sin -s y sin <b>the</b>: <b>She’s got long hair</b>.'],
      cabezas: ['Largo y forma', 'Color', 'Español'],
      tabla: [['long straight', 'brown', 'largo, lacio, castaño'], ['short curly', 'black', 'corto, con rulos, negro'], ['long wavy', 'blond', 'largo, ondulado, rubio'], ['short', 'red', 'corto, colorado'], ['curly', 'grey', 'con rulos, canoso']],
      frases: [['She’s got long straight hair.', 'Tiene el pelo largo y lacio.'], ['He’s got short black hair.', 'Tiene el pelo corto y negro.'], ['My mum has got grey hair.', 'Mi mamá tiene el pelo canoso.']],
      error: ['She has got the hair long.', 'She has got long hair.'],
      guiada: { es: 'Ana tiene el pelo corto y con rulos.', q: 'Ana has got ___.', frase: 'Ana has got short curly hair.', ok: 'short curly hair', ops: { 'curly short hair': 'Primero va el largo y después la forma: <b>short curly hair</b>.', 'short curly hair': 'Primero el largo, después la forma y al final <b>hair</b>.', 'the hair short curly': 'Es el orden del español. Los adjetivos van antes de <b>hair</b>, sin <b>the</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'La compañera nueva', texto: 'Juan le pregunta a Ana por la persona que empieza mañana en la oficina.',
    lineas: [
      ['Juan', 'What’s her name?', '¿Cómo se llama?', 'nombre'],
      ['Ana', 'Her name is Laura. She’s from Brazil.', 'Se llama Laura. Es de Brasil.', 'origen'],
      ['Juan', 'How old is she?', '¿Cuántos años tiene?', 'edad'],
      ['Ana', 'She’s twenty-eight. She’s tall and very friendly.', 'Tiene veintiocho. Es alta y muy simpática.', 'como'],
      ['Juan', 'What colour is her hair?', '¿De qué color tiene el pelo?', 'pelo'],
      ['Ana', 'It’s brown. And she’s got glasses.', 'Castaño. Y usa anteojos.', 'tiene'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'n1', punto: 'nombre', tipo: 'elegir', es: 'Este es Tom. Se llama Tom.', q: 'This is Tom. ___ name is Tom.', ops: ['His', 'Her', 'He'], ok: ['His'], frase: 'This is Tom. His name is Tom.', porque: 'Tom es un varón: <b>his name</b>.' },
    { id: 'n2', punto: 'nombre', tipo: 'escribir', es: 'Ella se llama Paula.', q: '___ name is Paula.', ok: ['Her'], errs: { She: '<b>She</b> es «ella». Para «su nombre» va <b>her</b>.', His: '<b>His</b> es «de él». Paula es una mujer: <b>her</b>.', 'She’s': '<b>She’s</b> es «ella es». Va <b>her</b>.', My: '<b>My</b> es «mi». Para ella va <b>her</b>.' }, frase: 'Her name is Paula.', porque: '«Su nombre», de ella: <b>her name</b>.' },
    { id: 'n3', punto: 'nombre', tipo: 'ordenar', es: '¿Cómo se llama él?', ok: ['What is his name?'], frase: 'What is his name?', porque: '<b>What</b>, <b>is</b> y después <b>his name</b>.' },
    { id: 'n4', punto: 'nombre', tipo: 'elegir', es: 'Me llamo Ana.', q: '___ Ana.', ops: ['My name is', 'I call', 'Me name is'], ok: ['My name is'], frase: 'My name is Ana.', porque: '«Me llamo» es <b>my name is</b>, «mi nombre es».' },
    { id: 'n5', punto: 'nombre', tipo: 'escribir', es: '¿Cómo se llama ella?', q: '___ her name?', ok: ['What’s', 'What is'], errs: { How: 'En español es «cómo», pero en inglés se pregunta <b>what</b>: <b>What’s her name?</b>', 'How is': 'En español es «cómo», pero en inglés se pregunta <b>what</b>: <b>What’s her name?</b>', What: 'Falta <b>is</b>: <b>What’s</b>.' }, frase: 'What’s her name?', porque: 'Para preguntar el nombre va <b>what</b>: «¿cuál es su nombre?».' },
    { id: 'n6', punto: 'nombre', tipo: 'elegir', es: 'Esta es mi hermana. Se llama Eva.', q: 'This is my sister. ___ Eva.', ops: ['Her name is', 'She name is', 'His name is'], ok: ['Her name is'], frase: 'This is my sister. Her name is Eva.', porque: 'Para ella va <b>her name</b>. <b>She name</b> no existe.' },

    { id: 'e1', punto: 'edad', tipo: 'elegir', es: 'Tengo veinticinco años.', q: 'I ___ twenty-five.', ops: ['am', 'have', 'have got'], ok: ['am'], frase: 'I am twenty-five.', porque: 'La edad va con <b>be</b>: <b>I am</b>.' },
    { id: 'e2', punto: 'edad', tipo: 'escribir', es: 'Ella tiene once años.', q: 'She ___ eleven.', ok: ['is'], errs: { has: 'Es la forma del español. La edad va con <b>be</b>: <b>is</b>.', 'has got': '<b>Has got</b> es para cosas. La edad va con <b>is</b>.', have: 'La edad va con <b>be</b>: <b>is</b>.', are: 'Con <b>she</b> va <b>is</b>.', am: '<b>Am</b> va solo con <b>I</b>. Con <b>she</b> va <b>is</b>.' }, frase: 'She is eleven.', porque: 'La edad va con <b>be</b>, y con <b>she</b> es <b>is</b>.' },
    { id: 'e3', punto: 'edad', tipo: 'ordenar', es: '¿Cuántos años tiene él?', ok: ['How old is he?'], frase: 'How old is he?', porque: '<b>How old</b>, después <b>is</b> y al final <b>he</b>.' },
    { id: 'e4', punto: 'edad', tipo: 'elegir', es: 'Mi hijo tiene seis años.', q: 'My son is ___.', ops: ['six years old', 'six years', 'six old years'], ok: ['six years old'], frase: 'My son is six years old.', porque: 'Si se agrega, van las tres palabras: <b>years old</b>.' },
    { id: 'e5', punto: 'edad', tipo: 'escribir', es: '¿Cuántos años tenés?', q: 'How ___ are you?', ok: ['old'], errs: { many: '<b>How many</b> es para contar cosas. La edad se pregunta con <b>how old</b>.', 'many years': 'Es la traducción palabra por palabra. Se pregunta <b>How old are you?</b>', much: '<b>How much</b> es para precios y cantidades. La edad es <b>how old</b>.', years: 'Se pregunta <b>How old are you?</b>' }, frase: 'How old are you?', porque: 'La edad se pregunta con <b>how old</b>.' },
    { id: 'e6', punto: 'edad', tipo: 'elegir', es: 'Leo tiene cuarenta años.', q: '', ops: ['Leo is forty.', 'Leo has forty years.', 'Leo has got forty.'], ok: ['Leo is forty.'], frase: 'Leo is forty.', porque: 'En inglés la edad se «es»: <b>is forty</b>.' },

    { id: 'o1', punto: 'origen', tipo: 'elegir', es: 'Soy de Uruguay.', q: 'I’m ___ Uruguay.', ops: ['from', 'of', 'in'], ok: ['from'], frase: 'I’m from Uruguay.', porque: '«Ser de» un lugar es <b>be from</b>.' },
    { id: 'o2', punto: 'origen', tipo: 'escribir', es: 'Mi tía vive en Córdoba.', q: 'My aunt ___ in Córdoba.', ok: ['lives'], errs: { live: 'Con una persona, como <b>she</b>, se suma -s: <b>lives</b>.', is: 'Para dónde vive va <b>lives</b>. <b>Is in</b> es «está en» en este momento.', living: 'Va <b>lives</b>, sin -ing.', 'is from': '<b>Is from</b> es «es de». Para dónde vive va <b>lives</b>.' }, casi: { livs: 'Casi: conserva la e, <b>lives</b>.' }, frase: 'My aunt lives in Córdoba.', porque: 'Con <b>she</b> va <b>lives</b>, con -s.' },
    { id: 'o3', punto: 'origen', tipo: 'ordenar', es: '¿De dónde es ella?', ok: ['Where is she from?'], frase: 'Where is she from?', porque: '<b>Where</b> va primero y <b>from</b> queda al final.' },
    { id: 'o4', punto: 'origen', tipo: 'elegir', es: 'Marco es italiano.', q: 'Marco is ___.', ops: ['Italian', 'italian', 'Italy'], ok: ['Italian'], frase: 'Marco is Italian.', porque: 'La nacionalidad va con mayúscula. <b>Italy</b> es el país.' },
    { id: 'o5', punto: 'origen', tipo: 'escribir', es: 'Ellos son de Brasil.', q: 'They’re ___ Brazil.', ok: ['from'], errs: { of: 'Es la traducción palabra por palabra. «Ser de» un lugar es <b>be from</b>.', in: '<b>In</b> es «en». El origen va con <b>from</b>.', to: '<b>To</b> es «a», hacia un lugar. El origen va con <b>from</b>.' }, frase: 'They’re from Brazil.', porque: '«Ser de» un lugar es <b>be from</b>.' },
    { id: 'o6', punto: 'origen', tipo: 'elegir', es: 'Vivo en Salta.', q: '', ops: ['I live in Salta.', 'I lives in Salta.', 'I am live in Salta.'], ok: ['I live in Salta.'], frase: 'I live in Salta.', porque: 'Con <b>I</b> va <b>live</b>, sin -s y sin <b>am</b>.' },

    { id: 'c1', punto: 'como', tipo: 'elegir', es: 'Mi hermano es alto.', q: 'My brother is ___.', ops: ['tall', 'a tall', 'talls'], ok: ['tall'], frase: 'My brother is tall.', porque: 'Con un adjetivo solo no va <b>a</b>, y el adjetivo no cambia.' },
    { id: 'c2', punto: 'como', tipo: 'escribir', es: 'Ella es muy amable.', q: 'She’s ___ kind.', ok: ['very'], errs: { much: '<b>Much</b> no va con un adjetivo. «Muy» es <b>very</b>.', quite: '<b>Quite</b> es «bastante». «Muy» es <b>very</b>.', too: '<b>Too</b> es «demasiado». «Muy» es <b>very</b>.', a: 'Con un adjetivo solo no va <b>a</b>. «Muy» es <b>very</b>.' }, casi: { verry: 'Casi: lleva una sola r, <b>very</b>.', vey: 'Casi: falta la r, <b>very</b>.' }, frase: 'She’s very kind.', porque: '«Muy» es <b>very</b>, y va antes del adjetivo.' },
    { id: 'c3', punto: 'como', tipo: 'ordenar', es: 'Tom es bajo y fuerte.', ok: ['Tom is short and strong.', 'Tom is strong and short.'], frase: 'Tom is short and strong.', porque: '<b>Is</b> y los dos adjetivos unidos con <b>and</b>.' },
    { id: 'c4', punto: 'como', tipo: 'elegir', es: '¿Cuál significa «tímido»?', q: '', ops: ['shy', 'funny', 'slim'], ok: ['shy'], frase: 'shy', porque: '<b>Funny</b> es «divertido» y <b>slim</b>, «delgado».' },
    { id: 'c5', punto: 'como', tipo: 'escribir', es: 'Mis compañeros son simpáticos.', q: 'My classmates are ___.', ok: ['friendly'], errs: { friendlys: 'Los adjetivos no cambian en plural: <b>friendly</b>.', friendlies: 'Los adjetivos no cambian en plural: <b>friendly</b>.', 'a friendly': 'Con un adjetivo solo no va <b>a</b>.', sympathetic: '<b>Sympathetic</b> es «comprensivo» con alguien que sufre. «Simpático» es <b>friendly</b>.' }, casi: { nice: 'También es correcto. Acá practicamos <b>friendly</b>.', frendly: 'Casi: lleva una i, <b>friendly</b>.', friendy: 'Casi: falta la l, <b>friendly</b>.' }, frase: 'My classmates are friendly.', porque: '«Simpático» es <b>friendly</b>, y no cambia en plural.' },
    { id: 'c6', punto: 'como', tipo: 'elegir', es: 'Mi jefe es bastante divertido.', q: 'My boss is ___.', ops: ['quite funny', 'funny quite', 'a quite funny'], ok: ['quite funny'], frase: 'My boss is quite funny.', porque: '<b>Quite</b> va antes del adjetivo, sin <b>a</b>.' },

    { id: 't1', punto: 'tiene', tipo: 'elegir', es: 'Ella tiene ojos verdes.', q: 'She ___ green eyes.', ops: ['has got', 'have got', 'is'], ok: ['has got'], frase: 'She has got green eyes.', porque: 'Los ojos se tienen, y con <b>she</b> va <b>has got</b>.' },
    { id: 't2', punto: 'tiene', tipo: 'escribir', es: 'Mi papá usa anteojos.', q: 'My dad has got ___.', ok: ['glasses'], errs: { 'a glasses': '<b>Glasses</b> va sin <b>a</b>: son dos lentes.', glass: '<b>Glass</b> es «vaso» o «vidrio». Los anteojos son <b>glasses</b>.', 'the glasses': 'Va sin <b>the</b>: <b>has got glasses</b>.', 'a glass': '<b>A glass</b> es «un vaso». Los anteojos son <b>glasses</b>.' }, casi: { glases: 'Casi: lleva dos s en el medio, <b>glasses</b>.', spectacles: 'También es correcto, pero suena formal. Acá practicamos <b>glasses</b>.' }, frase: 'My dad has got glasses.', porque: 'Los anteojos son <b>glasses</b>, siempre en plural y sin <b>a</b>.' },
    { id: 't3', punto: 'tiene', tipo: 'ordenar', es: 'Él tiene ojos marrones.', ok: ['He has got brown eyes.'], frase: 'He has got brown eyes.', porque: '<b>Has got</b>, el color y después <b>eyes</b>, sin <b>the</b>.' },
    { id: 't4', punto: 'tiene', tipo: 'elegir', es: 'Él tiene barba.', q: 'He’s got ___.', ops: ['a beard', 'beard', 'the beard'], ok: ['a beard'], frase: 'He’s got a beard.', porque: 'La barba es una: <b>a beard</b>.' },
    { id: 't5', punto: 'tiene', tipo: 'escribir', es: 'Tengo ojos celestes.', q: 'I ___ blue eyes.', ok: ['have got'], errs: { 'has got': '<b>Has got</b> va con he, she e it. Con <b>I</b> va <b>have got</b>.', am: '<b>Am</b> es para lo que alguien es. Los ojos se tienen: <b>have got</b>.', has: 'Con <b>I</b> va <b>have</b>, no <b>has</b>.', 'have the': 'Va sin <b>the</b>: <b>have got blue eyes</b>.' }, casi: { have: 'También es correcto, con <b>have</b> solo. Acá practicamos la forma con <b>got</b>.', 'have gots': 'Casi: <b>got</b> nunca cambia.', 'have get': 'Casi: es <b>got</b>, no <b>get</b>.' }, frase: 'I have got blue eyes.', porque: 'Con <b>I</b> va <b>have got</b>, sin <b>the</b>.' },
    { id: 't6', punto: 'tiene', tipo: 'elegir', es: 'Ana tiene los ojos negros.', q: '', ops: ['Ana has got dark eyes.', 'Ana has got the eyes dark.', 'Ana is dark eyes.'], ok: ['Ana has got dark eyes.'], frase: 'Ana has got dark eyes.', porque: 'Sin <b>the</b> y con el color antes. Para ojos muy oscuros se dice <b>dark eyes</b>.' },

    { id: 'p1', punto: 'pelo', tipo: 'elegir', es: 'Ella tiene el pelo largo.', q: 'She’s got ___.', ops: ['long hair', 'the hair long', 'long hairs'], ok: ['long hair'], frase: 'She’s got long hair.', porque: 'El adjetivo va antes de <b>hair</b>, sin <b>the</b> y sin -s.' },
    { id: 'p2', punto: 'pelo', tipo: 'escribir', es: 'Él tiene el pelo corto.', q: 'He’s got short ___.', ok: ['hair'], errs: { hairs: '<b>Hair</b> va sin -s cuando hablás del pelo de la cabeza.', 'the hair': 'Va sin <b>the</b>, y el adjetivo ya está antes.', pelo: 'En inglés es <b>hair</b>.' }, casi: { hiar: 'Casi: es <b>hair</b>, con ai.', her: 'Suena parecido, pero <b>her</b> es «de ella». Pelo es <b>hair</b>.' }, frase: 'He’s got short hair.', porque: '<b>Hair</b> no lleva -s.' },
    { id: 'p3', punto: 'pelo', tipo: 'ordenar', es: 'Laura tiene el pelo largo y lacio.', ok: ['Laura has got long straight hair.'], frase: 'Laura has got long straight hair.', porque: 'Primero el largo, después la forma y al final <b>hair</b>.' },
    { id: 'p4', punto: 'pelo', tipo: 'elegir', es: 'Tiene el pelo corto y rubio.', q: 'He has got ___.', ops: ['short blond hair', 'blond short hair', 'hair short blond'], ok: ['short blond hair'], frase: 'He has got short blond hair.', porque: 'El largo va antes que el color.' },
    { id: 'p5', punto: 'pelo', tipo: 'escribir', es: '¿De qué color es su pelo? Es castaño.', q: 'What colour is her hair? It’s ___.', ok: ['brown'], errs: { black: '<b>Black</b> es negro.', 'a brown': 'Con un color solo no va <b>a</b>.' }, casi: { brunette: '<b>Brunette</b> se dice más de la persona. Para el color del pelo va <b>brown</b>.', chestnut: 'Existe: es un castaño rojizo. Acá practicamos <b>brown</b>.', browm: 'Casi: termina en n, <b>brown</b>.', braun: 'Casi: se escribe <b>brown</b>.' }, frase: 'What colour is her hair? It’s brown.', porque: 'El pelo castaño es <b>brown hair</b>.' },
    { id: 'p6', punto: 'pelo', tipo: 'elegir', es: 'Mi abuela tiene el pelo canoso y con rulos.', q: 'My grandma has got ___.', ops: ['curly grey hair', 'grey curly hair', 'curly grey hairs'], ok: ['curly grey hair'], frase: 'My grandma has got curly grey hair.', porque: 'La forma va antes que el color, y <b>hair</b> va sin -s.' },
  ],
  escribir: [
    { id: 'w1', es: 'Inventá un personaje: escribí su nombre, su edad y de dónde es.', modelo: 'His name is Max. He’s thirty-five. He’s from Italy.', trad: 'Se llama Max. Tiene treinta y cinco años. Es de Italia.', mirar: ['La edad va con is, no con has.', '«Es de» es is from.'] },
    { id: 'w2', es: 'Describí cómo es ese personaje: la altura y el carácter.', modelo: 'He’s tall and very funny, but he’s quite shy.', trad: 'Es alto y muy divertido, pero es bastante tímido.', mirar: ['Sin a antes del adjetivo.', 'Very y quite van antes del adjetivo.'] },
    { id: 'w3', es: 'Contá cómo tiene el pelo y los ojos, y si usa anteojos o tiene barba.', modelo: 'He’s got short curly black hair and brown eyes. He’s got glasses and a beard.', trad: 'Tiene el pelo corto, con rulos y negro, y ojos marrones. Usa anteojos y tiene barba.', mirar: ['El largo, la forma y el color van antes de hair.', 'Hair va sin -s y sin the.'] },
  ],
  pron: `a:a am:am ana:ána and:and anna:ána are:ar argentina:aryentína aunt:ant beard:bíerd black:blak blond:blond blue:blu boss:bos brazil:brasíl brother:bráder brown:bráun but:bat chile:chíli chilean:chílian classmates:clásmeits colour:cálor
cousin:cásin curly:kérli córdoba:córdoba dad:dad dark:dark eight:éit eleven:iléven england:íngland english:ínglish eva:íva eyes:áis five:fáiv forty:fórti friend:frend friendly:fréndli from:from funny:fáni glasses:gláses got:got grandad:grándad
grandma:grándma green:gríin grey:gréi hair:jer has:jas have:jav he:ji he's:jis her:jer his:jis how:jáu i:ái i'm:áim i've:áiv in:in is:is it's:its italian:itálian italy:ítali kind:káind laura:lóra leo:líou live:liv lives:livs long:long
madrid:madríd marco:márco max:maks mum:mam my:mái name:néim nine:náin old:óuld paula:póla quite:kuáit red:red salta:sálta sara:sára she:shi she's:shis short:short shy:shái sister:síster six:siks slim:slim son:san spain:spéin spanish:spánish
straight:stréit strong:strong tall:tol they're:dér thirty:zérti this:dis tom:tom twenty:tuénti uncle:ánkol uruguay:iúrugüai very:véri wavy:uéivi what:uát what's:uáts where:uér where's:uérs white:uáit years:íirs you:iu`,
};
