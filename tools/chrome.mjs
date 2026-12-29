// Chrome sin pantalla por protocolo DevTools, sin dependencias: lo usan las vistas previas y las pruebas de navegador.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, rm, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CANDIDATES = [process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Abre Chrome y espera su puerto hasta 30 s. En GitHub, con varias pruebas a la vez, a veces tarda más de 10 s. */
async function arrancar(bin) {
  const dir = await mkdtemp(join(tmpdir(), 'pem-'));
  const proc = spawn(bin, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`,
    '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
  let port;
  for (let i = 0; i < 300 && !port && proc.exitCode === null; i++) {
    await sleep(100);
    port = (await readFile(join(dir, 'DevToolsActivePort'), 'utf8').catch(() => '')).split('\n').slice(0, 2);
    if (port.length < 2) port = null;
  }
  if (!port) proc.kill();
  return { dir, proc, port };
}

export async function launch() {
  const bin = CANDIDATES.find((p) => p && existsSync(p));
  if (!bin) throw new Error('No se encontró Chrome ni Edge. Indicá la ruta en CHROME_PATH.');
  // Un segundo intento antes de rendirse: la falla en GitHub es de arranque, no de las páginas.
  let { dir, proc, port } = await arrancar(bin);
  if (!port) { await rm(dir, { recursive: true, force: true }).catch(() => {}); ({ dir, proc, port } = await arrancar(bin)); }
  if (!port) throw new Error('Chrome no arrancó');
  const ws = new WebSocket(`ws://127.0.0.1:${port[0]}${port[1]}`);
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
  let n = 0; const wait = new Map(); const subs = new Set();
  ws.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    if (m.id) { const p = wait.get(m.id); wait.delete(m.id); m.error ? p.no(new Error(m.error.message)) : p.ok(m.result); }
    else subs.forEach((f) => f(m));
  };
  const send = (method, params = {}, sessionId) => new Promise((ok, no) => {
    const id = ++n, reloj = setTimeout(() => { wait.delete(id); no(new Error(`Chrome no respondió en 30 s: ${method}`)); }, 30000);
    const fin = (f) => (x) => { clearTimeout(reloj); f(x); };
    wait.set(id, { ok: fin(ok), no: fin(no) }); ws.send(JSON.stringify({ id, method, params, sessionId }));
  });
  return {
    async page() {
      const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
      const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
      const s = (m, p) => send(m, p, sessionId);
      const errors = [];
      subs.add((m) => {
        if (m.sessionId !== sessionId) return;
        if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
        if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push(`${m.params.entry.text} ${m.params.entry.url || ''}`);
      });
      await Promise.all(['Page.enable', 'Runtime.enable', 'Log.enable', 'Network.enable'].map((m) => s(m)));
      const evaluate = async (expression) => {
        const r = await s('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
        if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
        return r.result.value;
      };
      const until = async (expression, ms = 10000) => {
        for (const end = Date.now() + ms; Date.now() < end; await sleep(50)) {
          const v = await evaluate(expression).catch(() => null);
          if (v) return v;
        }
        throw new Error('No se cumplió a tiempo: ' + expression);
      };
      return {
        send: s, errors, evaluate, until,
        async goto(url) {
          await s('Page.navigate', { url });
          await until(`location.href.startsWith(${JSON.stringify(url.split('#')[0])}) && document.readyState === 'complete'`);
        },
        size: (width, height, mobile = width < 768) => s('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile }),
        async key(key, code = key, vk = { Tab: 9, Enter: 13, Escape: 27, ' ': 32 }[key]) {
          await s('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: vk, text: key === 'Enter' ? '\r' : undefined });
          await s('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: vk });
        },
        async shot(full = false) {
          return Buffer.from((await s('Page.captureScreenshot', { format: 'png', captureBeyondViewport: full })).data, 'base64');
        },
      };
    },
    /** Corta la red también para los service workers, que no heredan el corte de la página. */
    async workersOffline() {
      const { targetInfos } = await send('Target.getTargets');
      const sw = targetInfos.filter((t) => t.type === 'service_worker');
      for (const t of sw) {
        const { sessionId } = await send('Target.attachToTarget', { targetId: t.targetId, flatten: true });
        await send('Network.enable', {}, sessionId);
        await send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: -1, uploadThroughput: -1 }, sessionId);
      }
      return sw.length;
    },
    async close() {
      await send('Browser.close').catch(() => {});
      await Promise.race([new Promise((r) => proc.once('exit', r)), sleep(3000)]);
      await rm(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
    },
  };
}
