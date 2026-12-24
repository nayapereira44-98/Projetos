// node gerar.js img | node gerar.js video 1 5   (telas 1 e 5)
const {chromium}=require('playwright');const {spawn}=require('child_process');const path=require('path');
const [,,modo,...ts]=process.argv,telas=ts.length?ts.map(Number):[1,2,3,4,5,6,7,8,9,10],FPS=30,SEG=7;
(async()=>{const b=await chromium.launch();await Promise.all(telas.map(async n=>{
 const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:modo==='img'?2:1});
 await p.goto('file://'+path.join(__dirname,'carrossel.html')+'?s='+n);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
 const nome=path.join(__dirname,'..',modo==='img'?'imagens':'videos','tela-'+String(n).padStart(2,'0'));
 if(modo==='img'){await p.evaluate(()=>ir(21000));
  const ruim=await p.evaluate(()=>{const s=document.querySelector('.s.on'),o=[];const pe=(s.querySelector(".pre")||s.querySelector(".pe")).getBoundingClientRect().top;s.querySelectorAll('.obj').forEach(e=>{const r=e.getBoundingClientRect();if(r.bottom>pe-24)o.push('objeto encosta no rodapé '+Math.round(r.bottom)+'>'+Math.round(pe))});const h=s.querySelector('h2').getBoundingClientRect(),a=s.querySelector('.ap').getBoundingClientRect();if(h.bottom>a.top+8)o.push('título/apoio '+h.bottom+' '+a.top);if(s.querySelector('.obj')&&a.bottom>s.querySelector('.obj').getBoundingClientRect().top-14)o.push('apoio/objeto '+a.bottom);s.querySelectorAll('*').forEach(e=>{if(e.scrollWidth>e.clientWidth+3&&e.clientWidth&&getComputedStyle(e).display!=='inline'&&!e.closest('svg,.bo,.r,.giz,.pre')&&!e.querySelector('.giz'))o.push('largura '+e.className+' '+e.textContent.slice(0,25))});return o});
  await p.screenshot({path:nome+'.png'});console.log(n,ruim.join(' | ')||'ok')}
 else{const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-c:v','libx264','-crf','16','-preset','medium','-pix_fmt','yuv420p','-movflags','+faststart',nome+'.mp4']);
  for(let i=0;i<FPS*SEG;i++){await p.evaluate(t=>ir(t),i*1000/FPS);const im=await p.screenshot({type:'jpeg',quality:96});if(!f.stdin.write(im))await new Promise(r=>f.stdin.once('drain',r))}
  f.stdin.end();await new Promise(r=>f.on('close',r));console.log(n,'video ok')}
 await p.close()}));await b.close()})()
