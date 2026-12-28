// Servidor local que respeta _headers y 404.html, como Cloudflare. Uso: node serve.mjs [--practica] [puerto]
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { networkInterfaces } from 'node:os';
import { dirname, extname, join, normalize, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.webmanifest': 'application/manifest+json', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2',
  '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8' };

export async function serve({ dir = join(dirname(fileURLToPath(import.meta.url)), 'dist'), port = 0, host = '127.0.0.1' } = {}) {
  const rules = [];
  for (const line of (await readFile(join(dir, '_headers'), 'utf8')).split(/\r?\n/)) {
    if (!line.trim()) continue;
    if (!/^\s/.test(line)) rules.push({ test: new RegExp('^' + line.trim().replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace('*', '.*') + '$'), set: [] });
    else rules.at(-1).set.push(line.trim());
  }
  const pedidos = []; // qué se descargó, para las pruebas
  const server = createServer(async (req, res) => {
    pedidos.push(req.url);
    let path;
    try { path = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400).end(); return; }
    const file = normalize(join(dir, path.endsWith('/') ? path + 'index.html' : path));
    let body = null, status = 200, ext = extname(file);
    if (file.startsWith(dir + sep) && !path.endsWith('/_headers')) body = await readFile(file).catch(() => null);
    if (!body) { status = 404; ext = '.html'; body = await readFile(join(dir, '404.html')); }
    const headers = { 'Content-Type': TYPES[ext] || 'application/octet-stream' };
    for (const r of rules) if (r.test.test(path)) for (const h of r.set) {
      if (h.startsWith('! ')) delete headers[h.slice(2)];
      else headers[h.slice(0, h.indexOf(':'))] = h.slice(h.indexOf(':') + 1).trim();
    }
    res.writeHead(status, { ...headers, 'Content-Length': body.length });
    res.end(req.method === 'HEAD' ? undefined : body);
  });
  await new Promise((ok, no) => server.once('error', no).listen(port, host, ok));
  return { pedidos, url: `http://${host === '0.0.0.0' ? 'localhost' : host}:${server.address().port}`, close: () => { server.closeAllConnections(); return new Promise((r) => server.close(r)); } };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const red = process.argv.includes('--red'); // visible para otros equipos de la misma red wifi
  const practica = process.argv.includes('--practica');
  const s = await serve({ ...(practica && { dir: join(dirname(fileURLToPath(import.meta.url)), 'dist-practica') }), port: Number(process.argv.find((x) => /^\d+$/.test(x))) || Number(process.env.PORT) || 4173, host: red ? '0.0.0.0' : '127.0.0.1' });
  console.log(`${practica ? 'English Maps Trainer' : 'English Maps'} en ${s.url}`);
  if (red) for (const i of Object.values(networkInterfaces()).flat()) if (i.family === 'IPv4' && !i.internal) console.log(`Desde el celular, en la misma red wifi: http://${i.address}:${new URL(s.url).port}`);
}
