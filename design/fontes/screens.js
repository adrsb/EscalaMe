const I={
painel:'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
escala:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
militares:'<circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M16 3.1a4 4 0 0 1 0 7.8M21 21v-2a4 4 0 0 0-3-3.9"/>',
setores:'<path d="M5 17h14l-1.5-6h-11zM7 17v3M17 17v3M8 11l1-4h6l1 4"/>',
afast:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
hist:'<path d="M12 8v4l3 2"/><circle cx="12" cy="12" r="9"/>',
config:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
fogo:'<path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 1.5 1 2 2.5 2 4 1-1 1.5-4 1-8z"/>',
sino:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
clip:'<path d="m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 7"/>',
wa:'<path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.3-4.4A9 9 0 1 1 21 12z"/>',
down:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
mais:'<path d="M12 5v14M5 12h14"/>',
volta:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>',
cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
alerta:'<path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
check:'<path d="M20 6 9 17l-5-5"/>',
x:'<path d="M18 6 6 18M6 6l12 12"/>',
seta:'<path d="m9 18 6-6-6-6"/>',
};
I.relogio='<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/><path d="M12 3v1.5M21 12h-1.5M12 21v-1.5M3 12h1.5"/>';
const ic=(k,c='i')=>`<svg class="i ${c}" viewBox="0 0 24 24">${I[k]}</svg>`;
const NAV=['painel','escala','militares','setores','afast','hist'];
function shell(nav,eyebrow,title,body,actions=''){
  return `<nav><div class="logo">${ic('relogio')}</div>${NAV.map(k=>`<span class="ic ${k===nav?'on':''}">${ic(k)}</span>`).join('')}<span class="ic ${nav==='config'?'on':''}" style="margin-top:auto">${ic('config')}</span></nav>
  <main><div class="top"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1></div><div class="busca">${actions}<div class="campo-b">Buscar militar, setor ou plantão…</div><span class="bt">${ic('sino')}<i class="dot"></i></span><span class="av"></span></div></div>${body}</main>`;
}
const dias=(a,b)=>Array.from({length:b-a+1},(_,i)=>String(a+i).padStart(2,'0'));
function grade(rows,cols,opts={}){
  return `<table><colgroup><col style="width:${opts.w||210}px">${cols.map(()=>'<col>').join('')}<col style="width:70px"></colgroup>
  <tr><th>Militar</th>${cols.map(c=>`<th style="text-align:center">${c}</th>`).join('')}<th style="text-align:right">Horas</th></tr>
  ${rows.map(r=>`<tr><td class="nm" style="padding-left:0"><b>${r[0]}</b><span>${r[1]}</span></td>${r[2].map(x=>{if(x==='.')return '<td style="padding:0 3px"><span class="f">·</span></td>';const [cls,t]=x.split(':');return `<td style="padding:0 3px"><span class="ch ${cls.replace(/\+/g,' ')}">${t}</span></td>`}).join('')}<td class="h ${r[4]||''}">${r[3]}</td></tr>`).join('')}</table>`;
}
const EXEMPLO=[
['1º Sgt BM Lima','Chefe de guarnição',['o:24h','.','sa:SA','.','o:24h','.','.','o:24h','.','o:24h','.','.','o:24h','.','.'],'120h'],
['3º Sgt BM Souza','Condutor',['o:24h','o:24h','.','.','.','o:24h','o:24h','.','.','o:24h','.','sa:SA','.','o:24h','.'],'144h'],
['Cb BM Rocha','Condutor',['af:ATESTADO','af:ATESTADO','.','o:24h','.','.','.','o:24h','.','.','o:24h','.','.','.','o:24h'],'96h','al-t'],
['Sd BM Costa','Socorrista',['o:24h','.','.','o+fx:24h','.','.','o:24h','.','sa:SA','.','.','o:24h','o:24h','.','.'],'144h'],
['Sd BM Almeida','Apoio · Amapá Verde',['ap:APOIO','.','.','ap:APOIO','.','.','ap:APOIO','.','.','ap:APOIO','.','.','ap:APOIO','.','.'],'120h'],
['Sd BM Barros','Administrativo · Expediente',['o:EXP','o:EXP','o:EXP','o:EXP','.','.','o:EXP','o:EXP','o:EXP','o:EXP','o:EXP','.','.','o:EXP','o:EXP'],'88h'],
['Sd BM Nunes','Combatente',['.','o:24h','.','.','o:24h','.','.','.','o:24h','.','.','o:24h','.','.','o:24h'],'120h'],
];
const S={};

S['01-login']={cheio:true,html:()=>document.getElementById('login').innerHTML};

S['02-primeiro-acesso']={cheio:true,html:()=>`<div style="height:900px;display:grid;place-items:center;background:var(--fundo);background-image:radial-gradient(700px 500px at 50% 0%,var(--halo),transparent 70%)">
<div class="c" style="width:480px;padding:36px;gap:16px"><div class="lin"><div class="logo" style="margin:0">${ic('relogio')}</div><b style="font:600 18px var(--d)">EscalaMe</b></div>
<h1 style="font-size:28px">Crie sua senha</h1><p class="small" style="margin:0;font-size:14px">Você foi cadastrado no <b>1º GBM</b> por Cap BM Ferreira. Confirme seus dados e escolha uma senha para entrar com sua matrícula.</p>
<div class="campo"><label>Matrícula</label><div class="in">123.456-7<span class="selo s-ok">${ic('check','s')}confirmada</span></div></div>
<div class="campo"><label>Nome de guerra</label><div class="in">Sd BM Costa</div></div>
<div class="campo"><label>Nova senha</label><div class="in"><span>••••••••••••</span></div><div class="bar" style="height:6px;margin-top:4px"><i style="width:75%"></i></div><span class="small">Senha forte. Use pelo menos 10 caracteres.</span></div>
<div class="campo"><label>Celular (para o grupo da escala)</label><div class="in"><span class="ph">(96) 9 0000-0000</span></div></div>
<span class="btn br" style="justify-content:center;padding:14px">Criar senha e entrar</span></div></div>`};

S['03-painel-escalante']={html:()=>shell('painel','Terça, 1 de dezembro · 1º GBM · Ciclo 1 de 2 (01 a 15/12)','Boa noite, Cap BM Ferreira',`
<div style="display:grid;grid-template-columns:1.25fr 1fr 1fr 1.15fr;gap:16px">
<div class="c dest"><span class="r">Plantão de hoje</span><span class="n">14 militares</span><span class="mono">08:00 → 08:00 · ABT-12, UR-03, Guarita</span><span class="mono">Xerife do dia: 1º Sgt BM Lima</span></div>
<div class="c"><span class="r">Composição mínima</span><span class="n">5 de 6</span><span class="mono">setores completos hoje</span><span class="selo s-crit">UR-03 sem condutor</span></div>
<div class="c"><span class="r">Horas do ciclo</span><span class="n">38 de 42</span><span class="mono">militares dentro da faixa</span><div class="bar" style="margin-top:6px"><b style="left:55%;right:18%"></b><i style="width:90%"></i></div></div>
<div class="c"><span class="r">Esta semana</span><div class="lin" style="gap:6px">${['Seg 30','Ter 01','Qua 02','Qui 03','Sex 04','Sáb 05'].map((d,i)=>`<div style="flex:1;text-align:center;padding:8px 0;border-radius:14px;background:${i==1?'var(--carvao)':'var(--fundo)'};color:${i==1?'var(--sc)':'var(--suave)'};font:500 11px var(--t)">${d.split(' ')[0]}<b style="display:block;font:600 16px var(--d);color:${i==1?'#fff':'var(--tinta)'}">${d.split(' ')[1]}</b></div>`).join('')}</div><span class="mono">Sobreaviso hoje: 4 (ciclo 2)</span></div></div>
<div style="display:grid;grid-template-columns:1fr 360px;gap:16px;flex:1;min-height:0">
<div class="c"><div class="lin esp"><div><span class="r">Escala ordinária · Ciclo 1</span><h2>Dezembro, 01 a 10</h2></div><div class="lin"><div class="tabs"><span class="tab on">Plantões</span><span class="tab">Sobreaviso</span><span class="tab">Quarto de hora</span></div><span class="btn">${ic('volta','s')}Gerar novamente</span><span class="btn p">Salvar escala</span></div></div>
${grade(EXEMPLO.slice(0,6).map(r=>[r[0],r[1],r[2].slice(0,10),r[3],r[4]]),dias(1,10))}</div>
<div class="col" style="gap:16px"><div class="c"><span class="r">Quarto de hora · hoje</span>
${[['06:00–08:00','LI','1º Sgt BM Lima','s-am','Diurno'],['10:00–12:00','SO','3º Sgt BM Souza','s-am','Diurno'],['00:00–01:00','CO','Sd BM Costa','s-nt','Noturno'],['01:00–02:00','AP','Apoio operacional','s-nt','Noturno']].map(q=>`<div class="lin" style="padding:6px 0;border-bottom:1px solid var(--linha);font-size:13px"><span class="mono" style="width:96px;flex:none;font-size:12px">${q[0]}</span><span class="av-m">${q[1]}</span>${q[2]}<span class="selo ${q[3]}" style="margin-left:auto">${q[4]}</span></div>`).join('')}</div>
<div class="c"><span class="r">Alterações recentes</span><div class="lin" style="align-items:flex-start;font-size:13px;line-height:1.4"><i class="pt"></i><span><b>Cb BM Rocha</b> afastado por atestado (01 e 02/12). Documento anexado.</span></div><div class="lin" style="align-items:flex-start;font-size:13px;line-height:1.4"><i class="pt" style="background:var(--suave)"></i><span>Quarto 00:00 trocado por Sd BM Costa, autorizado pelo xerife do dia.</span></div><span class="lin" style="font:600 12px var(--t);color:var(--ok)">${ic('wa','s')}Enviar aviso no grupo da escala</span></div></div></div>`)};

S['04-painel-militar']={html:()=>shell('painel','Terça, 1 de dezembro · 1º GBM · Ciclo 1','Bom plantão, Sd BM Costa',`
<div class="c" style="flex-direction:row;align-items:center;gap:18px;padding:14px 18px;border:1.5px solid var(--brasa);background:var(--brasa-s);box-shadow:none"><div class="col" style="gap:3px;flex:1"><span class="r" style="color:var(--brasa-t)">Sua próxima pendência · 1 de 2 · até 11/12, 18:00</span><b style="font:600 18px var(--d)">Confirme seus 6 plantões da prévia do ciclo 2</b><span class="small">Se não puder em algum dia, avise agora. Depois do prazo vira pedido ao escalante. Depois desta: preferências de janeiro (até 20/12).</span></div><span class="btn">Tenho impedimento</span><span class="btn br">${ic('check','s')}Confirmar todos</span></div>
<div style="display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:16px">
<div class="c dest"><span class="r">Próximo plantão</span><span class="n">Sex, 04/12</span><span class="mono">08:00 → 08:00 · ABT-12 · Socorrista</span><span class="mono">Quarto de hora: 00:00–01:00</span></div>
<div class="c"><span class="r">Minhas horas no mês</span><span class="n">72h</span><div class="bar" style="margin-top:6px"><b style="left:50%;right:17%"></b><i style="width:38%;background:var(--brasa)"></i></div><span class="mono">faixa 140h–160h · meta 180h · faltam 68h</span></div>
<div class="c"><span class="r">Sobreaviso</span><span class="n">09/12</span><span class="mono">fração 1/3 · conta 8h se não acionado</span><span class="selo s-am">Escala de sobreaviso</span></div></div>
<div style="display:grid;grid-template-columns:1fr 380px;gap:16px;flex:1;min-height:0">
<div class="c"><div class="lin esp"><div><span class="r">Escala da unidade</span><h2>Ciclo 1 · 01 a 15/12</h2></div><div class="tabs"><span class="tab on">Unidade</span><span class="tab">Só eu</span></div></div>
${grade(EXEMPLO.slice(0,5).map(r=>[r[0],r[1],r[2].slice(0,10),r[0].includes('Costa')?'72h':r[3]]),dias(1,10))}<span class="small">Você vê a escala inteira da unidade e as horas de todos da sua escala.</span></div>
<div class="col" style="gap:16px"><div class="c"><div class="lin esp"><span class="r">Minhas preferências · janeiro</span><span class="selo s-br">prazo 20/12</span></div>
${[['Dias preferidos','Ter, Sex'],['Sequência','2 de serviço e 2 de folga'],['Função preferida','Socorrista'],['Folga mínima entre plantões','2 dias']].map(p=>`<div class="lin esp" style="font-size:13px;padding:6px 0;border-bottom:1px solid var(--linha)"><span style="color:var(--suave)">${p[0]}</span><b>${p[1]}</b></div>`).join('')}<span class="btn" style="justify-content:center">Editar preferências</span></div>
<div class="c"><span class="r">Calendário pessoal</span><span class="small">Assine uma vez no Google, Apple ou Outlook. Mudanças na escala chegam sozinhas.</span><div class="in" style="font:500 12px var(--m)">escalame.app/cal/c0sta-7f2e.ics<span class="btn" style="padding:6px 10px">Copiar</span></div></div></div></div>`)};

S['05-escala-ciclo']={html:()=>shell('escala','1º GBM · Escala ordinária · Geração nº 4 com 3 ajustes manuais','Ciclo 1 · 01 a 15 de dezembro',`
<div class="lin esp"><div class="lin"><div class="tabs"><span class="tab on">Ciclo 1 · 01–15</span><span class="tab">Ciclo 2 · 16–31</span></div><div class="tabs"><span class="tab on">Plantões</span><span class="tab">Por setor</span><span class="tab">Sobreaviso</span><span class="tab">Quarto de hora</span></div></div>
<div class="lin"><span class="btn">${ic('down','s')}Exportar</span><span class="btn">${ic('hist','s')}Gerações</span><span class="btn">${ic('volta','s')}Gerar novamente</span><span class="btn p">Salvar escala</span></div></div>
<div style="display:grid;grid-template-columns:1fr 300px;gap:16px;flex:1;min-height:0">
<div class="c" style="padding:16px 18px">${grade(EXEMPLO,dias(1,15),{w:190})}
<div class="lin" style="gap:14px;margin-top:4px"><span class="selo s-br">Ordinária</span><span class="selo s-am">SA · Sobreaviso</span><span class="selo s-ap">Militar de apoio</span><span class="selo s-ne" style="border:1px dashed var(--fraco)">Afastamento</span><span class="small lin">${ic('x','s')}contorno = ajuste manual (mantido ao gerar de novo)</span></div></div>
<div class="col" style="gap:12px"><div class="c"><span class="r">Alertas do ciclo · 4</span>
${[['s-crit','UR-03 sem condutor em 01 e 02/12','Cb BM Rocha afastado. Sugestão: 3º Sgt BM Souza (canga do ciclo 2).'],['s-br','Cb BM Rocha abaixo do mínimo','96h de 140h. Mover para o ciclo 2 para completar?'],['s-am','Qualificação vencendo','Sd BM Nunes · Condutor vence em 10/12.'],['s-ne','Preferência não atendida','Sd BM Costa pediu folga mínima de 2 dias (04 → 07).']].map(a=>`<div class="col" style="gap:4px;padding:8px 0;border-bottom:1px solid var(--linha)"><span class="selo ${a[0]}">${ic('alerta','s')}${a[1]}</span><span class="small">${a[2]}</span></div>`).join('')}</div>
<div class="c"><span class="r">Cangas de ciclo</span>${[['Cb BM Rocha','3º Sgt BM Souza','Condutor'],['Sd BM Costa','Sd BM Pires','Socorrista']].map(c=>`<div class="lin esp" style="font-size:13px"><b>${c[0]}</b><span class="mono">⇄</span><b>${c[1]}</b></div><span class="small" style="margin-top:-6px">${c[2]} · ciclo 1 ⇄ ciclo 2</span>`).join('')}<span class="btn" style="justify-content:center">Trocar de ciclo</span></div></div></div>`)};

S['06-gerar-escala']={html:()=>S['05-escala-ciclo'].html()+`<div class="veu"><div class="modal"><div class="lin esp"><h1 style="font-size:24px">Gerar escala do ciclo 1</h1><span class="bt">${ic('x','s')}</span></div>
<p class="small" style="margin:0;font-size:14px">Plantões passados e de hoje nunca mudam. A geração atual fica guardada no histórico e pode ser restaurada.</p>
<div class="lin" style="gap:12px"><div class="campo" style="flex:1"><label>Gerar a partir de</label><div class="in">02/12/2026 (amanhã)${ic('cal','s')}</div></div><div class="campo" style="flex:1"><label>Até</label><div class="in">15/12/2026 (fim do ciclo)${ic('cal','s')}</div></div></div>
<div class="opt on"><i class="rd on"></i><div><b>Manter meus 3 ajustes manuais</b><span>O gerador refaz só o resto, respeitando as atribuições que você mudou à mão.</span></div></div>
<div class="opt"><i class="rd"></i><div><b>Refazer do início</b><span>Descarta os ajustes manuais a partir de 02/12 e gera tudo de novo.</span></div></div>
<div class="col" style="gap:8px"><span class="r">Distribuição neste ciclo · padrão da unidade</span><div class="lin esp" style="font-size:14px"><span>Plantões</span>${pil(['Fixos pelo regime','Rotativos'],1)}</div><div class="lin esp" style="font-size:14px"><span>Rodízio de fins de semana · máx. 2 seguidos</span><i class="tg on"></i></div><div class="lin esp" style="font-size:14px"><span>Rodízio entre setores · a cada ciclo</span><i class="tg"></i></div><div class="lin esp" style="font-size:14px"><span>Alocação flexível · dobra com folga equivalente</span><i class="tg on"></i></div></div>
<div class="col" style="gap:8px"><span class="r">Também gerar</span><div class="lin esp" style="font-size:14px"><span>Sobreaviso (do ciclo 2)</span><i class="tg on"></i></div><div class="lin esp" style="font-size:14px"><span>Quarto de hora (setores sem sentinela)</span><i class="tg on"></i></div></div>
<div class="lin esp"><span class="small">Mude aqui só para este ciclo ou em Regras de escala para todos</span><div class="lin"><span class="btn">Cancelar</span><span class="btn br">Gerar escala</span></div></div></div></div>`};

S['07-historico-geracoes']={html:()=>shell('escala','1º GBM · Ciclo 1 · 01 a 15 de dezembro','Gerações da escala',`
<div style="display:grid;grid-template-columns:420px 1fr;gap:16px;flex:1;min-height:0">
<div class="c">${[['Geração nº 4','hoje, 21:40 · Cap BM Ferreira','manteve 3 ajustes','s-br','Atual'],['Geração nº 3','hoje, 18:05 · Cap BM Ferreira','refeita do início',''],['Geração nº 2','30/11, 10:12 · 1º Ten BM Dias','manteve 1 ajuste',''],['Geração nº 1','28/11, 09:30 · 1º Ten BM Dias','primeira geração','']].map((g,i)=>`<div class="lin" style="align-items:flex-start;padding:12px;border-radius:16px;${i==1?'background:var(--brasa-s)':''}"><span class="av-m">${4-i}</span><div class="col" style="gap:2px;flex:1"><b style="font-size:14px">${g[0]}</b><span class="small">${g[1]}</span><span class="small">${g[2]}</span></div>${g[4]?`<span class="selo ${g[3]}">${g[4]}</span>`:''}</div>`).join('')}</div>
<div class="c"><div class="lin esp"><div><span class="r">Comparando com a atual</span><h2>Geração nº 3 · 18:05</h2></div><div class="lin"><span class="btn">Ver escala completa</span><span class="btn br">${ic('volta','s')}Restaurar esta geração</span></div></div>
<div class="lin" style="gap:12px"><span class="selo s-ok">+ 6 plantões</span><span class="selo s-crit">− 4 plantões</span><span class="selo s-ne">3 ajustes manuais seriam perdidos</span></div>
${grade(EXEMPLO.slice(0,5).map((r,k)=>[r[0],r[1],r[2].slice(0,10).map((x,j)=>(k+j)%5==0&&x!=='.'?x.replace(/^(\w+)/,'$1+fx'):x),r[3],r[4]]),dias(1,10))}
<span class="small">Contorno = diferença em relação à geração atual. Plantões passados não mudam ao restaurar.</span></div></div>`)};

S['08-sobreaviso']={html:()=>shell('escala','1º GBM · Ciclo 1 · Sobreaviso vem do ciclo 2','Sobreaviso · 01 a 15 de dezembro',`
<div style="display:grid;grid-template-columns:1fr 340px;gap:16px;flex:1;min-height:0">
<div class="c"><div class="lin esp"><div class="tabs"><span class="tab">Plantões</span><span class="tab">Por setor</span><span class="tab on">Sobreaviso</span><span class="tab">Quarto de hora</span></div><span class="btn p">Salvar</span></div>
${grade([['Sd BM Pires','Ciclo 2 · Socorrista',['sa:SA','.','.','sa:SA','.','.','sa+fx:ACION.','.','.','sa:SA'],'24h'],['Cb BM Melo','Ciclo 2 · Condutor',['.','sa:SA','.','.','sa:SA','.','.','sa:SA','.','.'],'24h'],['Sd BM Reis','Ciclo 2 · Combatente',['.','.','sa:SA','.','.','sa:SA','.','.','sa:SA','.'],'24h'],['3º Sgt BM Prado','Ciclo 2 · Chefe de guarnição',['sa:SA','.','.','sa:SA','.','.','sa:SA','.','.','sa:SA'],'32h']],dias(1,10))}
<div class="c" style="background:var(--ambar-s);box-shadow:none;border:0!important;flex-direction:row;align-items:center"><span style="color:var(--ambar-t)">${ic('alerta')}</span><span style="font-size:13px;color:var(--ambar-t)"><b>Sd BM Pires foi acionado em 07/12</b> das 14:00 às 22:00. Essas 8h contam inteiras; o resto do sobreaviso conta pela fração.</span></div></div>
<div class="c"><span class="r">Regras do sobreaviso</span>
<div class="campo"><label>Militares vêm do</label><div class="tabs"><span class="tab">Mesmo ciclo</span><span class="tab">Ciclo anterior</span><span class="tab on">Ciclo seguinte</span></div></div>
<div class="campo"><label>Fração que conta nas horas</label><div class="in">1/3 da duração<span class="ph">▾</span></div></div>
<div class="campo"><label>Duração</label><div class="in">24h · 08:00 → 08:00</div></div>
<div class="campo"><label>Militares por dia</label><div class="in">4</div></div>
<div class="lin esp" style="font-size:14px"><span>Horas de acionamento contam inteiras</span><i class="tg on"></i></div>
<span class="btn" style="justify-content:center">Lançar acionamento</span></div></div>`)};

S['09-quarto-de-hora']={html:()=>shell('escala','1º GBM · Plantão de terça, 01/12 · Guarita sem sentinela','Quarto de hora',`
<div style="display:grid;grid-template-columns:1fr 360px;gap:16px;flex:1;min-height:0">
<div class="c"><div class="lin esp"><div><span class="r">Distribuição de hoje</span><h2>14 militares · 9 no revezamento</h2></div><div class="lin"><span class="btn">${ic('volta','s')}Redistribuir</span><span class="btn p">Salvar</span></div></div>
<div style="display:grid;grid-template-columns:repeat(24,1fr);gap:3px;font:500 10px var(--m);color:var(--suave)">${Array.from({length:24},(_,h)=>`<span style="text-align:center">${String((h+6)%24).padStart(2,'0')}</span>`).join('')}</div>
<div style="display:grid;grid-template-columns:repeat(24,1fr);gap:3px">${[[2,'s-am','Lima · xerife'],[2,'s-am','Souza'],[2,'s-am','Nunes'],[2,'s-am','Almeida'],[2,'s-am','Barros'],[2,'s-am','Costa'],[2,'s-am','Reis'],[2,'s-am','Lima'],[1,'s-nt','SOU'],[1,'s-nt','COS'],[1,'s-nt','APO'],[1,'s-nt','NUN'],[1,'s-nt','ALM'],[1,'s-nt','REI'],[1,'s-nt','BAR'],[1,'s-nt','LIM']].map(q=>`<span class="selo ${q[1]}" style="grid-column:span ${q[0]};justify-content:center;font-size:10px;padding:10px 2px;border-radius:10px;overflow:hidden">${q[2]}</span>`).join('')}</div>
<div class="lin" style="gap:16px"><span class="selo s-am">Diurno · 2h (06:00–22:00)</span><span class="selo s-nt">Noturno · 1h (22:00–06:00)</span><span class="small">SOU = 3º Sgt BM Souza · APO = Apoio operacional</span></div>
<div class="sep"></div><span class="r">Quartos por militar no ciclo</span>
<table class="lista"><colgroup><col style="width:220px"><col><col style="width:110px"><col style="width:110px"><col style="width:120px"></colgroup><tr><th>Militar</th><th>Hoje</th><th>Diurnos</th><th>Noturnos</th><th>Prioridade</th></tr>
${[['1º Sgt BM Lima','06–08 · 04–05','6','3','xerife'],['3º Sgt BM Souza','08–10 · 22–23','5','4','antiguidade'],['Sd BM Costa','16–18 · 23–00','4','5','dobra'],['Sd BM Nunes','10–12 · 01–02','4','5','moderno'],['Apoio operacional','00–01','—','3','externo']].map(m=>`<tr><td class="nm"><b>${m[0]}</b></td><td class="mono" style="font-size:12px">${m[1]}</td><td class="h" style="text-align:left">${m[2]}</td><td class="h" style="text-align:left">${m[3]}</td><td><span class="selo s-ne">${m[4]}</span></td></tr>`).join('')}</table>
<span class="r">Trocas de hoje</span>
${[['00:00–01:00','Sd BM Nunes → Sd BM Costa','registrado por Sd BM Costa às 19:12 · trocas abertas a todos do dia até 10:00']].map(t=>`<div class="lin" style="font-size:13px;align-items:flex-start"><span class="mono" style="width:100px;flex:none">${t[0]}</span><div class="col" style="gap:2px"><b>${t[1]}</b><span class="small">${t[2]}</span></div></div>`).join('')}</div>
<div class="c"><span class="r">Regras do quarto de hora</span>
<div class="lin" style="gap:10px"><div class="campo" style="flex:1"><label>Quarto diurno</label><div class="in">2h</div></div><div class="campo" style="flex:1"><label>Quarto noturno</label><div class="in">1h</div></div></div>
<div class="campo"><label>Início do diurno</label><div class="in">06:00</div></div>
<div class="campo"><label>Prioridade de distribuição</label>${['1. Quem está de dobra ou triplica','2. Pior quarto no plantão anterior','3. Alternar entre viaturas','4. Antiguidade'].map(p=>`<div class="in" style="font-size:13px">${p}<span class="ph">⋮⋮</span></div>`).join('')}</div>
<div class="campo"><label>Xerife do dia</label><div class="in" style="font-size:13px">Só no turno 06:00–08:00<span class="ph">▾</span></div></div>
<div class="lin esp" style="font-size:13px"><span>Apoio externo entra no revezamento</span><i class="tg on"></i></div>
<div class="lin esp" style="font-size:13px"><span>Condutores entram no revezamento</span><i class="tg"></i></div></div></div>`)};

S['10-militares']={html:()=>shell('militares','1º GBM · 42 militares · 3 de apoio','Militares',`
<div class="lin esp"><div class="tabs"><span class="tab on">Todos</span><span class="tab">Ciclo 1</span><span class="tab">Ciclo 2</span><span class="tab">Apoio</span><span class="tab">Afastados hoje</span></div><div class="lin"><span class="btn">${ic('down','s')}Importar planilha</span><span class="btn p">${ic('mais','s')}Cadastrar militar</span></div></div>
<div class="c" style="flex:1"><table class="lista"><colgroup><col style="width:240px"><col style="width:110px"><col style="width:170px"><col><col style="width:90px"><col style="width:200px"><col style="width:120px"></colgroup>
<tr><th>Militar</th><th>Ciclo</th><th>Função principal</th><th>Qualificações</th><th>Horas</th><th>Faixa</th><th>Acesso</th></tr>
${[['1º Sgt BM Lima','112.334-0','1','Chefe de guarnição','Chefe de guarnição · Condutor','120h',70,'s-ok','Escalante'],['3º Sgt BM Souza','118.201-3','1','Condutor','Condutor','144h',82,'s-ok','Militar'],['Cb BM Rocha','120.555-8','1','Condutor','Condutor','96h',40,'s-crit','Militar'],['Sd BM Costa','123.456-7','1','Socorrista','Socorrista · Combatente','144h',82,'s-ok','Militar'],['Sd BM Almeida','Amapá Verde','1','Combatente','Combatente','120h',70,'s-ap','Apoio'],['Sd BM Barros','125.010-2','1','Aux. administrativo','—','88h',60,'s-ok','Militar'],['Sd BM Pires','126.300-1','2','Socorrista','Socorrista','24h',20,'s-ne','Militar'],['Cb BM Melo','119.875-4','2','Condutor','Condutor (vence 10/12)','24h',20,'s-ne','Militar']].map(m=>`<tr><td class="nm"><b>${m[0]}</b><span>${m[1]}</span></td><td>Ciclo ${m[2]}</td><td>${m[3]}</td><td style="font-size:12px;color:var(--suave)">${m[4]}</td><td class="h">${m[5]}</td><td><div class="bar"><b style="left:55%;right:18%"></b><i style="width:${m[6]}%;background:var(--${m[7]=='s-crit'?'crit':m[7]=='s-ne'?'fraco':'ok'})"></i></div></td><td><span class="selo ${m[8]=='Escalante'?'s-br':m[8]=='Apoio'?'s-ap':'s-ne'}">${m[8]}</span></td></tr>`).join('')}</table></div>`)};

S['11-perfil-militar']={html:()=>shell('militares','Militares › Sd BM Costa','Sd BM Costa',`
<div class="lin esp"><div class="lin"><span class="selo s-ne">Matrícula 123.456-7</span><span class="selo s-br">Socorrista · 140h–160h</span><span class="selo s-ne">Ciclo 1 · canga: Sd BM Pires</span><span class="selo s-ok">Acesso: militar</span></div><div class="lin"><span class="btn">${ic('wa','s')}WhatsApp</span><span class="btn p">Editar</span></div></div>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;flex:1;min-height:0">
<div class="col" style="gap:16px"><div class="c"><span class="r">Qualificações</span>${[['Socorrista','válida até 03/2027','s-ok'],['Combatente','sem validade','s-ok'],['Condutor','vencida em 11/2026','s-crit']].map(q=>`<div class="lin esp" style="font-size:13px"><b>${q[0]}</b><span class="selo ${q[2]}">${q[1]}</span></div>`).join('')}<span class="btn" style="justify-content:center">${ic('mais','s')}Adicionar qualificação</span></div>
<div class="c"><span class="r">Cursos e especializações</span>${[['Curso de Salvamento em Altura','CBMAP · 2024 · 40h'],['APH Tático','2023 · 60h'],['Mergulho autônomo','2021 · 120h']].map(c=>`<div class="col" style="gap:2px"><b style="font-size:13px">${c[0]}</b><span class="small">${c[1]}</span></div>`).join('')}<span class="btn" style="justify-content:center">${ic('mais','s')}Lançar curso</span></div></div>
<div class="col" style="gap:16px"><div class="c"><span class="r">Pode atuar como</span><div class="lin" style="flex-wrap:wrap;gap:8px">${['Socorrista · UR-03','Combatente · ABT-12','Sentinela · Guarita'].map(f=>`<span class="selo s-ne">${f}</span>`).join('')}</div></div>
<div class="c"><span class="r">Preferências · janeiro</span>${[['Dias preferidos','Ter, Sex'],['Sequência','2 de serviço e 2 de folga'],['Função preferida','Socorrista'],['Folga mínima','2 dias'],['Atendidas em dezembro','3 de 4']].map(p=>`<div class="lin esp" style="font-size:13px;padding:5px 0;border-bottom:1px solid var(--linha)"><span style="color:var(--suave)">${p[0]}</span><b>${p[1]}</b></div>`).join('')}</div></div>
<div class="col" style="gap:16px"><div class="c"><span class="r">Horas por mês</span><div style="display:flex;align-items:flex-end;gap:10px;height:120px">${[150,168,160,192,144,72].map((v,i)=>`<div class="col" style="flex:1;align-items:center;gap:4px"><span style="width:100%;height:${v/2}px;border-radius:8px;background:${i==5?'var(--brasa)':'var(--linha)'}"></span><span class="mono" style="font-size:11px">${['jul','ago','set','out','nov','dez'][i]}</span></div>`).join('')}</div><span class="small">Dezembro em andamento: 72h de 140h mínimas.</span></div>
<div class="c"><span class="r">Afastamentos</span>${[['Férias','02 a 31/01/2027','abate a carga','s-br'],['Atestado','12/11/2026','não abate','s-ne']].map(a=>`<div class="lin esp" style="font-size:13px"><div class="col" style="gap:2px"><b>${a[0]}</b><span class="small">${a[1]}</span></div><span class="selo ${a[3]}">${a[2]}</span></div>`).join('')}</div></div></div>`)};

S['12-afastamento-atestado']={html:()=>shell('afast','1º GBM · Afastamentos','Afastamentos',`
<div class="lin esp"><div class="tabs"><span class="tab on">Dezembro</span><span class="tab">Janeiro</span></div><span class="btn p">${ic('mais','s')}Lançar afastamento</span></div>
<div class="c" style="flex:1"><table class="lista"><colgroup><col style="width:220px"><col style="width:140px"><col style="width:180px"><col><col style="width:160px"></colgroup><tr><th>Militar</th><th>Tipo</th><th>Período</th><th>Efeito</th><th>Documento</th></tr>
${[['Cb BM Rocha','Atestado','01 a 02/12','Não abate · retroativo','atestado-rocha.pdf'],['Sd BM Lopes','Férias','01 a 30/12','Abate 100% da carga','—'],['3º Sgt BM Prado','Curso','07 a 11/12','Abate proporcional','portaria-112.pdf'],['Sd BM Reis','Licença','14 a 15/12','Não abate','—']].map(a=>`<tr><td class="nm"><b>${a[0]}</b></td><td><span class="selo ${a[1]=='Atestado'?'s-crit':'s-ne'}">${a[1]}</span></td><td class="mono">${a[2]}</td><td style="font-size:13px">${a[3]}</td><td style="font-size:12px;color:var(--suave)">${a[4]!='—'?ic('clip','s')+' '+a[4]:'—'}</td></tr>`).join('')}</table></div>`)+`<div class="veu"><div class="modal"><div class="lin esp"><h1 style="font-size:24px">Lançar atestado</h1><span class="bt">${ic('x','s')}</span></div>
<div class="c" style="background:var(--ambar-s);box-shadow:none;border:0!important;padding:12px 14px;flex-direction:row;align-items:center"><span style="color:var(--ambar-t)">${ic('alerta')}</span><span style="font-size:13px;color:var(--ambar-t)">O período inclui plantões passados. A alteração fica no histórico com a sua justificativa.</span></div>
<div class="campo"><label>Militar</label><div class="in">Cb BM Rocha · 120.555-8<span class="ph">▾</span></div></div>
<div class="lin" style="gap:12px"><div class="campo" style="flex:1"><label>Tipo · catálogo da corporação</label><div class="in">Atestado médico<span class="ph">▾</span></div></div><div class="campo" style="flex:1"><label>Motivo</label><div class="in">Doença do militar<span class="ph">▾</span></div></div></div>
<div class="lin" style="gap:12px"><div class="campo" style="flex:1"><label>De</label><div class="in">30/11/2026</div></div><div class="campo" style="flex:1"><label>Até</label><div class="in">02/12/2026</div></div></div>
<div class="lin esp" style="font-size:14px"><span>Abater da carga horária mensal</span><i class="tg"></i></div>
<div class="campo"><label>Substituto nos plantões afetados</label><div class="in">3º Sgt BM Souza (canga, ciclo 2)<span class="selo s-ok">qualificado</span></div></div>
<div class="campo"><label>Documento</label><div class="in" style="border-style:dashed;justify-content:center;padding:18px;color:var(--suave)">${ic('clip','s')} atestado-rocha.pdf · 240 KB</div></div>
<div class="campo"><label>Justificativa</label><div class="in" style="height:64px;align-items:flex-start">Atestado médico apresentado em 01/12 às 08:10.</div></div>
<div class="lin" style="justify-content:flex-end"><span class="btn">Cancelar</span><span class="btn br">Lançar atestado</span></div></div></div>`};

S['13-config-setores']={html:()=>shell('setores','Configurações › 1º GBM','Setores de serviço',`
<div style="display:grid;grid-template-columns:320px 1fr;gap:16px;flex:1;min-height:0">
<div class="c">${[['Guarnições móveis'],['ABT-12','Viatura · 4 funções','s-ok','completo'],['UR-03','Viatura · 3 funções','s-crit','falta condutor'],['Guarnições não móveis'],['Guarita','1 função','s-am','sem sentinela'],['Sala de rádio','1 função','s-ok','completo'],['Administrativo'],['Seção de pessoal','2 funções · expediente','s-ne','seg–sex'],['Apoio operacional','Apoio externo','s-ap','função externa']].map((s,i)=>s.length==1?`<span class="r" style="margin:8px 0 0 4px">${s[0]}</span>`:`<div class="lin esp" style="padding:12px;border-radius:16px;${i==1?'background:var(--brasa-s)':''}"><div class="col" style="gap:2px"><b style="font-size:14px">${s[0]}</b><span class="small">${s[1]}</span></div><span class="selo ${s[2]}">${s[3]}</span></div>`).join('')}<span class="btn" style="justify-content:center">${ic('mais','s')}Novo setor</span></div>
<div class="c"><div class="lin esp"><div><span class="r">Guarnição móvel · viatura</span><h1 style="font-size:24px">ABT-12</h1></div><div class="lin"><span class="lin small">Ativo <i class="tg on"></i></span><span class="btn p">Salvar</span></div></div>
<table class="lista"><colgroup><col><col style="width:220px"><col style="width:130px"><col style="width:140px"><col style="width:160px"></colgroup><tr><th>Função</th><th>Qualificação exigida</th><th>Mínimo</th><th>Obrigatória</th><th>Quarto de hora</th></tr>
${[['Chefe de guarnição','Chefe de guarnição','1',1,0],['Condutor','Condutor (válida)','1',1,0],['Combatente','Combatente','2',1,1],['Socorrista','Socorrista','0',0,1]].map(f=>`<tr><td><b>${f[0]}</b></td><td><span class="selo s-ne">${f[1]}</span></td><td><div class="in" style="width:70px;padding:6px 10px">${f[2]}</div></td><td><i class="tg ${f[3]?'on':''}"></i></td><td><i class="tg ${f[4]?'on':''}"></i></td></tr>`).join('')}</table>
<span class="btn" style="align-self:flex-start">${ic('mais','s')}Adicionar função</span>
<div class="sep"></div><div class="lin" style="gap:24px"><div class="campo" style="width:220px"><label>Composição mínima total</label><div class="in">4 militares</div></div><div class="campo" style="width:220px"><label>Tipo de plantão</label><div class="in">24h · 08:00</div></div><div class="campo" style="width:220px"><label>Militar de apoio pode ocupar</label><div class="in">Combatente</div></div></div></div></div>`)};

S['14-config-unidade']={html:()=>shell('config','Configurações › 1º GBM','Parâmetros da unidade',`
<div class="lin"><div class="tabs"><span class="tab on">Escala</span><span class="tab">Funções</span><span class="tab">Qualificações</span><span class="tab">Tipos de plantão</span><span class="tab">Regimes</span><span class="tab">Feriados</span><span class="tab">Acessos</span><span class="tab">Avisos</span></div></div>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;flex:1;min-height:0">
<div class="c"><span class="r">Ciclos</span><div class="tabs"><span class="tab">1 mensal</span><span class="tab on">2 ciclos</span><span class="tab">3 ciclos</span><span class="tab">4 ciclos</span></div>
<div class="lin" style="gap:4px">${Array.from({length:31},(_,d)=>`<span style="flex:1;height:28px;border-radius:6px;background:${d<15?'var(--brasa)':'var(--apoio)'};opacity:${d<15?1:.8}"></span>`).join('')}</div><div class="lin esp mono" style="font-size:12px"><span>Ciclo 1 · 01–15 (15 dias)</span><span>Ciclo 2 · 16–31 (16 dias)</span></div>
<div class="lin esp" style="font-size:13px"><span>Revezamento recomeça a cada ciclo</span><i class="tg on"></i></div>
<div class="lin esp" style="font-size:13px"><span>Mínimo de horas cumprido dentro do ciclo</span><i class="tg on"></i></div>
<div class="sep"></div><span class="r">Regime</span><div class="in">Sem regime fixo (plantões avulsos)<span class="ph">▾</span></div>
<div class="campo"><label>Descanso mínimo entre plantões</label><div class="in">24h</div></div></div>
<div class="c"><span class="r">Horas no mês</span><div class="lin esp" style="font-size:13px;padding:6px 0;border-bottom:1px solid var(--linha)"><b>Faixa de todos</b><span class="mono">140h – 160h</span></div><span class="small">Acima de 160h é hora extra, com aviso.</span><span class="r" style="margin-top:6px">Meta por função</span>${[['Condutor (A a D)','180h'],['Chefe de guarnição','170h'],['Socorrista','160h'],['Aux. administrativo','150h']].map(p=>`<div class="lin esp" style="font-size:13px;padding:6px 0;border-bottom:1px solid var(--linha)"><b>${p[0]}</b><span class="mono">${p[1]}</span></div>`).join('')}<span class="btn" style="justify-content:center">${ic('mais','s')}Nova meta</span>
<div class="sep"></div><span class="r">Horas e saldo</span><div class="lin esp" style="font-size:13px"><span>Horas fora da faixa</span><span class="selo s-br">alertar</span></div><div class="lin esp" style="font-size:13px"><span>Saldo passa para o mês seguinte</span><i class="tg"></i></div><div class="lin esp" style="font-size:13px"><span>Plantão que vira o mês</span><span class="selo s-ne">conta no mês do início</span></div></div>
<div class="c"><span class="r">Feriados</span><div class="lin esp" style="font-size:13px"><span>Feriados alteram a escala</span><i class="tg"></i></div>${[['08/12','N. Sra. da Conceição'],['25/12','Natal'],['31/12','Ponto facultativo']].map(f=>`<div class="lin esp" style="font-size:13px"><span class="mono">${f[0]}</span><span>${f[1]}</span></div>`).join('')}
<div class="sep"></div><span class="r">Preferências dos militares</span><div class="campo"><label>Prazo para o mês seguinte</label><div class="in">dia 20</div></div><div class="campo"><label>Folga mínima que o militar pode pedir</label><div class="in">1 a 4 dias</div></div>
<div class="sep"></div><span class="r">Militar de apoio</span><div class="lin esp" style="font-size:13px"><span>Horas cedidas contam na origem</span><span class="selo s-ne">a origem decide</span></div></div></div>`)};

S['15-historico']={html:()=>shell('hist','1º GBM · Todas as alterações ficam registradas','Histórico de alterações',`
<div class="lin esp"><div class="tabs"><span class="tab on">Tudo</span><span class="tab">Escala</span><span class="tab">Plantões passados</span><span class="tab">Quarto de hora</span><span class="tab">Cadastros</span></div><span class="btn">${ic('down','s')}Exportar CSV</span></div>
<div class="c" style="flex:1"><table class="lista"><colgroup><col style="width:150px"><col style="width:210px"><col><col style="width:220px"></colgroup><tr><th>Quando</th><th>Quem</th><th>O quê</th><th>Justificativa / anexo</th></tr>
${[['01/12 21:40','Cap BM Ferreira','Gerou a escala do ciclo 1 (geração nº 4), mantendo 3 ajustes manuais','—'],['01/12 19:12','Sd BM Costa','Trocou o quarto 00:00–01:00 com Sd BM Nunes','autorizado pelo xerife do dia'],['01/12 08:30','Cap BM Ferreira','Lançou atestado de Cb BM Rocha (30/11 a 02/12) · plantão passado','atestado-rocha.pdf'],['01/12 08:31','Cap BM Ferreira','Substituiu Cb BM Rocha por 3º Sgt BM Souza no plantão de 30/11','Atestado médico'],['30/11 17:02','1º Ten BM Dias','Moveu Cb BM Rocha do ciclo 2 para o ciclo 1','completar horas mínimas'],['30/11 10:12','1º Ten BM Dias','Alterou a faixa de horas da unidade: 140h–160h','—'],['29/11 16:40','Adm. 2º Ten BM Silva','Cadastrou 6 militares por planilha','militares-1gbm.xlsx']].map(h=>`<tr><td class="mono" style="font-size:12px">${h[0]}</td><td class="nm"><b>${h[1]}</b></td><td style="font-size:13px">${h[2]}</td><td style="font-size:12px;color:var(--suave)">${h[3]}</td></tr>`).join('')}</table></div>`)};

S['16-exportar']={html:()=>S['05-escala-ciclo'].html()+`<div class="veu"><div class="modal" style="width:560px"><div class="lin esp"><h1 style="font-size:24px">Exportar escala</h1><span class="bt">${ic('x','s')}</span></div>
<div class="lin" style="gap:12px"><div class="campo" style="flex:1"><label>De</label><div class="in">01/12/2026</div></div><div class="campo" style="flex:1"><label>Até</label><div class="in">07/12/2026</div></div></div>
<div class="lin" style="gap:8px"><span class="selo s-ne">Hoje</span><span class="selo s-br">7 dias</span><span class="selo s-ne">Ciclo 1</span><span class="selo s-ne">Mês</span></div>
<div class="campo"><label>Formato</label><div class="tabs"><span class="tab on">PDF</span><span class="tab">Planilha (.xlsx)</span><span class="tab">CSV</span></div></div>
<div class="col" style="gap:8px"><span class="r">Incluir</span>${[['Escala ordinária',1],['Sobreaviso',1],['Quarto de hora',1],['Horas por militar',0],['Assinatura do escalante',1]].map(o=>`<div class="lin esp" style="font-size:14px"><span>${o[0]}</span><i class="tg ${o[1]?'on':''}"></i></div>`).join('')}</div>
<div class="lin esp"><span class="lin" style="font:600 13px var(--t);color:var(--ok)">${ic('wa','s')}Mandar no grupo da escala</span><div class="lin"><span class="btn">Cancelar</span><span class="btn br">${ic('down','s')}Exportar PDF</span></div></div></div></div>`};

S['17-celular']={cheio:true,html:()=>`<div style="height:900px;display:flex;gap:48px;align-items:center;justify-content:center;background:var(--fundo)">
${[0,1].map(k=>`<div style="width:390px;height:800px;border-radius:48px;background:var(--fundo);border:10px solid var(--carvao);overflow:hidden;display:flex;flex-direction:column;box-shadow:var(--sombra-el)">
<div style="padding:18px 20px 10px;display:flex;justify-content:space-between;font:600 13px var(--t)"><span>22:23</span><span>●●● ▮</span></div>
<div style="padding:0 18px;flex:1;display:flex;flex-direction:column;gap:12px;overflow:hidden">
${k==0?`<div><div class="eyebrow">Terça, 01/12 · Ciclo 1</div><h1 style="font-size:22px">Bom plantão, Sd BM Costa</h1></div>
<div class="c dest"><span class="r">Próximo plantão</span><span class="n" style="font-size:32px">Sex, 04/12</span><span class="mono">08:00 → 08:00 · ABT-12</span></div>
<div class="c"><span class="r">Minhas horas</span><div class="lin esp"><span class="n" style="font-size:30px">72h</span><span class="mono">de 140h</span></div><div class="bar"><b style="left:50%;right:17%"></b><i style="width:38%;background:var(--brasa)"></i></div></div>
<div class="c"><span class="r">Avisos</span><div class="lin" style="align-items:flex-start;font-size:13px"><i class="pt"></i><span>Seu quarto de hora mudou para 00:00–01:00 hoje.</span></div><div class="lin" style="align-items:flex-start;font-size:13px"><i class="pt" style="background:var(--suave)"></i><span>Preferências de janeiro até 20/12.</span></div></div>`:
`<div><div class="eyebrow">Escala da unidade</div><h1 style="font-size:22px">Ciclo 1 · dezembro</h1></div>
<div class="lin" style="gap:6px">${['01','02','03','04','05'].map((d,i)=>`<div style="flex:1;text-align:center;padding:8px 0;border-radius:14px;background:${i==3?'var(--carvao)':'var(--cartao)'};color:${i==3?'#fff':'var(--tinta)'};font:600 15px var(--d)">${d}</div>`).join('')}</div>
<div class="c"><span class="r">Sexta, 04/12 · 08:00</span>${[['ABT-12','Lima, Souza, Costa, Nunes'],['UR-03','Rocha, Almeida'],['Guarita','quarto de hora'],['Apoio operacional','externo']].map(s=>`<div class="col" style="gap:2px;padding:6px 0;border-bottom:1px solid var(--linha)"><b style="font-size:13px">${s[0]}</b><span class="small">${s[1]}</span></div>`).join('')}</div>
<div class="c"><span class="r">Meu quarto de hora</span><div class="lin esp"><span class="mono">00:00–01:00</span><span class="selo s-nt">Noturno</span></div></div>`}
</div><div style="margin:10px 14px 18px;background:var(--carvao);border-radius:999px;padding:10px 18px;display:flex;justify-content:space-between">${['painel','escala','afast','militares'].map((n,i)=>`<span class="ic ${i==k?'on':''}" style="width:40px;height:40px">${ic(n)}</span>`).join('')}</div></div>`).join('')}</div>`};
