const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();
for(const t of ['light','dark']){
 const dir=`vid-${t}`;fs.rmSync(dir,{recursive:true,force:true});
 const ctx=await b.newContext({viewport:{width:1440,height:900},recordVideo:{dir,size:{width:1440,height:900}}});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(`file://${process.cwd()}/motion.html`);
 await p.evaluate(t=>document.documentElement.dataset.theme=t,t);
 await p.waitForFunction(()=>window.__fim===true,null,{timeout:60000});
 await ctx.close();console.log(t,errs);
}
await b.close();})();
