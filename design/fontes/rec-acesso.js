// Vídeo de motion da tela 01–02 (Entrar e Primeiro acesso): entrada da página, relógio do plantão,
// foco e digitação, mostrar senha, manter conectado, botão, troca para o primeiro acesso com força da senha e volta.
// Uso: node rec-acesso.js [saida]  →  ../videos/{desktop,mobile}/acesso-escuro.mp4 (o claro só tem imagens)
const {chromium}=require('playwright');const fs=require('fs');const {gravar}=require('./grava');
const out=process.argv[2]||'../videos';
const digita=(id,txt,ms=75)=>[...txt].map(c=>[`demo.tecla('${id}',${JSON.stringify(c)})`,ms]);
const PASSOS=[
 [`demo.limpa('mat','sen','nsen','csen');demo.foco(null);demo.lembra(false)`,400],
 [`demo.entra()`,2300],
 [`demo.foco('mat')`,450],...digita('mat','123.456-7'),[null,350],
 [`demo.foco('sen')`,400],...digita('sen','••••••••••••',60),[null,300],
 [`demo.olho(true)`,1000],[`demo.olho(false)`,450],[`demo.foco(null);demo.lembra(true)`,800],
 [`demo.foco(null);demo.aperta('bEnt')`,220],[`demo.solta('bEnt')`,1100],[`demo.volta('bEnt')`,500],
 [`alterna()`,1900],
 [`demo.foco('nsen')`,450],...digita('nsen','••••••••••••',95),[null,500],
 [`demo.foco('csen')`,350],...digita('csen','••••••••••••',55),[null,400],
 [`demo.foco(null);demo.aperta('bPri')`,220],[`demo.solta('bPri')`,1000],[`demo.volta('bPri')`,400],
 [`alterna()`,2000],[null,800]];
(async()=>{const b=await chromium.launch();
for(const [nm,opt] of [['desktop',{viewport:{width:1440,height:900},deviceScaleFactor:1}],['mobile',{viewport:{width:390,height:900},deviceScaleFactor:2,isMobile:true,hasTouch:true}]])
for(const t of ['dark']){  // só o tema escuro (principal) ganha vídeo
 const k=t=='dark'?'escuro':'claro';fs.mkdirSync(`${out}/${nm}`,{recursive:true});
 const p=await b.newPage(opt);await p.goto(`file://${process.cwd()}/acesso.html?t=${t}&demo=1`);await p.waitForTimeout(1800);
 const n=await gravar(p,PASSOS,`${out}/${nm}/acesso-${k}.mp4`);console.log(nm,k,n,'quadros');await p.close();}
await b.close()})();
