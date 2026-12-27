// Plantillas HTML. Los textos de cada ficha salen de content/ sin reescribirse; aquí solo se les da formato.
export const LEVELS = {
  A1: { name: 'Acceso', text: 'Para empezar de cero: to be, have got, el presente, los plurales, la hora y las primeras preguntas.' },
  A2: { name: 'Plataforma', text: 'Contar lo que pasó, comparar, hacer planes, comprar y hablar de obligaciones.' },
  B1: { name: 'Umbral', text: 'Experiencias, condicionales y relativos para desenvolverte en viajes y dar tu opinión.' },
  B2: { name: 'Avanzado', text: 'Estilo indirecto, voz pasiva, deducciones y conectores para argumentar y matizar.' },
  C1: { name: 'Dominio eficaz', text: 'Énfasis, registro formal y estructuras complejas para el estudio y el trabajo.' },
  C2: { name: 'Maestría', text: 'Precisión y estilo: subjuntivo, elipsis, modismos y escritura académica.' },
};
const REPO = 'https://github.com/oskarko/English-all-levels';
const CC = 'https://creativecommons.org/licenses/by/4.0/deed.es';

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const TAGS = { b: 'strong', em: 'em', i: 'em', mark: 'mark', s: 's', u: 'u', small: 'small', br: 'br' };
/** Conserva el énfasis del original con una lista cerrada de etiquetas; cualquier otra corta el build. */
export const rich = (s) => {
  const html = esc(s).replace(/&lt;(\/?)([a-z]+)&gt;/g, (all, close, tag) => (TAGS[tag] ? `<${close}${TAGS[tag]}>` : all));
  if (/&lt;\/?[a-z]/i.test(html)) throw new Error('Etiqueta no prevista en: ' + s);
  return html;
};
export const mb = (bytes) => (bytes / 1e6).toLocaleString('es-AR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '\u00a0MB';
export const plain = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/['’]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

const PATHS = {
  buscar: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  bajar: '<path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 20h14"/>',
  abrir: '<path d="M7 9V4h10v5M7 17H4.5v-7h15v7H17M7 14h10v6H7z"/>',
  guardar: '<path d="M6.5 4h11v16L12 16l-5.5 4z"/>',
  hecho: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  abajo: '<path d="m6 9.5 6 6 6-6"/>',
  volver: '<path d="M19 12H5m6-6-6 6 6 6"/>',
  seguir: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
};
const icon = (n) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${PATHS[n]}</svg>`;

const layout = ({ title, description, body, page, level = '' }) => `<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#030E21">
<meta name="author" content="PrometheusIALab">
<meta property="og:site_name" content="PrometheusIALab">
<meta property="og:title" content="${esc(title)}">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" href="/assets/prometheus-isotipo-128.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/icon-192.png">
<link rel="stylesheet" href="/app.css">
<script type="module" src="/app.js"></script>
</head>
<body data-page="${page}"${level ? ` class="${level}"` : ''}>
<a class="skip" href="#contenido">Ir al contenido</a>
<header class="top">
<a class="logo" href="/" aria-label="English Maps, inicio"><img src="/assets/logo-prometheus-560.png" width="280" height="40" alt="PrometheusIALab"></a>
<nav aria-label="Principal"><a href="https://prometheusialab.com/academy/">Academy</a><a href="https://technical-english.prometheusialab.com/">Technical English</a></nav>
</header>
<main id="contenido" tabindex="-1">
${body}
</main>
<footer class="foot">
<p>Mapas: oskarko, CC BY 4.0, con adaptaciones · <a href="/creditos/">Créditos</a></p>
<p>Interfaz y desarrollo: <a href="https://prometheusialab.com">PrometheusIALab</a> · © 2026</p>
</footer>
<p id="aviso" class="aviso" role="status" aria-live="polite"></p>
</body>
</html>
`;

const sheet = (m) => `<li class="lamina" data-id="${m.id}" data-q="${esc(plain([m.id, m.title, m.heading, m.subtitle].join(' ')))}">
<a href="/fichas/${m.id}/"><img src="/previews/${m.id}-s.webp" width="480" height="339" loading="lazy" decoding="async" alt=""><span class="datos"><span class="id">${m.id}</span><strong>${esc(m.title)}</strong><span class="sub">${esc(m.subtitle)}</span><span class="marcas"><span class="m-hecha" hidden>${icon('hecho')}Estudiada</span><span class="m-guardada" hidden>${icon('guardar')}Guardada</span></span></span></a></li>`;

export const homePage = (maps) => layout({
  page: 'inicio', title: 'English Maps: 66 mapas de inglés gratis, del A1 al C2',
  description: 'Biblioteca gratuita de 66 mapas de gramática inglesa en PDF, con teoría en español e inglés, ejercicios y soluciones.',
  body: `<div class="intro">
<h1>Mapas de inglés para estudiar e imprimir</h1>
<p>${maps.length} láminas en PDF, del A1 al C2, con teoría en español e inglés, ejercicios y soluciones. Gratis y sin registro.</p>
</div>
<form class="buscador" role="search" hidden>
<label class="campo"><span class="oculto">Buscar un tema</span>${icon('buscar')}<input id="q" type="search" placeholder="Buscar un tema" autocomplete="off" enterkeyhint="search"></label>
<label class="selector"><span class="oculto">Mostrar</span><select id="estado"><option value="">Todas las fichas</option><option value="guardada">Guardadas sin conexión</option><option value="hecha">Estudiadas</option><option value="pendiente">Sin estudiar</option></select>${icon('abajo')}</label>
</form>
<nav class="indice" aria-label="Niveles">
${Object.entries(LEVELS).map(([l, v]) => `<a class="${l}" href="#${l}"><b>${l}</b><span>${v.name}</span><small>${maps.filter((m) => m.level === l).length} fichas</small></a>`).join('\n')}
</nav>
<p class="resultado"><span id="cuenta" role="status">${maps.length} fichas</span> <button id="limpiar" class="enlace" type="button" hidden>Ver todas</button></p>
${Object.entries(LEVELS).map(([l, v]) => {
    const list = maps.filter((m) => m.level === l);
    return `<section class="nivel ${l}" id="${l}" aria-labelledby="t-${l}">
<div class="cabeza"><h2 id="t-${l}"><span class="codigo">${l}</span> ${v.name}</h2><p>${v.text}</p></div>
<ul class="laminas">
${list.map(sheet).join('\n')}
</ul>
</section>`;
  }).join('\n')}`,
});

export const mapPage = (m, prev, next) => layout({
  page: 'ficha', level: m.level, title: `${m.title} · ${m.id} · English Maps`, description: m.en.replace(/<[^>]+>/g, ''),
  body: `<a class="volver" href="/#${m.level}">${icon('volver')}Nivel ${m.level}</a>
<article data-ficha="${m.id}" data-pdf="${m.pdf}" data-sha="${m.sha}" data-bytes="${m.bytes}">
<div class="titulo"><h1>${esc(m.title)}</h1><p>${esc(m.subtitle)}</p></div>
<a class="vista" href="${m.pdf}" target="_blank" rel="noopener"><img src="/previews/${m.id}.webp" width="1120" height="791" alt="Primera página de la lámina ${m.id}, ${esc(m.title)}. Se abre el PDF completo."></a>
<div class="acciones">
<p class="ficha-datos"><b class="codigo">${m.id}</b> ${m.pages}\u00a0páginas · ${m.exercises}\u00a0ejercicios · ${mb(m.bytes)}</p>
<a class="boton principal" id="descargar" href="${m.pdf}" download>${icon('bajar')}Descargar PDF</a>
<a class="boton" href="${m.pdf}" target="_blank" rel="noopener">${icon('abrir')}Abrir para ver o imprimir</a>
<button class="boton" id="guardar" type="button" hidden>${icon('guardar')}<span>Guardar sin conexión</span></button>
<button class="boton" id="hecha" type="button" aria-pressed="false" hidden>${icon('hecho')}<span>Marcar como estudiada</span></button>
<p class="nota" id="estado-guardado" role="status"></p>
</div>
<div class="textos">
<section><h2>De qué trata</h2><p>${rich(m.es)}</p></section>
<section lang="en"><h2>What it covers</h2><p>${rich(m.en)}</p></section>
<section class="logros"><h2>Lo que vas a poder hacer</h2><ul>${m.checklist.map((c) => `<li>${rich(c.es)}<span lang="en">${rich(c.en)}</span></li>`).join('')}</ul></section>
</div>
</article>
<nav class="pasos" aria-label="Otras fichas">${prev ? `<a rel="prev" href="/fichas/${prev.id}/">${icon('volver')}<span><small>${prev.id}</small>${esc(prev.title)}</span></a>` : '<span></span>'}${next ? `<a rel="next" href="/fichas/${next.id}/"><span><small>${next.id}</small>${esc(next.title)}</span>${icon('seguir')}</a>` : ''}</nav>`,
});

export const creditsPage = () => layout({
  page: 'texto', title: 'Créditos · English Maps', description: 'Créditos de los mapas y las ilustraciones.',
  body: `<a class="volver" href="/">${icon('volver')}Biblioteca</a>
<div class="prosa"><h1>Créditos</h1>
<p>Mapas: <a href="${REPO}">English all levels · Mario’s English Maps</a>, de Óscar R. Garrucho (oskarko), <a href="${CC}">CC BY 4.0</a>. Vistas previas y textos de las fichas adaptados.</p>
<p>Ilustraciones: <a href="https://github.com/jdecked/twemoji">Twemoji</a>, © Twitter, Inc. y colaboradores, <a href="${CC}">CC BY 4.0</a>.</p></div>`,
});

export const offlinePage = () => layout({
  page: 'texto', title: 'Sin conexión · English Maps', description: 'No hay conexión y esta página no está guardada.',
  body: `<div class="prosa"><h1>No hay conexión</h1><p>Esta lámina o página no está guardada en tu dispositivo. Conectate y volvé a intentarlo.</p><p>Sin internet podés abrir las que ya guardaste.</p><p><a class="boton principal" href="/?ver=guardada">Ver mis láminas guardadas</a></p></div>`,
});

export const notFoundPage = () => layout({
  page: 'texto', title: 'Página no encontrada · English Maps', description: 'Esta dirección no existe.',
  body: `<div class="prosa"><h1>Esta página no existe</h1><p>Puede que el enlace esté incompleto. Todas las láminas están en la biblioteca.</p><p><a class="boton principal" href="/">Ir a la biblioteca</a></p></div>`,
});
