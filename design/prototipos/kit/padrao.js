/* O que toda tela no padrão do guia tem (docs/design.md, seções 5 e 6). Carregar por último, antes do script da tela.
   1. lembra os filtros da última vez (boot({lembra:1})); o período sempre começa em hoje
   2. cabeçalho das tabelas preso abaixo dos filtros (--tt)
   3. estados: carregando, erro ao carregar e sem internet, que também aparecem quando a conexão cai de verdade */
{
const NN=(location.pathname.match(/(\d\d)[^/]*\.html$/)||[])[1]||'',CH='fl'+NN;
const le=()=>{try{return JSON.parse(localStorage.getItem(CH))}catch(e){return null}},grava=v=>{try{localStorage.setItem(CH,JSON.stringify(v))}catch(e){}};
const barras=(...L)=>`<div class="sk9">${L.map(w=>`<i ${w<0?'class="g"':''} style="width:${Math.abs(w)}%"></i>`).join('')}</div>`;
const carrega=()=>`<div role="status" aria-label="Carregando" style="display:contents">${barras(-100)}${barras(-34,62)}${barras(24,100,92,97,88,94,90)}</div>`;
const erro=()=>`<div class="c"><div class="es9" role="alert">${ic('alerta')}<b>Não foi possível carregar</b>Seus dados estão guardados. Confira a conexão e tente de novo.<button class="btn br" data-x="est9:">Tentar de novo</button></div></div>`;
const rede=()=>`<div class="rd9" role="status">${ic('info','s')}<span><b>Sem internet.</b> Esta é a escala salva às 08:52. O que você mudar é enviado quando a conexão voltar.</span></div>`;
let tmr=0;const poe=v=>{clearTimeout(tmr);UI.est=v;render();if(v==='carrega')tmr=setTimeout(()=>poe(''),2500)};
const boot0=boot;
boot=t=>{const {novo,tela,depois,x}=t;let lido=0;
 t.novo=()=>{const e=novo();if(lido)UI.est='';else if(t.lembra&&!Object.values(e.F||{}).some(a=>a.length)&&!e.mi){const v=le();if(v){e.F=v.F||{};e.mi=v.mi||''}}lido=1;return e};
 t.tela=()=>UI.est==='carrega'?carrega():UI.est==='erro'?erro():(UI.est==='rede'?rede():'')+tela.call(t);
 t.depois=()=>{if(!UI.est||UI.est==='rede')depois&&depois.call(t);
  if(t.lembra&&!UI.hx){const {p,...F}=E.F||{};grava({F,mi:E.mi||''})}
  const b=document.querySelector('#app :is(.tb9,.tb5)'),fx=b&&getComputedStyle(b).position==='sticky';document.documentElement.style.setProperty('--tt',(fx?b.offsetHeight+8:0)+'px')};
 t.x=(k,v,...r)=>{if(k==='est9'){poe('carrega');return}return x&&x.call(t,k,v,...r)};
 t.sims=[...(t.sims||[]),['carregando',()=>poe('carrega')],['erro',()=>poe('erro')],['sem internet',()=>poe(UI.est==='rede'?'':'rede')]];
 boot0(t);if(navigator.onLine===false)poe('rede')};
addEventListener('offline',()=>poe('rede'));addEventListener('online',()=>UI.est==='rede'&&poe(''));
}
