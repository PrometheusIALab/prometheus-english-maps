// Clases guardadas para usar sin internet. Descargarlas y renovarlas es tarea del service worker (sw.js).
const puede = 'serviceWorker' in navigator && 'caches' in window && isSecureContext;

/** Cumple cuando se puede guardar; si el navegador no lo permite, no cumple nunca. */
export const listo = puede ? navigator.serviceWorker.ready : new Promise(() => {});

export async function guardadas(ids) {
  if (!puede) return [];
  try { return (await Promise.all(ids.map(async (id) => await caches.match(`/${id}/`) && id))).filter(Boolean); } catch { return []; }
}

export async function guardarClases(ids, espera = 60000) {
  await listo;
  return new Promise((ok, no) => {
    const sw = navigator.serviceWorker;
    const fin = (error) => { clearTimeout(reloj); sw.removeEventListener('controllerchange', pedir); if (error) no(new Error(error)); else ok(); };
    const pedir = async () => {
      const { port1, port2 } = new MessageChannel();
      port1.onmessage = ({ data }) => fin(data.error);
      (sw.controller || (await listo).active).postMessage({ guardar: ids }, [port2]);
    };
    const reloj = setTimeout(() => fin('demora'), espera);
    sw.addEventListener('controllerchange', pedir); // si justo entra una versión nueva, se le pide a ella
    pedir();
  });
}
