/* Modo TV do quartel: o serviço de hoje em tela cheia, aberto pelo topo da Escala geral (50). Só no computador.
   Depois de problemas.js e plantao.js. abreTV() cobre a página; Esc ou o botão fecha. */
{
/* "agora" do protótipo: terça, 01/12, 9:00 */
const AG='09:00',nm=n=>n.replace(' BM',''),fala=x=>`${mai1(DL9[wd9(x)])}, ${dm(x[1],x[2])}`;
const hm=t=>{t=Math.round(t)%1440;return `${p2(Math.floor(t/60))}:${p2(t%60)}`},min=t=>{const [h,m]=t.split(':').map(Number);return h*60+m};
/* quarto de horas: [militar, começo e fim do diurno, começo e fim do noturno], em minutos; o noturno segue a ordem inversa */
const quarto=x=>{const Q=ocup(...x).filter(Boolean),a=960/Q.length,b=480/Q.length,N=Q.length;return Q.map((n,i)=>[n,480+i*a,480+(i+1)*a,(N-1-i)*b,(N-i)*b])};
function tv(x){const O=ocup(...x),[o,,a]=ofi9(x),Q=quarto(x),t=min(AG);
 return `<div class="tv20" role="dialog" aria-label="Modo TV"><header><div><p>1º GBM · ${fala(x)}</p><h1>Serviço de hoje, 08:00 às 08:00</h1></div><div class="rl">${AG}</div></header>
 <div class="gr"><div class="cx"><h2>Comando do dia</h2><p><span>Oficial de dia</span><b>${nm(o)}</b></p><p><span>Adjunto do oficial</span><b>${nm(a)}</b></p><p><span>Sobreaviso</span><b>${sobre(...x).filter(Boolean).map(sob).join(' e ')}</b></p></div>
 ${[['ABT‑005',['ABT-005']],['USB‑021',['USB-021']]].map(([h,G])=>`<div class="cx"><h2>${h}</h2>${VAG.map((v,i)=>G.includes(v[0])?`<p><span>${v[1]}</span><b class="${O[i]?'':'cr'}">${O[i]?nm(O[i]):'vaga aberta'}</b></p>`:'').join('')}</div>`).join('')}
 <div class="cx"><h2>Guarita e rádio</h2>${[7,8].map(i=>`<p><span>${VAG[i][1]}</span><b class="${O[i]?'':'cr'}">${O[i]?nm(O[i]):'vaga aberta'}</b></p>`).join('')}</div>
 <div class="cx dq"><h2>Quarto de horas, diurno</h2><div class="qg">${Q.map(q=>`<span class="${t>=q[1]&&t<q[2]?'ag':''}"><small>${hm(q[1])}</small>${sob(q[0])}</span>`).join('')}</div></div></div>
 <button class="btn" type="button">Sair do modo TV</button></div>`}
window.abreTV=()=>{const de=document.activeElement,d=document.createElement('div');d.innerHTML=tv([HY,HM,HD]);document.body.append(d);document.body.style.overflow='hidden';
 const sai=()=>{d.remove();document.body.style.overflow='';removeEventListener('keydown',esc,true);const b=document.querySelector('[data-x=tv]');(b||de).focus()},esc=e=>{if(e.key==='Escape'){e.stopPropagation();sai()}};
 addEventListener('keydown',esc,true);const b=d.querySelector('.tv20>.btn');b.onclick=sai;b.focus()};
}
