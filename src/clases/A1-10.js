// Clase «posesivos». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A1-10 (oskarko, CC BY 4.0).
export default {
  id: 'A1-10',
  titulo: 'My, your, his, her: de quién es', corto: 'my, your, ’s',
  bajada: 'Vas a poder decir de quién es algo y preguntarlo.',
  centro: { en: 'my car, her car, Ana’s car', es: 'mi auto, su auto, el auto de Ana', texto: 'Primero va <b>de quién es</b> y después <b>la cosa</b>. En español «su» sirve para todos; en inglés hay que elegir según el dueño.' },
  ramas: [
    {
      punto: 'mios', titulo: 'My, your, our', resumen: 'Mi, tu, nuestro',
      texto: ['No cambian nunca: <b>my</b> es «mi» y también «mis». My brother, my brother<b>s</b>. Y no llevan <b>the</b> adelante.', '<b>Your</b> sirve para «tu», para «su» de usted y para «su» de ustedes. Con el cuerpo, el inglés dice de quién es: I wash <b>my</b> hands, me lavo <b>las</b> manos.'],
      cabezas: ['Persona', 'De quién es', 'En español'],
      tabla: [['I', 'my', 'mi, mis'], ['you', 'your', 'tu, tus'], ['we', 'our', 'nuestro, nuestras']],
      frases: [['My name is Sofía.', 'Mi nombre es Sofía.'], ['Is this your phone?', '¿Este es tu teléfono?'], ['Our children are at school.', 'Nuestros hijos están en la escuela.']],
      error: ['The my car is old.', 'My car is old.'],
      guiada: { es: 'Nuestra casa es vieja, pero buena.', q: '___ house is old, but good.', frase: 'Our house is old, but good.', ok: 'Our', ops: { We: '<b>We</b> es «nosotros». «Nuestra» es <b>our</b>.', Our: '<b>Our</b> es «nuestro» y «nuestra».', 'The our': 'Antes de <b>our</b> no va <b>the</b>.' } },
    },
    {
      punto: 'sus', titulo: 'His o her', resumen: 'Mirá quién es el dueño',
      texto: ['Los dos son «su». Si el dueño es un hombre, va <b>his</b>; si es una mujer, <b>her</b>.', 'Lo que importa es el dueño y no la cosa: Laura and <b>her</b> brother, Laura y su hermano. El hermano es varón, pero es <b>de Laura</b>.'],
      cabezas: ['Persona', 'De quién es', 'En español'],
      tabla: [['he', 'his', 'su, de él'], ['she', 'her', 'su, de ella']],
      frases: [['Carlos needs his passport.', 'Carlos necesita su pasaporte.'], ['Ana lives with her parents.', 'Ana vive con sus padres.'], ['He’s my boss. His name is Martín.', 'Él es mi jefe. Su nombre es Martín.']],
      error: ['Ana and his husband are here.', 'Ana and her husband are here.'],
      guiada: { es: 'Martín vive con su hermana.', q: 'Martín lives with ___ sister.', frase: 'Martín lives with his sister.', ok: 'his', ops: { her: 'La hermana es mujer, pero el dueño es <b>Martín</b>: va <b>his</b>.', his: 'El dueño es Martín, un hombre: <b>his</b>.', he: '<b>He</b> es «él». «Su», de él, es <b>his</b>.' } },
    },
    {
      punto: 'ellos', titulo: 'Their e its', resumen: 'Su, de varios o de una cosa',
      texto: ['<b>Their</b> es «su» cuando los dueños son varios, hombres o mujeres. <b>Its</b> es «su» de una cosa o de un animal.', 'Ojo con dos parecidos: <b>its</b> es «su» y <b>it’s</b>, con apóstrofo, es <b>it is</b>. Probá decir «it is»: si queda bien, lleva apóstrofo.'],
      cabezas: ['Persona', 'De quién es', 'En español'],
      tabla: [['they', 'their', 'su, de ellos'], ['it', 'its', 'su, de una cosa']],
      frases: [['My parents like their house.', 'A mis padres les gusta su casa.'], ['The cat is in its bed.', 'El gato está en su cama.'], ['It’s a good hotel. I like its garden.', 'Es un buen hotel. Me gusta su jardín.']],
      error: ['They car is new.', 'Their car is new.'],
      guiada: { es: 'Mis vecinos tienen un perro. Su perro es grande.', q: 'My neighbours have got a dog. ___ dog is big.', frase: 'My neighbours have got a dog. Their dog is big.', ok: 'Their', ops: { His: '<b>His</b> es de un solo hombre. Los vecinos son varios: <b>their</b>.', Their: 'Los dueños son varios: <b>their</b>.', They: '<b>They</b> es «ellos». «Su», de ellos, es <b>their</b>.' } },
    },
    {
      punto: 'nombre', titulo: 'Ana’s car: con ’s', resumen: 'El auto de Ana',
      texto: ['Para decir «el auto de Ana» se da vuelta el orden: primero la persona, pegada a <b>’s</b>, y después la cosa: Ana<b>’s</b> car. No lleva <b>the</b> adelante.', 'Sirve también con «mi hermana» o «tu jefe»: my sister<b>’s</b> house. Si después no viene una cosa suya, <b>’s</b> puede ser <b>is</b>: Ana<b>’s</b> a doctor, Ana es médica.'],
      frases: [['Leo’s dog is black.', 'El perro de Leo es negro.'], ['This is my brother’s bike.', 'Esta es la bici de mi hermano.'], ['Where is Marta’s office?', '¿Dónde está la oficina de Marta?']],
      error: ['The car of Ana is red.', 'Ana’s car is red.'],
      guiada: { es: 'La casa de Laura es nueva.', q: '___ is new.', frase: 'Laura’s house is new.', ok: 'Laura’s house', ops: { 'The house of Laura': 'Con personas se da vuelta: primero <b>Laura’s</b>.', 'Laura’s house': 'Primero la dueña con <b>’s</b> y después la cosa.', 'Laura house': 'Falta la marca del dueño: <b>Laura’s</b>.' } },
    },
    {
      punto: 'varios', titulo: 'Si los dueños son varios', resumen: 'My parents’ car',
      texto: ['Si el plural ya termina en <b>-s</b>, se agrega solo el apóstrofo, al final: my parents<b>’</b> car. Suena igual que sin él.', 'Si el plural no termina en -s, va <b>’s</b> como siempre: the children<b>’s</b> room. Mirá la diferencia: my sister<b>’s</b> car es de una hermana; my sisters<b>’</b> car, de varias.'],
      frases: [['My parents’ house is big.', 'La casa de mis padres es grande.'], ['The children’s books are here.', 'Los libros de los chicos están acá.'], ['My neighbours’ dog is friendly.', 'El perro de mis vecinos es amigable.']],
      error: ['My parents’s car is new.', 'My parents’ car is new.'],
      guiada: { es: 'El perro de mis amigos es muy viejo.', q: 'My ___ dog is very old.', frase: 'My friends’ dog is very old.', ok: 'friends’', ops: { 'friend’s': 'Eso es de <b>un</b> amigo. Son varios: <b>friends’</b>.', 'friends’': '<b>Friends</b> ya termina en -s: solo el apóstrofo.', 'friends’s': 'Después de la <b>-s</b> del plural va solo el apóstrofo.' } },
    },
    {
      punto: 'quien', titulo: 'Whose: ¿de quién?', resumen: 'Whose bag is this?',
      texto: ['<b>Whose</b> es «de quién». La cosa va pegada: <b>Whose bag</b> is this? Si son varias: <b>Whose keys</b> are these?', 'Para contestar alcanza con el dueño: It’s <b>Ana’s</b>, es de Ana. Y no lo confundas con <b>who’s</b>, que suena igual pero es <b>who is</b>, «quién es».'],
      frases: [['Whose phone is this? It’s Leo’s.', '¿De quién es este teléfono? Es de Leo.'], ['Whose glasses are these?', '¿De quién son estos lentes?'], ['Who’s that man? He’s my dad.', '¿Quién es ese hombre? Es mi papá.']],
      error: ['Of who is this bag?', 'Whose bag is this?'],
      guiada: { es: '¿De quién es esta lapicera?', q: '___ pen is this?', frase: 'Whose pen is this?', ok: 'Whose', ops: { 'Who’s': '<b>Who’s</b> es «quién es». «De quién» es <b>whose</b>.', Whose: '<b>Whose</b> es «de quién» y va pegado a la cosa.', 'Of who': 'No se traduce palabra por palabra: <b>whose</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Un bolso olvidado', texto: 'Terminó la cena en la casa de Diego y quedó un bolso.',
    lineas: [
      ['Paula', 'Whose bag is this?', '¿De quién es este bolso?', 'quien'],
      ['Diego', 'Is it Laura’s bag?', '¿Es el bolso de Laura?', 'nombre'],
      ['Paula', 'No, her bag is red.', 'No, su bolso es rojo.', 'sus'],
      ['Diego', 'And my bag is in the car.', 'Y mi bolso está en el auto.', 'mios'],
      ['Paula', 'Is it your parents’ bag?', '¿Es el bolso de tus padres?', 'varios'],
      ['Diego', 'Yes, it is! Their keys are here.', '¡Sí! Sus llaves están acá.', 'ellos'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase)
  ejercicios: [
    { id: 'm1', punto: 'mios', tipo: 'elegir', es: 'Mi hermana es médica.', q: '___ sister is a doctor.', ops: ['My', 'The my', 'I'], ok: ['My'], frase: 'My sister is a doctor.', porque: '«Mi» es <b>my</b>, sin <b>the</b> adelante.' },
    { id: 'm2', punto: 'mios', tipo: 'escribir', es: '¿Cuál es tu nombre?', q: 'What’s ___ name?', ok: ['your'], errs: { you: '<b>You</b> es «vos». «Tu» es <b>your</b>.', 'you’re': '<b>You’re</b> es «sos». «Tu» es <b>your</b>.', 'the your': 'Antes de <b>your</b> no va <b>the</b>.', my: '<b>My</b> es «mi». «Tu» es <b>your</b>.' }, frase: 'What’s your name?', porque: '«Tu» es <b>your</b>.' },
    { id: 'm3', punto: 'mios', tipo: 'elegir', es: 'Mis hijos tienen hambre.', q: '___ children are hungry.', ops: ['My', 'Mys', 'Me'], ok: ['My'], frase: 'My children are hungry.', porque: '«Mi» y «mis» se dicen igual: <b>my</b>.' },
    { id: 'm4', punto: 'mios', tipo: 'ordenar', es: 'Nuestra oficina es nueva.', ok: ['Our office is new.'], frase: 'Our office is new.', porque: '<b>Our</b> va antes de la cosa.' },
    { id: 'm5', punto: 'mios', tipo: 'escribir', es: 'Me lavo las manos.', q: 'I wash ___ hands.', ok: ['my'], errs: { the: 'Con el cuerpo, el inglés dice de quién es: <b>my</b> hands.', me: '<b>Me</b> es «me» o «a mí». Las manos son tuyas: <b>my</b>.', your: '<b>Your</b> es «tus». Son las mías: <b>my</b>.' }, frase: 'I wash my hands.', porque: 'Con el cuerpo se dice de quién es: <b>my</b>.' },
    { id: 'm6', punto: 'mios', tipo: 'elegir', es: 'Necesitamos nuestras llaves.', q: 'We need ___ keys.', ops: ['our', 'we', 'the our'], ok: ['our'], frase: 'We need our keys.', porque: '«Nuestro» y «nuestras» se dicen igual: <b>our</b>.' },

    { id: 's1', punto: 'sus', tipo: 'elegir', es: 'Laura vive con su hermano.', q: 'Laura lives with ___ brother.', ops: ['her', 'his', 'she'], ok: ['her'], frase: 'Laura lives with her brother.', porque: 'La dueña es Laura: <b>her</b>, aunque el hermano sea varón.' },
    { id: 's2', punto: 'sus', tipo: 'escribir', es: 'Carlos necesita sus llaves.', q: 'Carlos needs ___ keys.', ok: ['his'], errs: { her: '<b>Her</b> es de una mujer. El dueño es Carlos: <b>his</b>.', he: '<b>He</b> es «él». «Sus», de él, es <b>his</b>.', their: '<b>Their</b> es de varios dueños. Es uno solo: <b>his</b>.', the: 'Falta decir de quién son: <b>his</b>.' }, frase: 'Carlos needs his keys.', porque: 'El dueño es Carlos: <b>his</b>. No importa que las llaves sean varias.' },
    { id: 's3', punto: 'sus', tipo: 'elegir', es: 'Él es mi jefe. Su oficina es grande.', q: 'He’s my boss. ___ office is big.', ops: ['His', 'Her', 'He'], ok: ['His'], frase: 'He’s my boss. His office is big.', porque: 'La oficina es de él: <b>his</b>.' },
    { id: 's4', punto: 'sus', tipo: 'ordenar', es: 'Hablás de Ana: «Su marido es ingeniero».', ok: ['Her husband is an engineer.'], frase: 'Her husband is an engineer.', porque: 'La dueña es Ana: <b>her</b>.' },
    { id: 's5', punto: 'sus', tipo: 'escribir', es: 'Ella es mi vecina. Su perro es grande.', q: 'She’s my neighbour. ___ dog is big.', ok: ['Her'], errs: { his: 'Mirá quién es la dueña: es ella. Va <b>her</b>.', she: '<b>She</b> es «ella». «Su», de ella, es <b>her</b>.', its: '<b>Its</b> sería de una cosa. La dueña es ella: <b>her</b>.' }, frase: 'She’s my neighbour. Her dog is big.', porque: 'El perro es de ella: <b>her</b>.' },
    { id: 's6', punto: 'sus', tipo: 'elegir', es: '¿Cuál habla del auto de un hombre?', q: '', ops: ['his car', 'her car', 'he car'], ok: ['his car'], frase: 'He likes his car.', porque: '<b>His</b> es «su», de él.' },

    { id: 'e1', punto: 'ellos', tipo: 'elegir', es: 'Mis padres están en su casa.', q: 'My parents are in ___ house.', ops: ['their', 'his', 'they'], ok: ['their'], frase: 'My parents are in their house.', porque: 'Los dueños son dos: <b>their</b>.' },
    { id: 'e2', punto: 'ellos', tipo: 'escribir', es: 'Ellos son mis vecinos. Su hija es enfermera.', q: 'They’re my neighbours. ___ daughter is a nurse.', ok: ['Their'], errs: { her: 'La hija es mujer, pero es de varios: <b>their</b>.', his: '<b>His</b> es de un solo hombre. Son varios: <b>their</b>.', they: '<b>They</b> es «ellos». «Su», de ellos, es <b>their</b>.', 'they’re': 'Suenan igual, pero <b>they’re</b> es «ellos son». «Su» es <b>their</b>.' }, frase: 'They’re my neighbours. Their daughter is a nurse.', porque: 'La hija es de varios: <b>their</b>.' },
    { id: 'e3', punto: 'ellos', tipo: 'elegir', es: 'Al perro le gusta su cama.', q: 'The dog likes ___ bed.', ops: ['its', 'it’s', 'it'], ok: ['its'], frase: 'The dog likes its bed.', porque: '«Su», de un animal, es <b>its</b>, sin apóstrofo.' },
    { id: 'e4', punto: 'ellos', tipo: 'ordenar', es: 'Hablás de tus padres: «Su auto es viejo».', ok: ['Their car is old.'], frase: 'Their car is old.', porque: 'Los dueños son dos: <b>their</b>.' },
    { id: 'e5', punto: 'ellos', tipo: 'escribir', es: 'Me gusta este hotel. Su restaurante es muy bueno.', q: 'I like this hotel. ___ restaurant is very good.', ok: ['Its'], casi: { 'it’s': 'Casi. <b>It’s</b>, con apóstrofo, es «it is». ¿Cómo se escribe «su»?', their: 'Se usa cuando pensás en la gente del hotel. Si hablás del lugar, ¿cuál va?' }, errs: { his: '<b>His</b> es de un hombre. El hotel es una cosa: <b>its</b>.', it: '<b>It</b> no dice de quién es: va <b>its</b>.' }, frase: 'I like this hotel. Its restaurant is very good.', porque: '«Su», de una cosa, es <b>its</b>, sin apóstrofo.' },
    { id: 'e6', punto: 'ellos', tipo: 'elegir', es: 'Es muy viejo.', q: '___ very old.', ops: ['It’s', 'Its', 'It'], ok: ['It’s'], frase: 'It’s very old.', porque: 'Acá es <b>it is</b>, así que lleva apóstrofo.' },

    { id: 'n1', punto: 'nombre', tipo: 'elegir', es: 'El auto de Ana es rojo.', q: '___ is red.', ops: ['Ana’s car', 'The car of Ana', 'Ana car'], ok: ['Ana’s car'], frase: 'Ana’s car is red.', porque: 'Primero la dueña con <b>’s</b> y después la cosa.' },
    { id: 'n2', punto: 'nombre', tipo: 'escribir', pide: 'Usá «Leo»', es: 'Es el perro de Leo.', q: 'It’s ___ dog.', ok: ['Leo’s'], casi: { Leos: 'Casi. Falta el apóstrofo que separa el nombre de la <b>s</b>.' }, errs: { Leo: 'Falta la marca del dueño: <b>Leo’s</b>.', 'the Leo’s': 'Antes del nombre no va <b>the</b>.' }, frase: 'It’s Leo’s dog.', porque: 'El dueño lleva <b>’s</b> y va antes de la cosa.' },
    { id: 'n3', punto: 'nombre', tipo: 'elegir', es: '¿Dónde está la casa de tu hermana?', q: 'Where is ___ house?', ops: ['your sister’s', 'your sister', 'the your sister’s'], ok: ['your sister’s'], frase: 'Where is your sister’s house?', porque: '<b>’s</b> va pegado al dueño: <b>your sister’s</b>.' },
    { id: 'n4', punto: 'nombre', tipo: 'ordenar', es: 'El jefe de Marta es amable.', ok: ['Marta’s boss is friendly.'], frase: 'Marta’s boss is friendly.', porque: 'Primero <b>Marta’s</b> y después <b>boss</b>.' },
    { id: 'n5', punto: 'nombre', tipo: 'escribir', pide: 'Usá «dad» y «office»', es: 'La oficina de mi papá es grande.', q: '___ is big.', ok: ['My dad’s office'], casi: { 'My dads office': 'Casi. Falta el apóstrofo en <b>dad’s</b>.', 'The office of my dad': 'Se entiende, pero con personas se da vuelta. ¿Cómo queda con <b>’s</b>?' }, errs: { 'My dad office': 'Falta la marca del dueño: <b>dad’s</b>.', 'The my dad’s office': 'Antes de <b>my</b> no va <b>the</b>.', 'My office’s dad': 'Está al revés: primero el dueño, <b>my dad’s</b>.' }, frase: 'My dad’s office is big.', porque: 'Primero el dueño, <b>my dad’s</b>, y después <b>office</b>.' },
    { id: 'n6', punto: 'nombre', tipo: 'elegir', es: '¿En cuál «’s» quiere decir «es»?', q: '', ops: ['Ana’s a nurse.', 'Ana’s car is new.', 'I like Ana’s house.'], ok: ['Ana’s a nurse.'], frase: 'Ana’s a nurse.', porque: 'Es <b>Ana is a nurse</b>. En las otras, después viene algo que es de Ana.' },

    { id: 'v1', punto: 'varios', tipo: 'elegir', es: 'La casa de mis padres es vieja.', q: 'My ___ house is old.', ops: ['parents’', 'parents’s', 'parents'], ok: ['parents’'], frase: 'My parents’ house is old.', porque: '<b>Parents</b> ya termina en -s: solo el apóstrofo.' },
    { id: 'v2', punto: 'varios', tipo: 'escribir', pide: 'Usá «brothers»', es: 'El auto de mis hermanos es viejo.', q: 'My ___ car is old.', ok: ['brothers’'], casi: { brothers: 'Casi. Falta el apóstrofo que marca a los dueños. ¿Dónde va?' }, errs: { 'brother’s': 'Eso es de <b>un</b> hermano. Son varios: <b>brothers’</b>.', 'brothers’s': 'Después de la <b>-s</b> del plural va solo el apóstrofo.', brother: 'Son varios hermanos y son los dueños: <b>brothers’</b>.' }, frase: 'My brothers’ car is old.', porque: 'Plural en -s: el apóstrofo va al final.' },
    { id: 'v3', punto: 'varios', tipo: 'elegir', es: 'El cuarto de los chicos es grande.', q: 'The ___ room is big.', ops: ['children’s', 'childrens’', 'children'], ok: ['children’s'], frase: 'The children’s room is big.', porque: '<b>Children</b> no termina en -s: lleva <b>’s</b>.' },
    { id: 'v4', punto: 'varios', tipo: 'ordenar', es: 'El gato de mis vecinos es blanco.', ok: ['My neighbours’ cat is white.'], frase: 'My neighbours’ cat is white.', porque: 'Primero los dueños, <b>my neighbours’</b>, y después <b>cat</b>.' },
    { id: 'v5', punto: 'varios', tipo: 'escribir', pide: 'Usá «women»', es: 'Necesito los nombres de las mujeres.', q: 'I need the ___ names.', ok: ['women’s'], casi: { womens: 'Casi. Falta el apóstrofo antes de la <b>s</b>.' }, errs: { 'womens’': '<b>Women</b> no termina en -s: el apóstrofo va antes, <b>women’s</b>.', women: 'Falta la marca de las dueñas: <b>women’s</b>.', 'woman’s': 'Eso es de <b>una</b> mujer. Son varias: <b>women’s</b>.' }, frase: 'I need the women’s names.', porque: '<b>Women</b> no termina en -s: lleva <b>’s</b>.' },
    { id: 'v6', punto: 'varios', tipo: 'elegir', es: '¿Cuál habla de una sola hermana?', q: '', ops: ['my sister’s car', 'my sisters’ car', 'my sisters’ cars'], ok: ['my sister’s car'], frase: 'My sister’s car is new.', porque: 'El apóstrofo antes de la <b>s</b> marca una sola dueña.' },

    { id: 'q1', punto: 'quien', tipo: 'elegir', es: '¿De quién es este bolso?', q: '___ bag is this?', ops: ['Whose', 'Who’s', 'Who'], ok: ['Whose'], frase: 'Whose bag is this?', porque: '«De quién» es <b>whose</b>.' },
    { id: 'q2', punto: 'quien', tipo: 'escribir', es: '¿De quién es ese teléfono?', q: '___ phone is that?', ok: ['Whose'], errs: { 'who’s': 'Suenan igual, pero <b>who’s</b> es «quién es». Va <b>whose</b>.', whos: 'Para «de quién» se escribe <b>whose</b>.', who: '<b>Who</b> es «quién». «De quién» es <b>whose</b>.' }, frase: 'Whose phone is that?', porque: '«De quién» es <b>whose</b>, pegado a la cosa.' },
    { id: 'q3', punto: 'quien', tipo: 'elegir', es: '—¿De quién es este auto? —Es de Leo.', q: 'Whose car is this? It’s ___.', ops: ['Leo’s', 'of Leo', 'Leo'], ok: ['Leo’s'], frase: 'Whose car is this? It’s Leo’s.', porque: 'Alcanza con el dueño y <b>’s</b>.' },
    { id: 'q4', punto: 'quien', tipo: 'ordenar', es: '¿De quién son estas llaves?', ok: ['Whose keys are these?'], frase: 'Whose keys are these?', porque: 'La cosa va pegada a <b>whose</b>.' },
    { id: 'q5', punto: 'quien', tipo: 'escribir', pide: 'Usá «my sister»', es: '—¿De quién es este libro? —Es de mi hermana.', q: 'Whose book is this? It’s ___.', ok: ['my sister’s', 'my sister’s book'], casi: { 'my sisters': 'Casi. Falta el apóstrofo en <b>sister’s</b>.' }, errs: { 'my sister': 'Así dice «es mi hermana». Falta <b>’s</b>.', 'of my sister': 'No va <b>of</b>: el dueño lleva <b>’s</b>.' }, frase: 'Whose book is this? It’s my sister’s.', porque: 'Alcanza con la dueña y <b>’s</b>.' },
    { id: 'q6', punto: 'quien', tipo: 'elegir', es: '¿Quién es tu jefe?', q: '___ your boss?', ops: ['Who’s', 'Whose', 'Who'], ok: ['Who’s'], frase: 'Who’s your boss?', porque: '«Quién es» es <b>who’s</b>, la forma corta de <b>who is</b>.' },
  ],
  escribir: [
    { id: 'w1', es: 'Presentá a dos personas de tu familia y contá algo de cada una.', modelo: 'My brother is a cook. His restaurant is new. My sister lives with her husband.', trad: 'Mi hermano es cocinero. Su restaurante es nuevo. Mi hermana vive con su marido.', mirar: ['His es de él y her, de ella.', 'Mirá quién es el dueño, no la cosa.'] },
    { id: 'w2', es: 'Contá de quién son tres cosas que tengas cerca.', modelo: 'This is my phone. That’s Leo’s bag. Those are my parents’ keys.', trad: 'Este es mi teléfono. Ese es el bolso de Leo. Esas son las llaves de mis padres.', mirar: ['Primero el dueño y después la cosa.', 'Uno: ’s. Varios con -s: solo el apóstrofo.'] },
    { id: 'w3', es: 'Encontraste algo en el trabajo. Preguntá de quién es y contestá.', modelo: 'Whose glasses are these? They’re Marta’s.', trad: '¿De quién son estos lentes? Son de Marta.', mirar: ['La cosa va pegada a whose.', 'Whose es «de quién» y who’s, «quién es».'] },
  ],
  // Pronunciación escrita, con la misma notación que Technical English: la tilde marca la sílaba fuerte.
  pron: `a:a an:an ana:ána ana's:ánas and:and are:ar at:at bag:bag bed:bed big:big bike:báik black:blak book:buk books:buks boss:bos brother:bráder brother's:bráders brothers':bráders but:bat car:car carlos:cárlos cat:cat children:chíldren
children's:chíldrens cook:cuk dad:dad dad's:dads daughter:dóter doctor:dóctor dog:dog engineer:endyiníer friendly:fréndli friends':frends garden:gárden glasses:gláses good:gud got:got hands:jands have:jav he:ji he's:jis her:jer here:jíer
his:jis hotel:joutél house:jáus hungry:jángri husband:jásband i:ái in:in is:is it:it it's:its its:its keys:kíis laura:lóra laura's:lóras leo's:líous like:láik likes:láiks lives:livs man:man marta's:mártas martín:martín my:mái name:néim
names:néims need:níid needs:níids neighbour:néiber neighbours:néibers neighbours':néibers new:niu no:nóu nurse:ners office:ófis old:óuld our:áuer parents:pérents parents':pérents passport:pásport pen:pen phone:fóun red:red restaurant:réstorant
room:rum school:skul she:shi she's:shis sister:síster sister's:sísters sofía:sofía that:dat that's:dats the:de their:der these:díis they:déi they're:dér this:dis those:dóus very:véri wash:uósh we:ui what's:uáts where:uér white:uáit
who's:jus whose:jus with:uid women's:uímens yes:ies you:iu your:ior`,
};
