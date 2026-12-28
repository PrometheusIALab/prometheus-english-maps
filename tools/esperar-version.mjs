// Espera a que un sitio entregue completa la versión de una carpeta. Recién publicada, Cloudflare puede mezclar archivos nuevos y viejos.
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { setTimeout as pausar } from 'node:timers/promises';

const huella = (b) => createHash('sha256').update(b).digest('hex');

/** Páginas, código y datos de una carpeta compilada, con su dirección y su huella. */
export async function archivos(dir) {
  const lista = (await readdir(dir, { recursive: true })).map((f) => f.replaceAll('\\', '/')).filter((f) => /\.(html|js|css|json|webmanifest)$/.test(f) && f !== '404.html');
  return Promise.all(lista.map(async (f) => ['/' + f.replace(/(^|\/)index\.html$/, '$1'), huella(await readFile(join(dir, f)))]));
}

/** Devuelve las direcciones que todavía no coinciden. */
async function distintos(base, lista) {
  const cola = [...lista], mal = [];
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (let x; (x = cola.shift());) {
      const r = await fetch(base + x[0], { cache: 'no-store', signal: AbortSignal.timeout(20000) }).catch(() => null);
      if (!r?.ok || huella(Buffer.from(await r.arrayBuffer().catch(() => new ArrayBuffer(0)))) !== x[1]) mal.push(base + x[0]);
    }
  }));
  return mal;
}

/** Pide varias vueltas seguidas iguales: una sola puede ser suerte. */
export async function esperarVersion(sitios, { seguidas = 3, pausa = 5000, maximo = 10 * 60000 } = {}) {
  let bien = 0, mal = [];
  for (const fin = Date.now() + maximo; Date.now() < fin; await pausar(pausa)) {
    mal = (await Promise.all(sitios.map(([base, lista]) => distintos(base, lista)))).flat();
    bien = mal.length ? 0 : bien + 1;
    if (bien === seguidas) return;
  }
  throw new Error(`El sitio publicado no coincide con esta copia del proyecto: ${mal.length} archivos, por ejemplo ${mal.slice(0, 3).join(', ')}`);
}
