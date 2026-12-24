// node gerar.js img | node gerar.js video 1 5   (telas 1 e 5)
const {chromium}=require('playwright');const {spawn}=require('child_process');const path=require('path');
const [,,modo,...ts]=process.argv,telas=ts.length?ts.map(Number):[1,2,3,4,5,6,7,8],FPS=30,SEG=7;
(async()=>{const b=await chromium.launch();await Promise.all(telas.map(async n=>{
 const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:modo==='img'?2:1});
 await p.goto('file://'+path.join(__dirname,'carrossel.html')+'?s='+n);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
 const nome=path.join(__dirname,'..',modo==='img'?'imagens':'videos','tela-'+String(n).padStart(2,'0'));
 if(modo==='img'){await p.evaluate(()=>ir(21000));
  await p.screenshot({path:nome+'.png'});console.log(n,"ok")}
 else{const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-c:v','libx264','-crf','16','-preset','medium','-pix_fmt','yuv420p','-movflags','+faststart',nome+'.mp4']);
  for(let i=0;i<FPS*SEG;i++){await p.evaluate(t=>ir(t),i*1000/FPS);const im=await p.screenshot({type:'jpeg',quality:96});if(!f.stdin.write(im))await new Promise(r=>f.stdin.once('drain',r))}
  f.stdin.end();await new Promise(r=>f.on('close',r));console.log(n,'video ok')}
 await p.close()}));await b.close()})()
