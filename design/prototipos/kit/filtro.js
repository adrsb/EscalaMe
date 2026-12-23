/* Filtros do guia de design (docs/design.md): colunas iguais, nome à esquerda, opção marcada e seta à direita.
   A página guarda o que está marcado em E.F = {id:[chaves]} e o militar escolhido em E.mi, e repassa em x(): if(filtroX(k,v))return */
const semAcento=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
/* ops: [chave, nome, quantidade] */
function filtro9(id,nome,ops,plural){const s=E.F[id]||[],ab=UI.dd9===id,l=ops.filter(o=>s.includes(o[0]));
 return `<div class="dd9 ${ab?'ab':''} ${s.length?'on':''}"><button class="dt9" data-x="dd9:${id}" aria-expanded="${ab}" aria-haspopup="true">${nome}${!l.length?'':`<small>${l.length===1?l[0][1]:`${l.length} ${plural||'marcados'}`}</small>`}${ic('baixo','s')}</button>${ab?`<div class="pp9" role="group" aria-label="${nome}">${ops.map(([k,t,n])=>`<button class="op9 ${n?'':'z9'}" data-x="fv9:${id}:${k}" role="checkbox" aria-checked="${s.includes(k)}"><i class="cb9"></i>${t}<small>${n}</small></button>`).join('')}</div>`:''}</div>`}
/* nomes: [nome completo, texto de apoio] */
let NOMES9=[];
function busca9(nomes){NOMES9=nomes;return `<div class="ms9 ${E.mi?'on':''}">${ic('busca','s')}<input id="mi9" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="ml9" placeholder="Buscar militar" aria-label="Buscar militar: digite o nome" value="${E.mi?E.mi.replace(' BM',''):''}">${E.mi?`<button class="xm9" data-x="mi9:" aria-label="Tirar ${sob(E.mi)} do filtro">${ic('x','s')}</button>`:''}<div class="ml9" id="ml9" role="listbox" hidden></div></div>`}
const nFiltros9=()=>Object.values(E.F).filter(a=>a.length).length+(E.mi?1:0);
/* cartão inteiro: linha de período (topo) e uma linha por assunto, [rótulo, filtros]; com uma linha só, o rótulo fica vazio; no celular as linhas recolhem no botão Filtros */
const barra9=(topo,linhas)=>{const n=nFiltros9();return `<div class="c tb9 ${UI.fm9?'fm':''}" role="region" aria-label="Período e filtros"><div class="nv9">${topo}</div><div class="fb9"><button class="btn" data-x="fm9" aria-expanded="${!!UI.fm9}">${ic('filtro','s')}Filtros${n?` · ${n}`:''}</button></div>${linhas.map(([r,c])=>`<div class="fr9 ${r?'':'sr9'}" role="group" aria-label="${r||'Filtros'}">${r?`<span class="rl9">${r}</span>`:''}${c}</div>`).join('')}</div>`};
const limpar9=()=>nFiltros9()?'<button class="lp9" data-x="lp9">Limpar filtros</button>':'';
/* período, igual ao da Escala geral: setas, mês, ano, Hoje e Semana · Ciclo · Mês · Ano. Fica em UI.pr9; datas são textos aaaa-mm-dd.
   Com UI.comDia entra antes o período Dia (Operacional, 05), guardado em UI.pr9.d */
const MES9=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'],HOJE9='2026-12-01';
const iso9=(y,m,d)=>new Date(Date.UTC(y,m,d)).toISOString().slice(0,10),soma9=(i,n)=>new Date(Date.parse(i)+n*864e5).toISOString().slice(0,10),dm9=i=>i.slice(8)+'/'+i.slice(5,7);
const seg9=i=>soma9(i,-((new Date(i).getUTCDay()+6)%7)),fim9=(y,m)=>+iso9(y,m+1,0).slice(8);
/* ciclos do mês no protótipo: dezembro, janeiro e fevereiro têm 2 */
const cic9=(y,m)=>{const t=y*12+m,n=fim9(y,m);return t===24323||t===24324?[[1,16],[16,n]]:t===24325?[[1,14],[15,n]]:[[1,n]]};
const hoje9=vw=>({vw,y:+HOJE9.slice(0,4),m:+HOJE9.slice(5,7)-1,ci:0,sw:seg9(HOJE9),d:HOJE9});UI.pr9=hoje9('mes');
/* [primeiro dia, último dia] do período */
function per9(){const {vw,y,m,ci,sw,d}=UI.pr9;if(vw==='dia')return [d,d];if(vw==='sem')return [sw,soma9(sw,6)];if(vw==='ano')return [y+'-01-01',y+'-12-31'];const c=vw==='cic'?cic9(y,m)[ci]:[1,fim9(y,m)];return [iso9(y,m,c[0]),iso9(y,m,c[1])]}
const nomePer9=()=>{const {vw,y,m,ci,d}=UI.pr9;return vw==='dia'?['em',dm9(d)]:vw==='sem'?['na','semana']:vw==='ano'?['em',String(y)]:vw==='cic'?['no',cic9(y,m).length>1?'ciclo '+(ci+1):'ciclo único']:['em',MES9[m].toLowerCase()]};
function nav9(){const p=UI.pr9,[a,b]=per9(),C=cic9(p.y,p.m),r={dia:['Dia anterior','Próximo dia'],sem:['Semana anterior','Próxima semana'],cic:['Ciclo anterior','Próximo ciclo'],mes:['Mês anterior','Próximo mês'],ano:['Ano anterior','Próximo ano']}[p.vw],op=(id,l,L,s)=>`<select id="${id}" aria-label="${l}">${L.map(([v,t])=>`<option value="${v}" ${String(v)===String(s)?'selected':''}>${t}</option>`).join('')}</select>`;
 return `<button class="bt" data-x="nv9:-1" aria-label="${r[0]}">${ic('esq','s')}</button>${p.vw==='dia'?`<b class="wk9">${['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'][new Date(p.d).getUTCDay()]}, ${dm9(p.d)}/${p.d.slice(0,4)}</b>`:p.vw==='sem'?`<b class="wk9">${dm9(a)} a ${dm9(b)}/${b.slice(0,4)}</b>`:(p.vw==='ano'?'':op('ms9','Mês',MES9.map((t,i)=>[i,t]),p.m))+op('an9','Ano',[2025,2026,2027].map(x=>[x,x]),p.y)+(p.vw==='cic'?op('ci9','Ciclo',C.map((c,i)=>[i,`${C.length>1?'Ciclo '+(i+1):'Ciclo único'} · ${dd(c[0])} a ${dd(c[1])}/${dd(p.m+1)}`]),p.ci):'')}<button class="bt" data-x="nv9:1" aria-label="${r[1]}">${ic('seta','s')}</button><button class="hj9" data-x="hj9">Hoje</button>${limpar9()}<span class="es"></span>${UI.soDia?'':seg('pv9',[...(UI.comDia?[['dia','Dia']]:[]),...(UI.semSem?[]:[['sem','Semana']]),...(C.length>1||p.vw==='cic'?[['cic','Ciclo']]:[]),['mes','Mês'],...(UI.semAno?[]:[['ano','Ano']])],p.vw)}`}
/* a página pode limpar o que depende do período em UI.mudouPer */
const trocaPer9=o=>{Object.assign(UI.pr9,o);const p=UI.pr9;p.ci=Math.min(p.ci,cic9(p.y,p.m).length-1);UI.dd9='';UI.mudouPer&&UI.mudouPer();render()};
/* o mês, o ciclo e a semana acompanham o dia, para sair do Dia sem perder o lugar */
const vaiDia9=d=>{d=d<'2025-01-01'?'2025-01-01':d>'2027-12-31'?'2027-12-31':d;const y=+d.slice(0,4),m=+d.slice(5,7)-1,n=+d.slice(8);trocaPer9({vw:'dia',d,y,m,sw:seg9(d),ci:Math.max(0,cic9(y,m).findIndex(c=>n>=c[0]&&n<=c[1]))})};
function anda9(n){const p=UI.pr9;if(p.vw==='dia')return vaiDia9(soma9(p.d,n));if(p.vw==='sem')return trocaPer9({sw:soma9(p.sw,7*n)});if(p.vw==='ano')return trocaPer9({y:Math.min(2027,Math.max(2025,p.y+n))});
 if(p.vw==='cic'&&cic9(p.y,p.m)[p.ci+n])return trocaPer9({ci:p.ci+n});
 const t=Math.min(24335,Math.max(24300,p.y*12+p.m+n)),y=Math.floor(t/12),m=t%12;if(t===p.y*12+p.m)return;trocaPer9({y,m,ci:n<0?cic9(y,m).length-1:0})}
document.addEventListener('change',e=>{const v=+e.target.value;if(e.target.id==='ms9')trocaPer9({m:v,ci:0});if(e.target.id==='an9')trocaPer9({y:v,ci:0});if(e.target.id==='ci9')trocaPer9({ci:v})});
/* cabeçalho que ordena: k = coluna, o = [coluna, sentido], x = ação da página */
const th9=(k,t,o,x)=>`<th ${o[0]===k?`aria-sort="${o[1]>0?'ascending':'descending'}"`:''}><button data-x="${x}:${k}" title="Ordenar por ${t.toLowerCase()}">${t}${o[0]===k?(o[1]>0?' ↑':' ↓'):''}</button></th>`;
/* card de resumo principal, o mesmo desenho do Dias completos: anel, título com destaque, apoio e blocos à direita */
const resumo9=(anelH,tit,dest,apoio,acao,blocos)=>`<section class="rs9 entra" aria-label="Resumo"><div class="an9">${anelH}</div><div class="ti9"><h2>${tit} <span>${dest}</span></h2><p>${apoio}</p>${acao}</div><div class="bl9">${blocos}</div></section>`;
/* bloco do resumo: rótulo, número e apoio; com x vira botão (on = ligado). cor: 'cr' no que falta */
const nb9=(t,v,a,x='',on=false,cor='')=>`<${x?`button data-x="${x}" aria-pressed="${on}"`:'div'} class="bk9 bn9 ${on?'on':''} ${x?'':'pa9'}"><b>${t}</b><span class="n9 ${cor}">${v}</span><span class="p9">${a}</span></${x?'button':'div'}>`;
/* card com título, uma linha de apoio e ações à direita */
const card9=(tit,ap,ac,corpo,d=.05,cls='')=>cartao('',`<div class="ch8"><div><h2>${tit}</h2>${ap?`<p>${ap}</p>`:''}</div>${ac||''}</div>${corpo}`,d,cls);
/* situação: ponto e texto na cor do significado (ok, am, cr) */
const si9=(t,c='')=>`<span class="si9 ${c}"><i></i>${t}</span>`;
/* barra de quanto já tem, com o valor escrito ao lado */
const pb9=(v,t,c='',txt)=>`<span class="pb9"><i><s class="${c}" style="width:${t?Math.min(100,v/t*100):0}%"></s></i>${txt??`${v} de ${t}`}</span>`;
/* régua de horas do mês: faixa 144 a 160, meta 156, ponto do militar */
const rg9=h=>{const X=v=>Math.max(0,Math.min(100,(v-120)/80*100)),c=h>160?'cr':h<144?'am':'ok';return `<span class="hr9"><i title="${h}h; faixa de 144 a 160h, meta 156h"><u style="left:${X(144)}%;width:${X(160)-X(144)}%"></u><q style="left:${X(156)}%"></q><s class="${c}" style="left:${X(h)}%"></s></i><b class="${c}">${h}h</b></span>`};
/* ordena por coluna: o = [coluna, sentido], C = {coluna: militar => valor} */
const ord9=(L,o,C)=>L.map((m,i)=>[m,i]).sort((a,b)=>{const x=C[o[0]](a[0]),y=C[o[0]](b[0]);return (typeof x==='number'?x-y:String(x).localeCompare(String(y)))*o[1]||a[1]-b[1]}).map(z=>z[0]);
const vira9=(o,k,ini=1)=>o[0]===k?[k,-o[1]]:[k,ini];
/* leva ao assunto das Configurações onde a regra se muda */
const cfg9=(id,pag)=>{try{sessionStorage.setItem('a47',id)}catch(e){}if(window.parent!==window)parent.postMessage({emCfg:pag},'*');else location.href=(/\/\d\d\.html$/.test(location.pathname)?'47.html':'47-configuracoes.html')+'#'+pag};
/* todos os dias do período, de aaaa-mm-dd a aaaa-mm-dd */
const dias9=()=>{const [a,b]=per9(),L=[];for(let k=a;k<=b;k=soma9(k,1))L.push(k);return L};
const wa9=(n,t)=>`<a class="bt" href="https://wa.me/?text=${encodeURIComponent(t)}" target="_blank" rel="noopener" aria-label="Mensagem para ${sob(n)} no WhatsApp">${ic('wa','s')}</a>`;
function filtroX(k,v){
 if(k==='nv9'){anda9(+v);return 1}
 if(k==='hj9'){const vw=UI.pr9.vw;trocaPer9(hoje9(vw==='ano'?'mes':vw));return 1}
 if(k==='pv9'){if(v==='dia'){const [a,b]=per9();vaiDia9(UI.dia>=a&&UI.dia<=b?UI.dia:HOJE9>=a&&HOJE9<=b?HOJE9:a)}else trocaPer9({vw:v});return 1}
 if(k==='dd9'){UI.dd9=UI.dd9===v?'':v;render();return 1}
 if(k==='fv9'){const i=v.indexOf(':'),id=v.slice(0,i),o=v.slice(i+1),s=E.F[id]=E.F[id]||[];s.includes(o)?s.splice(s.indexOf(o),1):s.push(o);render();document.querySelector(`[data-x="fv9:${v}"]`)?.focus();return 1}
 if(k==='mi9'){E.mi=v;UI.dd9='';render();return 1}
 if(k==='fm9'){UI.fm9=!UI.fm9;render();return 1}
 if(k==='lp9'){E.F={};E.mi='';UI.dd9='';render();return 1}}
{const ml=i=>i.closest('.ms9').querySelector('.ml9'),lista=i=>{const b=ml(i),q=semAcento(i.value.trim()),L=q?NOMES9.filter(([n])=>semAcento(n).split(/\s+/).some(w=>w.startsWith(q))||semAcento(n).replace(' bm','').startsWith(q)).slice(0,8):[];
  b.hidden=!q;i.setAttribute('aria-expanded',!!q);b.innerHTML=L.map(([n,s],j)=>`<button class="op9 nm9 ${j?'':'on'}" role="option" aria-selected="${!j}" data-x="mi9:${n}"><b>${sob(n)}</b><small>${n.split(' BM ')[0]} · ${s}</small></button>`).join('')||`<span class="vz9">${UI.vz9||'Nenhum pedido desse militar'}</span>`};
 document.addEventListener('input',e=>{if(e.target.id==='mi9')lista(e.target)});
 document.addEventListener('focusin',e=>{if(e.target.id==='mi9')e.target.select()});
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&UI.dd9){const d=UI.dd9;UI.dd9='';render();document.querySelector(`[data-x="dd9:${d}"]`)?.focus();return}
  if(e.target.id!=='mi9')return;const b=ml(e.target),O=[...b.querySelectorAll('.op9')],j=O.findIndex(o=>o.classList.contains('on'));
  if(e.key==='Escape'){b.hidden=true;return}
  if(e.key==='Enter'){if(O[j]&&!b.hidden)O[j].click();else if(!e.target.value.trim()&&E.mi)filtroX('mi9','');return}
  if(!O.length||(e.key!=='ArrowDown'&&e.key!=='ArrowUp'))return;e.preventDefault();const p=(j+(e.key==='ArrowDown'?1:-1)+O.length)%O.length;
  O.forEach((o,i)=>{o.classList.toggle('on',i===p);o.setAttribute('aria-selected',i===p)});O[p].scrollIntoView({block:'nearest'})});
 document.addEventListener('click',e=>{if(!e.target.closest('.ms9'))document.querySelectorAll('.ml9').forEach(b=>b.hidden=true);
  if(UI.dd9&&e.target.isConnected&&!e.target.closest('.dd9')){UI.dd9='';render()}})}
/* gaveta com o mesmo período e filtros da página (Histórico, Exportar): enquanto está aberta, este arquivo trabalha sobre o estado dela;
   ao fechar, a página volta com o que tinha. html() devolve o conteúdo e é chamada a cada mudança; UI.hx.sujo=1 quando a gaveta mudou a escala e a página precisa ser refeita ao fechar; UI.hx guarda o que é da página */
{const pagina=render,fecha0=fecha,poe=()=>{const g=$('#gav'),y=g.scrollTop;g.innerHTML=UI.hx.html();g.scrollTop=y};
render=()=>UI.hx?poe():pagina();
fecha=()=>{if(UI.hx){const {F,mi,html,sujo,...u}=UI.hx;UI.hx=null;E.F=F;E.mi=mi;Object.assign(UI,u);if(sujo)pagina()}fecha0()};
window.abreFiltro9=html=>{UI.hx={html,F:E.F,mi:E.mi,pr9:UI.pr9,dd9:UI.dd9,fm9:UI.fm9,mudouPer:UI.mudouPer};Object.assign(UI,{pr9:{...UI.pr9},dd9:'',fm9:false,mudouPer:null});E.F={};E.mi='';abreGav(html());$('#gav').scrollTop=0};
/* Esc fecha primeiro a lista do filtro ou da busca, depois a gaveta */
addEventListener('keydown',e=>{if(e.key!=='Escape'||!UI.hx)return;const b=$('#gav .ml9');if(UI.dd9){const d=UI.dd9;UI.dd9='';render();$(`#gav [data-x="dd9:${d}"]`).focus()}else if(b&&!b.hidden)b.hidden=true;else return;e.stopPropagation()},true)}
