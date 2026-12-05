// Motion das telas para os vídeos (?demo=1). Entrada escalonada genérica + cenas por tela.
(function(){const q=new URLSearchParams(location.search);if(!q.get('demo'))return;
const id=q.get('s'),mob=!!document.querySelector('.tela');document.documentElement.classList.add('demo');if(mob)document.body.classList.add('demo-m');
const alvos=[];const nav=document.querySelector('nav');if(nav)alvos.push(...nav.children);
const top=document.querySelector('main>.top,.mtop');if(top)alvos.push(top);
document.querySelectorAll('main .c,main .faixa,.mc>*,.tabbar').forEach(e=>{if(!e.parentElement.closest('.c,.faixa')&&!alvos.includes(e))alvos.push(e)});
alvos.sort((a,b)=>a.compareDocumentPosition(b)&2?1:-1).forEach((e,i)=>{e.classList.add('mv');e.style.setProperty('--i',i)});
document.body.classList.add('pre');
const achar=(t,sel='*',raiz=document)=>[...raiz.querySelectorAll(sel)].filter(e=>e.textContent.includes(t)).sort((a,b)=>a.textContent.length-b.textContent.length)[0];
const troca=(e,html)=>{e.classList.add('troca-t','saindo');setTimeout(()=>{},0);e.__novo=html};
window.demo={achar,
 entra(){document.body.classList.remove('pre')},
 aperta(t){const b=achar(t,'.btn,.bt,.selo,span');b.classList.add('ap');return b},
 solta(t){document.querySelectorAll('.ap').forEach(b=>b.classList.remove('ap'))},
 some(e){e.classList.add('some');e.style.maxHeight=e.offsetHeight+'px';e.offsetHeight;e.classList.add('fora')},
 volta(e){e.classList.remove('fora')},
 // troca de texto em dois tempos: some (saindo) e depois aparece com o novo conteúdo
 sai(e){e.classList.add('troca-t','saindo')},
 entraTexto(e,html){e.innerHTML=html;e.classList.remove('saindo')},
 toast(v){const t=document.querySelector('.toast');if(t)t.classList.toggle('escondido',!v)},
 rola(y){(document.scrollingElement||document.body).scrollTop=y}
};
document.querySelectorAll('.toast').forEach(t=>t.classList.add('escondido'));
// cenas por tela
window.cena={};
if(/^03-painel-escalante/.test(id)){
 const linha=()=>achar('UR-03 sem condutor hoje',mob?'.li':'.lin');
 cena.estado={};
 cena.resolve=()=>{demo.some(linha())};
 cena.efeitos=()=>{
  const sel=[...document.querySelectorAll('.selo')].find(s=>/2 críticos/.test(s.textContent));if(sel){demo.sai(sel);cena.estado.sel=sel}
  const g=[...document.querySelectorAll('.selo')].filter(s=>s.textContent.trim()==='2/3');g.forEach(s=>demo.sai(s));cena.estado.g=g;
  const cel=[...document.querySelectorAll('.ch,.ch-m')].filter(c=>c.textContent.trim()==='2/3')[0];if(cel){demo.sai(cel);cena.estado.cel=cel}
  const sem=mob?achar('sem condutor','b'):achar('sem militar','span');if(sem){const row=mob?sem:sem.parentElement;demo.sai(row);cena.estado.sem=row;cena.estado.semHtml=row.innerHTML}};
 cena.aplica=()=>{const e=cena.estado;
  if(e.sel)demo.entraTexto(e.sel,'1 crítico');
  e.g.forEach(s=>{s.classList.replace('s-crit','s-ok');demo.entraTexto(s,'3/3');s.classList.add('pisca-ok')});
  if(e.cel){e.cel.style.background='var(--ok-s)';e.cel.style.color='var(--ok)';demo.entraTexto(e.cel,'3/3')}
  if(e.sem){if(mob)demo.entraTexto(e.sem,'Melo');else demo.entraTexto(e.sem,`<span class="av-m" style="background:${COR[2]};color:#fff;border:0;width:26px;height:26px">ME</span><span style="font-size:12.5px;flex:1"><b>Cb BM Melo</b></span><span class="small" style="font-size:11px">Condutor · substituto</span>`)}
  const t=document.querySelector('.toast>span:nth-of-type(2)');if(t)t.textContent=mob?'Cb BM Melo escalado no UR-03 hoje.':'Cb BM Melo escalado no UR-03 hoje. Aviso enviado ao militar e ao grupo da escala.';demo.toast(true)};
 cena.saiTudo=()=>{const e=cena.estado;[e.sel,e.cel,e.sem,...(e.g||[])].forEach(x=>x&&demo.sai(x))};
 cena.desfaz=()=>{const e=cena.estado;demo.volta(linha());
  if(e.sel)demo.entraTexto(e.sel,'2 críticos');e.g.forEach(s=>{s.classList.replace('s-ok','s-crit');s.classList.remove('pisca-ok');demo.entraTexto(s,'2/3')});
  if(e.cel){e.cel.style.background='var(--crit-s)';e.cel.style.color='var(--crit)';demo.entraTexto(e.cel,'2/3')}
  if(e.sem)demo.entraTexto(e.sem,e.semHtml);
  const t=document.querySelector('.toast>span:nth-of-type(2)');if(t)t.textContent='Desfeito. O UR-03 voltou a ficar sem condutor.'};
}
})();
