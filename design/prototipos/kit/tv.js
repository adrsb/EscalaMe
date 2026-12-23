/* Modo TV do quartel: o serviço de hoje de todas as escalas em tela cheia, aberto pelo topo da Escala geral (50). Só no computador.
   Depois de problemas.js, plantao.js e quarto.js. abreTV({adm}) cobre a página; Esc ou o botão fecha. Afastados sem o motivo, porque o painel fica à vista de todos. */
{
/* "agora" do protótipo: terça, 01/12, 9:00 */
const AG='09:00',nm=n=>n.replace(' BM',''),fala=x=>`${mai1(DL9[wd9(x)])}, ${dm(x[1],x[2])}`;
const hm=t=>{t=Math.round(t)%1440;return `${p2(Math.floor(t/60))}:${p2(t%60)}`},min=t=>{const [h,m]=t.split(':').map(Number);return h*60+m};
const TPX={rem:'Remunerada',nrem:'Não remunerada'};
/* extraordinárias e emergência de hoje em diante, até três */
function prox(x){const L=[];for(let i=0;i<31&&L.length<3;i++){const y=viz(x,i),e=extra(...y);if(emg(...y)&&!emg(...viz(y,-1)))L.push([i,y,'Emergência',EMG.mot.split(' (')[0]]);if(e&&L.length<3)L.push([i,y,e[0],`${TPX[e[1]]}, ${e[2]} de ${e[3]}`])}return L}
function tv(x,{adm=[]}={}){const O=ocup(...x),[o,,a]=ofi9(x),Q=O.filter(Boolean),QH=qh9(x).d,ag=QH.findIndex(z=>min(AG)>=z.a&&min(AG)<z.b),F=afa(...x).map(z=>z.split(' · ')[0]),S=sobre(...x),P=prox(x),am=viz(x,1),fr=FER(...x),ut=![0,6].includes(wd9(x))&&!(fr&&fr[1]==='f');
 const li=(e,d,c='')=>`<p><span>${e}</span><b class="${c}">${d}</b></p>`,gu=(h,G)=>`<div><h3>${h}</h3>${VAG.map((v,i)=>G.includes(v[0])?li(v[1],O[i]?nm(O[i]):'vaga aberta',O[i]?'':'cr'):'').join('')}</div>`,cx=(h,b,ap='',c='')=>`<section class="cx ${c}"><h2>${h}${ap?`<small>${ap}</small>`:''}</h2>${b}</section>`;
 return `<div class="tv20" role="dialog" aria-modal="true" aria-label="Modo TV"><header><div><p>1º GBM · ${fala(x)}${fr?` · ${fr[0]}`:''}</p><h1>Serviço de hoje</h1></div><div class="rl">${AG}</div></header>
 ${emg(...x)?`<p class="em20">${ic('alerta')}Emergência em andamento: ${EMG.mot}, ${EMG.esc}</p>`:''}
 <div class="gr">${cx('Operacional',`<div class="cd20"><div class="of"><span>Oficial de dia</span><b>${nm(o)}</b></div><div><span>Adjunto do oficial</span><b>${nm(a)}</b></div></div><div class="g3t">${gu('ABT‑005',['ABT-005'])}${gu('USB‑021',['USB-021'])}${gu('Guarita e rádio',['Guarita','Rádio'])}</div>`,`${Q.length} de ${O.length}, até 08:00 de amanhã`,'op')}
 ${cx('Quarto de horas',`<div class="ag20"><span>Agora, até ${hm(QH[ag].b)}</span><b>${nm(QH[ag].n)}</b></div>${QH.slice(ag+1,ag+5).map(z=>li(hm(z.a),nm(z.n))).join('')}`,'','qh')}
 ${cx('Sobreaviso',S.map(n=>li(n?nm(n):'Vaga aberta',n?'em casa':'',n?'su':'cr')).join(''))}
 ${cx('Administrativa',ut?adm.slice(0,4).map(n=>li(nm(n),'','su')).join('')+(adm.length>4?`<p><span>e mais ${adm.length-4}</span></p>`:''):'<p><span>Sem expediente hoje</span></p>',ut?fr?'até 11:00':'08:00 às 14:00':'')}
 ${cx('Extraordinária',P.map(([i,y,n,d])=>`<p><span>${i?dm(y[1],y[2]):'Hoje'}</span><b>${n}<small>${d}</small></b></p>`).join('')||'<p><span>Nenhuma nos próximos dias</span></p>')}
 ${cx('Afastados',F.map(n=>li(nm(n),`até ${volta(n,x)}`,'su')).join('')||'<p><span>Ninguém hoje</span></p>')}</div>
 <footer><p>Amanhã, ${dm(am[1],am[2])}: oficial de dia <b>${nm(ofD(...am))}</b></p><button class="btn" type="button">Sair do modo TV</button></footer></div>`}
window.abreTV=op=>{const d=document.createElement('div');d.innerHTML=tv([HY,HM,HD],op);document.body.append(d);document.body.style.overflow='hidden';
 const sai=()=>{d.remove();document.body.style.overflow='';removeEventListener('keydown',esc,true);const b=document.querySelector('[data-x=tv]');b&&b.focus()},esc=e=>{if(e.key==='Escape'){e.stopPropagation();sai()}};
 addEventListener('keydown',esc,true);const b=d.querySelector('footer .btn');b.onclick=sai;b.focus({preventScroll:true})};
}
