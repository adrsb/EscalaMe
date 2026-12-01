// Telas v2: incrementos inspirados no codexrui.com (referência visual; código próprio).
const COR=['#c9603f','#7a5a4a','#3d6fb6','#1f7345','#8a5a05','#4b3f6b','#9e1b14','#5a6b7a','#b0704a'];
const avA=(t,i,x,y)=>`<span class="av-a" style="left:${x}px;top:${y}px;background:${COR[i%COR.length]}">${t}</span>`;
// odômetro: '1|4>5|4' -> dígito rolando de 4 para 5
const odo=s=>`<span class="odo">${s.split('|').map(p=>p.includes('>')?`<i class="rl" data-a="${p.split('>')[0]}" data-b="${p.split('>')[1]}">${p.split('>')[1]}</i>`:`<i>${p}</i>`).join('')}</span>`;
const pil=(arr,on=0)=>`<div class="pil">${arr.map((t,i)=>`<span class="${i===on?'on':''}">${t}</span>`).join('')}</div>`;

function anel(pct){
  const R=78,C=2*Math.PI*R,cx=95,cy=95;
  const ini=['LI','SO','CO','NU','AL','BA','RE'];
  const pos=ini.map((t,i)=>{const a=-Math.PI/2+i*(2*Math.PI/ini.length);return avA(t,i,cx+R*Math.cos(a),cy+R*Math.sin(a))}).join('');
  return `<div class="anel"><svg width="190" height="190"><circle cx="95" cy="95" r="${R}" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="6"/>
  <circle cx="95" cy="95" r="${R}" fill="none" stroke="#f04428" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C*pct} ${C}" transform="rotate(-90 95 95)"/></svg>
  ${pos}<div class="mid"><div><b>${Math.round(pct*100)}%</b><span>composição<br>coberta hoje</span></div></div></div>`;
}
function gauge(v,max){
  const a=Math.PI*(v/max);const r=78,cx=90,cy=92;
  const x=cx-r*Math.cos(a),y=cy-r*Math.sin(a);
  return `<div class="gauge"><svg width="180" height="104"><path d="M12 92 A78 78 0 0 1 168 92" fill="none" stroke="var(--linha)" stroke-width="14" stroke-linecap="round"/>
  <path d="M12 92 A78 78 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="url(#gg)" stroke-width="14" stroke-linecap="round"/>
  <defs><linearGradient id="gg"><stop offset="0" stop-color="#f5b3a8"/><stop offset="1" stop-color="#cc200d"/></linearGradient></defs>
  <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="var(--cartao)" stroke="var(--brasa)" stroke-width="3"/></svg>
  <div class="v"><b>${v} min</b><span class="mono" style="font-size:11px">meta ${max/2} min</span></div></div>`;
}

S['03-painel-escalante-v2']={html:()=>shell('painel','Terça, 1 de dezembro · 1º GBM','Boa noite, Cap BM Ferreira',`
<div class="faixa">
 <div class="col" style="gap:12px;flex:1;position:relative">
  <div class="lin"><span class="chip-v"><i></i>Ciclo 1 · dia 1 de 15</span><span class="chip-v">Prévia enviada · 31 de 42 confirmaram</span></div>
  <h2 style="font:600 34px/1.1 var(--d);letter-spacing:-.02em;margin:0">O ciclo 1 está <span class="it" style="font-size:40px">quase fechado</span></h2>
  <div class="lin" style="gap:34px;margin-top:4px">
   ${[['1|4','no plantão de hoje'],['5|/|6','setores completos'],['3|8>9','militares na faixa']].map(k=>`<div><div style="font:600 30px var(--d)">${odo(k[0])}</div><span class="r" style="letter-spacing:.04em;text-transform:none;font-size:12px">${k[1]}</span></div>`).join('')}
  </div>
  <div class="lin" style="margin-top:6px"><span class="btn cl">${ic('escala','s')}Abrir a escala</span><span class="btn vd">${ic('wa','s')}Lembrar quem não respondeu</span></div>
 </div>
 ${anel(.83)}
 <div class="col" style="width:250px;gap:10px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:20px;padding:14px;position:relative">
  <div class="lin esp"><b style="font:600 15px var(--d)">Hoje</b><span class="r" style="font-size:10px">08:00 → 08:00</span></div>
  <div class="lin" style="gap:4px">${['S|30','T|01','Q|02','Q|03','S|04','S|05'].map((d,i)=>`<div style="flex:1;text-align:center;padding:6px 0;border-radius:12px;background:${i==1?'#fff':'transparent'};color:${i==1?'#1b1719':'#c9b8be'};font:500 10px var(--t)">${d.split('|')[0]}<b style="display:block;font:600 14px var(--d);color:${i==1?'#1b1719':'#f7f3f4'}">${d.split('|')[1]}</b></div>`).join('')}</div>
  ${[['Xerife do dia','1º Sgt BM Lima'],['UR-03','sem condutor'],['Sobreaviso','4 do ciclo 2']].map((x,i)=>`<div class="lin esp" style="font-size:12px;padding:4px 0;border-top:1px solid rgba(255,255,255,.08)"><span style="color:#c9b8be">${x[0]}</span><b style="color:${i==1?'#ff8f87':'#f7f3f4'}">${x[1]}</b></div>`).join('')}
 </div>
</div>
<div style="display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:16px;flex:1;min-height:0">
 <div class="c">
  <div class="lin esp"><div><span class="r">Equidade · ciclo 1</span><h2>Horas por militar</h2></div>${pil(['Horas','Noturnas','Fds'])}</div>
  <div class="hbars">${[['LI',.62],['SO',.74],['RO',.44,'96h'],['CO',.7],['AL',.6],['BA',.5],['NU',.62],['RE',.68],['PI',.66],['FE',.58]].map(b=>`<div><u class="${b[2]?'on':''}" data-v="${b[2]||''}" style="height:${b[1]*100}%"></u><span>${b[0]}</span></div>`).join('')}</div>
  <div class="sep"></div>
  <div class="lin esp"><div class="nm"><b>Cb BM Rocha</b><span>Operação · Condutor · atestado em 01 e 02/12</span></div><span class="selo s-crit">faltam 48h</span></div>
  <div class="meta"><i style="width:44%"></i><b style="left:66%"><span>mín 144h</span></b><b style="left:88%"><span>máx 192h</span></b></div>
  <div class="lin esp"><span class="mono">${odo('9|6')}h no ciclo</span><span class="btn al" style="padding:7px 12px;font-size:12px">Mover para o ciclo 2</span></div>
 </div>
 <div class="col" style="gap:16px;min-height:0">
  <div class="c" style="flex:1">
   <div class="lin esp"><span class="r">Pedidos de impedimento · 3</span><span class="selo s-br">após a divulgação</span></div>
   <div class="deck" style="margin-top:22px"><div class="cd b3" style="top:0">&nbsp;</div><div class="cd b2" style="top:0">&nbsp;</div>
    <div class="cd fr"><div class="lin"><span class="av-m" style="background:${COR[3]};color:#fff;border:0">NU</span><div class="nm"><b>Sd BM Nunes</b><span>Sex 04/12 · ABT-12 · Combatente</span></div><span class="selo s-ne" style="margin-left:auto">72h antes</span></div>
    <div class="small" style="margin:8px 0 10px">Consulta médica agendada. ${ic('clip','s')} comprovante.pdf</div>
    <div class="lin"><span class="btn" style="flex:1;justify-content:center;padding:8px">Recusar</span><span class="btn br" style="flex:1.6;justify-content:center;padding:8px">Aceitar e escolher substituto</span></div></div></div>
   <div class="col" style="gap:6px;margin-top:auto">${[['RE','Sd BM Reis','Sáb 05/12 · Guarita','curso'],['SO','3º Sgt BM Souza','Ter 08/12 · UR-03','família']].map((x,i)=>`<div class="lin" style="font-size:12.5px"><span class="av-m" style="background:${COR[i+6]};color:#fff;border:0">${x[0]}</span><b>${x[1]}</b><span class="small">${x[2]}</span><span class="selo s-ne" style="margin-left:auto;padding:4px 8px">${x[3]}</span></div>`).join('')}</div>
  </div>
  <div class="c"><div class="lin esp"><span class="r">Sobreaviso · resposta média</span><span class="selo s-ok">dentro da meta</span></div>${gauge(18,60)}<span class="small" style="text-align:center">2 acionamentos no ciclo · chegada ao quartel</span></div>
 </div>
 <div class="c feed">
  <div class="lin esp"><span class="r">Atividade</span>${pil(['Tudo','Escala','Avisos'])}</div>
  ${[['s-crit','alerta','<b>Cb BM Rocha</b> afastado por atestado (01 e 02/12). Documento anexado.','há 12 min · Cap BM Ferreira'],
     ['s-nt','volta','Quarto 00:00–01:00 trocado: Sd BM Nunes → Sd BM Costa, autorizado pelo xerife.','há 40 min · Sd BM Costa'],
     ['s-ok','check','<b>31 militares</b> confirmaram a prévia do ciclo 1.','há 2 h'],
     ['s-am','alerta','Qualificação de condutor do <b>Sd BM Nunes</b> vence em 10/12.','hoje · sistema'],
     ['s-ap','wa','Aviso da alteração enviado ao grupo da escala.','ontem · 3º Sgt BM Souza']].map(f=>`<div class="it-f"><span class="ico-f selo ${f[0]}" style="padding:0">${ic(f[1],'s')}</span><div class="col" style="gap:2px"><span>${f[2]}</span><span class="small" style="font-size:11px">${f[3]}</span></div></div>`).join('')}
 </div>
</div>`)};

function grade2(rows,cols){
  return `<table><colgroup><col style="width:190px">${cols.map(()=>'<col>').join('')}<col style="width:120px"></colgroup>
  <tr><th>Militar</th>${cols.map(c=>`<th style="text-align:center">${c}</th>`).join('')}<th style="text-align:right">Horas · faixa</th></tr>
  ${rows.map(r=>`<tr><td class="nm" style="padding-left:0"><b>${r[0]}</b><span>${r[1]}</span></td>${r[2].map(x=>{if(x==='.')return '<td style="padding:0 3px"><span class="f">·</span></td>';const [cls,t]=x.split(':');return `<td style="padding:0 3px"><span class="ch ${cls.replace(/\+/g,' ')}">${t}</span></td>`}).join('')}
  <td style="text-align:right;padding-right:0"><div class="h ${r[4]||''}" style="font-size:14px">${r[5]?odo(r[5]):r[3]}</div><div class="meta" style="height:5px;margin:5px 0 0"><i style="width:${r[6]}%;${r[4]?'background:var(--crit)':''}"></i><b style="left:66%;top:-3px;bottom:-3px;width:1.5px"></b><b style="left:88%;top:-3px;bottom:-3px;width:1.5px"></b></div></td></tr>`).join('')}
  <tr><td class="nm" style="padding-left:0;padding-top:14px"><b>Composição mínima</b><span>setores completos no dia</span></td>${cols.map((c,i)=>{const v=[4,4,6,6,6,5,6,6,6,6,5,6,6,6,6][i];return `<td style="padding:14px 3px 0"><span class="ch" style="background:${v<6?'var(--crit-s)':'var(--ok-s)'};color:${v<6?'var(--crit)':'var(--ok)'}">${v}/6</span></td>`}).join('')}<td class="h" style="padding-top:14px">87%</td></tr></table>`;
}
const EX2=EXEMPLO.map(r=>[r[0],r[1],r[2].map(x=>x.replace('ATESTADO','ATEST.')),r[3],r[4]]).map((r,i)=>{const pct={0:55,1:66,2:44,3:66,4:55,5:41,6:55}[i];return [r[0],r[1],r[2],r[3],r[4],null,pct]});
EX2[3]=[EX2[3][0],EX2[3][1],['o:24h','.','.','o+fx+drag:24h','.','.','o:24h','.','sa:SA','.','.','o:24h','o:24h','.','.'],'144h','', '1|2>4|4>4h',66];

S['05-escala-ciclo-v2']={html:()=>shell('escala','1º GBM · Escala ordinária · Geração nº 4 com 3 ajustes manuais','Ciclo 1 · <span class="it" style="font-size:30px">01 a 15 de dezembro</span>',`
<div class="lin esp"><div class="lin" style="gap:12px">${pil(['Ciclo 1 · 01–15','Ciclo 2 · 16–31'])}${pil(['Plantões','Por setor','Sobreaviso','Quarto de hora'])}</div>
<div class="lin"><span class="btn" style="color:var(--suave)">${ic('seta','s')}Comandos <span class="kbd">Ctrl K</span></span><span class="btn">${ic('hist','s')}Gerações</span><span class="btn">${ic('volta','s')}Gerar novamente</span><span class="btn p">Salvar escala</span></div></div>
<div style="display:grid;grid-template-columns:1fr 300px;gap:16px;flex:1;min-height:0">
<div class="c" style="padding:16px 18px;position:relative">${grade2(EX2,dias(1,15))}
<div class="lin" style="gap:14px;margin-top:4px"><span class="selo s-br">Ordinária</span><span class="selo s-am">SA · Sobreaviso</span><span class="selo s-ap">Militar de apoio</span><span class="selo s-ne" style="border:1px dashed var(--fraco)">Afastamento</span><span class="small lin">contorno = ajuste manual · traços = mínimo e máximo da faixa</span></div>
<div class="flut" style="right:22px;bottom:64px;width:330px"><div class="lin esp"><b style="font:600 14px var(--d)">Plantão movido</b><span class="kbd" style="background:transparent;color:#c9b8be;border-color:rgba(255,255,255,.2)">Ctrl Z</span></div>
<span style="font-size:12.5px;color:#d9cfd3">Sd BM Costa · 03/12 → 04/12. Agora com 144h no ciclo, dentro da faixa.</span>
<div class="lin"><span class="tg-p" style="background:rgba(240,68,40,.18);color:#ff6a52">Ajuste manual</span><span class="tg-p" style="background:rgba(255,255,255,.08)">Motivo: preferência</span></div></div>
</div>
<div class="col" style="gap:12px"><div class="c"><span class="r">Alertas do ciclo · 4</span>
${[['s-crit','UR-03 sem condutor em 01 e 02/12','Cb BM Rocha afastado. Sugestão: 3º Sgt BM Souza (canga do ciclo 2).'],['s-br','Cb BM Rocha abaixo do mínimo','96h de 144h. Mover para o ciclo 2 para completar?'],['s-am','Qualificação vencendo','Sd BM Nunes · Condutor vence em 10/12.'],['s-ne','Preferência não atendida','Sd BM Costa pediu folga mínima de 2 dias (04 → 07).']].map(a=>`<div class="col" style="gap:4px;padding:8px 0;border-bottom:1px solid var(--linha)"><span class="selo ${a[0]}">${ic('alerta','s')}${a[1]}</span><span class="small">${a[2]}</span></div>`).join('')}</div>
<div class="c"><span class="r">Cangas de ciclo</span>${[['Cb BM Rocha','3º Sgt BM Souza','Condutor'],['Sd BM Costa','Sd BM Pires','Socorrista']].map(c=>`<div class="lin esp" style="font-size:13px"><b>${c[0]}</b><span class="mono">⇄</span><b>${c[1]}</b></div><span class="small" style="margin-top:-6px">${c[2]} · ciclo 1 ⇄ ciclo 2</span>`).join('')}<span class="btn" style="justify-content:center">Trocar de ciclo</span></div></div></div>`)};

S['18-paleta-comandos-v2']={html:()=>S['05-escala-ciclo-v2'].html()+`<div class="veu" style="place-items:start center;padding-top:120px"><div class="paleta">
<div class="q">${ic('seta')}<span>afastar ro<span style="border-left:2px solid var(--brasa);margin-left:1px"></span></span><span class="kbd" style="margin-left:auto">Esc</span></div>
<div class="grp"><span>Ações</span>
<div class="op on">${ic('afast','s')}<span>Afastar <b>Cb BM Rocha</b> · lançar atestado ou afastamento</span><span class="kbd" style="margin-left:auto">Enter</span></div>
<div class="op">${ic('volta','s')}<span>Trocar <b>Cb BM Rocha</b> de ciclo (canga: 3º Sgt BM Souza)</span></div>
<div class="op">${ic('escala','s')}<span>Ver plantões de <b>Cb BM Rocha</b> no ciclo 1</span></div></div>
<div class="grp" style="border-top:1px solid var(--linha)"><span>Ir para</span>
<div class="op">${ic('militares','s')}<span>Perfil do militar · Cb BM Rocha</span><span class="small" style="margin-left:auto">Militares</span></div>
<div class="op">${ic('setores','s')}<span>Setor UR-03 · guarnição de hoje</span><span class="small" style="margin-left:auto">Setores</span></div></div>
<div class="lin" style="padding:10px 22px;border-top:1px solid var(--linha);gap:16px"><span class="small lin"><span class="kbd">↑↓</span>navegar</span><span class="small lin"><span class="kbd">Enter</span>executar</span><span class="small lin" style="margin-left:auto">Também: “gerar escala”, “ir para ciclo 2”, “exportar 01 a 07”</span></div>
</div></div>`};

S['09-quarto-de-hora-v2']={html:()=>{
  const mil=[['LI','Lima','xerife'],['SO','Souza'],['NU','Nunes'],['AL','Almeida'],['BA','Barros'],['CO','Costa'],['RE','Reis'],['PI','Pires'],['AP','Apoio op.','externo']];
  const di=['06–08','08–10','10–12','12–14','14–16','16–18','18–20','20–22'];
  const no=['22–23','23–00','00–01','01–02','02–03','03–04','04–05','05–06'];
  const dQ=[0,1,2,3,4,5,6,7], nQ=[1,6,5,4,3,8,7,2];
  const cols=`54px repeat(${mil.length},1fr)`;
  const linha=(h,who,noite,k)=>`<span class="hh">${h}</span>${mil.map((m,j)=>{let c='';if(j===who)c=noite?'n':'e';if(noite&&k===2&&j===5)c='tr';if(noite&&k===2&&j===2)c='x';return `<span class="d ${c}"></span>`}).join('')}`;
  return shell('escala','1º GBM · Plantão de terça, 01/12 · Guarita sem sentinela','Quarto de hora',`
<div style="display:grid;grid-template-columns:1fr 340px;gap:16px;flex:1;min-height:0">
<div class="c" style="position:relative">
 <div class="lin esp"><div><span class="r">Distribuição de hoje</span><h2>9 no revezamento · <span class="it" style="font-size:22px">guarita</span></h2></div><div class="lin">${pil(['Hoje','Ciclo 1'])}<span class="btn">${ic('volta','s')}Redistribuir</span><span class="btn p">Salvar</span></div></div>
 <div class="dots" style="grid-template-columns:${cols}">
  <span></span>${mil.map((m,i)=>`<div style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:3px"><span class="av-m" style="background:${COR[i]};color:#fff;border:0">${m[0]}</span><span style="font:600 11px var(--t)">${m[1]}</span><span style="font:500 10px var(--t);color:var(--suave)">${m[2]||'&nbsp;'}</span></div>`).join('')}
  <span class="r" style="grid-column:1/-1;margin-top:4px;color:var(--ambar-t)">☀ Diurnos · 2h</span>
  ${di.map((h,k)=>linha(h,dQ[k],false,k)).join('')}
  <span class="r" style="grid-column:1/-1;margin-top:6px;color:var(--noite-t)">☾ Noturnos · 1h</span>
  ${no.map((h,k)=>linha(h,nQ[k],true,k)).join('')}
 </div>
</div>
</div>
<div class="col" style="gap:16px">
<div class="c"><span class="r">Quartos no ciclo</span>
<div class="hbars" style="height:120px">${[['LI',.3],['SO',.75],['NU',.8],['AL',.7],['BA',.6],['CO',.9,'9'],['RE',.7],['PI',.65],['AP',.3]].map(b=>`<div><u class="${b[2]?'on':''}" data-v="${b[2]||''}" style="height:${b[1]*100}%"></u><span>${b[0]}</span></div>`).join('')}</div>
<span class="small">Sd BM Costa tem mais quartos porque está de dobra (prioridade 2).</span></div>
<div class="c"><span class="r">Regras</span>
<div class="lin" style="gap:10px"><div class="campo" style="flex:1"><label>Diurno</label><div class="in">2h</div></div><div class="campo" style="flex:1"><label>Noturno</label><div class="in">1h</div></div><div class="campo" style="flex:1"><label>Início</label><div class="in">06:00</div></div></div>
<div class="campo"><label>Prioridade (arraste)</label>${['1. Antiguidade','2. Dobra ou triplica','3. Menos quartos no ciclo'].map((p,i)=>`<div class="in" style="font-size:13px;${i==1?'border-color:var(--brasa);box-shadow:0 8px 20px rgba(204,32,13,.18);transform:rotate(-1deg)':''}">${p}<span class="ph">⋮⋮</span></div>`).join('')}</div>
<div class="lin esp" style="font-size:13px"><span>Xerife só no turno 06–08</span><i class="tg on"></i></div>
<div class="lin esp" style="font-size:13px"><span>Apoio externo no revezamento</span><i class="tg on"></i></div></div>
<div class="flut" style="position:relative"><div class="lin esp"><b style="font:600 14px var(--d)">Troca de hoje</b><span class="bt" style="width:26px;height:26px;background:transparent;border-color:rgba(255,255,255,.2);color:#fff">${ic('x','s')}</span></div>
 <div class="lin"><span class="tg-p" style="background:var(--brasa);color:var(--sobre-brasa)">00:00–01:00</span><span class="tg-p" style="background:rgba(255,255,255,.08)">Nunes → Costa</span></div>
 <span style="font-size:12px;color:#d9cfd3;line-height:1.45">Registrada por Sd BM Costa às 19:12, com autorização verbal do xerife do dia (1º Sgt BM Lima).</span>
</div></div>`)}};

S['17-celular-v2']={cheio:true,html:()=>`<div style="height:900px;display:flex;gap:48px;align-items:center;justify-content:center;background:var(--fundo)">
${[0,1].map(k=>`<div style="width:390px;height:800px;border-radius:48px;background:var(--fundo);border:10px solid var(--carvao);overflow:hidden;display:flex;flex-direction:column;box-shadow:var(--sombra-el)">
<div style="padding:18px 20px 10px;display:flex;justify-content:space-between;font:600 13px var(--t)"><span>22:23</span><span>●●● ▮</span></div>
<div style="padding:0 18px;flex:1;display:flex;flex-direction:column;gap:12px;overflow:hidden">
${k==0?`<div><div class="eyebrow">Terça, 01/12 · Ciclo 1</div><h1 style="font-size:24px">Bom plantão, <span class="it" style="font-size:28px">Sd BM Costa</span></h1></div>
<div class="faixa" style="padding:18px;border-radius:24px;flex-direction:column;align-items:stretch;gap:8px"><span class="r" style="position:relative">Próximo plantão</span><span style="font:600 30px var(--d);position:relative">Sex, 04/12</span><span class="chip-v" style="align-self:flex-start">08:00 → 08:00 · ABT-12 · Socorrista</span></div>
<div class="c"><div class="lin esp"><span class="r">Minhas horas no ciclo</span><span class="selo s-ok">na faixa</span></div><div class="lin" style="align-items:baseline;gap:8px"><span class="n" style="font-size:34px">${odo('1|2>4|4>4')}h</span><span class="mono">faixa 144h–192h</span></div><div class="meta" style="margin-top:22px"><i style="width:66%"></i><b style="left:66%"><span>mín</span></b><b style="left:88%"><span>máx</span></b></div></div>
<div class="c feed"><span class="r">Avisos</span><div class="it-f"><span class="ico-f selo s-nt" style="padding:0">${ic('volta','s')}</span><span>Seu quarto de hora mudou para 00:00–01:00 hoje.</span></div><div class="it-f"><span class="ico-f selo s-br" style="padding:0">${ic('escala','s')}</span><span>Plantão movido para sexta, 04/12. Confirme até amanhã.</span></div></div>`:
`<div><div class="eyebrow">Afastamento</div><h1 style="font-size:24px">Lançar <span class="it" style="font-size:28px">atestado</span></h1></div>
<div class="c" style="gap:12px"><div class="campo"><label>Militar</label><div class="in">Cb BM Rocha<span class="ph">▾</span></div></div>
<div class="lin" style="gap:10px"><div class="campo" style="flex:1"><label>Início</label><div class="in">01/12</div></div><div class="campo" style="flex:1"><label>Fim</label><div class="in">02/12</div></div></div>
<div class="lin esp" style="font-size:13px"><span>Abate a carga do mês</span><i class="tg on"></i></div>
<div class="campo"><label>Documento</label><div class="up" style="--p:68%">${ic('clip','s')}<span>atestado-rocha.pdf</span><span class="mono" style="margin-left:auto">68%</span></div></div>
<div class="campo"><label>Substituto em 01/12 · UR-03 Condutor</label><div class="in">3º Sgt BM Souza<span class="selo s-ok" style="padding:3px 8px">canga</span></div></div></div>
<span class="btn br" style="justify-content:center;padding:14px">Lançar e avisar</span>`}
</div><div class="tabbar">${['painel','escala','afast','militares','sino'].map((n,i)=>{const on=(k==0&&i==0)||(k==1&&i==2);return on?`<span style="width:48px;display:grid;place-items:center;position:relative;height:66px"><span class="curva">${ic(n)}</span><span class="lbl">${k==0?'Início':'Afastar'}</span></span>`:`<span class="ic" style="width:48px">${ic(n)}</span>`}).join('')}</div></div>`).join('')}</div>`};

// estado da escala: rascunho → prévia → confirmações → publicada, com prazo
const ESTADO=(claro)=>{const st=[['Rascunho','gerado 30/11',2],['Prévia','envio 09/12',1],['Confirmações','48h · até 11/12',0],['Publicada','16/12',0]];
 const c1=claro?'var(--tinta)':'#fff',c2=claro?'var(--suave)':'#c9b8be',ln=claro?'var(--linha)':'rgba(255,255,255,.16)';
 return `<div style="display:grid;grid-template-columns:repeat(4,1fr);position:relative;margin:4px 0 2px"><i style="position:absolute;left:12.5%;right:12.5%;top:9px;height:2px;background:${ln}"></i><i style="position:absolute;left:12.5%;width:12%;top:9px;height:2px;background:var(--brasa)"></i>
 ${st.map(x=>`<div style="text-align:center;position:relative"><span style="display:block;margin:0 auto 6px;width:20px;height:20px;border-radius:50%;${x[2]==2?'background:var(--brasa);box-shadow:0 0 0 5px rgba(240,68,40,.25)':x[2]==1?'background:'+(claro?'var(--cartao)':'#2a2226')+';border:2px dashed var(--brasa)':'background:'+(claro?'var(--cartao)':'#2a2226')+';border:2px solid '+ln}"></span><b style="display:block;font:600 12px var(--t);color:${x[2]?c1:c2}">${x[0]}</b><span style="font:500 10.5px var(--t);color:${c2}">${x[1]}</span></div>`).join('')}</div>`};
/* v3 · painel do escalante: atenção primeiro, próximos 7 dias, guarnição de hoje, horas que escalam para 42 */
const ATENCAO=[['s-crit','UR-03 sem condutor hoje','Cb BM Rocha afastado por atestado','Sugerir substituto','br'],
 ['s-crit','Guarita sem sentinela amanhã','02/12 · quarto de hora ainda não gerado','Gerar quarto','p'],
 ['s-br','Cb BM Rocha 48h abaixo do mínimo','96h de 144h no ciclo 1','Mover de ciclo',''],
 ['s-ne','Rascunho do ciclo 2 tem 4 conflitos','prévia vai aos militares em 09/12','Revisar','']];
const SETS7=[['ABT-12',4,[4,4,4,4,3,4,4]],['UR-03',3,[2,2,3,3,3,3,3]],['Guarita',1,[0,0,1,1,0,1,1]],['Sala de rádio',1,[1,1,1,1,1,1,1]],['Apoio operacional',1,[1,1,1,1,1,1,1]]];
const PED7={'2|4':1,'0|4':0};// Guarita sáb: pedido pendente
const GUARN=[['ABT-12','4/4','s-ok',[['LI','1º Sgt BM Lima','Chefe de guarnição · xerife',0],['SO','3º Sgt BM Souza','Condutor',1],['NU','Sd BM Nunes','Combatente',3],['RE','Sd BM Reis','Combatente',4]]],
 ['UR-03','2/3','s-crit',[['AL','Sd BM Almeida','Socorrista · apoio',5],['TE','Sd BM Teles','Socorrista',6],[null,'Condutor','sem militar',0]]],
 ['Sala de rádio','1/1','s-ok',[['VA','Sd BM Vaz','Rádio-operador',7]]],
];
S['03-painel-escalante-v3']={html:()=>shell('painel','Terça, 1 de dezembro · 1º GBM','Boa noite, Cap BM Ferreira',`
<div style="display:grid;grid-template-columns:1.1fr 1fr;gap:16px">
 <div class="faixa" style="padding:20px 24px">
  <div class="col" style="gap:10px;flex:1;position:relative">
   <div class="lin esp"><span class="chip-v"><i></i>Ciclo 1 em andamento · dia 1 de 15</span><span class="r" style="color:#c9b8be;text-transform:none;letter-spacing:0;font-size:12px">14 no plantão · 5/6 setores · 39 na faixa</span></div>
   <h2 style="font:600 26px/1.1 var(--d);letter-spacing:-.02em;margin:0">Ciclo 2 <span class="it" style="font-size:32px">em rascunho</span> · prévia em 8 dias</h2>
   ${ESTADO()}
   <div class="lin" style="margin-top:2px"><span class="btn cl">${ic('escala','s')}Revisar o rascunho do ciclo 2</span><span class="btn vd">Abrir o ciclo 1</span></div>
  </div>
 </div>
 <div class="c" style="gap:4px;padding:16px 18px">
  <div class="lin esp" style="margin-bottom:4px"><div class="lin"><span class="r">Atenção agora</span><span class="selo s-crit" style="padding:3px 8px">2 críticos</span></div><span class="small">ordem de gravidade</span></div>
  ${ATENCAO.map(a=>`<div class="lin" style="padding:5px 0;border-top:1px solid var(--linha);gap:10px"><i style="width:8px;height:8px;border-radius:50%;flex:none;background:var(--${a[0]=='s-crit'?'crit':a[0]=='s-br'?'brasa':a[0]=='s-am'?'ambar':'fraco'})"></i><div class="nm" style="flex:1;min-width:0"><b style="font-size:13px">${a[1]}</b><span>${a[2]}</span></div><span class="btn ${a[4]}" style="padding:6px 11px;font-size:11.5px">${a[3]}</span></div>`).join('')}
 </div>
</div>
<div style="display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:16px;flex:1;min-height:0">
 <div class="col" style="gap:16px;min-height:0">
  <div class="c">
   <div class="lin esp"><div><span class="r">Próximos 7 dias</span><h2>Composição por setor</h2></div><span class="btn" style="padding:7px 12px;font-size:12px">Ver o ciclo</span></div>
   <table style="border-spacing:4px 5px;font-size:12px"><colgroup><col style="width:132px">${'<col>'.repeat(7)}</colgroup>
    <tr><th style="padding:0 4px"></th>${['Ter 01','Qua 02','Qui 03','Sex 04','Sáb 05','Dom 06','Seg 07'].map((d,i)=>`<th style="text-align:center;padding:0;line-height:1.3;${i==0?'color:var(--brasa-t)':''}">${d.replace(' ','<br>')}</th>`).join('')}</tr>
    ${SETS7.map((s,r)=>`<tr><td style="padding:0 4px;font:600 12.5px var(--t)">${s[0]}</td>${s[2].map((v,d)=>{const ped=PED7[r+'|'+d]!==undefined;const ok=v>=s[1];const bg=ped?'var(--ambar-s)':ok?'var(--ok-s)':'var(--crit-s)',fg=ped?'var(--ambar-t)':ok?'var(--ok)':'var(--crit)';return `<td style="padding:0"><span class="ch" style="background:${bg};color:${fg};height:26px;line-height:26px;font-size:11px">${ped?'pedido':v+'/'+s[1]}</span></td>`}).join('')}</tr>`).join('')}
   </table>
   <div class="leg" style="display:flex;gap:14px;font:500 11px var(--t);color:var(--suave)"><span><i style="display:inline-block;width:9px;height:9px;border-radius:3px;background:var(--ok-s);margin-right:5px"></i>completo</span><span><i style="display:inline-block;width:9px;height:9px;border-radius:3px;background:var(--crit-s);margin-right:5px"></i>falta gente</span><span><i style="display:inline-block;width:9px;height:9px;border-radius:3px;background:var(--ambar-s);margin-right:5px"></i>pedido de impedimento</span></div>
  </div>
  <div class="c" style="flex:1;gap:8px">
   <div class="lin esp"><span class="r">Pedidos de impedimento · 2</span><span class="selo s-br" style="padding:4px 8px">responder até 72h antes</span></div>
   ${[['NU','Sd BM Nunes','Sex 04/12 · ABT-12 · consulta médica',3,1],['RE','Sd BM Reis','Sáb 05/12 · Guarita · curso',4,0]].map(p=>`<div class="lin" style="gap:10px;padding:6px 0;border-top:1px solid var(--linha)"><span class="av-m" style="background:${COR[p[3]]};color:#fff;border:0">${p[0]}</span><div class="nm" style="flex:1"><b>${p[1]}</b><span>${p[2]}</span></div>${p[4]?`<span class="btn" style="padding:6px 11px;font-size:11.5px">Recusar</span><span class="btn br" style="padding:6px 11px;font-size:11.5px">Aceitar e substituir</span>`:`<span class="btn" style="padding:6px 11px;font-size:11.5px">Analisar</span>`}</div>`).join('')}
  </div>
 </div>
 <div class="c" style="gap:6px">
  <div class="lin esp"><div><span class="r">Guarnição de hoje</span><h2>08:00 → 08:00</h2></div>${pil(['Hoje','Amanhã'])}</div>
  ${GUARN.map(g=>`<div style="margin-top:6px"><div class="lin esp" style="margin-bottom:2px"><b style="font:600 13px var(--d)">${g[0]}</b><span class="selo ${g[2]}" style="padding:3px 8px">${g[1]}</span></div>
   ${g[3].map(m=>m[0]?`<div class="lin" style="gap:9px;padding:2px 0"><span class="av-m" style="background:${COR[m[3]]};color:#fff;border:0;width:26px;height:26px">${m[0]}</span><span style="font-size:12.5px;flex:1"><b>${m[1]}</b></span><span class="small" style="font-size:11px">${m[2]}</span></div>`
    :`<div class="lin" style="gap:9px;padding:4px 0"><span class="av-m" style="width:26px;height:26px;border:1.5px dashed ${m[1]=='Condutor'?'var(--crit)':'var(--fraco)'};background:transparent">${ic(m[1]=='Condutor'?'alerta':'hist','s')}</span><span style="font-size:12.5px;flex:1;${m[1]=='Condutor'?'color:var(--crit)':''}"><b>${m[1]}</b></span><span class="small" style="font-size:11px;${m[1]=='Condutor'?'color:var(--crit)':''}">${m[2]}</span></div>`).join('')}</div>`).join('')}
  <div class="col" style="margin-top:auto;gap:4px;padding-top:8px;border-top:1px solid var(--linha);font-size:12px"><div class="lin esp"><span style="color:var(--suave)">Guarita</span><b>quarto de hora · 9 no revezamento</b></div><div class="lin esp"><span style="color:var(--suave)">Sobreaviso</span><b>4 militares do ciclo 2</b></div></div>
 </div>
 <div class="c" style="gap:8px">
  <div class="lin esp"><div><span class="r">Horas no ciclo 1</span><h2>42 militares</h2></div><span class="btn" style="padding:7px 12px;font-size:12px">Equidade</span></div>
  <div style="display:flex;height:14px;border-radius:999px;overflow:hidden;gap:3px;margin-top:4px"><i style="flex:3;background:var(--crit)"></i><i style="flex:38;background:linear-gradient(90deg,#ef3f20,var(--brasa))"></i><i style="flex:1;background:var(--ambar)"></i></div>
  <div class="lin esp" style="font-size:12px"><span><b style="color:var(--crit)">3</b> abaixo</span><span><b>38</b> dentro da faixa</span><span><b style="color:var(--ambar-t)">1</b> acima</span></div>
  <div class="sep" style="margin:4px 0"></div>
  <span class="r">Fora da faixa</span>
  ${[['RO','Cb BM Rocha','96h de 144h · atestado','faltam 48h','s-crit','Mover de ciclo',2],['BA','Sd BM Barros','88h de 160h · expediente','faltam 72h','s-crit','Ver escala',5],['LI','1º Sgt BM Lima','196h de 192h máx.','4h acima','s-am','Rever',0]].map(o=>`<div class="col" style="gap:5px;padding:7px 0;border-top:1px solid var(--linha)"><div class="lin" style="gap:9px"><span class="av-m" style="background:${COR[o[6]]};color:#fff;border:0">${o[0]}</span><div class="nm" style="flex:1"><b>${o[1]}</b><span>${o[2]}</span></div><span class="selo ${o[4]}" style="padding:4px 8px">${o[3]}</span></div>
   <div class="lin" style="gap:8px;padding-left:37px"><div class="meta" style="flex:1;height:5px;margin:0"><i style="width:${o[4]=='s-am'?92:o[0]=='TA'?55:o[0]=='BA'?40:44}%;${o[4]=='s-am'?'background:var(--ambar)':''}"></i><b style="left:66%;top:-3px;bottom:-3px;width:1.5px"></b><b style="left:88%;top:-3px;bottom:-3px;width:1.5px"></b></div><span style="font:600 11.5px var(--t);color:var(--brasa-t)">${o[5]} →</span></div></div>`).join('')}
  <div class="sep" style="margin:2px 0"></div><span class="r">Equidade do ciclo</span>
  ${[['Quartos noturnos','diferença máx. 2','s-ok'],['Plantões em fim de semana','diferença máx. 1','s-ok'],['Feriado 08/12','4 escalados · rodízio ok','s-ne']].map(x=>`<div class="lin esp" style="font-size:12.5px"><span style="color:var(--suave)">${x[0]}</span><span class="selo ${x[2]}" style="padding:3px 8px">${x[1]}</span></div>`).join('')}
 </div>
</div>`)};

/* 19 · quem pode cobrir (gaveta lateral sobre o painel) */
const CAND=[['ME','Cb BM Melo','Ciclo 2 · canga do Cb BM Rocha',2,24,['canga','condutor válido até 10/12','folga há 3 dias'],'Mais indicado'],
 ['PR','3º Sgt BM Prado','Ciclo 2 · Chefe de guarnição',4,32,['condutor válido','sobreaviso hoje'],''],
 ['PI','Sd BM Pires','Ciclo 2 · Socorrista',6,24,['condutor válido','folga há 2 dias'],'']];
const NAOPODE=[['Sd BM Nunes','plantão ontem · descanso mínimo de 24h'],['Sd BM Reis','sem qualificação de condutor'],['Sd BM Lopes','férias até 30/12']];
function cobrir(compacto){return `
 <div class="lin" style="gap:6px;flex-wrap:wrap">${['qualificado','descanso mínimo','livre no dia','dentro da faixa'].map(f=>`<span class="selo s-ok" style="padding:4px 9px">${ic('check','s')}${f}</span>`).join('')}</div>
 <span class="r" style="margin-top:4px">3 podem cobrir · ordem sugerida</span>
 ${CAND.map((c,i)=>`<div style="border:1px solid ${i==0?'var(--brasa)':'var(--linha)'};background:${i==0?'var(--brasa-s)':'transparent'};border-radius:16px;padding:12px 14px;display:flex;flex-direction:column;gap:8px">
  <div class="lin" style="gap:10px"><span class="av-m" style="background:${COR[c[3]]};color:#fff;border:0;width:34px;height:34px">${c[0]}</span><div class="nm" style="flex:1"><b>${c[1]}</b><span>${c[2]}</span></div>${c[6]?`<span class="selo s-br" style="padding:4px 8px">${c[6]}</span>`:''}</div>
  <div class="lin" style="gap:8px"><span class="mono" style="font-size:11.5px;width:96px">${c[4]}h no ciclo</span><div class="meta" style="flex:1;height:5px;margin:0"><i style="width:${c[4]/2.2}%"></i><b style="left:66%;top:-3px;bottom:-3px;width:1.5px"></b><b style="left:88%;top:-3px;bottom:-3px;width:1.5px"></b></div></div>
  <div class="lin" style="gap:6px;flex-wrap:wrap">${c[5].map(t=>`<span class="selo ${/até|sobreaviso/.test(t)?'s-am':'s-ne'}" style="padding:3px 8px;font-size:11px">${t}</span>`).join('')}${i==0?'':`<span class="btn" style="margin-left:auto;padding:5px 11px;font-size:11.5px">Escolher</span>`}</div></div>`).join('')}
 <details open style="font-size:12.5px"><summary class="r" style="list-style:none;margin:2px 0 6px">Não podem · 3</summary>${NAOPODE.map(n=>`<div class="lin esp" style="padding:4px 0;color:var(--suave)"><span>${n[0]}</span><span style="font-size:11.5px">${n[1]}</span></div>`).join('')}</details>`}
S['19-quem-pode-cobrir']={html:()=>S['03-painel-escalante-v3'].html()+`<div class="veu" style="place-items:stretch end;padding:16px"><div class="modal" style="width:500px;height:100%;border-radius:28px;gap:12px;overflow:hidden">
 <div class="lin esp"><div><div class="eyebrow">UR-03 · Condutor · Ter 01/12 · 08:00 → 08:00</div><h1 style="font-size:26px">Quem pode <span class="it" style="font-size:30px">cobrir?</span></h1></div><span class="bt">${ic('x','s')}</span></div>
 <div class="lin" style="gap:10px;padding:10px 12px;border-radius:14px;background:var(--crit-s);color:var(--crit);font-size:12.5px">${ic('afast','s')}<span>Vaga de <b>Cb BM Rocha</b>, afastado por atestado (01 e 02/12)</span></div>
 ${cobrir()}
 <div class="lin" style="margin-top:auto;gap:10px"><span class="lin" style="font-size:12.5px;gap:8px;flex:1"><i class="tg on"></i>Avisar no grupo da escala</span><span class="btn br" style="padding:13px 18px">Escalar Cb BM Melo</span></div></div></div>`};

/* 20 · passagem de serviço às 08:00 (xerife confirma quem assumiu) */
const PASS=[['ABT-12',[['LI','1º Sgt BM Lima','Chefe de guarnição','ok','07:41',0],['SO','3º Sgt BM Souza','Condutor','ok','07:52',1],['NU','Sd BM Nunes','Combatente','ok','07:48',3],['RE','Sd BM Reis','Combatente','at','08:25',4]]],
 ['UR-03',[['AL','Sd BM Almeida','Socorrista · apoio','ok','07:39',5],['TE','Sd BM Teles','Socorrista','ok','07:55',6],['ME','Cb BM Melo','Condutor · substituto','ok','07:58',2]]],
 ['Sala de rádio',[['VA','Sd BM Vaz','Rádio-operador','pend','—',7]]]];
const stBtn=(st)=>['ok','at','fl'].map(k=>{const on=k===st;const lab={ok:'Presente',at:'Atrasado',fl:'Faltou'}[k],cls={ok:'s-ok',at:'s-am',fl:'s-crit'}[k];return `<span class="selo ${on?cls:'s-ne'}" style="padding:5px 10px;${on?'':'opacity:.75'}">${on&&k=='ok'?ic('check','s'):''}${lab}</span>`}).join('');
S['20-passagem-servico']={html:()=>shell('escala','Terça, 01/12 · troca às 08:00 · xerife 1º Sgt BM Lima','Passagem de <span class="it" style="font-size:30px">serviço</span>',`
<div style="display:grid;grid-template-columns:1fr 360px;gap:16px;flex:1;min-height:0">
 <div class="c" style="gap:6px">
  <div class="lin esp"><span class="r">Quem assumiu o plantão</span><span class="small">toque para marcar · hora real de chegada</span></div>
  ${PASS.map(g=>`<b style="font:600 14px var(--d);margin-top:8px">${g[0]}</b>${g[1].map(m=>`<div class="lin" style="gap:12px;padding:7px 0;border-top:1px solid var(--linha)"><span class="av-m" style="background:${COR[m[5]]};color:#fff;border:0;width:32px;height:32px">${m[0]}</span><div class="nm" style="width:240px"><b>${m[1]}</b><span>${m[2]}</span></div><div class="lin" style="gap:6px">${stBtn(m[3])}</div><span class="mono" style="margin-left:auto;font-size:13px;${m[3]=='at'?'color:var(--ambar-t)':''}">${m[4]}</span>${m[3]=='at'?'<span class="selo s-am" style="padding:3px 8px">+25 min</span>':''}</div>`).join('')}`).join('')}
  <div class="lin" style="gap:12px;padding:7px 0;border-top:1px solid var(--linha);color:var(--suave);font-size:12.5px">${ic('hist','s')}Guarita: quarto de hora com 9 militares, confirmado à parte pelo sentinela de cada turno</div>
 </div>
 <div class="col" style="gap:16px">
  <div class="c"><span class="r">Resumo da passagem</span>
   <div class="lin" style="align-items:baseline;gap:8px"><span class="n">${odo('6>7')}</span><span class="mono">de 8 confirmados</span></div>
   <div class="meta" style="margin:10px 0 4px"><i style="width:88%"></i></div>
   ${[['Presentes','7','s-ok'],['Atrasos','1 · 25 min','s-am'],['Faltas','0','s-ne'],['A confirmar','1','s-ne']].map(r=>`<div class="lin esp" style="font-size:13px"><span style="color:var(--suave)">${r[0]}</span><span class="selo ${r[2]}" style="padding:3px 9px">${r[1]}</span></div>`).join('')}</div>
  <div class="c"><span class="r">Viaturas e material</span>
   ${[['ABT-12','pronta · 3/4 de água'],['UR-03','pronta · maca ok']].map(v=>`<div class="lin esp" style="font-size:13px"><b>${v[0]}</b><span class="selo s-ok" style="padding:3px 9px">${v[1]}</span></div>`).join('')}
   <div class="in" style="font-size:13px"><span class="ph">Observações da passagem…</span></div></div>
  <div class="c" style="gap:12px"><div class="lin esp" style="font-size:13px"><span style="color:var(--suave)">Recebe de</span><b>2º Sgt BM Prado · xerife de 30/11</b></div>
   <span class="btn br" style="justify-content:center;padding:14px">Confirmar e assinar a passagem</span>
   <span class="small" style="text-align:center">Os horários reais ficam no histórico e alimentam as análises de pontualidade e cobertura.</span></div>
 </div>
</div>`)};

/* 21 · mensagem pronta do plantão de amanhã */
const MSG=`*Plantão de quarta, 02/12 · 08:00 → 08:00*
Xerife do dia: 1º Sgt BM Lima

*ABT-12*
• 1º Sgt BM Lima (chefe)
• 3º Sgt BM Souza (condutor)
• Sd BM Costa · Sd BM Nunes

*UR-03*
• Cb BM Melo (condutor, substitui Cb BM Rocha)
• Sd BM Almeida · Sd BM Teles

*Sala de rádio:* Sd BM Vaz
*Guarita:* quarto de hora no app
*Sobreaviso:* Sd BM Pires, Sd BM Reis

Mudanças desde ontem: Cb BM Rocha afastado (atestado) até 02/12.
Escala completa: escalame.app/1gbm/02-12`;
const bolha=(w)=>`<div style="background:var(--ok-s);color:var(--tinta);border-radius:18px 18px 4px 18px;padding:14px 16px;font:400 13px/1.5 var(--t);white-space:pre-wrap;max-width:${w}px;box-shadow:var(--sombra)">${MSG.replace(/\*([^*]+)\*/g,'<b>$1</b>')}<div style="text-align:right;font:500 10.5px var(--t);color:var(--suave);margin-top:4px">22:23 ✓✓</div></div>`;
S['21-mensagem-plantao']={html:()=>S['03-painel-escalante-v3'].html()+`<div class="veu"><div class="modal" style="width:880px;flex-direction:row;gap:24px;padding:24px">
 <div style="flex:1;background:var(--fundo);border-radius:20px;padding:18px;display:flex;flex-direction:column;align-items:flex-end;gap:8px"><span class="r" style="align-self:flex-start">Prévia no grupo · Escala 1º GBM</span>${bolha(400)}</div>
 <div class="col" style="width:340px;gap:14px">
  <div class="lin esp"><h1 style="font-size:24px">Mensagem do <span class="it" style="font-size:28px">plantão</span></h1><span class="bt">${ic('x','s')}</span></div>
  <div class="campo"><label>Dia</label>${pil(['Hoje','Amanhã 02/12','Escolher'],1)}</div>
  <div class="campo"><label>Incluir</label>${[['Guarnição por viatura',1],['Quarto de hora',0],['Sobreaviso',1],['Mudanças desde a última mensagem',1],['Link da escala completa',1]].map(o=>`<div class="lin esp" style="font-size:13px;padding:3px 0"><span>${o[0]}</span><i class="tg ${o[1]?'on':''}"></i></div>`).join('')}</div>
  <div class="campo"><label>Envio automático</label><div class="in" style="font-size:13px">Todo dia às 20:00 · só se houver mudança<span class="ph">▾</span></div></div>
  <div class="lin" style="gap:10px;margin-top:auto"><span class="btn" style="flex:1;justify-content:center">Copiar texto</span><span class="btn br" style="flex:1.4;justify-content:center">${ic('wa','s')}Abrir no WhatsApp</span></div>
 </div></div></div>`};

/* 22 · troca de plantão entre militares (pedido no celular, aprovação do escalante) */
const TROCAS=[['CO','Sd BM Costa','PI','Sd BM Pires','Sáb 12/12 ⇄ Qui 10/12 · ABT-12','aceita pelo colega · 30/11 19:40','s-br','aguarda você',2,6],
 ['AL','Sd BM Almeida','TE','Sd BM Teles','Ter 08/12 ⇄ Sex 11/12 · UR-03','aceita pelo colega · 01/12 09:12','s-am','feriado 08/12',5,6],
 ['VA','Sd BM Vaz','RE','Sd BM Reis','Dom 13/12 · Sala de rádio','aguarda o colega responder','s-ne','pendente',7,4]];
const TFEITAS=[['Nunes ⇄ 3º Sgt Souza','recusada · funções diferentes','s-crit'],['Lopes ⇄ Costa','aprovada 26/11','s-ok'],['Cb Melo ⇄ Pires','aprovada 24/11','s-ok']];
const VALID=[['ok','Mesma função','socorrista por socorrista'],['ok','Descanso mínimo de 24h','os dois mantêm a folga entre plantões'],['ok','Horas na faixa','Costa 144h e Pires 168h, sem mudança'],['ok','Composição do ABT-12','chefe, condutor e 2 combatentes nos dois dias'],['ok','Prazo','pedido 12 dias antes · mínimo de 48h'],['am','Sobreaviso na véspera','Costa está de sobreaviso em 09/12'],['br','Desfaz uma dobra','Costa tinha 12 e 13/12 seguidos']];
const vIc=k=>`<span style="width:22px;height:22px;border-radius:50%;flex:none;display:grid;place-items:center;background:var(--${k=='ok'?'ok-s':k=='am'?'ambar-s':'brasa-s'});color:var(--${k=='ok'?'ok':k=='am'?'ambar-t':'brasa-t'})">${ic(k=='am'?'alerta':'check','s')}</span>`;
// semana do militar antes/depois: dias 08..14
const semT=(nome,cor,av,antes,depois)=>`<div class="col" style="gap:6px"><div class="lin" style="gap:8px"><span class="av-m" style="background:${COR[cor]};color:#fff;border:0;width:26px;height:26px">${av}</span><b style="font-size:13px">${nome}</b></div>
 <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px">${['08','09','10','11','12','13','14'].map((d,i)=>{const a=antes[i],b=depois[i];const mud=a!==b;const v=b;
  return `<div style="text-align:center;font:500 10px var(--t);color:var(--suave)">${d}<span class="ch" style="height:26px;line-height:26px;font-size:10.5px;margin-top:3px;${v=='o'?'background:var(--brasa-s);color:var(--brasa-t)':v=='sa'?'background:var(--ambar-s);color:var(--ambar-t)':'background:var(--fundo);color:var(--fraco)'};${mud?'outline:2px solid var(--tinta);outline-offset:-2px':''};${mud&&a=='o'?'color:var(--suave)':''}">${v=='o'?'24h':v=='sa'?'SA':mud?'<s>24h</s>':'·'}</span>${mud&&a=='o'?'<s style="display:block;font-size:9.5px;color:var(--crit);margin-top:2px">sai</s>':mud?'<span style="display:block;font-size:9.5px;color:var(--ok);margin-top:2px">entra</span>':'<span style="display:block;font-size:9.5px;margin-top:2px">&nbsp;</span>'}</div>`}).join('')}</div></div>`;
S['22-troca-plantao']={html:()=>shell('escala','Ciclo 1 · trocas entre militares · a unidade exige aprovação do escalante','Trocas de <span class="it" style="font-size:30px">plantão</span>',`
<div style="display:grid;grid-template-columns:400px 1fr;gap:16px;flex:1;min-height:0">
 <div class="col" style="gap:16px">
  <div class="c" style="gap:8px">
   <div class="lin esp"><span class="r">Para decidir · 3</span>${pil(['Pendentes','Todas'])}</div>
   ${TROCAS.map((t,i)=>`<div style="border:1px solid ${i==0?'var(--brasa)':'var(--linha)'};background:${i==0?'var(--brasa-s)':'transparent'};border-radius:16px;padding:12px 14px;display:flex;flex-direction:column;gap:6px">
    <div class="lin" style="gap:6px"><span class="av-m" style="background:${COR[t[8]]};color:#fff;border:0;width:28px;height:28px">${t[0]}</span><span style="color:var(--suave);font-size:13px">⇄</span><span class="av-m" style="background:${COR[t[9]]};color:#fff;border:0;width:28px;height:28px">${t[2]}</span><b style="font-size:13px;margin-left:4px;flex:1">${t[1].replace('Sd BM ','')} e ${t[3].replace('Sd BM ','')}</b><span class="selo ${t[6]}" style="padding:3px 8px">${t[7]}</span></div>
    <span style="font:600 12.5px var(--t)">${t[4]}</span><span class="small" style="font-size:11.5px">${t[5]}</span></div>`).join('')}
  </div>
  <div class="c" style="gap:4px"><span class="r">Decididas neste ciclo</span>
   ${TFEITAS.map(f=>`<div class="lin esp" style="padding:6px 0;border-top:1px solid var(--linha);font-size:12.5px"><span>${f[0]}</span><span class="selo ${f[2]}" style="padding:3px 8px">${f[1]}</span></div>`).join('')}
  </div>
  <div class="c" style="gap:4px;flex:1"><div class="lin esp"><span class="r">Regras de troca do 1º GBM</span><span style="font:600 12px var(--t);color:var(--brasa-t)">Editar →</span></div>
   ${[['Aprovação do escalante','exigida'],['Antecedência mínima','48h'],['Trocas por militar','2 por ciclo'],['Entre setores diferentes','não']].map(r=>`<div class="lin esp" style="padding:4px 0;font-size:12.5px"><span style="color:var(--suave)">${r[0]}</span><b>${r[1]}</b></div>`).join('')}
  </div>
 </div>
 <div class="c" style="gap:14px">
  <div class="lin esp"><div><span class="r">Pedido de Sd BM Costa · 30/11 às 19:02</span><h2 style="font-size:22px">Sáb 12/12 <span style="color:var(--suave)">⇄</span> Qui 10/12 · ABT-12</h2></div><div class="lin" style="gap:6px"><span class="selo s-br" style="padding:4px 10px">aguarda você</span></div></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
   <div style="border:1px solid var(--linha);border-radius:16px;padding:12px 14px" class="col"><span class="r">Costa entrega</span><b style="font:600 17px var(--d)">Sáb 12/12 · 08:00</b><span class="small">ABT-12 · Socorrista</span></div>
   <div style="border:1px solid var(--linha);border-radius:16px;padding:12px 14px" class="col"><span class="r">Costa recebe de Pires</span><b style="font:600 17px var(--d)">Qui 10/12 · 08:00</b><span class="small">ABT-12 · Socorrista</span></div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:12px 14px;background:var(--fundo);border-radius:16px">
   ${semT('Sd BM Costa',2,'CO',['.','sa','.','.','o','o','.'],['.','sa','o','.','.','o','.'])}
   ${semT('Sd BM Pires',6,'PI',['.','.','o','.','.','.','o'],['.','.','.','.','o','.','o'])}
  </div>
  <div style="display:grid;grid-template-columns:1.25fr 1fr;gap:16px;flex:1;min-height:0">
   <div class="col" style="gap:2px"><div class="lin esp" style="margin-bottom:4px"><span class="r">Regras da unidade</span><span class="selo s-ok" style="padding:3px 8px">5 de 5 cumpridas</span></div>
    ${VALID.map(v=>`<div class="lin" style="gap:10px;padding:5px 0;border-top:1px solid var(--linha)">${vIc(v[0])}<div class="nm" style="flex:1"><b style="font-size:12.5px">${v[1]}</b><span style="font-size:11.5px">${v[2]}</span></div></div>`).join('')}</div>
   <div class="col" style="gap:10px"><span class="r">Andamento</span>
    ${[['ok','Costa pediu','30/11 19:02 · pelo celular'],['ok','Pires aceitou','30/11 19:40'],['br','Você aprova','aguardando'],['ne','Escala atualizada','os dois e o grupo são avisados']].map((s,i)=>`<div class="lin" style="gap:10px;align-items:flex-start"><span style="width:12px;height:12px;border-radius:50%;margin-top:3px;flex:none;${s[0]=='ok'?'background:var(--ok)':s[0]=='br'?'background:var(--brasa);box-shadow:0 0 0 4px var(--brasa-s)':'border:2px solid var(--fraco)'}"></span><div class="nm"><b style="font-size:12.5px">${s[1]}</b><span style="font-size:11.5px">${s[2]}</span></div></div>`).join('')}
    <div class="in" style="font-size:12.5px;margin-top:auto"><span class="ph">Observação para os dois (opcional)…</span></div>
    <div class="lin" style="gap:10px"><span class="btn" style="flex:1;justify-content:center">Recusar</span><span class="btn br" style="flex:1.6;justify-content:center">${ic('check','s')}Aprovar e avisar</span></div>
   </div>
  </div>
 </div>
</div>`)};

/* 23 · disponibilidade do militar para o próximo mês (o gerador respeita) */
const DISP={5:['in','Curso de APH'],6:['in','Curso de APH'],12:['in','Consulta'],19:['pf','Aniversário da filha'],24:['in','Particular'],25:['in','Particular'],31:['pf','Viagem']};
function mes(d0,n,cel){let h='';for(let i=0;i<d0;i++)h+='<span></span>';for(let d=1;d<=n;d++)h+=cel(d);return h}
const celD=(d,sz)=>{const x=DISP[d];const sel=[24,25].includes(d);const fer=d==1;
 return `<span style="height:${sz}px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font:600 ${sz>50?14:12.5}px var(--d);position:relative;
 ${x?(x[0]=='in'?'background:var(--crit-s);color:var(--crit)':'background:var(--ambar-s);color:var(--ambar-t);border:1.5px dashed var(--ambar)'):fer?'background:var(--fundo);color:var(--brasa-t)':'background:var(--fundo);color:var(--tinta)'};${sel?'outline:2px solid var(--tinta);outline-offset:1px':''}">${d}${sz>50&&x?`<i style="font:500 9.5px var(--t);font-style:normal;max-width:90%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${x[1]}</i>`:''}${fer&&sz>50?'<i style="font:500 9.5px var(--t);font-style:normal">feriado</i>':''}${d==15?'<b style="position:absolute;right:-5px;top:8px;bottom:8px;width:2px;background:var(--brasa);border-radius:2px"></b>':''}</span>`};
S['23-disponibilidade']={html:()=>shell('escala','Sd BM Costa · Janeiro de 2027 · prazo até 20/12','Minha <span class="it" style="font-size:30px">disponibilidade</span>',`
<div style="display:grid;grid-template-columns:1fr 380px;gap:16px;flex:1;min-height:0">
 <div class="c" style="gap:12px">
  <div class="lin esp"><div class="lin" style="gap:10px"><span class="bt" style="transform:scaleX(-1)">${ic('seta','s')}</span><h2 style="font-size:22px">Janeiro <span class="it" style="font-size:26px">2027</span></h2><span class="bt">${ic('seta','s')}</span></div>
   <div class="lin" style="gap:14px;font:500 11.5px var(--t);color:var(--suave)"><span class="lin" style="gap:6px"><i style="width:12px;height:12px;border-radius:4px;background:var(--crit-s)"></i>Indisponível</span><span class="lin" style="gap:6px"><i style="width:12px;height:12px;border-radius:4px;background:var(--ambar-s);border:1.5px dashed var(--ambar)"></i>Prefiro não</span><span class="lin" style="gap:6px"><i style="width:12px;height:2px;background:var(--brasa)"></i>Ciclo 1 | Ciclo 2</span></div></div>
  <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:8px;text-align:center;font:600 11px var(--t);color:var(--suave);letter-spacing:.06em">${['DOM','SEG','TER','QUA','QUI','SEX','SÁB'].map(d=>`<span>${d}</span>`).join('')}</div>
  <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:8px">${mes(5,31,d=>celD(d,92))}</div>
  <div class="lin" style="gap:10px;padding:10px 14px;border-radius:14px;background:var(--fundo);font-size:12.5px;color:var(--suave)">${ic('escala','s')}<span>Toque num dia ou arraste para marcar vários. O gerador <b style="color:var(--tinta)">nunca</b> escala você num dia indisponível e <b style="color:var(--tinta)">tenta</b> evitar os dias de preferência.</span></div>
 </div>
 <div class="col" style="gap:16px">
  <div class="c" style="gap:12px"><div class="lin esp"><span class="r">Marcando · 24 e 25/01</span><span class="bt">${ic('x','s')}</span></div>
   <div class="campo"><label>Tipo</label>${pil(['Indisponível','Prefiro não'])}</div>
   <div class="campo"><label>Motivo</label><div class="lin" style="gap:6px;flex-wrap:wrap">${['Curso','Consulta','Particular','Estudo','Família','Outro'].map((m,i)=>`<span class="selo ${i==2?'s-br':'s-ne'}" style="padding:6px 11px;font-size:12px">${m}</span>`).join('')}</div></div>
   <div class="campo"><label>Detalhe (só o escalante vê)</label><div class="in" style="font-size:13px">Casamento do irmão em Macapá</div></div>
   <div class="lin esp" style="font-size:12.5px"><span class="lin" style="gap:8px;color:var(--suave)">${ic('clip','s')}Anexar comprovante</span><span class="small">opcional</span></div>
   <span class="btn p" style="justify-content:center">Salvar os 2 dias</span></div>
  <div class="c" style="gap:8px"><span class="r">Seu mês</span>
   ${[['Indisponível','5 de 6 dias','s-crit'],['Prefiro não','2 de 4 dias','s-am'],['Enviado ao escalante','ainda não','s-ne']].map(r=>`<div class="lin esp" style="font-size:13px"><span style="color:var(--suave)">${r[0]}</span><span class="selo ${r[2]}" style="padding:3px 9px">${r[1]}</span></div>`).join('')}
   <div class="meta" style="margin:6px 0 2px"><i style="width:63%"></i></div><span class="small">Faltam 19 dias para o prazo. Depois de 20/12, só por pedido de impedimento.</span>
   <span class="btn br" style="justify-content:center;padding:13px;margin-top:6px">Enviar ao escalante</span></div>
  <div class="c" style="gap:6px;padding:14px 18px"><div class="lin esp"><span class="r">Na unidade</span><b style="font:600 13px var(--t)">31 de 42 já enviaram</b></div><div class="meta" style="margin:4px 0 0"><i style="width:74%;background:var(--ok)"></i></div></div>
 </div>
</div>`)};

/* 24 · relatório mensal para o comando (PDF) */
const REL_H=[['1º Sgt BM Lima','Chefe de guarnição',192,'s-am'],['3º Sgt BM Souza','Condutor',168,'s-ok'],['Sd BM Costa','Socorrista',168,'s-ok'],['Cb BM Rocha','Condutor',120,'s-crit'],['Sd BM Nunes','Combatente',144,'s-ok']];
const papel=(esc)=>`<div style="width:${esc?'100%':'560px'};aspect-ratio:210/297;background:#fff;color:#1d1416;border-radius:6px;box-shadow:0 18px 50px rgba(0,0,0,.22);padding:${esc?22:34}px;display:flex;flex-direction:column;gap:${esc?10:14}px;font:400 ${esc?8:10}px/1.4 var(--t);overflow:hidden">
 <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #cc200d;padding-bottom:${esc?8:10}px"><div><b style="display:block;font:600 ${esc?11:14}px var(--d)">1º Grupamento de Bombeiros Militar</b><span style="color:#7a6a6e">Relatório mensal da escala · Novembro de 2026</span></div><div style="text-align:right;color:#7a6a6e">Gerado em 01/12/2026 08:00<br>EscalaMe · nº 2026-11</div></div>
 <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:${esc?6:8}px">${[['Cobertura','99,1%','424 de 428 vagas'],['Plantões','420','2 ciclos'],['Faltas · atrasos','1 · 6','média 14 min'],['Trocas','14','2 recusadas']].map(k=>`<div style="background:#f6efed;border-radius:6px;padding:${esc?6:9}px"><span style="color:#7a6a6e;font-size:.9em">${k[0]}</span><b style="display:block;font:600 ${esc?14:19}px var(--d);margin:2px 0">${k[1]}</b><span style="color:#7a6a6e;font-size:.85em">${k[2]}</span></div>`).join('')}</div>
 <div><b style="font:600 ${esc?9.5:11.5}px var(--d)">Cobertura por setor</b>${[['ABT-12',100],['UR-03',97],['Guarita',98],['Sala de rádio',100],['Apoio operacional',100]].map(s=>`<div style="display:flex;align-items:center;gap:8px;margin-top:4px"><span style="width:${esc?70:96}px">${s[0]}</span><i style="flex:1;height:${esc?5:6}px;border-radius:9px;background:#f1e6e3;position:relative;overflow:hidden"><i style="position:absolute;inset:0;width:${s[1]}%;background:${s[1]<99?'#b45309':'#cc200d'};border-radius:9px"></i></i><span style="width:30px;text-align:right">${s[1]}%</span></div>`).join('')}</div>
 <div><b style="font:600 ${esc?9.5:11.5}px var(--d)">Horas por militar · faixa 144h a 192h</b><table style="width:100%;border-collapse:collapse;margin-top:4px;font-size:1em"><tr style="color:#7a6a6e;text-align:left"><th style="padding:3px 0;font-weight:500">Militar</th><th style="font-weight:500">Função</th><th style="font-weight:500;text-align:right">Horas</th><th style="font-weight:500;text-align:right">Situação</th></tr>
  ${REL_H.map(r=>`<tr style="border-top:1px solid #eadfdc"><td style="padding:${esc?2:4}px 0">${r[0]}</td><td style="color:#7a6a6e">${r[1]}</td><td style="text-align:right">${r[2]}h</td><td style="text-align:right;color:${r[3]=='s-crit'?'#b91c1c':r[3]=='s-am'?'#b45309':'#1f7345'}">${r[3]=='s-crit'?'abaixo · atestado':r[3]=='s-am'?'no limite':'na faixa'}</td></tr>`).join('')}<tr style="border-top:1px solid #eadfdc;color:#7a6a6e"><td colspan="4" style="padding:${esc?2:4}px 0">+ 37 militares · lista completa no anexo</td></tr></table></div>
 <div><b style="font:600 ${esc?9.5:11.5}px var(--d)">Ocorrências do mês</b><ul style="margin:4px 0 0;padding-left:14px;color:#3a2e31"><li>5 afastamentos (3 atestados, 2 cursos), todos cobertos.</li><li>UR-03 ficou 2 plantões com 2 de 3 militares (18 e 27/11).</li><li>Equidade: diferença máx. de 2 quartos noturnos entre militares.</li></ul></div>
 <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;gap:20px"><div style="flex:1;border-top:1px solid #1d1416;padding-top:4px">Cap BM Ferreira · Escalante<br><span style="color:#7a6a6e">assinado digitalmente em 01/12/2026</span></div><div style="flex:1;border-top:1px solid #1d1416;padding-top:4px">Cmt do 1º GBM<br><span style="color:#7a6a6e">visto</span></div></div>
</div>`;
S['24-relatorio-mensal']={html:()=>shell('hist','1º GBM · gerado automaticamente todo dia 1 às 08:00','Relatório de <span class="it" style="font-size:30px">novembro</span>',`
<div style="display:grid;grid-template-columns:1fr 380px;gap:16px;flex:1;min-height:0">
 <div class="c" style="align-items:center;justify-content:flex-start;background:var(--fundo);padding:18px;overflow:hidden;gap:10px">
  <div class="lin esp" style="width:560px"><span class="r">Prévia · página 1 de 3</span><div class="lin" style="gap:6px"><span class="bt">${ic('mais','s')}</span><span class="small">100%</span></div></div>${papel()}</div>
 <div class="col" style="gap:16px">
  <div class="c" style="gap:12px">
   <div class="campo"><label>Período</label><div class="in" style="font-size:13px">Novembro de 2026 · ciclos 1 e 2<span class="ph">▾</span></div></div>
   <div class="campo"><label>Seções</label>${[['Resumo e cobertura',1],['Horas por militar',1],['Faltas e atrasos',1],['Trocas e afastamentos',1],['Equidade (noturnos, fins de semana)',1],['Lista completa em anexo',1],['Comparar com outubro',0]].map(o=>`<div class="lin esp" style="font-size:13px;padding:3px 0"><span>${o[0]}</span><i class="tg ${o[1]?'on':''}"></i></div>`).join('')}</div>
   <div class="campo"><label>Assinatura</label><div class="lin esp" style="font-size:13px"><span>Assinar como Cap BM Ferreira</span><i class="tg on"></i></div><span class="small">Dados de saúde dos atestados não aparecem: só “atestado”.</span></div>
  </div>
  <div class="c" style="gap:10px"><div class="campo"><label>Enviar para</label><div class="in" style="font-size:13px">Cmt do 1º GBM · e-mail institucional</div></div>
   <div class="lin" style="gap:10px"><span class="btn" style="flex:1;justify-content:center">${ic('down','s')}Baixar PDF</span><span class="btn br" style="flex:1.3;justify-content:center">Enviar ao comando</span></div>
   <div class="lin esp" style="font-size:12px;color:var(--suave)"><span>Também em planilha (CSV)</span><span class="lin" style="gap:4px;color:var(--brasa-t);font-weight:600">${ic('down','s')}novembro.csv</span></div></div>
  <div class="c" style="gap:6px;padding:14px 18px"><span class="r">Meses anteriores</span>${[['Outubro','enviado 01/11'],['Setembro','enviado 01/10']].map(m=>`<div class="lin esp" style="font-size:13px;padding:3px 0"><span>${m[0]}</span><span class="small">${m[1]}</span></div>`).join('')}</div>
 </div>
</div>`)};
