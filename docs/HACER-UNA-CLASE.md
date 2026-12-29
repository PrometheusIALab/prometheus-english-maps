# Cómo hacer una clase

1. Leer el mapa en `content/<nivel>/`. No se edita ni se copia: los textos y ejercicios son propios.
2. Crear `src/clases/<ID>.js` con la forma de `src/clases/A1-17.js`: 6 ramas, un diálogo de 6 líneas que use todas, 36 ejercicios (6 por rama, mezclando `elegir`, `escribir` y `ordenar`) y 3 textos para escribir.
   - No preguntar nada que no se haya enseñado en esa clase o en una anterior.
   - ID de ejercicio: una letra y uno o dos números. Rama: solo minúsculas sin tilde. Consignas sin repetir.
   - Buscar sinónimos y otros órdenes correctos: van en `ok`, o en `casi` si la consigna pide otra palabra.
   - `letras: true` cuando hay que escribir un número con palabras. En `frase`, los números van con letras.
   - Las dos primeras columnas de una tabla, cortas: tienen que entrar a 320 px.
   - No pedir datos personales en los textos para escribir.
   - La pronunciación es por palabra: una letra suelta que también es palabra (la A, que es «a») no puede ir en frases, tablas ni diálogos.
3. Anotar las ramas en `src/ramas-publicadas.json`. Una publicada no se renombra ni se quita.
4. Pronunciación: `node tools/llenar-pronunciacion.mjs <ID> "palabra:sonido"`. Muestra lo que falta; repetir pasando **todas** las palabras nuevas juntas.
5. La primera clase de un nivel nuevo necesita su ruta (por ejemplo `/A2-*`) en `src/_headers-practica`.
6. `node build.mjs`, `node tools/responder-clase.mjs <ID>` y mirar la clase a 320 y 390 px.
7. `npm run build` y `npm run test:browser`. No correr más de dos suites de Chrome a la vez.
8. Sumar el tema a la lista del README, subir la versión (README y `package.json`), `CHANGELOG.md` y `docs/BITACORA.md`.
9. Commit y push a `main`. Cloudflare publica solo si pasan las pruebas. Después, `npm run verificar`.
