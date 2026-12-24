// node gerar.js telas | folha | video <reels|notebook> <parte 0-3>
const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs'),path=require('path');
const [,,modo,qual,parte]=process.argv,D=__dirname,T=28,FPS=30;
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
const abre=async q=>{const p=await b.newPage({viewport:{width:1920,height:1920}});p.on('pageerror',e=>console.log('ERRO',e.message));await p.goto('file://'+D+'/filme.html?'+q);await p.evaluate(()=>window.pronto);return p};
const pega=(p,t,f='jpeg',q=.95)=>p.evaluate(([t,f,q])=>{quadro(t);return document.getElementById('c').toDataURL('image/'+f,q).split(',')[1]},[t,f,q]).then(s=>Buffer.from(s,'base64'));
if(modo==='telas'){fs.mkdirSync(D+'/../estatico',{recursive:true});const p=await abre('w=1080&h=1350&k=2&parado=1');let n=0;for(const t of [1.3,4.15,6.75,10.2,13.6,16.6,19.6,24.2,27.5])fs.writeFileSync(`${D}/../estatico/tela-${String(++n).padStart(2,'0')}.jpg`,await pega(p,t,'jpeg',.95))}
if(modo==='folha'){const o=process.argv[4];const p=await abre(qual==='notebook'?'w=1920&h=1080':'w=1080&h=1920&leg=1');let n=0;for(let t=0;t<T;t+=28/32)fs.writeFileSync(`${o}/f${String(n++).padStart(2,'0')}.jpg`,await pega(p,t,'jpeg',.8))}
if(modo==='video'){const p=await abre(qual==='notebook'?'w=1920&h=1080':'w=1080&h=1920&leg=1'),N=T*FPS/4,i0=parte*N;const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-c:v','libx264','-crf','16','-preset','fast','-pix_fmt','yuv420p','-color_range','tv',process.argv[5]],{stdio:['pipe','inherit','inherit']});for(let i=i0;i<i0+N;i++){if(!ff.stdin.write(await pega(p,i/FPS)))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await b.close()})();
