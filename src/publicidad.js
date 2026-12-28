// Caja de publicidad. Se enciende en publicidad.json; apagada, no ocupa lugar ni se anuncia a nadie.
// El archivo viaja con la app instalada: el anuncio propio se ve también sin internet, y encenderlo no obliga a bajar de nuevo las clases.
const cajas = document.querySelectorAll('.publicidad');
try {
  const { activa, anuncio } = await (await fetch('/publicidad.json')).json();
  if (activa === true) for (const caja of cajas) {
    const pone = (s, t) => { caja.querySelector(s).textContent = t; };
    pone('strong', anuncio.titulo); pone('.publicidad-texto', anuncio.texto); pone('a', anuncio.boton);
    caja.querySelector('a').href = anuncio.enlace;
    caja.hidden = false;
  }
} catch { /* sin anuncio, la app funciona igual */ }
