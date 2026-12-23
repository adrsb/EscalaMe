/* Gerar escala: gaveta aberta pelo botão Gerar do Operacional (05), sem sair da tela (Adrian, 23/12; ADR 0027). Depois de problemas.js, filtro.js, decisao.js, plantao.js e ciclos.js.
   Duas etapas. Gerar: o que o app vai montar. Conferir: compara qualquer geração do ciclo com a que está em uso e mostra cada plantão que muda. Nada muda até Usar esta.
   Uma geração guarda só o que é diferente da base do exemplo: P = {dia: {vaga: militar}}. E.s.gr = {ciclo: [gerações]}, E.s.gu = {ciclo: nº em uso}, E.s.gb = o que está em uso (GB, em problemas.js) */
{
const hs9=n=>Math.abs(hs(n)),EUG='Cap BM Ferreira',AGR='01/12 09:00',ETP=['Conferindo regras e impedimentos','Montando as guarnições','Acertando as horas de cada militar','Dividindo noites e fins de semana','Atendendo às preferências','Escalando sobreaviso e quarto de horas'];
const cap=t=>t.charAt(0).toUpperCase()+t.slice(1),nbh=t=>t.replace('-','‑'),clona=o=>JSON.parse(JSON.stringify(o)),mil9=n=>pl(n,'militar','militares');
const bk=(t,n,ap)=>`<div class="bk9 bn9" style="cursor:default"><b>${t}</b><span class="n9">${n}</span><span class="p9">${ap}</span></div>`;
/* ---------- o ciclo ---------- */
/* {id, y, m, c, D dias, L dias que a geração pode mudar, A dias com ajuste do escalante, nv nunca gerado, nm nome} */
function ciclo(id){const [y,m,c]=id.split('-').map(Number),C=cic9(y,m),[a,b]=C[c],D=Array.from({length:b-a+1},(_,i)=>[y,m,a+i]);
 /* dia que já começou ou que o ciclo vizinho já divulgou não muda */
 const viz9=x=>C.some((z,i)=>i!==c&&x[2]>=z[0]&&x[2]<=z[1]&&(i<c||etapa(y,m,i)>0)),L=D.filter(x=>iso(...x)>HOJE9&&!viz9(x));
 return {id,y,m,c,t:C.length,D,L,A:L.filter(x=>MAN[iso(...x)]).map(x=>iso(...x)),nv:fase(y,m)==='nao',nm:C.length>1?`ciclo ${c+1} de ${MES9[m].toLowerCase()}`:MES9[m].toLowerCase()}}
/* ciclos que dá para gerar: os rascunhos e os não gerados com a geração já aberta (30 dias antes do mês); o que foi pedido entra sempre */
function opcoes(){const R=[];for(let i=0;i<4;i++){const y=HY+Math.floor((HM+i)/12),m=(HM+i)%12;cic9(y,m).forEach((_,c)=>{const e=etapa(y,m,c),id=`${y}-${m}-${c}`;if(e===0||e===-1&&soma9(iso9(y,m,1),-30)<=HOJE9||UI.gr&&UI.gr.id===id)R.push(id)})}return R}
/* ---------- gerações ---------- */
/* faz a conta com a geração P no lugar da que está em uso neste ciclo, sem mudar nada; z = sem os ajustes do escalante */
function com(G,P,z,fn){const g0=GB,m0=MAN,K=new Set(G.L.map(x=>iso(...x)));GB=Object.fromEntries(Object.entries(GB).filter(([k])=>!K.has(k)));Object.assign(GB,P);if(z)MAN=Object.fromEntries(Object.entries(MAN).filter(([k])=>!K.has(k)));
 let nv=null;if(G.nv)try{nv=sessionStorage.getItem('ger')||'';sessionStorage.setItem('ger',(nv?nv+',':'')+`${G.y}-${G.m}`)}catch(e){}
 try{return fn()}finally{GB=g0;MAN=m0;if(G.nv)try{nv?sessionStorage.setItem('ger',nv):sessionStorage.removeItem('ger')}catch(e){}}}
/* preferências do ciclo (fictícias): cada pedido é um dia que o militar prefere folgar */
function prefs(G){const R=[];EQ.forEach((Q,j)=>Q.forEach((n,i)=>{const h=hs9(j*97+i*31+G.m*7+G.c*13);if(h>.62)return;const S=G.L.filter(x=>(eqDe(...x)===j)===(h<.2));if(S.length)R.push([n,iso(...S[Math.floor(hs9(i*53+j*11+G.c)*S.length)])])}));return R}
const fds=x=>!(new Date(Date.UTC(...x)).getUTCDay()%6)||(FER(...x)||[])[1]==='f';
/* o gerador do exemplo: preenche os furos e troca o mesmo posto entre dias vizinhos quando isso atende um pedido ou divide os fins de semana. s: qual tentativa; so: só estes militares, e o resto fica como está */
function monta(G,{s=0,z=0,so=null,P0={}}={}){const P=clona(P0),usa=new Set(),PF=prefs(G),fix=new Set(z?[]:G.A),Lk=new Map(G.L.map(x=>[iso(...x),x])),pede=(n,k)=>PF.some(p=>p[0]===n&&p[1]===k),poe=(k,i,n)=>(P[k]=P[k]||{})[i]=n;
 com(G,P0,z,()=>{
  if(!s&&!G.nv&&!so)G.L.forEach(x=>{const k=iso(...x),f=furo(...x);if(!f||SOL[k+'|op'])return;const c=(plano()[k+'|op']||{C:[]}).C.find(q=>q.s&&!usa.has(q.n));if(c){poe(k,f[3],c.n);usa.add(c.n)}});
  const W={};G.D.filter(fds).forEach(x=>ocup(...x).forEach(n=>{if(n)W[n]=(W[n]||0)+1}));const w=n=>W[n]||0,T=[];
  G.L.forEach(x=>{const y=viz(x,1),k=iso(...x),l=iso(...y);if(!Lk.has(l)||fix.has(k)||fix.has(l)||TRO[k]||TRO[l]||extra(...x)||extra(...y))return;const A=ocup(...x),B=ocup(...y),de=ocup(...viz(x,-1)),ate=ocup(...viz(y,1)),fa=(n,d)=>afa(...d).some(q=>q.startsWith(n+' ·'));
   A.forEach((a,i)=>{const b=B[i];if(!a||!b||a===b||de.includes(b)||ate.includes(a)||A.includes(b)||B.includes(a)||fa(a,y)||fa(b,x)||/Ten BM/.test(a)!==/Ten BM/.test(b))return;if([furo(...x),furo(...y)].some(f=>f&&f[3]===i))return;
    const ganha=(pede(a,k)-pede(b,l<k?k:k)+pede(b,l)-pede(a,l))*3,fd=fds(x)===fds(y)?0:fds(x)?Math.sign(w(a)-w(b)-1):Math.sign(w(b)-w(a)-1),q=so?so.includes(a)||so.includes(b)?9:-1:(s?-ganha:ganha)+fd;
    if(q>0)T.push([q+hs9(i*7+x[2]*3+s*41)*(s?4:.5),k,l,i,a,b])})});
  T.sort((a,b)=>b[0]-a[0]).slice(0,s?Math.ceil(T.length/3):99).forEach(([,k,l,i,a,b])=>{const c=[k+i,l+i];if([a,b,...c].some(z=>usa.has(z)))return;[...c,...[a,b].filter(n=>!so||!so.includes(n))].forEach(z=>usa.add(z));poe(k,i,b);poe(l,i,a)})});
 return P}
/* as gerações do ciclo; as do exemplo entram até a primeira geração nova: {n, q quando, por, tx, P, z, u: quando entrou em uso} */
const ORI={'2026-11-1':[['28/11 14:05',1,'Primeira geração'],['30/11 10:12',0,'Depois das preferências']],'2027-0-0':[['30/11 18:20',0,'Primeira geração']],'2027-0-1':[['30/11 18:20',0,'Primeira geração']]};
const orig={},GERL=id=>(E.s.gr||{})[id]||(orig[id]=orig[id]||(ORI[id]||[]).map(([q,s,tx],i)=>({n:i+1,q,por:EUG,tx,P:s?monta(ciclo(id),{s}):{},u:q})));
const usoG=id=>(E.s.gu||{})[id]??GERL(id).length;
window.gerou9=(y,m,c)=>GERL(`${y}-${m}-${c}`);
const PDe=(G,g)=>g.n===usoG(G.id)?Object.fromEntries(Object.entries(GB).filter(([k])=>G.L.some(x=>iso(...x)===k))):g.P;
function mede(G,g){return com(G,PDe(G,g),g.z,()=>{const PF=prefs(G),W={};EQ.flat().forEach(n=>W[n]=0);G.D.forEach(x=>{if(fds(x))ocup(...x).forEach(n=>{if(n in W)W[n]++})});const w=Object.values(W),h=MHR(G.y,G.m);
 return {ab:G.D.filter(x=>furo(...x)&&!SOL[iso(...x)+'|op']).length,fx:h[0]+h[2],pf:Math.round(100*PF.filter(([n,k])=>!ocup(...px9(k)).includes(n)).length/PF.length),fd:Math.max(...w)-Math.min(...w),aj:G.L.filter(x=>MAN[iso(...x)]).length}})}
/* cada plantão que muda da geração em uso para g: [dia, vaga, sai, entra, por quê] */
function difere(G,at,g){const oc=q=>com(G,PDe(G,q),q.z,()=>G.L.map(x=>ocup(...x))),A=oc(at),B=oc(g),PF=prefs(G),pede=(n,k)=>PF.some(p=>p[0]===n&&p[1]===k),R=[],rf=rfDe(G);
 G.L.forEach((x,d)=>{const k=iso(...x);A[d].forEach((a,i)=>{const b=B[d][i];if(a===b)return;const o=G.L.findIndex((_,j)=>j!==d&&A[j][i]===b&&B[j][i]===a),ko=o>=0?iso(...G.L[o]):'',m=[a,b].find(n=>n&&rf.includes(n));
  R.push([x,i,a,b,!a?'A vaga estava aberta':!b?'A vaga volta a ficar aberta':m&&g.so?`${sob(m)} mudou de ciclo`:pede(a,k)?`${sob(a)} pediu folga neste dia`:o>=0&&pede(b,ko)?`${sob(b)} pediu folga em ${dm9(ko)}`:o>=0&&fds(x)!==fds(G.L[o])?'Divide os fins de semana':o>=0&&(pede(b,k)||pede(a,ko))?`Nesta geração, a folga de ${sob(pede(b,k)?b:a)} não foi atendida`:g.z?'Ajuste seu refeito':'Divide melhor as folgas'])})});return R}
/* quem mudou de ciclo com este ciclo em rascunho */
const rfDe=G=>G.nv?[]:(CS.rf||{})[G.id]||[],FUT=G=>G.y*12+G.m>=VIG.y*12+VIG.m,ROL=G=>FUT(G)?todosC():MILC.filter(m=>!m.ap);
/* ---------- a gaveta ---------- */
let tm=null;
function topo(G){const O=opcoes();return `<div class="tp6">${O.length>1?seg('gci',O.map(id=>[id,cap(ciclo(id).nm)]),G.id):`<b>${cap(G.nm)}</b>`}<ol class="pa6" aria-label="Etapas">${['Gerar','Conferir'].map((t,i)=>{const e=+!!UI.gr.cmp;return `<li class="${e===i?'on':i<e?'ok':''}" ${e===i?'aria-current="step"':''}><i>${i<e?ic('check'):i+1}</i>${t}</li>`}).join('')}</ol></div>`}
const sec6=(t,ac,h,p='')=>`<section><div class="ch8"><div><h2>${t}</h2>${p?`<p>${p}</p>`:''}</div>${ac}</div>${h}</section>`;
function tabG(G){const L=GERL(G.id),at=usoG(G.id);return `<table class="tb9t tg9"><thead><tr><th>Geração</th><th>Quando</th><th>Vagas abertas</th><th>Preferências</th><th></th></tr></thead><tbody>${L.slice().reverse().map(g=>{const m=mede(G,g);return `<tr><td data-l="Geração"><b>nº ${g.n}</b><small>${g.tx}</small></td><td data-l="Quando"><span style="white-space:nowrap">${g.q}</span><small>${g.por.replace(' BM','')}</small></td><td data-l="Vagas abertas">${m.ab||'Nenhuma'}</td><td data-l="Preferências">${m.pf}%</td><td>${g.n===at?'<span class="si9 ok"><i></i>Em uso</span>':`<button class="btn pq" data-x="gcp:${g.n}" aria-label="Comparar a geração ${g.n} com a em uso">Comparar</button>`}</td></tr>`}).join('')}</tbody></table>`}
function gerar(G){const g=UI.gr,L=ROL(G),D=desC(balC(L)),S=L.filter(m=>!m.cg),rf=rfDe(G),so=g.modo==='so',man=g.modo==='zero'?0:G.A.length,liv=G.L.length-man,uni=L.filter(m=>m.sem==='uni').length,cc=L.filter(m=>m.sem!=='uni'&&m.c===G.c+1).length,pc=Math.round(Math.max(0,g.fase)/ETP.length*100),pos=(new Date(Date.UTC(...G.D[0])).getUTCDay()+6)%7,MN=MES9[G.m].toLowerCase(),nG=GERL(G.id).length;
 const mo=[...(rf.length?[['so','Só quem mudou']]:[]),...(rf.length||G.A.length?[['mantem',G.A.length?'Manter meus ajustes':'Tudo'],...(G.A.length?[['zero','Refazer tudo']]:[])]:[])];
 return `${resumo9(anel(liv,G.D.length,'ok',String(liv),'',72),G.nv?'Gerar':'Gerar de novo',G.nm,so?`Refaz só os plantões de quem mudou de ciclo`:`${liv} de ${pl(G.D.length,'dia')}, de ${dm9(iso(...G.L[0]))} a ${dm9(iso(...G.L[G.L.length-1]))}${man?`, mantendo ${pl(man,'ajuste seu','ajustes seus')}`:''}`,'',
  bk(so?'Quem mudou':'Vagas para preencher',so?rf.length:liv*VAG.length,so?lisC(rf.slice(0,3).map(sob))+(rf.length>3?` e mais ${rf.length-3}`:''):`${VAG.length} por dia`)+bk('Militares',G.t>1?cc+uni:L.length,G.t>1?uni?`${cc} do ciclo e ${uni} em ciclo único`:'neste ciclo':'da unidade')+bk('Sem canga',S.length,S.length?uni?`${S.length-uni} na escala normal`:'na escala normal':'todos têm par'))}
 ${rf.length?`<div class="av8d">${ic('alerta')}<span><b>${mil9(rf.length)} ${rf.length>1?'mudaram':'mudou'} de ciclo depois desta geração.</b> A escala de ${MN} precisa ser refeita antes da prévia.</span></div>`:''}
 <div class="g6"><div>
 ${sec6('Dias do ciclo',mo.length>1?seg('gmo',mo,g.modo):'',`<div class="ds6">${['S','T','Q','Q','S','S','D'].map(d=>`<small aria-hidden="true">${d}</small>`).join('')}${pos?`<b style="grid-column:span ${pos}"></b>`:''}${G.D.map(x=>{const k=iso(...x),t=!G.L.some(z=>iso(...z)===k),a=man&&G.A.includes(k);return `<span class="${t?'tv':a?'aj':''}" ${t||a?`title="${t?'Já divulgado: não muda':'Ajuste seu: fica como está'}"`:''}>${dd(x[2])}${t?ic('cadeado'):a?ic('lapis'):''}</span>`}).join('')}</div>${leg([['var(--brasa-s)','o app monta'],...(man?[['var(--noite-s)','ajuste seu, fica como está']]:[]),...(G.L.length<G.D.length?[['var(--cartao2)','já divulgado, não muda']]:[])])}`)}
 ${G.m===11&&G.c===G.t-1?sec6('Recesso','',`<table class="tb9t tg9 le9"><thead><tr><th>Militar</th><th>Pediu</th><th>Fica</th><th>Por quê</th></tr></thead><tbody>${[['Cb Moura','Folga no Ano-Novo','Folga no Ano-Novo','Folgou no Natal passado'],['Cb Paiva','Folga no Ano-Novo','Folga no Natal','Folgou no Ano-Novo passado']].map(r=>`<tr><td data-l="Militar"><b>${r[0]}</b></td><td data-l="Pediu">${r[1]}</td><td data-l="Fica">${r[2]}</td><td data-l="Por quê">${r[3]}</td></tr>`).join('')}</tbody></table>`,'Só cabe 1 condutor de ABT de folga no Ano-Novo'):''}
 ${sec6(`O que vale em ${MN}`,'<button class="btn pq" data-x="gcf">Mudar</button>',`<dl class="dl8d"><dt>Horas no mês</dt><dd>144h a 160h<small>Condutor com adicional, até 180h</small></dd><dt>Descanso</dt><dd>24h antes e depois do plantão</dd><dt>Também gera</dt><dd>Sobreaviso e quarto de horas</dd>${G.m!==11?`<dt>Preferências</dt><dd>Abertas até ${dm((G.m+11)%12,15)}<small>Gere de novo depois do prazo para atender a quem ainda vai pedir</small></dd>`:''}</dl>`)}
 </div><div>
 ${nG>1?sec6('Gerações','',tabG(G)):''}
 ${sec6('Ciclos e cangas','<button class="btn pq" data-x="gml">Ver militares</button>',`${D.length?`<div class="av8d">${ic('alerta')}<div><b>${lisC(D.map(b=>nbh(b[0])))} fora do equilíbrio.</b><p>${D[0][1]} no ciclo 1 e ${D[0][2]} no ciclo 2; a diferença máxima é 1.${FUT(G)?'':` Dá para corrigir a partir de ${VIG.mes}.`}</p><div class="rowx"><button class="btn pq" data-x="gdv">Ver divisão proposta</button></div></div></div>`:''}
  ${S.length?`<table class="tb9t tg9"><thead><tr><th>Sem canga</th><th>Como faz a escala</th><th></th></tr></thead><tbody>${S.map(m=>{const f=futC(m.n),mu=!FUT(G)&&(f.sem!==m.sem||f.cg),sg=!f.cg&&sugDe(m.n);return `<tr><td data-l="Sem canga"><b>${sob(m.n)}</b><small>${nbh(m.f)}</small></td><td data-l="Escala">${m.sem==='uni'?'Ciclo único, mensal':`Normal, ciclo ${m.c}`}${mu?`<small>${f.cg?'Canga '+sob(f.cg):cicT9(f)} em ${VIG.mes}</small>`:sg?`<small>Sugestão enviada: pedir a ${sob(sg)}</small>`:''}</td><td><button class="btn pq" data-x="gal:${m.n}" aria-label="Alterar ciclo e canga de ${sob(m.n)}">Alterar</button></td></tr>`}).join('')}</tbody></table>`:'<p class="nd8d">Todos os militares têm canga.</p>'}`)}
 </div></div>
 <div class="rg9">${g.fase<0?`<button class="btn br" data-x="gge">Gerar escala</button><button class="btn" data-fecha="1">Fechar</button>`:`<div class="pr6" role="progressbar" aria-valuenow="${pc}" aria-valuemin="0" aria-valuemax="100" aria-label="Gerando a escala"><span><i style="width:${pc}%"></i></span>${ETP[Math.min(g.fase,ETP.length-1)]}</div><button class="btn" data-x="gpa">Parar</button>`}</div>`}
/* comparação: [o que, em uso, escolhida, texto, menor é melhor] */
const R6=(a,b,menor)=>a===b?'<span class="nt9">Igual</span>':(b<a)===menor?'<span class="si9 ok"><i></i>Melhor</span>':'<span class="si9 am"><i></i>Pior</span>';
function conferir(G){const L=GERL(G.id),g=L.find(q=>q.n===UI.gr.cmp),at=L.find(q=>q.n===usoG(G.id)),B=mede(G,g),nv=G.nv||!at,A=nv?null:mede(G,at),M=nv?[]:difere(G,at,g),VT=G.D.length*VAG.length,ou=L.filter(q=>q!==at),MX=10,N=UI.gr.td?M:M.slice(0,MX);
 const li=[['Vagas abertas','ab',n=>n||'Nenhuma',true],['Militares fora de 144h a 160h','fx',n=>n||'Ninguém',true],['Preferências atendidas','pf',n=>n+'%',false],['Maior diferença de fins de semana','fd',n=>pl(n,'plantão','plantões'),true]];
 return `${resumo9(anel(VT-B.ab,VT,B.ab?'':'ok',`${Math.floor((VT-B.ab)/VT*100)}%`,'',72),`Geração nº ${g.n}`,G.nm,nv?'Confira antes de usar':`${g.q}, ${min1(g.tx)}. A nº ${at.n} continua em uso até você trocar`,'',
  bk('Vagas abertas',B.ab||'0',B.ab?'sem ninguém escalado':'todas preenchidas')+bk('Preferências',B.pf+'%','atendidas')+(nv?bk('Fora da faixa',B.fx,B.fx===1?'militar':'militares'):bk('Plantões que mudam',M.length,`de ${VT}`)))}
 ${ou.length>1&&!nv?`<div class="sg6">Comparar a em uso com a${seg('gcp',ou.slice().reverse().map(q=>[q.n,`nº ${q.n}`]),g.n)}</div>`:''}
 ${sec6(nv?'Como ficou':'Comparação','',`<table class="tb9t tg9 le9 cf6"><thead><tr><th></th>${nv?'':`<th>nº ${at.n}, em uso</th>`}<th>nº ${g.n}</th>${nv?'':'<th>Resultado</th>'}</tr></thead><tbody>${li.map(([t,k,f,me])=>`<tr><td data-l=""><b>${t}</b></td>${nv?'':`<td data-l="nº ${at.n}, em uso">${f(A[k])}</td>`}<td data-l="nº ${g.n}"><b>${f(B[k])}</b></td>${nv?'':`<td data-l="Resultado">${R6(A[k],B[k],me)}</td>`}</tr>`).join('')}${!nv&&A.aj?`<tr><td data-l=""><b>Dias com ajuste seu</b></td><td data-l="nº ${at.n}, em uso">${A.aj}</td><td data-l="nº ${g.n}"><b>${B.aj}</b></td><td data-l="Resultado">${B.aj<A.aj?'<span class="si9 am"><i></i>Perde seus ajustes</span>':'<span class="nt9">Mantidos</span>'}</td></tr>`:''}</tbody></table>`)}
 ${nv?'':sec6('Plantões que mudam','',M.length?`<table class="tb9t tg9 le9 mv6"><thead><tr><th>Dia</th><th>Função</th><th>Sai</th><th>Entra</th><th>Por quê</th></tr></thead><tbody>${N.map(([x,i,a,b,q])=>`<tr><td data-l="Dia"><b>${dm9(iso(...x))}</b> <span class="nt9">${['dom','seg','ter','qua','qui','sex','sáb'][new Date(Date.UTC(...x)).getUTCDay()]}</span></td><td data-l="Função">${VAG[i][1]}<small>${nbh(VAG[i][0])}</small></td><td data-l="Sai">${a?sob(a):'<span class="si9 cr"><i></i>Vaga aberta</span>'}</td><td data-l="Entra">${b?`<b>${sob(b)}</b>`:'<span class="si9 cr"><i></i>Vaga aberta</span>'}</td><td data-l="Por quê">${q}</td></tr>`).join('')}</tbody></table>${M.length>N.length?`<div class="rowx" style="margin-top:var(--e3)"><button class="btn pq" data-x="gtd">Ver os ${M.length} plantões</button></div>`:''}`:'<p class="nd8d">Nenhum: as duas são iguais.</p>')}
 <div class="rg9"><button class="btn br" data-x="gus:${g.n}" ${!nv&&!M.length?'disabled':''}>Usar esta</button><button class="btn" data-x="gvo">Voltar</button></div>`}
/* divisão equilibrada que o app propõe; o escalante confere antes */
function divisao(){const [O,A]=propoeC(),N=Object.keys(A).filter(n=>{const f=futC(n),a=A[n];return a.c!==f.c||a.cg!==f.cg||a.sem!==f.sem}),t=(p,q)=>p===q?`<span class="nt9">${p}</span>`:`<span class="nt9">${p} →</span> <b>${q}</b>`,g=x=>x.cg?sob(x.cg):'Sem canga';
 return `${cab(`A partir de ${VIG.dia}`,'Divisão proposta')}<div class="cl8d"><div><h3>Quem muda</h3>${N.length?`<table class="tb9t tg9 le9"><thead><tr><th>Militar</th><th>Ciclo</th><th>Canga</th></tr></thead><tbody>${N.map(n=>{const a=futC(n),b={...a,...A[n]};return `<tr><td data-l="Militar"><b>${sob(n)}</b><small>${nbh(a.f)}</small></td><td data-l="Ciclo">${t(cicT9(a),cicT9(b))}</td><td data-l="Canga">${t(g(a),g(b))}</td></tr>`}).join('')}</tbody></table>`:'<p class="nd8d">Ninguém: os ciclos já ficam equilibrados.</p>'}</div>
  <div><h3>Como ficam os ciclos</h3>${tabC(todosC(A))}</div></div><p class="nd8d">Só muda quem precisa. Quem fica sem canga recebe a sugestão de um colega livre, e os dois pedem se quiserem.</p>
  <div class="rg9">${O.length?'<button class="btn br" data-x="gdo">Aplicar</button>':''}<button class="btn" data-x="gvg">Voltar</button></div>`}
const html=()=>{if(UI.gr.dv)return divisao();const G=ciclo(UI.gr.id);return `${cab('Operacional','Gerar escala')}${topo(G)}${UI.gr.cmp?conferir(G):gerar(G)}`};
const poeC=id=>{UI.gr={id,modo:rfDe(ciclo(id)).length?'so':'mantem',fase:-1,cmp:0,td:0,dv:0}},topoG=()=>{render();$('#gav').scrollTop=0};
/* id vazio: o ciclo que está na tela, se der para gerar; senão, o primeiro rascunho a refazer ou o primeiro da lista */
window.ger9=(id='')=>{clearInterval(tm);UI.gr=null;if(!id){const p=UI.pr9,O=opcoes(),v=O.filter(z=>z.startsWith(`${p.y}-${p.m}-`)),c=p.vw==='cic'&&v.find(z=>z.endsWith('-'+p.ci));id=c||O.find(z=>(CS.rf||{})[z])||(p.vw==='mes'||p.vw==='cic'?v[0]:'')||O[0]||''}
 if(!id){const m=(HM+2)%12;id=`${HY+1}-${m}-0`}poeC(id);abreFiltro9(html)};
/* a gaveta fechou: para a geração em andamento */
{const f0=fecha;fecha=()=>{clearInterval(tm);if(UI.gr&&UI.hx&&UI.hx.html===html){UI.gr=null;f0();if(location.hash==='#gerar'){history.replaceState(null,'',location.pathname+location.search);if(window.parent!==window)parent.postMessage({emTela:'05'},'*')}}else f0()}}
function usar(n){const g0=ciclo(UI.gr.id),L=clona(GERL(g0.id)),g=L.find(q=>q.n===n),nv=g0.nv;fecha();
 if(nv)try{const s=sessionStorage.getItem('ger');sessionStorage.setItem('ger',(s?s+',':'')+`${g0.y}-${g0.m}`)}catch(e){}
 muda(()=>{const K=g0.L.map(x=>iso(...x)),s=E.s;g.u=AGR;s.gr={...(s.gr||{}),[g0.id]:L};s.gu={...(s.gu||{}),[g0.id]:n};const b={...(s.gb||{})};K.forEach(k=>delete b[k]);Object.assign(b,clona(g.P));s.gb=GB=b;
  if(g.z){K.forEach(k=>delete s.man[k]);g.z=0}MAN=s.man;if(CS.rf)delete CS.rf[g0.id]},`Geração nº ${n} em uso no ${g0.nm}, em rascunho.`,!nv)}
window.gerX=(k,v)=>{if(!UI.gr)return 0;const g=UI.gr;
 if(cicX(k,v,(o,mo)=>{muda(()=>aplicaC(o,ESCC,mo),`${frase(o)}. Vale a partir de ${VIG.mes}.`);UI.hx.sujo=1;if(rfDe(ciclo(g.id)).length)g.modo='so';render()}))return 1;
 if(k==='gci'){clearInterval(tm);poeC(v);topoG()}
 else if(k==='gmo'){if(g.fase<0){g.modo=v;render()}}
 else if(k==='gcp'){g.cmp=+v;g.td=0;topoG()}
 else if(k==='gtd'){g.td=1;render()}
 else if(k==='gvo'){g.cmp=0;topoG()}
 else if(k==='gpa'){clearInterval(tm);g.fase=-1;render()}
 else if(k==='gvg'){g.dv=0;topoG()}
 else if(k==='gdv'){g.dv=1;topoG()}
 else if(k==='gdo'){const [O]=propoeC();g.dv=0;muda(()=>O.forEach(o=>aplicaC({...o,dur:'def'},ESCC,'Divisão proposta pelo app')),`${pl(O.length,'mudança aplicada','mudanças aplicadas')} a partir de ${VIG.mes}.`);UI.hx.sujo=1;if(rfDe(ciclo(g.id)).length)g.modo='so';render()}
 else if(k==='gal')gavC(v,0,{vt:'gvg'});
 else if(k==='gml'){const d=desC(balC(ROL(ciclo(g.id))));try{d.length&&sessionStorage.setItem('f10',JSON.stringify({u:d.map(b=>b[0])}))}catch(e){}fecha();tela9('10','10-militares.html')}
 else if(k==='gcf'){fecha();if(window.parent!==window)parent.postMessage({emCfg:'ordinaria'},'*');else location.href=(/\/\d\d\.html$/.test(location.pathname)?'47.html':'47-configuracoes.html')+'#ordinaria'}
 else if(k==='gge'){g.fase=0;render();clearInterval(tm);tm=setInterval(()=>{if(UI.gr!==g)return clearInterval(tm);if(++g.fase<ETP.length)return render();clearInterval(tm);g.fase=-1;
   const G=ciclo(g.id),em=usoG(g.id),L=clona(GERL(g.id)),at=L.find(q=>q.n===em),so=g.modo==='so',z=g.modo==='zero'?1:0,n=L.length+1,rf=rfDe(G);
   L.push({n,q:AGR,por:EUG,tx:so?`Só ${lisC(rf.slice(0,2).map(sob))}${rf.length>2?' e outros':''}`:z?'Refeita do início':G.A.length?`Manteve ${pl(G.A.length,'ajuste','ajustes')}`:n===1?'Primeira geração':'Gerada de novo',P:monta(G,{z,so:so?rf:null,P0:so&&at?PDe(G,at):{}}),z,so});
   E.s.gr={...(E.s.gr||{}),[g.id]:L};E.s.gu={...(E.s.gu||{}),[g.id]:em};guarda05(E.s);g.cmp=n;g.td=0;topoG()},420)}
 else if(k==='gus')usar(+v);
 else return 0;return 1};
}
