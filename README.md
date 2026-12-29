# English Maps · PrometheusIALab

Biblioteca gratuita de 66 mapas de gramática inglesa en PDF, del A1 al C2. Se puede buscar, filtrar por nivel, ver, imprimir, descargar y guardar cada lámina para usarla sin conexión.

Este repositorio publica dos sitios independientes, cada uno en su Worker de Cloudflare:

| Sitio | Dirección | Carpeta que se publica | Configuración |
|---|---|---|---|
| Mapas: biblioteca de láminas en PDF | https://english-maps.prometheusialab.com | `dist/` | `wrangler.json` |
| English Maps Trainer: clases con ejercicios (el alfabeto, *to be*, *have got*, *present simple*, *do / does*, *always / never*, plurales, *a / an / the*, *this / that*, posesivos, *there is / are*, *can*, preposiciones de lugar, *present continuous*, palabras para preguntar, adjetivos, números y hora, describir personas; A2: *was / were*, pasado con *-ed*, pasado irregular, *did / didn’t*, comparativos, superlativos, *at, on, in* para el tiempo, *some, any, much, many*, *going to*, presente simple o continuo, must / have to, adverbios de modo, pronombres objeto y posesivos, de compras y el dinero; B1: present perfect: experiencias, already, yet, just, still, for / since, present perfect o pasado simple, past continuous, formas de futuro, primer condicional, segundo condicional, oraciones de relativo, used to, gerundio o infinitivo, voz pasiva; B2: tercer condicional, estilo indirecto, preguntas y órdenes indirectas, pasiva avanzada, past perfect, present perfect continuous, modales de deducción, wish / if only, phrasal verbs, conectores; C1: inversión, cleft sentences, condicionales avanzados, participle clauses, futuro avanzado, modales en pasado, pasado irreal; C2: subjuntivo, elipsis y sustitución, hedging y énfasis, idioms, nominalización) | https://english-maps-trainer.prometheusialab.com | `dist-practica/` | `wrangler.practica.json` |

`npm run build` genera los dos. No se enlazan entre sí; se juntan en la ficha de Academy. Versión v0.71.1.

Por dentro, la app conserva el nombre corto `practica` (carpetas, configuración y el Worker `prometheus-practica-ingles`): la conexión con Cloudflare depende de esos nombres.

## De quién es cada cosa

- **Mapas, PDF y textos:** [English all levels · Mario's English Maps](https://github.com/oskarko/English-all-levels), de Óscar R. Garrucho (oskarko), [CC BY 4.0](upstream/LICENSE-CONTENT.txt), revisión `bff582072116232a6a245bbabea17be943aac6ef`. Los PDF y JSON son los originales, sin cambios.
- **Adaptaciones:** `previews/` es la primera página de cada PDF convertida en imagen; las descripciones de cada ficha son textos originales con otro formato.
- **Clases interactivas (`src/clases/`):** explicaciones, ejemplos y ejercicios propios de PrometheusIALab, sobre los temas del mapa correspondiente.
- **Ilustraciones dentro de los PDF:** Twemoji, © Twitter, Inc. y colaboradores, CC BY 4.0.
- **Tipografías:** SIL OFL 1.1 (avisos en `upstream/fonts/` y `src/assets/*-OFL.txt`).
- **Validador en `upstream/tools/`:** licencia MIT del autor.
- **Interfaz y desarrollo:** PrometheusIALab. El autor de los mapas no participa en el sitio ni lo avala.

## Cómo usarlo en la computadora

Hace falta Node 22 o más nuevo. No hay dependencias para instalar.

```
node build.mjs         # arma dist/ (se detiene si un original no coincide)
npm start              # abre el servidor en http://localhost:4173
npm run celular        # lo mismo, visible desde el celular en la misma red wifi
npm test               # catálogo, sitio y ensayo negativo
npm run test:browser   # pruebas en Chrome o Edge
npm run build          # npm test + build: es lo que debe usar la publicación
```

En el modo `celular` no aparece «Guardar sin conexión»: el navegador solo lo permite en sitios con HTTPS. Esa función se prueba en la computadora o cuando el sitio esté publicado.

## Publicar un cambio

El Worker de los mapas (`prometheus-english-maps`) está conectado a este repositorio con Workers Builds: cada push a `main` corre `npm run build` y, si pasa, `npx wrangler deploy`. El de la app (`prometheus-practica-ingles`) usa el mismo repositorio con `npx wrangler deploy --config wrangler.practica.json`, también en cada push. Después, comprobar siempre el sitio:

```
npm run verificar      # espera a que llegue la versión nueva y comprueba los dos sitios
```

**Freno:** en Cloudflare, `npm run build` termina con `tools/esperar-pruebas.mjs`, que espera el resultado de GitHub Actions para ese commit. Si las pruebas de navegador fallan, o no se puede confirmar en 12 minutos que pasaron, no se publica y sigue en línea la versión anterior. Si la falla fue pasajera, repetir primero las pruebas en GitHub y después la compilación en Cloudflare.

### Volver a la versión anterior

1. Deshacer el cambio en el código, sin borrar historial, y publicarlo. Pasa por las mismas pruebas:

   ```
   git revert --no-edit HEAD      # o el número del commit que trajo el problema
   git push
   ```
2. Si es urgente, el panel de Cloudflare puede reponer una versión anterior de cada Worker en el momento ([guía de Cloudflare](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)). Después hay que hacer igual el paso 1: el próximo push vuelve a publicar lo que haya en `main`.
3. `npm run verificar`.

El progreso de cada persona queda en su navegador y no se pierde. Las apps instaladas toman la versión repuesta al abrirse con internet.

Cloudflare no usa el `build.command` de `wrangler.json`, por eso el comando está cargado en su panel. Ese ajuste sirve para publicar a mano con `npx wrangler deploy`.

## Publicidad de la app

English Maps Trainer tiene una caja de publicidad en la portada y otra en cada clase, entre el diálogo y la práctica. Está **apagada**: no se ve ni ocupa lugar. Los mapas no la tienen.

Se maneja en `src/publicidad.json`. Para mostrar un anuncio propio o de un auspiciante: completar `titulo`, `texto`, `boton` y `enlace` (con https), poner `"activa": true` y publicar. Quien tiene la app instalada lo recibe al abrirla con internet, y después lo ve también sin conexión. Si falta un dato, el build se detiene.

Una red de anuncios (por ejemplo, AdSense) todavía no está conectada. Hace falta elegirla, revisar sus condiciones para una app con contenido educativo y menores, sumar política de privacidad y consentimiento, y abrirle paso en `src/_headers-practica`. Sus anuncios necesitan internet.

## Estructura

| Carpeta | Contenido |
|---|---|
| `content/`, `pdf/`, `upstream/`, `catalogo-procedencia.json`, `validacion.txt` | Originales. **No editar**: el build compara cada SHA. |
| `previews/` | Vistas previas WebP. Se regeneran con `tools/render-previews.ps1` y `tools/make-previews.mjs`. |
| `src/` | Plantillas, estilos, código del navegador, service worker y cabeceras. |
| `src/clases/` | Una clase por archivo: ramas, ejemplos, ejercicios y pronunciación. El build la comprueba con `tools/clases.mjs`. |
| `src/ramas-publicadas.json` | Ramas ya publicadas. Una clase nueva se anota acá. **No renombrar ni quitar**: quien ya la hizo perdería ese avance. |
| `src/motor.js` | Reglas de corrección, repaso, progreso y respaldo, sin pantalla. |
| `tools/` | Verificación de procedencia, control de clases, freno de publicación, verificador del sitio y Chrome para pruebas. |
| `test/` | Pruebas. |
| `docs/` | [Encargo](docs/ENCARGO-FASE-1.md) y [bitácora](docs/BITACORA.md) para continuar, y [cómo hacer una clase](docs/HACER-UNA-CLASE.md). |

---
### **PrometheusIALab**
Desarrollado por **PrometheusIALab** · [prometheusialab.com](https://prometheusialab.com)

© 2026 PrometheusIALab (interfaz; los mapas conservan su autoría y licencia CC BY 4.0)

Todos los derechos reservados sobre la interfaz y las clases. Ver [LICENSE](LICENSE).
