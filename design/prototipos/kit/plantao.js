/* Quem está de serviço em um dia, igual no Dia e no Calendário do Operacional (05). Depois de kit/problemas.js.
   Primeiro o oficial de dia, depois o adjunto do oficial, depois as guarnições; quem acumula aparece nas duas linhas */
const px9=k=>{const [y,m,d]=k.split('-').map(Number);return [y,m-1,d]},kx9=x=>iso(...x);
const psN9=n=>n.split(' BM ')[0],gera9=x=>fase(x[0],x[1])!=='nao';
/* [oficial de dia, vaga que ele acumula ou -1, adjunto, vaga do adjunto] */
const ofi9=x=>{const o=ofD(...x),O=ocup(...x),io=O.indexOf(o),ia=adjD(O,io);return [o,io,O[ia],ia]};
const lin9=(n,sub,dir='')=>`<div class="pr9">${av(n)}<span><b>${sob(n)} <small>${psN9(n)}</small></b><small>${sub}</small></span>${dir||'<span></span>'}</div>`;
/* f: {vis(i, nome)} filtra vagas; topo: mostra oficial e adjunto; bt(i, nome) = botão da linha; vaz(i) = botão da vaga aberta; nota(i, nome) = texto extra */
function lista9(x,{vis=()=>true,topo=true,bt=()=>'',vaz=()=>'',nota=()=>''}={}){const [o,io,a,ia]=ofi9(x),O=ocup(...x),fu=furo(...x);let h='',g='';
 if(topo)h+=`<h3>Oficial de dia</h3>${lin9(o,io<0?'08:00 às 08:00':`Também ${min1(VAG[io][1])}`)}${semOf(...x)?`<p class="so9">${ic('alerta','s')}Dia sem oficial: o militar mais antigo assume.</p>`:''}${a?`<h3>Adjunto do oficial</h3>${lin9(a,`Também ${min1(VAG[ia][1])}`)}`:''}`;
 VAG.forEach((v,i)=>{const n=O[i];if(!vis(i,n))return;if(v[0]!==g){h+=`<h3>${v[0].replace('-','‑')}</h3>`;g=v[0]}
  const q=fu&&fu[3]===i&&fu[0].match(/\((.+), (.+)\)$/);
  h+=n?lin9(n,[v[1],notaVaga(...x,i),nota(i,n)].filter(Boolean).join(' · '),bt(i,n)):`<div class="pr9 fu"><span class="vz">${ic('alerta')}</span><span><b>Vaga aberta</b><small>${v[1]}${q?` · ${q[1]}, ${q[2]}`:''}</small></span>${vaz(i)||'<span></span>'}</div>`});
 return `<div class="pt9">${h}</div>`}
const DL9=['domingo','segunda','terça','quarta','quinta','sexta','sábado'],DS9=['dom','seg','ter','qua','qui','sex','sáb'],wd9=x=>new Date(Date.UTC(...x)).getUTCDay();
const pas9=x=>ix(...x)<HD-1,tela9=(n,arq)=>{if(window.parent!==window){parent.postMessage({emTela:n},'*');return}location.href=/\/\d\d\.html$/.test(location.pathname)?n.slice(0,2)+'.html'+(n[2]?n.slice(2):''):arq};
/* Analisar um problema: abre a mensagem na Caixa de entrada, que mostra o caminho de volta. v = o que restaurar aqui */
function caixa9(k,de,v){try{sessionStorage.setItem('em46',k);sessionStorage.setItem('vt46',de);sessionStorage.setItem('v'+de,JSON.stringify(v))}catch(e){}tela9('46','46-pedidos.html')}
const volta9=de=>{let v=null;try{if(sessionStorage.getItem('vt'+de))v=JSON.parse(sessionStorage.getItem('v'+de));['vt'+de,'v'+de].forEach(k=>sessionStorage.removeItem(k))}catch(e){}return v};
