// Clase «de compras y el dinero». Textos y ejercicios propios de PrometheusIALab, sobre los temas del mapa A2-14 (oskarko, CC BY 4.0).
// Los precios van escritos en palabras en las frases en inglés, para que la ayuda de pronunciación los pueda mostrar.
export default {
  id: 'A2-14',
  titulo: 'De compras: el dinero', corto: 'shopping',
  bajada: 'Vas a poder preguntar precios, pedir con buenos modales y pagar en un negocio.',
  centro: { en: 'How much is this? I’d like it in blue, please.', es: '¿Cuánto cuesta esto? Lo quisiera en azul, por favor.', texto: 'En un negocio se pregunta con <b>How much…?</b>, se pide con <b>I’d like…</b> o <b>Can I have…?</b> y se paga <b>by card</b> o <b>in cash</b>.' },
  ramas: [
    {
      punto: 'dinero', titulo: 'El dinero', resumen: 'pounds, euros, dollars',
      texto: ['En inglés el símbolo va <b>delante</b> del número: <b>£5</b>, <b>€12</b>, <b>$20</b>. Nunca <b>12€</b>.', 'Con más de uno, la moneda va en plural: <b>one pound</b>, <b>five pounds</b>. Una libra tiene 100 <b>pence</b>, y al hablar muchos dicen solo <b>p</b>: <b>fifty p</b>.'],
      cabezas: ['Símbolo', 'Moneda', 'Español'],
      tabla: [['£', 'pound', 'libra'], ['€', 'euro', 'euro'], ['$', 'dollar', 'dólar'], ['p', 'pence', 'peniques']],
      frases: [['It’s five pounds.', 'Son cinco libras.'], ['It’s ten dollars.', 'Son diez dólares.'], ['I have twenty euros.', 'Tengo veinte euros.']],
      error: ['It’s five pound.', 'It’s five pounds.'],
      guiada: { es: 'Cuesta doce euros.', q: 'It’s twelve ___.', frase: 'It’s twelve euros.', ok: 'euros', ops: { euro: 'Son doce: plural, <b>euros</b>.', euros: 'Más de uno: <b>euros</b>.', euroes: 'Se escribe <b>euros</b>.' } },
    },
    {
      punto: 'precios', titulo: 'Decir precios', resumen: '£3.50 = three pounds fifty',
      texto: ['El precio se lee con la moneda en el medio: <b>£3.50</b> es <b>three pounds fifty</b>. <b>$4.99</b> es <b>four dollars ninety-nine</b>.', 'Para los decimales se usa <b>punto</b>, no coma: <b>£3.50</b>, no <b>3,50</b>. Y los miles llevan coma: <b>$1,000</b>.'],
      frases: [['It’s three pounds fifty.', 'Son 3,50 libras.'], ['That’s four dollars ninety-nine.', 'Son 4,99 dólares.'], ['The tickets are eight euros each.', 'Las entradas son 8 euros cada una.']],
      error: ['Three fifty pounds.', 'Three pounds fifty.'],
      guiada: { es: '£2.50', q: 'It’s ___.', frase: 'It’s two pounds fifty.', ok: 'two pounds fifty', ops: { 'two fifty pounds': 'La moneda va en el medio: <b>two pounds fifty</b>.', 'two pounds fifty': 'Número, moneda y centavos.', 'two comma fifty': 'No se dice la coma: <b>two pounds fifty</b>.' } },
    },
    {
      punto: 'cuanto', titulo: '¿Cuánto cuesta?', resumen: 'How much is it?',
      texto: ['Con una cosa: <b>How much is this?</b> Con varias: <b>How much are these?</b> Se contesta <b>It’s…</b> o <b>They’re…</b>.', 'También: <b>How much does it cost?</b> — <b>It costs…</b>. <b>How much costs it?</b> está mal.'],
      frases: [['How much is this cap?', '¿Cuánto cuesta esta gorra?'], ['How much are these socks? They’re four pounds.', '¿Cuánto cuestan estas medias? Cuatro libras.'], ['How much does it cost? It costs nine euros.', '¿Cuánto cuesta? Cuesta nueve euros.']],
      error: ['How much costs it?', 'How much does it cost?'],
      guiada: { es: '¿Cuánto cuestan estos zapatos?', q: 'How much ___ these shoes?', frase: 'How much are these shoes?', ok: 'are', ops: { is: 'Son varios zapatos: <b>are</b>.', are: '<b>These shoes</b> es plural: <b>are</b>.', cost: 'Con <b>cost</b> hace falta <b>do</b>: <b>How much do they cost?</b>' } },
    },
    {
      punto: 'pedir', titulo: 'Pedir con educación', resumen: 'I’d like…, Can I have…?',
      texto: ['Para pedir en un negocio se usa <b>I’d like</b> (I would like, «quisiera») o <b>Can I have…?</b>: <b>I’d like a coffee, please</b>.', '<b>I want…</b> suena brusco con alguien que te atiende. Para preguntar si tienen algo: <b>Do you have…?</b> o <b>Have you got…?</b>'],
      frases: [['I’d like a sandwich, please.', 'Quisiera un sándwich, por favor.'], ['Can I have a juice, please?', '¿Me da un jugo, por favor?'], ['Do you have this in blue?', '¿Lo tiene en azul?']],
      error: ['I want a coffee.', 'I’d like a coffee, please.'],
      guiada: { es: 'Quisiera dos entradas, por favor.', q: 'I’d ___ two tickets, please.', frase: 'I’d like two tickets, please.', ok: 'like', ops: { want: 'Después de <b>I’d</b> va <b>like</b>: <b>I’d like</b>.', like: '<b>I’d like</b>: quisiera.', likes: 'Después de <b>I’d</b>, la forma base: <b>like</b>.' } },
    },
    {
      punto: 'pagar', titulo: 'Pagar', resumen: 'by card, in cash',
      texto: ['Se paga <b>by card</b> (con tarjeta) o <b>in cash</b> (en efectivo): <b>Can I pay by card?</b>', 'Después te dan <b>your change</b>, el vuelto, y <b>your receipt</b>, el ticket. La p de <b>receipt</b> no suena: «risít».'],
      frases: [['Can I pay by card?', '¿Puedo pagar con tarjeta?'], ['I’ll pay in cash.', 'Pago en efectivo.'], ['Here’s your change and your receipt.', 'Acá tiene el vuelto y el ticket.']],
      error: ['Can I pay with cash?', 'Can I pay in cash?'],
      guiada: { es: '¿Puedo pagar con tarjeta?', q: 'Can I pay ___ card?', frase: 'Can I pay by card?', ok: 'by', ops: { with: 'Se dice <b>pay by card</b>.', by: '<b>By card</b>: con tarjeta.', in: '<b>In</b> va con <b>cash</b>. Con tarjeta, <b>by card</b>.' } },
    },
    {
      punto: 'caro', titulo: 'Caro, barato', resumen: 'cheap, expensive',
      texto: ['<b>Cheap</b> es barato y <b>expensive</b> es caro. <b>Too expensive</b> es «demasiado caro», para cuando no te sirve.', '<b>Money</b> es singular y no se cuenta: <b>Money is…</b>, <b>I don’t have much money</b>. Nunca <b>moneys</b>.'],
      frases: [['This jacket is too expensive.', 'Esta campera es demasiado cara.'], ['The market is cheap.', 'El mercado es barato.'], ['I don’t have much money.', 'No tengo mucha plata.']],
      error: ['The money are in my bag.', 'The money is in my bag.'],
      guiada: { es: 'Es demasiado caro para mí.', q: 'It’s ___ expensive for me.', frase: 'It’s too expensive for me.', ok: 'too', ops: { very: '<b>Very expensive</b> es «muy caro». «Demasiado», que no te sirve, es <b>too</b>.', too: '<b>Too</b>: demasiado.', to: '<b>To</b> es «a». «Demasiado» es <b>too</b>, con dos o.' } },
    },
  ],
  dialogo: {
    titulo: 'En la tienda de ropa', texto: 'Sol entra a un negocio en Londres a comprar una campera.',
    lineas: [
      ['Sol', 'Hi! How much is this jacket?', '¡Hola! ¿Cuánto cuesta esta campera?', 'cuanto'],
      ['Clerk', 'It’s forty-five pounds.', 'Son cuarenta y cinco libras.', 'dinero'],
      ['Sol', 'That’s too expensive. Do you have a cheap one?', 'Es demasiado cara. ¿Tiene alguna barata?', 'caro'],
      ['Clerk', 'This one is nineteen pounds ninety-nine.', 'Esta sale 19,99 libras.', 'precios'],
      ['Sol', 'Great! I’d like it in green, please.', '¡Genial! La quisiera en verde, por favor.', 'pedir'],
      ['Sol', 'Can I pay by card?', '¿Puedo pagar con tarjeta?', 'pagar'],
    ],
  },
  // tipo: elegir (ops), escribir (ok: lista de respuestas válidas), ordenar (ok: la frase).
  ejercicios: [
    { id: 'd1', punto: 'dinero', tipo: 'elegir', es: '¿Cómo se escriben 12 euros?', q: '', ops: ['€12', '12€', '12 €'], ok: ['€12'], frase: 'twelve euros', porque: 'El símbolo va delante.' },
    { id: 'd2', punto: 'dinero', tipo: 'escribir', es: 'Son cinco libras.', q: 'It’s five ___.', ok: ['pounds'], errs: { pound: 'Son cinco: plural, <b>pounds</b>.' }, frase: 'It’s five pounds.', porque: 'Más de una: <b>pounds</b>.' },
    { id: 'd3', punto: 'dinero', tipo: 'ordenar', es: 'Tengo veinte euros.', ok: ['I have twenty euros.'], frase: 'I have twenty euros.', porque: '<b>Twenty euros</b>, en plural.' },
    { id: 'd4', punto: 'dinero', tipo: 'elegir', es: 'Cuesta una libra.', q: 'It’s one ___.', ops: ['pound', 'pounds', 'pence'], ok: ['pound'], frase: 'It’s one pound.', porque: 'Una sola: <b>pound</b>.' },
    { id: 'd5', punto: 'dinero', tipo: 'escribir', es: 'Son diez dólares.', q: 'It’s ten ___.', ok: ['dollars'], errs: { dollar: 'Son diez: plural, <b>dollars</b>.', dolars: 'Se escribe con dos l: <b>dollars</b>.' }, frase: 'It’s ten dollars.', porque: 'Plural: <b>dollars</b>.' },
    { id: 'd6', punto: 'dinero', tipo: 'elegir', es: '¿Cuántos pence tiene una libra?', q: '', ops: ['100', '10', '1000'], ok: ['100'], frase: 'one hundred pence', porque: 'Una libra son 100 <b>pence</b>.' },

    { id: 'p1', punto: 'precios', tipo: 'elegir', es: '£3.50', q: 'It’s ___.', ops: ['three pounds fifty', 'three fifty pounds', 'three comma fifty'], ok: ['three pounds fifty'], frase: 'It’s three pounds fifty.', porque: 'Número, moneda y centavos.' },
    { id: 'p2', punto: 'precios', tipo: 'escribir', es: '$4.99', q: 'That’s four ___ ninety-nine.', ok: ['dollars'], errs: { dollar: 'Son cuatro: plural, <b>dollars</b>.', comma: 'No se dice la coma: va la moneda.', point: 'En los precios no se dice <b>point</b>: va la moneda.' }, frase: 'That’s four dollars ninety-nine.', porque: 'La moneda va en el medio.' },
    { id: 'p3', punto: 'precios', tipo: 'ordenar', es: 'Las entradas son 8 euros cada una.', ok: ['The tickets are eight euros each.'], frase: 'The tickets are eight euros each.', porque: '<b>Each</b>: cada una.' },
    { id: 'p4', punto: 'precios', tipo: 'elegir', es: '¿Cómo se escribe tres libras con cincuenta en inglés?', q: '', ops: ['£3.50', '£3,50', '3.50£'], ok: ['£3.50'], frase: 'three pounds fifty', porque: 'Símbolo delante y punto para los centavos.' },
    { id: 'p5', punto: 'precios', tipo: 'escribir', es: '£2.20', q: 'It’s two pounds ___.', ok: ['twenty'], errs: { twelve: '<b>Twelve</b> es 12. 20 es <b>twenty</b>.', pence: 'Al decir libras y centavos juntos, va el número solo: <b>twenty</b>.' }, frase: 'It’s two pounds twenty.', porque: 'Después de la moneda, el número de los centavos.' },
    { id: 'p6', punto: 'precios', tipo: 'elegir', es: '¿Cómo se lee 75p?', q: '', ops: ['seventy-five p', 'seventy-five pounds', 'seven five pence'], ok: ['seventy-five p'], frase: 'seventy-five p', porque: '<b>p</b> son <b>pence</b>, no libras.' },

    { id: 'c1', punto: 'cuanto', tipo: 'elegir', es: '¿Cuánto cuesta esta gorra?', q: 'How much ___ this cap?', ops: ['is', 'are', 'costs'], ok: ['is'], frase: 'How much is this cap?', porque: 'Una cosa: <b>is</b>.' },
    { id: 'c2', punto: 'cuanto', tipo: 'escribir', es: '¿Cuánto cuestan estas medias?', q: 'How much ___ these socks?', ok: ['are'], errs: { is: 'Son varias: <b>are</b>.', cost: 'Con <b>cost</b> hace falta <b>do</b>: <b>do they cost</b>.' }, frase: 'How much are these socks?', porque: 'Plural: <b>are</b>.' },
    { id: 'c3', punto: 'cuanto', tipo: 'ordenar', es: '¿Cuánto cuesta?', ok: ['How much does it cost?'], frase: 'How much does it cost?', porque: '<b>Does</b>, <b>it</b> y <b>cost</b>.' },
    { id: 'c4', punto: 'cuanto', tipo: 'elegir', es: 'Preguntá el precio de una cosa.', q: '', ops: ['How much is it?', 'How much costs it?', 'How many is it?'], ok: ['How much is it?'], frase: 'How much is it?', porque: '<b>How much costs it</b> está mal. Con plata, <b>much</b>.' },
    { id: 'c5', punto: 'cuanto', tipo: 'escribir', es: 'Cuesta nueve euros.', q: 'It ___ nine euros.', ok: ['costs'], errs: { cost: 'Con <b>it</b> lleva -s: <b>costs</b>.', is: 'Va <b>It’s nine euros</b> o <b>It costs nine euros</b>.' }, frase: 'It costs nine euros.', porque: '<b>It costs</b>, con -s.' },
    { id: 'c6', punto: 'cuanto', tipo: 'elegir', es: '¿Cuánto cuestan? Cuatro libras.', q: 'How much are they? ___ four pounds.', ops: ['They’re', 'It’s', 'There’s'], ok: ['They’re'], frase: 'How much are they? They’re four pounds.', porque: 'Varias cosas: <b>They’re</b>.' },

    { id: 'e1', punto: 'pedir', tipo: 'elegir', es: 'Quisiera un sándwich, por favor.', q: '', ops: ['I’d like a sandwich, please.', 'I like a sandwich, please.', 'I’d want a sandwich.'], ok: ['I’d like a sandwich, please.'], frase: 'I’d like a sandwich, please.', porque: '<b>I’d like</b>: quisiera. <b>I like</b> es «me gusta».' },
    { id: 'e2', punto: 'pedir', tipo: 'ordenar', es: '¿Me da un jugo, por favor?', ok: ['Can I have a juice, please?'], frase: 'Can I have a juice, please?', porque: '<b>Can I have</b> para pedir.' },
    { id: 'e3', punto: 'pedir', tipo: 'escribir', es: '¿Lo tiene en azul?', q: 'Do you ___ this in blue?', ok: ['have'], errs: { has: 'Con <b>you</b> va <b>have</b>.', got: 'Con <b>do</b> va <b>have</b>: <b>Do you have…?</b>' }, frase: 'Do you have this in blue?', porque: '<b>Do you have…?</b>' },
    { id: 'e4', punto: 'pedir', tipo: 'escribir', es: 'Quisiera dos entradas, por favor.', q: 'I’d ___ two tickets, please.', ok: ['like'], errs: { want: 'Después de <b>I’d</b> va <b>like</b>.', likes: 'Después de <b>I’d</b>, la forma base.' }, frase: 'I’d like two tickets, please.', porque: '<b>I’d like</b>.' },
    { id: 'e5', punto: 'pedir', tipo: 'elegir', es: '¿Qué suena brusco al pedir en un negocio?', q: '', ops: ['I want a coffee.', 'I’d like a coffee, please.', 'Can I have a coffee, please?'], ok: ['I want a coffee.'], frase: 'I want a coffee.', porque: '<b>I want</b> suena a orden.' },
    { id: 'e6', punto: 'pedir', tipo: 'elegir', es: '¿Tiene esta campera en talle M?', q: '___ this jacket in medium?', ops: ['Have you got', 'Have got you', 'You have got'], ok: ['Have you got'], frase: 'Have you got this jacket in medium?', porque: '<b>Have you got…?</b> es lo mismo que <b>Do you have…?</b>' },

    { id: 'g1', punto: 'pagar', tipo: 'elegir', es: '¿Puedo pagar con tarjeta?', q: 'Can I pay ___ card?', ops: ['by', 'with', 'in'], ok: ['by'], frase: 'Can I pay by card?', porque: '<b>By card</b>.' },
    { id: 'g2', punto: 'pagar', tipo: 'escribir', es: 'Pago en efectivo.', q: 'I’ll pay ___ cash.', ok: ['in'], errs: { with: 'Se dice <b>in cash</b>.', by: '<b>By</b> va con <b>card</b>. Efectivo es <b>in cash</b>.' }, frase: 'I’ll pay in cash.', porque: '<b>In cash</b>.' },
    { id: 'g3', punto: 'pagar', tipo: 'ordenar', es: 'Acá tiene el vuelto.', ok: ['Here’s your change.'], frase: 'Here’s your change.', porque: '<b>Change</b>: el vuelto.' },
    { id: 'g4', punto: 'pagar', tipo: 'elegir', es: '¿Qué es «receipt»?', q: '', ops: ['el ticket', 'la receta', 'el vuelto'], ok: ['el ticket'], frase: 'Here’s your receipt.', porque: '<b>Receipt</b> es el ticket. Suena «risít».' },
    { id: 'g5', punto: 'pagar', tipo: 'escribir', es: '¿Me da el ticket, por favor?', q: 'Can I have the ___, please?', ok: ['receipt'], errs: { ticket: '<b>Ticket</b> es una entrada o un boleto. El de la compra es <b>receipt</b>.', change: '<b>Change</b> es el vuelto.' }, casi: { reciept: 'Casi: se escribe <b>receipt</b>, e antes de i.' }, frase: 'Can I have the receipt, please?', porque: 'El ticket de la compra es <b>receipt</b>.' },
    { id: 'g6', punto: 'pagar', tipo: 'elegir', es: '¿Qué es «change» en un negocio?', q: '', ops: ['el vuelto', 'el ticket', 'el precio'], ok: ['el vuelto'], frase: 'Here’s your change.', porque: '<b>Change</b> también es «cambio».' },

    { id: 'b1', punto: 'caro', tipo: 'elegir', es: 'Esta campera es demasiado cara.', q: 'This jacket is ___ expensive.', ops: ['too', 'to', 'much'], ok: ['too'], frase: 'This jacket is too expensive.', porque: '<b>Too</b>: demasiado.' },
    { id: 'b2', punto: 'caro', tipo: 'escribir', es: 'El mercado es barato.', q: 'The market is ___.', ok: ['cheap'], errs: { expensive: '<b>Expensive</b> es caro.', chip: '<b>Chip</b> es otra palabra. Barato es <b>cheap</b>.' }, frase: 'The market is cheap.', porque: '<b>Cheap</b>: barato.' },
    { id: 'b3', punto: 'caro', tipo: 'ordenar', es: 'No tengo mucha plata.', ok: ['I don’t have much money.'], frase: 'I don’t have much money.', porque: '<b>Money</b> no se cuenta: <b>much</b>.' },
    { id: 'b4', punto: 'caro', tipo: 'elegir', es: 'La plata está en mi bolsa.', q: '', ops: ['The money is in my bag.', 'The money are in my bag.', 'The moneys are in my bag.'], ok: ['The money is in my bag.'], frase: 'The money is in my bag.', porque: '<b>Money</b> es singular.' },
    { id: 'b5', punto: 'caro', tipo: 'escribir', es: 'Ese reloj es caro.', q: 'That watch is ___.', ok: ['expensive'], errs: { cheap: '<b>Cheap</b> es barato.' }, casi: { expensiv: 'Casi: termina en e, <b>expensive</b>.' }, frase: 'That watch is expensive.', porque: '<b>Expensive</b>: caro.' },
    { id: 'b6', punto: 'caro', tipo: 'elegir', es: '¿Qué quiere decir «It’s very expensive, but I like it»?', q: '', ops: ['Es muy caro, pero me gusta.', 'Es demasiado caro y no lo compro.', 'Es barato y me gusta.'], ok: ['Es muy caro, pero me gusta.'], frase: 'It’s very expensive, but I like it.', porque: '<b>Very</b> es «muy». <b>Too</b> sería «demasiado».' },
  ],
  escribir: [
    { id: 'w1', es: 'Preguntá el precio de algo y contestá con un precio en libras.', modelo: 'How much is this bag? It’s twelve pounds fifty.', trad: '¿Cuánto cuesta esta bolsa? Son 12,50 libras.', mirar: ['How much is con una cosa.', 'La moneda va en el medio.'] },
    { id: 'w2', es: 'Pedí algo en un café, con buenos modales.', modelo: 'I’d like a coffee and a sandwich, please.', trad: 'Quisiera un café y un sándwich, por favor.', mirar: ['I’d like o Can I have.'] },
    { id: 'w3', es: 'Preguntá cómo podés pagar.', modelo: 'Can I pay by card, or only in cash?', trad: '¿Puedo pagar con tarjeta o solo en efectivo?', mirar: ['By card, in cash.'] },
  ],
  pron: `a:a and:and are:ar bag:bag blue:blu but:bat by:bái can:can cap:kap card:card cash:kash change:chéinch cheap:chíip coffee:cófi cost:cost costs:kosts do:du does:das dollar:dólar dollars:dólars don't:dóunt each:ich eight:éit euro:iúrou
euros:iúrous expensive:ikspénsiv fifty:fífti five:fáiv for:for forty:fórti four:for got:got great:gréit green:gríin have:jav here's:jíers hi:jái how:jáu hundred:jándred i:ái i'd:áid i'll:áil in:in is:is it:it it's:its jacket:yáket
juice:dyus like:láik market:márket me:mi medium:mídium money:máni much:mach my:mái nine:náin nineteen:naintíin ninety:náinti one:uán only:óunli or:or p:pi pay:péi pence:pens please:plíis pound:páund pounds:páunds receipt:risít sandwich:sánuich
seventy:séventi shoes:shus socks:soks ten:ten that:dat that's:dats the:de these:díis they:déi they're:dér this:dis three:zri tickets:tíkets too:tu twelve:tuélv twenty:tuénti two:tu very:véri want:uánt watch:uóch you:iu your:ior`,
};
