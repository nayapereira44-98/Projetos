// node gera.js : gera as telas em saida/ e os vídeos (precisa de playwright e ffmpeg)
const {chromium}=require('playwright'),fs=require('fs'),{execFileSync:x}=require('child_process');(async()=>{
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERRO',e.message));
await p.goto('file://'+__dirname+'/stories.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
for(const d of ['saida','cap'])fs.mkdirSync(d,{recursive:true});
console.log(await p.evaluate(()=>{const o=[];for(const s of document.querySelectorAll('.t')){const r=s.getBoundingClientRect();let m=0;for(const e of s.querySelectorAll('*')){if(e.closest('.mono'))continue;const q=e.getBoundingClientRect();if(q.right>r.right-85||q.left<r.left+85)o.push(s.id+' largura '+e.className+' '+Math.round(q.right-r.left));m=Math.max(m,q.bottom-r.top)}const c=s.querySelector('.corpo');if(c&&c.scrollHeight>c.clientHeight+1)o.push(s.id+' corpo passa '+(c.scrollHeight-c.clientHeight));if(m>1595)o.push(s.id+' desce ate '+Math.round(m))}return [...new Set(o)].join('\n')||'medidas ok'}));
console.log('fontes',await p.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family).filter((v,i,a)=>a.indexOf(v)===i).join()));
const D=await p.evaluate(()=>D),ks=await p.evaluate(()=>Object.keys(S));
for(const k of ks)await p.locator(`[id="s${k}"]`).screenshot({path:`${D[k]?'cap':'saida'}/${k}.jpg`,quality:95});
if(process.argv[2]!=='fixas')for(const k in D){fs.mkdirSync('f/'+k,{recursive:true});const l=p.locator(`[id="s${k}"]`);for(let i=0;i<D[k]*30;i++){await p.evaluate(([k,t])=>quadro(k,t),[k,i/30]);await l.screenshot({path:`f/${k}/${String(i).padStart(4,'0')}.jpg`,quality:95})}
x('ffmpeg',['-y','-v','error','-framerate','30','-i',`f/${k}/%04d.jpg`,'-f','lavfi','-i','anullsrc=r=48000:cl=stereo','-shortest','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','17','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-movflags','+faststart',`saida/${k}.mp4`])}
await b.close()})()
