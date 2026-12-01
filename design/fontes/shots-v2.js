const {chromium}=require('playwright');const fs=require('fs');
const out=process.env.OUT||'../telas';['claro','escuro'].forEach(t=>fs.mkdirSync(`${out}/desktop/${t}`,{recursive:true}));
const ids=process.argv.slice(2);const scale=+(process.env.SCALE||2);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900},deviceScaleFactor:scale});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
for(const id of ids){
  if(id==='01-login-v2'){await p.goto(`file://${process.cwd()}/login-v2.html`);await p.waitForTimeout(1200);await p.screenshot({path:`${out}/desktop/escuro/01-login-v2.png`});await p.screenshot({path:`${out}/desktop/claro/01-login-v2.png`});continue}
  for(const t of ['claro','escuro']){
  await p.goto(`file://${process.cwd()}/app-v2.html?s=${id}&t=${t=='claro'?'light':'dark'}`);await p.waitForTimeout(1200);
  await p.screenshot({path:`${out}/desktop/${t}/${id}.png`});}}
console.log('errors',errs);await b.close();})();
