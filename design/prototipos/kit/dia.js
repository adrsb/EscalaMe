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
  /* resumo: quem comanda o dia e quem está no quarto de horas agora; correções entram na linha de apoio */
  const [o,io,a,ia]=ofi9(x),so=semOf(...x),bk=(t,n,g,ap,cr)=>`<div class="bk9 bn9" style="cursor:default"><b>${t}</b><span class="n9">${n}${g?` <small class="gr20">${g}</small>`:''}</span><span class="p9 ${cr?'av20':''}">${ap}</span></div>`;
  const res=resumo9(anel(n,9,fu?'':'ok',`${n}/9`,'',72),fu?'Falta 1 militar':p?'Plantão cumprido':'Plantão completo',h?'hoje':`em ${dt(x)}`,(h?'Turno diurno, até 00:00':p?'Encerrado, horas lançadas':dn===1?'Começa amanhã, às 08:00':`Começa em ${dn} dias, às 08:00`)+(nc?` · ${pl(nc,'correção','correções')}`:''),fu&&!p?`<button class="btn" data-x="anv">Analisar vaga aberta</button>`:'',
   bk('Oficial de dia',sob(o),psN9(o),so?'dia sem oficial, o mais antigo assume':io<0?'das 08:00 às 08:00':`também ${min1(VAG[io][1])}`,so)
   +(a?bk('Adjunto do oficial',sob(a),psN9(a),`também ${min1(VAG[ia][1])}`):'')
   +(Q[0]?bk('Quarto de horas',sob(Q[Math.max(at,0)][0]),'',at>=0?`agora, até ${hm(Q[at][2])}${pr?`, depois ${sob(pr[0])}`:''}`:`abre o dia, até ${hm(Q[0][2])}`):''));
  /* um quadro por guarnição; a linha inteira abre Corrigir (hoje e antes) ou Trocar (dia futuro) */
  const fz=fu&&fu[0].match(/\((.+), (.+)\)$/),lin=i=>{const n=O[i],v=VAG[i];if(n)return `<button class="pr9 gl20" data-x="${p||h?`co:${i}`:`ce:${k}|${i}`}" title="${p||h?'Corrigir':'Trocar'} ${nm(n)}">${av(n)}<span><b>${sob(n)} <small>${psN9(n)}</small></b><small>${[v[1],notaVaga(...x,i),notaC(n)].filter(Boolean).join(' · ')}</small></span>${ic('seta','s')}</button>`;
    const fl=falt(x,i),co=`<button class="btn pq" data-x="co:${i}"${fl?` aria-label="Corrigir a falta de ${sob(fl)}"`:''}>Corrigir</button>`;return `<div class="pr9 fu"><span class="vz">${ic('alerta')}</span><span><b>Vaga aberta</b><small>${v[1]}${fl?` · ${sob(fl)} faltou`:fz&&fu[3]===i?` · ${fz[1]}, ${fz[2]}`:''}</small></span><span class="ac20 ${fl&&!p?"dx20":""}">${p?co:(fl?co:'')+'<button class="btn pq" data-x="anv">Analisar</button>'}</span></div>`};
  const G=[['ABT‑005',['ABT-005']],['USB‑021',['USB-021']],['Guarita e rádio',['Guarita','Rádio']]].map(([t,g])=>{const I=VAG.map((v,i)=>i).filter(i=>g.includes(VAG[i][0])),c=I.filter(i=>O[i]).length;return `<section class="gu20"><header><h3>${t}</h3><span class="${c<I.length?'cr':''}">${c} de ${I.length}</span></header><div class="pt9">${I.map(lin).join('')}</div></section>`}).join('');
  const barra2=(t,L,c)=>`<div class="qb20"><span>${t}</span><div>${L.map(([q,de,ate,on])=>`<span class="${on?'ag':''}" title="${nm(q)}, ${hm(de)} às ${hm(ate)}"><small>${hm(de)}</small><b>${sob(q)}</b></span>`).join('')}</div><span>${c}</span></div>`;
  const pe=h&&O.includes('Sd BM Barros')&&O.includes('Sd BM Pires'),S=sobre(...x),F=afa(...x),ac=acion(),am=soma9(k,1),xa=px9(am),ms=E.s.ms[am],ma=gera9(xa)?mud(xa).length:0,H=historico(x);
  return `${nav}${res}${cartao('',tit('Quem está de serviço',p?'Dia encerrado. Toque em um nome para corrigir, com motivo.':h?'Toque em um nome só se ele faltou, atrasou ou saiu antes.':'Toque em um nome para trocar.')+`<div class="gs20">${G}</div>`,.05)}
  ${cartao('',tit('Quarto de horas',pe?'Barros e Pires combinam a troca do diurno, até 10:00.':'','<button class="btn" data-x="ir:09">Abrir</button>')+`<div class="qv20" aria-hidden="true">${barra2('Diurno',Q.map((q,i)=>[q[0],q[1],q[2],i===at]),'00:00')}${barra2('Noturno',[...Q].reverse().map(q=>[q[0],q[3],q[4]]),'08:00')}</div><table class="qt20"><thead><tr><th>Militar</th><th>Diurno</th><th>Noturno</th></tr></thead><tbody>${Q.map((q,i)=>`<tr><td>${sob(q[0])}</td><td class="${i===at?'ag':''}">${hm(q[1])} às ${hm(q[2])}</td><td>${hm(q[3])} às ${hm(q[4])}</td></tr>`).join('')}</tbody></table>`,.08)}
  <div class="g20">${cartao('',tit('Sobreaviso',ac?'':'Em casa, responde em 30 min')+`<div class="pt9">${S.map(n=>n?lin9(n,ac&&ac[0]===n?`<em>Acionado às ${ac[1]}</em> · ${ac[2]}`:ac?'Em casa':'Disponível'):`<div class="pr9 fu"><span class="vz">${ic('alerta')}</span><span><b>Vaga aberta</b><small>Falta 1 de 2</small></span><button class="btn pq" data-x="ans">Analisar</button></div>`).join('')}</div>${h&&!ac?'<button class="btn pe20" data-x="acio">Registrar acionamento</button>':''}`,.1)}
  ${cartao('',tit('Afastados')+(F.length?`<div class="pt9">${F.map(z=>z.split(' · ')).map(([n,t])=>lin9(n,cap(t))).join('')}</div>`:'<p class="nt20">Ninguém neste dia.</p>'),.11)}
  ${h&&gera9(xa)?cartao('',tit('Mensagem de amanhã')+`<p class="nt20">${ms?`Enviada às ${ms}.`:`Pronta para o WhatsApp, ${ma?`com ${pl(ma,'mudança','mudanças')}`:'sem mudanças'}. O app lembra às 20:00.`}</p><button class="btn pe20 ${ms?'':'tn'}" data-x="msg:${am}">${ms?'Ver':'Ver e enviar'}</button>`,.12):''}
  ${cartao('',tit('Histórico do dia')+`<div class="hi20">${H.map(([w,t,q])=>`<div><b>${t}</b><small>${w} · ${q}</small></div>`).join('')}</div>`,.14)}</div>`},
 x(k,v){const x=px9(K());if(!['tv','d','anv','ans','co','cr','cs','acio','ac1','ac2','msg','env','cop'].includes(k))return 0;
  if(k==='tv'){E.tv=!E.tv;render();scrollTo(0,0)}
  if(k==='d')vaiDia9(v);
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
