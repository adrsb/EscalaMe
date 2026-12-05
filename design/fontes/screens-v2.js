// Telas v2: incrementos inspirados no codexrui.com (referência visual; código próprio).
const COR=['#c96f3f','#7a5a4a','#3d6fb6','#1f7345','#8a5a05','#4b3f6b','#9e1b14','#5a6b7a','#b0704a'];
const avA=(t,i,x,y)=>`<span class="av-a" style="left:${x}px;top:${y}px;background:${COR[i%COR.length]}">${t}</span>`;
// odômetro: '1|4>5|4' -> dígito rolando de 4 para 5
const odo=s=>`<span class="odo">${s.split('|').map(p=>p.includes('>')?`<i class="rl" data-a="${p.split('>')[0]}" data-b="${p.split('>')[1]}">${p.split('>')[1]}</i>`:`<i>${p}</i>`).join('')}</span>`;
const pil=(arr,on=0)=>`<div class="pil">${arr.map((t,i)=>`<span class="${i===on?'on':''}">${t}</span>`).join('')}</div>`;

function anel(pct){
  const R=78,C=2*Math.PI*R,cx=95,cy=95;
  const ini=['LI','SO','CO','NU','AL','BA','RE'];
  const pos=ini.map((t,i)=>{const a=-Math.PI/2+i*(2*Math.PI/ini.length);return avA(t,i,cx+R*Math.cos(a),cy+R*Math.sin(a))}).join('');
  return `<div class="anel"><svg width="190" height="190"><circle cx="95" cy="95" r="${R}" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="6"/>
  <circle cx="95" cy="95" r="${R}" fill="none" stroke="#f06e28" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C*pct} ${C}" transform="rotate(-90 95 95)"/></svg>
  ${pos}<div class="mid"><div><b>${Math.round(pct*100)}%</b><span>composição<br>coberta hoje</span></div></div></div>`;
}
function gauge(v,max){
  const a=Math.PI*(v/max);const r=78,cx=90,cy=92;
  const x=cx-r*Math.cos(a),y=cy-r*Math.sin(a);
  return `<div class="gauge"><svg width="180" height="104"><path d="M12 92 A78 78 0 0 1 168 92" fill="none" stroke="var(--linha)" stroke-width="14" stroke-linecap="round"/>
  <path d="M12 92 A78 78 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="url(#gg)" stroke-width="14" stroke-linecap="round"/>
  <defs><linearGradient id="gg"><stop offset="0" stop-color="#f5c3a8"/><stop offset="1" stop-color="#cc500d"/></linearGradient></defs>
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
  <div class="lin esp"><div class="nm"><b>Cb BM Rocha</b><span>Condutor · atestado em 01 e 02/12</span></div><span class="selo s-crit">faltam 48h</span></div>
  <div class="meta"><i style="width:44%"></i><b style="left:66%"><span>mín 140h</span></b><b style="left:88%"><span>máx 192h</span></b></div>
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
     ['s-nt','volta','Quarto 00:00–01:00 trocado: Sd BM Nunes → Sd BM Costa, feito pelo próprio Costa.','há 40 min · Sd BM Costa'],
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
<div class="lin"><span class="tg-p" style="background:rgba(240,110,40,.18);color:#ff8f52">Ajuste manual</span><span class="tg-p" style="background:rgba(255,255,255,.08)">Motivo: preferência</span></div></div>
</div>
<div class="col" style="gap:12px"><div class="c"><span class="r">Alertas do ciclo · 4</span>
${[['s-crit','UR-03 sem condutor em 01 e 02/12','Cb BM Rocha afastado. Sugestão: 3º Sgt BM Souza (canga do ciclo 2).'],['s-br','Cb BM Rocha abaixo do mínimo','96h de 140h. Mover para o ciclo 2 para completar?'],['s-am','Qualificação vencendo','Sd BM Nunes · Condutor vence em 10/12.'],['s-ne','Preferência não atendida','Sd BM Costa pediu folga mínima de 2 dias (04 → 07).']].map(a=>`<div class="col" style="gap:4px;padding:8px 0;border-bottom:1px solid var(--linha)"><span class="selo ${a[0]}">${ic('alerta','s')}${a[1]}</span><span class="small">${a[2]}</span></div>`).join('')}</div>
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
<div class="col" style="gap:16px">
<div class="c"><span class="r">Quartos no ciclo</span>
<div class="hbars" style="height:120px">${[['LI',.3],['SO',.75],['NU',.8],['AL',.7],['BA',.6],['CO',.9,'9'],['RE',.7],['PI',.65],['AP',.3]].map(b=>`<div><u class="${b[2]?'on':''}" data-v="${b[2]||''}" style="height:${b[1]*100}%"></u><span>${b[0]}</span></div>`).join('')}</div>
<span class="small">3º Sgt BM Souza ficou com 08–10 e 22–23 porque está de dobra (critério 1).</span></div>
<div class="c"><span class="r">Regras</span>
<div class="lin" style="gap:10px"><div class="campo" style="flex:1"><label>Diurno</label><div class="in">2h</div></div><div class="campo" style="flex:1"><label>Noturno</label><div class="in">1h</div></div><div class="campo" style="flex:1"><label>Início</label><div class="in">06:00</div></div></div>
<div class="campo"><label>Melhores horários</label><div class="lin" style="gap:5px;flex-wrap:wrap">${['06–08','05–06','22–23','08–10'].map(h=>`<span class="selo s-ok" style="padding:3px 8px">${h}</span>`).join('')}<span class="small">… piores: 02–03, 03–04</span></div></div>
<div class="campo"><label>Quem fica com eles (arraste · liga/desliga)</label>${[['Dobra ou triplica',1],['Pior quarto no plantão anterior',1],['Alternar entre viaturas',1],['Antiguidade',1],['Menos quartos no ciclo',0]].map((p,i)=>`<div class="in" style="font-size:12.5px;padding:7px 10px;${i==1?'border-color:var(--brasa);box-shadow:0 8px 20px rgba(204,80,13,.18);transform:rotate(-1deg)':''}"><span class="ph" style="margin:0 6px 0 0">⋮⋮</span>${i+1}. ${p[0]}<i class="tg ${p[1]?'on':''}" style="margin-left:auto;transform:scale(.8)"></i></div>`).join('')}</div>
<div class="lin esp" style="font-size:13px"><span>Xerife só no turno 06–08</span><i class="tg on"></i></div>
<div class="lin esp" style="font-size:13px"><span>Apoio externo no revezamento</span><i class="tg on"></i></div></div>
<div class="flut" style="position:relative"><div class="lin esp"><b style="font:600 14px var(--d)">Troca de hoje</b><span class="bt" style="width:26px;height:26px;background:transparent;border-color:rgba(255,255,255,.2);color:#fff">${ic('x','s')}</span></div>
 <div class="lin"><span class="tg-p" style="background:var(--brasa);color:var(--sobre-brasa)">00:00–01:00</span><span class="tg-p" style="background:rgba(255,255,255,.08)">Nunes → Costa</span></div>
 <span style="font-size:12px;color:#d9cfd3;line-height:1.45">Registrada por Sd BM Costa às 19:12. Qualquer militar do dia troca até as 10:00, sem autorização.</span>
</div></div></div>`)}};

S['17-celular-v2']={cheio:true,html:()=>`<div style="height:900px;display:flex;gap:48px;align-items:center;justify-content:center;background:var(--fundo)">
${[0,1].map(k=>`<div style="width:390px;height:800px;border-radius:48px;background:var(--fundo);border:10px solid var(--carvao);overflow:hidden;display:flex;flex-direction:column;box-shadow:var(--sombra-el)">
<div style="padding:18px 20px 10px;display:flex;justify-content:space-between;font:600 13px var(--t)"><span>22:23</span><span>●●● ▮</span></div>
<div style="padding:0 18px;flex:1;display:flex;flex-direction:column;gap:12px;overflow:hidden">
${k==0?`<div><div class="eyebrow">Terça, 01/12 · Ciclo 1</div><h1 style="font-size:24px">Bom plantão, <span class="it" style="font-size:28px">Sd BM Costa</span></h1></div>
<div class="faixa" style="padding:18px;border-radius:24px;flex-direction:column;align-items:stretch;gap:8px"><span class="r" style="position:relative">Próximo plantão</span><span style="font:600 30px var(--d);position:relative">Sex, 04/12</span><span class="chip-v" style="align-self:flex-start">08:00 → 08:00 · ABT-12 · Socorrista</span></div>
<div class="c"><div class="lin esp"><span class="r">Minhas horas no ciclo</span><span class="selo s-ok">na faixa</span></div><div class="lin" style="align-items:baseline;gap:8px"><span class="n" style="font-size:34px">${odo('1|2>4|4>4')}h</span><span class="mono">faixa 140h–160h</span></div><div class="meta" style="margin-top:22px"><i style="width:66%"></i><b style="left:66%"><span>mín</span></b><b style="left:88%"><span>máx</span></b></div></div>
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
const ESTADO=(claro)=>{const st=[['Rascunho','gerado 30/11',2],['Prévia','envio 09/12',1],['Confirmações','48h · até 11/12',0],['Divulgada','16/12',0]];
 const c1=claro?'var(--tinta)':'#fff',c2=claro?'var(--suave)':'#c9b8be',ln=claro?'var(--linha)':'rgba(255,255,255,.16)';
 return `<div style="display:grid;grid-template-columns:repeat(4,1fr);position:relative;margin:4px 0 2px"><i style="position:absolute;left:12.5%;right:12.5%;top:9px;height:2px;background:${ln}"></i><i class="est-fill" style="position:absolute;left:12.5%;width:12%;top:9px;height:2px;background:var(--brasa)"></i>
 ${st.map(x=>`<div style="text-align:center;position:relative"><span style="display:block;margin:0 auto 6px;width:20px;height:20px;border-radius:50%;${x[2]==2?'background:var(--brasa);box-shadow:0 0 0 5px rgba(240,110,40,.25)':x[2]==1?'background:'+(claro?'var(--cartao)':'#2a2226')+';border:2px dashed var(--brasa)':'background:'+(claro?'var(--cartao)':'#2a2226')+';border:2px solid '+ln}"></span><b style="display:block;font:600 12px var(--t);color:${x[2]?c1:c2}">${x[0]}</b><span style="font:500 10.5px var(--t);color:${c2}">${x[1]}</span></div>`).join('')}</div>`};
/* v3 · painel do escalante: atenção primeiro, próximos 7 dias, guarnição de hoje, horas que escalam para 42 */
const ATENCAO=[['s-crit','UR-03 sem condutor hoje','Cb BM Rocha afastado por atestado','Escalar Cb BM Melo','br','Sugestão: Cb BM Melo, canga do Rocha, folga há 3 dias'],
 ['s-crit','Guarita sem sentinela amanhã','quarto de hora de 02/12 ainda não gerado','Gerar quarto','p','9 militares no revezamento, pela prioridade da unidade'],
 ['s-br','Cb BM Rocha 44h abaixo do mínimo','96h de 140h no mês · atestado','Aplicar','','Sugestão: 2 plantões no ciclo 2 (18 e 22/12)'],
 ['s-ne','Rascunho do ciclo 2 tem 4 conflitos','prévia vai aos militares em 09/12','Corrigir 3','','3 têm correção pronta · 1 precisa de você']];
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
  <div class="lin esp" style="margin-bottom:4px"><div class="lin"><span class="r">Atenção agora</span><span class="selo s-crit" style="padding:3px 8px">2 críticos</span></div><span class="small">solução sugerida em 1 toque · ver 4</span></div>
  ${ATENCAO.slice(0,3).map(a=>`<div class="lin" style="padding:5px 0;border-top:1px solid var(--linha);gap:10px"><i style="width:8px;height:8px;border-radius:50%;flex:none;background:var(--${a[0]=='s-crit'?'crit':a[0]=='s-br'?'brasa':a[0]=='s-am'?'ambar':'fraco'})"></i><div class="nm" style="flex:1;min-width:0"><b style="font-size:13px">${a[1]}</b><span>${a[2]} · <u style="text-underline-offset:2px">por quê?</u></span><span style="display:block;color:var(--brasa-t);font-weight:500">${a[5]}</span></div><span class="btn ${a[4]}" style="padding:6px 11px;font-size:11.5px;flex:none">${a[3]}</span></div>`).join('')}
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
  <div class="lin esp"><div><span class="r">Horas no mês · faixa 140h–160h</span><h2>42 militares</h2></div><span class="btn" style="padding:7px 12px;font-size:12px">Equidade</span></div>
  <div style="display:flex;height:14px;border-radius:999px;overflow:hidden;gap:3px;margin-top:4px"><i style="flex:3;background:var(--crit)"></i><i style="flex:38;background:linear-gradient(90deg,#ef6820,var(--brasa))"></i><i style="flex:1;background:var(--ambar)"></i></div>
  <div class="lin esp" style="font-size:12px"><span><b style="color:var(--crit)">3</b> abaixo</span><span><b>38</b> dentro da faixa</span><span><b style="color:var(--ambar-t)">1</b> acima</span></div>
  <div class="sep" style="margin:4px 0"></div>
  <span class="r">Fora da faixa</span>
  ${[['RO','Cb BM Rocha','96h de 140h · atestado','faltam 44h','s-crit','Aplicar sugestão',2],['BA','Sd BM Barros','88h de 140h · expediente','faltam 52h','s-crit','Ver sugestão',5],['LI','1º Sgt BM Lima','168h · meta da função 180h','8h de hora extra','s-am','Por quê?',0]].map(o=>`<div class="col" style="gap:5px;padding:7px 0;border-top:1px solid var(--linha)"><div class="lin" style="gap:9px"><span class="av-m" style="background:${COR[o[6]]};color:#fff;border:0">${o[0]}</span><div class="nm" style="flex:1"><b>${o[1]}</b><span>${o[2]}</span></div><span class="selo ${o[4]}" style="padding:4px 8px">${o[3]}</span></div>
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
const BASE03=S['03-painel-escalante-v3'].html;
S['19-quem-pode-cobrir']={html:()=>BASE03()+`<div class="veu" style="place-items:stretch end;padding:16px"><div class="modal" style="width:500px;height:100%;border-radius:28px;gap:12px;overflow:hidden">
 <div class="lin esp"><div><div class="eyebrow">UR-03 · Condutor · Ter 01/12 · 08:00 → 08:00</div><h1 style="font-size:26px">Quem pode <span class="it" style="font-size:30px">cobrir?</span></h1></div><span class="bt">${ic('x','s')}</span></div>
 <div class="lin" style="gap:10px;padding:10px 12px;border-radius:14px;background:var(--crit-s);color:var(--crit);font-size:12.5px">${ic('afast','s')}<span>Vaga de <b>Cb BM Rocha</b>, afastado por atestado (01 e 02/12)</span></div>
 ${cobrir()}
 <div class="lin" style="margin-top:auto;gap:10px"><span class="lin" style="font-size:12.5px;gap:8px;flex:1"><i class="tg on"></i>Avisar no grupo da escala</span><span class="btn br" style="padding:13px 18px">Escalar Cb BM Melo</span></div></div></div>`};
const TOAST=(txt,pos='position:fixed;right:28px;bottom:24px')=>`<div class="toast" style="${pos};z-index:6;display:flex;align-items:center;gap:14px;padding:11px 12px 11px 16px;border-radius:16px;background:#1d1a1e;color:#f4eef0;font:500 13px var(--t);box-shadow:0 14px 40px rgba(0,0,0,.28)"><span style="color:#7ad7a0">${ic('check','s')}</span><span>${txt}</span><span style="font:600 12.5px var(--t);color:#ffa372;padding:6px 10px;border-radius:10px;background:rgba(255,255,255,.08)">${ic('volta','s')} Desfazer</span></div>`;
S['03-painel-escalante-v3']={html:()=>BASE03()+TOAST('Sd BM Pires escalado na Guarita, sáb 05/12. Pedido do Sd BM Reis aceito.')};

/* 20 · passagem de serviço às 08:00 (gerada da escala, ajustes até o prazo, sem assinatura) */
const PASS=[['ABT-12',[['LI','1º Sgt BM Lima','Chefe de guarnição','ok','07:41',0],['SO','3º Sgt BM Souza','Condutor','ok','07:52',1],['NU','Sd BM Nunes','Combatente','ok','07:48',3],['RE','Sd BM Reis','Combatente','at','08:25',4]]],
 ['UR-03',[['AL','Sd BM Almeida','Socorrista · apoio','ok','07:39',5],['TE','Sd BM Teles','Socorrista','ok','07:55',6],['ME','Cb BM Melo','Condutor · substituto','ok','07:58',2]]],
 ['Sala de rádio',[['VA','Sd BM Vaz','Rádio-operador','pend','—',7]]]];
const stBtn=(st)=>['ok','at','fl'].map(k=>{const on=k===st;const lab={ok:'Presente',at:'Atrasado',fl:'Faltou'}[k],cls={ok:'s-ok',at:'s-am',fl:'s-crit'}[k];return `<span class="selo ${on?cls:'s-ne'}" style="padding:5px 10px;${on?'':'opacity:.75'}">${on&&k=='ok'?ic('check','s'):''}${lab}</span>`}).join('');
S['20-passagem-servico']={html:()=>shell('escala','Terça, 01/12 · troca às 08:00 · gerada da escala','Passagem de <span class="it" style="font-size:30px">serviço</span>',`
<div style="display:grid;grid-template-columns:1fr 360px;gap:16px;flex:1;min-height:0">
 <div class="c" style="gap:6px">
  <div class="lin esp"><span class="r">Quem assumiu o plantão</span><span class="small">gerada da escala · marque só atrasos e faltas</span></div>
  ${PASS.map(g=>`<b style="font:600 14px var(--d);margin-top:8px">${g[0]}</b>${g[1].map(m=>`<div class="lin" style="gap:12px;padding:7px 0;border-top:1px solid var(--linha)"><span class="av-m" style="background:${COR[m[5]]};color:#fff;border:0;width:32px;height:32px">${m[0]}</span><div class="nm" style="width:240px"><b>${m[1]}</b><span>${m[2]}</span></div><div class="lin" style="gap:6px">${stBtn(m[3])}</div><span class="mono" style="margin-left:auto;font-size:13px;${m[3]=='at'?'color:var(--ambar-t)':''}">${m[4]}</span>${m[3]=='at'?'<span class="selo s-am" style="padding:3px 8px">+25 min</span>':''}</div>`).join('')}`).join('')}
  <div class="lin" style="gap:12px;padding:7px 0;border-top:1px solid var(--linha);color:var(--suave);font-size:12.5px">${ic('hist','s')}Guarita: quarto de hora com 9 militares, confirmado à parte pelo sentinela de cada turno</div>
 </div>
 <div class="col" style="gap:16px">
  <div class="c"><span class="r">Resumo da passagem</span>
   <div class="lin" style="align-items:baseline;gap:8px"><span class="n">${odo('6>7')}</span><span class="mono">de 8 confirmados</span></div>
   <div class="meta" style="margin:10px 0 4px"><i style="width:88%"></i></div>
   ${[['Presentes','7','s-ok'],['Atrasos','1 · 25 min','s-am'],['Faltas','0','s-ne'],['A confirmar','1','s-ne']].map(r=>`<div class="lin esp" style="font-size:13px"><span style="color:var(--suave)">${r[0]}</span><span class="selo ${r[2]}" style="padding:3px 9px">${r[1]}</span></div>`).join('')}</div>
  <div class="c" style="gap:12px"><div class="lin esp" style="font-size:13px"><span style="color:var(--suave)">Recebe de</span><b>2º Sgt BM Prado · xerife de 30/11</b></div>
   <div class="lin" style="gap:10px;padding:10px 12px;border-radius:12px;background:var(--ambar-s);color:var(--ambar-t);font-size:12.5px">${ic('hist','s')}<span>Até <b>10:00</b> sem justificativa · depois, com justificativa e como retificação</span></div>
   <span class="btn br" style="justify-content:center;padding:14px">Salvar ajustes</span>
   <span class="small" style="text-align:center">Sem assinatura: o escalante corrige a qualquer momento, e tudo fica no histórico.</span></div>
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
S['21-mensagem-plantao']={html:()=>BASE03()+`<div class="veu"><div class="modal" style="width:880px;flex-direction:row;gap:24px;padding:24px">
 <div style="flex:1;background:var(--fundo);border-radius:20px;padding:18px;display:flex;flex-direction:column;align-items:flex-end;gap:8px"><span class="r" style="align-self:flex-start">Prévia no grupo · Escala 1º GBM</span>${bolha(400)}</div>
 <div class="col" style="width:340px;gap:14px">
  <div class="lin esp"><h1 style="font-size:24px">Mensagem do <span class="it" style="font-size:28px">plantão</span></h1><span class="bt">${ic('x','s')}</span></div>
  <div class="campo"><label>Período</label>${pil(['Amanhã','3 dias','Semana','Ciclo'],0)}</div>
  <div class="campo"><label>Incluir</label>${[['Guarnição por viatura',1],['Quarto de hora',0],['Sobreaviso',1],['Mudanças desde a última mensagem',1],['Link da escala completa',1]].map(o=>`<div class="lin esp" style="font-size:13px;padding:3px 0"><span>${o[0]}</span><i class="tg ${o[1]?'on':''}"></i></div>`).join('')}</div>
  <div class="campo"><label>Padrão da unidade</label><div class="in" style="font-size:13px">Ciclo inteiro · 2 dias antes · lembrete 20:00<span class="ph">▾</span></div></div>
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
S['22-troca-plantao']={html:()=>shell('escala','Ciclo 1 · permutas e cessões entre militares · a unidade exige aprovação do escalante','Permutas de <span class="it" style="font-size:30px">plantão</span>',`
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
  <div class="c" style="gap:4px;flex:1"><div class="lin esp"><span class="r">Regras de permuta do 1º GBM</span><span style="font:600 12px var(--t);color:var(--brasa-t)">Editar →</span></div>
   ${[['Aprovação do escalante','exigida'],['Antecedência mínima','48h'],['Permutas por militar','2 por ciclo'],['Cessão de plantão','permitida'],['Entre setores diferentes','não']].map(r=>`<div class="lin esp" style="padding:4px 0;font-size:12.5px"><span style="color:var(--suave)">${r[0]}</span><b>${r[1]}</b></div>`).join('')}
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
   <div class="lin" style="gap:14px;font:500 11.5px var(--t);color:var(--suave)"><span class="lin" style="gap:6px"><i style="width:12px;height:12px;border-radius:4px;background:var(--crit-s)"></i>Impedimento</span><span class="lin" style="gap:6px"><i style="width:12px;height:12px;border-radius:4px;background:var(--ambar-s);border:1.5px dashed var(--ambar)"></i>Preferência de folga</span><span class="lin" style="gap:6px"><i style="width:12px;height:2px;background:var(--brasa)"></i>Ciclo 1 | Ciclo 2</span></div></div>
  <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:8px;text-align:center;font:600 11px var(--t);color:var(--suave);letter-spacing:.06em">${['DOM','SEG','TER','QUA','QUI','SEX','SÁB'].map(d=>`<span>${d}</span>`).join('')}</div>
  <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:8px">${mes(5,31,d=>celD(d,92))}</div>
  <div class="lin" style="gap:10px;padding:10px 14px;border-radius:14px;background:var(--fundo);font-size:12.5px;color:var(--suave)">${ic('escala','s')}<span>Toque num dia ou arraste para marcar vários. Impedimento aprovado pelo escalante: o gerador <b style="color:var(--tinta)">nunca</b> escala você no dia e <b style="color:var(--tinta)">tenta</b> evitar os dias de preferência.</span></div>
 </div>
 <div class="col" style="gap:16px">
  <div class="c" style="gap:12px"><div class="lin esp"><span class="r">Marcando · 24 e 25/01</span><span class="bt">${ic('x','s')}</span></div>
   <div class="campo"><label>Tipo</label>${pil(['Impedimento','Preferência de folga'])}</div>
   <div class="campo"><label>Motivo</label><div class="lin" style="gap:6px;flex-wrap:wrap">${['Curso','Consulta','Particular','Estudo','Família','Outro'].map((m,i)=>`<span class="selo ${i==2?'s-br':'s-ne'}" style="padding:6px 11px;font-size:12px">${m}</span>`).join('')}</div></div>
   <div class="campo"><label>Detalhe (só o escalante vê)</label><div class="in" style="font-size:13px">Casamento do irmão em Macapá</div></div>
   <div class="lin esp" style="font-size:12.5px"><span class="lin" style="gap:8px;color:var(--suave)">${ic('clip','s')}Anexar comprovante</span><span class="small">opcional</span></div>
   <span class="btn p" style="justify-content:center">Pedir impedimento dos 2 dias</span></div>
  <div class="c" style="gap:8px"><span class="r">Seu mês</span>
   ${[['Impedimentos','5 de 6 dias','s-crit'],['Preferência de folga','2 de 4 dias','s-am'],['Enviado ao escalante','ainda não','s-ne']].map(r=>`<div class="lin esp" style="font-size:13px"><span style="color:var(--suave)">${r[0]}</span><span class="selo ${r[2]}" style="padding:3px 9px">${r[1]}</span></div>`).join('')}
   <div class="meta" style="margin:6px 0 2px"><i style="width:63%"></i></div><span class="small">Faltam 19 dias para o prazo. Depois de 20/12, só por pedido de impedimento.</span>
   <span class="btn br" style="justify-content:center;padding:13px;margin-top:6px">Enviar ao escalante</span></div>
  <div class="c" style="gap:6px;padding:14px 18px"><div class="lin esp"><span class="r">Na unidade</span><b style="font:600 13px var(--t)">31 de 42 já enviaram</b></div><div class="meta" style="margin:4px 0 0"><i style="width:74%;background:var(--ok)"></i></div></div>
 </div>
</div>`)};

/* 24 · relatório mensal para o comando (PDF) */
const REL_H=[['1º Sgt BM Lima','Chefe de guarnição',192,'s-am'],['3º Sgt BM Souza','Condutor',168,'s-ok'],['Sd BM Costa','Socorrista',168,'s-ok'],['Cb BM Rocha','Condutor',120,'s-crit'],['Sd BM Nunes','Combatente',144,'s-ok']];
const papel=(esc)=>`<div style="width:${esc?'100%':'560px'};aspect-ratio:210/297;background:#fff;color:#1d1416;border-radius:6px;box-shadow:0 18px 50px rgba(0,0,0,.22);padding:${esc?22:34}px;display:flex;flex-direction:column;gap:${esc?10:14}px;font:400 ${esc?8:10}px/1.4 var(--t);overflow:hidden">
 <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #cc500d;padding-bottom:${esc?8:10}px"><div><b style="display:block;font:600 ${esc?11:14}px var(--d)">1º Grupamento de Bombeiros Militar</b><span style="color:#7a6a6e">Relatório mensal da escala · Novembro de 2026</span></div><div style="text-align:right;color:#7a6a6e">Gerado em 01/12/2026 08:00<br>EscalaMe · nº 2026-11</div></div>
 <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:${esc?6:8}px">${[['Cobertura','99,1%','424 de 428 vagas'],['Plantões','420','2 ciclos'],['Faltas · atrasos','1 · 6','média 14 min'],['Permutas','14','2 recusadas']].map(k=>`<div style="background:#f6efed;border-radius:6px;padding:${esc?6:9}px"><span style="color:#7a6a6e;font-size:.9em">${k[0]}</span><b style="display:block;font:600 ${esc?14:19}px var(--d);margin:2px 0">${k[1]}</b><span style="color:#7a6a6e;font-size:.85em">${k[2]}</span></div>`).join('')}</div>
 <div><b style="font:600 ${esc?9.5:11.5}px var(--d)">Cobertura por setor</b>${[['ABT-12',100],['UR-03',97],['Guarita',98],['Sala de rádio',100],['Apoio operacional',100]].map(s=>`<div style="display:flex;align-items:center;gap:8px;margin-top:4px"><span style="width:${esc?70:96}px">${s[0]}</span><i style="flex:1;height:${esc?5:6}px;border-radius:9px;background:#f1e6e3;position:relative;overflow:hidden"><i style="position:absolute;inset:0;width:${s[1]}%;background:${s[1]<99?'#b45309':'#cc500d'};border-radius:9px"></i></i><span style="width:30px;text-align:right">${s[1]}%</span></div>`).join('')}</div>
 <div><b style="font:600 ${esc?9.5:11.5}px var(--d)">Horas por militar · faixa da função principal</b><table style="width:100%;border-collapse:collapse;margin-top:4px;font-size:1em"><tr style="color:#7a6a6e;text-align:left"><th style="padding:3px 0;font-weight:500">Militar</th><th style="font-weight:500">Função</th><th style="font-weight:500;text-align:right">Horas</th><th style="font-weight:500;text-align:right">Situação</th></tr>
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
   <div class="campo"><label>Seções</label>${[['Resumo e cobertura',1],['Horas por militar',1],['Faltas e atrasos',1],['Permutas e afastamentos',1],['Equidade (noturnos, fins de semana)',1],['Lista completa em anexo',1],['Comparar com outubro',0]].map(o=>`<div class="lin esp" style="font-size:13px;padding:3px 0"><span>${o[0]}</span><i class="tg ${o[1]?'on':''}"></i></div>`).join('')}</div>
   <div class="campo"><label>Assinatura</label><div class="lin esp" style="font-size:13px"><span>Assinar como Cap BM Ferreira</span><i class="tg on"></i></div><span class="small">Dados de saúde dos atestados não aparecem: só “atestado”.</span></div>
  </div>
  <div class="c" style="gap:10px"><div class="campo"><label>Enviar para</label><div class="in" style="font-size:13px">Cmt do 1º GBM · e-mail institucional</div></div>
   <div class="lin" style="gap:10px"><span class="btn" style="flex:1;justify-content:center">${ic('down','s')}Baixar PDF</span><span class="btn br" style="flex:1.3;justify-content:center">Enviar ao comando</span></div>
   <div class="lin esp" style="font-size:12px;color:var(--suave)"><span>Também em planilha (CSV)</span><span class="lin" style="gap:4px;color:var(--brasa-t);font-weight:600">${ic('down','s')}novembro.csv</span></div></div>
  <div class="c" style="gap:6px;padding:14px 18px"><span class="r">Meses anteriores</span>${[['Outubro','enviado 01/11'],['Setembro','enviado 01/10']].map(m=>`<div class="lin esp" style="font-size:13px;padding:3px 0"><span>${m[0]}</span><span class="small">${m[1]}</span></div>`).join('')}</div>
 </div>
</div>`)};

/* ===== Lote 1 da v1 completa ===== */
const modo=(b)=>`<span style="display:inline-flex;border:1px solid var(--linha);border-radius:999px;padding:2px;font:600 11px var(--t)"><span style="padding:4px 10px;border-radius:999px;${!b?'background:var(--ambar-s);color:var(--ambar-t)':'color:var(--suave)'}">Alerta</span><span style="padding:4px 10px;border-radius:999px;${b?'background:var(--crit-s);color:var(--crit)':'color:var(--suave)'}">Bloqueia</span></span>`;
/* 25 · regras de escala: alerta ou bloqueia, por unidade */
const REGRAS=[['Descanso mínimo entre plantões','24h',1,'',0],['Dobra (2 plantões seguidos)','só com liberação',1,'',1],['Triplica','proibida',1,'',0],['Folga equivalente após dobra','2 e 2 · 3 e 2',0,'alterado',0],['Plantões em 7 dias','máx. 3',0,'alterado',0],['Descanso após plantão noturno','12h',0,'',0],['Faixa de horas (todos)','140h a 160h',0,'alterado',3],['Meta de horas da função','condutor 180h',0,'',0],['Composição mínima do setor','funções obrigatórias',0,'',1],['Militares por ciclo, por função','diferença máx. 1',1,'',0],['Qualificação vencida','—',1,'',0],['Posto mínimo da função','—',1,'',0],['Horas extras no mês','máx. 48h',0,'alterado',0],['Cota operacional do expediente','2 plantões de 24h',0,'',2],['Folga pós-plantão do expediente','ligada',1,'',0]];
S['25-regras-escala']={html:()=>shell('config','Configurações › 1º GBM · vale a partir do ciclo 2 (16/12)','Regras de <span class="it" style="font-size:30px">escala</span>',`
<div style="display:grid;grid-template-columns:1fr 380px;gap:16px;flex:1;min-height:0">
 <div class="c" style="gap:4px">
  <div class="lin esp" style="margin-bottom:6px"><div><span class="r">15 regras · o gerador nunca viola as que bloqueiam</span></div><div class="lin" style="gap:8px"><span class="btn" style="padding:7px 12px;font-size:12px">Voltar ao padrão da corporação</span><span class="btn p" style="padding:7px 12px;font-size:12px">Salvar</span></div></div>
  <div class="lin" style="padding:6px 0;font:600 10.5px var(--t);letter-spacing:.08em;color:var(--suave);text-transform:uppercase"><span style="flex:1">Regra</span><span style="width:150px">Valor</span><span style="width:170px">Quando violada</span><span style="width:96px;text-align:right">No ciclo 1</span></div>
  ${REGRAS.map(r=>`<div class="lin" style="padding:8px 0;border-top:1px solid var(--linha);font-size:13px"><span style="flex:1"><b style="font-weight:600">${r[0]}</b>${r[3]?' <span class="selo s-ne" style="padding:2px 7px;font-size:10.5px;margin-left:4px">alterada na unidade</span>':''}</span><span style="width:150px" class="mono">${r[1]}</span><span style="width:170px">${modo(r[2])}</span><span style="width:96px;text-align:right">${r[4]?`<span class="selo ${r[2]?'s-crit':'s-am'}" style="padding:3px 8px">${r[4]} ${r[2]?'liberada'+(r[4]>1?'s':''):'alerta'+(r[4]>1?'s':'')}</span>`:'<span class="small">—</span>'}</span></div>`).join('')}
 </div>
 <div class="col" style="gap:16px">
  <div class="c" style="gap:12px;border:1.5px solid var(--crit)"><div class="lin esp"><span class="r" style="color:var(--crit)">Bloqueio · liberar?</span><span class="bt">${ic('x','s')}</span></div>
   <div class="lin" style="gap:10px"><span class="av-m" style="background:${COR[2]};color:#fff;border:0;width:34px;height:34px">ME</span><div class="nm"><b>Cb BM Melo · dobra</b><span>Ter 01/12 e Qua 02/12 · UR-03 · condutor</span></div></div>
   <div class="lin" style="gap:8px;padding:9px 11px;border-radius:12px;background:var(--crit-s);color:var(--crit);font-size:12px">${ic('alerta','s')}<span>Dobra só com liberação. Ele cobre o Cb BM Rocha (atestado) nos dois dias.</span></div>
   <div class="campo"><label>Motivo</label><div class="in" style="font-size:13px">Cobertura de afastamento<span class="ph">▾</span></div></div>
   <div class="campo"><label>Justificativa</label><div class="in" style="font-size:13px">Único condutor válido disponível.</div></div>
   <span class="btn br" style="justify-content:center;padding:13px">Liberar e registrar</span>
   <span class="small" style="text-align:center">A liberação fica no histórico com seu nome e o motivo.</span></div>
  <div class="c" style="gap:6px;flex:1"><span class="r">Liberações no ciclo 1</span>
   ${[['Cb BM Melo','dobra 01–02/12','Cap BM Ferreira'],['3º Sgt BM Souza','plantões em 7 dias: 4','2º Ten BM Araújo']].map(l=>`<div class="lin esp" style="padding:6px 0;border-top:1px solid var(--linha);font-size:12.5px"><div class="nm"><b style="font-size:12.5px">${l[0]}</b><span>${l[1]}</span></div><span class="small">${l[2]}</span></div>`).join('')}</div>
 </div>
</div>`)};

/* 26 · simulação "e se" */
const SIMR=[['Horas do Sd BM Pires','168h','192h','s-am','no limite da faixa'],['Horas do Sd BM Nunes','120h','120h','s-ne','sem mudança'],['ABT-12 · Sex 04/12','4/4','4/4','s-ok','composição mantida'],['ABT-12 · Sáb 05/12','4/4','4/4','s-ok','composição mantida'],['Regras que bloqueiam','0','0','s-ok','nenhuma violada'],['Alertas','2','3','s-am','+1 · Pires no limite'],['Fins de semana · diferença máx.','1','2','s-am','equidade piora']];
S['26-simulacao']={html:()=>shell('escala','Ciclo 1 · rascunho do ciclo 2 não é afetado','Simular <span class="it" style="font-size:30px">mudança</span>',`
<div style="display:grid;grid-template-columns:340px 1fr;gap:16px;flex:1;min-height:0">
 <div class="col" style="gap:16px">
  <div class="c" style="gap:10px"><span class="r">Mudança proposta</span>
   <div class="lin" style="gap:10px"><span class="av-m" style="background:${COR[3]};color:#fff;border:0">NU</span><div class="nm"><b>Sd BM Nunes sai</b><span>Sex 04/12 · ABT-12 · pedido de impedimento</span></div></div>
   <div class="lin" style="gap:10px"><span class="av-m" style="background:${COR[6]};color:#fff;border:0">PI</span><div class="nm"><b>Sd BM Pires entra</b><span>Sex 04/12 · ABT-12 · combatente</span></div></div>
   <span class="btn" style="justify-content:center;padding:8px;font-size:12px">${ic('mais','s')}Somar outra mudança</span></div>
  <div class="c" style="gap:8px;flex:1"><div class="lin esp"><span class="r">Outras opções</span><span class="small">melhor primeiro</span></div>
   ${[['TE','Sd BM Teles','0 alertas · equidade mantida','s-ok',6,1],['PI','Sd BM Pires','+1 alerta · fim de semana','s-am',6,0],['LO','Sd BM Lopes','bloqueia · férias','s-crit',8,0]].map(o=>`<div style="border:1px solid ${o[5]?'var(--ok)':'var(--linha)'};border-radius:14px;padding:10px 12px" class="lin"><span class="av-m" style="background:${COR[o[4]]};color:#fff;border:0;width:28px;height:28px">${o[0]}</span><div class="nm" style="flex:1"><b style="font-size:12.5px">${o[1]}</b><span style="font-size:11.5px">${o[2]}</span></div><span class="selo ${o[3]}" style="padding:3px 8px">${o[5]?'melhor':o[3]=='s-crit'?'não pode':'atual'}</span></div>`).join('')}</div>
 </div>
 <div class="c" style="gap:10px">
  <div class="lin esp"><div><span class="r">Efeito da mudança</span><h2>Antes <span style="color:var(--suave)">→</span> depois</h2></div><span class="selo s-am" style="padding:4px 10px">aplicável com 1 alerta novo</span></div>
  <div class="lin" style="padding:6px 0;font:600 10.5px var(--t);letter-spacing:.08em;color:var(--suave);text-transform:uppercase"><span style="flex:1">Item</span><span style="width:90px;text-align:center">Antes</span><span style="width:90px;text-align:center">Depois</span><span style="width:200px">Leitura</span></div>
  ${SIMR.map(r=>`<div class="lin" style="padding:12px 0;border-top:1px solid var(--linha);font-size:13px"><b style="flex:1;font-weight:600">${r[0]}</b><span class="mono" style="width:90px;text-align:center;color:var(--suave)">${r[1]}</span><span class="mono" style="width:90px;text-align:center;font-weight:600">${r[2]}</span><span style="width:200px"><span class="selo ${r[3]}" style="padding:3px 9px">${r[4]}</span></span></div>`).join('')}
  <div style="padding:12px 14px;border-radius:16px;background:var(--fundo);margin-top:4px">
   <span class="r">Semana de 01 a 07/12</span>
   <div style="display:grid;grid-template-columns:130px repeat(7,1fr);gap:4px;margin-top:8px;font-size:11.5px;align-items:center">
    <span></span>${['Ter','Qua','Qui','Sex','Sáb','Dom','Seg'].map((d,i)=>`<span style="text-align:center;color:var(--suave);font:600 10.5px var(--t)">${d} 0${i+1}</span>`).join('')}
    ${[['Sd BM Nunes',['.','o','.','x','o','.','.']],['Sd BM Pires',['.','.','o','n','.','.','o']]].map(m=>`<b style="font-size:12px">${m[0]}</b>${m[1].map(v=>`<span class="ch" style="height:26px;line-height:26px;font-size:10.5px;${v=='o'?'background:var(--brasa-s);color:var(--brasa-t)':v=='x'?'background:var(--fundo);color:var(--suave);outline:2px solid var(--tinta);outline-offset:-2px':v=='n'?'background:var(--ok-s);color:var(--ok);outline:2px solid var(--tinta);outline-offset:-2px':'background:var(--cartao);color:var(--fraco)'}">${v=='o'?'24h':v=='x'?'<s>24h</s>':v=='n'?'24h':'·'}</span>`).join('')}`).join('')}
   </div></div>
  <div class="lin" style="gap:10px;margin-top:auto"><span class="btn" style="flex:1;justify-content:center">Descartar</span><span class="btn" style="flex:1;justify-content:center">Testar Sd BM Teles</span><span class="btn br" style="flex:1.4;justify-content:center">Aplicar com motivo</span></div>
 </div>
</div>`)};

/* 27 · expediente (administrativo) e cota operacional */
const EXPD=[['2º Sgt BM Dias','Chefe da B1',['E','E','P','F','E'],2,2,9],['Cb BM Freitas','B1 · pessoal',['E','E','E','E','E'],0,2,1],['Sd BM Barros','B4 · material',['E','E','E','E','E'],0,2,5],['Sd BM Galvão','Almoxarifado',['P','F','E','E','E'],1,2,8],['3º Sgt BM Moura','B3 · operações',['E','E','E','P','F'],1,2,4],['Sd BM Paiva','Protocolo',['E','A','A','A','A'],0,1,3]];
const celE=v=>`<span class="ch" style="height:46px;line-height:46px;font-size:11px;${v=='E'?'background:var(--apoio-s);color:var(--apoio-t)':v=='P'?'background:var(--brasa-s);color:var(--brasa-t)':v=='F'?'background:var(--fundo);color:var(--suave);border:1px dashed var(--fraco)':'background:var(--fundo);color:var(--suave)'}">${{E:'08–14',P:'24h op.',F:'folga',A:'férias'}[v]}</span>`;
S['27-expediente']={html:()=>shell('escala','1º GBM · área administrativa · segunda a sexta, 08:00 às 14:00','Escala de <span class="it" style="font-size:30px">expediente</span>',`
<div style="display:grid;grid-template-columns:1fr 380px;gap:16px;flex:1;min-height:0">
 <div class="c" style="gap:8px">
  <div class="lin esp"><div><span class="r">Semana de 30/11 a 04/12</span><h2>6 militares no expediente</h2></div><div class="lin" style="gap:8px">${pil(['Semana','Mês'])}<span class="btn" style="padding:7px 12px;font-size:12px">Gerar com o ciclo</span></div></div>
  <div style="display:grid;grid-template-columns:200px repeat(5,1fr) 110px;gap:10px 6px;align-items:center;margin-top:6px">
   <span></span>${['Seg 30','Ter 01','Qua 02','Qui 03','Sex 04'].map((d,i)=>`<span style="text-align:center;font:600 11px var(--t);color:${i==1?'var(--brasa-t)':'var(--suave)'}">${d}</span>`).join('')}<span style="text-align:right;font:600 11px var(--t);color:var(--suave)">Cota no mês</span>
   ${EXPD.map(m=>`<div class="lin" style="gap:9px"><span class="av-m" style="background:${COR[m[5]%COR.length]};color:#fff;border:0;width:28px;height:28px">${m[0].replace(/^.*BM /,"").slice(0,2).toUpperCase()}</span><div class="nm"><b style="font-size:12.5px">${m[0]}</b><span style="font-size:11px">${m[1]}</span></div></div>${m[2].map(celE).join('')}<span style="text-align:right"><span class="selo ${m[3]>=m[4]?'s-ok':m[3]==0?'s-crit':'s-am'}" style="padding:3px 9px">${m[3]} de ${m[4]}</span></span>`).join('')}
  </div>
  <div class="leg" style="display:flex;gap:16px;margin-top:auto;font:500 11px var(--t);color:var(--suave)"><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--apoio-s);margin-right:5px"></i>expediente</span><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--brasa-s);margin-right:5px"></i>plantão operacional da cota</span><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;border:1px dashed var(--fraco);margin-right:5px"></i>folga pós-plantão</span></div>
 </div>
 <div class="col" style="gap:16px">
  <div class="c" style="gap:8px"><div class="lin esp"><span class="r">Cota operacional · dezembro</span><span class="selo s-crit" style="padding:3px 8px">2 sem plantão</span></div>
   <div class="lin" style="align-items:baseline;gap:8px"><span class="n">4</span><span class="mono">de 11 plantões cumpridos ou escalados</span></div>
   <div class="meta" style="margin:6px 0"><i style="width:36%"></i></div>
   <span class="small">O gerador do ciclo 2 coloca os 7 que faltam em rodízio, evitando a véspera de dia útil.</span>
   <span class="btn" style="justify-content:center;padding:9px;font-size:12.5px">Ver no rascunho do ciclo 2</span></div>
  <div class="c" style="gap:6px;flex:1"><div class="lin esp"><span class="r">Configuração</span><span style="font:600 12px var(--t);color:var(--brasa-t)">Editar →</span></div>
   ${[['Dias e horário','seg a sex · 08:00–14:00'],['Feriado e ponto facultativo','sem expediente'],['Cota operacional','2 plantões de 24h / mês'],['Folga pós-plantão','1 dia após o plantão'],['Horas do expediente','contam inteiras'],['Organiza','2º Sgt BM Dias (delegado)']].map(r=>`<div class="lin esp" style="padding:5px 0;font-size:12.5px;border-top:1px solid var(--linha)"><span style="color:var(--suave)">${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div>
 </div>
</div>`)};

/* 28 · escala extra: vagas, candidaturas e rodízio */
const VAGAS=[['Operação Verão · Sáb 19/12','08:00–20:00 · Orla · remunerada','3 vagas · 7 candidatos','s-br',1],['Réveillon · Qui 31/12','18:00–06:00 · remunerada','6 vagas · 11 candidatos','s-ne',0],['Apoio à Defesa Civil · Qui 10/12','08:00–14:00 · não remunerada','2 vagas · 2 candidatos','s-ok',0]];
const CANDX=[['PI','Sd BM Pires',0,6,1,''],['TE','Sd BM Teles',0,6,1,''],['LO','Sd BM Lopes',12,8,1,''],['VA','Sd BM Vaz',24,7,0,''],['RE','Sd BM Reis',36,4,0,'passaria de 48h'],['CO','Sd BM Costa',0,2,0,'plantão em 19/12']];
S['28-escala-extra']={html:()=>shell('escala','1º GBM · escala extra · dezembro · limite de 48h por militar','Escala <span class="it" style="font-size:30px">extra</span>',`
<div style="display:grid;grid-template-columns:380px 1fr;gap:16px;flex:1;min-height:0">
 <div class="col" style="gap:16px">
  <div class="c" style="gap:8px"><div class="lin esp"><span class="r">Vagas abertas · 3</span><span class="btn br" style="padding:7px 12px;font-size:12px">${ic('mais','s')}Abrir vaga</span></div>
   ${VAGAS.map(v=>`<div style="border:1px solid ${v[4]?'var(--brasa)':'var(--linha)'};background:${v[4]?'var(--brasa-s)':'transparent'};border-radius:16px;padding:12px 14px" class="col"><b style="font:600 14px var(--d)">${v[0]}</b><span class="small" style="font-size:12px">${v[1]}</span><span class="selo ${v[3]}" style="padding:3px 8px;align-self:flex-start;margin-top:4px">${v[2]}</span></div>`).join('')}</div>
  <div class="c" style="gap:6px;flex:1"><span class="r">Horas extras em dezembro</span>
   <div class="lin" style="align-items:baseline;gap:8px"><span class="n">212h</span><span class="mono">140h remuneradas</span></div>
   ${[['Remunerada','conta para a carga: não'],['Não remunerada','conta para a carga: sim']].map(r=>`<div class="lin esp" style="font-size:12.5px"><span style="color:var(--suave)">${r[0]}</span><b>${r[1]}</b></div>`).join('')}
   <span class="btn" style="justify-content:center;padding:9px;font-size:12.5px;margin-top:auto">${ic('down','s')}Relatório para pagamento</span></div>
 </div>
 <div class="c" style="gap:8px">
  <div class="lin esp"><div><span class="r">Operação Verão · Sáb 19/12 · 08:00–20:00</span><h2>Escolher 3 de 7 candidatos</h2></div><span class="selo s-br" style="padding:4px 10px">inscrições até 15/12</span></div>
  <div class="lin" style="gap:6px;flex-wrap:wrap">${['ordem: menos horas extras no mês','limite de 48h','regras somando ordinária e extra'].map(f=>`<span class="selo s-ok" style="padding:4px 9px">${ic('check','s')}${f}</span>`).join('')}</div>
  <div class="lin" style="padding:8px 0 4px;font:600 10.5px var(--t);letter-spacing:.08em;color:var(--suave);text-transform:uppercase"><span style="width:34px"></span><span style="flex:1">Candidato</span><span style="width:200px">Horas extras no mês</span><span style="width:150px;text-align:right">Situação</span></div>
  ${CANDX.map((c,i)=>`<div class="lin" style="padding:8px 0;border-top:1px solid var(--linha);gap:10px;${c[5]?'opacity:.6':''}"><span style="width:22px;height:22px;border-radius:7px;flex:none;display:grid;place-items:center;${c[4]?'background:var(--brasa);color:#fff':'border:1.5px solid var(--fraco)'}">${c[4]?ic('check','s'):''}</span><span class="av-m" style="background:${COR[c[3]]};color:#fff;border:0;width:30px;height:30px">${c[0]}</span><b style="flex:1;font-size:13px">${c[1]}</b><div class="lin" style="width:200px;gap:8px"><div class="meta" style="flex:1;height:5px;margin:0"><i style="width:${c[2]/48*100}%"></i></div><span class="mono" style="font-size:11.5px;width:34px">${c[2]}h</span></div><span style="width:150px;text-align:right"><span class="selo ${c[5]?'s-crit':c[4]?'s-ok':'s-ne'}" style="padding:3px 8px">${c[5]||(c[4]?(i+1)+'º no rodízio':'reserva')}</span></span></div>`).join('')}
  <div class="lin" style="gap:10px;margin-top:auto"><span class="lin" style="font-size:12.5px;gap:8px;flex:1"><i class="tg on"></i>Avisar escolhidos e reservas</span><span class="btn br" style="padding:13px 18px">Confirmar 3 escolhidos</span></div>
 </div>
</div>`)};

/* ===== Lote 2 ===== */
/* 29 · pedido de apoio entre unidades (isolamento: só o militar cedido aparece) */
const APOIO=[['Recebido','3º GBM · Santana','1 condutor · Sáb 05 e Dom 06/12','s-br','responder até 03/12',1],['Enviado','5º GBM · Oiapoque','2 combatentes · Operação Verão 19/12','s-am','aguardando o 5º GBM',0],['Recebido','2º GBM · Laranjal','1 socorrista · 28/11','s-ok','cedido: Sd BM Teles',0]];
const CEDE=[['PI','Sd BM Pires','condutor válido até 06/26 · folga nos dois dias',6,1,'s-ok','Mais indicado'],['ME','Cb BM Melo','condutor · cobrindo o Cb BM Rocha até 02/12',2,0,'s-am',''],['SO','3º Sgt BM Souza','condutor · plantão em 05/12',1,0,'s-crit','não pode']];
S['29-pedido-apoio']={html:()=>shell('militares','Referência da v2 · pedidos de apoio entre unidades','Pedidos de <span class="it" style="font-size:30px">apoio</span>',`
<div style="display:grid;grid-template-columns:380px 1fr;gap:16px;flex:1;min-height:0">
 <div class="col" style="gap:16px">
  <div class="c" style="gap:8px"><div class="lin esp"><span class="r">Pedidos</span>${pil(['Todos','Recebidos','Enviados'])}</div>
   ${APOIO.map(a=>`<div style="border:1px solid ${a[5]?'var(--brasa)':'var(--linha)'};background:${a[5]?'var(--brasa-s)':'transparent'};border-radius:16px;padding:12px 14px" class="col"><div class="lin esp"><span class="r" style="font-size:10px">${a[0]}</span><span class="selo ${a[3]}" style="padding:3px 8px">${a[4]}</span></div><b style="font:600 14px var(--d);margin-top:2px">${a[1]}</b><span class="small" style="font-size:12px">${a[2]}</span></div>`).join('')}
   <span class="btn br" style="justify-content:center;padding:11px;margin-top:4px">${ic('mais','s')}Pedir apoio a outra unidade</span></div>
  <div class="c" style="gap:8px;flex:1"><span class="r">Como funciona</span>
   ${[['1','Quem pede informa função, período e motivo.'],['2','A unidade cedente escolhe quem vai.'],['3','Quem pediu vê só o militar cedido, e só durante a cessão.'],['4','A unidade de origem decide se as horas contam.']].map(p=>`<div class="lin" style="gap:10px;align-items:flex-start;font-size:12.5px"><span style="width:20px;height:20px;border-radius:50%;flex:none;display:grid;place-items:center;background:var(--fundo);font:600 11px var(--t)">${p[0]}</span><span>${p[1]}</span></div>`).join('')}</div>
 </div>
 <div class="c" style="gap:12px">
  <div class="lin esp"><div><span class="r">Recebido em 01/12 às 10:14 · Maj BM Castro, comandante do 3º GBM</span><h2 style="font-size:22px">1 condutor · Sáb 05 e Dom 06/12</h2></div><span class="selo s-br" style="padding:4px 10px">responder até 03/12</span></div>
  <div class="lin" style="gap:10px;padding:11px 14px;border-radius:14px;background:var(--fundo);font-size:13px">${ic('setores','s')}<span><b>Motivo do 3º GBM:</b> ABT-07 sem condutor no fim de semana (dois afastamentos).</span></div>
  <span class="r" style="margin-top:4px">Quem do 1º GBM pode ir</span>
  ${CEDE.map((c,i)=>`<div style="border:1px solid ${i==0?'var(--brasa)':'var(--linha)'};border-radius:16px;padding:12px 14px;${c[5]=='s-crit'?'opacity:.6':''}" class="lin"><span style="width:22px;height:22px;border-radius:50%;flex:none;display:grid;place-items:center;${c[4]?'background:var(--brasa);color:#fff':'border:1.5px solid var(--fraco)'}">${c[4]?ic('check','s'):''}</span><span class="av-m" style="background:${COR[c[3]]};color:#fff;border:0;width:32px;height:32px">${c[0]}</span><div class="nm" style="flex:1"><b>${c[1]}</b><span>${c[2]}</span></div>${c[6]?`<span class="selo ${c[5]}" style="padding:3px 8px">${c[6]}</span>`:''}</div>`).join('')}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:4px">
   <div class="campo"><label>Horas no 3º GBM contam no 1º GBM?</label>${pil(['Sim, contam','Não contam'])}</div>
   <div class="campo"><label>O 3º GBM verá</label><div class="in" style="font-size:13px">Nome, função e qualificações do Sd BM Pires, de 05 a 06/12</div></div>
  </div>
  <div class="lin" style="gap:10px;margin-top:auto"><span class="btn" style="flex:1;justify-content:center">Recusar com motivo</span><span class="btn br" style="flex:1.6;justify-content:center">Ceder Sd BM Pires e avisar</span></div>
 </div>
</div>`)};

/* 30 · banco de horas (militar) */
const BANCO=[['Jul',4],['Ago',10],['Set',-6],['Out',12],['Nov',8],['Dez',0]];
const EXTR=[['30/11','Saldo de novembro','+8h','s-ok','vence 28/02'],['31/10','Saldo de outubro','+12h','s-ok','vence 31/01'],['16/10','Folga de compensação','−12h','s-crit','usou saldo de agosto'],['30/09','Saldo de setembro','−6h','s-crit','compensado em outubro'],['31/08','Saldo de agosto','+10h','s-ok','12h usadas']];
S['30-banco-horas']={html:()=>shell('painel','Sd BM Costa · 1º GBM · limite de ±48h · prazo de 3 meses','Banco de <span class="it" style="font-size:30px">horas</span>',`
<div style="display:grid;grid-template-columns:1fr 380px;gap:16px;flex:1;min-height:0">
 <div class="col" style="gap:16px">
  <div style="display:grid;grid-template-columns:1fr 1.4fr;gap:16px">
   <div class="faixa" style="padding:22px 24px"><div class="col" style="gap:8px;position:relative"><span class="r" style="color:#c9b8be">Saldo hoje</span><span style="font:600 56px/1 var(--d)">+20h</span><span style="color:#c9b8be;font-size:13px">de até +48h · 8h vencem em 28/02</span><span class="btn cl" style="align-self:flex-start;margin-top:6px">Pedir folga de compensação</span></div></div>
   <div class="c"><span class="r">Saldo de cada mês</span>
    <svg viewBox="0 0 480 160" style="width:100%;height:160px;margin-top:6px;font:600 11px var(--t)"><line x1="0" x2="480" y1="80" y2="80" stroke="var(--linha)"/>${BANCO.map((b,i)=>{const x=40+i*80,h=Math.abs(b[1])*4.5,y=b[1]>=0?80-h:80;const c=b[1]>=0?'var(--ok)':'var(--crit)';return `<rect x="${x-18}" y="${y}" width="36" height="${Math.max(h,2)}" rx="6" fill="${b[1]?c:'var(--fraco)'}"/><text x="${x}" y="${b[1]>=0?y-6:y+h+14}" text-anchor="middle" fill="${b[1]?c:'var(--suave)'}">${b[1]>0?'+':''}${b[1]}h</text><text x="${x}" y="156" text-anchor="middle" fill="var(--suave)" style="font-weight:500">${b[0]}</text>`}).join('')}</svg></div>
  </div>
  <div class="c" style="gap:4px;flex:1"><div class="lin esp" style="margin-bottom:4px"><span class="r">Extrato</span>${pil(['6 meses','12 meses'])}</div>
   ${EXTR.map(e=>`<div class="lin" style="padding:15px 0;border-top:1px solid var(--linha);font-size:13px;gap:14px"><span class="mono" style="width:56px;color:var(--suave)">${e[0]}</span><b style="flex:1;font-weight:600">${e[1]}</b><span class="mono" style="width:60px;text-align:right;font-weight:600;color:var(--${e[3]=='s-ok'?'ok':'crit'})">${e[2]}</span><span class="small" style="width:170px;text-align:right">${e[4]}</span></div>`).join('')}</div>
 </div>
 <div class="col" style="gap:16px">
  <div class="c" style="gap:8px"><span class="r">Dezembro até agora</span>
   <div class="lin" style="align-items:baseline;gap:8px"><span class="n">72h</span><span class="mono">de 140h a 160h</span></div>${`<div class="meta" style="margin:6px 0"><i style="width:38%"></i><b style="left:66%"></b><b style="left:88%"></b></div>`}
   <span class="small">Se fechar acima de 192h, o excedente entra no banco. Abaixo de 144h, sai do banco.</span></div>
  <div class="c" style="gap:6px;flex:1"><span class="r">Regras do 1º GBM</span>
   ${[['Banco de horas','ativo'],['Limite','±48h'],['Prazo para compensar','3 meses'],['Saldo vencido','zera e fica registrado'],['Folga de compensação','aprovada pelo escalante']].map(r=>`<div class="lin esp" style="padding:5px 0;font-size:12.5px;border-top:1px solid var(--linha)"><span style="color:var(--suave)">${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div>
 </div>
</div>`)};

/* 31 · acessos, delegação e verificação em duas etapas */
const ACESSOS=[['FE','Cap BM Ferreira','Escalante','s-br','ativa','',0],['AN','Maj BM Andrade','Comandante','s-ne','ativa','',5],['AR','2º Ten BM Araújo','Escalante','s-br','ativa','',4],['DI','2º Sgt BM Dias','Escalante delegado · expediente','s-am','ativa','até 31/12',8],['LI','1º Sgt BM Lima','Militar + lançar atrasos','s-ok','opcional','avulsa até 15/12',0],['CO','Sd BM Costa','Militar','s-ok','opcional','',2],['SI','Sd BM Silva','Auxiliar de escala','s-am','ativa','perfil da unidade',7]];
S['31-acessos']={html:()=>shell('config','Configurações › 1º GBM · só pessoas desta unidade','Acessos e <span class="it" style="font-size:30px">permissões</span>',`
<div style="display:grid;grid-template-columns:1fr 380px;gap:16px;flex:1;min-height:0">
 <div class="c" style="gap:4px">
  <div class="lin esp" style="margin-bottom:6px"><span class="r">46 pessoas no 1º GBM</span><div class="lin" style="gap:8px">${pil(['Todos','Gestão','Militares'],1)}<span class="btn" style="padding:7px 12px;font-size:12px">${ic('busca','s')}Buscar</span></div></div>
  <div class="lin" style="padding:6px 0;font:600 10.5px var(--t);letter-spacing:.08em;color:var(--suave);text-transform:uppercase"><span style="flex:1">Militar</span><span style="width:240px">Perfil de acesso</span><span style="width:150px">Duas etapas</span><span style="width:120px;text-align:right">Validade</span></div>
  ${ACESSOS.map(a=>`<div class="lin" style="padding:9px 0;border-top:1px solid var(--linha);font-size:13px"><div class="lin" style="flex:1;gap:10px"><span class="av-m" style="background:${COR[a[6]]};color:#fff;border:0;width:30px;height:30px">${a[0]}</span><b style="font-weight:600">${a[1]}</b></div><span style="width:240px"><span class="selo ${a[3]}" style="padding:3px 9px">${a[2]}</span></span><span style="width:150px">${a[4]=='ativa'?`<span class="lin" style="gap:6px;color:var(--ok);font-weight:600">${ic('check','s')}ativa</span>`:'<span style="color:var(--suave)">opcional</span>'}</span><span class="small" style="width:120px;text-align:right">${a[5]||'—'}</span></div>`).join('')}
  <div style="margin-top:auto;padding:12px 14px;border-radius:14px;background:var(--fundo);font-size:12.5px;color:var(--suave)" class="lin">${ic('afast','s')}<span>Ninguém do 1º GBM enxerga outras unidades, ninguém concede o que não tem e ninguém aprova o próprio pedido. Duas etapas é obrigatória para quem tem permissão de gestão.</span></div>
 </div>
 <div class="col" style="gap:16px">
  <div class="c" style="gap:12px"><span class="r">Delegar o papel de escalante</span>
   <div class="campo"><label>Para</label><div class="in" style="font-size:13px">2º Ten BM Araújo<span class="ph">▾</span></div></div>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div class="campo"><label>De</label><div class="in" style="font-size:13px">21/12</div></div><div class="campo"><label>Até</label><div class="in" style="font-size:13px">04/01</div></div></div>
   <div class="campo"><label>Motivo</label><div class="in" style="font-size:13px">Férias do Cap BM Ferreira</div></div>
   <div class="lin esp" style="font-size:12.5px"><span>Só o expediente</span><i class="tg"></i></div>
   <span class="btn br" style="justify-content:center;padding:13px">Delegar e avisar</span>
   <span class="small" style="text-align:center">Termina sozinha em 04/01 às 23:59 e fica no histórico.</span></div>
  <div class="c" style="gap:6px;flex:1"><div class="lin esp"><span class="r">Perfis</span><span class="btn" style="padding:6px 11px;font-size:12px">${ic('mais','s')}Novo a partir de um padrão</span></div>
   ${[['Escalante','padrão','24 permissões','s-br'],['Comandante','padrão','11 permissões','s-ne'],['Militar','padrão','12 permissões','s-ok'],['Auxiliar de escala','da unidade · cópia do escalante','3 permissões','s-am']].map(p=>`<div class="lin esp" style="padding:8px 0;border-top:1px solid var(--linha);font-size:13px"><div class="col" style="gap:2px"><span class="selo ${p[3]}" style="padding:3px 9px;align-self:flex-start">${p[0]}</span><span class="small">${p[1]}</span></div><b style="font-weight:600">${p[2]}</b></div>`).join('')}
   <div class="lin" style="gap:10px;padding:10px 12px;border-radius:14px;background:var(--fundo);font-size:12.5px;margin-top:auto">${ic('alerta','s')}<span>Pedidos do escalante (permuta, impedimento, recesso) vão para o comandante aprovar.</span></div></div>
 </div>
</div>`)};

/* 32 · avisos e app instalável (militar) */
const AVT=[['Escala divulgada',[1,1,1,0]],['Mudança num plantão meu',[1,1,1,1]],['Plantão amanhã',[1,0,0,0]],['Prévia para confirmar',[1,1,0,0]],['Permuta ou cessão',[1,0,0,0]],['Vaga de escala extra',[1,0,0,0]],['Resposta de impedimento',[1,1,0,0]]];
S['32-avisos-app']={html:()=>shell('painel','Sd BM Costa · preferências pessoais','Avisos e <span class="it" style="font-size:30px">aplicativo</span>',`
<div style="display:grid;grid-template-columns:1fr 400px;gap:16px;flex:1;min-height:0">
 <div class="c" style="gap:4px">
  <div class="lin esp" style="margin-bottom:6px"><span class="r">O que eu recebo e por onde</span><span class="small">avisos de mudança em plantão seu são sempre enviados no app</span></div>
  <div class="lin" style="padding:6px 0;font:600 10.5px var(--t);letter-spacing:.08em;color:var(--suave);text-transform:uppercase"><span style="flex:1">Aviso</span>${['No app','E-mail','Calendário','WhatsApp'].map(c=>`<span style="width:96px;text-align:center">${c}</span>`).join('')}</div>
  ${AVT.map((a,r)=>`<div class="lin" style="padding:11px 0;border-top:1px solid var(--linha);font-size:13px"><b style="flex:1;font-weight:600">${a[0]}</b>${a[1].map((v,c)=>`<span style="width:96px;display:flex;justify-content:center">${c==3&&r!=1?'<span class="small">grupo</span>':`<i class="tg ${v?'on':''}" ${r==1&&c==0?'style="opacity:.55"':''}></i>`}</span>`).join('')}</div>`).join('')}
  <div class="lin esp" style="padding:12px 0;border-top:1px solid var(--linha);font-size:13px;margin-top:6px"><div class="nm"><b>Horário de silêncio</b><span>sem notificação, exceto mudança no plantão do dia</span></div><div class="lin" style="gap:8px"><span class="in" style="padding:8px 12px;font-size:13px">22:00</span><span class="small">até</span><span class="in" style="padding:8px 12px;font-size:13px">06:00</span><i class="tg on"></i></div></div>
 </div>
 <div class="col" style="gap:16px">
  <div class="faixa" style="padding:20px 22px"><div class="col" style="gap:10px;position:relative"><span class="r" style="color:#c9b8be">Aplicativo</span><b style="font:600 20px/1.2 var(--d)">Instale o EscalaMe na tela inicial</b><span style="color:#c9b8be;font-size:12.5px;line-height:1.5">Abre como app, recebe avisos com ele fechado e mostra a escala sem internet. Sem loja e sem custo.</span><span class="btn cl" style="align-self:flex-start">${ic('down','s')}Instalar</span><span style="color:#c9b8be;font-size:11.5px">No iPhone: Compartilhar › Adicionar à Tela de Início</span></div></div>
  <div class="c" style="gap:10px"><span class="r">Calendário pessoal</span><span class="small">Seus plantões, sobreavisos e quartos aparecem e mudam sozinhos.</span>
   <div class="lin" style="gap:8px"><span class="btn" style="flex:1;justify-content:center;font-size:12.5px">${ic('cal','s')}Google Agenda</span><span class="btn" style="flex:1;justify-content:center;font-size:12.5px">${ic('cal','s')}Calendário do iPhone</span></div>
   <div class="lin esp" style="font-size:12px;color:var(--suave)"><span>Link secreto pessoal</span><span style="color:var(--brasa-t);font-weight:600">Gerar novo link</span></div></div>
  <div class="c" style="gap:8px;flex:1"><div class="lin esp"><span class="r">Sem internet</span><span class="selo s-ok" style="padding:3px 8px">pronto</span></div>
   ${[['Escala do ciclo 1','salva às 22:23'],['Meus próximos 5 plantões','salvos'],['Envios na fila','nenhum']].map(r=>`<div class="lin esp" style="font-size:12.5px;padding:3px 0"><span style="color:var(--suave)">${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div>
 </div>
</div>`)};

/* ===== Lote 3 ===== */
/* 33 · painel de análises (comandante) */
const AN_MES=[['Jul',97.2],['Ago',98.1],['Set',96.4],['Out',98.8],['Nov',99.1]];
const AN_SET=[['ABT-12',100,3],['UR-03',97,1],['Guarita',98,4],['Sala de rádio',100,0],['Apoio operacional',100,0]];
const linhaSvg=(pts,w,h,min,max)=>{const xs=pts.map((p,i)=>20+i*(w-40)/(pts.length-1)),ys=pts.map(p=>h-24-(p[1]-min)/(max-min)*(h-48));return `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:${h}px;font:600 11px var(--t)"><polyline points="${xs.map((x,i)=>x+','+ys[i]).join(' ')}" fill="none" stroke="var(--brasa)" stroke-width="2.5" stroke-linejoin="round"/>${xs.map((x,i)=>`<circle cx="${x}" cy="${ys[i]}" r="${i==xs.length-1?5:3.5}" fill="var(--brasa)"/><text x="${x}" y="${ys[i]-10}" text-anchor="middle" fill="var(--tinta)">${String(pts[i][1]).replace('.',',')}%</text><text x="${x}" y="${h-4}" text-anchor="middle" fill="var(--suave)" style="font-weight:500">${pts[i][0]}</text>`).join('')}</svg>`};
S['33-analises']={html:()=>shell('painel','1º GBM · julho a novembro de 2026 · dados do histórico','Painel de <span class="it" style="font-size:30px">análises</span>',`
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px">
 ${[['Cobertura da composição','99,1%','+0,3 pp sobre outubro','s-ok'],['Pontualidade na passagem','96%','6 atrasos · média 14 min','s-am'],['Absenteísmo','0,2%','1 falta em 424 plantões','s-ok'],['Alterações após divulgar','23','média 3 dias antes','s-ne']].map(k=>`<div class="c" style="gap:4px"><span class="r">${k[0]}</span><span class="n">${k[1]}</span><span class="selo ${k[3]}" style="padding:3px 8px;align-self:flex-start">${k[2]}</span></div>`).join('')}
</div>
<div style="display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:16px;flex:1;min-height:0">
 <div class="c" style="gap:6px"><div class="lin esp"><span class="r">Cobertura por mês</span>${pil(['5 meses','12 meses'])}</div>${linhaSvg(AN_MES,460,190,95,100)}
  <div class="sep" style="margin:2px 0"></div><span class="r">Por setor · novembro</span>
  ${AN_SET.map(s=>`<div class="lin" style="gap:10px;font-size:12.5px"><span style="width:120px">${s[0]}</span><div style="flex:1;height:8px;border-radius:9px;background:var(--fundo);overflow:hidden"><i style="display:block;height:100%;width:${(s[1]-90)*10}%;background:${s[1]<99?'var(--ambar)':'var(--brasa)'};border-radius:9px"></i></div><b class="mono" style="width:44px;text-align:right">${s[1]}%</b></div>`).join('')}</div>
 <div class="c" style="gap:8px"><div class="lin esp"><span class="r">Equidade no ano</span><span class="small">por militar</span></div>
  ${[['Quartos noturnos','14 a 19','s-ok','diferença 5'],['Plantões em fim de semana','18 a 23','s-ok','diferença 5'],['Feriados','2 a 5','s-am','diferença 3'],['Dobras','0 a 6','s-crit','Lima com 6']].map(e=>`<div class="col" style="gap:5px;padding:8px 0;border-top:1px solid var(--linha)"><div class="lin esp" style="font-size:13px"><b style="font-weight:600">${e[0]}</b><span class="selo ${e[2]}" style="padding:3px 8px">${e[3]}</span></div><div class="lin" style="gap:8px"><span class="mono" style="font-size:11.5px;width:64px">${e[1]}</span><div style="flex:1;position:relative;height:10px;border-radius:9px;background:var(--fundo)"><i style="position:absolute;top:0;bottom:0;left:${e[2]=='s-crit'?5:30}%;right:${e[2]=='s-crit'?10:30}%;border-radius:9px;background:${e[2]=='s-crit'?'var(--crit)':e[2]=='s-am'?'var(--ambar)':'var(--ok)'};opacity:.85"></i></div></div></div>`).join('')}
  <span class="small" style="margin-top:auto">Faixa entre o militar com menos e o com mais, desde janeiro.</span></div>
 <div class="col" style="gap:16px">
  <div class="c" style="gap:8px;border:1.5px solid var(--ambar)"><div class="lin esp"><span class="r">Previsão de déficit</span><span class="selo s-am" style="padding:3px 8px">janeiro</span></div>
   <b style="font:600 18px/1.25 var(--d)">Faltam 2 condutores entre 05 e 20/01</b><span class="small">6 férias, 2 cursos de APH e 1 licença já lançados. A UR-03 fica abaixo da mínima em 7 plantões.</span>
   <span class="btn br" style="justify-content:center;padding:10px;font-size:12.5px">Avisar o comando</span></div>
  <div class="c" style="gap:6px;flex:1"><span class="r">Outros indicadores</span>
   ${[['Permutas aprovadas','12 de 14'],['Preferências atendidas','81%'],['Impedimentos aprovados','92%'],['Resposta do sobreaviso','média 22 min'],['Horas extras remuneradas','140h']].map(r=>`<div class="lin esp" style="padding:4px 0;font-size:12.5px;border-top:1px solid var(--linha)"><span style="color:var(--suave)">${r[0]}</span><b>${r[1]}</b></div>`).join('')}
   <span style="font:600 12px var(--t);color:var(--brasa-t);margin-top:auto">${ic('down','s')} Exportar dados (CSV, Parquet, API)</span></div>
 </div>
</div>`)};

/* 34 · implantação: assistente em 5 passos e importação por planilha */
const PASSOS=[['Unidade','1º GBM · Macapá',2],['Setores e funções','5 setores · 23 funções',2],['Regras','modelo 24x96 ajustado',2],['Militares','importando planilha',1],['Escala atual','opcional',0]];
const IMP=[['ok','42 militares','prontos para importar'],['am','3 qualificações sem validade','Condutor: Melo, Prado, Pires'],['crit','2 linhas com erro','matrícula repetida (linha 18) · posto "Sd BM" sem quadro (linha 33)']];
S['34-implantacao']={cheio:true,html:()=>`<div style="height:900px;display:grid;grid-template-columns:340px 1fr;background:var(--fundo);background-image:radial-gradient(700px 500px at 80% 0%,var(--halo),transparent 70%)">
 <div style="background:var(--carvao);color:#fff;padding:36px 30px;display:flex;flex-direction:column;gap:26px">
  <div class="lin" style="gap:10px"><div class="logo" style="margin:0">${ic('relogio')}</div><b style="font:600 18px var(--d)">EscalaMe</b></div>
  <div><span class="r" style="color:#c9b8be">Implantação do 1º GBM</span><h1 style="color:#fff;font-size:28px;margin-top:6px">Pronto para usar <span class="it" style="font-size:32px">hoje</span></h1></div>
  <div class="col" style="gap:4px">${PASSOS.map((p,i)=>`<div class="lin" style="gap:14px;align-items:flex-start;padding:10px 0;position:relative">${i<4?'<i style="position:absolute;left:13px;top:38px;bottom:-6px;width:2px;background:rgba(255,255,255,.14)"></i>':''}<span style="width:28px;height:28px;border-radius:50%;flex:none;display:grid;place-items:center;font:600 12px var(--t);${p[2]==2?'background:var(--brasa);color:#fff':p[2]==1?'border:2px solid var(--brasa);color:#fff;box-shadow:0 0 0 5px rgba(240,110,40,.2)':'border:2px solid rgba(255,255,255,.2);color:#c9b8be'}">${p[2]==2?ic('check','s'):i+1}</span><div><b style="display:block;font:600 14px var(--t);color:${p[2]?'#fff':'#c9b8be'}">${p[0]}</b><span style="font-size:12px;color:#c9b8be">${p[1]}</span></div></div>`).join('')}</div>
  <div style="margin-top:auto;padding:14px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);font-size:12.5px;color:#c9b8be">Quer treinar antes? <b style="color:#fff">Abra a unidade de demonstração</b>, com dados fictícios.</div>
 </div>
 <div style="padding:36px 44px;display:flex;flex-direction:column;gap:18px">
  <div class="lin esp"><div><div class="eyebrow">Passo 4 de 5</div><h1>Importar <span class="it" style="font-size:34px">militares</span></h1></div><span class="small">salvo automaticamente</span></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
   <div class="c" style="gap:10px;border:1.5px dashed var(--brasa);align-items:center;text-align:center;padding:26px"><span style="width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:var(--brasa-s);color:var(--brasa-t)">${ic('down','i')}</span><b style="font:600 15px var(--d)">efetivo-1gbm.xlsx</b><span class="small">47 linhas · lido às 14:31</span><span style="font:600 12px var(--t);color:var(--brasa-t)">Trocar arquivo</span></div>
   <div class="c" style="gap:8px"><span class="r">Colunas reconhecidas</span>${[['Matrícula','matricula'],['Posto ou graduação','posto'],['Nome de guerra','nome_guerra'],['Função principal','funcao_principal'],['Qualificações','cursos']].map(c=>`<div class="lin esp" style="font-size:12.5px;padding:2px 0"><span style="color:var(--suave)">${c[1]}</span><span class="lin" style="gap:6px"><span style="color:var(--suave)">→</span><b>${c[0]}</b></span></div>`).join('')}<span style="font:600 12px var(--t);color:var(--brasa-t)">Baixar modelo de planilha</span></div>
  </div>
  <div class="c" style="gap:6px"><span class="r">Prévia da importação</span>
   ${IMP.map(x=>`<div class="lin" style="gap:12px;padding:9px 0;border-top:1px solid var(--linha)">${vIc(x[0]=='crit'?'am':x[0])}<div class="nm" style="flex:1"><b>${x[1]}</b><span>${x[2]}</span></div>${x[0]=='crit'?'<span class="btn" style="padding:6px 11px;font-size:11.5px">Corrigir aqui</span>':x[0]=='am'?'<span class="btn" style="padding:6px 11px;font-size:11.5px">Completar depois</span>':''}</div>`).join('')}
  </div>
  <div class="c" style="gap:6px;flex:1"><span class="r">Amostra</span>
   <div class="lin" style="padding:4px 0;font:600 10.5px var(--t);letter-spacing:.08em;color:var(--suave);text-transform:uppercase"><span style="width:120px">Matrícula</span><span style="flex:1">Militar</span><span style="width:160px">Função principal</span><span style="width:200px">Qualificações</span></div>
   ${[['123.456-7','Sd BM Costa','Socorrista','Socorrista, Combatente'],['118.204-3','3º Sgt BM Souza','Condutor','Condutor, Chefe de guarnição'],['130.877-1','Sd BM Barros','Aux. administrativo','—']].map(r=>`<div class="lin" style="padding:7px 0;border-top:1px solid var(--linha);font-size:12.5px"><span class="mono" style="width:120px">${r[0]}</span><b style="flex:1">${r[1]}</b><span style="width:160px">${r[2]}</span><span style="width:200px;color:var(--suave)">${r[3]}</span></div>`).join('')}
  </div>
  <div class="lin" style="gap:10px"><span class="btn">Voltar</span><span style="flex:1"></span><span class="btn">Importar 42 e corrigir 2 depois</span><span class="btn br" style="padding:13px 20px">Importar e seguir para a escala atual</span></div>
 </div>
</div>`};

/* 35 · histórico pessoal do militar */
const HISTP=[['30/11','Plantão cumprido','ABT-12 · chegou 07:52','s-ok'],['27/11','Permuta aprovada','Sáb 28 ⇄ Seg 30/11 com Sd BM Lopes','s-ne'],['24/11','Plantão cumprido com atraso','ABT-12 · chegou 08:12 · 12 min','s-am'],['18/11','Impedimento aprovado','consulta médica','s-ne'],['15/11','Sobreaviso acionado','respondeu em 18 min · ocorrência 2026-11873','s-br'],['09/11','Plantão cumprido','ABT-12 · chegou 07:47','s-ok']];
S['35-historico-pessoal']={html:()=>shell('hist','Sd BM Costa · 1º GBM · desde a entrada em 03/2024','Meu <span class="it" style="font-size:30px">histórico</span>',`
<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:16px">
 ${[['Plantões em 2026','96','100% cumpridos'],['Atrasos','3','média 9 min'],['Permutas','5','2 recebidas'],['Afastamentos','2','8 dias'],['Horas extras','36h','24h remuneradas']].map(k=>`<div class="c" style="gap:4px"><span class="r">${k[0]}</span><span class="n">${k[1]}</span><span class="small">${k[2]}</span></div>`).join('')}
</div>
<div style="display:grid;grid-template-columns:1fr 380px;gap:16px;flex:1;min-height:0">
 <div class="c" style="gap:4px"><div class="lin esp" style="margin-bottom:6px"><span class="r">Linha do tempo</span>${pil(['Tudo','Plantões','Permutas','Afastamentos'])}</div>
  ${HISTP.map(h=>`<div class="lin" style="gap:14px;padding:11px 0;border-top:1px solid var(--linha);font-size:13px"><span class="mono" style="width:52px;color:var(--suave)">${h[0]}</span><i style="width:10px;height:10px;border-radius:50%;flex:none;background:var(--${h[3]=='s-ok'?'ok':h[3]=='s-am'?'ambar':h[3]=='s-br'?'brasa':'fraco'})"></i><div class="nm" style="flex:1"><b>${h[1]}</b><span>${h[2]}</span></div></div>`).join('')}</div>
 <div class="col" style="gap:16px">
  <div class="c" style="gap:8px"><span class="r">Horas por mês</span>
   ${[['Novembro','168h','s-ok'],['Outubro','180h','s-ok'],['Setembro','138h','s-crit']].map(m=>`<div class="lin" style="gap:10px;font-size:12.5px"><span style="width:76px">${m[0]}</span>${`<div class="meta" style="flex:1;height:6px;margin:0"><i style="width:${parseInt(m[1])/2.2}%;${m[2]=='s-crit'?'background:var(--crit)':''}"></i><b style="left:66%;top:-3px;bottom:-3px;width:1.5px"></b><b style="left:88%;top:-3px;bottom:-3px;width:1.5px"></b></div>`}<b class="mono" style="width:44px;text-align:right">${m[1]}</b></div>`).join('')}</div>
  <div class="c" style="gap:8px"><span class="r">Equidade comigo</span>
   ${[['Quartos noturnos','16','média 16'],['Fins de semana','21','média 20'],['Feriados','3','média 3']].map(r=>`<div class="lin esp" style="font-size:12.5px"><span style="color:var(--suave)">${r[0]}</span><span><b>${r[1]}</b> <span class="small">${r[2]}</span></span></div>`).join('')}</div>
  <div class="c" style="gap:8px;flex:1"><span class="r">Documentos</span><span class="small">Só você, o escalante e o comandante veem seus atestados.</span>
   <span class="btn" style="justify-content:center;padding:10px;margin-top:auto">${ic('down','s')}Baixar minha ficha em PDF</span></div>
 </div>
</div>`)};

/* 36 · divulgação com confirmação de leitura */
const LEU=[['Lidos','37','s-ok'],['Avisados, sem ler','4','s-am'],['Sem app instalado','1','s-crit']];
S['36-divulgacao-leitura']={html:()=>shell('escala','Ciclo 1 · divulgada em 24/11 às 18:02 por Cap BM Ferreira','Quem já <span class="it" style="font-size:30px">leu</span>',`
<div style="display:grid;grid-template-columns:1fr 380px;gap:16px;flex:1;min-height:0">
 <div class="c" style="gap:4px"><div class="lin esp" style="margin-bottom:6px"><span class="r">42 militares</span>${pil(['Sem ler · 5','Todos'],1)}</div>
  ${[['NU','Sd BM Nunes','avisado no app e por e-mail · 24/11 18:02','s-am','sem ler',3],['RE','Sd BM Reis','avisado no app · lembrete 25/11 08:00','s-am','sem ler',4],['VA','Sd BM Vaz','avisado no app e por e-mail','s-am','sem ler',7],['BA','Sd BM Barros','avisado por e-mail','s-am','sem ler',5],['PA','Sd BM Paiva','sem app · só e-mail · em férias','s-crit','sem app',3],['CO','Sd BM Costa','leu 24/11 às 18:09 no celular','s-ok','leu',2],['LI','1º Sgt BM Lima','leu 24/11 às 18:31','s-ok','leu',0]].map(m=>`<div class="lin" style="gap:12px;padding:10px 0;border-top:1px solid var(--linha);font-size:13px"><span class="av-m" style="background:${COR[m[5]]};color:#fff;border:0;width:30px;height:30px">${m[0]}</span><div class="nm" style="flex:1"><b>${m[1]}</b><span>${m[2]}</span></div><span class="selo ${m[3]}" style="padding:3px 9px">${m[4]}</span></div>`).join('')}
 </div>
 <div class="col" style="gap:16px">
  <div class="c" style="gap:10px"><span class="r">Leitura da divulgação</span>
   <div class="lin" style="align-items:baseline;gap:8px"><span class="n">37</span><span class="mono">de 42 leram</span></div>
   <div style="display:flex;height:12px;border-radius:999px;overflow:hidden;gap:3px"><i style="flex:37;background:var(--ok)"></i><i style="flex:4;background:var(--ambar)"></i><i style="flex:1;background:var(--crit)"></i></div>
   ${LEU.map(l=>`<div class="lin esp" style="font-size:12.5px"><span style="color:var(--suave)">${l[0]}</span><span class="selo ${l[2]}" style="padding:3px 9px">${l[1]}</span></div>`).join('')}</div>
  <div class="c" style="gap:10px"><span class="r">Lembrar quem não leu</span>
   <div class="lin esp" style="font-size:13px"><span>Novo aviso no app e e-mail</span><i class="tg on"></i></div>
   <div class="lin esp" style="font-size:13px"><span>Citar no grupo do WhatsApp</span><i class="tg"></i></div>
   <span class="btn br" style="justify-content:center;padding:12px">Lembrar 5 militares</span></div>
  <div class="c" style="gap:6px;flex:1"><span class="r">Depois da divulgação</span><span class="small">Mudanças viram alteração com motivo. Gerar de novo só alcança plantões a mais de 72h e nunca os confirmados.</span>
   <div class="lin esp" style="font-size:12.5px;margin-top:auto"><span style="color:var(--suave)">Alterações desde 24/11</span><b>3</b></div></div>
 </div>
</div>`)};

/* 37 · impedimentos antecipados (escalante aprova) */
const IMPS=[['CO','Sd BM Costa','05 e 06/01 · Curso de APH','comprovante anexo','s-ok',2],['CO','Sd BM Costa','24 e 25/01 · Particular','casamento do irmão','s-ne',2],['TE','Sd BM Teles','12/01 · Consulta','—','s-ne',6],['LI','1º Sgt BM Lima','08 a 11/01 · Particular','passa do limite (6 dias)','s-crit',0],['ME','Cb BM Melo','15/01 · Estudo','prova de concurso','s-ne',2]];
S['37-impedimentos']={html:()=>shell('afast','Janeiro de 2027 · prazo dos militares até 20/12','Impedimentos <span class="it" style="font-size:30px">antecipados</span>',`
<div style="display:grid;grid-template-columns:1fr 380px;gap:16px;flex:1;min-height:0">
 <div class="c" style="gap:4px"><div class="lin esp" style="margin-bottom:6px"><span class="r">Pedidos · 5 aguardando</span>${pil(['Aguardando','Aprovados','Recusados'])}</div>
  ${IMPS.map((p,i)=>`<div class="lin" style="gap:12px;padding:20px 0;border-top:1px solid var(--linha);font-size:13px"><span class="av-m" style="background:${COR[p[5]]};color:#fff;border:0;width:32px;height:32px">${p[0]}</span><div class="nm" style="flex:1"><b>${p[1]}</b><span>${p[2]}</span></div><span class="small" style="width:170px">${p[3]}</span>${p[4]=='s-crit'?'<span class="selo s-crit" style="padding:3px 9px">acima do limite</span>':''}<span class="btn" style="padding:6px 11px;font-size:11.5px">Recusar</span><span class="btn br" style="padding:6px 11px;font-size:11.5px">Aprovar</span></div>`).join('')}
  <div class="lin esp" style="margin-top:auto;padding-top:10px;font-size:12.5px"><span style="color:var(--suave)">Aprovar todos dentro do limite</span><span class="btn p" style="padding:8px 14px;font-size:12px">Aprovar 4</span></div>
 </div>
 <div class="col" style="gap:16px">
  <div class="c" style="gap:8px"><span class="r">Efeito em janeiro</span>
   ${[['Dias com impedimento','31'],['Dia mais pedido','02/01 · 6 militares'],['Composição em risco','UR-03 em 05 e 06/01']].map(r=>`<div class="lin esp" style="font-size:12.5px;padding:3px 0"><span style="color:var(--suave)">${r[0]}</span><b>${r[1]}</b></div>`).join('')}
   <span class="btn" style="justify-content:center;padding:9px;font-size:12.5px;margin-top:4px">Simular antes de aprovar</span></div>
  <div class="c" style="gap:6px;flex:1"><div class="lin esp"><span class="r">Regras do 1º GBM</span><span style="font:600 12px var(--t);color:var(--brasa-t)">Editar →</span></div>
   ${[['Prazo do militar','dia 20 do mês anterior'],['Limite por militar','6 dias por mês'],['Preferências de folga','4 dias por mês'],['Aprovado vira','regra rígida do gerador'],['Depois do prazo','só pedido de impedimento']].map(r=>`<div class="lin esp" style="padding:5px 0;font-size:12.5px;border-top:1px solid var(--linha)"><span style="color:var(--suave)">${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div>
 </div>
</div>`)};

/* 38 · feriados e datas de rodízio */
const FER=[['25/12','Natal','nacional','rod','Trabalharam em 2025: Lima, Nunes, Reis, Vaz'],['01/01','Confraternização Universal','nacional','rod','Trabalharam em 2026: Souza, Costa, Melo, Teles'],['08/12','Nossa Senhora da Conceição','municipal · Macapá','','confirmado pelo escalante'],['15/02','Carnaval','ponto facultativo','rod','sem expediente · rodízio ativo'],['19/03','São José','estadual · Amapá','','sem expediente'],['03/04','Sexta-feira Santa','nacional · móvel','rod','rodízio ativo'],['21/04','Tiradentes','nacional','','sem expediente'],['02/07','Dia do Bombeiro','data da corporação','','pré-carregada pelo catálogo']];
S['38-feriados']={html:()=>shell('config','Configurações › 1º GBM · calendário de 2026 e 2027','Feriados e <span class="it" style="font-size:30px">rodízio</span>',`
<div style="display:grid;grid-template-columns:1fr 380px;gap:16px;flex:1;min-height:0">
 <div class="c" style="gap:4px"><div class="lin esp" style="margin-bottom:6px"><span class="r">Próximas datas</span><div class="lin" style="gap:8px">${pil(['2026','2027'])}<span class="btn" style="padding:7px 12px;font-size:12px">${ic('mais','s')}Data</span></div></div>
  ${FER.map(f=>`<div class="lin" style="gap:14px;padding:16px 0;border-top:1px solid var(--linha);font-size:13px"><span style="width:54px;text-align:center;padding:6px 0;border-radius:12px;background:var(--fundo);font:600 14px var(--d)">${f[0]}</span><div class="nm" style="flex:1"><b>${f[1]}</b><span>${f[2]} · ${f[4]}</span></div>${f[3]?'<span class="selo s-br" style="padding:3px 9px">data de rodízio</span>':'<span class="selo s-ne" style="padding:3px 9px">sem rodízio</span>'}</div>`).join('')}
 </div>
 <div class="col" style="gap:16px">
  <div class="c" style="gap:10px"><span class="r">Natal · 25/12 · rodízio</span>
   <span class="small">O gerador prioriza quem não trabalhou no Natal de 2025.</span>
   ${[['Trabalharam em 2025','4','s-ne'],['Escalados em 2026','4 · nenhum repetido','s-ok'],['Repetiriam por falta de gente','0','s-ok']].map(r=>`<div class="lin esp" style="font-size:12.5px"><span style="color:var(--suave)">${r[0]}</span><span class="selo ${r[2]}" style="padding:3px 9px">${r[1]}</span></div>`).join('')}</div>
  <div class="c" style="gap:6px;flex:1"><span class="r">Efeito padrão de feriado</span>
   ${[['Na escala operacional','sem mudança'],['No expediente','sem expediente'],['Na carga horária','não abate'],['Fontes','calendário oficial, decretos e corporação']].map(r=>`<div class="lin esp" style="padding:5px 0;font-size:12.5px;border-top:1px solid var(--linha)"><span style="color:var(--suave)">${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div>
 </div>
</div>`)};

/* 39 · por que o gerador escolheu (gaveta sobre a escala) */
S['39-explicacao-gerador']={html:()=>S['05-escala-ciclo-v2'].html()+`<div class="veu" style="place-items:stretch end;padding:16px"><div class="modal" style="width:460px;height:100%;border-radius:28px;gap:12px;overflow:hidden">
 <div class="lin esp"><div><div class="eyebrow">Sd BM Costa · Sex 04/12 · ABT-12</div><h1 style="font-size:26px">Por que <span class="it" style="font-size:30px">aqui?</span></h1></div><span class="bt">${ic('x','s')}</span></div>
 <span class="small" style="font-size:13px">Geração nº 4, de 30/11 às 21:40. O gerador segue a ordem de prioridade da unidade.</span>
 ${[['ok','Regras rígidas','descanso de 48h desde o plantão de 01/12'],['ok','Impedimentos','nenhum pedido para 04/12'],['ok','Composição do ABT-12','faltava 1 combatente nesse dia'],['ok','Faixa de horas','tinha 24h no ciclo, abaixo do mínimo'],['ok','Equilíbrio','2º com menos fins de semana no ciclo'],['am','Preferência','pediu folga às sextas: não atendida']].map(v=>`<div class="lin" style="gap:10px;padding:7px 0;border-top:1px solid var(--linha)">${vIc(v[0])}<div class="nm" style="flex:1"><b style="font-size:13px">${v[1]}</b><span style="font-size:11.5px">${v[2]}</span></div></div>`).join('')}
 <span class="r" style="margin-top:4px">Quem mais podia</span>
 ${[['Sd BM Nunes','pedido de impedimento nesse dia'],['Sd BM Pires','já com 168h no ciclo']].map(n=>`<div class="lin esp" style="font-size:12.5px;color:var(--suave)"><span>${n[0]}</span><span>${n[1]}</span></div>`).join('')}
 <div class="lin" style="margin-top:auto;gap:10px"><span class="btn" style="flex:1;justify-content:center">Simular troca</span><span class="btn br" style="flex:1;justify-content:center">Ajustar manualmente</span></div></div></div>`};

/* 40 · versões do rascunho, desfazer e refazer */
S['40-versoes-rascunho']={html:()=>S['05-escala-ciclo-v2'].html()+`<div class="veu" style="place-items:stretch end;padding:16px"><div class="modal" style="width:460px;height:100%;border-radius:28px;gap:12px;overflow:hidden">
 <div class="lin esp"><div><div class="eyebrow">Rascunho do ciclo 2</div><h1 style="font-size:26px">Versões e <span class="it" style="font-size:30px">ajustes</span></h1></div><span class="bt">${ic('x','s')}</span></div>
 <div class="lin" style="gap:8px"><span class="btn" style="flex:1;justify-content:center">${ic('volta','s')}Desfazer <span class="small" style="margin-left:4px">Ctrl+Z</span></span><span class="btn" style="flex:1;justify-content:center"><span style="display:inline-flex;transform:scaleX(-1)">${ic('volta','s')}</span>Refazer</span></div>
 ${[['22:41','Você','Moveu Sd BM Reis de 18 para 19/12','agora',1],['22:38','Você','Liberou dobra do Cb BM Melo · cobertura','',0],['22:30','Você','Trocou o condutor da UR-03 em 17/12','',0],['21:40','Gerador','Geração nº 4 · manteve 3 ajustes','versão salva',0],['19:05','2º Ten BM Araújo','Ajustou o sobreaviso de 20/12','',0],['30/11','Gerador','Geração nº 3 · refez do início','versão salva',0]].map((v,i)=>`<div class="lin" style="gap:12px;align-items:flex-start;padding:8px 0;border-top:1px solid var(--linha)"><span class="mono" style="width:42px;font-size:11.5px;color:var(--suave);padding-top:2px">${v[0]}</span><span style="width:10px;height:10px;border-radius:50%;flex:none;margin-top:4px;${v[4]?'background:var(--brasa);box-shadow:0 0 0 4px var(--brasa-s)':v[1]=='Gerador'?'background:var(--tinta)':'border:2px solid var(--fraco)'}"></span><div class="nm" style="flex:1"><b style="font-size:13px">${v[2]}</b><span style="font-size:11.5px">${v[1]}${v[3]?' · '+v[3]:''}</span></div>${v[3]=='versão salva'?'<span style="font:600 11.5px var(--t);color:var(--brasa-t)">Voltar</span>':''}</div>`).join('')}
 <div class="lin" style="gap:10px;padding:10px 12px;border-radius:14px;background:var(--fundo);font-size:12px;color:var(--suave);margin-top:auto">${ic('hist','s')}<span>Voltar a uma versão cria uma versão nova. Nada se perde.</span></div></div></div>`};

/* 41 · documento oficial da escala (modelo da unidade, melhorado) */
const GU=[['Chefia do dia',[['Oficial chefe de socorro','','',0,'vaga'],['Adjunto do oficial','2º Sgt BM Prado','1102.334',0,'ac']]],
 ['ABT-12 · Combate a incêndio e salvamento',[['Comandante de equipe','2º Sgt BM Prado','1102.334',0,'ac'],['Condutor e operador','3º Sgt BM Souza','1182.013',0,''],['Chefe da 1ª linha','Reforço operacional','',0,'ref'],['Auxiliar da 1ª linha','Sd BM Teles','1260.441',0,'ret'],['Chefe da 2ª linha','Sd BM Nunes','1251.207',0,''],['Auxiliar da 2ª linha','','',0,'vaga']]],
 ['UR-03 · Atendimento pré-hospitalar',[['Socorrista','Sd BM Costa','1234.567',0,''],['Condutor','Cb BM Melo','1198.754',0,''],['Socorrista','Sd BM Almeida','1301.220',0,'apoio']]],
 ['AR-05 · Busca e salvamento',[['Condutor','Cb BM Rocha','1205.558',0,''],['Resgatista','Sd BM Pires','1263.001',0,'']]]];
const tagG=t=>t=='ac'?'<span style="font-size:.8em;color:#7a5a00;background:#fbefcf;border-radius:3px;padding:0 4px;margin-left:4px">acumula</span>':t=='apoio'?'<span style="font-size:.8em;color:#1d4f91;background:#e3edfb;border-radius:3px;padding:0 4px;margin-left:4px">apoio</span>':t=='ret'?'<span style="font-size:.8em;color:#9a4212;background:#fde7d9;border-radius:3px;padding:0 4px;margin-left:4px">retificado</span>':'';
const docEsc=(esc)=>`<div style="width:${esc?'100%':'560px'};aspect-ratio:210/297;background:#fff;color:#1d1416;border-radius:6px;box-shadow:0 18px 50px rgba(0,0,0,.22);padding:${esc?18:28}px;display:flex;flex-direction:column;gap:${esc?7:10}px;font:400 ${esc?7.4:9.6}px/1.38 var(--t);overflow:hidden">
 <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #cc500d;padding-bottom:8px"><div><span style="color:#7a6a6e;letter-spacing:.06em;text-transform:uppercase;font-size:.85em">Corpo de Bombeiros Militar · 1º Grupamento</span><b style="display:block;font:600 ${esc?11:14}px var(--d)">Escala de serviço nº 0077/2026</b><span style="color:#7a6a6e">02 a 04 de dezembro de 2026 · Vila Serena, 01/12/2026</span></div><span style="background:#fde7d9;color:#9a4212;border-radius:999px;padding:3px 9px;font-weight:600;white-space:nowrap">Retificada 1</span></div>
 <div style="display:flex;justify-content:space-between;align-items:center;background:#f6efed;border-radius:6px;padding:${esc?5:7}px ${esc?8:10}px"><b style="font:600 ${esc?9.5:11.5}px var(--d)">Quarta, 02/12 · Serviço nº 336</b><span style="color:#5d4c50">Ativação 08h00 · Uniforme 3º A ou 3º G · Jornada 24h</span></div>
 ${GU.map(g=>`<div><b style="font:600 ${esc?8.4:10.4}px var(--d)">${g[0]}</b><table style="width:100%;border-collapse:collapse;margin-top:2px;font-size:1em">${g[1].map(f=>`<tr style="border-top:1px solid #eadfdc;${f[4]=='ret'?'background:#fff6ef':''}"><td style="padding:${esc?1.4:2.2}px 0;width:38%;color:#5d4c50;white-space:nowrap;line-height:1.3">${f[0]}</td><td style="padding:${esc?1.4:2.2}px 0;white-space:nowrap;line-height:1.3">${f[4]=='vaga'?'<span style="color:#b45309">vaga não preenchida</span>':f[4]=='ref'?'<i style="color:#5d4c50">Reforço operacional</i>':f[1]}${tagG(f[4])}</td><td style="padding:${esc?1.4:2.2}px 0;text-align:right;font-family:var(--m);color:#7a6a6e;line-height:1.3">${f[2]}</td></tr>`).join('')}</table></div>`).join('')}
 <div><b style="font:600 ${esc?8.4:10.4}px var(--d)">Determinações e orientações</b><div style="color:#3a2e31;margin-top:2px">Instrução obrigatória no serviço. Viaturas reserva só com autorização da administração. Condutores ligam as viaturas reserva no recebimento do serviço.</div></div>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:${esc?6:10}px"><div><b style="font:600 ${esc?8.4:10.4}px var(--d)">Permutas do dia</b><div style="color:#3a2e31;margin-top:2px">Sd BM Reis ↔ Sd BM Teles · aprovada 30/11</div></div><div><b style="font:600 ${esc?8.4:10.4}px var(--d)">Alterações desta retificação</b><div style="color:#9a4212;margin-top:2px">ABT-12, Auxiliar da 1ª linha: Sd BM Reis → Sd BM Teles</div></div></div>
 <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;gap:14px;border-top:1px solid #eadfdc;padding-top:8px"><div style="flex:1"><span style="color:#7a6a6e">Elaborada por</span><br>Cap BM Ferreira · Escalante</div><div style="flex:1.3"><span style="color:#7a6a6e">Visto do comandante</span><br><b>Maj BM Andrade</b> · <span style="color:#b45309">aguardando</span><br><span style="color:#7a6a6e;font-family:var(--m);font-size:.9em">verificação 4F2A-91C7</span></div><div style="width:${esc?34:46}px;height:${esc?34:46}px;background:repeating-conic-gradient(#1d1416 0 25%,#fff 0 50%) 0 0/${esc?8.5:11.5}px ${esc?8.5:11.5}px;border:3px solid #fff;outline:1px solid #1d1416"></div></div>
 <div style="text-align:center;color:#a8999c;font-size:.85em">Página 1 de 3 · 03/12 e 04/12 nas páginas seguintes</div>
</div>`;
S['41-documento-escala']={html:()=>shell('escala','1º GBM · documento oficial no modelo da unidade','Documento da <span class="it" style="font-size:30px">escala</span>',`
<div style="display:grid;grid-template-columns:1fr 380px;gap:16px;flex:1;min-height:0">
 <div class="c" style="align-items:center;justify-content:flex-start;background:var(--fundo);padding:18px;overflow:hidden;gap:10px">
  <div class="lin esp" style="width:560px"><div class="lin" style="gap:8px">${pil(['Qua 02','Qui 03','Sex 04'],0)}</div><span class="small">página 1 de 3</span></div>${docEsc()}</div>
 <div class="col" style="gap:16px">
  <div class="c" style="gap:12px">
   <div class="campo"><label>Período</label><div class="in" style="font-size:13px">02 a 04/12/2026 · 3 dias de serviço<span class="ph">▾</span></div></div>
   <div class="campo"><label>Versões</label>${[['Retificada 1','01/12 · 17:54 · 1 alteração','s-am',1],['Original divulgada','01/12 · 14:52','s-ne',0]].map(v=>`<div class="lin esp" style="font-size:13px;padding:4px 0"><span>${v[3]?'<b>':''}${v[0]}${v[3]?'</b>':''}</span><span class="selo ${v[2]}" style="padding:3px 9px">${v[1]}</span></div>`).join('')}<span class="small">Mudou algo depois da divulgação? O app gera a próxima retificação e marca o que mudou.</span></div>
  </div>
  <div class="c" style="gap:10px"><span class="r">Visto do comandante</span>
   <div class="lin esp" style="font-size:13px"><span style="color:var(--suave)">Quando a unidade exige</span><b style="font:600 13px var(--t)">Por documento</b></div>
   <div class="lin" style="gap:6px;flex-wrap:wrap">${['Por dia','Por documento','No relatório mensal'].map((t,i)=>`<span class="selo ${i==1?'s-br':'s-ne'}" style="padding:4px 10px">${t}</span>`).join('')}</div>
   <div class="lin" style="gap:10px;padding:10px 12px;border-radius:12px;background:var(--ambar-s);color:var(--ambar-t);font-size:12.5px">${ic('hist','s')}<span>Aguardando o visto do Maj BM Andrade</span></div></div>
  <div class="c" style="gap:10px"><span class="r">No documento</span>${[['Chefia do dia (oficial e adjunto)',1],['Determinações e orientações do dia',1],['Permutas do dia, automáticas',1],['Matrícula dos militares',1],['Código de verificação',1]].map(o=>`<div class="lin esp" style="font-size:13px"><span>${o[0]}</span><i class="tg ${o[1]?'on':''}"></i></div>`).join('')}
   <div class="lin" style="gap:10px;margin-top:4px"><span class="btn" style="flex:1;justify-content:center">${ic('down','s')}Baixar PDF</span><span class="btn br" style="flex:1.3;justify-content:center">Enviar para visto</span></div></div>
 </div>
</div>`)};

/* 43 · organograma da unidade (04/12/2026) */
const ORG={n:'1º GBM',s:'Grupamento · Cmt Maj BM Andrade',e:'46',k:'s-br',f:[
 {n:'Subcomando',s:'Cap BM Ferreira · escalante',e:'4',k:'s-ne',f:[
  {n:'Seção de pessoal',s:'Administrativo',e:'3',k:'s-am'},{n:'Seção de operações',s:'Administrativo',e:'2',k:'s-am'}]},
 {n:'1º Pelotão · sede',s:'2º Ten BM Araújo',e:'28',k:'s-ne',f:[
  {n:'ABT-12',s:'Guarnição móvel',e:'12',k:'s-br'},{n:'UR-03',s:'Guarnição móvel',e:'8',k:'s-br'},{n:'Sala de rádio',s:'Guarnição não móvel',e:'4',k:'s-ok'},{n:'Guarita',s:'Guarnição não móvel',e:'4',k:'s-ok'}]},
 {n:'Posto avançado · Amapá Verde',s:'1º Sgt BM Lima',e:'10',k:'s-ne',f:[
  {n:'ABT-21',s:'Guarnição móvel',e:'10',k:'s-br'}]}]};
const noOrg=(o,big)=>`<div class="c" style="gap:3px;padding:${big?'14px 18px':'10px 12px'};min-width:${big?230:140}px;box-shadow:none;border:1px solid var(--linha);border-radius:14px;align-items:flex-start"><b style="font:600 ${big?15:13}px var(--t)">${o.n}</b><span class="small" style="font-size:11.5px">${o.s}</span><span class="selo ${o.k}" style="padding:2px 8px;font-size:10.5px">${o.e} militares</span></div>`;
S['43-organograma']={html:()=>shell('config','Configurações › 1º GBM · montado no cadastro da unidade','Organograma',`
<div class="lin esp"><div class="lin" style="gap:8px">${pil(['Árvore','Lista'],0)}<span class="small">3 níveis · 11 nós · 46 militares</span></div><div class="lin" style="gap:8px"><span class="btn">${ic('down','s')}Exportar PDF</span><span class="btn">${ic('mais','s')}Acrescentar nó</span><span class="btn p">Salvar</span></div></div>
<div style="display:grid;grid-template-columns:1fr 330px;gap:16px;flex:1;min-height:0">
<div class="c" style="align-items:center;gap:0;overflow:hidden">
 ${noOrg(ORG,1)}
 <i style="width:2px;height:22px;background:var(--linha)"></i>
 <div style="display:flex;gap:18px;align-items:flex-start;border-top:2px solid var(--linha);padding-top:20px;position:relative">
 ${ORG.f.map(b=>`<div class="col" style="gap:12px;align-items:center">${noOrg(b,0)}<div class="col" style="gap:8px;border-left:2px solid var(--linha);padding-left:12px;margin-left:24px;align-self:stretch">${b.f.map(x=>noOrg(x,0)).join('')}</div></div>`).join('')}
 </div></div>
<div class="col" style="gap:16px">
 <div class="c" style="gap:10px;border:1.5px solid var(--brasa)"><span class="r">Nó selecionado</span><b style="font:600 18px var(--d)">1º Pelotão · sede</b>
  <div class="campo"><label>Tipo</label><div class="in" style="font-size:13px">Subunidade · pelotão<span class="ph">▾</span></div></div>
  <div class="campo"><label>Subordinado a</label><div class="in" style="font-size:13px">1º GBM<span class="ph">▾</span></div></div>
  <div class="campo"><label>Responsável</label><div class="in" style="font-size:13px">2º Ten BM Araújo<span class="ph">▾</span></div></div>
  <div class="campo"><label>Município e endereço</label><div class="in" style="font-size:13px">Macapá · Av. Padre Júlio</div></div>
  <span class="small">Arraste um nó para mudar a quem ele responde. Vale a partir da data que você escolher e fica no histórico.</span></div>
 <div class="c" style="gap:6px;flex:1"><span class="r">Níveis desta unidade</span>
  ${[['Unidade','1'],['Subcomando e subunidades','3'],['Seções e setores de serviço','7']].map(l=>`<div class="lin esp" style="font-size:13px;padding:6px 0;border-top:1px solid var(--linha)"><span>${l[0]}</span><b>${l[1]}</b></div>`).join('')}
  <span class="small" style="margin-top:auto">Os níveis e os nomes são configuráveis. O administrador geral vê o organograma de todas as unidades.</span></div>
</div></div>`)};
