// Corre al final de `npm run build`. En Cloudflare espera el resultado de GitHub Actions: si las pruebas de navegador no pasan, no se publica.
import { pathToFileURL } from 'node:url';
import { setTimeout as pausar } from 'node:timers/promises';

const REPO = 'PrometheusIALab/prometheus-english-maps';

/** Estado de las pruebas de un commit: 'bien', 'mal' o 'falta'. */
export async function consultar(sha, pedir = fetch) {
  const json = async (url) => {
    const r = await pedir(url, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(15000) });
    if (!r.ok) throw new Error(`${r.status} ${url}`);
    return r.json();
  };
  const estado = (x) => (!x ? 'falta' : /^success$/i.test(x) ? 'bien' : /^(failure|error|cancelled|timed_out|skipped|neutral|stale|action_required|startup_failure)$/i.test(x) ? 'mal' : 'falta');
  // La página del commit no tiene el límite de 60 consultas por hora de la API, que Cloudflare comparte entre muchos proyectos.
  try {
    const { checkRuns } = await json(`https://github.com/${REPO}/commit/${sha}/status-details`);
    return estado(checkRuns.find((c) => /^Verificar \/ verificar\b/.test(c.name))?.state);
  } catch {
    const { check_runs: c } = await json(`https://api.github.com/repos/${REPO}/commits/${sha}/check-runs?check_name=verificar`);
    return estado(c.find((x) => x.app?.slug === 'github-actions')?.conclusion);
  }
}

export async function esperarPruebas(sha, { mirar = consultar, pausa = 10000, maximo = 12 * 60000 } = {}) {
  let ultimo = 'sin respuesta';
  for (const fin = Date.now() + maximo; Date.now() < fin; await pausar(pausa)) {
    try { ultimo = await mirar(sha); } catch (e) { ultimo = e.message; }
    if (ultimo === 'bien') return;
    if (ultimo === 'mal') throw new Error('Las pruebas de GitHub fallaron: no se publica.');
  }
  throw new Error(`No se pudo confirmar que las pruebas pasaron (${ultimo}): no se publica.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href && process.env.WORKERS_CI) {
  const sha = process.env.WORKERS_CI_COMMIT_SHA;
  if (!/^[0-9a-f]{40}$/.test(sha || '')) throw new Error('Cloudflare no informó el commit: no se publica.');
  console.log(`Esperando las pruebas de GitHub de ${sha.slice(0, 7)}…`);
  await esperarPruebas(sha);
  console.log('Pruebas aprobadas: se puede publicar.');
}
