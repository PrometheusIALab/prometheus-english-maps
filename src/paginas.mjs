import { pronunciar } from './motor.js';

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

const layout = ({ title, description, body, page, level = '', script = '', practica = false }) => `<!doctype html>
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
${practica ? `<link rel="canonical" href="${PRACTICA}">\n<script type="module" src="/mudanza.js"></script>\n` : ''}<script type="module" src="/app.js"></script>${script && `\n<script type="module" src="${script}"></script>`}${body.includes('class="publicidad"') ? '\n<script type="module" src="/publicidad.js"></script>' : ''}
</head>
<body data-page="${page}"${level ? ` class="${level}"` : ''}>
<a class="skip" href="#contenido">Ir al contenido</a>
<header class="top">
<a class="logo" href="/" aria-label="${practica ? 'English Maps Trainer' : 'English Maps'}, inicio"><img src="/assets/logo-prometheus-560.png" width="280" height="40" alt="PrometheusIALab"></a>
<nav aria-label="Principal"><a href="https://prometheusialab.com/academy/">Academy</a><a href="https://technical-english.prometheusialab.com/">Technical English</a></nav>
</header>
<main id="contenido" tabindex="-1">
${body}
</main>
<footer class="foot">
<p>Mapas: oskarko, CC BY 4.0, con adaptaciones · <a href="/creditos/">Créditos</a></p>
<p>Interfaz y desarrollo: <a href="https://prometheusialab.com">PrometheusIALab</a> · © 2026. Todos los derechos reservados sobre la interfaz y las clases. Los mapas conservan su licencia.</p>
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

/* ---------- English Maps Trainer ----------
   Es otro sitio, con dirección propia (dist-practica/). Los mapas no la enlazan ni ella a los mapas. */
export const PRACTICA = 'https://english-maps-trainer.prometheusialab.com/';

/** Apagada hasta que se decida monetizar: ver publicidad.json. Solo en la app; los mapas no llevan publicidad. */
const publicidad = `<aside class="publicidad" aria-label="Publicidad" hidden><p class="publicidad-rotulo">Publicidad</p><strong></strong><p class="publicidad-texto"></p><a class="boton" target="_blank" rel="sponsored noopener"></a></aside>`;

export const temasPage = (clases) => layout({
  page: 'temas', practica: true, script: '/temas.js', title: 'English Maps Trainer · Practicá inglés con ejercicios',
  description: 'Clases de gramática inglesa con teoría en español, ejemplos con pronunciación y ejercicios con corrección.',
  body: `<div class="intro">
<h1>English Maps Trainer</h1>
<p>Practicá inglés tema por tema: teoría en español, ejemplos con pronunciación y ejercicios que te explican cada error. Gratis y sin registro.</p>
</div>
<section class="seguir" aria-labelledby="t-seguir"><h2 id="t-seguir">Empezá por acá</h2>
<a class="actual ${clases[0].id.slice(0, 2)}" href="/${clases[0].id}/"><strong>${esc(clases[0].titulo)}</strong><span class="detalle">${esc(clases[0].bajada)}</span><span class="estado">Sin empezar</span>${icon('seguir')}</a></section>
<section aria-labelledby="t-niveles"><h2 id="t-niveles">Todas las clases</h2>
${Object.entries(LEVELS).map(([l, v]) => [l, v, clases.filter((c) => c.id.startsWith(l))]).filter(([, , suyas]) => suyas.length).map(([l, v, suyas]) => `<details class="nivel-clases ${l}" id="${l}">
<summary><b class="codigo">${l}</b><span class="nivel-nombre"><b>${l === 'A1' ? 'Para empezar' : v.name}</b><small>${suyas.length} ${suyas.length === 1 ? 'clase' : 'clases'}</small></span>${icon('abajo')}</summary>
<ol class="temas">
${suyas.map((c) => `<li><a class="tema" href="/${c.id}/" data-practica="${c.id}" data-ramas="${c.ramas.map((r) => r.punto).join(' ')}" data-bajada="${esc(c.bajada)}"><strong>${esc(c.titulo)}</strong><span class="marcas"><span class="estado">Sin empezar</span><span class="guardada" hidden>${icon('guardar')}Guardada</span></span>${icon('seguir')}</a></li>`).join('\n')}
</ol>
<div class="guardar-nivel" hidden><button class="boton" type="button">${icon('guardar')}<span>Guardar este nivel</span></button><p class="nota" role="status"></p></div>
</details>`).join('\n')}
${(() => { const faltan = Object.keys(LEVELS).filter((l) => !clases.some((c) => c.id.startsWith(l))); return faltan.length ? `<p class="nota faltan">Todavía no hay clases de ${faltan.length > 1 ? `${faltan.slice(0, -1).join(', ')} ni ${faltan.at(-1)}` : faltan[0]}.</p>` : ''; })()}</section>
${publicidad}`,
});

const sonido = (c, en) => (/\p{L}/u.test(en) ? `<small lang="es">${esc(pronunciar(c, en).texto)}</small>` : ''); // «100 %» no lleva
const ingles = (c, en, es) => `<div class="frase"><p class="en" lang="en">${esc(en)}</p><p class="pron"><span class="oculto">Se pronuncia: </span>${esc(pronunciar(c, en).texto)}</p><p class="es">${esc(es)}</p></div>`;

const rama = (c, r, i) => `<li class="rama" data-punto="${r.punto}">
<details${i ? '' : ' open'}>
<summary><span class="rama-titulo"><b>${esc(r.titulo)}</b><small>${esc(r.resumen)}</small></span><span class="rama-vista" hidden>${icon('hecho')}<span>Vista</span></span>${icon('abajo')}</summary>
<div class="rama-cuerpo">
${r.texto.map((t) => `<p>${rich(t)}</p>`).join('\n')}
${r.tabla ? `<table><thead><tr>${(r.cabezas || ['Completa', 'Corta', 'Quién']).map((t) => `<th scope="col">${esc(t)}</th>`).join('')}</tr></thead><tbody>${r.tabla.map(([a, b, q]) => `<tr><td lang="en">${esc(a)}${sonido(c, a)}</td><td lang="en">${esc(b)}${sonido(c, b)}</td><td>${esc(q)}</td></tr>`).join('')}</tbody></table>` : ''}
<div class="frases">${r.frases.map(([en, es]) => ingles(c, en, es)).join('')}</div>
${r.error ? `<p class="trampa"><span>No se dice <s lang="en">${esc(r.error[0])}</s></span><span>Se dice <b lang="en">${esc(r.error[1])}</b></span></p>` : ''}
<div class="guiada" data-guiada="${r.punto}"></div>
</div>
</details>
</li>`;

export const clasePage = (c, sig) => layout({
  page: 'clase', practica: true, level: c.id.slice(0, 2), title: `${c.titulo} · English Maps Trainer`, script: '/clase.js',
  description: `Aprendé y practicá ${c.titulo.toLowerCase()} con teoría en español, ejemplos y ejercicios con corrección.`,
  body: `<a class="volver" href="/#${c.id.slice(0, 2)}">${icon('volver')}Todas las clases</a>
<div class="clase" data-clase="${c.id}" data-datos="/clase-${c.id}.js">
<div class="titulo"><h1>${esc(c.titulo)}</h1><p>${esc(c.bajada)}</p></div>
<div class="clase-cuerpo">
<section aria-labelledby="t-aprender"><h2 id="t-aprender">Aprendé cada rama</h2>
<p class="guia">Abrí las ramas en orden. Al final de cada una hay una pregunta para comprobar que se entendió.</p>
<div class="centro"><b lang="en">${esc(c.centro.en)}</b><span>${esc(c.centro.es)}</span></div>
<p class="centro-texto">${rich(c.centro.texto)}</p>
<ol class="ramas">
${c.ramas.map((r, i) => rama(c, r, i)).join('\n')}
</ol></section>
<section aria-labelledby="t-junto"><h2 id="t-junto">${esc(c.dialogo.titulo)}</h2><p class="guia">${esc(c.dialogo.texto)} Debajo de cada frase está la rama que usa.</p>
<ol class="dialogo">${c.dialogo.lineas.map(([quien, en, es, p]) => `<li><b class="quien">${esc(quien)}</b>${ingles(c, en, es)}<span class="usa">${esc(c.ramas.find((r) => r.punto === p).titulo)}</span></li>`).join('')}</ol></section>
${publicidad}
<section aria-labelledby="t-practicar" id="practicar"><h2 id="t-practicar" tabindex="-1">Practicá</h2>
<noscript><p>Para practicar hace falta activar JavaScript en el navegador.</p></noscript>
<div id="tanda"></div></section>
<section aria-labelledby="t-escribir"><h2 id="t-escribir">Escribí lo tuyo</h2><p class="guia">Acá no hay una única respuesta correcta, así que no la corregimos. Escribí, compará con el modelo y revisá la lista.</p>
${c.escribir.map((e) => `<div class="propio"><label for="${e.id}">${esc(e.es)}</label><textarea id="${e.id}" rows="3" maxlength="600" lang="en" autocapitalize="sentences" spellcheck="false"></textarea><p class="nota" data-guardado="${e.id}" role="status"></p>
<details class="modelo"><summary>Ver un modelo y qué revisar${icon('abajo')}</summary><div>${ingles(c, e.modelo, e.trad)}<p class="nota">Es un ejemplo. El tuyo puede ser distinto y estar bien.</p><ul>${e.mirar.map((m) => `<li>${esc(m)}</li>`).join('')}</ul></div></details></div>`).join('\n')}</section>
${sig ? `<a class="boton siguiente" href="/${sig.id}/">Siguiente clase: «${esc(sig.corto)}»${icon('seguir')}</a>` : ''}
</div>
<aside class="avance" aria-labelledby="t-avance"><h2 id="t-avance">Tu avance</h2>
<p id="avance-texto">Todavía no empezaste.</p>
<p id="repaso-texto" class="nota"></p>
<a class="boton principal" id="ir-practicar" href="#practicar">Ir a practicar</a>
<div id="recordar" class="recordar" hidden><p>Tu progreso está solo en este navegador. Conviene guardar una copia.</p><button class="boton" id="recordar-si" type="button">Descargar copia</button><button class="enlace" id="recordar-no" type="button">Ahora no</button></div>
<details class="respaldo"><summary>Copia de tu progreso${icon('abajo')}</summary><div>
<p class="nota">El progreso queda solo en este navegador. Descargá una copia para pasarlo a otro equipo o por si se borra.</p>
<button class="boton" id="exportar" type="button">Descargar copia</button>
<label class="boton" for="importar">Cargar una copia</label><input class="oculto" id="importar" type="file" accept="application/json,.json">
<div id="confirmar" role="group" aria-label="Confirmar reemplazo" tabindex="-1" hidden></div>
</div></details></aside>
</div>`,
});

/* La dirección que tuvo la app hasta la v0.4.0: pasa el progreso y sigue a la nueva. */
export const mudanzaPage = () => layout({
  page: 'texto', script: '/mudanza.js', title: 'English Maps Trainer cambió de dirección', description: 'La app de práctica tiene dirección propia.',
  body: `<div class="prosa"><h1>La práctica ahora es English Maps Trainer</h1><p>Tiene dirección propia: english-maps-trainer.prometheusialab.com. Entrá con este botón para llevarte el progreso de este navegador.</p><p><a class="boton principal" id="mudanza" href="${PRACTICA}">Ir a English Maps Trainer</a></p></div>`,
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

export const practicaCreditsPage = () => layout({
  page: 'texto', practica: true, title: 'Créditos · English Maps Trainer', description: 'Créditos de los mapas en que se basan las clases.',
  body: `<a class="volver" href="/">${icon('volver')}Todas las clases</a>
<div class="prosa"><h1>Créditos</h1>
<p>Las clases son una adaptación de los mapas <a href="${REPO}">English all levels · Mario’s English Maps</a>, de Óscar R. Garrucho (oskarko), <a href="${CC}">CC BY 4.0</a>.</p></div>`,
});

export const practicaOfflinePage = () => layout({
  page: 'texto', practica: true, title: 'Sin conexión · English Maps Trainer', description: 'No hay conexión y esta página no está guardada.',
  body: `<div class="prosa"><h1>No hay conexión</h1><p>Esta clase no está guardada en tu dispositivo. Conectate y volvé a intentarlo.</p><p>Sin internet podés usar las que dicen «Guardada»: las que ya abriste y las que guardaste con su nivel.</p><p><a class="boton principal" href="/">Ver las clases</a></p></div>`,
});

export const practicaNotFoundPage = () => layout({
  page: 'texto', practica: true, title: 'Página no encontrada · English Maps Trainer', description: 'Esta dirección no existe.',
  body: `<div class="prosa"><h1>Esta página no existe</h1><p>Puede que el enlace esté incompleto. Todas las clases están en la portada.</p><p><a class="boton principal" href="/">Ver las clases</a></p></div>`,
});
