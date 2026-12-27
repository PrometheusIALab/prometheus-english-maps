// Lleva el progreso a la dirección actual. Va después del #, que el navegador no manda al servidor. Lo guardado acá no se borra.
// Corre en /practica/ del sitio de mapas y en practica.prometheusialab.com, las dos direcciones anteriores de la app.
const enlace = document.querySelector('#mudanza') || (location.hostname.startsWith('practica.') && document.querySelector('[rel=canonical]'));
if (enlace) {
  let progreso = null;
  try { progreso = localStorage.getItem('pem:practica:v1'); } catch { /* almacenamiento bloqueado: se sigue sin progreso */ }
  if (progreso) enlace.href += '#progreso=' + encodeURIComponent(progreso);
  location.replace(enlace.href);
}
