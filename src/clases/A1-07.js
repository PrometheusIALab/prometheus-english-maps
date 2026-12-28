// Clase «plurales». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A1-07 (oskarko, CC BY 4.0).
export default {
  id: 'A1-07',
  titulo: 'Plurales: más de uno', corto: 'plurales',
  bajada: 'Vas a poder hablar de dos, tres o muchas cosas y personas sin errores.',
  centro: { en: 'one key, two keys', es: 'uno y muchos', texto: 'Casi siempre alcanza con agregar una <b>-s</b>, como en español. Hay algunas terminaciones que cambian y unas pocas palabras que se aprenden de memoria.' },
  ramas: [
    {
      punto: 'ese', titulo: 'Casi todas: -s', resumen: 'One car, two cars',
      texto: ['Para decir más de uno, agregá <b>-s</b>: one car, two car<b>s</b>. Va después de cualquier número desde dos, y también después de <b>a lot of</b>, que es «muchos».', 'Lo que no cambia es la palabra que describe: two <b>new</b> cars. En español decimos «nuevos»; en inglés, <b>new</b> queda igual.'],
      frases: [['I’ve got two brothers.', 'Tengo dos hermanos.'], ['We need four chairs.', 'Necesitamos cuatro sillas.'], ['She has got a lot of books.', 'Ella tiene muchos libros.']],
      error: ['I’ve got two news cars.', 'I’ve got two new cars.'],
      guiada: { es: 'Tengo tres perros.', q: 'I’ve got three ___.', frase: 'I’ve got three dogs.', ok: 'dogs', ops: { dog: 'Son tres: falta la <b>-s</b>.', dogs: 'Más de uno: <b>dog</b> y una <b>-s</b>.', doges: 'La <b>-es</b> es para otras terminaciones. Acá alcanza con <b>-s</b>.' } },
    },
    {
      punto: 'es', titulo: 'Con -es', resumen: 'Bus, box, watch, glass',
      texto: ['Si la palabra termina en <b>-s</b>, <b>-sh</b>, <b>-ch</b> o <b>-x</b>, se agrega <b>-es</b>: one bus, two bus<b>es</b>. Sin esa <b>e</b> no se podría pronunciar.', '<b>Tomato</b> y <b>potato</b> también llevan -es: tomato<b>es</b>, potato<b>es</b>. Pero <b>photo</b> lleva solo -s: photo<b>s</b>.'],
      cabezas: ['Uno', 'Más de uno', 'Termina en'],
      tabla: [['bus', 'buses', '-s'], ['dish', 'dishes', '-sh'], ['watch', 'watches', '-ch'], ['box', 'boxes', '-x']],
      frases: [['We need six glasses.', 'Necesitamos seis vasos.'], ['The boxes are in the car.', 'Las cajas están en el auto.'], ['I’ve got two watches.', 'Tengo dos relojes.']],
      error: ['I need two boxs.', 'I need two boxes.'],
      guiada: { es: 'Necesito cinco cajas.', q: 'I need five ___.', frase: 'I need five boxes.', ok: 'boxes', ops: { boxs: '<b>Box</b> termina en <b>-x</b>: lleva <b>-es</b>.', boxes: 'Termina en <b>-x</b>, así que lleva <b>-es</b>.', box: 'Son cinco: hace falta el plural, <b>boxes</b>.' } },
    },
    {
      punto: 'ies', titulo: 'Palabras con -y', resumen: 'City, cities. Key, keys',
      texto: ['Mirá la letra que está <b>antes</b> de la y. Si es una consonante, la y se va y entra <b>-ies</b>: ci<b>t</b>y, cit<b>ies</b>.', 'Si es una vocal, la y se queda y solo se agrega <b>-s</b>: k<b>e</b>y, key<b>s</b>. Es la misma idea que study, studies y play, plays.'],
      frases: [['I like big cities.', 'Me gustan las ciudades grandes.'], ['Laura has got two babies.', 'Laura tiene dos bebés.'], ['The keys are on the table.', 'Las llaves están en la mesa.']],
      error: ['The babys are tired.', 'The babies are tired.'],
      guiada: { es: 'Mi hermana tiene dos bebés.', q: 'My sister has got two ___.', frase: 'My sister has got two babies.', ok: 'babies', ops: { babys: 'Antes de la <b>y</b> hay una <b>b</b>, consonante: la y cambia a <b>-ies</b>.', babies: 'Consonante y después <b>y</b>: entra <b>-ies</b>.', babyes: 'La <b>y</b> no se queda: cambia a <b>-ies</b>.' } },
    },
    {
      punto: 'ves', titulo: 'De -f a -ves', resumen: 'Knife, knives',
      texto: ['Varias palabras que terminan en <b>-f</b> o <b>-fe</b> cambian la f por una <b>v</b>: knife, kni<b>ves</b>; shelf, shel<b>ves</b>; wife, wi<b>ves</b>.', 'No son todas: <b>roof</b>, techo, hace roof<b>s</b>. Conviene aprender las más comunes de a una.'],
      frases: [['We need three knives.', 'Necesitamos tres cuchillos.'], ['The shelves are new.', 'Los estantes son nuevos.'], ['The leaves are on the car.', 'Las hojas están sobre el auto.']],
      error: ['I need two knifes.', 'I need two knives.'],
      guiada: { es: 'La cocina tiene cuatro estantes.', q: 'The kitchen has got four ___.', frase: 'The kitchen has got four shelves.', ok: 'shelves', ops: { shelfs: 'En <b>shelf</b> la f cambia a <b>v</b>: <b>shelves</b>.', shelves: 'La <b>f</b> pasa a <b>v</b> y se agrega <b>-es</b>.', shelvs: 'Falta la <b>e</b>: la terminación es <b>-ves</b>.' } },
    },
    {
      punto: 'cambian', titulo: 'Las que cambian', resumen: 'Child, children. Person, people',
      texto: ['Estas no llevan -s: tienen una forma propia. Son pocas y se usan todos los días.', '<b>Sheep</b>, oveja, no cambia nunca: one sheep, ten sheep.'],
      cabezas: ['Uno', 'Más de uno', 'En español'],
      tabla: [['child', 'children', 'hijo, chico'], ['person', 'people', 'persona'], ['man', 'men', 'hombre'], ['woman', 'women', 'mujer'], ['foot', 'feet', 'pie'], ['tooth', 'teeth', 'diente']],
      frases: [['I’ve got three children.', 'Tengo tres hijos.'], ['Ten people work here.', 'Diez personas trabajan acá.'], ['The two women are doctors.', 'Las dos mujeres son médicas.']],
      error: ['I’ve got two childs.', 'I’ve got two children.'],
      guiada: { es: 'Marta tiene dos hijos.', q: 'Marta has got two ___.', frase: 'Marta has got two children.', ok: 'children', ops: { childs: '<b>Child</b> no lleva -s. Cambia: <b>children</b>.', childrens: '<b>Children</b> ya es plural: no se le agrega nada.', children: 'Uno es <b>child</b> y dos o más, <b>children</b>.' } },
    },
    {
      punto: 'are', titulo: 'Con muchos, are', resumen: 'The keys are, people are',
      texto: ['Si hablás de más de uno, <b>to be</b> va en <b>are</b>: the key <b>is</b>, the keys <b>are</b>. Con los demás verbos, sin -s: the shops <b>open</b>.', 'Ojo con dos casos. «La gente es» se dice <b>people are</b>. Y un pantalón, <b>trousers</b>, o unos lentes, <b>glasses</b>, siempre van en plural.'],
      frases: [['People are friendly here.', 'La gente es amable acá.'], ['My trousers are new.', 'Mi pantalón es nuevo.'], ['The shops open at nine.', 'Los negocios abren a las nueve.']],
      error: ['People is friendly.', 'People are friendly.'],
      guiada: { es: 'Mis hijos están en la escuela.', q: 'My children ___ at school.', frase: 'My children are at school.', ok: 'are', ops: { is: '<b>Children</b> es plural, aunque no termine en -s: va <b>are</b>.', are: '<b>Children</b> es más de uno: va <b>are</b>.', am: '<b>Am</b> va solo con <b>I</b>.' } },
    },
  ],
  dialogo: {
    titulo: 'Preparar la cena', texto: 'Paula invitó a la familia de Diego y arman la mesa.',
    lineas: [
      ['Paula', 'How many people are in your family?', '¿Cuántas personas son en tu familia?', 'cambian'],
      ['Diego', 'Five. My sister has got two babies.', 'Cinco. Mi hermana tiene dos bebés.', 'ies'],
      ['Paula', 'Are the babies here today?', '¿Los bebés están acá hoy?', 'are'],
      ['Diego', 'No, they aren’t. We need three chairs.', 'No. Necesitamos tres sillas.', 'ese'],
      ['Paula', 'Great! And I need five glasses.', '¡Buenísimo! Y yo necesito cinco vasos.', 'es'],
      ['Diego', 'I’ve got the glasses and the knives.', 'Yo tengo los vasos y los cuchillos.', 'ves'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase)
  ejercicios: [
    { id: 's1', punto: 'ese', tipo: 'elegir', es: 'Tengo dos hermanas.', q: 'I’ve got two ___.', ops: ['sisters', 'sister', 'sisteres'], ok: ['sisters'], frase: 'I’ve got two sisters.', porque: 'Más de una: <b>sister</b> y una <b>-s</b>.' },
    { id: 's2', punto: 'ese', tipo: 'escribir', pide: 'Usá «book»', es: 'Necesito tres libros.', q: 'I need three ___.', ok: ['books'], errs: { book: 'Son tres: falta la <b>-s</b>.', bookes: 'Alcanza con <b>-s</b>: <b>books</b>.' }, frase: 'I need three books.', porque: 'Después de un número mayor que uno va el plural.' },
    { id: 's3', punto: 'ese', tipo: 'elegir', es: 'Tenemos dos autos nuevos.', q: 'We’ve got two ___.', ops: ['new cars', 'news cars', 'new car'], ok: ['new cars'], frase: 'We’ve got two new cars.', porque: '<b>New</b> no cambia. La <b>-s</b> va solo en <b>cars</b>.' },
    { id: 's4', punto: 'ese', tipo: 'ordenar', es: 'Ella tiene muchos amigos.', ok: ['She has got a lot of friends.'], frase: 'She has got a lot of friends.', porque: '<b>A lot of</b> es «muchos» y después va el plural.' },
    { id: 's5', punto: 'ese', tipo: 'escribir', pide: 'Escribí dos palabras, con «big» y «dog»', es: 'Tienen dos perros grandes.', q: 'They’ve got two ___.', ok: ['big dogs'], errs: { 'bigs dogs': '<b>Big</b> no lleva -s: solo cambia <b>dogs</b>.', 'dogs big': 'En inglés <b>big</b> va antes: <b>big dogs</b>.', 'big dog': 'Son dos: falta la <b>-s</b> en <b>dogs</b>.' }, casi: { 'large dogs': 'También es correcto. Acá practicamos <b>big</b>.' }, frase: 'They’ve got two big dogs.', porque: '<b>Big</b> va antes y no cambia. La <b>-s</b> va en <b>dogs</b>.' },
    { id: 's6', punto: 'ese', tipo: 'elegir', es: 'Necesito una silla.', q: 'I need one ___.', ops: ['chair', 'chairs', 'chaires'], ok: ['chair'], frase: 'I need one chair.', porque: 'Es una sola: va sin <b>-s</b>.' },

    { id: 'x1', punto: 'es', tipo: 'elegir', es: 'Dos colectivos paran acá.', q: 'Two ___ stop here.', ops: ['buses', 'bus', 'busies'], ok: ['buses'], frase: 'Two buses stop here.', porque: '<b>Bus</b> termina en <b>-s</b>: lleva <b>-es</b>.' },
    { id: 'x2', punto: 'es', tipo: 'escribir', pide: 'Usá «glass»', es: 'Necesitamos ocho vasos.', q: 'We need eight ___.', ok: ['glasses'], errs: { glass: 'Son ocho: hace falta el plural, <b>glasses</b>.', glasss: 'Termina en <b>-s</b>: lleva <b>-es</b>.', glases: 'Casi: <b>glass</b> tiene dos eses y las conserva.' }, frase: 'We need eight glasses.', porque: '<b>Glass</b> termina en <b>-s</b>: lleva <b>-es</b>.' },
    { id: 'x3', punto: 'es', tipo: 'elegir', es: '¿Cuál lleva «-es»?', q: '', ops: ['watch', 'phone', 'desk'], ok: ['watch'], frase: 'I’ve got two watches.', porque: '<b>Watch</b> termina en <b>-ch</b>. Las otras llevan solo -s.' },
    { id: 'x4', punto: 'es', tipo: 'escribir', pide: 'Usá «box»', es: 'Las cajas están en la oficina.', q: 'The ___ are in the office.', ok: ['boxes'], errs: { boxs: '<b>Box</b> termina en <b>-x</b>: lleva <b>-es</b>.', box: 'Son varias: <b>boxes</b>.' }, frase: 'The boxes are in the office.', porque: '<b>Box</b> termina en <b>-x</b>: lleva <b>-es</b>.' },
    { id: 'x5', punto: 'es', tipo: 'elegir', es: 'Necesito cuatro tomates.', q: 'I need four ___.', ops: ['tomatoes', 'tomatos', 'tomato'], ok: ['tomatoes'], frase: 'I need four tomatoes.', porque: '<b>Tomato</b> y <b>potato</b> llevan <b>-es</b>.' },
    { id: 'x6', punto: 'es', tipo: 'ordenar', es: 'Los platos están en la mesa.', ok: ['The dishes are on the table.'], frase: 'The dishes are on the table.', porque: '<b>Dish</b> termina en <b>-sh</b>: lleva <b>-es</b>.' },

    { id: 'y1', punto: 'ies', tipo: 'elegir', es: 'Me gustan las ciudades grandes.', q: 'I like big ___.', ops: ['cities', 'citys', 'cityes'], ok: ['cities'], frase: 'I like big cities.', porque: 'Antes de la <b>y</b> hay una <b>t</b>: entra <b>-ies</b>.' },
    { id: 'y2', punto: 'ies', tipo: 'escribir', pide: 'Usá «key»', es: 'Tengo tres llaves.', q: 'I’ve got three ___.', ok: ['keys'], errs: { keies: 'Antes de la <b>y</b> hay una vocal, <b>e</b>: la y se queda.', kies: 'Antes de la <b>y</b> hay una vocal, <b>e</b>: la y se queda.', key: 'Son tres: falta la <b>-s</b>.' }, frase: 'I’ve got three keys.', porque: 'Antes de la <b>y</b> hay una vocal: solo <b>-s</b>.' },
    { id: 'y3', punto: 'ies', tipo: 'elegir', es: '¿Cuál cambia la «y» por «-ies»?', q: '', ops: ['family', 'day', 'boy'], ok: ['family'], frase: 'The two families are here.', porque: 'En <b>family</b> hay una <b>l</b> antes de la y. En <b>day</b> y <b>boy</b> hay una vocal.' },
    { id: 'y4', punto: 'ies', tipo: 'escribir', pide: 'Usá «baby»', es: 'Los bebés tienen hambre.', q: 'The ___ are hungry.', ok: ['babies'], errs: { babys: 'Antes de la <b>y</b> hay una consonante: entra <b>-ies</b>.', baby: 'Son varios: <b>babies</b>.', babes: 'Falta la <b>i</b>: la terminación es <b>-ies</b>.' }, frase: 'The babies are hungry.', porque: 'Consonante y después <b>y</b>: entra <b>-ies</b>.' },
    { id: 'y5', punto: 'ies', tipo: 'elegir', es: 'Trabajo cinco días por semana.', q: 'I work five ___ a week.', ops: ['days', 'daies', 'day'], ok: ['days'], frase: 'I work five days a week.', porque: 'Antes de la <b>y</b> hay una <b>a</b>, vocal: solo <b>-s</b>.' },
    { id: 'y6', punto: 'ies', tipo: 'ordenar', es: 'Las llaves están en mi auto.', ok: ['The keys are in my car.'], frase: 'The keys are in my car.', porque: '<b>Key</b> tiene una vocal antes de la y: <b>keys</b>.' },

    { id: 'v1', punto: 'ves', tipo: 'elegir', es: 'Necesitamos dos cuchillos.', q: 'We need two ___.', ops: ['knives', 'knifes', 'knife'], ok: ['knives'], frase: 'We need two knives.', porque: 'En <b>knife</b>, la f cambia a <b>v</b>.' },
    { id: 'v2', punto: 'ves', tipo: 'escribir', pide: 'Usá «shelf»', es: 'Los estantes son viejos.', q: 'The ___ are old.', ok: ['shelves'], errs: { shelfs: 'La <b>f</b> cambia a <b>v</b>: <b>shelves</b>.', shelfes: 'La <b>f</b> cambia a <b>v</b>: <b>shelves</b>.', shelf: 'Son varios: <b>shelves</b>.' }, frase: 'The shelves are old.', porque: '<b>Shelf</b> pasa a <b>shelves</b>.' },
    { id: 'v3', punto: 'ves', tipo: 'elegir', es: '¿Cuál no cambia la «f»?', q: '', ops: ['roof', 'knife', 'wife'], ok: ['roof'], frase: 'The roofs are red.', porque: '<b>Roof</b> hace <b>roofs</b>. Las otras son <b>knives</b> y <b>wives</b>.' },
    { id: 'v4', punto: 'ves', tipo: 'ordenar', es: 'Los cuchillos están en la cocina.', ok: ['The knives are in the kitchen.'], frase: 'The knives are in the kitchen.', porque: '<b>Knife</b> pasa a <b>knives</b>.' },
    { id: 'v5', punto: 'ves', tipo: 'escribir', pide: 'Usá «leaf»', es: 'Las hojas son rojas.', q: 'The ___ are red.', ok: ['leaves'], errs: { leafs: 'La <b>f</b> cambia a <b>v</b>: <b>leaves</b>.', leafes: 'La <b>f</b> cambia a <b>v</b>: <b>leaves</b>.', leaf: 'Son varias: <b>leaves</b>.' }, frase: 'The leaves are red.', porque: '<b>Leaf</b> pasa a <b>leaves</b>.' },
    { id: 'v6', punto: 'ves', tipo: 'elegir', es: 'Sus esposas son médicas.', q: 'Their ___ are doctors.', ops: ['wives', 'wifes', 'wife'], ok: ['wives'], frase: 'Their wives are doctors.', porque: '<b>Wife</b> pasa a <b>wives</b>.' },

    { id: 'c1', punto: 'cambian', tipo: 'elegir', es: 'Laura tiene cuatro hijos.', q: 'Laura has got four ___.', ops: ['children', 'childs', 'childrens'], ok: ['children'], frase: 'Laura has got four children.', porque: '<b>Child</b> tiene forma propia: <b>children</b>.' },
    { id: 'c2', punto: 'cambian', tipo: 'escribir', pide: 'Usá «person»', es: 'Veinte personas trabajan en la oficina.', q: 'Twenty ___ work in the office.', ok: ['people'], casi: { persons: '<b>Persons</b> existe, pero se usa en textos legales. Para hablar, ¿cuál es la forma común?' }, errs: { peoples: '<b>People</b> ya es plural: va sin -s.', person: 'Son veinte: <b>people</b>.' }, frase: 'Twenty people work in the office.', porque: 'Una es <b>person</b> y varias, <b>people</b>.' },
    { id: 'c3', punto: 'cambian', tipo: 'elegir', es: 'Las mujeres están en la reunión.', q: 'The ___ are in the meeting.', ops: ['women', 'woman', 'womans'], ok: ['women'], frase: 'The women are in the meeting.', porque: 'Una es <b>woman</b> y varias, <b>women</b>.' },
    { id: 'c4', punto: 'cambian', tipo: 'escribir', pide: 'Usá «man»', es: 'Dos hombres trabajan acá.', q: 'Two ___ work here.', ok: ['men'], errs: { mans: '<b>Man</b> no lleva -s. Cambia la vocal: <b>men</b>.', mens: '<b>Men</b> ya es plural: va sin -s.', man: 'Son dos: <b>men</b>.' }, frase: 'Two men work here.', porque: 'Uno es <b>man</b> y varios, <b>men</b>.' },
    { id: 'c5', punto: 'cambian', tipo: 'elegir', es: 'Tengo los pies fríos.', q: 'My ___ are cold.', ops: ['feet', 'foots', 'foot'], ok: ['feet'], frase: 'My feet are cold.', porque: 'Uno es <b>foot</b> y dos, <b>feet</b>.' },
    { id: 'c6', punto: 'cambian', tipo: 'elegir', es: 'Mis padres tienen diez ovejas.', q: 'My parents have got ten ___.', ops: ['sheep', 'sheeps', 'sheepes'], ok: ['sheep'], frase: 'My parents have got ten sheep.', porque: '<b>Sheep</b> es igual para una y para muchas.' },

    { id: 'a1', punto: 'are', tipo: 'elegir', es: 'La gente es amable.', q: 'People ___ friendly.', ops: ['are', 'is', 'am'], ok: ['are'], frase: 'People are friendly.', porque: 'En inglés <b>people</b> es plural: va <b>are</b>.' },
    { id: 'a2', punto: 'are', tipo: 'escribir', es: 'Las llaves están acá.', q: 'The keys ___ here.', ok: ['are'], errs: { is: 'Son varias llaves: va <b>are</b>.', have: 'Para decir dónde está algo se usa to be: <b>are</b>.' }, frase: 'The keys are here.', porque: '<b>Keys</b> es más de una: va <b>are</b>.' },
    { id: 'a3', punto: 'are', tipo: 'ordenar', es: 'Los chicos están cansados.', ok: ['The children are tired.'], frase: 'The children are tired.', porque: '<b>Children</b> es plural: va <b>are</b>.' },
    { id: 'a4', punto: 'are', tipo: 'elegir', es: 'Los negocios cierran a las ocho.', q: 'The shops ___ at eight.', ops: ['close', 'closes', 'are close'], ok: ['close'], frase: 'The shops close at eight.', porque: 'Con <b>shops</b>, plural, el verbo va sin <b>-s</b>.' },
    { id: 'a5', punto: 'are', tipo: 'escribir', pide: 'Pasala a plural', es: 'Los autos son nuevos.', q: 'The car is new. → ___', ok: ['The cars are new.'], errs: { 'The cars is new.': 'Falta un cambio: con <b>cars</b> va <b>are</b>.', 'The car are new.': 'Falta la <b>-s</b> en <b>cars</b>.', 'The cars are news.': '<b>New</b> no lleva -s.' }, frase: 'The cars are new.', porque: 'Cambian dos cosas: <b>cars</b> y <b>are</b>. <b>New</b> queda igual.' },
    { id: 'a6', punto: 'are', tipo: 'elegir', es: 'Mi pantalón es viejo.', q: 'My trousers ___ old.', ops: ['are', 'is', 'has'], ok: ['are'], frase: 'My trousers are old.', porque: '<b>Trousers</b> siempre va en plural, aunque sea uno.' },
  ],
  escribir: [
    { id: 'w1', es: 'Contá qué tenés en tu casa. Nombrá tres cosas con su cantidad.', modelo: 'I’ve got six chairs, two shelves and a lot of books.', trad: 'Tengo seis sillas, dos estantes y muchos libros.', mirar: ['Con dos o más, la palabra va en plural.', 'Shelf y knife cambian a -ves.', 'Después de a lot of va plural.'] },
    { id: 'w2', es: 'Presentá a tu familia o a la de otra persona: cuántos son y quiénes.', modelo: 'My sister has got three children. The two boys are at school.', trad: 'Mi hermana tiene tres hijos. Los dos varones están en la escuela.', mirar: ['Children va sin -s.', 'Con más de uno va are.', 'Big y new no cambian.'] },
    { id: 'w3', es: 'Describí cómo es la gente de tu trabajo o de tu barrio.', modelo: 'People are friendly here. The shops open at nine.', trad: 'La gente es amable acá. Los negocios abren a las nueve.', mirar: ['People va con are.', 'Con plural, el verbo va sin -s.'] },
  ],
  // Pronunciación escrita, con la misma notación que Technical English: la tilde marca la sílaba fuerte.
  pron: `a:a and:and are:ar aren't:árent at:at babies:béibis big:big books:buks box:boks boxes:bókses boys:bóis brothers:bráders bus:bas buses:báses car:car cars:cars chair:cher chairs:chers child:cháild children:chíldren cities:sítis close:klóus cold:cóuld
days:déis dish:dish dishes:díshes doctors:dóctors dogs:dogs eight:éit families:fámilis family:fámili feet:fíit five:fáiv foot:fut four:for friendly:fréndli friends:frends glasses:gláses got:got great:gréit has:jas have:jav here:jíer how:jáu hungry:jángri
key:kíi i:ái i've:áiv in:in is:is keys:kíis kitchen:kíchen knives:náivs laura:lóra leaves:líivs like:láik lot:lot man:man many:méni marta:márta meeting:míiting men:men my:mái need:níid new:niu nine:náin no:nóu of:ov office:ófis old:óuld on:on one:uán open:óupen
parents:pérents people:píipol person:pérson red:red roofs:rufs school:skul sheep:shíip shelves:shelvs she:shi shops:shops sister:síster sisters:sísters six:siks stop:stop table:téibol teeth:tíiz ten:ten the:de their:der they:déi they've:déiv three:zri tired:táierd today:tudéi tomatoes:toméitous tooth:tuz trousers:tráusers twenty:tuénti two:tu
watch:uóch watches:uóches we:ui we've:uív week:uíik wives:uáivs woman:uúman women:uímen work:uérk your:ior`,
};
