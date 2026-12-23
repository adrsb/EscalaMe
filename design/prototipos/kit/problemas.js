/* A escala do exemplo (dezembro de 2026 e o rascunho de janeiro) e os problemas que ela tem: furo, sobreaviso incompleto e vaga aberta.
   Uma fonte só para a Escala geral (50), a Caixa de entrada (46), e o Operacional (05): resolver na Caixa tira o problema de todas.
   O que se muda ou corrige no Operacional fica em sessionStorage 's05' (MAN) e chega às outras telas. Carregar depois do kit.js.
   O que foi decidido fica em sessionStorage 's46' e vale enquanto a aba estiver aberta. */
const HY=2026,HM=11,HD=1,T0=Date.UTC(2026,11,1),MK0=HY*12+HM;
const nd=(y,m)=>new Date(Date.UTC(y,m+1,0)).getUTCDate();
const ix=(y,m,d)=>Math.round((Date.UTC(y,m,d)-T0)/864e5);
/* meses que Gerar (06) já montou nesta aba também estão em rascunho */
const fase=(y,m)=>{const k=y*12+m-MK0;let g='';try{g=k>1&&sessionStorage.getItem('ger')||''}catch(e){}return k<0?'fech':k===0?'atual':k===1||g.split(',').includes(`${y}-${m}`)?'rasc':'nao'};
const hs=n=>{let x=Math.imul((n+7)^0x5bd1e995,2654435761)>>>0;x^=x>>>15;return (x%1000)/1000};
const p2=n=>String(n).padStart(2,'0'),dm=(m,d)=>`${p2(d)}/${p2(m+1)}`,iso=(y,m,d)=>`${y}-${p2(m+1)}-${p2(d)}`;
const VAG=[['ABT-005','Comandante da guarnição'],['ABT-005','Condutor de ABT'],['ABT-005','Chefe da 1ª linha'],['ABT-005','Auxiliar da 1ª linha'],['USB-021','Condutor de USB'],['USB-021','Socorrista'],['USB-021','Socorrista'],['Guarita','Sentinela'],['Rádio','Rádio-operador']];
const EQ=[['1º Ten BM Nogueira','Cb BM Moura','1º Sgt BM Lima','Sd BM Barros','Cb BM Xavier','Sd BM Melo','Sd BM Pires','Sd BM Gomes','Sd BM Teles'],
 ['2º Ten BM Aguiar','Cb BM Cunha','2º Sgt BM Teixeira','Sd BM Viana','Cb BM Rocha','Sd BM Almeida','Sd BM Bento','Sd BM Dias','Sd BM Honorato'],
 ['1º Ten BM Peixoto','Cb BM Paiva','1º Sgt BM Otero','Sd BM Nunes','Cb BM Silveira','Sd BM Lopes','Sd BM Campos','Sd BM Neves','Sd BM Leal'],
 ['2º Ten BM Aragão','Cb BM Tavares','2º Sgt BM Duarte','Sd BM Abreu','Cb BM Uchoa','Sd BM Brito','Sd BM Ramos','Sd BM Zanin','Sd BM Ivo'],
 ['1º Sgt BM Esteves','2º Ten BM Vale','3º Sgt BM Farias','Sd BM Reis','3º Sgt BM Souza','Sd BM Freitas','Sd BM Costa','Sd BM Jesus','Sd BM Alves']];
/* dia: [o que falta (quem, por quê), guarnição, função, posição na equipe] */
const FURO={15:['auxiliar da 1ª linha (Reis, licença)','ABT-005','Auxiliar da 1ª linha',3],18:['socorrista (Lopes, férias)','USB-021','Socorrista',5],23:['socorrista (Lopes, férias)','USB-021','Socorrista',5],28:['socorrista (Lopes, férias)','USB-021','Socorrista',5]};
const FJ={8:['condutor de ABT (Tavares, curso)','ABT-005','Condutor de ABT',1],22:['socorrista (Campos, curso)','USB-021','Socorrista',6]};
/* extraordinárias: [nome, remunerada ou não, inscritos, vagas] */
const EXT={10:['Apoio à Defesa Civil','nrem',2,2],13:['Prevenção no Círio','nrem',3,4],19:['Operação Verão','rem',3,3],31:['Réveillon','rem',5,6]};
const XJ={16:['Operação Verão','rem',3,3],30:['Prevenção no Carnaval','nrem',2,4]};
/* a emergência soma, nunca suspende: operacional, remunerada e não remunerada seguem valendo (ADR 0007, 22/12) */
const EMG={d:[8,9],mot:'Cheia do rio (decreto de emergência)',esc:'prontidão · 12 de 12'};
/* o que cada função exige (ADR 0025); só condutor exige. Carteira maior vale para a menor (D dirige C e B). Quem não tem não entra na função, nem por troca. Na escala de emergência o curso é dispensado; a carteira não */
const CVE='curso de condutor de veículos de emergência',EXG={'Condutor de ABT':'D','Condutor de USB':'C','Condutor de AR':'B'};
const vagN=n=>EQ.map(q=>q.indexOf(n)).find(i=>i>=0)??-1,cnhN=n=>({1:'D',4:'C'})[vagN(n)]||'';
const exigeT=f=>EXG[f]?`carteira ${EXG[f]} e ${CVE}`:'',apto=(n,f)=>!EXG[f]||cnhN(n)>=EXG[f];
/* antiguidade: posto ou graduação (a promoção e a classificação desempatam no app). Menor = mais antigo */
const PST=['1º Ten','2º Ten','Subten','1º Sgt','2º Sgt','3º Sgt','Cb','Sd'],antN=n=>PST.indexOf(n.split(' BM ')[0])*100+Math.max(0,vagN(n));
/* adjunto do oficial: o mais antigo do dia depois do oficial de dia. O = ocup(...), io = vaga do oficial ou -1 */
const adjD=(O,io)=>O.map((n,i)=>i).filter(i=>O[i]&&i!==io).sort((a,b)=>antN(O[a])-antN(O[b]))[0]??-1;
let OK=0; /* simular: escala sem problemas */
const eqDe=(y,m,d)=>((ix(y,m,d)%5)+5)%5;
/* mudanças do escalante: dia -> {vaga: [quem entrou ou null, quem saiu, por quê]} */
let MAN={};
/* o que a geração em uso (kit/gerar.js) escalou diferente do exemplo: dia -> {vaga: militar}. Preenche furo; não é ajuste do escalante */
let GB={};const titV=(y,m,d)=>{const g=GB[iso(y,m,d)]||{};return EQ[eqDe(y,m,d)].map((n,i)=>g[i]||n)};
const min1=t=>t.charAt(0).toLowerCase()+t.slice(1);
const furo=(y,m,d)=>{const f=fase(y,m),e0=f==='atual'?OK?null:FURO[d]:f==='rasc'&&m===0?FJ[d]:null,e=e0&&!(GB[iso(y,m,d)]||{})[e0[3]]&&!AFV.some(z=>e0[0].includes('('+sob(z[0])+',')&&iso(y,m,d)>=z[1])?e0:null;if(e)return e;if(f!=='atual'&&f!=='rasc')return null;
 const z=Object.entries(MAN[iso(y,m,d)]||{}).find(z=>!z[1][0]);return z?[`${min1(VAG[z[0]][1])} (${sob(z[1][1])}, ${z[1][2]})`,...VAG[z[0]],+z[0]]:null};
const sob1=(y,m,d)=>fase(y,m)==='atual'&&d===20&&!OK; /* falta 1 de sobreaviso */
function extra(y,m,d){const f=fase(y,m);if(f==='atual')return EXT[d]?[...EXT[d],!OK&&EXT[d][2]<EXT[d][3]]:null;if(f==='rasc')return XJ[d]?[...XJ[d],XJ[d][2]<XJ[d][3]]:null;
 if(f==='fech'&&(d===12+(m%5)*2))return ['Prevenção em evento',m%2?'rem':'nrem',3,3,false];return null}
const inscr=(y,m,d)=>{const x=extra(y,m,d),e=eqDe(y,m,d);return x?EQ[(e+1)%5].slice(0,x[2]).concat(EQ[(e+3)%5].slice(0,Math.max(0,x[2]-9))):[]};
const emg=(y,m,d)=>fase(y,m)==='atual'&&EMG.d.includes(d);
/* afastamentos lançados (tela 12) somam ao exemplo; AFV = quem voltou antes: [militar, primeiro dia de volta] */
let AFX=[],AFV=[];
function afa(y,m,d){const k=iso(y,m,d),v=n=>AFV.some(z=>z[0]===n&&k>=z[1]),L=afa0(y,m,d).filter(t=>!v(t.split(' · ')[0]));AFX.forEach(z=>{if(k>=z.a&&k<=z.b&&!v(z.n)&&!L.some(t=>t.startsWith(z.n+' ·')))L.push(z.n+' · '+z.t)});return L}
function afa0(y,m,d){if(fase(y,m)==='atual'){const L=['Sd BM Vieira · férias'];if(d>=15&&d<=19)L.push('Sd BM Reis · licença');if(d>=18)L.push('Sd BM Lopes · férias');if(d>=20&&d<=23)L.push('2º Sgt BM Duarte · curso');if(d===22||d===23)L.push('Sd BM Abreu · atestado');return L}
 if(fase(y,m)==='rasc'){const L=[];if(d>=5&&d<=9)L.push('Cb BM Tavares · curso');if(d===1)L.push('Sd BM Lopes · férias');if(d>=18&&d<=26)L.push('Sd BM Campos · curso');L.push('Sd BM Vieira · curso');return L}
 const n=1+Math.floor(hs(y*400+m*31+Math.floor(d/8))*3),P=['Sd BM Abreu · férias','Cb BM Paiva · férias','Sd BM Bento · atestado','Sd BM Leal · curso'];return P.slice(0,n)}
/* feriados: 'mês-dia' (mês a partir de 0); f = feriado, meio = ponto facultativo */
const FN={'0-1':'Confraternização','2-19':'São José','3-21':'Tiradentes','4-1':'Dia do Trabalho','8-7':'Independência','8-13':'Criação do Território','9-12':'N. Sra. Aparecida','10-2':'Finados','10-15':'Proclamação','10-20':'Consciência Negra','11-25':'Natal'};
const FER=(y,m,d)=>{const f=FN[m+'-'+d];if(f)return [f,'f'];if(m===11&&(d===24||d===31))return ['Ponto facultativo','meio'];return null};
/* cor de cada ciclo na faixa do dia */
const CYC=['#9fb3dc','#dcb48f','#9fcfb0','#cfa3d6','#d9d08c'];
/* ---------- decisões guardadas ---------- */
let SOL={},TRO={},DHO={}; /* SOL: problema resolvido -> quem foi escalado; TRO: dia -> {sai: entra}, dos pedidos aprovados; DHO: horas que mudaram por pedido */
const S46=()=>{try{return JSON.parse(sessionStorage.getItem('s46'))}catch(e){return null}};
const guarda46=v=>{try{v?sessionStorage.setItem('s46',JSON.stringify(v)):['s46','n46'].forEach(k=>sessionStorage.removeItem(k))}catch(e){}};
/* s05: {man, et (etapa do ciclo: 'ano-mês-ciclo' -> 0 rascunho, 1 prévia, 2 divulgada), at (atraso ou saída antes), ac (sobreaviso acionado), ms (mensagem enviada), h (histórico)} */
/* novembro já traz duas correções e uma troca, e dezembro uma troca que ainda dá para desfazer, para o Histórico e o Dia mostrarem o mesmo */
const S05_0=()=>{const q=(d,i)=>EQ[eqDe(2026,10,d)][i],A=q(12,4),B=q(21,6),C=q(26,8),D=EQ[(eqDe(2026,10,26)+2)%5][8],J='2026-12-12',L='2026-12-13',U=EQ[eqDe(2026,11,12)][7],V=EQ[eqDe(2026,11,13)][7],tu=[V,U,'troca do escalante'],tv=[U,V,'troca do escalante'],u={g:'s0',D:[['man',J,'7',null,tu],['man',L,'7',null,tv]]};
 return {ver:VER05,man:{'2026-11-26':{8:[D,C,'troca do escalante']},[J]:{7:tu},[L]:{7:tv}},et:{},at:{'2026-11-12':{[A]:['at','08:35','Pane no carro']},'2026-11-21':{[B]:['sa','17:40','Mal-estar']}},ac:{},ms:{},ex:[],
  h:[['2026-11-12','12/11 08:40',`${sob(A)} chegou às 08:35. Motivo: Pane no carro`],['2026-11-21','21/11 17:50',`${sob(B)} saiu às 17:40. Motivo: Mal-estar`],['2026-11-26','24/11 15:10',`${sob(D)} no lugar de ${sob(C)}. Motivo: Consulta médica`],[J,'28/11 16:20',`${sob(V)} no lugar de ${sob(U)}. Motivo: Batizado do filho`,{...u}],[L,'28/11 16:20',`${sob(U)} no lugar de ${sob(V)}. Motivo: Batizado do filho`,{...u}]]}};
/* o exemplo mudou: sobe o número e o que ficou guardado na aba do navegador recomeça, em vez de esconder o que é novo */
const VER05=2;
const S05=()=>{let v=null;try{v=JSON.parse(sessionStorage.getItem('s05'))}catch(e){}return v&&v.ver===VER05?Object.assign(S05_0(),v):S05_0()};
const guarda05=v=>{try{v?sessionStorage.setItem('s05',JSON.stringify(v)):sessionStorage.removeItem('s05')}catch(e){}};
let ETS={};{const v=S05();MAN=v.man;ETS=v.et;GB=v.gb||{};AFX=v.af||[];AFV=v.av||[]}
/* etapa do ciclo: -1 não gerado, 0 rascunho, 1 prévia enviada, 2 divulgada, 3 fechada */
const etapa=(y,m,c)=>{const f=fase(y,m);return f==='fech'?3:f==='nao'?-1:ETS[`${y}-${m}-${c}`]??(f==='atual'&&c<1?2:0)};
/* quantas horas antes do plantão ainda dá para desfazer uma alteração (Configurações › Pedidos e prazos). Vale por mês: c47 = {'2027-01': 24}; sem ajuste, 12h */
function hDesf(k){let C={};try{C=JSON.parse(sessionStorage.getItem('c47'))||{}}catch(e){}const m=Object.keys(C).filter(z=>z<=k.slice(0,7)).sort().pop();return m?C[m]:12}
/* número do menu da Caixa: o que ela contou por último, com os problemas de agora */
const abertos=()=>probs().filter(p=>!SOL[p.k]).length;
function conta46(n){try{if(n==null){const v=S46();n=(v&&v.np!=null?v.n-v.np:15)+abertos()}sessionStorage.setItem('n46',n)}catch(e){}window.CONTA={46:n};const c=document.querySelector('.lx-it[data-lx="46"] .lx-c');if(c)c.textContent=n||'';if(window.parent!==window)window.parent.postMessage({emConta:n},'*')}
/* aplica o que a Caixa decidiu: v = {P:[{a,b,t,d,mes,st,cmd,mu}],sol} */
function aplica46(v){SOL=(v&&v.sol)||{};TRO={};DHO={};((v&&v.P)||[]).forEach(p=>{if(p.st!=='ok'||p.mes!=='dez')return;const t=(d,a,b)=>{const k=iso(HY,HM,d);(TRO[k]=TRO[k]||{})[a]=b};
  if(p.t==='pe'){t(p.d[0],p.a,p.b);t(p.d[1],p.b,p.a)}else if(p.t==='pv')t(p.d[0],p.a,p.b);(p.mu||[]).forEach(m=>DHO[m[0]]=(DHO[m[0]]||0)+m[3]-m[2])})}
/* a página voltou pelo botão do navegador: lê de novo o que mudou */
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
/* ---------- horas do mês (fictícias) ---------- */
const H12={Melo:132,Souza:132,Reis:132,Viana:134,Pires:136,Freitas:136,Otero:144,Zanin:148,Alves:148,Tavares:148,Barros:156,Rocha:156,Gomes:156,Nunes:156,Lima:156,Teles:156,Cunha:156,Xavier:156,Paiva:162,Duarte:164};
const H01={Cunha:135,Melo:132,Pires:134,Freitas:136,Honorato:140,Jesus:141,Esteves:162,Paiva:161};
const plOp=(y,m,n)=>Object.entries(SOL).filter(([k,N])=>k.endsWith('|op')&&k.startsWith(iso(y,m,1).slice(0,7))&&N.includes(n)).length;
const manH=(y,m,n)=>Object.entries(MAN).filter(([k])=>k.startsWith(iso(y,m,1).slice(0,7))).flatMap(z=>Object.values(z[1])).reduce((t,z)=>t+(z[0]===n?24:0)-(z[1]===n?24:0),0);
/* furos que a geração preencheu somam 24h; trocas de dia no mesmo mês não mudam as horas */
const gbH=(y,m,n)=>Object.entries(GB).filter(([k])=>k.startsWith(iso(y,m,1).slice(0,7))).reduce((t,[k,g])=>{const f=(fase(y,m)==='atual'?FURO:m===0?FJ:{})[+k.slice(8)];return t+(f&&g[f[3]]===n?24:0)},0);
function HRM(y,m,n){const f=fase(y,m);if(f==='nao'||!EQ.some(q=>q.includes(n))&&!OFD.includes(n))return null;const c=[...n].reduce((a,c)=>a+c.charCodeAt(0),0),h=144+Math.round(Math.abs(hs(c+m))*16);
 if(f==='fech')return n===EQ[0][3]?164:h;return ((f==='atual'?H12:H01)[sob(n)]??h)+24*plOp(y,m,n)+(f==='atual'?DHO[n]||0:0)+manH(y,m,n)+gbH(y,m,n)}
/* [abaixo de 144h, na faixa, acima de 160h] */
const MHR=(y,m)=>{if(fase(y,m)==='nao')return undefined;const H=EQ.flat().map(n=>HRM(y,m,n)),a=H.filter(h=>h<144).length,c=H.filter(h=>h>160).length;return [a,H.length-a-c,c]};
/* oficial de dia: o oficial do plantão, que sempre ocupa também uma vaga (ADR 0025): condutor, se a escala o pôs assim, ou comandante de uma guarnição, pela antiguidade. As horas contam uma vez. O dia se identifica por ele; o número da equipe só aparece com equipes fixas (Configurações do mês) */
const OFD=['1º Ten BM Nogueira','2º Ten BM Aguiar','1º Ten BM Peixoto','2º Ten BM Aragão','2º Ten BM Vale'];
/* quem ocupa cada vaga no dia: vazia (null), quem foi escalado para o furo, quem entrou por um pedido aprovado ou o titular */
const ocup=(y,m,d)=>{const fu=furo(y,m,d),k=iso(y,m,d),s=SOL[k+'|op'],t=TRO[k]||{},M=MAN[k]||{};const B=titV(y,m,d).map((n,i)=>fu&&fu[3]===i?(s?s[0]:null):t[n]||n),R=L=>L.map((n,i)=>M[i]?M[i][0]||(fu&&fu[3]===i?n:null):n),O=R(TRO[k]?segue(B):B),N=O.filter(Boolean);return new Set(N).size<N.length?R(B):O};
/* quem ocupa as vagas sem qualificação de cada guarnição, na ordem da antiguidade; condutor fica só como condutor. Guarnição com vaga aberta não muda */
function segue(O){const R=[...O];[...new Set(VAG.map(v=>v[0]))].forEach(g=>{const I=VAG.map((v,i)=>i).filter(i=>VAG[i][0]===g&&!EXG[VAG[i][1]]);if(I.some(i=>!O[i]))return;
  I.map(i=>O[i]).sort((a,b)=>antN(a)-antN(b)).forEach((n,j)=>R[I[j]]=n)});return R}
/* quem é o oficial de dia: o mais antigo de serviço. Se não houver oficial, a tela avisa */
const ofD=(y,m,d)=>ocup(y,m,d).filter(Boolean).sort((a,b)=>antN(a)-antN(b))[0]||OFD[eqDe(y,m,d)],semOf=(y,m,d)=>!/Ten BM/.test(ofD(y,m,d));
/* muda quem ocupa a vaga (null = vaga aberta). A vaga que a Caixa preencheu continua sendo dela */
function poeVaga(y,m,d,i,n,por){const k=iso(y,m,d),fu=furo(y,m,d);if(fu&&fu[3]===i&&SOL[k+'|op']){if(n)SOL[k+'|op']=[n];else delete SOL[k+'|op'];const v=S46();if(v){v.sol=SOL;guarda46(v)}return}
 const M=MAN[k]=MAN[k]||{},sai=M[i]?M[i][1]:ocup(y,m,d)[i];if(n===sai)delete M[i];else M[i]=[n,sai,por];if(!Object.keys(M).length)delete MAN[k]}
/* funções sem qualificação seguem a antiguidade dentro da guarnição: depois de uma troca, o mais antigo comanda, e assim por diante */
function ordena(x){const O=ocup(...x);segue(O).forEach((n,i)=>{if(n!==O[i])poeVaga(...x,i,n,'funções por antiguidade')})}
/* por que quem está na vaga não é o titular */
const notaVaga=(y,m,d,i)=>{const k=iso(y,m,d),M=(MAN[k]||{})[i],fu=furo(y,m,d),q=titV(y,m,d)[i];if(M&&M[0])return `no lugar de ${sob(M[1])}, ${M[2]}`;if(fu&&fu[3]===i&&SOL[k+'|op']){const r=fu[0].match(/\((.+), (.+)\)$/);return `cobre ${r[1]}, ${r[2]}`}const n=ocup(y,m,d)[i],T=TRO[k]||{},sai=Object.keys(T).find(z=>T[z]===n);return !n||n===q?'':sai?`no lugar de ${sob(sai)}, pedido aprovado`:'funções por antiguidade'};
/* os dois do sobreaviso; quem saiu para cobrir o furo do dia dá lugar ao próximo da lista */
const sobre=(y,m,d)=>{const q=EQ[(eqDe(y,m,d)+2)%5],k=iso(y,m,d),op=SOL[k+'|op']||[],s=SOL[k+'|sob'];return [q[5],q[6]].map((n,i)=>i&&sob1(y,m,d)?(s?s[0]:null):op.includes(n)?q[7]:n)};
/* ---------- problemas ---------- */
const NP={op:'Furo',sob:'Sobreaviso incompleto',rem:'Vaga aberta',nrem:'Vaga aberta'};
/* todo problema de hoje em diante, resolvido ou não: {k, x:[a,m,d], e, n (quantos faltam)} */
function probs(){const R=[];for(let i=0;i<nd(HY,HM)-HD+1+31;i++){const D=new Date(T0+i*864e5),x=[D.getUTCFullYear(),D.getUTCMonth(),D.getUTCDate()],s=iso(...x),fu=furo(...x),ex=extra(...x);
  if(fu)R.push({k:s+'|op',x,e:'op',n:1,fu});if(sob1(...x))R.push({k:s+'|sob',x,e:'sob',n:1});if(ex&&ex[4])R.push({k:s+'|'+ex[1],x,e:ex[1],n:ex[3]-ex[2],ex})}return R}
const viz=(x,n)=>{const D=new Date(Date.UTC(...x)+n*864e5);return [D.getUTCFullYear(),D.getUTCMonth(),D.getUTCDate()]};
/* último dia do afastamento que o militar está cumprindo em x */
const volta=(n,x)=>{const m=z=>afa(...z).find(q=>q.startsWith(n+' ·')),t=m(x);let y=x;for(let i=0;i<120&&m(viz(y,1))===t;i++)y=viz(y,1);return dm(y[1],y[2])};
const mai1=t=>t.charAt(0).toUpperCase()+t.slice(1);
/* quem pode cobrir, do mais ao menos indicado. ck: [checagem, estado, explicação]; ja: dias de outros problemas para os quais o app já indica este militar */
function cobre(p,ja={}){const {x,e}=p,q=eqDe(...x),fora=afa(...x).map(z=>z.split(' · ')[0]),so=sobre(...x),hj=ocup(...x),an=ocup(...viz(x,-1)),pr=ocup(...viz(x,1)),op=e==='op',f=op&&p.fu[2],ins=inscr(...x),L=[];
 EQ.forEach((Q,j)=>Q.forEach((n,i)=>{if(op&&(!apto(n,f)||n===(((MAN[iso(...x)]||{})[p.fu[3]]||[])[1]))||fora.includes(n)||hj.includes(n)||ins.includes(n)||e==='sob'&&(so.includes(n)||j!==(q+2)%5&&j!==(q+3)%5))return;
  const ha=HRM(x[0],x[1],n),hd=op?ha+24:ha,ck=[],D=ja[n]||[],dv=viz(x,-1),dp=viz(x,1);
  const ou=op&&VAG[i][1]!==f;
  ck.push(ou?['Função',2,`é ${min1(VAG[i][1])} na ${VAG[i][0]}; ${EXG[f]?'tem '+exigeT(f):'a vaga não exige qualificação'}`]:['Função',1,op?`ocupa a mesma função, ${min1(f)}`:VAG[i][1].toLowerCase()]);
  ck.push(so.includes(n)&&!(SOL[p.k]||[]).includes(n)?['Disponibilidade',2,`está de sobreaviso no dia; o sobreaviso passa para ${sob(EQ[(q+2)%5][7])}`]:['Disponibilidade',1,'está de folga no dia']);
  ck.push(an.includes(n)?['Descanso',0,`sai do plantão do dia ${dm(dv[1],dv[2])} às 08:00, sem 24h de folga`]:pr.includes(n)?['Descanso',0,`entra de plantão em ${dm(dp[1],dp[2])}, sem 24h de folga`]:['Descanso',1,'pelo menos 24h antes e depois']);
  if(op)ck.push(['Horas',hd>160?2:1,hd>160?`chega a ${hd}h, ${hd-160}h acima do máximo`:hd<144?`fica com ${hd}h, ainda abaixo de 144h`:`fica com ${hd}h, na faixa de 144 a 160h`]);
  else ck.push(['Horas',ha>160?2:1,`está com ${ha}h no mês${ha>160?', acima do máximo':''}`]);
  const s=ck.some(c=>c[1]===0)?0:ck.some(c=>c[1]===2)?2:1,s2=s===1&&op&&hd+24*D.length>160?2:s;
  L.push({n,i,ck,s,ha,hd,ja:D,o:[1,2,0].indexOf(s2)*1e4+(ou?5e3:0)+(op?(hd+24*D.length)*10:D.length*100+Math.abs(j-(q+3)%5)*20+(i===(e==='sob'?7:2)?0:i+1))})}));
 return L.sort((a,b)=>a.o-b.o)}
/* indicação do app para cada problema aberto, por data, sem pôr o mesmo militar em tudo */
let PLm='',PL={};
function plano(){const m=JSON.stringify([SOL,TRO,OK,GB]);if(m===PLm)return PL;const ja={};PL={};probs().filter(p=>!SOL[p.k]).forEach(p=>{const C=cobre(p,ja),N=C.slice(0,p.n);PL[p.k]={p,N:N.map(c=>c.n),C};N.forEach(c=>(ja[c.n]=ja[c.n]||[]).push(dm(p.x[1],p.x[2])))});PLm=m;return PL}
/* [militar, por quê], para mostrar ao lado do problema */
function SUG(x,l){const r=plano()[iso(...x)+'|'+l[0]];if(!r||!r.N.length)return null;const c=r.C[0];return [c.n,c.s!==1?mai1(c.ck.find(k=>k[1]!==1)[2]).replace(/^./,z=>z.toLowerCase()).split(';')[0]:l[0]==='op'?`de folga, fica com ${c.hd}h`:'de folga no dia']}
