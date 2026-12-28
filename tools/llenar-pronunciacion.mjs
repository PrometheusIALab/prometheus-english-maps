// Completa la pronunciación de una clase con lo que ya usan las demás y lista lo que falta.
// Uso, desde la raíz: node tools/llenar-pronunciacion.mjs A1-18 "palabra:sonido otra:sonido"
import {readFileSync,writeFileSync,readdirSync} from 'fs';import {pathToFileURL} from 'url';import {resolve} from 'path';
const id=process.argv[2],m={},f=`src/clases/${id}.js`;
for(const x of readdirSync('src/clases'))for(const p of (await import(pathToFileURL(resolve('src/clases',x)))).default.pron.split(/\s+/).filter(Boolean)){const i=p.indexOf(':');m[p.slice(0,i)]=p.slice(i+1)}
for(const p of process.argv.slice(3).join(' ').split(/\s+/)){const[a,b]=p.split(':');if(m[a]&&m[a]!==b)console.log('distinta',a,m[a],b);m[a]??=b}
const c=(await import(pathToFileURL(resolve(f)))).default;
const {pronunciar}=await import(pathToFileURL(resolve('src/motor.js')));c.pron='';
const fr=[...c.ramas.flatMap(r=>[...(r.tabla||[]).flatMap(t=>t.slice(0,2)),...r.frases.map(z=>z[0]),r.guiada.frase]),...c.dialogo.lineas.map(l=>l[1]),...c.ejercicios.map(e=>e.frase),...c.escribir.map(e=>e.modelo),c.centro.en];
const w=[...new Set(fr.flatMap(z=>pronunciar(c,z).faltan.map(q=>q.toLowerCase())))].sort();
console.log('FALTAN',w.filter(q=>!m[q]).join(' '));
let s=readFileSync(f,'utf8');s=s.replace(/pron: `[^`]*`/,()=>'pron: `'+w.filter(q=>m[q]).map(q=>q+':'+m[q]).join(' ').replace(/(.{230,}?) /g,'$1\n')+'`');writeFileSync(f,s);
