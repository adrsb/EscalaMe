/* Quarto de horas de um dia, uma conta só para a tela 09, o Modo TV e o documento (Exportar). Depois de problemas.js.
   Cada militar de serviço faz um diurno (08:00 às 00:00) e um noturno (00:00 às 08:00), em partes iguais, arredondadas de 5 em 5 minutos.
   Quem escolhe primeiro (Configurações › Ordinária › Quarto de horas): quem teve o pior horário na última vez, depois a antiguidade.
   Trocas ficam em sessionStorage 'q09': {'2026-12-01': [{p:'d'|'n', a, b, q (quando), por, mo}]} */
const le9q=()=>{try{return JSON.parse(sessionStorage.getItem('q09'))||{}}catch(e){return {}}},grava9q=v=>{try{Object.keys(v).length?sessionStorage.setItem('q09',JSON.stringify(v)):sessionStorage.removeItem('q09')}catch(e){}};
/* horários de um período em n partes, em minutos do dia */
const partes9=(ini,tot,n)=>Array.from({length:n},(_,i)=>[i,i+1].map(j=>ini+(j===n?tot:Math.round(j*tot/n/5)*5)));
/* do melhor para o pior: no diurno, os primeiros; no noturno, as pontas da noite, porque o meio parte o sono */
const melhores9=n=>{const L=[];for(let a=0,b=n-1;a<=b;){L.push(b--);if(a<=b)L.push(a++)}return L};
/* {d, n}: listas em ordem de horário, {n: militar, a, b: minutos, por: critério, tr: troca} */
function qh9(x,T=le9q()){const Q=ocup(...x).filter(Boolean),n=Q.length,A=[...Q].sort((a,b)=>antN(a)-antN(b));if(!n)return {d:[],n:[]};
 /* a mesma equipe volta a cada 5 dias; os dois piores horários da última vez escolhem primeiro agora */
 const v=((Math.floor(ix(...x)/5)%4)+4)%4||4,i=Math.max(0,n-2*v),P=A.slice(i,i+2),O=[...P,...A.filter(m=>!P.includes(m))],por=m=>P.includes(m)?'pior':'ant';
 const D=partes9(480,960,n),N=partes9(0,480,n),M=melhores9(n),d=D.map(([a,b],j)=>({n:O[j],a,b,por:por(O[j])})),q=N.map(([a,b],j)=>{const m=O[M.indexOf(j)];return {n:m,a,b,por:por(m)}});
 (T[iso(...x)]||[]).forEach(t=>{const L=t.p==='d'?d:q,a=L.find(z=>z.n===t.a),b=L.find(z=>z.n===t.b);if(a&&b){[a.n,b.n]=[b.n,a.n];a.tr=b.tr=t}});return {d,n:q}}
