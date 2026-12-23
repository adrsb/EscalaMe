/* números dos Relatórios (33, 24, 51, 52) e do banco de horas: fictícios, iguais em todas as telas e coerentes com kit/problemas.js */
const LIMB=48,AD9=['Cb BM Cunha'],mi9=n=>n.replace(' BM','');
const sem9=t=>[...t].reduce((a,c)=>(a*31+c.charCodeAt(0))%9973,7);
const TODOS=()=>EQ.flat();
/* o mês de um militar: h horas, ex extraordinárias, bh saldo do banco no fim do mês, af dias afastado, pm permutas */
function mes9(n,y,m){const h=HRM(y,m,n),q=sem9(n+y+m);let af=0;for(let d=1;d<=nd(y,m);d++)if(afa(y,m,d).some(z=>z.startsWith(n+' ·')))af++;
 return {n,h:af>5&&fase(y,m)==='fech'?Math.round(h*(1-af/nd(y,m))/12)*12:h,ex:q%5<2?[6,8,12][q%3]:0,bh:saldo9(n).s,af,pm:q%7===0?1:0,ad:AD9.includes(n)}}
const faixa9=m=>m.h>160&&!(m.ad&&m.h<=180)?'cr':m.h<144&&!m.af?'am':'ok';
/* saldo do banco: [movimentos], s total, v = próximo vencimento [dia, horas] */
function saldo9(n){const q=sem9(n),t=n==='Sd BM Costa'?24:[20,0,0,-12,36,0,6,0,-6,24,0,12,0,-24,0,18][q%16],M=[];
 if(t>0){const a=Math.ceil(t*.4/2)*2,ven=['2027-01-15','2027-02-28','2027-01-28','2027-03-31'][q%4];M.push(['30/11','Fechou novembro acima da faixa',t-a],['31/10','Fechou outubro acima da faixa',a]);return {s:t,M,v:[ven,a]}}
 if(t<0)M.push(['30/11','Fechou novembro abaixo da faixa',t]);return {s:t,M,v:null}}
const h9=v=>(v>0?'+':v<0?'−':'')+Math.abs(v)+'h';
const sd9=v=>`<span class="sd9"><i>${v?`<s class="${v<0?'n':''}" style="${v>0?'left':'right'}:50%;width:${Math.abs(v)/LIMB*50}%"></s>`:''}</i><b>${h9(v)}</b></span>`;
/* vagas da operacional no mês: [preenchidas, total, furos] */
function cob9(y,m){let t=0,f=0;for(let d=1;d<=nd(y,m);d++){t+=VAG.length;const q=furo(y,m,d);if(q&&!SOL[iso(y,m,d)+'|op'])f++}if(fase(y,m)==='fech')f=Math.max(1,12-((y-2026)*12+m)+Math.round(hs(y*13+m)*2));return [t-f,t,f]}
const pct9=(a,b)=>(a/b*100).toFixed(1).replace('.',',')+'%';
/* abre a ficha do militar */
const ficha9=n=>{try{sessionStorage.setItem('ficha',n)}catch(e){}tela9('11','11-perfil-militar.html')};
/* linha dos meses: L = [[rótulo, valor]], de mn a mx */
function graf9(L,mn,mx,u,tit){const W=560,H=200,X=i=>44+i*(W-88)/(L.length-1),Y=v=>H-34-(v-mn)/(mx-mn)*(H-70);
 return `<svg class="gr9" viewBox="0 0 ${W} ${H}" role="img" aria-label="${tit}: ${L.map(l=>l[0]+' '+String(l[1]).replace('.',',')+u).join(', ')}"><line class="g" x1="20" x2="${W-20}" y1="${H-26}" y2="${H-26}"/><path d="${L.map((l,i)=>(i?'L':'M')+X(i)+' '+Y(l[1])).join(' ')}" fill="none" stroke="var(--ok)" stroke-width="2.5" stroke-linejoin="round"/>${L.map((l,i)=>`<circle cx="${X(i)}" cy="${Y(l[1])}" r="${i===L.length-1?5:3.5}" fill="${i===L.length-1?'var(--ok)':'var(--cartao)'}" stroke="var(--ok)" stroke-width="2"/><text class="v" x="${X(i)}" y="${Y(l[1])-12}" text-anchor="middle">${String(l[1]).replace('.',',')}${u}</text><text x="${X(i)}" y="${H-8}" text-anchor="middle">${l[0]}</text>`).join('')}</svg>`}
/* os próximos plantões de um militar: [dia, vaga] */
const prox9=(n,q=5,de=0)=>{const L=[];for(let i=de;i<62&&L.length<q;i++){const k=soma9(HOJE9,i),x=px9(k);if(!gera9(x))break;const v=ocup(...x).indexOf(n);if(v>=0)L.push([k,VAG[v]])}return L};
const dia9=k=>DL9[wd9(px9(k))].replace(/^./,c=>c.toUpperCase())+', '+dm9(k);
