/* Histórico do Operacional (05): gaveta com uma tabela de quem mudou o quê, sem sair da tela (Adrian, 22/12). Depois de plantao.js, decisao.js e filtro.js.
   O topo é o mesmo período e os mesmos filtros da tela (abreFiltro9, em filtro.js).
   Cada mudança em um plantão abre em Analisar; no prazo, termina com Desfazer (Adrian, 22/12; ADR 0026). Nada é apagado: desfazer entra como linha nova */
{
const TP={tr:'Troca',co:'Correção',de:'Reversão',di:'Escala'},EU='Cap BM Ferreira',SIS='Sistema',TODOS=[...new Set([...EQ.flat(),...OFD])],cp=t=>t.charAt(0).toUpperCase()+t.slice(1);
/* '01/12 09:00' do protótipo para data que ordena */
const qd=(w,y=2026)=>`${y}-${w.slice(3,5)}-${w.slice(0,2)} ${w.slice(6)}`;
/* ---------- o que cada ação mudou, para poder desfazer ----------
   linha do histórico: [dia, quando, texto, {g: ação, i: vaga, D: mudanças, dz: desfeita em, rv: é uma reversão}]; mudança: [onde, dia, vaga ou militar, antes, depois] */
const foto=()=>JSON.stringify({man:E.s.man,at:E.s.at,sol:Object.fromEntries(Object.entries(SOL).map(([k,v])=>[k,{0:v}]))}),ig=(a,b)=>JSON.stringify(a??null)===JSON.stringify(b??null);
function dif(a,b){const D=[];['man','at','sol'].forEach(o=>new Set([...Object.keys(a[o]),...Object.keys(b[o])]).forEach(k=>{const A=a[o][k]||{},B=b[o][k]||{};new Set([...Object.keys(A),...Object.keys(B)]).forEach(i=>{if(!ig(A[i],B[i]))D.push([o,k,i,A[i]??null,B[i]??null])})}));return D}
const muda0=muda;
muda=(fn,msg,undo)=>muda0(()=>{const a=JSON.parse(foto()),n=E.s.h.length;fn();const N=E.s.h.slice(n).filter(h=>!h[3]);if(!N.length)return;const D=dif(a,JSON.parse(foto())),g='g'+n;N.forEach(h=>h[3]={g,D})},msg,undo);
const vale=([o,k,i])=>o==='sol'?SOL[k]:(E.s[o][k]||{})[i],poeM=([o,k,i],v)=>{if(o==='sol'){if(v)SOL[k]=v;else delete SOL[k];return}const M=E.s[o][k]=E.s[o][k]||{};if(v)M[i]=v;else delete M[i];if(!Object.keys(M).length)delete E.s[o][k]};
/* até quando dá: troca, até tantas horas antes do primeiro plantão dela (Configurações, 12h de padrão); correção do dia, enquanto o mês está aberto */
const AGO=Date.UTC(2026,11,1,9),ABRE=k=>fase(...px9(k).slice(0,2))!=='fech';
function prazoH(t,K){const k=K.slice().sort()[0],x=px9(k);if(t==='co')return {ok:ABRE(k),tx:dm9(iso9(x[0],x[1],fim9(x[0],x[1]))),lg:'enquanto o mês está aberto'};
 const h=hDesf(k),L=Date.UTC(...x,8)-h*36e5,d=new Date(L),r=L-AGO,n=Math.floor(r/864e5),q=Math.floor(r/36e5);return {ok:r>0,ini:k>HOJE9,h,tx:`${dm(d.getUTCMonth(),d.getUTCDate())}, ${p2(d.getUTCHours())}:00`,lg:`${h?h+'h antes do plantão':'quando o plantão começar'}; ${n>1?`faltam ${n} dias`:q===1?'falta 1 hora':`faltam ${q} horas`}`}}
/* o que mudaram na mesma vaga depois: precisa ser desfeito antes */
const depoisH=D=>D.some(d=>!ig(vale(d),d[4]))||D.some(d=>d[0]==='man'&&d[4]&&!d[4][0]&&SOL[d[1]+'|op']);
const pedDe=(k,n)=>((S46()||{}).P||[]).find(p=>p.st==='ok'&&p.mes==='dez'&&(p.t==='pe'||p.t==='pv')&&p.d.some((d,j)=>iso(HY,HM,d)===k&&(j&&p.t==='pe'?p.a:p.b)===n));
const diasP=p=>p.d.slice(0,p.t==='pe'?2:1).map(d=>iso(HY,HM,d));
/* situação da linha: [texto, dá para desfazer, por que não] */
function sitH(z){if(z.dz)return ['Desfeita',0,`Já foi desfeita em ${z.dz.replace(' ',', às ')}.`];const p=prazoH(z.t,z.K);if(!p.ok)return ['Prazo encerrado',0,z.t==='co'?'O mês já fechou, com as horas lançadas.':p.ini?`O prazo terminou em ${p.tx.replace(', ',', às ')}, ${p.h}h antes do plantão. Ainda dá para trocar na própria escala.`:'O plantão já começou. O que acontece no dia se registra em Corrigir.'];
 if(!z.cx&&!z.D)return ['Prazo encerrado',0,'Esta mudança não pode mais ser desfeita.'];
 if(z.cx?z.K.some(k=>Object.values(MAN[k]||{}).some(m=>z.N.includes(m[1]))):depoisH(z.D))return ['Mudou depois',0,'A mesma vaga mudou de novo depois. Desfaça primeiro a mudança mais recente.'];return ['Até '+p.tx,1,'']}
/* o que mudou em um plantão: {q: quando, t: tipo, a e b: primeiro e último dia a que se refere, n: militar, i: vaga, tx, mo: motivo, por} */
function doDia(x){const k=iso(...x),L=[];if(!gera9(x))return L;const O=ocup(...x),MA=MAN[k]||{},H=E.s.h.map((h,j)=>[h,j]).filter(z=>z[0][0]===k),vaga=n=>{const i=O.indexOf(n);return i>=0?i:VAG.findIndex((_,j)=>MA[j]&&MA[j][1]===n)};
 H.forEach(([h,j])=>{const u=h[3]||{},[t,m]=h[2].split('. Motivo: '),n=TODOS.filter(z=>t.startsWith(sob(z)+' ')).sort((a,b)=>sob(b).length-sob(a).length)[0],r=n?t.slice(sob(n).length+1):t,tr=/^no lugar de|^saiu do plantão/.test(r);
  L.push({id:'h'+j,g:u.g,D:u.D,dz:u.dz,K:u.D?[...new Set(E.s.h.filter(y=>y[3]&&y[3].g===u.g).map(y=>y[0]))]:[k],q:qd(h[1]),t:u.rv?'de':tr?'tr':'co',a:k,b:k,n,i:u.i??((j=>j<0&&u.D?+((u.D.find(d=>d[0]==='man'&&d[1]===k)||[])[2]??-1):j)(n?vaga(n):-1)),tx:cp(r.replace(/^no lugar/,'entrou no lugar')),mo:m||'',por:EU})});
 VAG.forEach((v,i)=>{const n=O[i],t=n&&notaVaga(...x,i);if(!t||L.some(z=>z.n===n))return;const [a,m]=t.split(', '),au=/antiguidade/.test(t);
  const p=au?null:pedDe(k,n),so=!au&&!p&&SOL[k+'|op'];L.push({id:p?`p${p.id}|${k}`:so?'s'+k:'',cx:p?'ped':so?'sol':'',p,K:p?diasP(p):[k],N:p?[p.a,p.b]:[n],q:qd('01/12 09:00'),t:'tr',a:k,b:k,n,i,tx:au?`Passou a ${min1(v[1])}`:cp(a.replace(/^no lugar/,'entrou no lugar')),mo:au?'Função por antiguidade':cp(m||''),por:au?SIS:EU})});
 return L}
/* prévia, rascunho e divulgação de cada ciclo */
function doMes(y,m){const C=cic9(y,m),f=fase(y,m),nm=c=>C.length>1?`Ciclo ${c+1} de ${MES9[m].toLowerCase()}`:cp(MES9[m]),L=[],p=(c,q,tx,por=EU)=>L.push({q,t:'di',a:iso(y,m,C[c][0]),b:iso(y,m,C[c][1]),i:-1,tx:`${nm(c)} ${tx}`,mo:'',por});
 if(f==='nao')return L;C.forEach((_,c)=>{const e=E.s.et[`${y}-${m}-${c}`]||0,ant=m?[y,m]:[y-1,12],d=(n,h)=>`${ant[0]}-${p2(ant[1])}-${p2(n)} ${h}`;
  if(f==='fech'||f==='atual'&&!c){p(c,d(12,'09:30'),'gerado, em rascunho');p(c,d(15,'10:12'),'divulgado')}
  else{p(c,d(f==='atual'?28:30,f==='atual'?'14:05':'18:20'),'gerado, em rascunho');(window.gerou9?gerou9(y,m,c):[]).filter(g=>g.u&&g.n>1).forEach(g=>p(c,qd(g.u),`passou a usar a geração nº ${g.n}`))}
  if(e>0)p(c,qd('01/12 09:00'),'com prévia enviada');if(e>1)p(c,qd('01/12 09:00'),'divulgado')});return L}
function linhas(){const [a,b]=per9(),L=[],M=new Set();for(let d=a;d<=b;d=soma9(d,1)){L.push(...doDia(px9(d)));M.add(d.slice(0,7))}
 M.forEach(k=>L.push(...doMes(+k.slice(0,4),+k.slice(5)-1).filter(z=>z.a<=b&&z.b>=a)));return L}
const F=id=>E.F[id]||[],cabe=(z,s)=>[['ht',z.t],['hg',z.i<0?'':VAG[z.i][0]],['hu',z.i<0?'':VAG[z.i][1]],['hp',z.por]].every(([id,v])=>id===s||!F(id).length||F(id).includes(v))&&(!E.mi||z.n===E.mi);
const qdT=q=>`${q.slice(8,10)}/${q.slice(5,7)}${q.slice(0,4)==='2026'?'':'/'+q.slice(0,4)}`,OR={q:z=>z.q,a:z=>z.a,n:z=>z.n?semAcento(sob(z.n)):'zzz',por:z=>z.por};
/* ---------- uma mudança por extenso, com Desfazer ---------- */
const acha=id=>doDia(px9(id[0]==='h'?E.s.h[+id.slice(1)][0]:id[0]==='s'?id.slice(1):id.split('|')[1])).find(z=>z.id===id);
const copia=()=>JSON.stringify([E.s.man,E.s.at,SOL,TRO,DHO]),poeC=c=>{const [m,a,s,t,d]=JSON.parse(c);E.s.man=MAN=m;E.s.at=a;E.sol=SOL=s;TRO=t;DHO=d};
function volta1(z){if(z.cx==='sol')delete SOL[z.a+'|op'];else if(z.cx){const T=diasP(z.p);[z.p.a,z.p.b].forEach((n,j)=>{const t=TRO[T[j]];if(t)delete t[n]});(z.p.mu||[]).forEach(m=>DHO[m[0]]=(DHO[m[0]]||0)-m[3]+m[2])}else z.D.forEach(d=>poeM(d,d[3]))}
/* compara a escala de agora com a de depois de desfazer, sem mudar nada */
function compara(z){const K=z.K.slice().sort(),oc=()=>K.map(k=>ocup(...px9(k))),at=()=>K.map(k=>({...(E.s.at[k]||{})})),mes=px9(K[0]),A=oc(),Aa=at(),c=copia();volta1(z);const B=oc(),Ba=at(),R=[],C=[];let no='';
 K.forEach((k,j)=>{VAG.forEach((v,i)=>{if(A[j][i]!==B[j][i])R.push([k,i,A[j][i],B[j][i]])});new Set([...Object.keys(Aa[j]),...Object.keys(Ba[j])]).forEach(n=>{if(!ig(Aa[j][n],Ba[j][n]))R.push([k,A[j].indexOf(n),Aa[j][n],Ba[j][n],n])})});
 const nm=[...new Set(R.flatMap(q=>q[4]?[]:[q[2],q[3]]).filter(Boolean))],hB=nm.map(n=>HRM(mes[0],mes[1],n));
 R.filter(q=>!q[4]&&q[3]).forEach(([k,i,,n])=>{const x=px9(k),j=K.indexOf(k);if(A[j].includes(n))return;const af=afa(...x).find(q=>q.startsWith(n+' ·'));if(af)no=`${sob(n)} está de ${af.split(' · ')[1]} em ${dm9(k)}.`;[-1,1].forEach(e=>{const y=viz(x,e);if(gera9(y)&&ocup(...y).includes(n))C.push([`Descanso de ${sob(n)}`,0,`fica sem 24h de folga perto do dia ${dm9(k)}`])})});
 const vz=R.filter(q=>!q[4]&&!q[3]);poeC(c);const hA=nm.map(n=>HRM(mes[0],mes[1],n)),H=nm.map((n,j)=>[n,hA[j],hB[j]]).filter(h=>h[1]!==h[2]),fx=H.filter(h=>(h[2]<144||h[2]>160)&&(h[1]>=144&&h[1]<=160||Math.abs(h[2]-152)>Math.abs(h[1]-152)));
 if(vz.length)C.push(['Cobertura',2,`a vaga de ${min1(VAG[vz[0][1]][1])} volta a ficar aberta e vai para a Caixa de entrada`]);else C.push(['Cobertura',1,'nenhuma vaga fica aberta']);
 if(!C.some(q=>/^Descanso/.test(q[0])))C.push(['Descanso',1,'pelo menos 24h antes e depois']);
 C.push(fx.length?['Horas',2,fx.map(h=>`${sob(h[0])} fica com ${h[2]}h, fora da faixa`).join('; ')]:['Horas',1,H.length?'ninguém se afasta da faixa de 144 a 160h':'ninguém ganha nem perde horas']);return {R,H,C,no}}
const ATx=a=>a?`${a[0]==='at'?'Chegou':'Saiu'} às ${a[1]}`:'Como na escala';
function analisa(){const z=acha(UI.ha);if(!z){UI.ha='';return html()}const s=sitH(z),c=s[1]?compara(z):null,no=s[2]||c.no,p=prazoH(z.t,z.K),K=z.K.slice().sort(),nomeN=n=>n?`<b>${sob(n)}</b> <span class="nt9">${psN9(n)}</span>`:'<span class="si9 cr"><i></i>Vaga aberta</span>';
 return `${cab(`${TP[z.t]}, ${K.map(dm9).join(' e ')}`,z.n?`${sob(z.n)} ${min1(z.tx)}`:z.tx)}
 ${no?`<div class="av8d">${ic('alerta')}<span><b>Não dá para desfazer.</b> ${no}</span></div>`:''}
 <div class="${c?'cl8d':''}"><div><dl class="dl8d"><dt>Feito por</dt><dd>${z.por.replace(' BM','')}<small>${qdT(z.q)}, às ${z.q.slice(11)}</small></dd><dt>Motivo</dt><dd>${z.mo||'Não informado'}</dd>${z.i<0?'':`<dt>Função</dt><dd>${VAG[z.i][1]}<small>${VAG[z.i][0].replace('-','‑')}</small></dd>`}<dt>${K.length>1?'Plantões':'Plantão'}</dt><dd>${K.map(k=>cp(DL9[wd9(px9(k))])+', '+dm9(k)).join('<br>')}</dd><dt>Desfazer</dt><dd>${s[1]?`Até ${p.tx}<small>${p.lg}</small>`:s[0]}</dd></dl></div>
 ${c?`<div><h3>O que o app conferiu</h3>${chk8d(c.C)}</div>`:''}</div>
 ${c?`<h3>O que volta na escala</h3><table class="tb9t tg9 ha9"><thead><tr><th>Plantão</th><th>Função</th><th>Agora</th><th>Depois de desfazer</th></tr></thead><tbody>${c.R.map(q=>`<tr><td data-l="Plantão"><b>${dm9(q[0])}</b> <span class="nt9">${DL9[wd9(px9(q[0]))]}</span></td><td data-l="Função">${q[1]<0?'–':VAG[q[1]][1]}</td><td data-l="Agora">${q[4]?`<b>${sob(q[4])}</b> <span class="nt9">${ATx(q[2])}</span>`:nomeN(q[2])}</td><td data-l="Depois">${q[4]?`<b>${sob(q[4])}</b> <span class="nt9">${ATx(q[3])}</span>`:nomeN(q[3])}</td></tr>`).join('')}</tbody></table>
 ${c.H.length?`<h3>Horas em ${MES9[px9(K[0])[1]].toLowerCase()}</h3><table class="tb9t tg9 ha9"><thead><tr><th>Militar</th><th>Agora</th><th>Depois de desfazer</th></tr></thead><tbody>${c.H.map(h=>`<tr><td data-l="Militar">${nomeN(h[0])}</td><td data-l="Agora">${h[1]}h</td><td data-l="Depois"><span class="si9 ${h[2]<144||h[2]>160?'am':'ok'}"><i></i>${h[2]}h</span></td></tr>`).join('')}</tbody></table>`:''}`:''}
 ${no?'':`<h3><label for="hm9">Por que desfazer (opcional)</label></h3><textarea class="tx8d" id="hm9" placeholder="Ex.: os dois desistiram da troca">${esc(UI.hm||'')}</textarea><p class="nd8d">${z.cx?`${z.cx==='ped'?'O pedido':'A vaga'} volta para a Caixa de entrada, para decidir de novo. `:''}Os militares são avisados e a mudança continua no Histórico, marcada como desfeita.</p>`}
 <div class="rg9">${no?'':`<button class="btn br" data-x="hz:${z.id}">Desfazer alteração</button>`}<button class="btn" data-x="ha:">Voltar ao Histórico</button>${no&&z.a>=HOJE9?`<button class="btn" data-x="dia:${z.a}">Abrir o dia</button>`:''}</div>`}
/* desfaz e registra: a linha original fica, marcada */
const VT=[[/^no lugar de (.+)$/,(n,m)=>`${m[1]} voltou no lugar de ${n}`],[/^saiu do plantão/,n=>`${n} voltou ao plantão`]];
function desfaz(id,conf){const i=$('#hm9');if(i)UI.hm=i.value.trim();const z=acha(id),s=sitH(z),c=s[1]&&compara(z);if(!c||c.no)return render();const D=c.C.filter(q=>q[1]!==1);
 if(D.length&&!conf)return aviso8d(`${TP[z.t]}, ${z.K.map(dm9).join(' e ')}`,D,id,{tit:'Desfazer com divergência?',txt:'Se confirmar, a alteração é desfeita mesmo assim e a divergência fica no Histórico.',x:'hc',rot:'Desfazer mesmo assim',volta:'ha'});
 const Q='01/12 09:00',mo=[UI.hm,D.length?'com divergência em '+D.map(q=>min1(q[0])).join(', '):''].filter(Boolean).join('; '),N=[],nova=(k,t,v)=>N.push([k,Q,t+(mo?`. Motivo: ${mo}`:''),{rv:1,i:v}]);
 if(z.cx){const v=S46()||{P:[],sol:SOL,dec:[],n:0,np:0};c.R.forEach(([k,j,sai,ent])=>nova(k,ent?`${sob(ent)} voltou no lugar de ${sob(sai)}`:`${sob(sai)} saiu do plantão, cobertura desfeita`,j));
  if(z.cx==='ped'){const p=v.P.find(q=>q.id===z.p.id);p.st='esp';v.n++;const j=v.dec.findIndex(q=>q[0].id===p.id);if(j>=0)v.dec.splice(j,1)}
  else{delete v.sol[z.a+'|op'];const j=v.dec.findIndex(q=>q[0].sis&&q[0].t==='fu'&&iso(q[0].mes==='jan'?HY+1:HY,q[0].mes==='jan'?0:HM,q[0].d[0])===z.a);if(j>=0)v.dec.splice(j,1)}
  guarda46(v);aplica46(v);E.sol=SOL}
 else{const H=E.s.h.filter(h=>h[3]&&h[3].g===z.g),sol=z.D.some(d=>d[0]==='sol');z.D.forEach(d=>poeM(d,d[3]));
  H.forEach(h=>{const t=h[2].split('. Motivo: ')[0],n=TODOS.map(sob).filter(q=>t.startsWith(q+' ')).sort((a,b)=>b.length-a.length)[0],R=t.slice(n.length+1),f=VT.map(([e,g])=>[R.match(e),g]).find(q=>q[0]),lin=doDia(px9(h[0])).find(q=>q.id==='h'+E.s.h.indexOf(h)),v=lin&&lin.i>=0?lin.i:(z.D.find(d=>d[0]==='man'&&d[1]===h[0])||[])[2];nova(h[0],f?f[1](n,f[0]):`${n} teve a correção desfeita`,v==null?undefined:+v);if(v!=null)h[3].i=+v;h[3].dz=Q});
  if(sol){const v=S46();if(v){v.sol=SOL;guarda46(v)}}}
 E.s.h.push(...N);MAN=E.s.man;guarda05(E.s);conta46();UI.ha=UI.hm='';UI.hx.sujo=1;render();$('#gav').scrollTop=0;toast(`Alteração desfeita. ${z.cx==='ped'?'O pedido voltou para a Caixa de entrada.':z.cx?'A vaga voltou para a Caixa de entrada.':'Os militares são avisados.'}`,false)}
function html(){if(UI.ha)return analisa();const T=linhas(),[c,s]=UI.ho,L=T.filter(z=>cabe(z)).map((z,j)=>[z,j]).sort(([x,i],[y,j])=>OR[c](x).localeCompare(OR[c](y))*s||(c==='q'?0:y.q.localeCompare(x.q))||(y.t==='de')-(x.t==='de')||i-j).map(z=>z[0]);
 const op=(id,V,f)=>V.map(([v,t])=>[v,t,T.filter(z=>cabe(z,id)&&f(z)===v).length]),vg=j=>[...new Set(VAG.map(v=>v[j]))].map(v=>[v,v.replace('-','‑')]);
 const fi=filtro9('ht','Tipo',op('ht',Object.entries(TP),z=>z.t))+filtro9('hg','Guarnição',op('hg',vg(0),z=>z.i<0?'':VAG[z.i][0]),'marcadas')+filtro9('hu','Função',op('hu',vg(1),z=>z.i<0?'':VAG[z.i][1]),'marcadas')+filtro9('hp','Feito por',op('hp',[[EU,EU.replace(' BM','')],[SIS,SIS]],z=>z.por))+busca9(TODOS.map(n=>[n,(i=>i<0?'Oficial de dia':VAG[i][1])(EQ.reduce((r,Q)=>r<0?Q.indexOf(n):r,-1))]));
 const th=(k,t)=>`<th${c===k?` aria-sort="${s>0?'ascending':'descending'}"`:''}><button data-x="ho:${k}">${t}${c===k?ic(s>0?'cima':'baixo','s'):''}</button></th>`,vz='<span class="nt9">–</span>';
 const fim=z=>{if(!z.id||z.t==='de')return `<td data-l="Desfazer">${z.por===SIS&&z.t==='tr'?'<span class="nt9">Acompanha a troca</span>':vz}</td><td></td>`;const s=sitH(z);return `<td data-l="Desfazer">${s[1]?`<span class="si9 ok"><i></i>${s[0]}</span>`:`<span class="nt9">${s[0]}</span>`}</td><td><button class="btn pq" data-x="ha:${z.id}" aria-label="Analisar a mudança de ${z.n?sob(z.n):''} em ${dm9(z.a)}">Analisar</button></td>`};
 const lin=z=>{const x=px9(z.a),u=z.a===z.b;return `<tr><td data-l="Quando"><b>${qdT(z.q)}</b><small>${z.q.slice(11)}</small></td><td data-l="Tipo">${TP[z.t]}</td><td data-l="Plantão">${u?`<button class="lk9h" data-x="dia:${z.a}" title="Abrir este dia">${qdT(z.a)}<small>${DL9[wd9(x)]}</small></button>`:`${dm9(z.a)} a ${dm9(z.b)}`}</td><td data-l="Militar">${z.n?`<b>${sob(z.n)}</b> <span class="nt9">${psN9(z.n)}</span>${z.i<0?'':`<small>${VAG[z.i][1]}, ${VAG[z.i][0].replace('-','‑')}</small>`}`:vz}</td><td data-l="Mudança">${z.tx}${z.mo?`<small>${z.mo}</small>`:''}</td><td data-l="Feito por">${z.por.replace(' BM','')}</td>${fim(z)}</tr>`};
 return `${cab(pl(L.length,'mudança','mudanças')+' '+nomePer9().join(' '),'Histórico')}${barra9(nav9(),[['',fi]])}
 ${L.length?`<table class="tb9t hs9"><thead><tr>${th('q','Quando')}<th>Tipo</th>${th('a','Plantão')}${th('n','Militar')}<th>Mudança</th>${th('por','Feito por')}<th>Desfazer</th><th></th></tr></thead><tbody>${L.map(lin).join('')}</tbody></table>`:`<p class="nd8d">${T.length?'Nenhuma mudança com esses filtros.':'Nenhuma mudança neste período.'}</p>`}`}
window.hist9=()=>{UI.ho=['q',-1];UI.ha=UI.hm='';abreFiltro9(html)};
window.histX=(k,v)=>{if(k==='ha'){const de=UI.ha,i=$('#hm9');if(i&&v)UI.hm=i.value;if(!v)UI.hm='';UI.ha=v;render();$('#gav').scrollTop=0;if(!v)$(`#gav [data-x="ha:${de}"]`)?.focus();return 1}if(k==='hz'||k==='hc'){desfaz(v,k==='hc');return 1}if(k!=='ho')return 0;UI.ho=[v,UI.ho[0]===v?-UI.ho[1]:v==='q'||v==='a'?-1:1];render();$(`[data-x="ho:${v}"]`).focus();return 1};
/* outras gavetas usam as mudanças de um plantão e as linhas do período (exportar.js) */
window.mudou9=doDia;
}
