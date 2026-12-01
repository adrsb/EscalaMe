const {chromium}=require('playwright');const fs=require('fs');
const out='../telas';['claro','escuro'].forEach(t=>fs.mkdirSync(`${out}/desktop/${t}`,{recursive:true}));
const ids=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900},deviceScaleFactor:2});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
for(const id of ids){for(const t of ['claro','escuro']){
  await p.goto(`file://${process.cwd()}/app.html?s=${id}&t=${t=='claro'?'light':'dark'}`);await p.waitForTimeout(900);
  await p.screenshot({path:`${out}/desktop/${t}/${id}.png`});}}
await p.goto(`file://${process.cwd()}/login.html`);await p.waitForTimeout(900);await p.screenshot({path:`${out}/desktop/escuro/01-login.png`});await p.screenshot({path:`${out}/desktop/claro/01-login.png`});
console.log('errors',errs);await b.close();})();
