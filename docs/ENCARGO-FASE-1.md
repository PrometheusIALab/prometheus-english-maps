# PROMETHEUSIALAB — English Maps · primera entrega

**Decisión del titular, 27/12/2026:** comenzar una biblioteca de láminas descargables en Academy, gratuita y respetuosa de las condiciones del autor; luego desarrollar una app interactiva móvil con monetización publicitaria cuando corresponda. No anunciar como propio el contenido de terceros. Objetivo económico: aportar al mantenimiento de las IA sin dejar de dar capacitación gratis.

## Insumos ya verificados por Samuel

- `content/`: 66 fuentes JSON originales idénticas a los blobs Git, organizadas A1–C2. No modificar esta copia: si hacemos cambios, crear capa de adaptación independiente.
- `catalogo-procedencia.json`: inventario de 66 pares JSON/PDF, ID, título, nivel, bytes, SHA de blob Git y URL raw fijada a la revisión upstream, no a main mutable. Verificar cada PDF al incorporarlo: `git hash-object <archivo>` igual a source_pdf.sha. Total original 151.117.596 bytes, máximo individual < 25 MiB.
- `validacion.txt`: salida del validador original, 66/66, exit 0.
- `upstream/`: README, currículo, esquema, validador MIT, licencias, créditos Twemoji y tipografías OFL. No incluye iconos/font binarios, generador completo ni PDF binarios. Estos deben incorporarse desde la revisión fijada si se usan, sin extraer material de otras fuentes.
- Investigación de Samuel: archivo Library libfile_98a31b6406588191b6a52f9459ee4fad. Fuente https://github.com/oskarko/English-all-levels @ bff582072116232a6a245bbabea17be943aac6ef.

## Alcance de fase 1 — biblioteca funcional

Repositorio propuesto privado: PrometheusIALab/prometheus-english-maps. URL propuesta: english-maps.prometheusialab.com. No tocar repositorios existentes salvo añadir, **después de que Edu apruebe el piloto publicado**, una tarjeta en el portal Academy; enlace cruzado con Technical English sin alterar su lógica. No modificar Python Academy.

- HTML/CSS/JS vanilla y datos estáticos. Identidad oficial PrometheusIALab tomando recursos ya aprobados del portal. Que se vea como una biblioteca de estudio, no como una cuadrícula de archivos genéricos. Cada nivel tiene color, título, número de fichas, búsqueda y filtro; índice y regreso fácil. Diseño móvil vertical, vistas de detalle y escritorio.
- Ficha: título, nivel, descripción en ES y EN, créditos/licencia, vista previa al seleccionar, descargar PDF y abrir en visor nativo/impresión. Originales sin cambios. 66 individuales; link opcional a los libros v1.0 de GitHub **indicando edición 65 mapas**, no confundir con los 66 actuales. Dos libros exceden 25 MiB, evitar copiarlos íntegros a static assets.
- No almacenar copias de PDFs en caché inicial ni en localStorage. Guardado offline opcional por ficha, indicador de tamaño, eliminar descarga local sin afectar progreso. No pedir registros ni permisos. Si no hay red y no está guardada, aviso coherente. Prever progreso local independiente, sin prometer sincronización.
- Si el entorno no logra descargar los PDF, elaborar y comprobar primero el catálogo y piloto con los que pueda cotejar; no inventar disponibilidad ni publicar enlaces rotos. GitHub puede servir como enlace explícito provisional; para versión inicial final, servir los 66 desde el dominio y verificar hashes. No pagar R2 ni otros servicios.
- Incluir en cada ficha, créditos y licencias los avisos completos: English all levels · Mario's English Maps de Óscar R. Garrucho (oskarko), origen URL y CC BY 4.0, modificaciones si hay; Twemoji CC BY 4.0 si se reutiliza, documentación OFL de fonts si se usan. Separar firma "Interfaz y desarrollo: PrometheusIALab". No sugerir aval del autor o Cambridge. No DRM, no restricciones de uso sobre CC BY; descarga gratuita.
- Respetar original y del alumno. Acceso público futuro, sin anuncios ahora, sin trackers ni servicios externos; no pedir datos de menores. Restricción de políticas de anuncios en contenido duplicado: monetización futura únicamente en experiencia con valor original y revisión de políticas de menores.

## Pruebas y cierre fase 1

1. Validar 66 IDs exclusivos, conteo 18/14/12/10/7/5, rutas y créditos.
2. Descargar y comprobar cada PDF al cotejar SHA; PDF MIME y límites. Revisión estructural (acciones, JS, adjuntos inesperados) y visual de muestra por nivel.
3. Búsqueda, selector, visor, descarga, atribución visible, teclado, móvil 320/360/390 y escritorio. No llamar prueba física a emulación.
4. Offline por ficha, fallback al visor, no ocultar errores, sin descargar 144 MiB automáticamente.
5. Integridad y gates: npm test y build automático bloqueante; ensayo negativo en copia aislada. Auditing Repositories e Impeccable. Sin publicar correcciones incompletas. Bitácora fechada, versión, licencia, commit main y sin ramas sueltas cuando esté listo. Esperar aprobación antes de publicación; no cambiar la cuenta Cloudflare o sus permisos.

## Fase 2 — primer piloto móvil, después de validar biblioteca

Tres fichas A1: A1-02 to be, A1-03 have got, A1-04 present simple. Crear UI propia con ramas expandibles, teoría en ES, palabras y frases explicadas, ejemplo bilingüe laboral/vida real, comprobación guiada con explicación, práctica independiente, repaso. No adivinar sin enseñar. Diferenciar modelo de respuesta abierta y corrección objetiva.

Progreso local separado de las academias actuales, preventivo contra sobrescrituras entre pestañas, validación de backups, confirmación de reemplazos y errores de guardado reales. Probar corrección, variantes, export/import, uso offline, pérdida de cuota, actualización, móvil. Mantener los PDFs originales como referencia gratuita para imprimir. En el futuro, publicidad apagada por defecto, habilitación únicamente tras decisión explícita, cumplimiento de políticas y validación de experiencia propia; no monetizar directamente el espejo de material de terceros ni orientar anuncios personalizados a menores.

## Instrucción para Codex (solo con aprobación de Edu)

Ejecutar únicamente fase 1, de principio a fin, con el paquete semilla verificado. No rehacer las 66 fichas, no descargar una colección de terceros distinta, no adoptar dependencias innecesarias, no usar un modelo pago. Leer la investigación y este documento. Si falta acceso al repo o Cloudflare, completar el prototipo local y reportar el bloqueo concreto. No abrir otro turno sin autorización. No continuar fase 2 hasta aprobar la biblioteca y confirmar presupuesto. Entregar resumen de pruebas reales, commit y rama, las limitaciones y el piloto para probar en celular. Firma: PrometheusIALab.
