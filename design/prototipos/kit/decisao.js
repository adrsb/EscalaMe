/* Padrão de decisão (ADR 0022): na lista só Analisar; o pedido abre por extenso e termina sempre com Aprovar, Negar e Devolver.
   Divergência não impede: avisa antes de confirmar. A página trata em x(): apr, capr (confirmado), rec, crec, aj2, enc, ver; antes, if(decisaoX(k,v))return */
const MOT=['Cobertura da guarnição','Descanso','Horas','Fora do prazo','Limite do mês','Outro'];
const mai8d=t=>t.charAt(0).toUpperCase()+t.slice(1);
/* largo = o pedido inteiro, em duas colunas; sem ele, a gaveta comum (aviso, motivo) */
function abre8d(html,largo){abreGav(html);const g=$('#gav');g.classList.toggle('lg8d',!!largo);g.scrollTop=0}
/* C: [checagem, estado, explicação]; estado 1 confere, 2 atenção, 0 grave. O que diverge vem primeiro */
const chk8d=C=>`<ul class="ch8d">${C.slice().sort((a,b)=>(a[1]===1)-(b[1]===1)).map(x=>`<li class="${x[1]===1?'':'x'} ${x[1]===0?'cr':''}">${ic(x[1]===1?'check':'alerta')}<span><b>${x[0]}.</b> ${mai8d(x[2])}.</span></li>`).join('')}</ul>`;
const pe8d=(ids,apr)=>`<div class="rg9">${apr||`<button class="btn br" data-x="apr:${ids}">Aprovar</button>`}<button class="btn" data-x="rec:${ids}">Negar</button><button class="btn" data-x="aj2:${ids}">Devolver</button><span class="lk2"><button data-x="enc:${ids}">Enviar ao comandante</button></span></div>`;
/* o: {tit, txt, x, rot, volta} quando a decisão não é um pedido (tela 46, problema da escala) */
function aviso8d(sobre,D,id,o={}){abre8d(`${cab(sobre,o.tit||'Aprovar com divergência?')}
  ${chk8d(D)}
  <small style="font:500 var(--f1)/1.5 var(--t);color:var(--suave)">${o.txt||'Se confirmar, o pedido é aprovado mesmo assim e a divergência fica registrada na decisão.'}</small>
  <div class="rg9"><button class="btn br" data-x="${o.x||'capr'}:${id}">${o.rot||'Aprovar mesmo assim'}</button><button class="btn" data-x="${o.volta||'ver'}:${id}">Voltar</button></div>`)}
function negar8d(sobre,tit,ids,voltar){abre8d(`${cab(sobre,tit)}
  <h3>Motivo</h3><div class="mt8d">${MOT.map(m=>bchip(m,'mot:'+m,UI.mt===m)).join('')}</div>
  <h3><label for="msgR">Mensagem (opcional)</label></h3><textarea class="tx8d" id="msgR" placeholder="Ex.: proponha outro dia, sem plantão no dia anterior"></textarea>
  <div class="rg9"><button class="btn br" data-x="crec:${ids}">Negar</button><button class="btn" data-x="ver:${voltar}">Voltar</button></div>`)}
function decisaoX(k,v){if(k!=='mot')return 0;UI.mt=v;document.querySelectorAll('.mt8d .chp').forEach(c=>{const on=c.dataset.x==='mot:'+v;c.classList.toggle('on',on);c.setAttribute('aria-pressed',on)});return 1}
