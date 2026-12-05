// Telas no celular (390 px). Reaproveita I/ic/EXEMPLO de screens.js e odo/pil/gauge/COR de screens-v2.js.
I.menu='<path d="M4 6h16M4 12h16M4 18h10"/>';
I.busca='<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>';
I.filtro='<path d="M4 5h16M7 12h10M10 19h4"/>';
const M={};
const TABS={esc:[['painel','Início'],['escala','Escala'],['afast','Afastar'],['militares','Militares'],['menu','Mais']],
            mil:[['painel','Início'],['escala','Escala'],['hist','Permutas'],['sino','Avisos'],['menu','Mais']]};
function tabbar(on,role='esc'){
  return `<div class="tabbar">${TABS[role].map(([k,l])=>k===on?`<span class="tb-on"><span class="curva">${ic(k)}</span><span class="lbl">${l}</span></span>`:`<span class="ic">${ic(k)}</span>`).join('')}</div>`;
}
// o: {tab, role, eyebrow, title, body, back, acts, fixa, over}
function mshell(o){
  const cab=o.back
    ?`<div class="volta"><span class="bt">${ic('seta','s')}</span><div><div class="eyebrow">${o.eyebrow}</div><h1>${o.title}</h1></div></div>`
    :`<div><div class="eyebrow">${o.eyebrow}</div><h1>${o.title}</h1></div>`;
  return `<div class="tela ${o.fixa?'fixa':''}"><div class="sb"><b>22:23</b><span>●●● ▮</span></div>
  <header class="mtop">${cab}<div class="lin" style="gap:8px">${o.acts??`<span class="bt">${ic('sino','s')}<i class="dot"></i></span><span class="av"></span>`}</div></header>
  <div class="mc">${o.body}</div>${o.tab?tabbar(o.tab,o.role):''}${o.over||''}</div>`;
}
const CEL={o:['o',''],sa:['sa',''],af:['af',''],ap:['ap','']};
const curto=x=>{if(x==='.')return '<td><span class="f">·</span></td>';const [cls,t]=x.split(':');const lab={'24h':'24','SA':'SA','ATESTADO':'AT','APOIO':'AP','EXP':'EX','ACION.':'AC'}[t]||t;
  return `<td><span class="ch-m ${cls.replace(/\+/g,' ')}" ${cls.startsWith('af')?'style="border:1px dashed var(--fraco);color:var(--suave)"':''}>${lab}</span></td>`};
// grade compacta: nome + N dias + horas
function mgrade(rows,cols,hoje=0,horas=true){
  return `<table class="mg"><colgroup><col style="width:104px">${cols.map(()=>'<col>').join('')}${horas?'<col style="width:40px">':''}</colgroup>
  <tr><th style="text-align:left">Militar</th>${cols.map((c,i)=>`<th class="${i===hoje?'hj':''}">${c}</th>`).join('')}${horas?'<th style="text-align:right">h</th>':''}</tr>
  ${rows.map(r=>`<tr><td class="nm"><b>${r[0].replace(/ BM /,' ')}</b><span>${r[1].split(' · ')[1]||r[1]}</span></td>${r[2].map(curto).join('')}${horas?`<td class="h ${r[4]||''}" style="font-size:11.5px">${r[3]}</td>`:''}</tr>`).join('')}</table>`;
}
const leg=`<div class="leg"><span><i style="background:var(--brasa-s)"></i>Ordinária</span><span><i style="background:var(--ambar-s)"></i>Sobreaviso</span><span><i style="background:var(--apoio-s)"></i>Apoio</span><span><i style="border:1px dashed var(--fraco)"></i>Afastado</span><span><i style="outline:2px solid var(--tinta);outline-offset:-2px"></i>Ajuste manual</span></div>`;
const diasSem=['Ter','Qua','Qui','Sex','Sáb','Dom','Seg','Ter','Qua','Qui','Sex','Sáb','Dom','Seg','Ter'];
const tira=(on=0,alert=[0,1])=>`<div class="rolar">${dias(1,15).map((d,i)=>`<div class="dia ${i===on?'on':''}">${diasSem[i]}<b>${d}</b>${alert.includes(i)?'<i></i>':''}</div>`).join('')}</div>`;
const cart=(r,html,st='')=>`<div class="c" style="${st}">${r?`<span class="r">${r}</span>`:''}${html}</div>`;
const li=(av,b,s,dir='',cor=0)=>`<div class="li">${av!==null?`<span class="av-l" style="background:${COR[cor%COR.length]}">${av}</span>`:''}<div class="nm"><b>${b}</b><span>${s}</span></div>${dir}</div>`;
const ini=n=>n.replace(/^.*BM /,'').slice(0,2).toUpperCase();
const meta=(pct,cor)=>`<div class="meta"><i style="width:${pct}%;${cor?`background:${cor}`:''}"></i><b style="left:66%"><span>mín</span></b><b style="left:88%"><span>máx</span></b></div>`;

/* 03 · painel do escalante (v3: atenção primeiro) */
M['03-painel-escalante']={html:()=>mshell({tab:'painel',eyebrow:'Terça, 01/12 · 1º GBM',title:'Boa noite, <span class="it" style="font-size:27px">Cap Ferreira</span>',body:`
${cart('',`<div class="lin esp"><div class="lin"><span class="r">Atenção agora</span><span class="selo s-crit" style="padding:3px 8px">2 críticos</span></div><span class="small">ver 4</span></div>
 ${[['crit','UR-03 sem condutor hoje','Cb BM Rocha afastado','Escalar Melo','br','Sugestão: Cb BM Melo (canga)'],['crit','Guarita sem sentinela amanhã','quarto de hora não gerado','Gerar','p','9 no revezamento'],['brasa','Cb BM Rocha 44h abaixo','96h de 140h no mês','Aplicar','','Sugestão: 2 plantões no ciclo 2']].map(a=>`<div class="li" style="padding:9px 0;gap:10px"><i style="width:8px;height:8px;border-radius:50%;flex:none;background:var(--${a[0]})"></i><div class="nm"><b style="font-size:13px">${a[1]}</b><span>${a[2]} · <u>por quê?</u></span><span style="display:block;color:var(--brasa-t);font-weight:500">${a[5]}</span></div><span class="btn ${a[4]}" style="padding:6px 11px;font-size:11.5px;flex:none">${a[3]}</span></div>`).join('')}`)}
<div class="faixa"><div class="col" style="gap:12px;position:relative">
 <div class="lin" style="flex-wrap:wrap;gap:6px"><span class="chip-v"><i></i>Ciclo 1 · dia 1 de 15</span><span class="chip-v">14 no plantão · 5/6 setores</span></div>
 <h2 style="font:600 23px/1.12 var(--d);letter-spacing:-.02em;margin:0">Ciclo 2 <span class="it" style="font-size:27px">em rascunho</span><br>prévia em 8 dias</h2>
 <div style="font-size:0">${ESTADO().replace(/font:600 12px/g,'font:600 10.5px').replace(/font:500 10.5px/g,'font:500 9.5px')}</div>
 <span class="btn cl" style="justify-content:center">${ic('escala','s')}Revisar o rascunho do ciclo 2</span></div></div>
${cart('',`<div class="lin esp"><span class="r">Próximos 7 dias</span><span class="small">composição</span></div>
 <table class="mg" style="border-spacing:3px 4px"><colgroup><col style="width:70px">${'<col>'.repeat(7)}</colgroup>
 <tr><th></th>${['01','02','03','04','05','06','07'].map((d,i)=>`<th class="${i==0?'hj':''}">${d}</th>`).join('')}</tr>
 ${SETS7.map((s,r)=>`<tr><td style="font:600 11.5px var(--t);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${s[0].replace('Apoio operacional','Apoio op.').replace('Sala de rádio','Rádio')}</td>${s[2].map((v,d)=>{const ped=PED7[r+'|'+d]!==undefined,ok=v>=s[1];return `<td><span class="ch-m" style="height:26px;font-size:9.5px;background:${ped?'var(--ambar-s)':ok?'var(--ok-s)':'var(--crit-s)'};color:${ped?'var(--ambar-t)':ok?'var(--ok)':'var(--crit)'}">${ped?'P':v+'/'+s[1]}</span></td>`}).join('')}</tr>`).join('')}</table>
 <div class="leg"><span><i style="background:var(--ok-s)"></i>completo</span><span><i style="background:var(--crit-s)"></i>falta gente</span><span><i style="background:var(--ambar-s)"></i>P = pedido</span></div>`)}
${cart('',`<div class="lin esp"><span class="r">Guarnição de hoje · 08:00</span>${pil(['Hoje','Amanhã'])}</div>
 ${GUARN.map(g=>`<div class="li" style="padding:9px 0;align-items:flex-start"><div class="nm"><b>${g[0]}</b><span>${g[3].map(m=>m[0]?m[1].replace(/^.*BM /,''):'<b style="color:var(--crit);font-size:12px;display:inline">sem condutor</b>').join(', ')}</span></div><span class="selo ${g[2]}">${g[1]}</span></div>`).join('')}
 <div class="lin esp" style="font-size:12.5px"><span style="color:var(--suave)">Xerife do dia</span><b>1º Sgt BM Lima</b></div>`)}
${cart('',`<div class="lin esp"><span class="r">Horas no mês · 42 militares</span></div>
 <div style="display:flex;height:12px;border-radius:999px;overflow:hidden;gap:3px"><i style="flex:3;background:var(--crit)"></i><i style="flex:38;background:linear-gradient(90deg,#ef6820,var(--brasa))"></i><i style="flex:1;background:var(--ambar)"></i></div>
 <div class="lin esp" style="font-size:12px"><span><b style="color:var(--crit)">3</b> abaixo</span><span><b>38</b> na faixa</span><span><b style="color:var(--ambar-t)">1</b> acima</span></div>
 ${[['RO','Cb BM Rocha','96h de 140h · faixa 140h–160h','faltam 44h','s-crit',2],['LI','1º Sgt BM Lima','168h · meta da função 180h','8h extra','s-am',0]].map(o=>li(o[0],o[1],o[2],`<span class="selo ${o[4]}">${o[3]}</span>`,o[5])).join('')}`)}
${cart('Pedidos de impedimento · 2',`<div class="deck" style="height:118px;margin-top:20px">
 <div class="cd b3" style="top:0">.</div><div class="cd b2" style="top:0">.</div>
 <div class="cd fr"><div class="lin esp"><b style="font-size:14px">Sd BM Nunes</b><span class="selo s-am">72h antes</span></div><span class="small">Sex 04/12 · ABT-12 · consulta médica</span><div class="lin" style="margin-top:8px"><span class="btn" style="flex:1;justify-content:center">Recusar</span><span class="btn br" style="flex:1.4;justify-content:center">Aceitar</span></div></div></div>`)}
<div class="toast" style="display:flex;align-items:center;gap:10px;padding:11px 12px 11px 14px;border-radius:16px;background:#1d1a1e;color:#f4eef0;font:500 12.5px/1.35 var(--t);box-shadow:0 14px 40px rgba(0,0,0,.28)"><span style="color:#7ad7a0">${ic('check','s')}</span><span style="flex:1">Sd BM Pires escalado na Guarita, sáb 05/12.</span><span style="font:600 12px var(--t);color:#ffa372;padding:6px 9px;border-radius:10px;background:rgba(255,255,255,.08);white-space:nowrap">Desfazer</span></div>`})};

/* 04 · painel do militar */
M['04-painel-militar']={html:()=>mshell({tab:'painel',role:'mil',eyebrow:'Terça, 01/12 · Ciclo 1',title:'Bom plantão, <span class="it" style="font-size:27px">Costa</span>',body:`
<div class="c" style="gap:10px;border:1.5px solid var(--brasa);background:var(--brasa-s);box-shadow:none"><div class="lin esp"><span class="r" style="color:var(--brasa-t)">Sua próxima pendência · 1 de 2</span><span class="selo s-br">até 11/12, 18:00</span></div>
 <b style="font:600 17px/1.25 var(--d)">Confirme seus 6 plantões da prévia do ciclo 2</b><span class="small" style="margin-top:-4px">Se não puder em algum dia, avise agora. Depois do prazo vira pedido ao escalante.</span>
 <div class="lin" style="gap:8px"><span class="btn" style="flex:1;justify-content:center">Tenho impedimento</span><span class="btn br" style="flex:1.3;justify-content:center">${ic('check','s')}Confirmar todos</span></div>
 <span class="small">Depois: preferências de janeiro (até 20/12)</span></div>
<div class="faixa" style="gap:10px"><span class="r" style="color:#c9b8be;position:relative">Próximo plantão</span><span style="font:600 34px var(--d);position:relative">Sex, 04/12</span>
 <div class="lin" style="flex-wrap:wrap;gap:6px;position:relative"><span class="chip-v">08:00 → 08:00</span><span class="chip-v">ABT-12 · Socorrista</span><span class="chip-v"><i style="background:#c7bdf0;box-shadow:0 0 0 3px rgba(199,189,240,.2)"></i>Quarto 00:00–01:00</span></div></div>
${cart('',`<div class="lin esp"><span class="r">Minhas horas no mês</span><span class="selo s-br">faltam 68h</span></div>
 <div class="lin" style="align-items:baseline;gap:8px"><span class="n">${odo('7|1>2|h')}</span><span class="mono">faixa 140h–160h · meta 180h</span></div>${meta(38)}<span class="small">Faltam 68h para o mínimo do mês. Seus próximos 3 plantões já somam 72h.</span>`)}
${cart('Horas da minha escala · ciclo 1',EXM.slice(0,5).map(r=>`<div class="lin esp" style="font-size:12.5px;padding:5px 0;border-bottom:1px solid var(--linha)"><span>${r[0].includes('Costa')?'<b>'+r[0]+' (você)</b>':r[0]}</span><b class="${r[4]||''}">${r[0].includes('Costa')?'72h':r[3]}</b></div>`).join(''))}
${cart('',`<div class="lin esp"><span class="r">Minha semana</span><span class="mono" style="font-size:11px">01–07/12</span></div>
 <div class="lin" style="gap:5px">${[['Ter','01',''],['Qua','02',''],['Qui','03',''],['Sex','04','o'],['Sáb','05',''],['Dom','06',''],['Seg','07','o']].map(d=>`<div style="flex:1;text-align:center;padding:8px 0;border-radius:14px;font:500 10px var(--t);color:var(--suave);background:${d[2]?'var(--brasa-s)':'var(--fundo)'}">${d[0]}<b style="display:block;font:600 15px var(--d);color:${d[2]?'var(--brasa-t)':'var(--tinta)'}">${d[1]}</b></div>`).join('')}</div>
 <div class="lin esp" style="font-size:12.5px"><span style="color:var(--suave)">Sobreaviso</span><b>09/12 · fração 1/3</b></div>`)}
${cart('Avisos',`<div class="feed">
 <div class="it-f"><span class="ico-f" style="background:var(--noite-s);color:var(--noite-t)">${ic('volta','s')}</span><span>Seu quarto de hora mudou para 00:00–01:00 hoje.</span></div>
 <div class="it-f"><span class="ico-f" style="background:var(--brasa-s);color:var(--brasa-t)">${ic('cal','s')}</span><span>Preferências de janeiro até 20/12. <b class="al-t">Preencher</b></span></div></div>`)}`})};

/* 05 · escala do ciclo */
const EXM=EXEMPLO.map(r=>[r[0],r[1],r[2].slice(0,7),r[3],r[4]]);
M['05-escala-ciclo']={html:()=>mshell({tab:'escala',eyebrow:'1º GBM · Geração nº 4 · 3 ajustes',title:'Ciclo 1 · <span class="it" style="font-size:27px">01 a 15/12</span>',
 acts:`<span class="bt">${ic('busca','s')}</span><span class="bt">${ic('down','s')}</span>`,body:`
<div class="rolar">${pil(['Plantões','Por setor','Sobreaviso','Quarto de hora'])}</div>
${tira(0)}
<div class="c" style="padding:14px 12px"><div class="lin esp" style="padding:0 4px"><span class="r">Semana 01–07</span><span class="selo s-crit" style="padding:4px 8px">${ic('alerta','s')}4 alertas</span></div>
${mgrade(EXM,['01','02','03','04','05','06','07'])}
<div class="lin" style="padding:0 4px;gap:6px"><span class="r" style="flex:1">Composição mínima</span>${[4,4,6,6,6,5,6].map(v=>`<span class="selo ${v<6?'s-crit':'s-ok'}" style="padding:3px 6px;font-size:10px">${v}/6</span>`).join('')}</div></div>
${leg}
${cart('Alertas do ciclo',`${[['s-crit','UR-03 sem condutor em 01 e 02/12','Sugestão: 3º Sgt BM Souza (canga)'],['s-br','Cb BM Rocha abaixo do mínimo','96h de 140h · mover para o ciclo 2?']].map(a=>`<div class="li" style="align-items:flex-start"><span class="selo ${a[0]}" style="padding:6px">${ic('alerta','s')}</span><div class="nm"><b style="font-size:13px">${a[1]}</b><span>${a[2]}</span></div></div>`).join('')}<span class="lin" style="font:600 12.5px var(--t);color:var(--brasa-t)">Ver os 4 alertas ${ic('seta','s')}</span>`)}
<div class="acoes"><span class="btn">${ic('volta','s')}Gerar de novo</span><span class="btn p">Salvar escala</span></div>`})};

/* 06 · gerar escala (folha inferior) */
M['06-gerar-escala']={html:()=>M['05-escala-ciclo'].html().replace('<div class="tela ','<div class="tela fixa ').replace(/<\/div>$/,`<div class="veu"></div><div class="sheet">
<div class="lin esp"><h1>Gerar escala do ciclo 1</h1><span class="bt" style="width:34px;height:34px">${ic('x','s')}</span></div>
<p class="small" style="margin:-6px 0 0">Plantões passados e de hoje nunca mudam. A geração atual fica guardada e pode ser restaurada.</p>
<div class="lin" style="gap:10px"><div class="campo" style="flex:1"><label>A partir de</label><div class="in">02/12${ic('cal','s')}</div></div><div class="campo" style="flex:1"><label>Até</label><div class="in">15/12${ic('cal','s')}</div></div></div>
<div class="opt on"><i class="rd on"></i><div><b>Manter meus 3 ajustes</b><span>Refaz só o resto, respeitando o que você mudou à mão.</span></div></div>
<div class="opt"><i class="rd"></i><div><b>Refazer do início</b><span>Descarta os ajustes a partir de 02/12.</span></div></div>
<span class="r">Distribuição · padrão da unidade</span>
<div class="rolar">${pil(['Fixos pelo regime','Rotativos'],1)}</div>
<div class="lin esp" style="font-size:13px"><span>Rodízio de fins de semana</span><i class="tg on"></i></div>
<div class="lin esp" style="font-size:13px"><span>Rodízio entre setores</span><i class="tg"></i></div>
<div class="lin esp" style="font-size:13px"><span>Alocação flexível (dobra e folga)</span><i class="tg on"></i></div>
<div class="lin esp" style="font-size:13px"><span>Também gerar sobreaviso (ciclo 2)</span><i class="tg on"></i></div>
<div class="lin esp" style="font-size:13px"><span>Também gerar quarto de hora</span><i class="tg on"></i></div>
<span class="btn br lg">Gerar escala</span></div></div>`)};

/* 07 · gerações */
M['07-historico-geracoes']={html:()=>mshell({tab:'escala',back:1,eyebrow:'Ciclo 1 · 01 a 15/12',title:'Gerações',acts:'',body:`
${cart('',`${[['Geração nº 4','hoje, 21:40 · Cap BM Ferreira','manteve 3 ajustes','Atual'],['Geração nº 3','hoje, 18:05 · Cap BM Ferreira','refeita do início',''],['Geração nº 2','30/11, 10:12 · 1º Ten BM Dias','manteve 1 ajuste',''],['Geração nº 1','28/11, 09:30 · 1º Ten BM Dias','primeira geração','']].map((g,i)=>`<div class="li" style="${i==1?'background:var(--brasa-s);margin:0 -10px;padding:12px 10px;border-radius:14px;border:0':''}"><span class="av-l" style="background:${i==0?'var(--brasa)':'var(--fundo)'};color:${i==0?'#fff':'var(--suave)'};border:1px solid var(--linha)">${4-i}</span><div class="nm"><b>${g[0]}</b><span>${g[1]}</span><span style="display:block;font:500 11px var(--m)">${g[2]}</span></div>${g[3]?`<span class="selo s-br">${g[3]}</span>`:''}</div>`).join('')}`,'padding:10px 18px')}
<div class="c"><div class="lin esp"><div><span class="r">Comparando com a atual</span><h2>Geração nº 3 · 18:05</h2></div></div>
<div class="seg"><span class="selo s-ok">+ 6 plantões</span><span class="selo s-crit">− 4 plantões</span><span class="selo s-am">3 ajustes perdidos</span></div>
${mgrade(EXM.slice(0,5).map((r,k)=>[r[0],r[1],r[2].map((x,j)=>(k+j)%5==0&&x!=='.'?x.replace(/^(\w+)/,'$1+fx'):x),r[3],r[4]]),['01','02','03','04','05','06','07'],-1,false)}
<span class="small">Contorno = diferença em relação à geração atual.</span></div>
<div class="acoes"><span class="btn">Ver completa</span><span class="btn br">${ic('volta','s')}Restaurar</span></div>`})};

/* 08 · sobreaviso */
M['08-sobreaviso']={html:()=>mshell({tab:'escala',eyebrow:'Ciclo 1 · militares do ciclo 2',title:'Sobreaviso',acts:`<span class="bt">${ic('config','s')}</span>`,body:`
<div class="rolar">${pil(['Plantões','Por setor','Sobreaviso','Quarto de hora'],2)}</div>
${tira(6,[])}
${cart('Segunda, 07/12 · 4 de sobreaviso',`${[['Sd BM Pires','Socorrista · acionado 14:00–22:00','s-br','8h inteiras'],['Cb BM Melo','Condutor','s-am','1/3'],['Sd BM Reis','Combatente','s-am','1/3'],['3º Sgt BM Prado','Chefe de guarnição','s-am','1/3']].map((m,i)=>li(ini(m[0]),m[0],m[1],`<span class="selo ${m[2]}">${m[3]}</span>`,i+2)).join('')}`)}
<div class="c" style="flex-direction:row;gap:12px;align-items:flex-start;background:var(--ambar-s);box-shadow:none;border:0"><span style="color:var(--ambar-t)">${ic('alerta')}</span><span style="font-size:13px;line-height:1.45;color:var(--ambar-t)">Horas de acionamento contam inteiras. O resto do sobreaviso conta pela fração de 1/3.</span></div>
${cart('Ciclo 1 · sobreaviso por militar',`${mgrade([['Sd BM Pires','Socorrista',['sa:SA','.','.','sa:SA','.','.','sa+fx:ACION.'],'24h'],['Cb BM Melo','Condutor',['.','sa:SA','.','.','sa:SA','.','.'],'24h'],['Sd BM Reis','Combatente',['.','.','sa:SA','.','.','sa:SA','.'],'24h'],['3º Sgt BM Prado','Chefe',['sa:SA','.','.','sa:SA','.','.','sa:SA'],'32h']],['01','02','03','04','05','06','07'],6)}`)}
<span class="btn br lg">${ic('mais','s')}Lançar acionamento</span>`})};

/* 09 · quarto de hora */
const QH=[['06–08','LI','1º Sgt BM Lima','xerife','d'],['08–10','SO','3º Sgt BM Souza','','d'],['10–12','NU','Sd BM Nunes','','d'],['12–14','AL','Sd BM Almeida','apoio','d'],['14–16','BA','Sd BM Barros','','d'],['16–18','CO','Sd BM Costa','dobra','d'],['18–20','RE','Sd BM Reis','','d'],['20–22','LI','1º Sgt BM Lima','','d'],['22–23','SO','3º Sgt BM Souza','','n'],['23–00','CO','Sd BM Costa','','n'],['00–01','CO','Sd BM Costa','troca','n'],['01–02','NU','Sd BM Nunes','','n'],['02–03','AL','Sd BM Almeida','','n'],['03–04','RE','Sd BM Reis','','n'],['04–05','LI','1º Sgt BM Lima','','n'],['05–06','BA','Sd BM Barros','','n']];
M['09-quarto-de-hora']={html:()=>mshell({tab:'escala',eyebrow:'Plantão de terça, 01/12 · Guarita',title:'Quarto <span class="it" style="font-size:27px">de hora</span>',acts:`<span class="bt">${ic('volta','s')}</span>`,body:`
<div class="rolar">${pil(['Plantões','Por setor','Sobreaviso','Quarto de hora'],3)}</div>
<div class="c" style="align-items:center;gap:4px"><span class="r" style="align-self:flex-start">Agora · 22:23</span>${gauge(37,120).replace(/<span class="mono"[^<]*<\/span>/,'<span class="mono" style="font-size:11px">de 60 min</span>').replace('37 min','37 min')}
 <div class="lin" style="gap:10px;margin-top:6px"><span class="av-l" style="background:${COR[1]}">SO</span><div class="nm"><b style="font:600 14px var(--t);display:block">3º Sgt BM Souza</b><span class="small">22:00–23:00 · noturno</span></div><span class="selo s-nt" style="margin-left:auto">próximo: Costa</span></div></div>
${cart('Distribuição de hoje · 9 no revezamento',`<div class="seg"><span class="selo s-am">Diurno · 2h</span><span class="selo s-nt">Noturno · 1h</span></div>
 ${QH.slice(6,13).map((q,i)=>`<div class="li" style="padding:8px 0;${q[0]==='22–23'?'background:var(--brasa-s);margin:0 -10px;padding:8px 10px;border-radius:12px;border:0':''}"><span class="mono" style="width:52px;font-size:12px">${q[0]}</span><span class="av-m">${q[1]}</span><div class="nm"><b style="font-size:13px">${q[2]}</b></div>${q[3]?`<span class="selo ${q[3]=='troca'?'s-br':'s-ne'}" style="padding:4px 8px">${q[3]}</span>`:''}<span class="selo ${q[4]=='d'?'s-am':'s-nt'}" style="padding:4px 8px">${q[4]=='d'?'D':'N'}</span></div>`).join('')}
 <span class="lin" style="font:600 12.5px var(--t);color:var(--brasa-t)">Ver as 24 horas ${ic('seta','s')}</span>`)}
${cart('Trocas de hoje',li(null,'00:00–01:00 · Nunes → Costa','feita por Sd BM Costa às 19:12 · abertas até 10:00','<span class="selo s-ok">ok</span>'))}
${cart('Quem fica com os melhores horários',[['Dobra ou triplica',1],['Pior quarto no plantão anterior',1],['Alternar entre viaturas',1],['Antiguidade',1],['Menos quartos no ciclo',0]].map((p,i)=>`<div class="lin esp" style="font-size:13px"><span><span class="ph" style="color:var(--suave);margin-right:6px">⋮⋮</span>${i+1}. ${p[0]}</span><i class="tg ${p[1]?'on':''}"></i></div>`).join('')+'<span class="small">Melhores: 06–08, 05–06, 22–23. Piores: 02–04.</span>')}
<div class="acoes"><span class="btn">${ic('volta','s')}Redistribuir</span><span class="btn p">Salvar</span></div>`})};

/* 10 · militares */
const MIL=[['1º Sgt BM Lima','112.334-0 · Chefe de guarnição','120h','s-ok',1,'Escalante'],['3º Sgt BM Souza','118.201-3 · Condutor','144h','s-ok',1,''],['Cb BM Rocha','120.555-8 · Condutor','96h','s-crit',1,'afastado'],['Sd BM Costa','123.456-7 · Socorrista','144h','s-ok',1,''],['Sd BM Almeida','Amapá Verde · Combatente','120h','s-ap',1,'apoio'],['Sd BM Barros','125.010-2 · Administrativo','88h','s-ok',1,''],['Sd BM Pires','126.300-1 · Socorrista','24h','s-ne',2,''],['Cb BM Melo','119.875-4 · Condutor vence 10/12','24h','s-ne',2,'']];
M['10-militares']={html:()=>mshell({tab:'militares',eyebrow:'1º GBM · 42 militares · 3 de apoio',title:'Militares',acts:`<span class="bt">${ic('down','s')}</span><span class="bt">${ic('filtro','s')}</span>`,body:`
<div class="busca-m">${ic('busca','s')}Nome, matrícula ou função</div>
<div class="rolar">${pil(['Todos','Ciclo 1','Ciclo 2','Apoio','Afastados hoje'])}</div>
<div class="c" style="padding:6px 16px">${MIL.map((m,i)=>li(ini(m[0]),m[0],m[1],`<div style="text-align:right"><span class="selo ${m[3]}" style="padding:4px 8px">${m[2]}</span><span class="mono" style="display:block;font-size:10px;margin-top:3px">ciclo ${m[4]}${m[5]?' · '+m[5]:''}</span></div>`,i)).join('')}</div>
<span class="fab">${ic('mais')}</span>`})};

/* 11 · perfil do militar */
M['11-perfil-militar']={html:()=>mshell({tab:'militares',back:1,eyebrow:'Militares',title:'Sd BM Costa',acts:`<span class="bt">${ic('wa','s')}</span>`,body:`
<div class="c" style="align-items:center;text-align:center;gap:8px"><span class="av" style="width:72px;height:72px"></span><b style="font:600 18px var(--d)">Sd BM Costa</b><span class="mono">123.456-7 · Operação</span>
 <div class="seg" style="justify-content:center"><span class="selo s-br">Ciclo 1</span><span class="selo s-ne">canga: Sd BM Pires</span><span class="selo s-ap">acesso: militar</span></div></div>
${cart('',`<div class="lin esp"><span class="r">Horas em dezembro</span><span class="mono" style="font-size:11px">140h–160h</span></div><div class="lin" style="align-items:baseline;gap:8px"><span class="n">72h</span><span class="mono">de 144h mínimas</span></div>
 <div class="hbars" style="height:120px">${[150,168,160,192,144,72].map((v,i)=>`<div><u class="${i==5?'on':''}" data-v="${v}h" style="height:${v/2.1}%"></u><span>${['jul','ago','set','out','nov','dez'][i]}</span></div>`).join('')}</div>`)}
${cart('Qualificações',`${[['Socorrista','válida até 03/2027','s-ok','válida'],['Combatente','sem validade','s-ok','válida'],['Condutor','vencida em 11/2026','s-crit','vencida']].map(q=>li(null,q[0],q[1],`<span class="selo ${q[2]}">${q[3]}</span>`)).join('')}`)}
${cart('Preferências · janeiro',`${[['Dias preferidos','Ter, Sex'],['Sequência','2 e 2 de folga'],['Folga mínima','2 dias'],['Atendidas em dezembro','3 de 4']].map(p=>`<div class="lin esp" style="font-size:13px;padding:5px 0;border-bottom:1px solid var(--linha)"><span style="color:var(--suave)">${p[0]}</span><b>${p[1]}</b></div>`).join('')}`)}
${cart('Afastamentos',`${li(null,'Férias','02 a 31/01/2027','<span class="selo s-br">abate</span>')}${li(null,'Atestado','12/11/2026','<span class="selo s-ne">não abate</span>')}`)}`})};

/* 12 · afastamento (lançar atestado) */
M['12-afastamento-atestado']={html:()=>mshell({tab:'afast',eyebrow:'Afastamento',title:'Lançar <span class="it" style="font-size:28px">atestado</span>',acts:`<span class="bt">${ic('x','s')}</span>`,body:`
<div class="c" style="flex-direction:row;gap:10px;align-items:flex-start;background:var(--ambar-s);box-shadow:none;border:0;padding:12px 14px"><span style="color:var(--ambar-t)">${ic('alerta','s')}</span><span style="font-size:12.5px;line-height:1.45;color:var(--ambar-t)">O período inclui um plantão passado. A alteração fica no histórico com a sua justificativa.</span></div>
<div class="c" style="gap:12px"><div class="campo"><label>Militar</label><div class="in">Cb BM Rocha · 120.555-8<span class="ph">▾</span></div></div>
<div class="lin" style="gap:10px"><div class="campo" style="flex:1"><label>Tipo</label><div class="in">Atestado<span class="ph">▾</span></div></div><div class="campo" style="flex:1"><label>Motivo</label><div class="in">Doença<span class="ph">▾</span></div></div></div>
<div class="lin" style="gap:10px"><div class="campo" style="flex:1"><label>De</label><div class="in">30/11</div></div><div class="campo" style="flex:1"><label>Até</label><div class="in">02/12</div></div></div>
<div class="lin esp" style="font-size:13px"><span>Abater da carga do mês</span><i class="tg"></i></div>
<div class="campo"><label>Documento</label><div class="up" style="--p:68%">${ic('clip','s')}<span>atestado-rocha.pdf</span><span class="mono" style="margin-left:auto">68%</span></div></div>
<div class="campo"><label>Substituto · UR-03 Condutor</label><div class="in">3º Sgt BM Souza<span class="selo s-ok" style="padding:3px 8px">canga</span></div></div>
<div class="campo"><label>Justificativa</label><div class="in" style="font-size:13px">Atestado apresentado em 01/12 às 08:10.</div></div></div>
${cart('Lançados em dezembro',`${[['Sd BM Lopes','Férias · 01 a 30/12','s-br','abate'],['3º Sgt BM Prado','Curso · 07 a 11/12','s-am','proporcional'],['Sd BM Reis','Licença · 14 a 15/12','s-ne','não abate']].map((a,i)=>li(ini(a[0]),a[0],a[1],`<span class="selo ${a[2]}">${a[3]}</span>`,i+4)).join('')}`)}
<span class="btn br lg">Lançar e avisar</span>`})};

/* 13 · setores */
M['13-config-setores']={html:()=>mshell({tab:'menu',back:1,eyebrow:'Ajustes › 1º GBM',title:'Setores de serviço',acts:`<span class="bt">${ic('mais','s')}</span>`,body:`
<div class="rolar">${[['ABT-12','s-ok'],['UR-03','s-crit'],['Guarita','s-am'],['Sala de rádio','s-ok'],['Seção de pessoal','s-ok'],['Apoio','s-ap']].map((s,i)=>`<span class="btn" style="${i==0?'background:var(--carvao);color:#fff;border-color:var(--carvao)':''}"><i style="width:7px;height:7px;border-radius:50%;background:var(--${s[1]=='s-ok'?'ok':s[1]=='s-crit'?'crit':s[1]=='s-am'?'ambar':'apoio'})"></i>${s[0]}</span>`).join('')}</div>
<div class="c"><div class="lin esp"><div><span class="r">Guarnição móvel · ativo</span><h2 style="font-size:22px">ABT-12</h2></div><i class="tg on"></i></div>
<div class="rolar" style="margin:0;padding:0">${pil(['Guarnição móvel','Não móvel','Administrativo'])}</div>
<div class="lin" style="gap:10px"><div class="campo" style="flex:1"><label>Mínimo total</label><div class="in">4 militares</div></div><div class="campo" style="flex:1"><label>Plantão</label><div class="in">24h · 08:00</div></div></div></div>
${cart('Funções',`${[['Chefe de guarnição','exige Chefe de guarnição','1','obrig.'],['Condutor','exige Condutor (válida)','1','obrig.'],['Combatente','exige Combatente · quarto','2','obrig.'],['Socorrista','exige Socorrista · quarto','0','opcional']].map(f=>li(null,f[0],f[1],`<div style="text-align:right"><b style="font:600 18px var(--d)">${f[2]}</b><span class="mono" style="display:block;font-size:10px">${f[3]}</span></div>`)).join('')}
<span class="lin" style="font:600 12.5px var(--t);color:var(--brasa-t)">${ic('mais','s')}Adicionar função</span>`)}
${cart('',`<div class="campo"><label>Militar de apoio pode ocupar</label><div class="in">Combatente<span class="ph">▾</span></div></div>`)}
<span class="btn p lg">Salvar setor</span>`})};

/* 14 · parâmetros da unidade */
M['14-config-unidade']={html:()=>mshell({tab:'menu',back:1,eyebrow:'Ajustes › 1º GBM',title:'Parâmetros',acts:'',body:`
<div class="rolar">${pil(['Escala','Perfis','Qualificações','Plantões','Feriados'])}</div>
${cart('Ciclos no mês',`<div class="rolar" style="margin:0;padding:0">${pil(['Mensal','2 ciclos','3','4'],1)}</div>
 <div style="display:grid;grid-template-columns:repeat(31,1fr);gap:2px;margin-top:4px">${Array.from({length:31},(_,d)=>`<i style="height:22px;border-radius:4px;background:${d<15?'var(--brasa)':'var(--noite-t)'};opacity:${d<15?.85:.7}"></i>`).join('')}</div>
 <div class="seg"><span class="selo s-br">Ciclo 1 · 01–15</span><span class="selo s-nt">Ciclo 2 · 16–31</span></div>
 <div class="lin esp" style="font-size:13px"><span>Revezamento recomeça a cada ciclo</span><i class="tg on"></i></div>
 <div class="lin esp" style="font-size:13px"><span>Mínimo cumprido dentro do ciclo</span><i class="tg on"></i></div>`)}
${cart('Regras',`<div class="campo"><label>Regime</label><div class="in">Sem regime fixo<span class="ph">▾</span></div></div><div class="campo"><label>Descanso mínimo entre plantões</label><div class="in">24h</div></div>`)}
${cart('Faixa de todos: 140h – 160h · meta por função',`${[['Condutor (A a D)','meta 180h'],['Chefe de guarnição','meta 170h'],['Socorrista','meta 160h'],['Aux. administrativo','meta 150h']].map(p=>`<div class="lin esp" style="font-size:13px;padding:6px 0;border-bottom:1px solid var(--linha)"><b>${p[0]}</b><span class="mono">${p[1]}</span></div>`).join('')}`)}
${cart('Horas e saldo',`${[['Alertar horas fora da faixa',1],['Saldo passa para o mês seguinte',0],['Dividir plantão que vira o mês',0]].map(t=>`<div class="lin esp" style="font-size:13px"><span>${t[0]}</span><i class="tg ${t[1]?'on':''}"></i></div>`).join('')}`)}`})};

/* 15 · histórico de alterações */
M['15-historico']={html:()=>mshell({tab:'menu',eyebrow:'1º GBM · tudo fica registrado',title:'Histórico',acts:`<span class="bt">${ic('down','s')}</span>`,body:`
<div class="rolar">${pil(['Tudo','Escala','Passados','Quarto de hora','Cadastros'])}</div>
${['Hoje','Ontem'].map((dia,k)=>`<span class="r" style="margin-bottom:-6px">${dia}</span><div class="c" style="padding:6px 16px">${(k==0?[['21:40','Cap BM Ferreira','Gerou a escala do ciclo 1 (nº 4), mantendo 3 ajustes','','escala','var(--brasa-s)','var(--brasa-t)'],['19:12','Sd BM Costa','Trocou o quarto 00:00–01:00 com Sd BM Nunes','autorizado pelo xerife','volta','var(--noite-s)','var(--noite-t)'],['08:30','Cap BM Ferreira','Lançou atestado de Cb BM Rocha · plantão passado','atestado-rocha.pdf','clip','var(--crit-s)','var(--crit)']]:[['17:02','1º Ten BM Dias','Moveu Cb BM Rocha do ciclo 2 para o ciclo 1','completar horas mínimas','militares','var(--apoio-s)','var(--apoio-t)'],['10:12','1º Ten BM Dias','Alterou a faixa de horas da unidade: 140h–160h','','config','var(--fundo)','var(--suave)']]).map(h=>`<div class="li" style="align-items:flex-start"><span class="ico-f" style="background:${h[5]};color:${h[6]}">${ic(h[4],'s')}</span><div class="nm"><b style="font-size:13px;line-height:1.35">${h[2]}</b><span>${h[1]} · ${h[0]}</span>${h[3]?`<span class="selo s-ne" style="margin-top:6px;padding:4px 8px;font-size:11px">${h[4]=='clip'?ic('clip','s'):''}${h[3]}</span>`:''}</div></div>`).join('')}</div>`).join('')}`})};

/* 16 · exportar (folha inferior) */
M['16-exportar']={html:()=>M['05-escala-ciclo'].html().replace('<div class="tela ','<div class="tela fixa ').replace(/<\/div>$/,`<div class="veu"></div><div class="sheet">
<div class="lin esp"><h1>Exportar escala</h1><span class="bt" style="width:34px;height:34px">${ic('x','s')}</span></div>
<div class="rolar" style="margin:0 -18px;padding:0 18px">${pil(['Hoje','7 dias','Ciclo 1','Mês'],1)}</div>
<div class="lin" style="gap:10px"><div class="campo" style="flex:1"><label>De</label><div class="in">01/12/2026</div></div><div class="campo" style="flex:1"><label>Até</label><div class="in">07/12/2026</div></div></div>
<div class="campo"><label>Formato</label><div class="lin" style="gap:8px">${['PDF','Planilha','CSV'].map((f,i)=>`<span class="btn" style="flex:1;justify-content:center;${i==0?'background:var(--brasa-s);color:var(--brasa-t);border-color:var(--brasa)':''}">${f}</span>`).join('')}</div></div>
<div class="campo"><label>Incluir</label>${[['Escala ordinária',1],['Sobreaviso',1],['Quarto de hora',1],['Assinatura do escalante',1]].map(o=>`<div class="lin esp" style="font-size:13px;padding:3px 0"><span>${o[0]}</span><i class="tg ${o[1]?'on':''}"></i></div>`).join('')}</div>
<div class="acoes"><span class="btn" style="color:var(--ok)">${ic('wa','s')}No grupo</span><span class="btn br">${ic('down','s')}Exportar PDF</span></div></div></div>`)};

/* 18 · busca e comandos (tela cheia) */
M['18-paleta-comandos']={html:()=>`<div class="tela"><div class="sb"><b>22:23</b><span>●●● ▮</span></div>
<div class="mc" style="padding-top:12px"><div class="lin" style="gap:10px"><div class="busca-m" style="flex:1;border-color:var(--brasa);box-shadow:0 0 0 3px var(--brasa-s);color:var(--tinta)">${ic('busca','s')}cos<span style="width:1.5px;height:18px;background:var(--brasa);margin-left:-8px"></span></div><span style="font:600 14px var(--t);color:var(--brasa-t)">Cancelar</span></div>
<div class="paleta" style="width:auto;border-radius:22px;background:var(--cartao);backdrop-filter:none">
<div class="grp"><span>Militares</span>${[['CO','Sd BM Costa','123.456-7 · Socorrista · ciclo 1',1],['CO','Cb BM Correia','121.004-9 · Condutor · ciclo 2',0]].map((m,i)=>`<div class="op ${m[3]?'on':''}"><span class="av-l" style="width:32px;height:32px;font-size:11px;background:${COR[i+3]}">${m[0]}</span><div class="nm" style="flex:1"><b style="display:block;font:600 14px var(--t)">${m[1]}</b><span class="small">${m[2]}</span></div>${ic('seta','s')}</div>`).join('')}</div>
<div class="grp" style="border-top:1px solid var(--linha)"><span>Ações com Sd BM Costa</span>${[['afast','Lançar afastamento'],['volta','Trocar plantão de 04/12'],['escala','Ver plantões no ciclo'],['wa','Chamar no WhatsApp']].map(a=>`<div class="op">${ic(a[0],'s')}<span style="flex:1">${a[1]}</span></div>`).join('')}</div>
<div class="grp" style="border-top:1px solid var(--linha)"><span>Ir para</span>${[['escala','Escala do ciclo 1'],['config','Parâmetros da unidade']].map(a=>`<div class="op">${ic(a[0],'s')}<span style="flex:1">${a[1]}</span></div>`).join('')}</div></div>
<span class="small" style="text-align:center">Busque militar, setor, data ou o que você quer fazer.</span></div></div>`};

/* 19 · quem pode cobrir */
M['19-quem-pode-cobrir']={html:()=>mshell({tab:'painel',back:1,eyebrow:'UR-03 · Condutor · Ter 01/12',title:'Quem pode <span class="it" style="font-size:27px">cobrir?</span>',acts:'',body:`
<div class="lin" style="gap:10px;padding:10px 12px;border-radius:14px;background:var(--crit-s);color:var(--crit);font-size:12.5px">${ic('afast','s')}<span>Vaga de <b>Cb BM Rocha</b>, afastado por atestado</span></div>
<div class="c" style="gap:10px">${cobrir()}</div>
<div class="lin esp" style="font-size:13px"><span>Avisar no grupo da escala</span><i class="tg on"></i></div>
<span class="btn br lg">Escalar Cb BM Melo</span>`})};

/* 20 · passagem de serviço (gerada da escala, ajustada pelo escalante) */
M['20-passagem-servico']={html:()=>mshell({tab:'escala',eyebrow:'Ter 01/12 · gerada da escala',title:'Passagem de <span class="it" style="font-size:27px">serviço</span>',acts:'',body:`
<div class="c" style="flex-direction:row;align-items:center;gap:14px"><div><span class="r">Confirmados</span><div class="lin" style="align-items:baseline;gap:6px"><span class="n">7</span><span class="mono">de 8</span></div></div>
 <div class="col" style="gap:4px;margin-left:auto;align-items:flex-end"><span class="selo s-ok" style="padding:3px 9px">7 presentes</span><span class="selo s-am" style="padding:3px 9px">1 atraso · 25 min</span></div></div>
${PASS.map(g=>`<div class="c" style="padding:12px 16px;gap:2px"><span class="r">${g[0]}</span>${g[1].map(m=>`<div class="li" style="padding:9px 0;flex-wrap:wrap;gap:8px 10px"><span class="av-l" style="background:${COR[m[5]]};width:32px;height:32px;font-size:11px">${m[0]}</span><div class="nm"><b style="font-size:13px">${m[1]}</b><span>${m[2]}</span></div><span class="mono" style="font-size:12px;${m[3]=='at'?'color:var(--ambar-t)':''}">${m[4]}</span><div class="lin" style="gap:5px;width:100%;padding-left:42px">${stBtn(m[3])}</div></div>`).join('')}</div>`).join('')}
<div class="in" style="font-size:13px"><span class="ph">Motivo do atraso ou da falta…</span></div>
<span class="btn br lg">Salvar ajustes</span><span class="small" style="text-align:center">Sem assinatura. Depois das 10:00, toda correção pede justificativa.</span>`})};

/* 21 · mensagem do plantão */
M['21-mensagem-plantao']={html:()=>mshell({tab:'painel',back:1,eyebrow:'Grupo · Escala 1º GBM',title:'Mensagem do <span class="it" style="font-size:27px">plantão</span>',acts:'',body:`
<div class="rolar">${pil(['Amanhã','3 dias','Semana','Ciclo'],0)}</div>
<div style="background:var(--cartao);border-radius:22px;padding:14px;display:flex;justify-content:flex-end;border:1px solid var(--linha)">${bolha(320)}</div>
<span class="small">Padrão da unidade: ciclo inteiro, 2 dias antes. Hoje você escolheu só amanhã.</span>
${cart('Incluir',[['Guarnição por viatura',1],['Sobreaviso',1],['Mudanças desde ontem',1],['Link da escala',1]].map(o=>`<div class="lin esp" style="font-size:13px"><span>${o[0]}</span><i class="tg ${o[1]?'on':''}"></i></div>`).join(''))}
<div class="acoes"><span class="btn">Copiar texto</span><span class="btn br">${ic('wa','s')}WhatsApp</span></div>`})};

/* 22 · pedir troca de plantão (militar) */
M['22-troca-plantao']={html:()=>mshell({tab:'hist',role:'mil',back:1,eyebrow:'Sd BM Costa · Ciclo 1',title:'Pedir <span class="it" style="font-size:27px">permuta</span>',acts:'',body:`
${cart('1 · Plantão que você entrega',`<div class="rolar">${[['Ter','01/12',0,1],['Sex','04/12',0,0],['Seg','07/12',0,0],['Sáb','12/12',1,0],['Dom','13/12',0,0]].map(d=>`<div class="dia ${d[2]?'on':''}" style="width:62px;${d[3]?'opacity:.45':''}">${d[0]}<b>${d[1].slice(0,2)}</b><span style="font-size:9.5px">${d[3]?'hoje':'dez'}</span></div>`).join('')}</div>
 <div class="lin esp" style="font-size:12.5px"><span style="color:var(--suave)">Sáb 12/12 · ABT-12 · Socorrista</span><span class="selo s-br" style="padding:3px 8px">dobra com 13/12</span></div>`)}
${cart('2 · Com quem',`<span class="small" style="margin-top:-2px">Só aparece quem pode trocar sem quebrar as regras da unidade.</span>
 ${[['PI','Sd BM Pires','tem Qui 10/12 · ABT-12 · socorrista',6,1],['TE','Sd BM Teles','tem Ter 08/12 · UR-03 · socorrista',6,0],['AL','Sd BM Almeida','tem Sex 11/12 · UR-03 · socorrista',5,0]].map(c=>`<div class="li" style="${c[4]?'margin:0 -10px;padding:10px;border:1px solid var(--brasa);background:var(--brasa-s);border-radius:16px':''}"><span class="av-l" style="background:${COR[c[3]]}">${c[0]}</span><div class="nm"><b>${c[1]}</b><span>${c[2]}</span></div>${c[4]?`<span style="width:22px;height:22px;border-radius:50%;background:var(--brasa);color:#fff;display:grid;place-items:center">${ic('check','s')}</span>`:`<span style="width:22px;height:22px;border-radius:50%;border:1.5px solid var(--fraco)"></span>`}</div>`).join('')}
 <details style="font-size:12px;color:var(--suave)"><summary style="list-style:none">Não podem · 4 <span style="color:var(--brasa-t);font-weight:600">ver motivos</span></summary></details>`)}
${cart('3 · Como fica',`${[['Você entrega','Sáb 12/12','s-crit'],['Você recebe','Qui 10/12','s-ok'],['Suas horas','144h, sem mudança','s-ne'],['Descanso','24h ou mais entre plantões','s-ok']].map(r=>`<div class="lin esp" style="font-size:13px"><span style="color:var(--suave)">${r[0]}</span><span class="selo ${r[2]}" style="padding:3px 9px">${r[1]}</span></div>`).join('')}
 <div class="lin" style="gap:8px;padding:9px 11px;border-radius:12px;background:var(--ambar-s);color:var(--ambar-t);font-size:12px">${ic('alerta','s')}<span>Você está de sobreaviso em 09/12, véspera do novo plantão.</span></div>`)}
<div class="in" style="font-size:13px"><span class="ph">Mensagem para o Pires (opcional)…</span></div>
<span class="btn br lg">Enviar pedido ao Sd BM Pires</span>
<span class="small" style="text-align:center;margin-top:-6px">Depois do aceite, o Cap BM Ferreira aprova. Você recebe aviso a cada etapa.</span>`})};

/* 23 · disponibilidade (militar) */
M['23-disponibilidade']={html:()=>mshell({tab:'escala',role:'mil',back:1,eyebrow:'Janeiro de 2027 · prazo 20/12',title:'Minha <span class="it" style="font-size:27px">disponibilidade</span>',acts:'',body:`
<div class="c" style="gap:10px;padding:14px">
 <div class="lin esp"><span class="bt" style="transform:scaleX(-1);width:32px;height:32px">${ic('seta','s')}</span><h2>Janeiro <span class="it" style="font-size:20px">2027</span></h2><span class="bt" style="width:32px;height:32px">${ic('seta','s')}</span></div>
 <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;text-align:center;font:600 10px var(--t);color:var(--suave)">${['D','S','T','Q','Q','S','S'].map(d=>`<span>${d}</span>`).join('')}</div>
 <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px">${mes(5,31,d=>celD(d,42))}</div>
 <div class="leg"><span><i style="background:var(--crit-s)"></i>Impedimento</span><span><i style="background:var(--ambar-s);border:1px dashed var(--ambar)"></i>Preferência de folga</span><span><i style="background:var(--brasa);height:2px;width:10px;vertical-align:3px"></i>troca de ciclo</span></div>
</div>
${cart('Marcados · 7 dias',[['05 e 06/01','Curso de APH','Impedimento','s-crit'],['12/01','Consulta','Impedimento','s-crit'],['19/01','Aniversário da filha','Preferência de folga','s-am'],['24 e 25/01','Particular','Impedimento','s-crit'],['31/01','Viagem','Preferência de folga','s-am']].map(x=>`<div class="li" style="padding:9px 0"><div class="nm"><b style="font-size:13px">${x[0]}</b><span>${x[1]}</span></div><span class="selo ${x[3]}" style="padding:3px 8px">${x[2]}</span></div>`).join(''))}
<div class="lin" style="gap:10px;padding:10px 12px;border-radius:14px;background:var(--cartao);border:1px solid var(--linha);font-size:12px;color:var(--suave)">${ic('escala','s')}<span>O gerador nunca escala você num impedimento aprovado e tenta evitar os de preferência. Limite: 6 e 4 dias.</span></div>
<span class="btn br lg">Enviar ao escalante</span>`})};

/* 24 · relatório mensal (escalante) */
M['24-relatorio-mensal']={html:()=>mshell({tab:'menu',back:1,eyebrow:'1º GBM · gerado em 01/12 às 08:00',title:'Relatório de <span class="it" style="font-size:27px">novembro</span>',acts:'',body:`
<div class="kpis" style="grid-template-columns:1fr 1fr">${[['99,1%','cobertura · 424 de 428'],['1 · 6','faltas · atrasos'],['14','permutas · 2 recusadas'],['5','afastamentos cobertos']].map(k=>`<div style="background:var(--cartao);border-color:var(--linha)"><b style="color:var(--tinta)">${k[0]}</b><span style="color:var(--suave)">${k[1]}</span></div>`).join('')}</div>
<div class="c" style="background:var(--fundo);padding:14px;align-items:center;gap:8px"><div class="lin esp" style="width:100%"><span class="r">Prévia · 3 páginas</span><span class="small">toque para ampliar</span></div><div style="width:241px;height:341px;overflow:hidden;border-radius:6px"><div style="transform:scale(.43);transform-origin:0 0;width:560px">${papel()}</div></div></div>
${cart('Seções',[['Resumo e cobertura',1],['Horas por militar',1],['Faltas, permutas e afastamentos',1],['Equidade',1],['Lista completa em anexo',1]].map(o=>`<div class="lin esp" style="font-size:13px"><span>${o[0]}</span><i class="tg ${o[1]?'on':''}"></i></div>`).join('')+`<span class="small">Atestados aparecem só como “atestado”, sem dados de saúde.</span>`)}
<div class="acoes"><span class="btn">${ic('down','s')}Baixar PDF</span><span class="btn br">Enviar ao comando</span></div>`})};

/* ===== Lote 1 da v1 completa ===== */
M['25-regras-escala']={html:()=>mshell({tab:'menu',back:1,eyebrow:'Configurações · 1º GBM',title:'Regras de <span class="it" style="font-size:27px">escala</span>',acts:'',body:`
<div class="c" style="gap:10px;border:1.5px solid var(--crit)"><div class="lin esp"><span class="r" style="color:var(--crit)">Bloqueio · liberar?</span><span class="selo s-crit" style="padding:3px 8px">dobra</span></div>
 ${li('ME','Cb BM Melo','Ter 01 e Qua 02/12 · UR-03',`<span class="small">cobre atestado</span>`,2)}
 <div class="in" style="font-size:13px">Cobertura de afastamento<span class="ph">▾</span></div>
 <span class="btn br lg">Liberar e registrar</span></div>
${cart('15 regras · toque para mudar',REGRAS.map(r=>`<div class="li" style="padding:10px 0;flex-wrap:wrap;gap:6px 10px"><div class="nm"><b style="font-size:13px">${r[0]}</b><span class="mono" style="font-size:11px">${r[1]}${r[3]?' · alterada':''}</span></div>${modo(r[2])}</div>`).join(''))}
<div class="acoes"><span class="btn">Padrão da corporação</span><span class="btn p">Salvar</span></div>`})};

M['26-simulacao']={html:()=>mshell({tab:'escala',back:1,eyebrow:'Ciclo 1 · Sex 04/12 · ABT-12',title:'Simular <span class="it" style="font-size:27px">mudança</span>',acts:'',body:`
${cart('Mudança proposta',li('NU','Sd BM Nunes sai','pedido de impedimento','<span class="selo s-crit">sai</span>',3)+li('PI','Sd BM Pires entra','combatente','<span class="selo s-ok">entra</span>',6))}
${cart('Antes → depois',SIMR.map(r=>`<div class="li" style="padding:9px 0"><div class="nm"><b style="font-size:12.5px">${r[0]}</b><span><span class="mono">${r[1]} → <b style="display:inline;font-size:12px">${r[2]}</b></span></span></div><span class="selo ${r[3]}" style="padding:3px 8px;font-size:10.5px">${r[4]}</span></div>`).join(''))}
<div class="lin" style="gap:10px;padding:10px 12px;border-radius:14px;background:var(--ok-s);color:var(--ok);font-size:12.5px">${ic('check','s')}<span><b>Sd BM Teles</b> resolve sem alerta novo.</span><span style="margin-left:auto;font-weight:600">Testar</span></div>
<div class="acoes"><span class="btn">Descartar</span><span class="btn br">Aplicar com motivo</span></div>`})};

M['27-expediente']={html:()=>mshell({tab:'escala',eyebrow:'Área administrativa · seg a sex, 08–14',title:'Escala de <span class="it" style="font-size:27px">expediente</span>',acts:`<span class="bt">${ic('config','s')}</span>`,body:`
<div class="c" style="gap:8px"><div class="lin esp"><span class="r">Cota operacional · dezembro</span><span class="selo s-crit" style="padding:3px 8px">2 sem plantão</span></div>
 <div class="lin" style="align-items:baseline;gap:8px"><span class="n">4</span><span class="mono">de 11 plantões</span></div><div class="meta" style="margin:4px 0"><i style="width:36%"></i></div>
 <span class="small">O gerador do ciclo 2 coloca os 7 que faltam em rodízio.</span></div>
<div class="rolar">${pil(['Semana 30/11','Mês'])}</div>
${cart('',EXPD.map(m=>`<div class="li" style="padding:10px 0;flex-wrap:wrap;gap:8px 10px"><span class="av-l" style="background:${COR[m[5]%COR.length]};width:32px;height:32px;font-size:11px">${ini(m[0])}</span><div class="nm"><b style="font-size:13px">${m[0]}</b><span>${m[1]}</span></div><span class="selo ${m[3]>=m[4]?'s-ok':m[3]==0?'s-crit':'s-am'}" style="padding:3px 8px">${m[3]} de ${m[4]}</span>
 <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px;width:100%">${m[2].map((v,i)=>`<span class="ch-m" style="height:26px;font-size:9.5px;${v=='E'?'background:var(--apoio-s);color:var(--apoio-t)':v=='P'?'background:var(--brasa-s);color:var(--brasa-t)':v=='F'?'border:1px dashed var(--fraco);color:var(--suave)':'background:var(--fundo);color:var(--suave)'}">${['Seg','Ter','Qua','Qui','Sex'][i]} ${{E:'EXP',P:'24h',F:'folga',A:'férias'}[v]}</span>`).join('')}</div></div>`).join(''))}`})};

M['28-escala-extra']={html:()=>mshell({tab:'escala',role:'mil',eyebrow:'Sd BM Costa · dezembro',title:'Escala <span class="it" style="font-size:27px">extra</span>',body:`
<div class="c" style="flex-direction:row;align-items:center;gap:14px"><div><span class="r">Minhas horas extras</span><div class="lin" style="align-items:baseline;gap:6px"><span class="n">0h</span><span class="mono">de 48h no mês</span></div></div><span class="selo s-ok" style="margin-left:auto;padding:4px 9px">1º no rodízio</span></div>
${VAGAS.map((v,i)=>`<div class="c" style="gap:8px;${i==0?'border:1px solid var(--brasa)':''}"><div class="lin esp"><b style="font:600 15px var(--d)">${v[0]}</b></div><span class="small" style="font-size:12px;margin-top:-4px">${v[1]}</span>
 <div class="lin esp"><span class="selo ${v[3]}" style="padding:3px 8px">${v[2]}</span>${i==0?'<span class="selo s-crit" style="padding:3px 8px">você tem plantão no dia</span>':i==1?'<span class="btn br" style="padding:8px 14px;font-size:12.5px">Candidatar-me</span>':'<span class="selo s-ok" style="padding:4px 9px">'+ic('check','s')+'candidatado</span>'}</div></div>`).join('')}
<span class="small" style="text-align:center">A escolha segue quem tem menos horas extras no mês. Você é avisado se for escolhido ou ficar na reserva.</span>`})};

/* ===== Lote 2 ===== */
M['29-pedido-apoio']={html:()=>mshell({tab:'militares',back:1,eyebrow:'Referência da v2 · recebido do 3º GBM',title:'Pedido de <span class="it" style="font-size:27px">apoio</span>',acts:'',body:`
<div class="c" style="gap:8px"><b style="font:600 18px var(--d)">1 condutor · Sáb 05 e Dom 06/12</b><span class="small">Maj BM Castro, comandante do 3º GBM · ABT-07 sem condutor no fim de semana</span></div>
${cart('Quem do 1º GBM pode ir',CEDE.map((c,i)=>`<div class="li" style="${i==0?'margin:0 -10px;padding:10px;border:1px solid var(--brasa);background:var(--brasa-s);border-radius:16px':''}${c[5]=='s-crit'?';opacity:.6':''}"><span class="av-l" style="background:${COR[c[3]]}">${c[0]}</span><div class="nm"><b>${c[1]}</b><span>${c[2]}</span></div>${c[4]?`<span style="width:22px;height:22px;border-radius:50%;background:var(--brasa);color:#fff;display:grid;place-items:center">${ic('check','s')}</span>`:c[6]?`<span class="selo ${c[5]}" style="padding:3px 8px">${c[6]}</span>`:`<span style="width:22px;height:22px;border-radius:50%;border:1.5px solid var(--fraco)"></span>`}</div>`).join(''))}
<div class="c" style="gap:8px"><span class="r">Horas no 3º GBM contam aqui?</span>${pil(['Sim, contam','Não contam'])}<span class="small">O 3º GBM verá só nome, função e qualificações do Sd BM Pires, de 05 a 06/12.</span></div>
<div class="acoes"><span class="btn">Recusar</span><span class="btn br">Ceder e avisar</span></div>`})};

M['30-banco-horas']={html:()=>mshell({tab:'painel',role:'mil',back:1,eyebrow:'Sd BM Costa · limite ±48h · 3 meses',title:'Banco de <span class="it" style="font-size:27px">horas</span>',acts:'',body:`
<div class="faixa" style="gap:10px"><span class="r" style="color:#c9b8be;position:relative">Saldo hoje</span><span style="font:600 46px/1 var(--d);position:relative">+20h</span><span style="color:#c9b8be;font-size:12.5px;position:relative">8h vencem em 28/02</span><span class="btn cl" style="justify-content:center;position:relative">Pedir folga de compensação</span></div>
${cart('Saldo de cada mês',`<svg viewBox="0 0 330 130" style="width:100%;height:130px;font:600 10.5px var(--t)"><line x1="0" x2="330" y1="62" y2="62" stroke="var(--linha)"/>${BANCO.map((b,i)=>{const x=28+i*55,h=Math.abs(b[1])*3.4,y=b[1]>=0?62-h:62;const c=b[1]>0?'var(--ok)':b[1]<0?'var(--crit)':'var(--fraco)';return `<rect x="${x-14}" y="${y}" width="28" height="${Math.max(h,2)}" rx="5" fill="${c}"/><text x="${x}" y="${b[1]>=0?y-5:y+h+13}" text-anchor="middle" fill="${b[1]?c:'var(--suave)'}">${b[1]>0?'+':''}${b[1]}h</text><text x="${x}" y="126" text-anchor="middle" fill="var(--suave)" style="font-weight:500">${b[0]}</text>`}).join('')}</svg>`)}
${cart('Extrato',EXTR.map(e=>li(null,e[1],e[0]+' · '+e[4],`<b style="font:600 13px var(--m);color:var(--${e[3]=='s-ok'?'ok':'crit'})">${e[2]}</b>`)).join(''))}`})};

M['31-acessos']={html:()=>mshell({tab:'menu',back:1,eyebrow:'Configurações · só o 1º GBM',title:'Acessos e <span class="it" style="font-size:27px">permissões</span>',acts:'',body:`
<div class="c" style="gap:10px"><span class="r">Delegar o papel de escalante</span>
 ${li('AR','2º Ten BM Araújo','de 21/12 a 04/01 · férias do Cap Ferreira','',4)}
 <span class="btn br lg">Delegar e avisar</span><span class="small" style="text-align:center">Termina sozinha e fica no histórico.</span></div>
${cart('Pessoas · duas etapas na gestão',ACESSOS.map(a=>li(a[0],a[1],a[2]+(a[5]?' · '+a[5]:''),a[4]=='ativa'?`<span class="selo s-ok" style="padding:3px 8px">${ic('check','s')}2 etapas</span>`:'<span class="small">opcional</span>',a[6])).join(''))}
${cart('Perfis',[['Escalante','padrão · 24 permissões','s-br'],['Comandante','padrão · 11 permissões','s-ne'],['Militar','padrão · 12 permissões','s-ok'],['Auxiliar de escala','da unidade · 3 permissões','s-am']].map(p=>`<div class="lin esp" style="font-size:12.5px;padding:4px 0"><span class="selo ${p[2]}" style="padding:3px 9px">${p[0]}</span><span class="small">${p[1]}</span></div>`).join('')+`<span class="btn" style="justify-content:center">Novo perfil a partir de um padrão</span>`)}
<div class="lin" style="gap:10px;padding:10px 12px;border-radius:14px;background:var(--cartao);border:1px solid var(--linha);font-size:12px;color:var(--suave)">${ic('afast','s')}<span>Ninguém concede o que não tem nem aprova o próprio pedido: os do escalante vão para o comandante.</span></div>`})};

M['32-avisos-app']={html:()=>mshell({tab:'sino',role:'mil',eyebrow:'Sd BM Costa · preferências',title:'Avisos e <span class="it" style="font-size:27px">aplicativo</span>',acts:'',body:`
<div class="faixa" style="gap:10px"><b style="font:600 19px/1.2 var(--d);position:relative">Instale o EscalaMe na tela inicial</b><span style="color:#c9b8be;font-size:12.5px;line-height:1.5;position:relative">Avisos com o app fechado e escala sem internet.</span><span class="btn cl" style="justify-content:center;position:relative">${ic('down','s')}Instalar</span></div>
${cart('Receber no app',AVT.map((a,r)=>`<div class="lin esp" style="font-size:13px;padding:2px 0"><span>${a[0]}</span><i class="tg ${a[1][0]?'on':''}"></i></div>`).join('')+`<span class="small">E-mail, calendário e WhatsApp: escolha no computador ou em cada aviso.</span>`)}
${cart('Horário de silêncio',`<div class="lin esp" style="font-size:13px"><span>22:00 até 06:00</span><i class="tg on"></i></div>`)}
${cart('Calendário pessoal',`<div class="acoes"><span class="btn">${ic('cal','s')}Google</span><span class="btn">${ic('cal','s')}iPhone</span></div>`)}`})};

/* ===== Lote 3 ===== */
M['33-analises']={html:()=>mshell({tab:'painel',eyebrow:'1º GBM · jul a nov de 2026',title:'Painel de <span class="it" style="font-size:27px">análises</span>',body:`
<div class="kpis" style="grid-template-columns:1fr 1fr">${[['99,1%','cobertura'],['96%','pontualidade'],['0,2%','absenteísmo'],['23','alterações após divulgar']].map(k=>`<div style="background:var(--cartao);border-color:var(--linha)"><b style="color:var(--tinta)">${k[0]}</b><span style="color:var(--suave)">${k[1]}</span></div>`).join('')}</div>
<div class="c" style="gap:8px;border:1.5px solid var(--ambar)"><div class="lin esp"><span class="r">Previsão de déficit</span><span class="selo s-am" style="padding:3px 8px">janeiro</span></div><b style="font:600 16px/1.25 var(--d)">Faltam 2 condutores entre 05 e 20/01</b><span class="btn br" style="justify-content:center">Avisar o comando</span></div>
${cart('Cobertura por mês',linhaSvg(AN_MES,340,150,95,100))}
${cart('Equidade no ano',[['Quartos noturnos','diferença 5','s-ok'],['Fins de semana','diferença 5','s-ok'],['Feriados','diferença 3','s-am'],['Dobras','Lima com 6','s-crit']].map(e=>`<div class="lin esp" style="font-size:13px"><span>${e[0]}</span><span class="selo ${e[2]}" style="padding:3px 8px">${e[1]}</span></div>`).join(''))}`})};

M['34-implantacao']={html:()=>`<div class="tela"><div class="sb"><b>22:23</b><span>●●● ▮</span></div>
<header class="mtop"><div><div class="eyebrow">Implantação do 1º GBM · passo 4 de 5</div><h1>Importar <span class="it" style="font-size:27px">militares</span></h1></div></header>
<div class="mc">
<div class="lin" style="gap:6px">${PASSOS.map(p=>`<i style="flex:1;height:6px;border-radius:9px;background:${p[2]==2?'var(--brasa)':p[2]==1?'linear-gradient(90deg,var(--brasa) 50%,var(--fraco) 50%)':'var(--fraco)'}"></i>`).join('')}</div>
<div class="c" style="gap:8px;border:1.5px dashed var(--brasa);align-items:center;text-align:center"><span style="width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:var(--brasa-s);color:var(--brasa-t)">${ic('down','i')}</span><b style="font:600 15px var(--d)">efetivo-1gbm.xlsx</b><span class="small">47 linhas · colunas reconhecidas</span></div>
${cart('Prévia da importação',IMP.map(x=>`<div class="li" style="padding:10px 0">${vIc(x[0]=='crit'?'am':x[0])}<div class="nm"><b style="font-size:13px">${x[1]}</b><span>${x[2]}</span></div></div>`).join(''))}
<div class="lin" style="gap:10px;padding:10px 12px;border-radius:14px;background:var(--cartao);border:1px solid var(--linha);font-size:12px;color:var(--suave)">${ic('painel','s')}<span>Quer treinar antes? <b style="color:var(--tinta)">Unidade de demonstração</b></span></div>
<span class="btn br lg">Importar 42 e seguir</span></div></div>`};

M['35-historico-pessoal']={html:()=>mshell({tab:'hist',role:'mil',eyebrow:'Sd BM Costa · desde 03/2024',title:'Meu <span class="it" style="font-size:27px">histórico</span>',acts:`<span class="bt">${ic('down','s')}</span>`,body:`
<div class="kpis">${[['96','plantões em 2026'],['3','atrasos'],['5','permutas']].map(k=>`<div style="background:var(--cartao);border-color:var(--linha)"><b style="color:var(--tinta)">${k[0]}</b><span style="color:var(--suave)">${k[1]}</span></div>`).join('')}</div>
<div class="rolar">${pil(['Tudo','Plantões','Permutas','Afastamentos'])}</div>
${cart('',HISTP.map(h=>`<div class="li" style="padding:10px 0"><i style="width:9px;height:9px;border-radius:50%;flex:none;background:var(--${h[3]=='s-ok'?'ok':h[3]=='s-am'?'ambar':h[3]=='s-br'?'brasa':'fraco'})"></i><div class="nm"><b style="font-size:13px">${h[1]}</b><span>${h[2]}</span></div><span class="mono" style="font-size:11px;color:var(--suave)">${h[0]}</span></div>`).join(''))}`})};

M['36-divulgacao-leitura']={html:()=>mshell({tab:'escala',back:1,eyebrow:'Ciclo 1 · divulgada em 24/11',title:'Quem já <span class="it" style="font-size:27px">leu</span>',acts:'',body:`
<div class="c" style="gap:8px"><div class="lin" style="align-items:baseline;gap:8px"><span class="n">37</span><span class="mono">de 42 leram</span></div>
 <div style="display:flex;height:10px;border-radius:999px;overflow:hidden;gap:3px"><i style="flex:37;background:var(--ok)"></i><i style="flex:4;background:var(--ambar)"></i><i style="flex:1;background:var(--crit)"></i></div>
 <div class="leg"><span><i style="background:var(--ok)"></i>leram</span><span><i style="background:var(--ambar)"></i>sem ler</span><span><i style="background:var(--crit)"></i>sem app</span></div></div>
${cart('Sem ler · 5',[['NU','Sd BM Nunes','avisado no app e e-mail',3],['RE','Sd BM Reis','lembrete 25/11 08:00',4],['VA','Sd BM Vaz','avisado no app',7],['BA','Sd BM Barros','avisado por e-mail',5],['PA','Sd BM Paiva','sem app · em férias',3]].map(m=>li(m[0],m[1],m[2],'',m[3])).join(''))}
<span class="btn br lg">Lembrar 5 militares</span>`})};

M['37-impedimentos']={html:()=>mshell({tab:'afast',eyebrow:'Janeiro de 2027 · prazo 20/12',title:'Impedimentos <span class="it" style="font-size:27px">antecipados</span>',acts:'',body:`
<div class="rolar">${pil(['Aguardando · 5','Aprovados','Recusados'])}</div>
${IMPS.map(p=>`<div class="c" style="gap:8px;padding:14px 16px">${li(p[0],p[1],p[2],p[4]=='s-crit'?'<span class="selo s-crit" style="padding:3px 8px">acima do limite</span>':'',p[5]).replace('class="li"','class="li" style="padding:0;border:0"')}<span class="small" style="margin-top:-4px;padding-left:50px">${p[3]}</span><div class="acoes"><span class="btn">Recusar</span><span class="btn br">Aprovar</span></div></div>`).join('')}`})};

M['38-feriados']={html:()=>mshell({tab:'menu',back:1,eyebrow:'Configurações · 1º GBM',title:'Feriados e <span class="it" style="font-size:27px">rodízio</span>',acts:`<span class="bt">${ic('mais','s')}</span>`,body:`
<div class="c" style="gap:8px"><span class="r">Natal · 25/12 · rodízio</span><b style="font:600 15px/1.3 var(--d)">4 escalados, nenhum repetido de 2025</b><span class="small">Trabalharam em 2025: Lima, Nunes, Reis, Vaz.</span></div>
${cart('Próximas datas',FER.map(f=>`<div class="li" style="padding:10px 0"><span style="width:50px;text-align:center;padding:6px 0;border-radius:12px;background:var(--fundo);font:600 13px var(--d);flex:none">${f[0]}</span><div class="nm"><b style="font-size:13px">${f[1]}</b><span>${f[2]}</span></div>${f[3]?'<span class="selo s-br" style="padding:3px 8px">rodízio</span>':''}</div>`).join(''))}`})};

const msheet=(base,sheet)=>M[base].html().replace('<div class="tela ','<div class="tela fixa ').replace(/<\/div>$/,`<div class="veu"></div><div class="sheet">${sheet}</div></div>`);
M['39-explicacao-gerador']={html:()=>msheet('05-escala-ciclo',`<div class="lin esp"><div><div class="eyebrow">Sd BM Costa · Sex 04/12 · ABT-12</div><h1>Por que <span class="it" style="font-size:25px">aqui?</span></h1></div><span class="bt" style="width:34px;height:34px">${ic('x','s')}</span></div>
${[['ok','Regras rígidas','descanso de 48h'],['ok','Composição','faltava 1 combatente'],['ok','Faixa de horas','tinha 24h no ciclo'],['ok','Equilíbrio','2º com menos fins de semana'],['am','Preferência','folga às sextas: não atendida']].map(v=>`<div class="lin" style="gap:10px">${vIc(v[0])}<div class="nm" style="flex:1"><b style="font-size:13px;display:block">${v[1]}</b><span style="font-size:11.5px;color:var(--suave)">${v[2]}</span></div></div>`).join('')}
<div class="acoes"><span class="btn">Simular troca</span><span class="btn br">Ajustar</span></div>`)};
M['40-versoes-rascunho']={html:()=>msheet('05-escala-ciclo',`<div class="lin esp"><div><div class="eyebrow">Rascunho do ciclo 2</div><h1>Versões e <span class="it" style="font-size:25px">ajustes</span></h1></div><span class="bt" style="width:34px;height:34px">${ic('x','s')}</span></div>
<div class="acoes"><span class="btn">${ic('volta','s')}Desfazer</span><span class="btn"><span style="display:inline-flex;transform:scaleX(-1)">${ic('volta','s')}</span>Refazer</span></div>
${[['22:41','Moveu Sd BM Reis para 19/12','Você',1],['22:38','Liberou dobra do Cb BM Melo','Você',0],['21:40','Geração nº 4 · manteve 3 ajustes','Gerador · versão salva',0],['30/11','Geração nº 3 · refez do início','Gerador · versão salva',0]].map(v=>`<div class="lin" style="gap:10px"><span class="mono" style="width:40px;font-size:11px;color:var(--suave)">${v[0]}</span><div class="nm" style="flex:1"><b style="font-size:13px;display:block">${v[1]}</b><span style="font-size:11.5px;color:var(--suave)">${v[2]}</span></div>${/versão/.test(v[2])?'<span style="font:600 11.5px var(--t);color:var(--brasa-t)">Voltar</span>':''}</div>`).join('')}`)};

/* 41 · documento da escala no celular: o meu plantão primeiro */
M['41-documento-escala']={html:()=>mshell({tab:'escala',back:1,eyebrow:'Escala nº 0077/2026 · Retificada 1',title:'Documento da <span class="it" style="font-size:27px">escala</span>',acts:`<span class="bt">${ic('down','s')}</span>`,body:`
<div class="rolar">${pil(['Qua 02 · nº 336','Qui 03 · nº 337','Sex 04 · nº 338'],0)}</div>
<div class="c" style="gap:8px;border:1.5px solid var(--brasa)"><div class="lin esp"><span class="r">Seu plantão</span><span class="selo s-br" style="padding:3px 8px">08h00 · 24h</span></div>
 <b style="font:600 17px var(--d)">UR-03 · Socorrista</b><span class="small">Com Cb BM Melo (condutor) e Sd BM Almeida (socorrista, apoio). Uniforme 3º A ou 3º G.</span></div>
${GU.map(g=>cart(g[0],g[1].map(f=>`<div class="li" style="padding:8px 0"><div class="nm"><b style="font-size:13px;${f[4]=='vaga'?'color:var(--ambar-t)':''}">${f[4]=='vaga'?'Vaga não preenchida':f[4]=='ref'?'<i>Reforço operacional</i>':f[1]}</b><span>${f[0]}${f[4]=='ac'?' · acumula':f[4]=='apoio'?' · apoio':f[4]=='ret'?' · retificado':''}</span></div>${f[2]?`<span class="mono" style="font-size:11px;color:var(--suave)">${f[2]}</span>`:''}</div>`).join(''),'padding:12px 16px;gap:0')).join('')}
${cart('Permutas e alterações',`<span style="font-size:13px">Sd BM Reis ↔ Sd BM Teles · aprovada 30/11</span><span class="small" style="color:var(--brasa-t)">Retificada 1: ABT-12, auxiliar da 1ª linha</span>`)}
<div class="lin" style="gap:10px;padding:12px 14px;border-radius:16px;background:var(--ambar-s);color:var(--ambar-t);font-size:12.5px">${ic('hist','s')}<span>Visto do Maj BM Andrade: aguardando</span></div>`})};

/* 43 · organograma (04/12/2026) */
M['43-organograma']={html:()=>mshell({tab:'menu',back:1,eyebrow:'Ajustes › 1º GBM',title:'Organo<span class="it" style="font-size:28px">grama</span>'.replace('Organo<span class="it" style="font-size:28px">grama</span>','Organograma'),acts:`<span class="bt">${ic('mais','s')}</span>`,body:`
<div class="rolar">${pil(['Árvore','Lista'],0)}</div>
${cart('1º GBM · Cmt Maj BM Andrade · 46 militares',[['Subcomando','Cap BM Ferreira',0,'4'],['Seção de pessoal','administrativo',1,'3'],['Seção de operações','administrativo',1,'2'],['1º Pelotão · sede','2º Ten BM Araújo',0,'28'],['ABT-12','guarnição móvel',1,'12'],['UR-03','guarnição móvel',1,'8'],['Sala de rádio','guarnição não móvel',1,'4'],['Guarita','guarnição não móvel',1,'4'],['Posto avançado · Amapá Verde','1º Sgt BM Lima',0,'10'],['ABT-21','guarnição móvel',1,'10']].map(n=>`<div class="lin esp" style="padding:8px 0 8px ${n[2]?'18px':'0'};border-top:1px solid var(--linha);${n[2]?'border-left:2px solid var(--linha);margin-left:6px':''}"><div class="nm"><b style="font-size:${n[2]?12.5:13.5}px">${n[0]}</b><span>${n[1]}</span></div><span class="selo ${n[2]?'s-ne':'s-br'}" style="padding:2px 8px">${n[3]}</span></div>`).join(''))}
<div class="lin" style="gap:10px;padding:10px 12px;border-radius:14px;background:var(--cartao);border:1px solid var(--linha);font-size:12px;color:var(--suave)">${ic('hist','s')}<span>Toque num nó para mudar o responsável ou a quem ele responde. Fica no histórico.</span></div>`})};
