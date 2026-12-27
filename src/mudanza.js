// Lleva el progreso a la dirección nueva. Va después del #, que el navegador no manda al servidor. Lo guardado acá no se borra.
const enlace = document.querySelector('#mudanza');
let progreso = null;
try { progreso = localStorage.getItem('pem:practica:v1'); } catch { /* almacenamiento bloqueado: se sigue sin progreso */ }
if (progreso) enlace.href += '#progreso=' + encodeURIComponent(progreso);
location.replace(enlace.href);
