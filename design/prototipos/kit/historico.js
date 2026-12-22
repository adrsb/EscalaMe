/* Histórico do Operacional (05): gaveta com quem mudou o quê, sem sair da tela (Adrian, 22/12). Depois de plantao.js, decisao.js e filtro.js.
   No período Dia abre no plantão do dia, com a opção de ver o mês; nos outros períodos mostra o mês. UI.hs = {e:'dia'|'mes', t: tipo} */
{
const TP={tr:'Trocas',co:'Correções',di:'Escala'},ch=w=>w.slice(3,5)+w.slice(0,2)+w.slice(6);
/* [quando, tipo, texto, apoio] de um dia do plantão */
function doDia(x){const k=iso(...x),pl=`Plantão de ${dm(x[1],x[2])}`,L=[];if(!gera9(x))return L;const O=ocup(...x),H=E.s.h.filter(h=>h[0]===k);
 H.forEach(h=>{const [a,m]=h[2].split('. Motivo: ');L.push([h[1],/no lugar de/.test(a)?'tr':'co',a,pl+' · Cap Ferreira'+(m?` · Motivo: ${m}`:'')])});
 VAG.forEach((v,i)=>{const t=O[i]&&notaVaga(...x,i);if(t&&!H.some(h=>h[2].startsWith(sob(O[i]))))L.push([/pedido aprovado/.test(t)?'30/11 16:40':'01/12 09:00','tr',`${sob(O[i])}, ${VAG[i][1].toLowerCase().replace(/abt|usb/,z=>z.toUpperCase())}: ${t}`,pl+' · Cap Ferreira'])});
 if(pas9(x)){const s=viz(x,1);L.push([`${dm(s[1],s[2])} 08:00`,'di','Plantão encerrado, horas lançadas',pl+' · Sistema'])}return L}
/* a divulgação do ciclo de cada dia */
const divulga=(y,m)=>({fech:[[`${dm((m+11)%12,15)} 10:12`,'di',`Escala de ${MES9[m].toLowerCase()} divulgada`,'Cap Ferreira']],atual:[['15/11 10:12','di','Ciclo 1 divulgado','Cap Ferreira'],['28/11 14:05','di','Rascunho do ciclo 2 gerado','Cap Ferreira']],rasc:[['30/11 18:20','di',`Rascunho de ${MES9[m].toLowerCase()} gerado`,'Cap Ferreira']]})[fase(y,m)]||[];
window.hist9=(novo,mes)=>{const D=UI.pr9.vw==='dia',x=D?px9(UI.pr9.d):null,[y,m]=D?x:mes;if(novo)UI.hs={e:D?'dia':'mes',t:''};const h=UI.hs,dv=divulga(y,m);
 const T=(h.e==='dia'?[...doDia(x),...(fase(y,m)==='atual'?[dv[x[2]<=16?0:1]]:dv)]:[...Array.from({length:nd(y,m)},(_,i)=>doDia([y,m,i+1])).flat(),...dv]).filter(Boolean).map((z,i)=>[...z,i]).sort((a,b)=>ch(b[0]).localeCompare(ch(a[0]))||a[4]-b[4]);
 const L=T.filter(z=>!h.t||z[1]===h.t);let g='';
 abre8d(`${cab(h.e==='dia'?`Plantão de ${DL9[wd9(x)]}, ${dm(x[1],x[2])}`:`${MES9[m]} de ${y}`,'Histórico')}
 ${D?seg('hse',[['dia','Este dia'],['mes','O mês todo']],h.e):''}
 <div class="chps" role="group" aria-label="Tipo de mudança">${[['','Tudo'],...Object.entries(TP)].map(([k,t])=>{const n=k?T.filter(z=>z[1]===k).length:T.length;return n||!k?bchip(`${t} ${n}`,'hst:'+k,h.t===k):''}).join('')}</div>
 <div class="hs9">${L.map(([w,,t,q])=>{const d=w.slice(0,5),c=d===g?'':`<h3>${d==='01/12'?'Hoje, ':''}${g=d}</h3>`;return `${c}<div><time>${w.slice(6)}</time><span><b>${t}</b><small>${q}</small></span></div>`}).join('')||'<p>Nenhuma mudança.</p>'}</div>`)};
}
