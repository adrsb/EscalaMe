// Vídeos de motion das telas do app (tema escuro, computador e celular). Uso: node rec-telas.js 03 [04 ...]
// Saída: ../videos/{desktop,mobile}/<id>-escuro.mp4. Cada tela tem a sua lista de passos em CENAS.
const {chromium}=require('playwright');const fs=require('fs');const {gravar}=require('./grava');
const out=process.env.OUT||'../videos';
const rolar=(de,para,ms)=>{const n=Math.round(ms/33),r=[];for(let i=1;i<=n;i++){const k=i/n,e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;r.push([`demo.rola(${Math.round(de+(para-de)*e)})`,33])}return r};
const CENAS={
 '03':{d:'03-painel-escalante-v3',m:'03-painel-escalante',passos:mob=>[
  [null,300],[`demo.entra()`,2600],[null,500],
  [`demo.aperta('Escalar')`,200],[`demo.solta();cena.resolve();cena.efeitos()`,450],[`cena.aplica()`,1700],
  ...(mob?[...rolar(0,1180,1200),[null,1300],...rolar(1180,0,900)]:[[null,1400]]),
  [`demo.aperta('Desfazer')`,200],[`demo.solta();cena.saiTudo()`,300],[`cena.desfaz()`,1600],[`demo.toast(false)`,900],[null,500]]},
};
(async()=>{const b=await chromium.launch();
for(const k of process.argv.slice(2)){const c=CENAS[k];if(!c){console.log('sem cena para',k);continue}
 for(const [nm,opt,pg,sid] of [['desktop',{viewport:{width:1440,height:900},deviceScaleFactor:1},'app-v2.html',c.d],['mobile',{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true},'app-mobile.html',c.m]]){
  fs.mkdirSync(`${out}/${nm}`,{recursive:true});const p=await b.newPage(opt);
  await p.goto(`file://${process.cwd()}/${pg}?s=${sid}&t=dark&demo=1`);await p.waitForTimeout(1500);
  const n=await gravar(p,c.passos(nm==='mobile'),`${out}/${nm}/${sid}-escuro.mp4`);console.log(nm,sid,n,'quadros');await p.close()}}
await b.close()})();
