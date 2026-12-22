/* Filtros do guia de design (docs/design.md): colunas iguais, nome à esquerda, opção marcada e seta à direita.
   A página guarda o que está marcado em E.F = {id:[chaves]} e o militar escolhido em E.mi, e repassa em x(): if(filtroX(k,v))return */
const semAcento=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
/* ops: [chave, nome, quantidade] */
function filtro9(id,nome,ops,plural){const s=E.F[id]||[],ab=UI.dd9===id,l=ops.filter(o=>s.includes(o[0]));
 return `<div class="dd9 ${ab?'ab':''} ${s.length?'on':''}"><button class="dt9" data-x="dd9:${id}" aria-expanded="${ab}" aria-haspopup="true">${nome}<small class="${l.length?'':'td9'}">${!l.length?(plural==='marcadas'?'Todas':'Todos'):l.length===1?l[0][1]:`${l.length} ${plural||'marcados'}`}</small>${ic('baixo','s')}</button>${ab?`<div class="pp9" role="group" aria-label="${nome}">${ops.map(([k,t,n])=>`<button class="op9 ${n?'':'z9'}" data-x="fv9:${id}:${k}" role="checkbox" aria-checked="${s.includes(k)}"><i class="cb9"></i>${t}<small>${n}</small></button>`).join('')}</div>`:''}</div>`}
/* nomes: [nome completo, texto de apoio] */
let NOMES9=[];
function busca9(nomes){NOMES9=nomes;return `<div class="ms9 ${E.mi?'on':''}">${ic('busca','s')}<input id="mi9" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="ml9" placeholder="Buscar militar" aria-label="Buscar militar: digite o nome" value="${E.mi?E.mi.replace(' BM',''):''}">${E.mi?`<button class="xm9" data-x="mi9:" aria-label="Tirar ${sob(E.mi)} do filtro">${ic('x','s')}</button>`:''}<div class="ml9" id="ml9" role="listbox" hidden></div></div>`}
const nFiltros9=()=>Object.values(E.F).filter(a=>a.length).length+(E.mi?1:0);
/* cartão inteiro: linha de período (topo) e uma linha por assunto, [rótulo, filtros]; no celular as linhas recolhem no botão Filtros */
const barra9=(topo,linhas)=>{const n=nFiltros9();return `<div class="c tb9 ${UI.fm9?'fm':''}" role="region" aria-label="Período e filtros"><div class="nv9">${topo}</div><div class="fb9"><button class="btn" data-x="fm9" aria-expanded="${!!UI.fm9}">${ic('filtro','s')}Filtros${n?` · ${n}`:''}</button></div>${linhas.map(([r,c])=>`<div class="fr9" role="group" aria-label="${r}"><span class="rl9">${r}</span>${c}</div>`).join('')}</div>`};
const limpar9=()=>nFiltros9()?'<button class="lp9" data-x="lp9">Limpar filtros</button>':'';
function filtroX(k,v){
 if(k==='dd9'){UI.dd9=UI.dd9===v?'':v;render();return 1}
 if(k==='fv9'){const i=v.indexOf(':'),id=v.slice(0,i),o=v.slice(i+1),s=E.F[id]=E.F[id]||[];s.includes(o)?s.splice(s.indexOf(o),1):s.push(o);render();document.querySelector(`[data-x="fv9:${v}"]`)?.focus();return 1}
 if(k==='mi9'){E.mi=v;UI.dd9='';render();return 1}
 if(k==='fm9'){UI.fm9=!UI.fm9;render();return 1}
 if(k==='lp9'){E.F={};E.mi='';UI.dd9='';render();return 1}}
{const lista=i=>{const b=document.getElementById('ml9'),q=semAcento(i.value.trim()),L=q?NOMES9.filter(([n])=>semAcento(n).split(/\s+/).some(w=>w.startsWith(q))||semAcento(n).replace(' bm','').startsWith(q)).slice(0,8):[];
  b.hidden=!q;i.setAttribute('aria-expanded',!!q);b.innerHTML=L.map(([n,s],j)=>`<button class="op9 nm9 ${j?'':'on'}" role="option" aria-selected="${!j}" data-x="mi9:${n}"><b>${sob(n)}</b><small>${n.split(' BM ')[0]} · ${s}</small></button>`).join('')||'<span class="vz9">Nenhum pedido desse militar</span>'};
 document.addEventListener('input',e=>{if(e.target.id==='mi9')lista(e.target)});
 document.addEventListener('focusin',e=>{if(e.target.id==='mi9')e.target.select()});
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&UI.dd9){const d=UI.dd9;UI.dd9='';render();document.querySelector(`[data-x="dd9:${d}"]`)?.focus();return}
  if(e.target.id!=='mi9')return;const b=document.getElementById('ml9'),O=[...b.querySelectorAll('.op9')],j=O.findIndex(o=>o.classList.contains('on'));
  if(e.key==='Escape'){b.hidden=true;return}
  if(e.key==='Enter'){if(O[j]&&!b.hidden)O[j].click();else if(!e.target.value.trim()&&E.mi)filtroX('mi9','');return}
  if(!O.length||(e.key!=='ArrowDown'&&e.key!=='ArrowUp'))return;e.preventDefault();const p=(j+(e.key==='ArrowDown'?1:-1)+O.length)%O.length;
  O.forEach((o,i)=>{o.classList.toggle('on',i===p);o.setAttribute('aria-selected',i===p)});O[p].scrollIntoView({block:'nearest'})});
 document.addEventListener('click',e=>{const b=document.getElementById('ml9');if(b&&!b.hidden&&!e.target.closest('.ms9'))b.hidden=true;
  if(UI.dd9&&e.target.isConnected&&!e.target.closest('.dd9')){UI.dd9='';render()}})}
