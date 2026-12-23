/* Ciclo e canga de cada militar (ADR 0027): dado do cadastro, uma fonte só para Militares (10), Ficha (11), Início do militar (04), Caixa de entrada (46), Relatório geral (33) e Gerar (06).
   Depois de kit.js e problemas.js. O que muda fica em sessionStorage 'cic' e vale a partir do próximo mês ainda aberto (VIG), mesmo com a escala dele em rascunho.
   CS = {a: {militar: {c, cg, sem}} como fica a partir de VIG, h: [{q, tx, N, por, d}] mudanças, pd: pedidos feitos pelo militar,
   sg: pares sugeridos entre quem perdeu a canga, rf: {'ano-mês-ciclo': [militares]} rascunhos que precisam ser refeitos} */
/* até quantos dias antes de o mês começar dá para mudar (Configurações › Pedidos e prazos); vale por mês, como hDesf */
function dCic(y,m){let C={};try{C=JSON.parse(sessionStorage.getItem('c47c'))||{}}catch(e){}const k=Object.keys(C).filter(z=>z<=iso(y,m,1).slice(0,7)).sort().pop();return k?C[k]:5}
/* o mês aceita mudança enquanto nenhum ciclo dele foi divulgado e até dCic dias antes de começar; o que vier primeiro encerra */
const NMC=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
function vigC(){const et=S05().et,hj=Date.UTC(HY,HM,HD);for(let i=1;;i++){const D=new Date(Date.UTC(HY,HM+i,1)),y=D.getUTCFullYear(),m=D.getUTCMonth(),L=new Date(D-dCic(y,m)*864e5),div=Object.keys(et).some(k=>k.startsWith(`${y}-${m}-`)&&et[k]>1);if(!div&&hj<=+L)return {y,m,L}}}
const VIG={get y(){return vigC().y},get m(){return vigC().m},get mes(){return NMC[this.m]},get dia(){const v=vigC();return `01/${p2(v.m+1)}/${v.y}`},get ate(){const L=vigC().L;return dm(L.getUTCMonth(),L.getUTCDate())},get pz(){return dm((this.m+11)%12,15)}},ESCC='Cap BM Ferreira';
/* grupo que se equilibra entre os ciclos: a guarnição principal e, à parte, os condutores, que dependem de qualificação */
const GRUC=v=>EXG[v[1]]?v[1]:v[0],FUNSC=[...new Set(VAG.map(GRUC))],lcC=f=>/^[A-Z]{2}/.test(f)?f.replace('-','‑'):f.replace(/^\S+/,w=>w.toLowerCase());
/* o efetivo do exemplo; n nome, mt matrícula, f grupo, g guarnição principal, c ciclo, cg canga, sem = 'cic' (escala do ciclo) ou 'uni' (ciclo único, mensal) */
const MILC=(()=>{const L=[...VAG.map((v,i)=>[GRUC(v),EQ.map(q=>q[i]),v[0]]).flatMap(([f,N,g])=>N.map(n=>[n,f,'',g])),['Sd BM Vieira','ABT-005','','ABT-005'],['Sd BM Mota','USB-021','2º GBM','USB-021'],['Cb BM Nery','Condutor de USB','3º GBM','USB-021']],K={};
 const M=L.map(([n,f,ap,g],i)=>{const k=ap?0:K[f]=(K[f]||0)+1;return {n,mt:`${(100+i*7)%900+100}.${(i*37)%900+100}-${i%10}`,f,g,c:(k+Math.max(0,FUNSC.indexOf(f)))%2?1:2,cg:'',sem:'cic',ap,af:n==='Sd BM Vieira'?'férias até 31/12':'',cv:['Sd BM Honorato','Sd BM Ivo'].includes(n),at:true}});
 /* condutor de ABT desequilibrado de propósito, para mostrar o aviso */
 const q=M.filter(m=>m.f==='Condutor de ABT'),k=q.filter(m=>m.c===1).length>2?2:1;q.find(m=>m.c===k).c=3-k;
 FUNSC.forEach(f=>{const [a,b]=[1,2].map(c=>M.filter(m=>m.f===f&&m.c===c&&!m.ap));a.forEach((m,i)=>{if(b[i]){m.cg=b[i].n;b[i].cg=m.n}})});return M})();
const leC=()=>{let v=null;try{v=JSON.parse(sessionStorage.getItem('cic'))}catch(e){}return Object.assign({a:{},h:[],pd:[],sg:[],rf:{}},v)},gravaC=()=>{try{sessionStorage.setItem('cic',JSON.stringify(CS))}catch(e){}};
let CS=leC();
/* como está hoje e como fica a partir de VIG */
const hojeC=n=>MILC.find(m=>m.n===n),futC=(n,A=CS.a)=>{const m=hojeC(n);return m&&{...m,...(A[n]||{})}},todosC=(A=CS.a)=>MILC.filter(m=>!m.ap).map(m=>futC(m.n,A));
const cicT9=m=>m.ap?'–':m.sem==='uni'?'Único, mensal':'Ciclo '+m.c,semT=s=>s==='uni'?'ciclo único, mensal':'escala do ciclo';
/* [grupo, ciclo 1, ciclo 2, ciclo único]; quem faz ciclo único fica fora do equilíbrio */
const balC=(L=todosC())=>FUNSC.map(f=>{const G=L.filter(m=>m.f===f&&!m.ap);return [f,...[1,2].map(c=>G.filter(m=>m.sem!=='uni'&&m.c===c).length),G.filter(m=>m.sem==='uni').length]}),desC=B=>B.filter(b=>Math.abs(b[1]-b[2])>1);
const tabC=(L,pe='')=>{const B=balC(L),mx=Math.max(...B.map(b=>Math.max(b[1],b[2]))),u=B.some(b=>b[3]);return `<table class="bf10"><thead><tr><th></th><th>Ciclo 1</th><th>Ciclo 2</th>${u?'<th>Único</th>':''}</tr></thead><tbody>${B.map(b=>`<tr class="${Math.abs(b[1]-b[2])>1?'x':''}"><td>${b[0].replace('-','‑')}</td>${[b[1],b[2]].map(n=>`<td><span><i style="width:${n/mx*100}%"></i></span><b>${n}</b></td>`).join('')}${u?`<td class="u">${b[3]||'–'}</td>`:''}</tr>`).join('')}</tbody></table>${pe}`};
/* o que cada ação muda. op: {t: 'ciclo'|'canga'|'sem', x, y, sem, dur: 'def'|'mes'}; devolve {militar: {c, cg, sem}} só de quem muda */
function efeitoC({t,x,y,sem},A=CS.a){const S={},g=n=>n?S[n]=S[n]||(({c,cg,sem})=>({c,cg,sem}))(futC(n,A)):{},X=g(x),P=X.cg,Y=y?g(y):null,Q=Y?Y.cg:'';
 if(t==='ciclo'){if(!y){X.c=3-X.c;X.sem='cic';if(P)g(P).cg='';X.cg=''}else{[X.c,Y.c]=[Y.c,X.c];if(P!==y){X.cg=Y.cg='';if(Q)g(Q).cg='';if(P)g(P).cg=''}}}
 if(t==='canga'){if(P===y)return {};if(Y.sem==='uni'||X.sem==='uni')(Y.sem==='uni'?Y:X).c=3-(Y.sem==='uni'?X:Y).c;X.cg=y;Y.cg=x;X.sem=Y.sem='cic';if(P)g(P).cg='';if(Q)g(Q).cg=''}
 if(t==='sem'){if(P)g(P).cg='';X.cg='';X.sem=sem||'cic'}
 return Object.fromEntries(Object.entries(S).filter(([n,v])=>{const o=futC(n,A);return o.c!==v.c||o.cg!==v.cg||o.sem!==v.sem}))}
/* ninguém vira canga sem pedir: quem sobra fica sem canga e recebe a sugestão de pedir um ao outro (Adrian, 23/12). Pares que a ação deixa sugeridos */
function sugeC({t,x,y},A=CS.a){if(!y)return [];const P=futC(x,A).cg,Q=futC(y,A).cg;if(P===y)return [];return (t==='canga'?[[P,Q]]:t==='ciclo'?[[x,Q],[y,P]]:[]).filter(p=>p[0]&&p[1])}
const podeC=(a,b,A=CS.a)=>{const p=futC(a,A),q=futC(b,A);return p&&q&&a!==b&&!p.cg&&!q.cg&&p.f===q.f&&p.c!==q.c&&p.sem!=='uni'&&q.sem!=='uni'};
/* a sugestão para um militar sem canga: o par que sobrou com ele ou, se não houver, um colega livre da mesma guarnição no outro ciclo, um para cada */
function sugDe(n,A=CS.a,S=CS.sg){const p=S.find(z=>z.includes(n)&&podeC(z[0],z[1],A));if(p)return p[0]===n?p[1]:p[0];const m=futC(n,A),usa=S.filter(z=>podeC(z[0],z[1],A)).flat(),L=c=>todosC(A).filter(z=>z.f===m.f&&z.c===c&&!z.cg&&z.sem!=='uni'&&!usa.includes(z.n)),q=L(3-m.c)[L(m.c).findIndex(z=>z.n===n)];return q?q.n:''}
const TPC={ciclo:'Troca de ciclo',canga:'Troca de canga',sem:'Sem canga'},durT=o=>o.dur==='mes'?`só em ${VIG.mes}`:'definitiva';
const fraC=(n,v,o=futC(n))=>[v.sem!==o.sem?`passa para ${v.sem==='uni'?'o ciclo único, mensal':'a escala do ciclo '+v.c}`:v.c!==o.c?`vai do ciclo ${o.c} para o ${v.c}`:'',v.cg!==o.cg?v.cg?`canga passa a ser ${sob(v.cg)}`:'fica sem canga':''].filter(Boolean).join('; ');
const lisC=L=>L.length>1?L.slice(0,-1).join(', ')+' e '+L[L.length-1]:L[0]||'';
/* o que o app confere, no formato de chk8d */
function confC(o,A=CS.a){const S=efeitoC(o,A),f=futC(o.x,A).f,a=balC(todosC(A)).find(b=>b[0]===f),b=balC(todosC({...A,...S})).find(z=>z[0]===f),d=z=>Math.abs(z[1]-z[2]),D=d(b)>1,sc=Object.keys(S).filter(n=>futC(n,A).cg&&!S[n].cg&&!(o.t==='sem'&&n===o.x)),A2={...A,...S},SG=[...sugeC(o,A),...CS.sg],par=sc.map(n=>[n,sugDe(n,A2,SG)]),so=par.filter(z=>!z[1]).map(z=>z[0]),r=[];
 if(!Object.keys(S).some(n=>S[n].c!==futC(n,A).c||S[n].sem!==futC(n,A).sem))r.push(['Equilíbrio',1,'os ciclos continuam como estão']);
 else r.push(['Equilíbrio',D&&d(b)>=d(a)?2:1,D?`${lcC(f)} ${d(b)<d(a)?'melhora, mas ainda fica':'fica'} com ${b[1]} no ciclo 1 e ${b[2]} no ciclo 2; a diferença máxima é 1`:`${lcC(f)} fica com ${b[1]} no ciclo 1 e ${b[2]} no ciclo 2`]);
 r.push(['Canga',so.length?2:1,!sc.length?'ninguém mais fica sem canga':`${lisC(sc.map(sob))} ${sc.length>1?'ficam':'fica'} sem canga, na escala normal${!so.length?`; o app sugere ${[...new Set(par.map(z=>[...z].sort().map(sob).join(' com ')))].join(' e ')}`:so.length<sc.length?`; não há colega livre para sugerir a ${lisC(so.map(sob))}`:'; não há colega livre para sugerir'}`]);
 if(o.y)r.push(['Função',1,EXG[f]?`os dois têm ${exigeT(f)}`:'os dois são da mesma guarnição']);
 r.push(['Horas',1,o.sem==='uni'&&o.t==='sem'?'a faixa de 144 a 160h continua, com os plantões espalhados pelo mês inteiro':'não mudam; os ciclos têm o mesmo tamanho']);return r}
const mudaC=(o,A=CS.a)=>Object.entries(efeitoC(o,A)).map(([n,v])=>[n,fraC(n,v,futC(n,A)),0,0]);
const frase=o=>{const X=sob(o.x);return o.t==='ciclo'?o.y?`${X} e ${sob(o.y)} trocam de ciclo`:`${X} muda de ciclo`:o.t==='canga'?`${X} e ${sob(o.y)} passam a ser cangas`:`${X} sem canga, ${semT(o.sem)}`};
function aplicaC(o,por=ESCC,mo=''){const S=efeitoC(o),N=Object.keys(S);if(!N.length)return;CS.h.unshift({q:'01/12 09:00',tx:frase(o),N,por,d:durT(o),mo,vg:VIG.dia});const V=[VIG.y,VIG.m],rf=N.filter(n=>S[n].c!==futC(n).c||S[n].sem!==futC(n).sem);
 CS.sg.unshift(...sugeC(o));
 if(rf.length&&fase(...V)==='rasc'&&typeof cic9==='function')cic9(...V).forEach((_,c)=>{const k=`${V[0]}-${V[1]}-${c}`;CS.rf[k]=[...new Set([...(CS.rf[k]||[]),...rf])]});
 Object.assign(CS.a,S)}
/* divisão equilibrada: passa quem está sem canga do ciclo maior para o menor. Não forma cangas: isso os militares pedem. Devolve [ações, estado final] */
function propoeC(){let A={...CS.a};const O=[],vai=o=>{O.push(o);A={...A,...efeitoC(o,A)}};FUNSC.forEach(f=>{for(let i=0;i<9;i++){const b=balC(todosC(A)).find(z=>z[0]===f);if(Math.abs(b[1]-b[2])<2)break;const de=b[1]>b[2]?1:2,L=todosC(A).filter(m=>m.f===f&&m.c===de&&m.sem!=='uni'),m=L.find(z=>!z.cg)||L[L.length-1];vai({t:'ciclo',x:m.n})}});return [O,A]}
/* ---------- gaveta: a mesma para o escalante (na ficha) e para o militar (pedido) ---------- */
let CC=null;
const candC=()=>{const m=futC(CC.x),L=todosC().filter(z=>z.f===m.f&&z.n!==m.n);return (CC.t==='ciclo'?L.filter(z=>z.c!==m.c&&z.sem!=='uni'):L.filter(z=>z.n!==m.cg&&(z.c!==m.c||z.sem==='uni'||m.sem==='uni'))).sort((a,b)=>(b.n===m.cg)-(a.n===m.cg)||!!a.cg-!!b.cg)};
/* y: já abre pedindo a canga sugerida; vt: ação do botão Cancelar quando a gaveta abre dentro de outra (Gerar) */
function gavC(x,mil,{y,vt}={}){CC={x,mil,t:'',y:'',sem:futC(x).sem,dur:'def',mo:'',vt};if(y){CC.t='canga';CC.y=y;return desenhaC()}escC(futC(x).cg||mil?futC(x).cg?'ciclo':'canga':'canga')}
function escC(t){CC.t=t;const m=futC(CC.x),L=candC();const sg=t==='canga'&&!m.cg&&sugDe(CC.x);CC.y=t==='sem'?'':t==='ciclo'?m.cg||(CC.mil&&L[0]?L[0].n:''):sg&&L.some(z=>z.n===sg)?sg:L[0]?L[0].n:'';if(t==='sem')CC.sem=m.cg?'cic':m.sem;desenhaC()}
const opC=(x,on,b,s)=>`<button class="oc21" role="radio" aria-checked="${!!on}" data-x="${x}"><i></i><b>${b}</b>${s?`<small>${s}</small>`:''}</button>`;
function desenhaC(foco){const m=futC(CC.x),{t,mil}=CC,L=t==='sem'?[]:candC(),o={t,x:CC.x,y:CC.y,sem:CC.sem,dur:CC.dur},sg=t==='canga'&&!m.cg?sugDe(CC.x):'',falta=t!=='sem'&&!CC.y&&!(t==='ciclo'&&!mil),S=falta?{}:efeitoC(o),N=Object.keys(S),eu=mil?'Você':sob(CC.x);
 const T=[['ciclo','Trocar de ciclo',m.sem==='uni'?'Sai do ciclo único':`Do ciclo ${m.c} para o ${3-m.c}`],['canga',m.cg?'Trocar de canga':'Ter uma canga',m.cg?`Hoje é ${sob(m.cg)}; o ciclo não muda`:'Um par da mesma guarnição, do outro ciclo'],...(mil?[]:[['sem',m.cg?'Ficar sem canga':'Como faz a escala sem canga',m.cg?'E escolher como faz a escala':`Hoje: ${semT(m.sem)}`]])].filter(z=>!(m.sem==='uni'&&z[0]==='ciclo'));
 const ant=$('#gav'),y0=ant.scrollTop,tm=$('#mc21');if(tm)CC.mo=tm.value;
 abreGav(`${cab(mil?`${cicT9(m)}${m.cg?`, canga ${sob(m.cg)}`:', sem canga'}`:`${CC.x.replace(' BM','')}, ${lcC(m.f)}`,mil?'Pedir troca de ciclo ou de canga':'Ciclo e canga')}
 <div class="cl8d"><div>
  <h3 id="oc1">${mil?'O que você quer':'O que mudar'}</h3><div class="og21" role="radiogroup" aria-labelledby="oc1">${T.map(z=>opC('cct:'+z[0],t===z[0],z[1],z[2])).join('')}</div>
  ${t==='sem'?`<h3 id="oc2">Como faz a escala</h3><div class="og21" role="radiogroup" aria-labelledby="oc2">${opC('ccs:cic',CC.sem!=='uni','Escala normal',`Dentro do ciclo ${m.c}, como os outros`)}${opC('ccs:uni',CC.sem==='uni','Ciclo único, mensal','Plantões espalhados pelo mês inteiro')}</div>`
  :`<h3 id="oc3">${t==='ciclo'?'Trocar com quem':'Quem será a canga'}</h3>${L.length||!mil&&t==='ciclo'?`<div class="og21 du" role="radiogroup" aria-labelledby="oc3">${L.map(z=>opC('ccy:'+z.n,CC.y===z.n,`${sob(z.n)} <span class="nt9">${z.n.split(' BM ')[0]}</span>`,`${cicT9(z)}, ${z.n===m.cg?mil?'sua canga':'canga atual':z.cg?'canga de '+sob(z.cg):z.n===sg?'sem canga, sugerido':'sem canga'}`)).join('')}${!mil&&t==='ciclo'?opC('ccy:',!CC.y,'Ninguém','Só ele muda, e fica sem canga'):''}</div>`:'<p class="nd8d">Ninguém da mesma guarnição está no outro ciclo.</p>'}`}
  <h3 id="oc4">Por quanto tempo</h3><div class="og21 du" role="radiogroup" aria-labelledby="oc4">${opC('ccd:def',CC.dur==='def','Definitiva',`A partir de ${VIG.dia.slice(0,5)}`)}${opC('ccd:mes',CC.dur==='mes',`Só em ${VIG.mes}`,'Depois volta como era')}</div>
 </div><div>
  <h3>O que muda</h3>${N.length?`<table class="tb9t tg9 le9"><thead><tr><th>Militar</th><th>Ciclo</th><th>Canga</th></tr></thead><tbody>${N.map(n=>{const a=futC(n),b={...a,...S[n]},d=(p,q)=>p===q?`<span class="nt9">${p}</span>`:`<span class="nt9">${p} →</span> <b>${q}</b>`;return `<tr><td data-l="Militar"><b>${n===CC.x&&mil?'Você':sob(n)}</b></td><td data-l="Ciclo">${d(cicT9(a),cicT9(b))}</td><td data-l="Canga">${d(a.cg?sob(a.cg):'Sem canga',b.cg?sob(b.cg):'Sem canga')}</td></tr>`}).join('')}</tbody></table>`:'<p class="nd8d">Nada muda com essa escolha.</p>'}
  ${N.length?`<h3>O que o app conferiu</h3>${chk8d(confC(o))}`:''}
  <h3><label for="mc21">${mil?'Mensagem':'Motivo'} (opcional)</label></h3><textarea class="tx8d" id="mc21" placeholder="${mil?'Ex.: faço faculdade na segunda quinzena':'Ex.: pedido do militar'}">${esc(CC.mo)}</textarea>
  <p class="nd8d">Vale a partir de ${VIG.mes}${fase(VIG.y,VIG.m)==='rasc'?', que ainda está em rascunho':''}.${mil?` ${CC.y?sob(CC.y)+' precisa aceitar':'O colega precisa aceitar'}, e depois o escalante decide. Prazo: ${VIG.pz}. Antes disso, use a permuta de plantão.`:` Dá para mudar até ${VIG.ate} ou até a escala ser divulgada.${N.some(n=>S[n].c!==futC(n).c||S[n].sem!==futC(n).sem)&&fase(VIG.y,VIG.m)==='rasc'?` A escala de ${VIG.mes} precisa ser refeita, só nos plantões de quem mudou.`:''} Os militares são avisados.`}</p>
 </div></div>
 <div class="rg9"><button class="btn br" data-x="ccok" ${N.length?'':'disabled'}>${mil?CC.y?'Pedir a '+sob(CC.y):'Pedir':'Salvar'}</button><button class="btn" ${CC.vt?`data-x="${CC.vt}"`:'data-fecha="1"'}>Cancelar</button></div>`);
 $('#gav').scrollTop=y0;if(foco)setTimeout(()=>{const b=document.querySelector(`#gav [data-x="${foco}"]`);b&&b.focus({preventScroll:true})},80)}
/* a página repassa em x(); salvar(op, motivo) é dela */
function cicX(k,v,salvar){if(k==='cct'){escC(v);const b=document.querySelector(`#gav [data-x="cct:${v}"]`);b&&b.focus()}else if(k==='ccy'){CC.y=v;desenhaC('ccy:'+v)}else if(k==='ccs'){CC.sem=v;desenhaC('ccs:'+v)}else if(k==='ccd'){CC.dur=v;desenhaC('ccd:'+v)}
 else if(k==='ccok'){const i=$('#mc21');salvar({t:CC.t,x:CC.x,y:CC.y,sem:CC.sem,dur:CC.dur},i?i.value.trim():'')}else return 0;return 1}
/* ---------- desfazer, recomeçar e telas abertas ao mesmo tempo ---------- */
/* CS.nv = militares cadastrados nesta aba */
function sincC(){for(let i=MILC.length;i--;)if(MILC[i].nv)MILC.splice(i,1);MILC.unshift(...(CS.nv||[]))}
sincC();
{let ant=null;const m0=muda,b0=boot;
 muda=(fn,msg,undo=true)=>{const a=JSON.stringify(CS);m0(()=>{fn();sincC();if(JSON.stringify(CS)!==a)gravaC()},msg,undo);if(undo)ant=a};
 boot=t=>{let n=0;const d=t.desfez,nv=t.novo;
  t.desfez=()=>{if(ant&&ant!==JSON.stringify(CS)){CS=JSON.parse(ant);sincC();gravaC();render()}ant=null;d&&d()};
  t.novo=()=>{if(n++){CS={a:{},h:[],pd:[],sg:[],rf:{}};sincC();gravaC()}return nv()};b0(t)};
 /* a ficha abre por cima de outra tela: a de baixo acompanha o que mudou */
 addEventListener('storage',e=>{if(e.key==='cic'){CS=leC();sincC();render()}})}
/* ficha (11) do militar tocado */
const poeFicha=n=>{try{sessionStorage.setItem('ficha',n)}catch(e){}};
