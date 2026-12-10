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
/* [tela, nome, ícone, contador, mostrar quando fechada] */
const ESC=[['Dia a dia',[['03','Painel','painel',0,1],['45','Pendências','alerta2',4,0],['18','Busca rápida','busca',0,0],['21','Mensagem do plantão','wa',0,0],['20','Passagem de serviço','check',0,0],['19','Quem pode cobrir','militares',0,0],['36','Divulgação e leitura','sino',0,0]]],
 ['Escala',[['05','Escala do ciclo','escala',0,1],['06','Gerar escala','raio',0,0],['07','Gerações','lista',0,0],['40','Versões do rascunho','hist',0,0],['26','Simular mudança','troca',0,0],['41','Documento do dia','doc',0,0],['16','Exportar','up',0,0],['08','Sobreaviso','alerta2',0,0],['09','Quarto de hora','relogio',0,0],['28','Escala extra','mais',0,0],['22','Permutas','troca',3,0],['37','Impedimentos','afast',5,0]]],
 ['Pessoas e horas',[['10','Militares','militares',0,1],['11','Perfil do militar','militares',0,0],['12','Afastamentos','afast',0,1],['24','Relatório mensal','doc',0,0],['33','Análises','grafico',0,0],['15','Histórico de alterações','hist',0,1]]],
 ['Configurações',[['13','Setores de serviço','setores',0,1],['14','Parâmetros da unidade','config',0,0],['25','Regras da escala','check',0,0],['27','Expediente','relogio',0,0],['38','Feriados e recesso','estrela',0,0],['31','Acessos e perfis','chave',0,0],['43','Organograma','arvore',0,0],['34','Implantação','up',0,0]]]];
const MIL=[['Meu dia a dia',[['04','Início','painel',0,1],['04e','Minha escala','escala',0,1],['32','Avisos','sino',2,1],['35','Meu histórico','hist',0,1]]],
 ['Meus pedidos',[['23','Preferências','estrela',0,1],['30','Banco de horas','dinheiro',0,1],['22','Permutas','troca',0,0]]]];
P.alerta2='<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>';
const MILT=['04','32','35','23','30'];
const aqui=(location.pathname.match(/(\d\d)[^/]*\.html$/)||[])[1]||'';
const mil=MILT.includes(aqui);
const GR=mil?MIL:ESC;
let aberta;try{const s=localStorage.getItem('em-lat');aberta=s?s==='1':innerWidth>=1280}catch(e){aberta=innerWidth>=1280}
let filtro='';
function ir(t){const n=t.slice(0,2);if(n===aqui&&t.length===2)return;
 if(window.parent!==window){try{window.parent.postMessage({emTela:n},'*');return}catch(e){}}
 location.href=n==='45'?'03.html#pendencias-furos':n+'.html'}
function monta(nav){nav.classList.add('lx','sem-anim');nav.classList.toggle('aberta',aberta);nav.dataset.lx='1';
 const logo=nav.querySelector('.logo');const lg=logo?logo.outerHTML:'';
 const it=(t,n,i,c,f)=>`<button type="button" class="lx-it ${f?'':'ext'} ${t===aqui?'on':''}" data-lx="${t}" data-n="${n}" aria-label="${n}"${t===aqui?' aria-current="page"':''}>${svg(i)}<span class="lx-n">${n}</span>${c?`<span class="lx-c">${c}</span>`:''}</button>`;
 nav.innerHTML=`<div class="lx-top">${lg}<span class="lx-marca">Escala<b>Me</b></span><button type="button" class="lx-tg" data-lxtg="1" aria-label="${aberta?'Fechar':'Abrir'} menu" aria-expanded="${aberta}" title="Abrir e fechar o menu ( [ )">${svg('chev')}</button></div>
  <label class="lx-busca">${svg('busca')}<input type="search" placeholder="Buscar tela" aria-label="Buscar tela" value="${filtro.replace(/"/g,'&quot;')}"><kbd>[</kbd></label>
  <div class="lx-lista">${GR.map(([g,L])=>`<span class="lx-g">${g}</span>${L.map(x=>it(...x)).join('')}`).join('')}<span class="lx-vazio">Nenhuma tela com esse nome.</span></div>
  <div class="lx-pe">${mil?'':it('14c','Configurações','config',0,1).replace('ext','')}<div class="lx-eu"><span class="lx-av">${mil?'CO':'FE'}</span><span><b>${mil?'Sd BM Costa':'Cap BM Ferreira'}</b><small>${mil?'militar · ciclo 1':'escalante · 1º GBM'}</small></span></div></div>`;
 /* o item ativo de "Configurações" no rodapé acende nas telas de configuração */
 if(!mil&&['13','14','25','27','38','31','43','34'].includes(aqui)){const b=nav.querySelector('[data-lx="14c"]');b&&b.classList.add('on')}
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
