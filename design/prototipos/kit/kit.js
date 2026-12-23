/* kit comum das telas do EscalaMe: ícones, avatares, tema, toast, gaveta, shell e componentes visuais */
const $=s=>document.querySelector(s);
const I={busca:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',painel:'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
escala:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
militares:'<circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M16 3.1a4 4 0 0 1 0 7.8M21 21v-2a4 4 0 0 0-3-3.9"/>',
setores:'<path d="M5 17h14l-1.5-6h-11zM7 17v3M17 17v3M8 11l1-4h6l1 4"/>',
afast:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
hist:'<path d="M12 8v4l3 2"/><circle cx="12" cy="12" r="9"/>',
config:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
sino:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
alerta:'<path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',seta:'<path d="m9 18 6-6-6-6"/>',esq:'<path d="m15 18-6-6 6-6"/>',
volta:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>',mais:'<path d="M12 5v14M5 12h14"/>',
relogio:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/><path d="M12 3v1.5M21 12h-1.5M12 21v-1.5M3 12h1.5"/>',
troca:'<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',olho:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
wa:'<path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.3-4.4A9 9 0 1 1 21 12z"/>',menu:'<path d="M4 6h16M4 12h16M4 18h10"/>',
ajuste:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
cima:'<path d="m18 15-6-6-6 6"/>',baixo:'<path d="m6 9 6 6 6-6"/>',lua:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',sol:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'};
const ic=(k,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[k]||''}</svg>`;
const LOGO=`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x=".75" y=".75" width="30.5" height="30.5" rx="10" fill="#1d1a1e" stroke="#f06e28" stroke-width="1.5"/>${[0,1,2,3,4,5,6,7].map(k=>{const a=k*45*Math.PI/180;return `<line x1="${(16+9.5*Math.sin(a)).toFixed(2)}" y1="${(16-9.5*Math.cos(a)).toFixed(2)}" x2="${(16+11.2*Math.sin(a)).toFixed(2)}" y2="${(16-11.2*Math.cos(a)).toFixed(2)}" stroke="rgba(255,255,255,${k%2?.35:.8})" stroke-width="1.4" stroke-linecap="round"/>`}).join('')}<g class="lg-pont"><path d="M16 16V7.5" stroke="#f06e28" stroke-width="2.6" stroke-linecap="round"/></g><circle cx="16" cy="16" r="2.6" fill="#fff"/></svg>`;
const COR=['#c96f3f','#7a5a4a','#3d6fb6','#1f7345','#8a5a05','#4b3f6b','#9e1b14','#5a6b7a','#b0704a'];
const corDe=n=>COR[[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%COR.length];
const ini=n=>n.replace(/^.*BM /,'').slice(0,2).toUpperCase();
const sob=n=>n.replace(/^.*BM /,'');
const av=(n,cl='av-m')=>`<span class="${cl}" style="background:${corDe(n)}">${ini(n)}</span>`;
let TEMA='escuro';try{TEMA=localStorage.getItem('em-tema')||'escuro'}catch(e){}
document.documentElement.dataset.tema=TEMA;
/* ---------- utilidades ---------- */
const btn=(t,a,c='',x='')=>`<button class="btn ${c}" data-a="${a}" ${x}>${t}</button>`;
let tTimer;
function toast(msg,undo=true){const t=$('#toast');$('#tTx').textContent=msg;const b=$('#tDes');b.hidden=!undo;b.innerHTML=ic('volta','s')+' Desfazer';t.classList.add('on');clearTimeout(tTimer);tTimer=setTimeout(()=>t.classList.remove('on'),7000)}
/* de onde a gaveta foi aberta, para o foco voltar ao fechar */
let deG=null;
function abreGav(html){if(!$('#gav').classList.contains('on')){const a=document.activeElement,b=a&&a.closest&&a.closest('[data-x],[data-u]');deG=b?(b.dataset.x?`[data-x="${CSS.escape(b.dataset.x)}"]`:`[data-u="${CSS.escape(b.dataset.u)}"]`):null}$('#gav').innerHTML=html;$('#gav').classList.add('on');$('#veu').classList.add('on');setTimeout(()=>{const f=$('#gav').querySelector('button,select,input');f&&f.focus({preventScroll:true})},60)}
function fecha(){const on=$('#gav').classList.contains('on');$('#gav').classList.remove('on');$('#veu').classList.remove('on');if(on&&deG)setTimeout(()=>{const b=!$('#gav').classList.contains('on')&&deG&&document.querySelector(deG);b&&b.focus({preventScroll:true});if(b)deG=null},0)}
/* texto escrito e ainda não salvo na gaveta. Campo ligado direto ao ajuste (data-p), busca e filtro não contam */
const escrito=()=>[...$('#gav').querySelectorAll('textarea,input')].some(f=>!f.dataset.p&&!/^(checkbox|radio|search|button)$/.test(f.type)&&f.id!=='mi9'&&f.value!==f.defaultValue);
/* toda saída que a pessoa pede (fechar, Esc, tocar fora, Voltar) passa por aqui */
function sai(faz=fecha){if(!$('#gav').classList.contains('on')||!escrito())return faz();if($('#sj8'))return;
 $('#gav').insertAdjacentHTML('beforeend','<div class="sj8" id="sj8" role="alertdialog" aria-label="Texto não salvo"><b>O que você escreveu ainda não foi salvo.</b><button class="btn" type="button">Descartar</button><button class="btn br" type="button">Continuar</button></div>');
 const [d,c]=$('#sj8').querySelectorAll('button');d.onclick=e=>{e.stopPropagation();$('#sj8').remove();faz()};c.onclick=e=>{e.stopPropagation();$('#sj8').remove();const t=$('#gav').querySelector('textarea,input');t&&t.focus()};c.focus()}
/* Voltar, Cancelar, Anterior e Próximo trocam o conteúdo da gaveta: também avisam */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#gav :is(.rg9,.fl8d) [data-x]');if(!b||!/^(ver|vs46|ha|fec)(:|$)/.test(b.dataset.x)||!escrito())return;e.stopPropagation();e.preventDefault();sai(()=>{$('#gav').querySelectorAll('textarea,input').forEach(f=>f.value=f.defaultValue);b.click()})},true);
/* Tab não sai da gaveta aberta */
document.addEventListener('keydown',e=>{if(e.key!=='Tab'||!$('#gav')||!$('#gav').classList.contains('on'))return;const L=[...$('#gav').querySelectorAll('button,a[href],input,select,textarea,summary,[tabindex="0"]')].filter(x=>!x.disabled&&x.offsetParent);if(!L.length)return;const a=document.activeElement,i=L.indexOf(a);if(i<0||(e.shiftKey?i===0:i===L.length-1)){e.preventDefault();L[e.shiftKey?L.length-1:0].focus()}});
const cab=(ey,tit)=>`<div class="gh"><div><span class="r">${ey}</span><h2>${tit}</h2></div><button class="bt" data-fecha="1" aria-label="Fechar">${ic('x','s')}</button></div>`;
Object.assign(I,{info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',repete:'<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',envia:'<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>',link:'<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',pessoa:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',down:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',lixo:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',chave:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',
 maleta:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',grafico:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',lua2:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
 cadeado:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',escudo:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',raio:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
 mapa:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',copia:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V6a2 2 0 0 1 2-2h10"/>',lapis:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
 filtro:'<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',upload:'<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',estrela:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 dinheiro:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',arvore:'<path d="M12 3v6M5 15v-3h14v3M12 9v3M3 15h4v5H3zM10 15h4v5h-4zM17 15h4v5h-4zM10 3h4v6h-4z"/>',
 play:'<path d="M7 4v16l13-8z"/>',pausa:'<path d="M7 4h4v16H7zM13 4h4v16h-4z"/>',enter:'<path d="M20 4v7a4 4 0 0 1-4 4H4M9 10l-5 5 5 5"/>',lista:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'});
const chip=(t,i0='',c='')=>`<span class="chp ${c}">${i0?ic(i0,'s'):''}${t}</span>`;
const bchip=(t,x,on=false,i0='')=>`<button class="chp ${on?'on':''}" data-x="${x}" aria-pressed="${on}">${i0?ic(i0,'s'):''}${t}</button>`;
const dep=t=>`<div class="dep">${ic('seta','s')}<span>${t}</span></div>`;
const n1=x=>(Math.round(x*10)/10).toString().replace('.',',');
const dd=d=>String(d).padStart(2,'0');
const pl=(n,s,p)=>`${n} ${n===1?s:(p||s+'s')}`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function anel(v,tot,c='',l1='',l2='',sz=84){const r=34,C=2*Math.PI*r,p=tot?Math.min(1,v/tot):0;return `<svg class="anel" viewBox="0 0 84 84" style="--sz:${sz}px" role="img" aria-label="${l1} ${l2}"><circle cx="42" cy="42" r="${r}" class="b"/><circle cx="42" cy="42" r="${r}" class="f ${c}" stroke-dasharray="${(C*p).toFixed(1)} ${C.toFixed(1)}"/><text x="42" y="${l2?45:48}">${l1}</text>${l2?`<text x="42" y="58" class="s">${l2}</text>`:''}</svg>`}
const trilho=(pct,c='',marca=null,i=0)=>`<span class="tr"><i class="${c}" style="width:${Math.max(0,Math.min(100,pct))}%;--i:${i}"></i>${marca!==null?`<s style="left:${marca}%"></s>`:''}</span>`;
const barRow=(nome,pct,dir,c='',marca=null,i=0)=>`<div class="br-r"><b>${nome}</b>${trilho(pct,c,marca,i)}<span>${dir}</span></div>`;
const spk=(vals,cls=()=>'',h=44)=>{const mx=Math.max(1,...vals);return `<div class="spk" style="--h:${h}px" aria-hidden="true">${vals.map((v,i)=>`<i class="${cls(v,i)}" style="height:${Math.max(4,v/mx*100)}%;--i:${i}"></i>`).join('')}</div>`};
const tl=pts=>`<div class="tl" role="img" aria-label="${pts.map(p=>p[2]).join(', ')}">${pts.map(([c,i0,b,s],k)=>`<div class="p ${c}" style="--i:${k}"><span class="bo">${ic(i0)}</span><b>${b}</b>${s?`<small>${s}</small>`:''}</div>`).join('')}</div>`;
const lr=(esq,tit,sub,dir='',x='',on=false)=>x?`<button class="lr ${on?'on':''}" data-x="${x}">${esq}<span class="tx"><b>${tit}</b>${sub?`<small>${sub}</small>`:''}</span>${dir}</button>`:`<div class="lr">${esq}<span class="tx"><b>${tit}</b>${sub?`<small>${sub}</small>`:''}</span>${dir}</div>`;
const ibx=(i0,c='')=>`<span class="ib ${c}">${ic(i0)}</span>`;
const cartao=(rot,corpo,d=0,cls='')=>`<div class="c entra ${cls}" style="--d:${d}s">${rot?`<span class="r">${rot}</span>`:''}${corpo}</div>`;
const hero=(rot,tit,chips,fig)=>`<section class="c hero entra"><div><span class="r">${rot}</span><h2>${tit}</h2><div class="chps">${chips}</div></div><div>${fig}</div></section>`;
const seg=(x,ops,cur)=>`<div class="seg2" role="group">${ops.map(([k,t])=>`<button class="${cur===k?'on':''}" data-x="${x}:${k}" aria-pressed="${cur===k}">${t}</button>`).join('')}</div>`;
const tg=(x,on,lab)=>`<button class="tg ${on?'on':''}" data-x="${x}" aria-pressed="${!!on}" aria-label="${lab}"></button>`;
const nums=a=>`<div class="nums">${a.map(([v,t,c])=>`<div class="num ${c||''}"><b>${v}</b><small>${t}</small></div>`).join('')}</div>`;
const kv=a=>`<div class="kv">${a.map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')}</div>`;
const leg=a=>`<div class="leg">${a.map(([c,t])=>`<span><i style="background:${c}"></i>${t}</span>`).join('')}</div>`;
/* ---------- shell e ciclo de vida ---------- */
const NAVE=[['painel','Geral'],['escala','Escala'],['militares','Militares'],['setores','Setores'],['afast','Afastamentos'],['hist','Histórico']];
const NAVM=[['painel','Início'],['escala','Minha escala'],['hist','Meu histórico'],['militares','Meu perfil']];
let T,E,snap=null;const UI={an:true};
function shell(b){const mil=T.perfil==='mil',N=mil?NAVM:NAVE;
 return `<div class="app"><nav class="lat" aria-label="Menu"><div class="logo" title="EscalaMe">${LOGO}</div>${N.map((n,i)=>`<button class="ic ${i===T.nav?'on':''}" title="${n[1]}" aria-label="${n[1]}" data-a="soon:${n[1]}">${ic(n[0])}</button>`).join('')}<button class="ic ${T.nav===9?'on':''}" style="margin-top:auto" title="Configurações" data-a="soon:Configurações">${ic('config')}</button></nav>
 <main><div class="top"><div><div class="eyebrow">${T.eyebrow||(mil?'Sd BM Costa · militar':'Terça, 1 de dezembro · 1º GBM · escalante')}</div><h1>${T.titulo}</h1></div><div class="acoes-top">${T.topo?T.topo():''}<button class="bt" data-tema="1" title="Trocar tema" aria-label="Trocar tema">${ic(TEMA==='escuro'?'sol':'lua','s')}</button><span class="av so-pc"></span></div></div>
 ${b}
 <div class="amostra">Protótipo navegável com dados fictícios · EscalaMe${(T.sims||[]).length?' · simular: ':' · '}${(T.sims||[]).map((s,i)=>`<button class="lk" data-sim="${i}">${typeof s[0]==='function'?s[0]():s[0]}</button>`).join(' · ')}${(T.sims||[]).length?' · ':''}<button class="lk" data-sim="reset">recomeçar</button> · <button class="lk" data-sim="anim">rever animação</button></div></main></div>
 <div class="tabbar">${(mil?[['painel','Início'],['escala','Minha escala'],['sino','Avisos'],['militares','Meu perfil']]:[['painel','Geral'],['escala','Escala'],['sino','Avisos'],['menu','Mais']]).map(([k,t],i)=>`<button class="ic ${i===(T.tab??3)?'on':''}" aria-label="${t}" data-a="soon:${t}">${ic(k)}<span>${t}</span></button>`).join('')}</div>`}
function render(){const y=scrollY;$('#app').innerHTML=shell(T.tela());document.querySelector('.app').classList.toggle('an',UI.an);scrollTo(0,y);T.depois&&T.depois()}
function anima(){UI.an=true;render();setTimeout(()=>{UI.an=false},1500)}
const guarda=()=>{snap=JSON.stringify(E)};
function muda(fn,msg,undo=true){if(undo)guarda();fn();render();if(msg)toast(msg,undo)}
function boot(t){T=t;E=T.novo();document.body.insertAdjacentHTML('afterbegin','<div id="app"></div><div class="veu" id="veu"></div><aside class="gav" id="gav" aria-modal="true" role="dialog"></aside><div class="toast" id="toast" role="status"><span id="tTx"></span><button id="tDes" type="button"></button></div>');
 document.title='EscalaMe '+T.titulo;
 document.addEventListener('click',e=>{const t=e.target.closest('[data-a],[data-x],[data-sim],button[data-tema],[data-fecha]');if(!t||t.disabled)return;const D=t.dataset;
  if(D.a){const [k,p]=D.a.split(':');if(k==='soon'){toast(`${p}: aberto pelo menu da prévia.`,false);return}T.acao&&T.acao(k,p,t);return}
  if(D.x){const i=D.x.indexOf(':'),k=i<0?D.x:D.x.slice(0,i),p=i<0?'':D.x.slice(i+1);T.x&&T.x(k,p,t,e);return}
  if(D.sim){if(D.sim==='anim'){anima();return}if(D.sim==='reset'){E=T.novo();fecha();anima();return}T.sims[+D.sim][1]();return}
  if(D.tema){TEMA=TEMA==='escuro'?'claro':'escuro';document.documentElement.dataset.tema=TEMA;try{localStorage.setItem('em-tema',TEMA)}catch(x){}render();return}
  if(D.fecha){sai();return}});
 $('#tDes').addEventListener('click',()=>{if(snap){E=JSON.parse(snap);snap=null;render();T.desfez&&T.desfez();$('#toast').classList.remove('on')}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')sai()});$('#veu').addEventListener('click',()=>sai());
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){UI.an=false;render()}else anima()}
