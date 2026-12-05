// Telas 01 (Entrar) e 02 (Primeiro acesso), computador e celular, claro e escuro, a partir de acesso.html.
const {chromium}=require('playwright');const out=process.env.OUT||'../telas';
(async()=>{const b=await chromium.launch();
for(const [nm,opt,f1,f2] of [['desktop',{viewport:{width:1440,height:900},deviceScaleFactor:2},'01-login-v6','02-primeiro-acesso-v6'],['mobile',{viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true},'01-login','02-primeiro-acesso']])
for(const t of ['dark','light']){const k=t=='dark'?'escuro':'claro';const p=await b.newPage(opt);
 for(const [m,f] of [['',f1],['&m=primeiro',f2]]){await p.goto(`file://${process.cwd()}/acesso.html?t=${t}${m}`);await p.waitForTimeout(1500);await p.screenshot({path:`${out}/${nm}/${k}/${f}.png`,fullPage:nm=='mobile'})}
 await p.close()}
await b.close()})();
