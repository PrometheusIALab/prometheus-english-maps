// Clase «el alfabeto». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A1-01 (oskarko, CC BY 4.0).
// En las frases con pronunciación no aparece la letra A sola: la pronunciación es por palabra y «a» ya es el artículo.
export default {
  id: 'A1-01',
  titulo: 'The alphabet: las letras y cómo deletrear', corto: 'el alfabeto',
  bajada: 'Vas a poder decir cada letra en inglés, deletrear una palabra y entender una sigla.',
  centro: { en: 'How do you spell it?', es: '¿Cómo se escribe?', texto: 'Cada letra tiene un nombre en inglés. Con esos nombres se deletrea, y se usa todo el tiempo: para dar un nombre, un mail o una dirección.' },
  ramas: [
    {
      punto: 'letras', titulo: 'Las 26 letras', resumen: 'Familias que riman',
      texto: ['El alfabeto inglés tiene <b>26 letras</b>: las del español, sin la ñ. Cinco son vocales: A, E, I, O, U. Cada letra tiene su nombre en inglés.', 'Es más fácil aprenderlas por familias que riman. La A se dice «ei» y rima con <b>say</b>; la B se dice «bi» y rima con <b>see</b>.'],
      cabezas: ['Rima con', 'Otra', 'Letras'],
      tabla: [['say', 'play', 'A, H, J, K'], ['see', 'three', 'B, C, D, E, G, P, T, V'], ['ten', 'red', 'F, L, M, N, S, X, Z'], ['my', 'five', 'I, Y'], ['no', 'go', 'O'], ['you', 'new', 'Q, U, W'], ['are', 'car', 'R']],
      frases: [['There are twenty-six letters.', 'Hay veintiséis letras.'], ['K rhymes with say.', 'La K rima con say.'], ['The letter O sounds like no.', 'La letra O suena como no.']],
      error: ['There are twenty-seven letters.', 'There are twenty-six letters.'],
      guiada: { es: '¿Qué letra rima con «my»?', q: 'The letter ___ rhymes with my.', frase: 'The letter I rhymes with my.', ok: 'I', ops: { I: 'La I se dice «ai», como <b>my</b>.', E: 'La E se dice «i» y rima con <b>three</b>.', A: 'La A se dice «ei» y rima con <b>say</b>.' } },
    },
    {
      punto: 'traviesas', titulo: 'Las que engañan', resumen: 'E, I, G, J',
      texto: ['Algunas letras se dicen distinto que en español. La <b>E</b> se dice «i» y la <b>I</b> se dice «ai». La <b>G</b> se dice «yi» y la <b>J</b>, «yei»: al revés de lo que parece.', 'La <b>H</b> se dice «eich», la <b>R</b> suena como <b>are</b>, la <b>W</b> es «dábel-iu» (dos U) y la <b>Y</b> suena igual que <b>why</b>. La <b>Z</b> es «zed» en Inglaterra y «zi» en Estados Unidos.'],
      cabezas: ['Letra', 'Como en', 'Se dice'],
      tabla: [['E', 'three', '«i»'], ['I', 'my', '«ai»'], ['G', 'see', '«yi»'], ['J', 'say', '«yei»'], ['R', 'are', '«ar»'], ['Y', 'why', '«uai»']],
      frases: [['G is for green.', 'La G es de green.'], ['J is for juice.', 'La J es de juice.'], ['W is double U.', 'La W es dos U.']],
      error: ['I: «i»', 'I: «ai», como my'],
      guiada: { es: 'Te dictan «yi». ¿Qué letra es?', q: 'It’s the letter ___.', frase: 'It’s the letter G.', ok: 'G', ops: { G: 'La G se dice «yi».', J: 'La J se dice «yei», con la e.', E: 'La E se dice «i», sin la y.' } },
    },
    {
      punto: 'deletrear', titulo: 'Deletrear', resumen: 'How do you spell…?',
      texto: ['<b>Spell</b> es «deletrear»: decir una palabra letra por letra. La pregunta es <b>How do you spell…?</b>', 'Cuando hay dos letras iguales juntas se dice <b>double</b>: book es B, <b>double O</b>, K.'],
      frases: [['How do you spell your name?', '¿Cómo se escribe tu nombre?'], ['Book: B, double O, K.', 'Book: B, dos O, K.'], ['Can you spell that, please?', '¿Me lo deletreás, por favor?']],
      error: ['How do you write it? (letra por letra)', 'How do you spell it?'],
      guiada: { es: 'Coffee: C, O, dos F, dos E.', q: 'C, O, ___ F, double E.', frase: 'C, O, double F, double E.', ok: 'double', ops: { two: 'Se entiende, pero para letras juntas se dice <b>double</b>.', double: 'Dos letras iguales juntas: <b>double</b>.', twice: '<b>Twice</b> es «dos veces». Para letras juntas va <b>double</b>.' } },
    },
    {
      punto: 'mayusculas', titulo: 'Mayúsculas', resumen: 'Capital letters',
      texto: ['En inglés van con mayúscula más palabras que en español: <b>I</b> (yo), los nombres, los días, los meses, los países, las ciudades, los idiomas y las nacionalidades.', 'Mayúscula se dice <b>capital letter</b>. Como en español, la primera palabra de una oración también va con mayúscula.'],
      cabezas: ['Inglés', 'Otro', 'Español'],
      tabla: [['I', 'Ana', 'yo, nombres'], ['Monday', 'March', 'días, meses'], ['Spain', 'London', 'países, ciudades'], ['English', 'Spanish', 'idiomas']],
      frases: [['I live in Spain.', 'Vivo en España.'], ['The meeting is on Friday.', 'La reunión es el viernes.'], ['She speaks English.', 'Habla inglés.']],
      error: ['i speak english.', 'I speak English.'],
      guiada: { es: 'Mi cumpleaños es en mayo.', q: 'My birthday is in ___.', frase: 'My birthday is in May.', ok: 'May', ops: { May: 'Los meses van siempre con mayúscula.', may: 'Los meses van siempre con mayúscula: <b>May</b>.', mayo: 'En inglés es <b>May</b>, con mayúscula.' } },
    },
    {
      punto: 'mudas', titulo: 'Letras que no suenan', resumen: 'Knee, write, hour',
      texto: ['Algunas letras se escriben pero no se dicen. La <b>k</b> antes de n no suena: <b>knee</b>. La <b>w</b> antes de r tampoco: <b>write</b>.', 'Tampoco suenan la <b>b</b> después de m (<b>lamb</b>), la <b>h</b> de <b>hour</b> y la <b>gh</b> de <b>night</b>. En <b>Wednesday</b>, la primera d no se dice.'],
      cabezas: ['Palabra', 'Otra igual', 'No suena'],
      tabla: [['knee', 'know', 'k'], ['write', 'wrong', 'w'], ['lamb', 'climb', 'b'], ['hour', 'honest', 'h'], ['night', 'light', 'gh']],
      frases: [['My knee hurts.', 'Me duele la rodilla.'], ['I can write in English.', 'Sé escribir en inglés.'], ['See you in an hour.', 'Nos vemos en una hora.']],
      error: ['knee: «k-ni»', 'knee: «ni»'],
      guiada: { es: '¿Qué letra no suena en «write»?', q: 'In write, the ___ is silent.', frase: 'In write, the W is silent.', ok: 'W', ops: { W: 'Antes de r, la w no suena: «ráit».', R: 'La r sí suena.', T: 'La t sí suena.' } },
    },
    {
      punto: 'siglas', titulo: 'Siglas', resumen: 'TV, OK, UK',
      texto: ['Muchas siglas se dicen letra por letra, con los nombres en inglés: <b>TV</b> es «ti-vi» y <b>PC</b> es «pi-si».', 'Algunas ya las usás en español, como <b>OK</b> y <b>DJ</b>. Otras: <b>UK</b> viene de <b>United Kingdom</b>, Reino Unido; <b>USA</b>, de <b>United States of America</b>, y <b>ID</b>, de <b>identity</b>, el documento.'],
      cabezas: ['Sigla', 'Ejemplo', 'Español'],
      tabla: [['TV', 'watch TV', 'tele'], ['UK', 'the UK', 'Reino Unido'], ['USA', 'the USA', 'Estados Unidos'], ['ID', 'your ID', 'documento']],
      frases: [['I watch TV at night.', 'Miro tele a la noche.'], ['Is that OK?', '¿Está bien?'], ['Show me your ID, please.', 'Mostrame tu documento, por favor.']],
      error: ['TV: «te-ve»', 'TV: «ti-vi»'],
      guiada: { es: 'Te dicen «iu-kei». ¿Qué sigla es?', q: 'London is in the ___.', frase: 'London is in the UK.', ok: 'UK', ops: { UK: 'La U se dice «iu» y la K, «kei».', UQ: 'La Q se dice «kiu», no «kei».', EK: 'La E se dice «i», no «iu».' } },
    },
  ],
  dialogo: {
    titulo: 'El primer día de clase', texto: 'La profe anota los nombres de los alumnos nuevos.',
    lineas: [
      ['Profe', 'Hello! How do you spell your name?', '¡Hola! ¿Cómo se escribe tu nombre?', 'deletrear'],
      ['Leo', 'L-E-O. Leo, with a capital L.', 'L-E-O. Leo, con L mayúscula.', 'mayusculas'],
      ['Profe', 'Is the second letter E or I?', '¿La segunda letra es E o I?', 'traviesas'],
      ['Leo', 'E. It rhymes with three.', 'E. Rima con three.', 'letras'],
      ['Profe', 'OK. Now write today’s day: Wednesday.', 'Bien. Ahora escribí qué día es hoy: miércoles.', 'siglas'],
      ['Leo', 'The first D is silent, right?', 'La primera D no suena, ¿no?', 'mudas'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'l1', punto: 'letras', tipo: 'elegir', es: '¿Qué letra rima con «three»?', q: '', ops: ['B', 'F', 'K'], ok: ['B'], frase: 'B', porque: 'La B se dice «bi», como three. La F es «ef» y la K, «kei».' },
    { id: 'l2', punto: 'letras', tipo: 'escribir', es: '¿Qué vocal se dice «ou», como en «no»?', q: 'The letter ___.', ok: ['O'], errs: { U: 'La U se dice «iu», como you.', A: 'La A se dice «ei», como say.', I: 'La I se dice «ai», como my.' }, frase: 'The letter O.', porque: 'La O se dice «ou» y rima con <b>no</b> y <b>go</b>.' },
    { id: 'l3', punto: 'letras', tipo: 'ordenar', es: 'Hay veintiséis letras.', ok: ['There are twenty-six letters.'], frase: 'There are twenty-six letters.', porque: '<b>There are</b> y después cuántas.' },
    { id: 'l4', punto: 'letras', tipo: 'elegir', es: '¿Qué letra se dice «el»?', q: '', ops: ['L', 'E', 'I'], ok: ['L'], frase: 'L', porque: 'La L es de la familia de <b>ten</b>: «el». La E se dice «i».' },
    { id: 'l5', punto: 'letras', tipo: 'escribir', letras: true, es: '¿Cuántas vocales tiene el alfabeto inglés?', q: 'There are ___ vowels.', ok: ['five'], errs: { six: 'Son A, E, I, O y U: <b>five</b>.', four: 'Son A, E, I, O y U: <b>five</b>.', 'twenty-one': 'Esas son las consonantes. Las vocales son <b>five</b>.' }, frase: 'There are five vowels.', porque: 'Las vocales son A, E, I, O y U, como en español.' },
    { id: 'l6', punto: 'letras', tipo: 'elegir', es: '¿Qué letra rima con «you»?', q: '', ops: ['Q', 'K', 'G'], ok: ['Q'], frase: 'Q', porque: 'La Q se dice «kiu». La K es «kei» y la G, «yi».' },

    { id: 't1', punto: 'traviesas', tipo: 'elegir', es: 'En inglés, ¿cómo se dice la letra G?', q: '', ops: ['«yi»', '«yei»', '«ge»'], ok: ['«yi»'], frase: 'G', porque: 'La G rima con <b>see</b>: «yi». «Yei» es la J.' },
    { id: 't2', punto: 'traviesas', tipo: 'elegir', es: 'Te dictan «yei». ¿Qué letra es?', q: '', ops: ['J', 'G', 'Y'], ok: ['J'], frase: 'J', porque: 'La J rima con <b>say</b>: «yei».' },
    { id: 't3', punto: 'traviesas', tipo: 'escribir', es: 'Te dictan «i». Escribí la letra.', q: 'The letter ___.', ok: ['E'], errs: { I: 'La I se dice «ai». La que suena «i» es la <b>E</b>.', Y: 'La Y se dice «uai». La que suena «i» es la <b>E</b>.' }, frase: 'The letter E.', porque: 'La E se dice «i», como <b>three</b>.' },
    { id: 't4', punto: 'traviesas', tipo: 'ordenar', es: 'La Y suena como «why».', ok: ['Y sounds like why.'], frase: 'Y sounds like why.', porque: 'La Y se dice «uai», igual que <b>why</b>.' },
    { id: 't5', punto: 'traviesas', tipo: 'elegir', es: '¿Cómo se dice la letra R?', q: '', ops: ['como «are»', '«erre»', '«ri»'], ok: ['como «are»'], frase: 'R', porque: 'La R suena igual que <b>are</b>.' },
    { id: 't6', punto: 'traviesas', tipo: 'escribir', es: 'Te dictan «eich». Escribí la letra.', q: 'The letter ___.', ok: ['H'], errs: { A: 'La A se dice «ei», sin «ch».', J: 'La J se dice «yei».', K: 'La K se dice «kei».' }, frase: 'The letter H.', porque: 'La H se dice «eich». En las palabras casi siempre suena, como una j suave: <b>house</b>.' },

    { id: 'd1', punto: 'deletrear', tipo: 'elegir', es: 'Te deletrean «di · ou · yi». ¿Qué palabra es?', q: '', ops: ['dog', 'dig', 'jog'], ok: ['dog'], frase: 'dog', porque: '«Di» es D, «ou» es O y «yi» es G.' },
    { id: 'd2', punto: 'deletrear', tipo: 'escribir', es: 'Te deletrean «bi · ai · kei · i». Escribí la palabra.', q: 'The word is ___.', ok: ['bike'], errs: { bake: '«Ai» es la I. La A se dice «ei».', beke: '«Ai» es la I, no la E.', baik: 'Se escribe como te la deletrearon: B, I, K, E.', bice: '«Kei» es la K. La C se dice «si».' }, frase: 'The word is bike.', porque: 'B, I, K, E: <b>bike</b>, bicicleta.' },
    { id: 'd3', punto: 'deletrear', tipo: 'ordenar', es: '¿Cómo se escribe tu nombre?', ok: ['How do you spell your name?'], frase: 'How do you spell your name?', porque: '<b>How do you spell</b> y después la palabra.' },
    { id: 'd4', punto: 'deletrear', tipo: 'elegir', es: '¿Cómo se deletrea «book»?', q: '', ops: ['B, double O, K', 'B, O, K', 'B, two O, K'], ok: ['B, double O, K'], frase: 'Book: B, double O, K.', porque: 'Las dos O juntas son <b>double O</b>.' },
    { id: 'd5', punto: 'deletrear', tipo: 'escribir', es: '¿Me lo deletreás, por favor?', q: 'Can you ___ that, please?', ok: ['spell'], errs: { write: '<b>Write</b> es escribir. «Deletrear» es <b>spell</b>.', say: '<b>Say</b> es decir. «Deletrear» es <b>spell</b>.', repeat: '<b>Repeat</b> es repetir. «Deletrear» es <b>spell</b>.' }, casi: { spel: 'Casi: termina con dos l, <b>spell</b>.' }, frase: 'Can you spell that, please?', porque: '«Deletrear» es <b>spell</b>.' },
    { id: 'd6', punto: 'deletrear', tipo: 'elegir', es: 'Te deletrean «si · ou · double ef · double i». ¿Qué palabra es?', q: '', ops: ['coffee', 'cofee', 'coffe'], ok: ['coffee'], frase: 'coffee', porque: 'Dos F y dos E: <b>coffee</b>.' },

    { id: 'm1', punto: 'mayusculas', tipo: 'elegir', es: '¿Cuál está bien escrita?', q: '', ops: ['I live in Spain.', 'i live in Spain.', 'I live in spain.'], ok: ['I live in Spain.'], frase: 'I live in Spain.', porque: '<b>I</b> y los países van siempre con mayúscula.' },
    { id: 'm2', punto: 'mayusculas', tipo: 'elegir', es: 'Elegí la frase con las mayúsculas bien puestas: «la clase es el lunes».', q: '', ops: ['The class is on Monday.', 'The class is on monday.', 'the Class is on Monday.'], ok: ['The class is on Monday.'], frase: 'The class is on Monday.', porque: 'Los días van con mayúscula, y también la primera palabra.' },
    { id: 'm3', punto: 'mayusculas', tipo: 'ordenar', es: 'Hablo inglés y español.', ok: ['I speak English and Spanish.', 'I speak Spanish and English.'], frase: 'I speak English and Spanish.', porque: 'Los idiomas van con mayúscula: <b>English</b>, <b>Spanish</b>.' },
    { id: 'm4', punto: 'mayusculas', tipo: 'elegir', es: '¿Qué palabra va siempre con mayúscula?', q: '', ops: ['English', 'house', 'green'], ok: ['English'], frase: 'English', porque: 'Los idiomas y las nacionalidades van siempre con mayúscula.' },
    { id: 'm5', punto: 'mayusculas', tipo: 'escribir', es: 'Escribí «marzo» en inglés.', q: 'The course starts in ___.', ok: ['March'], errs: { Marzo: 'En inglés es <b>March</b>.', Mars: '<b>Mars</b> es el planeta Marte. Marzo es <b>March</b>.', May: '<b>May</b> es mayo. Marzo es <b>March</b>.' }, casi: { Marh: 'Casi: termina en <b>ch</b>.', Marc: 'Casi: termina en <b>ch</b>.' }, frase: 'The course starts in March.', porque: 'Marzo es <b>March</b>, siempre con mayúscula.' },
    { id: 'm6', punto: 'mayusculas', tipo: 'elegir', es: '¿Por qué va con mayúscula la I de «Can I go?»?', q: '', ops: ['Porque «yo» siempre va con mayúscula', 'Porque va después de can', 'Porque es una pregunta'], ok: ['Porque «yo» siempre va con mayúscula'], frase: 'Can I go?', porque: '<b>I</b>, «yo», va siempre con mayúscula, en cualquier lugar de la oración.' },

    { id: 'u1', punto: 'mudas', tipo: 'elegir', es: '¿Qué letra no suena en «knee»?', q: '', ops: ['k', 'n', 'e'], ok: ['k'], frase: 'knee', porque: 'Antes de n, la k no suena: «níi».' },
    { id: 'u2', punto: 'mudas', tipo: 'elegir', es: '¿Qué letra no suena en «hour»?', q: '', ops: ['h', 'o', 'r'], ok: ['h'], frase: 'hour', porque: 'En <b>hour</b> la h no suena. Por eso se dice <b>an hour</b>.' },
    { id: 'u3', punto: 'mudas', tipo: 'escribir', es: 'Escribí «noche» en inglés: lleva dos letras que no suenan.', q: 'Good ___!', ok: ['night'], errs: { knight: '<b>Knight</b> es «caballero»: suena igual, pero lleva k. Noche es <b>night</b>.', nait: 'Así suena. Se escribe con <b>gh</b>, que no suena: <b>night</b>.' }, casi: { nite: 'Se ve en carteles informales. La forma correcta es <b>night</b>.', nigth: 'Casi: la <b>gh</b> va antes de la t.', nigt: 'Casi: falta la h de <b>gh</b>.' }, frase: 'Good night!', porque: 'La <b>gh</b> de <b>night</b> no suena.' },
    { id: 'u4', punto: 'mudas', tipo: 'ordenar', es: 'La B de «lamb» no suena.', ok: ['The B in lamb is silent.'], frase: 'The B in lamb is silent.', porque: '<b>Silent</b> es «muda», que no suena.' },
    { id: 'u5', punto: 'mudas', tipo: 'escribir', es: 'Escribí «escribo» en inglés: empieza con una letra que no suena.', q: 'I ___ emails every day.', ok: ['write'], errs: { rite: 'Falta la w del principio, que no suena: <b>write</b>.', right: '<b>Right</b> suena igual, pero es «correcto» o «derecha». Escribir es <b>write</b>.' }, casi: { wirte: 'Casi: primero <b>wr</b> y después <b>ite</b>.', writte: 'Casi: lleva una sola t.', writes: 'Con <b>I</b> va sin -s: <b>write</b>.' }, frase: 'I write emails every day.', porque: 'Antes de r, la w no suena: <b>write</b>.' },
    { id: 'u6', punto: 'mudas', tipo: 'elegir', es: '¿En cuál de estas palabras suenan todas las letras?', q: '', ops: ['dog', 'knee', 'lamb'], ok: ['dog'], frase: 'dog', porque: 'En <b>knee</b> no suena la k y en <b>lamb</b>, la b.' },

    { id: 's1', punto: 'siglas', tipo: 'elegir', es: '¿Cómo se dice «TV»?', q: '', ops: ['«ti-vi»', '«te-ve»', '«tiv»'], ok: ['«ti-vi»'], frase: 'TV', porque: 'Letra por letra: T es «ti» y V es «vi».' },
    { id: 's2', punto: 'siglas', tipo: 'escribir', es: 'Escribí la sigla de «Reino Unido».', q: 'Oxford is in the ___.', ok: ['UK'], errs: { RU: 'En inglés es <b>United Kingdom</b>: <b>UK</b>.', England: 'Oxford está en Inglaterra, pero acá va la sigla de Reino Unido: <b>UK</b>.', USA: '<b>USA</b> es Estados Unidos. Reino Unido es <b>UK</b>.' }, frase: 'Oxford is in the UK.', porque: '<b>UK</b> viene de <b>United Kingdom</b>.' },
    { id: 's3', punto: 'siglas', tipo: 'ordenar', es: 'Todo está bien.', ok: ['Everything is OK.'], frase: 'Everything is OK.', porque: '<b>OK</b> se dice «ou-kei».' },
    { id: 's4', punto: 'siglas', tipo: 'elegir', es: 'Te dicen «di-yei». ¿Qué sigla es?', q: '', ops: ['DJ', 'DG', 'DY'], ok: ['DJ'], frase: 'DJ', porque: '«Yei» es la J. La G se dice «yi».' },
    { id: 's5', punto: 'siglas', tipo: 'escribir', es: 'Escribí la sigla de «Estados Unidos».', q: 'New York is in the ___.', ok: ['USA', 'US'], errs: { EEUU: 'En inglés es <b>United States</b>: <b>USA</b>.', 'EE UU': 'En inglés es <b>United States</b>: <b>USA</b>.', UK: '<b>UK</b> es Reino Unido. Estados Unidos es <b>USA</b>.' }, frase: 'New York is in the USA.', porque: '<b>USA</b> viene de <b>United States of America</b>. También se dice <b>US</b>.' },
    { id: 's6', punto: 'siglas', tipo: 'elegir', es: '¿Cómo se dice «PC»?', q: '', ops: ['«pi-si»', '«pe-ce»', '«pi-ke»'], ok: ['«pi-si»'], frase: 'PC', porque: 'P es «pi» y C es «si».' },
  ],
  escribir: [
    { id: 'w1', es: 'Elegí una palabra de esta clase y escribí cómo se deletrea, con double donde haga falta.', modelo: 'Coffee: C, O, double F, double E.', trad: 'Coffee: C, O, dos F, dos E.', mirar: ['Dos letras iguales juntas: double.', 'La E se dice «i».'] },
    { id: 'w2', es: 'Escribí tres siglas que uses seguido.', modelo: 'I use TV, PC and OK every day.', trad: 'Uso TV, PC y OK todos los días.', mirar: ['Las siglas se dicen letra por letra.', 'TV es «ti-vi».'] },
    { id: 'w3', es: 'Escribí una oración con un día y un mes, con las mayúsculas en su lugar.', modelo: 'The course starts on Monday, in March.', trad: 'El curso empieza un lunes, en marzo.', mirar: ['Los días y los meses van con mayúscula.', 'I, «yo», también.'] },
  ],
  pron: `a:a an:an ana:ána and:and are:ar at:at b:bi bike:báik birthday:bérzdei book:buk c:si can:can capital:cápital car:car class:clas climb:cláim coffee:cófi course:cors d:di day:déi dj:diyéi do:du dog:dog double:dábol e:i emails:íimeils
english:ínglish every:évri everything:évrizing f:ef first:ferst five:fáiv for:for friday:fráidei g:yi go:góu good:gud green:gríin h:éich hello:jelóu honest:ónest hour:áuer how:jáu hurts:jerts i:ái id:aidí in:in is:is it:it it's:its
j:yéi juice:dyus k:kéi knee:níi know:nóu l:el lamb:lam leo:líou letter:léter letters:léters light:láit like:láik live:liv london:lándon march:march may:méi me:mi meeting:míiting monday:mándei my:mái name:néim new:niu night:náit no:nóu
now:náu o:óu ok:oukéi on:on or:or oxford:óksford pc:pisí play:pléi please:plíis q:kiu r:ar red:red rhymes:ráims right:ráit say:séi second:sécond see:síi she:shi show:shóu silent:sáilent six:siks sounds:sáunds spain:spéin spanish:spánish
speak:spíik speaks:spíiks spell:spel starts:starts ten:ten that:dat the:de there:der three:zri today's:tudéis tv:tiví twenty:tuénti u:iu uk:iukéi usa:iuesséi use:iús vowels:váuels w:dábeliu watch:uóch wednesday:uénsdei why:uái with:uid
word:uérd write:ráit wrong:rong y:uái york:iork you:iu your:ior`,
};
