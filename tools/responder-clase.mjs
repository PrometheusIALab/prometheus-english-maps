// Responde en Chrome los 36 ejercicios de una clase, bien y mal, a 320 px. Esperado: «respuestas 72 []» y ninguna otra línea.
// Uso, desde la raíz y después de node build.mjs: node tools/responder-clase.mjs A1-18
import { serve } from '../serve.mjs';
import { launch } from './chrome.mjs';
import { resolve } from 'node:path';
const s=await serve({dir:resolve('dist-practica')}), c=await launch(), p=await c.page();
const J=JSON.stringify; let n=0;
try{ for(const id of process.argv.slice(2)){ const C=(await import(`../src/clases/${id}.js`)).default;
 for(const w of [320]) for(const bien of [true,false]) for(const r of C.ramas){ await p.size(w,844);
  await p.goto(s.url+'/creditos/'); await p.evaluate(`localStorage.clear();localStorage.setItem('pem:practica:v1',${J(J({v:1,clases:{[id]:{ramas:{[r.punto]:'2026-12-01'},puntos:{},textos:{}}}}))})`);
  await p.goto(s.url+`/${id}/`); await p.until(`document.querySelector('[data-lista]')`);
  for(let t=0;t<2;t++){ await p.evaluate(`[...document.querySelectorAll('#tanda button')].find(b=>/^Practicar (3|lo)/.test(b.textContent)&&!/lo que/.test(b.textContent)).click()`);
   for(let i=0;i<3;i++){ const es=await p.evaluate(`document.querySelector('.pregunta-tanda .pregunta span').textContent.replaceAll('\u2060','')`), e=C.ejercicios.find(x=>x.es===es); n++;
    if(e.tipo==='elegir')await p.evaluate(`[...document.querySelectorAll('.pregunta-tanda input')].find(x=>(x.value.replaceAll('\u2060','')===${J(e.ok[0])})===${bien}).click()`);
    else if(e.tipo==='escribir')await p.evaluate(`document.querySelector('#respuesta').value=${J(bien?e.ok[0]:'zzz')}`);
    else {const q=e.ok[0].replace(/[.?]$/,'').split(' ');if(!bien)q.reverse();for(const x of q)await p.evaluate(`[...document.querySelectorAll('.fichas button')].find(b=>b.textContent===${J(x)}).click()`);}
    await p.evaluate(`document.querySelector('.pregunta-tanda [type=submit]').click()`);
    const v=await p.evaluate(`document.querySelector('.pregunta-tanda .veredicto')?.textContent`);
    const over=await p.evaluate(`[...document.querySelectorAll('#tanda *')].filter(e=>e.getClientRects().length&&!e.closest('.oculto,svg')&&e.getBoundingClientRect().right>innerWidth-15).map(e=>e.className||e.tagName).concat(document.documentElement.scrollWidth>innerWidth?['PAGINA']:[])`);
    if((v==='Bien')!==bien||over.some(o=>o!=='tanda'))console.log(id,e.id,bien,v,over);
    await p.evaluate(`document.querySelector('.pregunta-tanda [role=status] .boton').click()`); }
   await p.evaluate(`[...document.querySelectorAll('#tanda button')].find(b=>b.textContent==='Volver a la práctica').click()`); } } } console.log('respuestas',n,p.errors); }finally{await c.close();await s.close();}
