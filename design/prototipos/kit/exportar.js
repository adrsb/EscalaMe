/* Exportar do Operacional (05): gaveta com período e filtros da tela, formato, prévia do arquivo e versões (Adrian, 22/12). Depois de historico.js.
   UI.xp = {f: formato, o: opções ligadas, pg: página da prévia}; o que foi baixado fica em E.s.ex: [quando, período de, até, arquivo, por quê] */
{
const FM={of:['Documento oficial','PDF, uma folha por dia'],gr:['Grade do período','PDF para o mural'],xl:['Planilha','Conferir e somar horas'],cs:['CSV','Análise de dados']},EXT={of:'PDF',gr:'PDF',xl:'planilha',cs:'CSV'};
const CO={op:'Operacional',sob:'Sobreaviso',qh:'Quarto de horas'},EU='Cap Ferreira',PG=16;
/* opção: [nome, apoio, formatos em que existe] */
const OP={mat:['Matrícula','','of xl cs'],mu:['Marcar as mudanças','Quem entrou depois da divulgação','of gr'],as:['Assinatura do escalante','','of gr'],ho:['Horas no mês','','xl cs'],cod:['Trocar nomes por códigos','Para análise fora da unidade','xl cs']};
const F=id=>E.F[id]||[],tem=k=>!F('xc').length||F('xc').includes(k),cabeV=v=>(!F('xg').length||F('xg').includes(v[0]))&&(!F('xu').length||F('xu').includes(v[1])),liga=k=>UI.xp.o[k]&&OP[k][2].includes(UI.xp.f);
const nh=n=>[...n].reduce((a,c)=>(a*31+c.charCodeAt(0))%89991,7),matr=n=>{const h=String(100000+nh(n)*9%899999);return `1${h.slice(0,3)}.${h.slice(3)}`},quem=n=>!n?'vaga aberta':liga('cod')?`M-${p2(nh(n)%100)}${p2(Math.floor(nh(n)/100)%100)}`:n,cv=n=>n.replace(' BM','');
const lst=L=>L.length>1?L.slice(0,-1).join(', ')+' e '+L[L.length-1]:L[0]||'';
const g9=t=>t.replace('-','‑'),hm=t=>{t=Math.round(t)%1440;return `${p2(Math.floor(t/60))}:${p2(t%60)}`};
/* ciclo do dia: rascunho, prévia ou divulgado, e a versão do PDF (cada mudança gera outra) */
function etp(y,m,c){const f=fase(y,m),e=E.s.et[`${y}-${m}-${c}`]||0;return f==='nao'?'':f==='fech'||f==='atual'&&!c||e>1?'divulgado':e?'em prévia':'em rascunho'}
function ciclos(D){const L=[];D.forEach(x=>{const c=cic9(x[0],x[1]).findIndex(z=>x[2]>=z[0]&&x[2]<=z[1]),k=`${x[0]}-${x[1]}-${c}`;if(!L.some(z=>z.k===k)){const C=cic9(x[0],x[1]);L.push({k,x,c,nm:C.length>1?`Ciclo ${c+1} de ${MES9[x[1]].toLowerCase()}`:MES9[x[1]],a:C[c][0],b:C[c][1],e:etp(x[0],x[1],c)})}});return L}
const mudC=z=>{const L=[];for(let d=z.a;d<=z.b;d++)L.push(...mudou9([z.x[0],z.x[1],d]));return L.sort((p,q)=>p.q.localeCompare(q.q))};
/* linhas de um dia, já filtradas: [escala, guarnição ou turno, função ou horário, militar, mudou] */
function linD(x){const O=ocup(...x),L=[],mi=n=>!E.mi||n===E.mi,semV=!F('xg').length&&!F('xu').length;
 if(tem('op'))VAG.forEach((v,i)=>{if(cabeV(v)&&mi(O[i]))L.push(['op',v[0],v[1],O[i],O[i]&&notaVaga(...x,i)])});
 if(tem('sob')&&semV)sobre(...x).forEach(n=>{if(mi(n))L.push(['sob','Sobreaviso','Em casa',n,''])});
 if(tem('qh')){const Q=O.filter(Boolean),q=960/Q.length,r=480/Q.length,ok=n=>mi(n)&&cabeV(VAG[O.indexOf(n)]);Q.forEach((n,i)=>{if(ok(n))L.push(['qh','Diurno',`${hm(480+i*q)} às ${hm(480+(i+1)*q)}`,n,''])});Q.slice().reverse().forEach((n,i)=>{if(ok(n))L.push(['qh','Noturno',`${hm(i*r)} às ${hm((i+1)*r)}`,n,''])})}
 return L}
const filtrado=()=>['xc','xg','xu'].some(k=>F(k).length)||!!E.mi;
function dados(){const [a,b]=per9(),D=[];for(let d=a;d<=b;d=soma9(d,1)){const x=px9(d);if(gera9(x))D.push(x)}
 const N=D.map(x=>linD(x).length),t=N.reduce((s,n)=>s+n,0),f=UI.xp.f,ab=Object.keys(CO).filter(tem).length+(UI.xp.o.ho?1:0);
 return {D,N,t,C:ciclos(D),V:D.filter(x=>furo(...x)),tam:k=>k==='of'?pl(D.length,'página','páginas'):k==='gr'?pl(Math.ceil(D.length/PG),'página','páginas'):k==='xl'?pl(ab,'aba','abas'):pl(t,'linha','linhas'),pgs:f==='of'?D.length:f==='gr'?Math.ceil(D.length/PG):1}}
/* ---------- prévia: o próprio conteúdo do arquivo ---------- */
const marca=x=>{const z=ciclos([x])[0];return z.e==='divulgado'?'':`<i class="ma20" aria-hidden="true">${z.e==='em prévia'?'PRÉVIA':'RASCUNHO'}</i>`};
function folha(x){const z=ciclos([x])[0],L=linD(x),v=mudC(z).length+1,of=ofi9(x),gr=l=>l[0]==='sob'?'Sobreaviso':/Guarita|Rádio/.test(l[1])?'Guarita e rádio':g9(l[1]),R=[...(filtrado()?[]:[['Comando do dia','Oficial de dia',of[0]],...(of[2]?[['Comando do dia','Adjunto do oficial',of[2]]]:[])]),...L.filter(l=>l[0]!=='qh').map(l=>[gr(l),l[2],l[3],l[4]])];
 const M=L.filter(l=>l[4]&&l[0]==='op'),qh=L.filter(l=>l[0]==='qh');
 return `<div class="fo20">${marca(x)}<h4>CORPO DE BOMBEIROS MILITAR · 1º GBM</h4><p class="ce">Escala de serviço de ${DL9[wd9(x)]}, ${dm(x[1],x[2])}/${x[0]}, 08:00 às 08:00 · ${filtrado()?'extrato':z.e==='divulgado'?`versão ${v}`:z.e}</p>
 ${R.length?`<table><tr><th>Guarnição</th><th>Função</th><th>Militar</th>${liga('mat')?'<th>Matrícula</th>':''}</tr>${R.map((l,i)=>{const n=!i||R[i-1][0]!==l[0];return `<tr class="${l[3]&&liga('mu')?'re':''} ${n?'pr':''}"><td>${n?`<b>${l[0]}</b>`:''}</td><td>${l[1]}</td><td class="${l[2]?'':'va'}">${quem(l[2])}</td>${liga('mat')?`<td>${l[2]?matr(l[2]):''}</td>`:''}</tr>`}).join('')}</table>`:''}
 ${qh.length?`<h5>Quarto de horas</h5><div class="qh20">${['Diurno','Noturno'].map(t=>`<div><b>${t}</b>${qh.filter(l=>l[1]===t).map(l=>`<span>${l[2]}<em>${cv(quem(l[3]))}</em></span>`).join('')}</div>`).join('')}</div>`:''}
 ${M.length&&liga('mu')?`<p><b>Mudanças:</b> ${M.map(l=>`${cv(l[3])}, ${l[4]}`).join('; ')}.</p>`:''}
 ${!L.length?'<p class="ce">Nada neste dia com esses filtros.</p>':''}
 <div class="ro20"><span>Gerado pelo EscalaMe em 01/12/2026, 09:00${filtrado()?'':`<br>Visto do comandante: ${fase(x[0],x[1])==='fech'?'Maj BM Andrade':'aguardando'}`}</span>${liga('as')?'<span class="as20">Cap BM Ferreira<br>Escalante</span>':''}</div></div>`}
function grade(D){return `<div class="fo20 la20">${marca(D[0])||marca(D[D.length-1])}<h4>1º GBM · Escala operacional, ${dm(D[0][1],D[0][2])} a ${dm(D[D.length-1][1],D[D.length-1][2])}</h4><div class="ro9x"><table><tr><th>Função</th>${D.map(x=>`<th>${p2(x[2])}<small>${DS9[wd9(x)]}</small></th>`).join('')}</tr>${VAG.map((v,i)=>!cabeV(v)?'':`<tr><td>${v[1]}</td>${D.map(x=>{const n=ocup(...x)[i],s=E.mi&&n!==E.mi;return `<td class="${n?'':'va'} ${n&&!s&&liga('mu')&&notaVaga(...x,i)?'re':''}">${s?'':n?sob(n):'aberta'}</td>`}).join('')}</tr>`).join('')}</table></div>${liga('as')?'<div class="ro20"><span></span><span class="as20">Cap BM Ferreira<br>Escalante</span></div>':''}</div>`}
const abas=()=>[...Object.keys(CO).filter(tem),...(liga('ho')?['h']:[])],xl=()=>UI.xp.f==='xl',hoC=()=>liga('ho')&&!xl();
const COL=()=>['Data',...(xl()?[]:['Escala']),'Guarnição','Função ou horário','Militar',...(liga('mat')&&!liga('cod')?['Matrícula']:[]),...(hoC()?['Horas no mês']:[])];
const lin=(x,l)=>[`${p2(x[2])}/${p2(x[1]+1)}/${x[0]}`,...(xl()?[]:[CO[l[0]]]),l[1]==='Sobreaviso'?'':g9(l[1]),l[2],quem(l[3]),...(liga('mat')&&!liga('cod')?[l[3]?matr(l[3]):'']:[]),...(hoC()?[l[3]?HRM(x[0],x[1],l[3])??'':'']:[])];
/* [títulos, linhas da amostra, total]; na planilha, só a aba aberta */
function amostra(d,n){const ab=xl()?UI.xp.ab:'';if(ab==='h'){const H={};d.D.forEach(x=>linD(x).forEach(l=>{if(l[3])H[l[3]]=x}));const R=Object.entries(H).map(([m,x])=>[quem(m),`${MES9[x[1]]} de ${x[0]}`,HRM(x[0],x[1],m)??'']);return [['Militar','Mês','Horas no mês'],R.slice(0,n),R.length]}
 const R=[];let t=0;d.D.forEach(x=>linD(x).forEach(l=>{if(ab&&l[0]!==ab)return;if(t++<n)R.push(lin(x,l))}));return [COL(),R,t]}
function previa(d){const {f,pg}=UI.xp;if(f==='of')return folha(d.D[pg]);if(f==='gr')return grade(d.D.slice(pg*PG,pg*PG+PG));
 const A=abas();if(!A.includes(UI.xp.ab))UI.xp.ab=A[0];const [H,R,t]=amostra(d,10),ab=xl()&&A.length>1?`<div class="chps">${A.map(k=>bchip(k==='h'?'Horas':CO[k],'xa:'+k,UI.xp.ab===k)).join('')}</div>`:'';if(!R.length)return ab+'<p class="nd8d">Nada neste período com esses filtros.</p>';
 return ab+(xl()?`<div class="pl20"><table><tr>${H.map(h=>`<th>${h}</th>`).join('')}</tr>${R.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`:`<pre class="cs20">${[H,...R].map(r=>r.map(c=>String(c).replace('‑','-')).join(';')).join('\n')}</pre>`)+(t>R.length?`<p class="nd8d">E mais ${pl(t-R.length,'linha','linhas')}.</p>`:'')}
/* ---------- versões e exportações do período ---------- */
function versoes(d){const [a,b]=per9(),L=E.s.ex.filter(z=>z[1]<=b&&z[2]>=a).map(z=>({q:z[0],a:z[1],b:z[2],n:z[3],p:z[4],por:EU}));
 d.C.filter(z=>z.e==='divulgado').forEach(z=>{const [y,m]=z.x,ant=m?`${y}-${p2(m)}`:`${y-1}-12`,et=E.s.et[`${y}-${m}-${z.c}`]>1,M=mudC(z),r={a:iso(y,m,z.a),b:iso(y,m,z.b),por:'Automático'};
  [{q:et?'2026-12-01 09:00':`${ant}-15 10:12`,p:'Divulgação'},...M.map(u=>({q:u.q,p:`${u.n?sob(u.n)+' ':''}${min1(u.tx)}`}))].forEach((v,i)=>L.push({...r,...v,n:`Documento oficial, versão ${i+1}`,at:i===M.length,o:i}))});
 [['2026-11-20 09:12','2026-11-01','2026-11-30','Planilha','Baixado'],['2026-11-03 14:30','2026-10-01','2026-10-31','CSV, nomes por códigos','Baixado']].filter(z=>z[1]<=b&&z[2]>=a).forEach(z=>L.push({q:z[0],a:z[1],b:z[2],n:z[3],p:z[4],por:EU}));
 return L.sort((x,y)=>y.q.localeCompare(x.q)||(y.o||0)-(x.o||0))}
const qdT=q=>`${q.slice(8,10)}/${q.slice(5,7)}${q.slice(0,4)==='2026'?'':'/'+q.slice(0,4)}`;
function tabV(d){const V=versoes(d),L=V.slice(0,UI.xp.tv?99:5);return `<h3>Versões e exportações deste período</h3>${L.length?`<table class="tb9t tg9 vx20"><thead><tr><th>Quando</th><th>Arquivo</th><th>Período</th><th>Motivo</th><th>Feito por</th><th></th></tr></thead><tbody>${L.map(z=>`<tr><td data-l="Quando"><b>${qdT(z.q)}</b> <span class="nt9">${z.q.slice(11)}</span></td><td data-l="Arquivo">${z.n}${z.at?' <span class="si9 ok"><i></i>Atual</span>':''}</td><td data-l="Período">${z.a===z.b?qdT(z.a):`${qdT(z.a)} a ${qdT(z.b)}`}</td><td data-l="Motivo">${z.p}</td><td data-l="Feito por">${z.por}</td><td><button class="btn pq" data-x="xr:${z.n}">Baixar</button></td></tr>`).join('')}</tbody></table>${V.length>L.length?`<button class="lp9" style="align-self:flex-start" data-x="xt">Ver mais ${V.length-L.length}</button>`:''}`:'<p class="nd8d">Nenhuma ainda. O documento oficial é gerado sozinho na divulgação e a cada mudança.</p>'}`}
function html(){const d=dados(),{f,o}=UI.xp,P=UI.xp.pg=Math.min(UI.xp.pg,Math.max(0,d.pgs-1)),vg=(j,id)=>[...new Set(VAG.map(v=>v[j]))].map(v=>[v,g9(v),VAG.filter(z=>z[j]===v).length]),Q=[...new Set([...EQ.flat(),...OFD])];
 const fi=(f==='gr'?'':filtro9('xc','Conteúdo',Object.entries(CO).map(([k,t])=>[k,t,'']).map(z=>[z[0],z[1],' ']),'marcados'))+filtro9('xg','Guarnição',vg(0),'marcadas')+filtro9('xu','Função',vg(1),'marcadas')+busca9(Q.map(n=>[n,(i=>i<0?'Oficial de dia':VAG[i][1])(EQ.reduce((r,z)=>r<0?z.indexOf(n):r,-1))]));
 const topo=`${cab(d.D.length?`${FM[f][0]}, ${d.tam(f)}`:'Nada para exportar','Exportar')}${barra9(nav9(),[['',fi]])}`;
 if(!d.D.length)return `${topo}<p class="nd8d">A escala deste período ainda não foi gerada.</p>`;
 const ra=d.C.filter(z=>z.e!=='divulgado'),av=[];
 if(d.V.length&&tem('op'))av.push(['cr',`<b>${pl(d.V.length,'dia sai','dias saem')} com vaga aberta:</b> ${d.V.length>8?d.V.slice(0,8).map(x=>dm(x[1],x[2])).join(', ')+' e outros':lst(d.V.map(x=>dm(x[1],x[2])))}.`]);
 if(ra.length)av.push(['',f==='xl'||f==='cs'?`<b>${lst(ra.map(z=>z.nm))} ainda não ${ra.length>1?'foram divulgados':'foi divulgado'}</b> e pode mudar.`:`<b>${lst(ra.map(z=>z.nm))}</b> ${ra.length>1?'saem':'sai'} com marca d’água, porque ainda não ${ra.length>1?'foram divulgados':'foi divulgado'}.`]);
 if(f==='of'&&filtrado())av.push(['','<b>Com filtro, sai como extrato,</b> sem versão nem visto do comandante.']);
 const C1=d.C.length===1&&d.C[0],inf=[['Período',(([a,b])=>a===b?qdT(a):`${qdT(a)} a ${qdT(b)}`)(per9())],['Tamanho',f==='xl'?`${d.tam('xl')}, ${pl(d.t,'linha','linhas')}`:d.tam(f)],['Situação',C1?mai1(C1.e):d.C.length>3?`${d.C.length-ra.length} de ${d.C.length} ciclos divulgados`:d.C.map(z=>`${z.nm}: ${z.e}`).join('<br>')],...(f==='of'&&C1&&C1.e==='divulgado'&&!filtrado()?[['Versão',`${mudC(C1).length+1}`]]:[])];
 return `${topo}
 <div class="fm20" role="radiogroup" aria-label="Formato">${Object.entries(FM).map(([k,[t,s]])=>`<button role="radio" aria-checked="${f===k}" data-x="xf:${k}"><b>${t}</b><small>${s}</small><span>${d.tam(k)}</span></button>`).join('')}</div>
 <div class="ex20 ${f==='gr'||f==='xl'?'in20x':''}"><div><div class="pv20"><h3>Prévia</h3>${d.pgs>1?`<span><button class="bt" data-x="xp:-1" aria-label="Página anterior" ${P?'':'disabled'}>${ic('esq','s')}</button>${P+1} de ${d.pgs}<button class="bt" data-x="xp:1" aria-label="Próxima página" ${P<d.pgs-1?'':'disabled'}>${ic('seta','s')}</button></span>`:''}</div>${previa(d)}</div>
 <div><div><h3>O arquivo</h3><dl class="dl8d">${inf.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>${av.map(([c,t])=>`<div class="av8d ${c}">${ic('alerta')}<span>${t}</span></div>`).join('')}
 </div><div><h3>Opções</h3>${Object.entries(OP).filter(([,z])=>z[2].includes(f)).map(([k,[t,s]])=>`<div class="to20"><span>${t}${s?`<small>${s}</small>`:''}</span>${tg('xo:'+k,o[k],t)}</div>`).join('')}</div></div></div>
 <div class="vs20">${tabV(d)}</div>
 <div class="rg9"><button class="btn br" data-x="xb">${ic('down','s')}Baixar ${EXT[f]}</button>${f==='of'||f==='gr'?`<button class="btn" data-x="xw">${ic('wa','s')}Mandar no grupo</button>`:''}</div>`}
window.exp9=()=>{UI.xp={f:'of',o:{mat:1,mu:1,as:1,ho:1,cod:0},pg:0,tv:0};abreFiltro9(html);const h=per9();if(HOJE9>=h[0]&&HOJE9<=h[1]){UI.xp.pg=Math.max(0,(Date.parse(HOJE9)-Date.parse(h[0]))/864e5);render()}};
const reg=por=>{const [a,b]=per9(),f=UI.xp.f;E.s.ex.push(['2026-12-01 09:00',a,b,f==='of'?filtrado()?'Extrato do documento oficial':'Documento oficial':FM[f][0]+(liga('cod')?', nomes por códigos':''),por]);guarda05(E.s);render()};
window.expX=(k,v)=>{if(!['xf','xa','xo','xp','xb','xw','xr','xt'].includes(k))return 0;const X=UI.xp;
 if(k==='xf'){X.f=v;X.pg=0;render();$(`[data-x="xf:${v}"]`).focus()}
 if(k==='xo'){X.o[v]=X.o[v]?0:1;render();$(`[data-x="xo:${v}"]`).focus()}
 if(k==='xp'){X.pg+=+v;render();const b=$(`[data-x="xp:${v}"]`);b&&b.focus()}
 if(k==='xa'){X.ab=v;render();$(`[data-x="xa:${v}"]`).focus()}
 if(k==='xt'){X.tv=1;render()}
 if(k==='xb'){reg('Baixado');toast(`${mai1(EXT[X.f])} de ${nomePer9()[1]}: exportação registrada.`,false)}
 if(k==='xw'){reg('Enviado ao grupo');toast('WhatsApp aberto. Escolha o grupo da escala.',false)}
 if(k==='xr')toast(`${v}: baixado de novo.`,false);return 1};
}
