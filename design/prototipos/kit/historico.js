/* Histórico do Operacional (05): gaveta com uma tabela de quem mudou o quê, sem sair da tela (Adrian, 22/12). Depois de plantao.js, decisao.js e filtro.js.
   O topo é o mesmo período e os mesmos filtros da tela. Enquanto a gaveta está aberta, filtro.js trabalha sobre o estado dela;
   ao fechar, a página volta com o período e os filtros que tinha (UI.hx guarda o que é da página) */
{
const TP={tr:'Troca',co:'Correção',di:'Escala'},EU='Cap BM Ferreira',SIS='Sistema',TODOS=[...new Set([...EQ.flat(),...OFD])],cp=t=>t.charAt(0).toUpperCase()+t.slice(1);
/* '01/12 09:00' do protótipo para data que ordena */
const qd=(w,y=2026)=>`${y}-${w.slice(3,5)}-${w.slice(0,2)} ${w.slice(6)}`;
/* o que mudou em um plantão: {q: quando, t: tipo, a e b: primeiro e último dia a que se refere, n: militar, i: vaga, tx, mo: motivo, por} */
function doDia(x){const k=iso(...x),L=[];if(!gera9(x))return L;const O=ocup(...x),MA=MAN[k]||{},H=E.s.h.filter(h=>h[0]===k),vaga=n=>{const i=O.indexOf(n);return i>=0?i:VAG.findIndex((_,j)=>MA[j]&&MA[j][1]===n)};
 H.forEach(h=>{const [t,m]=h[2].split('. Motivo: '),n=TODOS.filter(z=>t.startsWith(sob(z)+' ')).sort((a,b)=>sob(b).length-sob(a).length)[0],r=n?t.slice(sob(n).length+1):t,tr=/^no lugar de|^saiu do plantão/.test(r);
  L.push({q:qd(h[1]),t:tr?'tr':'co',a:k,b:k,n,i:n?vaga(n):-1,tx:cp(r.replace(/^no lugar/,'entrou no lugar')),mo:m||'',por:EU})});
 VAG.forEach((v,i)=>{const n=O[i],t=n&&notaVaga(...x,i);if(!t||L.some(z=>z.n===n))return;const [a,m]=t.split(', '),au=/antiguidade/.test(t);
  L.push({q:qd('01/12 09:00'),t:'tr',a:k,b:k,n,i,tx:au?`Passou a ${min1(v[1])}`:cp(a.replace(/^no lugar/,'entrou no lugar')),mo:au?'Função por antiguidade':cp(m||''),por:au?SIS:EU})});
 return L}
/* prévia, rascunho e divulgação de cada ciclo */
function doMes(y,m){const C=cic9(y,m),f=fase(y,m),nm=c=>C.length>1?`Ciclo ${c+1} de ${MES9[m].toLowerCase()}`:cp(MES9[m]),L=[],p=(c,q,tx,por=EU)=>L.push({q,t:'di',a:iso(y,m,C[c][0]),b:iso(y,m,C[c][1]),i:-1,tx:`${nm(c)} ${tx}`,mo:'',por});
 if(f==='nao')return L;C.forEach((_,c)=>{const e=E.s.et[`${y}-${m}-${c}`]||0,ant=m?[y,m]:[y-1,12],d=(n,h)=>`${ant[0]}-${p2(ant[1])}-${p2(n)} ${h}`;
  if(f==='fech'||f==='atual'&&!c){p(c,d(12,'09:30'),'gerado, em rascunho');p(c,d(15,'10:12'),'divulgado')}
  else{p(c,d(f==='atual'?28:30,f==='atual'?'14:05':'18:20'),'gerado, em rascunho')}
  if(e>0)p(c,qd('01/12 09:00'),'com prévia enviada');if(e>1)p(c,qd('01/12 09:00'),'divulgado')});return L}
function linhas(){const [a,b]=per9(),L=[],M=new Set();for(let d=a;d<=b;d=soma9(d,1)){L.push(...doDia(px9(d)));M.add(d.slice(0,7))}
 M.forEach(k=>L.push(...doMes(+k.slice(0,4),+k.slice(5)-1).filter(z=>z.a<=b&&z.b>=a)));return L}
const F=id=>E.F[id]||[],cabe=(z,s)=>[['ht',z.t],['hg',z.i<0?'':VAG[z.i][0]],['hu',z.i<0?'':VAG[z.i][1]],['hp',z.por]].every(([id,v])=>id===s||!F(id).length||F(id).includes(v))&&(!E.mi||z.n===E.mi);
const qdT=q=>`${q.slice(8,10)}/${q.slice(5,7)}${q.slice(0,4)==='2026'?'':'/'+q.slice(0,4)}`,OR={q:z=>z.q,a:z=>z.a,n:z=>z.n?semAcento(sob(z.n)):'zzz',por:z=>z.por};
function html(){const T=linhas(),[c,s]=UI.ho,L=T.filter(z=>cabe(z)).map((z,j)=>[z,j]).sort(([x,i],[y,j])=>OR[c](x).localeCompare(OR[c](y))*s||(c==='q'?0:y.q.localeCompare(x.q))||i-j).map(z=>z[0]);
 const op=(id,V,f)=>V.map(([v,t])=>[v,t,T.filter(z=>cabe(z,id)&&f(z)===v).length]),vg=j=>[...new Set(VAG.map(v=>v[j]))].map(v=>[v,v.replace('-','‑')]);
 const fi=filtro9('ht','Tipo',op('ht',Object.entries(TP),z=>z.t))+filtro9('hg','Guarnição',op('hg',vg(0),z=>z.i<0?'':VAG[z.i][0]),'marcadas')+filtro9('hu','Função',op('hu',vg(1),z=>z.i<0?'':VAG[z.i][1]),'marcadas')+filtro9('hp','Feito por',op('hp',[[EU,EU.replace(' BM','')],[SIS,SIS]],z=>z.por))+busca9(TODOS.map(n=>[n,(i=>i<0?'Oficial de dia':VAG[i][1])(EQ.reduce((r,Q)=>r<0?Q.indexOf(n):r,-1))]));
 const th=(k,t)=>`<th${c===k?` aria-sort="${s>0?'ascending':'descending'}"`:''}><button data-x="ho:${k}">${t}${c===k?ic(s>0?'cima':'baixo','s'):''}</button></th>`,vz='<span class="nt9">–</span>';
 const lin=z=>{const x=px9(z.a),u=z.a===z.b;return `<tr><td data-l="Quando"><b>${qdT(z.q)}</b><small>${z.q.slice(11)}</small></td><td data-l="Tipo">${TP[z.t]}</td><td data-l="Plantão">${u?`<button class="lk9h" data-x="dia:${z.a}" title="Abrir este dia">${qdT(z.a)}<small>${DL9[wd9(x)]}</small></button>`:`${dm9(z.a)} a ${dm9(z.b)}`}</td><td data-l="Militar">${z.n?`<b>${sob(z.n)}</b> <span class="nt9">${psN9(z.n)}</span>${z.i<0?'':`<small>${VAG[z.i][1]}, ${VAG[z.i][0].replace('-','‑')}</small>`}`:vz}</td><td data-l="Mudança">${z.tx}</td><td data-l="Motivo">${z.mo||vz}</td><td data-l="Feito por">${z.por.replace(' BM','')}</td></tr>`};
 return `${cab(pl(L.length,'mudança','mudanças')+' '+nomePer9().join(' '),'Histórico')}${barra9(nav9(),[['',fi]])}
 ${L.length?`<table class="tb9t hs9"><thead><tr>${th('q','Quando')}<th>Tipo</th>${th('a','Plantão')}${th('n','Militar')}<th>Mudança</th><th>Motivo</th>${th('por','Feito por')}</tr></thead><tbody>${L.map(lin).join('')}</tbody></table>`:`<p class="nd8d">${T.length?'Nenhuma mudança com esses filtros.':'Nenhuma mudança neste período.'}</p>`}`}
const pagina=render,fecha0=fecha,desenha=()=>{const g=$('#gav'),y=g.scrollTop;g.innerHTML=html();g.scrollTop=y};
render=()=>UI.hx?desenha():pagina();
fecha=()=>{if(UI.hx){const {F,mi,...u}=UI.hx;UI.hx=null;E.F=F;E.mi=mi;Object.assign(UI,u)}fecha0()};
window.hist9=()=>{UI.hx={F:E.F,mi:E.mi,pr9:UI.pr9,dd9:UI.dd9,fm9:UI.fm9,mudouPer:UI.mudouPer};Object.assign(UI,{pr9:{...UI.pr9},dd9:'',fm9:false,mudouPer:null,ho:['q',-1]});E.F={};E.mi='';abre8d(html())};
window.histX=(k,v)=>{if(!UI.hx||k!=='ho')return 0;UI.ho=[v,UI.ho[0]===v?-UI.ho[1]:v==='q'||v==='a'?-1:1];desenha();$(`[data-x="ho:${v}"]`).focus();return 1};
/* Esc fecha primeiro a lista do filtro ou da busca, depois a gaveta */
addEventListener('keydown',e=>{if(e.key!=='Escape'||!UI.hx)return;const b=$('#gav .ml9');if(UI.dd9){const d=UI.dd9;UI.dd9='';desenha();$(`[data-x="dd9:${d}"]`).focus()}else if(b&&!b.hidden)b.hidden=true;else return;e.stopPropagation()},true);
}
