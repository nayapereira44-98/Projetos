// node gerar.js folha <pasta> [ini fim n] | video <parte 0-3> <saida> | quadro <t> <saida>
const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs');const [,,modo,a,b2,c,d]=process.argv,FPS=30;global.window={};require('./tempo.js');const T=window.TEMPO.fim;
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']}),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERRO',e.message));await p.goto('file://'+__dirname+'/fabula.html');await p.evaluate(()=>window.pronto);
const pega=(t,q=.95)=>p.evaluate(([t,q])=>{quadro(t);return document.getElementById('c').toDataURL('image/jpeg',q).split(',')[1]},[t,q]).then(s=>Buffer.from(s,'base64'));
if(modo==='folha'){const i=+(b2||0),f=+(c||T),n=+(d||48);for(let k=0;k<n;k++)fs.writeFileSync(`${a}/g${String(k).padStart(2,'0')}.jpg`,await pega(i+(f-i)*k/n,.8))}
if(modo==='quadro')fs.writeFileSync(b2,await pega(+a));
if(modo==='video'){const N=Math.round(T*FPS),i0=Math.floor(N*a/4),i1=Math.floor(N*(+a+1)/4),ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-c:v','libx264','-crf','17','-preset','fast','-pix_fmt','yuv420p','-color_range','tv',b2],{stdio:['pipe','inherit','inherit']});for(let i=i0;i<i1;i++)if(!ff.stdin.write(await pega(i/FPS)))await new Promise(r=>ff.stdin.once('drain',r));ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await b.close()})();
