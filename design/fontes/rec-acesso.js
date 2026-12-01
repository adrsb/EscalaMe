// Vídeo da troca Entrar ⇄ Primeiro acesso (quadro a quadro, 30 fps). Uso: node rec-acesso.js [saida]
// Gera ../videos/{desktop,mobile}/acesso-{claro,escuro}.mp4
const {chromium}=require('playwright');const fs=require('fs');const {execSync}=require('child_process');
const out=process.argv[2]||'../videos';const FPS=30;
(async()=>{const b=await chromium.launch();
for(const [nm,opt] of [['desktop',{viewport:{width:1440,height:900},deviceScaleFactor:1}],['mobile',{viewport:{width:390,height:870},deviceScaleFactor:2,isMobile:true,hasTouch:true}]])
for(const t of ['dark','light']){
 const k=t=='dark'?'escuro':'claro',tmp=`/tmp/rec-${nm}-${k}`;fs.rmSync(tmp,{recursive:true,force:true});fs.mkdirSync(tmp,{recursive:true});fs.mkdirSync(`${out}/${nm}`,{recursive:true});
 const p=await b.newPage(opt);await p.goto(`file://${process.cwd()}/acesso.html?t=${t}`);await p.waitForTimeout(1800);
 let n=0;const shot=async()=>{const f=`${tmp}/${String(n++).padStart(4,'0')}.png`;await p.screenshot({path:f,caret:'hide'});return f};
 const hold=async s=>{const f=await shot();for(let i=1;i<Math.round(s*FPS);i++)fs.copyFileSync(f,`${tmp}/${String(n++).padStart(4,'0')}.png`)};
 const troca=async()=>{const fim=await p.evaluate(()=>{alterna();document.body.offsetHeight;const an=document.getAnimations();an.forEach(a=>a.pause());window.__an=an;return Math.max(0,...an.map(a=>a.effect.getComputedTiming().endTime))});
  for(let ms=0;ms<=fim+1000/FPS;ms+=1000/FPS){await p.evaluate(ms=>__an.forEach(a=>a.currentTime=ms),ms);await shot()}
  await p.evaluate(()=>__an.forEach(a=>a.finish()))};
 await hold(1.4);await troca();await hold(2.2);await troca();await hold(1.2);
 execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${tmp}/%04d.png -c:v libx264 -pix_fmt yuv420p -crf 20 -preset slow -movflags +faststart ${out}/${nm}/acesso-${k}.mp4`);
 console.log(nm,k,n,'quadros');await p.close();fs.rmSync(tmp,{recursive:true,force:true});}
await b.close()})();
