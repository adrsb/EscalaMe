/* Período Dia do Operacional (05): resumo do plantão, quem está de serviço, quarto de horas, sobreaviso, mensagem, histórico e modo TV.
   Depois de filtro.js, decisao.js e plantao.js. O dia fica em UI.pr9.d; correções e mensagens em E.s (sessionStorage s05). Em dia futuro a linha tem Trocar (gCel da 05); hoje e antes, Corrigir. */
{
/* "agora" do protótipo: terça, 01/12, 9:00 */
const AG='09:00',QD='01/12 09:00',cap=t=>t.charAt(0).toUpperCase()+t.slice(1),lst=L=>L.length>1?L.slice(0,-1).join(', ')+' e '+L[L.length-1]:L[0]||'';
const K=()=>UI.pr9.d,dt=x=>dm(x[1],x[2]),fala=x=>`${cap(DL9[wd9(x)])}, ${dt(x)}`,nm=n=>n.replace(' BM',''),hoje=x=>iso(...x)===HOJE9;
const hm=t=>{t=Math.round(t)%1440;return `${p2(Math.floor(t/60))}:${p2(t%60)}`},min=t=>{const [h,m]=t.split(':').map(Number);return h*60+m};
const furoA=x=>{if(!gera9(x))return null;const f=furo(...x);return f&&!SOL[iso(...x)+'|op']?f:null};
/* quarto de horas: [militar, começo e fim do diurno, começo e fim do noturno], em minutos; o noturno segue a ordem inversa */
const quarto=x=>{const Q=ocup(...x).filter(Boolean),a=960/Q.length,b=480/Q.length,N=Q.length;return Q.map((n,i)=>[n,480+i*a,480+(i+1)*a,(N-1-i)*b,(N-i)*b])};
/* correções do dia: {militar: ['at'|'sa', hora, motivo]}; falta fica em MAN */
const AT=()=>E.s.at[K()]||{},falt=(x,i)=>{const z=(MAN[iso(...x)]||{})[i];return z&&!z[0]&&z[2]==='falta'?z[1]:''};
const notaC=n=>{const c=AT()[n];return c?`<em>${c[0]==='at'?'chegou':'saiu'} às ${c[1]}</em>`:''};
const nCor=x=>Object.keys(AT()).length+Object.values(MAN[iso(...x)]||{}).filter(z=>z[2]==='falta').length;
const mud=x=>VAG.map((v,i)=>i).filter(i=>ocup(...x)[i]&&notaVaga(...x,i));
const vazio=(b,t,bt='')=>cartao('',`<div class="vt20"><b>${b}</b>${t}${bt}</div>`);
const tit=(t,p='',dir='')=>`<div class="ch8"><div><h2>${t}</h2>${p?`<p>${p}</p>`:''}</div>${dir}</div>`;
/* última véspera em que a mensagem já saiu */
const ACP={'2026-11-30':['Sd BM Lopes','03:40','OC-11873']},acion=()=>E.s.ac[K()]||ACP[K()];
function msgTxt(k){const x=px9(k),O=ocup(...x),[o,,a]=ofi9(x);let t=`Plantão de ${DL9[wd9(x)]}, ${dt(x)}, 08:00 às 08:00\nOficial de dia: ${o}\nAdjunto do oficial: ${a}\n`,g='';
 VAG.forEach((v,i)=>{if(v[0]!==g)t+=`\n${g=v[0]}\n`;t+=`• ${O[i]||'(vaga aberta)'}, ${min1(v[1])}\n`});
 t+=`\nSobreaviso: ${sobre(...x).filter(Boolean).join(', ')}\nQuarto de horas no app, trocas até 10:00.`;const m=mud(x);if(m.length)t+=`\nMudança: ${m.map(i=>`${O[i]} ${notaVaga(...x,i)}`).join('; ')}.`;return t}
function historico(x){const k=K(),H=[['15/11 10:12','Escala do ciclo divulgada','Cap Ferreira']];
 mud(x).forEach(i=>{if(!E.s.h.some(h=>h[0]===k&&h[2].startsWith(sob(ocup(...x)[i]))))H.push(['30/11 16:40',`${sob(ocup(...x)[i])} ${notaVaga(...x,i)}`,'Cap Ferreira'])});
 E.s.h.filter(h=>h[0]===k).forEach(h=>H.push([h[1],h[2],'Cap Ferreira']));const a=acion();if(a)H.push([`${dt(x)} ${a[1]}`,`${sob(a[0])} acionado no sobreaviso, ${a[2]}`,'Sala de rádio']);if(pas9(x))H.push([`${dt(viz(x,1))} 08:00`,'Plantão encerrado, horas lançadas','Sistema']);return H.reverse()}
function tv(x){const O=ocup(...x),[o,,a]=ofi9(x),Q=quarto(x),t=min(AG);
 return `<div class="tv20" role="dialog" aria-label="Modo TV"><header><div><p>1º GBM · ${fala(x)}</p><h1>Serviço de hoje, 08:00 às 08:00</h1></div><div class="rl">${AG}</div></header>
 <div class="gr"><div class="cx"><h2>Comando do dia</h2><p><span>Oficial de dia</span><b>${nm(o)}</b></p><p><span>Adjunto do oficial</span><b>${nm(a)}</b></p><p><span>Sobreaviso</span><b>${sobre(...x).filter(Boolean).map(sob).join(' e ')}</b></p></div>
 ${[['ABT‑005',['ABT-005']],['USB‑021',['USB-021']]].map(([h,G])=>`<div class="cx"><h2>${h}</h2>${VAG.map((v,i)=>G.includes(v[0])?`<p><span>${v[1]}</span><b class="${O[i]?'':'cr'}">${O[i]?nm(O[i]):'vaga aberta'}</b></p>`:'').join('')}</div>`).join('')}
 <div class="cx"><h2>Guarita e rádio</h2>${[7,8].map(i=>`<p><span>${VAG[i][1]}</span><b class="${O[i]?'':'cr'}">${O[i]?nm(O[i]):'vaga aberta'}</b></p>`).join('')}</div>
 <div class="cx dq"><h2>Quarto de horas, diurno</h2><div class="qg">${Q.map(q=>`<span class="${t>=q[1]&&t<q[2]?'ag':''}"><small>${hm(q[1])}</small>${sob(q[0])}</span>`).join('')}</div></div></div>
 <button class="btn" data-x="tv">Sair do modo TV</button></div>`}
/* o que a 05 usa: tira de dias, corpo, botão do topo e ações (devolve 1 quando a ação é daqui) */
window.DIA={
 semana:()=>`<div class="wk20">${[-3,-2,-1,0,1,2,3].map(n=>{const j=soma9(K(),n),y=px9(j);return `<button class="${n?'':'on'} ${j===HOJE9?'hj':''} ${furoA(y)?'fu':''}" data-x="d:${j}" aria-pressed="${!n}" aria-label="${fala(y)}${furoA(y)?', tem vaga aberta':''}"><small>${DS9[wd9(y)]}</small>${dt(y)}</button>`}).join('')}</div>`,
 topo:()=>K()===HOJE9&&innerWidth>760?`<button class="btn" data-x="tv" title="Tela cheia para a TV do quartel">${ic('olho','s')}Modo TV</button>`:'',
 corpo(barra){const k=K(),x=px9(k),p=pas9(x),h=hoje(x),fu=furoA(x),ger=gera9(x);
  if(E.tv&&h)return tv(x);
  const nav=barra;
  if(!ger)return nav+vazio('Escala não gerada',`${fala(x)} ainda não tem escala.`);
  const O=ocup(...x),n=O.filter(Boolean).length,Q=quarto(x),t=min(AG),at=h?Q.findIndex(q=>t>=q[1]&&t<q[2]):-1,pr=Q[at+1],nc=nCor(x),dn=Math.round((Date.parse(k)-Date.parse(HOJE9))/864e5);
  const M=mud(x),fx=Object.values(MAN[k]||{}).filter(z=>z[2]==='falta'),FF=O.filter(n=>{const q=n&&HRM(x[0],x[1],n);return q&&(q<144||q>160)}),bk=(t,n,ap,cr)=>`<div class="bk9 bn9" style="cursor:default"><b>${t}</b><span class="n9 ${cr?'cr':''}">${n}</span><span class="p9">${ap}</span></div>`,tres=L=>L.length>3?`${L.slice(0,3).join(', ')} e mais ${L.length-3}`:lst(L);
  const res=resumo9(anel(n,9,fu?'':'ok',`${n}/9`,'',72),fu?'Falta 1 militar':p?'Plantão cumprido':'Plantão completo',h?'hoje':`em ${dt(x)}`,h?'Turno diurno, até 00:00':p?'Encerrado, horas lançadas':dn===1?'Começa amanhã, às 08:00':`Começa em ${dn} dias, às 08:00`,fu&&!p?`<button class="btn" data-x="anv">Analisar vaga aberta</button>`:'',
   (p||h?bk('Faltas e atrasos',nc||'Nenhum',nc?tres([...fx.map(z=>sob(z[1])+' faltou'),...Object.entries(AT()).map(([n,c])=>`${sob(n)} ${c[0]==='at'?'atrasou':'saiu antes'}`)]):'como na escala',fx.length):'')
   +bk('Mudanças na escala',M.length||'Nenhuma',M.length?tres(M.map(i=>sob(O[i]))):'como foi montada')
   +bk('Fora da faixa de horas',FF.length||'Ninguém',FF.length?tres(FF.map(sob)):'todos de 144h a 160h'));
  /* comando do dia e quarto de horas, lado a lado, acima das guarnições */
  const [o,io,ad,ia]=ofi9(x),so=semOf(...x),qi=Math.max(at,0),pe=h&&O.includes('Sd BM Barros')&&O.includes('Sd BM Pires');
  const pes=(c,t,n,l)=>`<div class="ps20 ${c}">${av(n)}<div><span>${t}</span><b>${sob(n)} <small>${psN9(n)}</small></b>${l}</div></div>`,tb=i=>i<0?'':`<p>Também ${min1(VAG[i][1])}, ${VAG[i][0].replace('-','‑')}</p>`;
  const cmd=`<div class="cm20">${pes('of20','Oficial de dia',o,so?`<p class="am">${ic('alerta','s')}Dia sem oficial: o mais antigo assume</p>`:tb(io))}${ad?pes('','Adjunto do oficial',ad,tb(ia)):''}${Q[0]?pes('',at>=0?'No quarto de horas agora':'Abre o quarto de horas',Q[qi][0],`<p>Até ${hm(Q[qi][2])}${Q[qi+1]?`, depois ${sob(Q[qi+1][0])}`:''}</p>`):''}</div>`;
  /* tabela: um grupo por guarnição; ordenada por horas ou por quarto de horas, os grupos somem e a guarnição vai para a função */
  const od=UI.od9||'',hr=n=>HRM(x[0],x[1],n),fz=fu&&fu[0].match(/\((.+), (.+)\)$/);
  const lin=i=>{const n=O[i],v=VAG[i],gu=od?`${v[0].replace('-','‑')} · `:'';if(!n){const fl=falt(x,i);return `<tr class="fu20"><td><span class="mi20"><span class="vz">${ic('alerta')}</span><b>Vaga aberta</b></span></td><td colspan="4">${gu}${v[1]}<small>${fl?`${sob(fl)} faltou`:fz&&fu[3]===i?`${fz[1]}, ${fz[2]}`:'sem ninguém escalado'}</small></td><td>${fl||p?`<button class="tx20" data-x="co:${i}">Corrigir</button>`:''}${p?'':'<button class="btn pq" data-x="anv">Analisar</button>'}</td></tr>`}
    const j=Q.findIndex(q=>q[0]===n),q=Q[j],H=hr(n),cv=EXG[v[1]],nt=[cv?`carteira ${cv}`:'',notaVaga(...x,i),notaC(n)].filter(Boolean).join(' · ');
    return `<tr><td><span class="mi20">${av(n)}<b>${sob(n)} <i>${psN9(n)}</i></b></span></td><td>${gu}${v[1]}${nt?`<small>${nt}</small>`:''}</td><td data-l="Horas no mês" class="${H<144||H>160?'am':''}">${H}h<i class="rh20" aria-hidden="true"><i style="left:${Math.max(0,Math.min(100,(H-120)/.6))}%"></i></i>${H<144?`<small>faltam ${144-H}h</small>`:H>160?`<small>${H-160}h acima</small>`:''}</td><td data-l="Diurno" class="${j===at?'ag':''}">${hm(q[1])} às ${hm(q[2])}${j===at?'<small>agora</small>':''}</td><td data-l="Noturno">${hm(q[3])} às ${hm(q[4])}</td><td><button class="tx20" data-x="${p||h?`co:${i}`:`ce:${k}|${i}`}" aria-label="${p||h?'Corrigir':'Trocar'} ${nm(n)}">${p||h?'Corrigir':'Trocar'}</button></td></tr>`};
  const V=VAG.map((v,i)=>i),val=i=>{const n=O[i],q=Q.find(q=>q[0]===n);return !n?1e6:od==='ho'?hr(n):q[od==='no'?3:1]};let gr='';
  const linhas=od?[...V].sort((a,b)=>val(a)-val(b)).map(lin).join(''):V.map(i=>{const g=VAG[i][0],I=V.filter(j=>VAG[j][0]===g),c=I.filter(j=>O[j]).length,cb=g===gr?'':`<tr class="gr20"><th colspan="6" scope="rowgroup">${(gr=g).replace('-','‑')}<span class="${c<I.length?'cr':''}">${c} de ${I.length}</span></th></tr>`;return cb+lin(i)}).join('');
  const th=(k,t)=>`<th${od===k?' aria-sort="ascending"':''}><button data-x="od:${k}" title="${od===k?'Voltar para a ordem das guarnições':'Ordenar por esta coluna'}">${t}${od===k?ic('baixo','s'):''}</button></th>`;
  const tab=`<table class="tb9t sv20"><thead><tr><th>Militar</th><th>Função</th>${th('ho','Horas no mês')}${th('di','Quarto diurno')}${th('no','Quarto noturno')}<th></th></tr></thead><tbody>${linhas}</tbody></table>`;
  const S=sobre(...x),F=afa(...x),ac=acion(),am=soma9(k,1),xa=px9(am),ms=E.s.ms[am],ma=gera9(xa)?mud(xa).length:0,H=historico(x);
  return `${nav}${res}${cartao('',tit('Quem está de serviço',p?'Dia encerrado: corrigir pede motivo.':h?'Corrija só quem faltou, atrasou ou saiu antes.':'','<button class="btn" data-x="ir:09">Quarto de horas</button>')+cmd+(pe?`<p class="av20">${ic('troca','s')}Barros e Pires combinam a troca do quarto diurno, até 10:00, sem autorização.</p>`:'')+tab,.05)}
  <div class="g20">${cartao('',tit('Sobreaviso',ac?'':'Em casa, responde em 30 min')+`<div class="pt9">${S.map(n=>n?lin9(n,ac&&ac[0]===n?`<em>Acionado às ${ac[1]}</em> · ${ac[2]}`:ac?'Em casa':'Disponível'):`<div class="pr9 fu"><span class="vz">${ic('alerta')}</span><span><b>Vaga aberta</b><small>Falta 1 de 2</small></span><button class="btn pq" data-x="ans">Analisar</button></div>`).join('')}</div>${h&&!ac?'<button class="btn pe20" data-x="acio">Registrar acionamento</button>':''}`,.1)}
  ${cartao('',tit('Afastados')+(F.length?`<div class="pt9">${F.map(z=>z.split(' · ')).map(([n,t])=>lin9(n,cap(t))).join('')}</div>`:'<p class="nt20">Ninguém neste dia.</p>'),.11)}
  ${h&&gera9(xa)?cartao('',tit('Mensagem de amanhã')+`<p class="nt20">${ms?`Enviada às ${ms}.`:`Pronta para o WhatsApp, ${ma?`com ${pl(ma,'mudança','mudanças')}`:'sem mudanças'}. O app lembra às 20:00.`}</p><button class="btn pe20 ${ms?'':'tn'}" data-x="msg:${am}">${ms?'Ver':'Ver e enviar'}</button>`,.12):''}
  ${cartao('',tit('Histórico do dia')+`<div class="hi20">${H.map(([w,t,q])=>`<div><b>${t}</b><small>${w} · ${q}</small></div>`).join('')}</div>`,.14)}</div>`},
 x(k,v){const x=px9(K());if(!['tv','d','od','anv','ans','co','cr','cs','acio','ac1','ac2','msg','env','cop'].includes(k))return 0;
  if(k==='tv'){E.tv=!E.tv;render();scrollTo(0,0)}
  if(k==='d')vaiDia9(v);
  if(k==='od'){UI.od9=UI.od9===v?'':v;render()}
  if(k==='anv'||k==='ans')UI.sai(K()+(k==='anv'?'|op':'|sob'));
  if(k==='co'){const i=+v,f=falt(x,i),n=f||ocup(...x)[i],c=AT()[n];UI.co={i,n,r:f?'fl':c?c[0]:'',h:c?c[1]:'',m:''};gCor()}
  if(k==='cr'){leCor();UI.co.r=v;gCor()}
  if(k==='cs')salva();
  if(k==='acio')abre8d(`${cab('Sobreaviso, '+fala(x).toLowerCase(),'Registrar acionamento')}<h3>Quem foi chamado</h3><div role="radiogroup" style="display:flex;flex-direction:column;gap:var(--e2)">${sobre(...x).filter(Boolean).map((n,i)=>`<button class="op20" role="radio" aria-checked="${!i}" data-x="ac1:${n}"><i></i><b>${nm(n)}</b><small>Em casa</small></button>`).join('')}</div><h3><label for="hr20">Horário</label></h3><input class="in20" id="hr20" type="time" value="${AG}"><h3><label for="oc20">Código da ocorrência (opcional)</label></h3><input class="in20" id="oc20" placeholder="OC-00000"><div class="rg9"><button class="btn br" data-x="ac2">Registrar</button><button class="btn" data-x="fec">Cancelar</button></div>`);
  if(k==='ac1')document.querySelectorAll('#gav .op20').forEach(b=>b.setAttribute('aria-checked',b.dataset.x==='ac1:'+v));
  if(k==='ac2'){const n=$('#gav .op20[aria-checked=true]').dataset.x.slice(4),h=$('#hr20').value||AG,o=$('#oc20').value.trim()||'ocorrência sem código';fecha();muda(()=>{E.s.ac[K()]=[n,h,o]},`${sob(n)} acionado às ${h}. As horas passam a contar inteiras.`)}
  if(k==='msg'){const ms=E.s.ms[v],y=px9(v);abre8d(`${cab('Mensagem do plantão',fala(y))}<div class="wa20"><div>${esc(msgTxt(v))}</div></div><p class="nd8d">O envio é manual: o WhatsApp abre com o texto pronto e você escolhe o grupo.</p><div class="rg9"><button class="btn br" data-x="env:${v}">Abrir no WhatsApp</button><button class="btn" data-x="cop">Copiar texto</button></div>`)}
  if(k==='env'){fecha();muda(()=>{E.s.ms[v]='09:05'},'WhatsApp aberto com o texto pronto. Envio marcado às 09:05.')}
  if(k==='cop')toast('Texto copiado.',false);return 1}};
const leCor=()=>{const h=$('#hc20'),m=$('#mc20');if(h)UI.co.h=h.value;if(m)UI.co.m=m.value};
function gCor(){const c=UI.co,x=px9(K()),p=pas9(x),ja=falt(x,c.i)||AT()[c.n];
 abre8d(`${cab(`${VAG[c.i][1]}, ${fala(x).toLowerCase()}`,`Corrigir ${nm(c.n)}`)}
 <div role="radiogroup" aria-label="O que aconteceu" style="display:flex;flex-direction:column;gap:var(--e2)">${[['fl','Faltou',p?'As 24h saem das horas do mês.':'A vaga abre e vai para a Caixa de entrada.'],['at','Chegou atrasado','Fica registrado; o plantão conta 24h.'],['sa','Saiu antes','Fica registrado o horário em que saiu.'],...(ja?[['ok','Cumpriu como na escala','Desfaz a correção anterior.']]:[])].map(([r,t,s])=>`<button class="op20" role="radio" aria-checked="${c.r===r}" data-x="cr:${r}"><i></i><b>${t}</b><small>${s}</small></button>`).join('')}</div>
 ${c.r==='at'||c.r==='sa'?`<h3><label for="hc20">${c.r==='at'?'Chegou às':'Saiu às'}</label></h3><input class="in20" id="hc20" type="time" value="${c.h||(c.r==='at'?'08:20':'18:00')}">`:''}
 ${!p&&!c.r&&ocup(...x)[c.i]?`<button class="lk20" style="align-self:flex-start;margin-top:var(--e3)" data-x="ce:${K()}|${c.i}">Trocar por outro militar</button>`:''}
 <h3><label for="mc20">Motivo (${p?'obrigatório, o dia já foi encerrado':'opcional'})</label></h3><textarea class="tx8d" id="mc20" placeholder="Ex.: registrado errado, chegou às 08:20">${esc(c.m)}</textarea>
 <div class="rg9"><button class="btn br" data-x="cs" ${c.r?'':'disabled'}>Salvar</button><button class="btn" data-x="fec">Cancelar</button></div>`)}
function salva(){leCor();const c=UI.co,k=K(),x=px9(k),p=pas9(x),s=sob(c.n),m=c.m.trim();if(p&&!m){toast('Escreva o motivo para corrigir um dia encerrado.',false);$('#mc20').focus();return}
 const f=furo(...x);if(c.r==='fl'&&!p&&f&&f[3]!==c.i){toast('Este dia já tem uma vaga aberta. Resolva essa primeiro na Caixa de entrada.',false);return}
 const T={fl:`${s} faltou`,at:`${s} chegou às ${c.h||'08:20'}`,sa:`${s} saiu às ${c.h||'18:00'}`,ok:`${s} cumpriu como na escala`}[c.r];fecha();
 muda(()=>{const A=E.s.at[k]=E.s.at[k]||{};delete A[c.n];if(falt(x,c.i)&&c.r!=='fl')poeVaga(...x,c.i,c.n,'');if(c.r==='fl'&&!falt(x,c.i))poeVaga(...x,c.i,null,'falta');if(c.r==='at'||c.r==='sa')A[c.n]=[c.r,c.h||(c.r==='at'?'08:20':'18:00'),m];E.s.h.push([k,QD,T+(m?`. Motivo: ${m}`:'')])},c.r==='fl'&&!p?`${s} faltou. A vaga foi para a Caixa de entrada.`:`Correção salva: ${T}.`)}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&E.tv){E.tv=false;render()}});
}
