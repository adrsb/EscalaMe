// Renderiza as telas de celular (390 px) em ../telas/mobile/{claro,escuro}. Uso: node shots-mobile.js [ids...]
const {chromium}=require('playwright');const fs=require('fs');
const out=process.env.OUT||'../telas';['claro','escuro'].forEach(t=>fs.mkdirSync(`${out}/mobile/${t}`,{recursive:true}));
const scale=+(process.env.SCALE||3);
const APP=['03-painel-escalante','19-quem-pode-cobrir','20-passagem-servico','21-mensagem-plantao','22-troca-plantao','23-disponibilidade','24-relatorio-mensal','25-regras-escala','26-simulacao','27-expediente','28-escala-extra','29-pedido-apoio','30-banco-horas','31-acessos','32-avisos-app','33-analises','34-implantacao','35-historico-pessoal','36-divulgacao-leitura','37-impedimentos','38-feriados','39-explicacao-gerador','40-versoes-rascunho','41-documento-escala','43-organograma','04-painel-militar','05-escala-ciclo','06-gerar-escala','07-historico-geracoes','08-sobreaviso','09-quarto-de-hora','10-militares','11-perfil-militar','12-afastamento-atestado','13-config-setores','14-config-unidade','15-historico','16-exportar','18-paleta-comandos'];
// 01 e 02 vêm de acesso.html (fontes/acshot.js); não renderizar aqui para não sobrescrever.
const LOGIN={};
const ids=process.argv.slice(2).length?process.argv.slice(2):[...Object.keys(LOGIN),...APP];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:scale,isMobile:true,hasTouch:true});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
for(const id of ids)for(const t of ['claro','escuro']){const th=t=='claro'?'light':'dark';
  const url=LOGIN[id]?`login-v3.html?${LOGIN[id]}&t=${th}`:`app-mobile.html?s=${id}&t=${th}`;
  await p.goto(`file://${process.cwd()}/${url}`);await p.waitForTimeout(1000);
  await p.screenshot({path:`${out}/mobile/${t}/${id}.png`,fullPage:true});}
console.log('errors',errs);await b.close();})();
