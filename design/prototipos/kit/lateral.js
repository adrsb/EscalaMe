/* Barra lateral expansível do EscalaMe.
   Transforma qualquer nav.lat da página: fechada = trilho de ícones; aberta = painel com grupos, busca e contadores.
   Abre e fecha pelo botão do topo ou pela tecla "[". Lembra o estado (localStorage 'em-lat');
   sem estado salvo, começa aberta em telas largas (>= 1280px).
   Dentro da prévia (iframe) pede à prévia para trocar de tela; fora dela, abre o arquivo NN.html. */
(function(){
/* Modo encaixado (?em=1): a tela aparece dentro do app de 7 áreas, que já tem menu, abas e tema. */
if(/[?&]em=1/.test(location.search)){document.documentElement.classList.add('em');
 const st=document.createElement('style');st.textContent='html.em nav.lat,html.em .tabbar,html.em .top .eyebrow,html.em .top h1,html.em .top [data-tema],html.em .top .av,html.em .amostra .lk[data-sim=anim]{display:none!important}html.em .app{padding-top:6px!important;padding-bottom:24px!important;max-width:none!important}html.em body{background-image:none}html.em .top:not(:has(.acoes-top>*:not([data-tema]):not(.av))){display:none}';
 document.head?document.head.appendChild(st):document.documentElement.appendChild(st);
 document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return;const k=(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'?'k':!e.ctrlKey&&!e.metaKey&&(e.key==='['||e.key==='/')?e.key:'';
  if(k&&window.parent!==window){e.preventDefault();e.stopPropagation();window.parent.postMessage({emTecla:k},'*')}},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&window.parent!==window)window.parent.postMessage({emTecla:'esc'},'*')});
 const h=location.hash.slice(1);if(/^[a-z]+$/.test(h))setTimeout(()=>{const el=document.getElementById(h);el&&el.scrollIntoView({block:'start'})},500);
 return}
const P={painel:'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
 escala:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 militares:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-5-6.7"/>',
 setores:'<path d="M3 17h18M5 17V9l4-4h6l4 4v8"/><circle cx="8" cy="19" r="2"/><circle cx="16" cy="19" r="2"/>',
 afast:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
 hist:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 config:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
 busca:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
 sino:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/>',
 troca:'<path d="M17 3l4 4-4 4"/><path d="M21 7H8"/><path d="M7 21l-4-4 4-4"/><path d="M3 17h13"/>',
 relogio:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5h4"/>',
 doc:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
 raio:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
 grafico:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
 mais:'<path d="M12 5v14M5 12h14"/>',
 estrela:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
 dinheiro:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',
 chave:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3"/>',
 arvore:'<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><path d="M12 7v5M5 17v-3h14v3"/>',
 wa:'<path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.4A9 9 0 1 1 21 12z"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',
 lista:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
 up:'<path d="M12 19V5M5 12l7-7 7 7"/>',
 chev:'<path d="m9 6 6 6-6 6"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${P[k]||P.lista}</svg>`;
/* Menu aprovado (ADR 0011/0018, ordem de Adrian em 12/12): [destino, nome, ícone, contador, mostrar fechada, telas da área] */
const CAD='estrutura guarnicoes viaturas funcoes postos qualificacoes afastamentos calendario perfis'.split(' ');
const ESC=[['Escala',[['50','Geral','grade',0,1,'50 18'],['46','Caixa de entrada','caixa',20,1,'46'],['05','Ordinária','escala',0,1,'05 06 07 40 39 26 36 08 09 49 41 16 20 15 10c'],['28','Extraordinária','mais',4,1,'28 42'],['12','Afastamentos','afast',0,1,'12']]],
 ['Gestão',[['10','Cadastros','arvore',0,1,'10 11 47c 48'],['33','Relatórios','grafico',0,1,'24 33 51 52 30']]],
 ['rodape',[['47#pedidos','Configurações','config',0,1,'47']]]];
const MIL=[['',[['04','Início','painel',0,1,'04'],['23','Caixa de entrada','caixa',0,1,'23 30'],['04#escala','Minha escala','escala',0,1,'04e 35']]]];
P.grade='<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>';
P.caixa='<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/>';
P.afast='<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 11h6"/>';
P.alerta2='<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>';
const MILT=['04','32','35','23'];
const aqui=(location.pathname.match(/(\d\d)[^/]*\.html$/)||[])[1]||'';
let chave;const calc=()=>{const hz=location.hash.slice(1).split('-')[0];chave=aqui==='47'&&CAD.includes(hz)?'47c':aqui==='04'&&hz==='escala'?'04e':aqui==='10'&&hz==='ciclos'?'10c':aqui};calc();
addEventListener('hashchange',()=>{calc();document.querySelectorAll('nav.lat.lx').forEach(monta)});
const noAr=x=>(x[5]||'').split(' ').includes(chave);
const mil=MILT.includes(aqui);
const GR=mil?MIL:ESC;
let aberta;try{const s=localStorage.getItem('em-lat');aberta=s?s==='1':innerWidth>=1280}catch(e){aberta=innerWidth>=1280}
let filtro='';
function ir(t){const n=t.slice(0,2),h=t.split('#')[1]||'';if(n===aqui&&!h&&!location.hash)return;
 if(window.parent!==window){try{window.parent.postMessage({emTela:n},'*');return}catch(e){}}
 location.href=n+'.html'+(h?'#'+h:'')}
/* a Caixa guarda quantas decisões restam (kit/problemas.js) */
const guardada=c0=>{try{return (JSON.parse(sessionStorage.getItem('s46'))||{}).n??c0}catch(e){return c0}};
function monta(nav){nav.classList.add('lx','sem-anim');nav.classList.toggle('aberta',aberta);nav.dataset.lx='1';
 const logo=nav.querySelector('.logo');const lg=logo?logo.outerHTML:'';
 const it=(t,n,i,c0,f,m)=>{const c=(window.CONTA||{})[t]??(t==='46'?guardada(c0):c0),on=noAr([0,0,0,0,0,m]);return `<button type="button" class="lx-it ${f?'':'ext'} ${on?'on':''}" data-lx="${t}" data-n="${n}" aria-label="${n}"${on?' aria-current="page"':''}>${svg(i)}<span class="lx-n">${n}</span>${c?`<span class="lx-c">${c}</span>`:''}</button>`};
 nav.innerHTML=`<div class="lx-top">${lg}<span class="lx-marca">Escala<b>Me</b></span><button type="button" class="lx-tg" data-lxtg="1" aria-label="${aberta?'Fechar':'Abrir'} menu" aria-expanded="${aberta}" title="Abrir e fechar o menu ( [ )">${svg('chev')}</button></div>
  <label class="lx-busca">${svg('busca')}<input type="search" placeholder="Buscar telas, militares e ações" aria-label="Buscar telas, militares e ações" value="${filtro.replace(/"/g,'&quot;')}"><kbd>Ctrl K</kbd></label>
  <div class="lx-lista">${GR.filter(([g])=>g!=='rodape').map(([g,L])=>`${g?`<span class="lx-g">${g}</span>`:''}${L.map(x=>it(...x)).join('')}`).join('')}<span class="lx-vazio">Nenhuma tela com esse nome.</span></div>
  <div class="lx-pe">${GR.filter(([g])=>g==='rodape').map(([g,L])=>L.map(x=>it(...x)).join('')).join('')}<div class="lx-eu"><span class="lx-av">${mil?'CO':'FE'}</span><span><b>${mil?'Sd BM Costa':'Cap BM Ferreira'}</b><small>${mil?'militar · ciclo 1':'escalante · 1º GBM'}</small></span></div></div>`;
 /* o item ativo de "Configurações" no rodapé acende nas telas de configuração */
 
 const inp=nav.querySelector('.lx-busca input');inp.addEventListener('input',()=>{filtro=inp.value;filtra(nav)});filtra(nav);
 requestAnimationFrame(()=>nav.classList.remove('sem-anim'))}
function filtra(nav){const q=filtro.trim().toLowerCase();let n=0;nav.querySelectorAll('.lx-lista .lx-it').forEach(b=>{const ok=!q||b.dataset.n.toLowerCase().includes(q);b.style.display=ok?'':'none';if(ok)n++});
 nav.querySelectorAll('.lx-lista .lx-g').forEach(g=>{let s=g.nextElementSibling,vis=false;while(s&&!s.classList.contains('lx-g')){if(s.classList.contains('lx-it')&&s.style.display!=='none')vis=true;s=s.nextElementSibling}g.style.display=vis||!q?'':'none'});
 const v=nav.querySelector('.lx-vazio');v&&v.classList.toggle('on',!n)}
function alterna(){aberta=!aberta;try{localStorage.setItem('em-lat',aberta?'1':'0')}catch(e){}
 document.querySelectorAll('nav.lat.lx').forEach(n=>{n.classList.toggle('aberta',aberta);const b=n.querySelector('.lx-tg');b&&(b.setAttribute('aria-expanded',aberta),b.setAttribute('aria-label',(aberta?'Fechar':'Abrir')+' menu'))});
 if(aberta){const i=document.querySelector('nav.lat .lx-busca input');i&&setTimeout(()=>i.focus({preventScroll:true}),200)}}
function varre(){document.querySelectorAll('nav.lat:not([data-lx])').forEach(monta)}
document.addEventListener('click',e=>{const t=e.target.closest('[data-lxtg],[data-lx]');if(!t)return;if(t.dataset.lxtg){e.stopPropagation();alterna();return}
 if(t.classList.contains('lx-it')){e.stopPropagation();ir(t.dataset.lx)}},true);
document.addEventListener('keydown',e=>{if(e.key==='['&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&!e.target.isContentEditable){e.preventDefault();alterna()}});
new MutationObserver(varre).observe(document.documentElement,{childList:true,subtree:true});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',varre);else varre();
})();
