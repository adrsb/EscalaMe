// Motor de gravação dos vídeos de motion das telas, quadro a quadro (30 fps, sem travar).
// Cada passo roda uma ação na página e avança todas as animações e transições pelo tempo dado.
// Uso: const {gravar}=require('./grava'); await gravar(page, passos, 'saida.mp4')
// passos: [[acao (texto JS avaliado na página) ou null, duração em ms], ...]
const fs=require('fs');const {execSync}=require('child_process');const FPS=30,Q=1000/FPS;
async function gravar(p,passos,saida){
 const tmp=`/tmp/grava-${process.pid}-${Date.now()}`;fs.mkdirSync(tmp,{recursive:true});let n=0;
 const shot=async()=>{await p.screenshot({path:`${tmp}/${String(n++).padStart(5,'0')}.png`,caret:'hide'})};
 // congela tudo: a partir daqui o tempo só anda quando mandamos
 await p.evaluate(()=>{window.__t=0;window.__base=new Map()});
 for(const [acao,dur] of passos){
  if(acao)await p.evaluate(acao);
  await p.evaluate(()=>{document.body.offsetHeight;for(const a of document.getAnimations()){if(!__base.has(a)){a.pause();__base.set(a,a.currentTime||0)}else a.pause()}});
  const q=Math.max(1,Math.round(dur/Q));
  for(let i=0;i<q;i++){
   await p.evaluate(dt=>{for(const a of document.getAnimations()){if(!__base.has(a)){a.pause();__base.set(a,a.currentTime||0)}const t=__base.get(a)+dt;__base.set(a,t);a.currentTime=t}},Q);
   await shot();}
 }
 execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${tmp}/%05d.png -c:v libx264 -pix_fmt yuv420p -crf 20 -preset slow -movflags +faststart "${saida}"`);
 fs.rmSync(tmp,{recursive:true,force:true});return n;
}
module.exports={gravar,FPS};
